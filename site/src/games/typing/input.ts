// Turns key presses into characters, from a real keyboard or the one on a phone or tablet's screen.
export interface Keys { char(ch: string): void; back?(): void; escape?(): void }
export interface Input { focus(): void; stop(): void }
const plain = (ch: string) => ch.replace(/[\u2018\u2019]/g, "'").replace(/\u00a0/g, " ");

export function listen(on: Keys): Input {
  const box = document.createElement("input");
  Object.assign(box, { type: "text", autocomplete: "off", spellcheck: false });
  for (const [k, v] of [["autocapitalize", "off"], ["autocorrect", "off"], ["aria-label", "Type here"], ["data-typebox", ""]]) box.setAttribute(k, v);
  box.className = "ty-box";
  document.body.appendChild(box);
  let prev = "";
  const clear = () => { box.value = ""; prev = ""; };

  const key = (e: KeyboardEvent) => {
    const t = e.target as HTMLElement | null;
    if (t !== box && t?.closest?.("input, textarea, select, [contenteditable]")) return; // signing in, say
    if (document.querySelector("[aria-modal=true]") || e.ctrlKey || e.metaKey || e.altKey || e.isComposing) return;
    if (e.key === "Escape") on.escape?.();
    else if (e.key === "Backspace") { if (t !== box || !box.value) on.back?.(); }
    else if (e.key.length === 1) {
      if (e.key === " " && t !== box && t?.closest?.("button, a, summary")) return; // Space still presses a focused button
      e.preventDefault(); // so it doesn't also arrive as input, scroll the page or open "find"
      if (!e.repeat) on.char(plain(e.key));
    }
  };
  // Screen keyboards often don't say which key it was: read what landed in the box. They may rewrite the word as they go, so only take what is new.
  const typed = () => {
    const v = plain(box.value);
    if (v.length > prev.length && v.startsWith(prev)) for (const ch of v.slice(prev.length)) on.char(ch);
    else if (v.length < prev.length) on.back?.();
    prev = v;
    if (v.endsWith(" ") || v.length > 40) clear();
  };
  document.addEventListener("keydown", key);
  box.addEventListener("input", typed);
  return {
    focus: () => { clear(); box.focus({ preventScroll: true }); },
    stop: () => { document.removeEventListener("keydown", key); box.remove(); },
  };
}
