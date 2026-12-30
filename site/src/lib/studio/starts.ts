// The files of the starting games, as part of the server: a maker's new game is a copy of one of them, theirs from then on.
import { nameOf, type TextFile } from "./files";
import { isKind, KINDS } from "./start-kinds";

const text = import.meta.glob("../../starts/**/*.{html,js,json,svg}", { query: "?raw", import: "default", eager: true }) as Record<string, string>;
const at = (path: string) => text[`../../starts/${path}`];
/** All files of one kind, in the order Game Maker best reads them; null when there is no such kind. */
export function startOf(kind: unknown): TextFile[] | null {
  if (!isKind(kind)) return null;
  const files = [["index.html", `${kind}/index.html`], ["game.js", `${kind}/game.js`], ["base.js", "base.js"], ["game.json", `${kind}/game.json`], ["cover.svg", `${kind}/cover.svg`]].map(([path, from]) => ({ path: path!, text: at(from!)! }));
  return files.every((f) => f.text) ? files : null;
}
let names: Set<string> | undefined;
/** One of our starting games exactly as we gave it: nobody has made it their own yet. */
export const untouched = (release: string | undefined) => !!release && (names ??= new Set(KINDS.map((k) => nameOf(startOf(k.kind)!, [])))).has(release);
