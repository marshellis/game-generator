// "Challenge a friend": a link to a game and, if the player wants, a score to beat. A link can hold nothing else, so it can never say
// who sent it. Whoever opens it is an ordinary visitor, under the same rules as any guest.
export const MAX_BEAT = 1_000_000_000;
const whole = (v: unknown): number | null => { const n = typeof v === "string" && /^\d{1,10}$/.test(v) ? Number(v) : v; return typeof n === "number" && Number.isInteger(n) && n > 0 && n <= MAX_BEAT ? n : null; };

/** Which puzzle a made one is (lib/make.ts): closed lists and a number, so still nothing a person could type. */
const WHICH: Record<string, RegExp> = { grade: /^[1-8]$/, size: /^[sml]$/, only: /^(add|subtract|multiply|divide|[2-9]|1[0-2])$/, n: /^[1-9]\d{0,5}$/ };
export function samePuzzle(pathname: string, search: string): string {
  if (!/^\/make\/[a-z-]+\/?$/.test(pathname)) return "";
  const q = new URLSearchParams(search);
  return Object.entries(WHICH).flatMap(([k, ok]) => (ok.test(q.get(k) ?? "") ? [`${k}=${q.get(k)}`] : [])).join("&");
}
/** The page's own address with everything after it dropped (but which made puzzle it is), marked as a challenge. */
export function challengeLink(origin: string, pathname: string, beat?: unknown, search = ""): string {
  const n = whole(beat), which = samePuzzle(pathname, search);
  return `${origin}${pathname}?${which && `${which}&`}c=1${n ? `&beat=${n}` : ""}`;
}
export interface Arrival { beat: number | null; /** The first time this link is opened here (a reload is not a new arrival). */ fresh: boolean }
/** What an address says about a challenge, or null. */
export function readChallenge(search: string): Arrival | null {
  const q = new URLSearchParams(search), beat = whole(q.get("beat"));
  return q.get("c") === "1" ? { beat, fresh: true } : beat ? { beat, fresh: false } : null;
}
