// A child's learning profile and goals (docs/architecture.md section 4c). Pure: records in, records out; the routes are learner-routes.ts.
// Everything here is picked from the closed lists below or worked out from answers. Nothing is typed, and nothing is kept until the
// child's parent has read NOTICE and turned it on.
import { SKILLS, SKILL_BY_ID, type Subject } from "./skills";
import { SUBJECTS } from "./settings";
import { tracing, type Mastery } from "./mastery";
import { practiceUrl } from "./practice";
import { startLevel, WARMUP, type Level, type Levels } from "./level";

// ---- consent -------------------------------------------------------------------------------------------------------
/** Change it when WHAT IS KEPT changes: every child's profile then pauses until their parent has read the new text. */
export const NOTICE_VERSION = "2026-12-25";
export const NOTICE = [
  "What is kept: the interests and skills you or your child pick from our lists, the learning goals you set, badges earned, and two choices (read questions aloud, shorter breaks).",
  "What we work out from your child's answers: a level in each subject, and which skills are strong, growing or need practice.",
  "What it is for: picking questions, word problems and games that suit your child, and showing you both how it is going. It is never sold, shared or used for ads.",
  "How long: what happened on each day is kept for 60 days. The rest is kept until you turn this off or delete the profile.",
  "Your choice: brain breaks work without this. Turn it off here at any time and the interests, goals and badges are deleted at once. You can also download everything.",
];
export interface LearnerConsent { on: boolean; textVersion: string; ts: number }

// ---- closed lists --------------------------------------------------------------------------------------------------
/** `things` theme word problems; `tags` match arcade games' own tags to suggest some. */
export const INTERESTS = [
  { id: "animals", label: "Animals", emoji: "🐾", things: ["toy horses", "animal stickers", "dog treats"], tags: [] },
  { id: "space", label: "Space", emoji: "🚀", things: ["toy rockets", "moon rocks", "planet cards"], tags: [] },
  { id: "dinosaurs", label: "Dinosaurs", emoji: "🦕", things: ["toy dinosaurs", "fossil cards", "dinosaur eggs"], tags: [] },
  { id: "sports", label: "Sports", emoji: "⚽", things: ["tennis balls", "team cards", "medals"], tags: ["sports", "tennis", "basketball", "lacrosse"] },
  { id: "cars", label: "Cars and racing", emoji: "🏎️", things: ["toy cars", "race flags", "spare wheels"], tags: ["driving", "racing"] },
  { id: "adventure", label: "Adventure", emoji: "🗺️", things: ["maps", "gold coins", "lanterns"], tags: ["adventure", "rpg", "story", "parkour", "open-world"] },
  { id: "magic", label: "Magic", emoji: "🪄", things: ["magic wands", "wizard hats", "star charms"], tags: ["magic"] },
  { id: "building", label: "Building things", emoji: "🧱", things: ["bricks", "wooden blocks", "gears"], tags: ["mining", "sandbox", "strategy", "tower-defense"] },
  { id: "puzzles", label: "Puzzles", emoji: "🧩", things: ["puzzle pieces", "dice", "game cards"], tags: ["puzzle"] },
  { id: "art", label: "Art", emoji: "🎨", things: ["crayons", "beads", "paint pots"], tags: [] },
  { id: "music", label: "Music", emoji: "🎵", things: ["drumsticks", "song cards", "bells"], tags: ["dance", "music"] },
  { id: "nature", label: "Nature", emoji: "🌿", things: ["acorns", "seashells", "seeds"], tags: [] },
] as const;
const INTEREST = new Map<string, (typeof INTERESTS)[number]>(INTERESTS.map((i) => [i.id, i]));
export const MAX_INTERESTS = 5, MAX_WANTS = 2, MAX_GOALS = { parent: 3, child: 1 } as const;
const SUBJECT_LABEL: Record<string, string> = { math: "Math", logic: "Logic", language: "Language", spatial: "Shapes and space", science: "Science" };
const SUBJECT_BADGE: Record<string, string> = { math: "🧮", logic: "🧠", language: "📚", spatial: "🧭", science: "🔬" };

// ---- records -------------------------------------------------------------------------------------------------------
export type By = "parent" | "child";
export type Goal = { id: string; by: By; since: string; until?: string } & (
  | { kind: "skill"; skill: string; /** When it was set: only what is learned after that reaches it. */ at?: number }
  | { kind: "level"; subject: string; level: number; from: number }
  | { kind: "days"; days: number; /** Monday of the last week it was reached. */ week?: string });
export interface Badge { key: string; emoji: string; label: string; day: string; times: number }
export interface Learner { interests: string[]; wants: string[]; readAloud: boolean; shortBreaks: boolean; goals: Goal[]; badges: Badge[] }
export interface LearnerRecord { consent: LearnerConsent; learner?: Learner }

export const emptyLearner = (): Learner => ({ interests: [], wants: [], readAloud: false, shortBreaks: false, goals: [], badges: [] });
/** The profile, only while a parent's yes to the current text stands. */
export const active = (r: LearnerRecord | null): Learner | null => (r?.consent.on && r.consent.textVersion === NOTICE_VERSION ? r.learner ?? emptyLearner() : null);

const listed = (v: unknown, ok: (id: string) => boolean, max: number): string[] | undefined =>
  Array.isArray(v) ? [...new Set(v.filter((x): x is string => typeof x === "string" && ok(x)))].slice(0, max) : undefined;
export const isAskable = (id: string) => !!SKILL_BY_ID.get(id)?.ask;

/** Take only known choices from a patch. The length of a break is the parent's to set: it decides how much a child learns. */
export function changeLearner(l: Learner, patch: Record<string, unknown>, by: By): Learner {
  return {
    ...l,
    interests: listed(patch.interests, (x) => INTEREST.has(x), MAX_INTERESTS) ?? l.interests,
    wants: listed(patch.wants, isAskable, MAX_WANTS) ?? l.wants,
    readAloud: typeof patch.readAloud === "boolean" ? patch.readAloud : l.readAloud,
    shortBreaks: by === "parent" && typeof patch.shortBreaks === "boolean" ? patch.shortBreaks : l.shortBreaks,
  };
}

// ---- days and weeks (the family's calendar days, as YYYY-MM-DD) ----------------------------------------------------
export const addDays = (day: string, n: number) => new Date(Date.parse(day) + n * 86400_000).toISOString().slice(0, 10);
/** The Monday that starts this day's week. */
export const weekOf = (day: string) => addDays(day, -((new Date(Date.parse(day)).getUTCDay() + 6) % 7));
/** A day counts as practised from this many answers: one ordinary break. */
export const PRACTICE_DAY = 3;

// ---- what a goal is measured against -------------------------------------------------------------------------------
export interface Facts {
  mastery: Mastery;
  /** The working level in a subject (where it would start, when nothing has been asked yet). */
  level: (subject: string) => Level;
  subjects: Record<string, boolean>;
  today: string;
  /** Days practised so far this week. */
  daysThisWeek: number;
  now: number;
  /** The grade questions are asked at in a subject: the level, with the parent's "easier" or "harder". */
  asks: (subject: string) => number;
}
export const factsOf = (mastery: Mastery, levels: Levels, birthGrade: number, subjects: Record<string, boolean>, today: string, daysThisWeek: number, now: number, asks: (subject: string) => number): Facts =>
  ({ mastery, level: (s) => levels[s] ?? startLevel(birthGrade), subjects, today, daysThisWeek, now, asks });

const isLive = (g: Goal, today: string) => !g.until || g.until >= today;
export function goalLabel(g: Goal): string {
  if (g.kind === "skill") return `Learn ${SKILL_BY_ID.get(g.skill)?.label ?? "a skill"}`;
  if (g.kind === "level") return `Reach level ${g.level} in ${SUBJECT_LABEL[g.subject]}`;
  return g.days === 1 ? "Practice 1 day a week" : `Practice ${g.days} days a week`;
}
export function goalProgress(g: Goal, f: Facts): { share: number; text: string } {
  const clamp = (x: number) => Math.round(100 * Math.min(1, Math.max(0, x))) / 100;
  if (g.kind === "days") return { share: clamp(f.daysThisWeek / g.days), text: `${Math.min(f.daysThisWeek, g.days)} of ${g.days} this week` };
  if (g.kind === "level") { const l = f.level(g.subject); return { share: clamp((l.lv - g.from) / (g.level - g.from)), text: `Now at level ${Math.floor(l.lv)}` }; }
  const s = f.mastery[g.skill], share = clamp(((s?.p ?? 0.2) - 0.2) / 0.75);
  return { share, text: !s ? "Ready to start" : share > 0.7 ? "Nearly there" : share > 0.3 ? "Getting stronger" : "Just getting going" };
}

export type NewGoal = { goal: Goal } | { error: "invalid" | "too-many" | "already-learned" | "already-set" | "subject-off" };
export function newGoal(l: Learner, by: By, input: Record<string, unknown>, f: Facts, id: string): NewGoal {
  if (l.goals.filter((g) => g.by === by).length >= MAX_GOALS[by]) return { error: "too-many" };
  const base = { id, by, since: f.today } as { id: string; by: By; since: string; until?: string };
  if (input.until !== undefined && input.until !== null && input.until !== "") {
    const u = String(input.until);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(u) || Number.isNaN(Date.parse(u)) || u <= f.today || u > addDays(f.today, 366)) return { error: "invalid" };
    base.until = u;
  }
  let goal: Goal;
  if (input.kind === "skill") {
    const skill = String(input.skill);
    if (!isAskable(skill)) return { error: "invalid" };
    if (f.subjects[SKILL_BY_ID.get(skill)!.subject] === false) return { error: "subject-off" };
    if (tracing.isMastered(f.mastery[skill])) return { error: "already-learned" };
    goal = { ...base, kind: "skill", skill, at: f.now };
  } else if (input.kind === "level") {
    const subject = String(input.subject);
    if (!(SUBJECTS as readonly string[]).includes(subject)) return { error: "invalid" };
    if (f.subjects[subject] === false) return { error: "subject-off" };
    const { lv } = f.level(subject), level = Math.floor(lv) + 1;
    if (level > 8) return { error: "already-learned" };
    goal = { ...base, kind: "level", subject, level, from: lv };
  } else if (input.kind === "days") {
    const days = Number(input.days);
    if (!Number.isInteger(days) || days < 1 || days > 7) return { error: "invalid" };
    goal = { ...base, kind: "days", days };
  } else return { error: "invalid" };
  if (l.goals.some((g) => isLive(g, f.today) && goalLabel(g) === goalLabel(goal))) return { error: "already-set" };
  return { goal };
}

export interface Celebration { emoji: string; label: string }
/** Goals the child's answers have just reached. A skill or level goal turns into a badge; a days goal is reached once a week and goes on. */
export function settleGoals(l: Learner, f: Facts): { learner: Learner; reached: Celebration[] } {
  const reached: Celebration[] = []; let badges = l.badges;
  const award = (key: string, emoji: string, label: string) => {
    const had = badges.find((b) => b.key === key);
    badges = [...badges.filter((b) => b !== had), { key, emoji, label, day: f.today, times: (had?.times ?? 0) + 1 }];
    reached.push({ emoji, label });
  };
  const goals = l.goals.flatMap((g): Goal[] => {
    if (!isLive(g, f.today)) return [g];
    if (g.kind === "skill") { // A level that goes down brings back what was learned there before. That is not learning it now.
      const s = f.mastery[g.skill]; if (!tracing.isMastered(s) || s!.since === undefined || s!.since < (g.at ?? Date.parse(g.since))) return [g];
      award(`skill:${g.skill}`, SUBJECT_BADGE[SKILL_BY_ID.get(g.skill)!.subject], `Learned ${SKILL_BY_ID.get(g.skill)!.label}`); return []; }
    if (g.kind === "level") {
      const at = f.level(g.subject);
      if (at.lv < g.level || at.n < WARMUP + 5) return [g]; // the warm-up's big steps are finding the level, not climbing it
      award(`level:${g.subject}:${g.level}`, SUBJECT_BADGE[g.subject], `Level ${g.level} in ${SUBJECT_LABEL[g.subject]}`); return [];
    }
    if (f.daysThisWeek < g.days || g.week === weekOf(f.today)) return [g];
    award(`days:${g.days}`, "📅", goalLabel(g)); return [{ ...g, week: weekOf(f.today) }];
  });
  return { learner: reached.length ? { ...l, goals, badges } : l, reached };
}

/** A parent moved a level by hand. That is not progress, so a level goal it would complete moves up with it. */
export const afterLevelSet = (l: Learner, subject: string, lv: number): Learner => ({
  ...l, goals: l.goals.flatMap((g): Goal[] => (g.kind !== "level" || g.subject !== subject ? [g] : Math.floor(lv) >= 8 ? [] : [{ ...g, from: lv, level: Math.max(g.level, Math.floor(lv) + 1) }])),
});

// ---- what to ask ---------------------------------------------------------------------------------------------------
/** The skill to practise on the way to `id`: itself, or the first thing it builds on that is not there yet. */
function towards(id: string, f: Facts): string | null {
  const s = SKILL_BY_ID.get(id)!;
  if (f.subjects[s.subject] === false) return null;
  const missing = s.prereqs.find((p) => { const st = f.mastery[p]; return st ? st.p < 0.6 && st.had === undefined : SKILL_BY_ID.get(p)!.grades[1] >= Math.floor(f.level(s.subject).lv); });
  return missing ? towards(missing, f) : id;
}
export interface Focus { skill?: string; subject?: Subject }
/** Something that serves one of the child's goals, or (without a goal that has a subject) what they want to get better at. */
export function focusOf(l: Learner, f: Facts, rand: () => number): Focus | null {
  const any = <T,>(a: T[]): T | undefined => a[Math.floor(rand() * a.length)];
  const goals = l.goals.filter((g) => isLive(g, f.today)).flatMap((g): Focus[] => {
    if (g.kind === "skill") { const s = towards(g.skill, f); return s ? [{ skill: s }] : []; }
    return g.kind === "level" && f.subjects[g.subject] !== false ? [{ subject: g.subject as Subject }] : [];
  });
  if (goals.length) return any(goals)!;
  const want = any(l.wants.flatMap((w) => (tracing.isMastered(f.mastery[w]) ? [] : towards(w, f) ?? [])));
  return want ? { skill: want } : null;
}
export const hasTopicGoal = (l: Learner, today: string) => l.goals.some((g) => g.kind !== "days" && isLive(g, today));
/** Which goal a question on this skill counts for, in words, or undefined. */
export function goalServed(l: Learner, skill: string, f: Facts): string | undefined {
  const live = l.goals.filter((g) => isLive(g, f.today));
  const g = live.find((x) => x.kind === "skill" && (x.skill === skill || towards(x.skill, f) === skill)) ?? live.find((x) => x.kind === "level" && x.subject === SKILL_BY_ID.get(skill)?.subject)
    ?? live.find((x) => x.kind === "days" && f.daysThisWeek < x.days);
  return g && goalLabel(g);
}
export const thingsFor = (l: Learner | null): string[] => (l?.interests ?? []).flatMap((i) => [...INTEREST.get(i)!.things]);

// ---- what the child and the parent see -----------------------------------------------------------------------------
export type SkillView = "strong" | "growing" | "practice" | "new";
export function skillView(m: Mastery, id: string): SkillView {
  const s = m[id];
  return !s ? "new" : tracing.isMastered(s) ? "strong" : s.p >= 0.5 || s.n < 4 ? "growing" : "practice";
}
/** `questions` and `correct`: answers somebody checked. A finished puzzle is counted on its own: it is always right, so in a percentage it only flatters. */
export interface Week { days: number; questions: number; correct: number; puzzles: number }
export function learnerView(l: Learner, f: Facts, week: Week, last: Week) {
  return {
    on: true as const, interests: l.interests, wants: l.wants, readAloud: l.readAloud, shortBreaks: l.shortBreaks,
    subjects: SUBJECTS.map((id) => ({ id, label: SUBJECT_LABEL[id], on: f.subjects[id] !== false, level: Math.floor(f.level(id).lv), tried: SKILLS.some((s) => s.subject === id && f.mastery[s.id]) })),
    skills: SKILLS.filter((s) => (s.ask && f.subjects[s.subject] !== false && s.grades[0] <= Math.floor(f.level(s.subject).lv) + 1) || (f.mastery[s.id] && !s.game)) // a finished sudoku is a sudoku finished, not a skill learned
      .map((s) => ({ id: s.id, label: s.label, subject: s.subject, ask: s.ask, state: skillView(f.mastery, s.id), practice: practiceUrl(s.id, f.asks(s.subject)) })),
    goals: l.goals.map((g) => ({ id: g.id, by: g.by, kind: g.kind, label: goalLabel(g), until: g.until, ended: !isLive(g, f.today), ...goalProgress(g, f) })),
    badges: [...l.badges].reverse().map(({ emoji, label, day, times }) => ({ emoji, label, day, times })),
    week, last,
    lists: { interests: INTERESTS.map(({ id, label, emoji, tags }) => ({ id, label, emoji, tags })), max: { interests: MAX_INTERESTS, wants: MAX_WANTS, goals: MAX_GOALS } },
  };
}
