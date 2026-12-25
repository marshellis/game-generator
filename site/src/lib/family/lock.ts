import type { FamilyDeps } from "./accounts";

/**
 * Serialise read-modify-write on one child's data. The KV has no compare-and-set, so without this two requests
 * in flight (a game that fires answers/ticks in parallel) both read the same day and the last writer wins:
 * earned time silently vanishes. A short-lived `nx` key is the lock; it expires on its own if a request dies.
 */
export async function locked<T>(key: string, d: FamilyDeps, fn: () => Promise<T>): Promise<T> {
  for (let attempt = 0; attempt < 100; attempt++) {
    if (await d.kv.set(key, 1, { nx: true, ttlSec: 10 })) {
      try { return await fn(); } finally { await d.kv.del(key); }
    }
    await new Promise((r) => setTimeout(r, 5 + Math.floor(Math.random() * 15)));
  }
  return fn(); // never wedge a child's session on a stuck lock; the lock TTL bounds the damage window
}
