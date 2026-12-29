// The locks on a game's frame. By themselves, not in arcade.ts: that one reads the game folders, and a page made on the server must never
// import it, or every game's files are packed into the server's function (scripts/function-size.mjs).
import type { Bundle } from "./arcade-manifest";

/** The game iframe's permission policy (`allow=`). The camera only for a bundle that declares it (the browser still asks the player). Nobody gets the microphone.
 *  A name alone means "for the address in src". An isolated game has no address, so in Safari it got nothing (no game controllers): there it says
 *  "for anybody", and `frame-src` sees to it that nothing but the game is ever in the frame. */
export function frameAllow(b: Pick<Bundle, "capabilities" | "isolated">): string {
  const to = b.isolated ? " *" : "";
  return ["fullscreen", "autoplay", "gamepad", "pointer-lock"].map((x) => x + to).join("; ") + (b.capabilities.camera ? "; camera" : "");
}

/** An isolated game's frame has no origin at all: `allow-same-origin` is what would give it the arcade's, shared with every other game. */
export const frameSandbox = (b: Pick<Bundle, "isolated">) => (b.isolated ? "allow-scripts allow-pointer-lock" : "allow-scripts allow-same-origin allow-pointer-lock");
