import { defineMiddleware } from "astro:middleware";
import { waitUntil } from "@vercel/functions";
import { readCookie, upgradeCookies } from "./lib/cookies";
import { upstashKV } from "./lib/family/kv";
import { noteSeen } from "./lib/privacy/retention";
import { upstashStore } from "./lib/profile/store";
import { observe } from "./lib/report/observe";
import { reportStore } from "./lib/report/store";
import { whoFrom } from "./lib/report/who";

// Stack traces name our source files instead of the built bundle (astro.config.mjs keeps the maps in the server build).
process.setSourceMapsEnabled?.(true);

/** Every API route goes through `observe` (docs/logging.md). Pages are static and never reach this at run time. */
export const onRequest = defineMiddleware(async (ctx, next) => {
  if (ctx.isPrerendered || !ctx.url.pathname.startsWith("/api/")) return next();
  upgradeCookies(ctx.cookies);
  const who = whoFrom((n) => readCookie(ctx.cookies, n), process.env.SESSION_SECRET ?? "", Date.now());
  // Before the request, not after: a delete must not be followed by a note that the account was used.
  await noteSeen(who, { kv: upstashKV(), store: upstashStore() }, Date.now()).catch(() => {});
  return observe(
    {
      method: ctx.request.method, pathname: ctx.url.pathname, userAgent: ctx.request.headers.get("user-agent"),
      who,
    },
    next, { store: reportStore(), now: Date.now, later: waitUntil },
  );
});
