// Nothing a family made is open to everybody before one of us said yes to exactly those files (docs/publishing.md), and every way round that.
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { answerFor, forgetGameState, gameState } from "../../src/lib/game-state";
import { changeAccess } from "../../src/lib/studio/access";
import { admin } from "../../src/lib/studio/admin";
import { setLine } from "../../src/lib/studio/canopy";
import { throughTheDoor } from "../../src/lib/studio/door";
import { getGame, playedAs, shelf, type Game } from "../../src/lib/studio/games";
import { setTellReview } from "../../src/lib/studio/review";
import { serve } from "../../src/lib/studio/serve";
import { Parent, PASSWORD } from "./actors";
import { at, change, fakeCanopy, gitHome, make, MAKER, owner, publish, putOn, say, send, SLUG, starGame, studioParent } from "./studio";
import { createWorld, type World } from "./world";

let w: World, mum: Parent, told: string[];
beforeEach(async () => { w = createWorld(); fakeCanopy(); told = []; setTellReview(async (a) => { told.push(a); }); mum = await studioParent(w); });
afterEach(() => { setLine(undefined); forgetGameState(); });
const game = async (id: string) => (await getGame(w.kv, id))!, see = async (id: string) => (await mum.b.get(at(id))).json;
const file = async (p: string) => (await serve(`${p}/index.html`, w.deps())).status;
/** Which version a stranger can play, by every way there is: the list, the game's own page, its files, its boards and saves. */
async function open(id: string): Promise<string | null> {
  const g = await game(id), all = [...g.published, ...g.drafts].map((x) => x.release), files: string[] = [];
  for (const r of new Set(all)) if ((await file(`p/${id}/${r}`)) === 200) files.push(r);
  const list = (await shelf(w.kv)).filter((x) => x.id === id).map((x) => x.release), page = (await playedAs(`made-${id}`, w.kv))?.release;
  expect([files, page ? [page] : []]).toEqual([list, list]); expect(list.length).toBeLessThan(2); return list[0] ?? null;
}
const waits = async () => (await (await owner(w)).b.get("/api/family/studio/owner/waiting")).json.waiting as any[];

describe("a yes, and nothing without one", () => {
  it("publishing asks; the family still plays it; our yes opens it, and our agent and canopy hear nothing about whose it is", async () => {
    const { id, release } = await make(mum.b), p = await publish(mum.b, id, release);
    expect(p.json).toMatchObject({ live: false, waiting: { n: 1, this: true }, no: null }); expect(await open(id)).toBeNull(); expect(await file((await see(id)).draft.src.replace("/arcade/_g/", "").replace("/index.html", ""))).toBe(200);
    expect(await waits()).toMatchObject([{ id, release, title: "Star Catcher", from: "maker@x.com", minAge: 5, maker: MAKER, errors: [], before: null, found: null }]);
    expect(told).toEqual(["firstTime"]); const ours = JSON.stringify([await admin({}, w.deps()), await admin({ action: "look", game: id }, w.deps())].map((r: any) => [r.json.waiting, r.json.files, r.json.release]));
    expect(ours).toContain(release); expect(ours).not.toMatch(/maker@x|"hid"|family-/);
    expect((await (await owner(w)).household()).json.links[0]).toEqual({ href: "/studio/review", label: "Games that wait for your yes: 1", owner: true, now: true });
    expect((await say(w, id)).ok).toBe(true); expect(await open(id)).toBe(release); expect(await waits()).toEqual([]); expect(w.kv.dump()["studio:waiting"]).toBeUndefined();
  });
  it("a no needs a reason, the family reads it, and the same files cannot be asked again", async () => {
    const { id, release } = await make(mum.b); await publish(mum.b, id, release);
    expect((await say(w, id, "no")).json).toEqual({ error: "say-why" }); expect((await say(w, id, "no", { why: "The words are too small to read on a phone." })).ok).toBe(true);
    expect(await see(id)).toMatchObject({ waiting: null, no: { why: "The words are too small to read on a phone." } }); expect(await open(id)).toBeNull();
    expect((await publish(mum.b, id, release)).json).toEqual({ error: "said-no" }); expect((await mum.b.post(at(id, "put-back"), { n: 1 })).json).toEqual({ error: "said-no" });
    const next = await change(mum.b, id, "spiky rocks", "pointy rocks"); expect((await see(id)).no).toBeNull(); expect((await publish(mum.b, id, next)).json.waiting).toMatchObject({ this: true }); expect(await open(id)).toBeNull();
  });
  it("every no is kept, also after another one, and putting an old version back does not take back what they asked for", async () => {
    const { id, release: one } = await make(mum.b); await publish(mum.b, id, one); await say(w, id, "no", { why: "Too fast for a small child." }); const two = await change(mum.b, id, "spiky rocks", "pointy rocks"); await publish(mum.b, id, two); await say(w, id);
    await mum.b.post(at(id, "back"), { release: one }); expect((await see(id)).no.why).toBe("Too fast for a small child."); expect((await publish(mum.b, id, one)).json).toEqual({ error: "said-no" });
    const three = await change(mum.b, id, "spiky rocks", "soft rocks"); await publish(mum.b, id, three); expect((await mum.b.post(at(id, "put-back"), { n: 2 })).json).toMatchObject({ live: true, waiting: { this: true } }); expect(await open(id)).toBe(two); await say(w, id); expect(await open(id)).toBe(three);
  });
  it("a new version waits again while everybody goes on playing the old one; a no leaves that one there; they can stop asking", async () => {
    const { id, release: one } = await make(mum.b); await putOn(w, mum.b, id, one); const two = await change(mum.b, id, "spiky rocks", "pointy rocks"); expect(await open(id)).toBe(one);
    expect((await publish(mum.b, id, two)).json).toMatchObject({ live: true, waiting: { this: true } }); expect(told).toEqual(["firstTime", "newVersion"]); expect(await open(id)).toBe(one);
    await say(w, id, "no", { why: "It got too scary." }); expect(await open(id)).toBe(one);
    const three = await change(mum.b, id, "pointy rocks", "soft rocks"); await publish(mum.b, id, three); expect((await mum.b.post(at(id, "down"), { only: "asking" })).json).toMatchObject({ live: true, waiting: null }); expect(await open(id)).toBe(one); expect(await waits()).toEqual([]);
    await publish(mum.b, id, three); await mum.b.post(at(id, "down")); expect(await open(id)).toBeNull(); expect(await waits()).toEqual([]);
  });
  it("we may say an older age than its maker did, never a younger one, and it counts for a child", async () => {
    const { id, release } = await make(mum.b); await publish(mum.b, id, release);
    for (const minAge of [3, 6, 99, "x", null]) expect([minAge, (await say(w, id, "yes", { minAge })).json]).toEqual([minAge, { error: "only-older" }]);
    expect((await say(w, id, "yes", { minAge: 13 })).ok).toBe(true); expect((await shelf(w.kv))[0]!.minAge).toBe(13);
    const kid = await mum.addChild("kid", 2018); expect((await kid.b.get(`/api/family/play/status?game=made-${id}`)).json.older).toBe(true);
    await mum.b.post(at(id, "down")); await mum.b.post(at(id, "put-back"), { n: 1 }); expect((await shelf(w.kv))[0]!.minAge).toBe(13);   // still, after going round
    // The next version too: through the link before anybody here saw it, and as what the owner's page proposes. Only an owner picks another age.
    const two = await change(mum.b, id, "spiky rocks", "pointy rocks"); await mum.b.post(at(id, "share"), { on: true, release: two, maker: MAKER }); expect((await kid.b.get(`/api/family/play/status?game=link-${id}`)).json.older).toBe(true);
    await publish(mum.b, id, two); expect((await waits())[0]).toMatchObject({ minAge: 5, age: 13 }); await say(w, id); expect((await shelf(w.kv))[0]!.minAge).toBe(13);
    const three = await change(mum.b, id, "pointy rocks", "soft rocks"); await publish(mum.b, id, three); await say(w, id, "yes", { minAge: 7 }); expect((await shelf(w.kv))[0]!.minAge).toBe(7);
  });
});

describe("every way round it", () => {
  it("the yes is for the files that were looked at: another release, an old one, or one that came in meanwhile is refused", async () => {
    const { id, release: one } = await make(mum.b); await publish(mum.b, id, one); const two = await change(mum.b, id, "spiky rocks", "pointy rocks"); await publish(mum.b, id, two);
    for (const release of [one, two.slice(0, 32), "", null, `${two} `]) expect([release, (await say(w, id, "yes", { release })).json]).toEqual([release, { error: "another-version" }]);
    expect(await open(id)).toBeNull(); expect((await say(w, id)).ok).toBe(true); expect(await open(id)).toBe(two);
    expect((await mum.b.post(at(id, "put-back"), { n: 1 })).json).toMatchObject({ live: true, waiting: { n: 1 } }); expect(await open(id)).toBe(two);   // going back to one nobody said yes to waits as well
  });
  it("files changed behind the yes are not opened by it", async () => {
    const { id, release } = await make(mum.b), k = `studio:files:${id}:${release}`; await publish(mum.b, id, release); const { gzipSync } = await import("node:zlib");
    await w.kv.set(k, { z: gzipSync(JSON.stringify(starGame().map((f) => ({ ...f, text: f.text.replace("spiky", "nasty") })))).toString("base64") });
    expect((await say(w, id)).json.error).toBe("check-failed"); expect(await open(id)).toBeNull();
  });
  it("only an owner who is logged in, with their password each time: not the family, not a child, not another family, not a key of ours", async () => {
    const { id, release } = await make(mum.b), kid = await mum.addChild("kid", 2016), other = await studioParent(w, "two@x.com"); await publish(mum.b, id, release); const boss = await owner(w);
    for (const b of [mum.b, kid.b, other.b, w.browser()]) { expect((await b.get("/api/family/studio/owner/waiting")).status).toBe(404); expect((await b.post("/api/family/studio/owner/decide", { game: id, release, say: "yes", password: PASSWORD })).status).toBe(404); }
    for (const password of [undefined, "", "not it at all"]) expect((await say(w, id, "yes", { password }, boss)).status).toBe(403);
    for (const b of [{ action: "yes", game: id, release }, { action: "decide", game: id, release, say: "yes" }, { action: "start", game: id }, { action: "found", game: id, release, said: ["yes"] }, { action: "owners", emails: ["maker@x.com"] }]) await admin(b, w.deps());
    expect(await open(id)).toBeNull(); expect((await mum.b.get("/api/family/studio/owner")).status).toBe(404);   // (nor can a key make the family an owner)
    w.advance(31 * 60_000); expect((await boss.b.post("/api/family/studio/owner/decide", { game: id, release, say: "yes", password: PASSWORD })).status).toBe(404); expect(await open(id)).toBeNull();
  });
  it("nothing extra in a request opens it: not publish, put-back, keep, try, back or share", async () => {
    const { id, release } = await make(mum.b), more = { live: 1, yes: { [release]: { at: 1 } }, asked: null, approved: true, minAge: 3, on: true, maker: MAKER, release, n: 1, slug: SLUG, files: starGame() };
    for (const p of ["publish", "put-back", "keep", "try", "back", "share", "newest", "brought"]) { await mum.b.post(at(id, p), more); expect([p, await open(id)]).toEqual([p, null]); }
    expect((await game(id)).yes).toBeUndefined();
  });
  it("the door from canopy brings a version in, and it waits like any other", async () => {
    const { id, release } = await make(mum.b); await putOn(w, mum.b, id, release); const t = (await mum.b.post(at(id, "door"), { open: true })).json.link.split("#door=")[1];
    const r = (await throughTheDoor("POST", t, {}, { publish: true, live: 1, change: { edits: [{ path: "index.html", old: "</body>", new: "<i>x</i></body>" }] } } as never, w.deps())).json as any; expect(r.ok).toBe(true); expect(await open(id)).toBe(release);
    await mum.b.post(at(id, "keep"), { release: r.release }); expect(await open(id)).toBe(release); expect((await publish(mum.b, id, r.release)).json.waiting).toMatchObject({ this: true }); expect(await open(id)).toBe(release);
  });
  it("a stop takes the yes and the link along: a key that allows the game again opens nothing", async () => {
    const { id, release } = await make(mum.b); await putOn(w, mum.b, id, release); await mum.b.post(at(id, "share"), { on: true, release, maker: MAKER }); const { link } = await see(id), word = link.path.split("key=")[1]; expect(await file(`l/${id}.${word}/${release}`)).toBe(200);
    await admin({ action: "stop", game: id }, w.deps()); await admin({ action: "start", game: id }, w.deps()); expect(await open(id)).toBeNull(); expect(await file(`l/${id}.${word}/${release}`)).toBe(404);
    expect((await publish(mum.b, id, release)).json.waiting).toMatchObject({ this: true }); expect((await say(w, id)).ok).toBe(true); expect(await open(id)).toBe(release);
  });
  it("a record that says it is on the site without our yes is not", async () => {
    const { id, release } = await make(mum.b); await publish(mum.b, id, release); const g = await game(id);
    for (const more of [{ live: 1 }, { live: 1, yes: {} }, { live: 1, yes: { ["f".repeat(64)]: { at: 1 } } }] as Partial<Game>[]) { await w.kv.set(`studio:game:${id}`, { ...g, ...more }); await mum.b.post(at(id, "chat"), { session: "11111111-2222-4333-8444-555555555555" }); expect(await open(id)).toBeNull(); }
  });
  it("what we stopped stays stopped: no yes, no asking and no link until we undo it", async () => {
    const { id, release } = await make(mum.b); await publish(mum.b, id, release); await mum.b.post(at(id, "share"), { on: true, release, maker: MAKER }); await admin({ action: "stop", game: id }, w.deps());
    expect(await waits()).toEqual([]); expect((await say(w, id, "yes", { release })).status).toBe(404); expect((await publish(mum.b, id, release)).json).toEqual({ error: "stopped-by-us" }); expect((await mum.b.post(at(id, "share"), { on: true, release, maker: MAKER })).json).toEqual({ error: "stopped-by-us" }); expect(await playedAs(`link-${id}`, w.kv)).toBeNull(); expect(await open(id)).toBeNull();
  });
  it("one of the site's own games: the change waits, and the game on the site stays as it is", async () => {
    const git = gitHome(), playing = async () => { forgetGameState(); return answerFor("flappy", await gameState(w.kv, w.deps().now)); };
    try {
      await admin({ action: "own", email: mum.email, games: ["flappy"] }, w.deps()); const g = (await mum.b.post("/api/family/studio/ours", { bundle: "flappy" })).json, mine = await send(mum.b, g.id, { slug: "flappy", edits: [{ path: "index.html", old: "<title>", new: "<title>New " }] });
      expect((await publish(mum.b, g.id, mine)).json).toMatchObject({ waiting: { this: true } }); expect(await playing()).toEqual({}); expect((await mum.b.post(at(g.id, "share"), { on: true, release: mine })).json).toEqual({ error: "not-this-one" });
      git.change("flappy/index.html", (t) => t.replace("</body>", "<!-- theirs --></body>")); expect((await waits())[0]).toMatchObject({ moved: true, own: "/arcade/flappy/play" }); expect((await say(w, g.id)).json).toEqual({ error: "moved" }); expect(await playing()).toEqual({});
      const r = (await mum.b.post(at(g.id, "newest"))).json; await mum.b.post(at(g.id, "keep"), { release: r.release }); await publish(mum.b, g.id, r.release); expect(await playing()).toEqual({}); expect((await say(w, g.id, "yes", { minAge: 13 })).json).toEqual({ error: "age-in-git" }); expect((await say(w, g.id)).ok).toBe(true); expect((await playing())!.release).toBe(r.release);
    } finally { git.done(); }
  });
});

describe("the family's own link", () => {
  const share = async (id: string, release: string, more: object = {}) => mum.b.post(at(id, "share"), { on: true, release, maker: MAKER, ...more });
  const parts = (path: string) => { const u = new URL(path, "https://x"); return { id: u.pathname.split("/")[2]!, word: u.searchParams.get("key")! }; };
  it("plays exactly that version for whoever has it, is on no list, and ends at once", async () => {
    const { id, release } = await make(mum.b), r = await share(id, release), { word } = parts(r.json.link.path); expect(r.json.link).toMatchObject({ this: true }); expect(await open(id)).toBeNull(); expect(await waits()).toEqual([]);
    expect(await file(`l/${id}.${word}/${release}`)).toBe(200); for (const p of [`l/${id}/${release}`, `l/${id}./${release}`, `l/${id}.${word}x/${release}`, `l/${id}.undefined/${release}`, `l/${id}.${word}/${"0".repeat(64)}`, `p/${id}/${release}`]) expect([p, await file(p)]).toEqual([p, 404]);
    const two = await change(mum.b, id, "spiky rocks", "pointy rocks"); expect(await file(`l/${id}.${word}/${two}`)).toBe(404); expect((await see(id)).link.this).toBe(false);
    expect(parts((await share(id, two, { same: true })).json.link.path).word).toBe(word); expect(await file(`l/${id}.${word}/${two}`)).toBe(200);
    const fresh = parts((await share(id, two)).json.link.path).word; expect(fresh).not.toBe(word); expect(await file(`l/${id}.${word}/${two}`)).toBe(404);
    expect((await mum.b.post(at(id, "share"), { on: false })).json.link).toBeNull(); expect(await file(`l/${id}.${fresh}/${two}`)).toBe(404);
  });
  it("without the studio no link works, the grown-up can still end it, and an owner sees which games have one", async () => {
    const { id, release } = await make(mum.b), { word } = parts((await share(id, release)).json.link.path), at1 = `l/${id}.${word}/${release}`, list = async () => (await (await owner(w)).b.get("/api/family/studio/owner")).json.linked;
    expect(await list()).toEqual([{ id, title: "Star Catcher", emoji: expect.any(String), maker: MAKER }]); await changeAccess("take", mum.email, w.deps()); expect(await file(at1)).toBe(404); expect(await playedAs(`link-${id}`, w.kv)).toBeNull();
    await changeAccess("give", mum.email, w.deps()); expect(await file(at1)).toBe(200); await changeAccess("take", mum.email, w.deps()); await mum.addChild("kid", 2016); await mum.b.post("/api/family/switch", { username: "kid" });   // the child is signed in on the same device
    expect((await mum.b.post(at(id, "share"), { on: false })).json.link).toBeNull(); expect(await list()).toEqual([]); await changeAccess("give", mum.email, w.deps()); expect(await file(at1)).toBe(404); expect(w.kv.dump()["studio:linked"]).toBeUndefined();
  });
  it("only the family's grown-up makes one; a child of theirs keeps its save through it, and there is no leaderboard", async () => {
    const { id, release } = await make(mum.b), kid = await mum.addChild("kid", 2016); expect((await kid.b.post(at(id, "share"), { on: true, release, maker: MAKER })).status).toBe(401); expect((await share(id, release, { maker: "Realname" })).json).toEqual({ error: "pick-a-name" });
    await share(id, release); expect((await kid.b.post("/api/family/save", { game: `link-${id}`, value: "1", base: 0 })).ok).toBe(true); expect((await kid.b.post("/api/family/save", { game: `made-${id}`, value: "1", base: 0 })).ok).toBe(false);
    expect((await kid.b.post("/api/scores", { game: `made-${id}-hi-main`, score: 5 })).status).toBe(400); expect((await kid.b.post("/api/scores", { game: `link-${id}-hi-main`, score: 5 })).status).toBe(400);
  });
});

describe("our agent looks first", () => {
  it("reads the files that wait and writes what it found, for that version only; it never decides", async () => {
    const { id, release } = await make(mum.b), d = w.deps(); expect((await admin({ action: "look", game: id }, d)).status).toBe(404); await publish(mum.b, id, release);
    const l = (await admin({ action: "look", game: id }, d)).json as any; expect(l).toMatchObject({ release, slug: SLUG, minAge: 5, errors: [] }); expect(l.files.map((f: any) => f.path)).toContain("index.html");
    for (const b of [{ release: "f".repeat(64), said: ["fine"] }, { release, said: [] }, { release }]) expect((await admin({ action: "found", game: id, ...b }, d)).status).toBe(400);
    expect((await admin({ action: "found", game: id, release, said: ["It starts and can be won.", "x".repeat(900)] }, d)).status).toBe(200);
    const [v] = await waits(); expect(v.found.said[0]).toBe("It starts and can be won."); expect(v.found.said[1]).toHaveLength(400); expect(await open(id)).toBeNull(); expect(JSON.stringify(await see(id))).not.toContain("can be won");
    const two = await change(mum.b, id, "spiky rocks", "pointy rocks"); await publish(mum.b, id, two); expect((await waits())[0].found).toBeNull();
  });
});
