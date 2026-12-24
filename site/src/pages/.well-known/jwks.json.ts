import type { APIRoute } from "astro";
import { publicJwk, signingKey } from "../../lib/report/canopy";

export const prerender = false;

/** The public half of the key this site signs its reports to canopy with. To rotate: new CANOPY_SIGNING_KEY, then deploy. */
export const GET: APIRoute = () => {
  const key = signingKey();
  return new Response(JSON.stringify({ keys: key ? [publicJwk(key)] : [] }), { headers: { "content-type": "application/json", "cache-control": "public, max-age=300" } });
};
