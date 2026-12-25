// Shared pieces of every typing screen: the text you type, the on-screen keyboard, sounds, sparks and the result card.
import { fingerFor, HOME, howTo, keyFor, ROWS, shiftSide, type Finger } from "./keys";
import type { Hit } from "./stats";
import { confetti } from "../shared/win";

export const h = <K extends keyof HTMLElementTagNameMap>(tag: K, cls = "", text?: string): HTMLElementTagNameMap[K] => {
  const e = document.createElement(tag); if (cls) e.className = cls; if (text !== undefined) e.textContent = text; return e;
};
export const button = (label: string, main: boolean, go: () => void): HTMLButtonElement => {
  const b = h("button", main ? "ty-btn ty-main" : "ty-btn", label); b.type = "button"; b.addEventListener("click", go); return b;
};
export const link = (label: string, main: boolean, href: string): HTMLAnchorElement => { const a = h("a", main ? "ty-btn ty-main" : "ty-btn", label); a.href = href; return a; };
export const calm = () => window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
export const touch = () => window.matchMedia?.("(pointer: coarse)").matches ?? false;

// ---- sound ------------------------------------------------------------------
let ac: AudioContext | null = null;
export const sound = { on: true };
function tone(freq: number, len: number, type: OscillatorType, vol: number, to = freq, wait = 0): void {
  if (!sound.on) return;
  try {
    ac ??= new AudioContext(); if (ac.state === "suspended") void ac.resume();
    const t = ac.currentTime + wait, o = ac.createOscillator(), g = ac.createGain();
    o.type = type; o.frequency.setValueAtTime(freq, t); o.frequency.exponentialRampToValueAtTime(to, t + len);
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + len);
    o.connect(g).connect(ac.destination); o.start(t); o.stop(t + len);
  } catch { /* no sound here */ }
}
export const sfx = {
  tick: () => tone(620, 0.04, "triangle", 0.05), wrong: () => tone(170, 0.12, "square", 0.04, 110),
  pop: () => { tone(480, 0.16, "triangle", 0.12, 1100); tone(160, 0.18, "sawtooth", 0.05, 50); }, hurt: () => tone(220, 0.35, "sawtooth", 0.09, 55),
  beep: () => tone(440, 0.12, "sine", 0.1), go: () => tone(880, 0.3, "sine", 0.12), win: () => [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.25, "triangle", 0.1, f, i * 0.11)),
};
export function soundButton(start: boolean, changed: (on: boolean) => void): HTMLButtonElement {
  sound.on = start;
  const b = button("", false, () => { sound.on = !sound.on; show(); changed(sound.on); b.blur(); });
  const show = () => { b.textContent = sound.on ? "🔊 Sound on" : "🔇 Sound off"; }; show();
  return b;
}

// ---- the text you type --------------------------------------------------------
export interface Typed { hits: Hit[]; ms: number }
/** One text, typed letter by letter. You go on once the letter is right, so no backspace is needed. */
export class Line {
  i = 0; hits: Hit[] = [];
  private spans: HTMLElement[] = []; private bad: string | null = null; private t0 = 0; private last = 0;
  constructor(readonly el: HTMLElement, readonly text: string, private o: { anyCase?: boolean; onHit?(h: Hit): void; onMove?(line: Line): void; onWrong?(want: string, got: string): void; onDone?(t: Typed): void }) {
    el.classList.add("ty-line"); el.replaceChildren();
    el.setAttribute("role", "group"); el.setAttribute("aria-label", `Type this: ${text}`);
    for (const word of text.split(/(?<= )/)) {
      const w = h("span", "ty-word");
      for (const ch of word) { const s = h("span", ch === " " ? "ty-ch ty-sp" : "ty-ch", ch === " " ? "\u00a0" : ch); w.append(s); this.spans.push(s); }
      el.append(w);
    }
    this.mark();
  }
  get next(): string | undefined { return this.text[this.i]; }
  /** Start the clock now (a race), not at the first letter. */
  begin(now = performance.now()): void { this.t0 ||= now; }
  get done(): boolean { return this.i >= this.text.length; }
  elapsed(now = performance.now()): number { return this.t0 ? now - this.t0 : 0; }
  private mark() { this.spans[this.i]?.classList.add("ty-now"); const s = this.spans[this.i]; if (s && this.i) s.scrollIntoView?.({ block: "nearest" }); this.o.onMove?.(this); }
  press(ch: string, now = performance.now()): boolean {
    const want = this.next; if (want === undefined) return false;
    this.t0 ||= now;
    const s = this.spans[this.i];
    if (ch !== want && !(this.o.anyCase && ch.toLowerCase() === want.toLowerCase())) {
      this.bad ??= ch; s.classList.remove("ty-shake"); void s.offsetWidth; s.classList.add("ty-shake", "ty-slip"); sfx.wrong(); this.o.onWrong?.(want, ch); return false;
    }
    const hit: Hit = { ch: want, got: this.bad, ms: this.last && !this.bad ? now - this.last : null };
    this.hits.push(hit); this.last = now; this.bad = null; this.i++;
    s.classList.remove("ty-now"); s.classList.add("ty-ok"); sfx.tick(); this.o.onHit?.(hit); this.mark();
    if (this.done) this.o.onDone?.({ hits: this.hits, ms: this.elapsed(now) });
    return true;
  }
}

// ---- the keyboard on the screen -------------------------------------------------
export class Board {
  readonly el = h("div", "ty-board"); private keys = new Map<string, HTMLElement>(); private fingers = new Map<string, HTMLElement>(); private say = h("p", "ty-say");
  constructor(hands = true) {
    const kb = h("div", "ty-keys"); kb.setAttribute("aria-hidden", "true");
    ROWS.forEach((row, i) => {
      const r = h("div", `ty-row ty-row${i}`);
      if (i === 2) r.append(this.key("shift-left", "⇧", "lp", "ty-wide"));
      for (const [k, f] of row) r.append(this.key(k, k.toUpperCase(), f, k === "f" || k === "j" ? "ty-bump" : ""));
      if (i === 2) r.append(this.key("shift-right", "⇧", "rp", "ty-wide"));
      kb.append(r);
    });
    const sp = h("div", "ty-row"); sp.append(this.key(" ", "space", "th", "ty-space")); kb.append(sp);
    this.el.append(kb);
    if (hands) {
      const box = h("div", "ty-hands"); box.setAttribute("aria-hidden", "true");
      for (const hand of [["lp", "lr", "lm", "li", "th"], ["th", "ri", "rm", "rr", "rp"]] as Finger[][]) {
        const d = h("div", "ty-hand");
        hand.forEach((f) => { const b = h("i", `ty-finger ty-f-${f}`); b.dataset.f = f.replace(/^[lr]/, ""); d.append(b); if (!(f === "th" && this.fingers.has("th"))) this.fingers.set(f, b); });
        box.append(d);
      }
      this.el.append(box, this.say);
    }
  }
  private key(k: string, label: string, f: Finger, cls: string): HTMLElement {
    const e = h("div", `ty-key ${cls}`, label); e.dataset.k = k; e.dataset.f = f.replace(/^[lr]/, ""); this.keys.set(k, e); return e;
  }
  /** Light up the key for a letter and the finger that presses it. Nothing lights up for undefined. */
  light(ch: string | undefined, say = true): void {
    for (const e of [...this.keys.values(), ...this.fingers.values()]) e.classList.remove("ty-lit");
    this.say.textContent = "";
    if (ch === undefined) return;
    const { key, shift } = keyFor(ch), f = fingerFor(ch);
    this.keys.get(key)?.classList.add("ty-lit"); if (f) this.fingers.get(f)?.classList.add("ty-lit");
    if (shift) this.keys.get(`shift-${shiftSide(ch)}`)?.classList.add("ty-lit");
    if (say) this.say.textContent = howTo(ch);
  }
  wrong(got: string): void { const e = this.keys.get(keyFor(got).key); if (!e) return; e.classList.add("ty-oops"); setTimeout(() => e.classList.remove("ty-oops"), 350); }
  /** Mark each letter with how well it is known. */
  heat(level: (k: string) => string, title: (k: string) => string): void {
    for (const [k, e] of this.keys) if (/^[a-z]$/.test(k)) { e.dataset.level = level(k); e.title = title(k); }
    this.el.classList.add("ty-heat"); this.el.firstElementChild!.removeAttribute("aria-hidden");
  }
}
export const homeNote = (): string => `Rest your fingers on ${[HOME.lp, HOME.lr, HOME.lm, HOME.li].join(" ").toUpperCase()} and ${[HOME.ri, HOME.rm, HOME.rr].join(" ").toUpperCase()} ;`;

// ---- sparks ------------------------------------------------------------------------
export class Sparks {
  private c = h("canvas", "ty-fx"); private bits: { x: number; y: number; vx: number; vy: number; t: number; col: string }[] = []; private beams: { a: [number, number]; b: [number, number]; t: number }[] = [];
  constructor(private stage: HTMLElement) { stage.append(this.c); }
  burst(x: number, y: number, cols: string[], n = 18) { if (calm()) return; for (let i = 0; i < n; i++) { const a = Math.random() * 6.28, v = 60 + Math.random() * 200; this.bits.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, t: 0.7, col: cols[i % cols.length] }); } }
  beam(a: [number, number], b: [number, number]) { this.beams.push({ a, b, t: 0.12 }); }
  private dirty = false;
  draw(dt: number) {
    if (!this.beams.length && !this.bits.length && !this.dirty) return;
    const { clientWidth: w, clientHeight: ht } = this.stage, g = this.c.getContext("2d"); if (!g) return;
    if (this.c.width !== w || this.c.height !== ht) { this.c.width = w; this.c.height = ht; }
    g.clearRect(0, 0, w, ht);
    this.beams = this.beams.filter((b) => (b.t -= dt) > 0); this.bits = this.bits.filter((b) => (b.t -= dt) > 0);
    for (const b of this.beams) { g.strokeStyle = `rgba(125,249,255,${b.t / 0.12})`; g.lineWidth = 4; g.beginPath(); g.moveTo(...b.a); g.lineTo(...b.b); g.stroke(); }
    for (const b of this.bits) { b.x += b.vx * dt; b.y += b.vy * dt; b.vy += 320 * dt; g.globalAlpha = Math.min(1, b.t * 2); g.fillStyle = b.col; g.fillRect(b.x - 3, b.y - 3, 6, 6); }
    g.globalAlpha = 1; this.dirty = this.beams.length + this.bits.length > 0; // one more pass wipes the last of them
  }
}

/** Runs `step` every frame until stopped. Pauses when the player leaves the page, and says so. */
export function loop(stage: HTMLElement, step: (dt: number) => void, resumed: () => void): { stop(): void; pause(): void; readonly paused: boolean } {
  let on = true, paused = false, last = performance.now(), cover: HTMLElement | null = null;
  const resume = () => { if (!on || !paused) return; paused = false; cover?.remove(); last = performance.now(); resumed(); };
  const pause = () => {
    if (!on || paused) return; paused = true;
    cover = h("div", "ty-cover"); cover.append(h("p", "ty-big", "Paused"), button("Keep playing", true, resume)); stage.append(cover);
    cover.querySelector("button")!.focus({ preventScroll: true });
  };
  const hidden = () => { if (document.hidden) pause(); };
  const frame = (t: number) => { if (!on) return; const dt = Math.min(0.25, (t - last) / 1000); last = t; if (!paused) step(dt); // a slow computer draws less often, at the same game speed
    requestAnimationFrame(frame); };
  document.addEventListener("visibilitychange", hidden); addEventListener("blur", pause); requestAnimationFrame(frame);
  return { stop: () => { on = false; cover?.remove(); document.removeEventListener("visibilitychange", hidden); removeEventListener("blur", pause); }, pause, get paused() { return paused; } };
}

// ---- the result card ------------------------------------------------------------------
export interface Result { emoji: string; title: string; stars?: number; facts: [string, string][]; tip?: string; news?: string; party?: boolean; actions: HTMLElement[] }
export function showResult(root: HTMLElement, r: Result): void {
  const d = h("section", "ty-result"), card = h("div", "ty-card"); d.setAttribute("role", "dialog"); d.setAttribute("aria-label", r.title);
  card.append(h("div", "ty-emoji", r.emoji), h("h2", "ty-title", r.title));
  if (r.stars !== undefined) { const s = h("p", "ty-stars", "★".repeat(r.stars) + "☆".repeat(3 - r.stars)); s.setAttribute("aria-label", `${r.stars} of 3 stars`); card.append(s); }
  if (r.news) card.append(h("p", "ty-news", r.news));
  const dl = h("dl", "ty-facts"); for (const [k, v] of r.facts) { const b = h("div"); b.append(h("dt", "", k), h("dd", "", v)); dl.append(b); } card.append(dl);
  if (r.tip) { const t = h("p", "ty-tip"); t.append(h("b", "", "Next time: "), r.tip); card.append(t); }
  const row = h("div", "ty-actions"); row.append(...r.actions); card.append(row); d.append(card); root.replaceChildren(d);
  if (r.party) { confetti(); sfx.win(); }
  // Fingers are still flying: wait before Space or Enter can press the button.
  setTimeout(() => { if (d.isConnected && !document.querySelector("[aria-modal=true]")) r.actions[0]?.focus({ preventScroll: true }); }, 900);
  d.scrollIntoView?.({ block: "nearest" });
}
export const pct = (x: number): string => `${Math.round(x * 100)}%`;
