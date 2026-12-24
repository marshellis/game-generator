// Learning + play-time endpoints for the signed-in child.
import type { FamilyDeps, FamilyResult } from "./accounts";
import { dataKey, householdKey, profileKey, GUEST_COOKIE, parentFrom } from "./accounts";
import type { Household, ProfileRecord } from "./types";
import { verifySession } from "../profile/session";
import { featuresFor } from "./plans";
import { gradeFor, SUBJECTS } from "./settings";
import { SKILL_BY_ID, SKILL_FOR_GAME, SKILLS } from "./skills";
import { askableSkills, dueReview, record, selectNext, tracing, type Mastery } from "./mastery";
import { buildItem, checkAnswer, mulberry32, type Built, type Rand } from "./questions";
import { askGrade, moveLevel, startLevel, type Levels } from "./level";
import * as W from "./wallet";
import { register, setProgressRoute, type Req } from "./router";
import { signToken, verifyToken } from "./token";
import { randomBytes } from "node:crypto";

const err = (status: number, error: string): FamilyResult => ({ status, json: { error } });
const masteryKey = (u: string) => dataKey(u, "mastery");
const dayStore = (u: string, k: string) => dataKey(u, `day:${k}`);
const levelKey = (u: string) => dataKey(u, "level");
const quizKey = (u: string) => dataKey(u, "quiz");
const DAY_TTL = 60 * 24 * 3600;

/** Questions this child was served: what was asked lately (so nothing repeats), and the ones still waiting for an answer. */
interface Open { a: string; how: string; at: number;
  /** Asked by a game as part of play, not as the round's break. */
  game?: true;
  /** The second go at a skill just missed: it neither moves the level nor uses up one of the day's questions. */
  again?: true }
interface Quiz { recent: string[]; open: Record<string, Open> }
const NO_REPEAT = 50, OPEN_SEC = 3600, OPEN_MAX = 20;

interface Ctx { username: string; profile: ProfileRecord; hh: Household; day: string }

/** Resolve the signed-in child to a managed profile. null child => 401; unmanaged (legacy) => {unmanaged:true}. */
async function ctx(r: Req, d: FamilyDeps): Promise<Ctx | "unmanaged" | "orphaned" | null> {
  const s = verifySession(r.childToken, d.secret, Math.floor(d.now / 1000));
  if (!s) return null;
  const profile = await d.kv.get<ProfileRecord>(profileKey(s.username));
  if (!profile) return "unmanaged";
  const hh = await d.kv.get<Household>(householdKey(profile.householdId));
  if (!hh) return "orphaned"; // a profile whose household is gone (partial delete): refuse rather than guess its rules
  return { username: s.username, profile, hh, day: W.dayKey(d.now, hh.timezone) };
}
/**
 * Serialise read-modify-write on one child's data. The KV has no compare-and-set, so without this two requests
 * in flight (a game that fires answers/ticks in parallel) both read the same day and the last writer wins:
 * earned time silently vanishes. A short-lived `nx` key is the lock; it expires on its own if a request dies.
 */
async function locked<T>(key: string, d: FamilyDeps, fn: () => Promise<T>): Promise<T> {
  for (let attempt = 0; attempt < 100; attempt++) {
    if (await d.kv.set(key, 1, { nx: true, ttlSec: 10 })) {
      try { return await fn(); } finally { await d.kv.del(key); }
    }
    await new Promise((r) => setTimeout(r, 5 + Math.floor(Math.random() * 15)));
  }
  return fn(); // never wedge a child's session on a stuck lock; the lock TTL bounds the damage window
}
// ---- guests: no account, one flat daily allowance, tracked by a signed cookie ---------------------------------------
// A guest identity is just a random id in a signed cookie. Clearing cookies or using a private window gives a fresh
// allowance - that cannot be prevented without accounts - but it makes casual sharing/reloading count, and the way to
// keep playing is the thing we want: make a (free) profile.
const GUEST_MAX_AGE = 365 * 24 * 3600;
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
      await d.kv.set(key, day, { ttlSec: 3 * 24 * 3600 });
    }
    return { status: 200, json: W.guestStatus(day, limit), cookies: who.cookies } as FamilyResult;
  };
  return tick ? locked(`lock:guest:${who.id}`, d, run) : run();
}

const loadDay = async (c: Ctx, d: FamilyDeps) => (await d.kv.get<W.Day>(dayStore(c.username, c.day))) ?? W.emptyDay();
const saveDay = (c: Ctx, day: W.Day, d: FamilyDeps) => d.kv.set(dayStore(c.username, c.day), day, { ttlSec: DAY_TTL });
const loadMastery = async (u: string, d: FamilyDeps) => (await d.kv.get<Mastery>(masteryKey(u))) ?? {};

/** The grade to ask each subject at: the child's working level there (or where a new one starts), plus the parent's offset. */
function levelsOf(c: Ctx, levels: Levels, d: FamilyDeps) {
  const start = startLevel(gradeFor(c.profile.birthYear, 0, new Date(d.now).getUTCFullYear()));
  const at = (subject: string) => levels[subject] ?? start;
  return { at, grade: (subject: string) => askGrade(at(subject), c.profile.settings.gradeOffset) };
}
const loadLevels = async (u: string, d: FamilyDeps) => (await d.kv.get<Levels>(levelKey(u))) ?? {};
const loadQuiz = async (u: string, d: FamilyDeps) => (await d.kv.get<Quiz>(quizKey(u))) ?? { recent: [], open: {} };

/** Remember a question as asked and waiting. Old unanswered ones drop off. */
function serve(q: Quiz, b: Built, now: number, extra: Pick<Open, "game" | "again"> = {}): Quiz {
  const open = Object.entries(q.open).filter(([, o]) => now - o.at < OPEN_SEC * 1000).slice(-(OPEN_MAX - 1));
  return { recent: [...q.recent, b.key].slice(-NO_REPEAT), open: { ...Object.fromEntries(open), [b.item.id]: { a: b.answer, how: b.how, at: now, ...extra } } };
}

/** Why no question can be served right now, or null when one can. The one rule for learn/next and for what `status` promises. */
async function noQuestions(c: Ctx, day: W.Day, d: FamilyDeps): Promise<"daily-limit" | "no-content" | null> {
  if ((day.asked ?? 0) >= (await featuresFor(d.kv, c.hh.id, d.now)).dailyQuestions) return "daily-limit";
  // Every subject has something to ask at every level, so the level does not matter here.
  return askableSkills(1, c.profile.settings.subjects).length ? null : "no-content";
}
const statusFor = async (c: Ctx, day: W.Day, d: FamilyDeps) => W.status(c.profile.settings, day, !(await noQuestions(c, day, d)));

export async function playStatus(r: Req, d: FamilyDeps): Promise<FamilyResult> {
  const c = await ctx(r, d);
  if (c === "orphaned") return err(409, "household-missing");
  if (!c) return guestPlay(r, d, false);
  if (c === "unmanaged") return { status: 200, json: { ok: true, unmanaged: true } };
  return { status: 200, json: await statusFor(c, await loadDay(c, d), d) };
}

export async function playTick(r: Req, d: FamilyDeps): Promise<FamilyResult> {
  const c = await ctx(r, d);
  if (c === "orphaned") return err(409, "household-missing");
  if (!c) return guestPlay(r, d, true);
  if (c === "unmanaged") return { status: 200, json: { ok: true, unmanaged: true } };
  return locked(dataKey(c.username, "lock"), d, async () => {
    let day = W.tick(await loadDay(c, d), Number(r.body.seconds) || 0, d.now);
    if (r.body.round === true) day = { ...day, rounds: day.rounds + 1 };
    await saveDay(c, day, d);
    return { status: 200, json: await statusFor(c, day, d) };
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
    const mastery = await loadMastery(c.username, d);
    let quiz = await loadQuiz(c.username, d);
    const rand = mulberry32((d.now ^ (((day.asked ?? 0) + quiz.recent.length + 1) * 2654435761)) >>> 0);
    const pickFrom = { grade, subjects, mastery, rand, now: d.now };

    if (!game && r.query.choose === "1") {
      const one = selectNext(pickFrom)!, two = selectNext({ ...pickFrom, exclude: new Set([one.id]) })!;
      if (two.id !== one.id) return { status: 200, json: { choose: [one, two].map(({ id, label, subject }) => ({ id, label, subject })) } };
    }
    const picked = askableSkills(grade, subjects).find((s) => s.id === r.query.skill);
    const review = dueReview(pickFrom);
    const items = [];
    for (let i = 0; i < count; i++) {
      // One question in three goes to a review that is due; the rest to the skill the child picked, or to what needs practice.
      const first = i % 3 === 2 && review ? review : picked ?? (i === 0 && count < 3 && review && rand() < 1 / 3 ? review : selectNext(pickFrom)!);
      const b = build(first.id, pickFrom, quiz.recent, d.secret);
      quiz = serve(quiz, b, d.now, game ? { game: true } : {});
      items.push(b.item);
    }
    await d.kv.set(quizKey(c.username), quiz, { ttlSec: DAY_TTL });
    return { status: 200, json: { items } };
  });
}

/** A question on this skill the child has not had lately, or on another skill when this one has run out of new ones. */
function build(skill: string, x: { grade: (s: string) => number; subjects: Record<string, boolean>; rand: Rand }, recent: string[], secret: string): Built {
  const seen = new Set(recent), make = (id: string, avoid?: Set<string>) => buildItem(id, x.grade(SKILL_BY_ID.get(id)!.subject), x.rand, secret, avoid);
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
    await d.kv.set(masteryKey(c.username), record(await loadMastery(c.username, d), skill.id, correct, d.now));
    let levels = await loadLevels(c.username, d);
    if (!open.again) {
      levels = { ...levels, [skill.subject]: moveLevel(levelsOf(c, levels, d).at(skill.subject), correct, c.profile.settings.gradeOffset) };
      await d.kv.set(levelKey(c.username), levels);
    }
    // Missed: say what was right and how, and bring the skill back once more before the break ends.
    let again: Built | null = null;
    if (!correct && !open.game && !open.again) {
      const { grade } = levelsOf(c, levels, d);
      if (askableSkills(grade, c.profile.settings.subjects).some((s) => s.id === skill.id)) {
        const rand = mulberry32((d.now ^ Math.imul(quiz.recent.length + next.questions, 2654435761)) >>> 0);
        again = buildItem(skill.id, grade(skill.subject), rand, d.secret, new Set(quiz.recent));
      }
      if (again) quiz = serve(quiz, again, d.now, { again: true });
    }
    await d.kv.set(quizKey(c.username), quiz, { ttlSec: DAY_TTL });
    return { status: 200, json: { correct, ...(correct ? {} : { answer: open.a, how: open.how }), ...(again ? { again: again.item } : {}), ...(await statusFor(c, next, d)) } };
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
  return locked(dataKey(c.username, "lock"), d, async () => {
    if (((await loadDay(c, d)).puzzles ?? 0) >= W.PUZZLE_DAILY_CAP) return { status: 200, json: { ok: true, capped: true } };
    if (!puzzleId || !(await d.kv.set(dataKey(c.username, `done:${c.day}:${r.body.game}:${puzzleId}`), 1, { nx: true, ttlSec: DAY_TTL }))) {
      return { status: 200, json: { ok: true, duplicate: true } }; // same puzzle twice in a day earns once
    }
    const day = await loadDay(c, d);
    const next: W.Day = { ...day, puzzles: (day.puzzles ?? 0) + 1, correct: day.correct + W.PUZZLE_WEIGHT, questions: day.questions + W.PUZZLE_WEIGHT, earnedSec: day.earnedSec + W.earnFor(c.profile.settings, W.PUZZLE_WEIGHT) };
    await saveDay(c, next, d);
    await d.kv.set(masteryKey(c.username), record(await loadMastery(c.username, d), skill, true, d.now, 2));
    return { status: 200, json: await statusFor(c, next, d) };
  });
}

/** Mastery summary for one child (their own via /me/progress, or a parent via /profiles/:u/progress). */
export async function progressFor(u: string, d: FamilyDeps): Promise<FamilyResult> {
  const m = await loadMastery(u, d);
  // Last 7 days of activity (newest first), from the per-day wallet records.
  const dayKeys = (await d.kv.keys(dataKey(u, "day:"))).sort().reverse().slice(0, 7);
  const days = await Promise.all(dayKeys.map(async (k) => {
    const x = (await d.kv.get<W.Day>(k))!;
    return { day: k.slice(dataKey(u, "day:").length), questions: x.questions, correct: x.correct, playMin: Math.round(x.spentSec / 60), earnedMin: Math.round(x.earnedSec / 60) };
  }));
  return {
    status: 200,
    json: {
      days,
      skills: SKILLS.filter((s) => m[s.id]).map((s) => ({ id: s.id, label: s.label, subject: s.subject, p: m[s.id].p, n: m[s.id].n, mastered: tracing.isMastered(m[s.id]) })),
    },
  };
}

register({
  "GET play/status": playStatus,
  "POST play/tick": playTick,
  "GET learn/next": learnNext,
  "POST learn/answer": learnAnswer,
  "POST learn/report": learnReport,
  "GET me/progress": async (r, d) => {
    const c = await ctx(r, d);
  if (c === "orphaned") return err(409, "household-missing");
    return !c || c === "unmanaged" ? err(401, "unauthenticated") : progressFor(c.username, d);
  },
});

setProgressRoute(async (r, u, d) => {
  const parent = await parentFrom(r.tokens, d);
  if (!parent) return err(401, "parent-required");
  const p = await d.kv.get<ProfileRecord>(profileKey(u));
  if (!p || p.householdId !== parent.householdId) return err(404, "not-found");
  if (!(await featuresFor(d.kv, parent.householdId, d.now)).progressReports) return err(402, "plan-required");
  return progressFor(u, d);
});
