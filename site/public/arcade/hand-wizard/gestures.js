// Pure hand-shape logic: no DOM, no camera. Unit-tested in site/test/hand-wizard.test.ts.
// Landmark numbers are MediaPipe's: 0 wrist; thumb 1-4; index 5-8; middle 9-12; ring 13-16; pinky 17-20.

const d3 = (a, b) => Math.hypot(a.x - b.x, a.y - b.y, (a.z || 0) - (b.z || 0));

/** Which of the four fingers are straight? Works at any rotation: a straight finger's tip is much further from the wrist than its middle knuckle. */
export function fingersUp(lm) {
  return [[8, 6], [12, 10], [16, 14], [20, 18]].map(([tip, pip]) => d3(lm[tip], lm[0]) > d3(lm[pip], lm[0]) * 1.14);
}

/** Is the thumb stuck out? Measured in real photos: tucked while pointing = 0.24-0.35 from the middle knuckle, out = 0.73 or more. */
export function thumbOut(lm) { const s = d3(lm[0], lm[9]); return d3(lm[4], lm[10]) > s * 0.55 && d3(lm[4], lm[17]) > s * 0.85; }

/** 'open' (fire) | 'fist' (shield) | 'peace' (ice) | 'point' (draw a circle) | 'gun' (blaster) | 'horns' (web) | 'pinky' (lightning) | 'ok' (black hole) | 'none' */
export function classify(lm) {
  if (!lm || lm.length < 21) return "none";
  const [i, m, r, p] = fingersUp(lm), n = i + m + r + p;
  if (m && r && p && (!i || d3(lm[4], lm[8]) < d3(lm[0], lm[9]) * 0.3)) return "ok"; // finger and thumb make a ring, the other three stand up
  if (n === 4 || (n === 3 && i && m && r)) return "open";
  if (n === 0) return "fist";
  if (i && m && !r && !p) return "peace";
  if (i && p && !m && !r) return "horns";
  if (i && !m && !r) return thumbOut(lm) ? "gun" : "point";
  if (p && !i && !m && !r) return "pinky";
  return "none";
}

/** Ignores a shape until it has lasted `hold` ms, so one bad camera frame never drops your shield. */
export class Steady {
  constructor(hold = 80) { this.hold = hold; this.value = "none"; this.next = "none"; this.since = 0; }
  push(g, t) {
    if (g !== this.next) { this.next = g; this.since = t; }
    const need = g === "none" ? this.hold * 2.5 : this.hold;
    if (this.next !== this.value && t - this.since >= need) this.value = this.next;
    return this.value;
  }
}

/** One Euro filter: smooth when the hand is still, quick when it moves. */
export class Smooth {
  constructor(minCut = 1.6, beta = 7) { this.minCut = minCut; this.beta = beta; this.x = null; this.dx = 0; this.t = 0; }
  push(v, t) {
    if (this.x === null || t - this.t > 400) { this.x = v; this.dx = 0; this.t = t; return v; }
    const dt = Math.max(0.004, (t - this.t) / 1000), a = (c) => 1 / (1 + 1 / (2 * Math.PI * c * dt));
    this.dx += a(1) * ((v - this.x) / dt - this.dx);
    this.x += a(this.minCut + this.beta * Math.abs(this.dx)) * (v - this.x);
    this.t = t;
    return this.x;
  }
}

/** Spots a fast sideways swipe of the whole hand. push() returns 1 (to the right), -1 (to the left) or 0. */
export class SwipeSpotter {
  constructor() { this.pts = []; }
  reset() { this.pts = []; }
  push(x, y, t) {
    this.pts.push({ x, y, t });
    while (t - this.pts[0].t > 360) this.pts.shift();
    for (const p of this.pts) { const dx = x - p.x; if (Math.abs(dx) > 0.42 && Math.abs(y - p.y) < Math.abs(dx) * 0.6) { this.reset(); return Math.sign(dx); } }
    return 0;
  }
}

/** Spots a fast flick of the whole hand up or down. push() returns -1 (up), 1 (down) or 0. y grows downwards. */
export class FlickSpotter {
  constructor() { this.pts = []; }
  reset() { this.pts = []; }
  push(x, y, t) { this.pts.push({ x, y, t }); while (t - this.pts[0].t > 320) this.pts.shift(); for (const p of this.pts) { const dy = y - p.y; if (Math.abs(dy) > 0.34 && Math.abs(x - p.x) < Math.abs(dy) * 0.5) { this.reset(); return Math.sign(dy); } } return 0; }
}
/** Spots a fist pushed fast at the camera: it gets bigger, but does not go far sideways. size = the width of the knuckles in the picture (a fist coming at you hides its length, never its width). */
export class PushSpotter {
  constructor() { this.pts = []; }
  reset() { this.pts = []; }
  push(x, y, size, t) { this.pts.push({ x, y, size, t }); while (t - this.pts[0].t > 380) this.pts.shift(); if (t - this.pts[0].t < 60) return false; for (const p of this.pts) if (size > p.size * 1.38 && Math.hypot(x - p.x, y - p.y) < size * 2.2) { this.reset(); return true; } return false; }
}
/** Spots a straight, fast slash with a pointing finger. push() returns { a, x, y } (its angle and middle) or null. A circle bends, so it is never a slash. */
export class SlashSpotter {
  constructor() { this.pts = []; }
  reset() { this.pts = []; }
  push(x, y, t) {
    this.pts.push({ x, y, t }); while (t - this.pts[0].t > 260) this.pts.shift(); const P = this.pts; if (P.length < 3) return null; let path = 0;
    for (let i = P.length - 1; i > 0; i--) { path += Math.hypot(P[i].x - P[i - 1].x, P[i].y - P[i - 1].y); const p = P[i - 1], far = Math.hypot(x - p.x, y - p.y); if (P.length - i >= 2 && far > 0.5 && path < far * 1.05) { const mid = { a: Math.atan2(y - p.y, x - p.x), x: (x + p.x) / 2, y: (y + p.y) / 2 }; this.reset(); return mid; } } return null;
  }
}

/** Watches a fingertip and says when it has gone round in a circle (either direction, wobbly is fine). */
export class CircleSpotter {
  constructor() { this.pts = []; }
  reset() { this.pts = []; }
  /** x, y in "screen heights". Returns { x, y, r } when a circle is finished, otherwise null. */
  push(x, y, t) {
    const last = this.pts[this.pts.length - 1];
    if (last && t - last.t > 450) this.pts = [];
    if (last && Math.hypot(x - last.x, y - last.y) < 0.006) return null;
    this.pts.push({ x, y, t });
    while (this.pts.length && t - this.pts[0].t > 2600) this.pts.shift();
    for (let s = 0; s <= this.pts.length - 8; s += 2) {
      const c = this.check(s);
      if (c) { this.reset(); return c; }
    }
    return null;
  }
  check(s) {
    const p = this.pts, n = p.length - s;
    let cx = 0, cy = 0;
    for (let i = s; i < p.length; i++) { cx += p[i].x; cy += p[i].y; }
    cx /= n; cy /= n;
    let mean = 0, turn = 0;
    const rs = [];
    for (let i = s; i < p.length; i++) {
      const r = Math.hypot(p[i].x - cx, p[i].y - cy); rs.push(r); mean += r;
      if (i > s) {
        let a = Math.atan2(p[i].y - cy, p[i].x - cx) - Math.atan2(p[i - 1].y - cy, p[i - 1].x - cx);
        if (a > Math.PI) a -= 2 * Math.PI; if (a < -Math.PI) a += 2 * Math.PI;
        turn += a;
      }
    }
    mean /= n;
    const wobble = Math.sqrt(rs.reduce((q, r) => q + (r - mean) ** 2, 0) / n) / mean;
    return mean > 0.045 && wobble < 0.38 && Math.abs(turn) > Math.PI * 1.72 ? { x: cx, y: cy, r: mean } : null;
  }
}
