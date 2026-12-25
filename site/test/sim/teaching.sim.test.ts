// A brain break that teaches, against the real handlers and the real SDK: choice, "here's how", the second go, no repeats, and
// questions a game asks as part of play.
import { describe, it, expect, afterEach, beforeEach } from "vitest";
import { createWorld, SITE_ORIGIN, ARCADE_ORIGIN } from "./world";
import { Parent, PASSWORD, type Kid } from "./actors";
import { openTab, flush } from "./dom";
import { checkAnswer, questionKey, type Item } from "../../src/lib/family/questions";
import { sell } from "../strategies";

beforeEach(() => sell("subscription")); // limits are only there when something that lifts them is for sale

const tabs: ReturnType<typeof openTab>[] = [];
afterEach(() => { tabs.splice(0).forEach((t) => t.close()); });
const PLENTY = { allowance: { freePlayMin: 30, maxPlayMin: 600 }, mix: { preset: "balanced", questionsPerBreak: 3, breakEveryRounds: 1, dailyLearningTarget: 200 } };

async function family(settings: object = PLENTY, plan = true) {
  const w = createWorld(), mum = await Parent.signup(w);
  if (plan) await mum.upgrade();
  return { w, mum, kid: await mum.addChild("ava", 2017, settings) };
}
const choiceFor = (k: Kid, it: Item, right: boolean) => it.choices.find((c) => checkAnswer(k.world.secret, it.id, it.token, c) === right)!;
const next = async (k: Kid, q = "count=1") => (await k.b.get(`/api/family/learn/next?${q}`)).json;
const answer = async (k: Kid, it: Item, right: boolean) => (await k.b.post("/api/family/learn/answer", { id: it.id, token: it.token, choice: choiceFor(k, it, right) })).json;

describe("the API", () => {
  it("a miss says what was right and how, and brings the skill back once without using up a daily question; a right answer says nothing more", async () => {
    const { kid } = await family(PLENTY, false);
    const it1 = (await next(kid)).items[0] as Item, r = await answer(kid, it1, false);
    expect(r).toMatchObject({ correct: false, answer: choiceFor(kid, it1, true) });
    expect(r.how.length).toBeGreaterThan(9);
    expect(r.again.skill).toBe(it1.skill);
    expect(r.again.prompt).not.toBe(it1.prompt);
    const second = await answer(kid, r.again, false);
    expect(second.answer).toBeTruthy();
    expect(second.again).toBeUndefined(); // once, not for ever
    // The free plan's 15 a day are still 15 questions, not 7 misses with their second goes.
    for (let i = 0; i < 14; i++) await answer(kid, (await next(kid)).items[0], false);
    expect((await kid.b.get("/api/family/learn/next")).status).toBe(402);
    const good = await family(); const ok = await answer(good.kid, (await next(good.kid)).items[0], true);
    expect(ok.correct).toBe(true); expect(ok).not.toHaveProperty("answer"); expect(ok).not.toHaveProperty("again");
  });
  it("offers two different skills and asks the one picked; a skill the child may not have is ignored", async () => {
    const { kid, mum } = await family();
    const { choose } = await next(kid, "count=3&choose=1");
    expect(choose).toHaveLength(2);
    expect(choose[0].id).not.toBe(choose[1].id);
    const got = await next(kid, `count=3&skill=${choose[1].id}`);
    expect(got.items.map((i: Item) => i.skill)).toEqual([choose[1].id, choose[1].id, choose[1].id]);
    await mum.settings("ava", { subjects: { math: false } });
    for (const skill of ["math.add", "logic.sudoku", "nope", "__proto__"]) for (const i of (await next(kid, `count=3&skill=${skill}`)).items) expect(i.skill).not.toMatch(/^math|sudoku/);
  });
  it("never repeats a question within a child's last 50, whatever the parent leaves switched on", async () => {
    for (const only of ["science", "language", "spatial", "logic", "math"]) {
      const { kid } = await family({ ...PLENTY, subjects: Object.fromEntries(["math", "logic", "language", "spatial", "science"].map((s) => [s, s === only])) });
      const asked: string[] = [];
      const see = (it: Item) => {
        const what = it.skill === "language.unscramble" ? choiceFor(kid, it, true) : it.prompt; // the same word scrambled another way is the same question
        expect(asked.slice(-50), only).not.toContain(what);
        asked.push(what);
      };
      for (let i = 0; i < 40; i++) {
        const items = (await next(kid, "count=3")).items as Item[];
        items.forEach(see);
        for (const it of items) { const r = await answer(kid, it, i % 4 !== 0); if (r.again) see(r.again); }
      }
    }
  }, 30_000);
  it("the level moves with results, per subject, and the parent's offset still shifts it", async () => {
    const { kid, mum, w } = await family({ ...PLENTY, subjects: { math: false, logic: false, language: false, spatial: false, science: true } });
    for (let i = 0; i < 12; i++) await answer(kid, (await next(kid)).items[0], true);
    const up = (await w.kv.get<any>("data:ava:level")).science;
    expect(up.lv).toBeGreaterThan(4);
    expect(await w.kv.get<any>("data:ava:level")).not.toHaveProperty("math");
    for (let i = 0; i < 12; i++) await answer(kid, (await next(kid)).items[0], false);
    expect((await w.kv.get<any>("data:ava:level")).science.lv).toBeLessThan(up.lv);
    await mum.settings("ava", { gradeOffset: 2 });
    expect((await next(kid)).items).toHaveLength(1);
  });
  it("a question a game asks earns and is recorded, but is not the round's break", async () => {
    const { kid } = await family();
    await kid.roundEnded();
    expect((await kid.status()).breakNow).toBe(true);
    const before = (await kid.status()).remainingSec, got = await next(kid, "count=9&for=game&subject=science");
    expect(got.items).toHaveLength(1);
    expect(got.items[0].skill).toBe("science.facts");
    const r = await answer(kid, got.items[0], true);
    expect(r.remainingSec).toBeGreaterThan(before);
    expect(r.breakNow).toBe(true); // the break is still to come, at the end of the round
    expect((await kid.b.get("/api/family/me/progress")).json.skills.map((s: any) => s.id)).toEqual(["science.facts"]);
    expect((await answer(kid, (await next(kid, "count=1&for=game")).items[0], false))).not.toHaveProperty("again");
  });
  it("a subject the parent switched off stays off when a game asks for it", async () => {
    const { kid } = await family({ ...PLENTY, subjects: { science: false } });
    expect((await kid.b.get("/api/family/learn/next?count=1&for=game&subject=science")).status).toBe(409);
  });
  it("what it remembers about a child is exported with them and deleted with them", async () => {
    const { kid, mum, w } = await family();
    await answer(kid, (await next(kid)).items[0], false);
    const exp = JSON.stringify((await mum.b.get("/api/family/profiles/ava/export")).json);
    for (const k of ["level", "quiz", "mastery"]) { expect(await w.kv.get(`data:ava:${k}`)).toBeTruthy(); expect(exp).toContain(k); }
    expect((await mum.b.delete("/api/family/profiles/ava", { password: PASSWORD })).status).toBe(200);
    expect(await w.kv.keys("data:ava:")).toEqual([]);
  });
});

describe("on screen", () => {
  type T = ReturnType<typeof openTab>;
  const $ = (t: T, s: string) => t.doc.querySelector<HTMLElement>(s);
  const tap = async (t: T, label: string) => { [...t.doc.querySelectorAll<HTMLButtonElement>(".mg-ov button")].find((b) => b.textContent === label)!.click(); await flush(20); };
  /** Host page with a framed game on the isolated origin, both running the real SDK. */
  async function arcade(settings: object = PLENTY, kidOnDevice = true) {
    const x = await family(settings), items: Item[] = [];
    const b = kidOnDevice ? x.kid.b : x.w.browser();
    const host = openTab(x.w, b, { url: `${SITE_ORIGIN}/arcade/x/play` }); tabs.push(host);
    const real = host.w.fetch;
    host.w.fetch = async (u: string, i: any) => { const r = await real(u, i), j = await r.json(); items.push(...(j?.items ?? []), ...(j?.again ? [j.again] : [])); return { ...r, json: async () => j }; };
    const game = openTab(x.w, x.w.browser(), { url: `${ARCADE_ORIGIN}/arcade/x/index.html`, parent: host, crossOrigin: true }); tabs.push(game);
    const mg = host.sdk({ game: "flappy", boards: ["flappy"], host: true, frame: game.frame });
    await mg.ready; await flush(10);
    const inGame = game.sdk({ game: "flappy" }); await inGame.ready;
    const right = (yes: boolean) => { const p = $(host, ".mg-q")!.textContent, it = items.find((i) => i.prompt === p)!; return choiceFor(x.kid, it, yes); };
    return { ...x, host, game, mg, inGame, right };
  }

  it("pick one of two, miss one: the right answer stays up until the child has read it, then the skill comes back", async () => {
    const x = await arcade({ ...PLENTY, mix: { ...PLENTY.mix, questionsPerBreak: 1 } });
    await x.kid.roundEnded();
    const gate = x.mg.gate(); await flush(40);
    const two = [...x.host.doc.querySelectorAll(".mg-pickone button")].map((b) => b.textContent!);
    expect(two).toHaveLength(2);
    await tap(x.host, two[1]);
    const good = x.right(true);
    await tap(x.host, x.right(false));
    await flush(900); // it does not move on by itself
    expect($(x.host, ".mg-how")!.textContent).toContain(good);
    expect($(x.host, ".mg-ch .ok")!.textContent).toBe(good);
    await tap(x.host, "Got it");
    expect($(x.host, ".mg-sub")!.textContent).toMatch(/one you missed/);
    await tap(x.host, x.right(true)); await flush(800);
    expect($(x.host, ".mg-ov")!.textContent).toMatch(/Nice work/);
    await tap(x.host, "Play");
    expect(await gate).toBe(true);
    expect($(x.host, ".mg-ov")).toBeNull();
  });

  it("a framed game asks one question: the page shows it, the game only hears how it went, and the clock waits", async () => {
    const x = await arcade();
    const heard: unknown[] = []; x.game.w.addEventListener("message", (e: any) => heard.push(e.data));
    const spent = async () => (await x.w.kv.get<any>((await x.w.kv.keys("data:ava:day:"))[0]))?.spentSec ?? 0;
    const asked = x.inGame.askQuestion({ subject: "math" }); await flush(40);
    expect($(x.host, ".mg-ov")).toBeTruthy();
    expect(x.game.doc.querySelector(".mg-ov")).toBeNull();
    const before = await spent();
    await x.host.fire(120);
    expect(await spent()).toBe(before);
    expect(await x.inGame.askQuestion()).toEqual({ asked: false }); // one screen at a time
    await tap(x.host, x.right(true)); await flush(800);
    expect(await asked).toMatchObject({ asked: true, correct: true, earnedSec: 40 });
    expect(JSON.stringify(heard)).not.toMatch(/token|choices|prompt/);
    expect(await x.inGame.askQuestion()).toEqual({ asked: false }); // and not a stream of them
  });

  it("the end-of-round gate waits for a question already on screen instead of drawing over it", async () => {
    const x = await arcade();
    const asked = x.inGame.askQuestion(); await flush(40);
    await x.kid.roundEnded();
    const gate = x.inGame.gate(); await flush(40);
    expect(x.host.doc.querySelectorAll(".mg-ov")).toHaveLength(1);
    await tap(x.host, x.right(true)); await flush(800);
    expect((await asked).asked).toBe(true);
    expect($(x.host, ".mg-pickone")).toBeTruthy(); // now the break
    void gate;
  });

  it("a guest is simply not asked, so the game carries on", async () => {
    const x = await arcade(PLENTY, false);
    expect(await x.inGame.askQuestion()).toEqual({ asked: false });
    expect($(x.host, ".mg-ov")).toBeNull();
  });
  it("question keys do not contain the question", () => { expect(questionKey("math.add", "1 + 1 = ?")).toMatch(/^[\w-]{8}$/); });
});
