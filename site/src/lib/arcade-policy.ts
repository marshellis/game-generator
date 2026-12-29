/**
 * What a game's own page may load and talk to (its Content-Security-Policy), made from its game.json. The rule: its own files, its own
 * servers (`capabilities.connect`), nothing else. A game that declares nothing needs no entry anywhere: the policy for every game file is
 * the strict one, and only games with servers have a line of their own in vercel.json (`npm run policy` writes them; a test holds them equal).
 *
 * Inline scripts stay allowed: most games are one file. That is safe here because a script has nowhere to send anything.
 * Not covered by any policy a browser enforces today: WebRTC. A game's `peer` flag says who uses it; the bundle check looks for the rest.
 */
import type { Bundle } from "./arcade-manifest";

export const SITE = "https://games.marshellis.com", PLAY_HOST = "play.marshellis.com";
/** Enforced: the browser refuses the rest, and the page counts that it happened. To try out a stricter policy first, add "-Report-Only" here
 *  and run `npm run policy`: then nothing is refused, only counted. */
export const POLICY_HEADER = "Content-Security-Policy";

export function gamePolicy(connect: readonly string[], framedBy: string, alsoConnect: readonly string[] = []): string {
  return [
    "default-src 'none'",
    "script-src 'self' 'unsafe-inline' 'wasm-unsafe-eval' blob:",
    "worker-src 'self' blob:",
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data: blob:",
    "media-src 'self' data: blob:",
    "font-src 'self' data:",
    `connect-src ${["'self'", "data:", "blob:", ...connect, ...alsoConnect].join(" ")}`,
    "manifest-src 'self'", "base-uri 'self'", "form-action 'none'",
    `frame-ancestors ${framedBy}`,
  ].join("; ");
}

type HeaderRule = { source: string; has?: unknown[]; missing?: unknown[]; headers: { key: string; value: string }[] };
const rule = (folder: string, connect: readonly string[]): HeaderRule => ({
  source: `/arcade/${folder}`, has: [{ type: "host", value: PLAY_HOST }], headers: [{ key: POLICY_HEADER, value: gamePolicy(connect, SITE) }],
});
/** Games made in the studio: no servers, ever, and no site of their own even when a file is opened outside its frame (lib/studio/serve.ts). */
export const MADE_POLICY = `${gamePolicy([], SITE)}; sandbox allow-scripts allow-pointer-lock`;
const made: HeaderRule = { ...rule("_g/(.*)", []), headers: [{ key: POLICY_HEADER, value: MADE_POLICY }] };
/** The generated part of vercel.json's `headers`. A later rule wins, so the strict one comes first. */
export const policyRules = (bundles: Bundle[]): HeaderRule[] =>
  [rule("(.*)", []), made, ...bundles.filter((b) => b.capabilities.connect.length).map((b) => rule(`${b.isolated ? "_r/" : ""}${b.id}/(.*)`, b.capabilities.connect))];
export const isPolicyRule = (r: { source: string }) => r.source.startsWith("/arcade/");
