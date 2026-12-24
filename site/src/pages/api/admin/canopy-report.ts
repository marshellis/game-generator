import type { APIRoute } from "astro";
import { answer, authorized } from "../../../lib/report/admin";
import { canopySend, signingKey } from "../../../lib/report/canopy";
import { ensureSchedule } from "../../../lib/report/schedule";
import { runReport, sendTestError } from "../../../lib/report/send";
import { reportStore } from "../../../lib/report/store";

export const prerender = false;

/** Called every five minutes (docs/logging.md). `?test=1` sends a test error; `?schedule=1` (re)creates the five-minute caller. */
export const POST: APIRoute = async ({ request, url }) => {
  if (!authorized(request)) return answer(401, { error: "unauthorized" });
  if (url.searchParams.has("schedule")) return answer(200, { schedule: await ensureSchedule() });
  const key = signingKey();
  if (!key) return answer(503, { error: "reporting-not-configured" });
  const send = canopySend(key), release = (process.env.VERCEL_GIT_COMMIT_SHA ?? "").slice(0, 12);
  if (url.searchParams.has("test")) return answer(200, { test: (await sendTestError(send, Date.now(), release)).code });
  return answer(200, await runReport({ store: reportStore(), send, now: Date.now(), release })); // 200 also when canopy refused: that is not our fault to report
};
