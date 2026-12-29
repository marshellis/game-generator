import type { APIRoute } from "astro";
import { upstashKV } from "../../../lib/family/kv";
import { upstashStore } from "../../../lib/profile/store";
import { answer, authorized } from "../../../lib/report/admin";
import { admin } from "../../../lib/studio/admin";

export const prerender = false;
const deps = () => ({ kv: upstashKV(), store: upstashStore(), secret: process.env.SESSION_SECRET ?? "", now: Date.now() });

export const GET: APIRoute = async ({ request }) => { if (!authorized(request)) return answer(401, { error: "unauthorized" }); const r = await admin({}, deps()); return answer(r.status, r.json); };
export const POST: APIRoute = async ({ request }) => {
  if (!authorized(request)) return answer(401, { error: "unauthorized" });
  let body: unknown = null; try { body = await request.json(); } catch { /* invalid */ }
  const r = await admin(body && typeof body === "object" ? (body as Record<string, unknown>) : { action: "invalid" }, deps());
  return answer(r.status, r.json);
};
