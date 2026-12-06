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

  const SP = {}; // named special moves: form -> look (filled in by FX() at the bottom of this file)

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
    const S = SP[m.r.form];
    if (S && S.release) S.release.call(this, m);
    else (DELIVER[m.r.delivery] || DELIVER.projectile).release.call(this, m);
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
    const S = m.generic ? null : SP[m.r.form];
    if (S && S.impact) S.impact.call(this, m, ve);
    else if (D && D.impact) D.impact.call(this, m, ve); else this.genericImpact(m, ve);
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
    const S = SP[f];
    if (S && S.chPose && P[S.chPose]) pose = P[S.chPose];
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
    const SD = S && S.dash;
    if ((d === 'melee' || d === 'charge' || f === 'slam') && SD !== false) {
      const travel = r.travel || 0.15;
      const lead = SD && SD.lead != null ? SD.lead : d === 'charge' ? 0.45 : f === 'slam' ? 0.5 : 0.3;
      const start = Math.max(0, m.charge - lead);
      const dur = m.charge - start + travel;
      const arc = SD && SD.arc != null ? SD.arc : f === 'slam' ? 3.2 : d === 'charge' ? 0.25 : 0.7;
      let tt = 0, started = false;
      fx.addActor({ update(dt) {
        if (m.cancelled) return false;
        tt += dt;
        if (!started && tt >= start) {
          started = true;
          const gap = SD && SD.gap != null ? SD.gap : f === 'slam' ? 0.2 : d === 'charge' ? 1.2 : 1.25;
          C.moveTo(C.reachOffset(T, gap), 0, 0, dur, arc, d === 'charge' ? U.easeInQuad : U.easeInOut);
          const dp = SD && SD.pose ? P[SD.pose] : null;
          if (f !== 'slam') C.play([[0, dp || (d === 'charge' ? P.charge : P.leap)], [dur, dp || (d === 'charge' ? P.charge : pose)]], { k: 14, hold: 1, name: 'dash' });
          if (SD && SD.go) SD.go.call(self, m, dur);
        }
        return !started;
      } });
    }
    if (S && S.charge) S.charge.call(this, m);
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
    const S = SP[r.form];
    const pose = S && S.chPose && P[S.chPose] ? P[S.chPose] : r.role === 'heal' ? P.heal : r.role === 'buff' ? (r.form === 'transform' || r.form === 'grow' ? P.chSky : P.power) : (r.form === 'dodge' || r.form === 'teleport' ? P.crouch : P.chSelf);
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
      const S = SP[m.r.form];
      this.later((S && S.back != null ? S.back : m.r.form === 'combo' ? 650 : 320) / 1000, () => { if (!C.koed && !C.falling) { C.home(0.45); C.play([[0, TOA.POSES.leap], [0.45, TOA.POSES.stance]], { k: 12, hold: 0.1, name: 'return' }); } });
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
    const S = SP[f];
    if (S && S.defend) { S.defend.call(this, d, C, r, pal, dur, e); return; }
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
    const S = SP[r.form];
    if (S && S.heal) { S.heal.call(this, C, r, this.palette(r), e); C.headPos(_a); _a.y += 0.6; this.text(_a, '+' + e.amount, 'heal'); return; }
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
    const S = SP[r.form];
    if (S && S.buff) {
      if (this.buffFx[side]) this.buffFx[side].stop = true;
      const b = this.buffFx[side] = { stop: false, until: Math.max(1, (e.until || 0) - (e.t || 0)) };
      C.headPos(_a); _a.y += 0.7; this.text(_a, S.label || 'POWER UP!', 'buff');
      S.buff.call(this, C, r, pal, b, e);
      return;
    }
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
    if (this.buffFx[side]) { this.buffFx[side].stop = true; this.buffFx[side] = null; }
    C.aura = null; C.glow = 0; C.endTransform(false);
    this.burstP(TOA.PT.puff, C.group.position.x, C.group.position.y + 1.2, 0, 10, 1, 2, 0.6, 0.6, 1.2, WHITE);
  };
  Moves.prototype.onDot = function (e, side) {
    const C = this.F[side]; C.headPos(_a); _a.y += 0.4;
    this.text(_a, '-' + e.dmg, e.status === 'burn' ? 'dmg burn' : 'dmg poison');
    C.flash = 0.5;
  };
  Moves.prototype.clear = function () {
    this.live = {}; this.def = [null, null]; this.buffFx = [null, null];
    for (const C of this.F) { C.aura = null; C.glow = 0; C.pull = 0; C.lift = 0; if (C.ghosts) for (const g of C.ghosts) g.on = false; }
  };

  // ================================================================== SPECIAL MOVES (named forms from NEW_FORMS in lexicon.js)
  // Each named special registers its own look with FX('key', spec). spec fields (all optional):
  //   icon, chPose (charge pose), dash ({lead, gap, arc, pose, go} or false), charge(m), release(m), impact(m, e), back (ms before a melee caster hops home),
  //   defend(d, C, r, pal, dur, e) for defences, heal(C, r, pal, e) for heals, buff(C, r, pal, b, e) + label for buffs.
  // They are built from the shared blocks below (Bag, run, volley, seg, limb, helix, fan, rings, swarm...), so each one is
  // its own shape, motion, timing and particles, while the colours still come from the element (an ICE dragon fist is blue).
  function FX(key, spec) { SP[key] = spec; if (spec.icon) FORM_ICON[key] = spec.icon; }
  Moves.SPECIAL = SP;

  // ---- Bag: everything one effect borrows from the pools, freed together. A pool that is empty hands back a harmless dummy.
  const DUMMY = (() => {
    const mesh = new THREE.Mesh(new THREE.BufferGeometry(), new THREE.MeshBasicMaterial()); const spr = new THREE.Sprite(new THREE.SpriteMaterial());
    const uni = {}; for (const k of ['uColor', 'uColor2', 'uFoam']) uni[k] = { value: new THREE.Color() };
    for (const k of ['uOpacity', 'uDir', 'uFlash', 'uCrack', 'uHex', 'uMirror', 'uTime']) uni[k] = { value: 0 };
    return { mesh, spr, trail: { start() {}, push() {}, mat: { uniforms: uni } }, rig: { mesh, mat: { uniforms: uni } } };
  })();
  function Bag(mv) { this.mv = mv; this.fx = mv.fx; this.items = []; }
  Bag.prototype.glow = function (geo, col, op) { const o = this.fx.glowMesh(geo, col, op); if (!o) return DUMMY.mesh; this.items.push(0, o); return o; };
  Bag.prototype.solid = function (geo, col, opts) { const o = this.fx.solidMesh(geo, col, opts); if (!o) return DUMMY.mesh; this.items.push(0, o); return o; };
  Bag.prototype.halo = function (col, size, op) { const o = this.fx.glowSprite(col, size, op); if (!o) return DUMMY.spr; this.items.push(0, o); return o; };
  Bag.prototype.emoji = function (e, size, flip) { const o = this.mv.emojiSprite(e, size, flip); if (!o) return DUMMY.spr; this.items.push(1, o); return o; };
  Bag.prototype.trail = function (col, w) { const o = this.fx.trail(0, 0, 0, col, w); if (!o) return DUMMY.trail; o._st = false; this.items.push(2, o); return o; };
  Bag.prototype.rig = function (pool) { const o = this.fx.rig(pool); if (!o) return DUMMY.rig; this.items.push(3, o); return o; };
  Bag.prototype.free = function () {
    const it = this.items;
    for (let i = 0; i < it.length; i += 2) { const k = it[i], o = it[i + 1]; if (k === 0) { if (o.material.flatShading) { o.material.flatShading = false; o.material.needsUpdate = true; } this.fx.free(o); } else if (k === 1) this.mv.freeSprite(o); else if (k === 2) this.fx.freeTrail(o); else this.fx.freeRig(o); }
    it.length = 0;
  };
  Moves.prototype.bag = function () { return new Bag(this); };
  // push a trail point (starting it on the first call so it doesn't streak in from the origin)
  function tpush(tr, x, y, z, col, w) { if (!tr._st) { tr.start(x, y, z, col, w); tr._st = true; } tr.push(x, y, z); }
  // run fn(t, dt, u) every frame for `life` seconds (return false to end early), then free the bag
  Moves.prototype.run = function (life, fn, bag, onEnd) {
    let t = 0;
    this.fx.addActor({ update(dt) { t += dt; const r = fn(t, dt, Math.min(1, t / life)); return r !== false && t < life; }, dispose() { if (onEnd) onEnd(); if (bag) bag.free(); } });
  };
  // a defence's look: runs until the defence ends (out = 0..1 while it fades), then frees the bag
  Moves.prototype.defLoop = function (d, bag, fn, outT, onEnd) {
    let t = 0; outT = outT || 0.3;
    d.flash = d.flash || (() => {}); d.end = d.end || (() => {});
    this.fx.addActor({ update(dt) { t += dt; if (d.ending) d.endT += dt; const out = d.ending ? Math.min(1, d.endT / outT) : 0; fn(t, dt, out); return !(d.ending && d.endT > outT) && t < 30; }, dispose() { if (onEnd) onEnd(); bag.free(); } });
  };
  // a cylinder (G.link) from a to b, width w
  function seg(mesh, ax, ay, az, bx, by, bz, w) {
    _e.set(bx - ax, by - ay, bz - az); const len = _e.length(); if (len < 1e-5) { mesh.scale.set(0.0001, 0.0001, 0.0001); return; }
    _e.multiplyScalar(1 / len); mesh.position.set(ax, ay, az); mesh.quaternion.setFromUnitVectors(_up, _e); mesh.scale.set(w, len, w);
  }
  // a fighter's limb in world space: hand, handL, foot, footL, knee, elbow, head, chest
  const LIMB = { hand: 'hR', handL: 'hL', foot: 'fR', footL: 'fL', knee: 'kR', kneeL: 'kL', elbow: 'eR', elbowL: 'eL', head: 'head', chest: 'chest' };
  Moves.prototype.limb = function (C, which, out) { const j = C.body.j[LIMB[which] || 'hR']; out.set(0, which === 'head' ? 0.18 : which === 'chest' ? 0.12 : -0.06, 0.04); return j.localToWorld(out); };
  Moves.prototype.hands = function (C, out) { C.handPos(out, false); C.handPos(_e, true); return out.add(_e).multiplyScalar(0.5); };
  Moves.prototype.tpos = function (m, out) { const T = this.F[m.ts]; T.chestPos(out); out.x -= T.facing * 0.25; return out; };
  Moves.prototype.missed = function (m, out) { const T = this.F[m.ts], C = this.F[m.cs]; return out.set(T.base.x + C.facing * 2.4, T.base.y + 0.4, 0.6); };
  Moves.prototype.say = function (side, txt, cls, dy) { const F = this.F[side]; F.headPos(_d); _d.y += 0.8 + (dy || 0); this.text(_d, txt, cls || 'pow'); };
  // one particle with an attractor / swirl centre
  Moves.prototype.pa = function (type, x, y, z, vx, vy, vz, life, s0, s1, col, col1, opts) {
    const p = this.pp(type, x, y, z, vx, vy, vz, life, s0, s1, col, col1, opts && opts.grav, opts && opts.drag);
    if (opts) { if (opts.att) { p.attract = opts.att; p.cx = opts.cx; p.cy = opts.cy; p.cz = opts.cz; } if (opts.swirl) { p.swirl = opts.swirl; p.cx = opts.cx; p.cz = opts.cz; } if (opts.blend) p.blend = opts.blend; if (opts.a != null) p.a = opts.a; if (opts.rot != null) p.rot = opts.rot; if (opts.rotv) p.rotv = opts.rotv; if (opts.fadeIn != null) p.fadeIn = opts.fadeIn; }
    this.fx.spawn(p); return p;
  };
  // a soft cloud puff (normal blending so it can be dark)
  Moves.prototype.cloud = function (x, y, z, n, col, s0, s1, life, spread, up) {
    for (let i = 0; i < this.fx.n(n); i++) this.pa(TOA.PT.puff, x + U.rr(-1, 1) * spread, y + U.rr(-0.4, 0.6) * spread, z + U.rr(-1, 1) * spread, U.rr(-0.6, 0.6), U.rr(0, 0.8) + (up || 0), U.rr(-0.6, 0.6), life * U.rr(0.7, 1.2), s0, s1, col, null, { blend: 1, a: 0.8, drag: 1 });
  };
  // a flat expanding ring on the floor under a fighter
  Moves.prototype.floorRing = function (F, col, size, dur) { this.ring(F.base.x, F.base.y + 0.05, F.base.z, col, size, dur, true); };
  // a ring of n points around (x, y, z) in the xz plane (ry squashes depth)
  function around(i, n, r, ph) { const a = (i / n) * Math.PI * 2 + (ph || 0); return [Math.cos(a) * r, Math.sin(a) * r]; }
  // smooth curves for flying things: from a to b with u in 0..1
  const PATH = {
    line(a, b, u, o) { return o.copy(a).lerp(b, u); },
    arc(h) { return (a, b, u, o) => { o.copy(a).lerp(b, u); o.y += Math.sin(u * Math.PI) * h; return o; }; },
    sine(amp, waves, ph) { return (a, b, u, o) => { o.copy(a).lerp(b, u); const k = Math.sin(u * Math.PI * 2 * waves + (ph || 0)) * amp * Math.sin(u * Math.PI); o.y += k; o.z += Math.cos(u * Math.PI * 2 * waves + (ph || 0)) * amp * 0.6 * Math.sin(u * Math.PI); return o; }; },
    helix(r, turns, ph) { return (a, b, u, o) => { o.copy(a).lerp(b, u); const ang = u * Math.PI * 2 * turns + ph, k = r * Math.sin(Math.min(1, u * 1.4) * Math.PI * 0.5) * (1 - u * u); o.y += Math.cos(ang) * k; o.z += Math.sin(ang) * k; return o; }; },
    loop(r, side) { return (a, b, u, o) => { o.copy(a).lerp(b, U.easeInOut(u)); const ang = u * Math.PI * 2; o.y += Math.sin(ang) * r * Math.sin(u * Math.PI); o.z += side * (1 - Math.cos(ang)) * r * 0.7; return o; }; },
    bounce(n, h) { return (a, b, u, o) => { o.copy(a).lerp(b, u); o.y = a.y + (b.y - a.y) * u; const k = u * n, f = k - Math.floor(k); const floorY = 0.25; o.y = floorY + Math.abs(Math.sin(f * Math.PI)) * h * (1 - u * 0.5) + (u > (n - 1) / n ? (b.y - floorY) * ((u - (n - 1) / n) * n) : 0); return o; }; },
    boomer(w, side) { return (a, b, u, o) => { const ang = u * Math.PI; o.copy(a).lerp(b, Math.sin(ang * 0.5)); o.z += Math.sin(ang) * w * side; o.y += Math.sin(ang) * w * 0.35; return o; }; },
  };
  // a volley of flying things. cfg: n, gap (s between launches), dur (s flight), from(i, out), to(i, out), path(i) -> fn,
  //   make(bag, i) -> o, pose(o, pos, dir, t, u, i, dt), trail [col, w], emit(pos, dir, i, dt), land(i, pos) (each one landing), after (s to linger)
  Moves.prototype.volley = function (m, cfg) {
    const self = this, fx = this.fx, n = cfg.n || 1, shots = [];
    for (let i = 0; i < n; i++) shots.push({ i, t0: (cfg.gap || 0) * i, live: false, done: false, bag: null, o: null, tr: null, a: new V3(), b: new V3(), p: new V3(), q: new V3(), path: null });
    let t = 0;
    fx.addActor({ update(dt) {
      t += dt; let alive = false;
      for (const s of shots) {
        if (s.done) continue; alive = true;
        if (!s.live) {
          if (t < s.t0) continue;
          s.live = true; s.bag = self.bag();
          (cfg.from || ((i, o) => self.origin(m, o)))(s.i, s.a); (cfg.to || ((i, o) => (m.result === 'evaded' ? self.missed(m, o) : self.tpos(m, o))))(s.i, s.b);
          s.path = cfg.path ? cfg.path(s.i) : PATH.line; s.o = cfg.make ? cfg.make(s.bag, s.i) : null;
          if (cfg.trail) s.tr = s.bag.trail(cfg.trail[0], cfg.trail[1]);
          s.dur = typeof cfg.dur === 'function' ? cfg.dur(s.i) : (cfg.dur || Math.max(0.15, m.travel - s.t0));
        }
        const lt = t - s.t0, u = Math.min(1, lt / s.dur);
        s.path(s.a, s.b, u, s.p); s.path(s.a, s.b, Math.min(1, u + 0.02), s.q); s.q.sub(s.p); if (s.q.lengthSq() < 1e-8) s.q.set(self.F[m.cs].facing, 0, 0); s.q.normalize();
        if (cfg.pose && s.o) cfg.pose(s.o, s.p, s.q, lt, u, s.i, dt);
        if (s.tr) tpush(s.tr, s.p.x, s.p.y, s.p.z, cfg.trail[0], cfg.trail[1]);
        if (cfg.emit) cfg.emit(s.p, s.q, s.i, dt, u);
        if (u >= 1) { s.done = true; if (cfg.land) cfg.land(s.i, s.p); s.bag.free(); }
      }
      return alive && !m.cancelled;
    }, dispose() { for (const s of shots) if (s.bag) s.bag.free(); } });
  };
  // a ribbon of beads that follows a moving head (snakes, tails, dragons): returns { pts, set(x,y,z) }
  function Snake(n, x, y, z) { this.pts = []; for (let i = 0; i < n; i++) this.pts.push(new V3(x, y, z)); }
  Snake.prototype.lead = function (x, y, z, spacing) {
    const p = this.pts; p[0].set(x, y, z);
    for (let i = 1; i < p.length; i++) { _e.copy(p[i]).sub(p[i - 1]); const l = _e.length(); if (l > spacing) p[i].copy(p[i - 1]).addScaledVector(_e, spacing / l); }
  };
  // an expanding bright shell + sparks for a special's hit (k = size), with an optional particle type override
  Moves.prototype.pop = function (m, x, y, z, k, type, col) {
    const pal = m.pal; col = col || pal.main;
    this.flashSprite(x, y, z, pal.hot, 2 * k, 0.18, 0.7);
    this.burstP(type != null ? type : this.ptype(m.r.particle), x, y, z, 18 * k, 2, 6 * k, 0.6, 0.3 * k, 0.03, pal.hot, col, 3, 1.5);
    this.burstP(TOA.PT.spark, x, y, z, 10 * k, 4, 9 * k, 0.3, 0.2, 0, WHITE, col, 0, 2);
    this.fx.flash(x, y + 0.5, z + 1, col, 2.5 * k, 0.3);
  };
  // the colours of the rainbow (fixed: the rainbow beam, disco lights, fireworks)
  const RAINBOW = ['#ff3b3b', '#ff9a2b', '#ffe83b', '#3bff6b', '#3bb8ff', '#8a5bff'].map((h) => new THREE.Color(h));
  // a particle that lives one frame: a tinted "body" for things drawn from the particle atlas (hearts, stars, bubbles)
  Moves.prototype.dot = function (type, x, y, z, size, col, a, rot) { const p = this.pp(type, x, y, z, 0, 0, 0, 0.05, size, size, col); p.fadeIn = 0; p.a = a == null ? 1 : a; if (rot != null) p.rot = rot; this.fx.spawn(p); };
  // a flickering zig-zag bolt between two points (lightning, ricochets): z.set(a, b, jitter) every frame
  function Zig(bag, n, col, w) { this.segs = []; this.n = n; this.w = w; for (let i = 0; i < n; i++) this.segs.push([bag.glow(G.link, col, 0.85), bag.glow(G.link, WHITE, 0.95)]); this.pts = []; for (let i = 0; i <= n; i++) this.pts.push(new V3()); }
  Zig.prototype.set = function (a, b, jit, vis) {
    const p = this.pts, n = this.n;
    for (let i = 0; i <= n; i++) { const u = i / n; p[i].copy(a).lerp(b, u); if (i > 0 && i < n) { p[i].x += U.rr(-1, 1) * jit * 0.4; p[i].y += U.rr(-1, 1) * jit; p[i].z += U.rr(-1, 1) * jit * 0.7; } }
    for (let i = 0; i < n; i++) {
      const s = this.segs[i], A = p[i], B = p[i + 1];
      seg(s[0], A.x, A.y, A.z, B.x, B.y, B.z, this.w); seg(s[1], A.x, A.y, A.z, B.x, B.y, B.z, this.w * 0.35);
      s[0].material.opacity = vis == null ? 0.85 : vis * 0.85; s[1].material.opacity = vis == null ? 0.95 : vis;
    }
  };
  // a quick curved slash mark (a trail swept along an arc) centred at (x, y, z)
  Moves.prototype.slash = function (x, y, z, ang, len, col, w, dur, bend) {
    const fx = this.fx, tr = fx.trail(0, 0, 0, col, w || 0.12); if (!tr) return;
    let t = 0, st = false; dur = dur || 0.08; bend = bend == null ? 0.35 : bend;
    const ca = Math.cos(ang), sa = Math.sin(ang);
    fx.addActor({ update(dt) {
      t += dt; const u = Math.min(1, t / dur), s = (u - 0.5) * len, b = (1 - 4 * (u - 0.5) * (u - 0.5)) * bend * len;
      const px = x + ca * s - sa * b, py = y + sa * s + ca * b;
      if (!st) { tr.start(px, py, z, col, w || 0.12); st = true; } else if (u < 1) tr.push(px, py, z);
      tr.mat.uniforms.uOpacity.value = t < dur ? 1 : Math.max(0, 1 - (t - dur) * 5);
      return t < dur + 0.2;
    }, dispose() { fx.freeTrail(tr); } });
  };
  // a cluster of parallel slashes (claw marks)
  Moves.prototype.claws = function (x, y, z, ang, col, n, len) { for (let k = 0; k < (n || 3); k++) { const o = (k - ((n || 3) - 1) / 2) * 0.22; this.slash(x - Math.sin(ang) * o, y + Math.cos(ang) * o, z + 0.3, ang, len || 1.3, col, 0.07, 0.09, 0.15); } };
  // spin a fighter around (tornado kick, tail whip): adds `turns` of yaw over `dur`, then tidies the angle
  Moves.prototype.spinFighter = function (F, turns, dur, dir) {
    let t = 0; const total = turns * Math.PI * 2 * (dir || 1);
    this.run(dur + 0.05, (tt, dt) => { const u = Math.min(1, tt / dur); F.extraYaw = total * U.easeInOut(u); F.yaw = F.facing * (Math.PI / 2 - 0.32) + F.extraYaw; }, null, () => { F.extraYaw = 0; F.yaw = F.facing * (Math.PI / 2 - 0.32); });
  };
  // flip a fighter head over heels (somersaults, throws, piledrivers): pitch to `to` over `dur`, then back to 0 after `hold`
  Moves.prototype.flipFighter = function (F, to, dur, hold, back) {
    this.run(dur + (hold || 0) + (back || 0.15), (t) => { F.extraPitch = t < dur ? to * U.easeInOut(t / dur) : t < dur + (hold || 0) ? to : to * (1 - Math.min(1, (t - dur - (hold || 0)) / (back || 0.15))); }, null, () => { F.extraPitch = 0; });
  };

  // ------------------------------------------------------------------ melee specials
  FX('dragonfist', { icon: '\u{1F409}',
    // a dragon of light coils up the arm and lunges out of the fist
    release(m) {
      const C = this.F[m.cs], P = TOA.POSES, bag = this.bag(), pal = m.pal, n = 14;
      C.play([[0, P.chMelee], [0.12, P.punch], [0.5, P.punch]], { k: 30, hold: 0.15, name: 'strike' });
      const beads = []; for (let i = 0; i < n; i++) beads.push(bag.glow(G.sphere, i % 3 ? pal.main : pal.hot, 0.9));
      const head = bag.emoji('\u{1F409}', 1.2 * Math.min(1.6, m.scale), C.facing > 0), hh = bag.halo(pal.main, 2.2, 0.6);
      C.chestPos(_a); const sn = new Snake(n, _a.x, _a.y, _a.z);
      this.run(0.75, (t) => {
        const u = Math.min(1, t / 0.5);
        C.chestPos(_a); C.handPos(_b, false); this.tpos(m, _c);
        if (u < 0.55) { const k = u / 0.55, ang = k * Math.PI * 4; _d.copy(_a).lerp(_b, k); _d.y += Math.cos(ang) * 0.45 * (1 - k * 0.5); _d.z += Math.sin(ang) * 0.45 * (1 - k * 0.5); }
        else { const k = (u - 0.55) / 0.45; _d.copy(_b).lerp(_c, U.easeOutCubic(k)); _d.y += Math.sin(k * Math.PI * 2) * 0.3; }
        sn.lead(_d.x, _d.y, _d.z, 0.16);
        for (let i = 0; i < n; i++) { const p = sn.pts[i], k = 1 - i / n; beads[i].position.copy(p); beads[i].scale.setScalar((0.06 + k * 0.16) * Math.min(1.6, m.scale)); beads[i].material.opacity = t > 0.55 ? Math.max(0, 1 - (t - 0.55) * 5) : 0.9; }
        head.position.copy(_d); head.material.rotation = Math.sin(t * 20) * 0.15; head.material.opacity = t > 0.6 ? Math.max(0, 1 - (t - 0.6) * 7) : 1; hh.position.copy(_d);
        if (Math.random() < 0.8) this.pa(this.ptype(m.r.particle), _d.x, _d.y, _d.z, U.rr(-1, 1), U.rr(-0.5, 1), U.rr(-1, 1), 0.4, 0.3, 0.05, pal.hot, pal.main);
      }, bag);
    },
    impact(m, e) {
      if (e.result === 'evaded') return;
      const T = this.F[m.ts], pal = m.pal; this.tpos(m, _a);
      this.impactBurst(m, _a.x, _a.y, _a.z, 1.3);
      // the dragon's coil: three rings of fire spinning around the target
      for (let k = 0; k < 3; k++) this.later(k * 0.06, () => { for (let i = 0; i < this.fx.n(24); i++) { const a = (i / 24) * 6.283; this.pa(this.ptype(m.r.particle), T.base.x + Math.cos(a) * 0.9, T.base.y + 0.6 + k * 0.6, Math.sin(a) * 0.9, -Math.sin(a) * 3, 1.5, Math.cos(a) * 3, 0.6, 0.35, 0.05, pal.hot, pal.main, { swirl: 6, cx: T.base.x, cz: 0 }); } });
      this.say(m.ts, 'DRAGON FIST!', 'pow');
    },
  });

  FX('tornadokick', { icon: '\u{1F300}', dash: { lead: 0.35, arc: 1.2, pose: 'tuck' }, back: 550,
    // a whirling spin kick: the fighter spins in the air inside a ring of wind
    release(m) {
      const C = this.F[m.cs], P = TOA.POSES, bag = this.bag(), pal = m.pal;
      C.play([[0, P.kick], [0.12, P.kick], [0.2, P.tuck], [0.3, P.kick], [0.5, P.kick]], { k: 30, hold: 0.1, name: 'strike' });
      this.spinFighter(C, 2, 0.5, -C.facing);
      const r1 = bag.glow(G.torus, pal.main, 0.8), r2 = bag.glow(G.torus, pal.hot, 0.7), tr = bag.trail(pal.main, 0.4);
      this.run(0.6, (t) => {
        const p = C.group.position, out = t > 0.45 ? (t - 0.45) / 0.15 : 0;
        r1.position.set(p.x, p.y + 0.9, p.z); r1.rotation.set(Math.PI / 2, 0, t * 20); r1.scale.setScalar(1.3 + t); r1.material.opacity = 0.8 * (1 - out);
        r2.position.set(p.x, p.y + 1.6, p.z); r2.rotation.set(Math.PI / 2 + 0.2, 0, -t * 25); r2.scale.setScalar(1.0 + t * 0.6); r2.material.opacity = 0.7 * (1 - out);
        this.limb(C, 'foot', _a); tpush(tr, _a.x, _a.y, _a.z, pal.main, 0.4);
        for (let k = 0; k < 2; k++) { const a = Math.random() * 6.283; this.pa(TOA.PT.streak, p.x + Math.cos(a) * 1.2, p.y + U.rr(0.3, 2), p.z + Math.sin(a) * 1.2, -Math.sin(a) * 6, 0, Math.cos(a) * 6, 0.25, 0.7, 0.3, pal.hot, null, { swirl: 9, cx: p.x, cz: p.z, rot: 0 }); }
      }, bag);
    },
    impact(m, e) {
      if (e.result === 'evaded') return;
      const T = this.F[m.ts], pal = m.pal; this.tpos(m, _a); const ax = _a.x, ay = _a.y, az = _a.z;
      for (let k = 0; k < 3; k++) this.later(k * 0.09, () => { this.pop(m, ax, ay + (k - 1) * 0.35, az, 0.8); T.flash = 1; this.ctx.shake(0.15); });
      for (let i = 0; i < this.fx.n(30); i++) { const a = Math.random() * 6.283; this.pa(TOA.PT.dust, T.base.x + Math.cos(a) * 0.6, T.base.y + U.rr(0, 2), Math.sin(a) * 0.6, 0, U.rr(1, 3), 0, 0.8, 0.4, 0.9, pal.deep, null, { swirl: 8, cx: T.base.x, cz: 0, blend: 1 }); }
    },
  });

  FX('elbowdrop', { icon: '\u{1F4AA}', dash: { lead: 0.6, gap: 0.35, arc: 4.5, pose: 'tuck' },
    // a huge leap: a target marker appears under the foe, then the elbow comes down like a comet
    charge(m) {
      const T = this.F[m.ts], bag = this.bag(), pal = m.pal, mark = bag.glow(G.ringFlat, pal.main, 0.9), cross = bag.glow(G.planeFlat, pal.hot, 0.8); this.fx.glowMap(cross, this.fx.tex.circle);
      this.run(m.charge + 0.3, (t) => { const k = 0.8 + Math.sin(t * 16) * 0.1; mark.position.set(T.base.x, T.base.y + 0.04, 0); mark.scale.set(k * 1.5, 1, k * 1.5); cross.position.set(T.base.x, T.base.y + 0.05, 0); cross.rotation.y = t * 3; cross.scale.set(2.4, 1, 2.4); cross.material.opacity = 0.6; return !m.impacted && !m.cancelled; }, bag);
    },
    release(m) {
      const C = this.F[m.cs], P = TOA.POSES, bag = this.bag(), pal = m.pal, tr = bag.trail(pal.main, 0.6);
      C.play([[0, P.elbowDrop], [0.4, P.elbowDrop]], { k: 26, hold: 0.2, name: 'strike' });
      this.run(0.4, () => { this.limb(C, 'elbow', _a); tpush(tr, _a.x, _a.y, _a.z, pal.main, 0.6); this.pa(TOA.PT.flame, _a.x, _a.y, _a.z, U.rr(-1, 1), U.rr(1, 3), U.rr(-1, 1), 0.35, 0.5, 0.05, pal.hot, pal.main); }, bag);
    },
    impact(m, e) {
      const T = this.F[m.ts], pal = m.pal, bag = this.bag(), crack = bag.glow(G.planeFlat, pal.main, 1); this.fx.glowMap(crack, this.fx.tex.crack);
      this.run(1.2, (t) => { crack.position.set(T.base.x, T.base.y + 0.04, 0); const k = 4 * U.easeOutCubic(Math.min(1, t / 0.12)); crack.scale.set(k, 1, k); crack.material.opacity = 1 - t / 1.2; }, bag);
      this.ring(T.base.x, T.base.y + 0.05, 0, pal.main, 5.5, 0.6, true); this.ring(T.base.x, T.base.y + 0.05, 0, WHITE, 3.2, 0.4, true);
      this.burstP(TOA.PT.rock, T.base.x, T.base.y + 0.2, 0, 30, 3, 8, 1, 0.3, 0.2, pal.deep, null, 12, 0.3, 5);
      this.cloud(T.base.x, T.base.y + 0.3, 0, 14, _k.setRGB(0.7, 0.66, 0.6), 0.8, 2.2, 1.2, 1.2, 0.5);
      if (e.result !== 'evaded') { this.tpos(m, _a); this.impactBurst(m, _a.x, _a.y, _a.z, 1.2); this.say(m.ts, 'OOOF!', 'pow'); }
      this.ctx.shake(0.7);
    },
  });

  FX('knifehands', { icon: '\u{1F91A}', back: 650,
    // a blur of chops: crossing white slash arcs all over the target
    release(m) {
      const C = this.F[m.cs], P = TOA.POSES, pal = m.pal, keys = [];
      for (let i = 0; i < 7; i++) keys.push([i * 0.07, i % 2 ? P.weaponDown : P.slap]);
      keys.push([0.55, P.punch]); C.play(keys, { k: 40, hold: 0.1, name: 'strike' });
      for (let i = 0; i < 7; i++) this.later(0.04 + i * 0.07, () => { this.tpos(m, _a); this.slash(_a.x + U.rr(-0.2, 0.2), _a.y + U.rr(-0.5, 0.5), _a.z + 0.4, U.rr(0, Math.PI), 1.1, i % 2 ? pal.hot : WHITE, 0.09, 0.06, 0.2); if (m.result !== 'evaded') this.burstP(TOA.PT.spark, _a.x, _a.y, _a.z + 0.2, 6, 2, 5, 0.2, 0.2, 0, WHITE, pal.main, 0, 2); });
    },
    impact(m, e) {
      if (e.result === 'evaded') return;
      this.tpos(m, _a);
      this.slash(_a.x, _a.y, _a.z + 0.5, 0.8, 2, m.pal.hot, 0.14, 0.08, 0.1); this.slash(_a.x, _a.y, _a.z + 0.5, -0.8, 2, m.pal.hot, 0.14, 0.08, 0.1);
      this.pop(m, _a.x, _a.y, _a.z, 1); this.say(m.ts, 'CHOP CHOP!', 'pow');
    },
  });

  FX('bearhug', { icon: '\u{1F43B}', dash: { gap: 0.8 }, back: 700,
    // a bear's spirit wraps both arms around the foe and squeezes: rings tighten, the foe squashes
    release(m) {
      const C = this.F[m.cs], P = TOA.POSES; C.play([[0, P.grab], [0.15, P.hug], [0.8, P.hug]], { k: 22, hold: 0.2, name: 'strike' });
      const bag = this.bag(), bear = bag.emoji('\u{1F43B}', 3.2 * Math.min(1.4, m.scale), C.facing > 0), gl = bag.halo(m.pal.main, 4.5, 0.5);
      this.run(1.0, (t) => { C.chestPos(_a); bear.position.set(_a.x - C.facing * 0.4, _a.y + 0.6, _a.z - 0.8); bear.material.opacity = Math.min(1, t * 5) * (t > 0.7 ? (1 - t) / 0.3 : 0.75); gl.position.copy(bear.position); gl.material.opacity = bear.material.opacity * 0.5; }, bag);
    },
    impact(m, e) {
      const T = this.F[m.ts], pal = m.pal, bag = this.bag(), rings = [bag.glow(G.torusFat, pal.main, 0.9), bag.glow(G.torusFat, pal.hot, 0.9), bag.glow(G.torusFat, pal.main, 0.9)];
      const hit = e.result !== 'evaded';
      this.run(0.9, (t) => {
        for (let k = 0; k < 3; k++) { const sq = hit ? 1 - 0.55 * U.easeOutBack(Math.min(1, (t - k * 0.08) / 0.25)) : 1.2; rings[k].position.set(T.base.x, T.base.y + 0.9 + k * 0.45, 0); rings[k].rotation.x = Math.PI / 2; rings[k].scale.set(Math.max(0.3, sq * 1.1), Math.max(0.3, sq * 1.1), 0.4); rings[k].material.opacity = t > 0.7 ? (0.9 - t) / 0.2 : 0.9; }
        if (hit && t < 0.6 && Math.random() < 0.6) this.pa(TOA.PT.star, T.base.x + U.rr(-0.5, 0.5), T.base.y + U.rr(0.8, 2), U.rr(-0.5, 0.5), U.rr(-3, 3), U.rr(1, 4), U.rr(-2, 2), 0.5, 0.3, 0.05, pal.hot, pal.main, { grav: 6 });
      }, bag);
      if (hit) { this.say(m.ts, 'SQUEEZE!', 'pow'); this.tpos(m, _a); this.pop(m, _a.x, _a.y, _a.z, 0.9, TOA.PT.heart); }
    },
  });

  FX('judoflip', { icon: '\u{1F94B}', dash: { gap: 0.9 }, back: 750,
    // grab and throw the foe head over heels; a white arc shows the throw, a slam ring the landing
    release(m) { const C = this.F[m.cs], P = TOA.POSES; C.play([[0, P.grab], [0.15, P.grab], [0.35, P.throw], [0.7, P.throw]], { k: 24, hold: 0.2, name: 'strike' }); },
    impact(m, e) {
      const T = this.F[m.ts], C = this.F[m.cs], pal = m.pal;
      if (e.result === 'evaded') return;
      const hit = e.result === 'hit' || e.result === 'reduced' || e.result === 'graze';
      const bag = this.bag(), tr = bag.trail(pal.hot, 0.25);
      if (hit) { this.flipFighter(T, -C.facing * T.facing * Math.PI * 2, 0.5, 0, 0.01); T.moveTo(T.off.x, 2.2, 0, 0.25, 0, U.easeOutCubic, () => T.moveTo(0, 0, 0, 0.25, 0, U.easeInQuad)); }
      const x0 = T.base.x;
      this.run(0.6, (t) => { const u = Math.min(1, t / 0.5); const a = Math.PI * u; tpush(tr, x0 - C.facing * Math.cos(a) * 1.2, T.base.y + 1.2 + Math.sin(a) * 1.6, 0.4, pal.hot, 0.25); }, bag);
      this.later(0.5, () => { this.ring(T.base.x, T.base.y + 0.05, 0, pal.main, 4, 0.5, true); this.burstP(TOA.PT.dust, T.base.x, T.base.y + 0.1, 0, 26, 2, 6, 0.8, 0.5, 1.1, _k.setRGB(0.8, 0.78, 0.72), null, 0, 2, 0.5, true); this.ctx.shake(0.5); if (hit) this.say(m.ts, 'IPPON!', 'pow'); });
    },
  });

  FX('tailwhip', { icon: '\u{1F98E}', dash: { gap: 1.6 },
    // the fighter spins and a long glowing tail sweeps round in a wide arc
    release(m) {
      const C = this.F[m.cs], P = TOA.POSES, bag = this.bag(), pal = m.pal, n = 12, segs = [];
      C.play([[0, P.side], [0.4, P.side]], { k: 24, hold: 0.15, name: 'strike' });
      this.spinFighter(C, 1, 0.42, C.facing);
      for (let i = 0; i < n; i++) segs.push(bag.solid(G.sphere, _k.copy(pal.deep).lerp(pal.main, i / n), { emissive: pal.main, ei: 0.5, rough: 0.5 }));
      const tip = bag.halo(pal.hot, 1.2, 0.9), tr = bag.trail(pal.main, 0.5);
      this.run(0.6, (t) => {
        const u = Math.min(1, t / 0.42), p = C.group.position, sweep = -Math.PI * 0.9 + u * Math.PI * 1.3, grow = Math.min(1, t * 8) * (t > 0.5 ? Math.max(0, 1 - (t - 0.5) * 10) : 1);
        for (let i = 0; i < n; i++) { const k = (i + 1) / n, a = sweep - k * 0.5 * (1 - u), L = k * 2.4 * Math.min(1.5, m.scale) * grow; segs[i].position.set(p.x + Math.cos(a) * C.facing * L, p.y + 0.9 + Math.sin(k * 3) * 0.1, p.z + Math.sin(a) * L); segs[i].scale.setScalar((0.2 - k * 0.12) * Math.min(1.5, m.scale) * grow + 0.001); }
        tip.position.copy(segs[n - 1].position); tpush(tr, tip.position.x, tip.position.y, tip.position.z, pal.main, 0.5);
      }, bag);
    },
    impact(m, e) {
      if (e.result === 'evaded') return;
      const T = this.F[m.ts]; this.tpos(m, _a);
      this.pop(m, _a.x, _a.y - 0.5, _a.z, 1.1); this.slash(_a.x, _a.y - 0.4, _a.z + 0.4, 0.1, 2.4, m.pal.hot, 0.18, 0.1, 0.3);
      this.burstP(TOA.PT.dust, T.base.x, T.base.y + 0.2, 0, 20, 2, 6, 0.7, 0.5, 1, m.pal.deep, null, 0, 2, 0.3, true); this.say(m.ts, 'WHAP!', 'pow');
    },
  });

  FX('drillpunch', { icon: '\u{1F529}',
    // a spinning drill cone grows over the fist and bores in, throwing sparks in a spiral
    charge(m) {
      const C = this.F[m.cs], bag = this.bag(), pal = m.pal;
      const drill = bag.solid(G.coneUp, _k.copy(pal.main).lerp(_k2.setRGB(0.7, 0.72, 0.78), 0.5), { metal: 0.9, rough: 0.25, emissive: pal.main, ei: 0.35 });
      drill.material.flatShading = true; drill.material.needsUpdate = true;
      const L = 0.9 * Math.min(1.6, m.scale);
      this.run(m.charge + 0.6, (t, dt) => {
        const grow = Math.min(1, t / Math.max(0.1, m.charge * 0.7)), out = m.impacted ? Math.min(1, (m.outT = (m.outT || 0) + dt) * 4) : 0;
        C.handPos(_a, false); this.F[m.ts].chestPos(_b); _b.sub(_a).normalize();
        drill.position.copy(_a).addScaledVector(_b, -0.05); drill.quaternion.setFromUnitVectors(_up, _b); drill.rotateY(t * 40);
        drill.scale.set(0.22 * grow * (1 - out) + 0.001, L * grow * (1 - out) + 0.001, 0.22 * grow * (1 - out) + 0.001);
        if (m.phase !== 'charge' && Math.random() < 0.9) { _c.copy(_a).addScaledVector(_b, L * 0.8); const a = t * 40; this.pa(TOA.PT.spark, _c.x, _c.y, _c.z, Math.cos(a) * 3, Math.sin(a) * 3, U.rr(-2, 2), 0.25, 0.2, 0, WHITE, pal.main, { grav: 5 }); }
        return !m.cancelled && (!m.impacted || out < 1);
      }, bag, () => { drill.material.flatShading = false; drill.material.needsUpdate = true; });
    },
    release(m) { const C = this.F[m.cs], P = TOA.POSES; C.play([[0, P.punch], [0.5, P.punch]], { k: 30, hold: 0.2, name: 'strike' }); },
    impact(m, e) {
      if (e.result === 'evaded') return;
      const T = this.F[m.ts], C = this.F[m.cs], pal = m.pal; this.tpos(m, _a); const ax = _a.x, ay = _a.y;
      this.run(0.45, (t) => { for (let k = 0; k < 3; k++) { const a = t * 30 + k * 2.1; this.pa(TOA.PT.spark, ax, ay + Math.cos(a) * 0.3, Math.sin(a) * 0.3, -C.facing * U.rr(1, 4), Math.cos(a) * 4, Math.sin(a) * 4, 0.35, 0.22, 0, WHITE, pal.main, { grav: 6 }); } T.flash = 0.6; });
      for (let k = 0; k < 3; k++) this.later(k * 0.1, () => this.ring(ax + C.facing * k * 0.4, ay, 0.2, pal.main, 1.4 + k * 0.4, 0.3, false));
      this.burstP(TOA.PT.shard, ax, ay, 0.2, 16, 3, 7, 0.6, 0.2, 0.05, pal.hot, pal.main, 8, 0.5); this.say(m.ts, 'BRRRR!', 'pow');
    },
  });

  FX('piledriver', { icon: '\u{1F93C}', dash: { gap: 0.7 }, back: 900,
    // grab, jump sky-high, turn the foe upside down and drive them into the floor
    release(m) { const C = this.F[m.cs], P = TOA.POSES; C.play([[0, P.grab], [0.2, P.hug], [0.6, P.tuck], [0.8, P.ground]], { k: 20, hold: 0.2, name: 'strike' }); },
    impact(m, e) {
      const T = this.F[m.ts], C = this.F[m.cs], pal = m.pal;
      if (e.result === 'evaded') return;
      const hit = e.result !== 'blocked' && e.result !== 'reflected';
      if (hit) { this.flipFighter(T, Math.PI, 0.25, 0.3, 0.2); T.moveTo(T.off.x, 1.5, 0, 0.3, 0, U.easeOutCubic, () => T.moveTo(T.off.x, 0, 0, 0.18, 0, U.easeInQuad)); C.moveTo(C.off.x, 1.9, 0, 0.3, 0, U.easeOutCubic, () => C.moveTo(C.off.x, 0.3, 0, 0.18, 0, U.easeInQuad)); }
      this.later(0.5, () => {
        this.ring(T.base.x, T.base.y + 0.05, 0, pal.main, 6, 0.6, true); this.ring(T.base.x, T.base.y + 0.05, 0, WHITE, 3.5, 0.4, true);
        this.burstP(TOA.PT.rock, T.base.x, T.base.y + 0.2, 0, 34, 3, 9, 1.1, 0.32, 0.2, pal.deep, null, 12, 0.3, 6);
        this.cloud(T.base.x, T.base.y + 0.3, 0, 16, _k.setRGB(0.72, 0.68, 0.62), 0.9, 2.4, 1.3, 1.3, 0.6);
        this.pop(m, T.base.x, T.base.y + 0.6, 0.2, 1.4); this.ctx.shake(0.9); this.ctx.hitStop(0.1);
        if (hit) this.say(m.ts, 'PILEDRIVER!', 'pow');
      });
    },
  });

  FX('hundredslap', { icon: '\u{1F44B}', back: 800,
    // a hundred hands: open-palm slaps pop up all around the foe's face
    release(m) {
      const C = this.F[m.cs], P = TOA.POSES, keys = []; for (let i = 0; i < 10; i++) keys.push([i * 0.065, i % 2 ? P.jab : P.slap]); C.play(keys, { k: 40, hold: 0.1, name: 'strike' });
      const bag = this.bag(), T = this.F[m.ts], hands = [];
      for (let i = 0; i < 9; i++) hands.push({ s: bag.emoji('\u{1F44B}', 0.8, C.facing > 0), t0: 0.05 + i * 0.07, a: U.rr(0, 6.28), r: U.rr(0.3, 0.75), rot: U.rr(-0.6, 0.6) });
      this.run(1.0, (t) => {
        T.headPos(_a);
        for (const h of hands) { const k = t - h.t0, vis = k > 0 && k < 0.22; h.s.visible = vis; if (!vis) continue; const sc = 0.5 + U.easeOutBack(Math.min(1, k / 0.06)) * 0.7; h.s.position.set(_a.x - C.facing * 0.3 + Math.cos(h.a) * h.r * 0.5, _a.y + Math.sin(h.a) * h.r - 0.2, _a.z + 0.4 + Math.cos(h.a) * 0.3); h.s.scale.set(sc, sc, 1); h.s.material.rotation = h.rot; h.s.material.opacity = 1 - Math.max(0, k - 0.12) / 0.1; }
      }, bag);
      for (let i = 0; i < 9; i++) this.later(0.06 + i * 0.07, () => { if (m.result === 'evaded') return; T.headPos(_a); this.flashSprite(_a.x, _a.y - 0.2, _a.z + 0.3, m.pal.hot, 1.4, 0.1); T.flash = 1; if (i % 3 === 0) this.say(m.ts, 'SLAP!', 'pow', i * 0.08); });
    },
    impact(m, e) { if (e.result === 'evaded') return; this.tpos(m, _a); this.pop(m, _a.x, _a.y + 0.3, _a.z, 0.9, TOA.PT.star); },
  });

  FX('lightningjab', { icon: '⚡', dash: { lead: 0.1, arc: 0, gap: 1.0, pose: 'jab',
    // a flash-step: a bolt crackles along the floor from where the fighter was to where they appear
    go(m, dur) { const C = this.F[m.cs], bag = this.bag(), z = new Zig(bag, 7, m.pal.main, 0.07), a = new V3(), b = new V3(); C.chestPos(a); const gh = C.getGhosts()[0]; gh.on = true; gh.dx = 0; gh.dz = 0; const gx = C.group.position.x;
      this.run(0.45, (t) => { C.chestPos(b); z.set(a, b, 0.35, Math.max(0, 1 - t / 0.45) * (Math.random() < 0.7 ? 1 : 0.3)); gh.dx = gx - C.group.position.x; return true; }, bag, () => { gh.on = false; }); } },
    release(m) {
      const C = this.F[m.cs], P = TOA.POSES, bag = this.bag(), sp = bag.glow(G.link, m.pal.hot, 1);
      C.play([[0, P.jab], [0.3, P.jab]], { k: 40, hold: 0.1, name: 'strike' });
      this.run(0.15, (t) => { C.handPos(_a, true); this.tpos(m, _b); seg(sp, _a.x, _a.y, _a.z, _b.x, _b.y, _b.z, 0.05 * (1 - t / 0.15)); }, bag);
    },
    impact(m, e) {
      if (e.result === 'evaded') return;
      const T = this.F[m.ts], bag = this.bag(), arcs = [new Zig(bag, 4, m.pal.main, 0.04), new Zig(bag, 4, m.pal.main, 0.04), new Zig(bag, 4, m.pal.main, 0.04), new Zig(bag, 4, m.pal.alt, 0.04)];
      this.tpos(m, _a); const c = _a.clone(), tips = arcs.map((_, i) => new V3(c.x + Math.cos(i * 1.6) * 1.3, c.y + Math.sin(i * 1.6) * 1.3, 0.5));
      this.run(0.4, (t) => { for (let i = 0; i < arcs.length; i++) arcs[i].set(c, tips[i], 0.25, Math.random() < 0.6 ? 1 - t / 0.4 : 0.1); }, bag);
      this.pop(m, c.x, c.y, c.z, 1.1, TOA.PT.spark); this.ctx.flash(0.08, m.pal.hot); this.say(m.ts, 'ZAP!', 'pow');
    },
  });

  FX('rocketknee', { icon: '\u{1F680}', chPose: 'chCharge', dash: { lead: 0.45, arc: 0.4, gap: 0.9, pose: 'knee',
    // jet flames roar out of the foot while the fighter rockets in knee-first
    go(m, dur) { const C = this.F[m.cs], pal = m.pal, bag = this.bag(), tr = bag.trail(pal.main, 0.25);
      this.run(dur + 0.25, () => { this.limb(C, 'foot', _a); tpush(tr, _a.x, _a.y, _a.z, pal.main, 0.25);
        for (let k = 0; k < 3; k++) this.pa(TOA.PT.flame, _a.x, _a.y, _a.z, -C.facing * U.rr(4, 8), U.rr(-1, 1), U.rr(-1, 1), 0.3, 0.6, 0.1, _k.setRGB(1, 0.9, 0.5), pal.main, { rot: Math.atan2(0, -C.facing) });
        if (Math.random() < 0.5) this.pa(TOA.PT.smoke, _a.x, _a.y, _a.z, -C.facing * 2, 0.5, 0, 0.9, 0.4, 1.4, _k.setRGB(0.5, 0.5, 0.55), null, { blend: 1, a: 0.6 }); }, bag); } },
    release(m) { const C = this.F[m.cs], P = TOA.POSES; C.play([[0, P.knee], [0.4, P.knee]], { k: 30, hold: 0.15, name: 'strike' }); },
    impact(m, e) {
      if (e.result === 'evaded') return;
      this.tpos(m, _a); this.fireball(m, _a.x, _a.y - 0.3, _a.z + 0.2, 0.7, false); this.say(m.ts, 'KNEE!', 'pow');
    },
  });

  FX('cartwheelkick', { icon: '\u{1F938}', dash: { lead: 0.42, arc: 1.6, gap: 1.1, pose: 'xspread',
    // a flip across the gap, leaving a ring of stars, ending in a crescent kick
    go(m, dur) { const C = this.F[m.cs], pal = m.pal, bag = this.bag(), tr = bag.trail(pal.main, 0.3); this.flipFighter(C, -Math.PI * 2, dur, 0, 0.01);
      this.run(dur + 0.2, () => { this.limb(C, 'foot', _a); tpush(tr, _a.x, _a.y, _a.z, pal.main, 0.3); if (Math.random() < 0.6) this.pa(TOA.PT.star, _a.x, _a.y, _a.z, 0, 0.5, 0, 0.7, 0.3, 0.05, pal.hot, pal.main); }, bag); } },
    release(m) { const C = this.F[m.cs], P = TOA.POSES; C.play([[0, P.kick], [0.4, P.kick]], { k: 30, hold: 0.15, name: 'strike' }); },
    impact(m, e) {
      if (e.result === 'evaded') return;
      this.tpos(m, _a); this.slash(_a.x, _a.y, _a.z + 0.4, Math.PI / 2, 2.2, m.pal.hot, 0.16, 0.1, 0.45);
      this.pop(m, _a.x, _a.y, _a.z, 1, TOA.PT.star);
    },
  });

  FX('wolfclaw', { icon: '\u{1F43A}', back: 750,
    // a wolf spirit howls behind the fighter; three sets of claw marks rake the foe
    release(m) {
      const C = this.F[m.cs], P = TOA.POSES, pal = m.pal; C.play([[0, P.clawUp], [0.08, P.clawDown], [0.2, P.clawUp], [0.28, P.clawDown], [0.4, P.clawUp], [0.48, P.clawDown], [0.7, P.clawDown]], { k: 36, hold: 0.1, name: 'strike' });
      const bag = this.bag(), wolf = bag.emoji('\u{1F43A}', 2.6, C.facing > 0), gl = bag.halo(pal.main, 4, 0.5);
      this.run(0.9, (t) => { C.headPos(_a); wolf.position.set(_a.x - C.facing * 0.6, _a.y + 0.8, _a.z - 1); wolf.material.opacity = Math.min(0.85, t * 4) * (t > 0.6 ? (0.9 - t) / 0.3 : 1); gl.position.copy(wolf.position); }, bag);
      for (let k = 0; k < 3; k++) this.later(0.06 + k * 0.2, () => { this.tpos(m, _a); this.claws(_a.x, _a.y + 0.1, _a.z, k % 2 ? -0.9 : 0.9, k === 2 ? pal.hot : pal.main, 3, 1.4); if (m.result !== 'evaded') { this.burstP(TOA.PT.spark, _a.x, _a.y, _a.z + 0.3, 10, 2, 6, 0.3, 0.22, 0, WHITE, pal.main, 2, 2); this.F[m.ts].flash = 1; } });
      this.say(m.cs, 'AWOOO!', 'pow');
    },
    impact(m, e) { if (e.result === 'evaded') return; this.tpos(m, _a); this.pop(m, _a.x, _a.y, _a.z, 1); },
  });

  FX('vampirebite', { icon: '\u{1F987}', chPose: 'clawUp', back: 600,
    // a cloud of bats swirls out; two fangs sink in and red droplets flow back
    release(m) {
      const C = this.F[m.cs], P = TOA.POSES, pal = m.pal, bag = this.bag(), bats = [];
      C.play([[0, P.bite], [0.4, P.bite]], { k: 30, hold: 0.15, name: 'strike' });
      for (let i = 0; i < 6; i++) bats.push({ s: bag.emoji('\u{1F987}', 0.7, C.facing > 0), a: i * 1.05, h: U.rr(0.8, 2.2) });
      this.run(0.9, (t) => { const T = this.F[m.ts]; for (const b of bats) { b.a += 0.15; const k = Math.min(1, t / 0.6); const cx = C.group.position.x + (T.base.x - C.group.position.x) * k; b.s.position.set(cx + Math.cos(b.a) * 1.2, T.base.y + b.h + Math.sin(b.a * 2) * 0.2, Math.sin(b.a) * 1.0); b.s.material.opacity = t > 0.75 ? (0.9 - t) / 0.15 : 1; } }, bag);
      this.cloud(C.group.position.x, C.group.position.y + 1.4, 0, 8, _k.copy(pal.deep).multiplyScalar(0.6), 0.6, 1.6, 0.8, 0.6);
    },
    impact(m, e) {
      if (e.result === 'evaded') return;
      const T = this.F[m.ts], pal = m.pal, bag = this.bag(); T.headPos(_a); const x = _a.x - T.facing * 0.05, y = _a.y - 0.35;
      const f1 = bag.glow(G.cone, WHITE, 1), f2 = bag.glow(G.cone, WHITE, 1);
      this.run(0.5, (t) => { const k = Math.min(1, t / 0.08), o = 1 - Math.max(0, t - 0.3) / 0.2; f1.position.set(x, y + 0.25 - k * 0.15, 0.4); f2.position.set(x + 0.18, y + 0.25 - k * 0.15, 0.4); f1.rotation.x = f2.rotation.x = Math.PI; f1.scale.set(0.05, 0.2, 0.05); f2.scale.set(0.05, 0.2, 0.05); f1.material.opacity = f2.material.opacity = o; }, bag);
      this.burstP(TOA.PT.droplet, x, y, 0.3, 20, 1, 4, 0.6, 0.18, 0.05, _k.setRGB(1, 0.1, 0.2), _k2.setRGB(0.5, 0, 0.05), 8, 0.5, 1);
      this.say(m.ts, 'CHOMP!', 'pow');
    },
  });

  // ------------------------------------------------------------------ projectile specials
  FX('spiritbomb', { icon: '\u{1F315}', chPose: 'chSky',
    // a giant ball of energy grows over the raised hands while light streams in from everywhere, then sinks slowly onto the foe
    charge(m) {
      const C = this.F[m.cs], pal = m.pal, bag = this.bag(), ball = bag.glow(G.sphere, pal.main, 0.85), core = bag.glow(G.sphere, WHITE, 0.9), halo = bag.halo(pal.main, 3, 0.7);
      const R = 0.9 + Math.min(1.2, m.scale * 0.45), pos = new V3(), from = new V3(); let rel = -1;
      this.run(m.charge + 3, (t, dt) => {
        const T = this.F[m.ts];
        if (m.phase === 'charge') { C.headPos(pos); pos.y += 0.25 + R * 0.8; pos.x -= C.facing * 0.3; }
        else if (!m.impacted) { if (rel < 0) { rel = t; from.copy(pos); } const u = Math.min(1, (t - rel) / Math.max(0.2, m.travel)); this.tpos(m, _b); pos.copy(from).lerp(_b, U.easeInOut(u)); pos.y += Math.sin(u * Math.PI) * 0.5; }
        const g = Math.min(1, t / Math.max(0.2, m.charge)), r = R * (0.15 + 0.85 * g) * (1 + Math.sin(t * 9) * 0.03);
        ball.position.copy(pos); ball.scale.setScalar(r); core.position.copy(pos); core.scale.setScalar(r * 0.55); halo.position.copy(pos); halo.scale.set(r * 4, r * 4, 1);
        if (m.phase === 'charge') for (let k = 0; k < 3; k++) { const a = Math.random() * 6.283, b = Math.random() * 1.4, d = U.rr(5, 9); this.pa(Math.random() < 0.5 ? TOA.PT.spark : TOA.PT.star, pos.x + Math.cos(a) * Math.cos(b) * d, pos.y + Math.sin(b) * d - 1, pos.z + Math.sin(a) * Math.cos(b) * d * 0.5, 0, 0, 0, 1.2, 0.25, 0.1, pal.hot, pal.main, { att: 30, cx: pos.x, cy: pos.y, cz: pos.z }); }
        return !m.impacted && !m.cancelled;
      }, bag);
    },
    release(m) { const C = this.F[m.cs], P = TOA.POSES; C.play([[0, P.chSky], [0.15, P.throw], [0.6, P.throw]], { k: 16, hold: 0.3, name: 'strike' }); },
    impact(m, e) {
      const T = this.F[m.ts], pal = m.pal; this.tpos(m, _a); if (e.result === 'evaded') { _a.x += this.F[m.cs].facing * 1.5; _a.y = T.base.y + 0.5; }
      const s = 1.4 + Math.min(1.2, m.scale * 0.4);
      this.sphereBlast(_a.x, _a.y, _a.z, pal.main, 3.2 * s, 0.6); this.sphereBlast(_a.x, _a.y, _a.z, WHITE, 1.6 * s, 0.4);
      this.ring(T.base.x, T.base.y + 0.05, 0, pal.main, 6 * s, 0.8, true); this.ring(_a.x, _a.y, _a.z, pal.hot, 4 * s, 0.5, false);
      this.burstP(TOA.PT.star, _a.x, _a.y, _a.z, 60, 3, 10, 1.1, 0.35, 0.03, pal.hot, pal.main, 1, 1.5);
      this.ctx.flash(0.25, pal.hot); this.ctx.shake(0.8); this.fx.flash(_a.x, _a.y + 1, 1.5, pal.main, 8, 0.8);
    },
  });

  FX('chainlightning', { icon: '\u{1F517}',
    // the bolt hops from floating node to node across the gap, each hop a fresh crackling arc
    release(m) {
      const C = this.F[m.cs], T = this.F[m.ts], P = TOA.POSES, pal = m.pal, bag = this.bag();
      C.play([[0, P.beam], [0.5, P.beam]], { k: 26, hold: 0.3, name: 'strike' });
      const nN = 4, nodes = [], zigs = [], hops = nN + 1, dur = Math.max(0.2, m.travel);
      this.hands(C, _a); this.tpos(m, _b);
      const pts = [_a.clone()];
      for (let i = 0; i < nN; i++) { const p = _a.clone().lerp(_b, (i + 1) / (nN + 1)); p.y += (i % 2 ? -0.9 : 1.1) * U.rr(0.7, 1.2); p.z += U.rr(-1.2, 1.2); pts.push(p); nodes.push({ g: bag.glow(G.sphere, pal.hot, 1), h: bag.halo(pal.main, 1.5, 0.8) }); }
      pts.push(_b.clone());
      for (let i = 0; i < hops; i++) zigs.push(new Zig(bag, 5, pal.alt, 0.06));
      this.run(dur + 0.6, (t) => {
        this.tpos(m, pts[hops]); if (m.result === 'evaded') this.missed(m, pts[hops]);
        for (let i = 0; i < hops; i++) { const on = t > (i / hops) * dur; const fade = Math.max(0, 1 - Math.max(0, t - dur) / 0.5); zigs[i].set(pts[i], pts[i + 1], on ? 0.22 : 0, on ? (Math.random() < 0.75 ? fade : 0.15) : 0); }
        for (let i = 0; i < nN; i++) { const n = nodes[i], lit = t > ((i + 1) / hops) * dur; n.g.position.copy(pts[i + 1]); n.g.scale.setScalar(lit ? 0.18 + Math.random() * 0.06 : 0.1); n.h.position.copy(pts[i + 1]); n.h.material.opacity = lit ? 0.9 * Math.max(0, 1 - Math.max(0, t - dur) / 0.5) : 0.3; }
        if (Math.random() < 0.6) { const i = 1 + Math.floor(Math.random() * nN); this.pa(TOA.PT.spark, pts[i].x, pts[i].y, pts[i].z, U.rr(-3, 3), U.rr(-3, 3), U.rr(-3, 3), 0.25, 0.2, 0, WHITE, pal.main); }
      }, bag);
      this.ctx.flash(0.06, pal.hot);
    },
    impact(m, e) {
      if (e.result === 'evaded') return;
      const T = this.F[m.ts], pal = m.pal, bag = this.bag(), arcs = []; for (let i = 0; i < 3; i++) arcs.push(new Zig(bag, 4, pal.main, 0.04));
      this.tpos(m, _a); const c = _a.clone(), o = new V3();
      this.run(0.5, (t) => { for (let i = 0; i < 3; i++) { const a = t * 12 + i * 2.1; o.set(T.base.x + Math.cos(a) * 0.7, T.base.y + 0.3 + i * 0.8, Math.sin(a) * 0.7); arcs[i].set(c, o, 0.2, Math.random() < 0.7 ? 1 - t / 0.5 : 0.1); } }, bag);
      this.pop(m, c.x, c.y, c.z, 1, TOA.PT.spark);
    },
  });

  FX('bouncingball', { icon: '\u{1F534}',
    // a rubbery ball boings along the floor in big hops, squashing at every bounce
    release(m) {
      const C = this.F[m.cs], T = this.F[m.ts], P = TOA.POSES, pal = m.pal, n = U.clamp(m.r.count | 0, 1, 3);
      C.play([[0, P.chThrow], [0.1, P.throw], [0.4, P.throw]], { k: 28, hold: 0.2, name: 'strike' });
      const floorY = Math.min(C.base.y, T.base.y) + 0.3, R = 0.32 * Math.min(2, m.scale), hops = 3;
      this.volley(m, { n, gap: 0.15, dur: Math.max(0.5, m.travel + 0.25),
        from: (i, o) => C.handPos(o, false),
        to: (i, o) => { this.tpos(m, o); o.z += (i - (n - 1) / 2) * 0.6; },
        path: () => (a, b, u, o) => { o.copy(a).lerp(b, u); const g = floorY + R, k = u * hops, j = Math.min(hops - 1, Math.floor(k)), f = k - j, y0 = j === 0 ? a.y : g, y1 = j === hops - 1 ? b.y : g; o.y = y0 + (y1 - y0) * f + Math.sin(f * Math.PI) * 1.6 * (j === 0 ? 0.4 : 1 - u * 0.3); return o; },
        make: (bag) => ({ b: bag.glow(G.sphere, pal.main, 1), w: bag.glow(G.sphere, WHITE, 0.8), h: bag.halo(pal.main, 1.4, 0.5), lastF: 0 }),
        pose: (o, p, d, t, u) => { const k = u * hops, f = k - Math.min(hops - 1, Math.floor(k)), sq = (f < 0.06 && u > 0.2) || (f > 0.94 && u < 0.6) ? 0.6 : 1; o.b.position.copy(p); o.b.scale.set(R / Math.sqrt(sq), R * sq, R / Math.sqrt(sq)); o.w.position.set(p.x - 0.08, p.y + R * 0.4, p.z + R * 0.6); o.w.scale.setScalar(R * 0.25); o.h.position.copy(p);
          if (u > 0.05 && f < o.lastF && u < 0.95) { this.ring(p.x, floorY + 0.02, p.z, pal.main, 1.2, 0.3, true); this.burstP(TOA.PT.dust, p.x, floorY + 0.05, p.z, 8, 1, 3, 0.5, 0.3, 0.7, pal.deep, null, 0, 2, 0.2, true); } o.lastF = f; },
        land: (i, p) => { this.pop(m, p.x, p.y, p.z, 0.6); },
      });
    },
    impact(m, e) { if (e.result === 'evaded') return; this.tpos(m, _a); this.pop(m, _a.x, _a.y, _a.z, 1); this.say(m.ts, 'BOING!', 'pow'); },
  });

  FX('boomerangstorm', { icon: '\u{1FA83}',
    // five boomerangs sweep out in wide loops from every side, meet at the foe, then curve back home
    release(m) {
      const C = this.F[m.cs], P = TOA.POSES, pal = m.pal, n = 5;
      C.play([[0, P.chThrow], [0.1, P.throw], [0.5, P.throw]], { k: 28, hold: 0.2, name: 'strike' });
      const back = (p) => { const bag = this.bag(), b = bag.glow(G.torusFat, pal.hot, 0.9), tr = bag.trail(pal.main, 0.12), a = p.clone(), side = Math.random() < 0.5 ? 1 : -1;
        this.run(0.55, (t) => { const u = Math.min(1, t / 0.5); C.handPos(_b, false); _c.copy(a).lerp(_b, u); _c.z += Math.sin(u * Math.PI) * 1.6 * side; _c.y += Math.sin(u * Math.PI) * 0.8; b.position.copy(_c); b.rotation.set(Math.PI / 2 + 0.4, 0, t * 30); b.scale.setScalar(0.3); tpush(tr, _c.x, _c.y, _c.z, pal.main, 0.12); }, bag); };
      this.volley(m, { n, gap: 0.04, dur: Math.max(0.35, m.travel),
        from: (i, o) => C.handPos(o, false),
        to: (i, o) => { this.tpos(m, o); o.y += (i - 2) * 0.15; },
        path: (i) => PATH.boomer(2.2 + (i % 3) * 0.6, i % 2 ? 1 : -1),
        trail: [pal.main, 0.14],
        make: (bag) => ({ b: bag.glow(G.torusFat, pal.hot, 0.95), w: bag.halo(pal.main, 1, 0.6) }),
        pose: (o, p, d, t) => { o.b.position.copy(p); o.b.rotation.set(Math.PI / 2 + 0.4, 0, t * 30); o.b.scale.setScalar(0.32 * Math.min(1.6, m.scale)); o.w.position.copy(p); },
        land: (i, p) => { this.burstP(TOA.PT.spark, p.x, p.y, p.z, 8, 2, 5, 0.3, 0.2, 0, WHITE, pal.main); back(p); },
      });
    },
    impact(m, e) { if (e.result === 'evaded') return; this.tpos(m, _a); this.pop(m, _a.x, _a.y, _a.z, 1.1); },
  });

  FX('hominghearts', { icon: '\u{1F498}',
    // hearts weave through the air on curving homing paths, leaving little heart trails
    release(m) {
      const C = this.F[m.cs], P = TOA.POSES, pal = m.pal, n = Math.max(6, U.clamp(m.r.count | 0, 1, 10));
      C.play([[0, P.chBeam], [0.1, P.summon], [0.5, P.summon]], { k: 22, hold: 0.3, name: 'strike' });
      this.volley(m, { n, gap: 0.05, dur: (i) => Math.max(0.35, m.travel) + i * 0.02,
        from: (i, o) => { C.handPos(o, false); o.y += U.rr(-0.3, 0.3); },
        to: (i, o) => { this.tpos(m, o); o.y += U.rr(-0.3, 0.4); o.z += U.rr(-0.3, 0.3); },
        path: (i) => PATH.sine(1.0 + (i % 3) * 0.4, 1, i * 1.1),
        emit: (p, d, i, dt, u) => { this.dot(TOA.PT.heart, p.x, p.y, p.z, 0.75 * Math.min(1.6, m.scale), i % 2 ? pal.main : pal.hot, 1, 0); if (Math.random() < 0.5) this.pa(TOA.PT.heart, p.x, p.y, p.z, 0, 0.6, 0, 0.5, 0.25, 0.05, pal.hot, pal.main, { rot: 0 }); },
        land: (i, p) => { this.burstP(TOA.PT.heart, p.x, p.y, p.z, 6, 1, 3, 0.5, 0.25, 0.05, pal.hot, pal.main, 2, 1); },
      });
    },
    impact(m, e) { if (e.result === 'evaded') return; this.tpos(m, _a); this.pop(m, _a.x, _a.y, _a.z, 1.1, TOA.PT.heart); this.say(m.ts, '♥ ♥ ♥', 'pow'); },
  });

  FX('paperplanes', { icon: '✈️',
    // a V-formation squadron of paper planes glides over, the leader looping the loop
    release(m) {
      const C = this.F[m.cs], P = TOA.POSES, pal = m.pal, n = 5;
      C.play([[0, P.chThrow], [0.1, P.throw], [0.5, P.throw]], { k: 28, hold: 0.2, name: 'strike' });
      const col = _k.copy(pal.main).lerp(WHITE, 0.55).clone();
      this.volley(m, { n, gap: 0.06, dur: (i) => Math.max(0.5, m.travel + 0.2) + i * 0.03,
        from: (i, o) => { C.handPos(o, false); o.y += 0.3 + Math.abs(i - 2) * 0.35; o.z += (i - 2) * 0.55; o.x -= C.facing * Math.abs(i - 2) * 0.3; },
        to: (i, o) => { this.tpos(m, o); o.z += (i - 2) * 0.25; o.y += (i - 2) * 0.1; },
        path: (i) => (i === 2 ? PATH.loop(1.1, 1) : PATH.arc(0.7 + Math.abs(i - 2) * 0.2)),
        make: (bag) => { const s = bag.solid(G.cone6, col, { emissive: pal.main, ei: 0.35, rough: 0.9 }); s.material.flatShading = true; s.material.needsUpdate = true; return { s, h: bag.halo(pal.main, 0.8, 0.3) }; },
        pose: (o, p, d, t) => { o.s.position.copy(p); o.s.quaternion.setFromUnitVectors(_up, d); o.s.rotateY(Math.sin(t * 6) * 0.3); o.s.scale.set(0.36 * Math.min(1.6, m.scale), 0.95 * Math.min(1.6, m.scale), 0.04); o.h.position.copy(p); if (Math.random() < 0.3) this.pa(TOA.PT.streak, p.x, p.y, p.z, -d.x * 3, -d.y * 3, 0, 0.2, 0.5, 0.2, WHITE, null, { rot: Math.atan2(-d.y, -d.x), a: 0.5 }); },
        land: (i, p) => { this.burstP(TOA.PT.petal, p.x, p.y, p.z, 8, 1, 4, 0.8, 0.2, 0.1, col, null, 3, 1); },
      });
    },
    impact(m, e) { if (e.result === 'evaded') return; this.tpos(m, _a); this.pop(m, _a.x, _a.y, _a.z, 0.9, TOA.PT.petal); this.say(m.ts, 'PAPER CUT!', 'pow'); },
  });
  // (the volley's solid planes keep flat shading only while flying; pooled meshes reset it on the next solidMesh)

  FX('ricochetlaser', { icon: '\u{1F53A}',
    // a laser bolt banks off the ceiling and the floor before it finds the foe, pinging at every bounce
    release(m) {
      const C = this.F[m.cs], T = this.F[m.ts], P = TOA.POSES, pal = m.pal, n = U.clamp(m.r.count | 0, 1, 3);
      C.play([[0, P.beam], [0.4, P.beam]], { k: 26, hold: 0.25, name: 'strike' });
      const floorY = Math.min(C.base.y, T.base.y) + 0.1;
      this.volley(m, { n, gap: 0.1, dur: Math.max(0.35, m.travel),
        from: (i, o) => this.hands(C, o),
        path: (i) => { const pts = []; return (a, b, u, o) => { if (!pts.length) { const dx = b.x - a.x; pts.push(a.clone(), new V3(a.x + dx * 0.3, 6.2 + i * 0.4, -0.6 + i * 0.6), new V3(a.x + dx * 0.62, floorY, 0.8 - i * 0.4), b.clone()); } const k = u * 3, j = Math.min(2, Math.floor(k)); return o.copy(pts[j]).lerp(pts[j + 1], k - j); }; },
        trail: [pal.main, 0.16],
        make: (bag) => ({ c: bag.glow(G.link, pal.hot, 1), h: bag.halo(pal.main, 1.2, 0.8), seg: -1 }),
        pose: (o, p, d, t, u) => { seg(o.c, p.x - d.x * 0.45, p.y - d.y * 0.45, p.z - d.z * 0.45, p.x, p.y, p.z, 0.06); o.h.position.copy(p); const s = Math.min(2, Math.floor(u * 3)); if (s !== o.seg) { if (o.seg >= 0) { this.flashSprite(p.x, p.y, p.z, WHITE, 1.8, 0.15); this.ring(p.x, p.y, p.z, pal.main, 1.2, 0.25, false); this.burstP(TOA.PT.spark, p.x, p.y, p.z, 10, 2, 6, 0.25, 0.2, 0, WHITE, pal.main); } o.seg = s; } },
        land: (i, p) => this.pop(m, p.x, p.y, p.z, 0.6),
      });
    },
    impact(m, e) { if (e.result === 'evaded') return; this.tpos(m, _a); this.pop(m, _a.x, _a.y, _a.z, 1); },
  });

  FX('snowballgatling', { icon: '☃️', chPose: 'chBeam', back: 0,
    // a rattling stream of snowballs, fired as fast as the hands can pack them
    release(m) {
      const C = this.F[m.cs], P = TOA.POSES, pal = m.pal, n = 14, keys = [];
      for (let i = 0; i < 9; i++) keys.push([i * 0.06, i % 2 ? P.jab : P.punch]); C.play(keys, { k: 40, hold: 0.1, name: 'strike' });
      const snow = _k.copy(pal.main).lerp(WHITE, 0.6).clone();
      this.volley(m, { n, gap: 0.035, dur: Math.max(0.25, m.travel * 0.8),
        from: (i, o) => C.handPos(o, i % 2 === 1),
        to: (i, o) => { this.tpos(m, o); o.y += U.rr(-0.5, 0.5); o.z += U.rr(-0.5, 0.5); },
        path: () => PATH.arc(U.rr(0.1, 0.5)),
        make: (bag) => ({ s: bag.solid(G.sphereLo, snow, { emissive: pal.main, ei: 0.25, rough: 1 }) }),
        pose: (o, p) => { o.s.position.copy(p); o.s.scale.setScalar(0.13 * Math.min(1.8, m.scale)); },
        land: (i, p) => { this.burstP(TOA.PT.snow, p.x, p.y, p.z, 5, 1, 3, 0.5, 0.15, 0.05, WHITE, pal.main, 4, 1); if (i % 4 === 0) this.cloud(p.x, p.y, p.z, 2, snow, 0.3, 0.8, 0.5, 0.2); },
      });
      this.ctx.shake(0.15);
    },
    impact(m, e) { if (e.result === 'evaded') return; this.tpos(m, _a); this.burstP(TOA.PT.snow, _a.x, _a.y, _a.z, 30, 2, 6, 0.8, 0.25, 0.05, WHITE, m.pal.main, 4, 1); this.cloud(_a.x, _a.y, _a.z, 6, WHITE, 0.5, 1.4, 0.8, 0.4); this.say(m.ts, 'BRRR!', 'pow'); },
  });

  FX('fireserpent', { icon: '\u{1F40D}',
    // a long serpent of fire slithers across in waves, then coils round the foe before it bursts
    release(m) {
      const C = this.F[m.cs], T = this.F[m.ts], P = TOA.POSES, pal = m.pal, bag = this.bag(), n = 22, beads = [];
      C.play([[0, P.chWave], [0.1, P.wave], [0.6, P.wave]], { k: 22, hold: 0.3, name: 'strike' });
      for (let i = 0; i < n; i++) beads.push(bag.glow(G.sphere, i === 0 ? pal.hot : pal.main, 0.9));
      const e1 = bag.glow(G.sphere, WHITE, 1), e2 = bag.glow(G.sphere, WHITE, 1), hh = bag.halo(pal.main, 2, 0.7);
      this.hands(C, _a); const a = _a.clone(), sn = new Snake(n, a.x, a.y, a.z), dur = Math.max(0.35, m.travel), sc = Math.min(1.7, m.scale);
      const head = new V3();
      this.run(dur + 0.8, (t) => {
        this.tpos(m, _b);
        if (t < dur) { const u = t / dur; head.copy(a).lerp(_b, u); head.y += Math.sin(u * Math.PI * 3) * 0.9 * Math.sin(u * Math.PI); head.z += Math.cos(u * Math.PI * 3) * 0.5; }
        else { const k = (t - dur) * 9; head.set(T.base.x + Math.cos(k) * 0.9, T.base.y + 0.5 + (t - dur) * 2.2, Math.sin(k) * 0.9); }
        sn.lead(head.x, head.y, head.z, 0.2 * sc);
        const out = t > dur + 0.6 ? (t - dur - 0.6) / 0.2 : 0;
        for (let i = 0; i < n; i++) { beads[i].position.copy(sn.pts[i]); beads[i].scale.setScalar((0.24 - i * 0.008) * sc * (1 - out) + 0.001); }
        e1.position.set(head.x, head.y + 0.1 * sc, head.z + 0.15 * sc); e2.position.set(head.x, head.y + 0.1 * sc, head.z - 0.15 * sc); e1.scale.setScalar(0.05 * sc * (1 - out)); e2.scale.setScalar(0.05 * sc * (1 - out)); hh.position.copy(head);
        for (let k = 0; k < 2; k++) { const p = sn.pts[Math.floor(Math.random() * n)]; this.pa(this.ptype(m.r.particle), p.x, p.y, p.z, U.rr(-0.5, 0.5), U.rr(0.5, 2), U.rr(-0.5, 0.5), 0.45, 0.35 * sc, 0.05, pal.hot, pal.main); }
        if (out >= 1) { this.pop(m, T.base.x, T.base.y + 1.5, 0, 1.1); return false; }
      }, bag);
    },
    impact(m, e) { if (e.result === 'evaded') return; this.tpos(m, _a); this.impactBurst(m, _a.x, _a.y, _a.z, 1); },
  });

  FX('poisondarts', { icon: '\u{1F3AF}',
    // a fan of thin needles, all at once, dripping venom; each one puffs a little toxic cloud
    release(m) {
      const C = this.F[m.cs], P = TOA.POSES, pal = m.pal, n = 7;
      C.play([[0, P.chThrow], [0.08, P.throw], [0.4, P.throw]], { k: 32, hold: 0.2, name: 'strike' });
      this.volley(m, { n, gap: 0.01, dur: Math.max(0.2, m.travel * 0.8),
        from: (i, o) => C.handPos(o, false),
        to: (i, o) => { this.tpos(m, o); o.y += (i - 3) * 0.25; o.z += (i - 3) * 0.35; },
        trail: [pal.main, 0.04],
        make: (bag) => ({ c: bag.glow(G.link, pal.hot, 1) }),
        pose: (o, p, d) => { seg(o.c, p.x - d.x * 0.5, p.y - d.y * 0.5, p.z - d.z * 0.5, p.x, p.y, p.z, 0.025); if (Math.random() < 0.4) this.pa(TOA.PT.goo, p.x, p.y, p.z, 0, -1, 0, 0.5, 0.1, 0.05, pal.main, null, { grav: 6 }); },
        land: (i, p) => { this.pa(TOA.PT.smoke, p.x, p.y, p.z, 0, 0.6, 0, 0.9, 0.3, 0.9, pal.main, pal.deep, { blend: 1, a: 0.7 }); this.burstP(TOA.PT.bubble, p.x, p.y, p.z, 3, 0.5, 1.5, 0.6, 0.15, 0.05, pal.hot, null, -1, 1); },
      });
    },
    impact(m, e) { if (e.result === 'evaded') return; this.tpos(m, _a); this.cloud(_a.x, _a.y, _a.z, 10, m.pal.main, 0.5, 1.6, 1.1, 0.5, 0.5); this.burstP(TOA.PT.bubble, _a.x, _a.y, _a.z, 14, 0.5, 2, 1.2, 0.2, 0.05, m.pal.hot, null, -1.5, 1); },
  });

  FX('gooshot', { icon: '\u{1F7E2}',
    // a wobbling glob of goo lobbed in an arc; it splats into a sticky puddle under the foe
    release(m) {
      const C = this.F[m.cs], P = TOA.POSES, pal = m.pal;
      C.play([[0, P.chThrow], [0.1, P.throw], [0.4, P.throw]], { k: 28, hold: 0.2, name: 'strike' });
      const R = 0.35 * Math.min(2, m.scale);
      this.volley(m, { n: 1, dur: Math.max(0.35, m.travel),
        from: (i, o) => C.handPos(o, false), path: () => PATH.arc(0.9),
        make: (bag) => ({ s: bag.solid(G.sphere, pal.main, { emissive: pal.main, ei: 0.4, rough: 0.1, metal: 0.1, opacity: 0.92 }), w: bag.glow(G.sphere, WHITE, 0.7) }),
        pose: (o, p, d, t) => { const w = Math.sin(t * 22) * 0.18; o.s.position.copy(p); o.s.scale.set(R * (1 + w), R * (1 - w), R * (1 + w * 0.5)); o.w.position.set(p.x - R * 0.3, p.y + R * 0.4, p.z + R * 0.5); o.w.scale.setScalar(R * 0.2); if (Math.random() < 0.6) this.pa(TOA.PT.goo, p.x, p.y - R, p.z, 0, -0.5, 0, 0.6, 0.18, 0.08, pal.main, pal.deep, { grav: 9 }); },
      });
    },
    impact(m, e) {
      const T = this.F[m.ts], pal = m.pal, bag = this.bag(), pud = bag.solid(G.sphere, pal.main, { emissive: pal.main, ei: 0.35, rough: 0.1, opacity: 0.9 }), blob = bag.solid(G.sphere, pal.main, { emissive: pal.main, ei: 0.4, rough: 0.1, opacity: 0.85 });
      const hit = e.result !== 'evaded'; this.tpos(m, _a); const bx = _a.x, by = _a.y;
      this.run(1.8, (t) => { const k = U.easeOutBack(Math.min(1, t / 0.2)), out = t > 1.4 ? (t - 1.4) / 0.4 : 0; pud.position.set(T.base.x, T.base.y + 0.02, 0); pud.scale.set(1.5 * k * (1 - out) + 0.001, 0.06, 1.1 * k * (1 - out) + 0.001);
        blob.visible = hit; blob.position.set(bx, by - t * 0.3, 0.35); blob.scale.set(0.45 * (1 - out) + 0.001, 0.3 * (1 - out) + 0.001, 0.2); if (hit && Math.random() < 0.3) this.pa(TOA.PT.goo, bx + U.rr(-0.3, 0.3), by - 0.3, 0.4, 0, -0.5, 0, 0.7, 0.14, 0.08, pal.main, null, { grav: 8 }); }, bag);
      this.burstP(TOA.PT.goo, bx, by, 0.3, 26, 2, 6, 0.8, 0.25, 0.1, pal.hot, pal.main, 10, 0.5, 1);
      if (hit) this.say(m.ts, 'SPLAT!', 'pow');
    },
  });

  FX('bubblebarrage', { icon: '\u{1FAE7}',
    // a dozen wobbly bubbles of every size float over and pop one after another
    release(m) {
      const C = this.F[m.cs], P = TOA.POSES, pal = m.pal, n = 12;
      C.play([[0, P.chBeam], [0.1, P.beam], [0.5, P.beam]], { k: 22, hold: 0.3, name: 'strike' });
      this.volley(m, { n, gap: 0.05, dur: (i) => Math.max(0.45, m.travel + 0.15) + i * 0.02,
        from: (i, o) => this.hands(C, o),
        to: (i, o) => { this.tpos(m, o); o.y += U.rr(-0.6, 0.8); o.z += U.rr(-0.7, 0.7); },
        path: (i) => PATH.sine(U.rr(0.3, 0.8), U.rr(1, 2), i),
        make: (bag, i) => ({ r: U.rr(0.35, 0.85) * Math.min(1.8, m.scale) }),
        pose: (o, p, d, t) => { this.dot(TOA.PT.bubble, p.x, p.y, p.z, o.r * (1 + Math.sin(t * 15) * 0.06), _k.copy(pal.main).lerp(WHITE, 0.4), 0.95); },
        land: (i, p) => { this.ring(p.x, p.y, p.z, pal.hot, 0.8, 0.18, false); this.burstP(TOA.PT.droplet, p.x, p.y, p.z, 6, 1, 3, 0.4, 0.12, 0.04, WHITE, pal.main, 5, 1); },
      });
    },
    impact(m, e) { if (e.result === 'evaded') return; this.tpos(m, _a); this.ring(_a.x, _a.y, _a.z, m.pal.main, 2.5, 0.3, false); this.pop(m, _a.x, _a.y, _a.z, 0.8, TOA.PT.bubble); this.say(m.ts, 'POP POP POP!', 'pow'); },
  });

  FX('shurikenspiral', { icon: '✴️',
    // ninja stars corkscrew around one another in a tight spiral all the way to the foe
    release(m) {
      const C = this.F[m.cs], P = TOA.POSES, pal = m.pal, n = 6;
      C.play([[0, P.chThrow], [0.08, P.throw], [0.2, P.chThrow], [0.28, P.throw], [0.5, P.throw]], { k: 32, hold: 0.2, name: 'strike' });
      this.volley(m, { n, gap: 0.02, dur: Math.max(0.3, m.travel),
        from: (i, o) => C.handPos(o, false),
        path: (i) => PATH.helix(0.8, 2.5, (i / n) * Math.PI * 2),
        trail: [pal.main, 0.06],
        make: (bag) => ({ a: bag.glow(G.box, pal.hot, 1), b: bag.glow(G.box, pal.hot, 1), c: bag.glow(G.sphere, WHITE, 1) }),
        pose: (o, p, d, t) => { const s = 0.36 * Math.min(1.6, m.scale); for (const k of [o.a, o.b]) { k.position.copy(p); k.quaternion.copy(this.ctx.camera.quaternion); } o.a.rotateZ(t * 25); o.b.rotateZ(t * 25 + Math.PI / 2); o.a.scale.set(s, s * 0.14, 0.02); o.b.scale.set(s, s * 0.14, 0.02); o.c.position.copy(p); o.c.scale.setScalar(s * 0.12); },
        land: (i, p) => { this.burstP(TOA.PT.spark, p.x, p.y, p.z, 8, 2, 6, 0.3, 0.2, 0, WHITE, pal.main, 4, 1); },
      });
    },
    impact(m, e) { if (e.result === 'evaded') return; this.tpos(m, _a); for (let k = 0; k < 3; k++) this.slash(_a.x, _a.y + (k - 1) * 0.3, _a.z + 0.4, U.rr(-1, 1), 1, m.pal.hot, 0.06, 0.06, 0.1); this.pop(m, _a.x, _a.y, _a.z, 0.9, TOA.PT.spark); },
  });

  FX('plasmarings', { icon: '⭕',
    // glowing hoops fly out one after another, each one bigger, facing the way they fly
    release(m) {
      const C = this.F[m.cs], P = TOA.POSES, pal = m.pal, n = 4;
      C.play([[0, P.beam], [0.5, P.beam]], { k: 26, hold: 0.3, name: 'strike' });
      this.volley(m, { n, gap: 0.09, dur: Math.max(0.3, m.travel),
        from: (i, o) => this.hands(C, o),
        make: (bag) => ({ r: bag.glow(G.torusFat, pal.main, 0.9), w: bag.glow(G.torus, WHITE, 0.9) }),
        pose: (o, p, d, t, u, i) => { const s = (0.3 + u * 0.6 + i * 0.12) * Math.min(1.6, m.scale); for (const k of [o.r, o.w]) { k.position.copy(p); k.rotation.set(0, 0.85, t * 6); } o.r.scale.set(s, s, s); o.w.scale.set(s * 0.98, s * 0.98, s); this.pa(this.ptype(m.r.particle), p.x + U.rr(-0.1, 0.1), p.y + Math.cos(t * 30) * s, p.z + Math.sin(t * 30) * s, 0, 0, 0, 0.3, 0.2, 0.02, pal.hot, pal.main); },
        land: (i, p) => this.ring(p.x, p.y, p.z, pal.main, 1.6 + i * 0.3, 0.25, false),
      });
    },
    impact(m, e) { if (e.result === 'evaded') return; this.tpos(m, _a); for (let k = 0; k < 3; k++) this.later(k * 0.07, () => this.ring(_a.x, _a.y, _a.z, k % 2 ? m.pal.hot : m.pal.main, 2 + k, 0.35, false)); this.pop(m, _a.x, _a.y, _a.z, 0.9); },
  });

  FX('sonicdisc', { icon: '\u{1F4BF}',
    // a spinning record whizzes over, leaving ripples of sound and music notes behind it
    release(m) {
      const C = this.F[m.cs], P = TOA.POSES, pal = m.pal;
      C.play([[0, P.chThrow], [0.1, P.throw], [0.4, P.throw]], { k: 28, hold: 0.2, name: 'strike' });
      let rt = 0;
      this.volley(m, { n: U.clamp(m.r.count | 0, 1, 3), gap: 0.1, dur: Math.max(0.35, m.travel),
        from: (i, o) => C.handPos(o, false), path: (i) => PATH.sine(0.25, 2, i),
        make: (bag) => ({ d: bag.glow(G.disc, pal.deep, 0.95), r: bag.glow(G.torus, pal.hot, 1), c: bag.glow(G.disc, pal.main, 1) }),
        pose: (o, p, d, t, u, i, dt) => { const s = 0.5 * Math.min(1.6, m.scale); for (const k of [o.d, o.r, o.c]) { k.position.copy(p); k.rotation.set(Math.PI / 2 - 0.35, 0, t * 25); } o.d.scale.setScalar(s); o.r.scale.set(s, s, s); o.c.scale.setScalar(s * 0.3); o.c.position.y += 0.01;
          rt += dt; if (rt > 0.06) { rt = 0; this.ring(p.x, p.y, p.z, pal.main, 1.4, 0.3, false); this.pa(TOA.PT.note, p.x, p.y + 0.3, p.z, U.rr(-1, 1), U.rr(0.5, 2), 0, 0.7, 0.35, 0.2, pal.hot, pal.main, { rot: 0 }); } },
        land: (i, p) => this.burstP(TOA.PT.note, p.x, p.y, p.z, 10, 1, 4, 0.8, 0.35, 0.1, pal.hot, pal.main, 1, 1),
      });
    },
    impact(m, e) { if (e.result === 'evaded') return; this.tpos(m, _a); for (let k = 0; k < 3; k++) this.later(k * 0.08, () => this.ring(_a.x, _a.y, _a.z, m.pal.main, 2.4, 0.3, false)); this.say(m.ts, 'WUB WUB!', 'pow'); },
  });

  FX('inkblast', { icon: '\u{1F991}',
    // a dark glob of ink arcs over and splatters, blotting out the foe's face in a cloud
    release(m) {
      const C = this.F[m.cs], P = TOA.POSES, pal = m.pal, ink = _k.copy(pal.deep).multiplyScalar(0.35).clone();
      C.play([[0, P.chBeam], [0.1, P.beam], [0.4, P.beam]], { k: 28, hold: 0.2, name: 'strike' });
      this.volley(m, { n: 3, gap: 0.05, dur: Math.max(0.3, m.travel),
        from: (i, o) => this.hands(C, o), to: (i, o) => { this.tpos(m, o); o.y += 0.3 + i * 0.2; }, path: (i) => PATH.arc(0.8 + i * 0.4),
        make: (bag, i) => ({ s: bag.solid(G.sphere, ink, { rough: 0.15, metal: 0.4, emissive: pal.main, ei: 0.15 }), r: (0.28 - i * 0.06) * Math.min(1.8, m.scale) }),
        pose: (o, p, d, t) => { o.s.position.copy(p); o.s.scale.set(o.r * 1.2, o.r * 0.9, o.r); if (Math.random() < 0.5) this.pa(TOA.PT.goo, p.x, p.y, p.z, 0, -0.5, 0, 0.5, 0.15, 0.05, ink, null, { grav: 8, blend: 1 }); },
      });
    },
    impact(m, e) {
      const pal = m.pal; this.tpos(m, _a); const ink = _k2.copy(pal.deep).multiplyScalar(0.3);
      this.cloud(_a.x, _a.y + 0.4, _a.z + 0.2, 14, ink, 0.8, 1.8, 1.4, 0.5, 0.2);
      for (let i = 0; i < this.fx.n(18); i++) this.pa(TOA.PT.goo, _a.x, _a.y + 0.3, _a.z, U.rr(-4, 4), U.rr(-1, 4), U.rr(-2, 3), 0.8, 0.25, 0.1, ink, null, { grav: 9, blend: 1 });
      if (e.result !== 'evaded') this.say(m.ts, 'SPLOOSH!', 'pow');
    },
  });

  // ------------------------------------------------------------------ beam specials
  // a straight beam that grows out over the travel time and holds until the hit. o: from(out, t), to(out, t), w (number or fn(t)),
  // col, core (white core, default on), hold, extra(t, a, end, L, dir, fade, ext). Returns nothing; frees itself.
  Moves.prototype.beamFx = function (m, o) {
    const bag = this.bag(), T = this.F[m.ts], C = this.F[m.cs], col = o.col || m.pal.main;
    const outer = o.solid ? { mesh: bag.solid(G.cylUp, o.solid, { emissive: o.col || m.pal.main, ei: 0.35, rough: 0.4, metal: 0.3 }), mat: { uniforms: { uColor: { value: new THREE.Color() }, uOpacity: { value: 1 } } } } : bag.rig(this.fx.beams);
    const inner = o.core === false || o.solid ? null : bag.rig(this.fx.beams), tip = bag.halo(o.tipCol || m.pal.hot, 1.5, 1), src = bag.halo(o.tipCol || m.pal.hot, 1.2, 1);
    outer.mat.uniforms.uColor.value.copy(col); if (inner) inner.mat.uniforms.uColor.value.copy(o.coreCol || WHITE);
    const a = new V3(), b = new V3(), dir = new V3(), end = new V3(), hold = (m.travel || 0.15) + (o.hold || 0.45);
    this.run(6, (t) => {
      const ext = Math.min(1, t / Math.max(0.06, m.travel || 0.15)), fade = m.impacted ? Math.max(0, 1 - Math.max(0, t - hold) / 0.25) : 1;
      o.from(a, t); o.to(b, t);
      if (m.result === 'evaded') { b.x += C.facing * 2.5; b.y = T.base.y + 0.5; } else if (m.result === 'blocked' || m.result === 'reduced' || m.result === 'reflected') b.x -= T.facing * 1.1;
      dir.copy(b).sub(a); const L = dir.length() * ext; dir.normalize(); end.copy(a).addScaledVector(dir, L);
      const w = (typeof o.w === 'function' ? o.w(t) : o.w) * fade * (1 + Math.sin(t * 60) * 0.1);
      if (o.solid) { outer.mesh.position.copy(a); outer.mesh.quaternion.setFromUnitVectors(_up, dir); outer.mesh.scale.set(w + 0.001, Math.max(0.01, L), w + 0.001); } else outer.mesh.position.copy(a).addScaledVector(dir, L / 2);
      if (!o.solid) outer.mesh.quaternion.setFromUnitVectors(_up, dir); outer.mesh.scale.set(w + 0.001, Math.max(0.01, L), w + 0.001); outer.mat.uniforms.uOpacity.value = fade;
      if (inner) { inner.mesh.position.copy(outer.mesh.position); inner.mesh.quaternion.copy(outer.mesh.quaternion); inner.mesh.scale.set(w * 0.38 + 0.001, Math.max(0.01, L), w * 0.38 + 0.001); inner.mat.uniforms.uOpacity.value = fade; }
      src.position.copy(a); const k1 = (w * 5 + 0.4) * fade; src.scale.set(k1, k1, 1);
      tip.position.copy(end); const k2 = (w * 7 + 0.6) * fade * (0.85 + Math.random() * 0.3); tip.scale.set(k2, k2, 1);
      if (o.extra) o.extra(t, a, end, L, dir, fade, ext);
      return !(m.impacted && t > hold + 0.25) && !m.cancelled;
    }, bag);
  };
  const _Z = new V3(0, 0, 1);

  FX('prismbeam', { icon: '\u{1F48E}',
    // a white beam hits a floating crystal prism and splits into five coloured beams that converge on the foe
    release(m) {
      const C = this.F[m.cs], P = TOA.POSES, pal = m.pal, bag = this.bag(), pr = new V3();
      C.play([[0, P.beam], [0.6, P.beam]], { k: 22, hold: 0.4, name: 'strike' });
      const prism = bag.solid(G.octa, _k.copy(pal.main).lerp(WHITE, 0.6), { emissive: pal.main, ei: 0.9, rough: 0.05, metal: 0.2, opacity: 0.85 }), ph = bag.halo(WHITE, 2.4, 0.8);
      prism.material.flatShading = true; prism.material.needsUpdate = true;
      const subs = []; for (let i = 0; i < 5; i++) { const c = _k.copy(RAINBOW[i]).lerp(pal.main, 0.25); subs.push([bag.solid(G.link, c, { emissive: c, ei: 1.3, rough: 1, metal: 0 }), bag.glow(G.link, c, 0.5)]); }
      const place = () => { this.hands(C, _a); this.tpos(m, _b); pr.copy(_a).lerp(_b, 0.42); pr.y += 0.9; };
      place();
      this.beamFx(m, { w: 0.14, col: _k2.setRGB(0.9, 0.95, 1).clone(), from: (o) => this.hands(C, o), to: (o) => o.copy(pr), hold: 0.5,
        extra: (t, a, end, L, dir, fade, ext) => {
          prism.position.copy(pr); prism.rotation.set(t * 2, t * 3, 0.4); prism.scale.setScalar(0.42 * Math.min(1.5, m.scale) * Math.min(1, t * 8) * (0.4 + fade * 0.6)); ph.position.copy(pr); ph.material.opacity = 0.8 * fade;
          const k = ext >= 1 ? Math.min(1, (t - (m.travel || 0.15)) / 0.12) : 0; this.tpos(m, _c); if (m.result === 'evaded') this.missed(m, _c);
          for (let i = 0; i < 5; i++) { const ox = 0, oy = (i - 2) * 0.42, oz = (i - 2) * 0.55; _d.set(_c.x + ox, _c.y + oy, _c.z + oz); _e.copy(_d).sub(pr); const l = _e.length() * k; _e.normalize();
            seg(subs[i][0], pr.x, pr.y, pr.z, pr.x + _e.x * l, pr.y + _e.y * l, pr.z + _e.z * l, 0.05 * fade + 0.0001); seg(subs[i][1], pr.x, pr.y, pr.z, pr.x + _e.x * l, pr.y + _e.y * l, pr.z + _e.z * l, 0.12 * fade + 0.0001); }
          if (Math.random() < 0.5) this.pa(TOA.PT.spark, pr.x, pr.y, pr.z, U.rr(-2, 2), U.rr(-2, 2), U.rr(-2, 2), 0.3, 0.25, 0, WHITE, RAINBOW[Math.floor(Math.random() * 6)]);
        } });
      this.run(m.travel + 1.2, () => true, bag);
    },
    impact(m, e) { if (e.result === 'evaded') return; this.tpos(m, _a); for (let i = 0; i < 6; i++) this.burstP(TOA.PT.spark, _a.x, _a.y, _a.z, 8, 2, 6, 0.5, 0.25, 0.02, RAINBOW[i], null, 1, 1.5); this.pop(m, _a.x, _a.y, _a.z, 1, TOA.PT.shard); },
  });

  FX('rainbowbeam', { icon: '\u{1F308}',
    // six parallel stripes of colour ripple out from puffy clouds, stars streaming along them
    release(m) {
      const C = this.F[m.cs], P = TOA.POSES, pal = m.pal, bag = this.bag(), st = [];
      C.play([[0, P.beam], [0.6, P.beam]], { k: 22, hold: 0.4, name: 'strike' });
      for (let i = 0; i < 6; i++) { const c = _k.copy(RAINBOW[i]).lerp(pal.main, 0.1); st.push(bag.solid(G.link, c, { emissive: c, ei: 1.1, rough: 1, metal: 0 })); }
      const hold = (m.travel || 0.15) + 0.5, sc = Math.min(1.6, m.scale), dy = 0.15 * sc, a = new V3(), b = new V3();
      this.cloud(C.group.position.x + C.facing * 0.8, C.group.position.y + 1.3, 0, 8, WHITE, 0.5, 1.2, 0.9, 0.4);
      this.run(6, (t) => {
        const ext = Math.min(1, t / Math.max(0.06, m.travel || 0.15)), fade = m.impacted ? Math.max(0, 1 - Math.max(0, t - hold) / 0.25) : 1;
        this.hands(C, a); this.tpos(m, b); if (m.result === 'evaded') this.missed(m, b);
        for (let i = 0; i < 6; i++) { const o = (2.5 - i) * dy, wv = Math.sin(t * 10 + i * 0.5) * 0.05; seg(st[i], a.x, a.y + o, a.z, a.x + (b.x - a.x) * ext, a.y + o + (b.y - a.y) * ext + wv, a.z + (b.z - a.z) * ext, dy * 0.5 * fade + 0.0001); }
        if (fade > 0.1) for (let k = 0; k < 2; k++) { const u = Math.random() * ext; this.pa(TOA.PT.star, a.x + (b.x - a.x) * u, a.y + (b.y - a.y) * u + U.rr(-0.3, 0.3), a.z + U.rr(-0.3, 0.3), C.facing * 6, 0, 0, 0.3, 0.3, 0.05, WHITE, RAINBOW[Math.floor(Math.random() * 6)]); }
        return !(m.impacted && t > hold + 0.25) && !m.cancelled;
      }, bag);
    },
    impact(m, e) { if (e.result === 'evaded') return; this.tpos(m, _a); for (let i = 0; i < 6; i++) this.burstP(TOA.PT.star, _a.x, _a.y, _a.z, 7, 2, 6, 0.7, 0.3, 0.05, RAINBOW[i], null, 2, 1); this.flashSprite(_a.x, _a.y, _a.z, WHITE, 3, 0.25); },
  });

  FX('solarflare', { icon: '☀️', chPose: 'chSky',
    // a little sun forms over the raised hands, then pours a wide blinding beam onto the foe
    charge(m) {
      const C = this.F[m.cs], pal = m.pal, bag = this.bag(), sun = bag.glow(G.sphere, pal.hot, 1), hal = bag.halo(pal.main, 4, 0.8), pos = new V3();
      m.sun = pos;
      this.run(m.charge + 3, (t, dt) => {
        if (m.phase === 'charge') { C.headPos(pos); pos.y += 0.9; pos.x += C.facing * 0.3; }
        const g = Math.min(1, t / Math.max(0.2, m.charge)), fade = m.impacted ? Math.max(0, 1 - (m.sunT = (m.sunT || 0) + dt) * 2) : 1, r = 0.55 * g * fade * Math.min(1.5, m.scale);
        sun.position.copy(pos); sun.scale.setScalar(r + 0.001); hal.position.copy(pos); hal.scale.set(r * 7 + 0.01, r * 7 + 0.01, 1);
        if (Math.random() < 0.7 * fade) { const a = Math.random() * 6.283; this.pa(TOA.PT.flare, pos.x, pos.y, pos.z, Math.cos(a) * 3, Math.sin(a) * 3, 0, 0.3, 0.8 * g, 0.2, pal.hot, pal.main); }
        return fade > 0 && !m.cancelled;
      }, bag);
    },
    release(m) {
      const C = this.F[m.cs], P = TOA.POSES, pal = m.pal; C.play([[0, P.chSky], [0.1, P.sky], [0.6, P.sky]], { k: 22, hold: 0.4, name: 'strike' });
      const sun = m.sun || new V3();
      this.beamFx(m, { w: (t) => 0.5 * Math.min(1.6, m.scale), col: pal.main, from: (o) => o.copy(sun), to: (o) => this.tpos(m, o), hold: 0.5,
        extra: (t, a, end, L, dir, fade) => { if (fade > 0.2) for (let k = 0; k < 2; k++) { const u = Math.random(); this.pa(TOA.PT.flare, a.x + dir.x * L * u, a.y + dir.y * L * u, a.z + dir.z * L * u, U.rr(-1, 1), U.rr(-1, 1), U.rr(-1, 1), 0.25, 1.0, 0.2, pal.hot, pal.main); } } });
      this.ctx.flash(0.2, pal.hot);
    },
    impact(m, e) { if (e.result === 'evaded') return; this.tpos(m, _a); this.flashSprite(_a.x, _a.y, _a.z, WHITE, 5.5, 0.5, 0.8); for (let i = 0; i < this.fx.n(20); i++) { const a = (i / 20) * 6.283; this.pa(TOA.PT.streak, _a.x, _a.y, _a.z + 0.3, Math.cos(a) * 9, Math.sin(a) * 9, 0, 0.3, 1.2, 0.4, m.pal.hot, null, { rot: a }); } this.ctx.flash(0.25, WHITE); },
  });

  FX('twinbeams', { icon: '✖️',
    // two beams from two hands, high and low, that cross in an X right on the foe
    release(m) {
      const C = this.F[m.cs], P = TOA.POSES, pal = m.pal, w = U.clamp(0.08 + m.scale * 0.06, 0.08, 0.4);
      C.play([[0, P.wave], [0.6, P.wave]], { k: 22, hold: 0.4, name: 'strike' });
      this.beamFx(m, { w, col: pal.main, from: (o) => { C.handPos(o, false); o.y += 0.7; o.z -= 0.9; }, to: (o) => { this.tpos(m, o); o.y -= 0.35; o.z += 0.5; o.x += C.facing * 0.6; } });
      this.beamFx(m, { w, col: pal.alt, from: (o) => { C.handPos(o, true); o.y -= 0.4; o.z += 0.9; }, to: (o) => { this.tpos(m, o); o.y += 0.35; o.z -= 0.5; o.x += C.facing * 0.6; } });
      this.ctx.shake(0.15);
    },
    impact(m, e) { if (e.result === 'evaded') return; this.tpos(m, _a); this.slash(_a.x, _a.y, _a.z + 0.5, 0.78, 2.2, m.pal.hot, 0.2, 0.06, 0); this.slash(_a.x, _a.y, _a.z + 0.5, -0.78, 2.2, m.pal.hot, 0.2, 0.06, 0); this.pop(m, _a.x, _a.y, _a.z, 1.1); },
  });

  FX('spiralbeam', { icon: '\u{1F9EC}',
    // a thin core beam wrapped in two glowing strands that twist around it like DNA
    release(m) {
      const C = this.F[m.cs], P = TOA.POSES, pal = m.pal, bag = this.bag(), n = 16, beads = [];
      C.play([[0, P.beam], [0.6, P.beam]], { k: 22, hold: 0.4, name: 'strike' });
      for (let i = 0; i < n * 2; i++) beads.push(bag.glow(G.sphere, i < n ? pal.main : pal.alt, 0.95));
      const R = 0.35 * Math.min(1.6, m.scale), side = new V3(), up2 = new V3();
      this.beamFx(m, { w: 0.1, col: pal.hot, from: (o) => this.hands(C, o), to: (o) => this.tpos(m, o),
        extra: (t, a, end, L, dir, fade) => {
          side.crossVectors(dir, _up).normalize(); up2.crossVectors(side, dir).normalize();
          for (let s = 0; s < 2; s++) for (let i = 0; i < n; i++) { const u = i / (n - 1), ang = u * 12 - t * 14 + s * Math.PI, bd = beads[s * n + i]; bd.position.copy(a).addScaledVector(dir, L * u).addScaledVector(side, Math.cos(ang) * R).addScaledVector(up2, Math.sin(ang) * R); bd.scale.setScalar(0.07 * fade + 0.001); }
        } });
      this.run(m.travel + 1.3, () => true, bag);
    },
    impact(m, e) { if (e.result === 'evaded') return; const T = this.F[m.ts], pal = m.pal; this.tpos(m, _a); for (let i = 0; i < this.fx.n(36); i++) { const a = (i / 36) * 12.56; this.pa(this.ptype(m.r.particle), T.base.x + Math.cos(a) * 0.7, T.base.y + i * 0.07, Math.sin(a) * 0.7, 0, 2, 0, 0.7, 0.3, 0.05, i % 2 ? pal.main : pal.alt, pal.hot, { swirl: 7, cx: T.base.x, cz: 0 }); } this.pop(m, _a.x, _a.y, _a.z, 0.8); },
  });

  FX('deathstare', { icon: '\u{1F441}️', chPose: 'chEyes',
    // a menacing glare: a giant eye opens over the foe, two thin beams lock on and the air rumbles ゴゴゴ
    release(m) {
      const C = this.F[m.cs], T = this.F[m.ts], P = TOA.POSES, pal = m.pal, bag = this.bag();
      C.play([[0, P.eyes], [0.8, P.eyes]], { k: 22, hold: 0.4, name: 'strike' });
      const eye = bag.emoji('\u{1F441}️', 2.6, false), gl = bag.halo(pal.main, 5, 0.6);
      this.run(m.travel + 1.0, (t) => { const k = U.easeOutBack(Math.min(1, t / 0.25)), o = t > m.travel + 0.7 ? (m.travel + 1.0 - t) / 0.3 : 1; eye.position.set(T.base.x, T.base.y + 4, -0.8); eye.scale.set(2.6 * k, 2.6 * k * (0.2 + 0.8 * Math.abs(Math.cos(Math.min(t, 0.4) * 4))), 1); eye.material.opacity = o; gl.position.copy(eye.position); gl.material.opacity = 0.6 * o; T.shake = Math.max(T.shake, 0.4 * o); }, bag);
      for (let k = 0; k < 3; k++) this.later(k * 0.15, () => { _a.set(T.base.x + (k - 1) * 0.9, T.base.y + 3 + k * 0.3, 0); this.text(_a, 'MENACING', 'pow'); });
      for (const left of [false, true]) this.beamFx(m, { w: 0.07, col: pal.main, from: (o) => C.eyePos(o, left), to: (o) => this.tpos(m, o), hold: 0.6 });
    },
    impact(m, e) { if (e.result === 'evaded') return; this.tpos(m, _a); this.burstP(TOA.PT.void, _a.x, _a.y, _a.z, 30, 1, 4, 0.9, 0.4, 0.1, m.pal.main, null, -1, 1.5); this.flashSprite(_a.x, _a.y, _a.z, m.pal.main, 3, 0.3); },
  });

  FX('drillbeam', { icon: '\u{1F529}',
    // a beam with a spinning drill bit at its tip that bores into the foe, flinging debris in a spiral
    release(m) {
      const C = this.F[m.cs], P = TOA.POSES, pal = m.pal, bag = this.bag();
      C.play([[0, P.beam], [0.6, P.beam]], { k: 22, hold: 0.4, name: 'strike' });
      const bit = bag.solid(G.coneUp, _k.copy(pal.main).lerp(_k2.setRGB(0.75, 0.75, 0.8), 0.5), { metal: 0.9, rough: 0.2, emissive: pal.main, ei: 0.5 }); bit.material.flatShading = true; bit.material.needsUpdate = true;
      const s = Math.min(1.6, m.scale);
      this.beamFx(m, { w: 0.14 * s, col: pal.main, from: (o) => this.hands(C, o), to: (o) => this.tpos(m, o),
        extra: (t, a, end, L, dir, fade) => { bit.position.copy(end).addScaledVector(dir, -0.2 * s); bit.quaternion.setFromUnitVectors(_up, dir); bit.rotateY(t * 50); bit.scale.set(0.42 * s * fade + 0.001, 1.2 * s * fade + 0.001, 0.42 * s * fade + 0.001);
          if (fade > 0.2) { const ang = t * 40; this.pa(Math.random() < 0.5 ? TOA.PT.rock : TOA.PT.spark, end.x, end.y, end.z, -dir.x * 3 + Math.cos(ang) * 3, Math.sin(ang) * 3, Math.cos(ang + 1) * 3, 0.5, 0.18, 0.05, pal.hot, pal.deep, { grav: 8 }); } } });
      this.run(m.travel + 1.3, () => true, bag);
    },
    impact(m, e) { if (e.result === 'evaded') return; this.tpos(m, _a); this.burstP(TOA.PT.rock, _a.x, _a.y, _a.z, 20, 2, 7, 0.9, 0.25, 0.1, m.pal.deep, null, 10, 0.5); this.pop(m, _a.x, _a.y, _a.z, 1, TOA.PT.spark); },
  });

  FX('icebeam', { icon: '\u{1F9CA}',
    // a frost beam skims low over the floor; a path of ice spikes grows up under it and the foe gets crusted in crystals
    release(m) {
      const C = this.F[m.cs], T = this.F[m.ts], P = TOA.POSES, pal = m.pal, bag = this.bag(), n = 8, spikes = [];
      C.play([[0, P.beam], [0.6, P.beam]], { k: 22, hold: 0.4, name: 'strike' });
      const icy = _k.copy(pal.main).lerp(_k2.setRGB(0.3, 0.6, 1), 0.4).clone();
      for (let i = 0; i < n; i++) { const s = bag.solid(G.cone6Up, icy, { emissive: pal.main, ei: 0.5, rough: 0.05, opacity: 0.85 }); s.material.flatShading = true; s.material.needsUpdate = true; spikes.push({ s, h: U.rr(0.5, 1.2), tilt: U.rr(-0.4, 0.4), z: U.rr(-0.5, 0.5) }); }
      const x0 = C.base.x + C.facing * 1.2, x1 = T.base.x - C.facing * 0.8, fy = Math.min(C.base.y, T.base.y);
      this.beamFx(m, { w: 0.13 * Math.min(1.6, m.scale), col: pal.main, from: (o) => this.hands(C, o), to: (o) => { this.tpos(m, o); o.y -= 0.3; },
        extra: (t, a, end, L, dir, fade, ext) => { for (let i = 0; i < n; i++) { const k = (i + 0.5) / n, sp = spikes[i], g = U.clamp((ext - k) * 6, 0, 1) * (m.impacted ? fade : 1); sp.s.position.set(x0 + (x1 - x0) * k, fy, sp.z); sp.s.rotation.set(sp.tilt, 0, sp.tilt * 0.6); sp.s.scale.set(0.3, sp.h * 1.4 * U.easeOutBack(g) + 0.001, 0.3); }
          if (Math.random() < 0.7 * fade) { const u = Math.random() * ext; this.pa(TOA.PT.snow, a.x + dir.x * L * u, a.y + dir.y * L * u, a.z, U.rr(-0.5, 0.5), U.rr(-1, 0.5), U.rr(-0.5, 0.5), 0.6, 0.2, 0.05, WHITE, pal.main); } } });
      this.run(m.travel + 1.4, () => true, bag);
    },
    impact(m, e) {
      if (e.result === 'evaded') return;
      const T = this.F[m.ts], pal = m.pal, bag = this.bag(), cr = [];
      for (let i = 0; i < 6; i++) { const s = bag.solid(G.cone6Up, _k.copy(pal.main).lerp(WHITE, 0.5), { emissive: pal.main, ei: 0.6, rough: 0.05, opacity: 0.8 }); s.material.flatShading = true; s.material.needsUpdate = true; cr.push(s); }
      this.run(1.2, (t) => { const g = U.easeOutBack(Math.min(1, t / 0.15)) * (t > 1 ? (1.2 - t) / 0.2 : 1); for (let i = 0; i < 6; i++) { const a = (i / 6) * 6.283; cr[i].position.set(T.base.x + Math.cos(a) * 0.35, T.base.y + 0.3 + (i % 3) * 0.6, Math.sin(a) * 0.35); cr[i].rotation.set(Math.sin(a) * 1.1, 0, -Math.cos(a) * 1.1); cr[i].scale.set(0.16, 0.7 * g + 0.001, 0.16); } }, bag);
      this.burstP(TOA.PT.shard, T.base.x, T.base.y + 1.2, 0.2, 24, 2, 6, 0.7, 0.25, 0.05, WHITE, pal.main, 6, 0.6);
    },
  });

  FX('gravitybeam', { icon: '\u{1FA90}',
    // a heavy dark beam; rings ripple BACK along it toward the caster and drag the foe forward
    release(m) {
      const C = this.F[m.cs], P = TOA.POSES, pal = m.pal, bag = this.bag(), rings = [];
      C.play([[0, P.beam], [0.6, P.beam]], { k: 22, hold: 0.4, name: 'strike' });
      for (let i = 0; i < 4; i++) rings.push(bag.glow(G.ringThin, pal.hot, 0.9));
      const s = Math.min(1.6, m.scale);
      this.beamFx(m, { w: 0.22 * s, col: pal.main, solid: _k.copy(pal.deep).multiplyScalar(0.3).clone(), from: (o) => this.hands(C, o), to: (o) => this.tpos(m, o),
        extra: (t, a, end, L, dir, fade) => { for (let i = 0; i < 4; i++) { const u = 1 - ((t * 1.6 + i / 4) % 1), r = rings[i]; r.position.copy(a).addScaledVector(dir, L * u); r.quaternion.setFromUnitVectors(_Z, dir); r.scale.setScalar((0.4 + u * 0.7) * s); r.material.opacity = 0.9 * fade * Math.sin(u * Math.PI); }
          if (Math.random() < 0.8 * fade) { const u = Math.random(); this.pa(TOA.PT.void, a.x + dir.x * L * u + U.rr(-0.4, 0.4), a.y + dir.y * L * u + U.rr(-0.4, 0.4), a.z + U.rr(-0.4, 0.4), -dir.x * 5, -dir.y * 5, 0, 0.4, 0.25, 0.05, pal.main, null, { blend: 1 }); } } });
      this.run(m.travel + 1.3, () => true, bag);
    },
    impact(m, e) { if (e.result === 'evaded') return; const T = this.F[m.ts]; this.tpos(m, _a); this.ring(T.base.x, T.base.y + 0.05, 0, m.pal.main, 3, 0.4, true); this.burstP(TOA.PT.void, _a.x, _a.y, _a.z, 24, 3, 6, 0.6, 0.3, 0.05, m.pal.main, null, 0, 2); this.pop(m, _a.x, _a.y, _a.z, 0.8); },
  });

  // ------------------------------------------------------------------ area specials (they land fast, then linger)
  FX('sakurastorm', { icon: '\u{1F338}',
    // a wide whirl of petals circles the foe, tightening into a pink cyclone that bursts outward
    release(m) {
      const C = this.F[m.cs], T = this.F[m.ts], P = TOA.POSES, pal = m.pal; C.play([[0, P.sky], [0.6, P.sky]], { k: 22, hold: 0.4, name: 'strike' });
      const pt = TOA.PT.petal;
      this.run(1.5, (t) => {
        const R = 3.4 - Math.min(1, t / 1.1) * 2.8;
        for (let k = 0; k < this.fx.n(8); k++) { const a = Math.random() * 6.283; this.pa(pt, T.base.x + Math.cos(a) * R, T.base.y + U.rr(0.1, 3.2), Math.sin(a) * R * 0.8, 0, U.rr(-0.3, 0.6), 0, 0.6, U.rr(0.4, 0.7), 0.3, Math.random() < 0.5 ? pal.alt : pal.main, pal.deep, { swirl: 5, cx: T.base.x, cz: 0, rotv: 6, blend: 1 }); }
      });
      this.later(1.15, () => { this.burstP(TOA.PT.petal, T.base.x, T.base.y + 1.4, 0, 70, 3, 9, 1.2, 0.35, 0.1, pal.hot, pal.main, 1, 1.5); this.flashSprite(T.base.x, T.base.y + 1.4, 0.3, pal.main, 4, 0.3); });
    },
    impact(m, e) { if (e.result === 'evaded') return; this.tpos(m, _a); this.pop(m, _a.x, _a.y, _a.z, 0.8, TOA.PT.petal); },
  });

  FX('blizzarddome', { icon: '❄️',
    // a frosted dome drops over the foe; inside, a whiteout of snow races round and round, then the dome shatters
    release(m) {
      const C = this.F[m.cs], T = this.F[m.ts], P = TOA.POSES, pal = m.pal, bag = this.bag(); C.play([[0, P.sky], [0.6, P.sky]], { k: 22, hold: 0.4, name: 'strike' });
      const dome = bag.glow(G.hemi, pal.main, 0.12), rim = bag.glow(G.torusFat, pal.hot, 0.8), frost = bag.glow(G.planeFlat, pal.main, 0.7); this.fx.glowMap(frost, this.fx.tex.circle);
      const R = 2.1 * Math.min(1.4, m.scale), life = 1.7;
      this.run(life, (t) => {
        const g = U.easeOutBack(Math.min(1, t / 0.2)), out = t > life - 0.25 ? (t - life + 0.25) / 0.25 : 0;
        dome.position.set(T.base.x, T.base.y, 0); dome.scale.set(R * g, R * 1.1 * g, R * g); dome.material.opacity = 0.1 * (1 - out);
        rim.position.set(T.base.x, T.base.y + 0.05, 0); rim.rotation.x = Math.PI / 2; rim.scale.set(R * g, R * g, 1); rim.material.opacity = 0.8 * (1 - out);
        frost.position.set(T.base.x, T.base.y + 0.04, 0); frost.scale.set(R * 2 * g, 1, R * 2 * g); frost.rotation.y = -t; frost.material.opacity = 0.28 * (1 - out);
        for (let k = 0; k < this.fx.n(4); k++) { const a = Math.random() * 6.283, r = U.rr(0.3, R * 0.9); this.pa(k % 2 ? TOA.PT.snow : TOA.PT.streak, T.base.x + Math.cos(a) * r, T.base.y + U.rr(0.1, R * 0.9), Math.sin(a) * r, -Math.sin(a) * 5, 0, Math.cos(a) * 5, 0.4, k % 2 ? 0.2 : 0.6, 0.1, WHITE, pal.main, { swirl: 7, cx: T.base.x, cz: 0, rot: 0 }); }
        if (out > 0 && !m.domeShat) { m.domeShat = true; this.burstP(TOA.PT.shard, T.base.x, T.base.y + R * 0.6, 0, 50, 2, 7, 0.9, 0.3, 0.05, WHITE, pal.main, 6, 0.4); }
      }, bag);
    },
    impact(m, e) { if (e.result === 'evaded') return; this.tpos(m, _a); this.cloud(_a.x, _a.y, _a.z, 8, WHITE, 0.6, 1.6, 1, 0.5); },
  });

  FX('lavageysers', { icon: '\u{1F30B}',
    // five vents crack open around the foe and blast columns of lava into the air, one after another
    release(m) {
      const C = this.F[m.cs], T = this.F[m.ts], P = TOA.POSES, pal = m.pal, bag = this.bag(); C.play([[0, P.ground], [0.5, P.ground]], { k: 24, hold: 0.4, name: 'strike' });
      const vents = []; for (let i = 0; i < 5; i++) { const a = i * 2.4, r = i === 0 ? 0 : U.rr(1.3, 2.4); const c = bag.glow(G.planeFlat, pal.main, 0.9); this.fx.glowMap(c, this.fx.tex.crack); vents.push({ x: T.base.x + Math.cos(a) * r, z: Math.sin(a) * r * 0.7, t0: i === 0 ? 0 : 0.1 + i * 0.12, c, col: bag.solid(G.link, pal.main, { emissive: pal.main, ei: 1.4, rough: 0.6 }), shot: false }); }
      this.run(1.6, (t) => {
        for (const v of vents) {
          const k = t - v.t0; v.c.position.set(v.x, T.base.y + 0.04, v.z); const s = k > 0 ? Math.min(1, k / 0.1) * 1.4 : 0; v.c.scale.set(s + 0.001, 1, s + 0.001); v.c.material.opacity = 0.9 * Math.max(0, 1 - Math.max(0, t - 1.2) / 0.4);
          const er = k - 0.12, h = er > 0 ? Math.min(1, er / 0.1) * 4.2 * Math.max(0, 1 - Math.max(0, er - 0.35) / 0.3) : 0;
          seg(v.col, v.x, T.base.y, v.z, v.x, T.base.y + h + 0.001, v.z, 0.22 * (v === vents[0] ? 1.3 : 1));
          if (er > 0 && er < 0.6) for (let q = 0; q < 3; q++) this.pa(q ? TOA.PT.ember : TOA.PT.flame, v.x + U.rr(-0.2, 0.2), T.base.y + 0.2, v.z + U.rr(-0.2, 0.2), U.rr(-1.2, 1.2), U.rr(7, 11), U.rr(-1, 1), 0.9, q ? 0.18 : 0.6, 0.05, pal.hot, pal.main, { grav: 9 });
          if (er > 0 && !v.shot) { v.shot = true; this.ring(v.x, T.base.y + 0.05, v.z, pal.main, 1.8, 0.35, true); this.ctx.shake(0.15); }
        }
      }, bag);
    },
    impact(m, e) { if (e.result === 'evaded') return; this.tpos(m, _a); this.pop(m, _a.x, _a.y, _a.z, 0.9, TOA.PT.ember); },
  });

  FX('poisonfog', { icon: '☠️',
    // a low toxic fog rolls across the floor and pools around the foe; skulls drift up out of it
    release(m) {
      const C = this.F[m.cs], T = this.F[m.ts], P = TOA.POSES, pal = m.pal, bag = this.bag(); C.play([[0, P.wave], [0.6, P.wave]], { k: 22, hold: 0.4, name: 'strike' });
      const fogA = _k.copy(pal.main).multiplyScalar(0.55).clone(), fogB = _k2.copy(pal.alt).multiplyScalar(0.45).clone();
      const skulls = []; for (let i = 0; i < 3; i++) skulls.push({ s: bag.emoji('\u{1F480}', 0.9, false), x: T.base.x + (i - 1) * 1.1, t0: 0.3 + i * 0.25, z: U.rr(-0.5, 0.8) });
      const x0 = C.base.x + C.facing * 0.8;
      this.run(1.9, (t) => {
        const front = x0 + (T.base.x + C.facing * 1.5 - x0) * Math.min(1, t / 0.45);
        if (t < 1.2) for (let k = 0; k < this.fx.n(2); k++) { const x = t < 0.45 ? front + U.rr(-0.6, 0.2) * C.facing : T.base.x + U.rr(-2, 2); this.pa(TOA.PT.puff, x, T.base.y + U.rr(0.1, 1.2), U.rr(-1.6, 1.4), C.facing * U.rr(0, 0.8), U.rr(0, 0.3), U.rr(-0.3, 0.3), U.rr(1.2, 1.8), 1.0, 2.4, Math.random() < 0.6 ? fogA : fogB, null, { blend: 1, a: 0.6, drag: 1, fadeIn: 0.3 }); }
        if (Math.random() < 0.3) this.pa(TOA.PT.bubble, T.base.x + U.rr(-1.5, 1.5), T.base.y + 0.2, U.rr(-1, 1), 0, U.rr(0.5, 1.5), 0, 0.8, 0.2, 0.3, pal.hot);
        for (const s of skulls) { const k = t - s.t0; s.s.visible = k > 0; s.s.position.set(s.x, T.base.y + 0.6 + k * 1.2, s.z); s.s.material.opacity = Math.max(0, Math.min(1, k * 4) * (1 - k / 1.2)); s.s.material.rotation = Math.sin(k * 6) * 0.2; }
      }, bag);
    },
    impact(m, e) { if (e.result === 'evaded') return; this.tpos(m, _a); this.burstP(TOA.PT.bubble, _a.x, _a.y, _a.z, 20, 1, 3, 1, 0.25, 0.05, m.pal.hot, null, -1, 1); this.say(m.ts, '*cough*', 'pow'); },
  });

  FX('glitchzone', { icon: '\u{1F47E}',
    // the space around the foe breaks: blocks of colour flicker in and out, a scanline sweeps, ERROR
    release(m) {
      const C = this.F[m.cs], T = this.F[m.ts], P = TOA.POSES, pal = m.pal, bag = this.bag(); C.play([[0, P.beam], [0.6, P.beam]], { k: 22, hold: 0.4, name: 'strike' });
      const cols = [pal.main, pal.alt, pal.deep, WHITE], blocks = []; for (let i = 0; i < 12; i++) blocks.push(bag.glow(G.box, cols[i % 4], 0.85));
      const scan = bag.glow(G.box, pal.main, 0.7); let tick = 0;
      this.run(1.4, (t, dt) => {
        tick += dt; const out = t > 1.2 ? (t - 1.2) / 0.2 : 0;
        if (tick > 0.06) { tick = 0; for (const b of blocks) { b.visible = Math.random() < 0.75; b.position.set(T.base.x + U.rr(-1.6, 1.6), T.base.y + U.rr(0.1, 3), U.rr(-1, 1)); b.scale.set(U.rr(0.1, 0.9), U.rr(0.05, 0.5), 0.05); b.material.opacity = 0.85 * (1 - out); } T.shake = 1; T.flash = Math.random() < 0.3 ? 0.6 : 0; }
        const sy = T.base.y + ((t * 3) % 1) * 3.2; scan.position.set(T.base.x, sy, 0.3); scan.scale.set(3.4, 0.05, 0.05); scan.material.opacity = 0.7 * (1 - out);
        for (let k = 0; k < 2; k++) this.pa(TOA.PT.pixel, T.base.x + U.rr(-1.5, 1.5), T.base.y + U.rr(0, 3), U.rr(-1, 1), 0, 0, 0, 0.12, 0.25, 0.25, cols[Math.floor(Math.random() * 3)]);
      }, bag);
      this.later(0.1, () => this.say(m.ts, 'ERROR 404', 'pow'));
    },
    impact(m, e) { if (e.result === 'evaded') return; this.tpos(m, _a); this.burstP(TOA.PT.pixel, _a.x, _a.y, _a.z, 40, 2, 6, 0.7, 0.3, 0.1, m.pal.main, m.pal.alt, 2, 1); },
  });

  FX('discoball', { icon: '\u{1FA69}',
    // a mirror ball drops over the foe, spinning coloured spotlights around a flashing dance floor
    release(m) {
      const C = this.F[m.cs], T = this.F[m.ts], P = TOA.POSES, pal = m.pal, bag = this.bag(); C.play([[0, P.victory2], [0.3, P.victory], [0.6, P.victory2]], { k: 18, hold: 0.4, name: 'strike' });
      const ball = bag.solid(G.ico1, _k.setRGB(0.85, 0.85, 0.9), { metal: 1, rough: 0.12, emissive: pal.main, ei: 0.35 }); ball.material.flatShading = true; ball.material.needsUpdate = true;
      const lights = [], tiles = []; for (let i = 0; i < 6; i++) lights.push(bag.glow(G.coneUp, RAINBOW[i], 0.25)); for (let i = 0; i < 9; i++) tiles.push(bag.glow(G.planeFlat, RAINBOW[i % 6], 0.6));
      const bh = bag.halo(WHITE, 2, 0.6), life = 1.8;
      this.run(life, (t) => {
        const out = t > life - 0.3 ? (t - life + 0.3) / 0.3 : 0, by = T.base.y + 3.1 + Math.max(0, 1 - t / 0.3) * 3;
        ball.position.set(T.base.x, by, 0); ball.rotation.set(0.3, t * 3, 0); ball.scale.setScalar(0.55 * (1 - out) + 0.001); bh.position.copy(ball.position);
        for (let i = 0; i < 6; i++) { const l = lights[i], a = t * 2.5 + (i / 6) * 6.283; l.position.set(T.base.x, by, 0); l.rotation.set(Math.PI - 0.55 * Math.cos(a), 0, 0.55 * Math.sin(a)); l.scale.set(0.3, 3.4 * (1 - out) + 0.001, 0.3); l.material.opacity = 0.12 * (1 - out); }
        for (let i = 0; i < 9; i++) { const tl = tiles[i], gx = (i % 3) - 1, gz = Math.floor(i / 3) - 1; tl.position.set(T.base.x + gx * 0.9, T.base.y + 0.04, gz * 0.9); tl.scale.set(0.85, 1, 0.85); tl.material.color.copy(RAINBOW[(i + Math.floor(t * 8)) % 6]); tl.material.opacity = 0.55 * (1 - out); }
        if (Math.random() < 0.4) this.pa(TOA.PT.note, T.base.x + U.rr(-1.2, 1.2), T.base.y + U.rr(1, 2.5), U.rr(-0.5, 0.5), 0, 1, 0, 0.8, 0.35, 0.2, RAINBOW[Math.floor(Math.random() * 6)], null, { rot: 0 });
      }, bag);
      this.later(0.2, () => this.say(m.ts, 'DANCE!', 'pow'));
    },
    impact(m, e) { if (e.result === 'evaded') return; this.tpos(m, _a); this.burstP(TOA.PT.note, _a.x, _a.y, _a.z, 16, 1, 4, 0.8, 0.35, 0.1, m.pal.hot, m.pal.main, 1, 1); },
  });

  FX('magneticpulse', { icon: '\u{1F9F2}',
    // magnetic field loops spring up around the foe, sparks race along them, and pulses ripple out
    release(m) {
      const C = this.F[m.cs], T = this.F[m.ts], P = TOA.POSES, pal = m.pal, bag = this.bag(); C.play([[0, P.beam], [0.6, P.beam]], { k: 22, hold: 0.4, name: 'strike' });
      const loops = []; for (let i = 0; i < 6; i++) loops.push(bag.glow(G.torus, i % 2 ? pal.alt : pal.main, 0.8));
      let pt = 0; const life = 1.5;
      this.run(life, (t, dt) => {
        const g = U.easeOutBack(Math.min(1, t / 0.2)), out = t > life - 0.3 ? (t - life + 0.3) / 0.3 : 0, cy = T.base.y + 1.3;
        for (let i = 0; i < 6; i++) { const l = loops[i]; l.position.set(T.base.x, cy, 0); l.rotation.set(0, (i / 6) * Math.PI + t * 0.8, 0); l.scale.set(1.0 * g, 1.6 * g, 1); l.material.opacity = 0.75 * (1 - out); }
        for (let k = 0; k < 3; k++) { const i = Math.floor(Math.random() * 6), a = Math.random() * 6.283, ry = (i / 6) * Math.PI + t * 0.8, x = Math.cos(a) * 1.0 * g, y = Math.sin(a) * 1.6 * g; this.pa(TOA.PT.spark, T.base.x + x * Math.cos(ry), cy + y, -x * Math.sin(ry), 0, 0, 0, 0.12, 0.25, 0.1, WHITE, i % 2 ? pal.alt : pal.main); }
        pt += dt; if (pt > 0.25 && !out) { pt = 0; this.ring(T.base.x, T.base.y + 0.05, 0, pal.main, 3.5, 0.4, true); this.ring(T.base.x, cy, 0, pal.alt, 2.6, 0.3, false); }
      }, bag);
    },
    impact(m, e) { if (e.result === 'evaded') return; this.tpos(m, _a); this.pop(m, _a.x, _a.y, _a.z, 1, TOA.PT.spark); },
  });

  FX('holycross', { icon: '✝️',
    // a giant cross of light slams down from the sky behind the foe; a cross glows on the floor and feathers fall
    release(m) {
      const C = this.F[m.cs], T = this.F[m.ts], P = TOA.POSES, pal = m.pal, bag = this.bag(); C.play([[0, P.chSky], [0.1, P.sky], [0.6, P.sky]], { k: 22, hold: 0.4, name: 'strike' });
      const v = bag.solid(G.box, pal.main, { emissive: pal.main, ei: 1.0, rough: 0.5 }), h = bag.solid(G.box, pal.main, { emissive: pal.main, ei: 1.0, rough: 0.5 }), fv = bag.glow(G.box, pal.main, 0.7), fh = bag.glow(G.box, pal.main, 0.7), hal = bag.halo(pal.main, 6, 0.5), life = 1.6;
      this.run(life, (t) => {
        const drop = U.easeInQuad(Math.min(1, t / 0.12)), out = t > life - 0.35 ? (t - life + 0.35) / 0.35 : 0, cy = T.base.y + 1.8 + (1 - drop) * 6, s = Math.min(1.3, m.scale) * (1 - out) + 0.001;
        v.position.set(T.base.x, cy, -0.9); v.scale.set(0.42 * s, 3.8 * s, 0.2); h.position.set(T.base.x, cy + 0.8 * s, -0.9); h.scale.set(2.4 * s, 0.42 * s, 0.2);
        fv.position.set(T.base.x, T.base.y + 0.03, 0); fv.scale.set(0.5, 0.01, 3.4); fh.position.set(T.base.x, T.base.y + 0.03, -0.4); fh.scale.set(2.4, 0.01, 0.5); fv.material.opacity = fh.material.opacity = 0.7 * Math.min(1, t * 6) * (1 - out);
        hal.position.set(T.base.x, cy + 0.9, -0.8); hal.material.opacity = 0.5 * (1 - out);
        if (Math.random() < 0.5) this.pa(TOA.PT.petal, T.base.x + U.rr(-2, 2), T.base.y + U.rr(3.5, 5), U.rr(-1, 1), U.rr(-0.3, 0.3), -1, 0, 1.6, 0.3, 0.25, WHITE, pal.hot, { rotv: 3, blend: 1 });
      }, bag);
      this.later(0.15, () => { this.ctx.shake(0.4); this.flashSprite(T.base.x, T.base.y + 2.2, -0.4, WHITE, 5, 0.3, 0.6); });
    },
    impact(m, e) { if (e.result === 'evaded') return; this.tpos(m, _a); for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2; for (let k = 0; k < this.fx.n(6); k++) this.pa(TOA.PT.streak, _a.x, _a.y, _a.z + 0.3, Math.cos(a) * U.rr(6, 12), Math.sin(a) * U.rr(6, 12), 0, 0.25, 1, 0.3, m.pal.hot, null, { rot: a }); } this.pop(m, _a.x, _a.y, _a.z, 1, TOA.PT.star); },
  });

  FX('spikecage', { icon: '⛓️',
    // metal spikes burst up in a ring and lean in until their tips meet over the foe's head
    release(m) {
      const C = this.F[m.cs], T = this.F[m.ts], P = TOA.POSES, pal = m.pal, bag = this.bag(); C.play([[0, P.ground], [0.5, P.ground]], { k: 24, hold: 0.4, name: 'strike' });
      const n = 8, sp = []; for (let i = 0; i < n; i++) { const s = bag.solid(G.coneUp, _k.copy(pal.deep).lerp(_k2.setRGB(0.7, 0.7, 0.75), 0.5), { metal: 0.9, rough: 0.25, emissive: pal.main, ei: 0.3 }); s.material.flatShading = true; s.material.needsUpdate = true; sp.push(s); }
      const R = 1.3, top = new V3(), life = 1.7;
      this.run(life, (t) => {
        const g = U.easeOutBack(Math.min(1, t / 0.16)), down = t > life - 0.35 ? U.easeInQuad((t - life + 0.35) / 0.35) : 0;
        top.set(T.base.x, T.base.y + 3.1, 0);
        for (let i = 0; i < n; i++) { const a = (i / n) * 6.283, bx = T.base.x + Math.cos(a) * R, bz = Math.sin(a) * R * 0.8; _a.set(top.x - bx, top.y - T.base.y, top.z - bz); const L = _a.length(); _a.normalize(); sp[i].position.set(bx, T.base.y - down * L, bz); sp[i].quaternion.setFromUnitVectors(_up, _a); sp[i].scale.set(0.2, L * g + 0.001, 0.2); }
        if (t < 0.2) for (let k = 0; k < 3; k++) { const a = Math.random() * 6.283; this.pa(TOA.PT.spark, T.base.x + Math.cos(a) * R, T.base.y + 0.1, Math.sin(a) * R, 0, U.rr(2, 5), 0, 0.3, 0.2, 0, WHITE, pal.main, { grav: 6 }); }
      }, bag);
      this.ctx.shake(0.3);
    },
    impact(m, e) { if (e.result === 'evaded') return; this.tpos(m, _a); this.burstP(TOA.PT.spark, _a.x, _a.y, _a.z, 26, 3, 8, 0.4, 0.22, 0, WHITE, m.pal.main, 4, 1); this.say(m.ts, 'CLANG!', 'pow'); },
  });

  FX('mirrormaze', { icon: '\u{1FA9E}',
    // six tall mirrors ring the foe; a beam of light zig-zags between them, then the glass shatters
    release(m) {
      const C = this.F[m.cs], T = this.F[m.ts], P = TOA.POSES, pal = m.pal, bag = this.bag(); C.play([[0, P.sky], [0.6, P.sky]], { k: 22, hold: 0.4, name: 'strike' });
      const n = 6, panes = [], edges = []; for (let i = 0; i < n; i++) { panes.push(bag.solid(G.box, _k.setRGB(0.8, 0.88, 0.98), { metal: 0.6, rough: 0.1, emissive: _k2.copy(pal.main).lerp(WHITE, 0.5), ei: 0.45, opacity: 0.85 })); edges.push(bag.glow(G.box, pal.main, 0.5)); }
      const z = new Zig(bag, 6, pal.hot, 0.05), pts = []; for (let i = 0; i < n; i++) pts.push(new V3());
      const R = 1.8, life = 1.7; let lit = 0, tick = 0, broke = false;
      this.run(life, (t, dt) => {
        const g = U.easeOutBack(Math.min(1, t / 0.2)), out = t > life - 0.25 ? 1 : 0;
        for (let i = 0; i < n; i++) { const a = (i / n) * 6.283 + t * 0.6, x = T.base.x + Math.cos(a) * R, zz = Math.sin(a) * R * 0.85; panes[i].position.set(x, T.base.y + 1.3, zz); panes[i].rotation.y = -a; panes[i].scale.set(0.06, 2.6 * g * (1 - out) + 0.001, 1.2); edges[i].position.set(x, T.base.y + 1.3, zz); edges[i].rotation.y = -a; edges[i].scale.set(0.1, 2.7 * g * (1 - out) + 0.001, 1.3); edges[i].material.opacity = 0.35 + (i === lit ? 0.5 : 0); pts[i].set(x, T.base.y + 1.3 + Math.sin(i * 2) * 0.4, zz); }
        tick += dt; if (tick > 0.09) { tick = 0; lit = (lit + 2 + Math.floor(Math.random() * 3)) % n; }
        _a.copy(pts[lit]); _b.copy(pts[(lit + 3) % n]); z.set(_a, _b, 0.05, out ? 0 : 1);
        if (out && !broke) { broke = true; for (const p of pts) this.burstP(TOA.PT.shard, p.x, p.y, p.z, 10, 2, 6, 0.7, 0.25, 0.05, WHITE, pal.main, 8, 0.4); }
      }, bag);
    },
    impact(m, e) { if (e.result === 'evaded') return; this.tpos(m, _a); this.flashSprite(_a.x, _a.y, _a.z, WHITE, 3, 0.25); this.say(m.ts, 'WHICH ONE?!', 'pow'); },
  });

  FX('gravityflip', { icon: '\u{1F643}',
    // gravity turns off: rocks and dust fall UP, rings rise, and the foe floats upside down before crashing back
    release(m) {
      const C = this.F[m.cs], T = this.F[m.ts], P = TOA.POSES, pal = m.pal; C.play([[0, P.chSky], [0.1, P.sky], [0.6, P.sky]], { k: 22, hold: 0.4, name: 'strike' });
      let rt = 0;
      this.run(1.5, (t, dt) => {
        for (let k = 0; k < 2; k++) this.pa(Math.random() < 0.5 ? TOA.PT.rock : TOA.PT.dust, T.base.x + U.rr(-2.2, 2.2), T.base.y + 0.1, U.rr(-1.5, 1.5), U.rr(-0.3, 0.3), U.rr(0.5, 1.5), 0, 1.4, 0.25, 0.15, pal.deep, null, { grav: -3, rotv: 3, blend: 1 });
        rt += dt; if (rt > 0.2 && t < 1.2) { rt = 0; const y0 = T.base.y + 0.1; const rg = this.fx.glowMesh(G.ringMidFlat, pal.main, 0.6); if (rg) { let tt = 0; const fx = this.fx; fx.addActor({ update(d2) { tt += d2; rg.position.set(T.base.x, y0 + tt * 3, 0); rg.scale.set(2.2, 1, 2.2); rg.material.opacity = 0.6 * (1 - tt / 1); return tt < 1; }, dispose() { fx.free(rg); } }); } }
      });
    },
    impact(m, e) {
      const T = this.F[m.ts], C = this.F[m.cs]; if (e.result === 'evaded') return;
      if (e.result !== 'blocked' && e.result !== 'reflected') this.flipFighter(T, Math.PI * C.facing * -T.facing, 0.3, 0.7, 0.25);
      this.later(1.2, () => { this.ring(T.base.x, T.base.y + 0.05, 0, m.pal.main, 3.5, 0.4, true); this.burstP(TOA.PT.dust, T.base.x, T.base.y + 0.1, 0, 20, 2, 5, 0.7, 0.5, 1, m.pal.deep, null, 0, 2, 0.4, true); this.ctx.shake(0.4); });
      this.say(m.ts, 'UPSIDE DOWN!', 'pow');
    },
  });

  FX('quakerings', { icon: '\u{1FAA8}',
    // ripples race across the floor from the caster; a row of rocks pops up and down as each ripple passes
    release(m) {
      const C = this.F[m.cs], T = this.F[m.ts], P = TOA.POSES, pal = m.pal, bag = this.bag(); C.play([[0, P.ground], [0.5, P.ground]], { k: 24, hold: 0.4, name: 'strike' });
      const x0 = C.base.x + C.facing * 0.8, x1 = T.base.x + C.facing * 1.6, n = 14, rocks = [], fy = Math.min(C.base.y, T.base.y);
      const rc = _k.copy(pal.deep).lerp(_k2.setRGB(0.5, 0.42, 0.35), 0.5);
      for (let i = 0; i < n; i++) { const r = bag.solid(G.dodeca, rc, { rough: 0.9, emissive: pal.main, ei: 0.15 }); r.material.flatShading = true; r.material.needsUpdate = true; rocks.push({ r, x: x0 + (x1 - x0) * (i / (n - 1)), z: U.rr(-0.9, 0.9), s: U.rr(0.2, 0.4), spin: U.rr(0, 6) }); }
      for (let k = 0; k < 3; k++) this.later(k * 0.18, () => this.ring(x0, fy + 0.05, 0, pal.main, Math.abs(x1 - x0) + 1, 0.5, true));
      this.run(1.2, (t) => {
        for (const o of rocks) { let h = 0; for (let k = 0; k < 3; k++) { const front = x0 + (x1 - x0) * ((t - k * 0.18) / 0.5); const d = Math.abs(o.x - front); if (d < 0.8) h = Math.max(h, (1 - d / 0.8) * 0.9); } o.r.position.set(o.x, fy + h - 0.15, o.z); o.r.rotation.set(o.spin + t * 3, o.spin, 0); o.r.scale.setScalar(o.s * (t > 1 ? (1.2 - t) / 0.2 : 1) + 0.001); }
        if (Math.random() < 0.5) { const front = x0 + (x1 - x0) * Math.min(1, t / 0.5); this.pa(TOA.PT.dust, front, fy + 0.1, U.rr(-1, 1), 0, U.rr(1, 2), 0, 0.7, 0.4, 0.9, pal.deep, null, { blend: 1 }); }
      }, bag);
      this.ctx.shake(0.4);
    },
    impact(m, e) { if (e.result === 'evaded') return; const T = this.F[m.ts]; T.moveTo(0, 0.6, 0, 0.15, 0, U.easeOutQuad, () => T.moveTo(0, 0, 0, 0.2, 0, U.easeInQuad)); this.tpos(m, _a); this.pop(m, _a.x, _a.y - 0.5, _a.z, 0.8, TOA.PT.rock); },
  });

  FX('starfall', { icon: '\u{1F320}',
    // a dozen shooting stars streak down at a slant with sparkling tails and twinkle where they land
    release(m) {
      const C = this.F[m.cs], T = this.F[m.ts], P = TOA.POSES, pal = m.pal; C.play([[0, P.sky], [0.5, P.sky]], { k: 22, hold: 0.5, name: 'strike' });
      const n = 12, win = Math.max(0.3, m.travel);
      this.volley(m, { n, dur: (i) => (i === 0 ? win : U.rr(0.35, 0.55)), gap: win / n,
        from: (i, o) => o.set(T.base.x - C.facing * U.rr(2.5, 5) + U.rr(-1, 1), U.rr(6.2, 7.4), U.rr(-2, 0)),
        to: (i, o) => { if (i === 0) this.tpos(m, o); else o.set(T.base.x + U.rr(-2.6, 2.6), T.base.y + 0.15, U.rr(-1.6, 1.4)); },
        make: (bag, i) => ({ d: 0, i }),
        pose: (o, p, d, t, u, i) => { this.dot(TOA.PT.star, p.x, p.y, p.z, (i === 0 ? 1.1 : 0.6) * Math.min(1.6, m.scale), pal.hot, 1, t * 8); this.pa(TOA.PT.star, p.x, p.y, p.z, -d.x * 2 + U.rr(-0.5, 0.5), -d.y * 2, U.rr(-0.5, 0.5), 0.5, 0.3, 0.02, pal.hot, pal.main); this.pa(TOA.PT.spark, p.x, p.y, p.z, -d.x, -d.y, 0, 0.3, 0.35, 0.02, WHITE, pal.main); },
        land: (i, p) => { this.burstP(TOA.PT.star, p.x, p.y, p.z, 10, 1, 4, 0.6, 0.3, 0.03, pal.hot, pal.main, 2, 1); this.ring(p.x, T.base.y + 0.05, p.z, pal.main, 1.4, 0.3, true); },
      });
    },
    impact(m, e) { if (e.result === 'evaded') return; this.tpos(m, _a); this.pop(m, _a.x, _a.y, _a.z, 1.1, TOA.PT.star); },
  });

  FX('eclipse', { icon: '\u{1F311}',
    // the sky darkens; a black moon slides across a sun high above the foe; a ring of corona flares, and dark light rains down
    charge(m) {
      const T = this.F[m.ts], pal = m.pal, bag = this.bag(), sun = bag.glow(G.sphere, _k.setRGB(1, 0.92, 0.6), 1), sh = bag.halo(_k.setRGB(1, 0.85, 0.5), 5, 0.8), moon = bag.rig(this.fx.blackSpheres), cor = bag.glow(G.ringThin, pal.hot, 0.9), ch = bag.halo(pal.main, 6, 0.7);
      this.ctx.dark(1, m.charge + 1.8);
      let hitT = -1;
      this.run(m.charge + 2.5, (t, dt) => {
        const u = Math.min(1, t / Math.max(0.3, m.charge)), cx = T.base.x - this.F[m.cs].facing * 1.2, cy = 5.2, cz = -3, R = 1.0;
        if (m.impacted && hitT < 0) hitT = t; const out = hitT >= 0 ? Math.min(1, (t - hitT) / 0.9) : 0;
        sun.position.set(cx, cy, cz - 0.1); sun.scale.setScalar(R * (1 - out) + 0.001); sh.position.set(cx, cy, cz - 0.2); sh.material.opacity = 0.8 * (1 - u * 0.7) * (1 - out);
        moon.mesh.position.set(cx + (1 - U.easeOutCubic(u)) * 3 * R, cy, cz + 0.2); moon.mesh.scale.setScalar(R * 1.02 * (1 - out) + 0.001);
        const full = U.clamp((u - 0.8) * 5, 0, 1); cor.position.set(cx, cy, cz + 0.25); cor.quaternion.copy(this.ctx.camera.quaternion); cor.scale.setScalar(R * (1.15 + Math.sin(t * 9) * 0.05)); cor.material.opacity = full * (1 - out);
        ch.position.set(cx, cy, cz); ch.material.opacity = full * 0.7 * (1 - out);
        if (hitT >= 0 && t - hitT < 0.6) for (let k = 0; k < 3; k++) this.pa(TOA.PT.void, cx + U.rr(-1.2, 1.2), cy - 0.5, cz + U.rr(0, 2.5), U.rr(-0.5, 0.5), -9, 1.2, 0.8, 0.3, 0.1, pal.main, null, { blend: 1 });
        return !m.cancelled && out < 1;
      }, bag);
    },
    release(m) { const C = this.F[m.cs], P = TOA.POSES; C.play([[0, P.chSky], [0.1, P.sky], [0.6, P.sky]], { k: 22, hold: 0.4, name: 'strike' }); },
    impact(m, e) { const T = this.F[m.ts]; this.ring(T.base.x, T.base.y + 0.05, 0, m.pal.main, 4, 0.6, true); if (e.result === 'evaded') return; this.tpos(m, _a); this.burstP(TOA.PT.void, _a.x, _a.y, _a.z, 36, 1, 5, 1, 0.4, 0.1, m.pal.main, null, -1, 1.5); this.flashSprite(_a.x, _a.y, _a.z, m.pal.hot, 3, 0.3); },
  });

  FX('fireworkshow', { icon: '\u{1F386}',
    // rockets whoosh up from the caster's feet and pop into colourful star shells over the foe, the last one right on them
    charge(m) {
      const C = this.F[m.cs], T = this.F[m.ts], pal = m.pal, n = 5;
      for (let i = 0; i < n; i++) this.later(m.charge * 0.35 + i * (m.charge * 0.13), () => {
        if (m.cancelled) return;
        const bag = this.bag(), r = bag.glow(G.sphere, pal.hot, 1), x0 = C.base.x + C.facing * 0.6, y0 = C.base.y + 0.3, bx = T.base.x + U.rr(-1.8, 1.4), by = T.base.y + U.rr(3.2, 5.2), bz = U.rr(-1.5, 0.5), col = _k.copy(RAINBOW[(i * 2) % 6]).lerp(pal.main, 0.3).clone(), dur = 0.45;
        this.run(dur, (t) => { const u = t / dur; const x = x0 + (bx - x0) * u, y = y0 + (by - y0) * U.easeOutQuad(u), z = bz * u; r.position.set(x, y, z); r.scale.setScalar(0.1); this.pa(TOA.PT.spark, x, y, z, U.rr(-0.5, 0.5), -2, U.rr(-0.5, 0.5), 0.4, 0.2, 0.02, _k2.setRGB(1, 0.85, 0.5), col); }, bag,
          () => { this.burstP(TOA.PT.spark, bx, by, bz, 50, 4, 7, 1.2, 0.28, 0.04, WHITE, col, 3, 1.2); this.burstP(TOA.PT.star, bx, by, bz, 14, 2, 4, 1.3, 0.3, 0.05, col, null, 2, 1); this.flashSprite(bx, by, bz, col, 3, 0.25); this.fx.flash(bx, by, bz + 1, col, 4, 0.4); });
      });
    },
    release(m) { const C = this.F[m.cs], P = TOA.POSES; C.play([[0, P.victory2], [0.6, P.victory2]], { k: 18, hold: 0.4, name: 'strike' }); },
    impact(m, e) { if (e.result === 'evaded') return; this.tpos(m, _a); this.burstP(TOA.PT.spark, _a.x, _a.y, _a.z, 60, 4, 9, 1, 0.3, 0.04, WHITE, m.pal.main, 3, 1.2); this.pop(m, _a.x, _a.y, _a.z, 1.2); this.say(m.ts, 'KA-BOOM!', 'pow'); },
  });

  FX('flashbang', { icon: '\u{1F4A1}',
    // a little canister clatters at the foe's feet, then a blinding white flash and ringing ears
    charge(m) { const C = this.F[m.cs], bag = this.bag(), can = bag.solid(G.cyl, _k.setRGB(0.25, 0.27, 0.3), { metal: 0.7, rough: 0.3, emissive: m.pal.main, ei: 0.3 });
      this.run(m.charge + 0.3, () => { C.handPos(_a, false); can.position.copy(_a); can.scale.set(0.1, 0.22, 0.1); can.rotation.z = 0.4; return m.phase === 'charge' && !m.cancelled; }, bag); },
    release(m) {
      const C = this.F[m.cs], T = this.F[m.ts], P = TOA.POSES, bag = this.bag(), can = bag.solid(G.cyl, _k.setRGB(0.25, 0.27, 0.3), { metal: 0.7, rough: 0.3, emissive: m.pal.main, ei: 0.3 });
      C.play([[0, P.throw], [0.4, P.throw]], { k: 28, hold: 0.2, name: 'strike' });
      C.handPos(_a, false); const a = _a.clone(), b = new V3(T.base.x - C.facing * 0.4, T.base.y + 0.15, 0.3), dur = Math.max(0.15, m.travel);
      this.run(dur + 0.05, (t) => { const u = Math.min(1, t / dur); can.position.copy(a).lerp(b, u); can.position.y += Math.sin(u * Math.PI) * 0.8; can.rotation.z = t * 20; can.scale.set(0.1, 0.22, 0.1); }, bag);
    },
    impact(m, e) {
      const T = this.F[m.ts], pal = m.pal; T.headPos(_a);
      this.flashSprite(_a.x, _a.y - 0.5, 0.5, WHITE, 5.5, 0.6, 1); this.ring(_a.x, _a.y - 0.5, 0.4, WHITE, 5, 0.4, false); this.ctx.flash(0.35, WHITE); this.fx.flash(_a.x, _a.y, 1.5, WHITE, 10, 0.6);
      this.burstP(TOA.PT.flare, _a.x, _a.y - 0.4, 0.4, 14, 3, 8, 0.4, 1.2, 0.2, WHITE, pal.hot, 0, 2);
      if (e.result !== 'evaded') { for (let k = 0; k < 3; k++) this.later(0.15 + k * 0.15, () => { T.headPos(_b); this.ring(_b.x, _b.y, _b.z, WHITE, 1.2, 0.3, false); }); this.say(m.ts, 'BANG! *eeeee*', 'pow'); }
    },
  });

  FX('sizeswap', { icon: '↕️',
    // two swirling streams swap places: the caster pumps up big while the foe shrinks
    release(m) {
      const C = this.F[m.cs], T = this.F[m.ts], P = TOA.POSES, pal = m.pal, bag = this.bag(); C.play([[0, P.wave], [0.6, P.power]], { k: 20, hold: 0.4, name: 'strike' });
      const up = bag.emoji('⬆️', 1, false), dn = bag.emoji('⬇️', 1, false);
      this.run(1.4, (t) => {
        C.chestPos(_a); T.chestPos(_b); const o = t > 1.1 ? (1.4 - t) / 0.3 : Math.min(1, t * 5);
        up.position.set(_a.x, _a.y + 1.6 + t * 0.4, _a.z); up.material.opacity = o; dn.position.set(_b.x, _b.y + 1.6 - t * 0.3, _b.z); dn.material.opacity = o;
        if (t < 0.8) for (let k = 0; k < 2; k++) { const u = Math.random(), s = k ? 1 : -1, a = u * 12 + t * 10; _c.copy(k ? _a : _b).lerp(k ? _b : _a, u); _c.y += Math.sin(a) * 0.4; _c.z += Math.cos(a) * 0.4; this.pa(TOA.PT.spark, _c.x, _c.y, _c.z, s * C.facing * 2, 0, 0, 0.3, 0.3, 0.05, k ? pal.main : pal.alt, pal.hot); }
      }, bag);
      if (!C.tf) { C.scaleBuff = 1.3; this.later(1.8, () => { if (!C.tf) C.scaleBuff = 1; }); }
      this.ring(C.base.x, C.base.y + 0.05, 0, pal.main, 2.5, 0.4, true);
    },
    impact(m, e) { if (e.result === 'evaded') return; const T = this.F[m.ts]; this.ring(T.base.x, T.base.y + 0.05, 0, m.pal.alt, 2.5, 0.4, true); this.tpos(m, _a); this.pop(m, _a.x, _a.y, _a.z, 0.7); this.say(m.ts, 'SHRINK!', 'pow'); },
  });

  // ------------------------------------------------------------------ summon specials
  FX('skeletonarmy', { icon: '\u{1F480}',
    // graves crack open in a row, skeletons climb out of the floor and march on the foe, then clatter into bones
    release(m) {
      const C = this.F[m.cs], T = this.F[m.ts], P = TOA.POSES, pal = m.pal, bag = this.bag(), n = 6, sk = [];
      C.play([[0, P.ground], [0.15, P.summon], [0.6, P.summon]], { k: 20, hold: 0.4, name: 'strike' });
      const fy = Math.min(C.base.y, T.base.y), x0 = C.base.x + C.facing * 1.3, dur = Math.max(0.45, m.travel), sz = 0.85 * Math.min(1.5, m.scale);
      for (let i = 0; i < n; i++) { const c = bag.glow(G.planeFlat, pal.main, 0.9); this.fx.glowMap(c, this.fx.tex.crack); sk.push({ head: bag.emoji('\u{1F480}', sz, C.facing > 0), bone: bag.emoji('\u{1F9B4}', sz * 0.8, false), crack: c, x: x0 + C.facing * (i % 3) * 0.7, z: (i - 2.5) * 0.55, t0: i * 0.05, ph: Math.random() * 6, done: false }); }
      this.run(dur + 0.5, (t) => {
        for (const s of sk) {
          const k = t - s.t0, rise = U.clamp(k / 0.15, 0, 1), u = U.clamp((k - 0.12) / (dur - 0.12 - s.t0 * 0.5), 0, 1);
          const x = s.x + (T.base.x - C.facing * 0.4 - s.x) * u, y = fy - 0.6 + rise * 1.15 + Math.abs(Math.sin(k * 14 + s.ph)) * 0.15 * (u > 0 && u < 1 ? 1 : 0), z = s.z * (1 - u * 0.7);
          s.crack.position.set(s.x, fy + 0.04, s.z); s.crack.scale.set(1.1 * rise + 0.001, 1, 1.1 * rise + 0.001); s.crack.material.opacity = 0.9 * Math.max(0, 1 - Math.max(0, k - 0.3) / 0.3);
          const vis = k > 0 && !s.done; s.head.visible = s.bone.visible = vis;
          s.head.position.set(x, y + sz * 0.35, z); s.head.material.rotation = Math.sin(k * 12 + s.ph) * 0.15; s.bone.position.set(x, y - sz * 0.25, z - 0.01); s.bone.material.rotation = Math.PI / 2 + Math.sin(k * 14) * 0.3;
          if (k > 0 && k < 0.15 && Math.random() < 0.5) this.pa(TOA.PT.dust, s.x, fy + 0.1, s.z, U.rr(-1, 1), U.rr(1, 2), 0, 0.6, 0.4, 0.8, pal.deep, null, { blend: 1 });
          if (u >= 1 && !s.done) { s.done = true; this.burstP(TOA.PT.shard, x, y, z, 12, 2, 5, 0.7, 0.2, 0.05, WHITE, _k.setRGB(0.85, 0.85, 0.8), 10, 0.3); }
        }
      }, bag);
    },
    impact(m, e) { if (e.result === 'evaded') return; this.tpos(m, _a); this.pop(m, _a.x, _a.y, _a.z, 1); this.say(m.ts, 'RATTLE RATTLE!', 'pow'); },
  });

  FX('kraken', { icon: '\u{1F419}',
    // a dark pool opens under the foe; four thick tentacles burst up, curl, and slam down on them
    release(m) {
      const C = this.F[m.cs], T = this.F[m.ts], P = TOA.POSES, pal = m.pal, bag = this.bag(); C.play([[0, P.ground], [0.5, P.ground]], { k: 24, hold: 0.4, name: 'strike' });
      const pool = bag.solid(G.discFlat, _k.copy(pal.deep).multiplyScalar(0.25), { rough: 0.05, metal: 0.4, emissive: pal.main, ei: 0.15 }), rim = bag.glow(G.ringFlat, pal.main, 0.8);
      const nt = 4, ns = 10, tent = [], tc = _k.copy(pal.deep).lerp(_k2.setRGB(0.45, 0.15, 0.5), 0.45).clone();
      for (let i = 0; i < nt; i++) { const segs = []; for (let s = 0; s < ns; s++) segs.push(bag.solid(G.sphere, tc, { emissive: pal.main, ei: 0.2, rough: 0.4 })); tent.push({ segs, a: (i / nt) * 6.283 + 0.4, ph: i * 1.3 }); }
      const life = 1.7, sc = Math.min(1.5, m.scale);
      this.run(life, (t) => {
        const tx = T.base.x, ty = T.base.y, g = U.easeOutBack(Math.min(1, t / 0.2)), out = t > life - 0.35 ? (t - life + 0.35) / 0.35 : 0;
        pool.position.set(tx, ty + 0.02, 0); pool.scale.set(2.2 * g * (1 - out) + 0.001, 1, 1.7 * g * (1 - out) + 0.001); rim.position.set(tx, ty + 0.03, 0); rim.scale.set(2.3 * g, 1, 1.8 * g); rim.material.opacity = 0.8 * (1 - out);
        const slam = U.clamp((t - 0.25) / 0.15, 0, 1) * (1 - U.clamp((t - 1.1) / 0.3, 0, 1));
        for (const tn of tent) {
          const bx = tx + Math.cos(tn.a) * 1.5, bz = Math.sin(tn.a) * 1.1, rise = U.clamp(t / 0.25, 0, 1) * (1 - out);
          for (let s = 0; s < ns; s++) {
            const k = s / (ns - 1), up = Math.sin(k * Math.PI * 0.5) * 3.2 * sc * rise, curl = Math.sin(k * 3 + t * 5 + tn.ph) * 0.35 * k;
            let x = bx + curl, y = ty - 0.3 + up, z = bz;
            const pull = slam * k * k; x += (tx - bx) * pull; z += (0 - bz) * pull; y = y + (ty + 1.2 - y) * pull * 0.85;
            tn.segs[s].position.set(x, y, z); tn.segs[s].scale.setScalar((0.32 - k * 0.22) * sc * rise + 0.001);
          }
        }
        if (Math.random() < 0.5) this.pa(TOA.PT.droplet, tx + U.rr(-1.6, 1.6), ty + 0.1, U.rr(-1, 1), U.rr(-1, 1), U.rr(2, 5), 0, 0.6, 0.15, 0.05, pal.hot, null, { grav: 9 });
      }, bag);
      this.later(0.4, () => { this.ctx.shake(0.5); this.ring(T.base.x, T.base.y + 0.05, 0, pal.main, 4, 0.5, true); });
    },
    impact(m, e) { if (e.result === 'evaded') return; this.tpos(m, _a); this.burstP(TOA.PT.droplet, _a.x, _a.y, _a.z, 30, 2, 6, 0.8, 0.25, 0.05, m.pal.hot, m.pal.main, 8, 0.5); },
  });

  FX('phoenixdive', { icon: '\u{1F985}',
    // a firebird with flapping wings of flame swoops out of the sky and dives into the foe in a pillar of fire
    release(m) {
      const C = this.F[m.cs], T = this.F[m.ts], P = TOA.POSES, pal = m.pal; C.play([[0, P.summon], [0.6, P.summon]], { k: 20, hold: 0.4, name: 'strike' });
      const sc = Math.min(1.6, m.scale), side = new V3(), up2 = new V3(), tip = new V3();
      this.volley(m, { n: 1, dur: Math.max(0.5, m.travel),
        from: (i, o) => o.set(C.base.x - C.facing * 1.5, 6.4, -2.2),
        path: () => (a, b, u, o) => { const cx = (a.x + b.x) / 2, cy = b.y + 2.6, w = 1 - u; o.set(w * w * a.x + 2 * w * u * cx + u * u * b.x, w * w * a.y + 2 * w * u * cy + u * u * b.y, w * w * a.z + 2 * w * u * 0 + u * u * b.z); return o; },
        trail: [pal.main, 0.7 * sc],
        make: (bag) => { const o = { body: bag.glow(G.sphere, pal.hot, 1), h: bag.halo(pal.main, 3 * sc, 0.8), w: [] }; for (let k = 0; k < 6; k++) o.w.push(bag.glow(G.link, k % 3 ? pal.main : pal.hot, 0.85)); return o; },
        pose: (o, p, d, t) => {
          o.body.position.copy(p); o.body.scale.set(0.35 * sc, 0.3 * sc, 0.3 * sc); o.h.position.copy(p);
          side.crossVectors(d, _up); if (side.lengthSq() < 1e-4) side.set(0, 0, 1); side.normalize(); up2.crossVectors(side, d).normalize();
          const flap = Math.sin(t * 16) * 0.8;
          for (let k = 0; k < 6; k++) { const s = k < 3 ? 1 : -1, j = k % 3, span = (1.1 + j * 0.25) * sc; tip.copy(p).addScaledVector(side, s * span * Math.cos(flap * 0.6)).addScaledVector(up2, Math.sin(flap) * span * 0.7 + (j - 1) * 0.25 * sc).addScaledVector(d, -j * 0.35 * sc); seg(o.w[k], p.x, p.y, p.z, tip.x, tip.y, tip.z, (0.16 - j * 0.03) * sc); }
          for (let k = 0; k < 3; k++) this.pa(TOA.PT.flame, p.x + U.rr(-0.4, 0.4) * sc, p.y + U.rr(-0.3, 0.3) * sc, p.z + U.rr(-0.4, 0.4) * sc, -d.x * 3 + U.rr(-1, 1), -d.y * 3 + U.rr(0, 1.5), U.rr(-1, 1), 0.5, 0.6 * sc, 0.1, pal.hot, pal.main);
        },
      });
    },
    impact(m, e) {
      const T = this.F[m.ts], pal = m.pal, x = e.result === 'evaded' ? T.base.x + this.F[m.cs].facing * 1.5 : T.base.x;
      this.run(0.8, (t) => { for (let k = 0; k < this.fx.n(5); k++) this.pa(TOA.PT.flame, x + U.rr(-0.5, 0.5), T.base.y + 0.2, U.rr(-0.5, 0.5), U.rr(-0.5, 0.5), U.rr(6, 10), U.rr(-0.5, 0.5), 0.7, 0.8, 0.2, pal.hot, pal.main); });
      this.ring(x, T.base.y + 0.05, 0, pal.main, 4.5, 0.6, true); this.burstP(TOA.PT.ember, x, T.base.y + 1, 0, 40, 3, 9, 1.2, 0.18, 0.03, pal.hot, pal.main, 4, 0.8);
      if (e.result !== 'evaded') { this.tpos(m, _a); this.impactBurst(m, _a.x, _a.y, _a.z, 1.2); }
      this.ctx.shake(0.6);
    },
  });

  FX('hydra', { icon: '\u{1F40D}',
    // three serpent necks rise out of a pool between the fighters and strike at the foe one after another
    release(m) {
      const C = this.F[m.cs], T = this.F[m.ts], P = TOA.POSES, pal = m.pal, bag = this.bag(); C.play([[0, P.summon], [0.6, P.summon]], { k: 20, hold: 0.4, name: 'strike' });
      const fy = Math.min(C.base.y, T.base.y), ax = C.base.x + (T.base.x - C.base.x) * 0.35, sc = Math.min(1.5, m.scale), dur = Math.max(0.45, m.travel);
      const pool = bag.solid(G.discFlat, _k.copy(pal.deep).multiplyScalar(0.3), { rough: 0.05, metal: 0.4, emissive: pal.main, ei: 0.2 });
      const necks = []; for (let i = 0; i < 3; i++) { const beads = []; for (let s = 0; s < 13; s++) beads.push(bag.solid(G.sphere, _k.copy(pal.deep).lerp(pal.main, s / 13), { emissive: pal.main, ei: 0.3, rough: 0.5 })); necks.push({ beads, head: bag.emoji('\u{1F40D}', 1.0 * sc, C.facing > 0), z: (i - 1) * 0.9, hit: dur * 0.7 + i * 0.12, ph: i * 2 }); }
      const A = new V3(), H = new V3(), Q = new V3();
      this.run(dur + 0.9, (t) => {
        const out = t > dur + 0.6 ? (t - dur - 0.6) / 0.3 : 0, g = Math.min(1, t / 0.25) * (1 - out);
        pool.position.set(ax, fy + 0.02, 0); pool.scale.set(1.6 * g + 0.001, 1, 1.4 * g + 0.001);
        for (const nk of necks) {
          A.set(ax, fy - 0.2, nk.z);
          const idle = _a.set(ax + C.facing * 0.4 + Math.sin(t * 3 + nk.ph) * 0.3, fy + 3.0 * sc + Math.cos(t * 4 + nk.ph) * 0.2, nk.z);
          const strike = U.clamp(1 - Math.abs(t - nk.hit) / 0.16, 0, 1); this.tpos(m, _b); if (m.result === 'evaded') this.missed(m, _b);
          H.copy(idle).lerp(_b, U.easeOutCubic(strike)); H.y = fy + (H.y - fy) * g;
          Q.set((A.x + H.x) / 2 - C.facing * 0.6, Math.max(A.y, H.y) + 0.6, nk.z);
          for (let s = 0; s < 13; s++) { const u = s / 12, w = 1 - u; nk.beads[s].position.set(w * w * A.x + 2 * w * u * Q.x + u * u * H.x, w * w * A.y + 2 * w * u * Q.y + u * u * H.y, w * w * A.z + 2 * w * u * Q.z + u * u * H.z); nk.beads[s].scale.setScalar((0.3 - u * 0.12) * sc * g + 0.001); }
          nk.head.position.copy(H); nk.head.material.opacity = g; nk.head.material.rotation = strike * 0.4 * -C.facing;
          if (strike > 0.95 && !nk.bit) { nk.bit = true; if (m.result !== 'evaded') this.burstP(this.ptype(m.r.particle), H.x, H.y, H.z, 12, 2, 5, 0.5, 0.3, 0.05, pal.hot, pal.main, 2, 1); }
          if (Math.random() < 0.3) this.pa(TOA.PT.goo, H.x, H.y - 0.2, H.z, 0, -1, 0, 0.6, 0.12, 0.05, pal.main, null, { grav: 8 });
        }
      }, bag);
    },
    impact(m, e) { if (e.result === 'evaded') return; this.tpos(m, _a); this.pop(m, _a.x, _a.y, _a.z, 1); this.say(m.ts, 'HISSS!', 'pow'); },
  });

  FX('mechfist', { icon: '\u{1F9BE}',
    // a giant armoured robot fist rockets out of a portal behind the caster, flames roaring out the back
    release(m) {
      const C = this.F[m.cs], T = this.F[m.ts], P = TOA.POSES, pal = m.pal; C.play([[0, P.punch], [0.6, P.punch]], { k: 26, hold: 0.4, name: 'strike' });
      const S = 1.3 * Math.min(1.5, m.scale), f = C.facing, metal = _k.copy(pal.main).lerp(_k2.setRGB(0.6, 0.62, 0.68), 0.6).clone();
      this.burstP(TOA.PT.spark, C.base.x - f * 1.5, C.base.y + 2, -0.5, 20, 2, 5, 0.4, 0.3, 0.02, pal.hot, pal.main);
      this.volley(m, { n: 1, dur: Math.max(0.4, m.travel),
        from: (i, o) => o.set(C.base.x - f * 1.5, C.base.y + 2.2, -0.6), to: (i, o) => this.tpos(m, o), path: () => PATH.arc(0.6),
        make: (bag) => { const o = { parts: [] }; const opt = { metal: 0.9, rough: 0.3, emissive: pal.main, ei: 0.25 };
          o.parts.push([bag.solid(G.box, metal, opt), 0, 0, 0, 0.9, 0.85, 0.8]);
          for (let k = 0; k < 4; k++) o.parts.push([bag.solid(G.box, metal, opt), 0.55, 0.3 - k * 0.2, 0, 0.3, 0.18, 0.72]);
          o.parts.push([bag.solid(G.box, metal, opt), 0.3, -0.45, 0.35, 0.45, 0.2, 0.2]);
          o.parts.push([bag.glow(G.box, pal.hot, 0.9), -0.48, 0, 0, 0.08, 0.7, 0.7]); o.h = bag.halo(pal.main, 2.5, 0.5); return o; },
        pose: (o, p, d, t) => { const wob = Math.sin(t * 30) * 0.03; for (const q of o.parts) { q[0].position.set(p.x + q[1] * f * S, p.y + (q[2] + wob) * S, p.z + q[3] * S); q[0].scale.set(q[4] * S, q[5] * S, q[6] * S); q[0].rotation.set(0, 0, 0); } o.h.position.copy(p);
          for (let k = 0; k < 3; k++) this.pa(TOA.PT.flame, p.x - f * 0.6 * S, p.y + U.rr(-0.3, 0.3) * S, p.z + U.rr(-0.3, 0.3) * S, -f * U.rr(5, 9), U.rr(-0.5, 0.5), U.rr(-0.5, 0.5), 0.3, 0.7 * S, 0.1, _k.setRGB(1, 0.85, 0.4), pal.main, { rot: Math.PI / 2 * f });
          if (Math.random() < 0.4) this.pa(TOA.PT.smoke, p.x - f * 0.9 * S, p.y, p.z, -f, 0.5, 0, 0.8, 0.5, 1.4, _k.setRGB(0.5, 0.5, 0.55), null, { blend: 1, a: 0.6 }); },
      });
    },
    impact(m, e) { if (e.result === 'evaded') return; this.tpos(m, _a); this.ring(_a.x, _a.y, _a.z, m.pal.main, 4, 0.35, false); this.burstP(TOA.PT.shard, _a.x, _a.y, _a.z, 18, 3, 8, 0.6, 0.2, 0.05, WHITE, m.pal.main, 8, 0.5); this.pop(m, _a.x, _a.y, _a.z, 1.4); this.say(m.ts, 'ROCKET POW!', 'pow'); },
  });

  FX('skyhand', { icon: '✋',
    // a giant hand comes down out of the clouds, its shadow growing on the floor, and squashes the foe flat
    release(m) {
      const C = this.F[m.cs], T = this.F[m.ts], P = TOA.POSES, pal = m.pal, bag = this.bag(); C.play([[0, P.sky], [0.6, P.sky]], { k: 22, hold: 0.5, name: 'strike' });
      const S = 4.2 * Math.min(1.4, m.scale), hand = bag.emoji('✋', S, false), gl = bag.halo(pal.main, S * 1.6, 0.6), shade = this.fx.darkSprite ? this.fx.darkSprite(1) : null, dur = Math.max(0.35, m.travel);
      this.cloud(T.base.x, 7.2, -1.5, 12, _k.setRGB(0.9, 0.9, 0.95), 1.5, 3, 1.5, 1.2);
      let hitT = -1;
      this.run(dur + 1.3, (t) => {
        if (m.impacted && hitT < 0) hitT = t;
        const u = Math.min(1, t / dur), back = hitT >= 0 ? U.clamp((t - hitT - 0.35) / 0.6, 0, 1) : 0, y = 7.5 + (T.base.y + 2.0 + S * 0.22 - 7.5) * U.easeInQuad(u) + back * 6;
        hand.position.set(T.base.x, y, 0.1); hand.material.rotation = Math.PI; hand.material.opacity = 1 - back; gl.position.set(T.base.x, y, -0.2); gl.material.opacity = 0.6 * (1 - back);
        if (shade) { shade.position.set(T.base.x, T.base.y + 0.05, 0.2); const k = 0.6 + u * 2.4 * (1 - back); shade.scale.set(k * 1.4, k * 0.5, 1); shade.material.opacity = 0.6 * u * (1 - back); }
      }, bag, () => { if (shade) this.fx.free(shade); });
    },
    impact(m, e) {
      const T = this.F[m.ts], pal = m.pal; this.ring(T.base.x, T.base.y + 0.05, 0, pal.main, 5, 0.5, true); this.burstP(TOA.PT.dust, T.base.x, T.base.y + 0.1, 0, 30, 2, 6, 0.8, 0.5, 1.2, _k.setRGB(0.8, 0.78, 0.72), null, 0, 2, 0.3, true); this.ctx.shake(0.7);
      if (e.result !== 'evaded') { T.moveTo(T.off.x, -0.25, 0, 0.08, 0, U.easeOutQuad, () => this.later(0.3, () => T.moveTo(0, 0, 0, 0.25, 0))); this.tpos(m, _a); this.pop(m, _a.x, _a.y + 0.6, _a.z, 1.1, TOA.PT.star); this.say(m.ts, 'SQUISH!', 'pow'); }
    },
  });

  FX('ghostparade', { icon: '\u{1F47B}',
    // a conga line of ghosts loops round and round the foe, wobbling, then they all dive in at once
    release(m) {
      const C = this.F[m.cs], T = this.F[m.ts], P = TOA.POSES, pal = m.pal, bag = this.bag(), n = 7, gs = [], dur = Math.max(0.5, m.travel + 0.2);
      C.play([[0, P.summon], [0.6, P.summon]], { k: 20, hold: 0.4, name: 'strike' });
      for (let i = 0; i < n; i++) gs.push({ s: bag.emoji('\u{1F47B}', 0.9 * Math.min(1.5, m.scale), C.facing > 0), g: bag.halo(pal.main, 1.5, 0.4) });
      const sx = C.base.x + C.facing * 1.2;
      this.run(dur + 0.3, (t) => {
        for (let i = 0; i < n; i++) {
          const k = Math.max(0, t - i * 0.05), u = Math.min(1, k / dur), a = k * 5 - i * 0.55, R = 2.2 * Math.sin(Math.min(1, u * 1.6) * Math.PI * 0.5) * (1 - U.easeInQuad(Math.max(0, (u - 0.7) / 0.3)));
          const cx = sx + (T.base.x - sx) * Math.min(1, u * 2.2), x = cx + Math.cos(a) * R, y = T.base.y + 1.6 + Math.sin(k * 7 + i) * 0.3, z = Math.sin(a) * R * 0.7;
          const g = gs[i]; g.s.visible = k > 0; g.s.position.set(x, y, z); g.s.material.opacity = 0.8 * (t > dur ? Math.max(0, 1 - (t - dur) / 0.25) : 1); g.s.material.rotation = Math.sin(k * 6) * 0.2; g.g.position.set(x, y, z - 0.1);
          if (Math.random() < 0.2) this.pa(TOA.PT.puff, x, y - 0.3, z, 0, 0.3, 0, 0.7, 0.4, 0.9, _k.copy(pal.main).lerp(WHITE, 0.5), null, { blend: 1, a: 0.4 });
        }
      }, bag);
    },
    impact(m, e) { if (e.result === 'evaded') return; this.tpos(m, _a); this.cloud(_a.x, _a.y, _a.z, 8, _k.copy(m.pal.main).lerp(WHITE, 0.5), 0.5, 1.4, 0.9, 0.5); this.say(m.ts, 'BOO!', 'pow'); },
  });

  FX('wolfpack', { icon: '\u{1F43A}',
    // wolves charge in from BOTH sides at once and pounce on the foe in leaping arcs
    release(m) {
      const C = this.F[m.cs], T = this.F[m.ts], P = TOA.POSES, pal = m.pal, bag = this.bag(), dur = Math.max(0.45, m.travel), fy = Math.min(C.base.y, T.base.y);
      C.play([[0, P.summon], [0.6, P.summon]], { k: 20, hold: 0.4, name: 'strike' });
      const wolves = [], sz = 1.3 * Math.min(1.5, m.scale);
      for (let i = 0; i < 5; i++) { const far = i >= 3; wolves.push({ s: bag.emoji('\u{1F43A}', sz, far ? C.facing < 0 : C.facing > 0), x0: far ? T.base.x + C.facing * U.rr(4, 5) : C.base.x + C.facing * U.rr(0.6, 1.8), z: (i % 3 - 1) * 0.9 + (far ? 0.4 : 0), d: dur * U.rr(0.9, 1.05), ph: Math.random() * 6, landed: false }); }
      this.say(m.cs, 'AWOOO!', 'pow');
      this.run(dur + 0.35, (t) => {
        for (const w of wolves) {
          const u = Math.min(1, t / w.d), x = w.x0 + (T.base.x - w.x0) * u, leap = u > 0.6 ? Math.sin((u - 0.6) / 0.4 * Math.PI) * 1.4 : Math.abs(Math.sin(t * 16 + w.ph)) * 0.2;
          w.s.position.set(x, fy + sz * 0.45 + leap + (u > 0.6 ? (T.base.y - fy) * (u - 0.6) / 0.4 : 0), w.z * (1 - u * 0.6)); w.s.material.opacity = t > w.d ? Math.max(0, 1 - (t - w.d) / 0.2) : 1; w.s.material.rotation = u > 0.6 ? -0.3 * Math.sign(T.base.x - w.x0) : 0;
          if (u < 0.6 && Math.random() < 0.4) this.pa(TOA.PT.dust, x, fy + 0.1, w.z, 0, 0.8, 0, 0.5, 0.3, 0.7, _k.setRGB(0.75, 0.7, 0.62), null, { blend: 1 });
          if (u >= 1 && !w.landed) { w.landed = true; if (m.result !== 'evaded') { this.tpos(m, _a); this.claws(_a.x, _a.y, _a.z, U.rr(-1, 1), pal.hot, 3, 1); } }
        }
      }, bag);
    },
    impact(m, e) { if (e.result === 'evaded') return; this.tpos(m, _a); this.pop(m, _a.x, _a.y, _a.z, 1.1); },
  });

  FX('beehive', { icon: '\u{1F41D}',
    // a honey hive dangles over the foe and shakes; bees pour out and swarm round them in figure-eights
    release(m) {
      const C = this.F[m.cs], T = this.F[m.ts], P = TOA.POSES, pal = m.pal, bag = this.bag(), n = 12, dur = Math.max(0.5, m.travel);
      C.play([[0, P.summon], [0.6, P.summon]], { k: 20, hold: 0.4, name: 'strike' });
      const honey = _k.setRGB(0.95, 0.62, 0.12).clone(), hive = bag.solid(G.sphere, honey, { emissive: _k2.setRGB(0.6, 0.3, 0), ei: 0.5, rough: 0.6 }), bands = [bag.solid(G.torus, _k.setRGB(0.4, 0.22, 0.05), { rough: 0.8 }), bag.solid(G.torus, _k.setRGB(0.4, 0.22, 0.05), { rough: 0.8 })], vine = bag.glow(G.link, _k.setRGB(0.3, 0.6, 0.2), 0.8);
      const bees = []; for (let i = 0; i < n; i++) bees.push({ s: bag.emoji('\u{1F41D}', 0.5, C.facing > 0), ph: (i / n) * 6.283, sp: U.rr(4, 6), r: U.rr(1, 1.8) });
      let fell = -1;
      this.run(dur + 1.1, (t) => {
        const hx = T.base.x + C.facing * 0.2, hy0 = T.base.y + 3.6, shake = Math.sin(t * 40) * 0.08 * (t < dur ? 1 : 0);
        if (m.impacted && fell < 0) fell = t; const fall = fell >= 0 ? U.easeInQuad(Math.min(1, (t - fell) / 0.35)) : 0, hy = hy0 - fall * 3.2;
        hive.position.set(hx + shake, hy, 0); hive.scale.set(0.55, 0.7, 0.55); hive.visible = fall < 1;
        for (let k = 0; k < 2; k++) { bands[k].position.set(hx + shake, hy - 0.15 + k * 0.3, 0); bands[k].rotation.x = Math.PI / 2; bands[k].scale.set(0.55 - k * 0.08, 0.55 - k * 0.08, 1.5); bands[k].visible = fall < 1; }
        seg(vine, hx, hy + 0.6, 0, hx, 9, 0, fall > 0 ? 0.0001 : 0.04);
        if (fall >= 1 && !m.hiveSplat) { m.hiveSplat = true; this.burstP(TOA.PT.goo, hx, T.base.y + 0.3, 0, 30, 2, 6, 0.9, 0.25, 0.1, honey, null, 10, 0.5, 2); this.ring(hx, T.base.y + 0.05, 0, honey, 2.5, 0.4, true); }
        for (const b of bees) { const k = Math.max(0, t - b.ph * 0.03), a = k * b.sp + b.ph, R = b.r * Math.min(1, k * 2); const x = T.base.x + Math.cos(a) * R, y = T.base.y + 1.6 + Math.sin(2 * a) * 0.6 * Math.min(1, k * 2) + (1 - Math.min(1, k * 2)) * 2, z = Math.sin(a) * R * 0.6;
          b.s.position.set(x + U.rr(-0.04, 0.04), y, z); b.s.material.opacity = t > dur + 0.8 ? Math.max(0, 1 - (t - dur - 0.8) / 0.3) : 1; }
        if (Math.random() < 0.3 && fall < 1) this.pa(TOA.PT.goo, hx, hy - 0.6, 0, 0, -1, 0, 0.8, 0.12, 0.06, honey, null, { grav: 8 });
      }, bag);
    },
    impact(m, e) { if (e.result === 'evaded') return; this.tpos(m, _a); for (let k = 0; k < 4; k++) this.later(k * 0.12, () => this.burstP(TOA.PT.spark, _a.x + U.rr(-0.4, 0.4), _a.y + U.rr(-0.5, 0.5), _a.z + 0.3, 6, 1, 4, 0.25, 0.2, 0, WHITE, m.pal.main)); this.say(m.ts, 'BZZZT! OUCH!', 'pow'); },
  });

  FX('robotdrones', { icon: '\u{1F6F8}',
    // four little quadcopter drones fly out, take up positions round the foe and zap them with lasers
    release(m) {
      const C = this.F[m.cs], T = this.F[m.ts], P = TOA.POSES, pal = m.pal, bag = this.bag(), n = 4, dur = Math.max(0.5, m.travel), metal = _k.setRGB(0.55, 0.58, 0.65).clone();
      C.play([[0, P.summon], [0.6, P.summon]], { k: 20, hold: 0.4, name: 'strike' });
      const ds = []; for (let i = 0; i < n; i++) { const d = { body: bag.solid(G.box, metal, { metal: 0.9, rough: 0.3, emissive: pal.main, ei: 0.2 }), eye: bag.glow(G.sphere, pal.hot, 1), rot: [], zap: bag.glow(G.link, pal.main, 0.9), zc: bag.glow(G.link, WHITE, 0.9), i }; for (let k = 0; k < 4; k++) d.rot.push(bag.glow(G.discFlat, WHITE, 0.4)); ds.push(d); }
      C.handPos(_a, false); const sx = _a.x, sy = _a.y, sz2 = _a.z;
      this.run(dur + 0.9, (t) => {
        T.chestPos(_b);
        for (const d of ds) {
          const a = (d.i / n) * 6.283 + t * 1.2, hx = T.base.x + Math.cos(a) * 1.6, hy = T.base.y + 2.3 + Math.sin(t * 5 + d.i) * 0.15, hz = Math.sin(a) * 1.2, u = U.easeOutCubic(Math.min(1, t / (dur * 0.7))), leave = Math.max(0, t - dur - 0.4) * 8;
          const x = sx + (hx - sx) * u, y = sy + (hy - sy) * u + leave, z = sz2 + (hz - sz2) * u;
          d.body.position.set(x, y, z); d.body.scale.set(0.62, 0.18, 0.62); d.body.rotation.set(0, a, Math.sin(t * 3) * 0.1); d.eye.position.set(x, y - 0.08, z + 0.15); d.eye.scale.setScalar(0.07);
          for (let k = 0; k < 4; k++) { d.rot[k].position.set(x + (k % 2 ? 0.36 : -0.36), y + 0.12, z + (k < 2 ? 0.36 : -0.36)); d.rot[k].scale.set(0.24, 1, 0.24); d.rot[k].rotation.y = t * 40; }
          const zt = t - dur * 0.75 - d.i * 0.06, on = (zt > 0 && zt < 0.08) || (zt > 0.18 && zt < 0.26);
          if (on && m.result !== 'evaded') { seg(d.zap, x, y - 0.08, z, _b.x, _b.y, _b.z, 0.06); seg(d.zc, x, y - 0.08, z, _b.x, _b.y, _b.z, 0.02); if (Math.random() < 0.6) this.pa(TOA.PT.spark, _b.x, _b.y, _b.z, U.rr(-2, 2), U.rr(-2, 2), U.rr(-2, 2), 0.2, 0.2, 0, WHITE, pal.main); }
          else { d.zap.scale.set(0.0001, 0.0001, 0.0001); d.zc.scale.set(0.0001, 0.0001, 0.0001); }
        }
      }, bag);
    },
    impact(m, e) { if (e.result === 'evaded') return; this.tpos(m, _a); this.pop(m, _a.x, _a.y, _a.z, 0.9, TOA.PT.spark); this.say(m.ts, 'PEW PEW!', 'pow'); },
  });

  FX('angelchoir', { icon: '\u{1F47C}',
    // a semicircle of singing angels appears over the foe; golden rays and music notes pour down on them
    release(m) {
      const C = this.F[m.cs], T = this.F[m.ts], P = TOA.POSES, pal = m.pal, bag = this.bag(), n = 5, life = Math.max(0.5, m.travel) + 1.1;
      C.play([[0, P.chSky], [0.1, P.victory2], [0.6, P.victory2]], { k: 20, hold: 0.4, name: 'strike' });
      const an = []; for (let i = 0; i < n; i++) an.push({ s: bag.emoji('\u{1F47C}', 0.9, i < 2), ray: bag.glow(G.link, pal.hot, 0.35), x: (i - 2) * 1.0, y: 3.4 - Math.abs(i - 2) * 0.3 });
      const halo = bag.glow(G.torus, pal.hot, 0.9), pillar = bag.glow(G.cylOpen, pal.main, 0.25);
      this.run(life, (t) => {
        const g = Math.min(1, t / 0.25), out = t > life - 0.3 ? (t - life + 0.3) / 0.3 : 0; T.headPos(_b);
        for (let i = 0; i < n; i++) { const a = an[i], x = T.base.x + a.x * g, y = T.base.y + a.y + Math.sin(t * 4 + i) * 0.12; a.s.position.set(x, y, -0.5); a.s.material.opacity = g * (1 - out); seg(a.ray, x, y - 0.3, -0.5, _b.x, _b.y - 0.3, _b.z, 0.05 * g * (1 - out) * (0.7 + Math.sin(t * 9 + i) * 0.3) + 0.0001); if (Math.random() < 0.15) this.pa(TOA.PT.note, x, y, -0.5, U.rr(-0.4, 0.4), -0.6, 0.5, 1, 0.3, 0.25, pal.hot, pal.main, { rot: 0 }); }
        halo.position.set(_b.x, _b.y + 0.55, _b.z); halo.rotation.x = Math.PI / 2; halo.scale.set(0.45, 0.45, 1); halo.material.opacity = 0.9 * g * (1 - out);
        pillar.position.set(T.base.x, T.base.y + 2.5, 0); pillar.scale.set(0.9, 5, 0.9); pillar.material.opacity = 0.08 * g * (1 - out);
      }, bag);
      this.later(0.15, () => this.say(m.ts, '♪ AAAAH ♪', 'pow', 1.2));
    },
    impact(m, e) { if (e.result === 'evaded') return; this.tpos(m, _a); this.flashSprite(_a.x, _a.y, _a.z, m.pal.hot, 4, 0.35); this.burstP(TOA.PT.star, _a.x, _a.y, _a.z, 24, 1, 4, 0.8, 0.3, 0.05, m.pal.hot, m.pal.main, -1, 1); },
  });

  // ------------------------------------------------------------------ wave / vortex / charge specials
  FX('surfattack', { icon: '\u{1F3C4}',
    // the caster rides the crest of a wave on a glowing surfboard right into the foe
    release(m) {
      const C = this.F[m.cs], T = this.F[m.ts], P = TOA.POSES, pal = m.pal, bag = this.bag(), dur = Math.max(0.4, m.travel), x0 = C.base.x, x1 = T.base.x - C.facing * 0.9;
      C.play([[0, P.side], [dur + 0.2, P.side]], { k: 18, hold: 0.3, name: 'strike' });
      const wv = bag.rig(this.fx.waves), water = m.r.element === 'water' || m.r.element === 'force', U2 = wv.mat.uniforms;
      if (water) { U2.uColor.value.setRGB(0.3, 0.72, 1.0); U2.uColor2.value.setRGB(0.02, 0.16, 0.5); U2.uFoam.value.setRGB(0.95, 1, 1); } else { U2.uColor.value.copy(pal.main); U2.uColor2.value.copy(pal.deep).multiplyScalar(0.55); U2.uFoam.value.copy(pal.hot); }
      U2.uDir.value = C.facing;
      const board = bag.solid(G.box, _k.copy(pal.main).lerp(WHITE, 0.3), { emissive: pal.main, ei: 0.5, rough: 0.3 }), H = 2.0;
      C.moveTo(x1 - C.base.x, 1.5, 0, dur, 0.3, U.easeInOut);
      this.run(dur + 0.6, (t) => {
        const u = Math.min(1, t / dur), out = t > dur ? (t - dur) / 0.6 : 0, x = x0 + (x1 + C.facing * 0.5 - x0) * u, h = H * Math.min(1, t / 0.15) * (1 - out);
        wv.mesh.position.set(x - C.facing * 1.0, h / 2 - 0.15, 0.1); wv.mesh.scale.set(4.2, h + 0.001, 1); U2.uOpacity.value = 1 - out;
        const p = C.group.position; board.position.set(p.x, p.y + 0.05, p.z); board.scale.set(1.5, 0.08, 0.45); board.rotation.set(0, 0, Math.sin(t * 8) * 0.08 + 0.15 * C.facing); board.visible = out < 0.5;
        for (let k = 0; k < this.fx.n(3); k++) this.pa(TOA.PT.droplet, p.x + U.rr(-0.6, 0.6), p.y + U.rr(-0.2, 0.3), U.rr(-1, 1), -C.facing * U.rr(1, 4), U.rr(1, 4), U.rr(-1, 1), 0.6, 0.18, 0.05, water ? _k.setRGB(0.8, 0.95, 1) : pal.hot, null, { grav: 9 });
      }, bag);
      this.later(dur + 0.4, () => { if (!C.koed && !C.falling) { C.home(0.45); C.play([[0, P.leap], [0.45, P.stance]], { k: 12, hold: 0.1, name: 'return' }); } });
    },
    impact(m, e) { if (e.result === 'evaded') return; this.tpos(m, _a); this.burstP(TOA.PT.droplet, _a.x, _a.y, _a.z, 50, 2, 8, 0.8, 0.3, 0.05, m.pal.hot, m.pal.main, 8, 0.5, 2); this.pop(m, _a.x, _a.y, _a.z, 1); this.say(m.ts, 'COWABUNGA!', 'pow'); },
  });

  FX('galaxyspiral', { icon: '\u{1F30C}',
    // a whole spiral galaxy wheels over the foe, its starry arms dragging them in, then collapses in a flash
    release(m) {
      const C = this.F[m.cs], T = this.F[m.ts], P = TOA.POSES, pal = m.pal, bag = this.bag(), dur = Math.max(0.4, m.travel), life = dur + 1.4;
      C.play([[0, P.beam], [0.6, P.beam]], { k: 18, hold: 0.8, name: 'strike' });
      const core = bag.halo(pal.hot, 2, 1), core2 = bag.glow(G.sphere, WHITE, 1), R = 2.6 * Math.min(1.4, m.scale), arms = 3, per = 18;
      this.ctx.dark(0.8, life + 0.2);
      this.run(life, (t, dt) => {
        const g = U.easeOutCubic(Math.min(1, t / dur)), out = t > life - 0.35 ? (t - life + 0.35) / 0.35 : 0, cx = C.base.x + (T.base.x - C.base.x) * (0.4 + 0.45 * g), cy = 3.0, cz = -0.8, k = g * (1 - out);
        core.position.set(cx, cy, cz); core.scale.set(3.4 * k + 0.01, 3.4 * k + 0.01, 1); core2.position.set(cx, cy, cz); core2.scale.setScalar(0.35 * k + 0.001);
        for (let a = 0; a < arms; a++) for (let i = 0; i < per; i++) { const u = i / per, ang = a * (6.283 / arms) + u * 4.2 - t * 2.2, r = (0.2 + u * R) * k; this.dot(i % 3 ? TOA.PT.spark : TOA.PT.star, cx + Math.cos(ang) * r, cy + Math.sin(ang) * r * 0.42, cz + Math.sin(ang) * r * 0.3, (0.75 - u * 0.4) * Math.min(1.4, m.scale), i % 2 ? pal.main : pal.alt, 1); }
        if (Math.random() < 0.6) { const a = Math.random() * 6.283, d = R * 1.6; this.pa(TOA.PT.star, cx + Math.cos(a) * d, cy + U.rr(-1, 1), cz + Math.sin(a) * d * 0.5, 0, 0, 0, 1, 0.2, 0.02, pal.hot, pal.main, { att: 16, cx, cy, cz, swirl: 2 }); }
        if (t > dur && !out && m.result !== 'evaded') { T.pull = Math.min(1, T.pull + dt * 2); T.off.x += (cx - T.base.x - T.off.x) * dt * 0.5; T.off.y = Math.max(T.off.y, 0.3 * T.pull); }
        if (out > 0 && !m.galaxyDone) { m.galaxyDone = true; T.pull = 0; T.home(0.5); this.flashSprite(cx, cy, cz, WHITE, 5.5, 0.35); this.burstP(TOA.PT.star, cx, cy, cz, 60, 3, 10, 0.9, 0.3, 0.03, WHITE, pal.main, 0, 1.5); this.ctx.shake(0.4); }
      }, bag, () => { T.pull = 0; });
    },
    impact(m, e) { if (e.result === 'evaded') return; this.tpos(m, _a); this.pop(m, _a.x, _a.y, _a.z, 0.8, TOA.PT.star); },
  });

  FX('spindash', { icon: '\u{1F994}', chPose: 'tuck', dash: { lead: 0.35, arc: 0.1, gap: 1.0, pose: 'tuck',
    go(m, dur) { const C = this.F[m.cs], pal = m.pal; this.run(dur + 0.15, () => { const p = C.group.position; for (let k = 0; k < 2; k++) this.pa(TOA.PT.streak, p.x - C.facing * U.rr(0.3, 1.2), p.y + U.rr(0.3, 1.4), p.z + U.rr(-0.5, 0.5), -C.facing * 8, 0, 0, 0.15, 0.9, 0.4, pal.hot, null, { rot: 0 }); }); } },
    // curl into a ball, rev up on the spot kicking up dust, then shoot across spinning like a buzzsaw
    charge(m) {
      const C = this.F[m.cs], pal = m.pal, bag = this.bag(), ball = bag.glow(G.sphere, pal.main, 0.35), rim = bag.glow(G.torus, pal.hot, 0.9);
      let spin = 0;
      this.run(m.charge + 1, (t, dt) => {
        spin += dt * (10 + Math.min(1, t / m.charge) * 30); C.extraPitch = -spin;
        const p = C.group.position, y = p.y + 0.75 * C.scale, out = m.impacted ? 1 : 0;
        ball.position.set(p.x, y, p.z); ball.scale.setScalar(0.85 * C.scale); ball.material.opacity = 0.35 * (1 - out);
        rim.position.set(p.x, y, p.z + 0.1); rim.rotation.set(0, 0, spin); rim.scale.set(0.9 * C.scale, 0.9 * C.scale, 2); rim.material.opacity = 0.9 * (1 - out);
        if (m.phase === 'charge' && Math.random() < 0.7) this.pa(TOA.PT.dust, p.x - C.facing * 0.4, C.base.y + 0.1, p.z + U.rr(-0.3, 0.3), -C.facing * U.rr(2, 5), U.rr(1, 2.5), U.rr(-1, 1), 0.6, 0.4, 0.9, _k.setRGB(0.8, 0.76, 0.7), null, { blend: 1 });
        return !m.impacted && !m.cancelled;
      }, bag, () => { C.extraPitch = 0; });
    },
    release(m) { },
    impact(m, e) { const C = this.F[m.cs]; if (e.result !== 'evaded') { this.tpos(m, _a); this.pop(m, _a.x, _a.y, _a.z, 1.1); this.ring(_a.x, _a.y, _a.z, m.pal.main, 2.5, 0.3, false); } C.moveTo(C.off.x - C.facing * 0.6, 1.2, 0, 0.25, 0, U.easeOutQuad); },
  });

  // ------------------------------------------------------------------ defence specials (defLoop keeps them up until the defence ends)
  FX('crystalfortress', { icon: '\u{1F3F0}',
    // a ring of big crystals juts up around the fighter, leaning outward; hits flash and chip them
    defend(d, C, r, pal, dur) {
      const P = TOA.POSES, bag = this.bag(), cr = []; C.play([[0, P.block], [dur, P.block]], { k: 18, hold: 0.1, name: 'block' });
      for (let i = 0; i < 8; i++) { const s = bag.solid(G.cone6Up, pal.main, { emissive: pal.main, ei: 1.0, rough: 0.05, metal: 0.2, opacity: 0.9 }); s.material.flatShading = true; s.material.needsUpdate = true; cr.push({ s, a: (i / 8) * 6.283 + 0.2, h: i % 2 ? 1.6 : 2.4, front: Math.cos((i / 8) * 6.283 + 0.2) * C.facing > 0.3 }); }
      d.flash = (kind) => { d.flashV = 1; C.chestPos(_a); this.burstP(TOA.PT.shard, _a.x + C.facing * 1.2, _a.y, _a.z, 16, 2, 6, 0.6, 0.25, 0.05, WHITE, pal.main, 6, 0.6); };
      this.defLoop(d, bag, (t, dt, out) => {
        d.flashV = Math.max(0, (d.flashV || 0) - dt * 4); const g = U.easeOutBack(Math.min(1, t / 0.2)) * (1 - out), p = C.group.position;
        for (const c of cr) { const R = c.front ? 1.25 : 1.1; c.s.position.set(p.x + Math.cos(c.a) * R, C.base.y - 0.1, Math.sin(c.a) * R * 0.85); c.s.rotation.set(Math.sin(c.a) * 0.3, 0, -Math.cos(c.a) * 0.3); c.s.scale.set(0.32, c.h * g + 0.001, 0.32); c.s.material.emissiveIntensity = 1.0 + d.flashV * 1.5; }
      });
      this.say(this.F.indexOf(C), 'FORTRESS!', 'def');
    },
  });

  FX('bubbleprison', { icon: '\u{1FAE7}',
    // the fighter floats up inside a big wobbling water bubble; hits make it ripple; it pops when it ends
    defend(d, C, r, pal, dur) {
      const P = TOA.POSES, bag = this.bag(), sh = bag.rig(this.fx.shields); C.play([[0, P.tuck], [dur, P.tuck]], { k: 14, hold: 0.1, name: 'block' });
      const u2 = sh.mat.uniforms; u2.uColor.value.copy(pal.main).lerp(WHITE, 0.15); u2.uHex.value = 0; u2.uMirror.value = 0.2; u2.uCrack.value = 0; u2.uFlash.value = 0; u2.uOpacity.value = 0.9;
      C.moveTo(0, 0.5, 0, 0.3, 0, U.easeOutQuad);
      d.flash = () => { d.flashV = 1; C.chestPos(_a); this.burstP(TOA.PT.droplet, _a.x + C.facing * 1.4, _a.y, _a.z, 14, 1, 4, 0.5, 0.15, 0.05, WHITE, pal.main, 6, 0.6); };
      d.end = () => { C.home(0.3); };
      this.defLoop(d, bag, (t, dt, out) => {
        d.flashV = Math.max(0, (d.flashV || 0) - dt * 3); const k = U.easeOutBack(Math.min(1, t / 0.25)) * (1 - out), p = C.group.position, wob = Math.sin(t * 9) * 0.05 + d.flashV * Math.sin(t * 40) * 0.12;
        sh.mesh.position.set(p.x, p.y + 1.1 * C.scale, p.z); sh.mesh.scale.set(1.6 * k * (1 + wob), 1.7 * k * (1 - wob), 1.6 * k * (1 + wob)); u2.uFlash.value = d.flashV;
        if (Math.random() < 0.4) this.pa(TOA.PT.bubble, p.x + U.rr(-0.8, 0.8), p.y + U.rr(0.2, 1.2), p.z + U.rr(-0.6, 0.6), 0, U.rr(0.5, 1.2), 0, 0.8, U.rr(0.1, 0.25), 0.1, WHITE);
        if (out > 0.95 && !d.popped) { d.popped = true; this.ring(p.x, p.y + 1.1, p.z, pal.hot, 3, 0.25, false); this.burstP(TOA.PT.droplet, p.x, p.y + 1.1, p.z, 30, 2, 5, 0.6, 0.18, 0.05, WHITE, pal.main, 8, 0.5); }
      }, 0.25);
    },
  });

  FX('lavamoat', { icon: '\u{1F525}',
    // a glowing ring of lava opens on the floor around the fighter; flames spout up from it and hits make it splash
    defend(d, C, r, pal, dur) {
      const P = TOA.POSES, bag = this.bag(), moat = bag.solid(G.torusFat, pal.main, { emissive: pal.main, ei: 1.6, rough: 0.6 }), rim = bag.glow(G.ringFlat, pal.hot, 0.9); C.play([[0, P.block], [dur, P.block]], { k: 18, hold: 0.1, name: 'block' });
      d.flash = () => { const p = C.group.position; this.burstP(TOA.PT.ember, p.x + C.facing * 1.6, C.base.y + 0.3, 0, 24, 2, 7, 0.8, 0.2, 0.05, pal.hot, pal.main, 8, 0.5, 3); this.burstP(TOA.PT.flame, p.x + C.facing * 1.6, C.base.y + 0.3, 0, 10, 1, 3, 0.5, 0.6, 0.1, pal.hot, pal.main, -2, 1, 3); };
      this.defLoop(d, bag, (t, dt, out) => {
        const k = U.easeOutBack(Math.min(1, t / 0.2)) * (1 - out), p = C.group.position, R = 1.7;
        moat.position.set(p.x, C.base.y + 0.03, p.z); moat.rotation.x = Math.PI / 2; moat.scale.set(R * k + 0.001, R * k + 0.001, 0.35);
        rim.position.set(p.x, C.base.y + 0.06, p.z); rim.scale.set(R * 1.2 * k + 0.001, 1, R * 1.2 * k + 0.001);
        for (let q = 0; q < 2; q++) { const a = Math.random() * 6.283; this.pa(q ? TOA.PT.ember : TOA.PT.flame, p.x + Math.cos(a) * R, C.base.y + 0.1, p.z + Math.sin(a) * R, 0, U.rr(2, 4), 0, 0.5, q ? 0.15 : 0.5, 0.05, pal.hot, pal.main); }
      });
    },
  });

  FX('sandshield', { icon: '\u{1F3DC}️',
    // a small sandstorm whirls up all round the fighter; hits blow puffs of sand off it
    defend(d, C, r, pal, dur) {
      const P = TOA.POSES, bag = this.bag(), fun = bag.rig(this.fx.funnels); C.play([[0, P.block], [dur, P.block]], { k: 18, hold: 0.1, name: 'block' });
      fun.mat.uniforms.uColor.value.copy(pal.main).lerp(WHITE, 0.2); fun.mat.uniforms.uColor2.value.copy(pal.deep);
      d.flash = () => { const p = C.group.position; this.burstP(TOA.PT.dust, p.x + C.facing * 1.2, p.y + 1.3, 0, 20, 2, 5, 0.8, 0.5, 1.2, pal.main, null, 0, 2); };
      this.defLoop(d, bag, (t, dt, out) => {
        const k = U.easeOutCubic(Math.min(1, t / 0.25)) * (1 - out), p = C.group.position;
        fun.mesh.position.set(p.x, C.base.y - 0.1, p.z); fun.mesh.scale.set(1.5 * k + 0.001, 3.2 * k + 0.001, 1.5 * k + 0.001); fun.mesh.rotation.y = -t * 8; fun.mat.uniforms.uOpacity.value = 1 - out;
        for (let q = 0; q < 3; q++) { const h = Math.random(), a = Math.random() * 6.283, rr = 0.6 + h * 0.9; this.pa(TOA.PT.dust, p.x + Math.cos(a) * rr, C.base.y + h * 3, p.z + Math.sin(a) * rr, 0, 0.5, 0, 0.5, 0.3, 0.2, pal.main, null, { swirl: 9, cx: p.x, cz: p.z, blend: 1 }); }
      });
    },
  });

  FX('magnetrepel', { icon: '\u{1F9F2}',
    // magnetic field arcs bulge out in front of the fighter, sparks fly outward, and attacks bounce back
    defend(d, C, r, pal, dur) {
      const P = TOA.POSES, bag = this.bag(), arcs = []; C.play([[0, P.beam], [dur, P.beam]], { k: 18, hold: 0.1, name: 'block' });
      for (let i = 0; i < 4; i++) arcs.push(bag.glow(G.torus, i % 2 ? pal.alt : pal.main, 0.85));
      d.flash = () => { d.flashV = 1; const p = C.group.position; this.ring(p.x + C.facing * 1.2, p.y + 1.3, 0, pal.hot, 3, 0.3, false); this.say(this.F.indexOf(C), 'REPEL!', 'def'); };
      this.defLoop(d, bag, (t, dt, out) => {
        d.flashV = Math.max(0, (d.flashV || 0) - dt * 4); const k = U.easeOutBack(Math.min(1, t / 0.18)) * (1 - out), p = C.group.position;
        for (let i = 0; i < 4; i++) { const ph = ((t * 1.5 + i / 4) % 1); arcs[i].position.set(p.x + C.facing * (0.8 + ph * 0.8), p.y + 1.3, p.z); arcs[i].rotation.set(0, Math.PI / 2, 0); const s = (0.9 + ph * 0.7) * k * (1 + d.flashV * 0.3); arcs[i].scale.set(s * 0.7, s * 1.2, 1); arcs[i].material.opacity = 0.85 * Math.sin(ph * Math.PI) * (1 - out); }
        if (Math.random() < 0.6) this.pa(TOA.PT.spark, p.x + C.facing * 1.0, p.y + U.rr(0.3, 2.3), p.z + U.rr(-1, 1), C.facing * U.rr(3, 6), U.rr(-1, 1), U.rr(-1, 1), 0.3, 0.2, 0, WHITE, Math.random() < 0.5 ? pal.main : pal.alt);
      });
    },
  });

  FX('timebubble', { icon: '⏳',
    // a dome with a big clock face slows time inside: specks of light hang frozen in the air, the hands tick backwards
    defend(d, C, r, pal, dur) {
      const P = TOA.POSES, bag = this.bag(), sh = bag.rig(this.fx.shields), clock = bag.glow(G.plane, pal.main, 0.7), hand = bag.glow(G.box, pal.hot, 1); this.fx.glowMap(clock, this.fx.tex.clock);
      C.play([[0, P.chSelf], [dur, P.chSelf]], { k: 14, hold: 0.1, name: 'block' });
      const u2 = sh.mat.uniforms; u2.uColor.value.copy(pal.main); u2.uHex.value = 0.4; u2.uMirror.value = 0; u2.uCrack.value = 0; u2.uOpacity.value = 0.8;
      d.flash = () => { d.flashV = 1; };
      const p0 = C.group.position;
      for (let i = 0; i < this.fx.n(30); i++) this.pa(TOA.PT.spark, p0.x + U.rr(-1.4, 1.4), p0.y + U.rr(0.2, 2.6), p0.z + U.rr(-1.2, 1.2), U.rr(-0.05, 0.05), U.rr(-0.05, 0.05), 0, dur + 0.3, 0.2, 0.15, pal.hot, pal.main, { fadeIn: 0.3 });
      this.defLoop(d, bag, (t, dt, out) => {
        d.flashV = Math.max(0, (d.flashV || 0) - dt * 4); const k = U.easeOutBack(Math.min(1, t / 0.22)) * (1 - out), p = C.group.position;
        sh.mesh.position.set(p.x, C.base.y - 0.1, p.z); sh.mesh.scale.set(2.0 * k + 0.001, 2.5 * k + 0.001, 2.0 * k + 0.001); u2.uFlash.value = d.flashV;
        clock.position.set(p.x + C.facing * 1.3, p.y + 1.4, p.z + 0.2); clock.rotation.y = C.facing * 0.9; clock.scale.set(2.2 * k, 2.2 * k, 1); clock.material.opacity = 0.7 * (1 - out) + d.flashV * 0.3;
        hand.position.copy(clock.position); hand.rotation.set(0, C.facing * 0.9, t * 2); hand.scale.set(0.05, 0.8 * k, 0.02);
      });
    },
  });

  FX('bladewall', { icon: '⚔️',
    // a circle of swords spins like a saw blade in front of the fighter; hits clang off in showers of sparks
    defend(d, C, r, pal, dur) {
      const P = TOA.POSES, bag = this.bag(), n = 6, bl = []; C.play([[0, P.block], [dur, P.block]], { k: 18, hold: 0.1, name: 'block' });
      for (let i = 0; i < n; i++) bl.push({ b: bag.solid(G.link, _k.copy(pal.main).lerp(_k2.setRGB(0.8, 0.82, 0.88), 0.6), { metal: 0.9, rough: 0.2, emissive: pal.main, ei: 0.5 }), g: bag.glow(G.link, pal.main, 0.45) });
      const hub = bag.glow(G.torusFat, pal.main, 0.9);
      d.flash = () => { const p = C.group.position; this.burstP(TOA.PT.spark, p.x + C.facing * 1.3, p.y + 1.4, 0.2, 30, 3, 8, 0.4, 0.22, 0, WHITE, pal.main, 6, 1); this.say(this.F.indexOf(C), 'CLANG!', 'def'); };
      this.defLoop(d, bag, (t, dt, out) => {
        const k = U.easeOutBack(Math.min(1, t / 0.2)) * (1 - out), p = C.group.position, cx = p.x + C.facing * 1.2, cy = p.y + 1.35, spin = t * 14;
        for (let i = 0; i < n; i++) { const a = spin + (i / n) * 6.283, dx = Math.cos(a) * 0.55 * C.facing, dy = Math.sin(a), dz = Math.cos(a) * 0.83, L = 1.3 * k; seg(bl[i].b, cx + dx * 0.2, cy + dy * 0.2, p.z + dz * 0.2, cx + dx * L, cy + dy * L, p.z + dz * L, 0.07 * k + 0.001); seg(bl[i].g, cx, cy, p.z, cx + dx * L * 1.05, cy + dy * L * 1.05, p.z + dz * L * 1.05, 0.16 * k + 0.001); }
        hub.position.set(cx, cy, p.z); hub.rotation.set(0, C.facing * 0.98, spin); hub.scale.set(0.3 * k + 0.001, 0.3 * k + 0.001, 0.3);
        if (Math.random() < 0.4) { const a = Math.random() * 6.283; this.pa(TOA.PT.spark, cx, cy + Math.sin(a) * 1.3, p.z + Math.cos(a) * 1.3, 0, Math.cos(a) * 3, -Math.sin(a) * 3, 0.2, 0.15, 0, WHITE, pal.main); }
      });
    },
  });

  FX('angelwings', { icon: '\u{1FABD}',
    // two big feathered wings sweep round from behind and close in front of the fighter; feathers drift down
    defend(d, C, r, pal, dur) {
      const P = TOA.POSES, bag = this.bag(), fe = []; C.play([[0, P.block], [dur, P.block]], { k: 18, hold: 0.1, name: 'block' });
      for (let i = 0; i < 14; i++) fe.push(bag.solid(G.link, _k.copy(pal.main).lerp(WHITE, i % 2 ? 0.8 : 0.6), { emissive: pal.main, ei: 0.35, rough: 0.8 }));
      d.flash = () => { const p = C.group.position; this.burstP(TOA.PT.petal, p.x + C.facing * 1.0, p.y + 1.5, 0.3, 18, 1, 4, 1.2, 0.3, 0.25, WHITE, pal.hot, 1, 1.5); };
      this.defLoop(d, bag, (t, dt, out) => {
        const close = U.easeOutBack(Math.min(1, t / 0.3)) * (1 - out), p = C.group.position; C.chestPos(_a); _a.x -= C.facing * 0.15; _a.y += 0.2;
        for (let i = 0; i < 14; i++) { const s = i < 7 ? 1 : -1, j = i % 7, spread = (j / 6 - 0.5) * 1.6, swing = (1 - close) * 1.4 + 0.25, a = s * (Math.PI / 2 - swing), L = (1.0 + Math.cos(spread) * 0.8) * (0.3 + 0.7 * close);
          const dx = Math.cos(a) * C.facing, dz = Math.sin(a); _b.set(_a.x + dx * L * 0.9, _a.y + Math.sin(spread) * 1.2 + Math.sin(t * 5) * 0.03, _a.z + dz * L); seg(fe[i], _a.x, _a.y, _a.z, _b.x, _b.y, _b.z, 0.13 * (1 - out) + 0.001); }
        if (Math.random() < 0.15) this.pa(TOA.PT.petal, p.x + U.rr(-1, 1), p.y + U.rr(1, 2.6), U.rr(-0.8, 0.8), 0, -0.6, 0, 1.4, 0.25, 0.2, WHITE, pal.hot, { rotv: 3, blend: 1 });
      });
    },
  });

  FX('leafarmor', { icon: '\u{1F343}',
    // a dense swirl of leaves wraps tight round the body like armour; hits knock clouds of leaves loose
    defend(d, C, r, pal, dur) {
      const P = TOA.POSES, bag = this.bag(); C.play([[0, P.block], [dur, P.block]], { k: 18, hold: 0.1, name: 'block' });
      C.aura = { c0: pal.hot.clone(), c1: pal.main.clone(), c2: pal.deep.clone() }; C.glow = 0.6;
      d.flash = () => { const p = C.group.position; this.burstP(TOA.PT.leaf, p.x + C.facing * 0.6, p.y + 1.3, 0.2, 22, 2, 6, 1, 0.3, 0.2, pal.main, pal.hot, 2, 1.2); };
      d.end = () => { C.aura = null; C.glow = 0; };
      this.defLoop(d, bag, (t, dt, out) => {
        const p = C.group.position;
        for (let q = 0; q < this.fx.n(5) && out < 1; q++) { const a = Math.random() * 6.283, h = U.rr(0.2, 2.4) * C.scale, R = 0.55 * C.scale; this.pa(TOA.PT.leaf, p.x + Math.cos(a) * R, p.y + h, p.z + Math.sin(a) * R, 0, 0, 0, 0.35, 0.3, 0.3, Math.random() < 0.5 ? pal.main : pal.hot, pal.deep, { swirl: 6, cx: p.x, cz: p.z, rotv: 4, blend: 1 }); }
      });
    },
  });

  FX('bonewall', { icon: '\u{1F9B4}',
    // giant ribs curve up out of the floor in front of the fighter like a ribcage, a skull grinning on top
    defend(d, C, r, pal, dur) {
      const P = TOA.POSES, bag = this.bag(), ribs = [], bone = _k.setRGB(0.92, 0.9, 0.82).clone(); C.play([[0, P.block], [dur, P.block]], { k: 18, hold: 0.1, name: 'block' });
      for (let i = 0; i < 5; i++) { const segs = []; for (let s = 0; s < 5; s++) segs.push(bag.solid(G.sphere, bone, { rough: 0.7, emissive: pal.main, ei: 0.15 })); ribs.push(segs); }
      const skull = bag.emoji('\u{1F480}', 1.1, false);
      d.flash = () => { const p = C.group.position; this.burstP(TOA.PT.shard, p.x + C.facing * 1.4, p.y + 1.3, 0, 16, 2, 5, 0.6, 0.2, 0.05, WHITE, bone, 9, 0.4); };
      this.defLoop(d, bag, (t, dt, out) => {
        const g = U.easeOutBack(Math.min(1, t / 0.22)) * (1 - out), p = C.group.position, bx = p.x + C.facing * 1.3;
        for (let i = 0; i < 5; i++) { const z = (i - 2) * 0.5; for (let s = 0; s < 5; s++) { const u = s / 4, a = u * Math.PI * 0.55; ribs[i][s].position.set(bx - C.facing * Math.sin(a) * 0.7, C.base.y + Math.sin(a + 0.2) * 2.6 * g - 0.1, p.z + z * (1 - u * 0.3)); ribs[i][s].scale.set(0.17, 0.4, 0.17).multiplyScalar(g + 0.001); ribs[i][s].rotation.z = a * C.facing; } }
        skull.position.set(bx - C.facing * 0.35, C.base.y + 2.7 * g, p.z); skull.material.opacity = g; skull.material.rotation = Math.sin(t * 4) * 0.1;
      });
    },
  });

  FX('umbrella', { icon: '☂️',
    // a big umbrella pops open in front of the fighter, tilted at the foe; hits shake it and drops run off
    defend(d, C, r, pal, dur) {
      const P = TOA.POSES, bag = this.bag(), col = r.element === 'force' ? _k.setRGB(0.9, 0.2, 0.25).clone() : pal.main.clone();
      const can = bag.solid(G.hemi, col, { emissive: col, ei: 0.25, rough: 0.6 }), stick = bag.solid(G.cyl, _k.setRGB(0.3, 0.25, 0.2), { rough: 0.6 }), tipm = bag.solid(G.sphere, _k.setRGB(0.3, 0.25, 0.2), {});
      C.play([[0, P.punch], [dur, P.punch]], { k: 18, hold: 0.1, name: 'block' });
      d.flash = () => { d.flashV = 1; const p = C.group.position; this.burstP(TOA.PT.droplet, p.x + C.facing * 1.2, p.y + 2.2, 0, 14, 1, 3, 0.6, 0.15, 0.05, WHITE, col, 8, 0.4); };
      this.defLoop(d, bag, (t, dt, out) => {
        d.flashV = Math.max(0, (d.flashV || 0) - dt * 4); const k = U.easeOutBack(Math.min(1, t / 0.18)) * (1 - out), p = C.group.position, sh = Math.sin(t * 50) * 0.08 * d.flashV;
        const cx = p.x + C.facing * 1.0, cy = p.y + 1.5, tilt = -C.facing * (Math.PI / 2 - 0.6) + sh;
        can.position.set(cx, cy, p.z); can.rotation.set(0, t * 1.5, tilt); can.scale.set(1.5 * k + 0.001, 0.75 * k + 0.001, 1.5 * k + 0.001);
        _a.set(-Math.sin(-tilt), Math.cos(-tilt), 0); stick.position.set(cx - C.facing * 0.55 * k, cy - 0.05, p.z); stick.rotation.set(0, 0, tilt); stick.scale.set(0.04, 1.3 * k + 0.001, 0.04);
        tipm.position.set(cx + C.facing * 0.78 * k, cy, p.z); tipm.scale.setScalar(0.06 * k + 0.001);
      });
    },
  });

  FX('trampoline', { icon: '\u{1F938}',
    // a trampoline flips up on its side in front of the fighter; attacks sink into it and BOING back
    defend(d, C, r, pal, dur) {
      const P = TOA.POSES, bag = this.bag(), rimm = bag.solid(G.torusFat, _k.setRGB(0.2, 0.2, 0.25), { metal: 0.6, rough: 0.4, emissive: pal.main, ei: 0.2 }), mem = bag.glow(G.disc, pal.main, 0.75), legs = [bag.solid(G.cyl, _k.setRGB(0.3, 0.3, 0.35), { metal: 0.6 }), bag.solid(G.cyl, _k.setRGB(0.3, 0.3, 0.35), { metal: 0.6 })];
      C.play([[0, P.crouch], [dur, P.crouch]], { k: 18, hold: 0.1, name: 'block' });
      d.flash = () => { d.flashV = 1; this.say(this.F.indexOf(C), 'BOING!', 'def'); };
      this.defLoop(d, bag, (t, dt, out) => {
        d.flashV = Math.max(0, (d.flashV || 0) - dt * 2.5); const k = U.easeOutBack(Math.min(1, t / 0.18)) * (1 - out), p = C.group.position, cx = p.x + C.facing * 1.2, cy = p.y + 1.2, bulge = Math.sin(d.flashV * Math.PI * 3) * d.flashV * 0.35;
        rimm.position.set(cx, cy, p.z); rimm.rotation.set(0, C.facing * 0.95, 0); rimm.scale.set(1.1 * k + 0.001, 1.1 * k + 0.001, 0.6);
        mem.position.set(cx - C.facing * bulge, cy, p.z); mem.rotation.set(0, C.facing * 0.95, 0); mem.scale.set(1.05 * k + 0.001, 1.05 * k + 0.001, 1); mem.material.opacity = 0.6 + d.flashV * 0.4;
        for (let i = 0; i < 2; i++) { legs[i].position.set(cx + C.facing * 0.1, cy - 0.9 * k, p.z + (i ? 0.7 : -0.7) * k); legs[i].scale.set(0.05, 0.9 * k + 0.001, 0.05); }
      });
    },
  });

  FX('smokebomb', { icon: '\u{1F4A8}',
    // POOF: a cloud of smoke, the fighter is gone and a log drops where they stood; they pop back a step behind
    defend(d, C, r, pal, dur) {
      const bag = this.bag(), p = C.group.position, log = bag.emoji('\u{1FAB5}', 1.1, false), lx = p.x, ly = C.base.y + 1.6;
      this.cloud(p.x, p.y + 1, p.z, 22, _k.copy(pal.main).lerp(_k2.setRGB(0.45, 0.45, 0.5), 0.6), 0.9, 2.6, 1.1, 0.8, 0.4);
      this.burstP(TOA.PT.spark, p.x, p.y + 1, p.z, 16, 2, 5, 0.3, 0.2, 0, WHITE, pal.main);
      C.visible = false; const back = -C.facing * 1.4;
      d.flash = () => { this.burstP(TOA.PT.dust, lx, C.base.y + 0.4, 0, 10, 1, 3, 0.5, 0.4, 0.8, _k.setRGB(0.6, 0.45, 0.3), null, 0, 2); };
      const appear = () => { if (C.visible) return; C.off.set(back, 0, -0.6); C.visible = true; this.cloud(C.base.x + back, C.base.y + 1, -0.6, 8, _k.setRGB(0.6, 0.6, 0.65), 0.6, 1.6, 0.7, 0.5); };
      this.later(Math.min(0.7, dur * 0.6), appear);
      d.end = () => { appear(); C.home(0.3); };
      this.say(this.F.indexOf(C), 'POOF!', 'def');
      this.defLoop(d, bag, (t) => { const y = Math.max(C.base.y + 0.3, ly - t * t * 9); log.position.set(lx, y, 0.2); log.material.rotation = y > C.base.y + 0.31 ? t * 4 : 0.2; log.material.opacity = d.ending ? Math.max(0, 1 - d.endT / 0.3) : 1; }, 0.3, () => { C.visible = true; });
    },
  });

  FX('invisicloak', { icon: '\u{1F47B}',
    // a shimmering cloak sweeps over the fighter and they fade to a faint wobbling outline
    defend(d, C, r, pal, dur) {
      const bag = this.bag(), gh = C.getGhosts(), g0 = gh[0]; g0.on = true; g0.dx = 0; g0.dz = 0; g0.mat.color.copy(pal.main).lerp(WHITE, 0.4);
      const sweep = bag.glow(G.plane, pal.hot, 0.7), p0 = C.group.position;
      this.burstP(TOA.PT.spark, p0.x, p0.y + 1.2, p0.z, 24, 1, 3, 0.5, 0.2, 0.02, WHITE, pal.main);
      d.flash = () => {}; d.end = () => { C.visible = true; g0.on = false; };
      this.later(0.12, () => { if (!d.ending) C.visible = false; });
      this.say(this.F.indexOf(C), 'CLOAKED!', 'def');
      this.defLoop(d, bag, (t, dt, out) => {
        const p = C.group.position, u = Math.min(1, t / 0.2); g0.dx = 0; g0.dz = 0;
        sweep.position.set(p.x, C.base.y + 2.8 - u * 2.8, p.z + 0.5); sweep.scale.set(1.8, 0.4, 1); sweep.material.opacity = 0.7 * (1 - u);
        if (Math.random() < 0.5) this.pa(TOA.PT.spark, p.x + U.rr(-0.5, 0.5), p.y + U.rr(0.2, 2.4), p.z + U.rr(-0.3, 0.3), 0, 0.3, 0, 0.4, 0.15, 0.02, WHITE, pal.main, { a: 0.6 });
      }, 0.25, () => { C.visible = true; g0.on = false; });
    },
  });

  FX('mirrorclone', { icon: '\u{1FA9E}',
    // a tall mirror sweeps across and leaves two silvery mirror copies; a hit shatters one like glass
    defend(d, C, r, pal, dur) {
      const bag = this.bag(), gh = C.getGhosts(), mir = bag.rig(this.fx.shields), p0 = C.group.position;
      const u2 = mir.mat.uniforms; u2.uColor.value.setRGB(0.7, 0.85, 1); u2.uHex.value = 0; u2.uMirror.value = 0.8; u2.uCrack.value = 0; u2.uOpacity.value = 0.8;
      gh[0].on = gh[1].on = true; gh[0].dx = 0; gh[0].dz = 1.3; gh[1].dx = C.facing * 0.6; gh[1].dz = -1.3; gh[0].mat.color.setRGB(0.75, 0.88, 1);
      C.moveTo(-C.facing * 0.6, 0, 0, 0.2, 0.2);
      d.flash = () => { if (!gh[0].on) return; gh[0].on = false; C.chestPos(_a); this.burstP(TOA.PT.shard, _a.x, _a.y, _a.z + 1.3, 30, 2, 6, 0.7, 0.25, 0.05, WHITE, _k.setRGB(0.7, 0.85, 1), 8, 0.4); };
      d.end = () => { gh[0].on = gh[1].on = false; C.home(0.3); };
      this.defLoop(d, bag, (t, dt, out) => {
        const u = Math.min(1, t / 0.3), p = C.group.position;
        mir.mesh.position.set(p.x + C.facing * 0.5, p.y + 1.3, p.z - 1.6 + u * 3.2); mir.mesh.rotation.set(0, 0, 0); mir.mesh.scale.set(0.05, 1.6 * (1 - u * 0.9), 0.9 * (1 - u * 0.9)); u2.uFlash.value = 1 - u;
        if (Math.random() < 0.2) { const g = gh[Math.random() < 0.5 ? 0 : 1]; if (g.on) this.pa(TOA.PT.flare, p.x + g.dx + U.rr(-0.3, 0.3), p.y + U.rr(0.5, 2.2), p.z + g.dz, 0, 0, 0, 0.2, 0.5, 0.1, WHITE); }
      }, 0.25, () => { gh[0].on = gh[1].on = false; });
    },
  });

  FX('tinyme', { icon: '\u{1F41C}',
    // a sparkle and the fighter shrinks to ant size, hopping about; too small to hit
    defend(d, C, r, pal, dur) {
      const bag = this.bag(), p0 = C.group.position, prev = C.scaleBuff || 1; C.scaleBuff = 0.4;
      this.burstP(TOA.PT.star, p0.x, p0.y + 1, p0.z, 30, 1, 4, 0.6, 0.25, 0.02, pal.hot, pal.main); this.ring(p0.x, C.base.y + 0.05, p0.z, pal.main, 2, 0.3, true);
      const P = TOA.POSES; C.play([[0, P.crouch], [0.2, P.leap], [0.4, P.crouch], [0.6, P.leap], [0.8, P.crouch]], { k: 20, hold: 0.1, loop: true, name: 'dodge' });
      d.flash = () => {}; d.end = () => { C.scaleBuff = prev === 0.4 ? 1 : prev; const p = C.group.position; this.burstP(TOA.PT.star, p.x, p.y + 1, p.z, 20, 1, 3, 0.5, 0.25, 0.02, pal.hot, pal.main); C.idle(); };
      this.say(this.F.indexOf(C), 'TINY!', 'def');
      this.defLoop(d, bag, (t) => { const p = C.group.position; if (Math.random() < 0.3) this.pa(TOA.PT.star, p.x + U.rr(-0.2, 0.2), p.y + U.rr(0.1, 0.8), p.z, 0, 0.5, 0, 0.4, 0.15, 0.02, pal.hot, pal.main); }, 0.2, () => { if (C.scaleBuff === 0.4) C.scaleBuff = prev === 0.4 ? 1 : prev; });
    },
  });

  // ------------------------------------------------------------------ heal specials
  FX('timerewind', { icon: '⏪', chPose: 'chSelf',
    // a giant clock spins backwards behind the fighter, the world greys out and the damage runs back into them
    heal(C, r, pal) {
      const P = TOA.POSES, bag = this.bag(), clock = bag.glow(G.plane, pal.main, 0.8), h1 = bag.glow(G.box, pal.hot, 1), gh = C.getGhosts()[0]; this.fx.glowMap(clock, this.fx.tex.clock);
      C.play([[0, P.chSelf], [0.9, P.heal]], { k: 12, hold: 0.2, name: 'heal' });
      this.ctx.desat(0.8, 1.0); gh.on = true; gh.mat.color.copy(pal.main);
      this.run(1.2, (t) => {
        const p = C.group.position, k = U.easeOutBack(Math.min(1, t / 0.25)) * (t > 0.95 ? (1.2 - t) / 0.25 : 1);
        clock.position.set(p.x - C.facing * 0.3, p.y + 1.5, p.z - 1); clock.scale.set(3.2 * k, 3.2 * k, 1); clock.rotation.z = t * 8;
        h1.position.set(p.x - C.facing * 0.3, p.y + 1.5, p.z - 0.98); h1.rotation.z = t * 25; h1.scale.set(0.06, 1.2 * k, 0.02);
        gh.dx = -C.facing * (1 - Math.min(1, t / 0.8)) * 1.6; gh.dz = 0;
        for (let q = 0; q < 2; q++) { const a = Math.random() * 6.283, d = U.rr(2, 3.5); this.pa(TOA.PT.spark, p.x + Math.cos(a) * d, p.y + U.rr(0, 2.6), p.z + Math.sin(a) * d * 0.6, 0, 0, 0, 0.6, 0.25, 0.05, pal.hot, pal.main, { att: 18, cx: p.x, cy: p.y + 1.2, cz: p.z, swirl: -4 }); }
      }, bag, () => { gh.on = false; });
      this.say(this.F.indexOf(C), 'REWIND!', 'heal', 0.4);
    },
  });

  FX('healingrain', { icon: '\u{1F326}️',
    // a little cloud forms overhead and rains glowing drops; flowers pop up around the fighter's feet
    heal(C, r, pal) {
      const P = TOA.POSES, green = _k.setRGB(0.4, 1, 0.6).clone(), drop = _k2.copy(pal.main).lerp(green, 0.5).clone(); C.play([[0, P.heal], [1.2, P.heal]], { k: 10, hold: 0.2, name: 'heal' });
      this.run(1.4, (t) => {
        const p = C.group.position, cy = p.y + 3.4;
        if (t < 1.1 && Math.random() < 0.5) this.pa(TOA.PT.puff, p.x + U.rr(-1, 1), cy + U.rr(-0.2, 0.3), p.z + U.rr(-0.5, 0.5), U.rr(-0.2, 0.2), 0, 0, 0.8, 1.3, 2.0, _k.setRGB(0.45, 0.5, 0.62), null, { blend: 1, a: 0.85, fadeIn: 0.3 });
        if (t > 0.15 && t < 1.2) for (let q = 0; q < this.fx.n(4); q++) this.pa(TOA.PT.droplet, p.x + U.rr(-0.9, 0.9), cy - 0.3, p.z + U.rr(-0.5, 0.5), 0, -7, 0, 0.45, 0.26, 0.18, drop, green);
        if (t > 0.3 && Math.random() < 0.25) { const a = Math.random() * 6.283; this.pa(TOA.PT.petal, p.x + Math.cos(a) * 0.9, C.base.y + 0.15, p.z + Math.sin(a) * 0.9, 0, 0.6, 0, 0.9, 0.05, 0.4, _k.setRGB(1, 0.6, 0.85), null, { blend: 1 }); }
      });
      for (let k = 0; k < 3; k++) this.later(0.2 + k * 0.3, () => this.floorRing(C, green, 2.4, 0.6));
    },
  });

  FX('meditate', { icon: '\u{1F9D8}', chPose: 'meditate',
    // the fighter floats up cross-legged over a glowing lotus; calm rings ripple out slowly
    heal(C, r, pal) {
      const P = TOA.POSES; C.play([[0, P.meditate], [1.3, P.meditate], [1.5, P.stance]], { k: 10, hold: 0.1, name: 'heal' });
      C.moveTo(0, 0.6, 0, 0.35, 0, U.easeOutQuad); this.later(1.3, () => C.home(0.3));
      const p = C.group.position, n = 8;
      for (let i = 0; i < n; i++) { const a = (i / n) * 6.283; this.pa(TOA.PT.petal, p.x + Math.cos(a) * 0.55, C.base.y + 0.25, p.z + Math.sin(a) * 0.55, 0, 0, 0, 1.4, 0.7, 0.7, pal.hot, pal.main, { rot: -a + Math.PI / 2, fadeIn: 0.2 }); }
      for (let k = 0; k < 3; k++) this.later(k * 0.4, () => { this.floorRing(C, pal.main, 3, 1.0); this.ring(C.group.position.x, C.group.position.y + 1.2, 0, pal.hot, 2.5, 0.9, false); });
      this.say(this.F.indexOf(C), 'Zen...', 'heal', 0.4);
    },
  });

  FX('photosynthesis', { icon: '\u{1F33B}',
    // a shaft of sunlight drops onto the fighter; leaves spiral up out of the ground and a sunflower blooms overhead
    heal(C, r, pal) {
      const P = TOA.POSES, bag = this.bag(), beam = bag.glow(G.cylOpen, _k.setRGB(1, 0.92, 0.5), 0.25), core = bag.glow(G.cylOpen, WHITE, 0.2), flower = bag.emoji('\u{1F33B}', 1.0, false);
      C.play([[0, P.chSky], [1.2, P.chSky]], { k: 10, hold: 0.2, name: 'heal' });
      this.run(1.4, (t) => {
        const p = C.group.position, k = Math.min(1, t / 0.2) * (t > 1.1 ? (1.4 - t) / 0.3 : 1);
        beam.position.set(p.x, p.y + 4.5, p.z); beam.scale.set(0.9 * k + 0.001, 9, 0.9 * k + 0.001); core.position.copy(beam.position); core.scale.set(0.35 * k + 0.001, 9, 0.35 * k + 0.001);
        C.headPos(_a); flower.position.set(_a.x, _a.y + 0.6 + U.easeOutBack(Math.min(1, t / 0.4)) * 0.2, _a.z); flower.material.opacity = k; flower.material.rotation = Math.sin(t * 3) * 0.2;
        if (Math.random() < 0.6) { const a = Math.random() * 6.283; this.pa(TOA.PT.leaf, p.x + Math.cos(a) * 0.8, C.base.y + 0.1, p.z + Math.sin(a) * 0.8, 0, U.rr(1.5, 2.5), 0, 1, 0.3, 0.2, pal.main, _k2.setRGB(0.5, 1, 0.4), { swirl: 3, cx: p.x, cz: p.z, rotv: 3, blend: 1 }); }
      }, bag);
    },
  });

  FX('feast', { icon: '\u{1F355}',
    // pizza, burgers and donuts circle the fighter's head, then zip into their mouth one at a time: NOM
    heal(C, r, pal) {
      const P = TOA.POSES, bag = this.bag(), foods = ['\u{1F355}', '\u{1F354}', '\u{1F369}', '\u{1F357}', '\u{1F34E}'].map((e, i) => ({ s: bag.emoji(e, 0.6, false), i, eaten: false }));
      C.play([[0, P.heal], [1.3, P.heal]], { k: 10, hold: 0.2, name: 'heal' });
      this.run(1.5, (t) => {
        C.headPos(_a);
        for (const f of foods) { const eat = 0.35 + f.i * 0.2, k = U.clamp((t - eat) / 0.12, 0, 1), a = t * 4 + (f.i / 5) * 6.283; _b.set(_a.x + Math.cos(a) * 1.0, _a.y + 0.3 + Math.sin(a * 2) * 0.1, _a.z + Math.sin(a) * 0.6); f.s.position.copy(_b).lerp(_a, k); f.s.scale.setScalar(0.6 * (1 - k * 0.7)); f.s.visible = k < 1;
          if (k >= 1 && !f.eaten) { f.eaten = true; this.burstP(TOA.PT.dust, _a.x, _a.y - 0.1, _a.z + 0.2, 6, 1, 2, 0.4, 0.12, 0.05, _k.setRGB(0.9, 0.7, 0.4), null, 6, 1); if (f.i % 2 === 0) this.say(this.F.indexOf(C), 'NOM!', 'heal', f.i * 0.1); } }
      }, bag);
    },
  });

  FX('secondwind', { icon: '\u{1F32C}️',
    // three ribbons of wind spiral up round the fighter and they shake the dust off in a ring
    heal(C, r, pal) {
      const P = TOA.POSES, bag = this.bag(), trs = [bag.trail(pal.main, 0.2), bag.trail(pal.hot, 0.2), bag.trail(pal.main, 0.2)];
      C.play([[0, P.crouch], [0.3, P.victory2], [1.0, P.power]], { k: 12, hold: 0.2, name: 'heal' });
      this.run(1.0, (t) => { const p = C.group.position; for (let i = 0; i < 3; i++) { const a = t * 9 + i * 2.1, r0 = 0.9 - t * 0.3; tpush(trs[i], p.x + Math.cos(a) * r0, C.base.y + t * 2.8, p.z + Math.sin(a) * r0, pal.main, 0.2); } }, bag);
      const p = C.group.position; this.burstP(TOA.PT.dust, p.x, C.base.y + 0.3, p.z, 30, 2, 6, 0.8, 0.4, 1, _k.setRGB(0.8, 0.78, 0.72), null, 0, 2, 0.3, true); this.floorRing(C, pal.main, 3.2, 0.5);
      this.say(this.F.indexOf(C), 'SECOND WIND!', 'heal', 0.4);
    },
  });

  FX('grouphug', { icon: '\u{1F917}',
    // a ring of hearts squeezes in round the fighter like a big warm hug
    heal(C, r, pal) {
      const P = TOA.POSES, bag = this.bag(), hug = bag.emoji('\u{1F917}', 1.2, false);
      C.play([[0, P.hug], [1.1, P.hug]], { k: 12, hold: 0.2, name: 'heal' });
      this.run(1.3, (t) => {
        const p = C.group.position, R = 1.8 - Math.min(1, t / 0.7) * 1.2; C.headPos(_a); hug.position.set(_a.x, _a.y + 0.9, _a.z); hug.material.opacity = Math.min(1, t * 4) * (t > 1 ? (1.3 - t) / 0.3 : 1);
        for (let i = 0; i < 10; i++) { const a = (i / 10) * 6.283 + t * 2; this.dot(TOA.PT.heart, p.x + Math.cos(a) * R, p.y + 1.2 + Math.sin(a * 2) * 0.2, p.z + Math.sin(a) * R * 0.7, 0.65, i % 2 ? pal.main : pal.hot, 0.9, 0); }
      }, bag);
      this.later(0.75, () => { const p = C.group.position; this.burstP(TOA.PT.heart, p.x, p.y + 1.2, p.z, 24, 1, 4, 0.8, 0.3, 0.05, pal.hot, pal.main, -1, 1.5); this.flashSprite(p.x, p.y + 1.2, 0.3, pal.main, 3.5, 0.4); });
    },
  });

  // ------------------------------------------------------------------ buff specials (b.stop goes true when the buff ends)
  Moves.prototype.buffLoop = function (b, bag, fn, onEnd) { this.run(30, (t, dt) => (b.stop || t > b.until + 0.3 ? false : fn(t, dt)), bag, onEnd); };

  FX('energydrink', { icon: '\u{1F964}', label: 'ENERGIZED!',
    // a can floats up and gets chugged; fizz bursts out and the fighter crackles with electricity while it lasts
    buff(C, r, pal, b) {
      const P = TOA.POSES, bag = this.bag(), can = bag.emoji('\u{1F964}', 1.1, C.facing > 0), z = new Zig(bag, 4, pal.main, 0.04), A = new V3(), B = new V3();
      C.play([[0, P.heal], [0.4, P.victory2], [0.9, P.power]], { k: 14, hold: 0.2, name: 'buffpose' });
      C.aura = { c0: pal.hot.clone(), c1: pal.main.clone(), c2: WHITE.clone() }; C.glow = 0.7;
      this.later(0.45, () => { C.headPos(_a); this.burstP(TOA.PT.bubble, _a.x, _a.y, _a.z, 24, 1, 4, 0.7, 0.2, 0.05, WHITE, pal.main, -2, 1); this.ctx.shake(0.2); });
      let zt = 0;
      this.buffLoop(b, bag, (t, dt) => {
        C.headPos(_a); const u = Math.min(1, t / 0.5); can.visible = t < 0.9; can.position.set(_a.x + C.facing * 0.4 * (1 - u), _a.y - 0.6 + u * 0.6, _a.z + 0.3); can.material.rotation = -C.facing * u * 1.6;
        zt += dt; if (zt > 0.12) { zt = 0; const p = C.group.position; A.set(p.x + U.rr(-0.5, 0.5), p.y + U.rr(0.3, 2.3), p.z + U.rr(-0.4, 0.4)); B.copy(A).add(_b.set(U.rr(-0.6, 0.6), U.rr(-0.6, 0.6), U.rr(-0.3, 0.3))); }
        z.set(A, B, 0.15, zt < 0.05 ? 1 : 0);
      });
    },
  });

  FX('battlecry', { icon: '\u{1F4E2}', chPose: 'shout', label: 'RAAAAH!',
    // a huge shout: rings of sound blast out of the fighter's mouth and a fiery aura flares up
    buff(C, r, pal, b) {
      const P = TOA.POSES; C.play([[0, P.shout], [1.0, P.shout], [1.2, P.power]], { k: 16, hold: 0.2, name: 'buffpose' });
      C.aura = { c0: pal.hot.clone(), c1: pal.main.clone(), c2: _k.setRGB(1, 0.3, 0.2).clone() }; C.glow = 0.8;
      for (let k = 0; k < 4; k++) this.later(k * 0.12, () => { C.headPos(_a); const rg = this.fx.glowMesh(G.ring, k % 2 ? pal.hot : pal.main, 0.9); if (!rg) return; let tt = 0; const fx = this.fx, x0 = _a.x, y0 = _a.y; fx.addActor({ update(dt) { tt += dt; rg.position.set(x0 + C.facing * tt * 6, y0, 0.1); rg.rotation.y = Math.PI / 2; rg.scale.setScalar(0.4 + tt * 6); rg.material.opacity = 0.9 * (1 - tt / 0.45); return tt < 0.45; }, dispose() { fx.free(rg); } }); this.ctx.shake(0.2); });
      this.buffLoop(b, null, (t) => { if (Math.random() < 0.2) { const p = C.group.position; this.pa(TOA.PT.ember, p.x + U.rr(-0.5, 0.5), p.y + U.rr(0.2, 2), p.z, 0, U.rr(1, 2), 0, 0.6, 0.18, 0.02, pal.hot, pal.main); } });
    },
  });

  FX('rageaura', { icon: '\u{1F4A2}', label: 'RAGE!',
    // tall flames roar up all round the fighter for as long as the rage lasts; anger marks pop over their head
    buff(C, r, pal, b) {
      const P = TOA.POSES, bag = this.bag(), mark = bag.emoji('\u{1F4A2}', 0.7, false), crack = bag.glow(G.planeFlat, pal.main, 0.8); this.fx.glowMap(crack, this.fx.tex.crack);
      C.play([[0, P.power], [0.9, P.power]], { k: 12, hold: 0.2, name: 'buffpose' });
      C.aura = { c0: pal.hot.clone(), c1: pal.main.clone(), c2: pal.deep.clone() }; C.glow = 1; this.ctx.shake(0.3);
      this.buffLoop(b, bag, (t) => {
        const p = C.group.position; C.headPos(_a); const pulse = (t * 1.5) % 1;
        mark.position.set(_a.x + 0.35, _a.y + 0.45, _a.z); mark.scale.setScalar(0.5 + Math.sin(pulse * Math.PI) * 0.35); mark.material.opacity = Math.sin(pulse * Math.PI);
        crack.position.set(p.x, C.base.y + 0.04, p.z); crack.scale.set(2.4, 1, 2.4); crack.material.opacity = 0.5 + Math.sin(t * 8) * 0.2;
        for (let q = 0; q < this.fx.n(4); q++) { const a = Math.random() * 6.283, R = 0.55 * C.scale; this.pa(TOA.PT.flame, p.x + Math.cos(a) * R, p.y + 0.1, p.z + Math.sin(a) * R, 0, U.rr(4, 8), 0, 0.55, 1.0 * C.scale, 0.15, pal.hot, pal.main, { rot: 0 }); }
      });
    },
  });

  FX('berserk', { icon: '\u{1FA78}', label: 'BERSERK!',
    // glowing red eyes leave streaks, jagged red lightning snaps around the body, the floor cracks
    buff(C, r, pal, b) {
      const P = TOA.POSES, bag = this.bag(), e1 = bag.trail(pal.main, 0.08), e2 = bag.trail(pal.main, 0.08), zz = [new Zig(bag, 5, pal.main, 0.07), new Zig(bag, 5, pal.alt, 0.07), new Zig(bag, 5, pal.main, 0.07)], A = new V3(), B = new V3();
      C.play([[0, P.hitBig], [0.15, P.clawUp], [0.6, P.chMelee]], { k: 18, hold: 0.2, name: 'buffpose' });
      C.aura = { c0: pal.main.clone(), c1: pal.deep.clone(), c2: _k.setRGB(1, 0.1, 0.1).clone() }; C.glow = 1;
      this.floorRing(C, pal.main, 3.5, 0.5); this.ctx.shake(0.4);
      this.buffLoop(b, bag, (t) => {
        C.eyePos(_a, false); tpush(e1, _a.x, _a.y, _a.z, pal.main, 0.08); C.eyePos(_a, true); tpush(e2, _a.x, _a.y, _a.z, pal.main, 0.08);
        const p = C.group.position; for (const z of zz) { A.set(p.x + U.rr(-0.6, 0.6), p.y + U.rr(0.2, 2.4), p.z + U.rr(-0.4, 0.4)); B.set(A.x + U.rr(-0.9, 0.9), A.y + U.rr(-0.9, 0.9), A.z); z.set(A, B, 0.2, Math.random() < 0.55 ? 1 : 0); }
        for (let q = 0; q < 2; q++) this.pa(TOA.PT.smoke, p.x + U.rr(-0.5, 0.5), p.y + U.rr(0, 1.5), p.z + U.rr(-0.3, 0.3), 0, U.rr(2, 3), 0, 0.6, 0.5, 1, pal.main, pal.deep, { blend: 1, a: 0.6 });
      });
    },
  });

  FX('speedboost', { icon: '\u{1F45F}', label: 'SPEED UP!',
    // wind streaks rush past and an afterimage flickers behind the fighter; sparks crackle at their feet
    buff(C, r, pal, b) {
      const P = TOA.POSES, gh = C.getGhosts()[1]; gh.on = true; gh.mat.color.copy(pal.main);
      C.play([[0, P.crouch], [0.3, P.charge], [0.8, P.stance]], { k: 16, hold: 0.2, name: 'buffpose' });
      this.burstP(TOA.PT.streak, C.group.position.x, C.group.position.y + 1, 0, 20, 6, 12, 0.25, 1, 0.3, pal.hot, null, 0, 1, 0, true);
      this.buffLoop(b, null, (t) => {
        const p = C.group.position; gh.on = Math.sin(t * 30) > -0.3; gh.dx = -C.facing * (0.35 + Math.sin(t * 7) * 0.1); gh.dz = 0;
        if (Math.random() < 0.5) this.pa(TOA.PT.streak, p.x + C.facing * U.rr(0.5, 1.5), p.y + U.rr(0.2, 2.2), p.z + U.rr(-0.6, 0.6), -C.facing * 10, 0, 0, 0.15, 0.8, 0.3, pal.hot, null, { rot: 0, a: 0.7 });
        if (Math.random() < 0.3) this.pa(TOA.PT.spark, p.x + U.rr(-0.3, 0.3), C.base.y + 0.1, p.z + U.rr(-0.3, 0.3), U.rr(-2, 2), U.rr(1, 3), 0, 0.25, 0.15, 0, WHITE, pal.main, { grav: 6 });
      }, () => { gh.on = false; });
    },
  });

  FX('luckyclover', { icon: '\u{1F340}', label: 'LUCKY!',
    // a four-leaf clover spins over the fighter's head and a shower of golden sparkles falls around them
    buff(C, r, pal, b) {
      const P = TOA.POSES, bag = this.bag(), cl = bag.emoji('\u{1F340}', 0.9, false), gold = _k.setRGB(1, 0.85, 0.3).clone();
      C.play([[0, P.victory2], [0.4, P.victory], [0.9, P.power]], { k: 14, hold: 0.2, name: 'buffpose' });
      this.burstP(TOA.PT.star, C.group.position.x, C.group.position.y + 2.2, 0, 30, 1, 4, 1, 0.3, 0.05, gold, pal.main, 3, 1);
      this.buffLoop(b, bag, (t) => {
        C.headPos(_a); cl.position.set(_a.x, _a.y + 0.75 + Math.sin(t * 3) * 0.08, _a.z); cl.material.rotation = t * 2; cl.scale.setScalar(0.5 + Math.min(1, t * 3) * 0.4);
        if (Math.random() < 0.3) { const p = C.group.position; this.pa(TOA.PT.star, p.x + U.rr(-0.9, 0.9), p.y + 2.8, p.z + U.rr(-0.5, 0.5), 0, -1.5, 0, 1.1, 0.22, 0.1, gold, pal.main, { rotv: 4 }); }
      });
    },
  });

  FX('peptalk', { icon: '\u{1F4E3}', label: 'YOU GOT THIS!',
    // a megaphone, a burst of rainbow confetti and sparkles: the fighter believes in themselves
    buff(C, r, pal, b) {
      const P = TOA.POSES, bag = this.bag(), mega = bag.emoji('\u{1F4E3}', 0.8, C.facing > 0);
      C.play([[0, P.shout], [0.5, P.victory], [1.0, P.power]], { k: 14, hold: 0.2, name: 'buffpose' });
      const p0 = C.group.position; for (let i = 0; i < 6; i++) this.burstP(TOA.PT.pixel, p0.x, p0.y + 2.4, p0.z, 8, 2, 6, 1.4, 0.18, 0.12, RAINBOW[i], null, 4, 1.2, 2);
      this.buffLoop(b, bag, (t) => {
        C.headPos(_a); mega.visible = t < 1.2; mega.position.set(_a.x + C.facing * 0.5, _a.y - 0.05, _a.z + 0.2); mega.material.opacity = Math.max(0, 1 - Math.max(0, t - 0.9) / 0.3);
        if (Math.random() < 0.12) { const p = C.group.position; this.pa(TOA.PT.pixel, p.x + U.rr(-0.8, 0.8), p.y + 2.6, p.z + U.rr(-0.4, 0.4), U.rr(-0.5, 0.5), 0, 0, 1.2, 0.15, 0.1, RAINBOW[Math.floor(Math.random() * 6)], null, { grav: 2, rotv: 6 }); }
      });
    },
  });

  FX('thirdeye', { icon: '\u{1F441}️', label: 'THIRD EYE!',
    // an eye opens on the fighter's forehead; psychic rings pulse out of it and a rune circle turns behind their head
    buff(C, r, pal, b) {
      const P = TOA.POSES, bag = this.bag(), eye = bag.emoji('\u{1F441}️', 0.45, false), sig = bag.glow(G.plane, pal.main, 0.7); this.fx.glowMap(sig, this.fx.tex.circle);
      C.play([[0, P.chEyes], [0.5, P.power]], { k: 12, hold: 0.2, name: 'buffpose' });
      let rt = 0;
      this.buffLoop(b, bag, (t, dt) => {
        C.headPos(_a); eye.position.set(_a.x + C.facing * 0.12, _a.y + 0.08, _a.z + 0.15); eye.scale.set(0.45, 0.45 * Math.min(1, t * 3), 1);
        sig.position.set(_a.x - C.facing * 0.2, _a.y + 0.1, _a.z - 0.4); sig.rotation.z = t * 0.8; const k = 1.6 * Math.min(1, t * 3); sig.scale.set(k, k, 1); sig.material.opacity = 0.55;
        rt += dt; if (rt > 0.5) { rt = 0; this.ring(_a.x + C.facing * 0.12, _a.y + 0.08, _a.z + 0.15, pal.hot, 1.6, 0.6, false); }
      });
    },
  });

  TOA.Moves = Moves;
})();
