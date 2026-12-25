// The only way the server writes a log line (docs/logging.md). A line holds closed words and numbers: never a name, an address,
// a real path, a query or anything somebody typed. Anything that does not fit is replaced by "invalid", never written.
export interface Line {
  event: "request" | "game_crash" | "report";
  level: "error" | "warning" | "info";
  request_id?: string;
  /** A route pattern (areas.ts ROUTES). */
  route?: string;
  method?: string;
  status?: number;
  /** A refusal's code ("daily-limit") or an exception's class ("TypeError"). */
  error?: string;
  ms?: number;
  /** An arcade game's folder name, checked against the games we have. */
  game?: string;
}
const SHAPE: Record<keyof Line, RegExp> = {
  event: /^(request|game_crash|report)$/, level: /^(error|warning|info)$/, request_id: /^[a-f0-9-]{36}$/, route: /^\/api\/[a-z0-9*/-]{1,60}$/,
  method: /^[A-Z]{3,7}$/, status: /^\d{3}$/, error: /^[A-Za-z][A-Za-z0-9_.-]{0,60}$/, ms: /^\d{1,7}$/, game: /^[a-z0-9-]{1,40}$/,
};
export function formatLine(line: Line): string {
  const out: Record<string, unknown> = { timestamp: new Date().toISOString() };
  for (const [k, v] of Object.entries(line)) {
    if (v === undefined) continue;
    const shape = SHAPE[k as keyof Line];
    if (shape) out[k] = shape.test(String(v)) ? v : "invalid"; // an unknown field is dropped with its value
  }
  return JSON.stringify(out);
}
export function log(line: Line): void {
  const text = formatLine(line);
  if (line.level === "error") console.error(text); else if (line.level === "warning") console.warn(text); else console.log(text);
}
