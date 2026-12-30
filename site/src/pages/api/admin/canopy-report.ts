import type { APIRoute } from "astro";
import { upstashKV } from "../../../lib/family/kv";
import { version } from "../../../lib/host";
import { askMail } from "../../../lib/mail";
import { onlyYesOnBoards } from "../../../lib/profile/records";
import { upstashStore } from "../../../lib/profile/store";
import { answer, authorized } from "../../../lib/report/admin";
import { canopySend, signingKey } from "../../../lib/report/canopy";
import { ensureSchedule, keepSchedule } from "../../../lib/report/schedule";
import { checkSite } from "../../../lib/report/site-check";
import { runReport, sendTestError } from "../../../lib/report/send";
import { reportStore } from "../../../lib/report/store";
import { line } from "../../../lib/studio/canopy";
import { forgetWaiting } from "../../../lib/studio/forget";
import { readUsage } from "../../../lib/studio/usage";

export const prerender = false;

/** Once, right after the change of 2026-12-29 (no leaderboard without a parent's yes); the daily job looks again every day. Can go after January 2027. */
async function boardsOnce(): Promise<number | undefined> {
  const kv = upstashKV(); if (await kv.get("rep:boards")) return undefined;
  const off = await onlyYesOnBoards({ kv, store: upstashStore() });
  await kv.set("rep:boards", 1, { ttlSec: 60 * 86400 }); return off;
}

/** Called every five minutes (docs/logging.md). `?test=1` sends a test error. It also registers our timed calls when their list changed; `?schedule=1` does that at once. */
export const POST: APIRoute = async ({ request, url }) => {
  if (!authorized(request)) return answer(401, { error: "unauthorized" });
  if (url.searchParams.has("schedule")) return answer(200, { schedule: await ensureSchedule() });
  // Before anything that can fail or take long: a deletion that is due waits for nothing.
  const studio = () => ({ kv: upstashKV(), store: upstashStore(), secret: "", now: Date.now() }); await forgetWaiting(studio()).catch(() => undefined);
  const schedule = await keepSchedule(reportStore());
  await boardsOnce().catch(() => undefined);
  const key = signingKey();
  if (!key) return answer(503, { error: "reporting-not-configured" });
  const send = canopySend(key), release = version().slice(0, 12);
  if (url.searchParams.has("test")) return answer(200, { test: (await sendTestError(send, Date.now(), release)).code });
  const mail = await askMail(upstashKV(), key).catch(() => undefined);   // may we write to parents? (lib/mail.ts)
  const usage = await readUsage(line(), studio()).catch(() => "failed");   // what the studio's families used
  await forgetWaiting(studio()).catch(() => undefined);   // and with that read, more can be due
  const down = await checkSite(reportStore(), Date.now());   // before the report, so that it goes along
  return answer(200, { ...(await runReport({ store: reportStore(), send, now: Date.now(), release })), ...(schedule && { schedule }), ...(down.length && { down }), ...(mail && { mail }), ...(usage !== "nobody" && { usage }) }); // 200 also when canopy refused: that is not our fault to report
};
