// The games a family makes in the studio. Three things are kept apart: `work`, what Game Maker sent last (it may be broken); `draft`, the
// last one that passed the site's check and ran; `published`, versions the family's grown-up put on the site, which never change.
import { forgetUsage, workOf } from "./usage";
import { randomBytes } from "node:crypto";
import type { FamilyDeps } from "../family/accounts";
import { locked } from "../family/lock";
import type { KV } from "../family/kv";
import type { ArcadeGame, Board, Together } from "../arcade-manifest";
import { MADE_BOARD } from "../profile/scores";
import { familyKey, forgetAccess, studioFamily, type Limits, type StudioFamily } from "./access";
import { dropAsset, getAsset, type Asset } from "./assets";
import { forget } from "./forget";
import { dropFiles, getFiles } from "./files";
import { disown, setAhead, type Home } from "./ours";

/** What a card and a play page show. Never game.json's "author": that is typed, and could be anybody's name. */
export interface Facts { path: string; title: string; short: string; description: string; emoji: string; minAge: number; input: string[]; phone: boolean; controls: string; notes: string[]; cover?: string; /** Its leaderboards: the name the game uses, and the one it has here. */ boards?: MadeBoard[]; /** Online with friends. */ together?: Together }
export interface MadeBoard { id: string; is: string; title?: string }
export interface Draft extends Facts { release: string; at: number; /** One of the site's own games: the release of it that this version came from. */ base?: string }
export interface Published extends Draft { n: number; maker: string }
export interface Game {
  id: string; hid: string; createdAt: number; updatedAt: number; slug?: string; name: string;
  work?: string; trying?: Draft; drafts: Draft[]; /** The draft that is open: one of `drafts`. */ draft?: string;
  published: Published[]; /** Which published version is on the site. Absent: none. */ live?: number;
  /** We took it off the site: only we can undo that. */ stopped?: number;
  /** The pictures and sounds of the game now, and of each version that has any. */ assets?: Asset[]; held?: Record<string, Asset[]>;
  /** One of the site's own games, by its folder's name (ours.ts), what `work` came from, and what may change in it, by release. */ bundle?: string; workBase?: string; homes?: Record<string, Home>;
  /** The link that opens this game from canopy (door.ts): the part of it that says it is still good. */ door?: string;
  /** What came in through it, not tried yet, and what the browser said when it was tried. */ brought?: Draft; broughtErrors?: string[];
  maker?: string; /** canopy's id of the conversation this game is made in. */ session?: string;
}
export const GAME_ID = /^[a-f0-9]{12}$/;
/** How the play clock and saves name a game made in the studio: `made-<id>`. */
export const madeId = (name: unknown): string | null => /^made-([a-f0-9]{12})$/.exec(String(name ?? ""))?.[1] ?? null;
const gameKey = (id: string) => `studio:game:${id}`, SHELF = "studio:shelf";
const boardName = (id: string, e: ArcadeGame, b: Board) => `made-${id}-${b.order === "lower" ? "lo" : "hi"}-${b.id === e.slug ? "main" : b.id.slice(e.slug.length + 1)}`;
/** `id`: null for one of the site's own games, whose boards keep their own names. */
export const factsOf = (e: ArcadeGame, id: string | null): Facts => ({
  path: e.path, title: e.title, short: e.short, description: e.description.slice(0, 1000), emoji: e.emoji, minAge: e.minAge!, input: e.input, phone: e.phone === "yes", controls: (e.controls ?? "").slice(0, 300), notes: e.notes.slice(0, 6), ...(e.cover && { cover: e.cover }),
  ...(id && e.boards.length && { boards: e.boards.map((b) => ({ id: b.id, is: boardName(id, e, b), ...(b.title && { title: b.title }) })) }),
  ...(e.together && { together: e.together }),
});

export const getGame = (kv: KV, id: string) => (GAME_ID.test(id) ? kv.get<Game>(gameKey(id)) : Promise.resolve(null));
export const liveVersion = (g: Game | null): Published | null => (g && !g.stopped && g.live !== undefined ? g.published.find((p) => p.n === g.live) ?? null : null);

const uses = (g: Game | null) => new Set(g ? [g.work, g.workBase, g.trying?.release, g.trying?.base, g.brought?.release, g.brought?.base, ...g.drafts.flatMap((x) => [x.release, x.base]), ...g.published.map((x) => x.release)].filter((x): x is string => !!x) : []);
const assetsIn = (g: Game | null) => new Set([g?.assets ?? [], ...Object.values(g?.held ?? {})].flat().map((a) => a.sha));
/** Read, change, save, one at a time; then files that nothing names any more go. `change` returns null to leave it as it was. */
export async function changeGame<T>(id: string, d: FamilyDeps, change: (g: Game) => Promise<{ game: Game; result: T } | { result: T }>): Promise<T | null> {
  return locked(`lock:studio:${id}`, d, async () => {
    const was = await getGame(d.kv, id);
    if (!was) return null;
    const out = await change(structuredClone(was));
    if (!("game" in out)) return out.result;
    const now = uses(out.game);
    if (out.game.held) { out.game.held = Object.fromEntries(Object.entries(out.game.held).filter(([r]) => now.has(r))); if (!Object.keys(out.game.held).length) delete out.game.held; }
    if (out.game.homes) out.game.homes = Object.fromEntries(Object.entries(out.game.homes).filter(([r]) => now.has(r)));
    await d.kv.set(gameKey(id), out.game);
    for (const r of uses(was)) if (!now.has(r)) await dropFiles(d.kv, id, r);
    const kept = assetsIn(out.game);
    for (const sha of assetsIn(was)) if (!kept.has(sha)) await dropAsset(d.kv, id, sha);
    if (was.live !== undefined || out.game.live !== undefined) await onShelf(out.game, d);
    return out.result;
  });
}
const changeFamily = (hid: string, d: FamilyDeps, change: (f: StudioFamily) => StudioFamily | null) => locked(`lock:studio:${hid}`, d, async () => {
  const next = change(await studioFamily(hid, d));
  if (next) await d.kv.set(familyKey(hid), next);
  return !!next;
});
export const setAgreed = (hid: string, textVersion: string, d: FamilyDeps) => changeFamily(hid, d, (f) => ({ ...f, agreed: { ts: d.now, textVersion } }));

export async function newGame(hid: string, l: Limits, d: FamilyDeps): Promise<Game | null> {
  const id = randomBytes(6).toString("hex");
  const g: Game = { id, hid, createdAt: d.now, updatedAt: d.now, name: "New game", drafts: [], published: [] };
  await d.kv.set(gameKey(id), g);
  if (await changeFamily(hid, d, (f) => (f.games.length - (f.opened?.length ?? 0) >= l.games ? null : { ...f, games: [...f.games, id] }))) return g;
  await d.kv.del(gameKey(id)); return null;
}
/** One of the site's own games, opened here for the first time. `fill` puts its files where the studio keeps files. */
export async function openGame(hid: string, make: (id: string) => Omit<Game, "id" | "hid" | "createdAt" | "updatedAt">, fill: (id: string) => Promise<unknown>, d: FamilyDeps): Promise<Game> {
  return locked(`lock:studio:open:${hid}`, d, async () => {
    const id = randomBytes(6).toString("hex"), g: Game = { id, hid, createdAt: d.now, updatedAt: d.now, ...make(id) };
    const had = (await gamesOf(await studioFamily(hid, d), d.kv)).find((x) => x.bundle === g.bundle);
    if (had) return had;
    await fill(id); await d.kv.set(gameKey(id), g);
    await changeFamily(hid, d, (f) => ({ ...f, games: [...f.games, id], opened: [...(f.opened ?? []), id] })); return g;
  });
}
export async function deleteGame(g: Game, d: FamilyDeps): Promise<void> {
  await locked(`lock:studio:${g.id}`, d, async () => {
    const now = (await getGame(d.kv, g.id)) ?? g;
    await onShelf({ ...now, live: undefined }, d);
    for (const r of uses(now)) await dropFiles(d.kv, g.id, r);
    for (const sha of assetsIn(now)) await dropAsset(d.kv, g.id, sha);
    await d.kv.del(gameKey(g.id));
  });
  for (const b of (await d.store.madeBoards?.()) ?? []) if (MADE_BOARD.exec(b)?.[1] === g.id) await d.store.dropBoard?.(b);
  await changeFamily(g.hid, d, (f) => ({ ...f, games: f.games.filter((x) => x !== g.id), ...(f.opened && { opened: f.opened.filter((x) => x !== g.id) }) }));
}
/** Newest work first. */
export async function gamesOf(f: StudioFamily, kv: KV): Promise<Game[]> {
  return ((await Promise.all(f.games.map((id) => getGame(kv, id)))).filter(Boolean) as Game[]).sort((a, b) => b.updatedAt - a.updatedAt);
}

// ---- the shelf: every game that is live, in one record, so the front page costs one read
export interface OnShelf extends Pick<Published, "title" | "short" | "emoji" | "minAge" | "maker" | "input" | "phone" | "notes" | "cover" | "boards" | "release" | "at"> { id: string }
export const shelf = async (kv: KV): Promise<OnShelf[]> => Object.values((await kv.get<Record<string, OnShelf>>(SHELF)) ?? {}).sort((a, b) => b.at - a.at);
async function onShelf(g: Game, d: FamilyDeps): Promise<void> {
  if (g.bundle) return setAhead(g.bundle, g.id, liveVersion(g), d) as Promise<void>;
  await locked("lock:studio:shelf", d, async () => {
    const all = (await d.kv.get<Record<string, OnShelf>>(SHELF)) ?? {}, v = liveVersion(g);
    if (v) all[g.id] = { id: g.id, title: v.title, short: v.short, emoji: v.emoji, minAge: v.minAge, maker: v.maker, input: v.input, phone: v.phone, notes: v.notes, cover: v.cover, ...(v.boards && { boards: v.boards }), release: v.release, at: v.at };
    else if (all[g.id]) delete all[g.id]; else return;
    await d.kv.set(SHELF, all);
  });
}

/** Is this a leaderboard of a game that is on the site now? */
export async function madeBoardOpen(board: string, kv: KV): Promise<boolean> {
  const id = MADE_BOARD.exec(board)?.[1];
  return !!id && !!liveVersion(await getGame(kv, id))?.boards?.some((b) => b.is === board);
}

// ---- us, in a hurry: off the site now, whatever the family does
export const stopGame = (id: string, stop: boolean, d: FamilyDeps) => changeGame(id, d, async (g) => {
  if (stop) g.stopped = d.now; else delete g.stopped;
  return { game: g, result: true };
});

const TOO_MUCH = "Too much for one download. Write to privacy@marshellis.com and we send it.";
// ---- the family's own rights: see it all, delete it all
export async function exportStudio(hid: string, d: FamilyDeps): Promise<object | undefined> {
  const f = await d.kv.get<StudioFamily>(familyKey(hid));
  if (!f) return undefined;
  // One answer can hold about 4 MB, and the rest of the family's data must fit in it too. A game that does not fit says so.
  let room = 2_000_000; const games: object[] = [];
  for (const { hid: _h, ...g } of await gamesOf(f, d.kv)) {
    const live = g.published.find((p) => p.n === g.live)?.release, files = await getFiles(d.kv, g, g.draft ?? g.work), filesOnTheSite = live && live !== g.draft ? await getFiles(d.kv, g, live) : undefined;
    const size = Buffer.byteLength(JSON.stringify([files, filesOnTheSite])), fits = size <= room; if (fits) room -= size;
    // Pictures and sounds too, each one once, as long as there is room.
    const pictures: object[] = [];
    for (const a of new Map([g.assets ?? [], ...Object.values(g.held ?? {})].flat().map((x) => [x.sha, x])).values()) { const ok = a.bytes * 1.4 <= room, b = ok && (await getAsset(d.kv, g.id, a)); if (b) room -= a.bytes * 1.4; pictures.push(b ? { path: a.path, base64: b.toString("base64") } : { path: a.path, leftOut: TOO_MUCH }); }
    if (pictures.length) (g as { picturesAndSounds?: object[] }).picturesAndSounds = pictures;
    games.push(fits ? { ...g, files, ...(filesOnTheSite && { filesOnTheSite }) } : { ...g, filesLeftOut: TOO_MUCH });
  }
  return { agreed: f.agreed, idAtCanopy: f.sub, gameMakersWork: await workOf(d.kv, hid), games };
}
export async function deleteStudio(hid: string, d: FamilyDeps): Promise<void> {
  const f = await d.kv.get<StudioFamily>(familyKey(hid));
  await forgetAccess(hid, d); await disown(hid, d);
  if (!f) return;
  for (const g of await gamesOf(f, d.kv)) await deleteGame(g, d);
  await d.kv.del(familyKey(hid)); await forgetUsage(hid, d);
  await forget(f.sub, d);
}
/** Only the conversations: the games stay, and the next message starts a new one. */
export async function forgetMessages(f: StudioFamily, d: FamilyDeps): Promise<boolean> {
  for (const id of f.games) await changeGame(id, d, async ({ session: _s, ...now }) => ({ game: now, result: true }));
  return forget(f.sub, d);
}
