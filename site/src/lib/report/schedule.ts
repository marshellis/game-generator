// Who calls the report every five minutes: QStash, from the company that already keeps our database. It knows one URL and one token.
const ID = "marshellis-games-canopy-report", TARGET = "https://games.marshellis.com/api/admin/canopy-report";
export async function ensureSchedule(env: Record<string, string | undefined> = process.env, doFetch: typeof fetch = fetch): Promise<string> {
  if (!env.QSTASH_TOKEN || !env.REPORT_TOKEN) return "not-configured";
  const base = (env.QSTASH_URL ?? "https://qstash.upstash.io").replace(/\/$/, "");
  const r = await doFetch(`${base}/v2/schedules/${TARGET}`, {
    method: "POST", signal: AbortSignal.timeout(10_000),
    headers: {
      authorization: `Bearer ${env.QSTASH_TOKEN}`, "upstash-cron": "*/5 * * * *", "upstash-schedule-id": ID, "upstash-retries": "0", "upstash-method": "POST",
      "upstash-forward-authorization": `Bearer ${env.REPORT_TOKEN}`,
    },
  });
  return r.ok ? "scheduled" : `refused-${r.status}`;
}
