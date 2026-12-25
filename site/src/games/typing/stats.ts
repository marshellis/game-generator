// What the game knows about how you type, and what to work on next. Pure: no page, no clock, no storage.
import { LESSONS, CAPITALS, howTo, keyFor, keyName } from "./keys";

export interface KeyStat { n: number; acc: number; ms: number; miss: Record<string, number> }
export interface Run { d: string; mode: string; wpm: number; acc: number }
export interface State { v: 1; grade: number | null; keys: Record<string, KeyStat>; runs: Run[]; lessons: Record<string, number>; best: Record<string, number>; sound: boolean }
export const fresh = (): State => ({ v: 1, grade: null, keys: {}, runs: [], lessons: {}, best: {}, sound: true });

/** One letter that was typed. `got` is the first wrong key pressed for it, if any. `ms` is null when it can't be timed fairly. */
export interface Hit { ch: string; got: string | null; ms: number | null }

const num = (v: unknown, lo: number, hi: number): number | null => (typeof v === "number" && Number.isFinite(v) && v >= lo && v <= hi ? v : null);
const obj = (v: unknown): Record<string, unknown> => (typeof v === "object" && v !== null && !Array.isArray(v) ? (v as Record<string, unknown>) : {});
/** Saved progress may be old, half written or edited by hand: keep what makes sense, drop the rest. */
export function parseState(text: string | null): State {
  const s = fresh();
  let raw: Record<string, unknown>;
  try { raw = obj(JSON.parse(text ?? "")); } catch { return s; }
  s.grade = num(raw.grade, 1, 8); if (s.grade !== null) s.grade = Math.round(s.grade);
  s.sound = raw.sound !== false;
  for (const [k, v] of Object.entries(obj(raw.keys))) {
    const o = obj(v), n = num(o.n, 0, 1e9), acc = num(o.acc, 0, 1), ms = num(o.ms, 0, 1e5);
    if (k.length !== 1 || n === null || acc === null || ms === null) continue;
    s.keys[k] = { n, acc, ms, miss: Object.fromEntries(Object.entries(obj(o.miss)).filter(([m, c]) => m.length === 1 && num(c, 0, 1e9) !== null)) as Record<string, number> };
  }
  for (const r of Array.isArray(raw.runs) ? raw.runs.map(obj) : []) {
    const wpm = num(r.wpm, 0, 400), acc = num(r.acc, 0, 1);
    if (wpm !== null && acc !== null && typeof r.d === "string" && /^\d{4}-\d\d-\d\d$/.test(r.d)) s.runs.push({ d: r.d, mode: String(r.mode), wpm, acc });
  }
  for (const [k, v] of Object.entries(obj(raw.lessons))) if (num(v, 1, 3) !== null && LESSONS[Number(k) - 1]) s.lessons[k] = v as number;
  for (const [k, v] of Object.entries(obj(raw.best))) if (num(v, 0, 1e9) !== null) s.best[k] = v as number;
  return s;
}

/** Recent typing counts most, so a key you fixed stops being "tricky" after about 15 good presses. */
const A = 0.12;
export function record(s: State, hits: Hit[]): void {
  for (const h of hits) {
    const { key } = keyFor(h.ch);
    const k = (s.keys[key] ??= { n: 0, acc: 0.85, ms: 0, miss: {} });
    k.n++;
    k.acc += A * ((h.got ? 0 : 1) - k.acc);
    if (h.got) { const g = keyFor(h.got).key; if (g !== key) k.miss[g] = (k.miss[g] ?? 0) + 1; }
    else if (h.ms !== null && h.ms > 20 && h.ms < 4000) k.ms = k.ms ? k.ms + A * (h.ms - k.ms) : h.ms;
  }
}

/** Speed to aim for, in words a minute, by grade. Our own gentle ladder, not a published standard. */
export const GOAL = [5, 8, 12, 16, 20, 25, 30, 35];
export const goalFor = (grade: number | null): number => GOAL[(grade ?? 3) - 1];
const msAt = (wpm: number) => 12000 / wpm; // five letters to a word

export type Level = "new" | "tricky" | "learning" | "strong";
export function levelOf(s: State, key: string): Level {
  const k = s.keys[key];
  if (!k || k.n < 5) return "new";
  if (k.acc < 0.82) return "tricky";
  return k.acc >= 0.92 && k.n >= 10 && k.ms <= msAt(goalFor(s.grade)) * 1.25 ? "strong" : "learning";
}
/** How much a key needs practice: 0 is fine. Being right matters far more than being quick. */
export function need(s: State, key: string): number {
  const k = s.keys[key];
  if (!k || k.n < 3) return 0.15;
  const slow = Math.max(0, Math.min(1, k.ms / (msAt(goalFor(s.grade)) * 1.25) - 1));
  return Math.min(1, (1 - k.acc) * 3) + slow * 0.35;
}
/** The keys to practice next, worst first. Only keys we have really seen, and only ones that need it. */
export function weakest(s: State, count = 3): string[] {
  return Object.keys(s.keys).filter((k) => /[a-z]/.test(k) && s.keys[k].n >= 5 && levelOf(s, k) !== "strong" && need(s, k) > 0.12).sort((a, b) => need(s, b) - need(s, a)).slice(0, count);
}

export const wpmOf = (chars: number, ms: number): number => (ms > 0 ? Math.round((chars / 5) / (ms / 60000)) : 0);
export const accOf = (hits: Hit[]): number => (hits.length ? hits.filter((h) => !h.got).length / hits.length : 0);
/** Types this fast and this well: nobody does that hunting for keys, so basic lessons would only bore them. */
const fluent = (s: State): boolean => s.runs.some((r) => r.wpm >= 35 && r.acc >= 0.92);
/** Lessons that count as done: passed, or already known. A fluent typist only gets the ones with a key they really miss. */
export const lessonDone = (s: State, n: number): boolean =>
  !!s.lessons[n] || (fluent(s) ? LESSONS[n - 1].keys.every((k) => levelOf(s, k) !== "tricky") : n !== CAPITALS && LESSONS[n - 1].keys.every((k) => levelOf(s, k) === "strong"));
export const nextLesson = (s: State): number | null => LESSONS.find((l) => !lessonDone(s, l.n))?.n ?? null;
export function knownKeys(s: State): Set<string> {
  const out = new Set<string>();
  for (const l of LESSONS) if (lessonDone(s, l.n)) l.keys.forEach((k) => out.add(k));
  return out;
}

/** Your speed right now: the middle of your last five timed runs. Before any, a bit under the goal. */
export function pace(s: State): number {
  const last = s.runs.slice(-5).map((r) => r.wpm).sort((a, b) => a - b);
  return Math.max(4, last.length ? last[Math.floor(last.length / 2)] : goalFor(s.grade) * 0.7);
}
export function addRun(s: State, r: Run): void { s.runs.push(r); if (s.runs.length > 300) s.runs.splice(1, s.runs.length - 300); } // the first one stays: "you started at"
/** Best speed on each day, only from runs that were accurate enough to mean something. */
export function daily(runs: Run[]): Run[] {
  const by = new Map<string, Run>();
  for (const r of runs) if (r.acc >= 0.8 && r.wpm > (by.get(r.d)?.wpm ?? -1)) by.set(r.d, r);
  return [...by.values()].sort((a, b) => a.d.localeCompare(b.d));
}

/** 1 star: right enough. 2: very accurate. 3: very accurate and at your grade's speed. */
export function stars(acc: number, wpm: number, grade: number | null): 0 | 1 | 2 | 3 {
  if (acc < 0.9) return 0;
  return acc < 0.95 ? 1 : wpm >= goalFor(grade) ? 3 : 2;
}

/** One thing to do better next time, from this run's own mistakes. */
export function coach(hits: Hit[], wpm: number, grade: number | null): string {
  const miss = new Map<string, { n: number; got: Map<string, number> }>();
  for (const h of hits) if (h.got) {
    const k = keyFor(h.ch).key, m = miss.get(k) ?? { n: 0, got: new Map() }, g = keyFor(h.got).key;
    m.n++; m.got.set(g, (m.got.get(g) ?? 0) + 1); miss.set(k, m);
  }
  const worst = [...miss].sort((a, b) => b[1].n - a[1].n)[0], acc = accOf(hits);
  if (worst && worst[1].n >= 2) {
    const [g, n] = [...worst[1].got].sort((a, b) => b[1] - a[1])[0];
    return `${n >= 2 && g !== worst[0] && g !== " " ? `Your finger goes to ${keyName(g)} when you want ${keyName(worst[0])}.` : `${keyName(worst[0])} was the tricky one.`} ${howTo(worst[0])}`;
  }
  if (acc < 0.9) return "Slow down a little. Getting each letter right first is what makes you fast later.";
  if (acc >= 0.97 && wpm < goalFor(grade)) return "Super accurate! Now you can try going a tiny bit faster.";
  return acc >= 0.97 ? "Fast and accurate. Try it without looking at your hands at all." : "Nice and steady. Keep your eyes on the words, not on your hands.";
}
