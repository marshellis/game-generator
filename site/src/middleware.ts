import { defineMiddleware } from "astro:middleware";
import { waitUntil } from "@vercel/functions";
import { readCookie, upgradeCookies } from "./lib/cookies";
import { observe } from "./lib/report/observe";
import { reportStore } from "./lib/report/store";
import { whoFrom } from "./lib/report/who";

// Stack traces name our source files instead of the built bundle (astro.config.mjs keeps the maps in the server build).
process.setSourceMapsEnabled?.(true);

/** Every API route goes through `observe` (docs/logging.md). Pages are static and never reach this at run time. */
export const onRequest = defineMiddleware((ctx, next) => {
  if (ctx.isPrerendered || !ctx.url.pathname.startsWith("/api/")) return next();
  upgradeCookies(ctx.cookies);
  return observe(
    {
      method: ctx.request.method, pathname: ctx.url.pathname, userAgent: ctx.request.headers.get("user-agent"),
      who: whoFrom((n) => readCookie(ctx.cookies, n), process.env.SESSION_SECRET ?? "", Date.now()),
    },
    next, { store: reportStore(), now: Date.now, later: waitUntil },
  );
});
