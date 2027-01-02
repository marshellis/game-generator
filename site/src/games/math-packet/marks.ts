// Which skill each answer on a worksheet shows, in the order the answers stand on the page (components/MathPacket.astro).
import type { Activity } from "./answers";

/** `c`: one of a chain (a number path), where a slip makes every later box wrong too, so only the first slip counts. */
export interface Field { s: string | null; c?: number }
const OP: Record<string, string> = { "+": "math.add", "−": "math.sub", "×": "math.mul", "÷": "math.div" };
const one = (s: string | null, n = 1): Field[] => Array.from({ length: n }, () => ({ s }));

export function fieldsOf(a: Activity): Field[] {
  switch (a.type) {
    case "findTheSum": case "missingNumber": case "stdAlgorithm": return a.items.map((i) => ({ s: OP[i.op]! }));
    case "makeTrue": return a.items.map((i) => ({ s: OP[i.answer]! }));
    case "makeTen": case "numberBond": case "coinBubble": return one("math.add", a.items.length);
    case "sumChain": return a.items.flatMap((i) => one("math.add", i.subClusters.length + 1));
    case "snake": return a.items.flatMap((i, c) => i.ops.slice(0, -1).map((o) => ({ s: OP[o.op]!, c }))); // the last number is given
    case "orderOfOps": return a.items.flatMap((i) => one("math.order", i.ops.length));
    case "placeValue": case "rounding": case "breakApart": return one("math.place", a.items.length);
    case "comparison": return a.items.map((i) => ({ s: /×/.test(i.leftText) ? "math.mul" : /\+/.test(i.leftText) ? "math.add" : "math.place" }));
    case "match": return a.items.map((i) => ({ s: i.prompt.kind === "expanded" ? "math.place" : null }));
    case "fraction": return one("math.frac", a.items.length);
    case "wordProblem": return one("math.word", a.items.length);
    case "pattern": return one("logic.seq", a.items.length);
    case "tenFrame": return one(null, a.items.length);
    case "mysteryNumber": return one(null, a.items.length);      // reasoning: no skill of ours says it
    case "shapeSums": return a.items.flatMap((i) => one(null, i.shapes.length));
    case "magicSquare": return a.items.flatMap((i) => one(null, i.answers.length));
  }
}

/** First verdicts, added up by skill. `undefined`: never checked. */
export function tally(fields: readonly Field[], first: readonly (boolean | undefined)[]): Record<string, { of: number; right: number }> {
  const out: Record<string, { of: number; right: number }> = {}, slipped = new Set<number>();
  fields.forEach((f, i) => {
    const ok = first[i];
    if (!f.s || ok === undefined || (f.c !== undefined && slipped.has(f.c))) return;
    if (!ok && f.c !== undefined) slipped.add(f.c);
    const m = (out[f.s] ??= { of: 0, right: 0 }); m.of++; if (ok) m.right++;
  });
  return out;
}
