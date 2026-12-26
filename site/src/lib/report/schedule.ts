import { createHash } from "node:crypto";
import { log } from "./log";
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
/**
 * Registers the callers above when the list has changed, so a new one needs nobody to do it, and once a week anyway, so a lost one comes
 * back. Says in the log what came of it: a timer that is not there makes no sound. Never throws.
 */
export async function keepSchedule(store: ReportStore, env: Record<string, string | undefined> = process.env, doFetch: typeof fetch = fetch): Promise<string | undefined> {
  const said = (done: string) => { log({ event: "report", level: done === "scheduled" ? "info" : "warning", route: "/api/admin/canopy-report", error: `timers-${done}` }); return done; };
  try {
    const version = createHash("sha256").update(JSON.stringify(SCHEDULES)).digest("hex").slice(0, 16);
    if ((await store.get("rep:timers")) === version) return undefined;
    const done = await ensureSchedule(env, doFetch);
    if (done === "scheduled") await store.set("rep:timers", version, { ttlSec: 7 * 86400 });
    return said(done);
  } catch { return said("failed"); }   // tried again five minutes later
}
