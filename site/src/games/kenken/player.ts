// site/src/games/kenken/player.ts
import { conflicts, cageFits, cageSatisfied, type Cage } from "./grid";
import { initNumberGrid } from "../shared/number-grid";
import { rowsAndColumns } from "../shared/hints";

interface KenKenData { id: string; size: number; cages: Cage[]; solution: number[][]; }

export function initKenKen(data: KenKenData): void {
  const { size, cages, solution } = data;
  const zeros = Array.from({ length: size }, () => new Array<number>(size).fill(0));
  initNumberGrid({
    rootSel: ".kenken",
    cellSel: ".kenken-cell",
    storageKey: `kenken:${data.id}`,
    size,
    solution,
    initialValues: zeros,
    editable: () => true,
    conflicts: (values) => conflicts(values, size),
    extraSolved: (values) => cages.every((cage) => cageSatisfied(cage, values)),
    units: rowsAndColumns(size),
    groups: cages.map((cage) => ({ cells: cage.cells, fits: (ns) => cageFits(cage, ns) })),
    messages: { repeat: "A row or column repeats — keep trying!", extraFail: "A cage doesn't hit its target yet." },
  });
}
