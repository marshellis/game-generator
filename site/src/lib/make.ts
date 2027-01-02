// "Make a puzzle": an exact exercise or puzzle, made the moment somebody asks (docs/learning.md). Everything about one is in its address
// (/make/number-path?grade=4&n=123456), so the sheet, its print page and its answers are the same, a link can be sent on, and nothing is stored.
import { getModule } from "../../../generator/src/registry";
import { EXERCISES, SIZES, exercise, gradesOf, makeExercise, type Group, type Option, type Size } from "../../../generator/src/games/math-packet/exercises";
import { GRADES } from "../../../generator/src/games/math-packet/grades";
import type { Activity } from "../../../generator/src/games/math-packet/types";
import type { Sudoku } from "../../../generator/src/games/sudoku/types";
import type { Maze } from "../../../generator/src/games/maze/types";
import type { WordSearch } from "../../../generator/src/games/word-search/types";
import type { KenKen } from "../../../generator/src/games/kenken/types";

export { SIZES };
export interface Kind {
  slug: string; name: string; what: string; emoji: string; words: string[]; grades: number[];
  group: Group | "puzzle";
  /** The game it counts for, as the rest of the site knows it. */
  game: string;
  sizes: boolean;
  only?: { label: string; all: string; options: (grade: number) => Option[] };
}
const ALL = [1, 2, 3, 4, 5, 6, 7, 8];
const puzzle = (slug: string, name: string, emoji: string, what: string, words: string[], game = slug): Kind => ({ slug, name, emoji, what, words, game, grades: ALL, group: "puzzle", sizes: false });

/** Not here: logic grids, whose clues are written by hand before a child sees them. */
export const KINDS: Kind[] = [
  ...EXERCISES.map((e): Kind => ({
    slug: e.slug, name: e.name, what: e.what, emoji: e.emoji, words: e.words, grades: gradesOf(e), group: e.group, game: "math-packet", sizes: true,
    only: e.only && { label: e.only.label, all: e.only.all, options: (g) => e.only!.options(GRADES[`g${g}`]!) },
  })),
  puzzle("math-mix", "Mixed Worksheet", "➕", "Three or four kinds of math on one sheet.", ["math worksheet", "homework"], "math-packet"),
  puzzle("sudoku", "Sudoku", "🔢", "Fill the grid. Every number once.", ["numbers"]),
  puzzle("number-cages", "Number Cages", "🧮", "Sudoku with sums.", ["sums"], "kenken"),
  puzzle("maze", "Maze", "🌀", "Find the way from start to finish.", ["path", "mazes"]),
  puzzle("word-search", "Word Search", "🔎", "Hunt for words hidden in the letters.", ["letters", "spelling"]),
];
export const GROUPS: { id: Kind["group"]; label: string }[] = [
  { id: "add", label: "Add and subtract" }, { id: "times", label: "Times, divide and fractions" }, { id: "place", label: "Numbers and place value" },
  { id: "think", label: "Stories and patterns" }, { id: "puzzle", label: "Puzzles" },
];
const BY_SLUG = new Map(KINDS.map((k) => [k.slug, k]));
export const kindOf = (slug: string | undefined): Kind | undefined => BY_SLUG.get(slug ?? "");
/** "Grades 2 to 8", "Grade 3". */
export const gradesText = (g: number[]): string => (g.length === 1 ? `Grade ${g[0]}` : `Grades ${g[0]} to ${g.at(-1)}`);

export type Made = { type: "sheet"; activities: Activity[] } | { type: "sudoku"; data: Sudoku } | { type: "maze"; data: Maze } | { type: "word-search"; data: WordSearch } | { type: "kenken"; data: KenKen };
export interface Ask { kind: Kind; grade: number; size: Size; only?: string; n: number }
const MAX_N = 999_999;

/** What the address asks for, put right where it asks for something there is not. `n` is null when a new one has to be drawn. */
export function readMake(slug: string | undefined, q: URLSearchParams): (Omit<Ask, "n"> & { n: number | null }) | null {
  const kind = kindOf(slug);
  if (!kind) return null;
  const want = Math.round(Number((q.get("grade") ?? "").replace(/^g/, ""))) || 3, lo = kind.grades[0]!, hi = kind.grades.at(-1)!;
  const grade = Math.min(hi, Math.max(lo, want)), size = kind.sizes ? SIZES.find((s) => s.id === q.get("size"))?.id ?? "m" : "m";
  const only = kind.only?.options(grade).find((o) => o.id === q.get("only"))?.id, n = q.get("n") ?? "";
  return { kind, grade, size, only, n: /^[1-9]\d{0,5}$/.test(n) ? Number(n) : null };
}
export const drawN = (rand = Math.random): number => 1 + Math.floor(rand() * MAX_N);

/** The address of a made puzzle, or (without `n`) of a new one like it. */
export function makeUrl(a: Omit<Ask, "n"> & { n?: number | null }, page: "" | "/print" | "/answer" = ""): string {
  const q = new URLSearchParams({ grade: String(a.grade) });
  if (a.kind.sizes && a.size !== "m") q.set("size", a.size);
  if (a.only) q.set("only", a.only);
  if (a.n) q.set("n", String(a.n));
  return `/make/${a.kind.slug}${page}?${q}`;
}
/** Stands for this one in a child's finished puzzles. */
export const madeId = (a: Ask): string => ["make", a.kind.slug, `g${a.grade}`, a.size, a.only ?? "mix", a.n].join(".");

export function make(a: Ask): Made {
  const { kind, grade, n } = a, slug = kind.slug;
  if (exercise(slug)) return { type: "sheet", activities: [makeExercise({ slug, grade, seed: n, size: a.size, only: a.only })] };
  const { data } = getModule(kind.game)!.generate({ difficulty: `g${grade}`, seed: n, date: "2027-01-01" });
  if (kind.game === "math-packet") return { type: "sheet", activities: (data as { activities: Activity[] }).activities };
  return { type: kind.game, data } as Made;
}
