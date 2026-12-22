// Blade Storm rules: what flies, where it flies, and what counts as a cut. No drawing in here.
export const LEVELS = { easy: { label: "Easy", lives: 5, pace: 0.8, bombs: 0.07, cut: 0.5 }, normal: { label: "Normal", lives: 4, pace: 0.95, bombs: 0.14, cut: 0.32 }, hard: { label: "Hard", lives: 3, pace: 1.14, bombs: 0.22, cut: 0.2 } };
export const FRUIT = [{ id: "watermelon", r: 1, skin: 0x2f9a3c, flesh: 0xff4a5a, rim: 0xd8f0b0, juice: 0xff3a50 }, { id: "orange", r: 0.74, skin: 0xff9420, flesh: 0xffb84a, rim: 0xfff0c8, juice: 0xffa020 }, { id: "apple", r: 0.72, skin: 0xe02a30, flesh: 0xfff4d0, rim: 0xe02a30, juice: 0xf8e8a0 }, { id: "kiwi", r: 0.64, skin: 0x8a6234, flesh: 0x8ad83a, rim: 0xc8f080, juice: 0x90e040 }, { id: "lemon", r: 0.66, skin: 0xffe030, flesh: 0xfff28a, rim: 0xffffff, juice: 0xfff050 }, { id: "plum", r: 0.6, skin: 0x7a2a9a, flesh: 0xffb04a, rim: 0xc060d0, juice: 0xb04ad0 }, { id: "coconut", r: 0.8, skin: 0x6a4222, flesh: 0xffffff, rim: 0x8a5a30, juice: 0xf4f8ff }, { id: "dragonfruit", r: 0.78, skin: 0xff3a90, flesh: 0xffffff, rim: 0xff80b8, juice: 0xff60a8 }];
export const GRAV = 7.2, FLOOR = -6.6, FAST = 8; // hands slower than FAST don't cut, so resting your arms is safe
/** Throw something from below so its highest point is on the screen and it never leaves at the sides. half = half the screen's width. */
export function toss(rand, half, x0 = null) { const room = Math.max(1, half - 1.1), x = x0 ?? (rand() * 2 - 1) * room, top = 0.6 + rand() * 2.8, vy = Math.sqrt(2 * GRAV * (top - FLOOR)), air = (2 * vy) / GRAV, to = Math.max(-room, Math.min(room, x + (rand() * 2 - 1) * Math.min(5, room))); return { x, y: FLOOR, vx: (to - x) / air, vy }; }
/** Wave n (from 1): a list of { at, kind, ... }. Every 5th wave is one giant melon. */
export function wave(n, level, rand, half) {
  const L = LEVELS[level], out = []; if (n % 5 === 0) return [{ at: 0.4, kind: "giant", x: 0, y: FLOOR - 1, vx: 0, vy: Math.sqrt(2 * GRAV * (1.2 - FLOOR + 1)), need: 8 + n }]; const many = Math.min(12, 2 + Math.floor(n * 0.75)), together = rand() < 0.45; let at = 0.3;
  for (let i = 0; i < many; i++) { out.push({ at, kind: "fruit", type: Math.floor(rand() * FRUIT.length), ...toss(rand, half) }); at += together ? (i % 4 === 3 ? 1.5 : 0.1) : Math.max(0.3, 0.85 - n * 0.025) * (0.7 + rand() * 0.6); if (n > 2 && rand() < L.bombs) { out.push({ at: at + 0.12, kind: "bomb", ...toss(rand, half) }); at += 0.25; } }
  if (n % 3 === 0) out.push({ at: at * 0.5, kind: ["freeze", "frenzy", "double"][Math.floor(n / 3) % 3], ...toss(rand, half) }); return out;
}
/** How near a swing from a to b came to a point. */
export function near(ax, ay, bx, by, x, y) { const dx = bx - ax, dy = by - ay, d = dx * dx + dy * dy, k = d ? Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy) / d)) : 0; return Math.hypot(ax + dx * k - x, ay + dy * k - y); }
/** Your reach (in shoulder-widths) spread over the whole screen, so you never have to walk to get to a corner. */
export const reach = (h, half) => ({ x: Math.max(-1.15, Math.min(1.15, h.x / 1.75)) * half, y: Math.max(-5.6, Math.min(5.4, (h.y - 0.15) * 3.6)) });
