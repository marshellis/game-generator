// Brain breaks must always END: a refused, broken or repeated break may never trap a child in front of a game that will not load.
import { describe, it, expect, afterEach, beforeEach } from "vitest";
import { createWorld, SITE_ORIGIN } from "./world";
import { Parent } from "./actors";
import { openTab, flush } from "./dom";
import { sell } from "../strategies";

beforeEach(() => sell("subscription")); // limits are only there when something that lifts them is for sale

const tabs: ReturnType<typeof openTab>[] = [];
afterEach(() => { tabs.splice(0).forEach((t) => t.close()); });

async function setup(settings: object) {
  const w = createWorld(), mum = await Parent.signup(w), kid = await mum.addChild("ava", 2017, settings);
  let asked = 0;
  w.tap = (_m, url) => { if (url.includes("/learn/next")) asked++; };
  return { w, mum, kid, asks: () => asked, resetAsks: () => { asked = 0; } };
}
async function hostTab(x: Awaited<ReturnType<typeof setup>>, opts: object = {}) {
  const t = openTab(x.w, x.kid.b, { url: `${SITE_ORIGIN}/arcade/x/play` }); tabs.push(t);
  const real = t.w.fetch; let n = 0; // a runaway loop goes quiet after 50 asks, so a regression FAILS here instead of hanging the suite
  t.w.fetch = (url: string, init: any) => (url.includes("/learn/next") && ++n > 50 ? new Promise(() => {}) : real(url, init));
  const mg = t.sdk({ game: "flappy", host: true, ...opts });
  await mg.ready; await flush(10);
  return { t, mg };
}
const overlays = (t: ReturnType<typeof openTab>) => [...t.doc.querySelectorAll(".mg-ov")];
const press = async (t: ReturnType<typeof openTab>) => { (t.doc.querySelector(".mg-ov button.mg-go") as HTMLButtonElement).click(); await flush(10); };

const OUT = { allowance: { freePlayMin: 0, maxPlayMin: 60 }, mix: { preset: "balanced", questionsPerBreak: 3 }, enforcement: "soft" };

describe("a break that cannot be served ends with one clear screen", () => {
  it("free plan's daily questions used up (402): status says limit, the gate says so once and closes", async () => {
    const x = await setup(OUT);
    for (let i = 0; i < 5; i++) await x.kid.learn(3, 0); // 15 wrong answers: today's questions gone, nothing earned
    expect((await x.kid.b.get("/api/family/learn/next")).status).toBe(402);
    expect(await x.kid.status()).toMatchObject({ ok: false, reason: "limit", breakNow: false });
    x.resetAsks();
    const { t, mg } = await hostTab(x);
    const gate = mg.gate(); await flush(60);
    expect(overlays(t)).toHaveLength(1);
    expect(t.doc.querySelector(".mg-ov")!.textContent).toMatch(/play time for today/);
    await press(t);
    expect(await gate).toBe(false);
    expect(x.asks()).toBe(0);
  });

  it("the parent left only subjects with nothing to ask (409): same", async () => {
    const x = await setup({ ...OUT, subjects: { math: false, logic: false, language: false, science: false, spatial: false } });
    expect((await x.kid.b.get("/api/family/learn/next")).status).toBe(409);
    expect(await x.kid.status()).toMatchObject({ ok: false, reason: "limit", breakNow: false });
    x.resetAsks();
    const { t, mg } = await hostTab(x);
    const gate = mg.gate(); await flush(60);
    await press(t);
    expect(await gate).toBe(false);
    expect(x.asks()).toBe(0);
  });

  // The client must hold on its own too: a cached SDK, a race with another tab, or a server error can still refuse.
  for (const status of [402, 409, 500]) {
    it(`learn/next answers ${status} although status said "learn": asked once, then a kind screen`, async () => {
      const x = await setup(OUT);
      const { t, mg } = await hostTab(x);
      let asks = 0; const real = t.w.fetch;
      t.w.fetch = async (url: string, init: any) => {
        if (!url.includes("/learn/next")) return real(url, init);
        if (++asks > 50) return new Promise(() => {});
        return { ok: false, status, json: async () => ({ error: "refused" }) };
      };
      const gate = mg.gate(); await flush(60);
      expect(asks).toBe(1);
      expect(overlays(t)).toHaveLength(1);
      await press(t);
      expect(await gate).toBe(false);
    });
  }

  it("a refused round break (time still left) just lets the child play", async () => {
    const x = await setup({ allowance: { freePlayMin: 30, maxPlayMin: 60 }, mix: { preset: "balanced", breakEveryRounds: 1 } });
    await x.kid.roundEnded();
    const { t, mg } = await hostTab(x); const real = t.w.fetch;
    t.w.fetch = async (url: string, init: any) => url.includes("/learn/next") ? { ok: false, status: 402, json: async () => ({}) } : real(url, init);
    expect(await mg.gate()).toBe(true);
    expect(overlays(t)).toHaveLength(0);
  });
});

describe("one break per finished round", () => {
  it("reloading the page at the same round count does not ask for the same break again; the next round does", async () => {
    const x = await setup({ allowance: { freePlayMin: 30, maxPlayMin: 60 }, mix: { preset: "balanced", breakEveryRounds: 2, dailyLearningTarget: 50 } });
    await x.kid.roundEnded(); await x.kid.roundEnded();
    expect((await x.kid.status()).breakNow).toBe(true);
    expect((await x.kid.status()).breakNow).toBe(true); // not taken yet: still due (a reload does not dodge it)
    await x.kid.learn(3);
    expect((await x.kid.status()).breakNow).toBe(false);
    await x.kid.roundEnded(); await x.kid.roundEnded();
    expect((await x.kid.status()).breakNow).toBe(true);
  });
});

describe("the host page while a break or the time-up screen is showing", () => {
  it("shows one screen however long the child thinks, and thinking costs no play time", async () => {
    const x = await setup({ ...OUT, allowance: { freePlayMin: 1, maxPlayMin: 60 } });
    let mg: any, raised = 0;
    const h = await hostTab(x, { onLimit: () => { raised++; void mg.gate(); } }); mg = h.mg;
    await h.t.fire(90); // the free minute runs out and the break comes up
    expect(overlays(h.t)).toHaveLength(1);
    const spent = async () => (await x.w.kv.get<any>((await x.w.kv.keys("data:ava:day:"))[0])).spentSec;
    const before = await spent();
    await h.t.fire(300); // five minutes of thinking
    expect(overlays(h.t)).toHaveLength(1);
    expect(raised).toBe(1);
    expect(await spent()).toBe(before);
  });
  it("time up is said once, not every 15 seconds", async () => {
    const x = await setup({ allowance: { freePlayMin: 0, maxPlayMin: 0 }, enforcement: "hard" });
    let mg: any;
    const h = await hostTab(x, { onLimit: () => { void mg.gate(); } }); mg = h.mg;
    const gate = mg.gate(); await flush(30); await press(h.t);
    expect(await gate).toBe(false);
    await h.t.fire(120);
    expect(overlays(h.t)).toHaveLength(0);
  });
  it("a game asking for the gate itself cannot use that to stop the clock or escape the limit", async () => {
    const x = await setup({ allowance: { freePlayMin: 1, maxPlayMin: 1 }, enforcement: "hard" });
    let raised = 0;
    const h = await hostTab(x, { onLimit: () => { raised++; } });
    await h.t.fire(75); // out of time: onLimit unloads the game
    expect(raised).toBe(1);
    const own = h.t.w.__mgHost.gate(); await flush(30); await press(h.t); // the game's own call
    expect(await own).toBe(false);
    const y = await setup({ allowance: { freePlayMin: 1, maxPlayMin: 1 }, enforcement: "hard" });
    let later = 0; const g = await hostTab(y, { onLimit: () => { later++; } });
    for (let i = 0; i < 6; i++) { expect(await g.t.w.__mgHost.gate()).toBe(true); await g.t.fire(10); } // asks while there is time
    await g.t.fire(45);
    expect(later).toBe(1);
  });
});
