import type { APIRoute } from "astro";
import { makeGift } from "../../../lib/family/gifts";
import { upstashKV } from "../../../lib/family/kv";
import { answer, authorized } from "../../../lib/report/admin";

export const prerender = false;

/** Make a gift code (docs/money.md). The answer is the only time the code can be read. */
export const POST: APIRoute = async ({ request }) => {
  if (!authorized(request)) return answer(401, { error: "unauthorized" });
  let body: unknown = null; try { body = await request.json(); } catch { /* invalid */ }
  const r = await makeGift(body && typeof body === "object" ? body : {}, upstashKV(), Date.now());
  return answer(r.status, r.json);
};
