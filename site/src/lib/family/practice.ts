// From "needs practice" to practising it: the sheet to make for a skill at a child's level (/make).
import { kindOf, makeUrl } from "../make";
import { SKILL_BY_ID } from "./skills";

const SHEET: Record<string, [slug: string, only?: string]> = {
  "math.add": ["missing-number", "add"], "math.sub": ["missing-number", "subtract"], "math.mul": ["times-tables"], "math.div": ["missing-number", "divide"], "math.frac": ["fraction-workout"],
  "math.place": ["place-value"], "math.word": ["story-problems"], "math.order": ["hit-the-target"], "logic.seq": ["what-comes-next"],
};
/** Undefined when no sheet fits the skill at this grade. */
export function practiceUrl(skill: string, grade: number): string | undefined {
  const at = SHEET[skill]; if (!at || grade < SKILL_BY_ID.get(skill)!.grades[0]) return undefined;
  let [slug, only] = at;
  if (grade === 1 && slug === "missing-number") [slug, only] = [skill === "math.add" ? "number-bonds" : "make-it-true", undefined];
  if (grade === 3 && skill === "math.div") [slug, only] = ["times-tables", undefined]; // no sheet with ÷ before grade 4, and 9 × ? = 45 is where dividing starts
  const kind = kindOf(slug)!;
  return kind.grades.includes(grade) ? makeUrl({ kind, grade, size: "m", only }) : undefined;
}
