// On a game's own page: remember it for "Keep playing", and make "Games" a way back to where the player was.
import { me } from "./me";
import { played, who } from "./recent";
import { wayBack } from "./way-back";

const PUZZLE: Record<string, string> = { puzzle: "logic-grid", packet: "math", maze: "maze", sudoku: "sudoku", "word-search": "word-search", "number-cages": "kenken" };
/** The catalogue id of the game a page plays, or null: /arcade/<slug>/play, /arcade/<folder>/<game>/play, /sudoku/<puzzle>. */
export function gameOf(pathname: string): string | null {
  const p = pathname.split("/").filter(Boolean);
  if (p[0] === "arcade" && p.at(-1) === "play" && p.length > 2) return p.at(-2)!;
  if (p[0] === "typing" && p.length > 1) return "typing";
  return p.length === 2 && p[1] !== "grade" ? PUZZLE[p[0]!] ?? null : null;
}
export function playPage(): void {
  if (location.pathname !== "/") wayBack();
  const id = gameOf(location.pathname);
  if (id) void me().then((m) => { try { played(localStorage, who(m?.username), id); } catch { /* storage blocked */ } });
}
