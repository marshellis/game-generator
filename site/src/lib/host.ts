/**
 * Everything the code knows about the company that runs the site. Nothing else in src/ may ask (test/host.test.ts), so moving means changing
 * this file, astro.config.mjs and the deploy job, not the site. How to move: docs/hosting.md.
 */
import { waitUntil } from "@vercel/functions";

type Env = Record<string, string | undefined>;
/**
 * live = the real site. copy = the whole site with a change in it, on an address of its own (Vercel calls it a preview). here = a computer of ours.
 * Anywhere but Vercel, SITE_STAGE says it. A word we do not know means live: the strict one.
 */
export type Stage = "live" | "copy" | "here";
export function stage(env: Env = process.env): Stage {
  if (env.VERCEL || env.VERCEL_ENV) return env.VERCEL_ENV === "preview" ? "copy" : "live";
  return !env.SITE_STAGE ? "here" : env.SITE_STAGE === "copy" ? "copy" : "live";
}
/** The commit this was built from, or "". */
export const version = (env: Env = process.env): string => env.VERCEL_GIT_COMMIT_SHA || env.SITE_VERSION || "";
/** Work that may finish after the answer has gone out. Vercel stops a function at its answer unless told; a server of our own just goes on. */
export const later = (work: Promise<unknown>): void => waitUntil(work.catch(() => {}));
/** Where a test copy's own pages can be, for the frame around a game. */
export const COPY_PAGES = "https://*.vercel.app";
