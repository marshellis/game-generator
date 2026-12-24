// Learning + play-time endpoints for the signed-in child.
import type { FamilyDeps, FamilyResult } from "./accounts";
import { dataKey, householdKey, profileKey, GUEST_COOKIE, parentFrom } from "./accounts";
import type { Household, ProfileRecord } from "./types";
import { verifySession } from "../profile/session";
import { featuresFor } from "./plans";
import { gradeFor } from "./settings";
import { SKILL_BY_ID, SKILL_FOR_GAME, SKILLS } from "./skills";
import { askableSkills, record, selectNext, simpleStrategy, type Mastery } from "./mastery";
import { askable, checkAnswer, makeItem, mulberry32 } from "./questions";
import * as W from "./wallet";
import { register, setProgressRoute, type Req } from "./router";
import { signToken, verifyToken } from "./token";
import { randomBytes } from "node:crypto";

const err = (status: number, error: string): FamilyResult => ({ status, json: { error } });
const masteryKey = (u: string) => dataKey(u, "mastery");
const dayStore = (u: string, k: string) => dataKey(u, `day:${k}`);
const DAY_TTL = 60 * 24 * 3600;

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

const gradeOf = (c: Ctx, d: FamilyDeps) => gradeFor(c.profile.birthYear, c.profile.settings.gradeOffset, new Date(d.now).getUTCFullYear());

/** Why no question can be served right now, or null when one can. The one rule for learn/next and for what `status` promises. */
async function noQuestions(c: Ctx, day: W.Day, d: FamilyDeps): Promise<"daily-limit" | "no-content" | null> {
  if ((day.asked ?? 0) >= (await featuresFor(d.kv, c.hh.id, d.now)).dailyQuestions) return "daily-limit";
  return askableSkills(gradeOf(c, d), c.profile.settings.subjects).length ? null : "no-content";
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

export async function learnNext(r: Req, d: FamilyDeps): Promise<FamilyResult> {
  const c = await ctx(r, d);
  if (c === "orphaned") return err(409, "household-missing");
  if (!c) return err(401, "unauthenticated");
  if (c === "unmanaged") return err(409, "not-in-household");
  const day = await loadDay(c, d);
  const count = Math.min(10, Math.max(1, Number(r.query.count) || c.profile.settings.mix.questionsPerBreak));
  const refused = await noQuestions(c, day, d);
  if (refused) return err(refused === "daily-limit" ? 402 : 409, refused);
  const mastery = await loadMastery(c.username, d);
  const grade = gradeOf(c, d);
  const rand = mulberry32((d.now ^ ((day.asked ?? 0) * 2654435761)) >>> 0);
  const items = [];
  for (let i = 0; i < count; i++) {
    const skill = selectNext({ grade, subjects: c.profile.settings.subjects, mastery, rand });
    if (skill && askable(skill.id)) items.push(makeItem(skill.id, grade, rand, d.secret));
  }
  if (!items.length) return err(409, "no-content");
  return { status: 200, json: { items, grade } };
}

export async function learnAnswer(r: Req, d: FamilyDeps): Promise<FamilyResult> {
  const c = await ctx(r, d);
  if (c === "orphaned") return err(409, "household-missing");
  if (!c) return err(401, "unauthenticated");
  if (c === "unmanaged") return err(409, "not-in-household");
  const id = String(r.body.id ?? ""), token = String(r.body.token ?? ""), choice = String(r.body.choice ?? "");
  const skill = id.split("~")[0];
  if (!SKILL_BY_ID.has(skill) || !token) return err(400, "invalid");
  if (!(await d.kv.set(dataKey(c.username, `ans:${id}`), 1, { nx: true, ttlSec: 3600 }))) return err(409, "already-answered");
  return locked(dataKey(c.username, "lock"), d, async () => {
    const correct = checkAnswer(d.secret, id, token, choice);
    const day = await loadDay(c, d);
    const next: W.Day = {
      ...day, breakRound: day.rounds, asked: (day.asked ?? 0) + 1, questions: day.questions + 1, correct: day.correct + (correct ? 1 : 0),
      earnedSec: day.earnedSec + (correct ? W.earnFor(c.profile.settings, 1) : 0),
    };
    await saveDay(c, next, d);
    await d.kv.set(masteryKey(c.username), record(await loadMastery(c.username, d), skill, correct, d.now));
    return { status: 200, json: { correct, ...(await statusFor(c, next, d)) } };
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
      skills: SKILLS.filter((s) => m[s.id]).map((s) => ({ id: s.id, label: s.label, subject: s.subject, p: m[s.id].p, n: m[s.id].n, mastered: simpleStrategy.isMastered(m[s.id]) })),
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
