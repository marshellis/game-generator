// Infinity Tower rules: reading your fists, who waits on each floor, and what a punch does. No drawing in here.
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
export const LEVELS = { easy: { label: "Easy", hurt: 0.6, slow: 1.3, hp: 0.8 }, normal: { label: "Normal", hurt: 1, slow: 1.08, hp: 1 }, hard: { label: "Hard", hurt: 1.35, slow: 0.88, hp: 1.15 } };

/** Turns arms into boxing. A punch is an arm that shoots out from bent to stretched, in any direction. Every size fits the player: `need` is learned from their first punches. */
export class Fists {
  constructor() { this.need = 0.42; this.reset(); }
  reset() { this.trail = [[], []]; this.out = [false, false]; this.peak = [0, 0]; this.low = [0.7, 0.7]; this.at = [-9999, -9999]; this.list = []; this.guard = this.duck = false; this.lean = 0; this.size = []; }
  /** Learn from a few practice punches: how far does THIS arm travel? */
  learn() { if (this.size.length < 3) return; const s = this.size.slice().sort((a, b) => a - b); this.need = clamp(s[s.length >> 1] * 0.55, 0.26, 0.6); }
  push(a, t) {
    if (!a.seen) { this.guard = this.duck = false; this.lean = 0; this.trail = [[], []]; return; }
    a.hands.forEach((h, i) => {
      if (!h.seen) { this.trail[i] = []; return; } const T = this.trail[i]; T.push({ e: h.ext, x: h.x - a.dx, y: h.y - a.dy, t }); while (T.length > 2 && t - T[0].t > 420) T.shift(); let from = T[0]; for (const q of T) if (q.e < from.e) from = q; const go = h.ext - from.e;
      if (this.out[i]) { this.peak[i] = Math.max(this.peak[i], h.ext); if (h.ext < this.peak[i] - this.need * 0.45) { this.size.push(this.peak[i] - this.low[i]); if (this.size.length > 9) this.size.shift(); this.out[i] = false; this.trail[i] = [T.at(-1)]; } return; }
      if (go < this.need || t - this.at[i] < 190) return; const last = T.at(-1), dx = (last.x - from.x) * (i ? -1 : 1), dy = last.y - from.y; this.out[i] = true; this.peak[i] = h.ext; this.low[i] = from.e; this.at[i] = t; this.list.push({ hand: i, kind: dy > 0.75 && dy > Math.abs(dx) ? "uppercut" : dx > 0.7 ? "hook" : "straight" });
    });
    const [l, r] = a.hands, up = (h) => h.seen && h.y - a.dy > 0.02 && h.y - a.dy < 1.25 && Math.abs(h.x - a.dx) < 0.72; this.guard = up(l) && up(r) && !this.out[0] && !this.out[1]; this.duck = this.duck ? a.dy < -0.26 : a.dy < -0.42; const s = Math.sign(a.dx), d = Math.abs(a.dx); this.lean = this.lean === s && d > 0.24 ? s : d > 0.38 ? s : 0;
  }
  take() { const q = this.list; this.list = []; return q; }
}

/** What saves you from each attack. "main" is the hint on the screen. */
export const ATTACKS = { jab: { main: "block", hurt: 11, wind: 0.95 }, hook: { main: "duck", hurt: 15, wind: 1.1 }, slam: { main: "lean", hurt: 21, wind: 1.3 } };
/** me = { guard, duck, lean }. Returns "dodge" (no harm, and they are wide open), "block" (a little harm) or "hit". */
export function answer(kind, me) { if (kind === "jab") return me.lean || me.duck ? "dodge" : me.guard ? "block" : "hit"; if (kind === "hook") return me.duck ? "dodge" : me.guard ? "block" : "hit"; return me.lean ? "dodge" : me.guard ? "break" : "hit"; }
export const SHARE = { dodge: 0, block: 0.12, break: 0.6, hit: 1 };

export const WORLDS = ["Old Gym", "Neon City", "Ice Cavern", "Lava Forge", "Cloud Palace", "Deep Space"];
const FIRST = ["Iron", "Rocky", "Thunder", "Turbo", "Big", "Crusher", "Lucky", "Wild", "Mighty", "Slammin'", "Dizzy", "Granite"], LAST = ["Moe", "Bruno", "Gus", "Ziggy", "Otto", "Max", "Duke", "Rex", "Boomer", "Tank", "Axel", "Hugo"], BOSS = ["The Gym Boss", "Volt King", "Frost Giant", "Magma Lord", "Storm Emperor", "Star Titan"], HEADS = ["hair", "band", "robot", "horns", "mask", "ears"];
/** Who waits on floor n (from 1). Always tougher than the floor before: more health, harder and quicker punches, longer combos. */
export function rival(n, level) {
  const L = LEVELS[level], boss = n % 5 === 0, world = Math.floor((n - 1) / 5) % WORLDS.length, lap = Math.floor((n - 1) / 30); let a = (n * 2654435761) >>> 0; const pick = (k) => { a = (Math.imul(a ^ (a >>> 15), 2246822519) + 7) >>> 0; return a % k; };
  return { n, boss, world, name: boss ? BOSS[world] + (lap ? " " + "I".repeat(Math.min(3, lap + 1)) : "") : `${FIRST[pick(12)]} ${LAST[pick(12)]}`, head: boss ? "crown" : HEADS[(n + pick(2)) % 6], hue: pick(360) / 360, size: boss ? 1.28 : 0.94 + pick(16) / 100, hp: Math.round(95 * 1.16 ** (n - 1) * (boss ? 1.5 : 1) * L.hp), hurt: 1.1 ** (n - 1) * L.hurt * (boss ? 1.15 : 1), wind: Math.max(0.5, 0.968 ** (n - 1)) * L.slow, rest: Math.max(0.45, 1.75 * 0.955 ** (n - 1)) * L.slow, combo: Math.min(5, 1 + Math.floor(n / 4) + (boss ? 1 : 0)), guard: Math.min(0.75, 0.14 + n * 0.022), moves: n === 1 ? ["jab"] : n === 2 ? ["jab", "hook"] : ["jab", "hook", "slam"] };
}
export const POWERS = [{ id: "power", name: "Heavy Hands", text: "Punches hit 22% harder", art: "fist" }, { id: "health", name: "Big Heart", text: "+30 health, and heal a lot", art: "heart" }, { id: "wind", name: "Deep Breath", text: "Energy comes back faster", art: "bolt" }, { id: "counter", name: "Counter Punch", text: "Hit harder after a dodge", art: "star" }, { id: "block", name: "Iron Guard", text: "Blocking hurts much less", art: "shield" }, { id: "drain", name: "Second Wind", text: "Punches heal you a little", art: "drop" }, { id: "super", name: "Super Charge", text: "Gold punch fills faster", art: "sun" }];
export const newMe = () => ({ hp: 100, max: 100, energy: 1, charge: 0, got: Object.fromEntries(POWERS.map((p) => [p.id, 0])) });
export function offer(rand) { const list = POWERS.slice(), out = []; while (out.length < 3) out.push(list.splice(Math.floor(rand() * list.length), 1)[0]); return out; }
export function gain(me, id) { me.got[id]++; if (id === "health") { me.max += 30; me.hp = Math.min(me.max, me.hp + 60); } }
/** One of your punches lands. foe = { open, guard }. Changes me, returns { n: damage, gold, weak }. */
export function punch(me, foe, kind) {
  const gold = me.charge >= 1, weak = me.energy < 0.12, base = { straight: 7, hook: 9, uppercut: 11 }[kind], n = base * (1 + me.got.power * 0.22) * (foe.open ? 2 + me.got.counter * 0.45 : 1) * (foe.guard && !gold ? 0.25 : 1) * (weak ? 0.35 : 1) * (gold ? 5 : 1);
  me.energy = Math.max(0, me.energy - 0.1); if (gold) me.charge = 0; else me.charge = Math.min(1, me.charge + (foe.guard ? 0.015 : 0.045) * (1 + me.got.super * 0.4)); me.hp = Math.min(me.max, me.hp + me.got.drain * n * 0.03); return { n, gold, weak };
}
export function rest(me, dt) { me.energy = Math.min(1, me.energy + dt * 0.2 * (1 + me.got.wind * 0.35)); }
/** Their punch lands. Returns how much it hurt. */
export function ouch(me, kind, how, foe) { const n = ATTACKS[kind].hurt * foe.hurt * SHARE[how] * (how === "block" || how === "break" ? 0.65 ** me.got.block : 1); me.hp = Math.max(0, me.hp - n); return n; }
