// Keeps the game smooth: it times the frames and, on a computer that can't keep up, draws less. No drawing here.
/** From prettiest to fastest. mp = how many million dots to draw at most, shadow = shadows on, extras = drifting dust, snow and clouds. */
export const STEPS = [{ mp: 2.1, shadow: true, extras: true }, { mp: 1.45, shadow: true, extras: true }, { mp: 1, shadow: false, extras: true }, { mp: 0.7, shadow: false, extras: false }, { mp: 0.45, shadow: false, extras: false }];
const LOOK = 45, LONG = 1500, REST = 8, SLOW = 21; // frames in one look, or this many milliseconds if that comes first; frames let go after a change; more milliseconds a frame than this is slow (60 a second is 16.7)
export class Pace {
  constructor(step = 0) { this.step = Math.min(STEPS.length - 1, Math.max(0, Math.round(step) || 0)); this.first = null; this.done = false; this.big = 0; this.clear(REST); }
  clear(rest = 0) { this.n = -rest; this.sum = 0; }
  /** One frame took ms. True when the step changed. */
  add(ms) {
    if (this.done || !(ms > 0)) return false; this.big = ms > 200 ? this.big + 1 : 0;
    if (this.big && this.big < 4) { this.n = Math.min(this.n, 0); this.sum = 0; return false; } // one long wait is a new map loading or a hidden tab; many in a row is a very slow computer
    if (++this.n <= 0) return false; this.sum += ms; if (this.n < LOOK && (this.sum < LONG || this.n < 5)) return false; const avg = this.sum / this.n; this.clear();
    if (avg <= SLOW) { this.first = null; return false; }
    this.first ??= { step: this.step, avg };
    if (this.step < STEPS.length - 1) { this.step++; this.clear(REST); return true; }
    this.done = true; if (avg < this.first.avg * 0.9 || this.first.step === this.step) return false;
    this.step = this.first.step; return true; // drawing less did not help (a screen that only shows 30 a second), so be pretty again
  }
}
/** How sharp to draw on a w × h screen: dots per screen dot. */
export const sharp = (w, h, dpr, step) => Math.min(dpr || 1, 1.75, Math.sqrt((STEPS[step].mp * 1e6) / Math.max(1, w * h)));
