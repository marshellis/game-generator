// Who is opening a studio page, from the cookies of the request: the same question the API asks (access.ts).
import type { AstroCookies } from "astro";
import { HOUSEHOLD_COOKIE, PARENT_COOKIE, type FamilyDeps } from "../family/accounts";
import { upstashKV } from "../family/kv";
import { readCookie } from "../cookies";
import { upstashStore } from "../profile/store";
import { SESSION_COOKIE } from "../profile/session";

export const pageDeps = (): FamilyDeps => ({ kv: upstashKV(), store: upstashStore(), secret: process.env.SESSION_SECRET ?? "", now: Date.now() });
export const whoAsks = (c: AstroCookies) => ({ tokens: { parent: readCookie(c, PARENT_COOKIE), household: readCookie(c, HOUSEHOLD_COOKIE) }, childToken: readCookie(c, SESSION_COOKIE) });
