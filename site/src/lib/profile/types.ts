import type { KV } from "../family/kv";

export interface UserRecord {
  pinHash: string;
  createdAt: number; // epoch ms
  avatar?: string; // allowlisted emoji (see avatars.ts); absent on pre-avatar records
  avatarColor?: string; // allowlisted hex
  /** Made without a grown-up since 2026-12-25: the same daily play time as a guest (play.ts). Older accounts do not have it. */
  limited?: true;
}

export interface Completion {
  game: string;
  puzzleId: string;
  grade: string;
  ts: number; // epoch ms
}

/** The value stored per completion hash field. */
export interface CompletionValue {
  grade: string;
  ts: number; // epoch ms
}

/** One row of a game's leaderboard. */
export interface ScoreEntry {
  username: string;
  score: number;
}

export interface Store {
  getUser(username: string): Promise<UserRecord | null>;
  /** Atomic create. Returns false if the username already exists. */
  createUser(username: string, rec: UserRecord): Promise<boolean>;
  /**
   * Completions hash: field "game:puzzleId" -> CompletionValue. Stored as an
   * object (the @upstash/redis client (de)serializes JSON automatically, the
   * same way user records are stored/read).
   */
  getCompletions(username: string): Promise<Record<string, unknown>>;
  putCompletion(username: string, field: string, value: CompletionValue): Promise<void>;
  /** Increment the lockout counter, setting TTL on first hit. Returns new count. */
  bumpLockout(username: string, ttlSec: number): Promise<number>;
  getLockout(username: string): Promise<number>;
  /** Take one back off the lockout counter: the try was right (see tries.ts). */
  unbumpLockout(username: string): Promise<void>;
  /**
   * Leaderboard sorted set per game ("leaderboard:<game>"): member=username,
   * score=best. Raises the player's entry to max(existing, score) (min for the
   * lowest-wins boards in scores.ts LOWER_IS_BETTER) and returns the resulting best.
   */
  bumpScore(game: string, username: string, score: number): Promise<number>;
  /** Boards of games made in the studio that hold a score, and throwing one away with its game. */
  madeBoards?(): Promise<string[]>;
  dropBoard?(game: string): Promise<void>;
  /** Top N rows for a game, best first (highest, or lowest on a LOWER_IS_BETTER board). */
  topScores(game: string, limit: number): Promise<ScoreEntry[]>;
  /** A single player's best for a game (0 if none recorded). */
  userBest(game: string, username: string): Promise<number>;
  /**
   * A player's 1-based standing on a game's board (1 = top), or null when they
   * have no entry at all — which is how the trophy case tells "never played"
   * apart from "played and scored 0".
   */
  userRank(game: string, username: string): Promise<number | null>;
  /** How many players hold an entry on a game's board. */
  playerCount(game: string): Promise<number>;
  /** Remove a player's leaderboard entry for a game (their own record only). */
  removeScore(game: string, username: string): Promise<void>;
  /** A team board's rows this player is part of. Optional for fakes. */
  pairsWith?(game: string, username: string): Promise<ScoreEntry[]>;
  /** Delete the account record, completions and lockout (parent deleting a child profile). Optional for fakes. */
  deleteUser?(username: string): Promise<void>;
}

export type Cookie = { value: string; maxAgeSec: number } | { clear: true };

export interface HandlerResult {
  status: number;
  json?: unknown;
  cookie?: Cookie;
}

export interface Deps {
  store: Store;
  /** Family records: whose scores may be public, and the limits per place. The routes always give it. */
  kv?: KV;
  /** Where the request came from, as a daily fingerprint (place.ts). */
  place?: string;
  /** Tests only: a typed nickname makes an account under the old rules, any PIN and no limit. A picked one follows the live rules. Never set on the live site (route-helpers.ts). */
  anyName?: boolean;
  /** Tests only: accounts without a grown-up may still be made, so that the ones that exist stay tested. The live site makes none (docs/decisions.md, 2026-12-27). */
  alone?: boolean;
  secret: string;
  now: number; // epoch ms
}
