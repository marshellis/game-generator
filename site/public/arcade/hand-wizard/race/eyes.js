// Which way are your eyes really looking? Only an obvious look counts: the game first learns YOUR straight, far left and far right.
import { Tracker } from "../tracker.js";
const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), DEG = 180 / Math.PI;
export const FEEL = { on: 0.6, off: 0.38, hold: 90, least: 7 }; // start steering at 60% of your farthest look, stop below 38%, after 90 ms, and never for less than 7 degrees

/** The rules, with no camera in them. push(angle, t): where the eyes point in degrees, minus = left. null = eyes shut or no face. */
export class Gaze {
  constructor() { this.reset(); }
  reset() { this.mid = 0; this.left = -22; this.right = 22; this.steer = 0; this.side = 0; this.angle = null; this.smooth = null; this.wantAt = 0; this.want = 0; this.t = 0; this.blindAt = 0; this.seen = false; }
  /** Learn from three looks. Returns false when the looks were too small to tell apart (then ask again). */
  teach(mid, left, right) { if (!(mid - left >= FEEL.least + 1) || !(right - mid >= FEEL.least + 1)) return false; this.mid = mid; this.left = Math.max(left, mid - 38); this.right = Math.min(right, mid + 38); return true; }
  /** -1 = as far left as you showed me, 1 = as far right */
  level(a) { const d = a - this.mid; return clamp(d < 0 ? d / (this.mid - this.left) : d / (this.right - this.mid), -1.3, 1.3); }
  push(angle, t) {
    const dt = clamp(t - this.t, 1, 400); this.t = t; if (angle == null) { if (!this.blindAt) this.blindAt = t; if (t - this.blindAt > 350) { this.side = this.steer = 0; this.seen = false; } return; } // a blink changes nothing
    this.blindAt = 0; this.seen = true; this.angle = angle; this.smooth = this.smooth == null ? angle : this.smooth + (angle - this.smooth) * (1 - Math.exp(-dt / 55)); const k = this.look = this.level(this.smooth), far = Math.abs(this.smooth - this.mid) >= FEEL.least, dir = Math.sign(k);
    if (this.side && (dir !== this.side || Math.abs(k) < FEEL.off)) this.side = 0; const want = far && Math.abs(k) >= FEEL.on ? dir : 0; if (want !== this.want) { this.want = want; this.wantAt = t; } if (want && want !== this.side && t - this.wantAt >= FEEL.hold) this.side = want;
    this.steer = this.side * (this.side ? clamp(0.55 + (Math.abs(k) - FEEL.on) * 1.1, 0.45, 1) : 0);
  }
}

// Points on the face mesh: both corners and the coloured part (iris) of each eye.
const EYES = [{ a: 33, b: 133, iris: 468, top: 159, low: 145 }, { a: 362, b: 263, iris: 473, top: 386, low: 374 }];
/** Eye direction in degrees from the mesh points (p: x to the right of the camera picture, y down, same units), plus how open the eyes are. Minus = the player's left. */
export function eyeAngle(p) {
  let sum = 0, open = 0; for (const e of EYES) { const ax = p[e.a], bx = p[e.b], dx = bx.x - ax.x, dy = bx.y - ax.y, w = Math.hypot(dx, dy) || 1e-6, i = p[e.iris], k = ((i.x - ax.x) * dx + (i.y - ax.y) * dy) / (w * w) - 0.5; sum += k; open += Math.hypot(p[e.top].x - p[e.low].x, p[e.top].y - p[e.low].y) / w; }
  return { angle: -Math.asin(clamp(sum / 2 / 0.42, -0.95, 0.95)) * DEG, open: open / 2 }; // camera pictures are not mirrored, so flip
}
export class CameraEyes extends Tracker {
  constructor() { super("FaceLandmarker", "face_landmarker.task", "eyes", { numFaces: 1, outputFaceBlendshapes: true, outputFacialTransformationMatrixes: true, minFaceDetectionConfidence: 0.5, minFacePresenceConfidence: 0.5, minTrackingConfidence: 0.5 }); this.gaze = new Gaze(); this.pts = null; this.mouth = 0; this.raw = null; }
  update(t) {
    const res = this.next(t); if (!res) return; const lm = res.faceLandmarks[0]; if (!lm) { this.pts = null; this.raw = null; this.mouth = 0; this.gaze.push(null, t); return; }
    const flat = lm.map((p) => ({ x: p.x * this.ar, y: p.y })); this.pts = flat; const e = eyeAngle(flat), m = res.facialTransformationMatrixes?.[0]?.data, shape = {}; for (const c of res.faceBlendshapes?.[0]?.categories || []) shape[c.categoryName] = c.score;
    // Turning your head while still watching the road is not looking away: add the head's turn to the eyes' turn to get where you really look.
    const head = m ? -Math.atan2(m[8], m[10]) * DEG : 0, soft = ((shape.eyeLookOutRight || 0) + (shape.eyeLookInLeft || 0) - (shape.eyeLookOutLeft || 0) - (shape.eyeLookInRight || 0)) * 0.5 * 34, shut = (shape.eyeBlinkLeft || 0) > 0.55 && (shape.eyeBlinkRight || 0) > 0.55;
    this.head = head; this.raw = shut || e.open < 0.08 ? null : e.angle * 0.55 + soft * 0.45 + head; this.mouth = shape.jawOpen || 0; this.lastSeen = t; this.gaze.push(this.raw, t);
  }
}
/** Arrow keys or holding a side of the screen, with the same output. */
export class KeyEyes {
  constructor(el) {
    this.kind = "keys"; const g = this.gaze = { steer: 0, look: 0, side: 0, seen: true }, down = new Set(), touch = new Map(); this.mouth = 0; this.lastSeen = Infinity; const set = () => { const l = down.has("l") || [...touch.values()].includes("l"), r = down.has("r") || [...touch.values()].includes("r"); g.side = (r ? 1 : 0) - (l ? 1 : 0); g.steer = g.look = g.side; this.mouth = down.has("t") ? 1 : 0; };
    const KEY = { ArrowLeft: "l", KeyA: "l", ArrowRight: "r", KeyD: "r", Space: "t", ArrowUp: "t" }; this.release = () => { down.clear(); touch.clear(); set(); };
    addEventListener("keydown", (e) => { if (KEY[e.code] && this.on) { e.preventDefault(); down.add(KEY[e.code]); set(); } }); addEventListener("keyup", (e) => { if (KEY[e.code]) { down.delete(KEY[e.code]); set(); } }); el.addEventListener("pointerdown", (e) => { touch.set(e.pointerId, e.clientX < innerWidth / 2 ? "l" : "r"); set(); }); for (const n of ["pointerup", "pointercancel"]) addEventListener(n, (e) => { touch.delete(e.pointerId); set(); });
  }
  update() {} stop() { this.on = false; this.release(); }
}
