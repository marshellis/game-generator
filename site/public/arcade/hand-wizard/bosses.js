// What the bosses do. Every attack warns you first (its name and how to beat it), then runs a small script; damage always arrives as something you can block.
// The browser that runs the monsters runs the scripts. Teammates get the warning (online.boss) and each flying thing (online.shot), so everybody sees the same fight.
import * as T from "./vendor/three.mjs";
import { glow } from "./world.js";
import { orb, back } from "./effects.js";
import { shape } from "./shapes.js";
import { ATTACKS, BREAK, pickAttack } from "./waves.js";
import * as snd from "./sound.js";
const rnd = (a, b) => a + Math.random() * (b - a), clamp = (v, a, b) => Math.max(a, Math.min(b, v)), V = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z);
const HUE = { king: 0xc05aff, dragon: 0xff7a20 };

export function makeBosses(A) {
  const { g, world, fxs, fx, hit } = A, mouth = (m) => { const p = m.center(V()); p.z += 1.5; p.y += 1.4; return p; };
  /** Runs f(i) n times, `gap` seconds apart. */
  const every = (a, n, gap, f, from = 0) => { a.did ??= 0; while (a.did < n && a.t >= from + a.did * gap) f(a.did++); return a.t > from + n * gap + 0.25; };
  const floor = (m, size) => fxs.wave(V(m.pos.x, 0.2, m.pos.z), HUE[m.type], size, 0.7);
  // each script gets (boss, its state, seconds passed) every frame and answers true when it is over
  const RUN = {
    orbs: (m, a) => every(a, a.angry ? 4 : 3, 0.3, () => A.shoot(mouth(m).add(V(rnd(-2, 2), rnd(-0.6, 0.9), 0)), m.d.dmg, 14, 0xc05aff)),
    ghosts: (m, a) => every(a, a.angry ? 8 : 6, 0.32, (i) => { const k = i % 2 ? 1 : -1; A.shoot(mouth(m), 7, 15, 0x9a6cff, null, { b: "ghost", z: 0.95, x: k * rnd(7, 11), y: rnd(0, 3) }); }),
    swords: (m, a) => every(a, a.angry ? 5 : 3, 0.75, (i) => { const at = m.center(V()).add(V((i % 3 - 1) * 4, 5, 1)); fxs.pop(at, 0xd9a0ff, 5, 0.4); snd.play.blade(); A.shoot(at, 13, 20, 0xb070ff, null, { b: "sword", z: 1.9, s: 1 }); }, 0.1),
    slam: (m, a, dt) => { const n = a.angry ? 2 : 1; m.pos.y = a.t < 0.45 ? Math.sin((a.t / 0.45) * 3.14) * 3.4 : 0; if (a.t < 0.45) return false; return every(a, n, 0.95, () => { floor(m, 15); fxs.chunks(V(m.pos.x, 0.4, m.pos.z + 2), [0x3a2060, 0xb060ff, 0x6b668a], 16, 11, 0.4); fxs.puff(V(m.pos.x, 0.3, m.pos.z), 7, 2.6, 0x4a3a7a, 3); world.shake = 1.1; snd.play.boom(); A.shoot(V(m.pos.x, 0.5, m.pos.z + 3), 20, 15, 0x9a40ff, null, { b: "spike", z: 2, low: 1 }); }, 0.45); },
    step: (m, a) => { if (a.home == null) { a.home = m.pos.x; a.spots = [-6, 6, -2.5, 4, 0].slice(0, a.angry ? 5 : 3); } return every(a, a.spots.length, 0.7, (i) => { const p = m.center(V()); fxs.puff(p, 9, 3, 0x3a2070, 2, 0.8); fxs.pop(p, 0xb060ff, 6, 0.35); m.pos.x = a.spots[i]; const q = m.center(V()); fxs.pop(q, 0xe0b0ff, 7, 0.4); fxs.wave(q, 0xb060ff, 5, 0.5, false); snd.tone(900, 180, 0.25, 0.2, "triangle"); A.shoot(mouth(m), 11, 19, 0xc05aff, null, { b: "skull", z: 1.1 }); }); },
    moon: (m, a) => big(m, a, "moon", 0x8a30ff), mega: (m, a) => big(m, a, "sun", 0xff5a10),
    fireballs: (m, a) => every(a, a.angry ? 6 : 4, 0.2, () => A.shoot(mouth(m).add(V(rnd(-2, 2), rnd(-0.6, 0.9), 0)), m.d.dmg * 0.8, 17, 0xff7a20)),
    breath: (m, a) => { world.shake = Math.max(world.shake, 0.3); if (!a.said) { a.said = true; snd.play.beam(); } return every(a, a.angry ? 20 : 14, 0.1, (i) => { const p = mouth(m); for (let k = 0; k < 3; k++) fxs.puff(p, 1, 1.6, 0x5a3030, 0.6, 0.5); A.shoot(p, 3.2, 24, i % 2 ? 0xff5a10 : 0xffb030, null, { b: "flame", z: 0.8, x: Math.sin(i * 0.7) * 4, q: 1 }); }); },
    twisters: (m, a) => every(a, a.angry ? 4 : 2, 0.12, (i) => { const k = i % 2 ? 1 : -1; snd.play.wind(); A.shoot(V(k * 5, 0.5, m.pos.z + 3), a.angry ? 11 : 16, i > 1 ? 9 : 12, 0x7ad8c8, null, { b: "twister", z: 1.5, x: k * 6, w: 1, low: 1 }); }),
    rain: (m, a) => every(a, a.angry ? 9 : 6, 0.38, (i) => { const x = rnd(-9, 9); A.shoot(V(x, 19, rnd(-22, -12)), 9, 15, 0xff6a20, null, { b: "rock", z: 1.5, s: 1 }); if (i % 3 === 0) snd.play.meteor(); }),
    dive: (m, a, dt) => {
      const p = m.pos, home = m.d.stop; if (a.hit == null) { const k = clamp(a.t / 1.25, 0, 1), e = k * k * (3 - 2 * k); a.x ??= p.x; a.z ??= p.z; p.z = a.z + (1.2 - a.z) * e; p.x = a.x * (1 - e); p.y = Math.sin(k * 3.14) * 2.6; world.gust = 2; if (!a.said) { a.said = true; snd.play.roar(); } world.particles.add(p.x + rnd(-3, 3), p.y + 4, p.z - 1, 0, 0, -6, 0xff8a30, 1, 0.5); m.charge = 1 - k; if (k < 1) return false;
        a.hit = a.t; m.swing = 1; A.melee(m, 24); const r = A.incoming(24, 0); fxs.pop(V(0, 3, 4), 0xff9a40, 6, 0.3); world.shake = 1.1; if (r === "reflect") { hit(m, m.maxHp * 0.05, "#9ff0ff"); A.say("Bonk! Right on the nose!"); } return false; }
      const k = clamp((a.t - a.hit - 0.35) / 1.1, 0, 1); p.z = 1.2 + (home - 1.2) * k; p.y = Math.sin(k * 3.14) * 5; return k >= 1;
    },
  };
  /** The big one: a ball grows over the boss. Hurt the boss enough and it blows up in its own face; otherwise it comes for you. */
  function big(m, a, body, color) {
    const LONG = 3.6; if (a.hp == null) { a.hp = m.hp; charge(m, body, color, LONG, () => m.atk === a && !a.out); snd.play.charge(); }
    if (a.out) return a.t > a.out; m.charge = clamp(a.t / LONG, 0, 1); world.shake = Math.max(world.shake, m.charge * 0.35); const p = m.center(V()).add(V(0, 5.5, 1));
    if (a.hp - m.hp >= m.maxHp * BREAK[m.type]) { a.out = a.t + 1.9; m.charge = 0; fxs.dome(p, color, 10, 0.7); fxs.pop(p, 0xffffff, 11, 0.4); fxs.chunks(p, [color, 0xffffff], 24, 12, 0.35); world.shake = 1; snd.play.boom(); snd.play.reflect(); hit(m, m.maxHp * 0.04, "#ffe27a"); A.say("You broke it!"); A.tell(m, "broke"); return false; }
    if (a.t < LONG) return false; a.out = a.t + 0.8; m.charge = 0; m.swing = 1; A.shoot(p, 34, 14, color, null, { b: body, z: 3.4 }); return false;
  }
  /** The ball itself, on every player's screen. */
  function charge(m, body, color, long, on) { const o = new T.Group(), s = new T.Mesh(shape(body), new T.MeshStandardMaterial({ color, emissive: color, emissiveIntensity: 0.6, flatShading: true })); o.add(s, orb(color, 1.15), glow(color, 5, 0.8)); fx(o, long, (dt, f) => { if (!on()) { f.life = 0; return; } const k = 1 - f.life / f.max; m.center(o.position); o.position.y += 5.5; o.position.z += 1; o.scale.setScalar(0.3 + k * 3); s.rotation.y += dt * (2 + k * 9); for (let i = 0; i < 3; i++) { const a = rnd(0, 6.283), r = 5 + k * 3; world.particles.add(o.position.x + Math.cos(a) * r, o.position.y + Math.sin(a) * r, o.position.z, -Math.cos(a) * r * 2, -Math.sin(a) * r * 2, 0, color, 0.7, 0.45); } }); }
  /** The name of the attack in big letters, and how to beat it. */
  function warn(m, a) { A.banner(a.name + "!"); A.say(a.tip); m.center(V()); fxs.wave(m.center(V()), HUE[m.type], m.d.r * 2.4, 0.6, false); snd.tone(160, 90, 0.4, 0.3, "sawtooth"); }

  return {
    /** One frame of a boss that has reached its spot. */
    tick(m, dt) {
      const angry = m.hp < m.maxHp * 0.45;
      if (m.atk) { const a = m.atk; a.t += dt; if (RUN[a.id](m, a, dt)) { m.atk = null; m.charge = 0; m.pos.y = 0; m.cool = angry ? 1.7 : 2.4; if (++m.phase % 3 === 0) { A.spawn("bat"); if (angry) A.spawn(m.type === "king" ? "blob" : "bat"); } } return; }
      m.pos.x += (Math.sin(m.age * 0.45) * 5 - m.pos.x) * Math.min(1, dt * 2.5); m.cool -= dt;
      if (!m.next && m.cool < 1.2) { m.next = pickAttack(m.type, angry, (m.past ??= [])); m.past.push(m.next.id + (m.next.angry ? "!" : "")); m.cool = m.next.wind; warn(m, m.next); A.tell(m, m.next.id); }
      if (!m.next) return; m.charge = clamp(1 - m.cool / m.next.wind, 0, 1); if (m.cool <= 0) { m.atk = { id: m.next.id, t: 0, angry }; m.next = null; m.charge = 0; }
    },
    /** A teammate's screen: the leader says this boss is about to do something. */
    heard(m, id) { if (id === "broke") { m.big = null; A.say("You broke it!"); const p = m.center(V()).add(V(0, 5.5, 1)); fxs.dome(p, HUE[m.type], 10, 0.7); snd.play.boom(); return; } const a = ATTACKS[m.type]?.find((q) => q.id === id); if (!a) return; warn(m, a); if (a.angry) { const me = (m.big = {}); charge(m, id === "moon" ? "moon" : "sun", id === "moon" ? 0x8a30ff : 0xff5a10, a.wind + 3.6, () => m.big === me && !m.dying && !m.dead); } },
    RUN, start: (m, id, angry = false) => { m.next = null; m.atk = { id, t: 0, angry }; },
  };
}
/** What a boss throws, made of one of the 3D shapes (or a little tornado). */
export function thrown(name, color, size) {
  if (name === "twister") { const o = new T.Group(); for (let i = 0; i < 7; i++) { const c = new T.Mesh(shape("twist" + i), new T.MeshBasicMaterial({ color, transparent: true, opacity: 0.34, blending: T.AdditiveBlending, depthWrite: false, side: T.DoubleSide })); c.rotation.x = 1.57; c.position.y = i * 0.62; o.add(c); } o.scale.setScalar(size); return o; }
  const o = new T.Group(), g = shape(name); o.add(new T.Mesh(g, new T.MeshStandardMaterial({ color, emissive: color, emissiveIntensity: 0.5, flatShading: true, roughness: 0.4 }))); const edge = new T.Mesh(g, new T.MeshBasicMaterial({ color: 0xffffff, side: T.BackSide, fog: false })); edge.scale.setScalar(1.08); o.add(edge); if (name === "spike") { const one = o.children.slice(); for (const k of [-2, -1, 1, 2]) for (const q of one) { const c = q.clone(); c.position.x = k * 1.15; c.rotation.y = k; c.scale.multiplyScalar(1 - Math.abs(k) * 0.14); o.add(c); } } /* the slam is a wall of them */ o.scale.setScalar(size); return o;
}
