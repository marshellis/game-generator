import { Redis } from "@upstash/redis";
import type { Store, UserRecord, ScoreEntry } from "./types";
import { inMemory } from "../e2e";
import { memoryStore } from "./memory-store";
import { scoreDirection } from "./scores";

let redis: Redis | null = null;
function client(): Redis {
  // The Vercel "Upstash for Redis" integration injects KV_REST_API_URL/TOKEN;
  // a manual Upstash setup uses UPSTASH_REDIS_REST_URL/TOKEN. Accept either.
  // Lazy so the build never needs these vars (only request time does).
  if (!redis) {
    const url = process.env.KV_REST_API_URL ?? process.env.UPSTASH_REDIS_REST_URL;
    const token = process.env.KV_REST_API_TOKEN ?? process.env.UPSTASH_REDIS_REST_TOKEN;
    if (!url || !token) throw new Error("Missing Redis env (KV_REST_API_URL/TOKEN)");
    redis = new Redis({ url, token });
  }
  return redis;
}

let e2eStore: Store | null = null;
export function upstashStore(): Store {
  if (inMemory()) return (e2eStore ??= memoryStore()); // not the real site: see lib/e2e.ts
  // client() is called per-method (not once up front) so building the store is
  // free: routes that never touch Redis (e.g. an unauthenticated /api/me) don't
  // trigger Redis.fromEnv() and so return a clean 401 even if env is missing.
  return {
    async getUser(u) {
      return (await client().get<UserRecord>(`user:${u}`)) ?? null;
    },
    async createUser(u, rec) {
      const res = await client().set(`user:${u}`, rec, { nx: true });
      return res === "OK";
    },
    async getCompletions(u) {
      return (await client().hgetall<Record<string, unknown>>(`completions:${u}`)) ?? {};
    },
    async putCompletion(u, field, value) {
      await client().hset(`completions:${u}`, { [field]: value });
    },
    async bumpLockout(u, ttlSec) {
      const n = await client().incr(`lockout:${u}`);
      // Always (re)arm the TTL: a crash between incr and expire must never leave a permanent lockout.
      await client().expire(`lockout:${u}`, ttlSec);
      return n;
    },
    async getLockout(u) {
      return Number(await client().get(`lockout:${u}`)) || 0;
    },
    async unbumpLockout(u) {
      await client().decr(`lockout:${u}`);
    },
    async bumpScore(game, u, score) {
      const key = `leaderboard:${game}`;
      // Only ever improve an existing entry (gt: raise it; lt: lower it, for lowest-wins boards). Then read it back.
      await client().zadd(key, scoreDirection(game) === "lower" ? { lt: true } : { gt: true }, { score, member: u });
      return Number(await client().zscore(key, u)) || score;
    },
    async topScores(game, limit) {
      // rev (highest first; ascending for lowest-wins boards) + withScores → a flat [member, score, …] array.
      const flat = (await client().zrange(`leaderboard:${game}`, 0, limit - 1, {
        rev: scoreDirection(game) === "higher",
        withScores: true,
      })) as (string | number)[];
      const out: ScoreEntry[] = [];
      for (let i = 0; i < flat.length; i += 2) {
        out.push({ username: String(flat[i]), score: Number(flat[i + 1]) });
      }
      return out;
    },
    async userBest(game, u) {
      return Number(await client().zscore(`leaderboard:${game}`, u)) || 0;
    },
    async userRank(game, u) {
      // 0-based, null for a member that isn't on the board.
      const key = `leaderboard:${game}`;
      const i = scoreDirection(game) === "lower" ? await client().zrank(key, u) : await client().zrevrank(key, u);
      return i === null || i === undefined ? null : Number(i) + 1;
    },
    async playerCount(game) {
      return Number(await client().zcard(`leaderboard:${game}`)) || 0;
    },
    async madeBoards() {
      const out: string[] = []; let cursor: string | number = 0;
      do { const [next, batch] = (await client().scan(cursor, { match: "leaderboard:made-*", count: 500 })) as [string | number, string[]]; out.push(...batch); cursor = next; } while (String(cursor) !== "0");
      return [...new Set(out)].map((k) => k.slice("leaderboard:".length));
    },
    async dropBoard(game) { await client().del(`leaderboard:${game}`); },
    async removeScore(game, u) {
      await client().zrem(`leaderboard:${game}`, u);
    },
    async pairsWith(game, u) {
      const flat = (await client().zrange(`leaderboard:${game}`, 0, -1, { withScores: true })) as (string | number)[], out: ScoreEntry[] = [];
      for (let i = 0; i < flat.length; i += 2) if (String(flat[i]).split("&").includes(u)) out.push({ username: String(flat[i]), score: Number(flat[i + 1]) });
      return out;
    },
    async deleteUser(u) {
      await client().del(`user:${u}`, `completions:${u}`, `lockout:${u}`);
    },
  };
}
