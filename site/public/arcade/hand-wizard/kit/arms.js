// Where your two hands are, measured in shoulder-widths from the middle of your chest. Used by Blade Storm, Dragon Wings and Super Goalie.
// PRIVACY: camera pictures are read by the model on this device and thrown away. Nothing is recorded, saved or sent.
import { Tracker } from "../tracker.js";
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const hand = (x) => ({ x, y: -1, ext: 0.7, vx: 0, vy: 0, seen: false, t: 0 });

/** The rules, with no camera in them. Points are mirrored (x to the right of the screen, y down, in picture heights). */
export class Arms {
  constructor() { this.reset(); }
  reset() { this.base = null; this.still = []; this.hands = [hand(-0.8), hand(0.8)]; this.handsUp = 0; this.seen = false; this.t = 0; this.dx = this.dy = this.hx = this.hy = this.tilt = 0; }
  /** p = { nose, ls, rs, lh, rh, l, r }: l and r are the hands on the left and right of the screen. v = how sure the tracker is. null = nobody there. */
  push(p, t) {
    const dt = clamp(t - this.t, 1, 600); this.t = t; this.seen = !!p && p.ls.v > 0.5 && p.rs.v > 0.5; if (!this.seen) { this.still = []; this.handsUp = 0; for (const h of this.hands) if (t - h.t > 300) { h.seen = false; h.vx = h.vy = 0; } return; }
    const mx = (p.ls.x + p.rs.x) / 2, my = (p.ls.y + p.rs.y) / 2, wide = Math.hypot(p.ls.x - p.rs.x, p.ls.y - p.rs.y), hips = p.lh && p.lh.v > 0.6 && p.rh.v > 0.6 ? Math.hypot(mx - (p.lh.x + p.rh.x) / 2, my - (p.lh.y + p.rh.y) / 2) * 0.62 : 0, size = Math.max(wide, hips, 0.04);
    const up = p.l.v > 0.4 && p.r.v > 0.4 && p.l.y < p.nose.y && p.r.y < p.nose.y; this.handsUp = up ? this.handsUp + dt : 0;
    if (!this.base) { this.still.push({ x: mx, y: my, size, t }); this.still = this.still.filter((q) => t - q.t < 6000 && (t - q.t < 1000 || this.still.length < 6)); const xs = this.still.map((q) => q.x), ys = this.still.map((q) => q.y), move = Math.max(Math.max(...xs) - Math.min(...xs), Math.max(...ys) - Math.min(...ys)); if (this.still.length >= 4 && t - this.still[0].t > 700 && move < size * 0.25) { const s = this.still.map((q) => q.size).sort((a, b) => a - b); this.base = { x: mx, y: my, size: s[s.length >> 1], nx: p.nose.x - mx, ny: p.nose.y - my }; } else return; }
    const b = this.base; this.dx = (mx - b.x) / b.size; this.dy = (b.y - my) / b.size;
    this.hx = (p.nose.x - b.x - b.nx) / b.size; this.hy = (b.y + b.ny - p.nose.y) / b.size; this.tilt = Math.atan2(p.rs.y - p.ls.y, p.rs.x - p.ls.x); // the head moves further than the chest when you slip a punch
    [p.l, p.r].forEach((q, i) => {
      const h = this.hands[i]; if (q.ext != null && q.v >= 0.3) h.ext = q.ext; if (q.v < 0.3) { if (t - h.t > 300) { h.seen = false; h.vx = h.vy = 0; } return; } const x = (q.x - b.x) / b.size, y = (b.y - q.y) / b.size, gap = Math.max(1, t - h.t);
      if (!h.seen) { Object.assign(h, { x, y, vx: 0, vy: 0, seen: true, t }); return; } // still hands are smoothed, fast hands are followed at once
      const far = Math.hypot(x - h.x, y - h.y), k = 1 - Math.exp(-gap / (6 + 70 * Math.exp(-far * 14))), nx = h.x + (x - h.x) * k, ny = h.y + (y - h.y) * k; h.vx = ((nx - h.x) / gap) * 1000; h.vy = ((ny - h.y) / gap) * 1000; h.x = nx; h.y = ny; h.t = t;
    });
    const k = dt / 6000; if (Math.abs(this.dx) < 0.3) b.x += (mx - b.x) * k; if (Math.abs(this.dy) < 0.25) b.y += (my - b.y) * k; b.size += (size - b.size) * k * 0.5; // people drift
  }
}
export class CameraArms extends Tracker {
  constructor() { super("PoseLandmarker", "pose_landmarker_lite.task", "bodies", { numPoses: 1, minPoseDetectionConfidence: 0.5, minPosePresenceConfidence: 0.5, minTrackingConfidence: 0.5 }); this.arms = new Arms(); this.pts = null; }
  ready() { this.arms.reset(); }
  update(t) {
    const res = this.next(t); if (!res) return; const lm = res.landmarks[0]; if (!lm) { this.pts = null; this.arms.push(null, t); return; }
    const P = this.pts = lm.map((p) => ({ x: (1 - p.x) * this.ar, y: p.y, v: p.visibility ?? 1 })), H = (w, f) => ({ x: (P[w].x + P[f].x) / 2, y: (P[w].y + P[f].y) / 2, v: P[w].v }), D = res.worldLandmarks?.[0], far = (a, b) => Math.hypot(D[a].x - D[b].x, D[a].y - D[b].y, D[a].z - D[b].z), reach = (s, w) => (D ? far(s, w) / Math.max(0.15, far(11, 12)) : 0.7); // reach: how stretched an arm is, toward the camera too. mirrored, so your left hand is on the left of the screen
    this.arms.push({ nose: P[0], ls: P[11], rs: P[12], lh: P[23], rh: P[24], l: { ...H(15, 19), ext: reach(11, 15) }, r: { ...H(16, 20), ext: reach(12, 16) } }, t); if (this.arms.seen) this.lastSeen = t;
  }
}
/** A mouse, a finger or the keyboard. x and y go from -1 to 1 across the screen (y up). */
export class Pointer {
  constructor(el) {
    this.kind = "keys"; this.on = false; this.x = this.y = 0; this.down = false; this.fresh = false; this.keys = new Set(); this.taps = 0; this.touch = matchMedia("(pointer: coarse)").matches; this.lastSeen = Infinity; const at = (e) => { this.x = (e.clientX / innerWidth) * 2 - 1; this.y = 1 - (e.clientY / innerHeight) * 2; };
    el.addEventListener("pointerdown", (e) => { this.touch = e.pointerType === "touch"; if (e.isPrimary) { at(e); this.fresh = true; } this.down = true; this.taps++; }); addEventListener("pointermove", (e) => { if (e.isPrimary) at(e); }); for (const n of ["pointerup", "pointercancel"]) addEventListener(n, (e) => { if (e.isPrimary) this.down = false; });
    addEventListener("keydown", (e) => { if (!this.on) return; if (/^Arrow|^Space$|^Key[WASDF]$/.test(e.code)) { e.preventDefault(); this.keys.add(e.code); if (!e.repeat && /ArrowUp|Space|KeyW/.test(e.code)) this.taps++; } }); addEventListener("keyup", (e) => this.keys.delete(e.code));
  }
  has(...k) { return k.some((c) => this.keys.has(c)); }
  update() {} stop() { this.on = false; this.keys.clear(); }
}
