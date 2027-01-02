// Learning + play-time endpoints for the signed-in child.
import { tooOldFor } from "../game-state";
import type { FamilyDeps, FamilyResult } from "./accounts";
import { dataKey, householdKey, profileKey, GUEST_COOKIE, GUEST_MAX_AGE, parentFrom } from "./accounts";
import type { Household, ProfileRecord } from "./types";
import { verifySession } from "../profile/session";
import { locked } from "./lock";
import { limit, may } from "./money";
import { purchases } from "./purchases";
import { gradeFor, SUBJECTS } from "./settings";
import { SKILL_BY_ID, SKILL_FOR_GAME, SKILLS } from "./skills";
import { askableSkills, dueReview, masteryAt, record, recordAt, selectNext, tracing, type Mastery } from "./mastery";
import { evidence, partOnly, readMarks, type Marks } from "./evidence";
import { practiceUrl } from "./practice";
import { buildItem, checkAnswer, mulberry32, type Built, type Rand } from "./questions";
import { askGrade, moveLevel, startLevel, type Levels } from "./level";
import * as L from "./learner";
import * as W from "./wallet";
import { register, setProgressRoute, type Req } from "./router";
import { signToken, verifyToken } from "./token";
import { randomBytes } from "node:crypto";

export const err = (status: number, error: string): FamilyResult => ({ status, json: { error } });
const masteryKey = (u: string) => dataKey(u, "mastery");
const dayStore = (u: string, k: string) => dataKey(u, `day:${k}`);
export const levelKey = (u: string) => dataKey(u, "level");
const learnerKey = (u: string) => dataKey(u, "learner");
const quizKey = (u: string) => dataKey(u, "quiz");
const DAY_TTL = 60 * 24 * 3600;

/** Questions this child was served: what was asked lately (so nothing repeats), and the ones still waiting for an answer. */
interface Open { a: string; how: string; at: number;
  /** Asked by a game as part of play, not as the round's break. */
  game?: true;
  /** The second go at a skill just missed: it neither moves the level nor uses up one of the day's questions. */
  again?: true;
  /** Asked above or below the child's level in the subject (a goal can do that), so the answer says nothing about the level. */
  offLevel?: true;
  /** The grade it was asked at. */
  g?: number }
interface Quiz { recent: string[]; open: Record<string, Open> }
const NO_REPEAT = 50, OPEN_SEC = 3600, OPEN_MAX = 20;

export interface Ctx { username: string; profile: ProfileRecord; hh: Household; day: string }

/** Resolve the signed-in child to a managed profile. null child => 401; unmanaged (legacy) => {unmanaged:true}. */
export async function ctx(r: Req, d: FamilyDeps): Promise<Ctx | "unmanaged" | "orphaned" | null> {
  const s = verifySession(r.childToken, d.secret, Math.floor(d.now / 1000));
  if (!s) return null;
  const profile = await d.kv.get<ProfileRecord>(profileKey(s.username));
  if (!profile) return "unmanaged";
  const hh = await d.kv.get<Household>(householdKey(profile.householdId));
  if (!hh) return "orphaned"; // a profile whose household is gone (partial delete): refuse rather than guess its rules
  return { username: s.username, profile, hh, day: W.dayKey(d.now, hh.timezone) };
}
// ---- guests: no account, one flat daily allowance, tracked by a signed cookie ---------------------------------------
// A guest identity is just a random id in a signed cookie. Clearing cookies or using a private window gives a fresh
// allowance - that cannot be prevented without accounts - but it makes casual sharing/reloading count, and the way to
// keep playing is the thing we want: ask a grown-up to set up a family.
const guestDayKey = (id: string, nowMs: number) => `guest:${id}:day:${new Date(nowMs).toISOString().slice(0, 10)}`;

function guestIdentity(r: Req, d: FamilyDeps): { id: string; cookies?: FamilyResult["cookies"] } {
  const now = Math.floor(d.now / 1000);
  const id = verifyToken("guest", r.tokens.guest, d.secret, now, GUEST_MAX_AGE);
  if (id) return { id };
  const fresh = randomBytes(8).toString("hex");
  return { id: fresh, cookies: [{ name: GUEST_COOKIE, value: signToken("guest", fresh, d.secret, now), maxAgeSec: GUEST_MAX_AGE }] };
}
async function guestPlay(r: Req, d: FamilyDeps, tick: boolean): Promise<FamilyResult> {
  if (!d.secret) return err(401, "unauthenticated"); // fail closed: never mint a guest cookie with an empty signing key
  const who = guestIdentity(r, d), key = guestDayKey(who.id, d.now), limit = W.guestLimitSec(process.env.GUEST_PLAY_MIN);
  const run = async () => {
    let day = (await d.kv.get<W.Day>(key)) ?? W.emptyDay();
    // Only a request that already carries a valid guest cookie is recorded. A cookieless client (a bot, curl) is handed a cookie
    // and an empty day but writes nothing, so unauthenticated traffic cannot create database keys.
    if (tick && !who.cookies) {
      day = W.tick(day, Number(r.body.seconds) || 0, d.now);
      if (r.body.round === true) day = { ...day, rounds: day.rounds + 1 };
      await d.kv.set(key, day, { ttlSec: GUEST_MAX_AGE });
    }
    return { status: 200, json: W.guestStatus(day, limit), cookies: who.cookies } as FamilyResult;
  };
  return tick ? locked(`lock:guest:${who.id}`, d, run) : run();
}

/** An account without a family. Older ones play as they always did; one made since 2026-12-25 has a guest's time each day, on every device together. */
async function ownPlay(r: Req, d: FamilyDeps, tick: boolean): Promise<FamilyResult> {
  const u = verifySession(r.childToken, d.secret, Math.floor(d.now / 1000))!.username, user = await d.store.getUser(u);
  if (!user) return guestPlay(r, d, tick); // deleted: this device is a guest again
  if (!user.limited) return { status: 200, json: { ok: true, unmanaged: true } };
  const key = dataKey(u, `today:${new Date(d.now).toISOString().slice(0, 10)}`), limit = W.guestLimitSec(process.env.GUEST_PLAY_MIN);
  const run = async () => {
    let day = (await d.kv.get<W.Day>(key)) ?? W.emptyDay();
    if (tick) {
      day = W.tick(day, Number(r.body.seconds) || 0, d.now);
      if (r.body.round === true) day = { ...day, rounds: day.rounds + 1 };
      await d.kv.set(key, day, { ttlSec: GUEST_MAX_AGE });
    }
    const { guest: _g, ...st } = W.guestStatus(day, limit);
    return { status: 200, json: { ...st, alone: true } } as FamilyResult;
  };
  return tick ? locked(dataKey(u, "lock"), d, run) : run();
}

const loadDay = async (c: Ctx, d: FamilyDeps) => (await d.kv.get<W.Day>(dayStore(c.username, c.day))) ?? W.emptyDay();
const saveDay = (c: Ctx, day: W.Day, d: FamilyDeps) => d.kv.set(dayStore(c.username, c.day), day, { ttlSec: DAY_TTL });
const loadMastery = async (u: string, d: FamilyDeps) => (await d.kv.get<Mastery>(masteryKey(u))) ?? {};

/** The grade to ask each subject at: the child's working level there (or where a new one starts), plus the parent's offset. */
function levelsOf(c: Pick<Ctx, "profile">, levels: Levels, d: FamilyDeps) {
  const start = startLevel(gradeFor(c.profile.birthYear, 0, new Date(d.now).getUTCFullYear()));
  const at = (subject: string) => levels[subject] ?? start;
  return { at, grade: (subject: string) => askGrade(at(subject), c.profile.settings.gradeOffset) };
}
export const loadLevels = async (u: string, d: FamilyDeps) => (await d.kv.get<Levels>(levelKey(u))) ?? {};

// ---- learning profile and goals (learner.ts); null unless the parent has turned it on
export const loadLearner = (u: string, d: FamilyDeps) => d.kv.get<L.LearnerRecord>(learnerKey(u));
export const saveLearner = (u: string, r: L.LearnerRecord, d: FamilyDeps) => d.kv.set(learnerKey(u), r);
/** What was done in the seven days from `monday`. */
export async function weekStats(u: string, monday: string, d: FamilyDeps): Promise<L.Week> {
  const days = await Promise.all([0, 1, 2, 3, 4, 5, 6].map((i) => d.kv.get<W.Day>(dayStore(u, L.addDays(monday, i)))));
  return days.reduce<L.Week>((w, x) => {
    if (!x) return w;
    const a = W.answered(x);
    return { days: w.days + (x.questions + (x.marked ?? 0) >= L.PRACTICE_DAY ? 1 : 0), questions: w.questions + a.questions, correct: w.correct + a.correct, puzzles: w.puzzles + (x.puzzles ?? 0) };
  }, { days: 0, questions: 0, correct: 0, puzzles: 0 });
}
export async function learnerFacts(c: Ctx, d: FamilyDeps): Promise<L.Facts> {
  const [mastery, levels, week] = await Promise.all([loadMastery(c.username, d), loadLevels(c.username, d), weekStats(c.username, L.weekOf(c.day), d)]);
  return L.factsOf(masteryAt(mastery, levelsOf(c, levels, d).grade), levels, gradeFor(c.profile.birthYear, 0, new Date(d.now).getUTCFullYear()), c.profile.settings.subjects, c.day, week.days, d.now, levelsOf(c, levels, d).grade);
}
/** After an answer or a finished puzzle: which goals did it reach? Call it with the day, mastery and level already saved. */
async function reachedNow(c: Ctx, d: FamilyDeps): Promise<{ celebrate?: L.Celebration[] }> {
  const rec = await loadLearner(c.username, d), l = L.active(rec);
  if (!l?.goals.length) return {};
  const { learner, reached } = L.settleGoals(l, await learnerFacts(c, d));
  if (!reached.length) return {};
  await saveLearner(c.username, { ...rec!, learner }, d);
  return { celebrate: reached };
}
const loadQuiz = async (u: string, d: FamilyDeps) => (await d.kv.get<Quiz>(quizKey(u))) ?? { recent: [], open: {} };

/** Remember a question as asked and waiting. Old unanswered ones drop off. */
function serve(q: Quiz, b: Built, now: number, extra: Pick<Open, "game" | "again" | "offLevel" | "g"> = {}): Quiz {
  const open = Object.entries(q.open).filter(([, o]) => now - o.at < OPEN_SEC * 1000).slice(-(OPEN_MAX - 1));
  return { recent: [...q.recent, b.key].slice(-NO_REPEAT), open: { ...Object.fromEntries(open), [b.item.id]: { a: b.answer, how: b.how, at: now, ...extra } } };
}

/** Why no question can be served right now, or null when one can. The one rule for learn/next and for what `status` promises. */
async function noQuestions(c: Ctx, day: W.Day, d: FamilyDeps): Promise<"daily-limit" | "no-content" | null> {
  if ((day.asked ?? 0) >= limit(await purchases(d.kv, c.hh.id, d.now), "questions", d.now)) return "daily-limit";
  // Every subject has something to ask at every level, so the level does not matter here.
  return askableSkills(1, c.profile.settings.subjects).length ? null : "no-content";
}
async function statusFor(c: Ctx, day: W.Day, d: FamilyDeps): Promise<W.PlayStatus> {
  const st = W.status(c.profile.settings, day, !(await noQuestions(c, day, d)));
  if (st.breakNow && L.active(await loadLearner(c.username, d))?.shortBreaks) st.questionsPerBreak = Math.ceil(st.questionsPerBreak / 2);
  return st;
}

/** Set when the game that is asking is for older players than this child's parent chose: the page does not open it, and closes it when it was open. */
const older = async (c: Ctx, game: unknown, d: FamilyDeps) => (await tooOldFor(game, c.profile.settings.gamesUpTo, d.kv)) && { older: true };

export async function playStatus(r: Req, d: FamilyDeps): Promise<FamilyResult> {
  const c = await ctx(r, d);
  if (c === "orphaned") return err(409, "household-missing");
  if (!c) return guestPlay(r, d, false);
  if (c === "unmanaged") return ownPlay(r, d, false);
  return { status: 200, json: { ...(await statusFor(c, await loadDay(c, d), d)), ...(await older(c, r.query.game, d)) } };
}

export async function playTick(r: Req, d: FamilyDeps): Promise<FamilyResult> {
  const c = await ctx(r, d);
  if (c === "orphaned") return err(409, "household-missing");
  if (!c) return guestPlay(r, d, true);
  if (c === "unmanaged") return ownPlay(r, d, true);
  return locked(dataKey(c.username, "lock"), d, async () => {
    let day = W.tick(await loadDay(c, d), Number(r.body.seconds) || 0, d.now);
    if (r.body.round === true) day = { ...day, rounds: day.rounds + 1 };
    await saveDay(c, day, d);
    return { status: 200, json: { ...(await statusFor(c, day, d)), ...(await older(c, r.body.game, d)) } };
  });
}

/**
 * Questions for a break. `choose=1` first offers two skills to pick from (when there are two); the page then asks again with
 * `skill=`. `for=game` marks one asked as part of play, and `subject=` narrows it.
 */
export async function learnNext(r: Req, d: FamilyDeps): Promise<FamilyResult> {
  const c = await ctx(r, d);
  if (c === "orphaned") return err(409, "household-missing");
  if (!c) return err(401, "unauthenticated");
  if (c === "unmanaged") return err(409, "not-in-household");
  const game = r.query.for === "game";
  const count = game ? 1 : Math.min(10, Math.max(1, Number(r.query.count) || c.profile.settings.mix.questionsPerBreak));
  return locked(dataKey(c.username, "lock"), d, async () => {
    const day = await loadDay(c, d);
    const refused = await noQuestions(c, day, d);
    if (refused) return err(refused === "daily-limit" ? 402 : 409, refused);
    const { grade } = levelsOf(c, await loadLevels(c.username, d), d);
    const on = c.profile.settings.subjects, only = String(r.query.subject ?? "");
    const subjects = game && (SUBJECTS as readonly string[]).includes(only) ? Object.fromEntries(SUBJECTS.map((s) => [s, s === only && on[s] !== false])) : on;
    if (!askableSkills(grade, subjects).length) return err(409, "no-content");
    const mastery = masteryAt(await loadMastery(c.username, d), grade);
    let quiz = await loadQuiz(c.username, d);
    const rand = mulberry32((d.now ^ (((day.asked ?? 0) + quiz.recent.length + 1) * 2654435761)) >>> 0);
    const pickFrom = { grade, subjects, mastery, rand, now: d.now };
    const learner = L.active(await loadLearner(c.username, d)), facts = learner && (await learnerFacts(c, d));
    /** A skill that serves a goal (or a wish), when the child has one. */
    const focus = () => {
      const f = learner && !game ? L.focusOf(learner, facts!, rand) : null;
      if (!f?.subject) return f?.skill ? SKILL_BY_ID.get(f.skill)! : null;
      return selectNext({ ...pickFrom, subjects: Object.fromEntries(SUBJECTS.map((s) => [s, s === f.subject && on[s] !== false])) });
    };

    if (!game && r.query.choose === "1") {
      const one = focus() ?? selectNext(pickFrom)!, two = selectNext({ ...pickFrom, exclude: new Set([one.id]) })!;
      if (two.id !== one.id) return { status: 200, json: { choose: [one, two].map(({ id, label, subject }) => ({ id, label, subject, goal: learner ? L.goalServed(learner, id, facts!) : undefined })) } };
    }
    const asked = SKILL_BY_ID.get(String(r.query.skill ?? "")), picked = asked?.ask && subjects[asked.subject] !== false && (askableSkills(grade, subjects).includes(asked) || (learner && L.goalServed(learner, asked.id, facts!))) ? asked : undefined;
    const goalShare = learner && L.hasTopicGoal(learner, c.day) ? 0.5 : 0.25; // about half the questions serve a goal; a quarter what the child wants to get better at
    const review = dueReview(pickFrom);
    const items = [];
    for (let i = 0; i < count; i++) {
      // One question in three goes to a review that is due; the rest to the skill the child picked, or to what needs practice.
      const toGoal = rand() < goalShare ? focus() : null;
      const first = toGoal ?? (i % 3 === 2 && review ? review : picked ?? (i === 0 && count < 3 && review && rand() < 1 / 3 ? review : selectNext(pickFrom)!));
      const b = build(first.id, pickFrom, quiz.recent, d.secret, L.thingsFor(learner));
      quiz = serve(quiz, b, d.now, { g: gradeOn(b.item.skill, grade).g, ...(game ? { game: true } : {}), ...(gradeOn(b.item.skill, grade).off ? { offLevel: true } : {}) });
      items.push({ ...b.item, goal: learner && !game ? L.goalServed(learner, b.item.skill, facts!) : undefined });
    }
    await d.kv.set(quizKey(c.username), quiz, { ttlSec: DAY_TTL });
    return { status: 200, json: { items, aloud: learner?.readAloud || undefined } };
  });
}

/** The grade to ask a skill at: the child's level, kept inside the grades the skill is made for. */
function gradeOn(skill: string, grade: (s: string) => number) {
  const { subject, grades: [lo, hi] } = SKILL_BY_ID.get(skill)!, at = grade(subject), g = Math.min(hi, Math.max(lo, at));
  return { g, off: g !== at };
}
/** A question on this skill the child has not had lately, or on another skill when this one has run out of new ones. */
function build(skill: string, x: { grade: (s: string) => number; subjects: Record<string, boolean>; rand: Rand }, recent: string[], secret: string, things: string[]): Built {
  const seen = new Set(recent), make = (id: string, avoid?: Set<string>) => buildItem(id, gradeOn(id, x.grade).g, x.rand, secret, avoid, things);
  const others = askableSkills(x.grade, x.subjects).filter((s) => s.id !== skill);
  const near = [...others].sort((a, b) => Number(b.subject === skill.split(".")[0]) - Number(a.subject === skill.split(".")[0]));
  for (const id of [skill, ...near.map((s) => s.id)]) { const b = make(id, seen); if (b) return b; }
  return make(skill)!; // a repeat beats no question
}

export async function learnAnswer(r: Req, d: FamilyDeps): Promise<FamilyResult> {
  const c = await ctx(r, d);
  if (c === "orphaned") return err(409, "household-missing");
  if (!c) return err(401, "unauthenticated");
  if (c === "unmanaged") return err(409, "not-in-household");
  const id = String(r.body.id ?? ""), token = String(r.body.token ?? ""), choice = String(r.body.choice ?? "");
  const skill = SKILL_BY_ID.get(id.split("~")[0]);
  if (!skill || !token) return err(400, "invalid");
  if (!(await d.kv.set(dataKey(c.username, `ans:${id}`), 1, { nx: true, ttlSec: OPEN_SEC }))) return err(409, "already-answered");
  return locked(dataKey(c.username, "lock"), d, async () => {
    let quiz = await loadQuiz(c.username, d);
    const open = quiz.open[id];
    if (!open) return err(409, "already-answered"); // not a question this child is waiting on: answered, expired, or somebody else's
    delete quiz.open[id];
    const correct = checkAnswer(d.secret, id, token, choice);
    const day = await loadDay(c, d);
    const next: W.Day = {
      ...day, breakRound: open.game ? day.breakRound : day.rounds, asked: (day.asked ?? 0) + (open.again ? 0 : 1),
      questions: day.questions + 1, correct: day.correct + (correct ? 1 : 0),
      earnedSec: day.earnedSec + (correct ? W.earnFor(c.profile.settings, 1) : 0),
    };
    await saveDay(c, next, d);
    let levels = await loadLevels(c.username, d);
    await d.kv.set(masteryKey(c.username), recordAt(await loadMastery(c.username, d), skill.id, [correct], open.g ?? gradeOn(skill.id, levelsOf(c, levels, d).grade).g, d.now));
    if (!open.again && !open.offLevel) {
      levels = { ...levels, [skill.subject]: moveLevel(levelsOf(c, levels, d).at(skill.subject), correct, c.profile.settings.gradeOffset) };
      await d.kv.set(levelKey(c.username), levels);
    }
    // Missed: say what was right and how, and bring the skill back once more before the break ends.
    let again: Built | null = null;
    if (!correct && !open.game && !open.again) {
      const { grade } = levelsOf(c, levels, d);
      const rand = mulberry32((d.now ^ Math.imul(quiz.recent.length + next.questions, 2654435761)) >>> 0);
      again = buildItem(skill.id, gradeOn(skill.id, grade).g, rand, d.secret, new Set(quiz.recent), L.thingsFor(L.active(await loadLearner(c.username, d))));
      if (again) quiz = serve(quiz, again, d.now, { again: true, g: gradeOn(skill.id, grade).g });
    }
    await d.kv.set(quizKey(c.username), quiz, { ttlSec: DAY_TTL });
    return { status: 200, json: { correct, ...(correct ? {} : { answer: open.a, how: open.how }), ...(again ? { again: again.item } : {}), ...(await reachedNow(c, d)), ...(await statusFor(c, next, d)) } };
  });
}

/** A finished puzzle from one of the educational games: counts toward its skill and earns time. */
export async function learnReport(r: Req, d: FamilyDeps): Promise<FamilyResult> {
  const c = await ctx(r, d);
  if (c === "orphaned") return err(409, "household-missing");
  if (!c) return err(401, "unauthenticated");
  if (c === "unmanaged") return { status: 200, json: { ok: true, unmanaged: true } };
  const skill = SKILL_FOR_GAME.get(String(r.body.game ?? ""));
  if (!skill) return err(400, "unknown-game");
  const puzzleId = String(r.body.puzzleId ?? "");
  if (!/^[A-Za-z0-9._-]{1,100}$/.test(puzzleId)) return err(400, "invalid-puzzle");
  if (r.body.marks !== undefined) {
    // Sent as the page closes, which may be because somebody else is playing now: never write one child's answers down as another's.
    if (r.body.player !== c.username) return err(409, "other-player");
    const marks = readMarks(r.body.marks), grade = /^g([1-8])$/.exec(String(r.body.grade))?.[1];
    return r.body.game === "math-packet" && marks && grade ? countMarks(c, puzzleId, Number(grade), marks, d) : err(400, "invalid-marks");
  }
  return locked(dataKey(c.username, "lock"), d, async () => {
    if (((await loadDay(c, d)).puzzles ?? 0) >= W.PUZZLE_DAILY_CAP) return { status: 200, json: { ok: true, capped: true } };
    if (!puzzleId || !(await d.kv.set(dataKey(c.username, `done:${c.day}:${r.body.game}:${puzzleId}`), 1, { nx: true, ttlSec: DAY_TTL }))) {
      return { status: 200, json: { ok: true, duplicate: true } }; // same puzzle twice in a day earns once
    }
    const day = await loadDay(c, d);
    const next: W.Day = { ...day, puzzles: (day.puzzles ?? 0) + 1, correct: day.correct + W.PUZZLE_WEIGHT, questions: day.questions + W.PUZZLE_WEIGHT, earnedSec: day.earnedSec + W.earnFor(c.profile.settings, W.PUZZLE_WEIGHT) };
    await saveDay(c, next, d);
    await d.kv.set(masteryKey(c.username), record(await loadMastery(c.username, d), skill, true, d.now, 2));
    return { status: 200, json: { ...(await reachedNow(c, d)), ...(await statusFor(c, next, d)) } };
  });
}

/** Worksheet answers that count in a day. */
const MARKS_A_DAY = 200;
/** How the first check of a worksheet went: what it shows about each skill. Once for a sheet: the second time the answers are known. It earns nothing. */
async function countMarks(c: Ctx, puzzleId: string, sheetGrade: number, marks: Marks, d: FamilyDeps): Promise<FamilyResult> {
  return locked(dataKey(c.username, "lock"), d, async () => {
    const day = await loadDay(c, d);
    if ((day.marked ?? 0) >= MARKS_A_DAY) return { status: 200, json: { ok: true, capped: true } };
    if (!(await d.kv.set(dataKey(c.username, `done:marks:${puzzleId}`), 1, { nx: true, ttlSec: DAY_TTL }))) return { status: 200, json: { ok: true, duplicate: true } };
    const { grade } = levelsOf(c, await loadLevels(c.username, d), d), all = Object.values(marks);
    const next: W.Day = { ...day, marked: (day.marked ?? 0) + all.reduce((n, m) => n + m.of, 0), markedRight: (day.markedRight ?? 0) + all.reduce((n, m) => n + m.right, 0) };
    await saveDay(c, next, d);
    let m = await loadMastery(c.username, d);
    for (const [skill, mark] of Object.entries(marks)) { const at = gradeOn(skill, grade).g; m = recordAt(m, skill, evidence(skill, sheetGrade, at, mark, partOnly(puzzleId)), at, d.now); }
    await d.kv.set(masteryKey(c.username), m);
    return { status: 200, json: { ok: true, ...(await reachedNow(c, d)) } };
  });
}

/** Three questions for fun, for anybody: with the answers, because nothing hangs on them. Reads nothing about the asker and stores nothing. */
export async function learnSample(r: Req, d: FamilyDeps): Promise<FamilyResult> {
  const grade = Math.min(8, Math.max(1, Math.round(Number(r.query.grade)) || 3)), rand = mulberry32(randomBytes(4).readUInt32LE());
  const all = Object.fromEntries(SUBJECTS.map((s) => [s, true])), used = new Set<string>(), items = [];
  for (let i = 0; i < 3; i++) {
    const left = askableSkills(grade, all).filter((s) => !used.has(s.id)), skill = left[Math.floor(rand() * left.length)];
    used.add(skill.id);
    const { item, answer, how } = buildItem(skill.id, grade, rand, d.secret)!;
    items.push({ prompt: item.prompt, choices: item.choices, answer, how });
  }
  return { status: 200, json: { items } };
}

/** Mastery summary for one child (their own via /me/progress, or a parent via /profiles/:u/progress). */
export async function progressFor(p: ProfileRecord, d: FamilyDeps): Promise<FamilyResult> {
  const u = p.username, { grade } = levelsOf({ profile: p }, await loadLevels(u, d), d), m = masteryAt(await loadMastery(u, d), grade);
  // Last 7 days of activity (newest first), from the per-day wallet records.
  const dayKeys = (await d.kv.keys(dataKey(u, "day:"))).sort().reverse().slice(0, 7);
  const days = await Promise.all(dayKeys.map(async (k) => {
    const x = (await d.kv.get<W.Day>(k))!;
    return { day: k.slice(dataKey(u, "day:").length), ...W.answered(x), puzzles: x.puzzles ?? 0, playMin: Math.round(x.spentSec / 60), earnedMin: Math.round(x.earnedSec / 60) };
  }));
  return {
    status: 200,
    json: {
      days,
      skills: SKILLS.filter((s) => m[s.id]).map((s) => ({ id: s.id, label: s.label, subject: s.subject, p: m[s.id].p, n: m[s.id].n, mastered: tracing.isMastered(m[s.id]),
        // A finished puzzle is only that: how many, never "how well". It was counted as two right answers each time.
        ...(s.game ? { finished: Math.round(m[s.id].n / 2) } : { state: L.skillView(m, s.id), since: m[s.id].since, practice: practiceUrl(s.id, grade(s.subject)) }) })),
    },
  };
}

register({
  "GET play/status": playStatus,
  "POST play/tick": playTick,
  "GET learn/next": learnNext,
  "GET learn/sample": learnSample,
  "POST learn/answer": learnAnswer,
  "POST learn/report": learnReport,
  "GET me/progress": async (r, d) => {
    const c = await ctx(r, d);
  if (c === "orphaned") return err(409, "household-missing");
    return !c || c === "unmanaged" ? err(401, "unauthenticated") : progressFor(c.profile, d);
  },
});

setProgressRoute(async (r, u, d) => {
  const parent = await parentFrom(r.tokens, d);
  if (!parent) return err(401, "parent-required");
  const p = await d.kv.get<ProfileRecord>(profileKey(u));
  if (!p || p.householdId !== parent.householdId) return err(404, "not-found");
  if (!may(await purchases(d.kv, parent.householdId, d.now), "reports", d.now)) return err(402, "plan-required");
  return progressFor(p, d);
});
