// Everything kept about one player, in one place: is it public, hand it over, take it away. Used by the family page (a parent) and by
// the player's own profile page. A new kind of record about a player belongs here, or a download and a delete would miss it.
import type { KV } from "../family/kv";
import type { Store } from "./types";
import { COOP_SCORE_GAMES, SCORE_GAMES, beats } from "./scores";

export interface Held { kv: KV; store: Store }
const bestsKey = (u: string) => `data:${u}:bests`;
export type Bests = Record<string, number>;

/** May this player's nickname and scores be on a leaderboard? A family's child: only when the parent's switch is on. */
export async function scoresArePublic(u: string, kv: KV): Promise<boolean> {
  const p = await kv.get<{ settings?: { leaderboard?: boolean } }>(`profile:${u}`);
  return !p || p.settings?.leaderboard === true;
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
  for (const g of SCORE_GAMES) {
    if ((await d.store.userRank(g, u)) === null) continue;
    await keepPrivateBest(g, u, await d.store.userBest(g, u), d.kv);
    await d.store.removeScore(g, u);
  }
  await removePairs(u, d.store);
}
/** The switch went on: their own bests go up. */
export async function putOnBoards(u: string, d: Held): Promise<void> {
  for (const [g, score] of Object.entries(await privateBests(u, d.kv))) if (SCORE_GAMES.has(g)) await d.store.bumpScore(g, u, score);
  await d.kv.del(bestsKey(u));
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
  for (const g of SCORE_GAMES) if ((await d.store.userRank(g, u)) !== null) scores[g] = await d.store.userBest(g, u);
  if (user) out.account = { ...user, username: u, pinHash: user.pinHash ? "(set)" : undefined };
  return { ...out, completions, leaderboards: scores, teamScores: team };
}

/** Real deletion, not hiding: records, puzzles, every board, shared team scores, counters. The account goes last, so a failure can be run again. */
export async function deletePlayer(u: string, d: Held, games: Iterable<string> = SCORE_GAMES): Promise<void> {
  for (const g of games) await d.store.removeScore(g, u);
  await removePairs(u, d.store);
  for (const k of await d.kv.keys(`data:${u}:`)) await d.kv.del(k);
  for (const k of [`slock:${u}`, `profile:${u}`]) await d.kv.del(k);
  await d.store.deleteUser?.(u);
}
