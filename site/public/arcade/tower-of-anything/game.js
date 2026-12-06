/* Tower of Anything - the game: renderer + post, camera, time (hit-stop / slow-mo), the solo climb, online play,
 * the climb cinematic between floors, and dev hooks (window.__tower, ?floor=N&demo=text).
 */
(function () {
  'use strict';
  const TOA = window.TOA;
  const U = TOA.U;
  const TC = window.TowerCombat;
  const GAME = 'tower-of-anything';
  const $ = (id) => document.getElementById(id);

  const FINAL_V = `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`;
  const FINAL_F = `
    uniform sampler2D tDiffuse; uniform float uDesat, uDark, uFlash, uAb, uVig; uniform vec3 uFlashCol; varying vec2 vUv;
    void main(){
      vec2 uv = vUv; vec2 d = uv - 0.5;
      vec3 c;
      if (uAb > 0.001) { c.r = texture2D(tDiffuse, uv + d * uAb * 0.025).r; c.g = texture2D(tDiffuse, uv).g; c.b = texture2D(tDiffuse, uv - d * uAb * 0.025).b; }
      else c = texture2D(tDiffuse, uv).rgb;
      float l = dot(c, vec3(0.299, 0.587, 0.114));
      c = mix(c, vec3(l) * vec3(0.92, 0.97, 1.08), uDesat);
      c = mix(c, c * vec3(0.75, 0.7, 0.95), uDark * 0.4);
      c += uFlashCol * uFlash;
      float v = smoothstep(0.95, 0.3, length(d * vec2(1.0, 0.85)) * (1.0 + uVig));
      c *= mix(0.62, 1.0, v);
      c = mix(vec3(dot(c, vec3(0.299, 0.587, 0.114))), c, 1.08);
      gl_FragColor = vec4(c, 1.0);
    }`;

  function safe(fn, fallback) { try { return fn(); } catch (e) { return fallback; } }

  function Game() {
    this.canvas = $('c');
    this.touch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    const qp = U.qs('q');
    const small = Math.min(window.innerWidth, window.innerHeight) < 600;
    this.q = qp != null ? U.clamp(+qp | 0, 0, 2) : small ? 1 : 2;
    this.autoQ = qp == null;
    this.renderer = new THREE.WebGLRenderer({ canvas: this.canvas, antialias: false, powerPreference: 'high-performance', preserveDrawingBuffer: !!U.qs('shots') });
    this.renderer.shadowMap.enabled = this.q > 0;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping; this.renderer.toneMappingExposure = 0.86;
    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(38, 1, 0.1, 2600);
    this.camera.position.set(0, 5, 16);
    this.fx = new TOA.VFX(this.scene, this.camera, { particles: 6000 });
    this.fx.setBudget(this.q === 2 ? 1 : this.q === 1 ? 0.7 : 0.45);
    this.arena = new TOA.Arena(this.scene, this.renderer, this.fx, this.camera, this.q);
    this.fighters = [new TOA.Fighter(this.scene, this.fx, 0), new TOA.Fighter(this.scene, this.fx, 1)];
    this.fighters[1].setLook(TOA.Fighter.LOOKS.floors[1]);
    // post
    this.composer = new THREE.EffectComposer(this.renderer);
    this.composer.addPass(new THREE.RenderPass(this.scene, this.camera));
    this.bloom = new THREE.UnrealBloomPass(new THREE.Vector2(256, 256), 0.5, 0.45, 0.93);
    this.composer.addPass(this.bloom);
    this.final = new THREE.ShaderPass({ uniforms: { tDiffuse: { value: null }, uDesat: { value: 0 }, uDark: { value: 0 }, uFlash: { value: 0 }, uAb: { value: 0 }, uVig: { value: 0.1 }, uFlashCol: { value: new THREE.Color(1, 1, 1) } }, vertexShader: FINAL_V, fragmentShader: FINAL_F });
    this.composer.addPass(this.final);
    // camera rig state
    this.cam = { base: new THREE.Vector3(0, 5, 16), look: new THREE.Vector3(0, 1.8, 0), trauma: 0, punch: null, lookUp: 0, wide: 0, fov: 38, mode: 'fight', t: 0 };
    this.time = 0; this.hitStopT = 0; this.slowT = 0; this.slowScale = 1; this.desatT = 0; this.desatV = 0; this.darkT = 0;
    const self = this;
    this.moves = new TOA.Moves({
      fx: this.fx, fighters: this.fighters, camera: this.camera,
      floatText: (p, t, c) => self.ui.floatText(p, t, c),
      shake: (a) => { self.cam.trauma = Math.min(1, self.cam.trauma + a); },
      punch: (pos, amt, dur) => { self.cam.punch = { p: pos.clone ? pos.clone() : new THREE.Vector3(pos.x, pos.y, pos.z), amt, t: 0, dur }; },
      hitStop: (d) => { self.hitStopT = Math.max(self.hitStopT, d); },
      slowMo: (s, d) => { if (self.mode === 'online') { s = Math.max(0.7, s); d = Math.min(d, 0.4); } self.slowScale = Math.min(self.slowT > 0 ? self.slowScale : 1, s); self.slowT = Math.max(self.slowT, d); },
      flash: (a, col) => { if (a > self.final.uniforms.uFlash.value) { self.final.uniforms.uFlash.value = a; self.final.uniforms.uFlashCol.value.copy(col); } self.final.uniforms.uAb.value = Math.max(self.final.uniforms.uAb.value, a * 2.5); },
      desat: (v, d) => { self.desatV = v; self.desatT = d; },
      dark: (v, d) => { self.arena.darkTarget = v; self.darkT = Math.max(self.darkT, d); },
    });
    this.ui = new TOA.UI(this);
    this.net = new TOA.Net({ onMessage: (m) => this.onNet(m), onError: (msg) => this.netError(msg), onTimeUp: () => this.noTime() });
    // platform SDK (optional: the game must run without it)
    this.mg = safe(() => (window.Marshellis ? window.Marshellis.init({ game: GAME }) : null), null);
    this.mode = 'title'; this.state = 'title'; this.paused = false; this.duel = null; this.you = 0; this.floor = 1;
    this.snapT = 0; this.fpsAcc = 0; this.fpsN = 0; this.fpsCheck = 0; this.last = performance.now();
    this.bindMenus();
    this.resize();
    window.addEventListener('resize', () => this.resize());
    if (window.visualViewport) window.visualViewport.addEventListener('resize', () => this.resize());
    this.prefillName();
    this.devHooks();
    const fl = U.qs('floor'), demo = U.qs('demo');
    if (fl || demo) this.startDemo(+fl || 1, demo); else this.startTitle();
    requestAnimationFrame((t) => this.loop(t));
  }

  // ---------------------------------------------------------------- sizing / quality
  Game.prototype.resize = function () {
    const vv = window.visualViewport;
    const w = Math.round(window.innerWidth), h = Math.round(vv ? vv.height : window.innerHeight);
    const app = $('app'); app.style.height = h + 'px'; if (vv) app.style.transform = 'translateY(' + Math.round(vv.offsetTop) + 'px)';
    const dpr = Math.min(2, window.devicePixelRatio || 1) * (this.q === 2 ? 1 : this.q === 1 ? 0.75 : 0.6);
    this.renderer.setPixelRatio(Math.max(0.75, dpr));
    this.renderer.setSize(w, h, true);
    this.composer.setPixelRatio && this.composer.setPixelRatio(this.renderer.getPixelRatio());
    this.composer.setSize(w, h);
    const bk = this.q === 2 ? 0.5 : this.q === 1 ? 0.4 : 0.3;
    this.bloom.setSize(Math.round(w * bk), Math.round(h * bk));
    this.camera.aspect = w / h;
    // fit both pedestals (and a margin) on any aspect: widen the lens on tall phones
    const a = w / h; let fov = 38;
    const W = a < 1 ? 6.4 : 7.6;
    let dist = W / (Math.tan((fov * Math.PI) / 360) * a);
    if (dist > 22) { dist = 22; fov = Math.min(72, (Math.atan(W / (dist * a)) * 360) / Math.PI); }
    dist = Math.max(12.5, dist);
    this.cam.fov = fov; this.camera.fov = fov; this.camera.updateProjectionMatrix();
    this.cam.base.set(0, 4.2 + dist * 0.1, dist);
    this.cam.look.set(0, a < 1 ? 1.2 : 1.75, 0);
    this.fx.setScale(h * this.renderer.getPixelRatio(), fov);
    this.W = w; this.H = h;
  };
  Game.prototype.setQuality = function (q) {
    if (q === this.q) return;
    this.q = q;
    this.renderer.shadowMap.enabled = q > 0; this.arena.key.castShadow = q > 0;
    this.scene.traverse((o) => { if (o.material && o.material.needsUpdate !== undefined && o.isMesh) o.material.needsUpdate = true; });
    this.fx.setBudget(q === 2 ? 1 : q === 1 ? 0.7 : 0.45);
    this.bloom.enabled = q > 0 || true;
    this.resize();
  };

  // ---------------------------------------------------------------- time + camera
  Game.prototype.timeScale = function () {
    let s = 1;
    if (this.hitStopT > 0) s = 0.04;
    if (this.slowT > 0) s = Math.min(s, this.slowScale);
    return s;
  };
  const _cv = new THREE.Vector3(), _cl = new THREE.Vector3(), _wv = new THREE.Vector3(), _wl = new THREE.Vector3();
  Game.prototype.updateCamera = function (rdt) {
    const c = this.cam; c.t += rdt;
    const t = c.t, cam = this.camera;
    if (c.mode === 'title') {
      const a = Math.sin(t * 0.08) * 0.55;
      const d = c.base.z * 1.05;
      _cv.set(Math.sin(a) * d, c.base.y + 1 + Math.sin(t * 0.13) * 0.6, Math.cos(a) * d);
      _cl.set(0, 2.2, 0);
    } else {
      _cv.copy(c.base); _cl.copy(c.look);
      _cv.x += Math.sin(t * 0.23) * 0.35; _cv.y += Math.sin(t * 0.31) * 0.15; _cl.x += Math.sin(t * 0.17) * 0.12;
      _cl.y += c.lookUp;
      _cv.y += c.lookUp * 0.5;
      if (c.wide > 0.001) { const w = U.smooth(c.wide); _cv.lerp(_wv.set(-6, 9, c.base.z + 14), w); _cl.lerp(_wl.set(2, 4.5, -6), w); }
    }
    if (c.punch) {
      const p = c.punch; p.t += rdt; const k = U.bump(p.t / p.dur, 0, 0.15, 0.6, 1) * p.amt;
      _cv.lerp(p.p, k * 0.55); _cl.lerp(p.p, k * 0.7);
      if (p.t >= p.dur) c.punch = null;
    }
    c.trauma = Math.max(0, c.trauma - rdt * 1.4);
    const sh = c.trauma * c.trauma;
    if (sh > 0) { _cv.x += (Math.sin(t * 71) + Math.sin(t * 43)) * 0.22 * sh; _cv.y += (Math.sin(t * 59) + Math.sin(t * 37)) * 0.18 * sh; _cl.x += Math.sin(t * 67) * 0.1 * sh; }
    cam.position.copy(_cv); cam.lookAt(_cl);
    if (sh > 0) cam.rotation.z += Math.sin(t * 53) * 0.012 * sh;
    this.arena.sky.position.copy(cam.position);
  };

  Game.prototype.loop = function (now) {
    requestAnimationFrame((t) => this.loop(t));
    const raw = Math.max(0, (now - this.last) / 1000), rdt = Math.min(0.05, raw); this.last = now;
    if (this.paused) return;
    this.frame(rdt, true);
    // adaptive quality (measured on real frame time; ignore hitches over 0.5 s such as tab switches)
    if (this.autoQ && this.q > 0 && raw < 0.5) {
      this.fpsAcc += raw; this.fpsN++;
      if (this.fpsAcc > 4) { const fps = this.fpsN / this.fpsAcc; this.fpsAcc = 0; this.fpsN = 0; if (fps < 42 && ++this.fpsCheck >= 2) { this.fpsCheck = 0; this.setQuality(this.q - 1); } else if (fps >= 42) this.fpsCheck = 0; }
    }
  };
  Game.prototype.frame = function (rdt, render) {
    this.hitStopT -= rdt; this.slowT -= rdt;
    const wdt = rdt * this.timeScale();
    this.time += wdt;
    if (this.mode === 'solo' || this.mode === 'demo' || this.mode === 'title') this.updateLocalDuel(wdt);
    if (this.mode === 'online') this.updateOnlineTimer(rdt);
    if (this.climbing) this.updateClimb(wdt);
    this.arena.update(wdt, this.camera);
    this.fighters[0].update(wdt); this.fighters[1].update(wdt);
    this.fx.update(wdt, this.time);
    this.updateCamera(rdt);
    // post decay
    const u = this.final.uniforms;
    u.uFlash.value = Math.max(0, u.uFlash.value - rdt * 2.5); u.uAb.value = Math.max(0, u.uAb.value - rdt * 3);
    this.desatT -= wdt; u.uDesat.value = U.damp(u.uDesat.value, this.desatT > 0 ? this.desatV : 0, 6, rdt);
    this.darkT -= wdt; if (this.darkT <= 0) this.arena.darkTarget = 0;
    u.uDark.value = this.arena.dark;
    this.ui.update(rdt);
    if (render) this.composer.render();
  };

  // ---------------------------------------------------------------- local duels (solo, demo, title attract)
  Game.prototype.newDuel = function (floor, names, opts) {
    opts = opts || {};
    const seed = (Math.random() * 2 ** 31) | 0;
    this.duel = TC.createDuel({ floor, names, seed, startDelay: opts.startDelay != null ? opts.startDelay : 2.6 });
    this.botRng = TC.mulberry(seed ^ 0x5bd1e995);
    this.koHandled = false; this.snapT = 0;
    this.fighters[0].reset(); this.fighters[1].reset(); this.moves.clear();
    this.ui.stopRing(0); this.ui.stopRing(1);
  };
  Game.prototype.updateLocalDuel = function (dt) {
    const d = this.duel; if (!d) return;
    if (this.climbing) return;
    if (!d.over && this.bots) {
      for (let i = 0; i < 2; i++) {
        if (!this.bots[i]) continue;
        const txt = TC.botThink(d, i, this.bots[i], this.botRng, dt);
        if (txt) { TC.cast(d, i, txt); }
      }
    }
    if (this.mode !== 'solo') { for (const p of d.p) { p.hp = Math.max(p.hp, this.mode === 'title' ? 60 : 100); } }
    const evs = TC.tick(d, dt);
    if (evs.length) this.handleEvents(evs, 0);
    this.snapT -= dt;
    if (this.snapT <= 0) { this.snapT = 0.1; this.applySnap(TC.snapshot(d), 0); }
    if (this.mode === 'solo' && !d.over) this.ui.setTimer(d.limit - Math.max(0, d.t - d.startDelay));
    if (this.mode === 'solo' && d.t >= d.startDelay && !this.fightShown) { this.fightShown = true; this.ui.announce('FIGHT!', 'fight', 0.9); }
  };
  Game.prototype.applySnap = function (s, you) {
    if (!s || !s.p) return;
    for (let i = 0; i < 2; i++) {
      const side = i === you ? 0 : 1;
      this.ui.setBars(side, s.p[i]);
      this.fighters[side].setStatus(s.p[i].status);
    }
  };

  // ---------------------------------------------------------------- events -> visuals
  Game.prototype.handleEvents = function (evs, you) {
    const side = (p) => (p === you ? 0 : 1);
    const L = window.__evlog || (window.__evlog = []);
    for (const e of evs) if (e.type === 'cast' || e.type === 'impact' || e.type === 'ko') { L.push(e.type + ':' + (e.p != null ? e.p : e.winner) + ':' + (e.recipe ? e.recipe.text : '') + (e.type === 'impact' ? ':' + e.result + ':' + e.dmg : '')); if (L.length > 400) L.shift(); }
    for (const e of evs) {
      try { this.onEvent(e, side); } catch (err) { console.error('[tower] event', e && e.type, err); }
    }
  };
  Game.prototype.onEvent = function (e, side) {
    const M = this.moves, ui = this.ui;
    switch (e.type) {
      case 'queued': if (side(e.p) === 0 && this.mode !== 'title' && (e.replaced || this.fighters[0].action && this.fighters[0].action.name === 'charge')) ui.floatText(this.fighters[0].group.position.clone().setY(3.6), 'next: ' + e.name, 'queued'); break;
      case 'cast': {
        const s = side(e.p); M.onCast(e, s);
        const r = e.recipe, col = r.colors[0] === '#000000' || r.colors[0] === '#141414' ? r.colors[2] : r.colors[0];
        if (r.role === 'attack' || e.charge > 0.25) ui.chargeRing(s, e.charge, col);
        if (this.mode === 'title') break;
        if (s === 0) ui.moveCard(r, true);
        else {
          ui.bubble(r.text);
          if (r.power >= 7.5 && r.role === 'attack') ui.moveCard(Object.assign({}, r, { name: '⚠ ' + r.name + ' incoming!' }), false);
          if (r.role === 'attack' && (r.power >= 5 || e.charge >= 0.9)) ui.danger(r, e.id, (e.charge || r.charge) + (r.travel || 0.2));
        }
        break;
      }
      case 'release': M.onRelease(e, side(e.p)); break;
      case 'defend': M.onDefend(e, side(e.p)); ui.stopRing(side(e.p));
        if (side(e.p) === 0) { ui.dangerSafe('🛡️ ' + (e.recipe.name || 'Defence').toUpperCase().slice(0, 26) + ' READY!'); if (e.tired >= 2) ui.floatText(this.fighters[0].group.position.clone().setY(3.4), 'shield tired…', 'tired'); }
        break;
      case 'heal': M.onHeal(e, side(e.p)); ui.stopRing(side(e.p)); break;
      case 'buff': M.onBuff(e, side(e.p)); ui.stopRing(side(e.p)); break;
      case 'impact': M.onImpact(e, side(e.p), side(e.target)); if (side(e.target) === 0 && !e.counter) ui.dangerOff(e.id); break;
      case 'dot': M.onDot(e, side(e.target)); break;
      case 'interrupt': M.onInterrupt(e, side(e.p)); ui.stopRing(side(e.p)); ui.dangerOff(e.id); break;
      case 'defense-end': M.endDefense(side(e.p)); break;
      case 'buff-end': M.onBuffEnd(side(e.p)); break;
      case 'ko': this.onKO(e, side); break;
    }
  };
  Game.prototype.onKO = function (e, side) {
    const ws = side(e.winner), ls = side(e.loser);
    const W = this.fighters[ws], L = this.fighters[ls];
    this.moves.endDefense(0); this.moves.endDefense(1);
    this.ui.stopRing(0); this.ui.stopRing(1); this.ui.dangerOff();
    if (this.mode === 'title') return;
    L.ko(); setTimeout(() => { if (!this.climbing) W.victory(); }, 700);
    this.ui.announce(e.timeout ? 'TIME!' : 'K.O.!', 'ko', 2.2);
    this.slowT = 1.3; this.slowScale = 0.3; this.cam.punch = { p: L.group.position.clone().setY(1.5), amt: 0.35, t: 0, dur: 1.6 };
    this.final.uniforms.uFlash.value = 0.5; this.final.uniforms.uFlashCol.value.setRGB(1, 1, 1);
    this.ui.showInput(false);
    if (this.mode === 'solo') {
      this.koHandled = true;
      const won = ws === 0;
      setTimeout(() => {
        if (this.mode !== 'solo') return;
        if (won && this.floor < 10) this.climb(this.floor + 1, ws, ls, () => this.beginSoloFloor(this.floor));
        else if (won) this.soloVictory();
        else this.soloLose();
      }, 2600);
    }
  };

  // ---------------------------------------------------------------- the climb cinematic (loser falls, winner leaps, tower turns)
  Game.prototype.climb = function (n, ws, ls, onDone) {
    const A = this.arena, W = this.fighters[ws], L = this.fighters[ls];
    this.ui.showInput(false); this.ui.showHUD(false); this.ui.bubbleT = 0.01; this.ui.cardT = 0.01;
    const dur = 5.4;
    A.startClimb(n, dur);
    L.koed = false; L.fallOff(L.side === 0 ? -1 : 1);
    W.idle(); W.mover = null; W.koed = false; W.extraYaw = 0;
    this.climbing = { t: 0, dur, n, ws, ls, onDone, leaped: false, landed: false, from: new THREE.Vector3(), to: new THREE.Vector3(), announced: false };
    this.moves.clear(); this.fx.clear();
  };
  Game.prototype.updateClimb = function (dt) {
    const c = this.climbing, A = this.arena, W = this.fighters[c.ws], L = this.fighters[c.ls], P = TOA.POSES;
    c.t += dt;
    this.cam.wide = U.bump(c.t, 0.6, 1.6, c.dur - 1.4, c.dur - 0.2);
    A.pedestal(c.ws, c.from, 'current'); A.pedestal(c.ws, c.to, 'next');
    const LEAP0 = 1.0, LEAP1 = 4.3;
    if (c.t < LEAP0) {
      if (c.t > 0.4 && !c.crouched) { c.crouched = true; W.play([[0, P.crouch], [0.6, P.crouch]], { k: 10, hold: 1, name: 'climb' }); }
      W.off.copy(c.from).sub(W.base);
    } else if (c.t < LEAP1) {
      if (!c.leaped) { c.leaped = true; W.play([[0, P.leap], [0.5, P.tuck], [2.6, P.tuck], [3.1, P.leap]], { k: 9, hold: 1, name: 'climb' }); this.moves.burstP(TOA.PT.dust, c.from.x, c.from.y + 0.1, c.from.z, 24, 1, 4, 0.8, 0.5, 1, new THREE.Color(0.85, 0.8, 0.75), null, 0, 2, 0.5, true); }
      const u = (c.t - LEAP0) / (LEAP1 - LEAP0), e = U.easeInOut(u);
      W.off.copy(c.from).lerp(c.to, e).sub(W.base); W.off.y += Math.sin(u * Math.PI) * 5.5;
      W.extraYaw = Math.sin(u * Math.PI) * 0.6 * W.facing;
      this.cam.lookUp = Math.sin(u * Math.PI) * 0.8;
      if (Math.random() < 0.5) { const p = W.group.position; this.fx.spawn(this.fx.P().at(p.x, p.y + 1, p.z).vel(0, -1, 0)); }
    } else {
      if (!c.landed) {
        c.landed = true; W.extraYaw = 0; this.cam.lookUp = 0;
        W.play([[0, P.crouch], [0.35, P.stance]], { k: 14, hold: 0.1, name: 'land' });
        this.moves.ring(c.to.x, c.to.y + 0.05, c.to.z, new THREE.Color(1, 0.9, 0.7), 2.5, 0.5, true);
        this.moves.burstP(TOA.PT.dust, c.to.x, c.to.y + 0.1, c.to.z, 30, 1, 4, 0.8, 0.5, 1.1, new THREE.Color(0.85, 0.8, 0.75), null, 0, 2, 0.5, true);
        this.cam.trauma = Math.min(1, this.cam.trauma + 0.35);
      }
      W.off.copy(c.to).sub(W.base);
    }
    if (c.t > 2.2 && !c.announced) { c.announced = true; const th = TOA.Arena.THEMES[c.n]; this.ui.announce('FLOOR ' + c.n, 'floor', 2.4); this.ui.setFloor(c.n, th.name); }
    if (L.falling && L.falling.t > 2.4) L.visible = false;
    if (c.t >= c.dur) {
      A.finishClimb(); this.floor = c.n; this.cam.wide = 0;
      this.climbing = null;
      W.off.set(0, 0, 0); W.idle();
      const cb = c.onDone; if (cb) cb();
    }
  };
  // the loser (or a new opponent) arrives on the new floor
  Game.prototype.arrive = function (side) {
    const F = this.fighters[side];
    F.reset(); F.visible = true;
    F.off.set(0, 6, 0); F.moveTo(0, 0, 0, 0.55, 0, U.easeInQuad, () => {
      this.moves.ring(F.base.x, F.base.y + 0.05, 0, new THREE.Color(1, 0.6, 0.4), 2.5, 0.45, true);
      this.moves.burstP(TOA.PT.dust, F.base.x, F.base.y + 0.1, 0, 26, 1, 4, 0.8, 0.5, 1.1, new THREE.Color(0.85, 0.8, 0.75), null, 0, 2, 0.5, true);
      this.cam.trauma = Math.min(1, this.cam.trauma + (F.baseScale > 1.3 ? 0.6 : 0.25));
    });
    F.play([[0, TOA.POSES.leap], [0.5, TOA.POSES.crouch], [0.9, TOA.POSES.stance]], { k: 12, hold: 0.1, name: 'arrive' });
  };

  // ---------------------------------------------------------------- modes
  Game.prototype.playerName = function () { const v = ($('nameInput').value || '').replace(/[^A-Za-z0-9 ]/g, '').trim().slice(0, 16); return v || 'You'; };
  Game.prototype.prefillName = function () {
    const ni = $('nameInput');
    const saved = safe(() => localStorage.getItem('toa:name'), null);
    if (saved) ni.value = saved;
    const fill = () => { const w = safe(() => this.mg && this.mg.who(), null); if (w && w.username && !ni.value) ni.value = String(w.username).slice(0, 16); };
    fill();
    if (this.mg && this.mg.ready && this.mg.ready.then) this.mg.ready.then(fill, () => {});
    ni.addEventListener('change', () => safe(() => localStorage.setItem('toa:name', ni.value), null));
  };
  Game.prototype.startTitle = function () {
    this.net.close();
    this.mode = 'title'; this.state = 'title'; this.climbing = null;
    this.cam.mode = 'title';
    const n = 1 + Math.floor(Math.random() * 10);
    this.arena.setFloor(n); this.floor = n;
    this.fighters[1].setLook(TOA.Fighter.LOOKS.floors[n]);
    this.newDuel(n, ['A', 'B'], { startDelay: 1 });
    this.bots = [2, 2];
    this.ui.showHUD(false); this.ui.showInput(false);
    this.ui.screen('titleScreen');
  };
  Game.prototype.startDemo = function (n, text) {
    this.mode = 'demo'; this.state = 'demo'; this.cam.mode = 'fight';
    this.arena.setFloor(n); this.floor = n;
    this.fighters[1].setLook(TOA.Fighter.LOOKS.floors[n]);
    this.newDuel(n, ['You', 'Rival'], { startDelay: 0 }); this.duel.limit = 1e9;
    this.bots = null;
    this.ui.screen(null); this.ui.showHUD(true); this.ui.showInput(true);
    this.ui.setNames('You', TOA.Fighter.LOOKS.floors[n].name); this.ui.setFloor(n, TOA.Arena.THEMES[n].name); this.ui.setScore([0, 0], 0, false);
    if (text) {
      const by = +(U.qs('by') || 0), def = U.qs('def');
      setTimeout(() => {
        const r = TC.cast(this.duel, by, text);
        if (def && r) setTimeout(() => TC.cast(this.duel, 1 - by, def), Math.max(0, (r.charge - 0.3) * 1000));
      }, 900);
    }
  };
  Game.prototype.startSolo = function (fromFloor) {
    this.net.close();
    safe(() => localStorage.setItem('toa:name', $('nameInput').value), null);
    this.mode = 'solo'; this.cam.mode = 'fight';
    this.floor = fromFloor || 1;
    this.arena.setFloor(this.floor);
    this.ui.screen(null);
    this.beginSoloFloor(this.floor, true);
  };
  Game.prototype.beginSoloFloor = function (n, fresh) {
    this.floor = n;
    const look = TOA.Fighter.LOOKS.floors[n];
    this.fighters[1].setLook(look);
    const me = this.playerName();
    this.newDuel(n, [me, look.name], { startDelay: 2.6 });
    this.bots = [0, n];
    this.fightShown = false; this.state = 'fight';
    this.ui.setNames(me, look.name + (look.boss ? ' \u{1F451}' : ''));
    this.ui.setFloor(n, TOA.Arena.THEMES[n].name, n === 10 ? ' · BOSS' : '');
    this.ui.setScore([0, 0], 0, false);
    this.ui.showHUD(true); this.ui.showInput(true);
    this.ui.announce(n === 10 ? 'BOSS FLOOR' : 'FLOOR ' + n, n === 10 ? 'boss' : 'floor', 2.2);
    if (!fresh) this.arrive(1); else { this.fighters[0].reset(); this.fighters[1].reset(); }
  };
  Game.prototype.soloVictory = function () {
    safe(() => window.MGRounds && MGRounds.end(), null);
    this.state = 'over'; this.ui.showInput(false);
    this.fighters[0].victory();
    this.ui.result({ win: true, emoji: '\u{1F451}', title: 'You conquered the Tower!', sub: 'All 10 floors climbed. The Void King is defeated!', primary: 'Climb again', secondary: 'Title screen' });
    this.resultAct = { primary: () => this.startSolo(1), secondary: () => this.startTitle() };
  };
  Game.prototype.soloLose = function () {
    safe(() => window.MGRounds && MGRounds.end(), null);
    this.state = 'over'; this.ui.showInput(false);
    const n = this.floor;
    this.ui.result({ win: false, emoji: '\u{1F4A5}', title: 'Knocked off floor ' + n, sub: 'You climbed ' + (n - 1) + ' floor' + (n === 2 ? '' : 's') + '. Try a defence when you see a big move coming!', primary: 'Try floor ' + n + ' again', secondary: 'Title screen' });
    this.resultAct = { primary: () => { this.ui.screen(null); this.arena.setFloor(n); this.beginSoloFloor(n, true); this.mode = 'solo'; }, secondary: () => this.startTitle() };
  };

  Game.prototype.playerMove = function (text) {
    if (this.mode === 'online') { if (this.online && this.online.inRound) this.net.move(text); return; }
    if ((this.mode === 'solo' || this.mode === 'demo') && this.duel && !this.duel.over && !this.climbing) TC.cast(this.duel, 0, text);
  };

  // ---------------------------------------------------------------- online
  Game.prototype.getPass = async function () {
    if (!this.mg || !this.mg.getPass) return null;
    try { return await Promise.race([this.mg.getPass(GAME), new Promise((r) => setTimeout(() => r(null), 6000))]); } catch (e) { return null; }
  };
  Game.prototype.startOnline = async function (mode, code) {
    safe(() => localStorage.setItem('toa:name', $('nameInput').value), null);
    $('waitTitle').textContent = 'Connecting…'; $('waitCode').textContent = ''; $('waitSub').textContent = '';
    this.ui.screen('waitScreen');
    const p = await this.getPass();
    if (p && p.noTime) { this.noTime(); return; }
    this.online = { mode, inRound: false, score: [0, 0], names: ['', ''], round: 0, pendingRound: null };
    this.net.connect({ name: this.playerName(), mode, code, pass: p && p.pass, getPass: this.mg && this.mg.getPass ? () => this.mg.getPass(GAME) : null });
  };
  Game.prototype.onNet = function (m) {
    const o = this.online; if (!o) return;
    switch (m.type) {
      case 'waiting':
        if (m.mode === 'create') { $('waitTitle').textContent = 'Your room code'; $('waitCode').textContent = m.code || ''; $('waitSub').textContent = 'Tell a friend to pick "Join with code" and type it in.'; }
        else { $('waitTitle').textContent = 'Finding an opponent…'; $('waitCode').textContent = ''; $('waitSub').textContent = 'If nobody turns up soon, Tower Bot \u{1F916} will fight you.'; }
        this.ui.screen('waitScreen');
        break;
      case 'match':
        this.mode = 'online'; this.cam.mode = 'fight'; this.bots = null; this.duel = null;
        this.you = m.you; o.names = m.names; o.score = m.score || [0, 0]; o.round = 0; o.over = false;
        this.fighters[1].setLook(TOA.Fighter.LOOKS.rival);
        this.ui.setNames(m.names[m.you], m.names[1 - m.you]);
        this.ui.setScore(o.score, m.you, true);
        this.ui.screen(null); this.ui.showHUD(true);
        if (this.arena.floor !== 1 || this.climbing) { this.climbing = null; this.arena.setFloor(1); }
        this.floor = 1;
        this.fighters[0].reset(); this.fighters[1].reset(); this.moves.clear(); this.fx.clear();
        break;
      case 'round':
        if (this.climbing) { o.pendingRound = m; break; }
        this.beginOnlineRound(m);
        break;
      case 'ev': this.handleEvents(m.events || [], this.you); break;
      case 'snap':
        if (m.s) { this.applySnap(m.s, this.you); o.snapT = m.s.t; o.snapAt = performance.now(); }
        break;
      case 'round-over': {
        o.inRound = false; o.score = m.score; this.ui.setScore(m.score, this.you, true); this.ui.showInput(false);
        const ws = m.winner === this.you ? 0 : 1, ls = 1 - ws;
        setTimeout(() => {
          if (this.mode !== 'online' || o.over) return;
          this.climb(Math.min(10, m.nextFloor || this.floor + 1), ws, ls, () => {
            this.arrive(ls);
            if (o.pendingRound) { const r = o.pendingRound; o.pendingRound = null; this.beginOnlineRound(r); }
          });
        }, 1500);
        break;
      }
      case 'match-over': {
        o.inRound = false; o.over = true; o.score = m.score; this.ui.setScore(m.score, this.you, true); this.ui.showInput(false);
        safe(() => window.MGRounds && MGRounds.end(), null);
        const won = m.winner === this.you;
        setTimeout(() => {
          if (this.mode !== 'online') return;
          this.ui.result({ win: won, emoji: won ? '\u{1F3C6}' : '\u{1F4AA}', title: won ? 'You win the match!' : 'Good fight!', sub: o.names[this.you] + ' ' + m.score[this.you] + ' – ' + m.score[1 - this.you] + ' ' + o.names[1 - this.you], primary: 'Rematch', secondary: 'Leave' });
          this.resultAct = { primary: () => { this.net.rematch(); $('waitTitle').textContent = 'Waiting for a rematch…'; $('waitCode').textContent = ''; $('waitSub').textContent = ''; this.ui.screen('waitScreen'); }, secondary: () => this.startTitle() };
        }, 2200);
        break;
      }
      case 'opponent-left':
        o.inRound = false; o.over = true;
        safe(() => window.MGRounds && MGRounds.end(), null);
        this.ui.showInput(false);
        this.ui.result({ win: true, emoji: '\u{1F6AA}', title: 'Your opponent left', sub: 'That counts as a win!', primary: 'Find a new match', secondary: 'Title screen' });
        this.resultAct = { primary: () => this.startOnline('quick'), secondary: () => this.startTitle() };
        break;
      case 'timeup': this.noTime(); break;
      case 'error':
        if (this.mode !== 'online' || !o.inRound) this.netError(m.message || 'Something went wrong.');
        break;
    }
  };
  Game.prototype.beginOnlineRound = function (m) {
    const o = this.online;
    o.round = m.round; o.inRound = true; o.roundStart = performance.now(); o.snapT = 0; o.snapAt = performance.now();
    if (this.arena.floor !== m.floor) this.arena.setFloor(m.floor);
    this.floor = m.floor;
    this.moves.clear();
    this.fighters[0].koed = false; this.fighters[1].koed = false;
    if (!this.fighters[0].visible || this.fighters[0].falling) this.fighters[0].reset();
    if (!this.fighters[1].visible || this.fighters[1].falling) this.fighters[1].reset();
    this.fighters[0].idle(); this.fighters[1].idle();
    this.ui.setFloor(m.floor, TOA.Arena.THEMES[m.floor].name, ' · Round ' + m.round);
    this.ui.setScore(m.score || o.score, this.you, true);
    this.ui.announce('ROUND ' + m.round, 'floor', 1.6);
    const startIn = (m.startIn || 3) * 1000;
    setTimeout(() => { if (this.mode === 'online' && o.inRound && o.round === m.round) this.ui.announce('FIGHT!', 'fight', 0.9); }, startIn);
    this.ui.showHUD(true); this.ui.showInput(true);
  };
  Game.prototype.updateOnlineTimer = function () {
    const o = this.online; if (!o || !o.inRound) return;
    const t = (o.snapT || 0) + (performance.now() - (o.snapAt || performance.now())) / 1000;
    this.ui.setTimer(TC.ROUND_LIMIT - Math.max(0, t - 3));
  };
  Game.prototype.netError = function (msg) {
    if (this.mode === 'online' && this.online && this.online.over) return;
    $('errMsg').textContent = msg; this.ui.showInput(false);
    this.ui.screen('errorScreen');
  };
  Game.prototype.noTime = function () {
    this.net.close(); this.ui.showInput(false);
    this.ui.screen('noTimeScreen');
  };

  // ---------------------------------------------------------------- menus
  Game.prototype.bindMenus = function () {
    const on = (id, fn) => { const el = $(id); if (el) el.addEventListener('click', fn); };
    on('btnSolo', () => this.startSolo(1));
    on('btnOnline', () => this.ui.screen('onlineScreen'));
    on('btnHow', () => { $('how').classList.toggle('open'); });
    on('btnQuick', () => this.startOnline('quick'));
    on('btnCreate', () => this.startOnline('create'));
    on('btnJoin', () => { const c = ($('codeInput').value || '').toUpperCase().replace(/[^A-Z]/g, '').slice(0, 4); if (c.length !== 4) { $('codeInput').focus(); $('codeInput').classList.add('bad'); return; } $('codeInput').classList.remove('bad'); this.startOnline('join', c); });
    on('btnOnlineBack', () => this.ui.screen('titleScreen'));
    on('btnWaitCancel', () => this.startTitle());
    on('btnErrBack', () => this.startTitle());
    on('btnNoTime', () => this.startTitle());
    on('resPrimary', () => { const a = this.resultAct; if (a && a.primary) a.primary(); });
    on('resSecondary', () => { const a = this.resultAct; if (a && a.secondary) a.secondary(); });
    $('codeInput').addEventListener('keydown', (e) => { if (e.key === 'Enter') $('btnJoin').click(); });
    on('btnQuit', () => { if (this.mode === 'online') this.net.close(); this.startTitle(); });
  };

  // ---------------------------------------------------------------- dev hooks
  Game.prototype.devHooks = function () {
    const g = this;
    window.__tower = {
      game: g,
      cast(i, text) { if (!g.duel) g.startDemo(g.floor || 1); return TC.cast(g.duel, i, text); },
      setFloor(n) { g.climbing = null; g.arena.setFloor(n); g.floor = n; g.fighters[1].setLook(TOA.Fighter.LOOKS.floors[n]); g.fighters[1].reset(); g.ui.setFloor(n, TOA.Arena.THEMES[n].name); if (g.mode !== 'online') g.ui.setNames(g.mode === 'solo' ? g.playerName() : 'You', TOA.Fighter.LOOKS.floors[n].name); return TOA.Arena.THEMES[n].name; },
      pause() { g.paused = true; }, resume() { g.paused = false; g.last = performance.now(); },
      step(sec, fps) { fps = fps || 30; const n = Math.max(1, Math.round(sec * fps)); for (let i = 0; i < n; i++) g.frame(1 / fps, i === n - 1); return g.duel ? TC.snapshot(g.duel) : null; },
      startSolo(n) { g.startSolo(n || 1); }, demo(n, text) { g.startDemo(n || g.floor || 1, text); }, title() { g.startTitle(); },
      bots(a, b) { g.bots = [a || 0, b || 0]; },
      reset() { g.climbing = null; g.newDuel(g.floor, ['You', 'Rival'], { startDelay: 0 }); g.duel.limit = 1e9; g.fx.clear(); g.cam.trauma = 0; g.cam.punch = null; g.slowT = 0; g.hitStopT = 0; g.desatT = 0; g.darkT = 0; g.arena.darkTarget = 0; g.arena.dark = 0; g.final.uniforms.uDesat.value = 0; g.final.uniforms.uFlash.value = 0; g.ui.bubbleT = 0.01; g.ui.cardT = 0.01; g.ui.clearFloaters(); },
      state() { return { mode: g.mode, state: g.state, floor: g.floor, climbing: !!g.climbing, duel: g.duel ? TC.snapshot(g.duel) : null, q: g.q, online: g.online ? { inRound: g.online.inRound, score: g.online.score, round: g.online.round, over: !!g.online.over } : null }; },
      heal() { if (g.duel) for (const p of g.duel.p) { p.hp = 100; p.energy = 100; } },
      energy() { if (g.duel) for (const p of g.duel.p) p.energy = 100; },
      climb(n, ws) { g.climb(n, ws || 0, 1 - (ws || 0), () => { g.arrive(1 - (ws || 0)); }); },
      quality(q) { g.autoQ = false; g.setQuality(q); },
      stats() {
        let objects = 0; const geos = new Set(), mats = new Set();
        g.scene.traverse((o) => { objects++; if (o.geometry) geos.add(o.geometry.uuid); if (o.material) mats.add(o.material.uuid); });
        const info = g.renderer.info;
        return { objects, geometries: geos.size, materials: mats.size, memory: { geometries: info.memory.geometries, textures: info.memory.textures }, programs: info.programs ? info.programs.length : 0, calls: info.render.calls, triangles: info.render.triangles, fx: g.fx.stats() };
      },
      ui: g.ui,
    };
  };

  window.addEventListener('DOMContentLoaded', () => {
    try { window.__game = new Game(); } catch (e) {
      console.error(e);
      const el = document.getElementById('fatal'); if (el) { el.hidden = false; el.textContent = 'This game needs WebGL to run. ' + (e && e.message ? '(' + e.message + ')' : ''); }
    }
  });
})();
