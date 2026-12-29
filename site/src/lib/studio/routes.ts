// /api/family/studio/*: the game studio (docs/studio.md). Every route starts with `member` or with an owner's own check, and answers
// anybody else as if it were not there. What comes from the page or from Game Maker is only ever text to check, never believed.
import * as A from "../family/accounts";
import { agreed, consentView } from "../family/consent";
import type { FamilyDeps, FamilyResult } from "../family/accounts";
import { register, type Req, type Route } from "../family/router";
import { signToken } from "../family/token";
import { isNickname, nicknames } from "../profile/nicknames";
import { changeAccess, err, grownUp, isOwner, limits, listAccess, member, NOT_HERE, type Member } from "./access";
import { kindOf, putAsset, readAsset, weight, type Asset } from "./assets";
import { line, SESSION } from "./canopy";
import { chatOpened, countBuild, mayBuild, mayChat, passFor, type Why } from "./chat";
import { applyChange, check, type Change, forReading, getFiles, nameOf, putFiles, readList, SLUG, whole } from "./files";
import { changeGame, deleteGame, factsOf, forgetMessages, gamesOf, getGame, liveVersion, newGame, setAgreed, shelf, stopGame, type Draft, type Game } from "./games";
import { kitFor } from "./kit";
import { NOTICE, NOTICE_VERSION } from "./notice";
import { draftToken, FOLDER, NOW } from "./serve";

const ok = (json: object, status = 200): FamilyResult => ({ status, json });
const no = (why: Why) => err(why === "enough-today" ? 429 : 403, why);
type With = (m: Member, r: Req, d: FamilyDeps) => Promise<FamilyResult>;
const members = (run: With): Route => async (r, d) => { const m = await member(r, d); return m ? run(m, r, d) : NOT_HERE; };
/** One of this family's own games: /studio/games/<id>/... */
const ofGame = (run: (g: Game, m: Member, r: Req, d: FamilyDeps) => Promise<FamilyResult>): Route => members(async (m, r, d) => {
  const g = await getGame(d.kv, r.path[2]!);
  return g && g.hid === m.hid ? run(g, m, r, d) : NOT_HERE;
});
/** Making goes on only while the family has the studio; looking, taking down and deleting always. */
const making = (run: (g: Game, m: Member, r: Req, d: FamilyDeps) => Promise<FamilyResult>, more: 0 | 1 = 0) => ofGame(async (g, m, r, d) => { const why = await mayBuild(m, more, d); return why ? no(why) : run(g, m, r, d); });

const brief = (g: Game) => {
  const v = liveVersion(g), now = g.drafts.find((x) => x.release === g.draft);
  return { id: g.id, title: now?.title ?? g.name, emoji: now?.emoji ?? "🎮", updatedAt: g.updatedAt, playable: !!now, live: !!v, stopped: !!g.stopped, changed: !!v && !!g.draft && v.release !== g.draft };
};
/** The address of a draft: a signed one that ends, on the host that serves games. The page puts the host in front. */
const draftAt = (g: Game, x: { release: string; path: string }, d: FamilyDeps) => `${FOLDER}/d/${draftToken(g.id, x.release, d)}/${x.path}`;
const short = ({ release, at, title }: Draft) => ({ release, at, title });
const shown = (list: Asset[] | undefined, g: Game, release: string, d: FamilyDeps) => (list ?? []).map(({ path, bytes, size }) => ({ path, bytes, ...(size && { size }), kind: kindOf(path), src: draftAt(g, { release, path }, d) }));
const full = (g: Game, d: FamilyDeps) => {
  const now = g.drafts.find((x) => x.release === g.draft);
  return {
    ...brief(g), slug: g.slug ?? null, session: g.session ?? null, maker: g.maker ?? null, assets: shown(g.assets, g, NOW, d),
    draft: now ? { ...short(now), src: draftAt(g, now, d), short: now.short, minAge: now.minAge, controls: now.controls } : null,
    drafts: [...g.drafts].reverse().map(short), published: [...g.published].reverse().map((p) => ({ ...short(p), n: p.n, maker: p.maker, live: p.n === liveVersion(g)?.n })),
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
  const c = check(all, slug), release = c.release;
  const trying: Draft | undefined = c.entry && !c.errors.length ? { ...factsOf(c.entry, g.id), release, at: d.now } : undefined;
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
/** It ran in the maker's browser without an error: now it is the game they see. */
async function keep(g: Game, _m: Member, r: Req, d: FamilyDeps): Promise<FamilyResult> {
  const l = await limits(d.kv), at = String(r.body.release ?? "");
  const out = await changeGame(g.id, d, async (now) => {
    const t = now.trying?.release === at ? now.trying : now.drafts.find((x) => x.release === at);
    if (!t) return { result: null };
    const next: Game = { ...now, trying: undefined, draft: t.release, name: t.title, drafts: [...now.drafts.filter((x) => x.release !== t.release), { ...t, at: d.now }].slice(-Math.max(1, l.draftsKept)), updatedAt: d.now };
    return { game: next, result: next };
  });
  return out ? ok(full(out, d)) : err(409, "another-version");
}
/** An older version of the game is the open one again, and Game Maker goes on from there. */
async function back(g: Game, _m: Member, r: Req, d: FamilyDeps): Promise<FamilyResult> {
  const out = await changeGame(g.id, d, async (now) => {
    const x = now.drafts.find((v) => v.release === r.body.release);
    if (!x) return { result: null };
    // Its own pictures and sounds come back with it; ones that were added since stay.
    const its = now.held?.[x.release] ?? [], assets = [...its, ...(now.assets ?? []).filter((a) => !its.some((b) => b.path === a.path))];
    const next: Game = { ...now, draft: x.release, work: x.release, trying: undefined, name: x.title, updatedAt: d.now, ...(assets.length && { assets }) };
    return { game: next, result: next };
  });
  return out ? ok(full(out, d)) : err(404, "no-such-version");
}
/** Game Maker reads the good one, and its next edits are to that. */
async function read(g: Game, _m: Member, r: Req, d: FamilyDeps): Promise<FamilyResult> {
  const at = g.draft ?? g.work, files = await getFiles(d.kv, g, at);
  if (files && g.work !== at) await changeGame(g.id, d, async (now) => ({ game: { ...now, work: at, trying: undefined }, result: true }));
  const paths = r.query.paths?.split("\n").filter(Boolean);
  return ok({ slug: g.slug ?? null, files: forReading(files ?? [], paths), assets: (g.assets ?? []).map(({ path, bytes, size }) => ({ path, kind: kindOf(path), bytes, ...(size && { size }) })), ...(!paths?.length && { kit: kitFor(await limits(d.kv)) }) });
}

/** Everything that must hold for a version to be put on the site, now or again: asked every time, from the files themselves. */
async function fit(g: Game, release: string, d: FamilyDeps) {
  const files = g.slug ? await getFiles(d.kv, g, release) : null, all = files && (await whole(d.kv, g.id, files, g.held?.[release] ?? []));
  return all ? check(all, g.slug!) : null;
}

// ---- pictures, sounds, fonts and models
async function addAsset(g: Game, m: Member, r: Req, d: FamilyDeps): Promise<FamilyResult> {
  const l = await limits(d.kv), a = readAsset(r.body.path, r.body.data, r.body.size, l);
  if (typeof a === "string") return err(400, a);
  const others = (await gamesOf(m.family, d.kv)).filter((x) => x.id !== g.id).reduce((n, x) => n + weight([x.assets ?? [], ...Object.values(x.held ?? {})]), 0);   // (each game keeps its own copy)
  const out = await changeGame<Game | string>(g.id, d, async (now) => {
    const assets = [...(now.assets ?? []).filter((x) => x.path !== a.asset.path), a.asset];
    if (assets.length > l.files || weight([assets]) > l.gameAssets) return { result: "game-full" };
    if (others + weight([assets, ...Object.values(now.held ?? {})]) > l.familyAssets) return { result: "family-full" };
    await putAsset(d.kv, g.id, a.asset, a.bytes);
    const next = { ...now, assets, updatedAt: d.now }; return { game: next, result: next };
  });
  return !out ? NOT_HERE : typeof out === "string" ? err(409, out) : ok(full(out, d));
}
async function dropOne(g: Game, _m: Member, r: Req, d: FamilyDeps): Promise<FamilyResult> {
  const out = await changeGame(g.id, d, async (now) => { const next = { ...now, assets: (now.assets ?? []).filter((x) => x.path !== r.body.path), updatedAt: d.now }; return { game: next, result: next }; });
  return out ? ok(full(out, d)) : NOT_HERE;
}
const toSite = (run: (g: Game, m: Member, r: Req, d: FamilyDeps) => Promise<FamilyResult>) => ofGame(async (g, m, r, d) => {
  const denied = await grownUp(m, r, d);
  if (denied) return denied;
  if (!m.access) return no("paused");
  if (!agreed(m.parent!) || m.family.agreed?.textVersion !== NOTICE_VERSION) return no("agree-first");
  return g.stopped ? err(403, "stopped-by-us") : run(g, m, r, d);
});
const publish = toSite(async (g, _m, r, d) => {
  const maker = String(r.body.maker ?? ""), x = g.drafts.find((v) => v.release === g.draft);
  if (!x || r.body.release !== x.release) return err(409, "another-version");     // the one they looked at, not one that came in since
  if (!isNickname(maker)) return err(400, "pick-a-name");
  const c = await fit(g, x.release, d);
  if (!c || c.errors.length || !c.entry) return err(409, "check-failed", { errors: c?.errors ?? [] });
  const l = await limits(d.kv);
  const out = await changeGame(g.id, d, async (now) => {
    if (now.stopped || now.draft !== x.release) return { result: null };
    const n = Math.max(0, ...now.published.map((p) => p.n)) + 1;
    const next: Game = { ...now, maker, live: n, published: [...now.published, { ...factsOf(c.entry!, g.id), release: x.release, at: d.now, n, maker }].slice(-Math.max(1, l.publishedKept)) };
    return { game: next, result: next };
  });
  return out ? ok(full(out, d)) : err(409, "another-version");
});
const putBack = toSite(async (g, _m, r, d) => {
  const p = g.published.find((v) => v.n === r.body.n), c = p && (await fit(g, p.release, d));
  if (!p) return err(404, "no-such-version");
  if (!c || c.errors.length) return err(409, "check-failed", { errors: c?.errors ?? [] });
  const out = await changeGame(g.id, d, async (now) => (now.stopped || !now.published.some((v) => v.n === p.n) ? { result: null } : { game: { ...now, live: p.n }, result: { ...now, live: p.n } }));
  return out ? ok(full(out, d)) : err(409, "another-version");
});

// ---- us
const owners = (run: (p: NonNullable<Awaited<ReturnType<typeof A.parentFrom>>>, r: Req, d: FamilyDeps) => Promise<FamilyResult>): Route => async (r, d) => {
  const p = await A.parentFrom(r.tokens, d);
  return p && (await isOwner(p, d.kv)) ? run(p, r, d) : NOT_HERE;
};
const ownerView = async (d: FamilyDeps) => ok({ families: await listAccess(d), live: (await shelf(d.kv)).map(({ id, title, emoji, maker }) => ({ id, title, emoji, maker })), limits: await limits(d.kv) });

register({
  "GET studio": members(async (m, r, d) => {
    const may = await mayChat(m, d), games = await gamesOf(m.family, d.kv);
    return ok({
      access: m.access, chat: may, games: games.map(brief), limits: await limits(d.kv), names: nicknames(6), grownUp: !!m.parent, child: m.child, familyYes: m.parent ? consentView(m.parent).agreed : null,
      notice: { version: NOTICE_VERSION, text: NOTICE, agreed: m.family.agreed?.textVersion === NOTICE_VERSION },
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
    return (await A.confirmPassword(r.tokens, r.body.password, d)) ?? ok({ done: await forgetMessages(m.family, d) });
  }),
  "POST studio/pass": members(async (m, _r, d) => {
    const l = line();
    const p = l ? await passFor(m, l, d) : "no-answer";
    return p === "no-answer" ? err(503, "chat-not-available") : typeof p === "string" ? no(p) : ok(p);
  }),
  "POST studio/games": members(async (m, _r, d) => {
    const may = await mayChat(m, d);
    if (!may.ok) return no(may.why);
    const g = await newGame(m.hid, await limits(d.kv), d);
    return g ? ok(full(g, d), 201) : err(409, "too-many-games");
  }),
  "GET studio/games/*": ofGame(async (g, _m, _r, d) => ok(full(g, d))),
  "DELETE studio/games/*": ofGame(async (g, m, r, d) => {
    if (!m.parent) return err(401, "parent-required");
    const denied = await A.confirmPassword(r.tokens, r.body.password, d);
    if (denied) return denied;
    await deleteGame(g, d); return ok({ deleted: g.id });
  }),
  "GET studio/games/*/files": making(read),
  "POST studio/games/*/try": making(tryGame, 1),
  "POST studio/games/*/assets": making(addAsset),
  "POST studio/games/*/drop": making(dropOne),
  "POST studio/games/*/keep": making(keep),
  "POST studio/games/*/back": making(back),
  "POST studio/games/*/chat": making(async (g, m, r, d) => {
    const s = String(r.body.session ?? "");
    if (!SESSION.test(s)) return err(400, "invalid");
    await chatOpened(m, s, d);
    if (g.session !== s) await changeGame(g.id, d, async (now) => ({ game: { ...now, session: s }, result: true }));
    return ok({ ok: true });
  }),
  /** What the grown-up sees before putting it on the site: what the check found worth a look. */
  "GET studio/games/*/check": ofGame(async (g, m, _r, d) => {
    if (!m.parent) return err(401, "parent-required");
    const x = g.drafts.find((v) => v.release === g.draft), c = x && (await fit(g, x.release, d));
    return x && c ? ok({ release: x.release, errors: c.errors, look: c.look, assets: shown(g.held?.[x.release], g, x.release, d), title: x.title, short: x.short, description: x.description, minAge: x.minAge, notes: x.notes }) : err(404, "no-such-version");
  }),
  "POST studio/games/*/publish": publish,
  "POST studio/games/*/put-back": putBack,
  /** Always allowed to the family's grown-up, also when the studio was taken away. */
  "POST studio/games/*/down": ofGame(async (g, m, _r, d) => {
    if (!m.parent) return err(401, "parent-required");
    const out = await changeGame(g.id, d, async ({ live: _live, ...now }) => ({ game: now, result: now }));
    return out ? ok(full(out, d)) : NOT_HERE;
  }),
  "GET studio/owner": owners((_p, _r, d) => ownerView(d)),
  "POST studio/owner": owners(async (_p, r, d) => {
    const { action, email, game } = r.body;
    if (action === "stop") return (await stopGame(String(game), true, d)) ? ownerView(d) : err(404, "no-such-game");
    if (action !== "give" && action !== "take") return err(400, "invalid");
    const denied = await A.confirmPassword(r.tokens, r.body.password, d);
    if (denied) return denied;
    return (await changeAccess(action, email, d)) ? ownerView(d) : err(404, "no-such-account");
  }),
  /** The family page's links to the studio, for those who have it. */
  "GET household": async (r, d) => {
    const res = await A.getHousehold(r.tokens, d);
    if (res.status !== 200) return res;
    const p = await A.parentFrom(r.tokens, d), links = [...((await member({ tokens: { parent: r.tokens.parent } }, d)) ? [{ href: "/studio", label: "Game studio" }] : []), ...((await isOwner(p, d.kv)) ? [{ href: "/studio/access", label: "Who has the game studio" }] : [])];
    return links.length ? { ...res, json: { ...(res.json as object), links } } : res;
  },
});
