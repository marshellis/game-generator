// Hints of the puzzles: following them always finishes the puzzle, and what they say is true.
import { describe, it, expect } from "vitest";
import fs from "node:fs";
import { boxes, numberHint, rowsAndColumns, type Rules } from "../src/games/shared/hints";
import { cageFits } from "../src/games/kenken/grid";
import { cellId, logicHint, withCrosses, type Cell, type Clue, type Mark } from "../src/games/logic-grid/deduce";
import { corridorPath } from "../src/games/maze/grid";
import { TIPS } from "../src/games/math-packet/tips";
import { EXERCISES } from "../../generator/src/games/math-packet/exercises";

const load = (dir: string) => { const at = new URL(`../src/content/${dir}/`, import.meta.url); return fs.readdirSync(at).filter((f) => f.endsWith(".json")).map((f) => JSON.parse(fs.readFileSync(new URL(f, at), "utf8"))); };

describe("number hints", () => {
  const follow = (start: number[][], rules: Rules) => {
    const v = start.map((r) => r.slice()), kinds: string[] = [];
    for (let i = 0; i < 100; i++) { const h = numberHint(v, rules); if (!h) return { v, kinds }; expect(h.n).toBe(rules.solution[h.at.r]![h.at.c]); kinds.push(h.kind); v[h.at.r]![h.at.c] = h.n; }
    throw new Error("never ends");
  };
  it("every sudoku on the site can be finished with them, and almost every step has a reason", () => {
    let steps = 0, tricky = 0;
    for (const p of load("sudokus")) { const r = follow(p.givens, { size: p.size, solution: p.solution, units: [...rowsAndColumns(p.size), ...boxes(p.size, p.boxW, p.boxH)] }); expect(r.v).toEqual(p.solution); steps += r.kinds.length; tricky += r.kinds.filter((k) => k === "tricky").length; }
    console.log(`sudoku: ${tricky} of ${steps} steps without a reason`); expect(tricky / steps).toBeLessThan(0.05);
  });
  it("every number cages puzzle too", () => {
    let steps = 0, tricky = 0;
    for (const p of load("kenkens")) { const zero = p.solution.map((r: number[]) => r.map(() => 0)); const r = follow(zero, { size: p.size, solution: p.solution, units: rowsAndColumns(p.size), groups: p.cages.map((c: any) => ({ cells: c.cells, fits: (ns: number[]) => cageFits(c, ns) })) }); expect(r.v).toEqual(p.solution); steps += r.kinds.length; tricky += r.kinds.filter((k) => k === "tricky").length; }
    console.log(`cages: ${tricky} of ${steps} steps without a reason`); expect(tricky / steps).toBeLessThan(0.25);
  });
  it("boxes cover the grid once, for boxes that are not square too", () => { const b = boxes(6, 3, 2); expect(b.map((u) => u.cells.length)).toEqual([6, 6, 6, 6, 6, 6]); expect(new Set(b.flatMap((u) => u.cells.map((c) => `${c.r},${c.c}`))).size).toBe(36); expect(b[0]!.cells.at(-1)).toEqual({ r: 1, c: 2 }); });
  it("a wrong number comes first, and the hint does not say the right one", () => {
    const p = load("sudokus")[0], v = p.givens.map((r: number[]) => r.slice()), r = v.findIndex((x: number[]) => x.includes(0)), c = v[r].indexOf(0), right = p.solution[r][c];
    v[r][c] = (right % p.size) + 1;
    const h = numberHint(v, { size: p.size, solution: p.solution, units: rowsAndColumns(p.size) })!;
    expect(h.kind).toBe("wrong"); expect(h.look + h.why).not.toContain(String(right));
  });
});

describe("logic grid", () => {
  it("every puzzle on the site can be finished with its hints, each of them true", () => {
    const stuck: string[] = [];
    for (const p of load("puzzles")) {
      const names: string[][] = p.categories.map((c: any) => c.items), clues: Clue[] = p.clues.map((c: any) => c.structured), cells: Cell[] = [], own = new Map<string, Mark>();
      for (let a = 0; a < names.length; a++) for (let b = a + 1; b < names.length; b++) for (let ai = 0; ai < names[0]!.length; ai++) for (let bi = 0; bi < names[0]!.length; bi++) cells.push({ a, ai, b, bi });
      const right = (c: Cell): Mark => (p.solution[c.a].indexOf(c.ai) === p.solution[c.b].indexOf(c.bi) ? "o" : "x");
      for (;;) { const h = logicHint(own, cells, names, clues, p.solution); if (!h) break; expect(h.kind).not.toBe("wrong"); expect(h.mark, `${p.id}: ${h.why}`).toBe(right(h.cell)); own.set(cellId(h.cell), h.mark); }
      const m = withCrosses(own, cells); if (!cells.every((c) => m.get(cellId(c)) === right(c))) stuck.push(p.id);
    }
    expect(stuck).toEqual([]);
  });
  it("one wrong ○ is one mistake, and the hint points at it and not at a ✗ that came with it", () => {
    for (const p of load("puzzles")) {
      const names: string[][] = p.categories.map((c: any) => c.items), cells: Cell[] = [];
      for (let a = 0; a < names.length; a++) for (let b = a + 1; b < names.length; b++) for (let ai = 0; ai < names[0]!.length; ai++) for (let bi = 0; bi < names[0]!.length; bi++) cells.push({ a, ai, b, bi });
      for (const c of cells) if (p.solution[c.a].indexOf(c.ai) !== p.solution[c.b].indexOf(c.bi)) { const h = logicHint(new Map([[cellId(c), "o"]]), cells, names, p.clues.map((x: any) => x.structured), p.solution)!; expect([h.kind, cellId(h.cell)]).toEqual(["wrong", cellId(c)]); }
    }
  });
  it("an ○ crosses out the rest of its row and column in that block, and nothing else", () => {
    const cells: Cell[] = []; for (const [a, b] of [[0, 1], [0, 2]] as const) for (let ai = 0; ai < 3; ai++) for (let bi = 0; bi < 3; bi++) cells.push({ a, ai, b, bi });
    const m = withCrosses(new Map([["0-0-1-1", "o"]]), cells);
    expect([...m].filter(([, v]) => v === "x").map(([k]) => k).sort()).toEqual(["0-0-1-0", "0-0-1-2", "0-1-1-1", "0-2-1-1"]);
  });
});

it("a maze with two ways round does not send a child back from the longer one", () => {
  // A ring of 2 by 3 squares: the finish is one step right of the start, or four steps round.
  const open = [[2 | 4, 8 | 4], [1 | 4, 1 | 4], [1 | 2, 1 | 8]], trail = [{ r: 0, c: 0 }, { r: 1, c: 0 }], end = { r: 0, c: 1 };
  expect(corridorPath(open, trail[1]!, end, 6)![0]).toEqual({ r: 0, c: 0 });
  expect(corridorPath(open, trail[1]!, end, 6, trail)![0]).toEqual({ r: 2, c: 0 });
});

it("every kind of exercise has one line on how to do it", () => {
  const src = fs.readFileSync(new URL("../src/components/MathPacket.astro", import.meta.url), "utf8"), kinds = [...src.matchAll(/act\.type === "(\w+)"/g)].map((m) => m[1]!);
  expect(EXERCISES.length).toBeGreaterThan(15); expect(kinds.length).toBeGreaterThan(20);
  for (const k of kinds) expect(TIPS[k], k).toBeTruthy();
  for (const t of Object.values(TIPS)) expect(t.length).toBeLessThan(150);
});
