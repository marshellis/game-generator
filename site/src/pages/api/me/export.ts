import type { APIRoute } from "astro";
import { exportSelf } from "../../../lib/profile/self";
import { deps, readToken, toResponse } from "../../../lib/profile/route-helpers";

export const prerender = false;

export const GET: APIRoute = async ({ cookies }) => toResponse(await exportSelf(readToken(cookies), deps()));
