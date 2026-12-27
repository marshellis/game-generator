import type { AstroCookies } from "astro";
import { SESSION_COOKIE } from "./session";
import { upstashStore } from "./store";
import { clearCookie, readCookie, setCookie } from "../cookies";
import { e2eMemory } from "../e2e";
import { upstashKV, type KV } from "../family/kv";
import { placeOf } from "./place";
import type { Deps, HandlerResult } from "./types";

/** Tests all come from one machine, so there is no place in them. */
export const placeFor = (address?: string) => (e2eMemory() ? undefined : placeOf(address, process.env.SESSION_SECRET ?? "", Date.now()));

export function deps(address?: string): Deps & { kv: KV } {
  return {
    store: upstashStore(),
    kv: upstashKV(),
    place: placeFor(address),
    anyName: e2eMemory(),
    alone: e2eMemory(),
    secret: process.env.SESSION_SECRET ?? "",
    now: Date.now(),
  };
}

export function readToken(cookies: AstroCookies): string | undefined {
  return readCookie(cookies, SESSION_COOKIE);
}

export function applyCookie(cookies: AstroCookies, res: HandlerResult): void {
  if (!res.cookie) return;
  if ("clear" in res.cookie) clearCookie(cookies, SESSION_COOKIE);
  else setCookie(cookies, SESSION_COOKIE, res.cookie.value, res.cookie.maxAgeSec);
}

export function toResponse(res: HandlerResult): Response {
  return new Response(res.json === undefined ? null : JSON.stringify(res.json), {
    status: res.status,
    headers: { "content-type": "application/json" },
  });
}

export async function readBody(request: Request): Promise<Record<string, unknown>> {
  try {
    const b = await request.json();
    return b && typeof b === "object" ? (b as Record<string, unknown>) : {};
  } catch {
    return {};
  }
}
