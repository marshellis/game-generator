// The next step of a logic grid, and why. Pure. It uses only the marks on the grid and the clues, in the ways a child would.
export type Mark = "" | "x" | "o";
export interface Ref { cat: number; item: number }
export type Clue = { type: "is" | "isNot"; a: Ref; b: Ref } | { type: "eitherOr"; a: Ref; options: [Ref, Ref] } | { type: "comparative"; greater: Ref; lesser: Ref; orderedCat: number };
export interface Cell { a: number; ai: number; b: number; bi: number }
export interface LogicHint { kind: "wrong" | "clue" | "last" | "join"; cell: Cell; mark: Mark; /** Which clue, counted from 0. */ clue?: number; look: string; why: string }

export const cellId = (c: Cell) => `${c.a}-${c.ai}-${c.b}-${c.bi}`;
/** The square where two things meet. The first category is always the lower one. */
export const meet = (x: Ref, y: Ref): Cell => (x.cat < y.cat ? { a: x.cat, ai: x.item, b: y.cat, bi: y.item } : { a: y.cat, ai: y.item, b: x.cat, bi: x.item });

/** The player's own marks, with ✗ filled in along the row and column of every ○ in its block. */
export function withCrosses(own: Map<string, Mark>, cells: Cell[]): Map<string, Mark> {
  const yes = new Set<string>();
  for (const c of cells) if (own.get(cellId(c)) === "o") yes.add(`${c.a}-${c.ai}|${c.b}`).add(`${c.b}-${c.bi}|${c.a}`);
  return new Map(cells.map((c) => [cellId(c), own.get(cellId(c)) || (yes.has(`${c.a}-${c.ai}|${c.b}`) || yes.has(`${c.b}-${c.bi}|${c.a}`) ? "x" : "")]));
}

/** What is wrong is looked for in the player's own marks: a ✗ that only follows from a wrong ○ is not their mistake. */
export const wrongMarks = (own: Map<string, Mark>, cells: Cell[], right: (c: Cell) => Mark): Cell[] => cells.filter((c) => { const m = own.get(cellId(c)); return !!m && m !== right(c); });

export function logicHint(own: Map<string, Mark>, cells: Cell[], names: string[][], clues: Clue[], solution: number[][]): LogicHint | null {
  const marks = withCrosses(own, cells), C = names.length, M = names[0]!.length, items = [...Array(M).keys()];
  const at = (x: Ref, y: Ref): Mark => marks.get(cellId(meet(x, y))) ?? "";
  const name = (x: Ref) => names[x.cat]![x.item]!;
  const right = (c: Cell): Mark => (solution[c.a]!.indexOf(c.ai) === solution[c.b]!.indexOf(c.bi) ? "o" : "x"), bad = wrongMarks(own, cells, right)[0];
  if (bad) return { kind: "wrong", cell: bad, mark: right(bad), look: "One mark does not fit the clues. Look at this square again.", why: `Take this mark away. Then read the clues about ${names[bad.a]![bad.ai]} and ${names[bad.b]![bad.bi]}.` };
  /** A new ✗ or ○, if that square is still empty. */
  const fresh = (x: Ref, y: Ref) => x.cat !== y.cat && at(x, y) === "";
  const says = (i: number, x: Ref, y: Ref, mark: "x" | "o", why: string): LogicHint => ({ kind: "clue", cell: meet(x, y), mark, clue: i, look: `Read clue ${i + 1} again. It tells you something new.`, why: `${why} Put ${mark === "o" ? "○" : "✗"} where ${name(x)} and ${name(y)} meet.` });
  for (const [i, c] of clues.entries()) {
    if (c.type === "is" && fresh(c.a, c.b)) return says(i, c.a, c.b, "o", `${name(c.a)} goes with ${name(c.b)}.`);
    if (c.type === "isNot" && fresh(c.a, c.b)) return says(i, c.a, c.b, "x", `${name(c.a)} does not go with ${name(c.b)}.`);
    if (c.type === "eitherOr") {
      const cat = c.options[0].cat, out = items.find((k) => !c.options.some((o) => o.item === k) && fresh(c.a, { cat, item: k }));
      if (out !== undefined) return says(i, c.a, { cat, item: out }, "x", `${name(c.a)} goes with ${name(c.options[0])} or ${name(c.options[1])}, so nothing else.`);
    }
    if (c.type === "comparative") {
      if (fresh(c.greater, c.lesser)) return says(i, c.greater, c.lesser, "x", `${name(c.greater)} and ${name(c.lesser)} are two different ones.`);
      const ranks = (x: Ref) => (x.cat === c.orderedCat ? [x.item] : items.filter((k) => at(x, { cat: c.orderedCat, item: k }) !== "x"));
      const low = ranks(c.lesser)[0] ?? 0, high = ranks(c.greater).at(-1) ?? M - 1;
      const g = items.find((k) => k <= low && fresh(c.greater, { cat: c.orderedCat, item: k })), l = items.find((k) => k >= high && fresh(c.lesser, { cat: c.orderedCat, item: k }));
      const than = `${name(c.greater)} comes after ${name(c.lesser)} in the list ${names[c.orderedCat]!.join(", ")}.`;
      if (g !== undefined) return says(i, c.greater, { cat: c.orderedCat, item: g }, "x", than);
      if (l !== undefined) return says(i, c.lesser, { cat: c.orderedCat, item: l }, "x", than);
    }
  }
  for (let p = 0; p < C; p++) for (const pi of items) for (let q = 0; q < C; q++) {
    if (p === q) continue;
    const x = { cat: p, item: pi }, open = items.filter((k) => at(x, { cat: q, item: k }) === "");
    if (open.length === 1 && !items.some((k) => at(x, { cat: q, item: k }) === "o")) {
      const y = { cat: q, item: open[0]! };
      return { kind: "last", cell: meet(x, y), mark: "o", look: `Look at ${name(x)}. Something has only one place left.`, why: `Everything else is crossed out for ${name(x)}, so it goes with ${name(y)}. Put ○ there.` };
    }
  }
  for (let p = 0; p < C; p++) for (const pi of items) for (let q = 0; q < C; q++) for (const qi of items) for (let z = 0; z < C; z++) {
    if (p === q || q === z || p === z) continue;
    const x = { cat: p, item: pi }, y = { cat: q, item: qi };
    if (at(x, y) !== "o") continue;
    for (const k of items) {
      const w = { cat: z, item: k }, m = at(y, w);
      if (m && fresh(x, w)) return { kind: "join", cell: meet(x, w), mark: m, look: `${name(x)} goes with ${name(y)}. So what is true for ${name(y)} is true for ${name(x)}.`, why: `${name(y)} ${m === "o" ? "goes" : "does not go"} with ${name(w)}, so ${name(x)} ${m === "o" ? "does too" : "does not either"}. Put ${m === "o" ? "○" : "✗"} there.` };
    }
  }
  // Two things that have nothing left in common are two different ones.
  for (let p = 0; p < C; p++) for (const pi of items) for (let q = p + 1; q < C; q++) for (const qi of items) for (let z = 0; z < C; z++) {
    const x = { cat: p, item: pi }, y = { cat: q, item: qi };
    if (z === p || z === q || !fresh(x, y)) continue;
    if (items.every((k) => at(x, { cat: z, item: k }) === "x" || at(y, { cat: z, item: k }) === "x"))
      return { kind: "join", cell: meet(x, y), mark: "x", look: `Compare ${name(x)} with ${name(y)}. What is left for each of them?`, why: `Nothing that is left for ${name(x)} is left for ${name(y)}, so they do not go together. Put ✗ there.` };
  }
  return null;
}
