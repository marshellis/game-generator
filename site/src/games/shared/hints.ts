// The next step of a number puzzle, and why it is the next step. Pure. A hint is two presses: where to look, then the reason. It never fills anything in.
export interface At { r: number; c: number }
export interface Unit { name: "row" | "column" | "box"; cells: At[] }
/** A group of squares with a sum of their own (Number Cages). */
export interface Group { cells: At[]; fits: (values: number[]) => boolean }
export interface Rules { size: number; solution: number[][]; units: Unit[]; groups?: Group[] }
export interface NumberHint { kind: "wrong" | "only" | "place" | "tricky"; at: At; n: number; /** Squares to light up on the first press. */ area: At[]; look: string; why: string }
/** For somebody who hears the page: which square it is. */
export const where = (a: At) => `Row ${a.r + 1}, column ${a.c + 1}.`;

const range = (n: number) => Array.from({ length: n }, (_, i) => i);
export const rowsAndColumns = (size: number): Unit[] => [
  ...range(size).map((r): Unit => ({ name: "row", cells: range(size).map((c) => ({ r, c })) })),
  ...range(size).map((c): Unit => ({ name: "column", cells: range(size).map((r) => ({ r, c })) })),
];
export const boxes = (size: number, w: number, h: number): Unit[] =>
  range(size).map((i): Unit => ({ name: "box", cells: range(size).map((k) => ({ r: Math.floor(i / (size / w)) * h + Math.floor(k / w), c: (i % (size / w)) * w + (k % w) })) }));

const has = (cells: At[], a: At) => cells.some((x) => x.r === a.r && x.c === a.c);
/** Every other square that may not hold the same number as this one. */
export const peers = (units: Unit[], a: At): At[] => units.filter((u) => has(u.cells, a)).flatMap((u) => u.cells.filter((x) => x.r !== a.r || x.c !== a.c));

const list = (ns: number[], word: string) => (ns.length < 2 ? ns.join("") : `${ns.slice(0, -1).join(", ")} ${word} ${ns.at(-1)}`);

/** The numbers that can still go in an empty square, by its row, column and box, and then by its cage. */
export function options(values: number[][], rules: Rules, a: At): { free: number[]; fit: number[] } {
  const open = (x: At, grid: number[][]) => { const used = new Set(peers(rules.units, x).map((p) => grid[p.r]![p.c]!)); return range(rules.size).map((i) => i + 1).filter((n) => !used.has(n)); };
  const free = open(a, values), g = rules.groups?.find((x) => has(x.cells, a));
  if (!g) return { free, fit: free };
  const grid = values.map((row) => row.slice()), rest = g.cells.filter((x) => grid[x.r]![x.c] === 0 && (x.r !== a.r || x.c !== a.c));
  const can = (i: number): boolean => {
    if (i === rest.length) return g.fits(g.cells.map((x) => grid[x.r]![x.c]!));
    const x = rest[i]!;
    for (const n of open(x, grid)) { grid[x.r]![x.c] = n; const ok = can(i + 1); grid[x.r]![x.c] = 0; if (ok) return true; }
    return false;
  };
  return { free, fit: free.filter((n) => { grid[a.r]![a.c] = n; const ok = can(0); grid[a.r]![a.c] = 0; return ok; }) };
}

export function numberHint(values: number[][], rules: Rules): NumberHint | null {
  const all = range(rules.size).flatMap((r) => range(rules.size).map((c) => ({ r, c })));
  const wrong = all.find((a) => values[a.r]![a.c] !== 0 && values[a.r]![a.c] !== rules.solution[a.r]![a.c]);
  if (wrong) {
    const n = values[wrong.r]![wrong.c]!;
    return { kind: "wrong", at: wrong, n, area: [wrong], look: "One number does not fit. Check this square again.", why: `It is not ${n}. Erase it and try again.` };
  }
  const empty = all.filter((a) => values[a.r]![a.c] === 0);
  if (!empty.length) return null;
  const can = new Map(empty.map((a) => [a, options(values, rules, a)]));
  for (const a of empty) {
    const { free, fit } = can.get(a)!;
    if (fit.length !== 1) continue;
    const n = fit[0]!, others = range(rules.size).map((i) => i + 1).filter((x) => x !== n);
    const names = rules.units.some((u) => u.name === "box") ? "row, column and box" : "row and column";
    return { kind: "only", at: a, n, area: [a], look: "Look at this square. Only one number can go here.",
      why: free.length === 1 ? `Its ${names} already have ${list(others, "and")}. So it is ${n}.` : `Its ${names} leave ${list(free, "or")}. Only ${n} works in this cage.` };
  }
  for (const u of rules.units) for (const n of range(rules.size).map((i) => i + 1)) {
    if (u.cells.some((a) => values[a.r]![a.c] === n)) continue;
    const spots = empty.filter((a) => has(u.cells, a) && can.get(a)!.fit.includes(n));
    if (spots.length === 1) return { kind: "place", at: spots[0]!, n, area: u.cells, look: `Look at this ${u.name}. Where can the ${n} go?`, why: `In this ${u.name}, the ${n} can only go in this square.` };
  }
  const a = [...empty].sort((x, y) => can.get(x)!.fit.length - can.get(y)!.fit.length)[0]!, n = rules.solution[a.r]![a.c]!;
  return { kind: "tricky", at: a, n, area: [a], look: `This part is tricky. This square is ${list(can.get(a)!.fit, "or")}.`, why: `It takes several steps to work out. This square is ${n}.` };
}
