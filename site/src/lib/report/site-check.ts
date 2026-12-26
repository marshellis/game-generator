// The site looks at itself as a visitor would and tells canopy what is broken, as an error of ours. A site that is down altogether cannot do
// this: then its reports stop, and canopy calls that a problem after 30 minutes (docs/logging.md).
import { probe } from "../site-probe.mjs";
import { remember, type Kind } from "./errors";
import { log } from "./log";
import type { ReportStore } from "./store";

const LAST = "rep:sitecheck", HERE = "site/src/lib/site-probe.mjs";
const NAMES: Record<string, string> = { "/": "front_page", "/arcade": "arcade_address", "/family": "family_page", "/api/health": "health", "/api/leaderboard": "leaderboard" };
const word = (check: string) => NAMES[check] ?? check.replace(/[^a-z]+/g, "_");
const kind = (check: string): Kind => { const at = { file: HERE, function: word(check), line: 0 }; return { type: "SiteCheckFailed", ...at, frames: [at] }; };

/** One bad answer is not an outage: a check counts when it also failed the time before, five minutes ago. Never throws. */
export async function checkSite(store: ReportStore, nowMs: number, look: () => Promise<string[]> = () => probe({ timeoutMs: 8_000 })): Promise<string[]> {
  try {
    const failing = (await look()).map((f) => f.split("=")[0]!), before = ((await store.get(LAST)) ?? "").split(" ");
    const down = failing.filter((f) => before.includes(f));
    if (failing.length) await store.set(LAST, failing.join(" "), { ttlSec: 900 }); else await store.del(LAST);
    for (const f of down) await remember(kind(f), nowMs, store);
    return down;
  } catch {   // the check itself broke, or our storage is down (runReport reports that)
    log({ event: "report", level: "warning", route: "/api/admin/canopy-report", error: "site-check-broke" }); return [];
  }
}
