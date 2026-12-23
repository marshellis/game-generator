// Finger Ski: turning your fingers into skis and a ski pole. No drawing in here, and tested in site/test/finger-ski.test.ts.
// Two fingers together are your skis: lean them to turn, spread them to brake, bend them to crouch, snap them straight to jump.
// A flick down of your other hand is a push with the pole.
// PRIVACY: camera pictures are read by the model on this device and thrown away. Nothing is recorded, saved or sent.
import { Tracker } from "../tracker.js";
import { Smooth } from "../gestures.js";

const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), DEG = 180 / Math.PI;
const sub = (a, b) => ({ x: a.x - b.x, y: a.y - b.y, z: (a.z || 0) - (b.z || 0) }), len = (a) => Math.hypot(a.x, a.y, a.z), gap = (a, b) => len(sub(a, b));
const angle = (a, b) => Math.acos(clamp((a.x * b.x + a.y * b.y + a.z * b.z) / (len(a) * len(b) || 1), -1, 1)) * DEG;
const PALM = [0, 5, 9, 13, 17];

/** How the two ski fingers are held. w = 21 mirrored points of one hand in 3D, p = the same points in the picture. Works with fingers pointing up, down or forward.
 *  Measured on real hand photos: 3D lean reads a 30 degree lean as 24, the picture reads 27. Tipping a hand toward the camera makes the 3D angle between
 *  two still fingers grow from 11 to 29, so the spread is measured sideways instead (gap between fingertips against the width of the palm), which tipping cannot change. */
export function readSkis(w, p = w) {
  const straight = (a) => gap(w[a], w[a + 3]) / (gap(w[a], w[a + 1]) + gap(w[a + 1], w[a + 2]) + gap(w[a + 2], w[a + 3]) || 1);
  const ext = (straight(5) + straight(9)) / 2, k = clamp((ext - 0.7) / 0.2, 0, 1); // a bent finger's tip points anywhere, so trust its first bone instead
  const way = (a) => { const t = sub(w[a + 3], w[a]), b = sub(w[a + 1], w[a]), lt = len(t) || 1, lb = len(b) || 1; return { x: (t.x / lt) * k + (b.x / lb) * (1 - k), y: (t.y / lt) * k + (b.y / lb) * (1 - k), z: (t.z / lt) * k + (b.z / lb) * (1 - k) }; };
  const a = way(5), b = way(9), both = { x: a.x + b.x, y: a.y + b.y, z: a.z + b.z }, palm = sub(w[9], w[0]);
  const reach = (tip) => gap(w[tip], w[0]), two = Math.min(reach(8), reach(12));
  const flat = (i, j) => Math.hypot(p[j].x - p[i].x, p[j].y - p[i].y), wide = flat(5, 17) || 1e-6, fx = p[8].x - p[5].x + p[12].x - p[9].x, fy = p[8].y - p[5].y + p[12].y - p[9].y, fl = Math.hypot(fx, fy) || 1e-6;
  const deep = Math.asin(clamp(both.x / (len(both) || 1), -1, 1)) * DEG, seen = Math.asin(clamp(fx / fl, -1, 1)) * DEG, trust = 0.6 * k * clamp((fl / wide - 1) / 0.8, 0, 1); // fingers pointing at the camera look short: then only 3D knows
  return { lean: seen * trust + deep * (1 - trust), ext, spread: Math.asin(clamp((flat(8, 12) - flat(5, 9)) / (1.4 * wide), -1, 1)) * DEG, fold: angle(palm, both), isSkis: ext > 0.82 && reach(16) < two * 0.88 && reach(20) < two * 0.88 };
}

export const FEEL = { gentle: 38, normal: 27, quick: 19 }, DEAD = 2; // degrees of lean for the sharpest turn, and the wobble we ignore
export class Fingers {
  constructor() { this.feel = "normal"; this.flying = false; this.reset(); }
  reset() { Object.assign(this, { rest: null, still: [], steer: 0, crouch: false, plough: false, jumps: 0, power: 0, pushes: 0, pushPower: 0, pole: 0, lean: 0, spread: 0, bend: 0, ski: null, stick: null, seen: false, shape: false, lowAt: 0, lowN: 0, wideAt: 0, swap: 0, soft: new Smooth(3.2, 0.2), held: 0, twist: null, home: null, peak: 0, bentAt: 0, needOpen: false, jumpAt: -1e9, ups: [], last: 0, tips: [], armed: true, low: 0 }); }

  /** hands = [{ w: points for angles, p: points in the picture }], both mirrored. t in ms. */
  push(hands, t) {
    hands = hands.map((h) => ({ ...h, x: PALM.reduce((s, i) => s + h.p[i].x, 0) / 5, y: PALM.reduce((s, i) => s + h.p[i].y, 0) / 5, size: Math.max(gap(h.p[0], h.p[9]), gap(h.p[5], h.p[17]) * 1.2), read: readSkis(h.w, h.p) }));
    if (hands.length > 1 && Math.hypot(hands[0].x - hands[1].x, hands[0].y - hands[1].y) < hands[0].size * 0.45) hands.length = 1; // the same hand found twice
    const [ski, stick] = this.whoIsWho(hands, t);
    this.seen = !!ski; if (ski) { this.ski = { ...ski, t }; this.skis(ski.read, t); this.hand(ski, t); } else { if (this.ski && t - this.ski.t > 350) this.steer *= 0.85; this.ups = []; this.lowN = 0; this.still.length = 0; }
    if (stick) this.flick(stick, t); else if (this.stick && t - this.stick.t > 500) { this.stick = null; this.tips = []; this.pole = 0; }
  }

  /** Which hand is the skis? Before the start it is the one showing two fingers. After that each hand keeps its job, even if one drops out for a moment. */
  whoIsWho(hands, t) {
    if (!hands.length) return [];
    const far = (h, last) => Math.hypot(h.x - last.x, h.y - last.y), fresh = (q, ms) => q && t - q.t < ms;
    if (!this.rest) { const i = hands.findIndex((h) => h.read.isSkis); return i < 0 ? [] : [hands[i], hands[1 - i]]; }
    if (hands.length === 1) { const h = hands[0]; if (fresh(this.ski, 500) || !fresh(this.stick, 500)) { if (fresh(this.ski, 500) && fresh(this.stick, 500) && far(h, this.stick) < far(h, this.ski)) return [null, h]; return fresh(this.ski, 500) || h.read.isSkis ? [h] : [null, h]; } return h.read.isSkis && far(h, this.stick) > h.size ? [h] : [null, h]; }
    let [a, b] = hands; const cost = (s, p) => (this.ski ? far(s, this.ski) : 0) + (this.stick ? far(p, this.stick) : 0); if (cost(b, a) < cost(a, b)) [a, b] = [b, a];
    if (!a.read.isSkis && b.read.isSkis) { this.swap ||= t; if (t - this.swap > 450) { this.swap = 0; this.stick = null; this.tips = []; return [b, a]; } } else this.swap = 0;
    return [a, b];
  }

  skis(r, t) {
    this.shape = r.isSkis;
    if (!this.rest) { // hold still for a moment: this is how YOU hold your skis
      if (!r.isSkis || Math.abs(r.lean) > 28 || r.spread > 17) { this.still.length = 0; this.wide = r.isSkis && r.spread > 17; return; }
      this.wide = false; this.still.push({ t, ...r }); while (this.still.length > 4 && t - this.still[0].t > 1100) this.still.shift(); const S = this.still, mean = (k) => S.reduce((s, q) => s + q[k], 0) / S.length;
      if (t - S[0].t < 650 || S.length < 4) return; const m = mean("lean"); if (S.some((q) => Math.abs(q.lean - m) > 7)) return; this.rest = { lean: m, ext: mean("ext"), spread: mean("spread"), fold: mean("fold") }; this.still = []; return;
    }
    const R = this.rest; const dt = Math.min(0.2, (t - (this.last || t)) / 1000); this.last = t;
    let now = r.lean - R.lean; const curl = (R.ext - r.ext) / 0.2, over = Math.sqrt(Math.max(0, Math.max(0, r.fold - R.fold) ** 2 - now * now)); // leaning only your fingers also changes the angle to the palm: that part is not a bend
    // bending twists the fingers a little: carry on straight through a bend, then steer from there
    if (this.crouch) { this.twist ??= now - this.held; now -= this.flying ? clamp(this.twist, -5, 5) : this.twist; } /* in the air, bending and leaning together is a trick, so only a small twist is ignored */ else { this.twist = null; if (curl > 0.3) now = this.held; else this.held = now; }
    this.lean = this.soft.push(now, t); const soon = this.lean + clamp(this.soft.dx * 0.035, -7, 7), l = clamp((Math.abs(soon) - DEAD) / (FEEL[this.feel] - DEAD), 0, 1); // aim a blink ahead, to make up for the camera's delay
    this.steer = Math.sign(soon) * l ** 1.2; // small leans are gentle, big leans are sharp
    if (Math.abs(this.lean) < 6 && !this.crouch) R.lean += this.lean * (1 - Math.exp(-dt / 6)); // hands droop as they tire: straight ahead slowly follows
    // bending at the finger joints or folding at the knuckles both count as bending your knees
    this.bend = clamp(Math.max(curl, over / 72), 0, 1.1);
    if (!this.crouch) { if (this.bend < 0.4) this.needOpen = false; this.lowN = this.bend > 0.62 && !this.needOpen ? this.lowN + 1 : 0; if (this.lowN >= 2) { this.crouch = true; this.lowAt = t; this.peak = this.bend; this.bentAt = t; } }
    else { if (this.bend >= this.peak - 0.08) { this.peak = Math.max(this.bend, this.peak - 0.01); this.bentAt = t; } // jump at the start of a snap, not when it is over
      if (this.bend < 0.45 || (this.peak - this.bend > 0.35 && t - this.bentAt < 260)) { this.crouch = false; this.needOpen = true; this.lowN = 0; this.jump(clamp(0.35 + (t - this.lowAt) / 900, 0.35, 1), t); } }
    // skis apart = snowplough
    this.spread += (r.spread - this.spread) * 0.5; const on = Math.max(12, R.spread + 8); if (this.crouch || this.bend > 0.4) { this.plough = false; this.wideAt = 0; } else if (this.spread > on) { this.wideAt ||= t; if (t - this.wideAt > 100) this.plough = true; } else if (this.spread < on - 3) { this.plough = false; this.wideAt = 0; }
  }

  jump(power, t) { if (t - this.jumpAt < 450) return; this.jumpAt = t; this.power = power; this.jumps++; }
  /** Moving the whole hand helps too: slide it sideways to turn, throw it upward to hop. */
  hand(h, t) {
    if (!this.rest) { this.home = null; return; } this.home ??= { x: h.x, t }; const dt = Math.min(0.2, (t - this.home.t) / 1000), off = (h.x - this.home.x) / h.size; this.home.t = t; this.home.x += (h.x - this.home.x) * (1 - Math.exp(-dt / 2.5));
    this.steer = clamp(this.steer + Math.sign(off) * clamp((Math.abs(off) - 0.3) * 0.45, 0, 0.6), -1, 1);
    const y = h.y / h.size; this.ups.push({ y, t }); while (t - this.ups[0].t > (this.ups.length > 2 ? 260 : 450)) this.ups.shift(); if (!this.crouch && Math.max(...this.ups.map((q) => q.y)) - y > 0.7) { this.ups = []; this.jump(0.5, t); }
  }

  /** The pole: a quick flick down with the fingertip counts once, then lift it again for the next push. */
  flick(h, t) {
    if (!this.stick || t - this.stick.t > 500) { this.tips = []; this.armed = true; } const size = this.stick ? this.stick.size + (h.size - this.stick.size) * 0.2 : h.size; this.stick = { ...h, size, t };
    const y = h.p[8].y / size; this.tips.push({ y, t }); while (t - this.tips[0].t > (this.tips.length > 2 ? 330 : 700)) this.tips.shift(); const top = Math.min(...this.tips.map((q) => q.y)), down = y - top;
    this.pole += (clamp(down / 0.8, 0, 1) - this.pole) * 0.6; if (this.armed && down > 0.42) { this.armed = false; this.low = y; this.pushes++; this.pushPower = clamp(down, 0.5, 1); } else if (!this.armed) { this.low = Math.max(this.low, y); if (this.low - y > 0.32) { this.armed = true; this.tips = [{ y, t }]; } }
  }
}

export class CameraFingers extends Tracker {
  constructor() { super("HandLandmarker", "hand_landmarker.task", "fingers", { numHands: 2, minHandDetectionConfidence: 0.5, minHandPresenceConfidence: 0.5, minTrackingConfidence: 0.5 }); this.fps = 60; this.moves = new Fingers(); this.raw = []; }
  ready() { this.moves.reset(); }
  update(t) {
    const r = this.next(t); if (!r) return; const ar = this.ar;
    this.raw = r.landmarks.map((lm, i) => ({ p: lm.map((q) => ({ x: (1 - q.x) * ar, y: q.y, z: 0 })), w: (r.worldLandmarks[i] || lm).map((q) => ({ x: -q.x, y: q.y, z: q.z })) }));
    this.moves.push(this.raw, t); if (this.moves.seen) this.lastSeen = t;
  }
}

/** The same moves from a keyboard or one finger on a touch screen. */
export class KeySkis {
  constructor(el) {
    this.kind = "keys"; this.on = false; this.moves = new Fingers(); this.down = new Set(); const m = this.moves, d = this.down;
    const KEY = { ArrowLeft: "l", KeyA: "l", ArrowRight: "r", KeyD: "r", ArrowDown: "c", KeyS: "c", ShiftLeft: "b", ShiftRight: "b", KeyB: "b" };
    const jump = () => { m.power = clamp(0.35 + (performance.now() - m.lowAt) / 900, 0.35, 1); m.jumps++; }, crouch = (v) => { if (v && !m.crouch) m.lowAt = performance.now(); if (!v && m.crouch) jump(); m.crouch = v; }, push = () => { m.pushes++; m.pushPower = 0.8; m.pole = 1; };
    addEventListener("keydown", (e) => { if (!this.on) return; if (KEY[e.code] || e.code === "Space" || e.code === "ArrowUp") e.preventDefault(); if (e.repeat) return; if (KEY[e.code]) d.add(KEY[e.code]); if (KEY[e.code] === "c") crouch(true); if (e.code === "Space") push(); if (e.code === "ArrowUp" || e.code === "KeyW") { m.power = 0.6; m.jumps++; } });
    addEventListener("keyup", (e) => { d.delete(KEY[e.code]); if (KEY[e.code] === "c" && this.on) crouch(false); }); addEventListener("blur", () => { d.clear(); m.crouch = false; });
    let from = null; el.addEventListener("pointerdown", (e) => { if (this.on) from = { x: e.clientX, y: e.clientY, t: performance.now(), far: 0 }; });
    addEventListener("pointermove", (e) => { if (!from || !this.on) return; const dx = e.clientX - from.x, dy = e.clientY - from.y; from.far = Math.max(from.far, Math.hypot(dx, dy)); this.drag = clamp(dx / 90, -1, 1); if (dy > 60) crouch(true); });
    const up = () => { if (!from) return; if (this.on && from.far < 14 && performance.now() - from.t < 300) push(); from = null; this.drag = 0; if (this.on) crouch(false); }; addEventListener("pointerup", up); addEventListener("pointercancel", up); this.drag = 0; this.last = 0;
  }
  update(t) { const m = this.moves, d = this.down, dt = Math.min(0.05, (t - this.last) / 1000); this.last = t; const want = this.drag || (d.has("r") ? 1 : 0) - (d.has("l") ? 1 : 0); m.steer += (want - m.steer) * (1 - Math.exp(-dt * 9)); m.plough = d.has("b"); m.pole *= Math.exp(-dt * 7); m.seen = true; }
}
