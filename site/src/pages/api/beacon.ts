import type { APIRoute } from "astro";
import { selfOrigins } from "../../lib/origin";
import { beacon } from "../../lib/report/beacon";
import { reportStore } from "../../lib/report/store";
import { whoFrom } from "../../lib/report/who";

export const prerender = false;

export const POST: APIRoute = async ({ request, cookies, url, clientAddress }) => {
  const origin = request.headers.get("origin"); // a browser always sends it on a POST; here a missing one is refused too
  const text = (await request.text()).slice(0, 200);
  let body: unknown = null; try { body = JSON.parse(text); } catch { /* invalid */ }
  const now = Date.now();
  const r = await beacon({
    body, caller: clientAddress, sameOrigin: !!origin && selfOrigins(request, url).includes(origin), userAgent: request.headers.get("user-agent"),
    who: whoFrom((n) => cookies.get(n)?.value, process.env.SESSION_SECRET ?? "", now),
  }, now, reportStore());
  return new Response(r.error ? JSON.stringify({ error: r.error }) : null, { status: r.status, headers: { "content-type": "application/json", "cache-control": "no-store" } });
};
