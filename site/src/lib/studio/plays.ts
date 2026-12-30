// How often a family's game is played, for the family that made it (docs/studio.md "How a game is played"). Totals per game and week, and never who:
// a player is a number in a HyperLogLog, which keeps no list, made with a key that is destroyed when the week is over (report/count.ts). A child is
// counted only when their parent agreed to that; somebody who is not signed in has nobody to ask, so they are in the totals and never told apart. The maker's
// own family is not counted. A week is shown only when enough different people played in it, and every number is rounded, so that none of them
// can point at one child.
import { createHmac } from "node:crypto";
import { GAMES, gameState } from "../game-state";
import type { FamilyDeps } from "../family/accounts";
import { HOUSEHOLD_MAX_AGE, householdKey, parentIdKey, profileKey } from "../family/accounts";
import { PLAYS_SINCE } from "../family/changes";
import { agreedTo } from "../family/consent";
import type { Household, ParentRecord, ProfileRecord } from "../family/types";
import type { Req, Route } from "../family/router";
import { verifyToken } from "../family/token";
import { verifySession } from "../profile/session";
import { secretOf, weekOf } from "../report/count";
import { isRobot } from "../report/observe";
import { reportStore, type Op, type ReportStore } from "../report/store";
import { hasAccess } from "./access";
import { getGame, liveVersion, madeName } from "./games";

/** So many different people outside the family, signed in and with their parent's yes, in one week, or that week is not shown. The same for "where they lose". */
export const ENOUGH = 5;
export const WEEKS = 8, STAGES = 20;
const TTL = 60 * 86400, WEEK = 7 * 86400_000, MARKS = [1, 3, 10] as const;
const keys = (week: string, name: string) => { const k = `rep:plays:${week}:${name}`; return { totals: k, people: `${k}:p`, lost: (at: number) => `${k}:l${at}` }; };
const stage = (v: unknown) => (Number.isInteger(v) && (v as number) >= 1 && (v as number) <= STAGES ? (v as number) : 0);
let store: () => ReportStore = reportStore;
export const setPlaysStore = (s?: ReportStore) => { store = s ? () => s : reportStore; };

/** The game this is about and the family that made it; null for a game nobody here is shown numbers for. A family's link is for people it knows: never counted. */
async function counted(name: unknown, d: FamilyDeps): Promise<{ name: string; hid: string } | null> {
  const g = await familysGame(name, d); return g && (await hasAccess(d.kv, g.hid)) ? g : null;
}
async function familysGame(name: unknown, d: FamilyDeps): Promise<{ name: string; hid: string } | null> {
  const m = madeName(name);
  if (m) { const g = m.link ? null : await getGame(d.kv, m.id); return g && liveVersion(g) ? { name: `made-${m.id}`, hid: g.hid } : null; }
  const bundle = GAMES.find((x) => x.slug === name)?.bundle, hid = bundle && (await gameState(d.kv, d.now)).ours?.[bundle];
  return hid ? { name: bundle, hid } : null;
}
const saidYes = async (hid: string, d: FamilyDeps) => { const hh = await d.kv.get<Household>(householdKey(hid)), p = hh && (await d.kv.get<ParentRecord>(parentIdKey(hh.parentIds[0]!))); return !!p && agreedTo(p, PLAYS_SINCE); };
/** Null: not counted, and the page is not told to send anything. `who`: a child whose parent agreed, as text that is scrambled at once; null for somebody not
 *  signed in. Not counted: the family that made the game, a child (or a family's device) whose parent has not agreed, and an account without a parent. */
async function player(r: Req, hid: string, d: FamilyDeps): Promise<{ who: string | null } | null> {
  if (isRobot(r.headers?.["user-agent"] ?? null)) return null;
  const now = Math.floor(d.now / 1000), device = verifyToken("household", r.tokens.household, d.secret, now, HOUSEHOLD_MAX_AGE), user = verifySession(r.childToken, d.secret, now)?.username;
  if (device === hid) return null;
  const family = user ? (await d.kv.get<ProfileRecord>(profileKey(user)))?.householdId : device;
  if (family === hid || (user && !family) || (family && !(await saidYes(family, d)))) return null;
  return { who: user ? `u:${user}` : null };
}
/** Around the play clock's two calls (family/play.ts): counts a tick the server took, and tells the page `counted`. Without that word the page sends
 *  nothing for these totals, so for every other game nothing is sent and nothing is kept. Never in the way of the game: whatever goes wrong here, nothing is counted. */
export const withPlays = (route: Route): Route => async (r, d) => {
  const res = await route(r, d); if (res.status !== 200) return res;
  try {
    const get = r.method === "GET", g = await counted(get ? r.query.game : r.body.game, d), p = g && (await player(r, g.hid, d)); if (!g || !p) return res;
    if (!get) await countPlays(r, g.name, p.who, d);
    const json = res.json as { game?: object }; return { ...res, json: { ...json, game: { ...json.game, counted: true } } };
  } catch { return res; }
};
async function countPlays(r: Req, name: string, who: string | null, d: FamilyDeps): Promise<void> {
  const s = store(), week = weekOf(d.now), k = keys(week, name), ops: Op[] = [], add = (f: string, n = 1) => ops.push(["hincrby", k.totals, f, n]);
  const person = async (key: string) => { if (who) ops.push(["pfadd", key, createHmac("sha256", await secretOf(week, s)).update(who).digest("hex").slice(0, 32)], ["expire", key, TTL]); };
  add("sec", Math.max(0, Math.min(60, Math.round(Number(r.body.seconds) || 0))));
  if (r.body.first === true) { add("times"); await person(k.people); }
  if (MARKS.includes(r.body.after as 1)) add(`m${r.body.after}`);
  if (r.body.round === true) {
    const how = (r.body.how ?? {}) as { won?: unknown; at?: unknown }, at = stage(how.at);
    if (typeof how.won === "boolean") { add(how.won ? "won" : "lost"); if (!how.won && at) await person(k.lost(at)); }
  }
  ops.push(["expire", k.totals, TTL]); await s.write(ops);
}

export interface Plays { /** About how many times, in the weeks that can be shown. */ times: number; minutes: number; /** Of ten who start, how many still play after 1, 3 and 10 minutes. */ after: [number, number, number]; /** Of ten rounds; null when the game does not say who won. */ won: number | null; /** Where most of those who lose, lose. */ lost: number | null }
const about = (n: number) => (n < 20 ? Math.round(n / 5) * 5 : Math.round(n / 10) * 10), ofTen = (n: number, all: number) => (all ? Math.max(0, Math.min(10, Math.round((n / all) * 10))) : 0);
/** Null: not enough people yet. Then nothing else is said, also not how many there were. */
export async function playsOf(name: string, nowMs: number): Promise<Plays | null> {
  const s = store(), sum: Record<string, number> = {}, lost = new Map<number, number>();
  await Promise.all(Array.from({ length: WEEKS }, async (_, i) => {
    const k = keys(weekOf(nowMs - i * WEEK), name); if ((await s.pfcount(k.people)) < ENOUGH) return;
    const week = await s.hgetall(k.totals); for (const [f, n] of Object.entries(week)) sum[f] = (sum[f] ?? 0) + (Number(n) || 0);
    if (Number(week.lost) >= ENOUGH) await Promise.all(Array.from({ length: STAGES }, async (_x, j) => { const n = await s.pfcount(k.lost(j + 1)); if (n >= ENOUGH) lost.set(j + 1, (lost.get(j + 1) ?? 0) + n); }));
  }));
  if (!sum.times) return null;
  const rounds = (sum.won ?? 0) + (sum.lost ?? 0), n = (f: string) => sum[f] ?? 0;
  return { times: Math.max(5, about(n("times"))), minutes: Math.max(1, Math.round(n("sec") / 60 / n("times"))), after: MARKS.map((m) => ofTen(n(`m${m}`), n("times"))) as Plays["after"], won: rounds >= 10 ? ofTen(n("won"), rounds) : null, lost: [...lost].sort((a, b) => b[1] - a[1] || a[0] - b[0])[0]?.[0] ?? null };
}
/** The game is deleted. */
export async function dropPlays(name: string, nowMs: number): Promise<void> {
  await store().del(...Array.from({ length: Math.ceil(TTL / 7 / 86400) + 1 }, (_, i) => keys(weekOf(nowMs - i * WEEK), name)).flatMap((k) => [k.totals, k.people, ...Array.from({ length: STAGES }, (_, j) => k.lost(j + 1))]));
}
