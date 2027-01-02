// What a child knows, and what to ask next. `Strategy` is the seam: the default is Bayesian knowledge tracing.
import { SKILLS, SKILL_BY_ID, stepOf, type Skill } from "./skills";

export interface SkillState {
  p: number; // estimated chance the child knows it
  n: number; // answers counted
  last: number;
  /** 2 = estimated by knowledge tracing. Older records have none and are carried over on their next answer. */
  v?: 2;
  /** Set while mastered: which review comes next (index into REVIEW_DAYS) and when. */
  box?: number;
  due?: number;
  /** The step (skills.ts) this is about. Records from before 2027 have none: they belong to wherever the child is now. */
  g?: number;
  /** The highest step learned before this one. */
  had?: number;
  /** When it was learned, at this step. */
  since?: number;
}
export type Mastery = Record<string, SkillState>;

export interface Strategy {
  update(prev: SkillState | undefined, correct: boolean, nowMs: number): SkillState;
  isMastered(s: SkillState | undefined): boolean;
}

const DAY_MS = 86400_000;
/** A mastered skill comes back after about this many days; a right answer moves it to the next one. */
export const REVIEW_DAYS = [2, 7, 21, 60];

// A child who does not know a skill still gets 1 in 4 right by guessing, and one who half knows it gets about half right. The bar has
// to hold against the second child, so "right without having mastered it" is a guess (0.25) plus a third of the rest from part-knowledge.
const GUESS = 0.25, PARTIAL = 1 / 3;
const RIGHT_UNMASTERED = GUESS + (1 - GUESS) * PARTIAL; // 0.5
const SLIP = 0.1; // a child who knows it still gets 1 in 10 wrong
const LEARN = 0.01; // chance that one question teaches it
const PRIOR = 0.2, FLOOR = 0.05, BAR = 0.95, CARRIED_MAX = 0.9;
const round = (x: number) => Math.round(x * 10000) / 10000;

export const tracing: Strategy = {
  update(prev, correct, now) {
    // The old estimate called children who guessed "mastered", so an old record is a head start, not a verdict.
    const p0 = !prev ? PRIOR : prev.v === 2 ? prev.p : Math.min(CARRIED_MAX, Math.max(FLOOR, prev.p));
    const was = this.isMastered(prev);
    const known = p0 * (correct ? 1 - SLIP : SLIP), not = (1 - p0) * (correct ? RIGHT_UNMASTERED : 1 - RIGHT_UNMASTERED);
    const post = known / (known + not);
    const p = Math.min(0.995, Math.max(FLOOR, post + (1 - post) * LEARN));
    const s: SkillState = { p: round(p), n: (prev?.n ?? 0) + 1, last: now, v: 2, ...(prev?.g !== undefined && { g: prev.g }), ...(prev?.had !== undefined && { had: prev.had }) };
    if (!this.isMastered(s)) return s; // a missed review can send a skill back to practice; its reviews start over when it is learned again
    const since = was ? prev!.since : now; if (since !== undefined) s.since = since;
    if (!was || prev!.due === undefined) return { ...s, box: 0, due: now + REVIEW_DAYS[0] * DAY_MS };
    if (now < prev!.due || !correct) return { ...s, box: correct ? prev!.box : 0, due: correct ? prev!.due : now + REVIEW_DAYS[0] * DAY_MS };
    const box = Math.min(REVIEW_DAYS.length - 1, (prev!.box ?? 0) + 1);
    return { ...s, box, due: now + REVIEW_DAYS[box] * DAY_MS };
  },
  isMastered: (s) => !!s && s.v === 2 && s.p >= BAR,
};

export function record(m: Mastery, skill: string, correct: boolean, nowMs: number, weight = 1, st: Strategy = tracing): Mastery {
  let cur = m[skill];
  for (let i = 0; i < weight; i++) cur = st.update(cur, correct, nowMs);
  return { ...m, [skill]: cur };
}

// ---- steps: harder questions are a new thing to learn, with a head start ----
const CARRY = 0.6; // known one step down: about three good answers from learned, and never a verdict
/** A skill as it stands for questions of this step. Nothing is lost by looking: only an answer writes it down. */
export function atStep(s: SkillState, step: number): SkillState {
  if (s.g === undefined || s.g === step) return { ...s, g: step };
  const known = tracing.isMastered(s);
  if (step > s.g) { const had = known ? s.g : s.had; return { p: Math.min(s.p, CARRY), n: s.n, last: s.last, ...(s.v && { v: s.v }), g: step, ...(had !== undefined && { had }) }; }
  if (known) return s; // knows harder ones
  if (s.had !== undefined && s.had >= step) return { p: BAR, n: s.n, last: s.last, v: 2, g: step, box: 0, due: s.last + REVIEW_DAYS[0] * DAY_MS }; // the level went back to where it was learned
  return { ...s, g: step };
}
const stepFor = (id: string, grade: number) => stepOf(SKILL_BY_ID.get(id)!, grade);
/** Everything a child knows, as it stands at their level now. */
export const masteryAt = (m: Mastery, grade: GradeOf): Mastery =>
  Object.fromEntries(Object.entries(m).map(([id, s]) => { const k = SKILL_BY_ID.get(id); return [id, k ? atStep(s, stepFor(id, gradeIn(grade, k.subject))) : s]; }));
/** Count answers to questions of this grade. */
export function recordAt(m: Mastery, skill: string, answers: readonly boolean[], grade: number, nowMs: number): Mastery {
  const was = m[skill]; let cur: SkillState | undefined = was && atStep(was, stepFor(skill, grade));
  for (const ok of answers) cur = { g: stepFor(skill, grade), ...tracing.update(cur, ok, nowMs) };
  if (!cur || !answers.length) return m;
  // Lost at this step: the one below was still learned, and it is there when the level goes back.
  const below = tracing.isMastered(was) && !tracing.isMastered(cur) ? SKILL_BY_ID.get(skill)!.steps?.filter((s) => s < cur!.g!).at(-1) : undefined;
  return { ...m, [skill]: below !== undefined && (cur.had ?? 0) < below ? { ...cur, had: below } : cur };
}

/** One grade for everything, or one per subject (the child's working levels). */
export type GradeOf = number | ((subject: string) => number);
const gradeIn = (g: GradeOf, subject: string) => (typeof g === "number" ? g : g(subject));

export interface PickInput {
  grade: GradeOf;
  subjects: Record<string, boolean>;
  mastery: Mastery;
  rand: () => number;
  now?: number;
  /** Skills not to pick (already offered). Ignored when nothing else is left. */
  exclude?: Set<string>;
  strategy?: Strategy;
}

/** Skills we could ask this child about at all: askable, at their level, subject switched on. */
export const askableSkills = (grade: GradeOf, subjects: Record<string, boolean>): Skill[] =>
  SKILLS.filter((s) => s.ask && subjects[s.subject] !== false && s.grades[0] <= gradeIn(grade, s.subject) && gradeIn(grade, s.subject) <= s.grades[1]);

function readySkills(x: PickInput): Skill[] {
  const ok = askableSkills(x.grade, x.subjects);
  const ready = ok.filter((s) => s.prereqs.every((id) => {
    const pre = SKILL_BY_ID.get(id)!, state = x.mastery[id];
    // A prerequisite counts as satisfied when learned, or when it is a grade-level behind the kid and untouched.
    return (state && (state.p >= 0.6 || state.had !== undefined)) || (!state && pre.grades[1] < gradeIn(x.grade, s.subject));
  }));
  const pool = ready.length ? ready : ok;
  const left = pool.filter((s) => !x.exclude?.has(s.id));
  return left.length ? left : pool;
}

/** The mastered skill whose review is most overdue, or null when none is due. */
export function dueReview(x: PickInput): Skill | null {
  const now = x.now ?? 0, st = x.strategy ?? tracing;
  const due = readySkills(x).filter((s) => st.isMastered(x.mastery[s.id]) && (x.mastery[s.id].due ?? 0) <= now);
  return due.sort((a, b) => (x.mastery[a.id].due ?? 0) - (x.mastery[b.id].due ?? 0))[0] ?? null;
}

/** Pick the next skill to practise: at the child's level, subject on, prerequisites ready, not mastered yet, weighted to the weakest. */
export function selectNext(x: PickInput): Skill | null {
  const st = x.strategy ?? tracing, ready = readySkills(x);
  if (!ready.length) return null;
  const fresh = ready.filter((s) => !st.isMastered(x.mastery[s.id]));
  if (!fresh.length) return dueReview(x) ?? [...ready].sort((a, b) => (x.mastery[a.id]?.last ?? 0) - (x.mastery[b.id]?.last ?? 0))[0]; // all learned: the one not seen longest
  const weights = fresh.map((s) => 1.1 - (x.mastery[s.id]?.p ?? PRIOR));
  let r = x.rand() * weights.reduce((a, b) => a + b, 0);
  for (let i = 0; i < fresh.length; i++) { r -= weights[i]; if (r <= 0) return fresh[i]; }
  return fresh[fresh.length - 1];
}
