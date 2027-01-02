/**
 * One exact exercise, asked for by name: "a number path for grade 4", "the 7 times table".
 * A packet (generate.ts) is a mix somebody else chose; this is the one the person wants, as many as they want, new each seed.
 * Pure, so the site makes them on demand (site/src/lib/make.ts).
 */
import { makeRng, shuffle, type Rng } from "../../core/rng";
import { ACTIVITY_GENS } from "./activities";
import { GRADES, type GradeConfig } from "./grades";
import type { Activity, ActivityType, MissingNumberItem } from "./types";
import { pick } from "./util";

export type Group = "add" | "times" | "place" | "think";
export interface Option { id: string; label: string }
export interface Exercise {
  /** In the address: /make/<slug>. Never change one: people keep links. */
  slug: string;
  type: ActivityType;
  name: string;
  /** What you do in it, in one line. */
  what: string;
  /** Other names people look for it by. */
  words: string[];
  group: Group;
  emoji: string;
  /** Whole-sheet instructions, where a block's own depend on what that block drew. */
  instructions?: string;
  only?: { label: string; all: string; options: (g: GradeConfig) => Option[] };
}

type Op = GradeConfig["ops"][number];
const OPS: { id: string; op: Op; label: string }[] = [
  { id: "add", op: "+", label: "Adding" }, { id: "subtract", op: "−", label: "Subtracting" },
  { id: "multiply", op: "×", label: "Multiplying" }, { id: "divide", op: "÷", label: "Dividing" },
];
const byOp = (can: readonly Op[] = ["+", "−", "×", "÷"]): Exercise["only"] => ({
  label: "Practice", all: "A mix", options: (g) => OPS.filter((o) => can.includes(o.op) && g.ops.includes(o.op)).map(({ id, label }) => ({ id, label })),
});
const TABLES = [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];

export const EXERCISES: Exercise[] = [
  { slug: "number-path", type: "snake", group: "add", emoji: "🐍", name: "Number Path", what: "The math snake: do each step and fill the boxes.", words: ["math snake", "number snake", "snake", "chain", "trail", "running total"] },
  { slug: "missing-number", type: "missingNumber", group: "add", emoji: "❓", name: "Missing Number", what: "Find the number that makes it true: 7 + ? = 12.", words: ["fill in the blank", "equations", "addition", "subtraction", "multiplication", "division", "algebra"], only: byOp() },
  { slug: "line-it-up", type: "stdAlgorithm", group: "add", emoji: "📏", name: "Line It Up", what: "Column sums: one number above the other.", words: ["column addition", "long multiplication", "vertical", "carrying", "borrowing", "regrouping", "standard algorithm", "addition", "subtraction", "multiplication"], only: byOp(["+", "−", "×"]) },
  { slug: "make-ten", type: "makeTen", group: "add", emoji: "🔟", name: "Make 10, 20 or 100", what: "How much more makes the whole number?", words: ["make ten", "number pairs", "friends of ten", "addition"], instructions: "Fill in the number that makes each one true." },
  { slug: "number-bonds", type: "numberBond", group: "add", emoji: "🔗", name: "Number Bonds", what: "The whole is at the top. Find the missing part.", words: ["part whole", "addition", "subtraction"] },
  { slug: "make-it-true", type: "makeTrue", group: "add", emoji: "⚖️", name: "Make It True", what: "Pick the sign that makes it true: 6 ? 3 = 9.", words: ["signs", "plus minus", "operations"] },
  { slug: "find-the-sum", type: "findTheSum", group: "add", emoji: "🎯", name: "Find the Sum", what: "One number is two of the others together. Which one?", words: ["circle the sum", "addition", "multiplication"] },
  { slug: "find-the-sum-challenge", type: "sumChain", group: "add", emoji: "🏔️", name: "Find the Sum Challenge", what: "Find the sum in each group, then in your answers.", words: ["addition", "hard"] },
  { slug: "count-the-money", type: "coinBubble", group: "add", emoji: "🪙", name: "Count the Money", what: "Add up the coins.", words: ["coins", "cents", "dollars", "addition"] },
  { slug: "times-tables", type: "missingNumber", group: "times", emoji: "✖️", name: "Times Tables", what: "One table, or a mix from 2 to 12.", words: ["multiplication", "facts", "multiplication table", "fact fluency"],
    only: { label: "Table", all: "A mix", options: (g) => (g.grade >= 3 ? TABLES.map((n) => ({ id: String(n), label: `${n} times` })) : []) }, instructions: "Fill in the missing number." },
  { slug: "hit-the-target", type: "orderOfOps", group: "times", emoji: "🏹", name: "Hit the Target", what: "Put in + − × so the row makes the target.", words: ["order of operations", "pemdas", "bodmas"] },
  { slug: "fraction-workout", type: "fraction", group: "times", emoji: "🍕", name: "Fraction Workout", what: "Equal fractions, and which one is bigger.", words: ["fractions", "equivalent fractions", "comparing fractions"] },
  { slug: "place-value", type: "placeValue", group: "place", emoji: "🏠", name: "Place Value", what: "What is the underlined digit worth?", words: ["ones tens hundreds", "digits"] },
  { slug: "break-apart", type: "breakApart", group: "place", emoji: "🧱", name: "Break Apart", what: "Write the missing part: 364 = 300 + ? + 4.", words: ["expanded form", "place value"] },
  { slug: "rounding", type: "rounding", group: "place", emoji: "🎢", name: "Rounding", what: "Round to the nearest 10, 100 or 1000.", words: ["round", "estimate", "nearest"] },
  { slug: "greater-or-less", type: "comparison", group: "place", emoji: "🐊", name: "Greater, Less, or Equal", what: "Put < , > or = between the two sides.", words: ["comparing numbers", "greater than", "less than", "alligator"] },
  { slug: "match-the-value", type: "match", group: "place", emoji: "🃏", name: "Match the Value", what: "Pick the number that matches.", words: ["ten frame", "expanded form", "place value"] },
  { slug: "how-many", type: "tenFrame", group: "place", emoji: "🔵", name: "How Many?", what: "Count the dots in the frame.", words: ["counting", "ten frame", "dots"] },
  { slug: "story-problems", type: "wordProblem", group: "think", emoji: "📖", name: "Story Problems", what: "Read the story and work out the answer.", words: ["word problems"], only: byOp() },
  { slug: "what-comes-next", type: "pattern", group: "think", emoji: "➡️", name: "What Comes Next?", what: "Find the rule and the missing number.", words: ["number patterns", "sequences", "skip counting"] },
  { slug: "mystery-number", type: "mysteryNumber", group: "think", emoji: "🕵️", name: "Mystery Number", what: "Use the clues to find the one number that fits.", words: ["clues", "riddle", "even odd"] },
  { slug: "shape-sums", type: "shapeSums", group: "think", emoji: "🔺", name: "Shape Sums", what: "Each shape is a number. Find what it is worth.", words: ["algebra", "symbols", "equations"] },
  { slug: "number-square", type: "magicSquare", group: "think", emoji: "🪄", name: "Number Square", what: "Every row and column adds up to the same number.", words: ["magic square"] },
];

export const SIZES = [{ id: "s", label: "A few", blocks: 1 }, { id: "m", label: "Some", blocks: 2 }, { id: "l", label: "Lots", blocks: 4 }] as const;
export type Size = (typeof SIZES)[number]["id"];

const BY_SLUG = new Map(EXERCISES.map((e) => [e.slug, e]));
export const exercise = (slug: string): Exercise | undefined => BY_SLUG.get(slug);
const genOf = (e: Exercise) => ACTIVITY_GENS.find((a) => a.type === e.type)!;
/** The grades (1-8) this exercise is made for. */
export const gradesOf = (e: Exercise): number[] =>
  Object.values(GRADES).filter((g) => genOf(e).eligible(g) && (e.slug !== "times-tables" || g.grade >= 3)).map((g) => g.grade);

function timesTable(table: number | null, g: GradeConfig, rng: Rng): MissingNumberItem[] {
  const top = g.grade <= 3 ? 10 : 12;
  return shuffle(TABLES.filter((n) => n <= top), rng).slice(0, 6).map((n) => {
    const left = table ?? pick(rng, TABLES.filter((x) => x <= top));
    const blank = rng() < 0.7 ? "result" as const : "right" as const; // now and then backwards, which is how dividing starts
    return { left, op: "×" as const, right: n, result: left * n, blank, answer: blank === "result" ? left * n : n };
  });
}

export interface ExerciseRequest { slug: string; grade: number; seed: number; size?: Size; only?: string }

/** The same request always gives the same sheet, so its print page and its answers match it. Nothing is asked twice on one sheet. */
export function makeExercise({ slug, grade, seed, size = "m", only }: ExerciseRequest): Activity {
  const e = exercise(slug);
  if (!e || !gradesOf(e).includes(grade)) throw new Error(`no exercise "${slug}" for grade ${grade}`);
  const g = GRADES[`g${grade}`]!, rng = makeRng(seed), blocks = SIZES.find((s) => s.id === size)!.blocks;
  const choice = only && e.only?.options(g).find((o) => o.id === only) ? only : undefined, op = OPS.find((o) => o.id === choice)?.op;
  const tuned = op ? { ...g, ops: [op] } : g;
  const block = () => {
    const a = genOf(e).generate(tuned, rng);
    return e.slug === "times-tables" && a.type === "missingNumber" ? { ...a, items: timesTable(choice ? Number(choice) : null, g, rng) } : a;
  };
  const first = block(), want = first.items.length * blocks, seen = new Set<string>(), items: unknown[] = [];
  for (let i = 0, next: Activity = first; i < 24 && items.length < want; i++, next = block()) {
    for (const it of next.items) {
      const key = JSON.stringify(it);
      if (!seen.has(key) && items.length < want) { seen.add(key); items.push(it); }
    }
  }
  return { ...first, title: e.name, instructions: e.instructions ?? first.instructions, items } as Activity;
}
