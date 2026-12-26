import { createHash } from "node:crypto";
import type { ReportStore } from "./store";
// Who calls our own machine endpoints: QStash, from the company that already keeps our database. It knows three URLs and one token.
export const SCHEDULES = [
  { id: "marshellis-games-canopy-report", path: "/api/admin/canopy-report", cron: "*/5 * * * *" },
  { id: "marshellis-games-retention", path: "/api/admin/retention", cron: "23 9 * * *" },
  { id: "marshellis-games-purchases", path: "/api/admin/purchases", cron: "43 9 * * *" },
];
export async function ensureSchedule(env: Record<string, string | undefined> = process.env, doFetch: typeof fetch = fetch): Promise<string> {
  if (!env.QSTASH_TOKEN || !env.REPORT_TOKEN) return "not-configured";
  const base = (env.QSTASH_URL ?? "https://qstash.upstash.io").replace(/\/$/, "");
  for (const s of SCHEDULES) {
    const r = await doFetch(`${base}/v2/schedules/https://games.marshellis.com${s.path}`, {
      method: "POST", signal: AbortSignal.timeout(10_000),
      headers: {
        authorization: `Bearer ${env.QSTASH_TOKEN}`, "upstash-cron": s.cron, "upstash-schedule-id": s.id, "upstash-retries": "0", "upstash-method": "POST",
        "upstash-forward-authorization": `Bearer ${env.REPORT_TOKEN}`,
      },
    });
    if (!r.ok) return `refused-${r.status}`;
  }
  return "scheduled";
}
/** Registers the callers above when the list has changed since it was last registered, so a new one needs nobody to do it. Never throws. */
export async function keepSchedule(store: ReportStore, env: Record<string, string | undefined> = process.env, doFetch: typeof fetch = fetch): Promise<string | undefined> {
  try {
    const version = createHash("sha256").update(JSON.stringify(SCHEDULES)).digest("hex").slice(0, 16);
    if ((await store.get("rep:schedules")) === version) return undefined;
    const done = await ensureSchedule(env, doFetch);
    if (done === "scheduled") await store.set("rep:schedules", version);
    return done;
  } catch { return "failed"; }   // tried again five minutes later
}
