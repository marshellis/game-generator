// What the server says about a game while it is played: is it stopped, and which release is live. One small record, read on every tick of the
// play clock, so that stopping a game reaches every open page within seconds and without a deploy. Written by /api/admin/games only.
import { shownTo, upTo } from "./ages";
import type { FamilyDeps } from "./family/accounts";
import type { KV } from "./family/kv";
import type { Req, Route } from "./family/router";
import merged from "../data/studio-merged.json";
import { madeName, playedAs } from "./studio/games";

/** From the games' game.json files and the releases in this deployment (vite.shared.mjs). `releases`: newest first; none for a game that is not isolated. */
declare const __ARCADE_LIVE__: LiveGame[];
export type LiveGame = { slug: string; bundle: string; releases: string[]; minAge?: number };
export const GAMES: LiveGame[] = __ARCADE_LIVE__;

export interface GameState {
  /** By slug or bundle: stopped since when (ms). A stopped bundle stops everything in it. */
  stopped: Record<string, number>;
  /** By bundle: the release to serve, when it is not the newest. */
  live: Record<string, string>;
  /** By bundle: the version its family published from the studio. */
  ahead?: Ahead;
  /** By bundle: the family that made it, when it may change it in the studio. */
  ours?: Record<string, string>;
}
/** Games of ours whose newest version came from the studio and may not be in git yet (lib/studio/ours.ts). */
export type Ahead = Record<string, { id: string; release: string }>;
/** The newest release of a game: the studio's, until git has it (src/data/studio-merged.json says which one it took in). */
export const head = (bundle: string, inGit: string | undefined, ahead: Ahead = {}, taken: Record<string, string> = merged) => { const a = ahead[bundle]?.release; return a && a !== taken[bundle] ? a : inGit; };
const KEY = "games:state", EMPTY: GameState = { stopped: {}, live: {} }, FRESH_MS = 10_000;
let held: { at: number; state: GameState; kv: KV } | null = null;
export const forgetGameState = () => { held = null; };

/** At most ten seconds old. If the store cannot be read the games go on as they were: the clock itself stops working then, and says so. */
export async function gameState(kv: KV, now: number): Promise<GameState> {
  if (held && held.kv === kv && now - held.at < FRESH_MS && now >= held.at) return held.state;
  try { const [s, ahead, ours] = await Promise.all([kv.get<GameState>(KEY), kv.get<Ahead>("studio:ahead"), kv.get<Record<string, string>>("studio:ours")]); held = { at: now, kv, state: { ...EMPTY, ...s, ...(ahead && { ahead }), ...(ours && { ours }) } }; } catch { return held?.kv === kv ? held.state : EMPTY; }
  return held.state;
}
/** For the page around a game. `release` only when it is not the one the page was built with. */
export function answerFor(slug: unknown, s: GameState, games = GAMES): { stopped?: true; release?: string; /** Where it is, when that is not with the site's own releases. */ at?: string } | null {
  const g = games.find((x) => x.slug === slug);
  if (!g) return null;
  // Our own word (going back) is above the studio's.
  const live = s.live[g.bundle], newest = g.releases[0], studio = !live && newest ? head(g.bundle, newest, s.ahead) : newest;
  const at = studio !== newest && studio ? { release: studio, at: `/arcade/_g/p/${s.ahead![g.bundle]!.id}/${studio}` } : {};
  return { ...((s.stopped[g.slug] || s.stopped[g.bundle]) && { stopped: true as const }), ...(live && live !== g.releases[0] && g.releases.includes(live) && { release: live }), ...at };
}
/** Is this game for older players than the parent chose for this child? Only the page around a game names one; anything else is no game of ours. */
export function tooOld(slug: unknown, gamesUpTo: unknown, games = GAMES): boolean {
  const g = games.find((x) => x.slug === slug);
  return !!g && !shownTo(g.minAge, upTo(gamesUpTo));
}
/** The same two answers for a game from the studio (docs/studio.md): taken down is stopped, and a new version is another release. */
async function madeAnswer(name: unknown, kv: KV) { const v = await playedAs(name, kv); return v ? { release: v.release } : { stopped: true as const }; }
/** `tooOld`, also for a game from the studio. */
export async function tooOldFor(name: unknown, gamesUpTo: unknown, kv: KV): Promise<boolean> {
  const v = await playedAs(name, kv);
  return v ? !shownTo(v.minAge, upTo(gamesUpTo)) : tooOld(name, gamesUpTo);
}
/** Adds `game` to the answer of the play clock's two calls. */
export const withGame = (route: Route): Route => async (r: Req, d: FamilyDeps) => {
  const name = r.method === "GET" ? r.query.game : r.body.game, made = madeName(name);
  const [res, state] = await Promise.all([route(r, d), made ? null : gameState(d.kv, d.now)]), game = state ? answerFor(name, state) : await madeAnswer(name, d.kv);
  return game && res.status === 200 ? { ...res, json: { ...(res.json as object), game } } : res;
};

export type Change = { action?: unknown; game?: unknown; release?: unknown };
/** stop | start (a slug or a bundle), live (a bundle and one of its releases; "newest" goes back to normal). */
export async function changeGame(c: Change, kv: KV, now: number, games = GAMES): Promise<{ status: number; json: object }> {
  const no = (error: string) => ({ status: 400, json: { error } }), name = String(c.game ?? "");
  if (!games.some((g) => g.slug === name || g.bundle === name)) return no("no-such-game");
  const s: GameState = { ...EMPTY, ...(await kv.get<GameState>(KEY)) }, next: GameState = { stopped: { ...s.stopped }, live: { ...s.live } };
  if (c.action === "stop") next.stopped[name] = now;
  else if (c.action === "start") delete next.stopped[name];
  else if (c.action === "live") {
    const of = games.find((g) => g.bundle === name)?.releases ?? [];
    if (c.release === "newest" || c.release === of[0]) delete next.live[name];
    else if (typeof c.release === "string" && of.includes(c.release)) next.live[name] = c.release;
    else return no("no-such-release");
  } else return no("stop, start or live");
  await kv.set(KEY, next); forgetGameState();
  return { status: 200, json: next };
}
/** Every game's state, for whoever is about to change one. */
export const listGames = (s: GameState, games = GAMES) => games.map((g) => ({ ...g, stopped: !!(s.stopped[g.slug] || s.stopped[g.bundle]), live: g.releases.includes(s.live[g.bundle]) ? s.live[g.bundle] : (g.releases[0] ?? null) }));
