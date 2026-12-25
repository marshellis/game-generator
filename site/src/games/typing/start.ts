// The card before a game: what it is, your grade, which letters, and Start.
import { knownKeys, type State } from "./stats";
import { pool } from "./words";
import { button, h, soundButton, touch } from "./ui";
import type { Player } from "./store";

export function gradePicker(s: State, changed: () => void): HTMLElement {
  const box = h("fieldset", "ty-grades"); box.append(h("legend", "", "Your grade"));
  for (let g = 1; g <= 8; g++) {
    const b = button(String(g), false, () => { s.grade = g; box.querySelectorAll("button").forEach((x) => x.setAttribute("aria-pressed", String(x === b))); changed(); });
    b.setAttribute("aria-label", `Grade ${g}`); b.setAttribute("aria-pressed", String(s.grade === g)); box.append(b);
  }
  return box;
}

export interface Choice { words: string[]; mine: boolean }
export function showStart(root: HTMLElement, p: Player, o: { emoji: string; title: string; how: string[]; letters?: boolean; label?: string; go(c: Choice): void }): void {
  const card = h("div", "ty-card ty-start"), s = p.state;
  card.append(h("div", "ty-emoji", o.emoji), h("h2", "ty-title", o.title));
  const ul = h("ul", "ty-how"); o.how.forEach((t) => ul.append(h("li", "", t))); card.append(ul);
  const start = button(o.label ?? "Start", true, () => { p.save(); const known = mine ? knownKeys(s) : null; o.go({ words: pool(s.grade, known), mine }); });
  start.dataset.start = "";
  const ready = () => { start.disabled = s.grade === null; };
  card.append(gradePicker(s, () => { p.save(); ready(); }));
  const known = knownKeys(s), some = [...known].filter((k) => /[a-z]/.test(k)).length;
  let mine = false;
  if (o.letters && some >= 7 && some < 26) {
    mine = true;
    const f = h("fieldset", "ty-grades"); f.append(h("legend", "", "Words made from"));
    const opts: [string, boolean][] = [["Letters I know", true], ["All letters", false]];
    for (const [t, v] of opts) { const b = button(t, false, () => { mine = v; f.querySelectorAll("button").forEach((x) => x.setAttribute("aria-pressed", String(x === b))); }); b.setAttribute("aria-pressed", String(v === mine)); f.append(b); }
    card.append(f);
  }
  if (touch()) card.append(h("p", "ty-note", "This works best with a real keyboard. On a tablet or phone, the screen keyboard opens when you press Start."));
  const row = h("div", "ty-actions"); row.append(start, soundButton(s.sound, (on) => { s.sound = on; p.save(); })); card.append(row);
  ready(); root.replaceChildren(card);
}
