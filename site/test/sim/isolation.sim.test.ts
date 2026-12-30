// The isolated arcade origin: a game running on play.marshellis.com has no cookies and no site access;
// the host page relays an allowlist. These tests play the part of a hostile game trying to get out.
import { describe, it, expect, afterEach } from "vitest";
import { Browser, createWorld, ARCADE_ORIGIN, SITE_ORIGIN, type World } from "./world";
import { Parent } from "./actors";
import { openTab, flush } from "./dom";
import { verifyPass } from "../../src/lib/family/pass";
import { originAllowed, selfOrigins } from "../../src/lib/origin";
import { forgetGameState } from "../../src/lib/game-state";
import { changeAccess, familyOf } from "../../src/lib/studio/access";
import { own } from "../../src/lib/studio/ours";
import { setPlaysStore } from "../../src/lib/studio/plays";
import { memoryReportStore } from "../../src/lib/report/store";

const tabs: ReturnType<typeof openTab>[] = [];
afterEach(() => { tabs.splice(0).forEach((t) => t.close()); });

async function setup(settings: object = { allowance: { freePlayMin: 10, maxPlayMin: 10 }, enforcement: "hard" }, first?: (w: World, mum: Parent) => Promise<void>) {
  const w = createWorld();
  const mum = await Parent.signup(w); await first?.(w, mum);
  const kid = await mum.addChild("ava", 2017, { leaderboard: true, ...settings });
  const host = openTab(w, kid.b, { url: `${SITE_ORIGIN}/arcade/x/play` }); tabs.push(host);
  // The game: its own origin, so its own (empty) cookie jar. It never sees the kid's cookies.
  const gameBrowser = w.browser(ARCADE_ORIGIN);
  const game = openTab(w, gameBrowser, { url: `${ARCADE_ORIGIN}/arcade/x/index.html`, parent: host, crossOrigin: true }); tabs.push(game);
  const mg = host.sdk({ game: "flappy", boards: ["flappy"], rooms: ["nexus"], host: true, frame: game.frame });
  await flush(30);
  const gsdk = game.sdk({ game: "flappy" });
  await flush(30);
  return { w, mum, kid, host, game, gameBrowser, mg, gsdk };
}

describe("origin guard", () => {
  it("allows same-origin and header-less writes, refuses foreign origins, never blocks reads", () => {
    const self = [SITE_ORIGIN];
    expect(originAllowed("POST", SITE_ORIGIN, self)).toBe(true);
    expect(originAllowed("POST", undefined, self)).toBe(true); // webhooks, curl
    expect(originAllowed("POST", ARCADE_ORIGIN, self)).toBe(false);
    expect(originAllowed("DELETE", "https://evil.example", self)).toBe(false);
    expect(originAllowed("GET", "https://evil.example", self)).toBe(true);
    const req = new Request("http://internal/", { headers: { "x-forwarded-host": "games.marshellis.com" } });
    expect(selfOrigins(req, new URL("http://internal/"))).toContain("https://games.marshellis.com");
  });
});

describe("a game on the isolated origin", () => {
  it("has no ambient authority: direct calls to the family API from its own origin do nothing", async () => {
    const { gameBrowser } = await setup();
    for (const [m, u] of [["GET", "/api/family/household"], ["GET", "/api/me"], ["POST", "/api/family/billing/cancel"], ["DELETE", "/api/family/profiles/ava"]] as const) {
      const r = await gameBrowser.request(m, u, m === "GET" ? undefined : { password: "x" });
      expect(r.ok, `${m} ${u}`).toBe(false);
    }
    // Even forging the kid's host and hitting the site origin cross-site is refused by the Origin guard.
    const cross = await gameBrowser.request("POST", `${SITE_ORIGIN}/api/scores`, { game: "flappy", score: 5 });
    expect(cross.status).toBe(403);
  });
  it("can still do its job through the relay: identity, score, board, clock", async () => {
    const { w, kid, mg, gsdk } = await setup({ allowance: { freePlayMin: 30, maxPlayMin: 60 } });
    expect(mg.who()?.username).toBe("ava"); // host is signed in as the kid
    await gsdk.ready;
    expect(gsdk.who()?.username).toBe("ava"); // game learns who via the relay, not cookies
    const r = await gsdk.submitScore(42);
    expect(r?.best).toBe(42);
    expect(w.store.boards.get("flappy")?.get("ava")).toBe(42);
    expect(await gsdk.gate()).toBe(true);
    void kid;
  });
  it("a game that crashes is told to the site by name only, once per load, at most three times per page", async () => {
    const { host, game } = await setup(); const sent: any[] = [];
    const real = host.w.fetch; host.w.fetch = async (u: string, i: any) => { if (u !== "/api/beacon") return real(u, i); sent.push(JSON.parse(i.body)); return { ok: true, status: 204, json: async () => null }; };
    const crash = (error: unknown, message = "secret words") => { const ev = new game.w.Event("error"); Object.assign(ev, { error, message }); game.w.dispatchEvent(ev); };
    crash(null); crash(new Error("x"), "ResizeObserver loop limit exceeded"); expect(sent).toEqual([]);
    crash(new Error("secret words")); crash(new Error("again")); await flush(10);
    expect(sent).toEqual([{ crash: "flappy" }]);
    for (let i = 0; i < 9; i++) game.w.parent.postMessage({ mg: 1, type: "crash", game: "someone-elses" }, "*"); // a hostile game
    await flush(10); expect(sent).toEqual([{ crash: "flappy" }, { crash: "flappy" }, { crash: "flappy" }]);
  });
  it("the page says once that its game was opened, and once that somebody is still playing after three minutes; the game has no say in it", async () => {
    const { host, game, mg } = await setup({ allowance: { freePlayMin: 30, maxPlayMin: 60 } }), sent: any[] = [];
    const real = host.w.fetch; host.w.fetch = async (u: string, i: any) => { if (u !== "/api/beacon") return real(u, i); sent.push(JSON.parse(i.body)); return { ok: true, status: 204, json: async () => null }; };
    expect(await mg.gate()).toBe(true); await mg.gate(); expect(sent).toEqual([{ opened: "flappy" }]);
    for (let i = 0; i < 5; i++) game.w.parent.postMessage({ mg: 1, type: "blocked" }, "*");                             // "it tried something it may not": counted once
    await flush(10); expect(sent.splice(1)).toEqual([{ blocked: "flappy" }]);
    for (const type of ["opened", "stayed"]) game.w.parent.postMessage({ mg: 1, type }, "*");
    await host.fire(170); expect(sent).toHaveLength(1);
    await host.fire(300); expect(sent).toEqual([{ opened: "flappy" }, { stayed: "flappy" }]);
  });
  it("gets a game pass through the relay (getPass), bound to the room, and noTime once the budget is gone", async () => {
    process.env.GAME_PASS_SECRET = "sim-pass-secret";
    const { w, gsdk } = await setup({ allowance: { freePlayMin: 30, maxPlayMin: 60 } });
    await gsdk.ready;
    const p = await gsdk.getPass("nexus");
    expect(p.pass).toBeTruthy();
    const claims = verifyPass(p.pass, "sim-pass-secret", Math.floor(w.now / 1000));
    expect(claims).toMatchObject({ u: "ava", room: "nexus", exp: p.exp });
    for (const room of ["BAD ROOM", "galaga", "nexus-2", ""]) expect(await gsdk.getPass(room), room).toBeNull(); // only the rooms its game.json names
    delete process.env.GAME_PASS_SECRET;
  });
  it("getPass is null for a guest game (no session on the isolated origin)", async () => {
    process.env.GAME_PASS_SECRET = "sim-pass-secret";
    const w = createWorld();
    const host = openTab(w, w.browser(SITE_ORIGIN), { url: `${SITE_ORIGIN}/arcade/x/play` }); tabs.push(host);
    const game = openTab(w, w.browser(ARCADE_ORIGIN), { url: `${ARCADE_ORIGIN}/arcade/x/index.html`, parent: host, crossOrigin: true }); tabs.push(game);
    host.sdk({ game: "flappy", boards: ["flappy"], rooms: ["nexus"], host: true, frame: game.frame }); await flush(30);
    const gsdk = game.sdk({ game: "flappy" }); await flush(30);
    expect(await gsdk.getPass("nexus")).toBeNull();
    delete process.env.GAME_PASS_SECRET;
  });
  it("cannot use the relay to reach parent, billing, profile or store routes (allowlist)", async () => {
    const { w, mum, game, gameBrowser } = await setup();
    // Speak the wire protocol directly, like a game that skips the SDK.
    const sent: any[] = [];
    game.w.addEventListener("message", (e: any) => sent.push(e.data));
    const ask = async (method: string, path: string, body?: unknown) => {
      const id = Math.floor(Math.random() * 1e9);
      game.w.parent.postMessage({ mg: 1, id, type: "api", method, path, body });
      await flush(40);
      return sent.find((m) => m.id === id);
    };
    for (const [m, p] of [
      ["DELETE", "/api/family/profiles/ava"], ["POST", "/api/family/billing/cancel"], ["POST", "/api/family/billing/checkout"],
      ["GET", "/api/family/household"], ["GET", "/api/family/profiles/ava/export"], ["PATCH", "/api/family/profiles/ava"],
      ["POST", "/api/family/store/review"], ["POST", "/api/family/switch"], ["GET", "/api/family/picker"],
      ["GET", "/api/me/trophies"], ["GET", "/api/../family/household"], ["GET", "https://evil.example/x"],
    ]) {
      const r = await ask(m, p, { password: "x" });
      expect(r?.status, `${m} ${p} must not be relayed`).toBe(403);
    }
    expect(await w.store.getUser("ava")).not.toBeNull();
    void mum; void gameBrowser;
  });
  it("only the real iframe's window can talk to the relay (another window is ignored)", async () => {
    const { w, kid, host } = await setup();
    const stranger = openTab(w, w.browser(ARCADE_ORIGIN), { parent: host, crossOrigin: true }); tabs.push(stranger);
    const got: any[] = [];
    stranger.w.addEventListener("message", (e: any) => got.push(e.data));
    stranger.w.parent.postMessage({ mg: 1, id: 7, type: "api", method: "GET", path: "/api/me" });
    await flush(40);
    expect(got).toEqual([]); // host ignored it: source is not frame.contentWindow
    void kid;
  });
  it("time limits still hold: the relayed game cannot run a second clock, and the host gate speaks for it", async () => {
    const { w, kid, host, gsdk } = await setup({ allowance: { freePlayMin: 5, maxPlayMin: 5 }, enforcement: "hard" });
    gsdk.startPlaying(); // delegated to the host: must not start its own timer
    await host.fire(4 * 60);
    expect((await kid.status()).remainingSec).toBeLessThan(75);
    expect((await kid.status()).remainingSec).toBeGreaterThan(40);
    await host.fire(2 * 60);
    expect((await kid.status()).ok).toBe(false);
    // The game asking to start another round gets the host's answer: no.
    const overlayBefore = host.doc.querySelectorAll(".mg-ov").length;
    const g = gsdk.gate();
    await flush(60);
    expect(host.doc.querySelectorAll(".mg-ov").length).toBeGreaterThan(overlayBefore);
    host.doc.querySelector<HTMLButtonElement>(".mg-go")!.click();
    expect(await g).toBe(false);
    void w;
  });
});

describe("legacy games through compat.js (they call fetch('/api/...') directly)", () => {
  async function legacy(slug = "bounce", grants: { boards?: string[]; rooms?: string[] } = { boards: [slug], rooms: ["battle-1"] }) {
    const w = createWorld();
    const mum = await Parent.signup(w);
    const kid = await mum.addChild("ava", 2017, { leaderboard: true, allowance: { freePlayMin: 30, maxPlayMin: 60 } });
    const host = openTab(w, kid.b, { url: `${SITE_ORIGIN}/arcade/x/play` }); tabs.push(host);
    const game = openTab(w, w.browser(ARCADE_ORIGIN), { url: `${ARCADE_ORIGIN}/arcade/x/index.html`, parent: host, crossOrigin: true, compat: true }); tabs.push(game);
    host.sdk({ game: slug, ...grants, host: true, frame: game.frame });
    await flush(30);
    return { w, game };
  }
  it("a game that fetches /api/me, posts a score and reads the board keeps working, as the kid", async () => {
    const { w, game } = await legacy();
    const me = await game.w.fetch("/api/me");
    expect(me.status).toBe(200);
    expect((await me.json()).username).toBe("ava");
    expect((await game.w.fetch("/api/scores", { method: "POST", body: JSON.stringify({ game: "bounce", score: 33 }) })).status).toBe(200);
    expect(w.store.boards.get("bounce")?.get("ava")).toBe(33);
    const board = await (await game.w.fetch("/api/leaderboard?game=bounce&limit=10")).json();
    expect(board.top[0]).toMatchObject({ username: "ava", score: 33 });
    expect((await game.w.fetch("/api/scores", { method: "DELETE", body: JSON.stringify({ game: "bounce" }) })).status).toBe(200); // glass-bridge penalty
  });
  it("a framed game can only write and read the boards its game.json declares", async () => {
    const { w, game } = await legacy("nexus", { boards: ["nexus-stairs", "nexus-race"] }); // what play.astro reads from its game.json
    const post = async (g: string) => (await game.w.fetch("/api/scores", { method: "POST", body: JSON.stringify({ game: g, score: 5 }) })).status;
    expect(await post("nexus-race")).toBe(200);
    expect(w.store.boards.get("nexus-race")?.get("ava")).toBe(5);
    for (const g of ["nexus", "nexus-other", "flappy", "nexusx", "nexus_", "nexus_race", "Nexus-race", "bounce"]) {
      expect(await post(g), `POST ${g}`).toBe(403);
      expect((await game.w.fetch(`/api/leaderboard?game=${g}&limit=10`)).status, `GET ${g}`).toBe(403);
      expect((await game.w.fetch("/api/scores", { method: "DELETE", body: JSON.stringify({ game: g }) })).status, `DELETE ${g}`).toBe(403);
    }
    expect(w.store.boards.get("flappy")?.get("ava")).toBeUndefined();
    expect((await game.w.fetch("/api/leaderboard?game=nexus-race&limit=10")).status).toBe(200);
  });
  it("a page that forgets to say what its game declares relays no board and no room", async () => {
    const { game } = await legacy("bounce", {});
    expect((await game.w.fetch("/api/scores", { method: "POST", body: JSON.stringify({ game: "bounce", score: 5 }) })).status).toBe(403);
    expect((await game.w.fetch("/api/leaderboard?game=bounce&limit=10")).status).toBe(403);
    expect((await game.w.fetch("/api/family/pass", { method: "POST", body: JSON.stringify({ room: "bounce" }) })).status).toBe(403);
  });
  it("the same shim still cannot reach anything dangerous", async () => {
    const { w, game } = await legacy();
    for (const [m, p] of [["GET", "/api/family/household"], ["POST", "/api/family/billing/cancel"], ["DELETE", "/api/family/profiles/ava"], ["POST", "/api/family/switch"]]) {
      expect((await game.w.fetch(p, { method: m, body: m === "GET" ? undefined : JSON.stringify({ password: "x" }) })).status, `${m} ${p}`).toBe(403);
    }
    expect(await w.store.getUser("ava")).not.toBeNull();
  });
  it("multiplayer game pass: allowed for a sane room, refused for a malformed one", async () => {
    process.env.GAME_PASS_SECRET = "pass-secret-for-sim";
    try {
      const { game } = await legacy();
      const ok = await game.w.fetch("/api/family/pass", { method: "POST", body: JSON.stringify({ room: "battle-1" }) });
      expect(ok.status).toBe(200);
      expect((await ok.json()).pass).toMatch(/\./);
      expect((await game.w.fetch("/api/family/pass", { method: "POST", body: JSON.stringify({ room: "../x" }) })).status).toBe(403);
    } finally { delete process.env.GAME_PASS_SECRET; }
  });
  it("outside the isolated origin the shim does nothing (same-origin games keep their own fetch)", async () => {
    const w = createWorld();
    const t = openTab(w, w.browser(), { compat: true }); tabs.push(t);
    const before = t.w.fetch;
    expect(t.w.fetch).toBe(before);
    expect((await t.w.fetch("/api/me")).status).toBe(401); // a real, direct call
  });
});


describe("SDK robustness", () => {
  it("a learning break whose answers all fail to reach the server asks again instead of crashing (gate never throws on a null status)", async () => {
    const w = createWorld(), mum = await Parent.signup(w);
    const kid = await mum.addChild("ava", 2017, { leaderboard: true, allowance: { freePlayMin: 0, maxPlayMin: 90 }, mix: { preset: "balanced", questionsPerBreak: 1 } });
    const tab = openTab(w, kid.b); tabs.push(tab);
    const mg = tab.sdk({ game: "x" });
    await flush(40);
    const realFetch = tab.w.fetch;
    tab.w.fetch = async (u: string, i?: any) => (String(u).includes("learn/answer") ? null : realFetch(u, i));   // the network drops every answer
    const g = mg.gate();
    await flush(80);
    tab.doc.querySelector<HTMLButtonElement>(".mg-pickone button")!.click(); await flush(40);
    tab.doc.querySelectorAll<HTMLButtonElement>(".mg-ch button")[0]!.click();
    await flush(900);
    tab.doc.querySelector<HTMLButtonElement>(".mg-go")!.click();
    // Nothing was earned, so the gate correctly asks again (a fresh brain break). Before the fix it instead REJECTED with
    // "Cannot read properties of null (reading 'ok')" and the game was left hanging.
    const outcome = await Promise.race([g.then(() => "resolved", (e: Error) => "rejected: " + e.message), new Promise((r) => setTimeout(() => r("asking again"), 600))]);
    expect(outcome).toBe("asking again");
    expect(tab.doc.querySelectorAll(".mg-ch button").length).toBeGreaterThan(0);
  });
  it("loading the SDK twice on one page injects its stylesheet once", async () => {
    const w = createWorld(), b = w.browser(), tab = openTab(w, b); tabs.push(tab);
    tab.sdk({ game: "x" }); tab.sdk({ game: "x" }); tab.sdk({ game: "x" });
    expect(tab.doc.querySelectorAll("#mg-sdk-css").length).toBe(1);
  });
});

describe("how a round went, for the maker's totals (studio/plays.ts)", () => {
  it("passes on won or not and a part from 1 to 20, and nothing else a game puts in it", async () => {
    const { gsdk, mg } = await setup(undefined, async (w) => { setPlaysStore(memoryReportStore()); const { email } = await Parent.signup(w, "maker@x.com"), hid = (await familyOf(email, w.deps()))!; await changeAccess("give", email, w.deps()); await own(hid, ["flappy"], w.deps()); forgetGameState(); }), sent: any[] = [], request = Browser.prototype.request; await mg.gate(); Browser.prototype.request = function (m: string, u: string, b?: any, x?: any) { if (u.endsWith("/play/tick") && b?.round) sent.push(b.how); return request.call(this, m, u, b, x); };
    try {
      for (const how of [{ won: true, at: 4 }, { won: "ava", at: "ava", name: "ava" }, { at: 21 }, { at: 0 }, { at: 1.5, won: false }, "ava", null, undefined]) { await gsdk.roundEnded(how); await flush(10); }
    } finally { Browser.prototype.request = request; setPlaysStore(); }
    expect(sent).toEqual([{ won: true, at: 4 }, {}, {}, {}, { won: false }, {}, {}, {}]);
  });
});
