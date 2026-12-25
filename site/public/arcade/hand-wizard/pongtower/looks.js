// The paddle maker's parts: every shape, color, pattern and picture a paddle can have. No drawing in here (that is bat.js).
// A look is seven small numbers, so it can be saved and sent to the others online. Looks never change how a paddle plays.
const PI = Math.PI, O = (name, need = 0, more = {}) => ({ name, need, ...more });
export const COLORS = [O("Red", 0, { c: 0xe0283c }), O("Orange", 0, { c: 0xff7a1a }), O("Yellow", 0, { c: 0xffd028 }), O("Green", 0, { c: 0x2fc04a }), O("Mint", 0, { c: 0x40e0b0 }), O("Sky blue", 0, { c: 0x28a8ff }), O("Blue", 0, { c: 0x2848e0 }), O("Purple", 0, { c: 0x8a38e8 }), O("Pink", 0, { c: 0xff50b0 }), O("White", 0, { c: 0xf6f6fa }), O("Grey", 0, { c: 0x8088a0 }), O("Black", 0, { c: 0x1c1c26 })];
export const PARTS = {
  shape: { name: "Shape", list: [O("Round"), O("Square"), O("Heart"), O("Star", 25), O("Cat", 60), O("Shield", 120), O("Flower", 200)] },
  color: { name: "Color", list: COLORS },
  pattern: { name: "Pattern", list: [O("Plain"), O("Stripes"), O("Checkers"), O("Dots"), O("Target", 15), O("Zigzag", 40), O("Flames", 80), O("Splash", 140), O("Rainbow", 250), O("Galaxy", 400)] },
  second: { name: "2nd color", list: COLORS },
  pic: { name: "Picture", list: [O("Nothing"), ...[["Star", "⭐"], ["Lightning", "⚡"], ["Cool face", "😎"], ["Heart", "💖"], ["Paw", "🐾"], ["Ghost", "👻"], ["Pizza", "🍕"], ["Rocket", "🚀", 25], ["Shark", "🦈", 50], ["Robot", "🤖", 80], ["T. rex", "🦖", 120], ["Unicorn", "🦄", 160], ["Dragon", "🐉", 250], ["Crown", "👑", 400]].map(([n, e, k]) => O(n, k, { e }))] },
  handle: { name: "Handle", list: [O("Wood", 0, { c: 0xd9a05a, d: 0xa8682c }), O("Dark wood", 0, { c: 0x7a4422, d: 0x4c2610 }), O("White", 0, { c: 0xf4f4f8, d: 0xc83040 }), O("Black", 0, { c: 0x24242e, d: 0x606880 }), O("Blue", 0, { c: 0x2060d8, d: 0xffffff }), O("Pink", 0, { c: 0xff70c0, d: 0xffffff }), O("Slime", 80, { c: 0x70e840, d: 0x2a7a20 }), O("Gold", 400, { c: 0xffc428, d: 0xa86400 })] },
  trail: { name: "Ball trail", list: [O("Nothing"), O("Snow", 0, { t: [0xffffff, 0xc8e8ff] }), O("Bubbles", 0, { t: [0x40c0ff, 0x80f0ff] }), O("Candy", 40, { t: [0xff60b0, 0xffffff, 0xff9ad8] }), O("Slime", 80, { t: [0x60ff40, 0xc0ff60] }), O("Gold dust", 160, { t: [0xffc020, 0xfff0a0] }), O("Rainbow", 300, { t: [0xff4040, 0xffa020, 0xffff40, 0x40e060, 0x40a0ff, 0xb060ff] })] },
};
export const KEYS = Object.keys(PARTS);
export const START = { shape: 0, color: 0, pattern: 0, second: 9, pic: 0, handle: 0, trail: 0 };
/** Any look, from the player's own storage or from the internet, made safe. */
export function tidy(q) { const o = {}; for (const k of KEYS) { const v = q && typeof q === "object" ? q[k] : null; o[k] = Number.isInteger(v) && v >= 0 && v < PARTS[k].list.length ? v : START[k]; } return o; }
export const open = (key, i, won) => PARTS[key].list[i].need <= won;
/** A look picked by luck out of what somebody may use. */
export function lucky(won, rand = Math.random) { const o = {}; for (const k of KEYS) { const can = PARTS[k].list.map((_, i) => i).filter((i) => open(k, i, won)); o[k] = can[Math.floor(rand() * can.length)]; } while (o.second === o.color) o.second = (o.second + 5) % COLORS.length; return o; }

/** The edge of a paddle as points, about 0.2 around the middle. */
export function outline(shape) {
  const P = [], go = (n, f) => { for (let i = 0; i < n; i++) P.push(f((i / n) * PI * 2)); };
  if (shape === 1) go(64, (a) => { const c = Math.cos(a), s = Math.sin(a), e = (v) => Math.sign(v) * Math.abs(v) ** 0.42; return [e(c) * 0.185, e(s) * 0.2]; });
  else if (shape === 2) go(72, (a) => [0.0133 * 16 * Math.sin(a) ** 3, 0.0133 * (13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a)) + 0.028]);
  else if (shape === 3) go(80, (a) => { const k = (Math.cos(a * 5) + 1) / 2, r = 0.152 + 0.088 * k ** 1.5; return [Math.sin(a) * r, Math.cos(a) * r]; });
  else if (shape === 4) go(96, (a) => { let b = Math.abs(a > PI ? a - PI * 2 : a); const ear = Math.max(0, 1 - Math.abs(b - 0.62) / 0.3), r = 0.19 + ear * 0.085; return [Math.sin(a) * r, Math.cos(a) * r]; });
  else if (shape === 5) { const q = [[0, 0.225], [0.07, 0.195], [0.185, 0.185], [0.19, 0.03], [0.165, -0.08], [0.09, -0.17], [0, -0.215]]; for (const [x, y] of q) P.push([x, y]); for (const [x, y] of q.slice(1, -1).reverse()) P.push([-x, y]); }
  else if (shape === 6) go(96, (a) => { const r = 0.178 + 0.036 * Math.cos(a * 6); return [Math.sin(a) * r, Math.cos(a) * r]; });
  else go(56, (a) => [Math.sin(a) * 0.195, Math.cos(a) * 0.208]);
  return P;
}
