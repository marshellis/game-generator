// Story: a family joins, a kid plays under limits, learns to earn time, a parent reviews and deletes.
import { describe, it, expect, beforeEach } from "vitest";
import { createWorld } from "./world";
import { Kid, Parent, PASSWORD } from "./actors";
import { defaultSettings } from "../../src/lib/family/settings";
import { sell } from "../strategies";

beforeEach(() => sell("subscription")); // limits are only there when something that lifts them is for sale

describe("family lifecycle (simulated)", () => {
  it("signup -> child -> play -> learn -> earn -> limit -> report -> export -> delete", async () => {
    const w = createWorld();
    const mum = await Parent.signup(w);
    const ava = await mum.addChild("ava", 2017, { allowance: { freePlayMin: 5, maxPlayMin: 30 }, mix: { preset: "balanced", questionsPerBreak: 3 }, enforcement: "soft" });

    // 5 free minutes, then the clock says "learn".
    expect((await ava.status()).remainingSec).toBe(300);
    await ava.play(300);
    let st = await ava.status();
    expect(st.ok).toBe(false);
    expect(st.reason).toBe("learn");

    // Three right answers at 2:1 balanced = 3 * 20s * 2 = 120s of play.
    expect(await ava.learn(3, 1)).toBe(3);
    st = await ava.status();
    expect(st.ok).toBe(true);
    expect(st.remainingSec).toBe(120);

    // Wrong answers earn nothing.
    await ava.play(120);
    expect(await ava.learn(3, 0)).toBe(0);
    expect((await ava.status()).ok).toBe(false);

    // The parent sees the progress report only on a plan that includes it (free plan -> 402).
    expect((await mum.b.get("/api/family/profiles/ava/progress")).status).toBe(402);

    // Export contains the learning data and never any secret hash.
    const exp = await mum.b.get("/api/family/profiles/ava/export");
    expect(exp.ok).toBe(true);
    expect(JSON.stringify(exp.json)).not.toMatch(/pwHash|scrypt\$/);

    // Deleting needs the parent's password (see adversarial suite), then really deletes.
    expect((await mum.b.delete("/api/family/profiles/ava", { password: PASSWORD })).status).toBe(200);
    expect(await w.store.getUser("ava")).toBeNull();
    expect((await ava.status()).ok).toBe(true); // unmanaged/deleted: no managed limits left
  });

  it("a child who already plays is brought into a family: everything earned stays, and every way in follows the family's rules", async () => {
    const w = createWorld();
    const old = w.browser(); // the child's own tablet, signed in long before any parent came along
    await old.post("/api/auth/signup", { username: "solo", pin: "7391", avatar: "🦖" });
    const kid = new Kid(w, old, "solo");
    await kid.score("flappy", 41);
    await old.post("/api/me/completions", { game: "maze", puzzleId: "maze-1", grade: "g3" });
    expect(await kid.status()).toMatchObject({ unmanaged: true });
    const before = { me: (await old.get("/api/me")).json, done: (await old.get("/api/me/completions")).json, trophies: (await old.get("/api/me/trophies")).json, board: (await old.get("/api/leaderboard?game=flappy")).json };
    expect(before.done.total).toBe(1);
    expect(before.board.top).toEqual([]); expect(before.trophies.games).toMatchObject([{ game: "flappy", score: 41, private: true }]); // on no board without a parent's yes
    const board = { ...before.board, top: [{ rank: 1, username: "solo", score: 41 }] }; // the yes puts their best up

    const mum = await Parent.signup(w);
    expect((await mum.b.post("/api/family/profiles", { nickname: "solo", birthYear: 2016 })).json.error).toBe("taken");
    expect((await mum.b.post("/api/family/profiles/claim", { username: "solo", pin: "7391", birthYear: 2016, leaderboard: true })).status).toBe(201);
    expect((await mum.household()).json.profiles).toMatchObject([{ username: "solo", birthYear: 2016, settings: { ...defaultSettings(), leaderboard: true } }]);

    // The tablet that was already signed in, a new sign-in with the old PIN, and the family's own device.
    const again = w.browser();
    expect((await again.post("/api/auth/login", { username: "solo", pin: "7391" })).status).toBe(200);
    const devices = [kid, new Kid(w, again, "solo"), await mum.handDevice("solo")];
    const { freePlayMin } = defaultSettings().allowance;
    for (const k of devices) {
      expect({ me: (await k.b.get("/api/me")).json, done: (await k.b.get("/api/me/completions")).json, trophies: (await k.b.get("/api/me/trophies")).json, board: (await k.b.get("/api/leaderboard?game=flappy")).json }).toEqual({ ...before, board, trophies: { ...before.trophies, firsts: 1, games: [{ game: "flappy", score: 41, rank: 1, total: 1, first: true, leader: null }] }, me: { ...before.me, gamesUpTo: 7 } }); // new: the parent now decides which games the shelves show
      const st = await k.status();
      expect(st.unmanaged).toBeUndefined();
      expect(st.remainingSec).toBe(freePlayMin * 60);
    }
    await kid.play(freePlayMin * 60); // one allowance for the child, not one per device
    for (const k of devices) expect(await k.status()).toMatchObject({ ok: false, reason: "learn" });
  });
  it("the family day rolls over at the household's midnight, not UTC", async () => {
    const w = createWorld({ start: Date.UTC(2026, 9, 31, 5, 30) }); // 23:30 in Denver on Oct 30
    const mum = await Parent.signup(w);
    const kid = await mum.addChild("leo", 2016, { allowance: { freePlayMin: 10, maxPlayMin: 30 } });
    await kid.play(300);
    expect((await kid.status()).remainingSec).toBe(300);
    w.advance(60 * 60 * 1000); // 00:30 Denver, new family day
    expect((await kid.status()).remainingSec).toBe(600);
  });
});
