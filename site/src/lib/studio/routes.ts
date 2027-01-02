// /api/family/studio/*: the game studio (docs/studio.md). Every route starts with `member` or with an owner's own check, and answers
// anybody else as if it were not there. What comes from the page or from Game Maker is only ever text to check, never believed.
import { createHash } from "node:crypto";
import * as A from "../family/accounts";
import { betaOpen, betaView, invite, testers, uninvite } from "../family/beta";
import { studioYes } from "../family/changes";
import { agreed } from "../family/consent";
import type { FamilyDeps, FamilyResult } from "../family/accounts";
import { register, type Req, type Route } from "../family/router";
import { signToken } from "../family/token";
import { isNickname, nicknames } from "../profile/nicknames";
import { changeAccess, err, grownUp, isOwner, limits, listAccess, member, NOT_HERE, parentOf, setMonthCap, type Member } from "./access";
import { lastRead } from "./usage";
import { assetType, kindOf, putAsset, readAsset, weight, type Asset } from "./assets";
import { line, SESSION } from "./canopy";
import { chatOpened, countBuild, mayBuild, mayChat, passFor, sessionsOf, type Why } from "./chat";
import { applyChange, check, typeOf, type Change, forReading, getFiles, nameOf, putFiles, readList, SLUG, whole, type TextFile } from "./files";
import { changeGame, deleteGame, askedVersion, factsOf, forgetMessages, gamesOf, getGame, linked, linkedTo, liveVersion, newGame, openGame, setAgreed, shelf, stopGame, waiting, type Draft, type Game, type Played } from "./games";
import { forgetting } from "./forget";
import { doorToken, doorWord } from "./door";
import { decide, fit, freeze, moved, putUp, tellUs, waitingView } from "./review";
import { kitFor } from "./kit";
import { NOTICE, NOTICE_VERSION } from "./notice";
import { headOf, homeFiles, homeOf, our, oursOf, together, type Side } from "./ours";
import { draftToken, FOLDER, NOW } from "./serve";
import { playsOf } from "./plays";
import { startOf, untouched } from "./starts";
import { wish } from "./wishes";

const ok = (json: object, status = 200): FamilyResult => ({ status, json });
const no = (why: Why) => err(why.startsWith("enough") ? 429 : 403, why);
type With = (m: Member, r: Req, d: FamilyDeps) => Promise<FamilyResult>;
const members = (run: With): Route => async (r, d) => { const m = await member(r, d); return m ? run(m, r, d) : NOT_HERE; };
/** One of this family's own games: /studio/games/<id>/... */
const ofGame = (run: (g: Game, m: Member, r: Req, d: FamilyDeps) => Promise<FamilyResult>): Route => members(async (m, r, d) => {
  const g = await getGame(d.kv, r.path[2]!);
  return g && g.hid === m.hid ? run(g, m, r, d) : NOT_HERE;
});
/** Making goes on only while the family has the studio; looking, taking down and deleting always. */
const making = (run: (g: Game, m: Member, r: Req, d: FamilyDeps) => Promise<FamilyResult>, more: 0 | 1 = 0) => ofGame(async (g, m, r, d) => { const why = await mayBuild(m, more, d); return why ? no(why) : run(g, m, r, d); });

const brief = async (g: Game, d: FamilyDeps) => {
  const v = liveVersion(g), now = g.drafts.find((x) => x.release === g.draft), a = askedVersion(g);
  /** Where our yes is: waiting since when, for the version they see or an older one, or our no and why. */
  const review = { waiting: a ? { at: a.at, n: a.n, this: a.release === g.draft } : null, no: g.no?.[g.draft ?? ""] ?? null };
  // One of the site's own games is always on the site. `mine`: what is there now came from here. `moved`: it changed somewhere else since this version was started.
  if (g.bundle) { const head = await headOf(g.bundle, d.kv), at = now?.release === head; return { id: g.id, title: now?.title ?? g.name, emoji: now?.emoji ?? "🎮", updatedAt: g.updatedAt, playable: !!now, live: true, stopped: !!g.stopped, ...review, changed: !at, own: { url: `/arcade/${g.bundle}/play`, author: our(g.bundle)?.author ?? "", mine: v?.release === head, moved: !at && now?.base !== head } }; }
  return { id: g.id, title: now?.title ?? g.name, emoji: now?.emoji ?? "🎮", updatedAt: g.updatedAt, playable: !!now, live: !!v, stopped: !!g.stopped, ...review, changed: !!v && !!g.draft && v.release !== g.draft };
};
/** The address of a draft: a signed one that ends, on the host that serves games. The page puts the host in front. */
const draftAt = (g: Game, x: { release: string; path: string }, d: FamilyDeps) => `${FOLDER}/d/${draftToken(g.id, x.release, d)}/${x.path}`;
/** Lines about the game from the robot in their browser: text, and not much of it. */
/** Three lists of plain lines, or nothing: half a report would read as "nothing to mend". */
const readPlayed = (v: any, now: number): Played | null => {
  const l = (x: unknown, n: number) => (Array.isArray(x) && x.every((y) => typeof y === "string") ? x.slice(0, n).map((y: string) => y.replace(/[\s\p{C}]+/gu, " ").trim().slice(0, 300)) : null);
  const fix = l(v?.fix, 16), fine = l(v?.fine, 16), unknown = l(v?.unknown, 10); return fix && fine && unknown && { at: now, fix, fine, unknown };
};
const short = ({ release, at, title }: Draft) => ({ release, at, title });
const shown = (list: Asset[] | undefined, g: Game, release: string, d: FamilyDeps) => (list ?? []).map(({ path, bytes, size }) => ({ path, bytes, ...(size && { size }), kind: kindOf(path), src: draftAt(g, { release, path }, d) }));
const full = async (g: Game, d: FamilyDeps) => {
  const now = g.drafts.find((x) => x.release === g.draft);
  return {
    ...(await brief(g, d)), slug: g.slug ?? null, session: g.session ?? null, maker: g.maker ?? null, assets: shown(g.assets, g, NOW, d), door: !!g.door, link: linkedTo(g) ? { path: `/made/${g.id}?key=${g.link!.word}`, this: linkedTo(g)!.release === g.draft } : null, brought: g.brought ? { ...short(g.brought), src: draftAt(g, g.brought, d), failed: g.broughtErrors ?? null } : null,
    draft: now ? { ...short(now), src: draftAt(g, now, d), short: now.short, minAge: now.minAge, controls: now.controls, phone: now.phone, played: now.played ?? null, ...(untouched(now.release) && { untouched: true }), ...(now.together && { together: now.together }) } : null,
    drafts: [...g.drafts].reverse().map(short), published: [...g.published].reverse().map((p) => ({ ...short(p), n: p.n, maker: p.maker, live: p.n === liveVersion(g)?.n, ok: !!g.yes?.[p.release] })),
  };
};

/** What Game Maker sent: checked here, kept as `work` either way (its next edits are to exactly that), and playable only when it passed. */
async function tryGame(g: Game, m: Member, r: Req, d: FamilyDeps): Promise<FamilyResult> {
  const l = await limits(d.kv), slug = String(r.body.slug ?? "");
  const bad = (...errors: string[]) => ok({ ok: false, errors });
  if (!SLUG.test(slug) || slug.length > 40) return bad("slug: lower-case words joined by \"-\", 40 letters at most");
  if (g.slug && g.slug !== slug) return bad(`this page has "${g.slug}" open, not "${slug.slice(0, 40)}": keep its slug. Another game starts with "New game" on the page`);
  await countBuild(m, d);
  let given: unknown = r.body.files;
  const change = (r.body.change ?? (r.body.edits !== undefined && { edits: r.body.edits })) as Change | false;
  if (change) {
    const from = await getFiles(d.kv, g, g.work ?? g.draft), next = from ? applyChange(from, change) : "there is no game here yet: send the whole game with page_tryGame";
    if (typeof next === "string") return bad(next);
    given = next;
  }
  const files = readList(given, l);
  if (typeof files === "string") return bad(files);
  const assets = g.assets ?? [], all = await whole(d.kv, g.id, files, assets);
  if (!all) return bad("a picture or a sound of this game is gone: ask the maker to add it again");
  const c = check(all, slug, g.homes?.[g.workBase ?? ""]), release = c.release;
  const trying: Draft | undefined = c.entry && !c.errors.length ? { ...factsOf(c.entry, g.bundle ? null : g.id), release, at: d.now, ...(g.workBase && { base: g.workBase }) } : undefined;
  // The files go in under the game's lock, so none can be left behind when the game is deleted at that moment.
  const saved = await changeGame(g.id, d, async (now) => {
    if (nameOf(files, now.assets ?? []) !== release) return { result: "again" as const };   // a picture came or went at this very moment
    await putFiles(d.kv, g.id, files, assets);
    return { game: { ...now, slug, work: release, trying, updatedAt: d.now, ...(assets.length && { held: { ...now.held, [release]: assets } }) }, result: "saved" as const };
  });
  if (!saved) return NOT_HERE;
  if (saved === "again") return bad("the maker changed a picture or a sound just now: send this again");
  return trying ? ok({ ok: true, release, src: draftAt(g, trying, d) }) : bad(...c.errors);
}
/** A new game that is one of our starting games to begin with. We tried those ourselves, so it can be played at once. Never over a game that is there. */
async function startFrom(g: Game, m: Member, r: Req, d: FamilyDeps): Promise<FamilyResult> {
  const files = startOf(r.body.kind), slug = String(r.body.kind);
  if (!files) return err(400, "no-such-kind");
  const c = check((await whole(d.kv, g.id, files, []))!, slug);
  if (c.errors.length || !c.entry) return err(503, "cannot-open");
  const out = await changeGame<Game | "started">(g.id, d, async (now) => {
    if (now.slug || now.draft || now.work || now.assets?.length) return { result: "started" };
    await putFiles(d.kv, g.id, files, []);
    const first: Draft = { ...factsOf(c.entry!, g.id), release: c.release, at: d.now }, next: Game = { ...now, slug, work: c.release, draft: c.release, name: first.title, drafts: [first], updatedAt: d.now };
    return { game: next, result: next };
  });
  return !out ? NOT_HERE : out === "started" ? err(409, "started-already") : ok(await full(out, d), r.path[2] ? 200 : 201);
}
/** It ran in the maker's browser without an error: now it is the game they see. */
async function keep(g: Game, _m: Member, r: Req, d: FamilyDeps): Promise<FamilyResult> {
  const l = await limits(d.kv), at = String(r.body.release ?? "");
  const out = await changeGame(g.id, d, async (now) => {
    const here = now.brought?.release === at, t = now.trying?.release === at ? now.trying : here ? now.brought : now.drafts.find((x) => x.release === at);
    if (!t) return { result: null };
    // One that came from canopy brings its pictures along, and the chat here goes on from it.
    const next: Game = { ...now, trying: undefined, ...(here && { brought: undefined, broughtErrors: undefined, work: t.release, workBase: t.base, assets: now.held?.[t.release] ?? [] }), draft: t.release, name: t.title, drafts: [...now.drafts.filter((x) => x.release !== t.release), { ...t, at: d.now }].slice(-Math.max(1, l.draftsKept)), updatedAt: d.now };
    return { game: next, result: next };
  });
  return out ? ok(await full(out, d)) : err(409, "another-version");
}
/** The robot has played a version (it plays on after the maker sees the game). */
async function played(g: Game, _m: Member, r: Req, d: FamilyDeps): Promise<FamilyResult> {
  const p = readPlayed(r.body.played, d.now), out = p && await changeGame(g.id, d, async (now) => { if (!now.drafts.some((x) => x.release === r.body.release)) return { result: null }; const next: Game = { ...now, drafts: now.drafts.map((x) => (x.release === r.body.release ? { ...x, played: p } : x)) }; return { game: next, result: next }; });
  return out ? ok(await full(out, d)) : err(p ? 409 : 400, p ? "another-version" : "invalid");
}
/** An older version of the game is the open one again, and Game Maker goes on from there. */
async function back(g: Game, _m: Member, r: Req, d: FamilyDeps): Promise<FamilyResult> {
  const out = await changeGame(g.id, d, async (now) => {
    const x = now.drafts.find((v) => v.release === r.body.release);
    if (!x) return { result: null };
    // Its own pictures and sounds come back with it; ones that were added since stay.
    const its = now.held?.[x.release] ?? [], assets = [...its, ...(now.assets ?? []).filter((a) => !its.some((b) => b.path === a.path))];
    const next: Game = { ...now, draft: x.release, work: x.release, ...(x.base && { workBase: x.base }), trying: undefined, name: x.title, updatedAt: d.now, ...(assets.length && { assets }) };
    return { game: next, result: next };
  });
  return out ? ok(await full(out, d)) : err(404, "no-such-version");
}
/** Game Maker reads the good one, and its next edits are to that. */
async function read(g: Game, _m: Member, r: Req, d: FamilyDeps): Promise<FamilyResult> {
  const at = g.draft ?? g.work, files = await getFiles(d.kv, g, at);
  if (files && g.work !== at) await changeGame(g.id, d, async (now) => ({ game: { ...now, work: at, ...(now.bundle && { workBase: now.drafts.find((x) => x.release === at)?.base }), trying: undefined }, result: true }));
  const paths = r.query.paths?.split("\n").filter(Boolean);
  return ok({ slug: g.slug ?? null, files: forReading(files ?? [], paths), assets: (g.assets ?? []).map(({ path, bytes, size }) => ({ path, kind: kindOf(path), bytes, ...(size && { size }) })), ...(!paths?.length && { kit: kitFor(await limits(d.kv), g.bundle ? our(g.bundle)?.author : undefined, !files) }) });
}

// ---- pictures, sounds, fonts and models
async function addAsset(g: Game, m: Member, r: Req, d: FamilyDeps): Promise<FamilyResult> {
  const l = await limits(d.kv), a = readAsset(r.body.path, r.body.data, r.body.size, l);
  if (typeof a === "string") return err(400, a);
  const others = (await gamesOf(m.family, d.kv)).filter((x) => x.id !== g.id && !x.bundle).reduce((n, x) => n + weight([x.assets ?? [], ...Object.values(x.held ?? {})]), 0);   // (each game keeps its own copy)
  const out = await changeGame<Game | string>(g.id, d, async (now) => {
    const assets = [...(now.assets ?? []).filter((x) => x.path !== a.asset.path), a.asset];
    if (assets.length > l.files || weight([assets]) > l.gameAssets) return { result: "game-full" };
    if (others + weight([assets, ...Object.values(now.held ?? {})]) > l.familyAssets) return { result: "family-full" };
    await putAsset(d.kv, g.id, a.asset, a.bytes);
    const next = { ...now, assets, updatedAt: d.now }; return { game: next, result: next };
  });
  return !out ? NOT_HERE : typeof out === "string" ? err(409, out) : ok(await full(out, d));
}
async function dropOne(g: Game, _m: Member, r: Req, d: FamilyDeps): Promise<FamilyResult> {
  const out = await changeGame(g.id, d, async (now) => { const next = { ...now, assets: (now.assets ?? []).filter((x) => x.path !== r.body.path), updatedAt: d.now }; return { game: next, result: next }; });
  return out ? ok(await full(out, d)) : NOT_HERE;
}
const toSite = (run: (g: Game, m: Member, r: Req, d: FamilyDeps) => Promise<FamilyResult>) => ofGame(async (g, m, r, d) => {
  const denied = await grownUp(m, r, d);
  if (denied) return denied;
  if (!m.access) return no("paused");
  if (!agreed(m.parent!) || !studioYes(m.parent!, m.family.agreed?.textVersion, NOTICE_VERSION)) return no("agree-first");
  return g.stopped ? err(403, "stopped-by-us") : run(g, m, r, d);
});
/** The version they looked at, put forward by the grown-up: frozen, and on the site if we said yes to these files before. If not, it waits for our yes. */
const publish = toSite(async (g, _m, r, d) => {
  const maker = g.bundle ? our(g.bundle)?.author ?? "" : String(r.body.maker ?? ""), v = g.drafts.find((x) => x.release === g.draft);
  if (!v || r.body.release !== v.release) return err(409, "another-version");     // the one they looked at, not one that came in since
  if (!g.bundle && !isNickname(maker)) return err(400, "pick-a-name");
  if (g.no?.[v.release]) return err(409, "said-no");
  if (await moved(g, v, d)) return err(409, "moved");
  const c = await fit(g, v.release, d);
  if (!c || c.errors.length || !c.entry) return err(409, "check-failed", { errors: c?.errors ?? [] });
  const l = await limits(d.kv);
  const out = await changeGame(g.id, d, async (now) => {
    if (now.stopped || now.draft !== v.release || (await moved(now, v, d))) return { result: null };
    const f = freeze({ ...now, maker }, { ...factsOf(c.entry!, g.bundle ? null : g.id), release: v.release, maker, ...(v.base && { base: v.base }), ...(v.played && { played: v.played }) }, l.publishedKept, d.now), next = putUp(f.game, f.n);
    return { game: next, result: next };
  });
  if (out?.asked !== undefined) await tellUs(out, d, r.headers?.["user-agent"]);
  return out ? ok(await full(out, d)) : err(409, "another-version");
});
const putBack = toSite(async (g, _m, r, d) => {
  const p = g.published.find((v) => v.n === r.body.n), c = p && (await fit(g, p.release, d));
  if (!p) return err(404, "no-such-version");
  if (g.no?.[p.release]) return err(409, "said-no");
  if (!g.yes?.[p.release] && (await moved(g, p, d))) return err(409, "moved");
  if (!c || c.errors.length) return err(409, "check-failed", { errors: c?.errors ?? [] });
  const out = await changeGame(g.id, d, async (now) => { if (now.stopped || !now.published.some((v) => v.n === p.n)) return { result: null }; const next = putUp(now, p.n); return { game: next, result: next }; });
  if (out?.asked !== undefined) await tellUs(out, d, r.headers?.["user-agent"]);
  return out ? ok(await full(out, d)) : err(409, "another-version");
});
/** For people the family chooses: whoever has the link plays this version, without our yes and on no list. A new link ends the old one. */
const shareOn = toSite(async (g, _m, r, d) => {
  if (g.bundle) return err(400, "not-this-one");
  const v = g.drafts.find((x) => x.release === g.draft), maker = String(r.body.maker ?? g.maker ?? "");
  if (!v || r.body.release !== v.release) return err(409, "another-version");
  if (!isNickname(maker)) return err(400, "pick-a-name");
  const c = await fit(g, v.release, d), l = await limits(d.kv);
  if (!c || c.errors.length || !c.entry) return err(409, "check-failed", { errors: c?.errors ?? [] });
  const out = await changeGame(g.id, d, async (now) => {
    if (now.stopped || now.draft !== v.release) return { result: null };
    const f = freeze({ ...now, maker }, { ...factsOf(c.entry!, g.id), release: v.release, maker }, l.publishedKept, d.now), next: Game = { ...f.game, link: { word: r.body.same === true && now.link ? now.link.word : doorWord(), n: f.n } };
    return { game: next, result: next };
  });
  return out ? ok(await full(out, d)) : err(409, "another-version");
});

/** Ending it is always allowed to the family's grown-up, like taking a game off the site. */
const share: Route = async (r, d) => (r.body.on === true ? shareOn : ofGame(async (g, m, _r, dd) => {
  if (!m.parent) return err(401, "parent-required");
  const out = await changeGame(g.id, dd, async ({ link: _l, ...now }) => ({ game: now, result: now })); return out ? ok(await full(out, dd)) : NOT_HERE;
}))(r, d);

// ---- from canopy (door.ts)
async function door(g: Game, _m: Member, r: Req, d: FamilyDeps): Promise<FamilyResult> {
  const n = r.body.open === true ? doorWord() : undefined;
  const out = await changeGame(g.id, d, async (now) => ({ game: { ...now, door: n }, result: { ...now, door: n } }));
  return out ? ok({ game: await full(out, d), ...(n && { link: `/studio#door=${doorToken(g.id, n, d)}` }) }) : NOT_HERE;
}
/** It did not run in the maker's browser: whoever brought it reads why. */
async function broughtFailed(g: Game, _m: Member, r: Req, d: FamilyDeps): Promise<FamilyResult> {
  const errors = (Array.isArray(r.body.errors) ? r.body.errors : []).slice(0, 12).map((e) => String(e).slice(0, 400));
  const out = await changeGame(g.id, d, async (now) => (now.brought?.release === r.body.release ? { game: { ...now, broughtErrors: errors }, result: { ...now, broughtErrors: errors } } : { result: null }));
  return out ? ok(await full(out, d)) : err(409, "another-version");
}

// ---- the site's own games (ours.ts)
/** The family's games that are on the site and not open here yet. */
const others = async (m: Member, open: Game[], d: FamilyDeps) => (await oursOf(m.hid, d.kv)).filter((o) => !open.some((g) => g.bundle === o.bundle)).map(({ bundle, title, emoji, author, why }) => ({ bundle, title, emoji, author, url: `/arcade/${bundle}/play`, ...(why && { why }) }));
/** The newest release as the studio keeps files: from the host that serves it, or from here when it was published here. */
async function newest(g: Pick<Game, "id" | "bundle" | "held" | "homes">, d: FamilyDeps) {
  const o = our(g.bundle)!, head = await headOf(o.bundle, d.kv);
  if (head !== o.release) { const text = await getFiles(d.kv, g, head), assets = g.held?.[head!] ?? [], all = text && (await whole(d.kv, g.id, text, assets)); return all ? { release: head!, text, assets, all, keep: async (_id: string) => {} } : null; }
  const all = await homeFiles(o);
  if (!all) return null;
  const text: TextFile[] = [], assets: Asset[] = [], bytes = new Map<string, Buffer>();
  for (const [path, b] of all) {
    if (typeOf(path) && !assetType(path)) { text.push({ path, text: b.toString("utf8") }); continue; }
    const sha = createHash("sha256").update(b).digest("hex"); assets.push({ path, sha, bytes: b.length }); bytes.set(sha, b);
  }
  if (nameOf(text, assets) !== head) return null;   // a text that is not quite one: it would not come back the same
  return { release: head!, text, assets, all, keep: async (id: string) => { for (const a of assets) await putAsset(d.kv, id, a, bytes.get(a.sha)!); await putFiles(d.kv, id, text, assets); } };
}
type Newest = NonNullable<Awaited<ReturnType<typeof newest>>>;
/** That release as a version one can play and go on from. */
const asDraft = (n: Newest, slug: string, d: FamilyDeps) => { const home = homeOf(n.all, slug); return { home, draft: { ...factsOf(check(n.all, slug, home).entry!, null), release: n.release, at: d.now, base: n.release } as Draft }; };
async function openOurs(m: Member, r: Req, d: FamilyDeps): Promise<FamilyResult> {
  const o = (await oursOf(m.hid, d.kv)).find((x) => x.bundle === r.body.bundle), why = await mayBuild(m, 0, d);
  if (!o) return NOT_HERE;
  if (why) return no(why);
  const had = (await gamesOf(m.family, d.kv)).find((g) => g.bundle === o.bundle);
  if (had) return ok(await full(had, d));
  const n = o.why ? null : await newest({ id: "", bundle: o.bundle }, d);
  if (!n) return err(503, "cannot-open");
  const { home, draft } = asDraft(n, o.bundle, d);
  return ok(await full(await openGame(m.hid, () => ({ bundle: o.bundle, slug: o.bundle, name: draft.title, drafts: [draft], draft: draft.release, work: draft.release, workBase: draft.release, published: [], homes: { [n.release]: home }, ...(n.assets.length && { assets: n.assets, held: { [n.release]: n.assets } }) }), n.keep, d), d), 201);
}
const side = async (g: Game, release: string | undefined, d: FamilyDeps): Promise<Side | null> => { const f = await getFiles(d.kv, g, release); return f && { text: new Map(f.map((x) => [x.path, x.text])), assets: g.held?.[release!] ?? [] }; };
/** The game changed somewhere else since: bring both together, or (`plain`, or when both changed the same place) open the newest and keep theirs in the list. */
async function catchUp(g: Game, _m: Member, r: Req, d: FamilyDeps): Promise<FamilyResult> {
  const mine = g.drafts.find((x) => x.release === g.draft), n = g.bundle ? await newest(g, d) : null;
  if (!n || !mine) return err(503, "cannot-open");
  if (mine.base === n.release || mine.release === n.release) return ok({ ok: true, together: true, game: await full(g, d) });
  const { home, draft } = asDraft(n, g.slug!, d), sides = r.body.plain === true ? [] : await Promise.all([side(g, mine.release, d), side(g, mine.base, d)]);
  const both = sides[0] && sides[1] ? together(sides[0], sides[1], { text: new Map(n.text.map((f) => [f.path, f.text])), assets: n.assets }) : null;
  const files = both && [...both.text].map(([path, text]) => ({ path, text }));
  await n.keep(g.id);
  const all = files && (await whole(d.kv, g.id, files, both.assets)), c = all && check(all, g.slug!, home);
  const out = await changeGame<{ together: boolean; release?: string; src?: string; game?: Game } | null>(g.id, d, async (now) => {
    if (now.draft !== g.draft) return { result: null };
    const next: Game = { ...now, homes: { ...now.homes, [n.release]: home }, held: { ...now.held, [n.release]: n.assets }, updatedAt: d.now, workBase: n.release };
    if (files && c?.entry && !c.errors.length) {
      await putFiles(d.kv, g.id, files, both.assets);
      const trying: Draft = { ...factsOf(c.entry, null), release: c.release, at: d.now, base: n.release };
      return { game: { ...next, work: c.release, trying, assets: both.assets, held: { ...next.held, [c.release]: both.assets } }, result: { together: true, release: c.release, src: draftAt(g, trying, d) } };
    }
    const last: Game = { ...next, work: n.release, trying: undefined, draft: n.release, name: draft.title, assets: n.assets, drafts: [...now.drafts.filter((x) => x.release !== n.release), draft].slice(-Math.max(2, (await limits(d.kv)).draftsKept)) };
    return { game: last, result: { together: false, game: last } };
  });
  if (!out) return err(409, "another-version");
  return ok({ ok: true, ...out, ...(out.game && { game: await full(out.game, d) }) });
}

// ---- us
const owners = (run: (p: NonNullable<Awaited<ReturnType<typeof A.parentFrom>>>, r: Req, d: FamilyDeps) => Promise<FamilyResult>): Route => async (r, d) => {
  const p = await A.parentFrom(r.tokens, d);
  return p && (await isOwner(p, d.kv)) ? run(p, r, d) : NOT_HERE;
};
const ownerView = async (d: FamilyDeps) => ok({ families: await listAccess(d), beta: await testers(d), betaOpen: betaOpen(), live: (await shelf(d.kv)).map(({ id, title, emoji, maker }) => ({ id, title, emoji, maker })), linked: await linked(d.kv), limits: await limits(d.kv), usageRead: (await lastRead(d.kv))?.at ?? null });

const waitingWords = async (d: FamilyDeps) => { const n = (await waiting(d.kv)).length; return n ? `Games that wait for your yes: ${n}` : "Games that wait for your yes"; };
register({
  "GET studio": members(async (m, r, d) => {
    const may = await mayChat(m, d), games = await gamesOf(m.family, d.kv), up = m.parent ?? (await parentOf(m.hid, d));
    return ok({
      access: m.access, chat: may, games: await Promise.all(games.map((g) => brief(g, d))), ours: await others(m, games, d), limits: await limits(d.kv), names: nicknames(6), grownUp: !!m.parent, child: m.child, familyYes: m.parent ? agreed(m.parent) : null,
      notice: { version: NOTICE_VERSION, text: NOTICE, agreed: !!up && studioYes(up, m.family.agreed?.textVersion, NOTICE_VERSION) },
    });
  }),
  "POST studio/agree": members(async (m, r, d) => {
    const denied = await grownUp(m, r, d);
    if (denied) return denied;
    if (!m.access) return no("paused");
    if (!agreed(m.parent!)) return err(403, "consent-needed");
    if (r.body.version !== NOTICE_VERSION) return err(409, "notice-changed");
    await setAgreed(m.hid, NOTICE_VERSION, d);
    return ok({ ok: true });
  }),
  /** Always allowed to the family's grown-up, also when the studio was taken away. */
  "POST studio/forget": members(async (m, r, d) => {
    if (!m.parent) return err(401, "parent-required");
    return (await A.confirmPassword(r.tokens, r.body.password, d)) ?? ok({ done: await forgetMessages(m.family, m.hid, await sessionsOf(m, d), d) });
  }),
  "POST studio/pass": members(async (m, _r, d) => {
    const l = line();
    const p = l ? await passFor(m, l, d) : "no-answer";
    return p === "no-answer" ? err(503, "chat-not-available") : typeof p === "string" ? no(p) : ok(p);
  }),
  "POST studio/games": members(async (m, r, d) => {
    const may = await mayChat(m, d);
    if (!may.ok) return no(may.why);
    if (r.body.kind !== undefined && !startOf(r.body.kind)) return err(400, "no-such-kind");
    const g = await newGame(m.hid, await limits(d.kv), d);
    return !g ? err(409, "too-many-games") : r.body.kind !== undefined ? startFrom(g, m, r, d) : ok(await full(g, d), 201);
  }),
  "POST studio/ours": members(openOurs),
  "POST studio/wish": members(async (m, r, d) => { const why = await mayBuild(m, 0, d); return why ? no(why) : wish(m, r.body, d, r.headers?.["user-agent"]); }),
  "POST studio/games/*/door": making(door),
  "POST studio/games/*/brought": making(broughtFailed),
  "POST studio/games/*/newest": making(catchUp),
  "GET studio/games/*": ofGame(async (g, _m, _r, d) => ok(await full(g, d))),
  "DELETE studio/games/*": ofGame(async (g, m, r, d) => {
    if (!m.parent) return err(401, "parent-required");
    const denied = await A.confirmPassword(r.tokens, r.body.password, d);
    if (denied) return denied;
    await deleteGame(g, d); return ok({ deleted: g.id });
  }),
  "GET studio/games/*/files": making(read),
  /** How often it is played, as totals and only when enough people did (plays.ts). Only for the family that made it, and never told to Game Maker. */
  "GET studio/games/*/plays": ofGame(async (g, _m, _r, d) => { const v = liveVersion(g); return ok({ on: !!g.bundle || !!v, plays: g.bundle || v ? await playsOf(g.bundle ?? `made-${g.id}`, d.now) : null, stages: v?.stages ?? g.drafts.at(-1)?.stages ?? [] }); }),
  "POST studio/games/*/start": making(startFrom),
  "POST studio/games/*/try": making(tryGame, 1),
  "POST studio/games/*/assets": making(addAsset),
  "POST studio/games/*/drop": making(dropOne),
  "POST studio/games/*/keep": making(keep),
  "POST studio/games/*/played": making(played),
  "POST studio/games/*/back": making(back),
  "POST studio/games/*/chat": making(async (g, m, r, d) => {
    const s = String(r.body.session ?? "");
    if (!SESSION.test(s)) return err(400, "invalid");
    if (await forgetting(d.kv, m.family.sub)) return no("deleting");   // a page that was open somewhere else
    await chatOpened(m, s, d);
    if (g.session !== s) await changeGame(g.id, d, async (now) => ({ game: { ...now, session: s }, result: true }));
    return ok({ ok: true });
  }),
  /** What the grown-up sees before putting it on the site: what the check found worth a look. */
  "GET studio/games/*/check": ofGame(async (g, m, _r, d) => {
    if (!m.parent) return err(401, "parent-required");
    const x = g.drafts.find((v) => v.release === g.draft), c = x && (await fit(g, x.release, d));
    return x && c ? ok({ release: x.release, errors: c.errors, look: c.look, assets: shown(g.held?.[x.release], g, x.release, d), played: x.played ?? null, title: x.title, short: x.short, description: x.description, minAge: x.minAge, notes: x.notes }) : err(404, "no-such-version");
  }),
  "POST studio/games/*/publish": publish,
  "POST studio/games/*/put-back": putBack,
  "POST studio/games/*/share": share,
  /** Always allowed to the family's grown-up, also when the studio was taken away. */
  "POST studio/games/*/down": ofGame(async (g, m, r, d) => {
    if (!m.parent) return err(401, "parent-required");
    const out = await changeGame(g.id, d, async ({ live, asked: _asked, ...now }) => { const next: Game = { ...now, ...(r.body.only === "asking" && live !== undefined && { live }) }; return { game: next, result: next }; });
    return out ? ok(await full(out, d)) : NOT_HERE;
  }),
  "GET studio/owner": owners((_p, _r, d) => ownerView(d)),
  "GET studio/owner/waiting": owners(async (_p, _r, d) => ok({ waiting: await waitingView(d, (g, v) => draftAt(g, v, d), (g, v) => shown(g.held?.[v.release], g, v.release, d)) })),
  /** Our yes or no: an owner's own login, and their password every time. */
  "POST studio/owner/decide": owners(async (_p, r, d) => (await A.confirmPassword(r.tokens, r.body.password, d)) ?? decide(r.body, d)),
  "POST studio/owner": owners(async (_p, r, d) => {
    const { action, email, game } = r.body;
    if (action === "stop") return (await stopGame(String(game), true, d)) ? ownerView(d) : err(404, "no-such-game");
    if (!["give", "take", "cap", "invite", "uninvite"].includes(String(action))) return err(400, "invalid");
    const denied = await A.confirmPassword(r.tokens, r.body.password, d);
    if (denied) return denied;
    if (action === "invite") { const why = await invite(email, d); return why ? err(why === "no-such-account" ? 404 : 409, why) : ownerView(d); }
    if (action === "uninvite") return (await uninvite(email, d)) ? ownerView(d) : err(404, "no-such-account");
    if (action === "cap") return (await setMonthCap(email, r.body.dollars, d)) ? ownerView(d) : err(400, "bad-limit");
    return (await changeAccess(action as "give" | "take", email, d)) ? ownerView(d) : err(404, "no-such-account");
  }),
  /** The family page's links to the studio, for those who have it. `owner`: about the site, not their own family; `now`: something waits for them. */
  "GET household": async (r, d) => {
    const res = await A.getHousehold(r.tokens, d);
    if (res.status !== 200) return res;
    const p = await A.parentFrom(r.tokens, d), n = (await isOwner(p, d.kv)) ? (await waiting(d.kv)).length : -1, links = [...((await member({ tokens: { parent: r.tokens.parent } }, d)) ? [{ href: "/studio", label: "Game studio" }] : []), ...(n >= 0 ? [{ href: "/studio/review", label: await waitingWords(d), owner: true, ...(n && { now: true }) }, { href: "/studio/access", label: "Who has the game studio", owner: true }] : [])];
    const beta = p && betaView(p);
    return links.length || beta ? { ...res, json: { ...(res.json as object), ...(links.length && { links }), ...(beta && { beta }) } } : res;
  },
});
