// Turns your body into moves: step or lean = change lane, jump = jump, duck = slide, both hands up = "go!" in the menus.
// PRIVACY: camera pictures are read by the model on this device and thrown away. Nothing is recorded, saved or sent.
import { Tracker } from "../tracker.js";
const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), mid = (a, b) => ({ x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 });

/** Every size below is measured in shoulder-widths, so it works the same for a small kid close up and a grown-up far away. */
export const FEEL = { step: 0.5, back: 0.3, rise: 0.3, riseIn: 260, duck: 0.45, stand: 0.27 };

/** The rules, with no camera in them (so they can be tested). push() takes mirrored points: x to the right of the screen, y down, in picture heights. */
export class Moves {
  constructor() { this.reset(); }
  reset() { this.base = null; this.still = []; this.lane = 0; this.duck = false; this.air = false; this.jumps = 0; this.jumpAt = -9999; this.landAt = -9999; this.trail = []; this.handsUp = 0; this.dx = this.dy = 0; this.seen = false; this.t = 0; }
  /** p = { nose, ls, rs, lh, rh, lw, rw }, each { x, y, v } where v is how sure the tracker is (0 to 1). null = nobody there. */
  push(p, t) {
    const dt = clamp(t - this.t, 1, 600); this.t = t; this.seen = !!p && p.ls.v > 0.5 && p.rs.v > 0.5; if (!this.seen) { this.still = []; this.handsUp = 0; return; }
    const s = mid(p.ls, p.rs), wide = Math.hypot(p.ls.x - p.rs.x, p.ls.y - p.rs.y), hips = p.lh.v > 0.5 && p.rh.v > 0.5 ? mid(p.lh, p.rh) : null, size = Math.max(wide, hips ? Math.hypot(s.x - hips.x, s.y - hips.y) * 0.62 : 0, 0.04);
    const up = p.lw.v > 0.4 && p.rw.v > 0.4 && p.lw.y < p.nose.y && p.rw.y < p.nose.y; this.handsUp = up ? this.handsUp + dt : 0;
    if (!this.base) { // stand still for a moment, so the game learns where "middle" is
      this.still.push({ x: s.x, y: s.y, size, t }); this.still = this.still.filter((q) => t - q.t < 1900 && (t - q.t < 1000 || this.still.length < 6)); const xs = this.still.map((q) => q.x), ys = this.still.map((q) => q.y), move = Math.max(Math.max(...xs) - Math.min(...xs), Math.max(...ys) - Math.min(...ys));
      if (this.still.length >= 4 && t - this.still[0].t > 700 && move < size * 0.22) { const sizes = this.still.map((q) => q.size).sort((a, b) => a - b); this.base = { x: s.x, y: s.y, size: sizes[sizes.length >> 1] }; } return;
    }
    const b = this.base; this.dx = (s.x - b.x) / b.size; this.dy = (b.y - s.y) / b.size; this.tilt = Math.atan2(p.rs.y - p.ls.y, Math.abs(p.rs.x - p.ls.x) || 1e-3);
    // lanes: where you stand is where you run (a little sticky, so you don't flicker between two)
    const { step, back } = FEEL; if (this.lane === 0) this.lane = this.dx > step ? 1 : this.dx < -step ? -1 : 0; else if (this.lane === 1 && this.dx < back) this.lane = this.dx < -step ? -1 : 0; else if (this.lane === -1 && this.dx > -back) this.lane = this.dx > step ? 1 : 0;
    // jump: going up fast from standing height. Standing up after a duck only brings you back to 0, so it is never a jump.
    this.trail.push({ y: this.dy, t }); this.trail = this.trail.filter((q) => t - q.t < Math.max(FEEL.riseIn, dt * 2.2)); const low = Math.min(...this.trail.map((q) => q.y));
    if (!this.air && t - this.jumpAt > 420 && ((this.dy > FEEL.rise && this.dy - low > FEEL.rise * 0.6) || (up && this.handsUp <= dt * 1.5 && this.wasDown))) { this.air = true; this.jumps++; this.jumpAt = t; this.duck = false; }
    if (up) this.wasDown = false; else this.wasDown = true;
    if (this.air && this.dy < FEEL.rise * 0.5) { this.air = false; this.landAt = t; }
    // duck: held as long as you stay down. Bent knees from landing don't count.
    const need = t - this.landAt < 350 || this.air ? 0.8 : FEEL.duck; if (!this.duck && this.dy < -need) this.duck = true; else if (this.duck && this.dy > -FEEL.stand) this.duck = false;
    // people drift: follow slowly while they stand normally
    const calm = Math.abs(this.dy) < 0.2 && !up, k = dt / 5000; if (calm) { b.y += (s.y - b.y) * k; b.size += (size - b.size) * k * 0.5; if (this.lane === 0 && Math.abs(this.dx) < 0.25) b.x += (s.x - b.x) * k * 0.5; }
  }
}

export class CameraBody extends Tracker {
  constructor() { super("PoseLandmarker", "pose_landmarker_lite.task", "bodies", { numPoses: 1, minPoseDetectionConfidence: 0.5, minPosePresenceConfidence: 0.5, minTrackingConfidence: 0.5 }); this.moves = new Moves(); this.pts = null; }
  ready() { this.moves.reset(); }
  update(t) {
    const res = this.next(t); if (!res) return; const lm = res.landmarks[0]; if (!lm) { this.pts = null; this.moves.push(null, t); return; }
    const P = this.pts = lm.map((p) => ({ x: (1 - p.x) * this.ar, y: p.y, v: p.visibility ?? 1 })); // mirrored: your left is the left of the screen
    this.moves.push({ nose: P[0], ls: P[12], rs: P[11], lh: P[24], rh: P[23], lw: P[16], rw: P[15] }, t); if (this.moves.seen) this.lastSeen = t;
  }
}

/** Arrow keys, WASD or swipes, with the same output as the camera. */
export class KeyBody {
  constructor(el) {
    this.kind = "keys"; const m = this.moves = { lane: 0, duck: false, jumps: 0, seen: true, base: {}, dx: 0, tilt: 0, handsUp: 0, reset() { this.lane = 0; this.duck = false; } }; this.lastSeen = Infinity; this.on = false; let from = null;
    const go = (d) => { if (!this.on) return; if (d === "l") m.lane = Math.max(-1, m.lane - 1); if (d === "r") m.lane = Math.min(1, m.lane + 1); if (d === "u") { m.jumps++; m.duck = false; } if (d === "d") { m.duck = true; clearTimeout(this.up); this.up = setTimeout(() => { if (!this.held) m.duck = false; }, 650); } }; this.go = go;
    const KEY = { ArrowLeft: "l", KeyA: "l", ArrowRight: "r", KeyD: "r", ArrowUp: "u", KeyW: "u", Space: "u", ArrowDown: "d", KeyS: "d" };
    addEventListener("keydown", (e) => { const d = KEY[e.code]; if (!d || !this.on) return; e.preventDefault(); if (e.repeat) return; if (d === "d") this.held = true; go(d); });
    addEventListener("keyup", (e) => { if (KEY[e.code] === "d") { this.held = false; if (this.on) { clearTimeout(this.up); this.up = setTimeout(() => { m.duck = false; }, 250); } } });
    el.addEventListener("pointerdown", (e) => { from = { x: e.clientX, y: e.clientY }; }); el.addEventListener("pointermove", (e) => { if (!from) return; const x = e.clientX - from.x, y = e.clientY - from.y; if (Math.max(Math.abs(x), Math.abs(y)) < 28) return; go(Math.abs(x) > Math.abs(y) ? (x > 0 ? "r" : "l") : y > 0 ? "d" : "u"); from = null; }); addEventListener("pointerup", () => { from = null; });
  }
  update() {} stop() { this.on = false; }
}
