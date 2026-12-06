/* Tower of Anything - the DOM UI: HUD, the move box anchored under your fighter, the move card, the opponent's
 * speech bubble, charge rings, floating damage numbers, announcements and the menu screens.
 */
(function () {
  'use strict';
  const TOA = window.TOA;
  const U = TOA.U;
  const $ = (id) => document.getElementById(id);
  const V = new THREE.Vector3();

  const STATUS_ICON = { burn: '\u{1F525}', freeze: '\u{1F9CA}', stun: '\u{1F4AB}', poison: '\u{1F922}', pull: '\u{1F9F2}', push: '\u{1F4A8}', lift: '\u{1F388}', slow: '\u{1F40C}', blind: '\u{1F648}', shrink: '\u{1F41C}', confuse: '\u{1F635}', drain: '\u{1F9DB}', weaken: '\u{1F494}' };
  const FORM_LABEL = { blackhole: 'black hole', gravitywell: 'gravity well', timestop: 'time stop', powerup: 'power up', orb: 'orb', shards: 'shards', explosion: 'explosion' };
  const IDEAS = ['open a black hole', 'summon 100 sharks', 'throw a piano', 'giant fireball', 'become a dragon', 'tornado of bees', 'laser eyes', 'meteor shower from space', 'tsunami',
    'freeze him in an ice cage', 'vines from the ground', 'rain tacos', 'lightning storm', 'drive a monster truck into him', 'time stop', 'reflect', 'shield', 'dodge', 'heal',
    'combo punch', 'uppercut', 'kamehameha', 'stampede of cows', 'banana barrage', 'ninja star', 'teleport behind him', 'rocket punch', 'ghost army', 'sonic scream', 'katana slash',
    'earthquake', 'rainbow beam', 'poison cloud', 'shadow clone decoy', 'power up', 'grow giant', 'bubble dome', 'throw a car', 'summon a giant robot', 'dragon breath',
    'cosmic nova', 'ice spikes from the ground', 'kraken tentacles', 'swarm of bats', 'magnet pull', 'acid rain', 'super saiyan', 'pillow fort', 'hammer smash', 'firework missiles',
    'dragon fist', 'spirit bomb', 'chain lightning', 'army of skeletons', 'spinning tornado kick', 'prism beam', 'disco ball', 'phoenix dive', 'giant hand from the sky',
    'hundred hand slap', 'sakura storm', 'galaxy spiral', 'robot drones', 'homing hearts', 'snowball gatling', 'time rewind', 'battle cry', 'pizza party'];

  const DEF_IDEAS = ['shield', 'dodge', 'reflect', 'counter punch', 'parry', 'teleport', 'ice wall', 'bubble dome', 'hide behind a giant turtle', 'eat the attack',
    'stone armor', 'shadow clone decoy', 'block with a frying pan', 'summon a golem to protect me', 'catch it and throw it back', 'force field', 'duck and roll',
    'smoke bomb', 'giant umbrella', 'crystal fortress', 'trampoline', 'spinning blade wall', 'angel wings'];
  // the element that blocks `el` best ("water" vs fire), or null
  function counterElement(el) {
    const L = window.TowerLexicon; if (!L || !L.elements) return null;
    for (const k of Object.keys(L.elements)) { const d = L.elements[k]; if (!d.colorOnly && d.counters && d.counters.indexOf(el) >= 0) return k; }
    return null;
  }
  function UI(game) {
    this.game = game;
    this.hist = []; this.histI = -1;
    this.floaters = []; this.anchorPos = { x: 0, y: 0 };
    this.bubbleT = 0; this.cardT = 0; this.annT = 0;
    this.rings = [{ el: $('ring0'), t: 0, dur: 0, on: false }, { el: $('ring1'), t: 0, dur: 0, on: false }];
    const fl = $('floaters');
    for (let i = 0; i < 18; i++) { const d = document.createElement('div'); d.className = 'floater'; fl.appendChild(d); this.floaters.push({ el: d, on: false, t: 0, life: 1, pos: new THREE.Vector3(), dx: 0 }); }
    this.input = $('move');
    this.input.addEventListener('keydown', (e) => this.onKey(e));
    $('sendBtn').addEventListener('click', () => this.send());
    this.chipsEl = $('chips');
    this.chipsEl.addEventListener('click', (e) => { const c = e.target.closest('.chip'); if (!c) return; this.input.value = c.textContent; this.send(); });
    this.newChips();
    this.inputWrap = $('inputWrap');
  }
  UI.STATUS_ICON = STATUS_ICON;

  UI.prototype.onKey = function (e) {
    if (e.key === 'Enter') { e.preventDefault(); this.send(); return; }
    if (e.key === 'ArrowUp') { e.preventDefault(); if (!this.hist.length) return; this.histI = this.histI < 0 ? this.hist.length - 1 : Math.max(0, this.histI - 1); this.input.value = this.hist[this.histI]; return; }
    if (e.key === 'ArrowDown') { e.preventDefault(); if (this.histI < 0) return; this.histI++; if (this.histI >= this.hist.length) { this.histI = -1; this.input.value = ''; } else this.input.value = this.hist[this.histI]; }
  };
  UI.prototype.send = function () {
    const text = this.input.value.trim().slice(0, 140);
    if (!text) { this.input.focus(); return; }
    if (this.hist[this.hist.length - 1] !== text) this.hist.push(text);
    if (this.hist.length > 40) this.hist.shift();
    this.histI = -1; this.input.value = '';
    this.newChips();
    this.game.playerMove(text);
    this.input.focus({ preventScroll: true });
  };
  UI.prototype.newChips = function (defs) {
    const picks = [];
    if (defs) for (const d of defs) if (picks.length < 3 && picks.indexOf(d) < 0) picks.push(d);
    const want = defs ? 3 : 2;
    while (picks.length < want) { const s = U.pick(IDEAS); if (picks.indexOf(s) < 0) picks.push(s); }
    if (!defs) { let d; do { d = U.pick(DEF_IDEAS); } while (picks.indexOf(d) >= 0); picks.splice(Math.floor(Math.random() * 3), 0, d); }
    this.chipsEl.innerHTML = '';
    for (const p of picks) {
      const b = document.createElement('button'); b.type = 'button'; b.textContent = p;
      const r = window.TowerInterpreter ? window.TowerInterpreter.interpret(p) : null;
      b.className = 'chip' + (r && r.role === 'defend' ? ' def' : '');
      this.chipsEl.appendChild(b);
    }
  };
  // A big move is coming at you: red warning with a countdown, and the idea chips become defences that beat it.
  UI.prototype.danger = function (r, id, secs) {
    const el = $('danger'); if (!el) return;
    this.dangerId = id; this.dangerT = secs; this.dangerDur = secs;
    el.className = 'on';
    el.querySelector('.dtxt').textContent = '⚠️ ' + (r.name || 'BIG MOVE').toUpperCase().slice(0, 28) + ' INCOMING! DEFEND!';
    const ce = counterElement(r.element);
    const big = r.delivery === 'vortex' || r.delivery === 'rain' || (r.delivery === 'area' && r.size >= 2.4);
    const defs = [];
    if (ce) defs.push(ce + (r.delivery === 'beam' ? ' wall' : ' shield'));
    defs.push(big ? 'teleport' : r.delivery === 'melee' || r.delivery === 'charge' ? 'counter punch' : r.delivery === 'beam' || r.delivery === 'projectile' ? 'reflect' : 'dodge');
    defs.push(big ? 'eat the attack' : U.pick(['shield', 'parry', 'hide behind a giant turtle', 'dodge']));
    this.newChips(defs);
  };
  UI.prototype.dangerSafe = function (text) {
    const el = $('danger'); if (!el || !this.dangerId) return;
    el.className = 'on safe'; el.querySelector('.dtxt').textContent = text;
  };
  UI.prototype.dangerOff = function (id) {
    if (id != null && id !== this.dangerId) return;
    const el = $('danger'); if (el) el.className = '';
    if (this.dangerId) { this.dangerId = null; this.newChips(); }
  };
  UI.prototype.showInput = function (on) {
    this.inputWrap.classList.toggle('on', !!on);
    if (on && !this.game.touch) setTimeout(() => { try { this.input.focus({ preventScroll: true }); } catch (e) { /* ignore */ } }, 50);
  };
  UI.prototype.showHUD = function (on) { $('hud').classList.toggle('on', !!on); };
  UI.prototype.setNames = function (a, b) { $('name0').textContent = a; $('name1').textContent = b; };
  UI.prototype.setFloor = function (n, name, extra) { $('floorN').textContent = 'FLOOR ' + n; $('floorName').textContent = name + (extra || ''); };
  UI.prototype.setTimer = function (s) { const v = Math.max(0, Math.ceil(s)); const el = $('timer'); if (el._v !== v) { el._v = v; el.textContent = v; el.classList.toggle('low', v <= 10); } };
  UI.prototype.setScore = function (score, you, show) {
    const el = $('dots'); if (!show) { el.innerHTML = ''; return; }
    const me = score[you] || 0, them = score[1 - you] || 0; let h = '<span class="me">';
    for (let i = 0; i < 3; i++) h += '<i class="' + (i < me ? 'w' : '') + '"></i>';
    h += '</span><span class="vs">ROUND</span><span class="them">';
    for (let i = 0; i < 3; i++) h += '<i class="' + (i < them ? 'w' : '') + '"></i>';
    el.innerHTML = h + '</span>';
  };
  // side 0 = you (left), side 1 = opponent (right)
  UI.prototype.setBars = function (side, pl) {
    const s = side;
    const hp = U.clamp(pl.hp, 0, 100), en = U.clamp(pl.energy, 0, 100);
    const hpEl = $('hp' + s), lag = $('hpl' + s), enEl = $('en' + s);
    hpEl.style.width = hp + '%'; enEl.style.width = en + '%';
    if (hpEl._v == null || hp < hpEl._v) { clearTimeout(lag._t); lag._t = setTimeout(() => { lag.style.width = hp + '%'; }, 350); } else lag.style.width = hp + '%';
    hpEl._v = hp;
    $('hpv' + s).textContent = Math.round(hp);
    hpEl.classList.toggle('low', hp <= 25);
    const st = (pl.status || []).map((k) => STATUS_ICON[k] || '').join('') + (pl.defense ? '\u{1F6E1}️' : '') + (pl.buff ? '⚡' : '');
    const se = $('st' + s); if (se._v !== st) { se._v = st; se.textContent = st; }
  };

  UI.prototype.tags = function (r) {
    const out = [];
    const icon = TOA.Moves.FORM_ICON[r.form] || '✨';
    out.push(icon + ' ' + (r.mystery ? 'mystery move' : (FORM_LABEL[r.form] || r.form)));
    if (r.subject) out.push((r.subject.emoji || '') + ' ' + r.subject.label + (r.realCount > 1 ? ' ×' + r.realCount : ''));
    if (r.element && r.element !== 'force') out.push(r.element.replace('_', ' '));
    for (const e of r.effects || []) out.push(e);
    if (r.size >= 1.6) out.push('giant'); else if (r.size <= 0.6) out.push('tiny');
    if (r.cosmic) out.push('\u{1F30C} cosmic');
    return out.join(' · ');
  };
  UI.prototype.moveCard = function (r, mine) {
    const el = $('movecard');
    $('mname').textContent = r.name;
    $('mtags').textContent = this.tags(r) + (r.role === 'attack' ? '  •  ' + r.damage + ' dmg' : r.role === 'heal' ? '  •  +' + r.heal + ' HP' : '') + (r.tired ? '  •  tired!' : '');
    el.className = 'on ' + (mine ? 'mine' : 'theirs') + (r.power >= 8 ? ' big' : '');
    el.style.setProperty('--mc', r.colors[0] === '#000000' || r.colors[0] === '#141414' ? r.colors[2] : r.colors[0]);
    void el.offsetWidth; el.classList.add('pop');
    this.cardT = 2.4;
  };
  UI.prototype.bubble = function (text) {
    const el = $('bubble'); el.textContent = '“' + text.slice(0, 80) + '”'; el.classList.add('on'); this.bubbleT = 2.6;
  };
  UI.prototype.chargeRing = function (side, dur, color) {
    const r = this.rings[side]; r.on = true; r.t = 0; r.dur = Math.max(0.05, dur); r.el.style.setProperty('--rc', color || '#fff'); r.el.classList.add('on');
  };
  UI.prototype.stopRing = function (side) { const r = this.rings[side]; r.on = false; r.el.classList.remove('on'); };
  UI.prototype.announce = function (text, cls, dur) {
    const el = $('announce'); el.textContent = text; el.className = 'on ' + (cls || ''); void el.offsetWidth; el.classList.add('pop'); this.annT = dur || 1.4;
  };
  UI.prototype.floatText = function (pos, text, cls) {
    let f = null; for (const x of this.floaters) if (!x.on) { f = x; break; }
    if (!f) f = this.floaters[0];
    f.on = true; f.t = 0; f.life = cls && cls.indexOf('dmg') >= 0 ? 1.1 : 1.3; f.pos.copy(pos); f.dx = (Math.random() - 0.5) * 30;
    f.el.textContent = text; f.el.className = 'floater on ' + (cls || '');
  };

  UI.prototype.project = function (pos, out) {
    V.copy(pos).project(this.game.camera);
    const c = this.game.canvas; out.x = (V.x + 1) / 2 * c.clientWidth; out.y = (1 - V.y) / 2 * c.clientHeight; out.z = V.z; return out;
  };
  const P2 = { x: 0, y: 0, z: 0 };
  UI.prototype.clearFloaters = function () { for (const f of this.floaters) { f.on = false; f.el.className = 'floater'; f.el.style.opacity = '0'; } };
  UI.prototype.update = function (dt) {
    if (this.dangerId) {
      this.dangerT -= dt;
      const bar = document.querySelector('#danger .dbar i');
      if (bar) bar.style.transform = 'scaleX(' + Math.max(0, this.dangerT / (this.dangerDur || 1)).toFixed(3) + ')';
      if (this.dangerT < -0.8) this.dangerOff();
    }
    const g = this.game, F = g.fighters;
    const W = g.canvas.clientWidth, H = g.canvas.clientHeight;
    // the move box sits under YOUR fighter, clamped on screen
    if (this.inputWrap.classList.contains('on')) {
      V.set(F[0].base.x, 0.05, 1.6); this.project(V, P2);
      const w = this.inputWrap.offsetWidth || 320, h = this.inputWrap.offsetHeight || 110;
      let x = P2.x - w / 2, y = P2.y + 6;
      x = U.clamp(x, 8, W - w - 8); y = U.clamp(y, 70, H - h - 8);
      this.anchorPos.x = U.lerp(this.anchorPos.x || x, x, 0.25); this.anchorPos.y = U.lerp(this.anchorPos.y || y, y, 0.25);
      this.inputWrap.style.transform = 'translate(' + Math.round(this.anchorPos.x) + 'px,' + Math.round(this.anchorPos.y) + 'px)';
    }
    // speech bubble over the opponent
    const b = $('bubble');
    if (this.bubbleT > 0) {
      this.bubbleT -= dt; if (this.bubbleT <= 0) b.classList.remove('on');
      F[1].headPos(V); V.y += 0.9; this.project(V, P2);
      const bw = b.offsetWidth || 160;
      b.style.transform = 'translate(' + Math.round(U.clamp(P2.x - bw / 2, 6, W - bw - 6)) + 'px,' + Math.round(U.clamp(P2.y - (b.offsetHeight || 40), 60, H - 60)) + 'px)';
    }
    if (this.cardT > 0) { this.cardT -= dt; if (this.cardT <= 0) $('movecard').classList.remove('on', 'pop'); }
    if (this.annT > 0) { this.annT -= dt; if (this.annT <= 0) $('announce').classList.remove('on', 'pop'); }
    // charge rings over the casters
    for (let i = 0; i < 2; i++) {
      const r = this.rings[i]; if (!r.on) continue;
      r.t += dt; const u = Math.min(1, r.t / r.dur);
      F[i].headPos(V); V.y += 0.75; this.project(V, P2);
      r.el.style.transform = 'translate(' + Math.round(P2.x - 22) + 'px,' + Math.round(P2.y - 22) + 'px)';
      r.el.style.setProperty('--p', (u * 100).toFixed(1));
      if (u >= 1) { r.on = false; r.el.classList.remove('on'); }
    }
    for (const f of this.floaters) {
      if (!f.on) continue;
      f.t += dt; const u = f.t / f.life;
      if (u >= 1) { f.on = false; f.el.className = 'floater'; f.el.style.opacity = '0'; continue; }
      this.project(f.pos, P2);
      const rise = U.easeOutCubic(u) * 70, sc = u < 0.12 ? 0.6 + (u / 0.12) * 0.7 : 1.3 - Math.min(0.3, (u - 0.12) * 1.2);
      f.el.style.transform = 'translate(' + Math.round(P2.x + f.dx * u) + 'px,' + Math.round(P2.y - rise) + 'px) translate(-50%,-50%) scale(' + sc.toFixed(2) + ')';
      f.el.style.opacity = u > 0.75 ? ((1 - u) / 0.25).toFixed(2) : '1';
    }
  };

  // ---------------------------------------------------------------- screens
  UI.prototype.screen = function (id) {
    document.querySelectorAll('.screen').forEach((s) => s.classList.toggle('on', s.id === id));
    document.body.classList.toggle('menu', !!id);
  };
  UI.prototype.result = function (opts) {
    $('resEmoji').textContent = opts.emoji || '\u{1F3C6}';
    $('resTitle').textContent = opts.title; $('resSub').textContent = opts.sub || '';
    $('resTitle').className = opts.win ? 'win' : 'lose';
    $('resPrimary').textContent = opts.primary || 'Play again';
    $('resSecondary').textContent = opts.secondary || 'Title screen';
    $('resPrimary').hidden = !opts.primary && opts.primary !== undefined;
    this.screen('resultScreen');
  };

  TOA.UI = UI;
})();
