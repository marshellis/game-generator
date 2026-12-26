import type { APIRoute } from "astro";
import { upstashKV } from "../../../lib/family/kv";
import { rebuild } from "../../../lib/family/rebuild";
import { answer, authorized } from "../../../lib/report/admin";

export const prerender = false;

/**
 * What families bought, read back from the shops (docs/money.md § If purchases are lost). GET only compares, POST writes. Numbers only.
 * POST answers 500 when our list was not right, also when it is now: every night somebody should hear that a shop's message was lost.
 */
export const GET: APIRoute = async ({ request }) => (authorized(request) ? answer(200, await rebuild(upstashKV(), Date.now(), false)) : answer(401, { error: "unauthorized" }));
export const POST: APIRoute = async ({ request }) => {
  if (!authorized(request)) return answer(401, { error: "unauthorized" });
  const r = await rebuild(upstashKV(), Date.now(), true);
  return answer(r.ok ? 200 : 500, r);
};
