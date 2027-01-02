// Learning profiles and goals: consent first, closed lists only, progress that only real answers can move, and who may change what.
import { describe, it, expect, afterEach, beforeEach } from "vitest";
import { createWorld, SITE_ORIGIN, ARCADE_ORIGIN } from "./world";
import { Parent, PASSWORD, type Kid } from "./actors";
import { openTab, flush } from "./dom";
import { checkAnswer, type Item } from "../../src/lib/family/questions";
import * as L from "../../src/lib/family/learner";
import { sell } from "../strategies";

beforeEach(() => sell("subscription")); // limits are only there when something that lifts them is for sale

const tabs: ReturnType<typeof openTab>[] = [];
afterEach(() => { tabs.splice(0).forEach((t) => t.close()); });
const DAY = 86400_000;
const PLENTY = { allowance: { freePlayMin: 30, maxPlayMin: 600 }, mix: { preset: "balanced", questionsPerBreak: 3, breakEveryRounds: 1, dailyLearningTarget: 200 } };

async function family(on = true, plan = true) {
  const w = createWorld(), mum = await Parent.signup(w);
  if (plan) await mum.upgrade();
  const kid = await mum.addChild("ava", 2017, PLENTY), at = "/api/family/profiles/ava";
  const x = { w, mum, kid, at, 
    // A parent's unlock lasts 30 minutes and these stories last weeks, so the parent signs in again each time.
    learner: async () => { await mum.login(); return (await mum.b.get(`${at}/learner`)).json; }, set: async (b: object) => { await mum.login(); return mum.b.patch(`${at}/learner`, b); },
    goal: async (b: object) => { await mum.login(); return mum.b.post(`${at}/goals`, b); },
    mine: async () => (await kid.b.get("/api/family/me/learner")).json };
  if (on) expect((await x.set({ on: true, textVersion: L.NOTICE_VERSION })).status).toBe(200);
  return x;
}
/** Answer `n` breaks of three; returns every item asked and every celebration. */
async function practise(k: Kid, n: number, right: (i: number) => boolean = () => true, q = "count=3") {
  const items: (Item & { goal?: string })[] = [], won: L.Celebration[] = []; let i = 0;
  for (let b = 0; b < n; b++) for (const it of (await k.b.get(`/api/family/learn/next?${q}`)).json.items) {
    items.push(it);
    const choice = it.choices.find((c: string) => checkAnswer(k.world.secret, it.id, it.token, c) === right(i))!; i++;
    won.push(...((await k.b.post("/api/family/learn/answer", { id: it.id, token: it.token, choice })).json.celebrate ?? []));
  }
  return { items, won };
}

describe("consent", () => {
  it("is off, and nothing is kept, until the parent agrees to the current text; the version and time are recorded", async () => {
    const x = await family(false);
    expect(await x.learner()).toMatchObject({ on: false, notice: { version: L.NOTICE_VERSION } });
    expect(await x.mine()).toEqual({ on: false });
    for (const r of [await x.set({ interests: ["space"] }), await x.goal({ kind: "days", days: 3 }), await x.kid.b.patch("/api/family/me/learner", { wants: ["math.add"] }), await x.kid.b.post("/api/family/me/goals", { kind: "days", days: 2 })]) expect(r.status).toBe(409);
    for (const textVersion of [undefined, "", "2020-01-01"]) expect((await x.set({ on: true, textVersion })).status).toBe(409);
    await practise(x.kid, 2);
    expect(await x.w.kv.get("data:ava:learner")).toBeNull();
    await x.set({ on: true, textVersion: L.NOTICE_VERSION });
    expect(await x.w.kv.get("data:ava:learner")).toMatchObject({ consent: { on: true, textVersion: L.NOTICE_VERSION, ts: x.w.now } });
  });
  it("a child cannot turn it on, and a yes to an older text pauses the profile without losing it", async () => {
    const x = await family(false);
    await x.kid.b.patch("/api/family/me/learner", { on: true, textVersion: L.NOTICE_VERSION });
    expect((await x.kid.b.patch(`${x.at}/learner`, { on: true, textVersion: L.NOTICE_VERSION })).status).toBe(401);
    expect(await x.mine()).toEqual({ on: false });
    const y = await family(); await y.set({ interests: ["space"] });
    const rec = await y.w.kv.get<L.LearnerRecord>("data:ava:learner");
    await y.w.kv.set("data:ava:learner", { ...rec, consent: { ...rec!.consent, textVersion: "2026-01-01" } });
    expect(await y.mine()).toEqual({ on: false });
    await y.set({ on: true, textVersion: L.NOTICE_VERSION });
    expect((await y.mine()).interests).toEqual(["space"]);
  });
  it("turning it off deletes the choices, goals and badges at once; the brain breaks go on", async () => {
    const x = await family(); await x.set({ interests: ["space"] }); await x.goal({ kind: "days", days: 1 }); await practise(x.kid, 1);
    expect((await x.learner()).badges).toHaveLength(1);
    expect((await x.set({ on: false })).json).toMatchObject({ on: false });
    expect(await x.w.kv.get("data:ava:learner")).toEqual({ consent: { on: false, textVersion: L.NOTICE_VERSION, ts: x.w.now } });
    expect((await practise(x.kid, 1)).items).toHaveLength(3);
    await x.set({ on: true, textVersion: L.NOTICE_VERSION });
    expect(await x.learner()).toMatchObject({ on: true, interests: [], goals: [], badges: [] });
  });
  it("is exported with the child and deleted with the child", async () => {
    const x = await family(); await x.set({ interests: ["space"] }); await x.goal({ kind: "days", days: 3 });
    expect((await x.mum.b.get(`${x.at}/export`)).json.learner).toMatchObject({ consent: { on: true }, learner: { interests: ["space"], goals: [{ kind: "days" }] } });
    await practise(x.kid, 1);
    expect((await x.mum.b.delete(x.at, { password: PASSWORD })).status).toBe(200);
    expect(await x.w.kv.keys("data:ava:")).toEqual([]);
  });
});

describe("only from closed lists, only by who may", () => {
  it("typed text, unknown ids and long lists never get in", async () => {
    const x = await family();
    const bad = ["my name is", "<b>", "__proto__", "constructor", 7, null, { id: "space" }];
    await x.set({ interests: [...bad, "space", "space", ...L.INTERESTS.map((i) => i.id)], wants: [...bad, "logic.sudoku", "math.add", "math.sub", "math.mul"], note: "hello", name: "x" });
    const rec = (await x.w.kv.get<L.LearnerRecord>("data:ava:learner"))!.learner!;
    expect(rec.interests).toHaveLength(5); expect(rec.interests[0]).toBe("space"); expect(rec.wants).toEqual(["math.add", "math.sub"]);
    expect(Object.keys(rec).sort()).toEqual(["badges", "goals", "interests", "readAloud", "shortBreaks", "wants"]);
    for (const g of [{}, { kind: "win" }, { kind: "skill", skill: "logic.sudoku" }, { kind: "skill", skill: "toString" }, { kind: "days", days: 0 }, { kind: "days", days: 2.5 }, { kind: "level", subject: "art" }, { kind: "days", days: 3, until: "soon" }, { kind: "days", days: 3, until: "2020-01-01" }]) expect((await x.goal(g)).status, JSON.stringify(g)).toBe(400);
    await x.goal({ kind: "days", days: 3, label: "typed", note: "typed" });
    expect(JSON.stringify(await x.w.kv.get("data:ava:learner"))).not.toMatch(/typed/);
  });
  it("three goals from the parent and one from the child, who can only drop their own and cannot shorten breaks", async () => {
    const x = await family(true, false); // the free plan: goals are on every plan
    for (const days of [2, 3, 4]) expect((await x.goal({ kind: "days", days })).status).toBe(200);
    expect((await x.goal({ kind: "days", days: 5 })).json.error).toBe("too-many");
    const own = await x.kid.b.post("/api/family/me/goals", { kind: "skill", skill: "science.facts" });
    expect(own.status).toBe(200);
    expect((await x.kid.b.post("/api/family/me/goals", { kind: "days", days: 1 })).json.error).toBe("too-many");
    const goals = own.json.goals as { id: string; by: string }[];
    expect((await x.kid.b.delete(`/api/family/me/goals/${goals.find((g) => g.by === "parent")!.id}`)).status).toBe(404);
    expect((await x.kid.b.delete(`/api/family/me/goals/${goals.find((g) => g.by === "child")!.id}`)).status).toBe(200);
    await x.kid.b.patch("/api/family/me/learner", { shortBreaks: true, level: { subject: "math", level: 8 } });
    expect(await x.learner()).toMatchObject({ shortBreaks: false });
    expect(await x.w.kv.get("data:ava:level")).toBeNull();
  });
  it("another family's parent, a guest and a standalone account see and change nothing", async () => {
    const x = await family(), other = await Parent.signup(x.w, "dad@y.com"), solo = x.w.browser();
    await solo.post("/api/auth/signup", { username: "solo-one", pin: "4821" });
    expect((await other.b.get(`${x.at}/learner`)).status).toBe(404);
    expect((await other.b.patch(`${x.at}/learner`, { on: false })).status).toBe(404);
    expect((await other.b.post(`${x.at}/goals`, { kind: "days", days: 3 })).status).toBe(404);
    for (const b of [solo, x.w.browser()]) { expect((await b.get("/api/family/me/learner")).status).toBe(401); expect((await b.get(`${x.at}/learner`)).status).toBe(401); }
  });
  it("the parent can see and change all of it, the working level too", async () => {
    const x = await family();
    const r = await x.set({ interests: ["cars"], wants: ["math.mul"], readAloud: true, shortBreaks: true, level: { subject: "science", level: 6 } });
    expect(r.json).toMatchObject({ interests: ["cars"], wants: ["math.mul"], readAloud: true, shortBreaks: true });
    expect(r.json.subjects.find((s: any) => s.id === "science").level).toBe(6);
    for (const level of [{ subject: "science", level: 9 }, { subject: "art", level: 2 }, 5, null]) expect((await x.set({ level })).status).toBe(400);
  });
});

describe("goals", () => {
  it("a skill goal is reached by answering, becomes a badge, and about half the questions serve it", async () => {
    const x = await family();
    expect((await x.goal({ kind: "skill", skill: "language.vocab" })).json.goals[0]).toMatchObject({ label: "Learn Vocabulary", share: 0 });
    const wrong = await practise(x.kid, 30, () => false); // plenty of tries, nothing learned: the goal stays open
    const share = wrong.items.filter((i) => i.skill === "language.vocab").length / wrong.items.length;
    expect(share).toBeGreaterThan(0.4); expect(share).toBeLessThan(0.75);
    expect(wrong.items.filter((i) => i.skill === "language.vocab").every((i) => i.goal === "Learn Vocabulary")).toBe(true);
    expect(wrong.won).toEqual([]);
    const { won } = await practise(x.kid, 30);
    expect(won).toEqual([{ emoji: "📚", label: "Learned Vocabulary" }]);
    expect(await x.learner()).toMatchObject({ goals: [], badges: [{ label: "Learned Vocabulary", times: 1 }] });
    await x.set({ level: { subject: "language", level: 1 } }); // where it was learned (the misses had brought the level down; the right answers then moved it up)
    expect((await x.goal({ kind: "skill", skill: "language.vocab" })).json.error).toBe("already-learned");
    await x.set({ level: { subject: "language", level: 7 } }); // harder words are something new to learn
    expect((await x.goal({ kind: "skill", skill: "language.vocab" })).json.goals).toMatchObject([{ label: "Learn Vocabulary" }]);
  });
  it("a goal above the child's level starts with what it builds on, and says it is for that goal", async () => {
    const x = await family(); await x.goal({ kind: "skill", skill: "math.pct" });
    const { items } = await practise(x.kid, 12, () => false);
    const forGoal = items.filter((i) => i.goal === "Learn Percentages").map((i) => i.skill);
    expect(forGoal.length).toBeGreaterThan(8);
    expect(forGoal).not.toContain("math.pct");
  });
  it("practising N days a week counts real days, is reached once a week, and says nothing about a missed one", async () => {
    const x = await family(); x.w.setTime(Date.UTC(2026, 10, 2, 18)); // a Monday
    await x.goal({ kind: "days", days: 2 });
    await x.kid.learn(2); // two answers are not yet a practice day
    expect((await x.mine()).goals[0].text).toBe("0 of 2 this week");
    await practise(x.kid, 1);
    expect((await x.mine()).goals[0]).toMatchObject({ text: "1 of 2 this week", share: 0.5 });
    x.w.advance(3 * DAY);
    expect((await practise(x.kid, 2)).won).toEqual([{ emoji: "📅", label: "Practice 2 days a week" }]);
    x.w.advance(DAY); expect((await practise(x.kid, 1)).won).toEqual([]);
    x.w.advance(10 * DAY); // a whole week and more goes by with nothing
    const later = await x.mine();
    expect(later.goals[0]).toMatchObject({ text: "0 of 2 this week", ended: false });
    expect(later.badges).toHaveLength(1);
    expect(JSON.stringify(later.goals)).not.toMatch(/miss|late|fail|behind|streak/i);
    await practise(x.kid, 1); x.w.advance(DAY); await practise(x.kid, 1);
    expect((await x.mine()).badges[0].times).toBe(2);
  });
  it("having goals, or missing them, never changes the play time or the limits", async () => {
    const a = await family(false), b = await family(); await b.goal({ kind: "days", days: 7 }); await b.goal({ kind: "skill", skill: "math.pct" });
    for (const x of [a, b]) { await x.kid.play(120); x.w.advance(9 * DAY); }
    expect(await b.kid.status()).toEqual(await a.kid.status());
  });
  it("a level goal is reached by climbing, not by the warm-up, and not by the parent moving the level", async () => {
    const x = await family(); await x.goal({ kind: "level", subject: "science" });
    const first = (await x.learner()).goals[0];
    expect(first.label).toMatch(/^Reach level \d in Science$/);
    await x.set({ level: { subject: "science", level: 5 } });
    expect((await x.learner()).goals[0]).toMatchObject({ label: "Reach level 6 in Science", share: 0 });
    const { won, items } = await practise(x.kid, 30);
    expect(won).toEqual([{ emoji: "🔬", label: "Level 6 in Science" }]);
    expect(items.some((i) => i.goal === "Reach level 6 in Science")).toBe(true);
  });
  it("a goal whose date has passed stops counting, and only the parent hears of it", async () => {
    const x = await family(); await x.goal({ kind: "days", days: 1, until: new Date(x.w.now + 5 * DAY).toISOString().slice(0, 10) });
    x.w.advance(8 * DAY);
    expect((await practise(x.kid, 1)).won).toEqual([]);
    expect((await x.learner()).goals[0].ended).toBe(true);
    expect((await x.mine()).goals).toEqual([]);
  });
  it("a finished puzzle counts as practice too", async () => {
    const x = await family(); await x.goal({ kind: "days", days: 1 });
    expect((await x.kid.reportPuzzle("sudoku", "p1")).json.celebrate).toEqual([{ emoji: "📅", label: "Practice 1 day a week" }]);
  });
});

describe("the choices change the questions", () => {
  it("interests theme word problems; short breaks halve the questions; wishes are offered first", async () => {
    const x = await family(); await x.set({ interests: ["space"], wants: ["math.word"], shortBreaks: true });
    await practise(x.kid, 1, () => true, "count=3&skill=math.add"); await practise(x.kid, 1, () => true, "count=3&skill=math.add"); // what word problems build on
    expect((await x.kid.b.get("/api/family/learn/next?count=3&choose=1")).json.choose[0].id).toBe("math.word");
    const { items } = await practise(x.kid, 12), words = items.filter((i) => i.skill === "math.word");
    expect(words.length).toBeGreaterThan(2);
    for (const i of words) expect(i.prompt).toMatch(/toy rockets|moon rocks|planet cards/);
    await x.kid.roundEnded();
    expect(await x.kid.status()).toMatchObject({ breakNow: true, questionsPerBreak: 2 });
  });
  it("this week against last, and strong / growing / needs practice are worked out from answers", async () => {
    const x = await family(true, false); x.w.setTime(Date.UTC(2026, 10, 4, 18));
    await practise(x.kid, 2, (i) => i % 2 === 0); x.w.advance(7 * DAY); await practise(x.kid, 1);
    const v = await x.learner();
    expect(v.last).toEqual({ days: 1, questions: 6, correct: 3, puzzles: 0 }); expect(v.week).toEqual({ days: 1, questions: 3, correct: 3, puzzles: 0 });
    expect(new Set(v.skills.map((s: any) => s.state)).size).toBeGreaterThan(1);
    expect((await x.mum.b.get(`${x.at}/progress`)).status).toBe(402); // the full report stays what the paid plan holds
  });
});

describe("worksheets and puzzles", () => {
  const sheet = (x: { kid: Kid }, puzzleId: string, marks: object, grade = "g4", game = "math-packet") => x.kid.b.post("/api/family/learn/report", { game, puzzleId, grade, marks, player: "ava" });
  const all = { "math.mul": { of: 10, right: 10 } };
  it("the first check of a worksheet moves the skills it was about, up and down, and the report says what to do next", async () => {
    const x = await family(); await x.set({ level: { subject: "math", level: 4 } });
    for (const n of [1, 2, 3]) expect((await sheet(x, `s${n}`, { ...all, "math.sub": { of: 9, right: 1 } })).json.ok).toBe(true);
    await x.kid.reportPuzzle("sudoku", "sudoku-1");
    const v = await x.learner(), of = (id: string) => v.skills.find((s: any) => s.id === id);
    expect(of("math.mul")).toMatchObject({ state: "strong" }); expect(of("math.sub")).toMatchObject({ state: "practice", practice: expect.stringMatching(/^\/make\/missing-number\?grade=4&.*only=subtract/) });
    expect(of("logic.sudoku")).toBeUndefined(); // finishing one says nothing about how well
    expect(v.week).toEqual({ days: 1, questions: 57, correct: 33, puzzles: 1 });
    const r = (await x.kid.b.get("/api/family/me/progress")).json, sk = (id: string) => r.skills.find((s: any) => s.id === id);
    expect(sk("math.mul")).toMatchObject({ state: "strong", since: x.w.now }); expect(sk("logic.sudoku")).toMatchObject({ finished: 1 }); expect(sk("logic.sudoku").state).toBeUndefined();
    expect(r.days[0]).toMatchObject({ questions: 57, correct: 33, puzzles: 1 });
  });
  it("a skill goal can be reached on worksheets, and is celebrated there", async () => {
    const x = await family(); await x.set({ level: { subject: "math", level: 4 } }); await x.goal({ kind: "skill", skill: "math.mul" });
    const won = []; for (const n of [1, 2, 3, 4]) won.push(...((await sheet(x, `s${n}`, all)).json.celebrate ?? []));
    expect(won).toMatchObject([{ label: "Learned Multiplication" }]);
  });
  it("cannot be used to earn time, to repeat one sheet, to claim a skill no sheet shows, or to fill the records", async () => {
    const x = await family(), before = (await x.kid.status()).remainingSec, key = "data:ava:mastery";
    await sheet(x, "s1", all); expect((await x.kid.status()).remainingSec).toBe(before);
    const once = JSON.stringify(await x.w.kv.get(key)); expect((await sheet(x, "s1", all)).json).toMatchObject({ duplicate: true }); expect(JSON.stringify(await x.w.kv.get(key))).toBe(once);
    for (const [marks, grade, game] of [[{ "science.facts": { of: 5, right: 5 } }], [{ "math.mul": { of: 5, right: 9 } }], [{ "math.mul": { of: -5, right: -9 } }], [{ __proto__x: 1 }], [[]], ["x"], [null], [all, "g9"], [all, "4"], [all, "g4", "sudoku"]] as [object, string?, string?][])
      expect((await sheet(x, "bad", marks, grade, game)).status, JSON.stringify([marks, grade, game])).toBe(400);
    expect(JSON.stringify(await x.w.kv.get(key))).toBe(once);
    for (let i = 0; i < 40; i++) await sheet(x, `many-${i}`, { "math.add": { of: 100, right: 0 } });
    expect((await sheet(x, "one-more", all)).json).toMatchObject({ capped: true });
    expect((await x.learner()).week.questions).toBeLessThan(400);
    const guest = x.w.browser(SITE_ORIGIN); expect((await guest.post("/api/family/learn/report", { game: "math-packet", puzzleId: "s1", grade: "g4", marks: all })).status).toBe(401);
  });
  it("a wrong answer that brings the level down never wins a badge for what was learned there before", async () => {
    const x = await family(), at3 = { subject: "math", level: 3 }; await x.set({ level: at3 });
    for (const n of [1, 2, 3]) await sheet(x, `a${n}`, all, "g3");
    x.w.advance(1000); await x.set({ level: { subject: "math", level: 4 } }); expect((await x.goal({ kind: "skill", skill: "math.mul" })).json.goals).toHaveLength(1);
    await x.set({ level: at3 }); expect((await practise(x.kid, 2, () => false)).won).toEqual([]);
    const v = await x.learner(); expect(v.badges).toEqual([]); expect(v.goals).toHaveLength(1);
    await x.set({ level: { subject: "math", level: 4 } }); const won = []; for (const n of [1, 2, 3]) won.push(...((await sheet(x, `b${n}`, all)).json.celebrate ?? []));
    expect(won).toMatchObject([{ label: "Learned Multiplication" }]);
  });
  it("answers sent as somebody else takes over the device are not written down as theirs", async () => {
    const x = await family(), r = await x.kid.b.post("/api/family/learn/report", { game: "math-packet", puzzleId: "s1", grade: "g4", marks: all, player: "ben" });
    expect(r.status).toBe(409); expect(await x.w.kv.get("data:ava:mastery")).toBeNull();
    expect((await x.kid.b.post("/api/family/learn/report", { game: "math-packet", puzzleId: "s1", grade: "g4", marks: all })).status).toBe(409);
  });
  it("links go to the grade the child is really asked at, with the parent's easier or harder in it", async () => {
    const x = await family(); await x.set({ level: { subject: "math", level: 4 } }); await sheet(x, "s1", { "math.sub": { of: 9, right: 0 } });
    const link = async () => (await x.learner()).skills.find((s: any) => s.id === "math.sub").practice;
    expect(await link()).toContain("grade=4"); await x.mum.b.patch(x.at, { settings: { gradeOffset: 1 } }); expect(await link()).toContain("grade=5");
  });
  it("an easy sheet does not make a skill learned at a harder level", async () => {
    const x = await family(); await x.set({ level: { subject: "math", level: 4 } });
    for (let i = 0; i < 8; i++) await sheet(x, `easy-${i}`, { "math.add": { of: 12, right: 12 } }, "g1");
    expect((await x.learner()).skills.find((s: any) => s.id === "math.add")?.state ?? "new").toBe("new");
  });
});

describe("on screen", () => {
  it("a break says which goal it is for and celebrates one that is reached; a game never hears about goals", async () => {
    const x = await family(); await x.goal({ kind: "days", days: 1 }); await x.set({ readAloud: true });
    const items: Item[] = [], host = openTab(x.w, x.kid.b, { url: `${SITE_ORIGIN}/arcade/x/play` }); tabs.push(host);
    const real = host.w.fetch; host.w.fetch = async (u: string, i: any) => { const r = await real(u, i), j = await r.json(); items.push(...structuredClone(j?.items ?? [])); return { ...r, json: async () => j }; };
    const game = openTab(x.w, x.w.browser(), { url: `${ARCADE_ORIGIN}/arcade/x/index.html`, parent: host, crossOrigin: true }); tabs.push(game);
    const mg = host.sdk({ game: "flappy", boards: ["flappy"], host: true, frame: game.frame }); await mg.ready; await flush(10);
    const heard: unknown[] = []; game.w.addEventListener("message", (e: any) => heard.push(e.data));
    const relay = (path: string, method = "GET") => new Promise<any>((res) => { game.w.addEventListener("message", (e: any) => { if (e.data?.id === path) res(e.data); }); game.w.parent.postMessage({ mg: 1, id: path, type: "api", method, path }); });
    for (const p of ["/api/family/me/learner", "/api/family/me/goals", "/api/family/profiles/ava/learner", "/api/family/learn/next?count=1"]) expect((await relay(p)).status).toBe(403);

    await x.kid.roundEnded();
    void mg.gate(); await flush(40);
    const q = (s: string) => host.doc.querySelector<HTMLButtonElement>(`.mg-ov ${s}`);
    q(".mg-pickone button")!.click(); await flush(40);
    expect(q(".mg-goal")!.textContent).toContain("Practice 1 day a week");
    for (let i = 0; i < 3; i++) {
      const it = items.find((y) => y.prompt === q(".mg-q")!.textContent)!, right = it.choices.find((c) => checkAnswer(x.w.secret, it.id, it.token, c))!;
      [...host.doc.querySelectorAll<HTMLButtonElement>(".mg-ch button")].find((b) => b.textContent === right)!.click(); await flush(800);
    }
    expect(host.doc.querySelector(".mg-ov")!.textContent).toMatch(/You reached your goal!.*Practice 1 day a week/);
    q(".mg-go")!.click(); await flush(20);
    expect(host.doc.querySelector(".mg-ov")!.textContent).toMatch(/play time/);
    expect(JSON.stringify(heard)).not.toMatch(/Practice 1 day|celebrate|aloud/);
  });
});
