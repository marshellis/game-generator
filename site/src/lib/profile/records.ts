// Everything kept about one player, in one place: is it public, hand it over, take it away. Used by the family page (a parent) and by
// the player's own profile page. A new kind of record about a player belongs here, or a download and a delete would miss it.
import type { KV } from "../family/kv";
import type { Store } from "./types";
import { madeBoardOpen } from "../studio/games";
import { COOP_SCORE_GAMES, MADE_BOARD, SCORE_GAMES, beats, canonicalPair } from "./scores";

export interface Held { kv: KV; store: Store }
/** Every board there is, those of games made in the studio too. */
const boards = async (store: Store): Promise<string[]> => [...SCORE_GAMES, ...((await store.madeBoards?.()) ?? [])];
const bestsKey = (u: string) => `data:${u}:bests`;
export type Bests = Record<string, number>;

/** May this player's nickname and scores be on a leaderboard? Only with a parent's yes: an account without a family is on none (docs/legal/ftc-check.md). */
export async function scoresArePublic(u: string, kv: KV): Promise<boolean> {
  const p = await kv.get<{ settings?: { leaderboard?: boolean } }>(`profile:${u}`);
  return p?.settings?.leaderboard === true;
}
/** Best scores that only the player and their parent can see. */
export const privateBests = async (u: string, kv: KV): Promise<Bests> => (await kv.get<Bests>(bestsKey(u))) ?? {};
export async function keepPrivateBest(game: string, u: string, score: number, kv: KV): Promise<{ best: number; improved: boolean }> {
  const all = await privateBests(u, kv), prev = all[game], improved = prev === undefined || beats(game, score, prev);
  if (improved) await kv.set(bestsKey(u), { ...all, [game]: score });
  return { best: improved ? score : prev, improved };
}
export async function dropPrivateBest(game: string, u: string, kv: KV): Promise<void> {
  const { [game]: gone, ...rest } = await privateBests(u, kv);
  if (gone !== undefined) await kv.set(bestsKey(u), rest);
}

/** The switch went off: scores leave every board now and wait in the player's own record. Shared team scores are removed. */
export async function takeOffBoards(u: string, d: Held): Promise<void> {
  for (const g of await boards(d.store)) {
    if ((await d.store.userRank(g, u)) === null) continue;
    await keepPrivateBest(g, u, await d.store.userBest(g, u), d.kv);
    await d.store.removeScore(g, u);
  }
  await removePairs(u, d.store);
}
/** Everybody on a board without a parent's yes leaves it: accounts from before 2026-12-27 that have no family were on them. Safe to run again. */
export async function onlyYesOnBoards(d: Held): Promise<number> {
  const gone = new Set<string>();
  for (const g of [...(await boards(d.store)), ...COOP_SCORE_GAMES]) for (const row of await d.store.topScores(g, 100_000)) for (const u of row.username.split("&")) {
    if (!gone.has(u) && !(await scoresArePublic(u, d.kv))) { await takeOffBoards(u, d); gone.add(u); }
  }
  return gone.size;
}
/** The switch went on: their own bests go up. */
export async function putOnBoards(u: string, d: Held): Promise<void> {
  const wait: Bests = {};   // a game from the studio that is off the site for now
  for (const [g, score] of Object.entries(await privateBests(u, d.kv))) if (SCORE_GAMES.has(g) || (await madeBoardOpen(g, d.kv))) await d.store.bumpScore(g, u, score); else if (MADE_BOARD.test(g)) wait[g] = score;
  if (Object.keys(wait).length) await d.kv.set(bestsKey(u), wait); else await d.kv.del(bestsKey(u));
}
async function pairs(u: string, store: Store) {
  const out: { game: string; member: string; score: number }[] = [];
  for (const game of COOP_SCORE_GAMES) for (const r of (await store.pairsWith?.(game, u)) ?? []) out.push({ game, member: r.username, score: r.score });
  return out;
}
async function removePairs(u: string, store: Store): Promise<void> {
  for (const p of await pairs(u, store)) await store.removeScore(p.game, p.member);
}

/** All of it as plain JSON. Never a PIN, not even its hash. */
export async function exportPlayer(u: string, d: Held): Promise<Record<string, unknown>> {
  const [user, keys, completions, team] = await Promise.all([d.store.getUser(u), d.kv.keys(`data:${u}:`), d.store.getCompletions(u), pairs(u, d.store)]);
  const out: Record<string, unknown> = {};
  for (const k of keys) out[k.slice(`data:${u}:`.length)] = await d.kv.get(k);
  const scores: Bests = {};
  for (const g of await boards(d.store)) if ((await d.store.userRank(g, u)) !== null) scores[g] = await d.store.userBest(g, u);
  if (user) out.account = { ...user, username: u, pinHash: user.pinHash ? "(set)" : undefined };
  return { ...out, completions, leaderboards: scores, teamScores: team };
}

/** Real deletion, not hiding: records, puzzles, every board, shared team scores, counters. The account goes last, so a failure can be run again. */
export async function deletePlayer(u: string, d: Held, games: Iterable<string> = SCORE_GAMES): Promise<void> {
  for (const g of new Set([...games, ...(await boards(d.store))])) await d.store.removeScore(g, u);
  await removePairs(u, d.store);
  for (const k of await d.kv.keys(`data:${u}:`)) await d.kv.del(k);
  for (const k of [`slock:${u}`, `seen:player:${u}`, `profile:${u}`]) await d.kv.del(k);
  await d.store.deleteUser?.(u);
}

/** How long each kind of record under `data:<name>:` lives, by the start of its name; anything else stays until the account goes. */
export const DATA_TTL: Record<string, number> = { "day:": 60 * 86400, "done:": 60 * 86400, quiz: 60 * 86400, "today:": 3 * 86400, "ans:": 3600, lock: 10 };
export const ttlOf = (part: string) => Object.entries(DATA_TTL).find(([p]) => part.startsWith(p))?.[1];

/** The same player under a new nickname, everywhere, and the old name gone. False when the new name is taken. */
export async function renamePlayer(from: string, to: string, d: Held): Promise<boolean> {
  const user = await d.store.getUser(from);
  if (!user || !(await d.store.createUser(to, user))) return false;
  for (const [field, v] of Object.entries(await d.store.getCompletions(from))) await d.store.putCompletion(to, field, v as never);
  for (const g of await boards(d.store)) if ((await d.store.userRank(g, from)) !== null) await d.store.bumpScore(g, to, await d.store.userBest(g, from));
  for (const p of await pairs(from, d.store)) await d.store.bumpScore(p.game, canonicalPair(...(p.member.split("&").map((m) => (m === from ? to : m)) as [string, string])), p.score);
  for (const k of await d.kv.keys(`data:${from}:`)) {
    const part = k.slice(`data:${from}:`.length);
    if (part !== "lock") await d.kv.set(`data:${to}:${part}`, await d.kv.get(k), { ttlSec: ttlOf(part) });
  }
  await deletePlayer(from, d);
  return true;
}
