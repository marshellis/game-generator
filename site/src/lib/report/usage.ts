// "Is anybody using it?" in numbers only. The one place that looks across accounts; nothing but totals leaves it.
import type { KV } from "../family/kv";
import type { Store } from "../profile/types";
import type { Day } from "../family/wallet";

export interface UsageCounts {
  households: number; family_profiles: number; standalone_accounts: number;
  /** Family profiles that spent play time or answered a question in the last 14 days. */
  family_profiles_active_14d: number;
  /** Standalone accounts' play is not recorded anywhere: this is only those that signed up or finished a puzzle in the last 14 days. */
  standalone_seen_14d: number;
  guests_active_3d: number;
}
export async function usageCounts(kv: KV, store: Store, nowMs: number): Promise<UsageCounts> {
  const since = nowMs - 14 * 86400_000, sinceDay = new Date(since).toISOString().slice(0, 10);
  const names = async (prefix: string) => (await kv.keys(prefix)).map((k) => k.slice(prefix.length));
  const [profiles, users, households] = await Promise.all([names("profile:"), names("user:"), names("hh:")]);
  const managed = new Set(profiles), alone = users.filter((u) => !managed.has(u));
  let active = 0, seen = 0;
  for (const u of profiles) {
    const days = (await kv.keys(`data:${u}:day:`)).filter((k) => k.slice(-10) >= sinceDay);
    const worked = await Promise.all(days.map(async (k) => { const d = await kv.get<Day>(k); return !!d && (d.spentSec > 0 || d.asked > 0); }));
    if (worked.some(Boolean)) active++;
  }
  for (const u of alone) {
    const [user, done] = await Promise.all([store.getUser(u), store.getCompletions(u)]);
    const last = Math.max(Number(user?.createdAt) || 0, ...Object.values(done ?? {}).map((c) => { const v = typeof c === "string" ? JSON.parse(c) : c; return Number((v as { ts?: number })?.ts) || 0; }));
    if (last >= since) seen++;
  }
  const guests = new Set((await names("guest:")).map((k) => k.split(":")[0]));
  return { households: households.length, family_profiles: profiles.length, standalone_accounts: alone.length, family_profiles_active_14d: active, standalone_seen_14d: seen, guests_active_3d: guests.size };
}
