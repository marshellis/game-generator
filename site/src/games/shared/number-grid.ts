// site/src/games/shared/number-grid.ts
// Shared controller for "fill an N×N grid with 1–N" games (Sudoku, KenKen).
// Handles selection, conflict highlighting, the on-screen number pad (with
// used-digit dimming), keyboard entry (type / erase / arrow-move), check/clear/
// reveal, localStorage, and the win splash. Each game supplies only what differs.

import { celebrate, countHint } from "./win";
import { numberHint, peers, where, type Group, type Unit } from "./hints";

export interface NumberGridConfig {
  /** Root element selector, e.g. ".sudoku". */
  rootSel: string;
  /** Cell selector within the root, e.g. ".sudoku-cell". */
  cellSel: string;
  /** localStorage key (already namespaced + id'd). */
  storageKey: string;
  size: number;
  solution: number[][];
  /** Starting grid: givens copy (Sudoku) or zeros (KenKen). */
  initialValues: number[][];
  /** Editable cells accept input; non-editable (givens) are locked. */
  editable: (r: number, c: number) => boolean;
  /** Set of "r,c" cells currently in conflict (row/col/box repeats). */
  conflicts: (values: number[][]) => Set<string>;
  /** Extra win condition beyond "full + no conflicts" (KenKen cages). */
  extraSolved?: (values: number[][]) => boolean;
  /** Where a number may stand only once. For hints, and for rubbing out notes. */
  units: Unit[];
  /** Squares with a sum of their own. A full one that misses its target lights up like a repeat does. */
  groups?: Group[];
  /** Check-button feedback wording (games phrase repeats differently). */
  messages: { repeat: string; extraFail?: string };
}

export function initNumberGrid(cfg: NumberGridConfig): void {
  const root = document.querySelector<HTMLElement>(cfg.rootSel);
  if (!root) return;
  const result = document.querySelector<HTMLElement>("#result");
  const cellEls = Array.from(root.querySelectorAll<HTMLElement>(cfg.cellSel));
  const numEls = Array.from(root.querySelectorAll<HTMLButtonElement>(".num"));
  const checkBtn = document.querySelector<HTMLButtonElement>("#check");
  const clearBtn = document.querySelector<HTMLButtonElement>("#clear");
  const revealBtn = document.querySelector<HTMLButtonElement>("#reveal");

  const { size, solution, editable, conflicts } = cfg;
  const extraSolved = cfg.extraSolved ?? (() => true);
  const values = cfg.initialValues.map((r) => r.slice());
  const notes = values.map((r) => r.map(() => 0)); // bit n: the small number n
  const past: string[] = [];
  const notesBtn = document.querySelector<HTMLButtonElement>("#notes"), undoBtn = document.querySelector<HTMLButtonElement>("#undo"), hintBtn = document.querySelector<HTMLButtonElement>("#hint");
  let noting = false, lit = new Set<string>(), told = "";
  let selected: { r: number; c: number } | null = null;
  let revealed = false;

  const snapshot = () => JSON.stringify({ v: values, n: notes });
  const save = () => localStorage.setItem(cfg.storageKey, snapshot());
  /** Put a saved grid back. Before there were notes, only the numbers were saved. */
  const restore = (raw: string) => {
    const s = JSON.parse(raw), v = Array.isArray(s) ? s : s?.v, n = Array.isArray(s) ? null : s?.n;
    if (!Array.isArray(v) || v.length !== size) return;
    for (let r = 0; r < size; r++) for (let c = 0; c < size; c++) if (editable(r, c)) { values[r]![c] = v[r]?.[c] ?? 0; notes[r]![c] = n?.[r]?.[c] ?? 0; }
  };
  const remember = () => { past.push(snapshot()); if (past.length > 200) past.shift(); };
  /** Repeats, and full cages that miss their target. */
  const misfits = () => {
    const bad = conflicts(values);
    for (const g of cfg.groups ?? []) { const ns = g.cells.map((a) => values[a.r]![a.c]!); if (!ns.includes(0) && !g.fits(ns)) for (const a of g.cells) bad.add(`${a.r},${a.c}`); }
    return bad;
  };
  const write = (el: HTMLElement, value: number, small: number) => {
    const box = el.querySelector<HTMLElement>(".val") ?? el;
    if (value || !small) { box.textContent = value ? String(value) : ""; return; }
    const grid = document.createElement("span"); grid.className = "small-numbers";
    for (let n = 1; n <= size; n++) { const s = document.createElement("span"); s.textContent = small & (1 << n) ? String(n) : ""; grid.append(s); }
    box.replaceChildren(grid);
  };
  const load = () => {
    try {
      const raw = localStorage.getItem(cfg.storageKey);
      if (raw) restore(raw);
    } catch { /* ignore */ }
  };

  const render = () => {
    const grid = revealed ? solution : values;
    const bad = revealed ? new Set<string>() : misfits();
    const same = !revealed && selected ? values[selected.r]![selected.c]! : 0; // light up every one of the same number
    for (const el of cellEls) {
      const r = +el.dataset.r!, c = +el.dataset.c!;
      write(el, grid[r]![c]!, revealed ? 0 : notes[r]![c]!);
      el.classList.toggle("bg-bad-bg", bad.has(`${r},${c}`));
      el.classList.toggle("text-bad", bad.has(`${r},${c}`));
      // Selected cell: bold inset ring + a clear fill so "click a cell, then type"
      // is obvious. Inline background beats the bg-* utilities; inset ring can't
      // be clipped by neighbouring cells.
      const isSel = !revealed && selected?.r === r && selected?.c === c;
      el.classList.toggle("ring-2", isSel);
      el.classList.toggle("ring-inset", isSel);
      el.classList.toggle("ring-brand-500", isSel);
      el.style.backgroundColor = isSel ? "var(--color-brand-100)" : bad.has(`${r},${c}`) ? "" : lit.has(`${r},${c}`) ? "var(--note-bg)" : same && grid[r]![c] === same ? "var(--color-slate-200)" : "";
      if (editable(r, c) && !revealed) el.classList.add("cursor-pointer");
    }
    if (undoBtn) undoBtn.disabled = revealed || !past.length;
    // Dim number-pad keys already placed `size` times — nothing left to enter.
    const counts = new Array(size + 1).fill(0);
    for (const row of values) for (const v of row) counts[v]!++;
    for (const btn of numEls) {
      const n = +btn.dataset.n!;
      if (n === 0) continue; // Erase is always available
      btn.disabled = !revealed && counts[n]! >= size;
      btn.classList.toggle("opacity-30", btn.disabled);
    }
  };

  const blanks = () => {
    let n = 0;
    for (let r = 0; r < size; r++) for (let c = 0; c < size; c++) if (values[r]![c]! === 0) n++;
    return n;
  };
  const isSolved = () => blanks() === 0 && conflicts(values).size === 0 && extraSolved(values);

  // Set the selected cell (n = 0 erases). Locked cells are immutable.
  const setValue = (n: number) => {
    if (revealed || !selected || !editable(selected.r, selected.c)) return;
    const { r, c } = selected;
    if (noting && n) {
      if (values[r]![c]) { if (result) result.textContent = "Erase the number first. Then you can write notes here."; return; }
      remember(); notes[r]![c]! ^= 1 << n;
    } else {
      if (values[r]![c] === n && !notes[r]![c]) return;
      remember(); values[r]![c] = n; notes[r]![c] = 0;
      if (n) for (const p of peers(cfg.units, selected)) notes[p.r]![p.c]! &= ~(1 << n); // it cannot go there any more
    }
    lit.clear(); told = "";
    save();
    if (result) result.textContent = "";
    render();
    if (isSolved()) { if (result) result.textContent = "🎉 Solved!"; celebrate("🎉 Solved!"); }
  };
  // Move the selection with arrow keys, clamped to the grid.
  const move = (dr: number, dc: number) => {
    const r = selected ? selected.r : 0, c = selected ? selected.c : 0;
    selected = { r: Math.max(0, Math.min(size - 1, r + dr)), c: Math.max(0, Math.min(size - 1, c + dc)) };
    render();
  };

  const undo = () => {
    const was = revealed ? undefined : past.pop();
    if (!was) return;
    restore(was); save(); lit.clear(); told = "";
    if (result) result.textContent = "";
    render();
  };
  const setNoting = (on: boolean) => { noting = on; notesBtn?.setAttribute("aria-pressed", String(on)); };
  // First press: where to look. Second press: why. The player writes the number.
  const hint = () => {
    if (revealed || !result) return;
    const h = numberHint(values, { size, solution, units: cfg.units, groups: cfg.groups });
    if (!h) { result.textContent = "Every square is right."; return; }
    const key = `${h.kind}:${h.at.r},${h.at.c}`, again = told === key;
    told = key; if (!again) countHint();
    lit = new Set((again ? [h.at] : h.area).map((a) => `${a.r},${a.c}`));
    if (again || h.area.length === 1) selected = { ...h.at }; else selected = null;
    result.textContent = again ? h.why : `${h.look} Press Hint again for more.`;
    const spot = document.createElement("span"); spot.className = "sr-only"; spot.textContent = ` ${where(again ? h.at : h.area[0]!)}`; result.append(spot);
    render();
  };
  notesBtn?.addEventListener("click", () => setNoting(!noting));
  undoBtn?.addEventListener("click", undo);
  hintBtn?.addEventListener("click", hint);

  cellEls.forEach((el) => el.addEventListener("click", () => {
    const r = +el.dataset.r!, c = +el.dataset.c!;
    if (revealed) return;
    selected = { r, c };
    render();
  }));
  numEls.forEach((btn) => btn.addEventListener("click", () => setValue(+btn.dataset.n!)));

  // Laptop: type a digit to fill, Backspace/Delete/0 to erase, arrows to move.
  document.addEventListener("keydown", (e) => {
    if (revealed) return;
    const t = e.target as HTMLElement | null;
    if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA")) return;
    const k = e.key;
    if ((e.ctrlKey || e.metaKey) && k.toLowerCase() === "z") { e.preventDefault(); undo(); return; }
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (k === "ArrowUp") move(-1, 0);
    else if (k === "ArrowDown") move(1, 0);
    else if (k === "ArrowLeft") move(0, -1);
    else if (k === "ArrowRight") move(0, 1);
    else if (k.toLowerCase() === "n") setNoting(!noting);
    else if (k === "Backspace" || k === "Delete" || k === "0") setValue(0);
    else if (/^[1-9]$/.test(k) && +k <= size) setValue(+k);
    else return;
    e.preventDefault();
  });

  checkBtn?.addEventListener("click", () => {
    if (revealed || !result) return;
    if (blanks() > 0) {
      const off = values.flatMap((row, r) => row.filter((v, c) => v && v !== solution[r]![c])).length;
      result.textContent = `${blanks()} to go. ${off ? `${off} ${off === 1 ? "number does" : "numbers do"} not fit yet.` : "All good so far."}`; return;
    }
    if (conflicts(values).size > 0) { result.textContent = cfg.messages.repeat; return; }
    if (!extraSolved(values)) { result.textContent = cfg.messages.extraFail ?? cfg.messages.repeat; return; }
    result.textContent = "🎉 Solved!";
  });

  clearBtn?.addEventListener("click", () => {
    if (revealed) { if (result) result.textContent = "Hide the solution first."; return; }
    if (!values.some((row, r) => row.some((v, c) => editable(r, c) && (v || notes[r]![c])))) return;
    remember();
    for (let r = 0; r < size; r++) for (let c = 0; c < size; c++) if (editable(r, c)) { values[r]![c] = 0; notes[r]![c] = 0; }
    selected = null; lit.clear(); told = "";
    localStorage.removeItem(cfg.storageKey);
    if (result) result.textContent = "Cleared. Undo brings it back.";
    render();
  });

  revealBtn?.addEventListener("click", () => {
    revealed = !revealed; lit.clear(); told = "";
    revealBtn.setAttribute("aria-pressed", revealed ? "true" : "false");
    if (result) result.textContent = revealed ? "Showing the solution." : "";
    render();
  });

  load();
  render();
}
