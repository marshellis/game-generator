// Brain breaks that teach: the question banks, when a skill counts as learned, when it comes back, and how hard questions get.
import { describe, it, expect } from "vitest";
import { SCIENCE, VOCAB, WORDS, TIERS } from "../src/lib/family/bank";
import { buildItem, checkAnswer, mulberry32 } from "../src/lib/family/questions";
import { SKILLS } from "../src/lib/family/skills";
import { SUBJECTS } from "../src/lib/family/settings";
import { askableSkills, dueReview, record, REVIEW_DAYS, selectNext, tracing, type Mastery } from "../src/lib/family/mastery";
import { askGrade, moveLevel, startLevel } from "../src/lib/family/level";

const DAY = 86400_000;

describe("question banks", () => {
  it("hold at least 60 different questions or words at every level", () => {
    for (const t of TIERS) {
      for (const bank of [SCIENCE, VOCAB]) expect(new Set(bank[t].map((q) => q.prompt)).size).toBeGreaterThanOrEqual(60);
      expect(new Set(WORDS[t]).size).toBeGreaterThanOrEqual(60);
    }
  });
  it("the same question is never at two levels, and no answer gives itself away by always being the longest", () => {
    for (const bank of [SCIENCE, VOCAB]) {
      const all = TIERS.flatMap((t) => bank[t]);
      expect(new Set(all.map((q) => q.prompt)).size).toBe(all.length);
      const longest = all.filter((q) => q.distractors.every((x) => x.length < q.answer.length)).length;
      expect(longest / all.length).toBeLessThan(0.5);
    }
  });
  it("every question, at every level, has four different choices, one of them right, and a line that shows how", () => {
    for (const s of SKILLS.filter((x) => x.ask)) for (let g = s.grades[0]; g <= s.grades[1]; g++) for (let seed = 0; seed < 60; seed++) {
      const b = buildItem(s.id, g, mulberry32(seed * 31 + g), "k")!;
      expect(new Set(b.item.choices).size, b.item.prompt).toBe(4);
      expect(b.item.choices.filter((c) => checkAnswer("k", b.item.id, b.item.token, c))).toEqual([b.answer]);
      expect(b.how.length, b.item.prompt).toBeGreaterThan(9);
      expect(JSON.stringify(b.item)).not.toContain(b.how);
    }
  });
  it("every subject has something to ask at every level (a level that moves can never leave a child with nothing)", () => {
    for (const subject of SUBJECTS) for (let g = 1; g <= 8; g++)
      expect(askableSkills(g, Object.fromEntries(SUBJECTS.map((s) => [s, s === subject]))).length, `${subject} ${g}`).toBeGreaterThan(0);
  });
});

describe("mastery means it (simulated children)", () => {
  /** Answers until mastered, for a child who is right this often; Infinity if never within `max`. */
  function answersToMaster(rate: number, max: number, seed: number) {
    const rand = mulberry32(seed); let m: Mastery = {};
    for (let i = 1; i <= max; i++) { m = record(m, "x", rand() < rate, i); if (tracing.isMastered(m.x)) return i; }
    return Infinity;
  }
  const runs = (rate: number, max: number) => Array.from({ length: 4000 }, (_, i) => answersToMaster(rate, max, i * 7919 + 13)).sort((a, b) => a - b);
  const share = (r: number[]) => r.filter(Number.isFinite).length / r.length;

  it("right by pure guessing (1 in 4): never; right half the time: almost never, in 40 answers", () => {
    expect(share(runs(0.25, 40))).toBeLessThan(0.002);
    expect(share(runs(0.5, 40))).toBeLessThan(0.05);
  });
  it("right 90% of the time: a sensible number of answers", () => {
    const r = runs(0.9, 60);
    expect(r[2000]).toBeGreaterThanOrEqual(6);
    expect(r[2000]).toBeLessThanOrEqual(15); // half of them by now
    expect(share(r)).toBeGreaterThan(0.97);
  });
  it("records kept before knowledge tracing carry over as a head start that a few right answers confirm", () => {
    const old = { p: 0.93, n: 14, last: 1 };
    expect(tracing.isMastered(old)).toBe(false);
    let m: Mastery = { x: old }, n = 0;
    while (!tracing.isMastered(m.x)) { m = record(m, "x", true, 2); n++; }
    expect(n).toBeLessThanOrEqual(3);
    expect(m.x.n).toBe(14 + n); // the count is kept
    expect(record({ x: { p: 0.1, n: 3, last: 1 } }, "x", true, 2).x.p).toBeLessThan(0.3);
  });
});

describe("reviews space out", () => {
  const learned = () => { let m: Mastery = {}; while (!tracing.isMastered(m["math.add"])) m = record(m, "math.add", true, 0); return m; };
  const ask = (m: Mastery, now: number) => dueReview({ grade: 3, subjects: { math: true, logic: false, language: false, science: false, spatial: false }, mastery: m, rand: () => 0.5, now });
  it("after about 2, 7, 21 and then 60 days, each time it is still known", () => {
    let m = learned(), now = 0;
    for (const days of [...REVIEW_DAYS, 60]) {
      expect(ask(m, now + (days - 0.1) * DAY)).toBeNull();
      now += days * DAY;
      expect(ask(m, now)?.id).toBe("math.add");
      m = record(m, "math.add", true, now);
    }
  });
  it("an early answer does not push the review out, and a miss brings it back to the start", () => {
    let m = learned();
    m = record(m, "math.add", true, DAY);
    expect(ask(m, 2 * DAY)?.id).toBe("math.add");
    m = record(record(m, "math.add", true, 2 * DAY), "math.add", false, 9 * DAY);
    while (!tracing.isMastered(m["math.add"])) m = record(m, "math.add", true, 9 * DAY);
    expect(m["math.add"]).toMatchObject({ box: 0, due: 11 * DAY });
  });
  it("mastered skills stay out of ordinary practice while something else needs it", () => {
    const m = learned(), rand = mulberry32(5);
    for (let i = 0; i < 100; i++) expect(selectNext({ grade: 3, subjects: { math: true }, mastery: m, rand, now: DAY })!.id).not.toBe("math.add");
  });
});

describe("the working level", () => {
  /** A child who is good up to `ability` (90% right) and gets shakier with every grade above it. */
  function settle(birthGrade: number, ability: number, offset = 0, answers = 300, seed = 1) {
    const rand = mulberry32(seed); let l = startLevel(birthGrade), sum = 0;
    for (let i = 0; i < answers; i++) {
      const g = askGrade(l, offset), rate = Math.max(0.25, 0.9 - 0.25 * Math.max(0, g - ability));
      l = moveLevel(l, rand() < rate, offset);
      if (i >= answers - 150) sum += askGrade(l, offset);
    }
    return sum / 150;
  }
  it("starts a grade below the birth year's and finds the child's level from either side", () => {
    expect(askGrade(startLevel(4))).toBe(3);
    expect(askGrade(startLevel(1))).toBe(1);
    for (let seed = 1; seed < 6; seed++) {
      expect(Math.abs(settle(4, 4, 0, 300, seed) - 4.3)).toBeLessThan(1);
      expect(settle(2, 6, 0, 300, seed)).toBeGreaterThan(5);
      expect(settle(7, 3, 0, 300, seed)).toBeLessThan(4.5);
    }
  });
  it("the parent's offset applies at once, and still matters after the level has adapted", () => {
    expect(askGrade(startLevel(4), 1)).toBe(4);
    expect(askGrade(startLevel(4), -2)).toBe(1);
    const avg = (o: number) => [1, 2, 3, 4, 5, 6, 7, 8].reduce((a, s) => a + settle(4, 4, o, 400, s), 0) / 8;
    expect(avg(2)).toBeGreaterThan(avg(0));
    expect(avg(-2)).toBeLessThan(avg(0));
  });
  it("stays inside grades 1 to 8 whatever happens", () => {
    let l = startLevel(8); for (let i = 0; i < 200; i++) l = moveLevel(l, true, 2);
    expect(askGrade(l, 2)).toBe(8);
    for (let i = 0; i < 400; i++) l = moveLevel(l, false, -2);
    expect(askGrade(l, -2)).toBe(1);
  });
});
