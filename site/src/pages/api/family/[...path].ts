import type { APIRoute } from "astro";
import { waitUntil } from "@vercel/functions";
import { handle } from "../../../lib/family/router";
import "../../../lib/family/register"; // registers learning / wallet / billing / store routes
import { upstashKV } from "../../../lib/family/kv";
import { readMail } from "../../../lib/mail";
import { upstashStore } from "../../../lib/profile/store";
import { PARENT_COOKIE, HOUSEHOLD_COOKIE, GUEST_COOKIE } from "../../../lib/family/accounts";
import { SESSION_COOKIE } from "../../../lib/profile/session";
import { placeFor } from "../../../lib/profile/route-helpers";
import { clearCookie, readCookie, setCookie } from "../../../lib/cookies";
import { e2eMemory } from "../../../lib/e2e";
import { originAllowed, selfOrigins, forbidden } from "../../../lib/origin";

export const prerender = false;

const run: APIRoute = async ({ request, params, cookies, url, clientAddress }) => {
  if (!originAllowed(request.method, request.headers.get("origin"), selfOrigins(request, url))) return forbidden();
  let body: Record<string, unknown> = {};
  let raw = "";
  if (request.method !== "GET") {
    raw = await request.text();
    try { const j = JSON.parse(raw); if (j && typeof j === "object") body = j; } catch { /* non-JSON bodies (webhooks) use raw */ }
  }
  await readMail(upstashKV(), Date.now());
  const res = await handle(
    {
      method: request.method, path: (params.path ?? "").split("/").filter(Boolean), body, raw,
      tokens: { parent: readCookie(cookies, PARENT_COOKIE), household: readCookie(cookies, HOUSEHOLD_COOKIE), guest: readCookie(cookies, GUEST_COOKIE) },
      childToken: readCookie(cookies, SESSION_COOKIE),
      query: Object.fromEntries(url.searchParams), headers: Object.fromEntries(request.headers),
    },
    { kv: upstashKV(), store: upstashStore(), secret: process.env.SESSION_SECRET ?? "", now: Date.now(), place: placeFor(clientAddress), anyName: e2eMemory(), after: waitUntil },
  );
  for (const c of res.cookies ?? []) {
    if (c.clear) clearCookie(cookies, c.name);
    else setCookie(cookies, c.name, c.value ?? "", c.maxAgeSec);
  }
  return new Response(res.json === undefined ? null : JSON.stringify(res.json), {
    status: res.status, headers: { "content-type": "application/json", "cache-control": "no-store" },
  });
};
export const GET = run, POST = run, PATCH = run, DELETE = run;
