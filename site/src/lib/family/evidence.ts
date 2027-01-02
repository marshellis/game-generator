// What a worksheet says about a child, skill by skill. The page sends how the FIRST check of each answer went (games/math-packet/marks.ts);
// here it becomes a few answers for knowledge tracing. Pure. Why these rules: docs/learning.md.
import { SKILL_BY_ID, stepOf } from "./skills";

export interface Mark { of: number; right: number }
export type Marks = Record<string, Mark>;
/** Skills an exercise can show. Anything else in a report is refused. */
export const MARKED = ["math.add", "math.sub", "math.mul", "math.div", "math.place", "math.frac", "math.word", "math.order", "logic.seq"] as const;
/** Twelve sums on one sheet are not twelve separate proofs: they are seconds apart and alike. */
export const PER_SHEET = 3;
const MAX_OF = 120;

/** Only known skills and whole numbers that add up, or null. */
export function readMarks(v: unknown): Marks | null {
  if (!v || typeof v !== "object" || Array.isArray(v)) return null;
  const all = Object.entries(v as Record<string, unknown>), out: Marks = {};
  if (!all.length || all.length > MARKED.length) return null;
  for (const [skill, m] of all) {
    const { of, right } = (m ?? {}) as Mark;
    if (!(MARKED as readonly string[]).includes(skill) || !Number.isInteger(of) || !Number.isInteger(right) || of < 1 || of > MAX_OF || right < 0 || right > of) return null;
    out[skill] = { of, right };
  }
  return out;
}

/** A sheet on one times table is a part of multiplication: knowing the twos is not knowing the tables. */
export const partOnly = (puzzleId: string): boolean => /^make\.times-tables\.g\d\.\w+\.\d+\./.test(puzzleId);

/** The answers to count, wrong ones first. A sheet easier than the child's level proves nothing when it is right; a harder one proves nothing when it is wrong.
 *  `part`: the sheet was on one part of the skill, so like an easier one. */
export function evidence(skill: string, sheetGrade: number, childGrade: number, m: Mark, part = false): boolean[] {
  const s = SKILL_BY_ID.get(skill)!, sheet = stepOf(s, sheetGrade), child = stepOf(s, childGrade);
  const n = Math.min(PER_SHEET, m.of), right = Math.round((n * m.right) / m.of);
  return Array.from({ length: n }, (_, i) => i >= n - right).filter((ok) => (sheet === child || ok === sheet > child) && !(part && ok));
}
