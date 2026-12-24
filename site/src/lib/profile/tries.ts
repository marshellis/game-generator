// The one lockout behind every PIN and password check.
//
// A try is counted BEFORE the secret is looked at and given back if it was right. Counting afterwards would let
// requests sent at the same moment all read the same old count. `add` must therefore be atomic (Redis INCR).
export const MAX_TRIES = 8;
export const TRIES_TTL_SEC = 15 * 60;

export interface Tries { max: number; get(): Promise<number>; add(): Promise<number>; giveBack(): Promise<unknown> }

/** Run `check` if every counter has a try left. A locked counter is not touched, so waiting always ends the lock. */
export async function limited(counters: Tries[], check: () => boolean): Promise<"ok" | "wrong" | "locked"> {
  const used = await Promise.all(counters.map((c) => c.get()));
  if (used.some((n, i) => n >= counters[i].max)) return "locked";
  const giveBack = () => Promise.all(counters.map((c) => c.giveBack()));
  const now = await Promise.all(counters.map((c) => c.add()));
  if (now.some((n, i) => n > counters[i].max)) { await giveBack(); return "locked"; }
  if (!check()) return "wrong";
  await giveBack();
  return "ok";
}
