// What a worksheet says about a child, and what "learned" means when the questions get harder (docs/learning.md).
import { describe, it, expect } from "vitest";
import { fieldsOf, tally, type Field } from "../src/games/math-packet/marks";
import { evidence, MARKED, partOnly, PER_SHEET, readMarks } from "../src/lib/family/evidence";
import { practiceUrl } from "../src/lib/family/practice";
import { atStep, masteryAt, recordAt, tracing, type Mastery } from "../src/lib/family/mastery";
import { buildItem, mulberry32 } from "../src/lib/family/questions";
import { SKILLS, SKILL_BY_ID, stepOf } from "../src/lib/family/skills";
import { KINDS, madeId, make, readMake } from "../src/lib/make";

const DAY = 86400_000;
const sheets = () => KINDS.filter((k) => k.game === "math-packet").flatMap((k) => k.grades.map((g) => make({ ...readMake(k.slug, new URLSearchParams(`grade=${g}`))!, n: 41 }) as any));

describe("which skill an answer shows", () => {
  it("every exercise there is, at every grade: only skills a report may name", () => {
    const seen = new Set<string>();
    for (const p of sheets()) for (const a of p.activities) {
      const f = fieldsOf(a); expect(f.length, a.type).toBeGreaterThan(0);
      for (const x of f) if (x.s) { expect(MARKED as readonly string[], a.type).toContain(x.s); seen.add(x.s); }
    }
    expect([...seen].sort()).toEqual([...MARKED].sort()); // and each of them is shown by something
  });
  it("one slip in a number path counts once: the boxes after it are wrong because of it", () => {
    const path = (c: number): Field[] => ["math.add", "math.mul", "math.add"].map((s) => ({ s, c }));
    expect(tally([...path(0), ...path(1)], [true, false, false, true, true, true])).toEqual({ "math.add": { of: 3, right: 3 }, "math.mul": { of: 2, right: 1 } });
  });
  it("a box nobody checked says nothing, and neither does one with no skill of ours", () => {
    expect(tally([{ s: "math.add" }, { s: null }], [undefined, true])).toEqual({});
  });
});

describe("what a report may say", () => {
  it("whole numbers that add up, about known skills, or nothing at all", () => {
    expect(readMarks({ "math.add": { of: 4, right: 3, more: "x" } })).toEqual({ "math.add": { of: 4, right: 3 } });
    for (const bad of [null, [], {}, "x", 3, { "science.facts": { of: 1, right: 1 } }, { constructor: { of: 1, right: 1 } }, { "math.add": null }, { "math.add": { of: 0, right: 0 } }, { "math.add": { of: 2, right: 3 } },
      { "math.add": { of: 2, right: -1 } }, { "math.add": { of: 1.5, right: 1 } }, { "math.add": { of: 1e9, right: 1e9 } }, { "math.add": { of: "2", right: "2" } }, { "math.add": { of: 1, right: 1 }, x: { of: 1, right: 1 } }])
      expect(readMarks(bad), JSON.stringify(bad)).toBeNull();
  });
  it("a whole sheet is a few answers; an easy sheet done right and a hard one done wrong say nothing", () => {
    expect(evidence("math.add", 3, 3, { of: 12, right: 12 })).toEqual(Array(PER_SHEET).fill(true));
    expect(evidence("math.add", 3, 3, { of: 12, right: 8 })).toEqual([false, true, true]);
    expect(evidence("math.add", 3, 3, { of: 1, right: 0 })).toEqual([false]);
    expect(evidence("math.add", 1, 3, { of: 12, right: 12 })).toEqual([]); expect(evidence("math.add", 1, 3, { of: 12, right: 0 })).toEqual([false, false, false]);
    expect(evidence("math.add", 4, 2, { of: 12, right: 0 })).toEqual([]); expect(evidence("math.add", 4, 2, { of: 12, right: 12 })).toEqual([true, true, true]);
  });
  it("a sheet on one times table can show a gap, never that the tables are known", () => {
    const k = KINDS.find((x) => x.slug === "times-tables")!, id = (q: string) => madeId({ ...readMake(k.slug, new URLSearchParams(q))!, n: 9 });
    expect([id("grade=4&only=2"), id("grade=4"), id("grade=4&size=l&only=12"), "math-g4-0001"].map(partOnly)).toEqual([true, false, true, false]);
    expect(evidence("math.mul", 4, 4, { of: 10, right: 10 }, true)).toEqual([]); expect(evidence("math.mul", 4, 4, { of: 10, right: 4 }, true)).toEqual([false, false]);
  });
  it("one good sheet never makes a skill learned; three do", () => {
    let m: Mastery = {}; const sheet = () => { m = recordAt(m, "math.add", evidence("math.add", 3, 3, { of: 10, right: 10 }), 3, 0); return tracing.isMastered(m["math.add"]); };
    expect([sheet(), sheet(), sheet()]).toEqual([false, expect.any(Boolean), true]);
  });
});

describe("harder questions are a new step", () => {
  const learn = (grade: number, m: Mastery = {}, now = 0) => { let n = 0; do { m = recordAt(m, "math.add", [true], grade, now); n++; } while (!tracing.isMastered(m["math.add"])); return { m, n }; };
  it("the steps in the skills map are where the questions really change", () => {
    const what = (id: string, g: number) => Array.from({ length: 40 }, (_, i) => buildItem(id, g, mulberry32(i * 97 + 5), "k")!.item.prompt).join("|");
    for (const s of SKILLS.filter((x) => x.ask)) for (let g = s.grades[0] + 1; g <= s.grades[1]; g++)
      expect(what(s.id, g) !== what(s.id, g - 1), `${s.id} from grade ${g - 1} to ${g}`).toBe(stepOf(s, g) !== stepOf(s, g - 1));
  });
  it("learned at one step is growing at the next, quicker than from nothing, and not forgotten if the level goes back", () => {
    const one = learn(1), up = masteryAt(one.m, 3)["math.add"]!;
    expect(tracing.isMastered(up)).toBe(false); expect(up.had).toBe(1);
    const again = learn(3, one.m); expect(again.n).toBeGreaterThanOrEqual(2); expect(again.n).toBeLessThan(one.n);
    const missed = recordAt(one.m, "math.add", [false, false], 3, DAY);
    expect(tracing.isMastered(masteryAt(missed, 3)["math.add"])).toBe(false); expect(tracing.isMastered(masteryAt(missed, 1)["math.add"])).toBe(true);
    expect(tracing.isMastered(masteryAt(again.m, 1)["math.add"])).toBe(true); // knows harder ones
  });
  it("a slip at a harder step keeps the easier one, and going back up does not wipe the slip", () => {
    let { m } = learn(4); m = recordAt(m, "math.add", [false, false, false], 4, DAY);
    expect(tracing.isMastered(masteryAt(m, 4)["math.add"])).toBe(false); expect(tracing.isMastered(masteryAt(m, 3)["math.add"])).toBe(true);
    m = recordAt(m, "math.add", [true], 3, DAY); expect(tracing.isMastered(masteryAt(m, 4)["math.add"])).toBe(false);
  });
  it("a record from before steps belongs to wherever the child is now: nobody loses what they learned", () => {
    const { m } = learn(2), old = { ...m["math.add"]! }; delete old.g; delete old.since;
    for (const g of [1, 2, 3, 4]) expect(tracing.isMastered(atStep(old, stepOf(SKILL_BY_ID.get("math.add")!, g)))).toBe(true);
  });
  it("looking changes nothing that is kept", () => { const { m } = learn(1), before = JSON.stringify(m); masteryAt(m, 8); expect(JSON.stringify(m)).toBe(before); });
  it("it says since when, and a review passed later does not change that day", () => {
    const { m } = learn(3, {}, 5 * DAY); expect(m["math.add"]!.since).toBe(5 * DAY);
    expect(recordAt(m, "math.add", [true], 3, 20 * DAY)["math.add"]!.since).toBe(5 * DAY);
  });
});

describe("from needs practice to practicing", () => {
  it("every link makes a sheet that shows that very skill, at that grade", () => {
    let links = 0;
    for (const s of SKILLS) for (let g = 1; g <= 8; g++) {
      const url = practiceUrl(s.id, g); if (!url) continue; links++;
      const u = new URL(url, "https://x"), ask = { ...readMake(u.pathname.replace("/make/", ""), u.searchParams)!, n: 7 };
      expect(ask.grade, url).toBe(g);
      const shown = (make(ask) as any).activities.flatMap(fieldsOf).map((f: Field) => f.s);
      expect(shown, `${s.id} at grade ${g}: ${url}`).toContain(s.id === "math.div" && g === 3 ? "math.mul" : s.id); // ÷ starts at grade 4; before that 9 × ? = 45
    }
    expect(links).toBeGreaterThan(30);
  });
});

describe("wrong choices", () => {
  it("are often the slip a child really makes: forgetting to carry, the table next door", () => {
    const share = (id: string, g: number, slip: (a: number, b: number) => number[]) => {
      let hit = 0; for (let i = 0; i < 200; i++) { const it = buildItem(id, g, mulberry32(i * 31 + 7), "k")!; const [a, b] = it.item.prompt.match(/\d+/g)!.map(Number) as [number, number]; if (slip(a, b).some((x) => x !== Number(it.answer) && it.item.choices.includes(String(x)))) hit++; }
      return hit / 200;
    };
    expect(share("math.mul", 3, (a, b) => [a * (b - 1), a * (b + 1), (a - 1) * b, (a + 1) * b])).toBeGreaterThan(0.9);
    expect(share("math.add", 3, (a, b) => [[1, 10, 100].reduce((n, p) => n + ((Math.floor(a / p) + Math.floor(b / p)) % 10) * p, 0)])).toBeGreaterThan(0.3);
  });
});
