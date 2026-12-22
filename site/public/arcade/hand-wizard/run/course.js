// The path: straight pieces joined by corners, filled with things to dodge. No drawing in here, so it can be tested.
export const LANE = 2.4, PIECE = 4, CORNER = 4.5, BEND = 5.4, ZONE = 450;
export const LEVELS = { // gap = seconds between two obstacles at the start and later on
  easy: { label: "Easy", start: 8, top: 13, gap: [2.6, 1.9], strikes: 3, calm: 6 },
  normal: { label: "Normal", start: 10, top: 18, gap: [2, 1.35], strikes: 2, calm: 9 },
  hard: { label: "Hard", start: 12, top: 22, gap: [1.6, 1.1], strikes: 2, calm: 12 },
};
export const speedAt = (d, L) => L.start + (L.top - L.start) * (1 - Math.exp(-d / 1100));
export const JUMP = 0.82, HIGH = 2.3; // seconds in the air, and how high
export const POWERS = ["shield", "magnet", "double"];
export const OUTFITS = [{ name: "Explorer", need: 0, shirt: 0x2f9d8f, pants: 0x8a5a34, hat: 0xc98a3c, scarf: 0xff5a3c }, { name: "Jungle", need: 150, shirt: 0x6fbf3a, pants: 0x3f5a2a, hat: 0x2f7a3a, scarf: 0xffe14a }, { name: "Lava", need: 400, shirt: 0xe0452a, pants: 0x3a2030, hat: 0x2a1822, scarf: 0xffa030 }, { name: "Ice", need: 800, shirt: 0x8adfff, pants: 0x3a6ab0, hat: 0xe8fbff, scarf: 0x5c7cff }, { name: "Gold", need: 1500, shirt: 0xffcf3a, pants: 0xb87a1a, hat: 0xffe88a, scarf: 0xffffff }];

export function dice(seed) { let s = seed >>> 0 || 1; return () => { s = (s + 0x6d2b79f5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
const pick = (r, list) => { let n = r() * list.reduce((s, q) => s + q[1], 0); for (const [v, w] of list) if ((n -= w) < 0) return v; return list[0][0]; };

/**
 * One straight piece ending in a corner. d = how far the runner has come when it starts.
 * obs: { s, kind, lanes } with kind log (jump), beam (slide), gap (jump) or block (lanes = the blocked ones). coins: { s, lane, y }.
 */
export function makeStretch(r, d, level, first = false) {
  const L = LEVELS[level], pieces = first ? 26 : 20 + Math.floor(r() * 14), len = pieces * PIECE + CORNER * 2, turn = r() < 0.5 ? -1 : 1, obs = [], coins = [], hard = Math.min(1, d / 1600), end = len - CORNER - 16; let s = first ? 34 : BEND + 15, last = null, power = null, free = 0;
  const lineUp = (a, b, lane, arc) => { for (let c = a; c <= b; c += 2) coins.push({ s: c, lane, y: arc ? 0.9 + Math.sin(((c - a) / (b - a)) * Math.PI) * 1.9 : 0.9 }); };
  while (s < end) {
    const v = speedAt(d + s, L), space = (L.gap[0] + (L.gap[1] - L.gap[0]) * hard) * v; let kind = pick(r, [["log", 3], ["beam", 3], ["gap", 2], ["block", 5]]); if (kind === last && kind !== "block") kind = "block";
    const o = { s, kind, lanes: [-1, 0, 1] };
    if (kind === "gap") o.s = s = Math.round((s - CORNER) / PIECE) * PIECE + CORNER + PIECE / 2; // a gap is one whole floor piece
    if (kind === "block") { const two = r() < 0.35 + hard * 0.35, f = Math.floor(r() * 3) - 1; free = two ? f : f === 0 ? (r() < 0.5 ? -1 : 1) : 0; o.lanes = two ? [-1, 0, 1].filter((q) => q !== f) : [f]; }
    obs.push(o); const len2 = space * 0.5;
    if (r() < 0.75) kind === "log" || kind === "gap" ? lineUp(s - 4, s + 4, free, true) : kind === "block" ? lineUp(s - 3, s + Math.min(5, len2), free) : lineUp(s + 3, s + 3 + Math.min(6, len2), free);
    if (!power && !first && r() < 0.16) { const at = s + space * 0.55; if (at < end) power = { s: at, lane: Math.floor(r() * 3) - 1, kind: POWERS[Math.floor(r() * 3)] }; }
    s += space * (0.92 + r() * 0.2) * (last === "beam" || kind === "beam" ? 1.1 : 1); last = kind; // standing up again takes a moment
  }
  return { len, turn, obs, coins, power, pieces };
}

/** Did the runner get past it? me = { x, y, slide }. */
export function clears(o, me) {
  if (o.kind === "log") return me.y > 0.5; if (o.kind === "gap") return me.y > 0.02; if (o.kind === "beam") return me.slide && me.y < 0.9;
  return o.lanes.every((l) => Math.abs(me.x - l * LANE) > 1.25);
}

/** Where on the map the runner is: s metres along a stretch that starts at (x, z) and heads in direction a (0 = away from the camera). */
export function along(q, s) {
  const dx = Math.sin(q.a), dz = -Math.cos(q.a), rx = Math.cos(q.a), rz = Math.sin(q.a), line = q.len - BEND; if (s <= line) return { x: q.x + dx * s, z: q.z + dz * s, a: q.a };
  const t = Math.min(1, (s - line) / (BEND * Math.PI / 2)), th = t * Math.PI / 2, f = line + BEND * Math.sin(th), side = q.turn * BEND * (1 - Math.cos(th)); return { x: q.x + dx * f + rx * side, z: q.z + dz * f + rz * side, a: q.a + q.turn * th };
}
export const stretchEnd = (q) => q.len - BEND + BEND * Math.PI / 2; // after this the runner is on the next stretch, at s = BEND
export const nextStart = (q) => ({ x: q.x + Math.sin(q.a) * q.len, z: q.z - Math.cos(q.a) * q.len, a: q.a + q.turn * Math.PI / 2 });
