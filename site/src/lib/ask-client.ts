// "Are you sure?", a password, one short answer, or something to know: the site's own box in place of the browser's (docs/look.md).
// A page's own script imports these; the family page's plain script finds them as window.siteAsk.
import { h } from "./studio/dom";

interface Field { label: string; kind: "password" | "pin" | "text"; value?: string; hint?: string; /** May it be sent empty? */ empty?: boolean; /** Whose password it is, for a password manager. */ user?: string }
export interface Question {
  title: string; words?: string;
  /** What the button does, in words ("Delete the account"). */
  go: string;
  /** What the way back is called. */
  back?: string;
  /** Something is gone for good after this: the button is red, and the way back has the focus. */
  gone?: boolean;
  field?: Field;
  /** A third button that changes the question: it answers with the new words. */
  other?: { label: string; next: () => string };
  /** Does it. Words back mean that it did not work: they are shown, and the box stays. */
  run?: (typed: string) => Promise<string | void> | string | void;
}

/** True when they said yes and `run` worked. Cancel, Escape and a box that was closed are false, and nothing was done. */
export function ask(q: Question): Promise<boolean> {
  return new Promise((answer) => {
    const from = document.activeElement as HTMLElement | null, words = h("p", { id: "ask-words", class: "mt-3", "aria-live": q.other ? "polite" : undefined }, q.words), no = h("p", { role: "alert", class: "said bad mt-2" });
    const f = q.field, secret = f?.kind === "password";
    const input = f && h("input", { type: secret ? "password" : "text", class: "field mt-1", autocomplete: secret ? "current-password" : "off", name: secret ? "current-password" : undefined, required: !f.empty, autocapitalize: "off", spellcheck: "false", ...(secret && { maxlength: 200 }), ...(f.kind === "pin" && { inputmode: "numeric", maxlength: 8, "data-1p-ignore": true }), "aria-describedby": f.hint ? "ask-hint" : undefined });
    if (input && f.value !== undefined) input.value = f.value;
    const go = h("button", { class: q.gone ? "btn-delete" : "btn-go" }, q.go), back = h("button", { type: "button", class: "btn-line", onclick: () => box.close() }, q.back ?? "Cancel");
    const other = q.other && h("button", { type: "button", class: "btn-line", onclick: () => { words.textContent = q.other!.next(); } }, q.other.label);
    let busy = false, yes = false;
    const send = async (e: Event) => {
      e.preventDefault(); if (busy) return; busy = go.disabled = back.disabled = true; if (other) other.disabled = true; no.textContent = "";
      let why: string | void;
      try { why = await q.run?.(input?.value ?? ""); } catch { why = "We could not reach the site. Try again."; }
      busy = go.disabled = back.disabled = false; if (other) other.disabled = false;
      if (!why) { yes = true; if (box.open) box.close(); else over(); return; }
      if (!box.open) return over();
      no.textContent = why; if (input) { input.focus(); input.select(); } else go.focus();
    };
    const over = () => { if (input) input.value = ""; box.remove(); if (from?.isConnected) from.focus(); answer(yes); };
    const box = h("dialog", { class: "dialog on-paper", "aria-labelledby": "ask-title", "aria-describedby": q.words ? "ask-words" : undefined }, h("h2", { id: "ask-title" }, q.title), q.words !== undefined && words,
      h("form", { method: "post", onsubmit: send }, secret && f.user && h("input", { type: "text", name: "email", autocomplete: "username", value: f.user, readonly: true, hidden: true }),
        f && h("label", { class: "field-label mt-4" }, f.label, input), f?.hint && h("p", { id: "ask-hint", class: "hint mt-1" }, f.hint), no, h("div", { class: "mt-4 flex flex-wrap gap-3" }, go, other, back)));
    // While it is being done there is no way back any more: Escape waits, and a box that closes anyway still gives the true answer.
    box.addEventListener("cancel", (e) => { if (busy) e.preventDefault(); });
    box.addEventListener("close", () => { if (!busy) over(); });
    document.body.append(box); box.showModal(); if (input) { input.focus(); input.select(); } else (q.gone ? back : go).focus();
  });
}
/** Something to know, with one button. */
export function tell(title: string, words?: string): Promise<void> {
  return new Promise((ok) => {
    const from = document.activeElement as HTMLElement | null, close = h("button", { type: "button", class: "btn-go mt-4", onclick: () => box.close() }, "OK");
    const box = h("dialog", { class: "dialog on-paper", "aria-labelledby": "tell-title", "aria-describedby": words ? "tell-words" : undefined }, h("h2", { id: "tell-title" }, title), words && h("p", { id: "tell-words", class: "mt-3" }, words), close);
    box.addEventListener("close", () => { box.remove(); if (from?.isConnected) from.focus(); ok(); }); document.body.append(box); box.showModal(); close.focus();
  });
}
declare global { interface Window { siteAsk?: { ask: typeof ask; tell: typeof tell } } }
if (typeof window !== "undefined") window.siteAsk = { ask, tell };
