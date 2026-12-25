// Several words at once (falling words, battle): the first letter you type picks one, and you stay on it until it is done.
import type { Hit } from "./stats";
export interface Target { word: string; i: number }
export type Press<T> = { kind: "miss"; t: T | null } | { kind: "hit" | "done"; t: T };

export class Targets<T extends Target> {
  list: T[] = []; active: T | null = null; hits: Hit[] = []; /** Keys pressed that no word starts with. */ stray = 0;
  private bad: string | null = null; private last = 0;
  /** `first` says which word wins when two start with the same letter. */
  constructor(private first: (a: T, b: T) => number = () => 0, private onHit?: (h: Hit) => void) {}
  press(raw: string, now: number): Press<T> {
    const ch = raw.toLowerCase();
    let fresh = false;
    if (!this.active) {
      const t = this.list.filter((x) => x.word[0] === ch).sort(this.first)[0];
      if (!t) { this.stray++; return { kind: "miss", t: null }; }
      this.active = t; fresh = true;
    }
    const t = this.active, want = t.word[t.i];
    if (ch !== want) { this.bad ??= ch; return { kind: "miss", t }; }
    const hit: Hit = { ch: want, got: this.bad, ms: fresh || this.bad ? null : now - this.last }; // finding the next word isn't typing speed
    this.hits.push(hit); this.onHit?.(hit); this.last = now; this.bad = null; t.i++;
    if (t.i < t.word.length) return { kind: "hit", t };
    this.remove(t); return { kind: "done", t };
  }
  /** Let go of the word, to pick another. */
  release(): T | null { const t = this.active; if (t) t.i = 0; this.active = null; this.bad = null; return t; }
  remove(t: T): void { this.list = this.list.filter((x) => x !== t); if (this.active === t) { this.active = null; this.bad = null; } }
  accuracy(): number { const n = this.hits.length + this.stray; return n ? this.hits.filter((h) => !h.got).length / n : 0; }
}
