// Before everybody can play a game a family made, one of us says yes to it (docs/publishing.md). A yes is for exactly the files that were looked
// at: a release is the SHA-256 of them, so one changed letter is another release, that nobody said yes to. `liveVersion` (games.ts) holds every
// public page to it. What is here: asking, the list that waits, what an agent of ours found, and the yes or the no. Only an owner who is logged
// in and types their password decides (routes.ts); no key and no agent can.
import type { FamilyDeps, FamilyResult } from "../family/accounts";
import { householdKey, parentIdKey } from "../family/accounts";
import type { Household, ParentRecord } from "../family/types";
import { AGES } from "../arcade-manifest";
import { remember, type Kind } from "../report/errors";
import { isOurCheck } from "../report/observe";
import { reportStore } from "../report/store";
import { err } from "./access";
import { check, getFiles, whole, type TextFile } from "./files";
import { askedVersion, changeGame, getGame, keepPublished, liveVersion, waiting, type Game, type Played, type Published } from "./games";
import { headOf } from "./ours";
import { untouched } from "./starts";

/** Everything that must hold for a version to be put on the site, now or again: asked every time, from the files themselves. */
export async function fit(g: Game, release: string, d: FamilyDeps) {
  const files = g.slug ? await getFiles(d.kv, g, release) : null, all = files && (await whole(d.kv, g.id, files, g.held?.[release] ?? []));
  const c = all && check(all, g.slug!, g.homes?.[g.drafts.find((x) => x.release === release)?.base ?? g.published.find((x) => x.release === release)?.base ?? ""]);
  return c && untouched(release) ? { ...c, look: ["This is one of our own starting games, and nothing in it was changed", ...c.look] } : c;
}
/** One of the site's own games changed somewhere else since this version was started: what is there now would be written over. */
export async function moved(g: Game, v: { release: string; base?: string }, d: FamilyDeps): Promise<boolean> {
  if (!g.bundle) return false;
  const head = await headOf(g.bundle, d.kv); return head !== v.base && head !== v.release;
}

/** The family's grown-up wants version `n` on the site. With our yes to its files it is there now; else it waits, and what is there stays. */
export function putUp(g: Game, n: number): Game {
  const p = g.published.find((x) => x.n === n)!;
  if (!g.yes?.[p.release]) return { ...g, asked: n };
  const home = g.bundle && p.base ? g.homes?.[p.base] : undefined;
  return { ...g, live: n, ...(g.asked === n && { asked: undefined }), ...(home && { homes: { ...g.homes, [p.release]: home }, drafts: g.drafts.map((v) => (v.release === p.release ? { ...v, base: p.release } : v)), ...(g.work === p.release && { workBase: p.release }) }) };
}
/** A version as it was put forward: it never changes from here on. */
export function freeze(g: Game, v: Omit<Published, "n" | "at">, most: number, now: number): { game: Game; n: number } {
  const last = g.published.at(-1), n = Math.max(0, ...g.published.map((p) => p.n)) + 1;
  if (last?.release === v.release && last.maker === v.maker) return { game: g, n: last.n };
  const game = { ...g, published: [...g.published, { ...v, at: now, n }] };
  return { game: { ...game, published: keepPublished(game, most) }, n };
}

const kind = (about: string): Kind => { const at = { file: "site/src/lib/studio/review.ts", function: about, line: 0 }; return { type: "StudioReview", ...at, frames: [at] }; };
let tell = async (about: string, now: number): Promise<void> => remember(kind(about), now, reportStore());
export const setTellReview = (f: typeof tell) => { tell = f; };
/** canopy hears that a game waits, and nothing else about it: then an agent of ours looks through it, and the owner is told. */
export async function tellUs(g: Game, d: FamilyDeps, userAgent?: string): Promise<void> {
  if (!isOurCheck(userAgent)) try { await tell(liveVersion(g) ? "newVersion" : "firstTime", d.now); } catch { /* it is on the list all the same */ }
}

/** From which age on it is, unless whoever says yes picks another: what we said last, if that is higher than its maker says. */
const ageNow = (g: Game, v: Published) => Math.max(v.minAge, g.age ?? 0);
/** `release`: the one that was looked at, in full. Never called with a key or by an agent: routes.ts has the owner's own login and password. */
export async function decide(b: Record<string, unknown>, d: FamilyDeps): Promise<FamilyResult> {
  const g = await getGame(d.kv, String(b.game)), v = g && askedVersion(g), why = String(b.why ?? "").replace(/\s+/g, " ").trim(), yes = b.say === "yes";
  if (!g || !v) return err(404, "no-such-game");
  if (b.release !== v.release) return err(409, "another-version");
  if (!yes && b.say !== "no") return err(400, "invalid");
  if (!yes && (why.length < 5 || why.length > 500)) return err(400, "say-why");
  const minAge = b.minAge === undefined ? ageNow(g, v) : Number(b.minAge);
  if (yes && (!(AGES as readonly number[]).includes(minAge) || minAge < v.minAge)) return err(400, "only-older");
  if (yes && g.bundle && b.minAge !== undefined && minAge !== v.minAge) return err(400, "age-in-git");
  if (yes) { const c = await fit(g, v.release, d); if (!c || c.errors.length) return err(409, "check-failed", { errors: c?.errors ?? [] }); }
  if (yes && (await moved(g, v, d))) return err(409, "moved");
  const out = await changeGame(g.id, d, async (now) => {
    if (askedVersion(now)?.release !== v.release) return { result: null };
    const next = yes ? putUp({ ...now, age: minAge > v.minAge ? minAge : undefined, yes: { ...now.yes, [v.release]: { at: d.now, minAge } } }, v.n) : { ...now, asked: undefined, no: { ...now.no, [v.release]: { at: d.now, why } } };
    return { game: next, result: true };
  });
  return out ? { status: 200, json: { ok: true } } : err(409, "another-version");
}

/** The robot may have finished after they asked. */
const playedOf = (g: Game, v: Published) => g.drafts.find((x) => x.release === v.release)?.played ?? v.played ?? null;
/** For the owner's page: what waits, whose it is, and what was found. */
export async function waitingView(d: FamilyDeps, src: (g: Game, v: Published) => string, assets: (g: Game, v: Published) => object[]) {
  return Promise.all((await waiting(d.kv)).map(async (g) => {
    const v = askedVersion(g)!, c = await fit(g, v.release, d), hh = await d.kv.get<Household>(householdKey(g.hid)), p = hh && (await d.kv.get<ParentRecord>(parentIdKey(hh.parentIds[0]!))), live = liveVersion(g);
    return { id: g.id, release: v.release, n: v.n, at: v.at, title: v.title, short: v.short, description: v.description, controls: v.controls, emoji: v.emoji, minAge: v.minAge, age: ageNow(g, v), maker: v.maker, together: v.together ?? null, phone: v.phone, played: playedOf(g, v), own: g.bundle ? `/arcade/${g.bundle}/play` : null, from: p?.email ?? "(deleted)", before: live && { at: live.at, minAge: live.minAge }, errors: c?.errors ?? ["the files are gone"], look: c?.look ?? [], found: g.found?.release === v.release ? { at: g.found.at, said: g.found.said } : null, src: src(g, v), assets: assets(g, v), moved: await moved(g, v, d) };
  }));
}

// ---- for our agent (/api/admin/studio): read the files that wait and write down what it found. It is told nothing about whose they are.
export const waitingList = async (d: FamilyDeps) => (await waiting(d.kv)).map((g) => { const v = askedVersion(g)!; return { id: g.id, release: v.release, title: v.title, minAge: v.minAge, at: v.at, first: !liveVersion(g), looked: g.found?.release === v.release }; });
export async function forAgent(id: string, d: FamilyDeps): Promise<{ release: string; slug: string; files: TextFile[]; assets: string[]; look: string[]; errors: string[]; minAge: number; played: Played | null } | null> {
  const g = await getGame(d.kv, id), v = g && askedVersion(g), files = v && (await getFiles(d.kv, g, v.release)), c = v && (await fit(g, v.release, d));
  return files && c ? { release: v.release, slug: g.slug!, files, assets: (g.held?.[v.release] ?? []).map((a) => a.path), look: c.look, errors: c.errors, minAge: v.minAge, played: playedOf(g, v) } : null;
}
export async function setFound(id: string, release: unknown, said: unknown, d: FamilyDeps): Promise<boolean> {
  const lines = (Array.isArray(said) ? said : []).map((x) => String(x).replace(/\s+/g, " ").trim().slice(0, 400)).filter(Boolean).slice(0, 20);
  if (!lines.length) return false;
  return !!(await changeGame(id, d, async (g) => (askedVersion(g)?.release === release ? { game: { ...g, found: { release: String(release), at: d.now, said: lines } }, result: true } : { result: false })));
}
