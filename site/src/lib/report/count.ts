// Weekly counts per area of the product. "People" are told apart without keeping who: a keyed hash of the account or guest id goes
// into a HyperLogLog, and the key is made fresh each week and destroyed as soon as the week is added up.
import { createHmac, randomBytes } from "node:crypto";
import { AREA_KEYS } from "./areas";
import { log } from "./log";
import type { Op, ReportStore } from "./store";

export type Metric = "requests" | "actions" | "errors" | "views";
const TTL = 21 * 86400;
/** The Monday (UTC) of the week a moment is in, YYYY-MM-DD. */
export function weekOf(nowMs: number): string {
  const d = new Date(nowMs);
  return new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate() - ((d.getUTCDay() + 6) % 7))).toISOString().slice(0, 10);
}
export const weekKeys = (week: string) => ({
  counts: `rep:w:${week}`, secret: `rep:k:${week}`, final: `rep:final:${week}`,
  people: (area: string) => `rep:p:${week}:${area}`, visits: (area: string) => `rep:v:${week}:${area}`,
});

// Per instance: what this process has already written, so a player's hundredth tick costs one command, not five.
let secrets = new Map<string, string>(), seen = new Set<string>();
export function forgetCaches(): void { secrets = new Map(); seen = new Set(); }

/** This week's key for telling people apart without keeping who. Gone when the week is over. */
export async function secretOf(week: string, store: ReportStore): Promise<string> {
  const have = secrets.get(week);
  if (have) return have;
  const { secret } = weekKeys(week);
  await store.set(secret, randomBytes(32).toString("hex") + "k", { nx: true, ttlSec: TTL }); // the letter keeps Redis clients from reading a number
  const got = (await store.get(secret)) ?? "";
  secrets = new Map([[week, got]]); // last week's key does not linger here either
  return got;
}

export interface Seen { area: string | null; metrics: Metric[]; /** An account or guest id. Hashed here, never stored. */ who?: string | null }

export async function count(x: Seen, nowMs: number, store: ReportStore): Promise<void> {
  const week = weekOf(nowMs), k = weekKeys(week), ops: Op[] = [];
  if (!seen.has(week)) { seen = new Set([week]); await store.set("rep:start", new Date(nowMs).toISOString(), { nx: true }); }
  for (const m of x.metrics) ops.push(["hincrby", k.counts, `${x.area ?? "unmapped"}|${m}`, 1]);
  if (!seen.has("ttl")) { seen.add("ttl"); ops.push(["expire", k.counts, TTL]); }
  if (x.area && x.who) {
    const secret = await secretOf(week, store);
    const mac = (s: string) => createHmac("sha256", secret).update(s).digest("hex").slice(0, 32);
    for (const [key, member] of [[k.people(x.area), mac(x.who)], [k.visits(x.area), mac(`${x.who}|${new Date(nowMs).toISOString().slice(0, 10)}`)]]) {
      if (secret && !seen.has(key + member)) { seen.add(key + member); ops.push(["pfadd", key, member], ["expire", key, TTL]); }
    }
  }
  await store.write(ops);
}

// ---- per game: how often it was opened, how often somebody was still there after three minutes, and how often it tried something its
// game.json does not allow. Three numbers a week and nothing about who.
// They go to canopy as the `items` of the arcade area, and GET /api/admin/counts answers them too.
/** The games there are: the slugs in every game.json, put in at build time (vite.shared.mjs). */
declare const __ARCADE_SLUGS__: string[];
export const GAME_SLUGS: readonly string[] = __ARCADE_SLUGS__;
/** The week in which counting games began (25 December 2026, 17:46 UTC). Before it nothing is known, which is not zero. */
export const GAMES_SINCE = "2026-12-21";
export type Play = "opened" | "stayed" | "blocked";
const GAMES_TTL = 26 * 7 * 86400, gamesKey = (week: string) => `rep:g:${week}`;
export async function countPlay(slug: string, what: Play, nowMs: number, store: ReportStore): Promise<void> {
  const k = gamesKey(weekOf(nowMs));
  await store.write([["hincrby", k, `${slug}|${what}`, 1], ["expire", k, GAMES_TTL]]);
}
async function gamesOf(week: string, store: ReportStore): Promise<Record<string, Record<Play, number>>> {
  const games: Record<string, Record<Play, number>> = {};
  for (const [f, v] of Object.entries(await store.hgetall(gamesKey(week)))) {
    const [slug, what] = f.split("|"); (games[slug] ??= { opened: 0, stayed: 0, blocked: 0 })[what as Play] = Number(v) || 0;
  }
  return games;
}
export type GameWeek = { week: string; games: Record<string, Record<Play, number>> };
/** The last `weeks` weeks, this one first. Only games that were opened are in it. */
export async function gameCounts(weeks: number, nowMs: number, store: ReportStore): Promise<GameWeek[]> {
  return Promise.all(Array.from({ length: weeks }, async (_, i) => {
    const week = weekOf(nowMs - i * 7 * 86400_000);
    return { week, games: await gamesOf(week, store) };
  }));
}

export type Item = { key: string } & Record<Play, number>;
/** canopy's own rule for an item's key, and the most it takes in one area. One item outside them and it refuses the whole report. */
export const itemKeyFits = (key: string) => key.length <= 64 && /^[a-z][a-z0-9]*(-[a-z0-9]+)*$/.test(key) && key.replace(/[^0-9]/g, "").length <= 4;
const MOST_ITEMS = 200;
/** Every game there is with its zeros, and one taken away since if it was played that week. Undefined for a week nobody counted: not reported, never zero. */
export async function gameItems(week: string, store: ReportStore, slugs: readonly string[] = GAME_SLUGS): Promise<Item[] | undefined> {
  if (week < GAMES_SINCE) return undefined;
  const played = await gamesOf(week, store), items: Item[] = [];
  for (const key of new Set([...slugs, ...Object.keys(played)])) {
    if (itemKeyFits(key) && items.length < MOST_ITEMS) items.push({ key, ...(played[key] ?? { opened: 0, stayed: 0, blocked: 0 }) });
    else log({ event: "report", level: "warning", error: "item-left-out", game: key });
  }
  return items;
}

export const DEFINITIONS = {
  requests: { version: 1, means: "Calls to the site's own API from a person's browser. Our own test robots and health probes are left out." },
  actions: { version: 2, means: "Calls that changed something and worked (answered a question, saved a score, changed a setting); the play clock's ticks are not counted. For Sharing: challenge links shared." },
  people: { version: 1, means: "Different accounts and guest browsers. A guest who clears cookies is counted again; a first visit with no cookie yet is not counted." },
  sessions: { version: 1, means: "Days on which one account or guest used the area, added up over the week." },
  errors: { version: 1, means: "Calls that failed on our side (5xx), and for Arcade games also games that crashed in the browser." },
  views: { version: 2, means: "Pages opened. For Sharing: challenge links opened." },
};

export interface WeekReport { areas: { key: string; metrics: Record<string, number>; by_actor: { person: Record<string, number> }; items?: Item[] }[]; unmapped: number }
/** Every area, zeros included: canopy replaces the whole week each time. */
export async function addUp(week: string, store: ReportStore): Promise<WeekReport> {
  const k = weekKeys(week), [counts, items] = await Promise.all([store.hgetall(k.counts), gameItems(week, store)]);
  const n = (area: string, m: string) => Number(counts[`${area}|${m}`]) || 0;
  const areas = await Promise.all(AREA_KEYS.map(async (key) => {
    const [people, sessions] = await Promise.all([store.pfcount(k.people(key)), store.pfcount(k.visits(key))]);
    const metrics = { requests: n(key, "requests"), actions: n(key, "actions"), people, sessions, errors: n(key, "errors"), views: n(key, "views") };
    return { key, metrics, by_actor: { person: { ...metrics } }, ...(key === "arcade" && items ? { items } : {}) }; // robots are not counted, so all of it is people
  }));
  return { areas, unmapped: n("unmapped", "requests") };
}
/** Add a finished week up once, then destroy its key and its people counters: only the totals are left. */
export async function closeWeek(week: string, store: ReportStore): Promise<WeekReport> {
  const k = weekKeys(week), have = await store.get(k.final);
  const report = have ? (JSON.parse(have) as WeekReport) : await addUp(week, store);
  if (!have) await store.set(k.final, JSON.stringify(report), { ttlSec: TTL });
  await store.del(k.secret, k.counts, ...AREA_KEYS.flatMap((a) => [k.people(a), k.visits(a)]));
  return report;
}
