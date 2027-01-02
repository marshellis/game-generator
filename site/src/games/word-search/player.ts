// site/src/games/word-search/player.ts
import { eq, lineBetween, matchEndpoints, wordCells, type PlacedWord, type Pos } from "./grid";
import { celebrate, countHint } from "../shared/win";

interface WordSearchData { id: string; words: PlacedWord[]; }
const storageKey = (id: string) => `word-search:${id}`;

export function initWordSearch(data: WordSearchData): void {
  const root = document.querySelector<HTMLElement>(".wordsearch");
  if (!root) return;
  const cellEls = Array.from(root.querySelectorAll<HTMLElement>(".ws-cell"));
  const wordEls = Array.from(root.querySelectorAll<HTMLElement>(".ws-word"));
  const result = document.querySelector<HTMLElement>("#result");
  const checkBtn = document.querySelector<HTMLButtonElement>("#check");
  const clearBtn = document.querySelector<HTMLButtonElement>("#clear");
  const revealBtn = document.querySelector<HTMLButtonElement>("#reveal");

  const { words } = data;
  const total = words.length;
  const found = new Set<number>();
  let first: Pos | null = null;
  let revealed = false;

  const at = (p: Pos) => cellEls.find((e) => +e.dataset.r! === p.r && +e.dataset.c! === p.c)!;
  // The component paints unsolved cells `bg-white text-slate-800`. Both base and
  // highlight are Tailwind utilities, so the one later in the stylesheet wins
  // regardless of DOM class order — `bg-white` shadowed `bg-brand-100`. Swap the
  // base classes OUT when highlighting (and back when clearing) so the colour shows.
  const BASE_CLASSES = ["bg-white", "text-slate-800"];
  const FOUND_CLASSES = ["bg-brand-100", "text-brand-800"];

  // Each word its own colour, so two that cross can be told apart. Night on any of these can be read (test/look.test.ts).
  const COLOURS = ["--color-brand-100", "--mint", "--yellow", "--sky", "--coral"];
  const paintCell = (el: HTMLElement, i: number) => { el.classList.remove(...BASE_CLASSES); el.classList.add(...FOUND_CLASSES); el.style.background = `var(${COLOURS[i % COLOURS.length]})`; el.style.color = "var(--night)"; };
  const unpaintCell = (el: HTMLElement) => { el.style.background = el.style.color = ""; el.classList.remove(...FOUND_CLASSES); el.classList.add(...BASE_CLASSES); };

  const paintWord = (i: number) => {
    for (const p of wordCells(words[i]!)) paintCell(at(p), i);
    const el = wordEls.find((e) => e.dataset.word === words[i]!.word);
    el?.classList.add("line-through", "text-slate-600");
  };

  // `ring` is a box-shadow; without lifting the cell, neighbouring grid cells paint
  // over it and the outline loses edges. `relative z-10` floats a ringed cell above
  // its neighbours so all four sides show.
  const RING_PREVIEW = ["ring-2", "ring-brand-400", "relative", "z-10"];
  const RING_SELECT = ["ring-2", "ring-brand-500", "relative", "z-10"];
  const clearRings = () => { for (const el of cellEls) el.classList.remove("ring-2", "ring-brand-400", "ring-brand-500", "relative", "z-10"); };
  const clearSelection = () => { first = null; clearRings(); };

  const status = () => {
    if (result) result.textContent = found.size === total ? "🎉 You found them all!" : `${found.size} of ${total} found.`;
  };

  const load = () => {
    try {
      const raw = localStorage.getItem(storageKey(data.id));
      if (raw) for (const i of JSON.parse(raw) as number[]) if (i >= 0 && i < total) found.add(i);
    } catch { /* ignore */ }
  };
  const save = () => localStorage.setItem(storageKey(data.id), JSON.stringify([...found]));

  const tryComplete = (a: Pos, b: Pos) => {
    const i = lineBetween(a, b) ? matchEndpoints(a, b, words) : -1;
    if (i >= 0 && !found.has(i)) {
      found.add(i); paintWord(i); save(); status();
      if (found.size === total) celebrate("🎉 You found them all!");
    } else if (result && i < 0) { result.textContent = "That is not one of the words. Look again!"; }
  };

  const cellOf = (target: EventTarget | null): Pos | null => {
    const el = (target as HTMLElement | null)?.closest?.<HTMLElement>(".ws-cell");
    return el ? { r: +el.dataset.r!, c: +el.dataset.c! } : null;
  };
  const showPreview = (a: Pos, b: Pos) => {
    clearRings();
    const line = lineBetween(a, b);
    if (!line) return;
    for (const p of line) at(p).classList.add(...RING_PREVIEW);
  };

  // Unified input: a tap (down+up on the same cell, no drag) uses the two-tap
  // model — first tap selects, second completes. A drag selects from the press
  // cell to the release cell. Both touch and mouse go through pointer events.
  let down: Pos | null = null;
  let dragged = false;

  root.addEventListener("pointerdown", (e) => {
    if (revealed) return;
    const p = cellOf(e.target);
    if (!p) return;
    down = p; dragged = false;
  });
  root.addEventListener("pointermove", (e) => {
    if (revealed || !down) return;
    const p = cellOf(document.elementFromPoint(e.clientX, e.clientY));
    if (p && !eq(p, down)) { dragged = true; showPreview(down, p); }
  });
  const finish = (e: PointerEvent) => {
    if (!down) return;
    const dn = down; down = null;
    if (revealed) { dragged = false; return; }
    const up = cellOf(document.elementFromPoint(e.clientX, e.clientY)) ?? dn;
    if (!dragged && eq(up, dn)) {
      if (!first) { clearRings(); first = dn; at(dn).classList.add(...RING_SELECT); }
      else { const a = first; clearSelection(); tryComplete(a, up); }
    } else {
      clearSelection();
      tryComplete(dn, up);
    }
    dragged = false;
  };
  root.addEventListener("pointerup", finish);
  root.addEventListener("pointercancel", () => { clearRings(); down = null; dragged = false; });

  checkBtn?.addEventListener("click", status);

  // First press: where the next word starts. Second press: which way it goes.
  let told = -1;
  document.querySelector<HTMLButtonElement>("#hint")?.addEventListener("click", () => {
    if (revealed || !result) return;
    const i = words.findIndex((_, k) => !found.has(k)), w = words[i];
    if (!w) { status(); return; }
    clearSelection(); at(w.start).classList.add(...RING_SELECT); at(w.start).scrollIntoView({ block: "nearest" }); if (told !== i) countHint();
    const dr = Math.sign(w.end.r - w.start.r), dc = Math.sign(w.end.c - w.start.c), way = [dr < 0 ? "up" : dr > 0 ? "down" : "", dc < 0 ? "left" : dc > 0 ? "right" : ""].filter(Boolean).join(" and to the ").replace(/^(left|right)$/, "to the $1");
    result.textContent = told === i ? `${w.word} goes ${way} from there.` : `${w.word} starts at the square with the ring. Press Hint again for more.`;
    told = i;
  });

  clearBtn?.addEventListener("click", () => {
    if (revealed) { if (result) result.textContent = "Hide the answers first."; return; }
    found.clear();
    localStorage.removeItem(storageKey(data.id));
    for (const el of cellEls) unpaintCell(el);
    for (const el of wordEls) el.classList.remove("line-through", "text-slate-600");
    clearSelection();
    if (result) result.textContent = "";
  });

  revealBtn?.addEventListener("click", () => {
    revealed = !revealed;
    revealBtn.setAttribute("aria-pressed", revealed ? "true" : "false");
    clearSelection();
    if (revealed) {
      for (let i = 0; i < total; i++) paintWord(i);
      if (result) result.textContent = "Showing every word.";
    } else {
      for (const el of cellEls) unpaintCell(el);
      for (const el of wordEls) el.classList.remove("line-through", "text-slate-600");
      for (const i of found) paintWord(i);
      status();
    }
  });

  load();
  for (const i of found) paintWord(i);
  status();
}
