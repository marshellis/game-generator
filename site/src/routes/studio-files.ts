import type { APIRoute } from "astro";
import { inMemory } from "../lib/e2e";
import { upstashKV } from "../lib/family/kv";
import { COPY_PAGES } from "../lib/host";
import { hidesErrors, serve, servedHere } from "../lib/studio/serve";

export const prerender = false;
/** /arcade/_g/...: put in by astro.config.mjs, because Astro makes no page of a folder whose name starts with "_". */
export const GET: APIRoute = async ({ request, params }) => {
  const h = request.headers;
  if (!servedHere(h.get("x-forwarded-host") ?? h.get("host"), h.get("sec-fetch-dest"), inMemory())) return new Response("Not here", { status: 404, headers: { "cache-control": "no-store" } });
  const r = await serve(params.path ?? "", { kv: upstashKV(), secret: process.env.SESSION_SECRET ?? "", now: Date.now(), hidesErrors: hidesErrors(h.get("user-agent")), range: h.get("range"), ...(inMemory() && { framedBy: `http://localhost:* http://127.0.0.1:* ${COPY_PAGES}` }) });
  return new Response(r.body, { status: r.status, headers: r.headers });
};
