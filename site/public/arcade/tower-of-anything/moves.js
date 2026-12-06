/* Tower of Anything - recipe-driven move effects. Nothing here is a premade move: every effect is assembled from the
 * recipe's delivery, form, element colours, particle, subject, size, count, speed, origin, effects and power.
 * Driven by the combat events: cast -> release -> impact (+ defend / heal / buff / dot / interrupt / ko).
 */
(function () {
  'use strict';
  const TOA = window.TOA;
  const U = TOA.U, G = TOA.G;
  const V3 = THREE.Vector3;
  const _a = new V3(), _b = new V3(), _c = new V3(), _d = new V3(), _e = new V3(), _up = new V3(0, 1, 0), _q = new THREE.Quaternion();
  const WHITE = new THREE.Color(1, 1, 1), BLACK = new THREE.Color(0, 0, 0), _k = new THREE.Color(), _k2 = new THREE.Color();

  const lum = (c) => c.r * 0.3 + c.g * 0.59 + c.b * 0.11;
  const SECOND = { fire: 'ember', lava: 'ember', ice: 'snow', snow: 'snow', lightning: 'flare', water: 'bubble', earth: 'rock', nature: 'petal', void: 'star', cosmic: 'spark', explosive: 'ember',
    poison: 'bubble', acid: 'bubble', light: 'flare', shadow: 'void', plasma: 'flare', nuclear: 'spark', metal: 'spark', crystal: 'spark', sound: 'ring', psychic: 'ring', time: 'cross', gravity: 'ring',
    sand: 'dust', steam: 'puff', magnet: 'spark', candy: 'star', rainbow: 'star', ghost: 'puff', slime: 'droplet', bubble: 'bubble', digital: 'pixel', smoke: 'puff', love: 'heart', dream: 'star', chaos: 'star', paper: 'petal', flower: 'leaf', blood_moon: 'droplet' };
  const FORM_ICON = { punch: '\u{1F44A}', uppercut: '\u{1F44A}', kick: '\u{1F9B5}', slap: '\u{1F44B}', headbutt: '\u{1F915}', elbow: '\u{1F4AA}', combo: '\u{1F4A5}', bite: '\u{1F9B7}', claw: '\u{1F43E}', tackle: '\u{1F3C8}', grab: '\u{1F91C}', slam: '\u{1F4A2}',
    blade: '\u{1F5E1}️', hammer: '\u{1F528}', axe: '\u{1FA93}', whip: '\u{1FA62}', spear: '\u{1F531}', orb: '\u{1F52E}', bolt: '⚡', arrow: '\u{1F3F9}', shards: '❄️', missile: '\u{1F680}', bomb: '\u{1F4A3}', disc: '\u{1F94F}',
    beam: '\u{1F526}', breath: '\u{1F32C}️', explosion: '\u{1F4A5}', shockwave: '〰️', storm: '⛈️', cage: '\u{1F9CA}', curse: '\u{1F441}️', gravitywell: '\u{1F300}', timestop: '⏱️', meteor: '☄️', rain: '\u{1F327}️',
    pillar: '\u{1FAA8}', quake: '\u{1F30B}', vines: '\u{1F33F}', blackhole: '\u{1F573}️', tornado: '\u{1F32A}️', wave: '\u{1F30A}', summon: '✨', throw: '\u{1F94E}', charge: '\u{1F4A8}', transform: '\u{1F31F}',
    shield: '\u{1F6E1}️', wall: '\u{1F9F1}', dome: '\u{1F535}', armor: '\u{1F9BE}', reflect: '\u{1FA9E}', dodge: '\u{1F4A8}', teleport: '✨', absorb: '\u{1F300}', decoy: '\u{1F465}', heal: '\u{1F49A}', powerup: '⚡', grow: '\u{1F4C8}' };

  function Moves(ctx) {
    this.ctx = ctx; this.fx = ctx.fx; this.F = ctx.fighters; this.live = {}; this.def = [null, null]; this.buffFx = [null, null]; this.reflectQ = [[], []];
  }
  Moves.FORM_ICON = FORM_ICON;

  // ------------------------------------------------------------------ helpers
  Moves.prototype.palette = function (r) {
    const laser = (r.delivery === 'beam' && r.form === 'beam' && (r.element === 'force' || !r.element));
    const c = (laser ? ['#ff2a3a', '#ff9a5a', '#ff0020'] : r.colors).map((h) => new THREE.Color(h));
    let glow = c[0];
    for (const x of c) if (lum(x) > lum(glow)) glow = x;
    const main = lum(c[0]) < 0.12 ? glow.clone() : c[0].clone();
    const alt = lum(c[1]) < 0.12 ? c[2].clone() : c[1].clone();
    const deep = c[2].clone();
    if (lum(main) < 0.25) main.lerp(WHITE, 0.25);
    // near-white palettes (plain force, white, paper...) get a warm comic-book impact colour instead of pure white
    const hsl = {}; main.getHSL(hsl);
    if (hsl.s < 0.25 && hsl.l > 0.7) { main.set('#ffd257'); alt.set('#ff8a3a'); }
    const hot = main.clone().lerp(WHITE, 0.4);
    return { c, main, alt, deep, hot, glow: glow.clone().multiplyScalar(1.25) };
  };
  Moves.prototype.ptype = function (name) { return TOA.PT[name] != null ? TOA.PT[name] : TOA.PT.spark; };
  // one particle, no allocation
  Moves.prototype.pp = function (type, x, y, z, vx, vy, vz, life, s0, s1, col, col1, grav, drag) {
    const p = this.fx.P(); p.at(x, y, z); p.vel(vx, vy, vz); p.life = life; p.s0 = s0; p.s1 = s1 == null ? -1 : s1; p.col(col); if (col1) p.col1(col1); p.type = type; p.grav = grav || 0; p.drag = drag || 0;
    if (type === TOA.PT.flame || type === TOA.PT.streak) p.rot = type === TOA.PT.flame ? 0 : p.rot;
    return p;
  };
  // radial burst
  Moves.prototype.burstP = function (type, x, y, z, n, sp0, sp1, life, s0, s1, col, col1, grav, drag, up, flat) {
    const fx = this.fx; n = fx.n(n);
    for (let i = 0; i < n; i++) {
      let dx = Math.random() * 2 - 1, dy = Math.random() * 2 - 1, dz = Math.random() * 2 - 1;
      if (flat) dy *= 0.15;
      const l = Math.sqrt(dx * dx + dy * dy + dz * dz) || 1, sp = U.rr(sp0, sp1);
      const p = this.pp(type, x, y, z, (dx / l) * sp, (dy / l) * sp + (up || 0), (dz / l) * sp, life * U.rr(0.6, 1.2), s0 * U.rr(0.7, 1.3), s1, col, col1, grav, drag);
      fx.spawn(p);
    }
  };
  Moves.prototype.ring = function (x, y, z, color, size, dur, flat, thick) {
    const fx = this.fx; const m = fx.glowMesh(flat ? G.ringFlat : G.ring, color, 1); if (!m) return;
    m.position.set(x, y, z); let t = 0; const cam = this.ctx.camera;
    if (thick) m.geometry = flat ? G.ringFlat : G.ring;
    m.geometry = flat ? G.ringMidFlat : G.ringThin;
    fx.addActor({ update(dt) { t += dt; const u = t / dur; const s = 0.2 + U.easeOutCubic(u) * size; m.scale.set(s, flat ? 1 : s, s); if (!flat) m.quaternion.copy(cam.quaternion); m.material.opacity = (1 - u) * (1 - u) * (flat ? 0.22 : 0.6); return u < 1; }, dispose() { fx.free(m); } });
  };
  Moves.prototype.flashSprite = function (x, y, z, color, size, dur, op) {
    const fx = this.fx; size = Math.min(size, 5.5); const s = fx.glowSprite(color, size, 1); if (!s) return; s.position.set(x, y, z); let t = 0; op = Math.min(op || 0.7, size > 3.5 ? 0.4 : 1);
    fx.addActor({ update(dt) { t += dt; const u = t / dur; s.material.opacity = (1 - u) * op; const k = size * (0.6 + u * 0.8); s.scale.set(k, k, 1); return u < 1; }, dispose() { fx.free(s); } });
  };
  Moves.prototype.sphereBlast = function (x, y, z, color, size, dur) {
    const fx = this.fx; const m = fx.glowMesh(G.sphere, color, 1); if (!m) return; m.position.set(x, y, z); let t = 0;
    const core = fx.glowMesh(G.sphere, WHITE, 1); if (core) core.position.set(x, y, z);
    fx.addActor({ update(dt) { t += dt; const u = t / dur; const s = 0.2 + U.easeOutCubic(u) * size; m.scale.setScalar(s); m.material.opacity = Math.pow(1 - u, 1.6) * 0.9;
      if (core) { core.scale.setScalar(s * 0.35 * (1 - u)); core.material.opacity = (1 - u) * 0.8; } return u < 1; }, dispose() { fx.free(m); fx.free(core); } });
  };
  // a timer on game time (pauses, slows and clears with the effects)
  Moves.prototype.later = function (sec, fn) { let t = 0; this.fx.addActor({ update(dt) { t += dt; if (t >= sec) { fn(); return false; } return true; } }); };
  Moves.prototype.text = function (pos, text, cls) { this.ctx.floatText && this.ctx.floatText(pos, text, cls); };
  Moves.prototype.aim = function (side, out) { const f = this.F[side]; return out.set(f.base.x, f.base.y + 1.55 * f.scale, f.base.z); };
  // flip = face right (emoji animals and vehicles face left)
  Moves.prototype.emojiSprite = function (emoji, size, flip) { const key = flip ? emoji + '\u0000f' : emoji; const tex = U.emojiTex(emoji, flip); const s = this.fx.sprite(tex, size, 1); if (!s) { U.emojiRelease(key); return null; } s._emoji = key; return s; };
  Moves.prototype.freeSprite = function (s) { if (!s) return; if (s._emoji) U.emojiRelease(s._emoji); s._emoji = null; this.fx.free(s); };
  Moves.prototype.origin = function (m, out) {
    const C = this.F[m.cs], T = this.F[m.ts], o = m.r.origin;
    if (o === 'sky' || o === 'above') return out.set(T.base.x - C.facing * 2.5, 11.5, -1.5);
    if (o === 'ground') return out.set(T.base.x, 0.2, T.base.z + 0.3);
    if (o === 'behind') return out.set(T.base.x + C.facing * 3.5, 2.2, -0.5);
    if (o === 'around') return out.set(T.base.x + U.rr(-2.5, 2.5), U.rr(1.5, 3.5), U.rr(-2, 2));
    if (o === 'eyes') return C.eyePos(out, false);
    if (o === 'mouth') { C.headPos(out); out.x += C.facing * 0.25; return out; }
    if (o === 'hands') { C.handPos(out, true); C.handPos(_e, false); return out.add(_e).multiplyScalar(0.5); }
    return C.handPos(out, false);
  };
  Moves.prototype.secType = function (r) { return this.ptype(SECOND[r.element] || 'spark'); };
  Moves.prototype.isEyes = function (r) { return r.origin === 'eyes' || /\beyes?\b|stare|glare/i.test(r.text || ''); };

  // ------------------------------------------------------------------ event entry points
  Moves.prototype.onCast = function (e, cs) {
    const r = e.recipe, ts = 1 - cs;
    for (const k in this.live) { const o = this.live[k]; if (o.doneAt != null && this.fx.time - o.doneAt > 6) delete this.live[k]; }
    const m = { id: e.id, r, cs, ts, t: 0, charge: Math.max(0.05, e.charge || r.charge || 0.3), pal: this.palette(r), phase: 'charge', actors: [], cancelled: false, impacted: false };
    m.scale = U.clamp(r.size, 0.35, 4);
    m.big = r.power >= 8 || r.cosmic;
    this.live[e.id] = m;
    const C = this.F[cs];
    if (r.role === 'attack') this.chargeAttack(m); else this.chargeSelf(m);
    if (r.cosmic) { this.ctx.dark(0.9, m.charge + 1.6); }
    return m;
  };
  Moves.prototype.onRelease = function (e, cs) {
    const m = this.live[e.id]; if (!m || m.cancelled) return;
    m.phase = 'travel'; m.travel = Math.max(0.08, e.travel || m.r.travel || 0.3); m.relT = 0;
    const D = DELIVER[m.r.delivery] || DELIVER.projectile;
    D.release.call(this, m);
    if (m.big) this.ctx.punch(this.F[m.cs].group.position, 0.2, 0.5);
  };
  Moves.prototype.onImpact = function (e, cs, ts) {
    if (e.counter) return this.counterStrike(e, cs, ts);
    let m = this.live[e.id];
    if (!m) {
      // the bounce-back of a reflected move (or a move we never saw cast): draw it on the target
      m = { id: e.id, r: e.recipe, cs, ts, pal: this.palette(e.recipe), scale: U.clamp(e.recipe.size, 0.35, 4), big: false, phase: 'travel', generic: true, actors: [] };
    }
    // a countered move whiffs exactly like a dodged one (the punch back is drawn by counterStrike)
    const ve = e.result === 'countered' ? Object.assign({}, e, { result: 'evaded' }) : e;
    m.impacted = true; m.phase = 'impact'; m.result = ve.result;
    const T = this.F[ts];
    const D = m.generic ? null : DELIVER[m.r.delivery] || DELIVER.projectile;
    if (D && D.impact) D.impact.call(this, m, ve); else this.genericImpact(m, ve);
    this.applyResult(m, e);
    m.doneAt = this.fx.time;
  };
  // COUNTER: the defender (cs) blurs across the gap and punches the attacker (ts), then hops home.
  Moves.prototype.counterStrike = function (e, cs, ts) {
    const C = this.F[cs], T = this.F[ts], P = TOA.POSES, ctx = this.ctx;
    const m = { id: e.id, r: e.recipe, cs, ts, pal: this.palette(e.recipe), scale: 1, big: false, phase: 'impact', actors: [], impacted: true, result: 'hit' };
    this.live[e.id] = m;
    this.endDefense(cs);
    C.moveTo(C.reachOffset(T, 1.25), 0, 0, 0.12, 0.3, U.easeOutQuad);
    C.play([[0, P.leap], [0.1, P.uppercut || P.punch], [0.4, P.uppercut || P.punch]], { k: 30, hold: 0.15, name: 'strike' });
    T.headPos(_a); _a.y += 1.1; this.text(_a, e.perfect ? 'PERFECT COUNTER!' : 'COUNTER!', 'counter');
    this.later(0.12, () => {
      T.chestPos(_b);
      this.impactBurst(m, _b.x - T.facing * 0.3, _b.y, _b.z, 1.2);
      this.ring(_b.x, _b.y, _b.z, m.pal.main, 2.4, 0.3, false);
      this.burstP(TOA.PT.spark, _b.x, _b.y, _b.z, 30, 3, 8, 0.4, 0.25, 0.02, WHITE, m.pal.main, 4, 1);
      T.hit(e.dmg || 6, { push: true, big: !!e.perfect });
      if (e.dmg > 0) this.damageNumber(T, e.dmg, e.perfect ? 'crit' : 'hit');
      ctx.shake(e.perfect ? 0.6 : 0.4); ctx.hitStop(e.perfect ? 0.14 : 0.08); ctx.punch(_b, 0.22, 0.4);
      if (e.perfect) ctx.slowMo(0.4, 0.6);
      this.later(0.3, () => { if (!C.koed && !C.falling) { C.home(0.4); C.play([[0, P.leap], [0.4, P.stance]], { k: 12, hold: 0.1, name: 'return' }); } });
    });
    m.doneAt = this.fx.time;
  };
  Moves.prototype.onInterrupt = function (e, cs) {
    const m = this.live[e.id]; if (!m) return;
    m.cancelled = true; m.phase = 'done';
    const C = this.F[cs]; C.handPos(_a, false);
    this.burstP(TOA.PT.smoke, _a.x, _a.y, _a.z, 14, 0.5, 1.6, 0.8, 0.4, 0.8, m.pal.deep, BLACK, -0.5, 1.5);
    this.burstP(TOA.PT.spark, _a.x, _a.y, _a.z, 12, 1, 3, 0.4, 0.25, 0, m.pal.main, null, 2, 1);
    C.headPos(_a); _a.y += 0.6; this.text(_a, 'INTERRUPTED!', 'warn');
    C.mover = null; C.home(0.4); C.idle();
  };

  // ------------------------------------------------------------------ charge phase
  Moves.prototype.chargeAttack = function (m) {
    const r = m.r, C = this.F[m.cs], P = TOA.POSES, self = this, fx = this.fx;
    const d = r.delivery, f = r.form;
    let pose = P.chMelee;
    if (d === 'melee') pose = (f === 'blade' || f === 'hammer' || f === 'axe') ? P.weaponUp : f === 'claw' ? P.clawUp : P.chMelee;
    else if (d === 'beam') pose = this.isEyes(r) || f === 'breath' ? P.chEyes : P.chBeam;
    else if (d === 'projectile') pose = f === 'arrow' || f === 'spear' || f === 'disc' || f === 'bomb' ? P.chThrow : P.chBeam;
    else if (d === 'rain' || d === 'summon' || d === 'vortex' || (d === 'area' && f !== 'slam')) pose = d === 'summon' ? P.chSummon : P.chSky;
    else if (d === 'ground') pose = P.chGround;
    else if (d === 'throw') pose = P.chThrow;
    else if (d === 'charge' || f === 'slam') pose = P.chCharge;
    else if (d === 'wave') pose = P.chWave;
    C.play([[0, pose], [m.charge, pose]], { k: 10, hold: 3, name: 'charge' });
    C.glow = 0.5;
    // the gathering energy: an orb at the casting point with particles pulled in
    const orb = fx.glowMesh(G.sphere, m.pal.main, 0.9), halo = fx.glowSprite(m.pal.main, 1, 0.8), core = fx.glowMesh(G.sphere, WHITE, 1);
    const eyes = this.isEyes(r) && d === 'beam';
    const handsUp = pose === P.chSky;
    let t = 0, emitT = 0;
    const maxR = (d === 'melee' || d === 'charge' ? 0.45 : 1) * (0.12 + Math.min(0.55, m.scale * 0.16 + r.power * 0.02));
    const sec = this.secType(r), main = this.ptype(r.particle);
    const ground = d === 'ground', sky = d === 'rain' || r.origin === 'sky' || r.origin === 'above';
    const T = this.F[m.ts];
    // ground warning circle under the target for big area / sky / ground moves (a tell to defend)
    let warn = null;
    if (d === 'area' || d === 'rain' || d === 'ground' || (d === 'vortex' && f !== 'blackhole')) {
      warn = fx.glowMesh(G.ringFlat, m.pal.main, 0.8); if (warn) warn.position.set(T.base.x, T.base.y + 0.03, T.base.z);
    }
    let cloud = 0;
    fx.addActor({
      update(dt) {
        t += dt;
        const done = m.phase !== 'charge' || m.cancelled;
        const u = Math.min(1, t / m.charge);
        if (eyes) { C.eyePos(_a, false); C.eyePos(_b, true); _a.add(_b).multiplyScalar(0.5); }
        else if (handsUp) { C.handPos(_a, false); C.handPos(_b, true); _a.add(_b).multiplyScalar(0.5); _a.y += 0.35; }
        else if (pose === P.chBeam) { C.handPos(_a, false); C.handPos(_b, true); _a.add(_b).multiplyScalar(0.5); }
        else C.handPos(_a, false);
        const rr = maxR * U.easeOutCubic(u) * (eyes ? 0.4 : 1) * (1 + Math.sin(t * 30) * 0.08);
        if (orb) { orb.position.copy(_a); orb.scale.setScalar(rr); orb.material.opacity = done ? 0 : 0.85; }
        if (core) { core.position.copy(_a); core.scale.setScalar(rr * 0.55); core.material.opacity = done ? 0 : 1; }
        if (halo) { halo.position.copy(_a); const h = rr * 5 + 0.15; halo.scale.set(h, h, 1); halo.material.opacity = done ? 0 : 0.55; }
        if (warn) { const k = U.easeOutCubic(u) * (1.2 + m.scale * 0.5); warn.scale.set(k, 1, k); warn.material.opacity = done ? Math.max(0, warn.material.opacity - dt * 3) : 0.35 + Math.sin(t * 14) * 0.25; }
        if (!done) {
          emitT += dt * fx.budget;
          while (emitT > 0.016) {
            emitT -= 0.016;
            // particles pulled in from around
            const a = Math.random() * 6.283, b = Math.random() * 3.14 - 1.57, R = 0.9 + m.scale * 0.35;
            const px = _a.x + Math.cos(a) * Math.cos(b) * R, py = _a.y + Math.sin(b) * R, pz = _a.z + Math.sin(a) * Math.cos(b) * R;
            const p = self.pp(Math.random() < 0.6 ? main : TOA.PT.spark, px, py, pz, (_a.x - px) * 2.4, (_a.y - py) * 2.4, (_a.z - pz) * 2.4, 0.4, 0.22 * Math.min(2, m.scale), 0.02, m.pal.main, m.pal.hot);
            p.a = 0.9; fx.spawn(p);
            if (ground && Math.random() < 0.5) { const q = self.pp(TOA.PT.dust, T.base.x + U.rr(-1.2, 1.2), T.base.y + 0.05, U.rr(-1, 1), 0, U.rr(0.5, 1.5), 0, 0.7, 0.3, 0.6, m.pal.deep, null, 1, 0.5); q.blend = 1; fx.spawn(q); }
            if (sky && Math.random() < 0.55) {
              // a dark cloud gathers above the target
              const cx = T.base.x - (self.F[m.cs].facing) * 0.8 + U.rr(-2.4, 2.4) * (0.6 + u * 0.6), cy = 6.4 + U.rr(-0.4, 0.5), cz = U.rr(-1.6, 0.4);
              const q = self.pp(TOA.PT.puff, cx, cy, cz, U.rr(-0.2, 0.2), 0, 0, 1.4, 1.6 + m.scale * 0.4, 2.4 + m.scale * 0.5, r.element === 'lightning' || r.form === 'storm' ? _k.setRGB(0.18, 0.2, 0.28) : _k.copy(m.pal.deep).multiplyScalar(0.5));
              q.blend = 1; q.a = 0.85; q.fadeIn = 0.3; fx.spawn(q);
              if ((r.element === 'lightning' || r.form === 'storm') && Math.random() < 0.08) { const z = self.pp(TOA.PT.flare, cx, cy, cz, 0, 0, 0, 0.15, 2.5, 3, m.pal.hot); fx.spawn(z); }
              cloud++;
            }
          }
        }
        if (done) { m.chargeDone = true; C.glow = 0; return false; }
        return true;
      },
      dispose() { fx.free(orb); fx.free(core); fx.free(halo); fx.free(warn); },
    });
    // melee and charge: dash so the hit lands at impact time
    if (d === 'melee' || d === 'charge' || f === 'slam') {
      const travel = r.travel || 0.15;
      const lead = d === 'charge' ? 0.45 : f === 'slam' ? 0.5 : 0.3;
      const start = Math.max(0, m.charge - lead);
      const dur = m.charge - start + travel;
      const arc = f === 'slam' ? 3.2 : d === 'charge' ? 0.25 : 0.7;
      let tt = 0, started = false;
      fx.addActor({ update(dt) {
        if (m.cancelled) return false;
        tt += dt;
        if (!started && tt >= start) {
          started = true;
          const gap = f === 'slam' ? 0.2 : d === 'charge' ? 1.2 : 1.25;
          C.moveTo(C.reachOffset(T, gap), 0, 0, dur, arc, d === 'charge' ? U.easeInQuad : U.easeInOut);
          if (f !== 'slam') C.play([[0, d === 'charge' ? P.charge : P.leap], [dur, d === 'charge' ? P.charge : pose]], { k: 14, hold: 1, name: 'dash' });
        }
        return !started;
      } });
    }
    // throw / charge-with-subject: show the subject in hand / under the caster during the charge
    if ((d === 'throw' || d === 'charge') && r.subject) {
      const s = this.emojiSprite(r.subject.emoji, d === 'charge' ? 1.6 * Math.min(2, m.scale) : 0.9 * Math.min(2.2, m.scale), d === 'charge' && C.facing > 0);
      if (s) {
        m.heldSprite = s; let t2 = 0;
        const glow = fx.glowSprite(m.pal.main, 1.8, 0.5);
        fx.addActor({ update(dt) {
          t2 += dt;
          if (m.phase !== 'charge' || m.cancelled) return false;
          if (d === 'throw') { C.handPos(_a, false); s.position.set(_a.x, _a.y + 0.35 * m.scale, _a.z + 0.2); s.material.rotation = Math.sin(t2 * 6) * 0.2; }
          else { s.position.set(C.group.position.x - C.facing * 0.2, C.group.position.y + 0.55 * Math.min(2, m.scale), C.group.position.z + 0.6); s.material.rotation = 0; }
          if (glow) { glow.position.copy(s.position); glow.position.z -= 0.05; }
          return true;
        }, dispose: () => { fx.free(glow); if (m.phase === 'charge' || m.cancelled) { this.freeSprite(s); m.heldSprite = null; } } });
      }
    }
  };

  Moves.prototype.chargeSelf = function (m) {
    const r = m.r, C = this.F[m.cs], P = TOA.POSES, fx = this.fx, self = this;
    const pose = r.role === 'heal' ? P.heal : r.role === 'buff' ? (r.form === 'transform' || r.form === 'grow' ? P.chSky : P.power) : (r.form === 'dodge' || r.form === 'teleport' ? P.crouch : P.chSelf);
    C.play([[0, pose], [m.charge, pose]], { k: 12, hold: 2, name: 'charge' });
    let t = 0, emitT = 0; const main = this.ptype(r.particle);
    fx.addActor({ update(dt) {
      t += dt; if (m.phase !== 'charge' || m.cancelled) return false;
      emitT += dt * fx.budget;
      const pos = C.group.position;
      while (emitT > 0.025) {
        emitT -= 0.025;
        const a = Math.random() * 6.283, R = 1.4;
        const px = pos.x + Math.cos(a) * R, pz = pos.z + Math.sin(a) * R, py = pos.y + U.rr(0.1, 2.2);
        const p = self.pp(r.role === 'heal' ? TOA.PT.cross : main, px, py, pz, (pos.x - px) * 1.8, 0.6, (pos.z - pz) * 1.8, 0.55, 0.22, 0.04, m.pal.main, m.pal.hot);
        fx.spawn(p);
      }
      return true;
    } });
    const ring = fx.glowMesh(G.ringFlat, m.pal.main, 0.8);
    if (ring) { let t2 = 0; fx.addActor({ update(dt) { t2 += dt; ring.position.set(C.group.position.x, C.base.y + 0.03, C.group.position.z); const k = 0.6 + Math.sin(t2 * 8) * 0.1 + Math.min(1, t2 / m.charge) * 0.6; ring.scale.set(k, 1, k); ring.material.opacity = 0.7; return m.phase === 'charge' && !m.cancelled; }, dispose() { fx.free(ring); } }); }
  };

  // ------------------------------------------------------------------ results on impact (shared)
  Moves.prototype.applyResult = function (m, e) {
    const T = this.F[m.ts], C = this.F[m.cs], ctx = this.ctx, r = m.r;
    const dmg = e.dmg || 0;
    T.chestPos(_a);
    const res = e.result;
    const push = r.effects && r.effects.indexOf('push') >= 0;
    if (e.perfect && res !== 'countered') { this.later(0.05, () => { _c.set(T.base.x, T.base.y + 3.3, 0); this.text(_c, 'PERFECT!', 'perfect'); }); this.ctx.flash(0.12, _k.setRGB(1, 0.85, 0.3)); this.ring(T.base.x, T.base.y + 1.3, 0, _k.setRGB(1, 0.85, 0.3), 3.2, 0.35, false); }
    else if (e.super && res !== 'hit') { this.later(0.05, () => { _c.set(T.base.x, T.base.y + 3.3, 0); this.text(_c, 'SUPER BLOCK!', 'super'); }); }
    if (res === 'countered') {
      // the defender slips the hit; the punch back is its own impact event
      T.moveTo(0, 0, 1.2, 0.1, 0.2, U.easeOutQuad); this.later(0.15, () => T.home(0.1));
      this.burstP(TOA.PT.dust, T.base.x, T.base.y + 0.1, 0, 12, 1, 3, 0.5, 0.4, 0.8, _k.setRGB(0.85, 0.85, 0.9), null, 0, 2, 0.5, true);
    } else if (res === 'evaded') {
      _b.set(T.base.x, T.base.y + 2.6, 0); this.text(_b, 'MISS!', 'miss');
    } else if (res === 'blocked') {
      this.defenseFlash(m.ts, 'crack', m.pal.main); T.block(0.4); _a.y += 1; this.text(_a, 'BLOCKED!', 'block');
      this.burstP(TOA.PT.spark, _a.x - T.facing * 0.8, _a.y - 1, _a.z + 0.3, 26, 3, 7, 0.5, 0.25, 0.02, WHITE, m.pal.main, 6, 1);
      ctx.shake(0.25);
    } else if (res === 'reflected') {
      this.defenseFlash(m.ts, 'flash', WHITE); _a.y += 1; this.text(_a, 'REFLECTED!', 'reflect');
      this.bounceBack(m, e);
      ctx.shake(0.3);
    } else if (res === 'reduced') {
      this.defenseFlash(m.ts, 'flash', m.pal.main); T.hit(dmg * 0.6, { push }); if (dmg >= 1) this.damageNumber(T, dmg, 'reduced');
      ctx.shake(0.15 + dmg / 80);
    } else {
      T.hit(dmg, { push, big: m.big });
      if (res === 'graze') { _b.set(T.base.x, T.base.y + 2.7, 0); this.text(_b, 'GRAZE', 'graze'); }
      if (dmg > 0) this.damageNumber(T, dmg, res === 'graze' ? 'graze' : dmg >= 25 ? 'crit' : 'hit');
      ctx.shake(Math.min(1, 0.2 + dmg / 32 + (m.big ? 0.3 : 0)));
      if (dmg >= 18 || m.big) { ctx.hitStop(dmg >= 28 || r.cosmic ? 0.14 : 0.08); ctx.punch(_a, m.big ? 0.32 : 0.18, 0.45); }
      if (r.cosmic) ctx.slowMo(0.35, 0.9);
      if (dmg >= 20 || r.cosmic) ctx.flash(r.cosmic ? 0.22 : Math.min(0.12, dmg / 260), m.pal.hot);
      // status-specific reactions
      const ef = e.effects || [];
      if (ef.indexOf('lift') >= 0) this.liftTarget(T, 0.9 + m.scale * 0.15, 1.3);
      if (ef.indexOf('drain') >= 0) this.drainStream(m, T, C);
      if (ef.indexOf('pull') >= 0 && r.delivery !== 'vortex') { T.moveTo(-T.facing * 0.9, 0, 0, 0.25, 0.2); this.later(450 / 1000, () => T.home(0.5)); }
    }
    if (m.r.delivery === 'melee' || m.r.delivery === 'charge' || m.r.form === 'slam') {
      this.later((m.r.form === 'combo' ? 650 : 320) / 1000, () => { if (!C.koed && !C.falling) { C.home(0.45); C.play([[0, TOA.POSES.leap], [0.45, TOA.POSES.stance]], { k: 12, hold: 0.1, name: 'return' }); } });
    }
  };
  Moves.prototype.damageNumber = function (T, dmg, cls) { T.headPos(_d); _d.y += 0.5; this.text(_d, '-' + Math.round(dmg), 'dmg ' + cls); };
  Moves.prototype.liftTarget = function (T, h, dur) {
    T.moveTo(T.off.x, h, 0, 0.35, 0, U.easeOutCubic);
    let t = 0; const fx = this.fx;
    fx.addActor({ update(dt) { t += dt; T.lift = U.bump(t, 0, 0.2, dur - 0.3, dur); if (t > dur && !T.mover) { T.moveTo(0, 0, 0, 0.35, 0, U.easeInQuad); return false; } return t < dur + 0.1; } });
  };
  Moves.prototype.drainStream = function (m, T, C) {
    const fx = this.fx, self = this; let t = 0, em = 0;
    fx.addActor({ update(dt) { t += dt; em += dt;
      while (em > 0.02) { em -= 0.02; T.chestPos(_a); C.chestPos(_b); const p = self.pp(TOA.PT.heart, _a.x, _a.y, _a.z, (_b.x - _a.x) * 1.6 + U.rr(-0.5, 0.5), (_b.y - _a.y) * 1.6 + U.rr(0.5, 1.5), U.rr(-0.5, 0.5), 0.6, 0.22, 0.12, _k.setRGB(1, 0.2, 0.3)); p.attract = 6; p.cx = _b.x; p.cy = _b.y; p.cz = _b.z; fx.spawn(p); }
      return t < 0.7; } });
  };
  Moves.prototype.defenseFlash = function (side, kind, color) {
    const d = this.def[side];
    if (d && d.flash) d.flash(kind, color);
  };
  // the attack visibly bounces back toward its caster (the server sends a new impact ~0.35 s later)
  Moves.prototype.bounceBack = function (m, e) {
    const fx = this.fx, self = this, T = this.F[m.ts], C = this.F[m.cs];
    T.chestPos(_a); _a.x -= T.facing * 0.9;
    const from = _a.clone();
    const core = fx.glowMesh(G.sphere, m.pal.main, 1), white = fx.glowMesh(G.sphere, WHITE, 1), tr = fx.trail(from.x, from.y, from.z, m.pal.main, 0.35 * Math.min(2, m.scale));
    const sp = m.r.subject ? this.emojiSprite(m.r.subject.emoji, 0.9) : null;
    let t = 0; const dur = 0.35;
    this.burstP(TOA.PT.spark, from.x, from.y, from.z, 24, 3, 8, 0.4, 0.3, 0.02, WHITE, m.pal.main, 4, 2);
    this.ring(from.x, from.y, from.z, WHITE, 2.2, 0.35, false);
    fx.addActor({ update(dt) {
      t += dt; const u = Math.min(1, t / dur);
      C.chestPos(_b);
      _c.copy(from).lerp(_b, u); _c.y += Math.sin(u * Math.PI) * 0.8;
      const s = 0.25 + Math.min(0.6, m.scale * 0.15);
      if (core) { core.position.copy(_c); core.scale.setScalar(s); }
      if (white) { white.position.copy(_c); white.scale.setScalar(s * 0.5); }
      if (sp) { sp.position.copy(_c); sp.material.rotation += dt * 12; }
      if (tr) tr.push(_c.x, _c.y, _c.z);
      if (Math.random() < 0.8) fx.spawn(self.pp(self.ptype(m.r.particle), _c.x, _c.y, _c.z, U.rr(-0.5, 0.5), U.rr(-0.5, 0.5), U.rr(-0.5, 0.5), 0.35, 0.3, 0.05, m.pal.main, m.pal.hot));
      return u < 1;
    }, dispose() { fx.free(core); fx.free(white); fx.freeTrail(tr); self.freeSprite(sp); } });
  };
  // generic impact burst (also used for bounce-backs and unknown shapes)
  Moves.prototype.genericImpact = function (m, e) {
    const T = this.F[m.ts]; T.chestPos(_a);
    this.impactBurst(m, _a.x, _a.y, _a.z, 1);
  };
  Moves.prototype.impactBurst = function (m, x, y, z, k) {
    const r = m.r, pal = m.pal, fx = this.fx;
    const pw = U.clamp(r.power / 10, 0.2, 1);
    const s = (0.5 + pw * 0.8) * Math.min(1.7, 0.8 + m.scale * 0.22) * (k || 1);
    const main = this.ptype(r.particle), sec = this.secType(r);
    this.flashSprite(x, y, z, pal.main, 2.4 * s, 0.2, 0.75);
    this.sphereBlast(x, y, z, pal.main, 0.75 * s, 0.3);
    this.burstP(main, x, y, z, 26 * s, 2, 6 * s, 0.55, 0.32 * s, 0.04, pal.hot, pal.main, 3, 1.5);
    this.burstP(sec, x, y, z, 14 * s, 1.5, 4.5 * s, 0.7, 0.26 * s, 0.04, pal.alt, null, 2, 1.2);
    this.burstP(TOA.PT.spark, x, y, z, 14 * s, 4, 10 * s, 0.3, 0.2, 0, pal.hot, pal.main, 0, 2);
    this.burstP(TOA.PT.streak, x, y, z, 8 * s, 6, 12, 0.18, 0.7, 0.3, pal.hot, null, 0, 3);
    this.ring(x, y, z, pal.main, 1.3 * s, 0.32, false);
    fx.flash(x, y + 0.5, z + 1.2, pal.main, 2.2 * s, 0.35);
  };

  // ------------------------------------------------------------------ per-delivery looks
  const DELIVER = {};

  // ---- MELEE: dash, wind-up, a strike that physically reaches, impact burst + speed lines
  DELIVER.melee = {
    release(m) {
      const r = m.r, C = this.F[m.cs], P = TOA.POSES, f = r.form, fx = this.fx;
      const strike = { punch: P.punch, uppercut: P.uppercut, kick: P.kick, slap: P.slap, headbutt: P.headbutt, bite: P.bite, claw: P.clawDown, grab: P.grab, blade: P.weaponDown, hammer: P.weaponDown, axe: P.weaponDown }[f] || P.punch;
      C.play([[0, strike], [0.35, strike]], { k: 30, hold: 0.15, name: 'strike' });
      // weapon: a glowing blade / hammer that follows the hand
      if (f === 'blade' || f === 'hammer' || f === 'axe' || f === 'elbow' && /staff|stick|bat/.test(r.text)) {
        const w = fx.glowMesh(f === 'blade' ? G.box : G.box, m.pal.main, 1), w2 = f !== 'blade' ? fx.solidMesh(G.box, m.pal.deep, { metal: 0.8, rough: 0.3, emissive: m.pal.main, ei: 0.4 }) : null;
        const tr = fx.trail(0, 0, 0, m.pal.main, 0.5 * Math.min(2, m.scale)); let t = 0; let started = false;
        const len = f === 'blade' ? 1.4 * Math.min(1.8, m.scale) : 1.1 * Math.min(1.6, m.scale);
        fx.addActor({ update(dt) {
          t += dt; const hd = C.body.j.hR; hd.updateMatrixWorld();
          hd.matrixWorld.decompose(_a, _q, _b);
          _c.set(0, -0.08 - len / 2, 0.05).applyMatrix4(hd.matrixWorld);
          if (w) { w.position.copy(_c); w.quaternion.copy(_q); w.scale.set(f === 'blade' ? 0.07 : 0.06, len, f === 'blade' ? 0.18 : 0.06); w.material.opacity = 0.9; }
          if (w2) { _d.set(0, -0.08 - len, 0.05).applyMatrix4(hd.matrixWorld); w2.position.copy(_d); w2.quaternion.copy(_q); w2.scale.set(f === 'axe' ? 0.12 : 0.32, f === 'axe' ? 0.36 : 0.26, f === 'axe' ? 0.5 : 0.26); }
          _e.set(0, -0.08 - len, 0.05).applyMatrix4(hd.matrixWorld);
          if (tr) { if (!started) { tr.start(_e.x, _e.y, _e.z, m.pal.main, 0.45); started = true; } tr.push(_e.x, _e.y, _e.z); }
          return t < 0.75;
        }, dispose() { fx.free(w); fx.free(w2); fx.freeTrail(tr); } });
      } else {
        // a glowing fist trail
        const tr = fx.trail(0, 0, 0, m.pal.main, 0.35); let t = 0, st = false;
        const hand = f === 'kick' ? null : f === 'headbutt' || f === 'bite' ? 'head' : 'hand';
        fx.addActor({ update(dt) {
          t += dt;
          if (hand === 'head') C.headPos(_a); else if (hand === 'hand') C.handPos(_a, false); else { C.body.j.fR.updateMatrixWorld(); _a.set(0, -0.06, 0.12); C.body.j.fR.localToWorld(_a); }
          if (tr) { if (!st) { tr.start(_a.x, _a.y, _a.z, m.pal.main, 0.32); st = true; } tr.push(_a.x, _a.y, _a.z); }
          return t < 0.45;
        }, dispose() { fx.freeTrail(tr); } });
      }
    },
    impact(m, e) {
      const r = m.r, T = this.F[m.ts], C = this.F[m.cs], f = r.form, fx = this.fx, self = this, P = TOA.POSES;
      T.chestPos(_a); _a.x -= T.facing * 0.25;
      const ev = e.result === 'evaded';
      if (f === 'combo') {
        const hits = U.clamp(Math.round(r.count > 1 ? r.count : 6), 4, 12);
        let i = 0, t = 0; const ax = _a.x, ay = _a.y, az = _a.z;
        fx.addActor({ update(dt) {
          t += dt;
          while (i < hits && t >= i * 0.075) {
            const pose = i % 3 === 2 ? P.kick : i % 2 ? P.jab : P.punch;
            C.play([[0, pose], [0.07, pose]], { k: 40, hold: 0.02, name: 'strike' });
            if (!ev) { self.burstP(TOA.PT.spark, ax, ay + U.rr(-0.4, 0.3), az + U.rr(-0.2, 0.3), 10, 3, 7, 0.25, 0.25, 0, WHITE, m.pal.main, 0, 2); self.flashSprite(ax, ay + U.rr(-0.4, 0.3), az + 0.3, m.pal.hot, 1.6, 0.12); T.flash = 1; T.flinchV += 4; }
            self.ctx.shake(0.12); i++;
          }
          return i < hits;
        } });
        if (!ev) this.impactBurst(m, ax, ay, az, 1.2);
        return;
      }
      if (!ev) {
        const k = f === 'slap' ? 0.7 : f === 'uppercut' || f === 'hammer' ? 1.3 : 1;
        this.impactBurst(m, _a.x, _a.y, _a.z, k);
        // speed lines toward the target
        for (let i = 0; i < fx.n(16); i++) { const p = this.pp(TOA.PT.streak, _a.x - C.facing * U.rr(0.5, 1.5), _a.y + U.rr(-0.8, 0.8), _a.z + U.rr(-0.6, 0.6), C.facing * U.rr(6, 12), 0, 0, 0.18, 0.9, 0.5, WHITE); p.rot = 0; p.a = 0.8; fx.spawn(p); }
        if (f === 'claw') { for (let k2 = 0; k2 < 3; k2++) { const tr = fx.trail(_a.x + 0.3, _a.y + 0.7 - k2 * 0.05, _a.z - 0.3 + k2 * 0.3, m.pal.hot, 0.08); if (tr) { let t = 0; const x0 = _a.x, y0 = _a.y, z0 = _a.z; fx.addActor({ update(dt) { t += dt; const u = Math.min(1, t / 0.12); tr.push(x0 + 0.3 - u * 0.6, y0 + 0.7 - u * 1.4, z0 - 0.3 + k2 * 0.3); tr.mat.uniforms.uOpacity.value = t < 0.12 ? 1 : Math.max(0, 1 - (t - 0.12) * 4); return t < 0.4; }, dispose() { fx.freeTrail(tr); } }); } } }
        if (f === 'slap') { _b.copy(_a); _b.y += 0.8; this.text(_b, 'SLAP!', 'pow'); }
        if (f === 'bite') { _b.copy(_a); _b.y += 0.8; this.text(_b, 'CHOMP!', 'pow'); }
        if (f === 'hammer') { this.ring(T.base.x, T.base.y + 0.05, 0, m.pal.main, 3, 0.45, true); this.burstP(TOA.PT.star, _a.x, _a.y + 0.8, _a.z, 8, 1, 2, 0.8, 0.3, 0.1, _k.setRGB(1, 0.95, 0.4), null, 2, 1); }
        if (f === 'uppercut' && e.result === 'hit') this.liftTarget(T, 1.4, 1.0);
      } else {
        this.burstP(TOA.PT.dust, _a.x, _a.y - 1, _a.z, 10, 0.5, 2, 0.6, 0.4, 0.8, m.pal.deep, null, 0, 2);
      }
    },
  };

  // ---- PROJECTILE: glowing cores with trails, count copies fanned out, bombs arc, missiles weave
  DELIVER.projectile = {
    release(m) {
      const r = m.r, C = this.F[m.cs], T = this.F[m.ts], P = TOA.POSES, fx = this.fx, self = this, f = r.form;
      C.play([[0, f === 'orb' || !f ? P.beam : P.throw], [0.3, f === 'orb' ? P.beam : P.throw]], { k: 26, hold: 0.25, name: 'strike' });
      const n = U.clamp(r.count | 0, 1, 12);
      const shots = []; const subj = r.subject && r.subject.emoji;
      const sz = 0.22 + Math.min(1.4, m.scale * 0.3);
      for (let i = 0; i < n; i++) {
        const delay = n > 1 ? (i / n) * Math.min(0.25, m.travel * 0.5) : 0;
        const spreadZ = n > 1 ? ((i / (n - 1)) - 0.5) * Math.min(2.4, 0.4 * n) : 0, spreadY = n > 1 ? Math.sin(i * 2.4) * 0.5 : 0;
        const s = { delay, spreadZ, spreadY, t: 0, live: false, done: false, core: null, white: null, halo: null, trail: null, shape: null, spr: null, from: new V3(), to: new V3() };
        shots.push(s);
      }
      const arc = (f === 'bomb' || r.form === 'throw') ? 2.6 : f === 'missile' ? 1.2 : 0.25;
      const fly = Math.max(0.12, m.travel);
      m.shots = shots;
      fx.addActor({ update(dt) {
        let alive = false;
        for (const s of shots) {
          if (s.done) continue; alive = true;
          s.t += dt;
          if (!s.live) {
            if (s.t < s.delay) continue;
            s.live = true; s.t = 0;
            self.origin(m, s.from); self.aim(m.ts, s.to); s.to.z += s.spreadZ * 0.25; s.to.y += s.spreadY * 0.2;
            s.dur = Math.max(0.1, fly - s.delay);
            s.core = fx.glowMesh(f === 'shards' ? G.octa : G.sphere, m.pal.main, 0.95); s.white = fx.glowMesh(G.sphere, WHITE, 1);
            s.halo = fx.glowSprite(m.pal.main, sz * 3.4, 0.6);
            s.trail = fx.trail(s.from.x, s.from.y, s.from.z, m.pal.main, sz * (f === 'arrow' || f === 'spear' ? 0.25 : 0.55));
            if (subj) s.spr = self.emojiSprite(subj, Math.max(0.8, sz * 3.2), C.facing > 0);
            else if (f === 'missile') s.shape = fx.solidMesh(G.cyl, _k.setRGB(0.85, 0.85, 0.9), { metal: 0.8, rough: 0.3 });
            else if (f === 'bomb') s.shape = fx.solidMesh(G.sphere, _k.setRGB(0.08, 0.08, 0.1), { metal: 0.3, rough: 0.4 });
            else if (f === 'disc') s.shape = fx.glowMesh(G.torusFat, m.pal.hot, 1);
            else if (f === 'arrow' || f === 'spear') s.shape = fx.glowMesh(G.link, m.pal.hot, 1);
            self.flashSprite(s.from.x, s.from.y, s.from.z, m.pal.hot, 2.2, 0.2);
          }
          const u = Math.min(1, s.t / s.dur);
          const e = f === 'missile' ? U.easeInQuad(u) : u;
          _a.copy(s.from).lerp(s.to, e);
          _a.z += Math.sin(u * Math.PI) * s.spreadZ;
          _a.y += Math.sin(u * Math.PI) * (arc + s.spreadY);
          if (f === 'missile') { _a.y += Math.sin(u * 20 + s.delay * 30) * 0.15 * (1 - u); _a.z += Math.cos(u * 17) * 0.15 * (1 - u); }
          // heading for oriented shapes
          _b.copy(s.from).lerp(s.to, Math.min(1, e + 0.02)); _b.z += Math.sin(Math.min(1, u + 0.02) * Math.PI) * s.spreadZ; _b.y += Math.sin(Math.min(1, u + 0.02) * Math.PI) * (arc + s.spreadY);
          _b.sub(_a); if (_b.lengthSq() < 1e-6) _b.set(C.facing, 0, 0); _b.normalize();
          const pulse = 1 + Math.sin(s.t * 40) * 0.08;
          if (s.core) { s.core.position.copy(_a); if (f === 'shards') { s.core.quaternion.setFromUnitVectors(_up, _b); s.core.scale.set(sz * 0.4, sz * 1.6, sz * 0.4); } else s.core.scale.setScalar(sz * pulse * (subj ? 0.6 : 1)); s.core.material.opacity = subj ? 0.4 : 0.95; }
          if (s.white) { s.white.position.copy(_a); s.white.scale.setScalar(sz * 0.45 * pulse * (subj ? 0.3 : 1)); s.white.material.opacity = 0.85; }
          if (s.halo) s.halo.position.copy(_a);
          if (s.spr) { s.spr.position.copy(_a); if (r.delivery === 'throw' || r.subject && (r.subject.arch === 'object' || r.subject.arch === 'food')) s.spr.material.rotation += dt * 8 * -C.facing; }
          if (s.shape) {
            s.shape.position.copy(_a);
            if (f === 'disc') { s.shape.rotation.set(Math.PI / 2 + 0.3, 0, s.t * 30); s.shape.scale.setScalar(sz * 1.3); }
            else if (f === 'bomb') { s.shape.scale.setScalar(sz * 0.9); s.shape.rotation.z += dt * 8; }
            else { s.shape.quaternion.setFromUnitVectors(_up, _b); if (f === 'missile') { s.shape.scale.set(sz * 0.35, sz * 2.2, sz * 0.35); } else { s.shape.position.addScaledVector(_b, -sz * 2); s.shape.scale.set(0.03, sz * (f === 'spear' ? 7 : 4.5), 0.03); } }
          }
          if (s.trail) s.trail.push(_a.x, _a.y, _a.z);
          // particle exhaust
          const main = self.ptype(r.particle);
          for (let k = 0; k < (f === 'missile' ? 3 : 2); k++) {
            const p = self.pp(f === 'missile' ? TOA.PT.flame : main, _a.x - _b.x * sz, _a.y - _b.y * sz, _a.z - _b.z * sz, -_b.x * 2 + U.rr(-0.6, 0.6), -_b.y * 2 + U.rr(-0.6, 0.6), U.rr(-0.6, 0.6), 0.35, sz * 1.2, 0.02, f === 'missile' ? _k.setRGB(1, 0.85, 0.4) : m.pal.hot, m.pal.main);
            fx.spawn(p);
          }
          if (f === 'missile' && Math.random() < 0.5) { const p = self.pp(TOA.PT.smoke, _a.x, _a.y, _a.z, U.rr(-0.3, 0.3), U.rr(0, 0.5), U.rr(-0.3, 0.3), 1.0, sz, sz * 3, _k.setRGB(0.6, 0.6, 0.65)); p.blend = 1; p.a = 0.6; fx.spawn(p); }
          if (f === 'bomb' && Math.random() < 0.7) fx.spawn(self.pp(TOA.PT.spark, _a.x, _a.y + sz, _a.z, U.rr(-1, 1), U.rr(0, 2), U.rr(-1, 1), 0.2, 0.2, 0, _k.setRGB(1, 0.9, 0.4)));
          if (u >= 1 && (m.impacted || s.t > s.dur + 0.4)) {
            s.done = true;
            if (shots.indexOf(s) > 0 || m.result === 'evaded') {
              // the extra copies (and a dodged shot) burst where they land
              const k = m.result === 'evaded' ? 0.6 : 0.5;
              if (m.result === 'evaded') { _a.x += C.facing * 1.5; _a.y = T.base.y + 0.3; }
              self.impactBurst(m, _a.x, _a.y, _a.z, k);
            }
            fx.free(s.core); fx.free(s.white); fx.free(s.halo); fx.freeTrail(s.trail); fx.free(s.shape); self.freeSprite(s.spr);
            s.core = s.white = s.halo = s.trail = s.shape = s.spr = null;
          }
        }
        return alive;
      }, dispose() { for (const s of shots) { fx.free(s.core); fx.free(s.white); fx.free(s.halo); fx.freeTrail(s.trail); fx.free(s.shape); self.freeSprite(s.spr); } } });
    },
    impact(m, e) {
      if (e.result === 'evaded') return;
      const T = this.F[m.ts]; T.chestPos(_a); _a.x -= T.facing * 0.3;
      const k = m.r.form === 'bomb' || m.r.form === 'missile' ? 1.5 : 1;
      this.impactBurst(m, _a.x, _a.y, _a.z, k);
      if (k > 1) { this.ring(T.base.x, T.base.y + 0.05, 0, m.pal.main, 3.5, 0.5, true); this.smokePuff(m, _a.x, _a.y, _a.z, 1.2); }
    },
  };
  DELIVER.throw = {
    release(m) {
      // the held subject is thrown in a spinning arc; reuse the projectile flight
      const C = this.F[m.cs];
      if (m.heldSprite) { this.freeSprite(m.heldSprite); m.heldSprite = null; }
      if (!m.r.subject) m.r = Object.assign({}, m.r, { subject: { emoji: '\u{1FAA8}' } });
      DELIVER.projectile.release.call(this, m);
      C.play([[0, TOA.POSES.throw], [0.35, TOA.POSES.throw]], { k: 28, hold: 0.2, name: 'strike' });
    },
    impact(m, e) {
      if (e.result === 'evaded') return;
      const T = this.F[m.ts]; T.chestPos(_a);
      this.impactBurst(m, _a.x, _a.y, _a.z, 1.2);
      this.burstP(TOA.PT.star, _a.x, _a.y + 0.6, _a.z, 10, 1, 3, 0.8, 0.3, 0.1, _k.setRGB(1, 0.95, 0.5), null, 2, 1);
      // the subject bounces off and tumbles away
      const fx = this.fx, self = this, sp = m.r.subject ? this.emojiSprite(m.r.subject.emoji, 1.1 * Math.min(2, m.scale)) : null;
      if (sp) { let t = 0; const x0 = _a.x, y0 = _a.y, vx = -T.facing * -3; fx.addActor({ update(dt) { t += dt; sp.position.set(x0 + vx * t * 0.6, y0 + 3 * t - 6 * t * t, 0.6 + t * 2); sp.material.rotation += dt * 12; sp.material.opacity = 1 - t / 0.9; return t < 0.9; }, dispose() { self.freeSprite(sp); } }); }
    },
  };
  Moves.prototype.smokePuff = function (m, x, y, z, k) {
    const fx = this.fx;
    for (let i = 0; i < fx.n(18 * k); i++) { const p = this.pp(TOA.PT.smoke, x + U.rr(-0.5, 0.5) * k, y + U.rr(-0.3, 0.5) * k, z + U.rr(-0.5, 0.5) * k, U.rr(-1.2, 1.2) * k, U.rr(0.3, 1.6) * k, U.rr(-1, 1) * k, U.rr(1.2, 2.2), 0.8 * k, 2.2 * k, _k.setRGB(0.32, 0.3, 0.32), null, -0.3, 1.2); p.blend = 1; p.a = 0.75; p.fadeIn = 0.05; fx.spawn(p); }
  };

  // ---- BEAM: thick jittering glowing cylinder, charging ball, impact splash; eyes = twin beams; breath = a cone of particles
  DELIVER.beam = {
    release(m) {
      const r = m.r, C = this.F[m.cs], T = this.F[m.ts], P = TOA.POSES, fx = this.fx, self = this;
      const eyes = this.isEyes(r), breath = r.form === 'breath', whip = r.form === 'whip';
      C.play([[0, eyes ? P.eyes : breath ? P.headbutt : P.beam], [0.6, eyes ? P.eyes : breath ? P.headbutt : P.beam]], { k: 22, hold: 0.4, name: 'strike' });
      const width = whip ? 0.06 : U.clamp(0.16 + m.scale * 0.2 + r.power * 0.02, 0.15, 1.3) * (eyes ? 0.3 : 1);
      const n = eyes ? 2 : 1;
      const beams = [];
      for (let i = 0; i < n; i++) {
        const outer = breath ? null : fx.rig(fx.beams), inner = breath ? null : fx.rig(fx.beams), tip = fx.glowSprite(m.pal.hot, 1.5, 1), src = fx.glowSprite(m.pal.hot, 1.2, 1);
        if (outer) outer.mat.uniforms.uColor.value.copy(m.pal.main);
        if (inner) inner.mat.uniforms.uColor.value.setRGB(1, 1, 1);
        beams.push({ outer, inner, tip, src });
      }
      let t = 0; let reflected = false; const hold = (m.travel || 0.15) + 0.45;
      const main = this.ptype(r.particle);
      fx.addActor({ update(dt) {
        t += dt;
        const ext = Math.min(1, t / Math.max(0.06, m.travel || 0.15));
        const fade = m.impacted ? Math.max(0, 1 - Math.max(0, t - hold) / 0.25) : 1;
        if (m.result === 'reflected') reflected = true;
        for (let i = 0; i < n; i++) {
          const b = beams[i];
          if (eyes) C.eyePos(_a, i === 1); else if (breath) { C.headPos(_a); _a.x += C.facing * 0.25; _a.y -= 0.05; } else { C.handPos(_a, false); C.handPos(_b, true); _a.add(_b).multiplyScalar(0.5); _a.x += C.facing * 0.15; }
          self.aim(m.ts, _b);
          if (m.result === 'evaded') { _b.x += C.facing * 2.5; _b.y = T.base.y + 0.5; }
          else if (m.result === 'blocked' || m.result === 'reduced' || reflected) _b.x -= T.facing * 1.1;
          _c.copy(_b).sub(_a); const L = _c.length() * ext; _c.normalize();
          _d.copy(_a).addScaledVector(_c, L);
          const jit = 1 + Math.sin(t * 60 + i) * 0.12 + (Math.random() - 0.5) * 0.15;
          if (b.outer) { b.outer.mesh.position.copy(_a).addScaledVector(_c, L / 2); b.outer.mesh.quaternion.setFromUnitVectors(_up, _c); b.outer.mesh.scale.set(width * jit * fade, Math.max(0.01, L), width * jit * fade); b.outer.mat.uniforms.uOpacity.value = fade; }
          if (b.inner) { b.inner.mesh.position.copy(b.outer.mesh.position); b.inner.mesh.quaternion.copy(b.outer.mesh.quaternion); b.inner.mesh.scale.set(width * 0.38 * fade, Math.max(0.01, L), width * 0.38 * fade); b.inner.mat.uniforms.uOpacity.value = fade; }
          if (b.src) { b.src.position.copy(_a); const k = (width * 6 + 0.5) * (0.9 + Math.random() * 0.2) * fade; b.src.scale.set(k, k, 1); }
          if (b.tip) { b.tip.position.copy(_d); const k = (width * 9 + 0.8) * (0.85 + Math.random() * 0.3) * fade * (ext >= 1 ? 1 : 0.6); b.tip.scale.set(k, k, 1); }
          if (fade > 0.05) {
            // sparks along the beam and a splash at the tip
            for (let k = 0; k < (breath ? 6 : 2); k++) {
              const u = Math.random(); _e.copy(_a).addScaledVector(_c, L * u);
              if (breath) { const sp = 3 + u * 2; const p = self.pp(main, _a.x, _a.y, _a.z, _c.x * 9 + U.rr(-1, 1) * sp * 0.3, _c.y * 9 + U.rr(-1, 1) * sp * 0.25, U.rr(-1, 1) * sp * 0.3, L / 9, 0.3, 0.9 * Math.min(2, m.scale), m.pal.hot, m.pal.main, -0.5, 0.2); fx.spawn(p); }
              else { const p = self.pp(TOA.PT.spark, _e.x, _e.y, _e.z, U.rr(-1.5, 1.5), U.rr(-1.5, 1.5), U.rr(-1.5, 1.5), 0.25, width * 0.8, 0, m.pal.hot, m.pal.main); fx.spawn(p); }
            }
            if (ext >= 1 && m.result !== 'evaded') { const p = self.pp(main, _d.x, _d.y, _d.z, -_c.x * U.rr(1, 4) + U.rr(-2, 2), U.rr(-1, 3), U.rr(-2, 2), 0.4, width * 1.5 + 0.1, 0.02, m.pal.hot, m.pal.main, 4, 0.5); fx.spawn(p); }
          }
        }
        return !(m.impacted && t > hold + 0.25) && t < 6 && !m.cancelled;
      }, dispose() { for (const b of beams) { fx.freeRig(b.outer); fx.freeRig(b.inner); fx.free(b.tip); fx.free(b.src); } } });
      if (r.power >= 6) this.ctx.shake(0.15);
      fx.flash(C.group.position.x + C.facing, 2, 1, m.pal.main, 4, Math.max(0.4, m.travel + 0.5));
    },
    impact(m, e) {
      if (e.result === 'evaded') return;
      const T = this.F[m.ts]; T.chestPos(_a); _a.x -= T.facing * 0.3;
      this.impactBurst(m, _a.x, _a.y, _a.z, 1.1);
      if (m.r.form === 'whip') { _b.copy(_a); _b.y += 0.8; this.text(_b, 'CRACK!', 'pow'); }
    },
  };

  // ---- AREA: explosion/nova (fireball + smoke), cage, curse sigil, gravity well, time stop, slam, generic
  DELIVER.area = {
    release(m) {
      const r = m.r, C = this.F[m.cs], T = this.F[m.ts], P = TOA.POSES, fx = this.fx, self = this, f = r.form;
      if (f === 'slam') { C.play([[0, P.tuck], [m.travel, P.ground]], { k: 18, hold: 0.3, name: 'strike' }); return; }
      C.play([[0, P.sky], [0.4, P.sky]], { k: 22, hold: 0.3, name: 'strike' });
      const tx = T.base.x, ty = T.base.y, tz = T.base.z;
      if (f === 'cage') {
        const bars = [], nb = 10, R = 0.95 * Math.max(0.8, Math.min(1.6, T.scale));
        const ice = r.element === 'ice' || r.element === 'snow' || r.element === 'crystal';
        const mat = ice ? { emissive: _k2.setRGB(0.1, 0.45, 1.0), ei: 0.9, rough: 0.05, metal: 0.3, opacity: 0.88 } : { emissive: m.pal.main, ei: 0.8, rough: 0.3, metal: 0.8 };
        for (let i = 0; i < nb; i++) { const b = fx.solidMesh(ice ? G.cone6Up : G.cylUp, ice ? _k.setRGB(0.45, 0.8, 1.0) : _k.copy(m.pal.deep).lerp(WHITE, 0.2), mat); if (b) bars.push(b); }
        const top = fx.glowMesh(G.torusFat, m.pal.main, 1), bot = fx.glowMesh(G.torusFat, m.pal.main, 1);
        const sig = fx.glowMesh(G.planeFlat, m.pal.main, 0.9); fx.glowMap(sig, fx.tex.circle);
        let t = 0; const hold = m.travel + 1.6;
        m.cage = { bars, shatter: false };
        fx.addActor({ update(dt) {
          t += dt; const u = U.easeOutBack(Math.min(1, t / Math.max(0.12, m.travel)));
          const out = t > hold ? Math.min(1, (t - hold) / 0.3) : 0;
          for (let i = 0; i < bars.length; i++) {
            const a = (i / bars.length) * Math.PI * 2 + t * 0.3; const rr = R * (1.3 - u * 0.3);
            const b = bars[i]; b.position.set(tx + Math.cos(a) * rr, ty - 0.2, tz + Math.sin(a) * rr);
            b.scale.set(ice ? 0.24 : 0.08, Math.max(0.01, 3.1 * u * (1 - out)), ice ? 0.24 : 0.08); b.rotation.set(0, a, Math.cos(a) * -0.05);
          }
          if (top) { top.position.set(tx, ty + 2.9 * u * (1 - out), tz); top.rotation.x = Math.PI / 2; top.scale.set(R * 1.05, R * 1.05, 2); top.material.opacity = 1 - out; }
          if (bot) { bot.position.set(tx, ty + 0.05, tz); bot.rotation.x = Math.PI / 2; bot.scale.set(R * 1.05, R * 1.05, 2); bot.material.opacity = 1 - out; }
          if (sig) { sig.position.set(tx, ty + 0.03, tz); sig.rotation.y = t; const k = 2.2 + Math.sin(t * 6) * 0.1; sig.scale.set(k, 1, k); sig.material.opacity = (1 - out) * 0.9; }
          if (out > 0 && !m.cage.shatter) { m.cage.shatter = true; self.burstP(ice ? TOA.PT.shard : TOA.PT.spark, tx, ty + 1.4, tz, 50, 2, 7, 0.9, 0.35, 0.05, m.pal.hot, m.pal.main, 8, 0.5); }
          return t < hold + 0.35;
        }, dispose() { for (const b of bars) fx.free(b); fx.free(top); fx.free(bot); fx.free(sig); } });
        return;
      }
      if (f === 'curse') {
        const sig = fx.glowMesh(G.planeFlat, m.pal.main, 1); fx.glowMap(sig, fx.tex.curse);
        const sig2 = fx.glowMesh(G.plane, m.pal.main, 0.8); fx.glowMap(sig2, fx.tex.spiral);
        let t = 0; const life = m.travel + 1.4;
        fx.addActor({ update(dt) {
          t += dt; const u = Math.min(1, t / Math.max(0.1, m.travel)); const out = t > life - 0.4 ? (t - (life - 0.4)) / 0.4 : 0;
          if (sig) { sig.position.set(tx, ty + 0.04, tz); sig.rotation.y = -t * 1.5; const k = 3 * U.easeOutBack(u); sig.scale.set(k, 1, k); sig.material.opacity = 1 - out; }
          if (sig2) { sig2.position.set(tx, ty + 3.4, tz - 0.3); sig2.rotation.z = t * 3; const k = 1.6 * U.easeOutBack(u); sig2.scale.set(k, k, 1); sig2.material.opacity = (1 - out) * 0.8; }
          for (let k2 = 0; k2 < 3; k2++) { const a = Math.random() * 6.283, rr = Math.random() * 1.4; const p = self.pp(Math.random() < 0.5 ? TOA.PT.void : TOA.PT.smoke, tx + Math.cos(a) * rr, ty + 0.1, tz + Math.sin(a) * rr, 0, U.rr(1.5, 3.5), 0, 0.9, 0.35, 0.7, Math.random() < 0.5 ? m.pal.main : _k.setRGB(0.05, 0, 0.08)); p.blend = 1; p.swirl = 3; p.cx = tx; p.cz = tz; fx.spawn(p); }
          return t < life;
        }, dispose() { fx.free(sig); fx.free(sig2); } });
        return;
      }
      if (f === 'gravitywell') {
        const ball = fx.rig(fx.blackSpheres), rim = fx.glowSprite(m.pal.main, 2, 0.9);
        let t = 0, rt = 0; const life = m.travel + 1.1;
        fx.addActor({ update(dt) {
          t += dt; rt += dt; const u = Math.min(1, t / Math.max(0.1, m.travel)); const out = t > life - 0.3 ? (t - (life - 0.3)) / 0.3 : 0;
          const R = (0.35 + m.scale * 0.2) * U.easeOutBack(u) * (1 - out);
          if (ball) { ball.mesh.position.set(tx, ty + 4.2, tz); ball.mesh.scale.setScalar(Math.max(0.001, R)); }
          if (rim) { rim.position.set(tx, ty + 4.2, tz); const k = R * 5; rim.scale.set(k, k, 1); }
          if (rt > 0.18) { rt = 0; self.ring(tx, ty + 3.2, tz, m.pal.main, 1.8, 0.5, true); }
          for (let k2 = 0; k2 < 2; k2++) { const p = self.pp(TOA.PT.void, tx + U.rr(-2, 2), ty + U.rr(0, 4), tz + U.rr(-2, 2), 0, -2, 0, 0.6, 0.25, 0.05, m.pal.main); p.blend = 1; p.attract = 8; p.cx = tx; p.cy = ty + 4.2; p.cz = tz; fx.spawn(p); }
          return t < life;
        }, dispose() { fx.freeRig(ball); fx.free(rim); } });
        return;
      }
      if (f === 'timestop') {
        const clock = fx.glowMesh(G.plane, m.pal.main, 0.9); fx.glowMap(clock, fx.tex.clock);
        const hand1 = fx.glowMesh(G.box, m.pal.hot, 1), hand2 = fx.glowMesh(G.box, m.pal.hot, 1);
        let t = 0; const life = m.travel + 1.5; let shattered = false;
        this.ctx.desat(1, life);
        fx.addActor({ update(dt) {
          t += dt; const u = Math.min(1, t / Math.max(0.1, m.travel)); const out = t > life - 0.3 ? (t - (life - 0.3)) / 0.3 : 0;
          const k = 4.2 * U.easeOutBack(u);
          const cx = tx - T.facing * 0.2, cy = ty + 2.2, cz = tz - 1.2;
          if (clock) { clock.position.set(cx, cy, cz); clock.scale.set(k, k, 1); clock.material.opacity = (1 - out) * 0.9; }
          const spin = m.impacted ? 0 : t * 14;
          if (hand1) { hand1.position.set(cx, cy, cz + 0.02); hand1.rotation.z = -spin; hand1.scale.set(0.06, k * 0.35, 0.02); hand1.position.x += Math.sin(-hand1.rotation.z) * -k * 0.17; hand1.position.y += Math.cos(hand1.rotation.z) * k * 0.17; hand1.material.opacity = 1 - out; }
          if (hand2) { hand2.position.set(cx, cy, cz + 0.03); hand2.rotation.z = -spin / 12 + 1; hand2.scale.set(0.09, k * 0.22, 0.02); hand2.position.x += Math.sin(-hand2.rotation.z) * -k * 0.11; hand2.position.y += Math.cos(hand2.rotation.z) * k * 0.11; hand2.material.opacity = 1 - out; }
          if (out > 0 && !shattered) { shattered = true; self.burstP(TOA.PT.shard, cx, cy, cz, 60, 2, 8, 1, 0.4, 0.05, m.pal.hot, m.pal.main, 6, 0.3); self.ring(cx, cy, cz + 0.5, WHITE, 6, 0.5, false); }
          return t < life;
        }, dispose() { fx.free(clock); fx.free(hand1); fx.free(hand2); } });
        return;
      }
      // explosion / nova / unknown area: a bright seed flies to the target
      const seed = fx.glowMesh(G.sphere, m.pal.hot, 1), halo = fx.glowSprite(m.pal.main, 1.4, 0.8), tr = fx.trail(0, 0, 0, m.pal.main, 0.1);
      let t = 0; this.origin(m, _a); const from = _a.clone(); let st = false;
      fx.addActor({ update(dt) {
        t += dt; const u = Math.min(1, t / Math.max(0.08, m.travel));
        self.aim(m.ts, _b); _c.copy(from).lerp(_b, u); _c.y += Math.sin(u * Math.PI) * 1.5;
        if (seed) { seed.position.copy(_c); seed.scale.setScalar(0.2); } if (halo) halo.position.copy(_c);
        if (tr) { if (!st) { tr.start(_c.x, _c.y, _c.z, m.pal.main, 0.1); st = true; } tr.push(_c.x, _c.y, _c.z); }
        fx.spawn(self.pp(self.ptype(r.particle), _c.x, _c.y, _c.z, U.rr(-0.4, 0.4), U.rr(-0.4, 0.4), U.rr(-0.4, 0.4), 0.35, 0.3, 0.05, m.pal.main, m.pal.deep));
        return u < 1 && !m.impacted;
      }, dispose() { fx.free(seed); fx.free(halo); fx.freeTrail(tr); } });
    },
    impact(m, e) {
      const r = m.r, T = this.F[m.ts], C = this.F[m.cs], f = r.form, fx = this.fx, self = this;
      const tx = T.base.x, ty = T.base.y;
      if (f === 'cage') { if (e.result !== 'evaded') { this.flashSprite(tx, ty + 1.4, 0.3, m.pal.main, 2.5, 0.25, 0.5); this.burstP(TOA.PT.snow, tx, ty + 1.4, 0.2, 20, 1, 3, 0.7, 0.2, 0.05, m.pal.hot, null, 1, 1); } this.ring(tx, ty + 0.05, 0, m.pal.main, 2.6, 0.4, true); return; }
      if (f === 'curse') { if (e.result !== 'evaded') { this.burstP(TOA.PT.void, tx, ty + 1.2, 0, 40, 1, 4, 1, 0.45, 0.1, m.pal.main, null, -1, 1.5); this.flashSprite(tx, ty + 1.5, 0.3, m.pal.main, 5, 0.4); } return; }
      if (f === 'gravitywell') { this.ring(tx, ty + 0.05, 0, m.pal.main, 3.4, 0.5, true); this.burstP(TOA.PT.dust, tx, ty + 0.1, 0, 30, 2, 5, 0.8, 0.5, 1, m.pal.deep, null, 1, 2, 0, true); if (e.result !== 'evaded') { T.moveTo(0, -0.25, 0, 0.12, 0); this.later(200 / 1000, () => T.home(0.3)); } return; }
      if (f === 'timestop') { this.flashSprite(tx, ty + 1.5, 0.3, WHITE, 6, 0.3); return; }
      if (f === 'slam') {
        this.ring(tx, ty + 0.05, 0, m.pal.main, 5, 0.6, true); this.ring(tx, ty + 0.05, 0, WHITE, 3, 0.4, true);
        this.burstP(TOA.PT.rock, tx, ty + 0.2, 0, 26, 3, 7, 1, 0.3, 0.2, m.pal.deep, null, 12, 0.3, 4);
        this.burstP(TOA.PT.dust, tx, ty + 0.1, 0, 36, 2, 6, 1, 0.6, 1.4, _k.setRGB(0.7, 0.65, 0.6), null, 0, 2.5, 0.5, true);
        if (e.result !== 'evaded') this.impactBurst(m, tx, ty + 1, 0.2, 1);
        return;
      }
      // explosion / nova
      const nuke = r.element === 'nuclear' || r.power >= 9 || r.cosmic;
      const s = Math.min(3, 0.8 + m.scale * 0.5 + (nuke ? 0.8 : 0));
      const cx = e.result === 'evaded' ? tx + C.facing * 0.5 : tx, cy = ty + 1.2, cz = 0.2;
      this.fireball(m, cx, cy, cz, s, nuke);
    },
  };
  Moves.prototype.fireball = function (m, x, y, z, s, nuke) {
    const fx = this.fx, self = this, pal = m.pal;
    this.flashSprite(x, y, z, pal.hot, 3 * s, 0.22, 0.6);
    this.flashSprite(x, y, z, pal.main, 5.5 * s, 0.5, 0.45);
    // the fireball: white core -> main colour -> fade
    const ball = fx.glowMesh(G.sphere, pal.hot, 1), shell = fx.glowMesh(G.sphere, pal.main, 0.8);
    let t = 0;
    fx.addActor({ update(dt) { t += dt; const u = Math.min(1, t / 0.7);
      const R = s * 1.4 * U.easeOutCubic(Math.min(1, t / 0.25));
      if (ball) { ball.position.set(x, y + t * 0.6, z); ball.scale.setScalar(R * 0.6); ball.material.opacity = (1 - u) * (1 - u) * 0.8; ball.material.color.copy(pal.hot).lerp(pal.main, Math.min(1, u * 2.5)); }
      if (shell) { shell.position.set(x, y + t * 0.6, z); shell.scale.setScalar(R * (1 + u * 0.3)); shell.material.opacity = (1 - u) * (1 - u) * 0.22; shell.material.color.copy(pal.main).lerp(pal.deep, u); }
      return u < 1; }, dispose() { fx.free(ball); fx.free(shell); } });
    this.burstP(this.ptype(m.r.particle), x, y, z, 32 * s, 3, 9 * s, 0.8, 0.3 * s, 0.05, pal.main, pal.deep, 2, 1.8);
    this.burstP(TOA.PT.ember, x, y, z, 40 * s, 4, 12 * s, 1.4, 0.15, 0.03, _k.setRGB(1, 0.9, 0.5), pal.main, 6, 0.8);
    this.burstP(TOA.PT.flame, x, y, z, 18 * s, 1, 4 * s, 0.7, 0.5 * s, 0.1, pal.main, pal.deep, -1, 1);
    this.smokePuff(m, x, y, z, s); this.smokePuff(m, x, y + 0.6, z, s * 0.8);
    this.ring(x, 1.05, 0, pal.main, 4 * s, 0.6, true); this.ring(x, 1.05, 0, pal.alt, 2.5 * s, 0.4, true); this.ring(x, y, z, pal.main, 2.4 * s, 0.35, false);
    this.burstP(TOA.PT.rock, x, 1.2, z, 14, 3, 7, 1.2, 0.25, 0.2, _k.setRGB(0.45, 0.4, 0.38), null, 12, 0.3, 4);
    fx.flash(x, y + 1, z + 1.5, pal.main, 5 * s, 0.7);
    this.ctx.shake(0.6 + (nuke ? 0.4 : 0));
    if (nuke) {
      // mushroom cloud: a rising column and a rolling cap
      let t2 = 0, em = 0;
      fx.addActor({ update(dt) {
        t2 += dt; em += dt * fx.budget;
        while (em > 0.012) {
          em -= 0.012;
          const colY = y + t2 * 5;
          const fl = Math.random() < 0.4; const p = self.pp(fl ? TOA.PT.flame : TOA.PT.smoke, x + U.rr(-0.5, 0.5), y + U.rr(0, 1), z + U.rr(-0.5, 0.5), U.rr(-0.3, 0.3), U.rr(5, 8), U.rr(-0.3, 0.3), 1.2, 0.9, 1.6, fl ? pal.main : _k.setRGB(0.35, 0.3, 0.28), fl ? pal.deep : null, 0, 1.4);
          if (!fl) { p.blend = 1; p.a = 0.8; } else p.a = 0.6; fx.spawn(p);
          const a = Math.random() * 6.283; const q = self.pp(TOA.PT.smoke, x + Math.cos(a) * 1.4, Math.min(colY, y + 6) + U.rr(-0.4, 0.4), z + Math.sin(a) * 1.4, Math.cos(a) * 2.2, 0.6, Math.sin(a) * 2.2, 1.6, 1.3, 2.6, pal.main, _k.setRGB(0.25, 0.22, 0.22), 0, 0.8);
          q.blend = 1; q.a = 0.85; q.swirl = 1.2; q.cx = x; q.cz = z; fx.spawn(q);
        }
        return t2 < 1.3;
      } });
      this.ctx.flash(0.35, WHITE);
    }
  };

  // ---- RAIN: things falling from the sky onto the target: lightning bolts, meteors with flame tails, subjects, drops
  DELIVER.rain = {
    release(m) {
      const r = m.r, C = this.F[m.cs], T = this.F[m.ts], P = TOA.POSES, fx = this.fx, self = this;
      C.play([[0, P.sky], [0.5, P.sky]], { k: 22, hold: 0.5, name: 'strike' });
      const lightning = r.element === 'lightning' || r.form === 'bolt' || r.form === 'storm';
      const meteor = r.form === 'meteor';
      const subj = r.subject && r.subject.emoji;
      let n = r.count | 0;
      if (r.form === 'storm') n = Math.max(n, 6); else if (meteor) n = Math.max(n, /shower|rain|storm/.test(r.text) ? 7 : 1); else if (r.form === 'rain' && !subj) n = Math.max(n, 10); else if (subj) n = Math.max(n, 5); else n = Math.max(1, n);
      n = Math.min(14, n);
      const drops = []; const win = Math.max(0.15, m.travel) + 0.5;
      for (let i = 0; i < n; i++) {
        const main = i === 0; const land = main ? m.travel : (meteor ? 0.25 : 0.05) + (i / n) * (win + (meteor ? 0.5 : 0));
        const fall = meteor ? 0.7 : lightning ? 0.05 : subj ? 0.75 : 0.5;
        drops.push({ main, start: land - fall, fall, t: 0, live: false, done: false, x: T.base.x + (main ? 0 : U.rr(-2.4, 2.4)), z: main ? 0.15 : U.rr(-1.8, 1.4), obj: null, glow: null, tr: null, spr: null, rot: U.rr(-5, 5) });
      }
      const sz = Math.min(2.2, 0.35 + m.scale * 0.35);
      fx.addActor({ update(dt) {
        let alive = false;
        for (const d of drops) {
          if (d.done) continue; alive = true; d.t += dt;
          if (!d.live) {
            if (d.t < d.start) continue;
            d.live = true; d.t = 0;
            if (lightning) { d.done = true; self.bolt(m, d.x, d.z, d.main ? 1.6 : 1); continue; }
            if (meteor) { d.obj = fx.solidMesh(G.dodeca, _k.setRGB(0.35, 0.25, 0.2), { emissive: _k2.setRGB(1, 0.45, 0.1), ei: 1.6, rough: 0.8 }); d.glow = fx.glowSprite(_k2.setRGB(1, 0.55, 0.2), sz * 4, 0.8); d.tr = fx.trail(0, 0, 0, m.pal.main, sz * 0.9); d.trS = false; }
            else if (subj) { d.spr = self.emojiSprite(subj, 1.0 * Math.min(2, m.scale) + 0.5); d.glow = fx.glowSprite(m.pal.main, 1.8, 0.35); }
            else { d.obj = fx.glowMesh(G.sphere, m.pal.main, 0.9); }
          }
          const u = Math.min(1, d.t / d.fall);
          const sx = meteor ? d.x - C.facing * 5 : d.x, sy = meteor ? 9 : 8;
          const x = sx + (d.x - sx) * u, y = sy + (T.base.y + (d.main ? 1.2 : 0.2) - sy) * (meteor ? u : u * u);
          if (d.obj) { d.obj.position.set(x, y, d.z); d.obj.scale.setScalar(meteor ? sz * 0.7 : 0.08); d.obj.rotation.x += dt * 4; if (!meteor) d.obj.scale.set(0.05, 0.4, 0.05); }
          if (d.glow) d.glow.position.set(x, y, d.z);
          if (d.spr) { d.spr.position.set(x, y, d.z); d.spr.material.rotation += dt * d.rot; }
          if (d.tr) { if (!d.trS) { d.tr.start(x, y, d.z, m.pal.main, sz * 0.9); d.trS = true; } d.tr.push(x, y, d.z); }
          if (meteor) { for (let k = 0; k < 3; k++) { const p = self.pp(TOA.PT.flame, x + U.rr(-0.2, 0.2) * sz, y + U.rr(-0.2, 0.2) * sz, d.z, -C.facing * 0.5 + U.rr(-1, 1), U.rr(1, 3), U.rr(-1, 1), 0.45, sz * 1.3, 0.1, _k.setRGB(1, 0.85, 0.4), k ? m.pal.main : _k2.setRGB(1, 0.3, 0.05)); p.rot = Math.atan2(-1, C.facing) ; fx.spawn(p); } if (Math.random() < 0.5) { const p = self.pp(TOA.PT.smoke, x, y, d.z, 0, 1, 0, 1, sz, sz * 2.5, _k.setRGB(0.3, 0.25, 0.25)); p.blend = 1; p.a = 0.6; fx.spawn(p); } }
          else if (!subj && Math.random() < 0.6) fx.spawn(self.pp(self.ptype(r.particle), x, y, d.z, 0, -6, 0, 0.2, 0.2, 0.05, m.pal.hot));
          if (u >= 1) {
            d.done = true;
            const by = T.base.y + 0.15;
            if (meteor) { if (!d.main) { self.ring(d.x, by, d.z, m.pal.main, 2.2 * sz, 0.4, true); self.burstP(TOA.PT.ember, d.x, by + 0.2, d.z, 20, 2, 6, 0.8, 0.2, 0.05, m.pal.hot, m.pal.main, 6, 0.5); self.burstP(TOA.PT.rock, d.x, by + 0.2, d.z, 8, 2, 5, 1, 0.22, 0.15, _k.setRGB(0.4, 0.3, 0.25), null, 12, 0.3, 3); self.smokePuff(m, d.x, by + 0.3, d.z, 0.6); fx.flash(d.x, 1.5, d.z + 1, m.pal.main, 5, 0.3); self.ctx.shake(0.18); } }
            else { self.burstP(subj ? self.ptype(r.particle) : TOA.PT.droplet, d.x, by + 0.1, d.z, subj ? 12 : 5, 1, 3, 0.5, 0.2, 0.05, m.pal.hot, m.pal.main, 6, 0.5, 1.5); if (subj && !d.main) self.ring(d.x, by, d.z, m.pal.main, 1, 0.3, true); }
            fx.free(d.obj); fx.free(d.glow); fx.freeTrail(d.tr); self.freeSprite(d.spr); d.obj = d.glow = d.tr = d.spr = null;
          }
        }
        return alive;
      }, dispose() { for (const d of drops) { fx.free(d.obj); fx.free(d.glow); fx.freeTrail(d.tr); self.freeSprite(d.spr); } } });
    },
    impact(m, e) {
      const T = this.F[m.ts], r = m.r;
      if (e.result === 'evaded') { this.burstP(TOA.PT.dust, T.base.x, T.base.y + 0.2, 0, 12, 1, 3, 0.6, 0.4, 0.8, m.pal.deep, null, 0, 2); return; }
      T.chestPos(_a);
      if (r.form === 'meteor') { this.fireball(m, T.base.x, T.base.y + 0.9, 0.2, Math.min(2.6, 1 + m.scale * 0.4), r.power >= 9); }
      else this.impactBurst(m, _a.x, _a.y, _a.z, 1);
      this.ring(T.base.x, T.base.y + 0.05, 0, m.pal.main, 3, 0.45, true);
    },
  };
  Moves.prototype.bolt = function (m, x, z, k) {
    const fx = this.fx, segs = [], top = 7.2, by = 1.1;
    let px = x + U.rr(-1, 1), py = top, pz = z;
    const n = 8;
    for (let i = 0; i < n; i++) {
      const u = (i + 1) / n; const nx = i === n - 1 ? x : x + U.rr(-0.7, 0.7) * (1 - u), ny = top + (by - top) * u, nz = i === n - 1 ? z : z + U.rr(-0.4, 0.4);
      for (let w = 0; w < 2; w++) {
        const mm = fx.glowMesh(G.link, w ? WHITE : (m.r.element === 'lightning' ? m.pal.alt : m.pal.main), w ? 0.9 : 0.75); if (!mm) break;
        mm.position.set(px, py, pz); _a.set(nx - px, ny - py, nz - pz); const len = _a.length(); _a.normalize();
        mm.quaternion.setFromUnitVectors(_up, _a); mm.scale.set((w ? 0.03 : 0.09) * k, len, (w ? 0.03 : 0.09) * k); segs.push(mm);
      }
      // a side branch
      if (i === 3 && segs.length) { const bm = fx.glowMesh(G.link, m.pal.main, 0.8); if (bm) { bm.position.set(nx, ny, nz); _a.set(U.rr(-1.5, 1.5), -1.5, U.rr(-0.5, 0.5)); const len = _a.length(); _a.normalize(); bm.quaternion.setFromUnitVectors(_up, _a); bm.scale.set(0.05, len, 0.05); segs.push(bm); } }
      px = nx; py = ny; pz = nz;
    }
    let t = 0;
    fx.addActor({ update(dt) { t += dt; const on = t < 0.1 || (t > 0.14 && t < 0.24) || (t > 0.3 && t < 0.42); for (const s of segs) s.material.opacity = on ? 1 : 0.2; return t < 0.5; }, dispose() { for (const s of segs) fx.free(s); } });
    this.flashSprite(x, by + 0.3, z, m.pal.alt, 2.6 * k, 0.3, 0.6);
    this.burstP(TOA.PT.spark, x, by + 0.1, z, 22 * k, 2, 7, 0.4, 0.22, 0, m.pal.hot, m.pal.alt, 6, 1, 2);
    this.ring(x, by - 0.05, z, m.pal.main, 1.6 * k, 0.3, true);
    fx.flash(x, 3, z + 1, m.pal.main, 5 * k, 0.3);
    this.ctx.flash(0.1 * k, m.pal.hot);
    this.ctx.shake(0.2 * k);
  };

  // ---- GROUND: pillars / spikes / vines burst up under the target; a quake cracks the floor
  DELIVER.ground = {
    release(m) {
      const r = m.r, C = this.F[m.cs], T = this.F[m.ts], P = TOA.POSES, fx = this.fx, self = this;
      C.play([[0, P.ground], [0.5, P.ground]], { k: 24, hold: 0.4, name: 'strike' });
      this.ctx.shake(0.2);
      // crack decals racing across the floor from caster to target
      const n = 5, cracks = [];
      for (let i = 0; i < n; i++) { const c = fx.glowMesh(G.planeFlat, m.pal.main, 0.9); if (c) { fx.glowMap(c, fx.tex.crack); cracks.push(c); } }
      let t = 0; const x0 = C.base.x + C.facing * 1.2, x1 = T.base.x, life = m.travel + (r.form === 'vines' ? 1.8 : 1.4);
      fx.addActor({ update(dt) {
        t += dt; const u = Math.min(1, t / Math.max(0.1, m.travel)); const out = t > life - 0.4 ? (t - (life - 0.4)) / 0.4 : 0;
        for (let i = 0; i < cracks.length; i++) {
          const k = i / (cracks.length - 1); const vis = U.clamp((u - k * 0.8) * 5, 0, 1);
          const c = cracks[i]; c.position.set(x0 + (x1 - x0) * k, k === 1 || k === 0 ? T.base.y * 0 + 0.03 : 0.03, 0.4 + Math.sin(k * 7) * 0.4);
          if (i === cracks.length - 1) c.position.y = 0.03;
          c.rotation.y = k * 2.3; const s = (i === cracks.length - 1 ? 3.2 : 1.8) * vis; c.scale.set(Math.max(0.001, s), 1, Math.max(0.001, s)); c.material.opacity = (1 - out) * 0.9;
        }
        if (u < 1 && Math.random() < 0.6) { const x = x0 + (x1 - x0) * u; const p = self.pp(TOA.PT.dust, x, 0.1, U.rr(-0.5, 1), U.rr(-0.5, 0.5), U.rr(1, 3), 0, 0.8, 0.4, 0.9, m.pal.deep, null, 3, 1); p.blend = 1; fx.spawn(p); }
        return t < life;
      }, dispose() { for (const c of cracks) fx.free(c); } });
    },
    impact(m, e) {
      const r = m.r, T = this.F[m.ts], fx = this.fx, self = this, f = r.form;
      const tx = T.base.x, ty = 0, ped = T.base.y;
      this.ctx.shake(f === 'quake' ? 0.8 : 0.45);
      this.burstP(TOA.PT.rock, tx, ped + 0.1, 0, 24, 2, 7, 1.1, 0.3, 0.2, f === 'vines' ? _k.setRGB(0.4, 0.3, 0.2) : m.pal.deep, null, 12, 0.3, 5);
      this.burstP(TOA.PT.dust, tx, ped, 0, 22, 1, 4, 1.0, 0.5, 1.1, _k.copy(m.pal.deep).multiplyScalar(0.8), null, 0, 2, 1, true);
      this.ring(tx, ped + 0.05, 0, m.pal.main, 3.5, 0.5, true);
      if (f === 'vines') {
        const vines = [], nv = 5, segs = 11;
        const col = r.element === 'nature' || !r.element ? _k.setRGB(0.2, 0.65, 0.2) : _k.copy(m.pal.deep);
        for (let v = 0; v < nv; v++) { const arr = []; for (let s = 0; s < segs; s++) { const mm = fx.solidMesh(G.capsule(0.5, 1), col, { rough: 0.7, emissive: m.pal.main, ei: 0.15 }); if (mm) arr.push(mm); } vines.push(arr); }
        let t = 0; const life = 1.9;
        fx.addActor({ update(dt) {
          t += dt; const grow = U.easeOutCubic(Math.min(1, t / 0.4)) * (t > life - 0.4 ? 1 - (t - (life - 0.4)) / 0.4 : 1);
          for (let v = 0; v < vines.length; v++) {
            const arr = vines[v]; const a0 = (v / nv) * Math.PI * 2;
            for (let s = 0; s < arr.length; s++) {
              const k = s / segs; const vis = k <= grow ? 1 : 0;
              const a = a0 + k * 4.2 + t * 0.5; const rr = 1.05 - k * 0.5 + Math.sin(t * 3 + v) * 0.05;
              const mm = arr[s]; mm.position.set(tx + Math.cos(a) * rr, ped - 0.4 + k * 3.3, Math.sin(a) * rr);
              mm.rotation.set(Math.sin(a) * 0.7, -a, Math.cos(a) * 0.7 + 0.5); const w = (0.24 - k * 0.15) * vis; mm.scale.set(Math.max(0.001, w), 0.36 * vis + 0.001, Math.max(0.001, w));
            }
          }
          if (Math.random() < 0.3) fx.spawn(self.pp(TOA.PT.leaf, tx + U.rr(-1, 1), ped + U.rr(0.5, 2.5), U.rr(-0.8, 0.8), U.rr(-1, 1), U.rr(0, 1), U.rr(-1, 1), 1, 0.2, 0.15, _k.setRGB(0.4, 0.9, 0.3), null, 1, 0.5));
          return t < life;
        }, dispose() { for (const arr of vines) for (const mm of arr) fx.free(mm); } });
        return;
      }
      if (f === 'quake') {
        let t = 0;
        fx.addActor({ update(dt) { t += dt; if (Math.random() < 0.5) self.burstP(TOA.PT.dust, tx + U.rr(-3, 3), 0.1, U.rr(-2, 2), 2, 1, 3, 0.8, 0.5, 1.1, m.pal.deep, null, 0, 2, 1); return t < 0.9; } });
        if (e.result !== 'evaded') { T.moveTo(0, 0.6, 0, 0.18, 0, U.easeOutQuad, () => T.moveTo(0, 0, 0, 0.25, 0, U.easeInQuad)); }
      }
      // pillars / spikes: a big one under the target and smaller ones around it
      const ice = r.element === 'ice' || r.element === 'crystal' || r.element === 'snow';
      const hot = r.element === 'lava' || r.element === 'fire';
      const k0 = f === 'quake' ? 0.7 : 1;
      const cols = [];
      const nP = f === 'quake' ? 7 : 5;
      for (let i = 0; i < nP; i++) {
        const main = i === 0 && f !== 'quake';
        const mm = fx.solidMesh(ice ? G.cone6Up : main ? G.cylUp : G.cone6Up, ice ? m.pal.hot : hot ? _k.setRGB(0.3, 0.1, 0.05) : _k.copy(m.pal.deep).lerp(new THREE.Color(0.45, 0.38, 0.3), 0.5),
          { emissive: m.pal.main, ei: hot ? 1.6 : ice ? 0.5 : 0.12, rough: ice ? 0.05 : 0.9, opacity: ice ? 0.9 : 1 });
        if (!mm) continue; mm.material.flatShading = true; mm.material.needsUpdate = true;
        const a = (i / nP) * Math.PI * 2 + 0.4, rr = main ? 0 : U.rr(1.1, 2.2);
        cols.push({ mm, x: tx + Math.cos(a) * rr, z: Math.sin(a) * rr * 0.8, h: (main ? 2.3 + m.scale * 0.6 : U.rr(1, 2.2)) * k0, w: main ? 0.75 : U.rr(0.25, 0.45), tilt: main ? 0 : U.rr(-0.35, 0.35), main });
      }
      let t = 0; const life = 1.5;
      if (e.result !== 'evaded' && f !== 'quake') this.liftTarget(T, 1.6, 1.0);
      fx.addActor({ update(dt) {
        t += dt; const up = U.easeOutBack(Math.min(1, t / 0.18)); const down = t > life - 0.4 ? U.easeInQuad((t - (life - 0.4)) / 0.4) : 0;
        for (const c of cols) {
          c.mm.position.set(c.x, (c.main ? ped - 0.2 : 0) - down * c.h, c.z); c.mm.scale.set(c.w, Math.max(0.01, c.h * up), c.w); c.mm.rotation.set(c.tilt, 0, c.tilt * 0.7);
        }
        if (hot && Math.random() < 0.7) fx.spawn(self.pp(TOA.PT.ember, tx + U.rr(-0.5, 0.5), ped + U.rr(0, 2.5), U.rr(-0.4, 0.4), U.rr(-1, 1), U.rr(2, 4), 0, 0.8, 0.18, 0.03, m.pal.hot, m.pal.main));
        return t < life;
      }, dispose() { for (const c of cols) { c.mm.material.flatShading = false; c.mm.material.needsUpdate = true; fx.free(c.mm); } } });
      if (e.result !== 'evaded') { T.chestPos(_a); this.impactBurst(m, _a.x, _a.y, _a.z, 0.7); }
    },
  };

  // ---- VORTEX: black hole (dark sphere, glowing accretion disk, lensing ring, inward swirl, pulls) / tornado (funnel that lifts)
  DELIVER.vortex = {
    release(m) {
      const r = m.r, C = this.F[m.cs], T = this.F[m.ts], P = TOA.POSES, fx = this.fx, self = this;
      const hole = r.form === 'blackhole' || (r.form !== 'tornado' && (r.element === 'void' || r.element === 'gravity'));
      if (hole) {
        C.play([[0, P.beam], [0.6, P.beam]], { k: 18, hold: 0.8, name: 'strike' });
        const sphere = fx.rig(fx.blackSpheres), disk = fx.rig(fx.disks), disk2 = fx.rig(fx.disks), lens = fx.glowMesh(G.ringThin, _k.copy(m.pal.glow).lerp(WHITE, 0.5), 0.9), halo = fx.glowSprite(m.pal.glow, 3, 0.7), shade = fx.darkSprite ? fx.darkSprite(4) : null;
        for (const dk of [disk, disk2]) if (dk) { dk.mat.uniforms.uColor.value.copy(m.pal.glow).lerp(_k.setRGB(1, 0.75, 0.45), 0.45).multiplyScalar(2.2); dk.mat.uniforms.uColor2.value.copy(m.pal.glow).multiplyScalar(1.4); }
        const R = U.clamp(0.7 + m.scale * 0.4, 0.6, 2.4);
        const cx = C.base.x + (T.base.x - C.base.x) * 0.7, cy = 3.1 + R * 0.3, cz = -0.6;
        C.handPos(_a, false); const sx = _a.x, sy = _a.y, sz = _a.z;
        let t = 0, em = 0; const life = m.travel + 1.5; let collapsed = false;
        m.hole = { x: cx, y: cy, z: cz };
        this.ctx.dark(1, life + 0.3);
        if (r.cosmic) this.ctx.slowMo(0.5, 0.6);
        fx.addActor({ update(dt) {
          t += dt; em += dt * fx.budget;
          const u = Math.min(1, t / Math.max(0.15, m.travel));
          const out = t > life - 0.35 ? (t - (life - 0.35)) / 0.35 : 0;
          const x = sx + (cx - sx) * U.easeOutCubic(u), y = sy + (cy - sy) * U.easeOutCubic(u), z = sz + (cz - sz) * u;
          const rr = R * (0.15 + 0.85 * U.easeOutBack(u)) * (1 - U.easeInCubic(out)) * (1 + Math.sin(t * 9) * 0.03);
          if (sphere) { sphere.mesh.position.set(x, y, z); sphere.mesh.scale.setScalar(Math.max(0.001, rr)); }
          if (disk) { disk.mesh.position.set(x, y, z); disk.mesh.rotation.set(-1.2, 0, 0.3); const k = rr * 6.4; disk.mesh.scale.set(k, k, 1); disk.mat.uniforms.uOpacity.value = 1 - out; }
          if (disk2) { disk2.mesh.position.set(x, y, z + 0.02); disk2.mesh.quaternion.copy(self.ctx.camera.quaternion); disk2.mesh.rotateZ(t * 0.5); const k = rr * 3.3; disk2.mesh.scale.set(k, k, 1); disk2.mat.uniforms.uOpacity.value = 0.55 * (1 - out); }
          if (shade) { shade.position.set(x, y, z - 0.3); const k = rr * 9; shade.scale.set(k, k, 1); shade.material.opacity = 0.75 * (1 - out); }
          if (lens) { lens.position.set(x, y, z + 0.01); lens.quaternion.copy(self.ctx.camera.quaternion); const k = rr * 1.22; lens.scale.set(k, k, k); lens.material.opacity = 0.9 * (1 - out); }
          if (halo) { halo.position.set(x, y, z - 0.2); const k = rr * 7; halo.scale.set(k, k, 1); halo.material.opacity = 0.5 * (1 - out); }
          // matter spirals in
          while (em > 0.01 && out <= 0) {
            em -= 0.01;
            const a = Math.random() * 6.283, d = U.rr(2.5, 6) * (0.6 + R * 0.3);
            const px = x + Math.cos(a) * d, py = y + U.rr(-1.6, 1.6), pz = z + Math.sin(a) * d * 0.6;
            const typ = Math.random() < 0.4 ? TOA.PT.star : Math.random() < 0.5 ? TOA.PT.spark : TOA.PT.ember;
            const p = self.pp(typ, px, py, pz, -Math.sin(a) * 3, 0, Math.cos(a) * 3, 1.0, 0.25, 0.02, Math.random() < 0.5 ? m.pal.glow : _k.setRGB(1, 0.8, 0.6), m.pal.glow);
            p.attract = 22; p.cx = x; p.cy = y; p.cz = z; p.swirl = 2.5; p.drag = 0.6; fx.spawn(p);
            if (Math.random() < 0.25) { const q = self.pp(TOA.PT.dust, U.rr(-8, 8), 1.0, U.rr(-3, 3), 0, 0.5, 0, 1.2, 0.3, 0.05, _k.setRGB(0.5, 0.45, 0.5)); q.attract = 14; q.cx = x; q.cy = y; q.cz = z; q.blend = 1; fx.spawn(q); }
          }
          // it pulls the target in
          if (u >= 1 && !out && m.result !== 'evaded') { T.pull = Math.min(1, T.pull + dt * 2); T.off.x += (x - T.base.x - T.off.x) * dt * 0.6; T.off.y = Math.max(T.off.y, Math.sin(t * 3) * 0.1 + 0.25 * T.pull); }
          if (out > 0 && !collapsed) {
            collapsed = true; T.pull = 0; T.home(0.5);
            self.flashSprite(x, y, z, WHITE, 8, 0.35); self.ring(x, y, z, m.pal.glow, 7, 0.6, false); self.ring(x, y, z, WHITE, 4, 0.4, false);
            self.burstP(TOA.PT.star, x, y, z, 70, 4, 12, 0.9, 0.3, 0.03, WHITE, m.pal.glow, 0, 1.5); fx.flash(x, y, z + 1, m.pal.glow, 16, 0.5); self.ctx.shake(0.5);
          }
          return t < life + 0.05;
        }, dispose() { fx.freeRig(sphere); fx.freeRig(disk); fx.freeRig(disk2); fx.free(lens); fx.free(halo); fx.free(shade); T.pull = 0; } });
        return;
      }
      // tornado: a twisting funnel that travels across and lifts
      C.play([[0, P.wave], [0.5, P.wave]], { k: 20, hold: 0.5, name: 'strike' });
      const fun = fx.rig(fx.funnels), fun2 = fx.rig(fx.funnels);
      if (fun) { fun.mat.uniforms.uColor.value.copy(m.pal.main).lerp(WHITE, 0.3); fun.mat.uniforms.uColor2.value.copy(m.pal.deep); }
      if (fun2) { fun2.mat.uniforms.uColor.value.copy(m.pal.hot); fun2.mat.uniforms.uColor2.value.copy(m.pal.main); }
      const subj = r.subject && r.subject.emoji; const sprites = [];
      if (subj) for (let i = 0; i < 12; i++) { const s = this.emojiSprite(subj, 0.55 + Math.random() * 0.25, i % 2 === 0); if (s) sprites.push({ s, a: Math.random() * 6.28, h: Math.random(), sp: U.rr(5, 9) }); }
      const H = 5.2 + m.scale * 0.8, W = 1.6 + m.scale * 0.45;
      let t = 0, em = 0; const life = m.travel + 1.4; const x0 = C.base.x + C.facing * 1.5, x1 = T.base.x;
      const main = this.ptype(r.particle);
      fx.addActor({ update(dt) {
        t += dt; em += dt * fx.budget;
        const u = Math.min(1, t / Math.max(0.2, m.travel)); const out = t > life - 0.4 ? (t - (life - 0.4)) / 0.4 : 0;
        const x = x0 + (x1 - x0) * U.easeInOut(u) + Math.sin(t * 3) * 0.2, z = 0.2 + Math.cos(t * 2.3) * 0.2;
        const grow = U.easeOutCubic(Math.min(1, t / 0.3)) * (1 - out);
        if (fun) { fun.mesh.position.set(x, 0.0, z); fun.mesh.scale.set(W * grow, H * grow, W * grow); fun.mesh.rotation.y = -t * 6; fun.mat.uniforms.uOpacity.value = 1 - out; }
        if (fun2) { fun2.mesh.position.set(x, 0.0, z); fun2.mesh.scale.set(W * 0.65 * grow, H * 0.95 * grow, W * 0.65 * grow); fun2.mesh.rotation.y = -t * 9; fun2.mat.uniforms.uOpacity.value = (1 - out) * 0.8; }
        while (em > 0.008 && out <= 0) {
          em -= 0.008;
          const h = Math.random(), a = Math.random() * 6.283, rad = (0.3 + h * W * 0.9) * grow;
          const p = self.pp(Math.random() < 0.5 ? main : TOA.PT.dust, x + Math.cos(a) * rad, 0.2 + h * H * grow, z + Math.sin(a) * rad, 0, U.rr(1.5, 3), 0, 0.7, 0.25 + h * 0.4, 0.1, m.pal.hot, m.pal.main);
          p.swirl = 9; p.cx = x; p.cz = z; if (p.type === TOA.PT.dust) { p.blend = 1; p.col(m.pal.deep); } fx.spawn(p);
        }
        for (const sp of sprites) { sp.a += dt * sp.sp; const rad = (0.4 + sp.h * W * 0.85) * grow; sp.s.position.set(x + Math.cos(sp.a) * rad, 0.4 + sp.h * H * 0.9 * grow, z + Math.sin(sp.a) * rad * 0.7); sp.s.material.opacity = 1 - out; }
        if (u >= 1 && m.result !== 'evaded' && !out) { T.extraYaw += dt * 9; T.lift = Math.min(1, T.lift + dt * 3); T.off.y = U.damp(T.off.y, 1.8, 4, dt); }
        if (out > 0 && T.lift > 0) { T.lift = Math.max(0, T.lift - dt * 4); T.extraYaw = 0; if (!T.mover && T.off.y > 0.05) T.moveTo(0, 0, 0, 0.35, 0, U.easeInQuad); }
        return t < life;
      }, dispose() { fx.freeRig(fun); fx.freeRig(fun2); for (const sp of sprites) self.freeSprite(sp.s); T.lift = 0; T.extraYaw = 0; } });
    },
    impact(m, e) {
      if (e.result === 'evaded') return;
      const T = this.F[m.ts]; T.chestPos(_a);
      this.impactBurst(m, _a.x, _a.y, _a.z, 0.9);
    },
  };

  // ---- WAVE: a wall sweeping across the gap (water/lava/sand/...); shockwave = rings; subjects = a stampede
  DELIVER.wave = {
    release(m) {
      const r = m.r, C = this.F[m.cs], T = this.F[m.ts], P = TOA.POSES, fx = this.fx, self = this;
      C.play([[0, P.wave], [0.6, P.wave]], { k: 22, hold: 0.4, name: 'strike' });
      const x0 = C.base.x + C.facing * 0.5, x1 = T.base.x + C.facing * 3;
      const dur = Math.max(0.2, m.travel) * ((x1 - x0) / (T.base.x - x0));
      if (r.form === 'shockwave' || (!r.subject && /sonic|sound|psychic|force/.test(r.element) && r.form !== 'wave')) {
        let t = 0, rt = 0;
        fx.addActor({ update(dt) { t += dt; rt += dt;
          if (rt > 0.07 && t < dur) { rt = 0; const u = t / dur; const x = x0 + (x1 - x0) * u; const rg = fx.glowMesh(G.ring, m.pal.main, 0.9); if (rg) { let tt = 0; rg.position.set(x, 2, 0); rg.rotation.y = Math.PI / 2; fx.addActor({ update(d2) { tt += d2; rg.position.x += C.facing * d2 * 9; const k = 0.5 + tt * 5; rg.scale.setScalar(k * Math.min(2, m.scale)); rg.material.opacity = 1 - tt / 0.35; return tt < 0.35; }, dispose() { fx.free(rg); } }); }
            for (let k = 0; k < 3; k++) fx.spawn(self.pp(self.ptype(r.particle), x, 2 + U.rr(-1, 1), U.rr(-1, 1), C.facing * U.rr(5, 9), U.rr(-1, 1), U.rr(-1, 1), 0.5, 0.35, 0.1, m.pal.hot, m.pal.main));
          }
          return t < dur + 0.1; } });
        return;
      }
      const subj = r.subject && r.subject.emoji;
      const water = r.element === 'water' || !r.element || r.element === 'force';
      // three layers (back, middle, front) for depth; a stampede of subjects runs in front of the middle one
      const layers = [];
      const LAY = subj ? [[-1.7, 0.75, 0.6, 0.0]] : [[-1.8, 1.15, 0.55, 0.06], [0.2, 1.0, 1.0, 0.0], [2.1, 0.7, 0.8, 0.1]];
      for (const L of LAY) {
        const wv = fx.rig(fx.waves); if (!wv) continue;
        const U2 = wv.mat.uniforms;
        if (water) { U2.uColor.value.setRGB(0.3, 0.72, 1.0); U2.uColor2.value.setRGB(0.02, 0.16, 0.5); U2.uFoam.value.setRGB(0.95, 1, 1); }
        else { U2.uColor.value.copy(m.pal.main); U2.uColor2.value.copy(m.pal.deep).multiplyScalar(0.55); U2.uFoam.value.copy(m.pal.hot); }
        U2.uColor.value.multiplyScalar(L[2] * 0.6 + 0.4); U2.uColor2.value.multiplyScalar(L[2] * 0.6 + 0.4);
        U2.uDir.value = C.facing;
        layers.push({ wv, z: L[0], hk: L[1], lag: L[3] });
      }
      const sprites = [];
      if (subj) for (let i = 0; i < 12; i++) { const s = this.emojiSprite(subj, 0.9 + Math.random() * 0.4, C.facing > 0); if (s) { sprites.push({ s, z: U.rr(-1.2, 2.2), lag: U.rr(0, 0.6), ph: Math.random() * 6 }); } }
      const H = U.clamp(1.8 + m.scale * 1.2, 1.6, 5.5), Lw = 4.2 + m.scale * 0.6;
      let t = 0, em = 0; const life = dur + 0.6;
      fx.addActor({ update(dt) {
        t += dt; em += dt * fx.budget;
        const u = Math.min(1.15, t / dur); const out = t > dur ? (t - dur) / 0.6 : 0;
        const x = x0 + (x1 - x0) * u; const h = H * U.easeOutCubic(Math.min(1, t / 0.25)) * (1 - out * 0.6);
        for (const L of layers) {
          const lx = x0 + (x1 - x0) * Math.max(0, u - L.lag);
          L.wv.mesh.position.set(lx - C.facing * Lw * 0.45, h * L.hk / 2 - 0.15, L.z); L.wv.mesh.rotation.set(0, 0, 0); L.wv.mesh.scale.set(Lw, h * L.hk, 1); L.wv.mat.uniforms.uOpacity.value = 1 - out;
        }
        for (const sp of sprites) { const k = Math.max(0, u - sp.lag * 0.3); const sx = x0 + (x1 - x0) * Math.min(1.15, k); sp.s.position.set(sx, 0.55 + Math.abs(Math.sin(t * 12 + sp.ph)) * 0.35, sp.z); sp.s.material.opacity = 1 - out; }
        while (em > 0.008 && out < 1) {
          em -= 0.008;
          const zz = U.rr(-2.6, 2.6);
          const p = self.pp(water ? TOA.PT.droplet : self.ptype(r.particle), x + C.facing * U.rr(-0.2, 0.4), h * U.rr(0.75, 1.05), zz, C.facing * U.rr(2, 6), U.rr(1, 4), U.rr(-1, 1), 0.7, 0.22, 0.08, water ? _k.setRGB(0.8, 0.95, 1) : m.pal.hot, null, 9, 0.3);
          fx.spawn(p);
          if (Math.random() < 0.35) { const q = self.pp(subj ? TOA.PT.dust : TOA.PT.puff, x, 0.25, zz, C.facing * 2, 0.6, 0, 0.9, 0.6, 1.4, water ? _k.setRGB(0.92, 0.97, 1) : m.pal.deep); q.blend = 1; q.a = 0.6; fx.spawn(q); }
        }
        if (Math.random() < 0.3) self.ctx.shake(0.06);
        return t < life;
      }, dispose() { for (const L of layers) fx.freeRig(L.wv); for (const sp of sprites) self.freeSprite(sp.s); } });
    },
    impact(m, e) {
      if (e.result === 'evaded') return;
      const T = this.F[m.ts]; T.chestPos(_a);
      this.burstP(m.r.element === 'water' ? TOA.PT.droplet : this.ptype(m.r.particle), _a.x, _a.y, _a.z, 50, 2, 7, 0.8, 0.3, 0.05, m.pal.hot, m.pal.main, 8, 0.5, 2);
      this.flashSprite(_a.x, _a.y, _a.z, m.pal.hot, 3, 0.25);
      if (e.result === 'hit') T.kbV -= 3;
    },
  };

  // ---- SUMMON: creatures run / fly / swim / swarm across at the target
  DELIVER.summon = {
    release(m) {
      const r = m.r, C = this.F[m.cs], T = this.F[m.ts], P = TOA.POSES, fx = this.fx, self = this;
      C.play([[0, P.summon], [0.5, P.summon]], { k: 22, hold: 0.5, name: 'strike' });
      const emoji = (r.subject && r.subject.emoji) || (r.mystery ? '❓' : '\u{1F47E}');
      const arch = (r.subject && r.subject.arch) || 'walker';
      let n = U.clamp(r.count | 0, 1, 12); if (arch === 'swarm') n = Math.max(n, 10) + 4; if (arch === 'giant' || arch === 'planet') n = 1;
      n = Math.min(16, n);
      // the portal they come out of
      const px = C.base.x + C.facing * 1.6;
      const portal = fx.glowMesh(G.plane, m.pal.main, 1); fx.glowMap(portal, fx.tex.portal);
      const portal2 = fx.glowMesh(G.plane, m.pal.hot, 0.8); fx.glowMap(portal2, fx.tex.spiral);
      let pt = 0;
      fx.addActor({ update(dt) { pt += dt; const k = U.easeOutBack(Math.min(1, pt / 0.25)) * (pt > 1.2 ? Math.max(0, 1 - (pt - 1.2) / 0.3) : 1);
        if (portal) { portal.position.set(px, 1.6, 0.1); portal.rotation.y = C.facing * 1.2; portal.scale.set(2.6 * k, 3.2 * k, 1); }
        if (portal2) { portal2.position.set(px, 1.6, 0.12); portal2.rotation.set(0, C.facing * 1.2, -pt * 4); portal2.scale.set(2.2 * k, 2.2 * k, 1); }
        return pt < 1.5; }, dispose() { fx.free(portal); fx.free(portal2); } });
      if (r.realCount > n) { _a.set(px, 3.4, 0); this.text(_a, '×' + r.realCount, 'count'); }
      const mobs = [];
      const sz = arch === 'giant' ? 3.2 : arch === 'swarm' ? 0.55 : arch === 'planet' ? 3 : U.clamp(0.8 + m.scale * 0.3, 0.7, 2.4);
      for (let i = 0; i < n; i++) {
        const lead = i === 0;
        mobs.push({ s: null, g: null, i, start: lead ? 0 : U.rr(0, 0.35), t: 0, live: false, done: false, z: lead ? 0.2 : U.rr(-2.2, 1.8), y: U.rr(0, 1), ph: Math.random() * 6, dur: 0 });
      }
      const flip = C.facing > 0 ? -1 : 1;
      fx.addActor({ update(dt) {
        let alive = false;
        for (const mb of mobs) {
          if (mb.done) continue; alive = true; mb.t += dt;
          if (!mb.live) {
            if (mb.t < mb.start) continue;
            mb.live = true; mb.t = 0; mb.dur = Math.max(0.25, m.travel - mb.start + (mb.i === 0 ? 0 : U.rr(-0.1, 0.35)));
            mb.s = self.emojiSprite(emoji, sz * (arch === 'swarm' ? U.rr(0.8, 1.2) : 1), C.facing > 0);
            if (mb.i < 5) mb.g = fx.glowSprite(m.pal.main, sz * 2, 0.45);
            self.burstP(self.ptype(r.particle), px, 1.6, 0.1, 4, 1, 3, 0.4, 0.2, 0.05, m.pal.main, m.pal.deep);
          }
          const u = Math.min(1.2, mb.t / mb.dur);
          let x = px + (T.base.x - px) * u, y = 0.6, z = mb.z * (1 - u * 0.6);
          const tt = mb.t;
          switch (arch) {
            case 'flyer': y = 1.6 + mb.y * 1.8 + Math.sin(tt * 8 + mb.ph) * 0.35 - u * 0.4; break;
            case 'swimmer': y = 0.6 + Math.abs(Math.sin(u * Math.PI * 2 + mb.ph * 0.3)) * 2.2; if (Math.random() < 0.4) fx.spawn(self.pp(TOA.PT.droplet, x, y, z, U.rr(-1, 1), U.rr(-1, 1), U.rr(-1, 1), 0.4, 0.15, 0.05, _k.setRGB(0.6, 0.85, 1), null, 6)); break;
            case 'serpent': y = 0.5 + mb.y * 0.4; z += Math.sin(tt * 9 + mb.ph) * 0.9; break;
            case 'swarm': y = 1.2 + mb.y * 2 + Math.sin(tt * 13 + mb.ph) * 0.3; z += Math.cos(tt * 11 + mb.ph) * 0.4; x += Math.sin(tt * 15 + mb.ph) * 0.25; break;
            case 'giant': y = sz * 0.45 + Math.abs(Math.sin(tt * 5)) * 0.2; if (Math.sin(tt * 5) * Math.sin((tt - dt) * 5) < 0) self.ctx.shake(0.25); break;
            case 'planet': y = 5 - u * 3.5; break;
            case 'vehicle': y = sz * 0.4 + Math.random() * 0.04; break;
            default: y = sz * 0.4 + Math.abs(Math.sin(tt * 14 + mb.ph)) * 0.35; // walkers and humanoids run along the floor
          }
          if (mb.s) { mb.s.position.set(x, y, z); if (arch === 'flyer' || arch === 'swimmer') mb.s.material.rotation = Math.sin(tt * 6 + mb.ph) * 0.2 * flip; if (arch === 'object' || arch === 'food') mb.s.material.rotation += dt * 6; }
          if (mb.g) mb.g.position.set(x, y, z - 0.1);
          if (Math.random() < 0.5) { const p = self.pp(arch === 'swimmer' ? TOA.PT.bubble : arch === 'flyer' || arch === 'swarm' ? self.ptype(r.particle) : TOA.PT.dust, x - C.facing * 0.3, y - (arch === 'walker' || arch === 'humanoid' || arch === 'vehicle' || arch === 'giant' ? y - 0.15 : 0), z, -C.facing * 0.8, U.rr(0.2, 1), 0, 0.5, 0.25 * Math.max(1, sz * 0.5), 0.5, arch === 'walker' || arch === 'humanoid' || arch === 'vehicle' || arch === 'giant' ? _k.setRGB(0.75, 0.7, 0.62) : m.pal.main); if (p.type === TOA.PT.dust) p.blend = 1; fx.spawn(p); }
          if (u >= 1 && (m.impacted || mb.t > mb.dur + 0.5)) {
            mb.done = true;
            self.burstP(self.ptype(r.particle), x, y, z, 10, 1, 4, 0.5, 0.3, 0.05, m.pal.hot, m.pal.main);
            self.burstP(arch === 'swimmer' ? TOA.PT.droplet : TOA.PT.spark, x, y, z, 6, 1, 3, 0.4, 0.2, 0.04, m.pal.hot, null, 4);
            self.freeSprite(mb.s); fx.free(mb.g); mb.s = mb.g = null;
          }
        }
        return alive;
      }, dispose() { for (const mb of mobs) { self.freeSprite(mb.s); fx.free(mb.g); } } });
    },
    impact(m, e) {
      if (e.result === 'evaded') return;
      const T = this.F[m.ts]; T.chestPos(_a);
      this.impactBurst(m, _a.x, _a.y, _a.z, 1.1);
    },
  };

  // ---- CHARGE: the caster dashes (riding the subject) into the target
  DELIVER.charge = {
    release(m) {
      const r = m.r, C = this.F[m.cs], fx = this.fx, self = this;
      const s = m.heldSprite; m.heldSprite = null;
      let t = 0;
      fx.addActor({ update(dt) {
        t += dt;
        C.chestPos(_a);
        if (s) { s.position.set(C.group.position.x - C.facing * 0.1, C.group.position.y + 0.55 * Math.min(2, m.scale), C.group.position.z + 0.6); }
        for (let k = 0; k < 3; k++) { const p = self.pp(TOA.PT.streak, _a.x - C.facing * U.rr(0.5, 2), _a.y + U.rr(-1, 1), _a.z + U.rr(-0.8, 0.8), -C.facing * 10, 0, 0, 0.15, 1, 0.6, m.pal.hot); p.rot = 0; fx.spawn(p); }
        const q = self.pp(TOA.PT.dust, C.group.position.x, 0.15 + C.group.position.y * 0, C.group.position.z + U.rr(-0.5, 0.5), -C.facing * 2, 1, 0, 0.6, 0.5, 1, _k.setRGB(0.7, 0.65, 0.6)); q.blend = 1; fx.spawn(q);
        return t < (m.travel || 0.4) + 0.35 && !m.cancelled;
      }, dispose() { if (s) { const x = s.position.x, y = s.position.y; self.burstP(TOA.PT.puff, x, y, 0.6, 6, 1, 3, 0.6, 0.6, 1.2, WHITE); self.freeSprite(s); } } });
    },
    impact(m, e) {
      const T = this.F[m.ts]; T.chestPos(_a);
      if (e.result !== 'evaded') { this.impactBurst(m, _a.x, _a.y, _a.z, 1.4); this.ring(T.base.x, T.base.y + 0.05, 0, m.pal.main, 3, 0.4, true); this.burstP(TOA.PT.star, _a.x, _a.y + 0.6, _a.z, 10, 1, 3, 0.8, 0.3, 0.1, _k.setRGB(1, 0.95, 0.5), null, 2, 1); }
    },
  };

  DELIVER.self = { release() {}, impact(m, e) { this.genericImpact(m, e); } };

  // ------------------------------------------------------------------ defences, heals, buffs
  Moves.prototype.onDefend = function (e, side) {
    const r = e.recipe, C = this.F[side], fx = this.fx, self = this, P = TOA.POSES;
    const m = this.live[e.id] || { pal: this.palette(r), r, scale: r.size };
    if (this.live[e.id]) this.live[e.id].phase = 'done';
    const dur = Math.max(0.3, (e.until || 0) - (e.t || 0)) || r.duration || 1.5;
    this.endDefense(side);
    const f = r.form; const pal = m.pal; let t = 0;
    const d = { side, form: f, t: 0, dur, flashV: 0, crack: 0, actors: [], end: null, flash: null };
    this.def[side] = d;
    const pos = () => C.group.position;
    if (f === 'counter' || r.counter) {
      // ready stance: fists glowing, a spinning ring at the feet
      C.play([[0, P.chMelee], [dur, P.chMelee]], { k: 20, hold: 0.1, name: 'block' });
      const ring = fx.glowMesh(G.ringFlat, pal.main, 0.9);
      fx.addActor({ update(dt) {
        t += dt;
        if (ring) { ring.position.set(C.group.position.x, C.base.y + 0.04, C.group.position.z); const k = 0.9 + Math.sin(t * 14) * 0.08; ring.scale.set(k, 1, k); ring.rotation.y = t * 6; }
        if (Math.random() < 0.6) { C.handPos(_a, false); fx.spawn(self.pp(self.ptype(r.particle), _a.x, _a.y, _a.z, U.rr(-0.5, 0.5), U.rr(0.3, 1.2), U.rr(-0.5, 0.5), 0.35, 0.25, 0.04, pal.hot, pal.main)); }
        if (d.ending) d.endT += dt;
        return !d.ending;
      }, dispose() { fx.free(ring); } });
      d.end = () => {}; d.flash = () => {};
      _a.set(C.base.x, C.base.y + 2.8, 0); this.text(_a, 'COUNTER READY', 'def');
      return;
    }
    if (f === 'guardian') {
      // the thing you named jumps in front of you and takes the hit
      C.play([[0, P.block], [dur, P.block]], { k: 18, hold: 0.1, name: 'block' });
      const emo = r.subject ? r.subject.emoji : null;
      const gsz = 2.4 * Math.min(1.5, Math.max(0.8, r.size || 1));
      const sp = emo ? this.emojiSprite(emo, gsz, C.facing > 0) : null;
      const glow = fx.glowMesh(G.plane, pal.main, 0.5);
      const gx = C.base.x + C.facing * 1.5;
      let hitV = 0;
      d.flash = () => { hitV = 1; self.burstP(emo ? TOA.PT.star : TOA.PT.rock, gx, C.base.y + 1.3, 0, 18, 2, 5, 0.6, 0.3, 0.3, pal.hot, pal.main, 4, 0.8); };
      this.burstP(TOA.PT.puff, gx, C.base.y + 1, 0, 16, 1, 3, 0.6, 0.6, 1.2, WHITE);
      fx.addActor({ update(dt) {
        t += dt; hitV = Math.max(0, hitV - dt * 4);
        const up = U.easeOutBack(Math.min(1, t / 0.22)), out = d.ending ? Math.min(1, d.endT / 0.35) : 0;
        const y = C.base.y + gsz * 0.5 - 0.1 + Math.sin(t * 5) * 0.06 + out * 2.5;
        if (sp) { sp.position.set(gx + Math.sin(t * 50) * 0.05 * hitV, y, 0.3); sp.scale.set(gsz * up * (1 - out * 0.5), gsz * up * (1 - out * 0.5), 1); sp.material.opacity = 1 - out; sp.material.rotation = Math.sin(t * 3) * 0.06 + hitV * 0.2; }
        if (glow) { glow.position.set(gx + C.facing * 0.2, y, 0); glow.rotation.y = Math.PI / 2; glow.scale.set(gsz * 1.3 * up, gsz * 1.3 * up, 1); glow.material.opacity = (sp ? 0.25 : 0.6) + hitV * 0.5; }
        if (d.ending) d.endT += dt;
        return !(d.ending && d.endT > 0.4);
      }, dispose() { self.freeSprite(sp); fx.free(glow); } });
      _a.set(C.base.x, C.base.y + 2.8, 0); this.text(_a, (r.subject ? r.subject.label.toUpperCase() : 'GUARDIAN') + ' GUARD!', 'def');
      return;
    }
    if (f === 'dodge' || r.evade && f !== 'decoy' && f !== 'teleport') {
      // sidestep toward/away from the camera, or a backflip
      const flip = (e.id % 2) === 0;
      if (flip) {
        C.moveTo(-C.facing * 1.4, 0, 0, 0.45, 1.6, U.easeOutQuad);
        C.play([[0, P.crouch], [0.08, P.tuck], [0.4, P.tuck], [0.55, P.crouch], [0.8, P.stance]], { k: 26, hold: 0.1, name: 'dodge' });
        let tt = 0; fx.addActor({ update(dt2) { tt += dt2; const u = Math.min(1, tt / 0.45); C.extraPitch = -U.easeInOut(u) * Math.PI * 2; return u < 1; }, dispose() { C.extraPitch = 0; } });
      } else {
        C.moveTo(0, 0, 1.6, 0.18, 0.2, U.easeOutQuad);
        C.play([[0, P.side], [dur, P.side]], { k: 24, hold: 0.1, name: 'dodge' });
      }
      // afterimages
      const gh = C.getGhosts(); gh[0].on = true; gh[0].dx = 0; gh[0].dz = 0; gh[0].t = 0;
      const gx = C.group.position.x, gz = C.group.position.z;
      let tt = 0;
      fx.addActor({ update(dt2) { tt += dt2; gh[0].root.position.set(gx, C.base.y, gz); gh[0].mat.opacity = Math.max(0, 0.5 - tt * 1.2); gh[0].dx = gx - C.group.position.x; gh[0].dz = gz - C.group.position.z; return tt < 0.4; }, dispose() { gh[0].on = false; } });
      this.burstP(TOA.PT.dust, C.group.position.x, C.base.y + 0.1, 0, 14, 1, 3, 0.6, 0.4, 0.8, _k.setRGB(0.8, 0.8, 0.85), null, 0, 2, 0.5, true);
      d.end = () => { C.home(0.3); };
      d.flash = () => {};
      _a.set(C.base.x, C.base.y + 2.8, 0); this.text(_a, 'DODGE!', 'def');
      return;
    }
    if (f === 'teleport') {
      this.burstP(TOA.PT.spark, pos().x, pos().y + 1.2, pos().z, 40, 2, 6, 0.5, 0.25, 0.02, pal.hot, pal.main, 0, 2);
      this.ring(pos().x, pos().y + 1.2, pos().z, pal.main, 2.5, 0.35, false);
      C.visible = false;
      const back = -C.facing * 1.3;
      this.later((Math.min(600, dur * 600)) / 1000, () => { C.off.set(back, 0, -0.8); C.visible = true; const p = C.group.position; this.burstP(TOA.PT.spark, C.base.x + back, C.base.y + 1.2, -0.8, 40, 2, 6, 0.5, 0.25, 0.02, pal.hot, pal.main, 0, 2); this.ring(C.base.x + back, C.base.y + 1.2, -0.8, pal.main, 2.5, 0.35, false); });
      d.end = () => { C.visible = true; C.home(0.3); };
      d.flash = () => {};
      _a.set(C.base.x, C.base.y + 2.8, 0); this.text(_a, 'POOF!', 'def');
      return;
    }
    if (f === 'decoy') {
      const gh = C.getGhosts();
      gh[0].on = gh[1].on = true; gh[0].dx = 0; gh[0].dz = 1.3; gh[1].dx = -C.facing * 0.9; gh[1].dz = -1.2;
      gh[0].mat.color.copy(pal.main);
      this.burstP(TOA.PT.puff, pos().x, pos().y + 1, 0, 20, 1, 3, 0.7, 0.6, 1.3, WHITE);
      C.moveTo(-C.facing * 0.5, 0, -0.4, 0.2, 0.2);
      d.end = () => { gh[0].on = gh[1].on = false; C.home(0.3); this.burstP(TOA.PT.puff, C.base.x, C.base.y + 1, 1.3, 10, 1, 2, 0.5, 0.5, 1, WHITE); };
      d.flash = () => { gh[0].on = false; this.burstP(TOA.PT.puff, C.base.x, C.base.y + 1, 1.3, 12, 1, 3, 0.5, 0.5, 1, WHITE); };
      return;
    }
    C.play([[0, P.block], [dur, P.block]], { k: 18, hold: 0.1, name: 'block' });
    if (f === 'wall') {
      const solidEl = ['earth', 'ice', 'metal', 'crystal', 'snow', 'force', 'nature', 'sand', 'paper', 'candy'].indexOf(r.element) >= 0;
      const ice = r.element === 'ice' || r.element === 'crystal' || r.element === 'snow';
      const wall = solidEl ? fx.solidMesh(G.box, ice ? pal.hot : r.element === 'force' ? _k.setRGB(0.62, 0.58, 0.55) : pal.main, { rough: ice ? 0.05 : 0.85, metal: r.element === 'metal' ? 0.9 : 0.05, opacity: ice ? 0.75 : 1, emissive: pal.main, ei: ice ? 0.4 : 0.05 }) : null;
      if (wall) { wall.material.flatShading = true; wall.material.needsUpdate = true; }
      const glowW = fx.glowMesh(G.plane, pal.main, 0.5);
      const wx = C.base.x + C.facing * 1.7;
      d.flash = (kind, col) => { d.flashV = 1; if (kind === 'crack') d.crack = Math.min(1, d.crack + 0.5); self.burstP(solidEl ? TOA.PT.rock : TOA.PT.spark, wx, C.base.y + 1.5, 0, 18, 2, 5, 0.7, 0.25, 0.1, solidEl ? pal.deep : pal.hot, null, 8, 0.5); };
      fx.addActor({ update(dt) {
        t += dt; d.flashV = Math.max(0, d.flashV - dt * 5);
        const up = U.easeOutBack(Math.min(1, t / 0.2)), down = d.ending ? Math.min(1, d.endT / 0.3) : 0;
        if (wall) { wall.position.set(wx + Math.sin(t * 40) * 0.02 * d.flashV, C.base.y - 0.2 + (1.6 * up) - down * 3.2, 0); wall.scale.set(0.45, 3.4 * up, 3.4); wall.material.emissiveIntensity = (ice ? 0.4 : 0.05) + d.flashV * 1.5; }
        if (glowW) { glowW.position.set(wx + C.facing * 0.3, C.base.y + 1.5 - down * 3, 0); glowW.rotation.y = Math.PI / 2; glowW.scale.set(3.6 * up, 3.4 * up, 1); glowW.material.opacity = (solidEl ? 0.15 : 0.55) + d.flashV * 0.5 + Math.sin(t * 9) * 0.05; }
        if (!solidEl && Math.random() < 0.9) { const p = self.pp(self.ptype(r.particle), wx + U.rr(-0.2, 0.2), C.base.y + U.rr(-0.1, 2.8), U.rr(-1.6, 1.6), 0, U.rr(1, 2.5), 0, 0.6, 0.5, 0.1, pal.hot, pal.main); fx.spawn(p); }
        if (d.ending) d.endT += dt;
        return !(d.ending && d.endT > 0.35);
      }, dispose() { if (wall) { wall.material.flatShading = false; wall.material.needsUpdate = true; } fx.free(wall); fx.free(glowW); } });
      return;
    }
    if (f === 'reflect') {
      const mir = fx.rig(fx.shields), rim = fx.glowMesh(G.torusFat, pal.hot, 1);
      if (mir) { const u2 = mir.mat.uniforms; u2.uColor.value.setRGB(0.35, 0.6, 1); u2.uHex.value = 0.6; u2.uMirror.value = 0.35; u2.uCrack.value = 0; u2.uOpacity.value = 0.7; }
      const mx = C.base.x + C.facing * 1.2;
      d.flash = (kind) => { d.flashV = 1.5; self.burstP(TOA.PT.flare, mx, C.base.y + 1.5, 0.2, 6, 1, 3, 0.3, 1.2, 0.2, WHITE); };
      fx.addActor({ update(dt) {
        t += dt; d.flashV = Math.max(0, d.flashV - dt * 4);
        const k = U.easeOutBack(Math.min(1, t / 0.2)) * (d.ending ? Math.max(0, 1 - d.endT / 0.25) : 1);
        if (mir) { mir.mesh.position.set(mx, C.base.y + 1.5, 0); mir.mesh.rotation.set(0, C.facing * 0.5, 0); mir.mesh.scale.set(0.08 * k, 1.45 * k, 1.45 * k); mir.mat.uniforms.uFlash.value = d.flashV * 0.6; }
        if (rim) { rim.position.set(mx, C.base.y + 1.5, 0); rim.rotation.set(0, Math.PI / 2, t * 2); rim.scale.set(1.5 * k, 1.5 * k, 1.5 * k); rim.material.opacity = 0.9; }
        if (Math.random() < 0.3) fx.spawn(self.pp(TOA.PT.flare, mx + U.rr(-0.1, 0.1), C.base.y + 1.5 + U.rr(-1.2, 1.2), U.rr(-1.2, 1.2), 0, 0, 0, 0.3, 0.5, 0.1, WHITE));
        if (d.ending) d.endT += dt;
        return !(d.ending && d.endT > 0.3);
      }, dispose() { fx.freeRig(mir); fx.free(rim); } });
      return;
    }
    if (f === 'absorb') {
      const disk = fx.rig(fx.disks);
      if (disk) { disk.mat.uniforms.uColor.value.copy(pal.hot); disk.mat.uniforms.uColor2.value.copy(pal.main); }
      const ax = C.base.x + C.facing * 1.1;
      d.flash = () => { d.flashV = 1; self.burstP(TOA.PT.spark, ax, C.base.y + 1.5, 0, 20, 1, 3, 0.5, 0.3, 0.02, pal.hot, pal.main); };
      fx.addActor({ update(dt) {
        t += dt; d.flashV = Math.max(0, d.flashV - dt * 4);
        const k = U.easeOutBack(Math.min(1, t / 0.2)) * (d.ending ? Math.max(0, 1 - d.endT / 0.25) : 1);
        if (disk) { disk.mesh.position.set(ax, C.base.y + 1.5, 0); disk.mesh.rotation.set(0, C.facing * Math.PI / 2, -t * 4); disk.mesh.scale.set(3 * k * (1 + d.flashV * 0.3), 3 * k * (1 + d.flashV * 0.3), 1); }
        const a = Math.random() * 6.283; const p = self.pp(TOA.PT.spark, ax + C.facing * 0.5, C.base.y + 1.5 + Math.cos(a) * 1.8, Math.sin(a) * 1.8, 0, 0, 0, 0.5, 0.2, 0.02, pal.hot); p.attract = 18; p.cx = ax; p.cy = C.base.y + 1.5; p.cz = 0; p.swirl = 4; fx.spawn(p);
        if (d.ending) d.endT += dt;
        return !(d.ending && d.endT > 0.3);
      }, dispose() { fx.freeRig(disk); } });
      return;
    }
    // shield / dome / armor (and anything else defensive): a fresnel hex bubble
    const sh = fx.rig(fx.shields);
    const dome = f === 'dome', armor = f === 'armor';
    if (sh) { const u2 = sh.mat.uniforms; u2.uColor.value.copy(pal.main).lerp(WHITE, lum(pal.main) > 0.8 ? 0 : 0.1); if (lum(pal.main) > 0.85) u2.uColor.value.setRGB(0.55, 0.8, 1); u2.uHex.value = armor ? 0.2 : 1; u2.uMirror.value = armor ? 0.6 : 0; u2.uCrack.value = 0; u2.uFlash.value = 0; u2.uOpacity.value = 1; }
    d.flash = (kind, col) => { d.flashV = 1; if (kind === 'crack') { d.crack = Math.min(0.95, d.crack + 0.45); C.chestPos(_a); self.burstP(TOA.PT.shard, _a.x + C.facing * 1.1, _a.y, _a.z, 20, 2, 6, 0.6, 0.25, 0.05, WHITE, pal.main, 6, 0.6); } };
    if (armor) { for (let k = 0; k < 3; k++) this.ring(C.base.x, C.base.y + 0.4 + k * 0.7, 0, pal.main, 1.6, 0.4, true); _a.set(C.base.x, C.base.y + 2.8, 0); this.text(_a, 'ARMORED!', 'def'); }
    fx.addActor({ update(dt) {
      t += dt; d.flashV = Math.max(0, d.flashV - dt * 4);
      const k = U.easeOutBack(Math.min(1, t / 0.22)) * (d.ending ? Math.max(0, 1 - d.endT / 0.25) : 1);
      if (sh) {
        const p = C.group.position;
        if (dome) { sh.mesh.position.set(p.x, C.base.y - 0.2, p.z); sh.mesh.scale.set(2.3 * k, 2.6 * k, 2.3 * k); }
        else if (armor) { sh.mesh.position.set(p.x, p.y + 1.25 * C.scale, p.z); sh.mesh.scale.set(0.62 * k * C.scale, 1.35 * k * C.scale, 0.55 * k * C.scale); }
        else { sh.mesh.position.set(p.x + C.facing * 0.15, p.y + 1.25 * C.scale, p.z); sh.mesh.scale.set(1.45 * k * C.scale, 1.65 * k * C.scale, 1.45 * k * C.scale); }
        sh.mat.uniforms.uFlash.value = d.flashV; sh.mat.uniforms.uCrack.value = d.crack;
      }
      if (Math.random() < 0.25) { const p2 = C.group.position; const a = Math.random() * 6.28; fx.spawn(self.pp(TOA.PT.spark, p2.x + Math.cos(a) * 1.4, p2.y + U.rr(0.2, 2.5), p2.z + Math.sin(a) * 1.4, 0, 0.3, 0, 0.5, 0.18, 0, pal.hot)); }
      if (d.ending) d.endT += dt;
      return !(d.ending && d.endT > 0.3);
    }, dispose() { fx.freeRig(sh); } });
  };
  Moves.prototype.endDefense = function (side) {
    const d = this.def[side]; if (!d) return;
    d.ending = true; d.endT = 0; if (d.end) d.end();
    this.def[side] = null;
    const C = this.F[side]; if (C.action && (C.action.name === 'block' || C.action.name === 'dodge')) C.idle();
  };
  Moves.prototype.onHeal = function (e, side) {
    const C = this.F[side], fx = this.fx, self = this, r = e.recipe;
    const m = this.live[e.id]; if (m) m.phase = 'done';
    const green = new THREE.Color(0.35, 1, 0.5), gold = new THREE.Color(1, 0.9, 0.45);
    C.play([[0, TOA.POSES.heal], [0.9, TOA.POSES.heal]], { k: 10, hold: 0.2, name: 'heal' });
    let t = 0, em = 0;
    fx.addActor({ update(dt) {
      t += dt; em += dt * fx.budget;
      const p0 = C.group.position;
      while (em > 0.012) { em -= 0.012; const a = Math.random() * 6.283, rr = U.rr(0.3, 1.1); const p = self.pp(Math.random() < 0.5 ? TOA.PT.cross : TOA.PT.spark, p0.x + Math.cos(a) * rr, p0.y + U.rr(0, 0.6), p0.z + Math.sin(a) * rr, 0, U.rr(1.5, 3), 0, 0.9, 0.25, 0.05, Math.random() < 0.6 ? green : gold, WHITE); p.swirl = 2; p.cx = p0.x; p.cz = p0.z; fx.spawn(p); }
      return t < 1.0;
    } });
    for (let k = 0; k < 3; k++) this.later(k * 0.15, () => this.ring(C.base.x, C.base.y + 0.05 + k * 0.3, 0, green, 2.2, 0.6, true));
    this.flashSprite(C.group.position.x, C.group.position.y + 1.3, 0.3, green, 4, 0.5);
    fx.flash(C.group.position.x, 2.5, 1, green, 5, 0.6);
    C.headPos(_a); _a.y += 0.6; this.text(_a, '+' + e.amount, 'heal');
  };
  Moves.prototype.onBuff = function (e, side) {
    const C = this.F[side], fx = this.fx, r = e.recipe, P = TOA.POSES;
    const m = this.live[e.id]; if (m) m.phase = 'done';
    const pal = this.palette(r);
    this.flashSprite(C.group.position.x, C.group.position.y + 1.3, 0.3, pal.hot, 6, 0.4);
    this.burstP(this.ptype(r.particle), C.group.position.x, C.group.position.y + 1.2, 0, 60, 2, 6, 0.8, 0.4, 0.05, pal.hot, pal.main, 0, 2);
    this.ring(C.base.x, C.base.y + 0.05, 0, pal.main, 3, 0.5, true);
    this.ring(C.group.position.x, C.group.position.y + 1.3, 0, pal.hot, 3, 0.4, false);
    this.ctx.shake(0.25);
    C.headPos(_a); _a.y += 0.7;
    if (r.form === 'transform' || r.form === 'grow' || r.subject) {
      C.transform(r);
      this.text(_a, r.subject ? r.subject.label.toUpperCase() + ' MODE!' : 'GIANT!', 'buff');
      C.play([[0, P.victory2], [0.5, P.power], [1.0, P.power]], { k: 12, hold: 0.2, name: 'buffpose' });
      this.ctx.punch(C.group.position, 0.18, 0.6);
    } else {
      C.aura = { c0: pal.hot.clone(), c1: pal.main.clone(), c2: WHITE.clone() };
      C.glow = 1;
      this.text(_a, 'POWER UP!', 'buff');
      C.play([[0, P.power], [0.9, P.power]], { k: 12, hold: 0.2, name: 'buffpose' });
    }
  };
  Moves.prototype.onBuffEnd = function (side) {
    const C = this.F[side];
    C.aura = null; C.glow = 0; C.endTransform(false);
    this.burstP(TOA.PT.puff, C.group.position.x, C.group.position.y + 1.2, 0, 10, 1, 2, 0.6, 0.6, 1.2, WHITE);
  };
  Moves.prototype.onDot = function (e, side) {
    const C = this.F[side]; C.headPos(_a); _a.y += 0.4;
    this.text(_a, '-' + e.dmg, e.status === 'burn' ? 'dmg burn' : 'dmg poison');
    C.flash = 0.5;
  };
  Moves.prototype.clear = function () {
    this.live = {}; this.def = [null, null];
    for (const C of this.F) { C.aura = null; C.glow = 0; C.pull = 0; C.lift = 0; if (C.ghosts) for (const g of C.ghosts) g.on = false; }
  };

  TOA.Moves = Moves;
})();
