// Which games the shelves show, and who may change that.
import { describe, expect, it } from "vitest";
import { AGES_KEY, chooseForDevice, olderClass, readAges, settle, shownTo } from "../src/lib/ages";
import { catalogue, newest, related } from "../src/lib/catalogue";
import home from "../src/data/home.json";
import { createWorld } from "./sim/world";
import { Parent } from "./sim/actors";

const storage = (at?: string) => { const m = new Map(at ? [[AGES_KEY, at]] : []); return { getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => void m.set(k, v) }; };

describe("what the shelves show", () => {
  it("starts at 7+, exactly, and a game without an age counts as the oldest", () => {
    expect([3, 7, 10, 13, undefined].map((a) => shownTo(a, 7))).toEqual([true, true, false, false, false]);
    expect([7, 10, 13].map((a) => shownTo(a, 10))).toEqual([true, true, false]);
    expect([3, 7, 10, 13, undefined].map(olderClass)).toEqual(["", "", "older older-10", "older older-13", "older older-13"]);
  });
  it("the games at the very top are for everybody, and five new ones are left when the older are hidden", () => {
    for (const id of home.featured) expect(catalogue().find((g) => g.id === id)!.minAge, id).toBeLessThanOrEqual(7);
    expect(newest().filter((g) => shownTo(g.minAge, 7))).toHaveLength(home.newest);
  });
  it("a game never leads to one for older players", () => {
    for (const g of catalogue()) for (const x of related(g, 100)) expect(x.minAge, `${g.id} -> ${x.id}`).toBeLessThanOrEqual(Math.max(g.minAge!, 7));
  });
});

describe("who decides", () => {
  it("a child in a family gets the parent's choice, everybody else what was chosen for the device", () => {
    const s = storage(); expect(settle(s, null)).toBe(7);
    chooseForDevice(s, 13); expect(settle(s, null)).toBe(13);
    expect(settle(s, { gamesUpTo: 7 })).toBe(7); expect(readAges(s)).toEqual({ device: 13, now: 7 });
    expect(settle(s, {})).toBe(13);
  });
  it("junk in the browser means 7+", () => {
    for (const v of ["{", "null", "[]", '{"device":99,"now":"13"}', '{"device":true}']) expect(readAges(storage(v)), v).toEqual({ device: 7, now: 7 });
  });
  it("only the parent changes it for a child, and the child's page is told", async () => {
    const w = createWorld(), mum = await Parent.signup(w), kid = await mum.addChild("wise-yeti-56", 2014), at = "/api/family/profiles/wise-yeti-56";
    expect((await kid.b.get("/api/me")).json.gamesUpTo).toBe(7);
    expect((await kid.b.patch(at, { settings: { gamesUpTo: 13 } })).ok).toBe(false);
    expect((await kid.b.get("/api/me")).json.gamesUpTo).toBe(7);
    expect((await mum.b.patch(at, { settings: { gamesUpTo: 10 } })).ok).toBe(true);
    expect((await kid.b.get("/api/me")).json.gamesUpTo).toBe(10);
    await mum.b.patch(at, { settings: { gamesUpTo: 99 } }); await mum.b.patch(at, { settings: { gradeOffset: 1 } });
    expect((await kid.b.get("/api/me")).json.gamesUpTo).toBe(10);
  });
  it("the clock says no to an older game for that child at once, and to nobody else", async () => {
    const w = createWorld(), mum = await Parent.signup(w), kid = await mum.addChild("wise-yeti-56", 2014), at = "/api/family/profiles/wise-yeti-56";
    const asks = async (b: typeof kid.b, game?: string) => [(await b.get(`/api/family/play/status${game ? `?game=${game}` : ""}`)).json.older, (await b.post("/api/family/play/tick", { seconds: 0, game })).json.older];
    expect(await asks(kid.b, "flappy")).toEqual([undefined, undefined]); expect(await asks(kid.b)).toEqual([undefined, undefined]); expect(await asks(kid.b, "no-such-game")).toEqual([undefined, undefined]);
    expect(await asks(kid.b, "breachline")).toEqual([true, true]); expect(await asks(kid.b, "nexus")).toEqual([true, true]);
    await mum.b.patch(at, { settings: { gamesUpTo: 10 } });
    expect(await asks(kid.b, "nexus")).toEqual([undefined, undefined]); expect(await asks(kid.b, "breachline")).toEqual([true, true]);
    await mum.b.patch(at, { settings: { gamesUpTo: 13 } }); expect(await asks(kid.b, "breachline")).toEqual([undefined, undefined]);
    const solo = w.browser(); await solo.post("/api/auth/signup", { username: "brave-fox-12", pin: "739154" });
    for (const b of [w.browser(), solo]) expect(await asks(b, "breachline")).toEqual([undefined, undefined]);
  });
  it("a player without a family is told nothing", async () => {
    const w = createWorld(), solo = w.browser(); await solo.post("/api/auth/signup", { username: "brave-fox-12", pin: "739154" });
    expect((await solo.get("/api/me")).json).not.toHaveProperty("gamesUpTo");
  });
});
