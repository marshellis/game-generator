// Infinity Tower rules: reading your fists, who waits on each floor, and what a punch does. No drawing in here.
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
export const LEVELS = { easy: { label: "Easy", hurt: 0.6, slow: 1.3, hp: 0.8 }, normal: { label: "Normal", hurt: 1, slow: 1.08, hp: 1 }, hard: { label: "Hard", hurt: 1.35, slow: 0.88, hp: 1.15 } };

/** How fast an ordinary punch of each kind moves (shoulder-widths a second). A punch's power is its speed divided by this. */
export const PACE = { straight: 4.6, hook: 7, uppercut: 8.4 };
/** Punch speed as power: 1 is an ordinary punch, 0.35 a slow push, 2.5 lightning. pace = how fast THIS player usually punches (1 = ordinary). */
export const powerOf = (kind, speed, pace = 1) => clamp((speed / (PACE[kind] * pace)) ** 1.35, 0.35, 2.5);
export const grade = (p) => (p >= 1.9 ? 3 : p >= 1.3 ? 2 : p >= 0.7 ? 1 : 0); // 0 slow, 1 good, 2 fast, 3 lightning

/** Turns arms into boxing. A straight punch is an arm that shoots out. Real hooks and uppercuts keep the arm bent, so those are read from the fist's own path.
 *  Every punch waits (at most WAIT ms) until the fist is at full speed, because its speed is its damage. `need` and `pace` are learned from the player's first punches. */
const WAIT = 130;
export class Fists {
  constructor() { this.need = 0.42; this.pace = 1; this.reset(); }
  reset() { this.trail = [[], []]; this.out = [false, false]; this.peak = [0, 0]; this.low = [0.7, 0.7]; this.home = [0.75, 0.75]; this.at = [-9999, -9999]; this.swing = [null, null]; this.bent = [false, false]; this.list = []; this.guard = this.duck = false; this.lean = 0; this.cover = 0; this.covers = [0, 0]; this.x = this.y = this.tilt = 0; this.size = []; this.quick = []; }
  /** Learn from a few practice punches: how far does THIS arm travel, and how fast is normal? */
  learn() { const mid = (l) => l.slice().sort((a, b) => a - b)[l.length >> 1]; if (this.size.length >= 3) this.need = clamp(mid(this.size) * 0.55, 0.26, 0.6); if (this.quick.length >= 3) this.pace = clamp(mid(this.quick), 0.6, 1.25); }
  /** The fastest the fist went in its trail since `from`: measured over 55 ms or more, so one shaky picture is not a fast punch. */
  speed(i, from, kind) { const T = this.trail[i].filter((q) => q.t >= from - 1); let best = 0; for (let a = 0; a < T.length; a++) for (let b = a + 1; b < T.length; b++) { const dt = T[b].t - T[a].t; if (dt < 55) continue; const A = T[a], B = T[b]; best = Math.max(best, ((kind === "straight" ? Math.hypot(B.e - A.e, (B.x - A.x) * 0.5, (B.y - A.y) * 0.5) : Math.hypot(B.x - A.x, B.y - A.y, (B.e - A.e) * 0.5)) / dt) * 1000); break; } return best; }
  push(a, t) {
    if (!a.seen) { this.swing.forEach((w, i) => w && this.finish(i, w)); this.guard = this.duck = false; this.lean = this.cover = 0; this.covers = [0, 0]; this.trail = [[], []]; this.swing = [null, null]; return; }
    const rise = [0, 1].map((i) => { const T = this.trail[i], h = a.hands[i]; if (!T.length || !h.seen) return 0; let lo = Infinity; for (const q of T) if (t - q.t < 330) lo = Math.min(lo, q.y); return h.y - a.dy - lo; });
    a.hands.forEach((h, i) => {
      if (!h.seen) { if (this.swing[i]) this.finish(i, this.swing[i]); this.trail[i] = []; return; } const side = i ? -1 : 1, T = this.trail[i], now = { e: h.ext, x: h.x - a.dx, y: h.y - a.dy, t }; T.push(now); while (T.length > 2 && t - T[0].t > 420) T.shift();
      const w = this.swing[i]; if (w) { this.peak[i] = Math.max(this.peak[i], h.ext); const v = this.speed(i, w.from, w.kind), lift = w.kind === "uppercut" && this.bent[i], done = t - w.t >= WAIT || (v < w.v * 1.04 && !(lift && t - w.t < 90)); w.v = Math.max(w.v, v); if (lift && rise[1 - i] > 0.3 && !this.out[1 - i]) { this.swing[i] = null; this.out[i] = false; this.at[i] = t; } else if (done) this.finish(i, w); } // the other hand is coming up too: that was a guard
      if (this.out[i]) { this.peak[i] = Math.max(this.peak[i], h.ext); const back = this.bent[i] ? t - this.at[i] > 260 && Math.hypot(h.vx, h.vy) < 3.5 : h.ext < this.peak[i] - this.need * 0.45; if (back) { if (!this.bent[i]) { this.size.push(this.peak[i] - this.low[i]); if (this.size.length > 9) this.size.shift(); } this.out[i] = false; this.trail[i] = [now]; } return; }
      this.home[i] += (clamp(h.ext, 0.3, 1.2) - this.home[i]) * 0.04; if (t - this.at[i] < 190 || T.length < 2) return;
      let from = T[0]; for (const q of T) if (q.e < from.e) from = q; const go = h.ext - from.e; let low = T[0], wide = T[0]; for (const q of T) if (t - q.t < 330) { if (t - low.t >= 330 || q.y < low.y) low = q; if (t - wide.t >= 330 || (q.x - wide.x) * side < 0) wide = q; }
      const up = now.y - low.y, over = (now.x - wide.x) * side, was = T[T.length - 2]; let kind = null, start = from;
      if (go >= this.need) { const dx = (now.x - from.x) * side, dy = now.y - from.y; kind = dy > 0.75 && dy > Math.abs(dx) ? "uppercut" : dx > 0.7 ? "hook" : "straight"; }
      else if (up > 0.62 && now.y - was.y > 0.04 && up > Math.abs(now.x - low.x) * 1.1 && low.y < 0.05 && rise[1 - i] < up * 0.45 && this.speed(i, low.t, "uppercut") > 3.4) { kind = "uppercut"; start = low; } // both hands coming up together is a guard, not two uppercuts
      else if (over > 0.72 && (now.x - was.x) * side > 0.04 && over > Math.abs(now.y - wide.y) * 1.2 && now.x * side > -0.12 && now.y > -0.2 && this.speed(i, wide.t, "hook") > 3.4) { kind = "hook"; start = wide; }
      if (!kind) return; this.out[i] = true; this.bent[i] = go < this.need; this.peak[i] = h.ext; this.low[i] = from.e; this.at[i] = t; this.swing[i] = { kind, from: start.t, t, v: this.speed(i, start.t, kind) };
    });
    // the shield: how much of your face is behind your gloves, measured from where your head really is. An arm that is punching covers nothing.
    const hx = a.hx ?? a.dx, hy = a.hy ?? a.dy; this.covers = a.hands.map((h, i) => { if (!h.seen || this.out[i]) return 0; const x = Math.abs(h.x - hx), y = h.y - hy; return clamp((0.86 - x) / 0.34, 0, 1) * clamp((y - 0.08) / 0.3, 0, 1) * clamp((1.75 - y) / 0.35, 0, 1); }); this.cover = (this.covers[0] + this.covers[1]) / 2; this.guard = this.cover > (this.guard ? 0.5 : 0.66);
    this.x = (a.dx + hx) / 2; this.y = (a.dy + hy) / 2; this.tilt = a.tilt || 0; this.duck = this.duck ? this.y < -0.24 : this.y < -0.36; const s = Math.sign(this.x), d = Math.abs(this.x); this.lean = this.lean === s && d > 0.24 ? s : d > 0.36 ? s : 0;
  }
  finish(i, w) { this.swing[i] = null; this.quick.push(w.v / PACE[w.kind]); if (this.quick.length > 9) this.quick.shift(); this.list.push({ hand: i, kind: w.kind, speed: w.v, power: powerOf(w.kind, w.v, this.pace) }); }
  take() { const q = this.list; this.list = []; return q; }
}

/** What saves you from each attack. "main" is the hint on the screen. */
export const ATTACKS = { jab: { main: "block", hurt: 11, wind: 0.95 }, hook: { main: "duck", hurt: 15, wind: 1.1 }, slam: { main: "lean", hurt: 21, wind: 1.3 } };
/** Where your head is decides everything. me = { x, y, cover }: x and y in shoulder-widths from where you stand, cover 0 to 1. aim = where your head was when they wound up: that is where the fist goes.
 *  Returns { how, share }: "dodge" (it misses), "graze" (it brushes you), "block" (on your shield), "break" (too heavy for the shield) or "hit", and how much of the punch you feel. */
export const CLEAR = { jab: 0.3, hook: 0.34, slam: 0.36 }, SHIELD = 0.88, BREAK = 0.4;
export function answer(kind, me, aim = { x: 0, y: 0 }) {
  const dx = Math.abs(me.x - aim.x), down = aim.y - me.y, away = kind === "jab" ? Math.max(dx, down) : kind === "hook" ? -me.y : dx, need = CLEAR[kind]; if (away >= need) return { how: "dodge", share: 0 };
  const near = away > need * 0.66 ? 0.5 : 1, c = clamp(me.cover, 0, 1), share = near * (1 - c * (kind === "slam" ? BREAK : SHIELD)); return { how: c > 0.6 ? (kind === "slam" ? "break" : "block") : near < 1 ? "graze" : "hit", share };
}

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
/** One of your punches lands. foe = { open, guard }, power = how fast it was (see powerOf). Changes me, returns { n: damage, gold, weak }. */
export function punch(me, foe, kind, power = 1) {
  const gold = me.charge >= 1, weak = me.energy < 0.12, base = { straight: 7, hook: 9, uppercut: 11 }[kind], n = base * power * (1 + me.got.power * 0.22) * (foe.open ? 2 + me.got.counter * 0.45 : 1) * (foe.guard && !gold ? 0.25 : 1) * (weak ? 0.35 : 1) * (gold ? 5 : 1);
  me.energy = Math.max(0, me.energy - 0.07 - 0.03 * power); if (gold) me.charge = 0; else me.charge = Math.min(1, me.charge + (foe.guard ? 0.015 : 0.045) * Math.min(1.5, power) * (1 + me.got.super * 0.4)); me.hp = Math.min(me.max, me.hp + me.got.drain * n * 0.03); return { n, gold, weak };
}
export function rest(me, dt) { me.energy = Math.min(1, me.energy + dt * 0.2 * (1 + me.got.wind * 0.35)); }
/** Their punch arrives. share = how much of it you feel (from answer). Returns how much it hurt. */
export function ouch(me, kind, { how, share }, foe) { const n = ATTACKS[kind].hurt * foe.hurt * share * (how === "block" || how === "break" ? 0.65 ** me.got.block : 1); me.hp = Math.max(0, me.hp - n); return n; }
