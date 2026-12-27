// A game that the server stops or points at another release, on the real page script; and a game whose frame has no origin of its own.
import { afterEach, describe, expect, it } from "vitest";
import { ARCADE_ORIGIN, createWorld } from "./world";
import { Parent } from "./actors";
import { flush, openTab, type Tab } from "./dom";
import { changeGame, forgetGameState, GAMES } from "../../src/lib/game-state";
const tabs: Tab[] = []; afterEach(() => { forgetGameState(); for (const t of tabs.splice(0)) t.close(); });

async function page(game: string, isolated = false, signedInAs?: string) {
  const w = createWorld(), b = w.browser(), events: string[] = [];
  if (signedInAs) await b.post("/api/auth/signup", { username: signedInAs, pin: "7391" });
  const host = openTab(w, b); tabs.push(host);
  const g = openTab(w, w.browser(ARCADE_ORIGIN), { parent: host, crossOrigin: true, isolated, url: `${ARCADE_ORIGIN}/arcade/${game}/index.html` }); tabs.push(g);
  const mg = host.sdk({ game, boards: [game], saves: game, host: true, isolated, frame: g.frame, onStop: () => events.push("stop"), onRelease: (r: string) => events.push(r), onLimit: () => events.push("limit") });
  await flush(20); const inGame = g.sdk({ game }); await flush(20);
  return { w, b, host, g, mg, inGame, events, ov: () => host.doc.querySelector(".mg-ov")?.textContent ?? "" };
}

describe("a game the server stops", () => {
  it("leaves the screen at the next tick of the clock, for a guest too, and does not open again until it is started", async () => {
    const x = await page("flappy"); expect(await x.mg.gate()).toBe(true); await x.host.fire(30); expect(x.events).toEqual([]);
    await changeGame({ action: "stop", game: "flappy" }, x.w.kv, x.w.now);
    await x.host.fire(16); await flush(20);
    expect(x.events).toEqual(["stop"]); expect(x.ov()).toContain("This game is taking a rest");
    x.host.doc.querySelector<HTMLButtonElement>(".mg-ov button")!.click(); await flush(10);
    await x.host.fire(60); expect(x.events).toEqual(["stop"]); expect(x.ov()).toBe("");                 // said once, not every tick
    const y = await page("bounce"); expect(await y.mg.gate()).toBe(true);
  });
  it("does not even start on a page opened later", async () => {
    const x = await page("flappy"); await changeGame({ action: "stop", game: "flappy" }, x.w.kv, x.w.now);
    const g = x.mg.gate(); await flush(20); expect(x.ov()).toContain("taking a rest"); x.host.doc.querySelector<HTMLButtonElement>(".mg-ov button")!.click(); expect(await g).toBe(false);
  });
  it("the clock's answers say nothing about games to anybody who does not name one", async () => {
    const w = createWorld(), b = w.browser(); expect((await b.get("/api/family/play/status")).json).not.toHaveProperty("game");
    expect((await b.get("/api/family/play/status?game=zed")).json).not.toHaveProperty("game"); expect((await b.get("/api/family/play/status?game=flappy")).json.game).toEqual({});
  });
});

describe("a game that is older than a parent chose", () => {
  it("does not open for their child, closes when the parent changes their mind, and says whose choice it is", async () => {
    const w = createWorld(), mum = await Parent.signup(w), kid = await mum.addChild("leo", 2016), set = (gamesUpTo: number) => mum.b.patch("/api/family/profiles/leo", { settings: { gamesUpTo } });
    const host = openTab(w, kid.b), events: string[] = []; tabs.push(host);
    const mg = host.sdk({ game: "breachline", boards: ["breachline"], host: true, onOlder: () => events.push("older"), onLimit: () => { events.push("limit"); void mg.gate(); } }); await flush(20);
    const ov = () => host.doc.querySelector(".mg-ov")?.textContent ?? "", ok = async () => { host.doc.querySelector<HTMLButtonElement>(".mg-ov button.mg-go")!.click(); await flush(10); };
    const g = mg.gate(); await flush(20); expect(ov()).toContain("for older players"); await ok(); expect(await g).toBe(false); expect(events).toEqual(["older"]);
    await set(13); expect(await mg.gate()).toBe(true); await host.fire(16); expect(ov()).toBe("");
    await set(7); await host.fire(16); await flush(20); expect(events).toEqual(["older", "limit"]); expect(ov()).toContain("for older players"); await ok();
    await host.fire(60); expect(events).toEqual(["older", "limit", "older"]); expect(ov()).toBe("");   // said once
  });
  it("a guest with the same link still plays it", async () => { const x = await page("breachline"); expect(await x.mg.gate()).toBe(true); });
});

describe("a game without an origin of its own", () => {
  it("is known by its window: it plays, scores and saves through the page, and a copy with another address is not answered", async () => {
    const x = await page("dungeon-crawler", true, "emma"); await x.inGame.ready; expect(x.inGame.who()?.username).toBe("emma");
    expect(await x.inGame.gate()).toBe(true);
    expect(await x.inGame.save({ level: 4, bag: ["key"] })).toBe(true); expect(await x.inGame.load()).toEqual({ level: 4, bag: ["key"] });
    const heard: unknown[] = []; x.g.w.addEventListener("message", (e: any) => heard.push(e.data));
    const ev = new x.host.w.Event("message"); Object.assign(ev, { data: { mg: 1, id: 1, type: "load" }, source: x.g.frame.contentWindow, origin: ARCADE_ORIGIN }); x.host.w.dispatchEvent(ev); await flush(10);
    expect(heard).toEqual([]);
  });
  it("its notebook is its own and the player's own, and has a size", async () => {
    const x = await page("dungeon-crawler", true, "emma"); await x.inGame.save("mine");
    expect(Object.keys(x.host.w.localStorage)).toEqual(["mg-save:dungeon-crawler:emma"]);
    expect(await x.inGame.save("x".repeat(70_000))).toBe(false); expect(await x.inGame.load()).toBe("mine");
    x.g.w.parent.postMessage({ mg: 1, id: 9, type: "save", key: "mg-save:minecraft-2d:emma", value: "theirs" }, "*"); await flush(10);
    expect(Object.keys(x.host.w.localStorage)).toEqual(["mg-save:dungeon-crawler:emma"]);
  });
  it("every isolated game has a release to serve", () => { for (const g of GAMES) if (g.releases.length) expect(g.releases[0]).toMatch(/^[a-f0-9]{64}$/); expect(GAMES.filter((g) => g.releases.length).map((g) => g.bundle)).toContain("dungeon-crawler"); });
});
