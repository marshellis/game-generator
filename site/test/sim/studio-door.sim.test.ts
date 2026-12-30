// The second way in, from canopy, and wishes (docs/studio.md).
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { changeAccess, setLimits } from "../../src/lib/studio/access";
import { admin } from "../../src/lib/studio/admin";
import { setLine } from "../../src/lib/studio/canopy";
import { throughTheDoor } from "../../src/lib/studio/door";
import { draftToken } from "../../src/lib/studio/serve";
import { setTell } from "../../src/lib/studio/wishes";
import { at, change, fakeCanopy, gitHome, make, PICTURE, publish, SLUG, studioParent } from "./studio";
import type { Parent } from "./actors";
import { createWorld, type World } from "./world";

let w: World, mum: Parent, told: string[];
beforeEach(async () => { w = createWorld(); fakeCanopy(); told = []; setTell(async (a) => { told.push(a); }); mum = await studioParent(w); });
afterEach(() => setLine(undefined));
const open = async (id: string) => (await mum.b.post(at(id, "door"), { open: true })).json.link.split("#door=")[1] as string;
const go = async (token: string, body?: object, paths?: string) => { const r = await throughTheDoor(body ? "POST" : "GET", token, { paths }, (body ?? {}) as never, w.deps()); return { status: r.status, json: r.json as any }; };
const say = (now: string) => ({ change: { edits: [{ path: "index.html", old: "</body>", new: `${now}</body>` }] } });
const see = async (id: string) => (await mum.b.get(at(id))).json;

describe("the door", () => {
  it("one game, for a day, until it is ended, replaced, or the studio is taken away", async () => {
    const { id } = await make(mum.b), two = await make(mum.b), t = await open(id);
    expect((await go(t)).json).toMatchObject({ slug: SLUG, waiting: null }); expect(JSON.stringify((await go(t)).json)).not.toMatch(/maker@x|"hid"|family-|studio:/);
    for (const bad of ["", "x", t.slice(0, -1), t.replace(id, two.id), draftToken(id, "a".repeat(64), w.deps())]) expect((await go(bad)).status).toBe(404);
    const next = await open(id); expect((await go(t)).status).toBe(404); expect((await go(next)).status).toBe(200);
    await changeAccess("take", mum.email, w.deps()); expect((await go(next, say("x"))).json).toEqual({ error: "paused" }); await changeAccess("give", mum.email, w.deps());
    w.advance(25 * 3600e3); expect((await go(next)).status).toBe(404);
    const last = await open(id); await mum.b.post(at(id, "door"), { open: false }); expect((await go(last)).status).toBe(404);
  });
  it("what comes in is checked, waits, and changes nothing until somebody tries it", async () => {
    const { id, release } = await make(mum.b), t = await open(id); await publish(mum.b, id, release);
    expect((await go(t, say('<script src="https://evil.example/x.js"></script>'))).json).toMatchObject({ ok: false }); expect((await see(id)).brought).toBeNull();
    const r = (await go(t, { ...say("<i>one</i>"), assets: [PICTURE] })).json; expect(r.ok).toBe(true);
    expect(await see(id)).toMatchObject({ draft: { release }, changed: false, brought: { release: r.release, failed: null }, assets: [] });
    // The chat on the page goes on from the family's own version meanwhile, and what waits is still there.
    await change(mum.b, id, "</body>", "<b>mine</b></body>"); expect((await see(id)).brought.release).toBe(r.release);
    const again = (await go(t, { change: { edits: [{ path: "index.html", old: "<i>one</i>", new: "<i>two</i>" }] } })).json; expect((await go(t)).json).toMatchObject({ waiting: { release: again.release }, assets: [{ path: PICTURE.path, kind: "picture" }] });
    await mum.b.post(at(id, "brought"), { release: again.release, errors: ["x is not defined"] }); expect((await go(t)).json.waiting.errors).toEqual(["x is not defined"]);
    expect((await mum.b.post(at(id, "keep"), { release: again.release })).json).toMatchObject({ draft: { release: again.release }, brought: null, assets: [{ path: PICTURE.path }], changed: true });
    expect((await change(mum.b, id, "<i>two</i>", "<i>three</i>")).length).toBe(64);
    expect(Object.keys(w.kv.dump()).filter((k) => k.startsWith("studio:files:") && k.endsWith(r.release))).toEqual([]);   // what nobody uses is gone
  });
  it("it can start a new game, counts to the day's versions, and holds our own games to the same rules", async () => {
    const id = (await mum.b.post("/api/family/studio/games")).json.id, t = await open(id), { id: other } = await make(mum.b), files = (await go(await open(other))).json.files;
    expect((await go(t, { slug: SLUG, ...say("x") })).json.errors.join()).toMatch(/send the whole game/); expect((await go(t, { slug: SLUG, files })).json.ok).toBe(true); expect((await see(id)).draft).toBeNull();
    const git = gitHome(); await admin({ action: "own", email: mum.email, games: ["flappy"] }, w.deps()); const own = (await mum.b.post("/api/family/studio/ours", { bundle: "flappy" })).json, d = await open(own.id);
    expect((await go(d, { change: { edits: [{ path: "game.json", old: '"author": "', new: '"author": "X' }] } })).json.ok).toBe(false); const r = (await go(d, say("<i>1</i>"))).json; await mum.b.post(at(own.id, "keep"), { release: r.release });
    expect((await mum.b.post(at(own.id, "publish"), { release: r.release })).ok).toBe(true); git.done();
    await setLimits(w.kv, { buildsPerDay: 1 }); expect((await go(t, say("x"))).status).toBe(429);
  });
});
describe("a wish", () => {
  const wish = (text: unknown, about = "online") => mum.b.post("/api/family/studio/wish", { about, wish: text });
  it("reaches us without a word about whose it is, and canopy hears only the subject", async () => {
    expect((await wish("Two players in one race, each on their own tablet.")).ok).toBe(true); expect((await wish("Something with a robot arm in it", "nonsense")).ok).toBe(true); expect(told).toEqual(["online", "other"]);
    const kept = (await admin({}, w.deps())).json as any; expect(kept.wishes).toEqual([{ id: expect.any(String), at: expect.any(Number), about: "online", wish: "Two players in one race, each on their own tablet." }, expect.anything()]);
    await admin({ action: "wish-done", wish: kept.wishes[0].id }, w.deps()); expect(((await admin({}, w.deps())).json as any).wishes).toHaveLength(1);
  });
  it("our own live check can send one, and canopy does not hear of it", async () => {
    const r = await mum.b.request("POST", "/api/family/studio/wish", { about: "sound", wish: "Music that gets faster near the end" }, { headers: { "user-agent": "Mozilla/5.0 MarshellisRobot/1" } });
    expect(r.ok).toBe(true); expect(((await admin({}, w.deps())).json as any).wishes).toHaveLength(1); expect(told).toEqual([]);
  });
  it("no address, number or link gets in, and there are five a day", async () => {
    for (const bad of ["short", "x".repeat(201), "write to me at kid@x.com please", "call 555 123 4567 for more", "like https://example.com/game", 7]) expect((await wish(bad)).json).toEqual({ error: "wish-words" });
    for (let i = 0; i < 5; i++) expect((await wish(`A game with ${i} moons and a comet`)).ok).toBe(true); expect((await wish("One more wish for today")).status).toBe(429);
  });
});
