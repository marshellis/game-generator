// A studio game opened from canopy with a link its maker made (lib/studio/door.ts). The link is in the header, never in an address that is logged.
import type { APIRoute } from "astro";
import { throughTheDoor } from "../../lib/studio/door";
import { pageDeps } from "../../lib/studio/page";

export const prerender = false;
const run: APIRoute = async ({ request, url }) => {
  let body: unknown = null; if (request.method === "POST") try { body = await request.json(); } catch { /* invalid */ }
  const token = /^Bearer (\S{20,300})$/.exec(request.headers.get("authorization") ?? "")?.[1] ?? "";
  const r = await throughTheDoor(request.method, token, { paths: url.searchParams.get("paths") ?? undefined }, body && typeof body === "object" ? (body as Record<string, unknown>) : {}, pageDeps());
  return new Response(JSON.stringify(r.json), { status: r.status, headers: { "content-type": "application/json", "cache-control": "no-store" } });
};
export const GET = run, POST = run;
