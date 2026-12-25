import { describe, it, expect } from "vitest";
import { CAPITALS, drills, fingerFor, howTo, keyFor, keysThrough, LESSONS, ROWS } from "../src/games/typing/keys";
import { accOf, addRun, coach, daily, fresh, knownKeys, levelOf, nextLesson, pace, parseState, record, stars, weakest, wpmOf, type Hit } from "../src/games/typing/stats";
import { ALL_WORDS, bank, levelFor, madeOf, pickWords, pool } from "../src/games/typing/words";
import { passageFor, PASSAGES, sentences } from "../src/games/typing/passages";
import { lessonTest, lessonWords } from "../src/games/typing/learn";
import { Targets, type Target } from "../src/games/typing/targets";
import { timing, waveSpeed } from "../src/games/typing/falling";
import { foe } from "../src/games/typing/battle";
import { moveSaved, savedKey } from "../src/games/typing/saved";
import { deriveBadges } from "../src/lib/profile/badges";

const rng = (seed = 1) => () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const hits = (ch: string, n: number, got: string | null = null, ms = 200): Hit[] => Array.from({ length: n }, () => ({ ch, got, ms }));
const typable = new Set([...ROWS.flat().map(([k]) => k), " ", "!"]);

describe("lessons", () => {
  it("teach every letter exactly once, before any word needs it", () => {
    expect(LESSONS.flatMap((l) => l.keys).filter((k) => /[a-z]/.test(k)).sort().join("")).toBe("abcdefghijklmnopqrstuvwxyz");
    for (const l of LESSONS) {
      const known = keysThrough(l.n), p = { state: fresh() };
      for (let s = 1; s < 20; s++) for (const w of [...lessonWords(p, l.n, 10, [], rng(s)), ...drills(l.n)]) for (const c of w) expect(known.has(keyFor(c).key), `lesson ${l.n} asks for ${c} in ${w}`).toBe(true);
    }
  });
  it("test only what has been taught, capitals included", () => {
    for (const grade of [1, 3, 5, 8]) for (const l of LESSONS) for (let s = 1; s < 25; s++) {
      const st = fresh(); st.grade = grade; const text = lessonTest({ state: st }, l.n, 10, [], rng(s)), known = keysThrough(l.n).add(" ");
      for (const c of text) { expect(known.has(keyFor(c).key), `lesson ${l.n}, grade ${grade}: ${c} in ${text}`).toBe(true); if (l.n < CAPITALS) expect(keyFor(c).shift, text).toBe(false); }
    }
  });
  it("really use the lesson's own keys, every one of them", () => {
    for (const l of LESSONS.filter((x) => x.n !== CAPITALS)) { const all = drills(l.n).join(""); for (const k of l.keys) expect(all, `lesson ${l.n}`).toContain(k); }
    for (const l of LESSONS.filter((x) => x.n >= 5 && x.n < 14)) for (let s = 1; s < 10; s++) expect(lessonWords({ state: fresh() }, l.n, 10, [], rng(s)).filter((w) => l.keys.some((k) => w.includes(k))).length, `lesson ${l.n}`).toBeGreaterThanOrEqual(4);
  });
  it("say which finger to use for every key", () => {
    for (const k of typable) if (k !== "!") expect(howTo(k), k).toBeTruthy();
    expect(howTo("e")).toBe("E is your left middle finger: from D, reach up.");
    expect(howTo("A")).toContain("right Shift");
    expect(fingerFor("H")).toBe("ri");
  });
});

describe("what it learns about your typing", () => {
  it("spots the key you miss, and lets go of it once you get it right", () => {
    const s = fresh(); s.grade = 4;
    record(s, [...hits("a", 20), ...hits("e", 8, "r")]);
    expect(weakest(s)[0]).toBe("e"); expect(levelOf(s, "e")).toBe("tricky"); expect(levelOf(s, "a")).toBe("strong");
    record(s, hits("e", 25)); expect(levelOf(s, "e")).toBe("strong"); expect(weakest(s)).toEqual([]);
  });
  it("gives words with that key far more often", () => {
    const s = fresh(); record(s, [...[..."abcdefghijklmnopqrstuvwxyz"].flatMap((c) => hits(c, 12)), ...hits("v", 10, "b")]);
    const share = (st: typeof s) => { let n = 0; const r = rng(7); for (let i = 0; i < 200; i++) n += pickWords(st, ALL_WORDS, 10, r).filter((w) => w.includes("v")).length; return n / 2000; };
    const good = fresh(); record(good, [..."abcdefghijklmnopqrstuvwxyz"].flatMap((c) => hits(c, 12)));
    expect(share(s)).toBeGreaterThan(share(good) * 3);
  });
  it("names the mix-up and the right finger", () => {
    const tip = coach([...hits("a", 20), ...hits("e", 3, "r")], 20, 4);
    expect(tip).toContain("goes to R when you want E"); expect(tip).toContain("left middle finger");
  });
  it("puts being right before being fast", () => {
    expect(stars(0.85, 99, 4)).toBe(0); expect(stars(0.96, 3, 4)).toBe(2); expect(stars(0.96, 16, 4)).toBe(3);
    expect(wpmOf(100, 60000)).toBe(20); expect(accOf([...hits("a", 9), ...hits("a", 1, "s")])).toBe(0.9);
  });
  it("suggests the first lesson you don't already know", () => {
    const s = fresh(); s.grade = 3; expect(nextLesson(s)).toBe(1);
    record(s, [..."fjdk"].flatMap((c) => hits(c, 20))); expect(nextLesson(s)).toBe(3); expect([...knownKeys(s)].sort().join("")).toBe("dfjk");
    for (const l of LESSONS) s.lessons[l.n] = 1; expect(nextLesson(s)).toBeNull();
    const quick = fresh(); addRun(quick, { d: "2026-01-01", mode: "check", wpm: 45, acc: 0.96 }); expect(nextLesson(quick)).toBeNull(); // already a good typist
    record(quick, hits("p", 9, "o")); expect(nextLesson(quick)).toBe(12);
    const poke = fresh(); addRun(poke, { d: "2026-01-01", mode: "check", wpm: 20, acc: 0.96 }); expect(nextLesson(poke)).toBe(1); // quick for the grade, but still worth learning fingers
  });
  it("keeps where you started however much you play, and counts only careful runs", () => {
    const s = fresh(); for (let i = 0; i < 400; i++) addRun(s, { d: "2026-01-01", mode: "race", wpm: i + 1, acc: 1 });
    expect(s.runs.length).toBe(300); expect(s.runs[0].wpm).toBe(1); expect(pace(s)).toBe(398);
    expect(daily([{ d: "2026-01-02", mode: "race", wpm: 90, acc: 0.4 }, { d: "2026-01-02", mode: "race", wpm: 20, acc: 0.9 }])).toMatchObject([{ wpm: 20 }]);
  });
  it("survives saved progress that is missing, broken or edited", () => {
    for (const bad of [null, "", "{", "[]", "7", "null", '{"keys":[],"runs":{},"lessons":7,"best":null,"grade":"x"}', '{"runs":[null,{"wpm":"9"}],"keys":{"a":null,"b":{"n":-1}},"lessons":{"99":1,"1":9},"grade":44}']) expect(parseState(bad)).toEqual(fresh());
    const s = fresh(); s.grade = 5; record(s, hits("q", 6, "w")); addRun(s, { d: "2026-12-25", mode: "daily", wpm: 21, acc: 0.95 }); s.lessons[2] = 3; s.best.falling = 900; s.sound = false;
    expect(parseState(JSON.stringify(s))).toEqual(s);
  });
});

it("progress follows a new nickname, and goes when the account is deleted", () => {
  const m = new Map([[savedKey("Red Fox"), "x"], [savedKey(null), "guest"]]), box = { getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => void m.set(k, v), removeItem: (k: string) => void m.delete(k) };
  moveSaved(box, "Red Fox", "Blue Owl"); expect([...m]).toEqual([[savedKey(null), "guest"], [savedKey("Blue Owl"), "x"]]);
  moveSaved(box, "Blue Owl", null); expect([...m]).toEqual([[savedKey(null), "guest"]]);
});

describe("words and passages", () => {
  it("can all be typed, and are different every day for 24 days", () => {
    for (const w of ALL_WORDS) expect(w).toMatch(/^[a-z]+$/);
    for (const [lv, list] of Object.entries(PASSAGES)) {
      expect(list.length, lv).toBe(24); expect(new Set(list).size).toBe(24);
      for (const p of list) { expect(p).toMatch(/[.?!]$/); expect(p).not.toMatch(/ {2}/); for (const c of p) expect(typable.has(keyFor(c).key) || c === "!", `${c} in ${p}`).toBe(true); }
    }
    for (let g = 1; g <= 8; g++) { const seen = new Set(Array.from({ length: 24 }, (_, i) => passageFor(`2026-12-${String(i + 1).padStart(2, "0")}`, g))); expect(seen.size).toBe(24); expect(sentences(g).length).toBeGreaterThan(40); expect(bank(levelFor(g)).length).toBeGreaterThan(50); }
    expect([1, 2, 3, 4, 5, 6, 7, 8].map(levelFor)).toEqual([1, 1, 3, 3, 5, 5, 7, 7]);
    expect(passageFor("2026-12-25", 3)).not.toBe(passageFor("2026-12-25", 4));
  });
  it("stay inside the letters you know, unless that leaves too few", () => {
    const known = keysThrough(6); expect(pool(4, known).every((w) => madeOf(known, [w]).length === 1)).toBe(true);
    expect(pool(4, keysThrough(2))).toEqual(pool(4, null));
  });
});

describe("the games", () => {
  it("lock onto a word by its first letter, and only that word moves", () => {
    const t = new Targets<Target & { y: number }>((a, b) => b.y - a.y), low = { word: "cat", i: 0, y: 9 }, high = { word: "cup", i: 0, y: 1 }; t.list = [high, low];
    expect(t.press("x", 0)).toEqual({ kind: "miss", t: null }); expect(t.press("C", 1).t).toBe(low); expect(t.press("u", 2).kind).toBe("miss"); expect(t.press("a", 3).kind).toBe("hit");
    expect(t.press("t", 4).kind).toBe("done"); expect(t.list).toEqual([high]); expect(t.active).toBeNull();
    expect(t.hits.map((h) => h.got)).toEqual([null, "u", null]); expect(t.accuracy()).toBe(0.5);
    t.press("c", 5); t.release(); expect(high.i).toBe(0);
  });
  it("start under your own speed and pass it by wave 6, at any speed", () => {
    for (const wpm of [4, 15, 60]) { const s = fresh(); addRun(s, { d: "2026-01-01", mode: "check", wpm, acc: 1 }); expect(waveSpeed(s, 1)).toBeLessThan(wpm); expect(waveSpeed(s, 6)).toBeGreaterThan(wpm); }
    for (const v of [3, 20, 90]) { const { gap, fall } = timing(v, "cat"); expect(fall).toBeGreaterThan(gap); expect(gap).toBeGreaterThan(0.5); }
  });
  it("bring a boss every fifth monster, and each fight is harder", () => {
    for (let n = 1; n < 40; n++) { const f = foe(n); expect(f.boss).toBe(n % 5 === 0); expect(f.name && f.emoji).toBeTruthy(); expect(f.room).toBeLessThanOrEqual(foe(Math.max(1, n - 1)).room); }
  });
  it("adding Typing takes no one's Sampler badge away", () => {
    const six = ["logic-grid", "math-packet", "maze", "sudoku", "word-search", "kenken"].map((game, i) => ({ game, puzzleId: `p${i}`, grade: "g1", ts: 1 }));
    expect(deriveBadges(six, 1).find((b) => b.id === "sampler")!.earned).toBe(true);
  });
});
