// Around every API route (src/middleware.ts): gives the request an id, turns a crash into a clean 500, counts it for its area, and
// writes one log line when it failed, was refused or was slow. It never changes what a handler answered and never fails a request.
import { randomUUID } from "node:crypto";
import { areaFor, routePattern } from "./areas";
import { count, type Metric } from "./count";
import { classOf, kindOf, kindOfStatus, remember } from "./errors";
import { log } from "./log";
import type { ReportStore } from "./store";

export const SLOW_MS = 1500;
/** Our own robots (health probe, live smoke, e2e) and everyone else's. */
export const isRobot = (ua: string | null): boolean => !ua || /MarshellisRobot|HeadlessChrome|Playwright|bot\b|crawl|spider|curl\/|python|node\b|undici/i.test(ua);
/** Our own live checks (e2e/studio-live.mjs and the like), which print what failed to whoever runs them. */
export const isOurCheck = (ua: string | null | undefined): boolean => /MarshellisRobot/.test(ua ?? "");
/** Endpoints for machines: not part of the product anyone uses. */
const MACHINE = /^\/api\/(admin|e2e|health|beacon|family\/billing\/webhook)(\/|$)/;
/** Answers that are 5xx on purpose: a feature nobody switched on is not a fault. */
const BY_DESIGN = new Set(["billing-not-configured", "backup-not-configured", "reporting-not-configured", "not-available-in-e2e"]);
/** Another service said no. A person who meets it is a problem; our own check that meets it has already said so itself. */
const NOT_FROM_CHECKS = new Set(["chat-not-available"]);

export interface Observed { method: string; pathname: string; userAgent: string | null; who?: string | null }
export interface Deps { store: ReportStore; now: () => number; later: (p: Promise<unknown>) => void }

export async function observe(x: Observed, next: () => Promise<Response>, d: Deps): Promise<Response> {
  const id = randomUUID(), t0 = d.now(), route = routePattern(x.pathname), area = areaFor(route.replace("*", "x")), machine = MACHINE.test(route);
  let res: Response, thrown: unknown;
  try { res = await next(); }
  catch (e) { thrown = e ?? new Error("nothing"); res = new Response(JSON.stringify({ error: "server-error" }), { status: 500, headers: { "content-type": "application/json", "cache-control": "no-store" } }); }
  const ms = Math.max(0, Math.round(d.now() - t0)), failed = res.status >= 500, refused = res.status >= 400 && !failed;
  let code: string | undefined;
  if (thrown) code = classOf(thrown);
  else if (failed || refused) { try { const j = await res.clone().json(); if (typeof j?.error === "string") code = j.error; } catch { /* not JSON */ } }
  const fault = failed && !BY_DESIGN.has(code ?? "") && !(NOT_FROM_CHECKS.has(code ?? "") && isOurCheck(x.userAgent));
  if (failed || refused || ms > SLOW_MS) log({ event: "request", level: fault ? "error" : "warning", request_id: id, route, method: x.method, status: res.status, error: code, ms });

  const work: Promise<unknown>[] = [];
  if (fault) work.push(remember(thrown ? kindOf(thrown, { area, requestId: id }) : kindOfStatus(res.status, route, { area, requestId: id }), d.now(), d.store));
  if (!machine && !isRobot(x.userAgent)) {
    const metrics: Metric[] = ["requests"];
    if (x.method !== "GET" && res.status < 400 && route !== "/api/family/play/tick") metrics.push("actions");
    if (fault) metrics.push("errors");
    work.push(count({ area, metrics, who: x.who }, d.now(), d.store));
  }
  if (work.length) d.later(Promise.all(work).catch((e) => log({ event: "report", level: "warning", request_id: id, error: classOf(e) })));
  try { res.headers.set("x-request-id", id); return res; }
  catch { const h = new Headers(res.headers); h.set("x-request-id", id); return new Response(res.body, { status: res.status, headers: h }); }
}
