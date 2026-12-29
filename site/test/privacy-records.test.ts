// Who may see a child's scores, what a download holds, and what a delete leaves behind (nothing).
import { describe, expect, it } from "vitest";
import { createWorld, type Browser, type World } from "./sim/world";
import { Kid, PASSWORD, Parent } from "./sim/actors";
import { onlyYesOnBoards } from "../src/lib/profile/records";
import { network, NEW_PER_PLACE, placeOf, WRONG_PER_PLACE } from "../src/lib/profile/place";

const board = async (w: World, g = "flappy") => (await w.browser().get(`/api/leaderboard?game=${g}&limit=50`)).json.top.map((e: any) => e.username);
async function player(w: World, username: string): Promise<Kid> {
  const b = w.browser(); expect((await b.post("/api/auth/signup", { username, pin: "739154" })).status).toBeLessThan(300);
  return new Kid(w, b, username);
}

describe("the leaderboard switch", () => {
  it("a new child is on no board until the parent says yes; the switch moves their bests both ways", async () => {
    const w = createWorld(), mum = await Parent.signup(w), kid = await mum.addChild("leo", 2016);
    await kid.b.post("/api/scores", { game: "flappy", score: 12 });
    await kid.b.post("/api/scores", { game: "flappy", score: 9 });
    await kid.b.post("/api/scores", { game: "nexus-race", score: 5000 });
    await kid.b.post("/api/scores", { game: "nexus-race", score: 4100 }); // a time: lower is better
    expect(await board(w)).toEqual([]); expect(await board(w, "nexus-race")).toEqual([]);
    expect((await kid.b.get("/api/me/trophies")).json.games).toEqual(expect.arrayContaining([
      expect.objectContaining({ game: "flappy", score: 12, private: true }), expect.objectContaining({ game: "nexus-race", score: 4100, private: true })]));
    await mum.b.patch("/api/family/profiles/leo", { settings: { leaderboard: true } });
    expect(await board(w)).toEqual(["leo"]);
    expect((await w.store.topScores("nexus-race", 5))[0]).toMatchObject({ username: "leo", score: 4100 });
    await mum.b.patch("/api/family/profiles/leo", { settings: { leaderboard: false } });
    expect(await board(w)).toEqual([]);
    expect((await kid.b.get("/api/me/trophies")).json.games.find((r: any) => r.game === "flappy").score).toBe(12);
  });
  it("a team score needs a yes for both names, and leaves when one of them goes private", async () => {
    const w = createWorld(), mum = await Parent.signup(w), leo = await mum.addChild("leo", 2016), ann = await mum.addChild("ann", 2015);
    await mum.b.patch("/api/family/profiles/ann", { settings: { leaderboard: true } });
    const team = () => ann.b.post("/api/scores", { game: "net-rally-duo", score: 7, partner: "leo" });
    expect((await team()).json.private).toBe(true); expect(await board(w, "net-rally-duo")).toEqual([]);
    await mum.b.patch("/api/family/profiles/leo", { settings: { leaderboard: true } });
    await team(); expect(await board(w, "net-rally-duo")).toEqual(["ann&leo"]);
    await mum.b.patch("/api/family/profiles/leo", { settings: { leaderboard: false } });
    expect(await board(w, "net-rally-duo")).toEqual([]); void leo;
  });
  it("an account without a family is on no board; bringing it in keeps its best, and the parent's yes puts it up", async () => {
    const w = createWorld(), solo = await player(w, "solo"), mum = await Parent.signup(w);
    await solo.b.post("/api/scores", { game: "flappy", score: 41 }); expect(await board(w)).toEqual([]);
    expect((await mum.b.post("/api/family/profiles/claim", { username: "solo", pin: "739154", birthYear: 2016 })).status).toBe(201);
    expect(await board(w)).toEqual([]);
    expect((await solo.b.get("/api/me/trophies")).json.games[0]).toMatchObject({ game: "flappy", score: 41, private: true });
    await mum.b.patch("/api/family/profiles/solo", { settings: { leaderboard: true } }); expect(await board(w)).toEqual(["solo"]);
    const pal = await player(w, "pal"); await pal.b.post("/api/scores", { game: "flappy", score: 50 });
    expect((await mum.b.post("/api/family/profiles/claim", { username: "pal", pin: "739154", birthYear: 2015, leaderboard: true })).status).toBe(201); expect(await board(w)).toEqual(["pal", "solo"]);
  });
  it("accounts that were on a board from before leave it, with their best kept; a child with a yes stays", async () => {
    const w = createWorld(), mum = await Parent.signup(w), leo = await mum.addChild("leo", 2016), old = await player(w, "old");
    await mum.b.patch("/api/family/profiles/leo", { settings: { leaderboard: true } }); await leo.b.post("/api/scores", { game: "flappy", score: 5 });
    await w.store.bumpScore("flappy", "old", 30); await w.store.bumpScore("nexus-race", "old", 4100); await w.store.bumpScore("net-rally-duo", "leo&old", 7); // as the site kept them
    expect(await board(w)).toEqual(["old", "leo"]);
    expect(await onlyYesOnBoards(w)).toBe(1); expect(await onlyYesOnBoards(w)).toBe(0);
    expect(await board(w)).toEqual(["leo"]); expect(await board(w, "nexus-race")).toEqual([]); expect(await board(w, "net-rally-duo")).toEqual([]);
    expect((await old.b.get("/api/me/export")).json.bests).toEqual({ flappy: 30, "nexus-race": 4100 });
  });
  it("a player can remove a private best too", async () => {
    const w = createWorld(), mum = await Parent.signup(w), kid = await mum.addChild("leo", 2016);
    await kid.b.post("/api/scores", { game: "flappy", score: 12 });
    await kid.b.delete("/api/scores", { game: "flappy" });
    expect((await kid.b.get("/api/me/trophies")).json.games).toEqual([]);
  });
});

describe("download and delete", () => {
  it("a download holds scores and team scores, and never a PIN hash; a delete leaves the name nowhere", async () => {
    const w = createWorld(), mum = await Parent.signup(w), leo = await mum.addChild("leo-x9", 2016), ann = await mum.addChild("ann", 2015);
    await mum.b.patch("/api/family/profiles/ann", { settings: { leaderboard: true } });
    await mum.b.patch("/api/family/profiles/leo-x9", { settings: { leaderboard: true }, pin: "4821" });
    await leo.b.post("/api/scores", { game: "flappy", score: 12 });
    await ann.b.post("/api/scores", { game: "net-rally-duo", score: 7, partner: "leo-x9" });
    await leo.b.post("/api/me/completions", { game: "maze", puzzleId: "maze-1", grade: "g3" });
    await mum.b.post("/api/family/switch", { username: "leo-x9", pin: "0000" }); // a wrong try leaves a counter
    const out = (await mum.b.get("/api/family/profiles/leo-x9/export")).json;
    expect(out).toMatchObject({ leaderboards: { flappy: 12 }, teamScores: [{ game: "net-rally-duo", member: "ann&leo-x9", score: 7 }], completions: { "maze:maze-1": { grade: "g3" } } });
    expect(JSON.stringify(out)).not.toMatch(/scrypt|\$[0-9a-f]{16}/);
    expect((await mum.b.delete("/api/family/profiles/leo-x9", { password: PASSWORD })).status).toBe(200);
    const left: string[] = [];
    for (const k of await w.kv.keys("")) if ((k + JSON.stringify(await w.kv.get(k))).includes("leo-x9")) left.push(k);
    expect(left).toEqual([]);
    expect(await board(w)).toEqual([]); expect(await board(w, "net-rally-duo")).toEqual([]);
    // The child's tablet is still signed in: nothing it sends brings the account back.
    expect((await leo.b.post("/api/scores", { game: "flappy", score: 99 })).status).toBe(401);
    expect((await leo.b.post("/api/me/completions", { game: "maze", puzzleId: "maze-1", grade: "g3" })).status).toBe(401);
    expect(await board(w)).toEqual([]);
    expect(await w.store.getUser("leo-x9")).toBeNull(); expect(await w.store.getCompletions("leo-x9")).toEqual({});
  });
});

describe("limits per place", () => {
  const S = "s".repeat(32), T = Date.UTC(2026, 11, 25);
  it("the stored mark is not the address, changes every day, and one home is one place", () => {
    const a = placeOf("203.0.113.9", S, T)!;
    expect(a).toMatch(/^[0-9a-f]{24}$/); expect(placeOf("::ffff:203.0.113.9", S, T)).toBe(a);
    expect(placeOf("203.0.113.9", S, T + 86400e3)).not.toBe(a); expect(placeOf("203.0.113.10", S, T)).not.toBe(a);
    expect(network("2001:db8:1:2:aaaa::1")).toBe(network("2001:0db8:0001:0002:bbbb:0:0:7")); expect(network("2001:db8::1")).toBe("2001:db8:0:0");
    expect(placeOf(undefined, S, T)).toBeUndefined(); expect(placeOf("203.0.113.9", "", T)).toBeUndefined();
  });
  const at = (w: World, place: string): Browser => { const b = w.browser(); b.place = place; return b; };
  it("guessing over many names stops; another home and the right PINs do not pay for it", async () => {
    const w = createWorld(); await player(w, "ann");
    const good = at(w, "home-a");
    for (let i = 0; i < WRONG_PER_PLACE + 5; i++) expect((await good.post("/api/auth/login", { username: "ann", pin: "739154" })).status).toBe(200);
    for (let i = 0; i < WRONG_PER_PLACE; i++) expect((await good.post("/api/auth/login", { username: `name${i}`, pin: "0000" })).status).toBe(401);
    expect((await good.post("/api/auth/login", { username: "ann", pin: "739154" })).status).toBe(429);
    expect((await at(w, "home-b").post("/api/auth/login", { username: "ann", pin: "739154" })).status).toBe(200);
  });
  it("new accounts from one place stop at the limit; a taken name does not count", async () => {
    const w = createWorld(), b = at(w, "home-a");
    for (let i = 0; i < NEW_PER_PLACE; i++) { expect((await b.post("/api/auth/signup", { username: `new${i}`, pin: "739154" })).status).toBeLessThan(300); expect((await b.post("/api/auth/signup", { username: "new0", pin: "739154" })).status).toBeGreaterThanOrEqual(409); }
    expect((await b.post("/api/auth/signup", { username: "one-more", pin: "739154" })).json.error).toBe("too-many-new");
    expect(await w.store.getUser("one-more")).toBeNull();
    expect((await at(w, "home-b").post("/api/auth/signup", { username: "one-more", pin: "739154" })).status).toBeLessThan(300);
  });
});
