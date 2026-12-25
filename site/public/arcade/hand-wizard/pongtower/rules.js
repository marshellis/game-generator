// Ping Pong Tower rules: how the ball flies, what a swing does, who waits on each floor, and the power-ups. No drawing in here.
// Sizes: the table is 2 wide and 3.6 long, its top is y = 0, the net is at z = 0. Whoever looks at it stands at +z. A ball always flies from +PLANE to -PLANE in the eyes of the one who hit it.
export const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), mixed = (a, b, k) => a + (b - a) * k;
export const W = 1, L = 1.8, PLANE = 2.1, WIDE = 1.35, NET = 0.2, HOP = 0.74; // HOP = the share of the flight before the bounce
export const EARLY = 0.11, LATE = 0.15; // seconds around the perfect moment in which you can hit
export const LEVELS = { easy: { label: "Easy", lives: 6, slow: 1.32, reach: 0.5, foe: 0.8 }, normal: { label: "Normal", lives: 5, slow: 1.1, reach: 0.41, foe: 1 }, hard: { label: "Hard", lives: 3, slow: 0.93, reach: 0.34, foe: 1.18 } };
export const TRICKS = ["fire", "zigzag", "ghost", "moon", "twins", "banana", "thunder"], THEIRS = TRICKS.slice(0, 5); // THEIRS = what tower rivals know. The last two are abilities of players
const NASTY = { fire: 0.45, zigzag: 0.15, moon: 0.15, ghost: 0.6, twins: 0.6, banana: 0.6, thunder: 0.65 }; // how much harder a trick is for a robot

/** A hit. x, y = where the ball was. aim -1 to 1 (left to right as the hitter sees it), power 0 to 1, curve bends it, spin 1 = top (dips and shoots off), -1 = under (floats and stays low). rally = hits so far: it slowly gets faster, so no rally lasts for ever. */
export function hit({ x = 0, y = 0.4, aim = 0, power = 0.3, curve = 0, spin = 0, trick = "", rally = 0, slow = 1 }) {
  const p = clamp(power, 0, 1); let T = mixed(1.3, 0.72, p) * slow * Math.max(0.7, 0.985 ** rally) * (spin > 0.4 ? 0.93 : spin < -0.4 ? 1.1 : 1); if (trick === "fire") T *= 0.78; if (trick === "moon") T *= 1.45;
  const ax = clamp(aim, -1, 1) * 1.15, x0 = clamp(x, -WIDE, WIDE), room = 0.92 - Math.abs(mixed(x0, ax, HOP)), c = clamp(clamp(curve, -1, 1) * 0.5, -Math.max(0, room) / 0.77, Math.max(0, room) / 0.77); // it always bounces on the table
  return { x: x0, y: clamp(y, 0.02, 1.3), ax: room < 0 ? (0.92 * Math.sign(ax) - x0 * (1 - HOP)) / HOP : ax, ay: trick === "moon" ? 0.75 : spin < -0.4 ? 0.2 : mixed(0.42, 0.55, p), curve: c, T: Math.max(0.46, T), arch: trick === "moon" ? 1.5 : Math.max(mixed(0.42, 0.16, p) + (spin > 0.4 ? 0.12 : 0), (NET + 0.05 - mixed(clamp(y, 0.02, 1.3), 0.04, 0.5 / HOP)) / 0.876) /* always over the net */, spin: Math.sign(spin) * (Math.abs(spin) > 0.4 ? 1 : 0), trick: TRICKS.includes(trick) ? trick : "", power: p };
}
/** Where the ball is t seconds after a hit, seen by the hitter. Past T it flies on. */
export function where(s, t) {
  const u = t / s.T, wob = s.trick === "zigzag" && u < 1 ? Math.sin(u * Math.PI * 4) * 0.34 * Math.sin(Math.PI * Math.min(1, u)) : s.trick === "banana" && u < HOP ? (s.curve < 0 ? -0.95 : 0.95) * Math.sin((u / HOP) * Math.PI) : 0, x = mixed(s.x, s.ax, u) + (u < 1 ? s.curve * 4 * u * (1 - u) : (s.curve * -4) * (u - 1)) + wob, z = PLANE - 2 * PLANE * u;
  if (u < HOP) { const k = u / HOP; return { x, y: mixed(s.y, 0.04, k) + s.arch * 4 * k * (1 - k), z }; }
  const k = (u - HOP) / (1 - HOP), up = s.trick === "moon" ? 0.45 : 0.1; return { x, y: Math.max(-1, mixed(0.04, s.ay, Math.min(1, k)) + up * 4 * k * (1 - k)), z };
}
/** The same place, seen from the other side of the table. */
export const flip = (p) => ({ x: -p.x, y: p.y, z: -p.z });

/** Your hand (in shoulder-widths from your chest) on the hitting line. */
export const paddle = (h) => ({ x: clamp(h.x / 1.55, -1, 1) * WIDE, y: clamp(0.42 + h.y * 0.5, 0.05, 1.25) });
/** What a swing does. v = how fast the paddle moves (table widths a second), off = where on the paddle the ball sat (-1 to 1), tap = a mouse click or space bar. */
export function swing({ vx = 0, vy = 0, off = 0, tap = false, y = 0.4, late = 0 }) {
  const speed = Math.hypot(vx, vy), power = clamp(Math.max((speed - 0.9) / 5, tap ? 0.62 : 0), 0, 1), smash = power > 0.55 && y > 0.4 && (vy < -1 || (tap && y > 0.5));
  return { power: smash ? Math.min(1, power + 0.2) : power, aim: clamp(clamp(vx * 0.15, -0.95, 0.95) + off * 0.55, -1, 1), curve: clamp(-vx * 0.11, -0.8, 0.8), spin: smash ? 0 : vy > 1.6 ? 1 : vy < -1 && power < 0.55 ? -1 : 0, kind: smash ? "smash" : power > 0.5 ? "drive" : power > 0.12 ? "hit" : "block", perfect: Math.abs(late) < 0.055 && Math.abs(off) < 0.45 };
}

export const WORLDS = ["Garage", "Sunny Beach", "Arcade", "Ice Rink", "Volcano", "Moon Base"], HEADS = ["kid", "cat", "robot", "kid", "frog", "ninja", "bull", "kid", "alien"];
const FIRST = ["Spinny", "Zippy", "Wobbly", "Turbo", "Sneaky", "Bouncy", "Captain", "Dizzy", "Flash", "Lucky", "Sir", "Noodle"], LAST = ["Pickles", "Waffles", "Bandit", "Socks", "Pong", "Biscuit", "Nacho", "Comet", "Pepper", "Gizmo", "Mango", "Zoom"], BOSS = ["The Garage King", "Captain Coconut", "Lord Joystick", "Queen Blizzard", "Magma Max", "Professor Orbit"];
/** Who waits on floor n (from 1). skill = how hard a ball they still get back, power = how hard they hit, wide = how far into the corners they aim. */
export function rival(n, level = "normal") {
  const k = LEVELS[level].foe, boss = n % 5 === 0, world = Math.floor((n - 1) / 5) % 6, lap = Math.floor((n - 1) / 30), up = 1 - 0.93 ** (n - 1); let a = (n * 2654435761) >>> 0; const pick = (m) => { a = (Math.imul(a ^ (a >>> 15), 2246822519) + 7) >>> 0; return a % m; };
  const known = Math.min(THEIRS.length, n < 3 ? 0 : 1 + Math.floor((n - 3) / 3)), tricks = THEIRS.slice(1, known).concat(n >= 8 ? ["fire"] : []);
  return { n, boss, world, name: boss ? BOSS[world] + (lap ? " " + "I".repeat(Math.min(3, lap + 1)) : "") : `${FIRST[(n * 5 + lap) % 12]} ${LAST[(n * 7 + Math.floor(n / 12)) % 12]}`, head: boss ? "crown" : HEADS[(n * 2 + Math.floor(n / 9) + pick(2)) % 9], hue: pick(360) / 360, size: boss ? 1.24 : 0.95 + pick(14) / 100, need: boss ? 5 : 3, skill: clamp((0.4 + up * 0.62 + (boss ? 0.06 : 0)) * (0.7 + 0.3 * k), 0.2, 1.05), power: clamp((0.08 + up * 0.75) * k, 0.05, 0.95), wide: clamp((0.3 + up * 0.65) * (0.6 + 0.4 * k), 0, 1), tricks, trick: tricks.length ? clamp(0.1 + up * 0.3 + (boss ? 0.15 : 0), 0, 0.5) : 0 };
}
/** How likely a rival misses this ball. bx = where they stand. */
export function missing(r, s, bx = 0) {
  const fast = clamp((1.25 - s.T) / 0.75, 0, 1.2), far = Math.abs(-s.ax - bx) / 1.6, hard = fast * 0.62 + far * 0.45 + Math.abs(s.curve) * 0.3 + (NASTY[s.trick] || 0) + (s.spin ? 0.06 : 0);
  return clamp(0.03 + hard * (1.3 - r.skill), 0.02, 0.92);
}
/** What a rival plays back. */
export function reply(r, rand, x, y, rally, slow) {
  const trick = rally > 0 && rand() < r.trick ? r.tricks[Math.floor(rand() * r.tricks.length)] : ""; return hit({ x, y, aim: (rand() * 2 - 1) * r.wide, power: r.power * (0.45 + rand() * 0.6) * (rally ? 1 : 0.6), curve: (rand() * 2 - 1) * r.wide * 0.8, spin: rand() < r.skill * 0.35 ? (rand() < 0.5 ? 1 : -1) : 0, trick, rally, slow });
}

/** Power-ups between floors. do(stats) changes yours; heart cards change the hearts everyone shares. */
export const CARDS = [
  { id: "big", art: "🏓", name: "Bigger paddle", text: "Reach the ball more easily", max: 6, do: (q) => { q.reach *= 1.13; } },
  { id: "arm", art: "💪", name: "Strong arm", text: "Your hits are harder", max: 6, do: (q) => { q.power += 0.09; } },
  { id: "fire", art: "🔥", name: "Hot hands", text: "Your abilities are ready sooner", max: 5, do: (q) => { q.heat *= 1.3; } },
  { id: "slow", art: "⏳", name: "Slow time", text: "Balls come at you slower", max: 5, do: (q) => { q.slow *= 1.07; } },
  { id: "save", art: "🛟", name: "Second chance", text: "One more missed ball each floor is free", max: 3, do: (q) => { q.saves += 1; } },
  { id: "heart", art: "💖", name: "Extra heart", text: "One more heart for the team", max: 99, heart: 1, do: () => {} },
  { id: "curve", art: "🌀", name: "Banana ball", text: "Your shots bend much more", max: 3, do: (q) => { q.curve *= 1.6; } },
  { id: "coin", art: "⭐", name: "Show off", text: "More points for everything", max: 8, do: (q) => { q.coin += 0.2; } },
];
export const fresh = () => ({ reach: 1, power: 0, heat: 1, slow: 1, saves: 0, curve: 1, coin: 1 });
export function deal(taken, rand, n = 3) { const left = CARDS.filter((c) => (taken[c.id] || 0) < c.max), out = []; while (out.length < n && left.length) out.push(left.splice(Math.floor(rand() * left.length), 1)[0]); return out; }

/** 1v1 and 2v2: first to 7, two ahead (or first to 12). Returns the winning team or -1. */
export const GOAL = 7, won = ([a, b]) => { const hi = Math.max(a, b); return hi >= 12 || (hi >= GOAL && Math.abs(a - b) >= 2) ? (a > b ? 0 : 1) : -1; };
/** Who hits, in order, over and over. Teams take turns, and so do the two in a team. */
export function order(teams, first, turn) { const A = teams[first], B = teams[1 - first]; return [A[turn % A.length], B[turn % B.length], A[(turn + 1) % A.length], B[(turn + 1) % B.length]]; }
/** Four places at the table for 2v2: robots take the empty ones. way = 0, 1 or 2: who plays with whom. */
export function pairs(ids, way = 0) { const s = [...ids]; for (let i = 1; s.length < 4; i++) s.push("bot" + i); const [a, b, c, d] = s; return [[[a, b], [c, d]], [[a, c], [b, d]], [[a, d], [b, c]]][((way % 3) + 3) % 3]; }
