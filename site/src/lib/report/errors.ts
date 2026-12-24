// One record per KIND of error, waiting in Redis for the next report: its class, where in our code, how often and when.
// Never the message, the request or who made it (the contract is canopy_sdk/errors.py: check_report).
import { createHash } from "node:crypto";
import { fileURLToPath } from "node:url";
import type { ReportStore } from "./store";

export interface Place { file: string; function: string; line: number }
export interface Problem extends Place { type: string; count: number; first_at: string; last_at: string; area?: string; request_id?: string; frames: Place[] }
export const PENDING = "rep:err";
const TTL = 14 * 86400;

const TYPE = /^(?=.{1,150}$)[A-Za-z_][A-Za-z0-9_]*(?:\.[A-Za-z_][A-Za-z0-9_]*)*$/;
const FILE = /^(?=.{1,200}$)(?!.*\.\.)[A-Za-z0-9_][A-Za-z0-9_./+-]*$/;
const FUNCTION = /^(?=.{1,150}$)[A-Za-z_<][A-Za-z0-9_.<>]*$/;
const noLongNumbers = (s: string) => s.replace(/\d{6,}/g, "N");
const OTHER: Place = { file: "other", function: "other", line: 0 };

const fileWord = (s: string) => { const w = noLongNumbers(s.replace(/[^A-Za-z0-9_./+-]/g, "_")).slice(-200).replace(/^[./+-]+/, ""); return FILE.test(w) ? w : "other"; };
const functionWord = (s: string) => { const w = noLongNumbers(s.replace(/[^A-Za-z0-9_.<>]/g, "_")).slice(-150).replace(/^[0-9.>]+/, ""); return FUNCTION.test(w) ? w : "unknown"; };

/** A stack line's place, and whether it is our own code. Files are named from the repo's root, as in product-areas.yaml. */
export function placeOf(line: string): { place: Place; own: boolean } | null {
  const m = /^\s*at (?:(.+?) \()?((?:file:|node:|\/|[A-Za-z]:\\|webpack:)?[^()]*?):(\d+):\d+\)?$/.exec(line);
  if (!m) return null;
  const fn = functionWord((m[1] ?? "<anonymous>").replace(/^async |^new | \[as .*$/g, ""));
  let file = m[2]; const n = Math.min(Number(m[3]), 1_000_000);
  if (file.startsWith("file:")) { try { file = fileURLToPath(file); } catch { return { place: OTHER, own: false }; } }
  const lib = file.lastIndexOf("node_modules/");
  if (lib >= 0) return { place: { file: fileWord(file.slice(lib + 13)), function: fn, line: n }, own: false };
  if (file.startsWith("node:")) return { place: { file: fileWord(`node/${file.slice(5)}`), function: fn, line: n }, own: false };
  const src = /(?:^|\/)(?:site\/)?(src\/.+)$/.exec(file), built = /\/server\/((?:chunks\/)?[^/]+)$/.exec(file);
  if (src) return { place: { file: fileWord(`site/${src[1]}`), function: fn, line: n }, own: true };
  if (built) return { place: { file: fileWord(`site/built/${built[1].replace(/[_.-][A-Za-z0-9_-]{8}(\.m?js)$/, "$1")}`), function: fn, line: n }, own: true };
  return { place: OTHER, own: false };
}
export function classOf(e: unknown): string {
  const name = e instanceof Error ? (e.constructor?.name && e.constructor.name !== "Error" ? e.constructor.name : e.name) : "NonError";
  const w = noLongNumbers(String(name)); return TYPE.test(w) ? w : "Error";
}

export type Kind = Omit<Problem, "count" | "first_at" | "last_at">;
export function kindOf(e: unknown, x: { area?: string | null; requestId?: string } = {}): Kind {
  const frames = (e instanceof Error ? String(e.stack ?? "").split("\n") : []).map(placeOf).filter((p) => p !== null).slice(0, 25);
  const at = frames.find((f) => f.own)?.place ?? frames[0]?.place ?? OTHER;
  return { type: classOf(e), ...at, frames: frames.length ? frames.map((f) => f.place) : [at], ...(x.area ? { area: x.area } : {}), ...(x.requestId ? { request_id: x.requestId } : {}) };
}
/** A 5xx one of our handlers answered without raising: counted under its status, at the route that answered. */
export function kindOfStatus(status: number, route: string, x: { area?: string | null; requestId?: string }): Kind {
  const at: Place = { file: fileWord(`site/src/pages${route.startsWith("/api/family/") ? "/api/family/router" : route}.ts`), function: "answer", line: 0 };
  return { type: `HTTP${status}`, ...at, frames: [at], ...(x.area ? { area: x.area } : {}), ...(x.requestId ? { request_id: x.requestId } : {}) };
}

export async function remember(kind: Kind, nowMs: number, store: ReportStore): Promise<void> {
  const id = createHash("sha256").update(`${kind.type}|${kind.file}|${kind.function}`).digest("hex").slice(0, 16), at = new Date(nowMs).toISOString();
  await store.write([
    ["hincrby", PENDING, `c:${id}`, 1], ["hsetnx", PENDING, `f:${id}`, at], ["hset", PENDING, `d:${id}`, JSON.stringify({ ...kind, last_at: at })], ["expire", PENDING, TTL],
  ]);
}
export function problemsIn(h: Record<string, string>): Problem[] {
  return Object.keys(h).filter((k) => k.startsWith("d:")).map((k) => {
    const id = k.slice(2);
    return { ...(JSON.parse(h[k]) as Kind & { last_at: string }), count: Number(h[`c:${id}`]) || 1, first_at: h[`f:${id}`] } as Problem;
  }).sort((a, b) => b.count - a.count).slice(0, 100);
}
