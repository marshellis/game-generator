// What the robot found, as the maker, the grown-up and the owner read it.
import { h } from "./dom";
import type { Played } from "./try-client";
const lines = (title: string, l: string[]) => l.length > 0 && h("div", {}, h("p", { class: "studio-what" }, title), h("ul", { class: "studio-notice" }, ...l.map((x) => h("li", {}, x))));
/** `again`: let it play this version (once more). Null where nobody can. */
export function findings(p: Played | null, busy: boolean, again: (() => unknown) | null): HTMLElement {
  const said = !p ? "The robot has not played this version yet." : p.fix.length ? `The robot played this version and found ${p.fix.length === 1 ? "one thing" : `${p.fix.length} things`} to mend.` : p.unknown.length ? "The robot played this version. What it could try works." : "The robot played this version, and everything it tried works.";
  return h("div", { class: "studio-played" }, h("p", { role: "status" }, busy ? "The robot is playing this version, on a laptop and on a phone…" : said),
    !busy && p && h("details", { class: "studio-old" }, h("summary", {}, "What the robot found"), lines("To mend", p.fix), lines("Works", p.fine), lines("It could not tell", p.unknown), h("p", {}, "A robot cannot tell if a game is fun, or right for a child. Play it yourself too.")),
    !busy && again && h("button", { type: "button", class: "btn-line", onclick: again }, p ? "Let the robot play again" : "Let the robot play it"));
}
