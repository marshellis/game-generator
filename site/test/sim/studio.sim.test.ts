// The game studio, end to end on the server: who gets in, what Game Maker may do, and what a grown-up may put on the site (docs/studio.md).
import { generateKeyPairSync, verify } from "node:crypto";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { changeAccess, setLimits, setOwners, limits } from "../../src/lib/studio/access";
import { admin } from "../../src/lib/studio/admin";
import { assertion, canopyLine, setLine } from "../../src/lib/studio/canopy";
import { today } from "../../src/lib/studio/chat";
import { exportStudio, shelf } from "../../src/lib/studio/games";
import { forgetWaiting } from "../../src/lib/studio/forget";
import { NOTICE_VERSION } from "../../src/lib/studio/notice";
import { draftToken, hidesErrors, serve, servedHere, spokenAbout, watched } from "../../src/lib/studio/serve";
import { publicJwk } from "../../src/lib/report/canopy";
import { setMailer } from "../../src/lib/mail";
import { at, change, fakeCanopy, make, MAKER, picture, PICTURE, publish, putOn, send, SESSION, SLUG, starGame, studioParent, studioRoutes } from "./studio";
import { Parent, PASSWORD } from "./actors";
import { flush, openTab } from "./dom";
import { createWorld, type World } from "./world";

let w: World, canopy: ReturnType<typeof fakeCanopy>;
beforeEach(() => { w = createWorld(); canopy = fakeCanopy(); });
afterEach(() => { setLine(undefined); setMailer(undefined); });
const get = (p: string) => serve(p.replace("/arcade/_g/", ""), w.deps());
const livePath = async (id: string, file = "index.html") => `p/${id}/${(await shelf(w.kv)).find((g) => g.id === id)?.release ?? "0".repeat(64)}/${file}`;

describe("who gets in", () => {
  it("nobody without it can tell that there is a studio: every route answers like an address that does not exist", async () => {
    const mum = await studioParent(w), { id } = await make(mum.b);
    const other = await Parent.signup(w, "other@x.com"), kid = await other.addChild("other-kid", 2016), alone = w.browser(); await alone.post("/api/auth/signup", { username: "alone", pin: "1234" });
    const nowhere = await w.browser().get("/api/family/no-such-thing");
    expect(studioRoutes(id).length).toBeGreaterThan(14);
    for (const b of [w.browser(), other.b, kid.b, alone]) for (const [m, url] of studioRoutes(id)) {
      const r = await b.request(m, url, m === "GET" ? undefined : { release: "x", password: PASSWORD, action: "give", email: "other@x.com", version: NOTICE_VERSION });
      expect([url, r.status, r.json]).toEqual([url, nowhere.status, nowhere.json]);
    }
    expect((await other.household()).json.links).toBeUndefined(); expect((await kid.b.get("/api/me")).json.studio).toBeUndefined();
    expect(canopy.subs).toEqual([]); expect(w.kv.dump()["studio:access"]).toSatisfy((a: object) => Object.keys(a).length === 1);
  });
  it("a family with the studio cannot reach another family's games", async () => {
    const a = await studioParent(w), b = await studioParent(w, "two@x.com"), { id, release } = await make(a.b); await putOn(w, a.b, id, release);
    for (const [m, url] of studioRoutes(id).filter(([, u]) => u.includes(id))) expect([url, (await b.b.request(m, url, m === "GET" ? undefined : { release, maker: MAKER, password: PASSWORD, session: SESSION, slug: SLUG, files: starGame() })).status]).toEqual([url, 404]);
    expect((await b.b.get("/api/family/studio")).json.games).toEqual([]); expect(await shelf(w.kv)).toHaveLength(1);
  });
  it("nothing is typed before the grown-up said yes: no game, no pass, and a child cannot say it for them", async () => {
    const mum = await studioParent(w, "maker@x.com", false), kid = await mum.addChild("kid", 2016);
    for (const b of [mum.b, kid.b]) for (const p of ["games", "pass"]) expect([(await b.post(`/api/family/studio/${p}`)).status, (await b.post(`/api/family/studio/${p}`)).json]).toEqual([403, { error: "agree-first" }]);
    expect((await kid.b.post("/api/family/studio/agree", { version: NOTICE_VERSION })).status).toBe(401);
    expect((await mum.b.post("/api/family/studio/agree", { version: "2020-01-01" })).status).toBe(409);
    expect(canopy.subs).toEqual([]);
    expect((await mum.b.post("/api/family/studio/agree", { version: NOTICE_VERSION })).ok).toBe(true);
    expect((await kid.b.post("/api/family/studio/pass")).ok).toBe(true);
    // The words changed since: everything waits for a new yes.
    const k = Object.keys(w.kv.dump()).find((x) => x.startsWith("studio:family:"))!, f = (await w.kv.get<any>(k))!; await w.kv.set(k, { ...f, agreed: { ts: 1, textVersion: "older" } });
    expect((await kid.b.post("/api/family/studio/pass")).json).toEqual({ error: "agree-first" });
  });
  it("a grown-up who has not said yes by email for the family cannot open the studio either", async () => {
    setMailer(async () => true); const mum = await Parent.signup(w, "new@x.com"); await changeAccess("give", "new@x.com", w.deps());
    expect((await mum.b.post("/api/family/studio/agree", { version: NOTICE_VERSION })).json).toEqual({ error: "consent-needed" });
  });
  it("the made-up id is the same for a family every time and on every device, another for another family, and says nothing", async () => {
    const mum = await studioParent(w), kid = await mum.addChild("kid", 2016), two = await studioParent(w, "two@x.com");
    await mum.b.post("/api/family/studio/pass"); w.advance(30 * 86400e3); await kid.b.post("/api/family/studio/pass"); await two.b.post("/api/family/studio/pass");
    expect(canopy.subs[0]).toBe(canopy.subs[1]); expect(canopy.subs[2]).not.toBe(canopy.subs[0]);
    const hid = (await mum.login()).json.household.id;
    expect(canopy.subs[0]).toMatch(/^family-[0-9a-f]{32}$/); expect(canopy.subs[0]).not.toContain(hid);
  });
});

describe("taking it away", () => {
  it("stops chats, building and publishing at once; the games stay, and the grown-up can still take them down and delete them", async () => {
    const mum = await studioParent(w), kid = await mum.addChild("kid", 2016), { id, release } = await make(kid.b); await putOn(w, mum.b, id, release);
    await changeAccess("take", mum.email, w.deps());
    for (const [m, p, body] of [["POST", "pass", {}], ["POST", "games", {}], ["GET", `games/${id}/files`], ["POST", `games/${id}/try`, { slug: SLUG, files: starGame() }], ["POST", `games/${id}/keep`, { release }], ["POST", `games/${id}/publish`, { release, maker: MAKER }], ["POST", `games/${id}/put-back`, { n: 1 }]] as const)
      expect([p, (await mum.b.request(m, `/api/family/studio/${p}`, body)).json]).toEqual([p, { error: "paused" }]);
    const see = (await mum.b.get("/api/family/studio")).json; expect(see).toMatchObject({ access: false, chat: { ok: false, why: "paused" } }); expect(see.games).toHaveLength(1);
    expect((await get(await livePath(id))).status).toBe(200);
    expect((await mum.b.post(at(id, "down"))).ok).toBe(true); expect(await shelf(w.kv)).toEqual([]);
    expect((await mum.b.delete(at(id), { password: "wrong-password" })).status).toBe(403); expect((await mum.b.delete(at(id), { password: PASSWORD })).ok).toBe(true);
    expect((await mum.b.get("/api/family/studio")).status).toBe(404);   // nothing left to see
    expect(Object.keys(w.kv.dump()).filter((k) => /^studio:(game|files):/.test(k))).toEqual([]);
    await changeAccess("give", mum.email, w.deps()); expect((await kid.b.post("/api/family/studio/pass")).ok).toBe(true);
  });
});

describe("the owners", () => {
  it("give and take access and stop a game from their own page, with the password; an address alone is not enough", async () => {
    const boss = await Parent.signup(w, "boss@x.com"), mum = await Parent.signup(w, "maker@x.com");
    expect(await setOwners(w.kv, ["Boss@x.com "])).toBe(true); expect(await setOwners(w.kv, ["nope"])).toBe(false);
    expect((await boss.household()).json.links).toEqual([{ href: "/studio/review", label: "Games that wait for your yes", owner: true }, { href: "/studio/access", label: "Who has the game studio", owner: true }]);
    const own = (body: object, b = boss.b) => b.post("/api/family/studio/owner", body);
    expect((await own({ action: "give", email: "maker@x.com" })).status).toBe(403); expect((await own({ action: "give", email: "maker@x.com", password: "not it at all" })).status).toBe(403);
    expect((await own({ action: "give", email: "nobody@x.com", password: PASSWORD })).json).toEqual({ error: "no-such-account" });
    expect((await own({ action: "give", email: " Maker@X.com", password: PASSWORD })).json.families).toMatchObject([{ email: "maker@x.com", since: w.now, games: 0 }]);
    expect((await mum.household()).json.links).toEqual([{ href: "/studio", label: "Game studio" }]);
    await mum.b.post("/api/family/studio/agree", { version: NOTICE_VERSION }); const { id, release } = await make(mum.b); await putOn(w, mum.b, id, release, {}, boss);
    expect((await own({ action: "stop", game: id })).json.live).toEqual([]); expect((await own({ action: "stop", game: "0123456789ab" })).status).toBe(404);
    expect((await publish(mum.b, id, release)).json).toEqual({ error: "stopped-by-us" }); expect((await mum.b.post(at(id, "put-back"), { n: 1 })).json).toEqual({ error: "stopped-by-us" });
    expect((await own({ action: "take", email: "maker@x.com", password: PASSWORD })).json.families).toEqual([]);
    w.advance(31 * 60_000); expect((await boss.b.get("/api/family/studio/owner")).status).toBe(404);
    // Somebody who makes an account with an owner's address but cannot open its mail is nobody.
    const w2 = createWorld(); setMailer(async () => true); const thief = await Parent.signup(w2, "boss@x.com"); await setOwners(w2.kv, ["boss@x.com"]);
    expect((await thief.b.get("/api/family/studio/owner")).status).toBe(404);
  });
  it("our own machines can do the same, and set the limits; a limit out of bounds is refused", async () => {
    await Parent.signup(w, "maker@x.com"); const d = w.deps(); expect((await admin({ action: "owners" }, d)).status).toBe(400);
    expect((await admin({ action: "owners", emails: ["boss@x.com"] }, d)).json).toMatchObject({ owners: 1 });
    expect((await admin({ action: "give", email: "maker@x.com" }, d)).json).toMatchObject({ families: [{ email: "maker@x.com" }] });
    expect((await admin({ action: "limits", limits: { messagesPerDay: 5 } }, d)).json).toMatchObject({ limits: { messagesPerDay: 5 } });
    for (const bad of [{}, { messagesPerDay: -1 }, { messagesPerDay: 1e9 }, { nope: 1 }, { games: "3" }, null]) expect(await setLimits(w.kv, bad)).toBeNull();
    expect((await limits(w.kv)).messagesPerDay).toBe(5);
    for (const b of [{ action: "x" }, { action: "own", email: "maker@x.com", games: ["nope"] }]) expect((await admin(b, d)).status).toBe(400);
    for (const b of [{ action: "give", email: "no@x.com" }, { action: "stop", game: "x" }]) expect((await admin(b, d)).status).toBe(404);
  });
});

describe("the daily number of messages", () => {
  it("counts what the family typed today, on its own calendar, and stops at the limit; tomorrow it goes on", async () => {
    await setLimits(w.kv, { messagesPerDay: 3 }); const mum = await studioParent(w), { id } = await make(mum.b), pass = () => mum.b.post("/api/family/studio/pass");
    await mum.b.post(at(id, "chat"), { session: SESSION });
    canopy.typed.push(w.now - 86400e3 * 2, w.now, w.now); expect((await pass()).ok).toBe(true); expect(canopy.asked.at(-1)).toEqual([SESSION]);
    expect((await mum.b.get("/api/family/studio")).json.chat).toEqual({ ok: true, left: 1 });
    canopy.typed.push(w.now); const r = await pass(); expect([r.status, r.json]).toEqual([429, { error: "enough-today" }]);
    expect((await mum.b.post("/api/family/studio/games")).json).toEqual({ error: "enough-today" });
    expect(await change(mum.b, id, "Dodge the spiky rocks.", "Dodge the pointy rocks.")).toHaveLength(64);   // the last message still gets its answer
    w.advance(86400e3); await mum.login(); expect((await pass()).ok).toBe(true);
  });
  it("no way round it: a conversation put away still counts, one opened meanwhile is not lost, and midnight in an open page changes nothing", async () => {
    const two = SESSION.replace(/^1/, "2"), mum = await studioParent(w), { id } = await make(mum.b), left = async () => (await mum.b.get("/api/family/studio")).json.chat.left as number, all = await left(), pass = () => mum.b.post("/api/family/studio/pass");
    await mum.b.post(at(id, "chat"), { session: SESSION }); canopy.typed.push(w.now, w.now); await pass(); expect(await left()).toBe(all - 2);
    canopy.typed.length = 0; await pass(); expect(await left()).toBe(all - 2);                                                    // put away in the panel
    canopy.other[two] = [w.now]; canopy.whileAsked = async () => { canopy.whileAsked = null; await mum.b.post(at(id, "chat"), { session: two }); };
    await pass(); await pass(); expect(await left()).toBe(all - 3);
    w.advance(86400e3); await mum.login(); canopy.other[two] = [w.now, w.now, w.now, w.now]; await pass(); expect(await left()).toBe(all - 4);   // the page said nothing today
  });
  it("a version that comes in while its game is deleted leaves nothing behind", async () => {
    const mum = await studioParent(w);
    for (const first of [0, 1]) for (const late of [0, 1, 5, 20]) {
      const { id } = await make(mum.b), files = [...starGame(), { path: "x.txt", text: `new ${first}${late}` }], wait = async () => { for (let i = 0; i < late; i++) await null; };
      const go = [() => mum.b.post(at(id, "try"), { slug: SLUG, files }), () => mum.b.request("DELETE", at(id), { password: PASSWORD })];
      const [a] = [go[first]!()]; await wait(); await Promise.all([a, go[1 - first]!()]);
      expect(Object.keys(w.kv.dump()).filter((k) => k.startsWith("studio:files:") || k.startsWith("studio:game:"))).toEqual([]);
    }
  });
  it("a family with many big games still gets its download, and is told what did not fit", async () => {
    const mum = await studioParent(w), noise = (n: number) => Array.from({ length: n }, (_, i) => ((i * 7919) % 36).toString(36)).join("");
    for (let i = 0; i < 9; i++) await make(mum.b, [...starGame(), { path: "words.txt", text: `${i}${noise(270_000)}` }]);
    const out = (await exportStudio(Object.keys(w.kv.dump()["studio:access"] as object)[0]!, w.deps())) as any; expect(JSON.stringify(out).length).toBeLessThan(2_600_000);
    expect(out.games).toHaveLength(9); expect(out.games.some((g: any) => g.files)).toBe(true); expect(out.games.some((g: any) => /privacy@/.test(g.filesLeftOut))).toBe(true);
  });
  it("canopy not answering: no pass, or the last count stands", async () => {
    await setLimits(w.kv, { messagesPerDay: 1 }); const mum = await studioParent(w); canopy.down = true;
    expect((await mum.b.post("/api/family/studio/pass")).json).toEqual({ error: "chat-not-available" });
    setLine(null); expect((await mum.b.post("/api/family/studio/pass")).status).toBe(503);
  });
  it("too many versions in a day stop too, and so do too many games", async () => {
    await setLimits(w.kv, { buildsPerDay: 1, games: 1 }); const mum = await studioParent(w), { id, release } = await make(mum.b);
    expect((await mum.b.post(at(id, "try"), { slug: SLUG, files: starGame() })).json).toEqual({ error: "enough-today" });
    expect((await mum.b.post(at(id, "keep"), { release })).ok).toBe(true); expect((await mum.b.post("/api/family/studio/games")).json).toEqual({ error: "too-many-games" });
  });
  it("the day starts at the family's midnight", () => {
    const t = today("America/Denver", Date.UTC(2026, 11, 29, 6, 30)); expect(t.day).toBe("2026-12-28"); expect(new Date(t.since).toISOString()).toBe("2026-12-28T06:59:00.000Z");
  });
});

describe("making and changing", () => {
  it("make it, change it twice, leave, and go on from another device weeks later", async () => {
    const mum = await studioParent(w), kid = await mum.addChild("kid", 2016), { id } = await make(kid.b);
    await kid.b.post(at(id, "chat"), { session: SESSION });
    await change(kid.b, id, "Dodge the spiky rocks.", "Dodge the pointy rocks."); await change(kid.b, id, "#6ee7ff", "#ff00aa");
    w.advance(20 * 86400e3); const tablet = await mum.handDevice("kid"), see = (await tablet.b.get("/api/family/studio")).json;
    expect(see.games).toMatchObject([{ id, title: "Star Catcher", playable: true, live: false }]);
    const g = (await tablet.b.get(at(id))).json; expect(g).toMatchObject({ session: SESSION, slug: SLUG }); expect(g.drafts).toHaveLength(3);
    const f = (await tablet.b.get(at(id, "files"))).json; expect(f.slug).toBe(SLUG); expect(f.files[0].text).toContain("pointy rocks"); expect(f.files[0].text).toContain("#ff00aa");
    await change(tablet.b, id, "pointy rocks", "round rocks");
    const first = g.drafts.at(-1).release; await tablet.b.post(at(id, "back"), { release: first });
    expect((await tablet.b.get(at(id, "files"))).json.files[0].text).toContain("Dodge the spiky rocks."); expect(await change(tablet.b, id, "spiky", "fluffy")).toHaveLength(64);
  });
  it("a broken version is told, never shown: the good one stays, and the next edits go on from what was sent", async () => {
    const mum = await studioParent(w), { id, release } = await make(mum.b), tryIt = (body: object) => mum.b.post(at(id, "try"), { slug: SLUG, ...body });
    const bad = (await tryIt({ edits: [{ path: "index.html", old: "let state", new: "localStorage.x = 1; let state" }] })).json;
    expect(bad.ok).toBe(false); expect(bad.errors[0]).toMatch(/^index\.html:\d+: keeps its own storage/);
    expect((await mum.b.get(at(id))).json.draft.release).toBe(release);
    expect((await tryIt({ edits: [{ path: "index.html", old: "localStorage.x = 1; ", new: "" }] })).json).toMatchObject({ ok: true, release });
    // Passed the check but not kept (it failed in the browser): still not the game they see.
    const t = (await tryIt({ edits: [{ path: "index.html", old: "let state", new: "nope(); let state" }] })).json; expect(t.ok).toBe(true); expect((await mum.b.get(at(id))).json.draft.release).toBe(release);
    expect((await mum.b.get(at(id, "files"))).json.files[0].text).not.toContain("nope()"); expect((await mum.b.post(at(id, "keep"), { release: t.release })).status).toBe(409);
  });
  it.each<[string, (f: any[]) => unknown, RegExp]>([
    ["no files", () => [], /whole game/], ["not a list", () => "x", /whole game/], ["junk", () => [{ path: 1 }], /path and a text/], ["twice", (f) => [...f, f[0]], /twice/],
    ["too big", (f) => [...f, { path: "big.js", text: "x".repeat(1_600_000) }], /KB in all/], ["too many", (f) => Array.from({ length: 81 }, (_, i) => ({ path: `${i}.txt`, text: "x" })), /at most 80/],
    ["outside address", (f) => [...f, { path: "a.js", text: 'fetch("https://evil.example.com/x")' }], /another site/], ["out of the folder", (f) => [...f, { path: "../../x.js", text: "1" }], /never outside/],
    ["a picture that is not text", (f) => [...f, { path: "a.png", text: "PNG" }], /do not go in here/], ["camera", (f) => f.map((x) => (x.path === "game.json" ? { ...x, text: x.text.replace('"isolated": true,', '"isolated": true, "capabilities": {"camera": true},') } : x)), /camera/],
    ["online", (f) => f.map((x) => (x.path === "game.json" ? { ...x, text: x.text.replace('"max": 1 }', '"max": 2, "online": true }') } : x)), /online/],
    ["a library the site does not have", (f) => [...f, { path: "a.js", text: 'load("/arcade/_lib/three-9.9.9/three.min.js")' }], /three-9\.9\.9.*not one of the site's shared libraries/],
    ["another slug inside", (f) => f.map((x) => (x.path === "game.json" ? { ...x, text: x.text.replace('"slug": "star-catcher"', '"slug": "flappy"') } : x)), /folder's name/],
  ])("refuses %s, in words", async (_n, broken, words) => {
    const mum = await studioParent(w), { id } = (await mum.b.post("/api/family/studio/games")).json, r = await mum.b.post(at(id, "try"), { slug: SLUG, files: broken(starGame()) });
    expect(r.status).toBe(200); expect(r.json.ok).toBe(false); expect(r.json.errors.join("\n")).toMatch(words); expect((await mum.b.get(at(id))).json.draft).toBeNull();
  });
  it("edits: `old` exactly once, all or nothing; and only to the game that is open", async () => {
    const mum = await studioParent(w), { id } = await make(mum.b), tryIt = async (body: object) => (await mum.b.post(at(id, "try"), { slug: SLUG, ...body })).json.errors?.[0];
    expect(await tryIt({ edits: [{ path: "index.html", old: "const", new: "let" }] })).toMatch(/times, and must be there exactly once/); expect(await tryIt({ edits: [{ path: "index.html", old: "not in there", new: "" }] })).toMatch(/0 times/);
    expect(await tryIt({ edits: [{ path: "nope.js", old: "a", new: "b" }] })).toMatch(/there is no nope\.js/); expect(await tryIt({ edits: [] })).toMatch(/a list of/); expect(await tryIt({ edits: [null] })).toMatch(/needs path/);
    expect(await tryIt({ slug: "other-game", files: starGame() })).toMatch(/has "star-catcher" open/); expect(await tryIt({ slug: "../x", files: starGame() })).toMatch(/^slug/);
  });
  it("whole files are added, replaced and removed without sending the rest", async () => {
    const mum = await studioParent(w), { id } = await make(mum.b), tryIt = async (change: object) => (await mum.b.post(at(id, "try"), { slug: SLUG, change })).json;
    const paths = async () => (await mum.b.get(at(id, "files"))).json.files.map((f: any) => f.path).sort();
    const a = await tryIt({ files: [{ path: "js/a.js", text: "let a = 1;" }], edits: [{ path: "js/a.js", old: "1", new: "2" }] }); expect(a.ok).toBe(true); await mum.b.post(at(id, "keep"), { release: a.release });
    expect(await paths()).toEqual(["cover.svg", "game.json", "index.html", "js/a.js"]); expect((await mum.b.get(at(id, "files") + "?paths=js%2Fa.js")).json).toEqual({ slug: SLUG, files: [{ path: "js/a.js", text: "let a = 2;" }], assets: [] });
    const b = await tryIt({ files: [{ path: "js/a.js", text: "let b;" }], remove: [] }); expect(b.ok).toBe(true); const c = await tryIt({ remove: ["js/a.js"] }); expect(c.ok).toBe(true); await mum.b.post(at(id, "keep"), { release: c.release });
    expect(await paths()).toEqual(["cover.svg", "game.json", "index.html"]); expect((await tryIt({ remove: ["nope.js"] })).errors[0]).toMatch(/no nope\.js/); expect((await tryIt({})).errors[0]).toMatch(/nothing to change/); expect((await tryIt({ files: "x" })).errors[0]).toMatch(/a list/);
  });
  it("Game Maker reads what a game can use, and of a big game first the names of its big files", async () => {
    const mum = await studioParent(w), { id } = await make(mum.b, [...starGame(), { path: "big.js", text: `let x = "${"y ".repeat(150_000)}";` }]);
    const r = (await mum.b.get(at(id, "files"))).json; expect(r.files.find((f: any) => f.path === "big.js")).toEqual({ path: "big.js", bytes: 300_011 }); expect(r.files.filter((f: any) => f.text)).toHaveLength(3);
    expect(r.kit.libraries.map((l: any) => l.src)).toContain("/arcade/_lib/three-0.128.0/three.min.js"); expect(r.kit.limits.kilobytesOfText).toBe(1500);
    expect((await mum.b.get(at(id, "files") + "?paths=big.js")).json.files[0].text).toHaveLength(300_011);
  });
  it("keeps the last few versions and throws the files of the others away", async () => {
    await setLimits(w.kv, { draftsKept: 2 }); const mum = await studioParent(w), { id, release } = await make(mum.b); await putOn(w, mum.b, id, release);
    let last = "Dodge the spiky rocks."; for (const n of ["one", "two", "three"]) { await change(mum.b, id, last, `Rocks ${n}.`); last = `Rocks ${n}.`; }
    expect((await mum.b.get(at(id))).json.drafts).toHaveLength(2); expect(Object.keys(w.kv.dump()).filter((k) => k.startsWith("studio:files:"))).toHaveLength(3);   // two drafts, and the one on the site
    expect((await get(await livePath(id))).body).toContain("spiky");
  });
});

describe("deleting what was typed", () => {
  const forgetting = async () => ((await admin({}, w.deps())).json as any).forgetting;
  it("the grown-up's button, with the password: canopy is asked, the games stay, and their old conversation is forgotten", async () => {
    const mum = await studioParent(w), kid = await mum.addChild("kid", 2016), { id } = await make(mum.b); await mum.b.post(at(id, "chat"), { session: SESSION }); await mum.b.post("/api/family/studio/pass"); const sub = canopy.subs[0];
    expect((await kid.b.post("/api/family/studio/forget", { password: PASSWORD })).status).toBe(401); expect((await mum.b.post("/api/family/studio/forget", { password: "wrong-one" })).ok).toBe(false); expect(canopy.forgot).toEqual([]);
    expect((await mum.b.post("/api/family/studio/forget", { password: PASSWORD })).json).toEqual({ done: true }); expect(canopy.forgot).toEqual([sub]); expect((await mum.b.get(at(id))).json).toMatchObject({ session: null, playable: true });
  });
  it("deleting the family deletes them too; canopy down: asked again until it is done", async () => {
    const mum = await studioParent(w); await make(mum.b); await mum.b.post("/api/family/studio/pass"); const sub = canopy.subs[0]!; canopy.down = true;
    expect((await mum.b.delete("/api/family/household", { password: PASSWORD })).ok).toBe(true); expect(await forgetting()).toBe(1); expect(await forgetWaiting(w.deps())).toBe(1);
    canopy.down = false; expect(await forgetWaiting(w.deps())).toBe(0); expect(canopy.forgot).toEqual([sub]); expect(Object.keys(w.kv.dump()).filter((k) => k === "studio:forget")).toEqual([]);
  });
  it("the request is the one canopy's contract asks for, and only its word that somebody is gone counts", async () => {
    const { privateKey, publicKey } = generateKeyPairSync("ed25519"), sent: [string, any][] = []; let answer: object = {};
    const l = canopyLine(privateKey, (async (u: string, i: any) => { sent.push([u, i]); return Response.json(answer); }) as never), now = 1_800_000_000_000;
    answer = { results: [{ sub: "a", status: "erased" }, { sub: "b", status: "not_found" }, { sub: "c", status: "refused" }, { sub: "z", status: "erased" }] }; expect(await l.forget(["a", "b", "c"], now)).toEqual(["a", "b"]); answer = { ok: true }; expect(await l.forget(["a"], now)).toBeNull();
    const [url, init] = sent[0]!, [head, body, sig] = (init.body as string).split("."), read = (x: string) => JSON.parse(Buffer.from(x, "base64url").toString()); expect(url).toBe("https://canopy.dimagi.com/api/sites/contacts/erase"); expect(init.headers["content-type"]).toBe("application/jwt");
    expect(read(head!)).toMatchObject({ typ: "canopy-contact-erase+jwt", alg: "EdDSA", kid: expect.any(String) }); expect(read(body!)).toEqual({ iss: "marshellis-games", aud: url, iat: now / 1000, exp: now / 1000 + 60, jti: expect.stringMatching(/.{16}/), subs: ["a", "b", "c"], canopy_workspace: "marshellis" });
    expect(verify(null, Buffer.from(`${head}.${body}`), publicKey, Buffer.from(sig!, "base64url"))).toBe(true);
  });
});

describe("pictures and sounds", () => {
  const add = (b: any, id: string, a: object = PICTURE) => b.post(at(id, "assets"), a), stored = () => Object.keys(w.kv.dump()).filter((k) => k.startsWith("studio:asset:")).length;
  const uses = { edits: [{ path: "index.html", old: "</body>", new: '<img src="dragon.png"></body>' }] };
  const file = (src: string, range?: string) => serve(src.replace("/arcade/_g/", ""), { ...w.deps(), range });
  it("added on the page, told to Game Maker by name only, and served locked in with the game, before and after publishing", async () => {
    const mum = await studioParent(w), { id } = await make(mum.b), g = (await add(mum.b, id)).json; expect(g.assets).toEqual([{ path: "dragon.png", bytes: 70, size: "1x1", kind: "picture", src: expect.any(String) }]);
    const bytes = Buffer.from(PICTURE.data, "base64"), r = await file(g.assets[0].src); expect(r).toMatchObject({ status: 200, headers: { "content-type": "image/png" } }); expect(Buffer.from(r.body as Uint8Array)).toEqual(bytes); expect(r.headers["Content-Security-Policy"]).toContain("sandbox");
    const read = (await mum.b.get(at(id, "files"))).json; expect(read.assets).toEqual([{ path: "dragon.png", kind: "picture", bytes: 70, size: "1x1" }]); expect(JSON.stringify(read)).not.toContain(PICTURE.data);
    const release = await send(mum.b, id, { slug: SLUG, change: uses }); const now = (await mum.b.get(at(id))).json;
    expect((await file(now.draft.src.replace("index.html", "dragon.png"))).status).toBe(200); expect((await mum.b.get(at(id, "check"))).json.assets).toHaveLength(1);
    expect((await get(`p/${id}/${release}/dragon.png`)).status).toBe(404); expect((await putOn(w, mum.b, id, release)).ok).toBe(true); expect((await get(await livePath(id, "dragon.png"))).status).toBe(200);
    await mum.b.post(at(id, "down")); expect((await get(`p/${id}/${release}/dragon.png`)).status).toBe(404);
  });
  it("a part of a file, as Safari asks for a sound", async () => {
    const mum = await studioParent(w), { id } = await make(mum.b), src = (await add(mum.b, id)).json.assets[0].src, len = async (range: string) => { const r = await file(src, range); return [r.status, r.body.length, r.headers["content-range"]]; };
    expect(await len("bytes=0-1")).toEqual([206, 2, "bytes 0-1/70"]); expect(await len("bytes=60-")).toEqual([206, 10, "bytes 60-69/70"]); expect(await len("bytes=-5")).toEqual([206, 5, "bytes 65-69/70"]); expect(await len("bytes=0-999")).toEqual([206, 70, "bytes 0-69/70"]);
    expect(await len("bytes=70-")).toEqual([416, 0, "bytes */70"]); expect(await len("bytes=9-3")).toEqual([416, 0, "bytes */70"]); expect((await len("bytes=0-1,4-5"))[0]).toBe(200); expect((await len("lines=1-2"))[0]).toBe(200);
  });
  it("an old version keeps its old picture, going back brings it back, and what nothing uses is thrown away", async () => {
    const mum = await studioParent(w), { id } = await make(mum.b); await add(mum.b, id); const one = await send(mum.b, id, { slug: SLUG, change: uses });
    await add(mum.b, id, picture("dragon.png", "new")); await add(mum.b, id, picture("other.png", "x")); const two = await send(mum.b, id, { slug: SLUG, change: { same: true } }); expect(two).not.toBe(one); expect(stored()).toBe(3);
    const g = (await mum.b.post(at(id, "back"), { release: one })).json; expect(g.assets.map((a: any) => [a.path, a.bytes])).toEqual([["dragon.png", 70], ["other.png", 71]]); expect((await mum.b.get(at(id, "files"))).json.files).toHaveLength(3);
    await mum.b.post(at(id, "drop"), { path: "other.png" }); expect(stored()).toBe(3);   // the second version still has it
    await setLimits(w.kv, { draftsKept: 1 }); await mum.b.post(at(id, "drop"), { path: "dragon.png" }); await send(mum.b, id, { slug: SLUG, change: { edits: [{ path: "index.html", old: '<img src="dragon.png">', new: "" }] } }); expect(stored()).toBe(0);
    await add(mum.b, id); await mum.b.delete(at(id), { password: PASSWORD }); expect(stored()).toBe(0);
  });
  it.each<[string, object, string]>([
    ["a page called a picture", { path: "a.png", data: Buffer.from("<html>").toString("base64") }, "not-that-kind"], ["a program", { path: "a.wasm", data: "AGFzbQ==" }, "file-name"], ["a page", { path: "a.html", data: "PGh0bWw+" }, "file-name"], ["a picture with code", { path: "a.svg", data: "PHN2Zz4=" }, "file-name"],
    ["a way out of the folder", { ...PICTURE, path: "../a.png" }, "file-name"], ["a folder", { ...PICTURE, path: "a/b.png" }, "file-name"], ["the file's own name", { ...PICTURE, path: "IMG 2041 Emma.png" }, "file-name"], ["no name", { data: PICTURE.data }, "file-name"], ["nothing in it", { path: "a.png", data: "" }, "file-too-big"],
    ["where a photo was made", picture("a.png", "Exif\0\0MM"), "file-tells-more"], ["where a photo was made, at the end", picture("a.png", `${"\0".repeat(200_000)}eXIf`), "file-tells-more"], ["too big", picture("a.png", "x".repeat(3_000_000)), "file-too-big"],
  ])("refuses %s", async (_n, a, why) => {
    const mum = await studioParent(w), { id } = await make(mum.b), r = await add(mum.b, id, a); expect([r.status, r.json.error]).toEqual([400, why]); expect(stored()).toBe(0);
  });
  it("only so much in a game and in a family, and only their own game", async () => {
    await setLimits(w.kv, { gameAssets: 150, familyAssets: 220 }); const mum = await studioParent(w), a = await make(mum.b), b = await make(mum.b); expect((await add(mum.b, a.id)).ok).toBe(true); expect((await add(mum.b, a.id, picture("two.png", "2"))).ok).toBe(true);
    expect((await add(mum.b, a.id, picture("three.png", "3"))).json.error).toBe("game-full"); expect((await add(mum.b, a.id, { ...PICTURE, path: "copy.png" })).ok).toBe(true);   // the same picture under two names is there once
    expect((await add(mum.b, b.id)).ok).toBe(true); expect((await add(mum.b, b.id, picture("two.png", "2"))).json.error).toBe("family-full");
    const other = await studioParent(w, "other@x.com"); for (const p of ["assets", "drop"]) expect((await other.b.post(at(a.id, p), PICTURE)).status).toBe(404); await changeAccess("take", "maker@x.com", w.deps()); expect((await add(mum.b, a.id)).status).toBe(403);
  });
  it("a picture that is not what its name says any more is not served, and the game cannot be published", async () => {
    const mum = await studioParent(w), { id } = await make(mum.b); await add(mum.b, id); const release = await send(mum.b, id, { slug: SLUG, change: uses }), src = (await mum.b.get(at(id))).json.assets[0].src;
    for (const k of Object.keys(w.kv.dump()).filter((x) => x.startsWith("studio:asset:"))) await w.kv.set(k, { b: picture("x.png", "swapped").data });
    expect((await file(src)).status).toBe(404); expect((await publish(mum.b, id, release)).json.error).toBe("check-failed"); expect((await mum.b.post(at(id, "try"), { slug: SLUG, change: { same: true } })).json.errors[0]).toMatch(/is gone/);
  });
  it("comes along when the family downloads everything", async () => {
    const mum = await studioParent(w), { id } = await make(mum.b); await add(mum.b, id); const all = JSON.stringify(await exportStudio((await w.kv.get<any>(`studio:game:${id}`)).hid, w.deps())); expect(all).toContain(PICTURE.data);
  });
});

describe("putting it on the site", () => {
  it("only the family's grown-up: a child is refused, and on a device where a child is signed in the password is asked again", async () => {
    const mum = await studioParent(w), kid = await mum.addChild("kid", 2016), { id, release } = await make(kid.b);
    for (const p of ["publish", "put-back", "down"]) expect([p, (await kid.b.post(at(id, p), { release, maker: MAKER, n: 1, password: PASSWORD })).status]).toEqual([p, 401]);
    expect((await kid.b.get(at(id, "check"))).status).toBe(401); expect((await kid.b.delete(at(id), { password: PASSWORD })).status).toBe(401);
    await mum.b.post("/api/family/switch", { username: "kid" });   // the grown-up hands over the phone, less than half an hour after logging in
    expect((await publish(mum.b, id, release)).status).toBe(403); expect((await publish(mum.b, id, release, { password: "a wrong guess" })).status).toBe(403); expect(await shelf(w.kv)).toEqual([]);
    expect((await publish(mum.b, id, release, { password: PASSWORD })).json).toMatchObject({ live: false, waiting: { n: 1, this: true } });
    w.advance(31 * 60_000); expect((await mum.b.post(at(id, "down"))).status).toBe(401);
  });
  it("shows a picked name, never a typed one, and never what the game says about its author", async () => {
    const mum = await studioParent(w), { id, release } = await make(mum.b, starGame().map((f) => (f.path === "game.json" ? { ...f, text: f.text.replace("A maker", "Realname Person") } : f)));
    for (const maker of ["Realname", "", undefined, "brave-fox", "brave-fox-7"]) expect((await mum.b.post(at(id, "publish"), { release, maker })).json).toEqual({ error: "pick-a-name" });
    await putOn(w, mum.b, id, release); expect(await shelf(w.kv)).toHaveLength(1); expect(JSON.stringify([await shelf(w.kv), (await mum.b.get(at(id))).json])).not.toContain("Realname"); expect((await get(await livePath(id, "game.json"))).status).toBe(404);
  });
  it("publish, publish again, put the old one back, take it down: everybody gets exactly the version that is on the site", async () => {
    const mum = await studioParent(w), { id, release: one } = await make(mum.b);
    expect((await publish(mum.b, id, "f".repeat(64))).json).toEqual({ error: "another-version" }); await putOn(w, mum.b, id, one);
    const two = await change(mum.b, id, "spiky rocks", "pointy rocks"); expect((await shelf(w.kv))[0]!.release).toBe(one); expect((await get(`p/${id}/${two}/index.html`)).status).toBe(404);   // a change is not on the site by itself
    expect((await mum.b.get("/api/family/studio")).json.games[0]).toMatchObject({ live: true, changed: true });
    expect((await putOn(w, mum.b, id, two)).json.published.map((p: any) => [p.n, p.live])).toEqual([[2, true], [1, false]]);
    expect((await get(await livePath(id))).body).toContain("pointy rocks"); expect((await get(`p/${id}/${one}/index.html`)).status).toBe(404);
    expect((await mum.b.post(at(id, "put-back"), { n: 1 })).ok).toBe(true); expect((await get(await livePath(id))).body).toContain("spiky rocks"); expect((await mum.b.post(at(id, "put-back"), { n: 9 })).status).toBe(404);
    await mum.b.post(at(id, "down")); expect(await shelf(w.kv)).toEqual([]); for (const r of [one, two]) expect((await get(`p/${id}/${r}/index.html`)).status).toBe(404);
  });
  it("asks the site's check again at that moment, from the files as they are", async () => {
    const mum = await studioParent(w), { id, release } = await make(mum.b), k = `studio:files:${id}:${release}`, was = await w.kv.get(k);
    const { gzipSync } = await import("node:zlib"); await w.kv.set(k, { z: gzipSync(JSON.stringify([{ path: "index.html", text: "<script>evil</script>" }])).toString("base64") });
    expect((await publish(mum.b, id, release)).json.error).toBe("check-failed"); expect((await get((await mum.b.get(at(id))).json.draft.src)).status).toBe(404);
    await w.kv.set(k, was); expect((await mum.b.get(at(id, "check"))).json).toMatchObject({ release, errors: [], title: "Star Catcher", minAge: 5 }); expect((await publish(mum.b, id, release)).ok).toBe(true);
  });
  it("the play clock tells an open page: taken down, or a new version; and an older game is not for a younger child", async () => {
    const mum = await studioParent(w), kid = await mum.addChild("kid", 2016), old = starGame().map((f) => (f.path === "game.json" ? { ...f, text: f.text.replace('"minAge": 5', '"minAge": 10') } : f));
    const { id, release } = await make(mum.b, old), status = async () => (await kid.b.get(`/api/family/play/status?game=made-${id}`)).json, tick = async () => (await kid.b.post("/api/family/play/tick", { seconds: 5, game: `made-${id}` })).json;
    expect((await status()).game).toEqual({ stopped: true }); await putOn(w, mum.b, id, release);
    expect(await status()).toMatchObject({ older: true, game: { release } }); expect(await tick()).toMatchObject({ older: true });
    await mum.settings("kid", { gamesUpTo: 10 }); expect((await status()).older).toBeUndefined(); await admin({ action: "stop", game: id }, w.deps()); expect((await tick()).game).toEqual({ stopped: true });
    expect((await kid.b.get(`/api/family/save?game=made-${id}`)).json).toEqual({ error: "no-such-game" });   // (stopped: nothing new is kept)
  });
});

describe("a game on the site is an arcade game: saves and leaderboards", () => {
  const BOARDS = '"cover": "cover.svg", "boards": [{ "id": "star-catcher" }, { "id": "star-catcher-race", "order": "lower", "title": "Fastest" }]';
  const withBoards = (b = BOARDS) => starGame().map((f) => (f.path === "game.json" ? { ...f, text: f.text.replace('"cover": "cover.svg"', b) } : f));
  /** On the site, with a child of another family who may be on leaderboards. */
  async function live() {
    const maker = await studioParent(w), { id, release } = await make(maker.b, withBoards()); expect((await putOn(w, maker.b, id, release)).ok).toBe(true);
    const mum = await Parent.signup(w, "player@x.com"), kid = await mum.addChild("ava", 2014, { leaderboard: true }); return { maker, id, mum, kid, main: `made-${id}-hi-main`, race: `made-${id}-lo-race` };
  }
  const top = async (b: any, board: string) => { const r = await b.get(`/api/leaderboard?game=${board}&limit=10`); return r.ok ? r.json.top.map((x: any) => [x.username, x.score]) : r.status; };
  it("a save follows the player, once the game is on the site", async () => {
    const { id, kid, mum } = await live(), game = `made-${id}`; expect((await kid.b.get(`/api/family/save?game=${game}`)).json).toEqual({ on: true, save: null });
    expect((await kid.b.post("/api/family/save", { game, value: '{"level":3}', base: 0 })).ok).toBe(true); const phone = await mum.handDevice("ava"); expect((await phone.b.get(`/api/family/save?game=${game}`)).json.save.value).toBe('{"level":3}');
    expect((await kid.b.post("/api/family/save", { game: "made-0123456789ab", value: "1", base: 0 })).json.error).toBe("no-such-game");
  });
  it("the game calls its boards by its own names, through the page around it, and reaches no other game's", async () => {
    const { id, kid, main, race } = await live(), v = (await shelf(w.kv)).find((g) => g.id === id)!; expect(v.boards).toEqual([{ id: "star-catcher", is: main }, { id: "star-catcher-race", is: race, title: "Fastest" }]);
    const host = openTab(w, kid.b, { url: `https://games.marshellis.com/made/${id}` }), game = openTab(w, w.browser("https://play.marshellis.com"), { url: "https://play.marshellis.com/arcade/_g/p/x/index.html", parent: host, crossOrigin: true, isolated: true });
    try {
      host.sdk({ game: `made-${id}`, board: main, boards: v.boards!.map((b) => b.is), names: Object.fromEntries(v.boards!.map((b) => [b.id, b.is])), rooms: [], host: true, frame: game.frame, isolated: true }); await flush(30); const mg = game.sdk({ game: "star-catcher" }); await mg.ready;
      await mg.submitScore(42); await mg.submitScore(7); await mg.submitScore(900, "star-catcher-race"); await mg.submitScore(800, "star-catcher-race"); expect(await top(kid.b, main)).toEqual([["ava", 42]]); expect(await top(kid.b, race)).toEqual([["ava", 800]]); expect(await mg.top()).toEqual([{ rank: 1, username: "ava", score: 42 }]);
      const heard: any[] = []; game.w.addEventListener("message", (e: any) => heard.push(e.data)); for (const g of ["flappy", "constructor", "__proto__", "made-0123456789ab-hi-main"]) game.w.parent.postMessage({ mg: 1, id: `x-${g}`, type: "api", method: "POST", path: "/api/scores", body: { game: g, score: 9 } }, "*");
      await flush(30); expect(heard.filter((m) => String(m.id).startsWith("x-")).map((m) => m.status)).toEqual([403, 403, 403, 403]);
    } finally { host.close(); game.close(); }
  });
  it("only while it is on the site, and gone with the game", async () => {
    const { id, maker, kid, main } = await live(); await kid.b.post("/api/scores", { game: main, score: 5 }); expect((await kid.b.get("/api/me/trophies")).json.games).toEqual([expect.objectContaining({ game: main, title: "Star Catcher", url: `/made/${id}`, first: true })]);
    expect((await kid.b.post("/api/scores", { game: `made-${id}-hi-other`, score: 5 })).status).toBe(400); await maker.b.post(at(id, "down")); expect(await top(kid.b, main)).toBe(400); expect((await kid.b.post("/api/scores", { game: main, score: 6 })).status).toBe(400); expect((await kid.b.get("/api/me/trophies")).json.games).toEqual([]);
    await maker.b.post(at(id, "put-back"), { n: 1 }); expect(await top(kid.b, main)).toEqual([["ava", 5]]); await maker.b.delete(at(id), { password: PASSWORD }); expect(await w.store.madeBoards!()).toEqual([]);
  });
  it("a parent's word on leaderboards counts here too: off, on again, and everything deleted", async () => {
    const { mum, kid, main } = await live(); await kid.b.post("/api/scores", { game: main, score: 5 }); await mum.settings("ava", { leaderboard: false }); expect(await top(kid.b, main)).toEqual([]); await kid.b.post("/api/scores", { game: main, score: 8 }); expect(await top(kid.b, main)).toEqual([]);
    await mum.settings("ava", { leaderboard: true }); expect(await top(kid.b, main)).toEqual([["ava", 8]]); expect((await mum.b.delete("/api/family/profiles/ava", { password: PASSWORD })).ok).toBe(true); expect(await top(kid.b, main)).toEqual([]);
  });
  it("a score kept while the game is off the site for a moment is not lost", async () => {
    const { id, maker, mum, kid, main } = await live(); await mum.settings("ava", { leaderboard: false }); await kid.b.post("/api/scores", { game: main, score: 9 }); await maker.b.post(at(id, "down"));
    await mum.settings("ava", { leaderboard: true }); await maker.b.post(at(id, "put-back"), { n: 1 }); expect(await top(kid.b, main)).toEqual([]); await mum.settings("ava", { leaderboard: false }); await mum.settings("ava", { leaderboard: true }); expect(await top(kid.b, main)).toEqual([["ava", 9]]);
  });
  it.each([["for pairs", '"cover": "cover.svg", "boards": [{ "id": "star-catcher", "pairs": true }]', /none for pairs/], ["too many", `"cover": "cover.svg", "boards": [${[1, 2, 3, 4, 5].map((n) => `{ "id": "star-catcher-${n}" }`).join()}]`, /at most 4/], ["another game's", '"cover": "cover.svg", "boards": [{ "id": "flappy" }]', /must be "star-catcher"/]])("refuses boards %s", async (_n, b, words) => {
    const mum = await studioParent(w), { id } = (await mum.b.post("/api/family/studio/games")).json; expect((await mum.b.post(at(id, "try"), { slug: SLUG, files: withBoards(b) })).json.errors.join()).toMatch(words);
  });
});

describe("the files", () => {
  it("a draft's address is signed and ends; no other address gives a file", async () => {
    const mum = await studioParent(w), { id, release } = await make(mum.b), src: string = (await mum.b.get(at(id))).json.draft.src;
    const r = await get(src); expect(r.status).toBe(200); expect(r.body).toContain("<head><script src=\"/arcade/_sdk/studio-try.js\"></script>"); expect(r.headers).toMatchObject({ "cache-control": "no-store", "content-type": "text/html; charset=utf-8" });
    expect(r.headers["Content-Security-Policy"]).toMatch(/default-src 'none'.*frame-ancestors https:\/\/games\.marshellis\.com; sandbox allow-scripts allow-pointer-lock$/); expect(r.headers["Content-Security-Policy"]).not.toContain("allow-same-origin");
    expect((await get(src.replace("index.html", "cover.svg"))).headers["content-type"]).toBe("image/svg+xml");
    for (const p of [src.replace("index.html", "game.json"), src.replace("index.html", "../x"), src.replace(release.slice(0, 8), "00000000"), `d/x/index.html`, `p/${id}/${release}/index.html`, "", "x/y/z", `p/${id}`, "d"]) expect([p, (await get(p)).status]).toEqual([p, 404]);
    w.advance(2 * 3600e3 + 5000); expect((await get(src)).status).toBe(404);
  });
  it("a published game is handed out exactly as it was checked", async () => {
    const mum = await studioParent(w), { id, release } = await make(mum.b); await putOn(w, mum.b, id, release); expect((await get(await livePath(id))).body).toBe(starGame()[0]!.text);
  });
  it("only on the host for games, and never as a page by itself", () => {
    expect(servedHere("play.marshellis.com", "iframe", false)).toBe(true); expect(servedHere("play.marshellis.com", "document", false)).toBe(false); expect(servedHere("games.marshellis.com", "iframe", false)).toBe(false); expect(servedHere(null, null, false)).toBe(false);
  });
  it("in Safari a draft's scripts come as files, the same ones in the same order, because it hides what goes wrong inside a page", async () => {
    const html = '<script src="a.js"></script><script>one()</script><SCRIPT type="module">two("<b>")</SCRIPT><script type="application/json">{}</script><script type=text/javascript>three()</script>';
    expect(spokenAbout(html, "a/index.html")).toBe('<script src="a.js"></script><script src="index.html~0.js" crossorigin></script><script type="module" src="index.html~1.js" crossorigin></script><script type="application/json">{}</script><script type=text/javascript src="index.html~2.js" crossorigin></script>');
    const mum = await studioParent(w), files = starGame(), { id, release } = await make(mum.b, files), t = `d/${draftToken(id, release, w.deps())}`, page = files.find((f) => f.path === "index.html")!.text;
    const plain = await serve(`${t}/index.html`, w.deps()), split = await serve(`${t}/index.html`, { ...w.deps(), hidesErrors: true }), one = await serve(`${t}/index.html~0.js`, w.deps());
    expect(plain.body).not.toContain("~0.js"); expect(split.body).toContain('src="index.html~0.js" crossorigin'); expect(one.status).toBe(200); expect(one.headers["content-type"]).toMatch(/javascript/); expect(page).toContain(`<script>${one.body}</script>`);
    for (const p of ["index.html~99.js", "cover.svg~0.js", "game.json~0.js"]) expect((await serve(`${t}/${p}`, w.deps())).status).toBe(404);
    await putOn(w, mum.b, id, release); expect((await serve(await livePath(id, "index.html~0.js"), w.deps())).status).toBe(404);
    const safari = "Mozilla/5.0 (iPad; CPU OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1"; expect([safari, "Mozilla/5.0 (X11) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0 Safari/537.36", null].map(hidesErrors)).toEqual([true, false, false]);
  });
  it("the watcher goes in first, whatever the page looks like", () => { for (const h of ["<!doctype html><script>1</script>", "<html><head lang=x><script>1</script>", "<p>hi<script>1</script>"]) expect(watched(h).indexOf("studio-try")).toBeLessThan(h.indexOf("<script>") + 40); expect(watched("<header>x</header>")).toMatch(/^<script/); });
});

describe("the family's rights", () => {
  it("everything is in the download, and deleting the family leaves nothing, on the site or behind it", async () => {
    const mum = await studioParent(w), hid = (await mum.household()).json.household.id, { id, release } = await make(mum.b); await putOn(w, mum.b, id, release); await mum.b.post(at(id, "chat"), { session: SESSION }); await change(mum.b, id, "spiky", "pointy");
    const all = (await mum.b.get("/api/family/household/export")).json.studio; expect(all.games[0].files[0].text).toContain("pointy"); expect(all.games[0].filesOnTheSite[0].text).toContain("spiky"); expect(all.agreed.textVersion).toBe(NOTICE_VERSION);
    expect((await mum.b.delete("/api/family/household", { password: PASSWORD })).ok).toBe(true);
    const left = Object.entries(w.kv.dump()).filter(([k]) => k.startsWith("studio:") && !/^studio:((chat|builds):|owners$)/.test(k)); expect(left.map(([, v]) => v)).toEqual(left.map(() => ({}))); expect(JSON.stringify(left)).not.toContain(hid); expect((await get(`p/${id}/${release}/index.html`)).status).toBe(404);
  });
});

describe("the line to canopy", () => {
  const { privateKey, publicKey } = generateKeyPairSync("ed25519");
  it("signs who we are and one made-up id, for a minute, and nothing else", () => {
    const [h, c, s] = assertion(privateKey, "family-abc", w.now).split(".") as [string, string, string], read = (x: string) => JSON.parse(Buffer.from(x, "base64url").toString());
    expect(verify(null, Buffer.from(`${h}.${c}`), publicKey, Buffer.from(s, "base64url"))).toBe(true); expect(read(h)).toEqual({ alg: "EdDSA", typ: "JWT", kid: publicJwk(privateKey).kid });
    const { jti, ...rest } = read(c), iat = w.now / 1000; expect(rest).toEqual({ iss: "marshellis-games", sub: "family-abc", aud: "https://canopy.dimagi.com", iat, exp: iat + 60, canopy_workspace: "marshellis", canopy_agent: "game-maker" }); expect(jti).toMatch(/-/);
  });
  it("counts only what a person typed since midnight, page by page; a refusal or a broken answer is no pass", async () => {
    const T = w.now, m = (turn_index: number, role: string, ago: number, more = {}) => ({ turn_index, role, created_at: new Date(T - ago).toISOString(), ...more }), asked: string[] = [];
    const page: Record<string, unknown> = { "2000000000": { messages: [m(8, "user", 1000), m(9, "assistant", 900), m(7, "user", 2000, { automatic: true })], has_more_before: true }, "7": { messages: [m(3, "user", 5000), m(2, "user", 9e8)], has_more_before: true } };
    const f = (async (u: string) => { asked.push(u); return u.includes("contact-token") ? new Response(JSON.stringify({ token: "t", expires_at: "x" })) : u.includes("/gone/") ? new Response("", { status: 404 }) : new Response(JSON.stringify(page[new URL(u).searchParams.get("before")!])); }) as unknown as typeof fetch;
    const l = canopyLine(privateKey, f); expect(await l.pass("family-abc", T)).toEqual({ token: "t", expires_at: "x" }); expect(await l.typed("t", ["one", "gone"], T - 1e7)).toHaveLength(2); expect(asked).toHaveLength(4);
    const no = canopyLine(privateKey, (async () => new Response("{}", { status: 403 })) as never); expect(await no.pass("x", T)).toBeNull(); expect(await no.typed("t", ["one"], 0)).toBeNull();
    const dead = canopyLine(privateKey, (async () => { throw new Error("down"); }) as never); expect(await dead.pass("x", T)).toBeNull(); expect(await dead.typed("t", ["one"], 0)).toBeNull();
  });
});
