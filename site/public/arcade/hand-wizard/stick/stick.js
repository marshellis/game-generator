// Reading a real lacrosse stick from a camera: two hands on a shaft, seen by the body tracker. No camera and no game in here,
// only numbers in and numbers out, so all of it is tested. Lengths are in shoulder-widths ("sw"), measured from the middle of the chest:
// x = right on the (mirrored) screen, y = up, z = toward the camera, which is toward the goal.
// The tracker is sharp for x and y and poor for z (it puts a hand that is behind your ear out in front of you), so throws are told from
// x and y alone, and the tilt of the stick toward or away from the camera comes from how short the gap between your hands looks.
export const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const len = (a) => Math.hypot(a.x, a.y, a.z), sub = (a, b) => ({ x: a.x - b.x, y: a.y - b.y, z: a.z - b.z }), mix = (a, b, k) => ({ x: a.x + (b.x - a.x) * k, y: a.y + (b.y - a.y) * k, z: a.z + (b.z - a.z) * k });
const middle = (list) => { const s = [...list].sort((a, b) => a - b); return s[s.length >> 1]; };
export const OVERHAND = 0, SIDEARM = 1, UNDERHAND = 2;
/** What a normal swing is before you have shown it yours: how fast (sw a second), and where the top hand is when the ball goes. */
export const FIRST = { hard: 13, x: 0, y: -0.35 };
const START = 1.8, CALM = 1.4, MIN_PEAK = 2.7, TOSS = 1.75, SHOT_FROM = 3.4, REST = 450;

/**
 * Finds throws in the path of the top hand. Seen from the front, winding up takes that hand up, out or down, away from where you carry it.
 * A throw brings it across your body: down and in (overhand), straight in (sidearm) or up and in (underhand).
 */
export class Swing {
  constructor(mine = {}) { this.mine = { ...FIRST, ...mine }; this.side = 1; this.carry = { x: 0.55, y: 0.1 }; this.clear(); }
  clear() { this.last = this.calm = null; this.trail = []; this.v = { x: 0, y: 0, z: 0 }; this.run = null; this.restUntil = 0; this.speed = 0; this.quick = false; this.quickAt = -9999; this.threwAt = -9999; }
  /** Pulled back, ready to throw? */
  loaded(top) { const h = top.x * this.side, c = this.carry; return top.y > c.y + 0.25 || h > c.x + 0.4 || top.y < c.y - 0.65; }
  /** top = the top hand. Gives { power, x, y, style, soft, peak, raw } the moment a throw lets go, else null. */
  push(top, t, low = null) {
    const was = this.last; this.last = { p: top, t, low }; this.quick = false; if (!was || t - was.t > 260) { this.run = null; this.speed = 0; return null; }
    const dt = Math.max(1, t - was.t) / 1000, d = sub(top, was.p), v = { x: d.x / dt, y: d.y / dt, z: (d.z / dt) * 0.5 }, speed = len(v), before = this.v; this.v = v; this.speed = speed;
    this.trail = this.trail.filter((q) => t - q.t < 330); const far = Math.max(0, ...this.trail.filter((q) => t - q.t < 215).map((q) => Math.hypot(top.x - q.x, top.y - q.y))), wide = this.over(top, t, 110); this.trail.push({ x: top.x, y: top.y, t }); // a snap: very fast, or a good way in a fifth of a second (the tracker's shiver is fast but goes nowhere)
    if ((speed > 5 || far > 0.55) && t - this.quickAt > 500) { this.quick = true; this.quickAt = t; }
    if (speed < 1.5) { const h = top.x * this.side, c = this.carry, k = 1 - Math.exp(-dt / 2.5); if (Math.abs(h - c.x) < 0.3 && Math.abs(top.y - c.y) < 0.2 && t - this.threwAt > 900) { c.x = clamp(c.x + (h - c.x) * k, 0.1, 0.9); c.y = clamp(c.y + (top.y - c.y) * k, -0.4, 0.45); } } // where you like to carry it
    const turned = v.x * before.x + v.y * before.y + v.z * before.z < 0; let out = null; if (this.run) this.run.wide = Math.max(this.run.wide, wide);
    if (speed < CALM) this.calm = { p: top, t, low }; // a throw starts where your hand last hung still
    if (this.run && (turned || speed < START || speed < this.run.peak * 0.6)) { out = this.judge(turned ? was : this.last, t); if (out || turned || speed < START) this.run = null; }
    if (!out && !this.run && speed >= START) this.run = { from: this.calm && t - this.calm.t < 260 ? this.calm.p : was.p, low: this.calm && t - this.calm.t < 260 ? this.calm.low : was.low, peak: speed, wide };
    else if (this.run) this.run.peak = Math.max(this.run.peak, speed);
    if (!out && this.run && Math.hypot(top.x - this.run.from.x, top.y - this.run.from.y) > 2.4) { out = this.judge(this.last, t); this.run = null; } // a huge swing: the ball is long gone
    return out;
  }
  /** Speed over the last ms milliseconds. One picture alone is too jumpy to tell a pass from a shot, and cameras are uneven, so where the hand was back then is worked out between the two nearest pictures. */
  over(top, t, ms) { const T = this.trail, at = t - ms; let i = T.length - 1; while (i >= 0 && T[i].t > at) i--; if (i < 0) return 0; const a = T[i], b = T[i + 1] || { ...top, t }, k = (at - a.t) / Math.max(1, b.t - a.t); return (1000 * Math.hypot(top.x - a.x - (b.x - a.x) * k, top.y - a.y - (b.y - a.y) * k)) / ms; }
  judge(end, t) {
    const r = this.run, a = r.from, b = end.p, c = this.carry, m = this.mine; if (t < this.restUntil || (r.peak < MIN_PEAK && r.wide < TOSS)) return null; // a gentle toss is slow, but it keeps going for a tenth of a second (the tracker's shiver doesn't)
    if (b.x * this.side > c.x - 0.2 && b.y > c.y - 0.25) return null; // it only came back to where you carry it: a fake, not a throw
    // a dodge, not a throw. Switching hands: the bottom hand comes up to meet the top one (in a throw it pulls down; only an underhand lifts it).
    // Across your face: the stick stays up high and the bottom hand doesn't pull
    const rise = r.low && this.last.low ? this.last.low.y - r.low.y : 0; if (rise > 0.13 && a.y > c.y - 0.6) return null; if (b.y > 0.12 && a.y - b.y < 0.35 && rise > -0.2) return null;
    const into = (a.x - b.x) * this.side, drop = a.y - b.y, h = b.x * this.side, under = drop < -0.4 && a.y < c.y - 0.6 && into > 0.35;
    const over = a.y > c.y + 0.07 && into > -0.15 && (drop > 0.28 || (drop > 0 && drop + into > 0.5)), across = into > 0.65 && h < c.x - 0.1 && a.x * this.side > c.x + 0.15, /* pulled out first: bringing your hands in to switch them is not a throw */ push = b.z - a.z > 0.35 && into > 0.15 && drop > -0.1; if (!under && !over && !across && !push) return null;
    this.restUntil = t + REST; this.threwAt = t; const style = under ? UNDERHAND : across && a.y < c.y + 0.12 && into > Math.abs(drop) * 1.6 && a.x * this.side > c.x + 0.25 ? SIDEARM : OVERHAND, power = clamp((r.peak - SHOT_FROM) / (m.hard - SHOT_FROM), 0, 1);
    // where you finish is where it goes, compared with your own normal swing: 0.5 sw to the side is a post, 0.45 sw up is the crossbar
    const mx = style === OVERHAND ? m.x : m.x * 0.5, my = style === UNDERHAND ? m.y + 0.35 : style === SIDEARM ? m.y + 0.1 : m.y;
    return { power, x: (b.x - mx) / 0.5, y: 0.5 + (b.y - my) / 0.9, style, soft: this.easy(r.peak, r.wide), peak: r.peak, wide: r.wide, raw: { x: b.x, y: b.y } };
  }
  /** Pass or shot? The line sits between your hardest easy throw and your easiest real shot, a bit nearer the shot. Until you have shown it both, 0.7 of a normal shot. */
  easy(peak, wide) { const { low, pass, hard } = this.mine; return low && pass ? wide < clamp(pass + (low - pass) * 0.55, low * 0.4, low * 0.92) : peak < (hard / 1.12) * 0.7; }
  /** Your own easy throws: a pass. */
  learnPass(throws) { if (throws.length) this.mine = { ...this.mine, pass: Math.max(...throws.map((s) => s.wide)) }; return this.mine; }
  /** Your own three practice shots at the middle: learn how hard and where you finish. */
  learn(shots) {
    if (!shots.length) return this.mine; const over = shots.filter((s) => s.style === OVERHAND), use = over.length ? over : shots;
    this.mine = { low: Math.min(...shots.map((s) => s.wide)), hard: clamp(Math.max(...shots.map((s) => s.peak)) * 1.12, 8, 40), x: clamp(middle(use.map((s) => s.raw.x)), -1.4, 1.4), y: clamp(middle(use.map((s) => s.raw.y)), -1.3, 0.6) }; return this.mine;
  }
}

/** Counts a steady up and down: how many turns a second, or 0 when it isn't steady. least = the smallest move that counts, need = turns before it counts. */
export class Beat {
  constructor(least, need) { this.least = least; this.need = need; this.clear(); }
  clear() { this.dir = 0; this.edge = this.low = this.top = null; this.edgeAt = 0; this.turns = []; }
  push(y, t) {
    if (y === null) { this.clear(); return 0; } if (this.edge === null) { this.edge = this.low = this.top = y; this.edgeAt = t; return 0; }
    if (!this.dir) { this.low = Math.min(this.low, y); this.top = Math.max(this.top, y); this.edge = y - this.low > this.top - y ? this.low : this.top; }
    const move = y - this.edge; if (this.dir && Math.sign(move) === this.dir) { this.edge = y; this.edgeAt = t; }
    else if (Math.abs(move) > this.least) { if (this.dir) this.turns.push(this.edgeAt); this.dir = Math.sign(move); this.edge = y; this.edgeAt = t; }
    this.turns = this.turns.filter((q) => t - q < 1800); const T = this.turns, n = T.length; if (n <= this.need) return 0;
    const all = (T[n - 1] - T[0]) / (n - 1); if (t - T[n - 1] > Math.max(330, all * 2.1)) return 0; // you stopped
    const from = Math.max(0, n - 1 - 5), each = (T[n - 1] - T[from]) / (n - 1 - from); return each > 750 ? 0 : 1000 / Math.max(80, each);
  }
}

/** Everything the game needs to know about you and your stick. */
export class Stick {
  constructor(mine) { this.swing = new Swing(mine); this.reset(); }
  reset() {
    this.t = 0; this.seen = false; this.base = null; this.still = []; this.size = 0; this.rightTop = null; this.votes = 0; this.metAt = -9999; this.top = this.bottom = null; this.axis = { x: 0.3, y: 0.9, z: 0.1 }; this.gap = 0.9; this.grip = 0;
    this.dx = this.dz = this.duck = this.run = this.roll = this.twist = 0; this.eyes = { x: 0, y: 0 }; this.winding = false; this.upFor = 0; this.level = 0; this.bobY = null; this.knees = new Beat(0.11, 1); this.bounce = new Beat(0.05, 3); this.dodgedAt = this.facedAt = this.backAt = this.faceAt = -9999; this.spun = false; this.backFor = 0; this.turning = 0; this.moved = 0; this.high = []; this.callFor = 0; this.path = []; this.handsSeen = false; this.handsAt = -9999; this.sway = 0; this.swing.clear();
  }
  /**
   * P = 33 mirrored picture points { x, y (down), v } in picture heights; W = the same points in metres { x, y (up), z (toward the camera) }, or null.
   * Returns what happened in this picture: { shot, snap, dodge: { kind: roll | split | face | step, side }, up, call }.
   */
  push(P, W, t) {
    const now = {}, gapT = clamp(t - this.t, 1, 600); this.t = t; const L = P?.[11], R = P?.[12]; this.seen = !!P && L.v > 0.5 && R.v > 0.5;
    if (!this.seen) { this.still = []; this.upFor = 0; this.run *= 0.8; this.swing.clear(); if (t - this.handsAt > 400) this.handsSeen = false; return now; }
    // how big a shoulder-width is in the picture. Turned side-on your shoulders look narrow, so undo the turn with the 3D points
    const mx = (L.x + R.x) / 2, my = (L.y + R.y) / 2, flat = Math.hypot(L.x - R.x, L.y - R.y), w3 = W ? Math.hypot(W[11].x - W[12].x, W[11].y - W[12].y, W[11].z - W[12].z) : 0, seenPart = W ? clamp(Math.hypot(W[11].x - W[12].x, W[11].y - W[12].y) / Math.max(0.05, w3), 0.45, 1) : 1;
    const hips = P[23].v > 0.6 && P[24].v > 0.6 ? Math.hypot(mx - (P[23].x + P[24].x) / 2, my - (P[23].y + P[24].y) / 2) * 0.62 : 0, big = Math.max(flat / seenPart, hips, 0.03);
    this.size = this.size ? this.size + (big - this.size) * (1 - Math.exp(-gapT / 450)) : big; const s = this.base ? clamp(this.size, this.base.size * 0.55, this.base.size * 1.9) : this.size;
    if (!this.base) {
      this.still.push({ x: mx, y: my, size: big, t }); this.still = this.still.filter((q) => t - q.t < 6000 && (t - q.t < 1000 || this.still.length < 6)); const xs = this.still.map((q) => q.x), ys = this.still.map((q) => q.y);
      if (this.still.length >= 4 && t - this.still[0].t > 700 && Math.max(Math.max(...xs) - Math.min(...xs), Math.max(...ys) - Math.min(...ys)) < big * 0.3) { const z = middle(this.still.map((q) => q.size)); this.base = { x: mx, y: my, size: z }; this.size = z; }
    }
    this.body(mx, my, s, W, P, t, gapT, now); this.hands(P, W, mx, my, s, t, gapT, now); return now;
  }
  body(mx, my, s, W, P, t, dt, now) {
    const b = this.base; if (!b) return; const k = 1 - Math.exp(-dt / 70), was = this.dx, dx = (mx - b.x) / b.size, dz = 1.1 / b.size - 1.1 / s; // farther away looks smaller: how many sw closer you are now
    this.dx += (dx - this.dx) * k; this.dz += (clamp(dz, -4, 4) - this.dz) * (1 - Math.exp(-dt / 160)); const low = (my - b.y) / b.size; this.duck += (clamp((low - 0.3) / 1.1, 0, 1) - this.duck) * k;
    if (W) { const a = Math.atan2(W[12].z - W[11].z, W[12].x - W[11].x) * 57.3; this.twist += (clamp(-a, -70, 70) - this.twist) * k; }
    // where your head is turned (the goalie reads it): the nose against the middle of the ears
    const E = P[7], F = P[8], n = P[0]; if (E && F && E.v > 0.4 && F.v > 0.4) { const wide = Math.max(s * 0.3, Math.abs(E.x - F.x)); this.eyes = { x: this.eyes.x + (clamp(((n.x - (E.x + F.x) / 2) / wide) * 2.4, -1, 1) - this.eyes.x) * k, y: this.eyes.y + (clamp(((E.y + F.y) / 2 - n.y) / (s * 0.28) + 0.35, -1, 1) - this.eyes.y) * k }; }
    // Walking, jogging or running on the spot. Your knees tell it best (one swap of the higher knee is a step); when the camera can't see them,
    // your whole body bobbing does (one up and down is a step). Cradling only moves your shoulders, so the hips count too
    const hip = P[23].v > 0.6 && P[24].v > 0.6, bobY = hip ? (my + (P[23].y + P[24].y) / 2) / 2 : my, knees = P[25]?.v > 0.6 && P[26]?.v > 0.6 && P[25].y < 0.98 && P[26].y < 0.98;
    this.bobY = this.bobY === null ? bobY / b.size : this.bobY + (bobY / b.size - this.bobY) * (1 - Math.exp(-dt / 45)); // smoothed: the tracker shivers
    const pace = Math.max(this.knees.push(knees ? (P[25].y - P[26].y) / b.size : null, t), this.bounce.push(this.bobY, t) / 2), level = this.level; // steps a second
    // it takes a bit more to go up a speed than to stay there, so it doesn't flicker
    this.level = pace > (level === 3 ? 2.55 : 2.85) ? 3 : pace > (level >= 2 ? 1.8 : 2.05) ? 2 : pace > (level ? 0.7 : 0.9) ? 1 : 0;
    const want = [0, 0.3, 0.6, 1][this.level]; this.run += (want - this.run) * (1 - Math.exp(-dt / (want > this.run ? 150 : 170))); if (!want && this.run < 0.05) this.run = 0;
    // dodges. Turned right round (your shoulders swap sides in the picture) is a roll, a quick step to the side is a step. Switching hands and pulling the stick across your face are in hands()
    const v = ((this.dx - was) / dt) * 1000; this.path.push({ x: dx, t }); this.path = this.path.filter((q) => t - q.t < 900); const near = this.path.filter((q) => t - q.t < 320), jump = dx - near[0].x; this.moved = dx - this.path[0].x;
    const across = (P[12].x - P[11].x) / s; if (across > 0.5) this.facedAt = t; if (across > 0.15 && W) { const a = Math.atan2(W[12].z - W[11].z, W[12].x - W[11].x); if (Math.abs(a) > 0.4) this.turning = -Math.sign(a); }
    if (across < -0.2) { this.backAt = t; this.backFor += dt; if (this.backFor > 90 && t - this.swing.threwAt > 700 && t - this.facedAt < 1100 && !this.spun) { this.spun = true; this.dodge(now, "roll", Math.abs(this.moved) > 0.3 ? Math.sign(this.moved) : this.turning || 1, t); } } else { this.backFor = 0; if (across > 0.4) this.spun = false; }
    if (Math.abs(jump) > 0.75 && Math.abs(v) > 1.6) this.dodge(now, "step", Math.sign(jump), t);
    const slow = dt / 9000; if (Math.abs(this.dx) < 0.3) b.x += (mx - b.x) * slow; if (Math.abs(low) < 0.25) b.y += (my - b.y) * slow; // people drift
  }
  dodge(now, kind, side, t) { if (t - this.dodgedAt < 1000) return; this.dodgedAt = t; now.dodge = { kind, side }; }
  hands(P, W, mx, my, s, t, dt, now) {
    const w = W ? Math.max(0.16, Math.hypot(W[11].x - W[12].x, W[11].y - W[12].y, W[11].z - W[12].z)) : 1, zm = W ? (W[11].z + W[12].z) / 2 : 0;
    // the hand is between the wrist and the knuckle of the first finger. x and y come from the picture (sharp), z from the 3D guess (rough)
    const hand = (a, f) => ({ x: ((P[a].x + P[f].x) / 2 - mx) / s, y: (my - (P[a].y + P[f].y) / 2) / s, z: W ? clamp(((W[a].z + W[f].z) / 2 - zm) / w, -2.2, 2.2) : 0.6, v: P[a].v });
    const turned = t - this.backAt < 600; // your back is to the camera, or was just now
    const left = hand(15, 19), right = hand(16, 20), up = left.v > 0.4 && right.v > 0.4 && P[15].y < P[0].y && P[16].y < P[0].y; this.upFor = up ? this.upFor + dt : 0; now.up = this.upFor > 900;
    if (left.v < 0.25 && right.v < 0.25) { if (t - this.handsAt > 400) { this.handsSeen = false; this.swing.clear(); } return; }
    const apart = Math.hypot(left.x - right.x, left.y - right.y); if (apart < 0.4) this.metAt = t;
    // Which hand is on top: the higher one while you hold the stick quietly. It only changes when your hands meet to swap, and end up with the new one by your shoulder, so a low underhand wind-up is not a swap
    const calm = this.swing.speed < 2.2, higher = right.y > left.y; if (calm && !turned && Math.abs(right.y - left.y) > 0.25 && left.v > 0.4 && right.v > 0.4) { if (higher !== this.rightTop && (this.rightTop === null || (t - this.metAt < 1500 && Math.max(left.y, right.y) > -0.5))) { this.votes += dt; if (this.votes > (this.rightTop === null ? 250 : 320)) { if (this.rightTop !== null) this.dodge(now, "split", Math.abs(this.moved) > 0.2 ? Math.sign(this.moved) : higher ? 1 : -1, t); this.rightTop = higher; this.votes = 0; this.top = this.bottom = null; this.swing.clear(); this.swing.side = higher ? 1 : -1; } } else this.votes = 0; }
    const rt = this.rightTop ?? higher, T = rt ? right : left, B = rt ? left : right; this.handsSeen = true; this.handsAt = t;
    // still hands are smoothed, fast hands are followed at once. A hand hidden for a moment keeps its place on the stick
    const follow = (old, q, other, otherNew) => { if (q.v < 0.25) return old && other ? { x: old.x + otherNew.x - other.x, y: old.y + otherNew.y - other.y, z: old.z + otherNew.z - other.z } : q; if (!old) return q; const far = Math.hypot(q.x - old.x, q.y - old.y), k = 1 - Math.exp(-dt / (8 + 75 * Math.exp(-far * 12))), kz = 1 - Math.exp(-dt / (22 + 90 * Math.exp(-far * 8))); return { x: old.x + (q.x - old.x) * k, y: old.y + (q.y - old.y) * k, z: old.z + (q.z - old.z) * kz }; };
    const top0 = this.top, bot0 = this.bottom, top = follow(top0, T, bot0, B), bottom = follow(bot0, B, top0, T); this.top = top; this.bottom = bottom;
    // the stick pulled across your face, up high all the way (a throw comes down): a face dodge
    const sd = rt ? 1 : -1; if (top.y > 0.22) this.high.push({ x: top.x * sd, t }); else this.high = []; this.high = this.high.filter((q) => t - q.t < 650); let face = false;
    if (this.high.length > 2 && top.x * sd < -0.15 && this.high.some((q) => q.x > 0.3)) { face = true; this.faceAt = t; this.high = []; if (!turned) this.dodge(now, "face", Math.abs(this.moved) > 0.3 ? Math.sign(this.moved) : -sd, t); }
    // one hand held up over your head: calling for the ball
    this.callFor = top.y > 0.95 && this.swing.speed < 3 ? this.callFor + dt : 0; now.call = this.callFor > 450;
    // Your hands stay about the same distance apart on the shaft. When they look closer together, the stick is tilted toward the camera
    // (just after a throw) or away from it (wound up). "grip" is that distance: it grows quickly and forgets slowly
    const lx = top.x - bottom.x, ly = top.y - bottom.y, flat = Math.hypot(lx, ly); this.grip = this.grip ? this.grip + (flat - this.grip) * (1 - Math.exp(-dt / (flat > this.grip ? 120 : 6000))) : flat; if (turned || face) this.swing.clear(); const grip = Math.max(0.45, this.grip), hit = this.swing.push(top, t, bottom), shot = t - this.faceAt < 350 ? null : hit, threw = t - this.swing.threwAt < 750;
    const short = clamp((flat / grip) * 1.08, 0, 1), loaded = !threw && this.swing.loaded(top), tilt = Math.sqrt(1 - short * short) * (threw ? 1 : loaded ? -1 : 0.4), z = threw ? Math.max(0.35, tilt) : loaded ? Math.min(-0.3, tilt) : tilt;
    if (flat > 0.12) { const w2 = Math.sqrt(Math.max(0.05, 1 - z * z)), d = { x: (lx / flat) * w2, y: (ly / flat) * w2, z }, a = mix(this.axis, d, clamp((flat - 0.1) / 0.35, 0.2, 1) * (1 - Math.exp(-dt / 26))), n = Math.max(0.01, len(a)); this.axis = { x: a.x / n, y: a.y / n, z: a.z / n }; } // hands close together say little about the angle
    this.gap += (clamp(grip, 0.4, 1.6) - this.gap) * (1 - Math.exp(-dt / 200));
    const drift = top.x - this.sway; this.sway += drift * (1 - Math.exp(-dt / 500)); this.roll += (clamp(-drift * 110, -40, 40) - this.roll) * (1 - Math.exp(-dt / 60)); // cradling: the top hand rocks and the pocket turns with it
    if (shot) now.shot = shot; if (this.swing.quick) now.snap = true;
    this.winding = loaded && !shot && this.swing.speed < 7;
  }
  /** What the Unity game is told, in its own metres (see Assets/Scripts/StickCam.cs in the top-shelf repo). */
  message() {
    const M = 0.38, b = this.bottom || { x: 0.1, y: -0.9, z: 0.6 }, a = this.axis, f = (v) => (Math.round(v * 1000) / 1000).toString();
    // the chest is 27 cm under your eyes. The hands are held half a metre out in front, or you would look past them
    const hand = [b.x * M * 0.9, -0.27 + b.y * M * 0.85, 0.5];
    return [...hand.map(f), f(a.x), f(a.y), f(a.z), f(clamp(this.gap * M, 0.16, 0.55)), f(this.roll), f(this.twist), this.rightTop === false ? 1 : 0, f(this.dx), f(this.dz), f(this.duck), f(this.run), f(this.eyes.x), f(this.eyes.y), this.winding ? 1 : 0].join("|");
  }
}
/** A throw, as the Unity game wants it. */
export const throwMessage = (s) => [s.power.toFixed(3), clamp(s.x, -2.5, 2.5).toFixed(3), clamp(s.y, -1.5, 2.5).toFixed(3), s.style, s.soft ? 1 : 0].join("|");
export const spot = (s) => (s.y > 1.05 ? "Over the top!" : Math.abs(s.x) > 1.1 ? (s.x < 0 ? "Wide left!" : "Wide right!") : `${s.y > 0.66 ? "High" : s.y < 0.34 ? "Low" : "Middle"} ${s.x < -0.33 ? "left" : s.x > 0.33 ? "right" : "centre"}`);
