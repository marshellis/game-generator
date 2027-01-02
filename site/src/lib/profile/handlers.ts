import type { Deps, HandlerResult, Store } from "./types";
import { upTo } from "../ages";
import type { ProfileRecord } from "../family/types";
import { hasAccess } from "../studio/access";
import games from "../../data/games.json";
import siteGames from "../../data/site-games";
import { normalizeUsername, validateUsername, validatePin, hashPin, verifyPin } from "./auth";
import { signSession, verifySession, SESSION_MAX_AGE_SEC } from "./session";
import { limited, MAX_TRIES, TRIES_TTL_SEC, type Tries } from "./tries";
import { parseCompletions, groupByGame, completionField } from "./completions";
import { sanitizeAvatar, sanitizeColor } from "./avatars";
import { isNewPin, isNickname } from "./nicknames";
import { placeTries, newFromPlace } from "./place";
import { dropPrivateBest, keepPrivateBest, privateBests, scoresArePublic } from "./records";
import { madeBoardOpen, shelf } from "../studio/games";
import { MADE_BOARD, SCORE_GAMES, scoreGameAllowed, coopScoreGameAllowed, canonicalPair, validateScore, validateScoreFor, beats, clampLimit } from "./scores";

// Derived from the generator registry (see generator/src/manifest.ts) so a new game can't be forgotten here.
const KNOWN_GAMES = new Set<string>([...games, ...siteGames].map((g) => g.id));

/** A board of ours, or of a game from the studio that is on the site now. */
const boardOpen = async (game: string, deps: Deps) => scoreGameAllowed(game) || (!!deps.kv && MADE_BOARD.test(game) && (await madeBoardOpen(game, deps.kv)));

export function sessionCookie(username: string, deps: Deps) {
  const nowSec = Math.floor(deps.now / 1000);
  return { value: signSession(username, deps.secret, nowSec), maxAgeSec: SESSION_MAX_AGE_SEC };
}

export function authed(token: string | undefined, deps: Deps): string | null {
  const s = verifySession(token, deps.secret, Math.floor(deps.now / 1000));
  return s?.username ?? null;
}

export async function signup(
  input: { username?: string; pin?: string; avatar?: string; avatarColor?: string },
  deps: Deps,
): Promise<HandlerResult> {
  if (!deps.alone) return { status: 403, json: { error: "ask-a-grown-up" } }; // a child gets an account from their grown-up, on /family
  const username = normalizeUsername(String(input.username ?? ""));
  const pin = String(input.pin ?? "").trim();
  if (!validateUsername(username) || !validatePin(pin)) return { status: 400, json: { error: "invalid" } };
  // An account without a grown-up made since 2026-12-25 holds nothing that says who the child is: a picked nickname, a picture, a six-number PIN.
  const live = !deps.anyName || isNickname(username);
  if (live && !isNickname(username)) return { status: 400, json: { error: "pick-a-nickname" } };
  if (live && !isNewPin(pin)) return { status: 400, json: { error: "pin-six" } };
  const avatar = sanitizeAvatar(input.avatar);
  const avatarColor = sanitizeColor(input.avatarColor);
  const created = await newFromPlace(deps.place, deps.kv, async () => {
    const made = await deps.store.createUser(username, { pinHash: hashPin(pin), createdAt: deps.now, avatar, avatarColor, ...(live ? { limited: true as const } : {}) });
    return { made, result: made };
  });
  if (created === "too-many") return { status: 429, json: { error: "too-many-new" } };
  if (!created) return { status: 409, json: { error: "taken" } };
  return { status: 201, json: { username, avatar, avatarColor }, cookie: sessionCookie(username, deps) };
}

/** Tries left on an account's own PIN. Login and a parent's claim both use this one, so they share a count. */
export const pinTries = (username: string, store: Store): Tries => ({
  max: MAX_TRIES,
  get: () => store.getLockout(username),
  add: () => store.bumpLockout(username, TRIES_TTL_SEC),
  giveBack: () => store.unbumpLockout(username),
});

export async function login(input: { username?: string; pin?: string }, deps: Deps): Promise<HandlerResult> {
  const username = normalizeUsername(String(input.username ?? ""));
  const pin = String(input.pin ?? "").trim();
  if (!validateUsername(username) || !validatePin(pin)) return { status: 400, json: { error: "invalid" } };
  const user = await deps.store.getUser(username);
  const tried = await limited([pinTries(username, deps.store), ...placeTries(deps.place, deps.kv)], () => !!user && verifyPin(pin, user.pinHash));
  if (tried === "locked") return { status: 429, json: { error: "locked" } };
  if (!user || tried === "wrong") return { status: 401, json: { error: "bad-credentials" } };
  return {
    status: 200,
    json: { username, avatar: sanitizeAvatar(user.avatar), avatarColor: sanitizeColor(user.avatarColor) },
    cookie: sessionCookie(username, deps),
  };
}

export function logout(): HandlerResult {
  return { status: 204, cookie: { clear: true } };
}

export async function me(token: string | undefined, deps: Deps): Promise<HandlerResult> {
  const username = authed(token, deps);
  if (!username) return { status: 401, json: { error: "unauthenticated" } };
  const user = await deps.store.getUser(username);
  // A deleted account (a parent removed the profile) must not keep looking signed in.
  if (!user) return { status: 401, json: { error: "unauthenticated" }, cookie: { clear: true } };
  const family = await deps.kv?.get<ProfileRecord>(`profile:${username}`);
  return { status: 200, json: { username, avatar: sanitizeAvatar(user?.avatar), avatarColor: sanitizeColor(user?.avatarColor), ...(family && { gamesUpTo: upTo(family.settings?.gamesUpTo) }), ...(family?.pinHash && { pin: true }), ...(family && (await hasAccess(deps.kv!, family.householdId)) && { studio: true }) } };
}

export async function listCompletions(token: string | undefined, deps: Deps): Promise<HandlerResult> {
  const username = authed(token, deps);
  if (!username) return { status: 401, json: { error: "unauthenticated" } };
  const completions = parseCompletions(await deps.store.getCompletions(username));
  return { status: 200, json: { completions, groups: groupByGame(completions), total: completions.length } };
}

// Writes also need the account to exist: a device still signed in to a deleted account must not bring any of it back.
export async function recordCompletion(
  token: string | undefined,
  input: { game?: string; puzzleId?: string; grade?: string },
  deps: Deps,
): Promise<HandlerResult> {
  const username = authed(token, deps);
  if (!username || !(await deps.store.getUser(username))) return { status: 401, json: { error: "unauthenticated" } };
  const game = String(input.game ?? "");
  const puzzleId = String(input.puzzleId ?? "");
  const grade = String(input.grade ?? "");
  if (!KNOWN_GAMES.has(game) || !puzzleId) return { status: 400, json: { error: "invalid" } };
  // Doing one again keeps the day it was first finished, or that day would be taken out of the days they played.
  const field = completionField(game, puzzleId), was = parseCompletions({ [field]: (await deps.store.getCompletions(username))[field] })[0];
  await deps.store.putCompletion(username, field, { grade, ts: was?.ts ?? deps.now });
  return { status: 200, json: { ok: true } };
}

export async function submitScore(
  token: string | undefined,
  input: { game?: string; score?: unknown },
  deps: Deps,
): Promise<HandlerResult> {
  const username = authed(token, deps);
  if (!username || !(await deps.store.getUser(username))) return { status: 401, json: { error: "unauthenticated" } };
  const game = String(input.game ?? "");
  if (!(await boardOpen(game, deps)) || !validateScoreFor(game, input.score)) {
    return { status: 400, json: { error: "invalid" } };
  }
  if (deps.kv && !(await scoresArePublic(username, deps.kv))) {
    const own = await keepPrivateBest(game, username, input.score, deps.kv);
    return { status: 200, json: { game, score: input.score, ...own, private: true } };
  }
  const prev = await deps.store.userBest(game, username);
  const best = await deps.store.bumpScore(game, username, input.score);
  // prev 0 = no entry yet, so the first score on a lowest-wins board always counts as an improvement.
  return { status: 200, json: { game, score: input.score, best, improved: prev === 0 ? input.score > 0 : beats(game, input.score, prev) } };
}

/**
 * Delete the caller's OWN leaderboard entry for a game. Auth-scoped to the
 * session user, so nobody can wipe anyone else's record server-side — in
 * Glass Bridge the wheel of misfortune makes the LOSER's client call this.
 */
export async function deleteScore(
  token: string | undefined,
  input: { game?: string },
  deps: Deps,
): Promise<HandlerResult> {
  const username = authed(token, deps);
  if (!username) return { status: 401, json: { error: "unauthenticated" } };
  const game = String(input.game ?? "");
  if (!(await boardOpen(game, deps))) return { status: 400, json: { error: "invalid" } };
  await deps.store.removeScore(game, username);
  if (deps.kv) await dropPrivateBest(game, username, deps.kv);
  return { status: 200, json: { ok: true, game } };
}

/**
 * Co-op leaderboard: a score belongs to the *pair* (caller + partner), stored
 * under one canonical member so ("alice","bob") and ("bob","alice") share a row.
 * Both players post the same pair + score independently; the highest is kept.
 * The partner must be a real existing user, which bounds the pair key space.
 */
export async function submitPairScore(
  token: string | undefined,
  input: { game?: string; score?: unknown; partner?: string },
  deps: Deps,
): Promise<HandlerResult> {
  const username = authed(token, deps);
  if (!username || !(await deps.store.getUser(username))) return { status: 401, json: { error: "unauthenticated" } };
  const game = String(input.game ?? "");
  if (!coopScoreGameAllowed(game) || !validateScore(input.score)) {
    return { status: 400, json: { error: "invalid" } };
  }
  const partner = normalizeUsername(String(input.partner ?? ""));
  if (!validateUsername(partner) || partner === username) return { status: 400, json: { error: "invalid-partner" } };
  if (!(await deps.store.getUser(partner))) return { status: 400, json: { error: "no-partner" } };
  const pair = canonicalPair(username, partner);
  // A team score names both players, so both must be allowed on a board.
  if (deps.kv && !(await Promise.all([username, partner].map((u) => scoresArePublic(u, deps.kv!)))).every(Boolean)) {
    return { status: 200, json: { game, pair, score: input.score, best: input.score, improved: false, private: true } };
  }
  const prev = await deps.store.userBest(game, pair);
  const best = await deps.store.bumpScore(game, pair, input.score);
  return { status: 200, json: { game, pair, score: input.score, best, improved: input.score > prev } };
}

/** One arcade board the caller has an entry on. */
export interface TrophyRow {
  game: string;
  score: number;
  /** 1-based standing on the board. */
  rank: number;
  /** How many players are on this board. */
  total: number;
  /** True when nobody has beaten this score — ties share the crown. */
  first: boolean;
  /** Who to beat. Null when the caller is already first. */
  leader: { username: string; score: number } | null;
  /** For a game from the studio, which the page does not know. */
  title?: string; emoji?: string; url?: string;
  /** Not on any leaderboard: only the player and their parent see it. */
  private?: true;
}

/**
 * The caller's trophy case: every arcade board they hold a score on, with the
 * ones they lead flagged. Powers the 🏆 button on /arcade.
 *
 * Only boards with an entry are returned — `userRank` (not `userBest`) decides
 * that, so a legitimate score of 0 still counts as "played". A tie for the top
 * score counts as first place for everyone tied, and their reported rank is 1:
 * Redis breaks score ties by member name, and telling a co-champion they're
 * "2nd" would be the more misleading of the two answers.
 */
export async function myTrophies(token: string | undefined, deps: Deps): Promise<HandlerResult> {
  const username = authed(token, deps);
  if (!username) return { status: 401, json: { error: "unauthenticated" } };

  const made = new Map((deps.kv ? await shelf(deps.kv) : []).flatMap((g) => (g.boards ?? []).map((b) => [b.is, { title: b.title ? `${g.title}: ${b.title}` : g.title, emoji: g.emoji, url: `/made/${g.id}` }] as const)));
  const rows = await Promise.all(
    [...SCORE_GAMES, ...made.keys()].map(async (game): Promise<TrophyRow | null> => {
      const rank = await deps.store.userRank(game, username);
      if (rank === null) return null;
      const [score, total, top] = await Promise.all([
        deps.store.userBest(game, username),
        deps.store.playerCount(game),
        deps.store.topScores(game, 1),
      ]);
      const best = top[0];
      const first = !best || !beats(game, best.score, score);
      return { game, score, rank: first ? 1 : rank, total, first, leader: first ? null : best, ...made.get(game) };
    }),
  );

  // Scores kept off the boards: the player still sees their own best, against nobody.
  if (deps.kv) for (const [game, score] of Object.entries(await privateBests(username, deps.kv))) if (SCORE_GAMES.has(game) || made.has(game)) rows.push({ ...made.get(game), game, score, rank: 1, total: 1, first: false, leader: null, private: true });

  // Trophies first, then the near-misses by how close they are to the top.
  const games = (rows.filter(Boolean) as TrophyRow[]).sort(
    (a, b) => Number(b.first) - Number(a.first) || a.rank - b.rank || a.game.localeCompare(b.game),
  );
  return { status: 200, json: { username, games, firsts: games.filter((g) => g.first).length } };
}

/** Public — no auth. Anyone can read a game's leaderboard. */
export async function leaderboard(
  input: { game?: string; limit?: unknown },
  deps: Deps,
): Promise<HandlerResult> {
  const game = String(input.game ?? "");
  if (!(await boardOpen(game, deps)) && !coopScoreGameAllowed(game)) return { status: 400, json: { error: "invalid" } };
  const rows = await deps.store.topScores(game, clampLimit(input.limit));
  const top = rows.map((row, i) => ({ rank: i + 1, ...row }));
  return { status: 200, json: { game, top } };
}
