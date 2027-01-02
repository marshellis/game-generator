import { celebrate, countHint } from "../shared/win";
import { cellId as idOf, logicHint, withCrosses, wrongMarks, type Cell, type Clue, type Mark } from "./deduce";

const CYCLE: Record<Mark, Mark> = { "": "x", x: "o", o: "" };
const glyph = (m: Mark): string => (m === "x" ? "✗" : m === "o" ? "○" : "");

// v2: the old key persisted revealed solutions, which made puzzles load pre-filled.
function storageKey(id: string): string {
  return `lg2:${id}`;
}

export function initPlayer(puzzleId: string, solution: number[][], names: string[][], clues: Clue[]): void {
  const root = document.querySelector<HTMLElement>(".logic-grid");
  if (!root || root.dataset.interactive !== "1") return;
  const cells = Array.from(root.querySelectorAll<HTMLTableCellElement>("td.cell"));
  const result = document.querySelector<HTMLElement>("#result");
  const checkBtn = document.querySelector<HTMLButtonElement>("#check");
  const clearBtn = document.querySelector<HTMLButtonElement>("#clear");
  const revealBtn = document.querySelector<HTMLButtonElement>("#reveal");

  const undoBtn = document.querySelector<HTMLButtonElement>("#undo"), hintBtn = document.querySelector<HTMLButtonElement>("#hint");
  const clueEls = Array.from(root.querySelectorAll<HTMLButtonElement>(".clue"));
  const cellOf = (c: HTMLElement): Cell => ({ a: +c.dataset.a!, ai: +c.dataset.ai!, b: +c.dataset.b!, bi: +c.dataset.bi! });
  const all = cells.map(cellOf);

  /** What the player marked. The ✗s that follow from an ○ are worked out each time and never kept, so taking the ○ away takes them away. */
  let own = new Map<string, Mark>();
  let crossed = new Set<number>();
  const past: string[] = [];
  let revealed = false, told = "";

  const cellId = (c: HTMLTableCellElement) => idOf(cellOf(c));

  const setMark = (c: HTMLTableCellElement, m: Mark) => {
    if (m) c.dataset.mark = m;
    else delete c.dataset.mark;
    c.textContent = glyph(m);
  };

  const sameEntity = (a: number, ai: number, b: number, bi: number) =>
    solution[a]!.indexOf(ai) === solution[b]!.indexOf(bi);
  const solutionMark = (c: HTMLTableCellElement): Mark =>
    sameEntity(+c.dataset.a!, +c.dataset.ai!, +c.dataset.b!, +c.dataset.bi!) ? "o" : "x";

  // --- the player's own marks live in localStorage; the revealed solution never does ---
  const snapshot = () => JSON.stringify({ ...Object.fromEntries([...own].filter(([, m]) => m)), ...Object.fromEntries([...crossed].map((i) => [`clue-${i}`, "1"])) });
  const restore = (raw: string) => {
    let state: Record<string, string> = {};
    try { state = JSON.parse(raw) ?? {}; } catch { /* start empty */ }
    own = new Map(all.map((c) => [idOf(c), (state[idOf(c)] as Mark) || ""]));
    crossed = new Set(clueEls.map((_, i) => i).filter((i) => state[`clue-${i}`]));
  };
  const saveProgress = () => localStorage.setItem(storageKey(puzzleId), snapshot());
  const light = (lit: HTMLElement | null, clue?: number) => {
    for (const c of cells) c.classList.toggle("lit", c === lit);
    clueEls.forEach((el, i) => el.classList.toggle("lit", i === clue));
  };
  const render = () => {
    const marks = withCrosses(own, all);
    for (const c of cells) { setMark(c, marks.get(cellId(c))!); c.classList.toggle("auto", !own.get(cellId(c)) && !!c.dataset.mark); }
    clueEls.forEach((el, i) => el.setAttribute("aria-pressed", String(crossed.has(i))));
    if (undoBtn) undoBtn.disabled = !past.length;
  };
  const change = (what: () => void) => {
    past.push(snapshot()); if (past.length > 300) past.shift();
    what(); told = ""; light(null); if (result) result.textContent = "";
    saveProgress(); render();
  };
  const mark = (c: HTMLTableCellElement, m: Mark) => {
    if ((own.get(cellId(c)) || "") === m) return;
    change(() => own.set(cellId(c), m));
    if (won()) {
      if (result) result.textContent = "You solved it! 🎉";
      celebrate("You solved it!");
    }
  };

  restore(localStorage.getItem(storageKey(puzzleId)) || "{}");
  render();

  // Won when every cell carries its correct mark (solutionMark is never blank).
  const won = () => cells.every((c) => ((c.dataset.mark as Mark) || "") === solutionMark(c));

  clueEls.forEach((el, i) => el.addEventListener("click", () => { if (!revealed) change(() => { if (!crossed.delete(i)) crossed.add(i); }); }));
  undoBtn?.addEventListener("click", () => {
    const was = revealed ? undefined : past.pop();
    if (!was) return;
    restore(was); told = ""; light(null); saveProgress(); render();
    if (result) result.textContent = "";
  });
  // First press: where to look. Second press: why, and which square. The player makes the mark.
  hintBtn?.addEventListener("click", () => {
    if (revealed || !result) return;
    const h = logicHint(own, all, names, clues, solution);
    if (!h) { result.textContent = "Every mark is right."; return; }
    const key = `${h.kind}:${idOf(h.cell)}`, again = told === key, el = cells.find((c) => cellId(c) === idOf(h.cell))!;
    told = key; if (!again) countHint();
    light(again || h.kind === "wrong" ? el : null, h.clue);
    if (again) el.scrollIntoView({ block: "nearest", inline: "center" });
    result.textContent = again ? h.why : `${h.look} Press Hint again for more.`;
  });

  for (const c of cells) {
    c.addEventListener("click", () => {
      if (revealed) return; // don't edit the revealed overlay
      mark(c, CYCLE[(c.dataset.mark as Mark) || ""]);
    });
    // Laptop: Tab to a cell, then press X / O / space (cycle) / Backspace (clear).
    c.tabIndex = 0;
    c.addEventListener("keydown", (e) => {
      if (revealed) return;
      const k = e.key.toLowerCase();
      let m: Mark;
      if (k === "x") m = "x";
      else if (k === "o") m = "o";
      else if (k === "backspace" || k === "delete") m = "";
      else if (k === " " || k === "enter") m = CYCLE[(c.dataset.mark as Mark) || ""];
      else return;
      e.preventDefault();
      mark(c, m);
    });
  }

  checkBtn?.addEventListener("click", () => {
    if (!result) return;
    if (revealed) { result.textContent = "Hide the solution first to check your own work."; return; }
    const marked = cells.filter((c) => c.dataset.mark).length, wrong = wrongMarks(own, all, (x) => solutionMark(cells[all.indexOf(x)]!)).length;
    if (wrong > 0) result.textContent = `${wrong} mark${wrong > 1 ? "s" : ""} ${wrong > 1 ? "don't" : "doesn't"} fit the clues yet. 🤔`;
    else if (marked < cells.length) result.textContent = "Looking good so far — keep going! ✅";
    else result.textContent = "You solved it! 🎉";
  });

  clearBtn?.addEventListener("click", () => {
    if (revealed) { if (result) result.textContent = "Hide the solution first."; return; }
    if (snapshot() === "{}") return;
    change(() => { own = new Map(); crossed = new Set(); });
    localStorage.removeItem(storageKey(puzzleId));
    if (result) result.textContent = "Cleared. Undo brings it back.";
  });

  revealBtn?.addEventListener("click", () => {
    revealed = !revealed;
    if (revealed) {
      light(null); told = "";
      for (const c of cells) { setMark(c, solutionMark(c)); c.classList.remove("auto"); }
      revealBtn.textContent = "Hide solution";
      revealBtn.setAttribute("aria-pressed", "true");
      root.dataset.revealed = "1";
      if (result) result.textContent = "Showing the answer.";
    } else {
      render();
      revealBtn.textContent = "Reveal solution";
      revealBtn.setAttribute("aria-pressed", "false");
      delete root.dataset.revealed;
      if (result) result.textContent = "";
    }
  });
}
