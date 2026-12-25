// A page says "one view of <area>", "a challenge link was shared" or "opened", and the wrapper says "this
// game crashed", "was opened", "is still being played after three minutes" or "tried something
// its game.json does not allow". Nothing else can be said: all of it comes from closed lists.
import { createHash, randomBytes } from "node:crypto";
import { AREA_KEYS } from "./areas";
import { count, countPlay } from "./count";
import { log } from "./log";
import { isRobot } from "./observe";
import type { ReportStore } from "./store";

/** The games there are: the slugs in every game.json, put in at build time (vite.shared.mjs). */
declare const __ARCADE_SLUGS__: string[];
const SLUGS = new Set<string>(__ARCADE_SLUGS__);
// Per caller and per process, in memory, under a key made when the process starts: an address is never stored or logged.
const salt = randomBytes(16), PER_MINUTE = 30, ALL_PER_MINUTE = 600;
let minute = 0, hits = new Map<string, number>(), all = 0;
export function allowed(caller: string, nowMs: number): boolean {
  const m = Math.floor(nowMs / 60_000);
  if (m !== minute) { minute = m; hits = new Map(); all = 0; }
  const k = createHash("sha256").update(salt).update(caller).digest("base64"), n = (hits.get(k) ?? 0) + 1;
  hits.set(k, n);
  return n <= PER_MINUTE && ++all <= ALL_PER_MINUTE;
}

export interface BeaconInput { body: unknown; caller: string; sameOrigin: boolean; userAgent: string | null; who: string | null }
export async function beacon(x: BeaconInput, nowMs: number, store: ReportStore): Promise<{ status: number; error?: string }> {
  if (!x.sameOrigin) return { status: 403, error: "cross-origin" };
  if (!allowed(x.caller, nowMs)) return { status: 429, error: "too-many" };
  const b = (x.body && typeof x.body === "object" ? x.body : {}) as Record<string, unknown>;
  if (b.crash !== undefined) {
    if (typeof b.crash !== "string" || !SLUGS.has(b.crash)) return { status: 400, error: "invalid" };
    if (isRobot(x.userAgent)) return { status: 204 };
    log({ event: "game_crash", level: "warning", game: b.crash });
    await count({ area: "arcade", metrics: ["errors"] }, nowMs, store); // a count only: a game is untrusted, so this never becomes a canopy problem
    return { status: 204 };
  }
  for (const what of ["opened", "stayed", "blocked"] as const) {
    if (b[what] === undefined) continue;
    if (typeof b[what] !== "string" || !SLUGS.has(b[what])) return { status: 400, error: "invalid" };
    if (!isRobot(x.userAgent)) await countPlay(b[what], what, nowMs, store);
    return { status: 204 };
  }
  if (b.share !== undefined) { // counted as one number each: not which game, not who
    if (b.share !== "sent" && b.share !== "opened") return { status: 400, error: "invalid" };
    if (!isRobot(x.userAgent)) await count({ area: "sharing", metrics: [b.share === "sent" ? "actions" : "views"] }, nowMs, store);
    return { status: 204 };
  }
  if (typeof b.area !== "string" || !AREA_KEYS.includes(b.area)) return { status: 400, error: "invalid" };
  if (!isRobot(x.userAgent)) await count({ area: b.area, metrics: ["views"], who: x.who }, nowMs, store);
  return { status: 204 };
}
