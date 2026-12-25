import type { APIRoute } from "astro";
import { me } from "../../lib/profile/handlers";
import { deleteSelf, renameSelf } from "../../lib/profile/self";
import { applyCookie, deps, readBody, readToken, toResponse } from "../../lib/profile/route-helpers";
import { forbidden, originAllowed, selfOrigins } from "../../lib/origin";

export const prerender = false;

export const GET: APIRoute = async ({ cookies }) => {
  return toResponse(await me(readToken(cookies), deps()));
};
const change = (fn: typeof deleteSelf): APIRoute => async ({ request, cookies, url }) => {
  if (!originAllowed(request.method, request.headers.get("origin"), selfOrigins(request, url))) return forbidden();
  const res = await fn(readToken(cookies), await readBody(request), deps());
  applyCookie(cookies, res);
  return toResponse(res);
};
/** Take my own account away, or give it another nickname. Both ask for the PIN. */
export const DELETE = change(deleteSelf);
export const PATCH = change(renameSelf);
