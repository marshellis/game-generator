// Accounts made without a grown-up (no new ones on the live site), and what every account without a family can do for itself.
import { describe, expect, it } from "vitest";
import { createWorld, type Browser, type World } from "./sim/world";
import { Kid, Parent } from "./sim/actors";
import { FIRST, isNewPin, isNickname, nickname, nicknames, SECOND } from "../src/lib/profile/nicknames";
import { validateUsername } from "../src/lib/profile/auth";

const PIN = "739154";
const strict = (w: World): Browser => { const b = w.browser(); b.strict = true; return b; };
async function fresh(w: World, username = nickname()) { const b = strict(w); expect((await b.post("/api/auth/signup", { username, pin: PIN })).status).toBe(201); return new Kid(w, b, username); }
const holding = async (w: World, name: string) => { const out: string[] = []; for (const k of await w.kv.keys("")) if ((k + JSON.stringify(await w.kv.get(k))).includes(name)) out.push(k); return out; };

describe("picked nicknames", () => {
  it("every pair fits a username, and only picked ones are recognised", () => {
    for (const a of FIRST) for (const b of SECOND) expect(validateUsername(`${a}-${b}-99`)).toBe(true);
    expect(nicknames(5).every(isNickname)).toBe(true); expect(FIRST.length * SECOND.length * 90).toBeGreaterThan(250_000);
    for (const bad of ["emma", "emma-smith-11", "brave-fox", "brave-fox-7", "brave-fox-007", "brave-emma-12", "BRAVE-fox-12", "brave-fox-12x"]) expect(isNickname(bad), bad).toBe(false);
  });
  it("a PIN is six numbers and not the first one anybody tries", () => {
    expect(isNewPin(PIN)).toBe(true); expect(isNewPin("112233")).toBe(true);
    for (const bad of ["7391", "7391546", "000000", "123456", "987654", "12a456"]) expect(isNewPin(bad), bad).toBe(false);
  });
});

describe("the live site makes no new account without a grown-up", () => {
  it("says to ask one, whatever is sent, and keeps nothing; an account that exists still signs in", async () => {
    const w = createWorld(), kid = await fresh(w, "brave-fox-12"), b = strict(w); b.live = true;
    const before = (await w.kv.keys("")).length;
    for (const body of [{ username: "wise-yeti-56", pin: PIN }, { username: "emma", pin: "7391" }, { username: kid.name, pin: PIN }, {}]) expect(await b.post("/api/auth/signup", body)).toMatchObject({ status: 403, json: { error: "ask-a-grown-up" } });
    expect(await w.store.getUser("wise-yeti-56")).toBeNull(); expect((await w.kv.keys("")).length).toBe(before);
    expect((await b.post("/api/auth/login", { username: kid.name, pin: PIN })).status).toBe(200);
  });
});

describe("an account without a grown-up", () => {
  it("cannot have a typed name or a short PIN, and holds nothing else", async () => {
    const w = createWorld(), b = strict(w);
    expect((await b.post("/api/auth/signup", { username: "emma", pin: PIN })).json.error).toBe("pick-a-nickname");
    expect((await b.post("/api/auth/signup", { username: "brave-fox-12", pin: "7391" })).json.error).toBe("pin-six");
    expect((await b.post("/api/auth/signup", { username: "brave-fox-12", pin: PIN, birthYear: 2016, email: "a@b.co", name: "Emma" })).status).toBe(201);
    expect(Object.keys((await w.store.getUser("brave-fox-12"))!).sort()).toEqual(["avatar", "avatarColor", "createdAt", "limited", "pinHash"]);
  });
  it("has a guest's day, once for all its devices, and is asked no questions", async () => {
    const w = createWorld(), kid = await fresh(w), other = w.browser();
    expect((await other.post("/api/auth/login", { username: kid.name, pin: PIN })).status).toBe(200);
    expect(await kid.status()).toMatchObject({ ok: true, alone: true, remainingSec: 15 * 60 });
    expect((await kid.status()).guest).toBeUndefined();
    await kid.play(15 * 60);
    expect((await other.get("/api/family/play/status")).json).toMatchObject({ ok: false, reason: "limit" });
    expect((await kid.b.get("/api/family/learn/next?count=1")).status).toBe(409);
    expect((await holding(w, kid.name)).every((k) => k.includes(":today:"))).toBe(true);
    w.advance(86400e3); expect((await kid.status()).ok).toBe(true);
  });
  it("an account from before keeps its four-number PIN and its unlimited play", async () => {
    const w = createWorld(), b = w.browser(); await b.post("/api/auth/signup", { username: "solo", pin: "7391" }); // made under the old rules
    const now = strict(w); expect((await now.post("/api/auth/login", { username: "solo", pin: "7391" })).status).toBe(200);
    expect((await now.get("/api/family/play/status")).json).toEqual({ ok: true, unmanaged: true });
  });
  it("brought into a family, it follows the family's rules", async () => {
    const w = createWorld(), kid = await fresh(w), mum = await Parent.signup(w);
    expect((await mum.b.post("/api/family/profiles/claim", { username: kid.name, pin: PIN, birthYear: 2016 })).status).toBe(201);
    expect(await kid.status()).toMatchObject({ remainingSec: 20 * 60 }); expect((await kid.status()).alone).toBeUndefined();
  });
});

describe("looking after my own account", () => {
  async function played(w: World) {
    const kid = await fresh(w, "brave-fox-12"), pal = await fresh(w, "calm-owl-34");
    await kid.b.post("/api/scores", { game: "flappy", score: 12 }); await kid.b.post("/api/me/completions", { game: "maze", puzzleId: "maze-1", grade: "g3" });
    await w.store.bumpScore("net-rally-duo", "brave-fox-12&calm-owl-34", 7); await kid.play(60); // a team score from before 2026-12-29
    return { kid, pal };
  }
  it("download holds all of it and no PIN", async () => {
    const w = createWorld(), { kid } = await played(w), out = (await kid.b.get("/api/me/export")).json;
    expect(out).toMatchObject({ account: { username: "brave-fox-12", pinHash: "(set)" }, leaderboards: {}, bests: { flappy: 12 }, teamScores: [{ score: 7 }], completions: { "maze:maze-1": { grade: "g3" } } });
    expect(Object.keys(out).some((k) => k.startsWith("today:"))).toBe(true); expect(JSON.stringify(out)).not.toContain("scrypt");
    expect((await w.browser().get("/api/me/export")).status).toBe(401);
  });
  it("delete needs the PIN, then leaves nothing", async () => {
    const w = createWorld(), { kid } = await played(w);
    expect((await kid.b.delete("/api/me", { pin: "111222" })).json.error).toBe("bad-pin"); expect((await kid.b.delete("/api/me")).status).toBe(403);
    expect((await kid.b.delete("/api/me", { pin: PIN })).status).toBe(200);
    expect(await holding(w, "brave-fox-12")).toEqual([]); expect(await w.store.getUser("brave-fox-12")).toBeNull();
    for (const [, rows] of w.store.boards) for (const m of rows.keys()) expect(m).not.toContain("brave-fox-12");
    expect((await kid.b.get("/api/me")).status).toBe(401);
  });
  it("a new nickname takes everything along and frees the old one", async () => {
    const w = createWorld(), { kid, pal } = await played(w);
    expect((await kid.b.patch("/api/me", { nickname: "emma", pin: PIN })).json.error).toBe("pick-a-nickname");
    expect((await kid.b.patch("/api/me", { nickname: "calm-owl-34", pin: PIN })).json.error).toBe("taken");
    expect((await kid.b.patch("/api/me", { nickname: "wise-yeti-56", pin: PIN })).status).toBe(200);
    expect((await kid.b.get("/api/me")).json.username).toBe("wise-yeti-56");
    expect((await kid.b.get("/api/me/export")).json).toMatchObject({ bests: { flappy: 12 }, teamScores: [{ member: "calm-owl-34&wise-yeti-56", score: 7 }], completions: { "maze:maze-1": {} } });
    expect((await kid.status()).remainingSec).toBeLessThan(15 * 60); // not a way to a new day
    expect(await holding(w, "brave-fox-12")).toEqual([]); expect(await w.store.getUser("brave-fox-12")).toBeNull(); void pal;
  });
  it("a child in a family asks the parent to download and delete; the parent can rename", async () => {
    const w = createWorld(), mum = await Parent.signup(w), kid = await mum.addChild("leo", 2016);
    for (const r of [await kid.b.get("/api/me/export"), await kid.b.delete("/api/me", { pin: "" })]) expect(r).toMatchObject({ status: 403, json: { error: "ask-parent" } });
    await kid.play(60); const left = (await kid.status()).remainingSec;
    expect((await mum.b.post("/api/family/profiles/leo/nickname", { nickname: "Leo Smith" })).json.error).toBe("pick-a-nickname");
    expect((await mum.b.post("/api/family/profiles/leo/nickname", { nickname: "wise-yeti-56" })).status).toBe(200);
    const again = await mum.handDevice("wise-yeti-56"); expect((await again.status()).remainingSec).toBe(left);
    expect((await mum.household()).json.profiles).toMatchObject([{ username: "wise-yeti-56", birthYear: 2016 }]); expect(await holding(w, "leo")).toEqual([]);
    const dad = await Parent.signup(w, "dad@x.com"); expect((await dad.b.post("/api/family/profiles/wise-yeti-56/nickname", { nickname: "calm-owl-34" })).status).toBe(404);
  });
  it("a child in a family takes another picked nickname: everything and every limit comes along, and only for themselves", async () => {
    const w = createWorld(), mum = await Parent.signup(w), kid = await mum.addChild("leo", 2016), sis = await mum.addChild("ava", 2014), me = async (b = kid.b) => (await b.get("/api/me")).json;
    await mum.settings("leo", { allowance: { freePlayMin: 7, maxPlayMin: 30 } }); await kid.b.post("/api/me/completions", { game: "maze", puzzleId: "maze-1", grade: "g3" }); await kid.play(60); const left = (await kid.status()).remainingSec;
    for (const nickname of ["Leo Smith", "emma", "", undefined]) expect((await kid.b.patch("/api/me", { nickname })).json.error).toBe("pick-a-nickname");
    await sis.b.patch("/api/me", { nickname: "calm-owl-34" }); expect((await me(sis.b)).username).toBe("calm-owl-34");
    expect((await kid.b.patch("/api/me", { nickname: "calm-owl-34" })).json.error).toBe("taken"); expect((await me()).username).toBe("leo");
    expect((await kid.b.patch("/api/me", { nickname: "wise-yeti-56" })).status).toBe(200); expect((await me()).username).toBe("wise-yeti-56");
    expect((await kid.status()).remainingSec).toBe(left); expect((await kid.b.get("/api/me/completions")).json.total).toBe(1); expect(await holding(w, "leo")).toEqual([]);
    const now = (await mum.household()).json.profiles; expect(now.map((p: { username: string }) => p.username)).toEqual(["wise-yeti-56", "calm-owl-34"]); expect(now[0]).toMatchObject({ birthYear: 2016, settings: { allowance: { freePlayMin: 7, maxPlayMin: 30 } } });
    expect((await w.browser().patch("/api/me", { nickname: "tidy-fox-20" })).status).toBe(401);
  });
  it("with a PIN from the parent the child types it, and wrong ones run out; nobody renames over and over", async () => {
    const w = createWorld(), mum = await Parent.signup(w), kid = await mum.addChild("leo", 2016), to = (nickname: string, pin?: string) => kid.b.patch("/api/me", { nickname, pin });
    expect((await kid.b.get("/api/me")).json.pin).toBeUndefined(); await mum.b.patch("/api/family/profiles/leo", { pin: "4821" }); expect((await kid.b.get("/api/me")).json.pin).toBe(true);
    for (const pin of [undefined, "1111"]) expect(await to("wise-yeti-56", pin)).toMatchObject({ status: 403, json: { error: "bad-pin" } });
    expect((await to("wise-yeti-56", "4821")).status).toBe(200); for (let i = 0; i < 8; i++) await to("calm-owl-34", "0000"); expect((await to("calm-owl-34", "4821")).status).toBe(429);
    const two = await mum.addChild("ava", 2014), got: number[] = []; for (let i = 10; i < 20; i++) got.push((await two.b.patch("/api/me", { nickname: `tidy-fox-${i}` })).status);
    expect(got).toEqual([200, 200, 200, 200, 200, 200, 200, 429, 429, 429]); // eight for the family: the first was the other child's
  });
  it("a parent cannot type a name for a new child on the live site", async () => {
    const w = createWorld(), mum = await Parent.signup(w); mum.b.strict = true;
    expect((await mum.b.post("/api/family/profiles", { nickname: "leo", birthYear: 2016 })).json.error).toBe("pick-a-nickname");
    expect((await mum.b.post("/api/family/profiles", { nickname: "wise-yeti-56", birthYear: 2016 })).status).toBe(201);
  });
});
