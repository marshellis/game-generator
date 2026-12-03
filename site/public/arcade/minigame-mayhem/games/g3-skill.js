/* Minigame Mayhem — 3D skill minigames (free roam): reaction, timing and aim games you play on the move. */
'use strict';
(function () {
  const { U } = MM;
  const TAU = U.TAU;
  const W3 = MM.W3;
  const T = window.THREE;

  // ===================================================================== shared helpers
  const M = (color, o) => W3.mat(color, o);
  const glow = (color, ei = 0.9) => W3.mat(color, { emissive: color, ei, flat: false, rough: 0.35 });
  const box = (w, h, d, mat, shadow = true) => W3.mesh(W3.geo('sk-box' + w + ',' + h + ',' + d, () => new T.BoxGeometry(w, h, d)), mat, shadow);
  const cyl = (rt, rb, h, seg, mat, shadow = true) => W3.mesh(W3.geo('sk-cyl' + rt + ',' + rb + ',' + h + ',' + seg, () => new T.CylinderGeometry(rt, rb, h, seg)), mat, shadow);
  const sph = (r, mat, seg = 14, shadow = true) => W3.mesh(W3.geo('sk-sph' + r + ',' + seg, () => new T.SphereGeometry(r, seg, Math.max(6, seg * 0.7 | 0))), mat, shadow);
  const cone = (r, h, seg, mat, shadow = true) => W3.mesh(W3.geo('sk-cone' + r + ',' + h + ',' + seg, () => new T.ConeGeometry(r, h, seg)), mat, shadow);
  // flat ring / disc lying on the ground, own material so opacity/colour can animate
  function flatRing(r0, r1, color, opacity = 0.8, seg = 40) {
    const m = new T.Mesh(W3.geo('sk-ring' + r0 + ',' + r1 + ',' + seg, () => new T.RingGeometry(r0, r1, seg)), new T.MeshBasicMaterial({ color, transparent: true, opacity, depthWrite: false, side: T.DoubleSide }));
    m.rotation.x = -Math.PI / 2; return m;
  }
  function flatDisc(r, mat, seg = 40) { const m = new T.Mesh(W3.geo('sk-disc' + r + ',' + seg, () => new T.CircleGeometry(r, seg)), mat); m.rotation.x = -Math.PI / 2; m.receiveShadow = true; return m; }
  // a plane with a painted canvas texture (signs, dials, scales)
  function canvasMesh(pw, ph, w, h, paint, o = {}) {
    const cv = document.createElement('canvas'); cv.width = pw; cv.height = ph;
    paint(cv.getContext('2d'), pw, ph);
    const tex = new T.CanvasTexture(cv);
    const mat = o.basic ? new T.MeshBasicMaterial({ map: tex, transparent: !!o.transparent, side: o.double ? T.DoubleSide : T.FrontSide })
      : new T.MeshStandardMaterial({ map: tex, roughness: 0.6, transparent: !!o.transparent, emissive: '#ffffff', emissiveMap: tex, emissiveIntensity: o.ei ?? 0.35 });
    const m = new T.Mesh(o.circle ? new T.CircleGeometry(w / 2, 48) : new T.PlaneGeometry(w, h), mat);
    return m;
  }
  function signText(c, str, x, y, size, color, stroke = '#2a1408') {
    c.font = `900 ${size}px system-ui, sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.lineJoin = 'round'; c.lineWidth = size * 0.18; c.strokeStyle = stroke; c.strokeText(str, x, y); c.fillStyle = color; c.fillText(str, x, y);
  }
  function sign(str, w, h, bg = '#8a5a2b', fg = '#ffe27a', o = {}) {
    return canvasMesh(512, Math.round(512 * h / w), w, h, (c, pw, ph) => {
      c.fillStyle = bg; c.fillRect(0, 0, pw, ph);
      c.strokeStyle = o.border || 'rgba(0,0,0,0.35)'; c.lineWidth = 14; c.strokeRect(7, 7, pw - 14, ph - 14);
      signText(c, str, pw / 2, ph / 2 + 4, Math.min(ph * 0.62, pw / (str.length * 0.62)), fg, o.stroke);
    }, o);
  }
  function fixedCam(w, pos, look) { w.cam.fixed = { pos, look }; w.cam.minDist = 18; w.cam.maxDist = 24; w.cam.smooth = 4; }
  function gauss() { return (Math.random() + Math.random() + Math.random() - 1.5) * 1.41; }
  // draw text in the 2D overlay at a 3D point
  function label(g, c, x, y, z, str, o) { const s = g.w.toScreen(x, y, z); if (!s.behind) g.text(c, str, s.x, s.y, o); return s; }
  function banner(g, c, str, color = '#ffffff', size = 54, y = 122) { g.text(c, str, MM.W / 2, y, { size, color, strokeWidth: Math.max(6, size * 0.18) }); }
  // roam helper for bots: a wandering point that changes now and then
  function wander(g, p, b, every = 2) {
    p._wt = (p._wt || 0) - 1 / 60;
    if (p._wt <= 0 || p._wx === undefined) { p._wt = every * U.rand(0.6, 1.4); p._wx = U.rand(b.x0, b.x1); p._wz = U.rand(b.z0, b.z1); }
    return g.steer(p, p._wx, p._wz, 0.5);
  }
  // a thin "tracer" pool for shots
  function tracerPool(g, n = 8) {
    const list = [];
    for (let i = 0; i < n; i++) {
      const m = new T.Mesh(W3.geo('sk-tracer', () => { const gg = new T.BoxGeometry(1, 1, 1); gg.translate(0, 0, 0.5); return gg; }), new T.MeshBasicMaterial({ color: '#fff3a0', transparent: true, opacity: 0, depthWrite: false }));
      m.visible = false; g.scene.add(m); list.push({ m, life: 0 });
    }
    let k = 0;
    return {
      fire(x, y, z, dx, dz, len, color) {
        const t = list[k++ % n]; t.life = 0.14; t.m.visible = true; t.m.material.color.set(color); t.m.material.opacity = 1;
        t.m.position.set(x, y, z); t.m.rotation.set(0, Math.atan2(dx, dz), 0); t.m.scale.set(0.09, 0.09, len);
      },
      update(dt) { for (const t of list) if (t.life > 0) { t.life -= dt; t.m.material.opacity = Math.max(0, t.life / 0.14); t.m.scale.x = t.m.scale.y = 0.05 + t.life * 0.6; if (t.life <= 0) t.m.visible = false; } },
    };
  }
  // the direction a player aims: stick if held, else the way the character faces
  function aimDir(p) {
    if (Math.hypot(p.in.x, p.in.y) > 0.3) return U.norm(p.in.x, p.in.y);
    const f = p.obj.userData.face; return { x: Math.sin(f), y: Math.cos(f) };
  }
  function faceTo(p, dx, dz) { p.obj.userData.face = Math.atan2(dx, dz); }
  // generic hat on a character
  function addHat(p, kind, color) {
    const body = p.obj.userData.body; const h = new T.Group();
    if (kind === 'cowboy') {
      const brim = cyl(0.46, 0.46, 0.05, 20, M(color)); h.add(brim);
      const top = cyl(0.22, 0.27, 0.3, 14, M(color)); top.position.y = 0.16; h.add(top);
      const band = cyl(0.275, 0.275, 0.07, 14, M('#2a1a10')); band.position.y = 0.05; h.add(band);
      h.rotation.x = -0.18;
    } else if (kind === 'viking') {
      const cap = W3.mesh(W3.geo('sk-vcap', () => new T.SphereGeometry(0.33, 14, 8, 0, TAU, 0, Math.PI / 2)), M('#9aa3b5', { metal: 0.6, rough: 0.35 })); h.add(cap);
      for (const sx of [-1, 1]) { const horn = cone(0.07, 0.36, 8, M('#f3ead2')); horn.position.set(sx * 0.32, 0.12, 0); horn.rotation.z = -sx * 0.9; h.add(horn); }
    } else if (kind === 'cap') {
      const cap = W3.mesh(W3.geo('sk-bcap', () => new T.SphereGeometry(0.3, 14, 8, 0, TAU, 0, Math.PI / 2)), M(color)); h.add(cap);
      const bill = box(0.34, 0.03, 0.3, M(color)); bill.position.set(0, 0.02, 0.3); h.add(bill);
    } else if (kind === 'party') {
      const c = cone(0.18, 0.5, 12, M(color)); c.position.y = 0.22; h.add(c);
      const bob = sph(0.07, M('#ffffff')); bob.position.y = 0.5; h.add(bob);
    }
    h.position.y = 0.98; body.add(h); return h;
  }
  // a little NPC (sheriff, ringmaster ...) built from the engine character
  function npc(g, col, x, z, hat, hatColor) {
    const fake = { x, y: 0, z, vx: 0, vz: 0, vy: 0, mood: 'happy', slot: 7, face: 0, scale: 1.1 };
    const obj = W3.makeCharacter(col); g.scene.add(obj);
    obj.userData.ring.visible = false;
    const pseudo = { obj }; if (hat) addHat(pseudo, hat, hatColor);
    g.w.onUpdate((dt, t) => { W3.poseCharacter(obj, fake, dt, t); obj.userData.ring.visible = false; });
    return fake;
  }
  const NPC_TAN = { main: '#e0a96d', light: '#ffe2bd', dark: '#8a5a2b' };

  // ===================================================================== QUICK DRAW
  // Roam the street. When the sheriff yells DRAW! a bandit pops up somewhere: turn, aim and blast it first.
  // Fire too early (or on a fake call) and your blaster jams.
  const QD_B = { x0: -11.5, x1: 11.5, z0: -6, z1: 6.5 };
  function banditMesh(g, ghost) {
    const grp = new T.Group();
    const inner = new T.Group(); grp.add(inner);
    const coat = ghost ? new T.MeshStandardMaterial({ color: '#e8f4ff', emissive: '#9fd8ff', emissiveIntensity: 0.6, transparent: true, opacity: 0.75, roughness: 0.4 }) : M('#5a3a2a');
    const post = cyl(0.08, 0.08, 1.0, 6, M('#7a5230')); post.position.y = 0.5; inner.add(post);
    const body = W3.mesh(W3.geo('sk-bbody', () => new T.CylinderGeometry(0.42, 0.55, 1.2, 12)), coat); body.position.y = 1.5; inner.add(body);
    const head = sph(0.38, ghost ? coat : M('#f2c79a', { flat: false }), 16); head.position.y = 2.38; inner.add(head);
    if (!ghost) {
      const mask = box(0.62, 0.2, 0.2, M('#d62839')); mask.position.set(0, 2.28, 0.28); inner.add(mask);
      for (const sx of [-1, 1]) { const e = sph(0.06, M('#15122a'), 8, false); e.position.set(sx * 0.13, 2.47, 0.33); inner.add(e); }
      const brim = cyl(0.6, 0.6, 0.05, 20, M('#2a1a10')); brim.position.y = 2.66; inner.add(brim);
      const top = cyl(0.27, 0.32, 0.38, 14, M('#2a1a10')); top.position.y = 2.86; inner.add(top);
      const gun = box(0.12, 0.14, 0.5, M('#3a3f4a', { metal: 0.7, rough: 0.3 })); gun.position.set(0.5, 1.55, 0.25); inner.add(gun);
      // target bullseye on the chest
      const ring = new T.Mesh(W3.geo('sk-bull', () => new T.CircleGeometry(0.26, 24)), M('#ffffff')); ring.position.set(0, 1.55, 0.5); inner.add(ring);
      const dot = new T.Mesh(W3.geo('sk-bulldot', () => new T.CircleGeometry(0.12, 20)), M('#ff3b3b', { emissive: '#ff0000', ei: 0.4 })); dot.position.set(0, 1.55, 0.51); inner.add(dot);
    } else {
      for (const sx of [-1, 1]) { const e = sph(0.08, M('#1a1a40'), 8, false); e.position.set(sx * 0.14, 2.42, 0.33); inner.add(e); }
      const o = sph(0.09, M('#1a1a40'), 8, false); o.scale.y = 1.4; o.position.set(0, 2.22, 0.35); inner.add(o);
    }
    grp.userData.inner = inner;
    return grp;
  }
  function qdMap(name, sky, ground, o) {
    return {
      name,
      build(g, w) {
        w.setSky(sky);
        const gr = w.ground(ground, 160, { tile: 3 });
        gr.material.color.set(o.groundColor || '#e9c48c');
        // street strip with boardwalk + fences
        const street = new T.Mesh(new T.PlaneGeometry(25, 13.5), new T.MeshStandardMaterial({ map: W3.surfaceTexture('dirt', 5), roughness: 0.95, color: o.street || '#f2cf9a' }));
        street.rotation.x = -Math.PI / 2; street.position.set(0, 0.01, 0.2); street.receiveShadow = true; w.scene.add(street);
        const walk = g.props.platform(27, 1.6, 0.3, null, 'wood'); g.add(walk, 0, 0.3, -7.4);
        for (const sx of [-1, 1]) { const fe = g.props.fence(12, { color: '#9c6a3a' }); fe.rotation.y = Math.PI / 2; g.add(fe, sx * 12.8, 0, 0.6); }
        for (const sx of [-1, 1]) for (const z of [-5, 3]) { const post = g.props.barrel(); g.add(post, sx * 13.6, 0, z); }
        g.state.spots = o.spots;
        const trapM = new T.MeshStandardMaterial({ map: W3.surfaceTexture('wood', 1), roughness: 0.8, color: '#c9a070' });
        for (const sp of o.spots) { const trap = box(1.5, 0.06, 1.5, trapM); trap.position.set(sp[0], 0.03, sp[1]); w.scene.add(trap); }
        o.decor(g, w);
        fixedCam(w, [0, 16.5, 15.5], [0, 0, 0.6]);
      },
    };
  }
  function westernTown(g, w, night) {
    // storefronts along the back
    const fronts = [['SALOON', '#b5651d'], ['BANK', '#6b8e9f'], ['JAIL', '#8a8a7a'], ['HOTEL', '#a0522d'], ['GENERAL', '#7a6a3a']];
    fronts.forEach(([nm, col], i) => {
      const x = -12 + i * 6;
      const h = g.props.house({ w: 5, d: 3, h: 3.4, color: col, roof: '#5a3a22' }); g.add(h, x, 0, -10.5);
      const s = sign(nm, 3.6, 0.9, '#3a2414', night ? '#ffd56b' : '#ffe9b0'); s.position.set(x, 3.75, -8.95); w.scene.add(s);
      const porch = box(5, 0.12, 1.4, M('#8a5a2b')); porch.position.set(x, 2.3, -8.4); w.scene.add(porch);
      for (const sx of [-2.2, 2.2]) { const post = cyl(0.07, 0.07, 2.3, 6, M('#6b4423')); post.position.set(x + sx, 1.15, -7.8); w.scene.add(post); }
    });
    for (let i = 0; i < 6; i++) g.add(g.props.barrel(), U.choice([-1, 1]) * U.rand(13.2, 15), 0, U.rand(-7, 6));
    w.scatter(() => g.props.cactus(), 14, 17, 30);
    w.scatter(() => g.props.rock({ color: '#b08a5a', scale: U.rand(1, 2.4) }), 12, 16, 32);
  }
  MM.register({
    id: 'quick-draw', name: 'Quick Draw', emoji: '🤠', hue: 28, music: 'funky', three: true,
    tag: 'Fastest blaster in the West!',
    desc: 'Roam the street and wait for the sheriff. When he yells DRAW! a bandit pops up: spin round and blast it first! Shoot early or on a fake call and your blaster jams.',
    controls: 'Move (aim with the stick) · Action = FIRE',
    goal: 'Most bandits blasted wins!',
    duration: 42, rankBy: 'score',
    maps: [
      qdMap('Dusty Main Street', 'day', 'sand', {
        spots: [[-9.5, -5.2], [-4, -5.8], [2.5, -5.6], [8.5, -5], [-11, 1.5], [11, 1], [-6, 5.5], [6, 5.8], [0, 0.5]],
        decor(g, w) { westernTown(g, w, false); w.clouds(5, 14); },
      }),
      qdMap('Canyon Sunset', 'sunset', 'dirt', {
        groundColor: '#c9784a', street: '#e2a36f', moving: true,
        spots: [[-8, -5.4], [0, -5.6], [8, -5.4], [-11, 0], [11, 0], [-5, 5.4], [5, 5.4]],
        decor(g, w) {
          for (let i = 0; i < 16; i++) { const a = U.rand(Math.PI * 1.05, Math.PI * 1.95), r = U.rand(17, 30); const mesa = cyl(U.rand(2, 4), U.rand(3, 5), U.rand(4, 10), 7, M(U.choice(['#b5562d', '#c96a3a', '#9c4524']))); mesa.position.set(Math.cos(a) * r, 2, Math.sin(a) * r - 6); w.scene.add(mesa); }
          // mine-cart rails along the back
          for (const z of [-5.6]) { const rail = box(24, 0.08, 0.12, M('#7a7f8a', { metal: 0.6 })); rail.position.set(0, 0.05, z - 0.45); w.scene.add(rail); const rail2 = rail.clone(); rail2.position.z = z + 0.45; w.scene.add(rail2); for (let x = -12; x <= 12; x += 1.2) { const tie = box(0.25, 0.06, 1.3, M('#6b4423')); tie.position.set(x, 0.03, z); w.scene.add(tie); } }
          w.scatter(() => g.props.cactus(), 12, 14, 24);
          const sun = new T.Mesh(new T.CircleGeometry(9, 32), new T.MeshBasicMaterial({ color: '#ffcf6b', fog: false })); sun.position.set(10, 14, -80); w.scene.add(sun);
        },
      }),
      qdMap('Ghost Town Midnight', 'night', 'dirt', {
        groundColor: '#7a6a8a', street: '#9a8aa8', ghosts: true,
        spots: [[-9.5, -5.2], [-4, -5.8], [2.5, -5.6], [8.5, -5], [-11, 1.5], [11, 1], [-6, 5.5], [6, 5.8], [0, 0.5]],
        decor(g, w) {
          westernTown(g, w, true);
          for (const [x, z] of [[-13, -7], [13, -7], [-13, 6], [13, 6]]) { const l = g.props.lamp({ color: '#ffd56b' }); l.scale.setScalar(1.5); g.add(l, x, 0, z); }
          w.point('#ffd08a', 1.3, 30, -8, 4, -2); w.point('#ffd08a', 1.3, 30, 8, 4, -2);
          w.scene.add(new T.AmbientLight('#8a90d0', 0.6));
          const moon = new T.Mesh(new T.SphereGeometry(5, 24, 16), new T.MeshBasicMaterial({ color: '#f4f1d8', fog: false })); moon.position.set(-25, 30, -90); w.scene.add(moon);
        },
      }),
    ],
    init(g) {
      const s = g.state;
      s.phase = 'wait'; s.timer = U.rand(1.6, 3); s.fake = Math.random() < 0.35 ? s.timer * U.rand(0.35, 0.7) : -1; s.call = 'WAIT FOR IT...'; s.callT = 0; s.duel = 0;
      s.tracers = tracerPool(g, 10);
      s.bandits = [];
      s.ghosts = !!(g.map && g.map.name.startsWith('Ghost'));
      s.moving = !!(g.map && g.map.name.startsWith('Canyon'));
      for (let i = 0; i < 2; i++) { const b = banditMesh(g, i === 1); b.visible = false; g.scene.add(b); s.bandits.push({ obj: b, ghost: i === 1, up: 0, live: false, x: 0, z: 0, hitT: 0 }); }
      s.sheriff = npc(g, NPC_TAN, -10.8, -7.3, 'cowboy', '#f3e2b8'); s.sheriff.y = 0.3;
      g.spawnLine(1.5, -6, 6);
      for (const p of g.players) { addHat(p, 'cowboy', U.choice(['#7a4a22', '#3a2a1a', '#a0703c', '#f3e2b8'])); p.jam = 0; p.cd = 0; p.botFire = -1; }
    },
    update(g, dt) {
      const s = g.state;
      s.tracers.update(dt); s.callT += dt;
      s.timer -= dt;
      const realB = s.bandits[0], ghostB = s.bandits[1];
      if (s.phase === 'wait') {
        s.sheriff.mood = 'happy';
        if (s.fake > 0 && s.timer < s.fake) { s.fake = -1; s.call = U.choice(['DRAW... BRIDGE!', 'DRAW... A PICTURE!', 'DRAGON!', 'DRUMSTICK!', 'DRAWER!']); s.callT = 0; s.fakeCall = true; g.sfx('blip'); }
        if (s.timer <= 0) {
          s.phase = 'draw'; s.timer = 3.2; s.call = 'DRAW!'; s.callT = 0; s.fakeCall = false; g.sfx('go'); g.shake(4); s.sheriff.mood = 'wow';
          const spots = U.shuffle(s.spots.slice());
          const place = (b, sp) => { b.live = true; b.up = 0; b.x = sp[0]; b.z = sp[1]; b.obj.visible = true; b.obj.position.set(b.x, 0, b.z); b.obj.rotation.y = Math.atan2(-b.x, 3 - b.z) * 0.6; g.burst(b.x, 0.3, b.z, ['#d9c9a8', '#b08a5a'], 16, { speed: 4, life: 0.6, size: 0.16, gravity: 4 }); };
          place(realB, spots[0]); realB.vx = s.moving ? U.choice([-1, 1]) * U.rand(2.5, 4) : 0;
          if (s.ghosts) place(ghostB, spots[1]);
          for (const p of g.players) p.botFire = p.bot ? g.reaction() + 0.08 : -1;
        }
      } else if (s.phase === 'draw') {
        if (s.timer <= 0) { s.phase = 'after'; s.timer = 1.6; s.call = 'TOO SLOW!'; s.callT = 0; g.sfx('bad'); for (const b of s.bandits) b.live = false; }
      } else if (s.phase === 'after') {
        if (s.timer <= 0) { s.phase = 'wait'; s.duel++; s.timer = U.rand(1.6, 3.6); s.fake = Math.random() < 0.45 ? s.timer * U.rand(0.3, 0.7) : -1; s.call = 'WAIT FOR IT...'; s.callT = 0; }
      }
      // bandits rise / sink / slide
      for (const b of s.bandits) {
        b.up += ((b.live ? 1 : 0) - b.up) * Math.min(1, dt * (b.live ? 14 : 6));
        if (!b.live && b.up < 0.02) b.obj.visible = false;
        if (b.live && b === realB && b.vx) { b.x += b.vx * dt; if (b.x > 10.5 || b.x < -10.5) b.vx *= -1; b.obj.position.x = b.x; }
        b.obj.userData.inner.position.y = (b.up - 1) * 3.4;
        b.obj.userData.inner.rotation.z = b.live ? Math.sin(g.t * 9) * 0.04 : (1 - b.up) * 0.8;
        if (b.ghost && b.live) b.obj.userData.inner.position.y += Math.sin(g.t * 4) * 0.15;
      }
      // players
      for (const p of g.players) {
        g.tickTimers(p, dt); p.jam -= dt; p.cd -= dt;
        g.move(p, dt, { speed: 7, accel: 12 });
        g.physics(p, dt); g.bound(p, QD_B, 0.2);
        g.solid(p, s.bandits.filter((b) => b.live).map((b) => ({ x: b.x, z: b.z, r: 0.5 })));
        p.mood = p.stun > 0 ? 'dizzy' : p.jam > 0 ? 'sad' : s.phase === 'draw' ? 'angry' : p.mood === 'grin' && s.phase === 'after' ? 'grin' : 'happy';
        if (p.in.ap && p.cd <= 0 && p.stun <= 0) {
          if (p.jam > 0) { g.sfx('tick'); continue; }
          p.cd = 0.3;
          if (s.phase === 'wait') {
            p.jam = 1.4; p.score -= 1; g.pop(p.x, 2, p.z, s.fakeCall ? 'FAKE CALL! -1' : 'TOO EARLY! -1', '#ff8fa3', 30); g.sfx('bad');
            g.burst(p.x, 1.2, p.z, ['#555a66', '#888c99'], 12, { speed: 2, life: 0.8, size: 0.16, gravity: -2 });
            continue;
          }
          shoot(g, p);
        }
      }
      g.collide(0.5, 0.2);
    },
    bot(g, p, dt) {
      const s = g.state;
      if (s.phase === 'wait') {
        // nervous bots sometimes fall for the fake
        if (s.fakeCall && s.callT < 0.4 && !p._faked && Math.random() < (1 - g.botSkill) * 0.045) { p._faked = true; return { x: 0, y: 0, a: true }; }
        if (s.callT > 0.5) p._faked = false;
        const m = wander(g, p, { x0: -7, x1: 7, z0: -3, z1: 4 }, 2.5);
        return { x: m.x * 0.55, y: m.y * 0.55, a: false };
      }
      if (s.phase === 'draw') {
        const real = s.bandits[0];
        let tgt = real;
        if (s.ghosts && s.bandits[1].live && (p._fooled ?? (p._fooled = Math.random() < (1 - g.botSkill) * 0.35))) tgt = s.bandits[1];
        p.botFire -= dt;
        if (p.botFire > 0) { const m = g.steer(p, tgt.x, tgt.z); return { x: m.x * 0.3, y: m.y * 0.3, a: false }; }
        const lead = tgt.vx ? tgt.vx * 0.25 : 0;
        const a = Math.atan2(tgt.z - p.z, tgt.x + lead - p.x) + Math.sin(g.t * 3 + p.i * 5) * (1 - g.botSkill) * 0.6;
        const fire = p.cd <= 0 && g.chance(U.lerp(3, 12, g.botSkill), dt);
        return { x: Math.cos(a) * 0.4, y: Math.sin(a) * 0.4, a: fire };
      }
      p._fooled = undefined;
      const m = wander(g, p, { x0: -7, x1: 7, z0: -3, z1: 4 }, 2.5);
      return { x: m.x * 0.5, y: m.y * 0.5, a: false };
    },
    draw(g, c) {
      const s = g.state;
      const k = Math.min(1, s.callT / 0.18);
      if (s.phase === 'draw') banner(g, c, 'DRAW!', '#ff4d4d', 70 + (1 - k) * 40 + Math.sin(g.t * 20) * 3);
      else if (s.phase === 'wait') banner(g, c, s.call, s.fakeCall ? '#ffb347' : '#ffffff', s.fakeCall ? 52 : 40);
      else banner(g, c, s.call, s.call === 'TOO SLOW!' ? '#ff8fa3' : '#ffe27a', 50);
      if (s.phase === 'draw') for (const b of s.bandits) if (b.live && b.up > 0.6) label(g, c, b.x, 3.6, b.z, b.ghost ? 'BOO!' : '!', { size: b.ghost ? 26 : 44, color: b.ghost ? '#bfe8ff' : '#ff4d4d' });
      for (const p of g.players) if (p.jam > 0) label(g, c, p.x, 2.6, p.z, 'JAMMED', { size: 18, color: '#ff8fa3' });
    },
  });
  function shoot(g, p) {
    const s = g.state;
    let d = aimDir(p);
    // aim assist toward a live bandit inside a narrow cone
    let best = null, ba = 0.32;
    for (const b of s.bandits) {
      if (!b.live) continue;
      const dx = b.x - p.x, dz = b.z - p.z; const a = Math.abs(Math.atan2(d.x * dz - d.y * dx, d.x * dx + d.y * dz));
      if (a < ba) { ba = a; best = b; }
    }
    if (best) d = U.norm(best.x - p.x, best.z - p.z);
    faceTo(p, d.x, d.y);
    // first thing along the ray
    let hitT = 24, hit = null;
    for (const b of s.bandits) {
      if (!b.live) continue;
      const rx = b.x - p.x, rz = b.z - p.z, along = rx * d.x + rz * d.y, perp = Math.abs(rx * d.y - rz * d.x);
      if (along > 0 && perp < 0.7 && along < hitT) { hitT = along; hit = b; }
    }
    for (const q of g.players) {
      if (q === p) continue;
      const rx = q.x - p.x, rz = q.z - p.z, along = rx * d.x + rz * d.y, perp = Math.abs(rx * d.y - rz * d.x);
      if (along > 0 && perp < 0.5 && along < hitT) { hitT = along; hit = q; }
    }
    const sx = p.x + d.x * 0.6, sz = p.z + d.y * 0.6;
    s.tracers.fire(sx, 1.0, sz, d.x, d.y, Math.max(0.5, hitT - 0.6), '#fff3a0');
    g.burst(sx, 1, sz, ['#ffe27a', '#ffffff', '#ff9f1c'], 8, { speed: 3, life: 0.25, size: 0.12, gravity: 0 });
    g.sfx('shoot'); p.squash = 0.15;
    const hx = p.x + d.x * hitT, hz = p.z + d.y * hitT;
    if (!hit) return;
    if (hit.obj && hit.ghost !== undefined) {
      hit.live = false;
      if (hit.ghost) {
        g.addScore(p, -2, { x: hx, y: 2.6, z: hz }); g.sfx('bad'); p.stun = 0.6;
        g.burst(hx, 1.8, hz, ['#e8f4ff', '#9fd8ff', '#ffffff'], 30, { speed: 5, life: 0.9, size: 0.16, gravity: -1 });
        g.pop(hx, 3.4, hz, 'SPOOKED!', '#bfe8ff', 32);
      } else {
        g.addScore(p, 3, { x: hx, y: 2.6, z: hz }); g.sfx('win'); g.shake(8);
        g.burst(hx, 1.8, hz, ['#ffe27a', '#ffffff', '#d62839', '#5a3a2a'], 34, { speed: 7, life: 0.9, size: 0.16 });
        g.confetti(p.x, 2, p.z, 30); p.mood = 'grin';
        s.phase = 'after'; s.timer = 1.8; s.call = p.name + ' GOT HIM!'; s.callT = 0;
        for (const b of s.bandits) b.live = false;
      }
    } else {
      hit.stun = 0.5; g.knock(hit, d.x, d.y, 7); g.sfx('hit');
      g.burst(hit.x, 1, hit.z, ['#ffffff', '#ffe27a'], 10, { speed: 4, life: 0.4, size: 0.12 });
    }
  }

  // ===================================================================== STOP THE CLOCK
  // A giant stopwatch platform rises somewhere. Race onto it, then press when its hand comes back round to 12.
  // The hand vanishes part-way, so you have to count in your head!
  const SC_B = { x0: -12, x1: 12, z0: -6.8, z1: 6.8 };
  const SC_R = 2.6;
  function clockFace() {
    return canvasMesh(512, 512, SC_R * 2, SC_R * 2, (c, s) => {
      const r = s / 2;
      const gr = c.createRadialGradient(r, r, 10, r, r, r); gr.addColorStop(0, '#ffffff'); gr.addColorStop(1, '#e6ecf5');
      c.fillStyle = gr; c.beginPath(); c.arc(r, r, r - 4, 0, TAU); c.fill();
      c.lineWidth = 18; c.strokeStyle = '#ff9f1c'; c.beginPath(); c.arc(r, r, r - 12, 0, TAU); c.stroke();
      // golden STOP wedge at 12
      c.fillStyle = 'rgba(255,207,51,0.85)'; c.beginPath(); c.moveTo(r, r); c.arc(r, r, r - 22, -Math.PI / 2 - 0.16, -Math.PI / 2 + 0.16); c.closePath(); c.fill();
      for (let i = 0; i < 60; i++) { const a = i / 60 * TAU; const big = i % 5 === 0; c.strokeStyle = big ? '#1b1640' : '#8a90a8'; c.lineWidth = big ? 8 : 3; c.beginPath(); c.moveTo(r + Math.sin(a) * (r - 30), r - Math.cos(a) * (r - 30)); c.lineTo(r + Math.sin(a) * (r - (big ? 70 : 48)), r - Math.cos(a) * (r - (big ? 70 : 48))); c.stroke(); }
      signText(c, '12', r, 110, 54, '#ff4d4d', '#ffffff');
    }, { circle: true, ei: 0.5 });
  }
  function scMap(name, sky, ground, o) {
    return {
      name,
      build(g, w) {
        w.setSky(sky);
        const gr = w.ground(ground, 160, { tile: 3 }); if (o.groundColor) gr.material.color.set(o.groundColor);
        g.state.ice = o.ice || 0; g.state.orbit = !!o.orbit;
        o.decor(g, w);
        fixedCam(w, [0, 17, 15], [0, 0, 0.8]);
      },
    };
  }
  function makeStopwatch(g) {
    const grp = new T.Group();
    const base = W3.mesh(new T.CylinderGeometry(SC_R + 0.15, SC_R + 0.35, 0.5, 48), [M('#3a4a6a'), M('#ffffff'), M('#3a4a6a')]); base.position.y = -0.25; grp.add(base);
    const rim = new T.Mesh(W3.geo('sk-scrim', () => new T.TorusGeometry(SC_R + 0.12, 0.12, 8, 64)), M('#ffcf33', { metal: 0.6, rough: 0.3, flat: false })); rim.rotation.x = Math.PI / 2; rim.position.y = 0.02; grp.add(rim);
    const face = clockFace(); face.rotation.x = -Math.PI / 2; face.position.y = 0.012; face.receiveShadow = true; grp.add(face);
    const hand = new T.Group(); hand.position.y = 0.06; grp.add(hand);
    const hm = box(0.22, 0.08, SC_R - 0.5, M('#ff4d4d', { emissive: '#a00000', ei: 0.5 }), false); hm.position.z = -(SC_R - 0.5) / 2 + 0.2; hand.add(hm);
    const tip = cone(0.22, 0.45, 4, M('#ff4d4d', { emissive: '#a00000', ei: 0.5 }), false); tip.rotation.x = -Math.PI / 2; tip.position.z = -(SC_R - 0.3); hand.add(tip);
    const hub = cyl(0.3, 0.3, 0.14, 16, M('#1b1640'), false); hand.add(hub);
    // top button + pole beacon so you can see where it is
    const pole = cyl(0.08, 0.08, 3.2, 8, M('#c9ced8', { metal: 0.6 })); pole.position.set(0, 1.6, -SC_R - 0.25); grp.add(pole);
    const knob = cyl(0.45, 0.45, 0.4, 16, M('#ff4d4d', { emissive: '#7a0000', ei: 0.4 })); knob.position.set(0, 3.3, -SC_R - 0.25); grp.add(knob);
    const beam = new T.Mesh(W3.geo('sk-beam', () => new T.CylinderGeometry(SC_R, SC_R, 7, 32, 1, true)), new T.MeshBasicMaterial({ color: '#ffe27a', transparent: true, opacity: 0.12, depthWrite: false, side: T.DoubleSide })); beam.position.y = 3.5; grp.add(beam);
    grp.userData = { hand, beam, face };
    return grp;
  }
  MM.register({
    id: 'stop-the-clock', name: 'Stop the Clock', emoji: '⏱️', hue: 40, music: 'chill', three: true,
    tag: 'Stop it right on 12!',
    desc: 'A giant stopwatch pops up somewhere. Race onto it and press STOP when the red hand comes round to 12. The hand vanishes half way, so count in your head!',
    controls: 'Move · Action = STOP (while standing on the clock)',
    goal: 'Closest stops score the most!',
    duration: 42, rankBy: 'score',
    maps: [
      scMap('Clock Tower Square', 'day', 'tiles', {
        groundColor: '#c9b08a',
        decor(g, w) {
          const tower = new T.Group();
          const body = box(3.2, 9, 3.2, M('#d9c4a0')); body.position.y = 4.5; tower.add(body);
          const roof = cone(2.6, 2.6, 4, M('#b33a3a')); roof.position.y = 10.3; roof.rotation.y = Math.PI / 4; tower.add(roof);
          const face = clockFace(); face.scale.setScalar(0.55); face.position.set(0, 7, 1.62); tower.add(face);
          tower.position.set(0, 0, -11); w.scene.add(tower);
          for (let i = 0; i < 6; i++) g.add(g.props.house({}), -15 + i * 6 + (i > 2 ? 0 : 0), 0, -12.5 - (i % 2));
          for (const x of [-12.5, -6, 6, 12.5]) g.add(g.props.lamp(), x, 0, -7.6);
          for (const x of [-13.5, 13.5]) for (let z = -6; z <= 6; z += 3) g.add(g.props.tree({ scale: 1.1 }), x + U.rand(-0.4, 0.4), 0, z);
          w.scatter(() => g.props.flowers(10, 1.5), 8, 16, 24);
          w.clouds(6, 14);
        },
      }),
      scMap('Frozen Rink', 'snow', 'ice', {
        ice: 0.72, groundColor: '#a9d4ee',
        decor(g, w) {
          const snowM = new T.MeshStandardMaterial({ map: W3.surfaceTexture('snow', 20), roughness: 0.9 });
          for (const [x, z, sw, sd] of [[0, -13, 60, 11.6], [0, 13.2, 60, 12], [-25, 0, 24, 15], [25, 0, 24, 15]]) { const sn = new T.Mesh(new T.PlaneGeometry(sw, sd), snowM); sn.rotation.x = -Math.PI / 2; sn.position.set(x, 0.015, z); sn.receiveShadow = true; w.scene.add(sn); }
          for (const [x, z, bw, bd] of [[0, -7.3, 26.4, 0.3], [0, 7.3, 26.4, 0.3], [-13.1, 0, 0.3, 14.6], [13.1, 0, 0.3, 14.6]]) {
            const b = box(bw, 0.7, bd, M('#ffffff')); b.position.set(x, 0.35, z); w.scene.add(b);
            const st = box(bw + 0.02, 0.12, bd + 0.02, M('#3fa7ff')); st.position.set(x, 0.72, z); w.scene.add(st);
          }
          const mid = flatRing(2.8, 3.05, '#ff4d6d', 0.8, 48); mid.position.y = 0.02; w.scene.add(mid);
          const line = box(0.25, 0.01, 14.4, M('#ff4d6d')); line.position.y = 0.01; w.scene.add(line);
          w.scatter(() => g.props.pine({ snow: Math.random() < 0.6, scale: U.rand(1.3, 2) }), 28, 15, 32);
          for (let x = -12; x <= 12; x += 4) g.add(g.props.flag(x % 8 ? '#3fa7ff' : '#ff4d6d'), x, 0, -8);
          const bl = g.props.bleachers(16, 3); bl.position.set(0, 0, -9.5); w.scene.add(bl);
          w.onUpdate((dt) => { if (Math.random() < dt * 25) w.fx.burst(U.rand(-20, 20), 12, U.rand(-20, 8), '#ffffff', 1, { speed: 0.3, life: 5, size: 0.08, gravity: 0.6, drag: 0.2, up: 0 }); });
        },
      }),
      scMap('Moon Base', 'space', 'metal', {
        orbit: true,
        decor(g, w) {
          w.scatter(() => g.props.rock({ color: '#8a85a8', scale: U.rand(2, 4) }), 20, 15, 35);
          const planet = new T.Mesh(new T.SphereGeometry(12, 32, 24), M('#4cc9f0', { flat: false, emissive: '#0a3a6a', ei: 0.6 })); planet.position.set(30, 20, -90); w.scene.add(planet);
          for (const [x, z] of [[-12, -7], [12, -7]]) { const dome = W3.mesh(new T.SphereGeometry(2.4, 24, 12, 0, TAU, 0, Math.PI / 2), new T.MeshStandardMaterial({ color: '#bfe8ff', transparent: true, opacity: 0.55, roughness: 0.1 })); dome.position.set(x, 0, z - 2); w.scene.add(dome); }
          for (let i = 0; i < 8; i++) { const l = g.props.lamp({ color: '#9ff0ff' }); g.add(l, -12 + i * 3.4, 0, -8.5); }
        },
      }),
    ],
    init(g) {
      const s = g.state;
      s.watch = makeStopwatch(g); g.add(s.watch, 0, 0, 0);
      s.phase = 'gap'; s.timer = 0.6; s.round = 0; s.cx = 0; s.cz = 0; s.rise = 0; s.flags = [];
      g.spawnCircle(0, 0, 8);
      for (const p of g.players) { p.stopT = null; p.res = ''; }
    },
    update(g, dt) {
      const s = g.state;
      const W = s.watch.userData;
      s.timer -= dt;
      if (s.phase === 'gap' && s.timer <= 0) {
        // new clock somewhere away from the crowd
        let mx = 0, mz = 0; for (const p of g.players) { mx += p.x; mz += p.z; } mx /= g.players.length; mz /= g.players.length;
        let best = null, bd = -1;
        for (let k = 0; k < 12; k++) { const x = U.rand(-8.5, 8.5), z = U.rand(-3.8, 3.8); const d = Math.hypot(x - mx, z - mz) + Math.hypot(x - s.cx, z - s.cz) * 0.5; if (d > bd) { bd = d; best = [x, z]; } }
        s.cx = best[0]; s.cz = best[1]; s.ox = s.cx; s.oz = s.cz;
        s.target = U.rand(3.6, 5.4) + Math.min(1.2, s.round * 0.15); s.clock = 0; s.hideAt = s.target * Math.max(0.3, 0.6 - s.round * 0.06);
        s.phase = 'run'; s.rise = 0; s.revealed = false;
        for (const f of s.flags) g.remove(f); s.flags = [];
        for (const p of g.players) { p.stopT = null; p.res = ''; p.plan = s.target + gauss() * U.lerp(0.55, 0.05, p.skill); }
        g.sfx('spin'); g.burst(s.cx, 0.2, s.cz, ['#ffffff', '#ffe27a'], 24, { speed: 6, life: 0.6, size: 0.16 });
      }
      if (s.phase === 'run' || s.phase === 'reveal') s.rise = Math.min(1, s.rise + dt * 4); else s.rise = Math.max(0, s.rise - dt * 3);
      if (s.orbit && s.phase === 'run') { s.cx = s.ox + Math.sin(g.t * 0.9) * 2.2; s.cz = s.oz + Math.cos(g.t * 0.9) * 1.2; }
      s.watch.position.set(s.cx, (s.rise - 1) * 1.2, s.cz);
      s.watch.visible = s.rise > 0.01;
      if (s.phase === 'run') {
        s.clock += dt;
        const frac = s.clock / s.target;
        W.hand.rotation.y = -frac * TAU;
        const vis = s.clock < s.hideAt;
        if (!vis && W.hand.visible) { g.burst(s.cx, 0.6, s.cz, ['#ffffff', '#dfe8ff'], 28, { speed: 3, life: 1, size: 0.25, gravity: -1 }); g.sfx('whoosh'); }
        W.hand.visible = vis;
        W.beam.material.opacity = 0.1 + Math.sin(g.t * 6) * 0.04;
        if (Math.floor(s.clock) !== Math.floor(s.clock - dt) && vis) g.sfx('tick');
        const live = g.players.filter((p) => p.stopT === null);
        if (s.clock > s.target + 1.4 || live.length === 0) reveal(g);
      } else if (s.phase === 'reveal' && s.timer <= 0) { s.phase = 'gap'; s.timer = 0.9; s.round++; }
      for (const p of g.players) {
        g.tickTimers(p, dt);
        const on = Math.hypot(p.x - s.cx, p.z - s.cz) < SC_R + 0.1 && s.rise > 0.8;
        g.move(p, dt, { speed: 7.5, ice: s.ice });
        if (on && s.orbit) { /* platform drags you a little */ }
        g.physics(p, dt); g.bound(p, SC_B, 0.3);
        p.mood = p.stopT !== null ? (p.res === 'PERFECT!' ? 'grin' : 'happy') : on ? 'wow' : 'happy';
        if (p.in.ap && s.phase === 'run' && p.stopT === null) {
          if (on) {
            p.stopT = s.clock; g.sfx('ding'); p.squash = 0.3;
            const f = g.props.flag(p.color.main); const a = (s.clock / s.target) * TAU;
            f.position.set(Math.sin(a) * (SC_R - 0.5), 0, -Math.cos(a) * (SC_R - 0.5)); s.watch.add(f); s.flags.push(f);
            g.burst(p.x, 1, p.z, [p.color.main, p.color.light], 10, { speed: 3, life: 0.4, size: 0.12 });
          } else g.pop(p.x, 2.2, p.z, 'GET ON!', '#ffffff', 22);
        }
      }
      g.collide(0.5, 0.3);
    },
    bot(g, p) {
      const s = g.state;
      if (s.phase !== 'run' || p.stopT !== null) return wander(g, p, { x0: -9, x1: 9, z0: -4, z1: 4 }, 2);
      const a = p.i * TAU / 4 + 0.6;
      const tx = s.cx + Math.cos(a) * 1.2, tz = s.cz + Math.sin(a) * 1.0;
      const m = g.steer(p, tx, tz, 0.6);
      const on = Math.hypot(p.x - s.cx, p.z - s.cz) < SC_R - 0.2;
      const near = Math.hypot(p.x - tx, p.z - tz);
      const brake = s.ice ? U.clamp(near / 2.5, 0, 1) : 1;
      return { x: m.x * brake, y: m.y * brake, a: on && s.clock >= p.plan };
    },
    hudText(g, p) { return Math.round(p.score) + (p.res ? '  ' + p.res : ''); },
    draw(g, c) {
      const s = g.state;
      if (s.phase === 'run') {
        const vis = s.clock < s.hideAt;
        label(g, c, s.cx, 4.4, s.cz - SC_R, vis ? s.clock.toFixed(2) : '?.??', { size: 34, color: vis ? '#ffffff' : '#bfe8ff' });
        banner(g, c, 'STOP AT ' + s.target.toFixed(2) + ' s', '#ffe27a', 40);
      } else if (s.phase === 'reveal') {
        banner(g, c, 'TARGET ' + s.target.toFixed(2) + ' s', '#ffe27a', 40);
        for (const p of g.players) if (p.stopT !== null) label(g, c, p.x, 2.7, p.z, p.stopT.toFixed(2), { size: 22, color: p.color.light });
      }
    },
  });
  function reveal(g) {
    const s = g.state;
    s.phase = 'reveal'; s.timer = 2.2;
    const W = s.watch.userData; W.hand.visible = true; W.hand.rotation.y = 0;
    let best = null, bd = 1e9;
    for (const p of g.players) {
      if (p.stopT === null) { p.res = 'MISSED'; continue; }
      const d = Math.abs(p.stopT - s.target);
      const pts = d < 0.06 ? 5 : d < 0.15 ? 3 : d < 0.35 ? 2 : d < 0.7 ? 1 : 0;
      p.res = d < 0.06 ? 'PERFECT!' : (p.stopT < s.target ? '-' : '+') + d.toFixed(2);
      if (pts) g.addScore(p, pts, { x: p.x, y: 2, z: p.z }); else g.pop(p.x, 2, p.z, 'WAY OFF', '#ff8fa3', 24);
      if (d < bd) { bd = d; best = p; }
    }
    if (best && bd < 0.7) { g.addScore(best, 1, { x: best.x, y: 3, z: best.z }); g.confetti(best.x, 2, best.z, 40); g.sfx(bd < 0.06 ? 'win' : 'good'); }
    else g.sfx('bad');
  }

  // ===================================================================== SIMON SEQUENCE
  // Coloured floor pads flash a pattern. Then run onto the pads in the same order. Hop over pads you don't want!
  const SIMON_COLS = ['#ff3b5c', '#3fa7ff', '#4ee07a', '#ffcf33', '#c77dff', '#ff9f1c'];
  const SIMON_SFX = ['blip', 'select', 'tick', 'ding', 'coin', 'pop'];
  const PAD_R = 1.75;
  function simonMap(name, sky, ground, o) {
    return {
      name,
      build(g, w) {
        w.setSky(sky);
        const gr = w.ground(ground, 160, { tile: o.tile || 3 }); if (o.groundColor) gr.material.color.set(o.groundColor);
        const s = g.state; s.nPads = o.n; s.padRad = o.rad; s.spin = o.spin || 0; s.zs = o.zs || 0.72; s.a0 = o.a0 ?? 0;
        s.pads = [];
        for (let k = 0; k < o.n; k++) {
          const col = SIMON_COLS[k];
          const grp = new T.Group();
          const rim = cyl(PAD_R + 0.22, PAD_R + 0.32, 0.16, 36, M(o.rim || '#2a2440')); rim.position.y = 0.04; grp.add(rim);
          const topM = new T.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: 0.15, roughness: 0.3 });
          const top = W3.mesh(W3.geo('sk-padtop', () => new T.CylinderGeometry(PAD_R, PAD_R, 0.1, 36)), topM); top.position.y = 0.1; grp.add(top);
          const beamM = new T.MeshBasicMaterial({ color: col, transparent: true, opacity: 0, depthWrite: false, side: T.DoubleSide });
          const beam = new T.Mesh(W3.geo('sk-padbeam', () => new T.CylinderGeometry(PAD_R * 0.95, PAD_R, 6, 32, 1, true)), beamM); beam.position.y = 3.1; grp.add(beam);
          const ring = flatRing(PAD_R + 0.35, PAD_R + 0.55, '#ffffff', 0); ring.position.y = 0.05; grp.add(ring);
          w.scene.add(grp);
          s.pads.push({ grp, topM, beamM, ring, col, x: 0, z: 0, lit: 0, flash: 0 });
        }
        // the Simon orb in the middle shows the pattern too
        s.orbM = new T.MeshStandardMaterial({ color: '#ffffff', emissive: '#ffffff', emissiveIntensity: 0.2, roughness: 0.2, metalness: 0.2 });
        s.orb = W3.mesh(new T.IcosahedronGeometry(0.85, 1), s.orbM); s.orb.position.set(0, 5.5, -1.5); w.scene.add(s.orb);
        const halo = new T.Mesh(new T.TorusGeometry(1.3, 0.06, 6, 40), M('#ffffff', { emissive: '#ffffff', ei: 0.6 })); s.orb.add(halo);
        layoutPads(g, 0);
        o.decor(g, w);
        fixedCam(w, [0, 17, 14.5], [0, 0, 0.6]);
      },
    };
  }
  function layoutPads(g, t) {
    const s = g.state;
    s.pads.forEach((pd, k) => {
      const a = -Math.PI / 2 + s.a0 + k * TAU / s.nPads + t * s.spin;
      pd.x = Math.cos(a) * s.padRad; pd.z = Math.sin(a) * s.padRad * s.zs + 0.4;
      pd.grp.position.set(pd.x, 0, pd.z);
    });
  }
  function padAt(g, x, z) { const s = g.state; for (let k = 0; k < s.pads.length; k++) if (Math.hypot(x - s.pads[k].x, z - s.pads[k].z) < PAD_R) return k; return -1; }
  MM.register({
    id: 'simon-sequence', name: 'Simon Sequence', emoji: '🧠', hue: 300, music: 'funky', three: true,
    tag: 'Watch it, then run it!',
    desc: 'The floor pads flash a pattern. When it says GO, run onto the pads in the same order. Step on a wrong pad and you are out of that round, so hop over pads in your way!',
    controls: 'Move · Action = HOP (jump over pads)',
    goal: 'Finish the most patterns, fastest!',
    duration: 45, rankBy: 'score',
    maps: [
      simonMap('Disco Floor', 'night', 'neon', {
        n: 4, rad: 6.6, a0: Math.PI / 4, zs: 0.78, rim: '#1a1638', tile: 2,
        decor(g, w) {
          const ball = W3.mesh(new T.IcosahedronGeometry(1.1, 1), M('#e6ecff', { metal: 0.9, rough: 0.15, emissive: '#5a6aa8', ei: 0.5 })); ball.position.set(0, 8, -2); w.scene.add(ball);
          w.onUpdate((dt) => { ball.rotation.y += dt * 1.2; });
          for (const sx of [-1, 1]) { const sp = box(1.8, 3, 1.4, M('#22223a')); sp.position.set(sx * 13, 1.5, -6); w.scene.add(sp); for (const y of [0.9, 2.1]) { const cone2 = cyl(0.5, 0.5, 0.1, 18, M('#4a4a6a', { metal: 0.5 })); cone2.rotation.x = Math.PI / 2; cone2.position.set(sx * 13, y, -5.25); w.scene.add(cone2); } }
          const bl = g.props.bleachers(22, 3); bl.position.set(0, 0, -9.5); w.scene.add(bl);
          w.scene.add(new T.AmbientLight('#b8a0ff', 0.35));
          w.point('#ff4dd2', 1.2, 30, -7, 5, 0); w.point('#4dd2ff', 1.2, 30, 7, 5, 0);
        },
      }),
      simonMap('Jungle Temple', 'day', 'grass', {
        n: 5, rad: 6.4, zs: 0.74, rim: '#7d7f8e',
        decor(g, w) {
          const plaza = flatDisc(10.5, new T.MeshStandardMaterial({ map: W3.surfaceTexture('stone', 5), roughness: 0.9 }), 48); plaza.scale.set(1.25, 0.82, 1); plaza.position.set(0, 0.015, 0.4); w.scene.add(plaza);
          for (let i = 0; i < 4; i++) { const step = box(14 - i * 3, 1.2, 6 - i * 1.2, M(i % 2 ? '#9a9583' : '#8a8573')); step.position.set(0, 0.6 + i * 1.2, -13 - i * 0.2); w.scene.add(step); }
          const shrine = box(2.2, 1.6, 1.6, M('#6b6656')); shrine.position.set(0, 5.6, -13.6); w.scene.add(shrine);
          for (let i = 0; i < 10; i++) { const a = -Math.PI * 0.1 - i / 9 * Math.PI * 0.8; const pl = g.props.pillar(U.rand(2.5, 4), '#b8b29c'); g.add(pl, Math.cos(a) * 14, 0, Math.sin(a) * 9 - 1); }
          w.scatter(() => g.props.palm({ scale: U.rand(1.2, 1.8) }), 16, 17, 30);
          w.scatter(() => g.props.tree({ scale: U.rand(1.4, 2.2) }), 14, 18, 32);
          for (const [x, z] of [[-12, 6], [12, 6], [-12, -6], [12, -6]]) { const t = g.props.torch(); t.scale.setScalar(1.6); g.add(t, x, 0, z); }
        },
      }),
      simonMap('Spinning Space Station', 'space', 'metal', {
        n: 6, rad: 6.2, zs: 0.75, spin: 0.22, rim: '#3a3f5a',
        decor(g, w) {
          const deck = W3.mesh(new T.CylinderGeometry(11.5, 11.5, 0.3, 64), [M('#3a3f5a'), new T.MeshStandardMaterial({ map: W3.surfaceTexture('space', 6), roughness: 0.6 }), M('#3a3f5a')]); deck.scale.z = 0.8; deck.position.set(0, -0.14, 0.4); w.scene.add(deck);
          const planet = new T.Mesh(new T.SphereGeometry(16, 32, 24), M('#ff7a59', { flat: false, emissive: '#6a1a0a', ei: 0.5 })); planet.position.set(-35, 10, -95); w.scene.add(planet);
          const ringP = new T.Mesh(new T.TorusGeometry(24, 1.2, 4, 64), M('#ffd6a0', { emissive: '#7a5a3a', ei: 0.6 })); ringP.position.copy(planet.position); ringP.rotation.x = 1.2; w.scene.add(ringP);
          for (let i = 0; i < 8; i++) { const a = i / 8 * TAU; const l = g.props.lamp({ color: '#9ff0ff' }); g.add(l, Math.cos(a) * 12.5, 0, Math.sin(a) * 9.5 + 0.4); }
          w.scatter(() => g.props.rock({ color: '#6a6588', scale: U.rand(1.5, 3) }), 14, 20, 34);
          w.scene.add(new T.AmbientLight('#9a90ff', 0.25));
        },
      }),
    ],
    init(g) {
      const s = g.state;
      s.len = 3; s.phase = 'gap'; s.timer = 0.5; s.seq = []; s.round = 0; s.firstDone = null;
      g.spawnCircle(0, 0.6, 1.8);
      for (const p of g.players) { p.prog = 0; p.done = false; p.fail = false; p.onPad = -1; }
    },
    update(g, dt) {
      const s = g.state;
      if (s.spin) layoutPads(g, g.t);
      s.timer -= dt;
      if (s.phase === 'gap' && s.timer <= 0) {
        s.seq = []; for (let i = 0; i < s.len; i++) { let k; do k = U.randi(0, s.nPads - 1); while (k === s.seq[i - 1]); s.seq.push(k); }
        s.phase = 'show'; s.showI = -1; s.timer = 0.4; s.step = Math.max(0.36, 0.62 - s.round * 0.04);
        for (const p of g.players) { p.prog = 0; p.done = false; p.fail = false; }
      }
      if (s.phase === 'show' && s.timer <= 0) {
        s.showI++;
        if (s.showI < s.seq.length) { const pd = s.pads[s.seq[s.showI]]; pd.lit = s.step * 0.8; g.sfx(SIMON_SFX[s.seq[s.showI]]); s.orbM.color.set(pd.col); s.orbM.emissive.set(pd.col); s.orbM.emissiveIntensity = 1; s.timer = s.step; }
        else {
          s.phase = 'go'; s.timer = 2.6 + s.len * 1.25; s.goT = s.timer; s.firstDone = null; g.sfx('go');
          for (const p of g.players) {
            p.onPad = padAt(g, p.x, p.z);
            if (p.bot) { const err = (1 - p.skill) * 0.055 * s.len; p.mem = s.seq.map((k) => (Math.random() < err ? (k + U.randi(1, s.nPads - 1)) % s.nPads : k)); p.wait = g.reaction() + 0.2; }
          }
        }
      }
      if (s.phase === 'go') {
        const left = g.players.filter((p) => !p.done && !p.fail);
        if (s.timer <= 0 || left.length === 0) {
          for (const p of left) { p.fail = true; g.pop(p.x, 2.2, p.z, 'TOO SLOW!', '#ff8fa3', 26); }
          s.phase = 'gap'; s.timer = 1.4; s.len++; s.round++;
          if (g.players.some((p) => p.done)) g.sfx('good'); else g.sfx('bad');
        }
      }
      // pad visuals
      for (const pd of s.pads) {
        pd.lit -= dt; pd.flash -= dt;
        const on = pd.lit > 0 ? 1 : 0;
        const f = Math.max(0, pd.flash / 0.4);
        pd.topM.emissiveIntensity = 0.06 + on * 1.0 + f * 0.7 + (s.phase === 'go' ? 0.08 : 0);
        pd.beamM.opacity = on * 0.35 + f * 0.25;
        pd.ring.material.opacity = f; pd.ring.scale.setScalar(1 + (1 - f) * 0.3);
      }
      if (!s.pads.some((pd) => pd.lit > 0)) { s.orbM.emissiveIntensity = Math.max(0.15, s.orbM.emissiveIntensity - dt * 4); if (s.orbM.emissiveIntensity < 0.3) { s.orbM.color.set('#ffffff'); s.orbM.emissive.set(s.phase === 'go' ? '#4ee07a' : '#ffffff'); } }
      s.orb.rotation.y += dt * 1.5; s.orb.position.y = 5.5 + Math.sin(g.t * 2) * 0.2;
      for (const p of g.players) {
        g.tickTimers(p, dt);
        if (p.in.ap && p.grounded && p.stun <= 0) g.jump(p, 10);
        g.move(p, dt, { speed: 7.2, accel: 13 });
        const ev = g.physics(p, dt); if (ev === 'land') p.squash = 0.35;
        g.bound(p, { x0: -12.5, x1: 12.5, z0: -6.4, z1: 7.2 }, 0.3);
        const k = p.grounded ? padAt(g, p.x, p.z) : -1;
        if (k !== p.onPad) {
          if (k >= 0 && s.phase === 'go' && !p.done && !p.fail) {
            const pd = s.pads[k];
            if (k === s.seq[p.prog]) {
              p.prog++; pd.flash = 0.4; pd.ring.material.color.set(p.color.light); g.sfx(SIMON_SFX[k]);
              g.burst(pd.x, 0.4, pd.z, [pd.col, '#ffffff', p.color.light], 14, { speed: 4, life: 0.5, size: 0.13 });
              if (p.prog >= s.seq.length) {
                p.done = true; const first = !s.firstDone; if (first) s.firstDone = p;
                g.addScore(p, s.len + (first ? 2 : 0), { x: p.x, y: 2.2, z: p.z });
                if (first) g.pop(p.x, 3, p.z, 'FIRST!', '#ffe27a', 30);
                g.confetti(p.x, 1.5, p.z, 30); g.sfx(first ? 'win' : 'good'); p.squash = 0.4;
              } else g.pop(pd.x, 1.4, pd.z, p.prog + '/' + s.seq.length, p.color.light, 22);
            } else if (p.prog === 0 || k !== s.seq[p.prog - 1]) {
              p.fail = true; p.stun = 0.8; g.sfx('bad'); g.shake(3);
              g.pop(p.x, 2.2, p.z, 'WRONG!', '#ff8fa3', 30);
              g.burst(p.x, 1, p.z, ['#555a66', '#ff8fa3'], 14, { speed: 3, life: 0.6, size: 0.14 });
            }
          }
          p.onPad = k;
        }
        p.mood = p.stun > 0 ? 'dizzy' : p.done ? 'grin' : p.fail ? 'sad' : s.phase === 'show' ? 'wow' : 'happy';
      }
      g.collide(0.5, 0.2);
    },
    bot(g, p, dt) {
      const s = g.state;
      if (s.phase !== 'go' || p.done || p.fail) {
        const a = p.i * TAU / 4 + 0.7;
        return g.steer(p, Math.cos(a) * 1.4, 0.6 + Math.sin(a) * 1.2, 0.4);
      }
      p.wait -= dt; if (p.wait > 0) return { x: 0, y: 0 };
      const tk = p.mem[p.prog]; const tp = s.pads[tk];
      const m = g.steer(p, tp.x, tp.z, 0.4);
      // hop over any other pad right in front of us
      const fx = p.x + p.vx * 0.22, fz = p.z + p.vz * 0.22;
      const ahead = padAt(g, fx, fz);
      const hop = p.grounded && ahead >= 0 && ahead !== tk && ahead !== p.onPad && Math.random() < 0.5 + p.skill * 0.5;
      return { x: m.x, y: m.y, a: hop };
    },
    hudText(g, p) { const s = g.state; return Math.round(p.score) + (s.phase === 'go' ? (p.done ? '  DONE!' : p.fail ? '  OOPS' : '  ' + p.prog + '/' + s.seq.length) : ''); },
    draw(g, c) {
      const s = g.state;
      if (s.phase === 'show') banner(g, c, 'WATCH!  ' + s.len + ' steps', '#ffffff', 42);
      else if (s.phase === 'go') {
        banner(g, c, 'GO! ' + Math.ceil(s.timer), '#4ee07a', 46);
        // a row of "?" dots for the pattern length
        const n = s.seq.length, w0 = MM.W / 2 - (n - 1) * 20;
        for (let i = 0; i < n; i++) { c.fillStyle = 'rgba(10,5,30,0.7)'; c.beginPath(); c.arc(w0 + i * 40, 172, 14, 0, TAU); c.fill(); c.strokeStyle = '#ffffff'; c.lineWidth = 2; c.stroke(); }
      } else if (s.phase === 'gap' && s.round > 0) banner(g, c, 'NEXT: ' + s.len + ' steps', '#ffe27a', 38);
    },
  });

  // ===================================================================== RHYTHM ARROWS (Rhythm Hop)
  // Tiles light up ahead of the beat (a ring closes in). Be standing on a lit tile and HOP right on the beat.
  const RH_COLS = ['#ff4dd2', '#4dd2ff', '#ffe14d', '#7dff6a', '#b18cff'];
  function rhythmMap(name, sky, ground, o) {
    return {
      name,
      build(g, w) {
        w.setSky(sky);
        const gr = w.ground(ground, 160, { tile: 3 }); if (o.groundColor) gr.material.color.set(o.groundColor);
        const s = g.state; s.period = o.period; s.perBeat = o.perBeat || 0; s.tileHalf = o.size / 2; s.round = !!o.round;
        s.tiles = o.layout().map(([x, z], k) => {
          const mat = new T.MeshStandardMaterial({ color: o.tileColor || '#2a2450', emissive: '#ffffff', emissiveIntensity: 0, roughness: 0.35, metalness: 0.1 });
          const t = W3.mesh(W3.geo('sk-tile' + o.size + o.round, () => (o.round ? new T.CylinderGeometry(o.size / 2, o.size / 2, 0.16, 28) : new T.BoxGeometry(o.size, 0.16, o.size))), mat);
          t.position.set(x, 0.08, z); w.scene.add(t);
          const edge = o.round ? flatRing(o.size / 2, o.size / 2 + 0.12, o.edge || '#ffffff', 0.35) : flatRing(o.size * 0.69, o.size * 0.72, o.edge || '#ffffff', 0.35, 4);
          if (!o.round) edge.rotation.z = Math.PI / 4;
          edge.position.set(x, 0.17, z); w.scene.add(edge);
          const ring = o.round ? flatRing(o.size / 2 - 0.1, o.size / 2 + 0.12, '#ffffff', 0) : flatRing(o.size * 0.62, o.size * 0.72, '#ffffff', 0, 4);
          if (!o.round) ring.rotation.z = Math.PI / 4;
          ring.position.set(x, 0.2, z); w.scene.add(ring);
          return { x, z, mat, ring, mesh: t, note: null, flash: 0, flashC: '#ffffff' };
        });
        o.decor(g, w);
        fixedCam(w, o.cam || [0, 16.5, 14], [0, 0, 0.5]);
      },
    };
  }
  function grid(nx, nz, sx, sz, oz = 0) { const out = []; for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) out.push([(i - (nx - 1) / 2) * sx, (j - (nz - 1) / 2) * sz + oz]); return out; }
  function tileAt(g, x, z) {
    const s = g.state;
    for (let k = 0; k < s.tiles.length; k++) { const t = s.tiles[k]; if (s.round ? Math.hypot(x - t.x, z - t.z) < s.tileHalf + 0.15 : Math.abs(x - t.x) < s.tileHalf + 0.15 && Math.abs(z - t.z) < s.tileHalf + 0.15) return k; }
    return -1;
  }
  MM.register({
    id: 'rhythm-arrows', name: 'Rhythm Hop', emoji: '🎵', hue: 280, music: 'funky', three: true,
    tag: 'Hop on the glowing tiles on the beat!',
    desc: 'Dance-floor tiles light up and a ring closes in on them. Run onto a glowing tile and HOP just as the ring closes. Perfect hops and combos score big!',
    controls: 'Move · Action = HOP (on the beat)',
    goal: 'Highest score when the song ends wins!',
    duration: 38, rankBy: 'score',
    maps: [
      rhythmMap('Neon Disco', 'night', 'neon', {
        period: 0.72, size: 2.5, layout: () => grid(5, 3, 3.3, 3.0, 0.6),
        decor(g, w) {
          const ball = W3.mesh(new T.IcosahedronGeometry(1.2, 1), M('#e6ecff', { metal: 0.9, rough: 0.15, emissive: '#5a6aa8', ei: 0.5 })); ball.position.set(0, 8.5, -2.5); w.scene.add(ball);
          w.onUpdate((dt) => { ball.rotation.y += dt * 1.2; });
          for (const sx of [-1, 1]) { const sp = box(2, 3.4, 1.4, M('#22223a')); sp.position.set(sx * 12.5, 1.7, -5); w.scene.add(sp); for (const y of [1, 2.4]) { const cn = cyl(0.55, 0.55, 0.1, 18, M('#4a4a6a', { metal: 0.5 })); cn.rotation.x = Math.PI / 2; cn.position.set(sx * 12.5, y, -4.25); w.scene.add(cn); } }
          const dj = box(5, 1.3, 1.6, M('#3a2a6a', { emissive: '#4a2a8a', ei: 0.4 })); dj.position.set(0, 0.65, -7.2); w.scene.add(dj);
          const bl = g.props.bleachers(24, 3); bl.position.set(0, 0, -9.5); w.scene.add(bl);
          w.scene.add(new T.AmbientLight('#b8a0ff', 0.35));
          g.state.lights = [w.point('#ff4dd2', 1.2, 28, -7, 5, 1), w.point('#4dd2ff', 1.2, 28, 7, 5, 1)];
        },
      }),
      rhythmMap('Beach Bonfire', 'sunset', 'sand', {
        groundColor: '#d8b47c', period: 0.76, size: 2.3, round: true, tileColor: '#5a3a2a', edge: '#ffe2a0',
        layout: () => { const out = []; for (let k = 0; k < 10; k++) { const a = k / 10 * TAU; out.push([Math.cos(a) * 7.2, Math.sin(a) * 4.6 + 0.4]); } return out; },
        decor(g, w) {
          w.liquid('water', 300, -0.3).position.z = -70;
          const fire = new T.Group(); for (let i = 0; i < 6; i++) { const log = cyl(0.15, 0.15, 1.8, 7, M('#6b4423')); log.rotation.set(Math.PI / 2, i / 6 * Math.PI, 0.25); log.position.y = 0.2; fire.add(log); }
          const fl = cone(0.8, 1.8, 10, M('#ffb000', { emissive: '#ff5a00', ei: 1.6 }), false); fl.name = 'flame'; fl.position.y = 1.1; fire.add(fl);
          fire.position.set(0, 0, 0.4); w.scene.add(fire);
          w.point('#ff9a40', 0.8, 14, 0, 2.5, 0.4);
          w.onUpdate((dt) => { if (Math.random() < dt * 30) w.fx.burst(U.rand(-0.4, 0.4), 1.6, 0.4 + U.rand(-0.4, 0.4), ['#ffb000', '#ff5a00', '#ffe27a'], 1, { speed: 0.6, life: 1.2, size: 0.1, gravity: -2.5, up: 1 }); });
          for (let i = 0; i < 12; i++) g.add(g.props.palm({ scale: U.rand(1.2, 1.7) }), U.choice([-1, 1]) * U.rand(12, 18), 0, U.rand(-9, 6));
          for (let i = 0; i < 5; i++) { const t = g.props.torch(); t.scale.setScalar(1.6); g.add(t, -10 + i * 5, 0, -6.8); }
          const bn = g.props.bunting(22); bn.position.set(0, 3.4, -6.8); w.scene.add(bn);
        },
      }),
      rhythmMap('Space Rave', 'space', 'space', {
        period: 0.6, perBeat: 1, size: 2.3, layout: () => grid(4, 4, 3.2, 2.6, 0.5), tileColor: '#1a1440', cam: [0, 17, 13.5],
        decor(g, w) {
          const planet = new T.Mesh(new T.SphereGeometry(14, 32, 24), M('#c77dff', { flat: false, emissive: '#3a0a6a', ei: 0.6 })); planet.position.set(28, 16, -90); w.scene.add(planet);
          for (let i = 0; i < 10; i++) { const a = i / 10 * TAU; const st = g.props.star(RH_COLS[i % 5]); st.scale.setScalar(1.6); st.position.set(-13.5 + i * 3, 5 + Math.sin(i * 1.7) * 1.2, -9.5); w.scene.add(st); w.onUpdate((dt) => { st.rotation.y += dt * 2; }); }
          w.scatter(() => g.props.rock({ color: '#6a6588', scale: U.rand(1.5, 3) }), 12, 16, 30);
          w.scene.add(new T.AmbientLight('#9a90ff', 0.3));
        },
      }),
    ],
    init(g) {
      const s = g.state;
      s.lead = 3; s.beatN = 0; s.nextBeat = 0.6; s.notes = []; s.pulse = 0;
      s.per = s.perBeat || Math.max(1, Math.ceil(g.players.length / 2));
      g.spawnCircle(0, 0.5, 2.5);
      for (const p of g.players) { p.combo = 0; p.best = 0; p.tn = null; }
    },
    update(g, dt) {
      const s = g.state;
      const now = g.t;
      if (now >= s.nextBeat) {
        s.beatN++; s.nextBeat += s.period; s.pulse = 1;
        if (s.beatN % 2 === 0) g.sfx('tick');
        if (g.timeLeft > s.lead * s.period + 0.3) {
          const free = s.tiles.filter((t) => !t.note);
          const n = Math.min(free.length, s.per + (s.beatN % 4 === 0 ? 1 : 0));
          for (const t of U.shuffle(free).slice(0, n)) { t.note = { hit: now + s.lead * s.period, born: now, col: U.choice(RH_COLS), claimed: null }; }
        }
      }
      s.pulse = Math.max(0, s.pulse - dt * 4);
      if (s.lights) s.lights.forEach((l, i) => { l.intensity = 0.9 + s.pulse * 0.8; l.color.set(RH_COLS[(s.beatN + i * 2) % 5]); });
      for (const t of s.tiles) {
        t.flash -= dt;
        if (t.note && now > t.note.hit + 0.24) { t.note = null; }
        const nt = t.note;
        if (nt) {
          const k = U.clamp((now - nt.born) / (nt.hit - nt.born), 0, 1);
          t.mat.emissive.set(nt.col); t.mat.emissiveIntensity = 0.15 + k * 0.75 + (Math.abs(now - nt.hit) < 0.09 ? 0.6 : 0);
          t.ring.visible = k > 0.25; t.ring.material.color.set(nt.col); t.ring.material.opacity = k; t.ring.scale.setScalar(1 + (1 - k) * 0.9);
        } else {
          t.ring.visible = false;
          if (t.flash > 0) { t.mat.emissive.set(t.flashC); t.mat.emissiveIntensity = t.flash * 2.5; }
          else { t.mat.emissive.set('#ffffff'); t.mat.emissiveIntensity = s.pulse * 0.06; }
        }
        t.mesh.scale.y = 1 + s.pulse * 0.3;
      }
      for (const p of g.players) {
        g.tickTimers(p, dt);
        g.move(p, dt, { speed: 7, accel: 13 });
        const ev = g.physics(p, dt); if (ev === 'land') p.squash = 0.3;
        g.bound(p, { x0: -12, x1: 12, z0: -6, z1: 6.8 }, 0.3);
        if (p.in.ap) {
          if (p.grounded) g.jump(p, 7.5);
          const k = tileAt(g, p.x, p.z); const t = k >= 0 ? s.tiles[k] : null;
          const d = t && t.note && !t.note.claimed ? Math.abs(now - t.note.hit) : 9;
          if (d <= 0.21) {
            const perfect = d <= 0.085;
            p.combo++; p.best = Math.max(p.best, p.combo);
            const mult = 1 + Math.min(2, Math.floor(p.combo / 4));
            g.addScore(p, (perfect ? 3 : 1) * mult, { x: t.x, y: 1.4, z: t.z });
            g.pop(t.x, 2.6, t.z, perfect ? 'PERFECT!' : 'GOOD', perfect ? '#ffe27a' : '#bfe8ff', perfect ? 28 : 22);
            t.flash = 0.45; t.flashC = p.color.main; t.note = null;
            g.burst(t.x, 0.4, t.z, [p.color.light, '#ffffff', p.color.main], perfect ? 22 : 10, { speed: perfect ? 5 : 3, life: 0.5, size: 0.13 });
            g.sfx(perfect ? 'ding' : 'coin');
            if (mult > 1 && p.combo % 4 === 0) g.pop(p.x, 3.4, p.z, 'COMBO x' + mult, p.color.light, 26);
          } else { if (p.combo >= 3) g.pop(p.x, 2.4, p.z, 'MISS', '#ff8fa3', 20); p.combo = 0; }
        }
        p.mood = p.combo >= 8 ? 'grin' : p.combo >= 4 ? 'wow' : 'happy';
      }
      g.collide(0.5, 0.3);
    },
    bot(g, p, dt) {
      const s = g.state; const now = g.t;
      const sp = 6.2;
      let tn = p.tn && p.tn.note && !p.tn.note.claimed ? p.tn : null;
      if (!tn) {
        p.tn = null; let best = null, bv = 1e9;
        for (const t of s.tiles) {
          if (!t.note || t.note.claimed) continue;
          if (g.players.some((q) => q !== p && q.tn === t)) continue;
          const d = Math.hypot(t.x - p.x, t.z - p.z); const need = d / sp + 0.15 * (1.3 - p.skill);
          const dtm = t.note.hit - now;
          if (dtm < need) continue;
          const v = dtm + d * 0.08;
          if (v < bv) { bv = v; best = t; }
        }
        if (best) { p.tn = best; p.err = gauss() * U.lerp(0.2, 0.035, p.skill); }
        tn = best;
      }
      if (!tn) return g.steer(p, 0, 0.5, 0.3);
      const m = g.steer(p, tn.x, tn.z, 0.3);
      const on = tileAt(g, p.x, p.z) === s.tiles.indexOf(tn);
      const press = on && now >= tn.note.hit + p.err;
      if (press) { const r = { x: 0, y: 0, a: true }; p.tn = null; return r; }
      return { x: m.x, y: m.y, a: false };
    },
    hudText(g, p) { return Math.round(p.score) + (p.combo >= 4 ? '  x' + (1 + Math.min(2, Math.floor(p.combo / 4))) + ' COMBO' : ''); },
    draw(g, c) {
      const s = g.state;
      // beat lights under the timer
      for (let i = 0; i < 4; i++) {
        const on = (s.beatN % 4) === i;
        c.fillStyle = on ? RH_COLS[i] : 'rgba(10,5,30,0.6)'; c.beginPath(); c.arc(MM.W / 2 - 45 + i * 30, 98, on ? 10 + s.pulse * 4 : 8, 0, TAU); c.fill();
      }
    },
  });

  // ===================================================================== BALLOON PUMP
  // Run to a pump and pump up the balloon over your head. Carry it to the launch pad to bank the air as points.
  // Every balloon has a secret popping point, and other players can DASH into you to pop it!
  const BP_B = { x0: -12, x1: 12, z0: -6.6, z1: 6.8 };
  function makePump(g, color) {
    const grp = new T.Group();
    const base = box(1.3, 0.25, 1.3, M('#5a5f70', { metal: 0.4 })); base.position.y = 0.125; grp.add(base);
    const barrel = cyl(0.32, 0.32, 1.5, 14, M(color, { rough: 0.3, flat: false })); barrel.position.y = 1.0; grp.add(barrel);
    for (const y of [0.45, 1.6]) { const band = cyl(0.35, 0.35, 0.1, 14, M('#e6ecf5', { metal: 0.6 })); band.position.y = y; grp.add(band); }
    const handle = new T.Group(); grp.add(handle);
    const rod = cyl(0.05, 0.05, 0.9, 6, M('#c9ced8', { metal: 0.7 })); rod.position.y = 2.0; handle.add(rod);
    const bar = cyl(0.07, 0.07, 1.1, 8, M('#2a2a3a')); bar.rotation.z = Math.PI / 2; bar.position.y = 2.45; handle.add(bar);
    const hose = new T.Mesh(W3.geo('sk-hose', () => new T.TorusGeometry(0.5, 0.06, 6, 16, Math.PI)), M('#2a2a3a')); hose.position.set(0.32, 0.6, 0); hose.rotation.z = -Math.PI / 2; grp.add(hose);
    const ring = flatRing(1.25, 1.45, color, 0.6); ring.position.y = 0.03; grp.add(ring);
    grp.userData = { handle, ring };
    return grp;
  }
  function bpMap(name, sky, ground, o) {
    return {
      name,
      build(g, w) {
        w.setSky(sky);
        const gr = w.ground(ground, 160, { tile: 3 }); if (o.groundColor) gr.material.color.set(o.groundColor);
        const s = g.state; s.wind = !!o.wind; s.moveBank = !!o.moveBank;
        s.pumps = o.pumps.map(([x, z], k) => { const m = makePump(g, ['#ff4d6d', '#3fa7ff', '#4ee07a', '#ffcf33', '#c77dff'][k % 5]); g.add(m, x, 0, z); return { x, z, obj: m, push: 0, user: null }; });
        // the launch pad (bank)
        const pad = new T.Group();
        const disc = W3.mesh(new T.CylinderGeometry(2.3, 2.5, 0.2, 40), [M('#ffffff'), M('#ffe27a', { emissive: '#ffb000', ei: 0.35 }), M('#ffffff')]); disc.position.y = 0.1; pad.add(disc);
        const star = g.props.star('#ff9f1c'); star.rotation.x = -Math.PI / 2; star.scale.setScalar(2.4); star.position.y = 0.22; pad.add(star);
        const glowRing = flatRing(2.5, 2.85, '#ffffff', 0.7, 48); glowRing.position.y = 0.04; pad.add(glowRing);
        const beam = new T.Mesh(W3.geo('sk-bankbeam', () => new T.CylinderGeometry(2.2, 2.4, 8, 32, 1, true)), new T.MeshBasicMaterial({ color: '#fff3a0', transparent: true, opacity: 0.12, depthWrite: false, side: T.DoubleSide })); beam.position.y = 4; pad.add(beam);
        w.scene.add(pad); s.pad = pad; s.padRing = glowRing; s.bx = 0; s.bz = 0.3; pad.position.set(s.bx, 0, s.bz);
        o.decor(g, w);
        fixedCam(w, [0, 17, 15], [0, 0.5, 0.5]);
      },
    };
  }
  MM.register({
    id: 'balloon-pump', name: 'Balloon Pump', emoji: '🎈', hue: 195, music: 'chill', three: true,
    tag: 'Pump it up... but not too much!',
    desc: 'Run to a pump and mash to blow up the balloon over your head, then carry it to the glowing launch pad to bank it. Bigger balloons score more but every one has a secret popping point. DASH into people to pop theirs!',
    controls: 'Move · Action = PUMP (at a pump) / DASH (anywhere else)',
    goal: 'Most air banked wins!',
    duration: 40, rankBy: 'score',
    maps: [
      bpMap('Fairground', 'day', 'grass', {
        pumps: [[-9.5, -4.4], [9.5, -4.4], [-9.5, 4.6], [9.5, 4.6]],
        decor(g, w) {
          for (const [x, col] of [[-13, '#ff4d6d'], [0, '#3fa7ff'], [13, '#ffcf33']]) {
            const tent = new T.Group(); const base = cyl(3, 3, 2.4, 10, M('#ffffff')); base.position.y = 1.2; tent.add(base); const roof = cone(3.4, 2.6, 10, M(col)); roof.position.y = 3.7; tent.add(roof); const fl = g.props.flag(col); fl.position.y = 4.8; tent.add(fl);
            tent.position.set(x, 0, -11); w.scene.add(tent);
          }
          const bn = g.props.bunting(26); bn.position.set(0, 3.6, -7.6); w.scene.add(bn);
          for (const x of [-13, 13]) { const p2 = g.props.pillar(3.7, '#ffffff'); g.add(p2, x, 0, -7.6); }
          for (let i = 0; i < 10; i++) g.add(g.props.balloon(), U.choice([-1, 1]) * U.rand(13.5, 16), 0, U.rand(-7, 6));
          w.scatter(() => g.props.tree({ scale: U.rand(1.3, 2) }), 14, 18, 30);
          w.scatter(() => g.props.flowers(10, 1.5), 10, 14, 22);
          w.clouds(7, 14);
        },
      }),
      bpMap('Windy Peak', 'storm', 'stone', {
        wind: true, groundColor: '#a9adb8',
        pumps: [[-9.5, -4.4], [9.5, -4.4], [-9.5, 4.6], [9.5, 4.6]],
        decor(g, w) {
          w.scatter(() => g.props.rock({ color: '#6f7585', scale: U.rand(1.5, 3.5) }), 22, 15, 30);
          w.scatter(() => g.props.pine({ scale: U.rand(1.3, 2) }), 18, 17, 32);
          for (let i = 0; i < 6; i++) { const fl = g.props.flag(['#ff4d6d', '#3fa7ff', '#ffcf33'][i % 3]); fl.scale.setScalar(1.5); g.add(fl, -12.5 + i * 5, 0, -7.6); }
          const mill = new T.Group(); const tw = cyl(1, 1.6, 7, 8, M('#d9c4a0')); tw.position.y = 3.5; mill.add(tw); const cap = cone(1.6, 1.8, 8, M('#8a3a2a')); cap.position.y = 7.9; mill.add(cap);
          const blades = new T.Group(); for (let k = 0; k < 4; k++) { const b = box(0.5, 4.5, 0.08, M('#f3ead2')); b.position.y = 2.25; const arm = new T.Group(); arm.add(b); arm.rotation.z = k * Math.PI / 2; blades.add(arm); } blades.position.set(0, 6.5, 1.7); mill.add(blades);
          mill.position.set(-15, 0, -10); w.scene.add(mill); w.onUpdate((dt) => { blades.rotation.z += dt * 2.5; });
          w.clouds(10, 10);
        },
      }),
      bpMap('Candy Clouds', 'sunset', 'checker', {
        moveBank: true, groundColor: '#ffd9e2',
        pumps: [[-10, 0.3], [10, 0.3], [0, -5.2], [0, 5.6]],
        decor(g, w) {
          w.scatter(() => g.props.mushroom(), 30, 15, 26);
          w.scatter(() => { const c = g.props.cloud({ scale: U.rand(1.5, 2.5) }); c.position.y = U.rand(-1, 1); return c; }, 14, 18, 32);
          for (let i = 0; i < 8; i++) { const lp = new T.Group(); const stick = cyl(0.08, 0.08, 2.4, 6, M('#ffffff')); stick.position.y = 1.2; lp.add(stick); const candy = cyl(0.8, 0.8, 0.2, 20, M(U.choice(['#ff4d6d', '#c77dff', '#3fa7ff', '#4ee07a']), { emissive: '#552244', ei: 0.2 })); candy.rotation.x = Math.PI / 2; candy.position.y = 2.8; lp.add(candy); g.add(lp, U.choice([-1, 1]) * U.rand(13.5, 16), 0, U.rand(-7, 5)); }
        },
      }),
    ],
    init(g) {
      const s = g.state;
      s.released = []; s.gust = { x: 0, z: 0, tx: 0, tz: 0, t: 0 }; s.bankT = 8;
      g.spawnCircle(s.bx, s.bz, 3.4);
      const strG = new T.BufferGeometry(); strG.setAttribute('position', new T.BufferAttribute(new Float32Array(6), 3));
      for (const p of g.players) {
        p.air = 0; p.limit = U.randi(6, 15); p.pumpCd = 0; p.banked = 0;
        const bal = new T.Group();
        const mat = new T.MeshStandardMaterial({ color: p.color.main, roughness: 0.25, emissive: p.color.dark, emissiveIntensity: 0.15 });
        const ball = W3.mesh(W3.geo('sk-balloon', () => new T.SphereGeometry(1, 20, 16)), mat); ball.scale.y = 1.15; bal.add(ball);
        const knot = cone(0.12, 0.2, 8, mat); knot.position.y = -1.15; knot.rotation.x = Math.PI; bal.add(knot);
        const shine = sph(0.18, W3.mat('#ffffff', { emissive: '#ffffff', ei: 0.6, flat: false }), 10, false); shine.position.set(-0.4, 0.45, 0.7); bal.add(shine);
        g.scene.add(bal);
        const line = new T.Line(strG.clone(), new T.LineBasicMaterial({ color: '#ffffff' })); line.frustumCulled = false; g.scene.add(line);
        p.bal = { grp: bal, ball, line, mat, r: 0.25 };
      }
    },
    update(g, dt) {
      const s = g.state;
      // wind gusts
      if (s.wind) {
        s.gust.t -= dt;
        if (s.gust.t <= 0) { s.gust.t = U.rand(3, 5); const a = U.rand(0, TAU), m = U.rand(3, 6); s.gust.tx = Math.cos(a) * m; s.gust.tz = Math.sin(a) * m * 0.6; g.sfx('whoosh'); }
        s.gust.x += (s.gust.tx - s.gust.x) * Math.min(1, dt * 1.5); s.gust.z += (s.gust.tz - s.gust.z) * Math.min(1, dt * 1.5);
        if (Math.random() < dt * 40) g.burst(U.rand(-14, 14), U.rand(0.5, 4), U.rand(-8, 8), '#ffffff', 1, { speed: 0.1, life: 0.7, size: 0.07, gravity: 0, drag: 0, up: 0, lift: 0 });
      }
      if (s.moveBank) {
        s.bankT -= dt;
        if (s.bankT <= 0) { s.bankT = 8; s.tbx = U.rand(-6, 6); s.tbz = U.rand(-3, 3.5); g.sfx('spin'); }
        if (s.tbx !== undefined) { s.bx += (s.tbx - s.bx) * Math.min(1, dt * 2); s.bz += (s.tbz - s.bz) * Math.min(1, dt * 2); }
        s.pad.position.set(s.bx, 0, s.bz);
      }
      s.padRing.material.opacity = 0.45 + Math.sin(g.t * 5) * 0.25; s.padRing.scale.setScalar(1 + Math.sin(g.t * 5) * 0.03);
      for (const pm of s.pumps) { pm.push = Math.max(0, pm.push - dt * 6); pm.obj.userData.handle.position.y = -pm.push * 0.6; pm.user = null; }
      for (const p of g.players) {
        g.tickTimers(p, dt); p.pumpCd -= dt;
        p.speedMul = 1 - Math.min(0.35, p.air * 0.022);
        let atPump = null; for (const pm of s.pumps) if (Math.hypot(p.x - pm.x, p.z - pm.z) < 1.65) atPump = pm;
        if (atPump && !atPump.user) atPump.user = p;
        if (p.in.ap && p.stun <= 0) {
          if (atPump) {
            if (p.pumpCd <= 0) {
              p.pumpCd = 0.08; p.air++; atPump.push = 1; g.sfx(p.air % 2 ? 'tick' : 'blip'); p.squash = 0.18;
              g.burst(atPump.x, 2.4, atPump.z, ['#ffffff', '#bfe8ff'], 3, { speed: 2, life: 0.3, size: 0.09, gravity: -2 });
              if (p.air > p.limit) popBalloon(g, p, 'POP!');
            }
          } else if (g.dash(p, 12, 1.0)) p.squash = 0.2;
        }
        g.move(p, dt, { speed: 7.2 });
        if (s.wind) { const k = 0.35 + p.air * 0.07; p.vx += s.gust.x * k * dt * 2.2; p.vz += s.gust.z * k * dt * 2.2; }
        g.physics(p, dt); g.bound(p, BP_B, 0.3);
        g.solid(p, s.pumps.map((pm) => ({ x: pm.x, z: pm.z, r: 0.45 })));
        // bank on the launch pad
        if (p.air > 0 && Math.hypot(p.x - s.bx, p.z - s.bz) < 2.4) bank(g, p);
        p.mood = p.stun > 0 ? 'dizzy' : p.dashT > 0 ? 'angry' : p.air >= p.limit - 1 ? 'wow' : p.air > 0 ? 'grin' : 'happy';
      }
      // dash pops
      for (const p of g.players) for (const q of g.players) {
        if (p === q || p.dashT <= 0 || q.stun > 0) continue;
        if (g.dist(p, q) < 1.25) { g.knock(q, q.x - p.x, q.z - p.z, 8); q.stun = 0.5; p.dashT = 0; g.sfx('hit'); g.shake(4); if (q.air >= 2) popBalloon(g, q, 'POPPED!'); }
      }
      g.collide(0.5, 0.25);
      // balloon visuals
      for (const p of g.players) {
        const b = p.bal; const want = p.air ? 0.3 + Math.sqrt(p.air) * 0.26 : 0.16;
        b.r += (want - b.r) * Math.min(1, dt * 12);
        const risky = p.air >= p.limit - 1 && p.air > 2;
        const jit = risky ? Math.sin(g.t * 40 + p.i) * 0.05 : 0;
        b.grp.scale.setScalar(b.r * (1 + jit));
        const lean = s.wind ? s.gust.x * 0.08 : 0;
        const bx = p.x + lean * (1 + p.air * 0.05) - p.vx * 0.04, by = (p.y || 0) + 1.9 + b.r * 1.15 + Math.sin(g.t * 2 + p.i) * 0.06, bz = p.z - 0.1 - p.vz * 0.04;
        b.grp.position.set(bx, by, bz);
        b.mat.emissiveIntensity = risky ? 0.3 + Math.abs(Math.sin(g.t * 12)) * 0.5 : 0.15;
        const pos = b.line.geometry.attributes.position; pos.setXYZ(0, p.x + 0.35, (p.y || 0) + 0.8, p.z + 0.1); pos.setXYZ(1, bx, by - b.r * 1.3, bz); pos.needsUpdate = true;
      }
      for (let i = s.released.length - 1; i >= 0; i--) {
        const r = s.released[i]; r.t += dt; r.obj.position.y += dt * (3 + r.t * 3); r.obj.position.x += Math.sin(r.t * 2 + i) * dt * 0.8; r.obj.rotation.z = Math.sin(r.t * 3) * 0.2;
        if (r.t > 4) { g.remove(r.obj); s.released.splice(i, 1); }
      }
    },
    bot(g, p, dt) {
      const s = g.state;
      if (p.goal === undefined || (p.air === 0 && p._goalFor !== p.limit)) { p._goalFor = p.limit; p.goal = Math.round(U.rand(4, 8) + p.skill * 3); }
      const risky = p.air >= p.limit - 1 && p.air > 2;
      const banking = p.air >= p.goal || (risky && Math.random() < p.skill * 0.5) || (p.air > 0 && g.timeLeft < 4) || p._bank;
      if (banking) p._bank = true;
      if (p.air === 0) p._bank = false;
      // bully: dash into a big balloon nearby
      const victim = g.players.find((q) => q !== p && q.air >= 6 && g.dist(p, q) < 2.6 && q.stun <= 0);
      if (victim && (p.dashCd || 0) <= 0 && Math.random() < p.skill * 0.08) { const m = g.steer(p, victim.x, victim.z, 0.2); return { x: m.x, y: m.y, a: true }; }
      if (p._bank) return g.steer(p, s.bx, s.bz, 0.5);
      let best = null, bd = 1e9;
      for (const pm of s.pumps) {
        const d = Math.hypot(p.x - pm.x, p.z - pm.z);
        const busy = g.players.some((q) => q !== p && Math.hypot(q.x - pm.x, q.z - pm.z) < 1.6 && Math.hypot(q.x - pm.x, q.z - pm.z) < d);
        const v = d + (busy ? 8 : 0);
        if (v < bd) { bd = v; best = pm; }
      }
      const d = Math.hypot(p.x - best.x, p.z - best.z);
      if (d < 1.4) {
        p.mashT = (p.mashT || 0) - dt;
        if (p.mashT <= 0) { p.mashT = 1 / (U.lerp(4.5, 10, p.skill) * 2); p.tap = !p.tap; }
        return { x: 0, y: 0, a: !!p.tap };
      }
      // stand on the open side of the pump
      const ax = best.x - Math.sign(best.x || 0.01) * 0.95 * (Math.abs(best.x) > 3 ? 1 : 0), az = best.z - (Math.abs(best.x) > 3 ? 0 : Math.sign(best.z) * 0.95);
      return g.steer(p, ax, az, 0.5);
    },
    hudText(g, p) { return Math.round(p.score) + (p.air ? '  🎈' + p.air : ''); },
  });
  function popBalloon(g, p, txt) {
    const b = p.bal.grp.position;
    g.burst(b.x, b.y, b.z, [p.color.main, p.color.light, '#ffffff'], 30, { speed: 7, life: 0.6, size: 0.16, gravity: 6 });
    g.pop(b.x, b.y + 0.8, b.z, txt, '#ff8fa3', 32); g.sfx('boom'); g.shake(6);
    p.air = 0; p.limit = U.randi(6, 15); p.stun = Math.max(p.stun, 0.6); p.squash = 0.4; p.bal.r = 0.1;
  }
  function bank(g, p) {
    const s = g.state; const air = p.air;
    const pts = air + (air >= 10 ? 3 : 0);
    g.addScore(p, pts, { x: p.x, y: 3.6, z: p.z }); if (air >= 10) g.pop(p.x, 4.6, p.z, 'HUGE!', '#ffe27a', 30);
    g.sfx(air >= 10 ? 'win' : 'good'); g.confetti(p.x, 2.5, p.z, 20 + air * 2);
    const rel = new T.Group(); const ball = W3.mesh(W3.geo('sk-balloon', () => new T.SphereGeometry(1, 20, 16)), M(p.color.main, { rough: 0.25, flat: false })); ball.scale.y = 1.15; rel.add(ball);
    rel.scale.setScalar(p.bal.r); rel.position.copy(p.bal.grp.position); g.scene.add(rel); s.released.push({ obj: rel, t: 0 });
    p.air = 0; p.limit = U.randi(6, 15); p.bal.r = 0.1; p.banked++;
  }

  // ===================================================================== FISHING FRENZY
  // Fish jump in the lake. Walk along the shore to the splashing spot, cast, wait for the bite and HOOK it fast.
  const FISH = [
    { name: 'BOOT', pts: 0, col: '#6b4423', w: 0.12 },
    { name: 'FISH', pts: 1, col: '#7fd4ff', w: 0.5 },
    { name: 'BIG FISH', pts: 3, col: '#ff9f1c', w: 0.28 },
    { name: 'GOLDFISH', pts: 5, col: '#ffd23f', w: 0.1 },
  ];
  function fishMesh(kind) {
    const f = FISH[kind]; const grp = new T.Group();
    if (kind === 0) { const b = box(0.35, 0.5, 0.25, M(f.col)); b.position.y = 0.1; grp.add(b); const toe = box(0.35, 0.22, 0.5, M(f.col)); toe.position.set(0, -0.08, 0.2); grp.add(toe); return grp; }
    const mat = M(f.col, { emissive: kind === 3 ? '#b07d00' : '#000000', ei: 0.5, flat: false, rough: 0.3, metal: kind === 3 ? 0.5 : 0 });
    const s = kind === 2 ? 1.4 : 1;
    const body = sph(0.3, mat, 14); body.scale.set(1.5 * s, 0.9 * s, 0.6 * s); grp.add(body);
    const tail = cone(0.22 * s, 0.35 * s, 4, mat); tail.rotation.z = Math.PI / 2; tail.position.x = -0.55 * s; grp.add(tail);
    const eye = sph(0.06, M('#15122a'), 8, false); eye.position.set(0.3 * s, 0.08 * s, 0.15 * s); grp.add(eye);
    return grp;
  }
  function rollFish(g) {
    const goldBoost = g.state.goldBoost || 0;
    let r = Math.random() * (1 + goldBoost);
    for (let k = 0; k < FISH.length; k++) { const w = FISH[k].w + (k === 3 ? goldBoost : 0); if (r < w) return k; r -= w; }
    return 1;
  }
  function fishMap(name, sky, o) {
    return {
      name,
      build(g, w) {
        w.setSky(sky);
        const s = g.state; s.rx = 8.2; s.rz = 4.0; s.lcz = -0.6; s.frozen = !!o.frozen; s.window = o.window || 0.62; s.goldBoost = o.goldBoost || 0;
        if (!s.frozen) {
          w.liquid('water', 200, -0.4);
          const shape = new T.Shape(); shape.moveTo(-40, -30); shape.lineTo(40, -30); shape.lineTo(40, 30); shape.lineTo(-40, 30); shape.lineTo(-40, -30);
          const hole = new T.Path(); hole.absellipse(0, -s.lcz, s.rx, s.rz, 0, TAU, false, 0); shape.holes.push(hole);
          const tex = W3.surfaceTexture(o.ground, 1); tex.repeat.set(0.3, 0.3);
          const topM = new T.MeshStandardMaterial({ map: tex, roughness: 0.9, color: o.groundColor || '#ffffff' });
          const sideM = M(o.bank || '#8a6a4a');
          const land = new T.Mesh(new T.ExtrudeGeometry(shape, { depth: 0.8, bevelEnabled: false, curveSegments: 48 }), [topM, sideM]);
          land.rotation.x = -Math.PI / 2; land.position.y = -0.8; land.receiveShadow = true; w.scene.add(land);
          const bed = flatDisc(1, M(o.bed || '#1d5a7a'), 40); bed.scale.set(s.rx, s.rz, 1); bed.position.set(0, -1.6, s.lcz); w.scene.add(bed);
          // shore stones + reeds + lily pads
          for (let i = 0; i < 26; i++) { const a = i / 26 * TAU + U.rand(-0.1, 0.1); if (Math.sin(a) > 0.55 && Math.abs(Math.cos(a)) < 0.6) continue; const r = g.props.rock({ color: o.stone || '#8d8f9e', scale: U.rand(0.5, 0.9) }); r.position.set(Math.cos(a) * (s.rx + 0.15), -0.1, Math.sin(a) * (s.rz + 0.15) + s.lcz); w.scene.add(r); }
          for (let i = 0; i < 9; i++) { const a = U.rand(0, TAU); const lp = flatDisc(0.4, M('#3fa34d'), 12); lp.position.set(Math.cos(a) * s.rx * U.rand(0.3, 0.7), -0.33, Math.sin(a) * s.rz * U.rand(0.3, 0.7) + s.lcz); w.scene.add(lp); }
        } else {
          w.ground('snow', 160, { tile: 3 });
          const ice = flatDisc(1, new T.MeshStandardMaterial({ map: W3.surfaceTexture('ice', 3), roughness: 0.12, metalness: 0.1, color: '#cfeeff' }), 56); ice.scale.set(s.rx + 2.5, s.rz + 2.2, 1); ice.position.set(0, 0.012, s.lcz); w.scene.add(ice);
          const edge = flatRing(1, 1.03, '#9fd0ee', 0.9, 64); edge.scale.set(s.rx + 2.5, s.rz + 2.2, 1); edge.rotation.x = -Math.PI / 2; edge.position.set(0, 0.02, s.lcz); w.scene.add(edge);
        }
        o.decor(g, w);
        fixedCam(w, [0, 17, 14.5], [0, 0, 0.4]);
      },
    };
  }
  // keep players out of the open water (ellipse)
  function shorePush(g, p) {
    const s = g.state; const m = 1.0 + 0.55 / Math.min(s.rx, s.rz);
    const ex = p.x / s.rx, ez = (p.z - s.lcz) / s.rz; const f = Math.hypot(ex, ez);
    if (f < m) { const k = m / Math.max(0.01, f); p.x *= k; p.z = s.lcz + (p.z - s.lcz) * k; p.vx *= 0.3; p.vz *= 0.3; }
  }
  function onIce(g, p) { const s = g.state; return Math.hypot(p.x / (s.rx + 2.5), (p.z - s.lcz) / (s.rz + 2.2)) < 1; }
  MM.register({
    id: 'fishing-frenzy', name: 'Fishing Frenzy', emoji: '🎣', hue: 200, music: 'chill', three: true,
    tag: 'Hook it when it bites!',
    desc: 'Fish are jumping! Run along the shore to a splashing spot and cast. When the ! pops up, HOOK it fast. Big fish are worth more, goldfish are treasure... and watch out for old boots!',
    controls: 'Move · Action = CAST near a splash, then Action = HOOK on the !',
    goal: 'Most fish points wins!',
    duration: 42, rankBy: 'score',
    maps: [
      fishMap('Lazy Lake', 'day', {
        ground: 'grass', bank: '#7a5a3a', groundColor: '#bfe0a8',
        decor(g, w) {
          w.scatter(() => g.props.tree({ scale: U.rand(1.3, 2) }), 22, 15, 30);
          for (let i = 0; i < 6; i++) g.add(g.props.mushroom(), U.choice([-1, 1]) * U.rand(10, 13), 0, U.rand(-6, 6));
          for (let i = 0; i < 14; i++) { const a = U.rand(Math.PI * 1.1, Math.PI * 1.9); const reed = cyl(0.04, 0.04, U.rand(0.8, 1.4), 4, M('#4a8a3a')); reed.position.set(Math.cos(a) * (g.state.rx - 0.3), 0, Math.sin(a) * (g.state.rz - 0.3) + g.state.lcz); w.scene.add(reed); }
          const hut = g.props.house({ color: '#d9b98a', roof: '#7a4a22' }); g.add(hut, -12, 0, -9);
          w.clouds(7, 14);
        },
      }),
      fishMap('Frozen Fishing', 'snow', {
        frozen: true,
        decor(g, w) {
          w.scatter(() => g.props.pine({ snow: Math.random() < 0.6, scale: U.rand(1.3, 2) }), 30, 15, 32);
          for (const [x, z, c] of [[-12, -7, '#ff4d6d'], [12, -7, '#3fa7ff']]) { const hut = g.props.house({ color: c, roof: '#ffffff', w: 2.4, d: 2 }); g.add(hut, x, 0, z); }
          w.onUpdate((dt) => { if (Math.random() < dt * 25) w.fx.burst(U.rand(-20, 20), 12, U.rand(-20, 8), '#ffffff', 1, { speed: 0.3, life: 5, size: 0.08, gravity: 0.6, drag: 0.2, up: 0 }); });
        },
      }),
      fishMap('Moonlit Bay', 'night', {
        ground: 'sand', groundColor: '#b9a8c8', bank: '#5a4a6a', bed: '#0a2a4a', stone: '#6a6a8a', window: 0.48, goldBoost: 0.12,
        decor(g, w) {
          for (let i = 0; i < 6; i++) { const a = Math.PI * (1.0 + i / 5); const l = g.props.lamp({ color: '#ffd56b' }); l.scale.setScalar(1.3); g.add(l, Math.cos(a) * 11.5, 0, Math.sin(a) * 6.4 - 0.6); }
          w.point('#ffd08a', 1.1, 30, -6, 4, 2); w.point('#ffd08a', 1.1, 30, 6, 4, 2);
          w.scene.add(new T.AmbientLight('#8a90d0', 0.5));
          w.scatter(() => g.props.palm({ scale: U.rand(1.3, 1.8) }), 16, 15, 28);
          const moon = new T.Mesh(new T.SphereGeometry(5, 24, 16), new T.MeshBasicMaterial({ color: '#f4f1d8', fog: false })); moon.position.set(20, 28, -90); w.scene.add(moon);
          w.onUpdate((dt) => { if (Math.random() < dt * 6) w.fx.burst(U.rand(-7, 7), -0.2, U.rand(-4, 2), ['#9ff0ff', '#ffffff'], 1, { speed: 0.4, life: 1.5, size: 0.08, gravity: -0.5, up: 1 }); });
        },
      }),
    ],
    init(g) {
      const s = g.state;
      s.spots = []; s.spawnT = 0; s.flying = [];
      // spawn along the front shore
      g.players.forEach((p, k) => { const a = Math.PI * 0.5 + (k - (g.players.length - 1) / 2) * 0.45; p.x = Math.cos(a) * (s.rx + 1.6); p.z = Math.sin(a) * (s.rz + 1.6) + s.lcz; });
      if (s.frozen) g.spawnLine(5.6, -6, 6);
      for (const p of g.players) {
        p.fishing = null; p.cd = 0; p.catches = 0;
        const rod = new T.Group(); const stick = cyl(0.03, 0.05, 1.7, 6, M('#7a4a22')); stick.position.y = 0.85; rod.add(stick);
        const reel = cyl(0.09, 0.09, 0.08, 10, M('#c9ced8', { metal: 0.6 })); reel.rotation.z = Math.PI / 2; reel.position.y = 0.3; rod.add(reel);
        const tip = new T.Object3D(); tip.position.y = 1.7; rod.add(tip);
        rod.position.set(0.45, 0.45, 0.15); rod.rotation.x = 0.7; p.obj.userData.body.add(rod);
        const bob = new T.Group(); const top = sph(0.13, M('#ff3b3b', { flat: false }), 10, false); top.position.y = 0.05; bob.add(top); const bot = sph(0.12, M('#ffffff', { flat: false }), 10, false); bot.position.y = -0.06; bob.add(bot);
        bob.visible = false; g.scene.add(bob);
        const lg = new T.BufferGeometry(); lg.setAttribute('position', new T.BufferAttribute(new Float32Array(6), 3));
        const line = new T.Line(lg, new T.LineBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.8 })); line.frustumCulled = false; line.visible = false; g.scene.add(line);
        p.rig = { rod, tip, bob, line, rot: 0.7 };
      }
    },
    update(g, dt) {
      const s = g.state;
      // fish spots
      s.spawnT -= dt;
      const maxSpots = Math.max(2, g.players.length);
      if (s.spawnT <= 0 && s.spots.length < maxSpots) { s.spawnT = U.rand(0.6, 1.6); addSpot(g); }
      for (let i = s.spots.length - 1; i >= 0; i--) {
        const sp = s.spots[i]; sp.life -= dt; sp.jumpT -= dt;
        const k = (g.t * 0.8 + sp.ph) % 1;
        sp.r1.scale.setScalar(0.4 + k * 1.6); sp.r1.material.opacity = (1 - k) * 0.8 * Math.min(1, sp.life);
        const k2 = (k + 0.5) % 1; sp.r2.scale.setScalar(0.4 + k2 * 1.6); sp.r2.material.opacity = (1 - k2) * 0.8 * Math.min(1, sp.life);
        if (Math.random() < dt * 8) g.burst(sp.x + U.rand(-0.4, 0.4), sp.y, sp.z + U.rand(-0.4, 0.4), ['#ffffff', '#bfe8ff'], 1, { speed: 0.6, life: 0.5, size: 0.08, gravity: 2, up: 1 });
        if (sp.jumpT <= 0 && sp.life > 1) { sp.jumpT = U.rand(1.2, 2.2); sp.jump = 0; sp.jumper.visible = true; sp.jdir = U.choice([-1, 1]); g.burst(sp.x, sp.y + 0.1, sp.z, ['#ffffff', '#bfe8ff'], 10, { speed: 3, life: 0.5, size: 0.1 }); }
        if (sp.jump !== undefined && sp.jump < 0.7) {
          sp.jump += dt; const u = sp.jump / 0.7;
          sp.jumper.position.set(sp.x + (u - 0.5) * 1.4 * sp.jdir, sp.y + Math.sin(u * Math.PI) * 1.6, sp.z); sp.jumper.rotation.set(0, sp.jdir > 0 ? 0 : Math.PI, (0.5 - u) * 2.2);
          if (sp.jump >= 0.7) { sp.jumper.visible = false; g.burst(sp.jumper.position.x, sp.y + 0.1, sp.z, ['#ffffff', '#bfe8ff'], 8, { speed: 2.5, life: 0.4, size: 0.1 }); }
        }
        if (sp.life <= 0 || sp.fish <= 0) { for (const m of sp.meshes) g.remove(m); s.spots.splice(i, 1); sp.dead = true; }
      }
      for (const p of g.players) {
        g.tickTimers(p, dt); p.cd -= dt;
        const f = p.fishing;
        if (!f) {
          const ice = s.frozen && onIce(g, p) ? 0.6 : 0;
          g.move(p, dt, { speed: 7, ice });
          if (p.in.ap && p.cd <= 0 && p.stun <= 0) cast(g, p);
        } else {
          p.vx *= 0.8; p.vz *= 0.8; p.x += p.vx * dt; p.z += p.vz * dt;
          faceTo(p, f.bx - p.x, f.bz - p.z);
          f.t += dt;
          if (f.phase === 'fly') { if (f.t >= 0.35) { f.phase = 'wait'; f.t = 0; g.sfx('splash'); g.burst(f.bx, f.by, f.bz, ['#ffffff', '#bfe8ff'], 10, { speed: 2.5, life: 0.4, size: 0.1 }); } }
          else if (f.phase === 'wait') {
            if (f.spot && !f.spot.dead && f.t >= f.biteAt) { f.phase = 'bite'; f.t = 0; g.sfx('ding'); g.burst(f.bx, f.by, f.bz, ['#ffffff', '#bfe8ff'], 14, { speed: 3, life: 0.4, size: 0.1 }); p.react = g.reaction(); }
            else if (f.t > (f.spot ? 4 : 1.6)) { endFish(g, p, f.spot ? 'GOT AWAY' : 'NOTHING...', '#bfe8ff'); }
            else if (p.in.ap) endFish(g, p, 'TOO SOON!', '#ff8fa3');
          } else if (f.phase === 'bite') {
            if (p.in.ap) catchFish(g, p);
            else if (f.t > s.window) endFish(g, p, 'GOT AWAY!', '#ff8fa3');
          }
        }
        g.physics(p, dt);
        g.bound(p, { x0: -13, x1: 13, z0: -7.4, z1: 7.2 }, 0.3);
        if (!s.frozen) shorePush(g, p);
        else g.solid(p, s.spots.map((sp) => ({ x: sp.x, z: sp.z, r: 0.8 })));
        p.mood = p.stun > 0 ? 'sad' : p.fishing && p.fishing.phase === 'bite' ? 'wow' : p.fishing ? 'happy' : p.mood === 'grin' && p.cd > 0 ? 'grin' : 'happy';
        // rig visuals
        const R = p.rig; const fs = p.fishing;
        const want = fs ? (fs.phase === 'bite' ? 0.2 + Math.sin(g.t * 30) * 0.1 : 0.45) : 0.7;
        R.rot += (want - R.rot) * Math.min(1, dt * 10); R.rod.rotation.x = R.rot;
        if (fs) {
          const tp = R.tip.getWorldPosition(new T.Vector3());
          let bx = fs.bx, by = fs.by, bz = fs.bz;
          if (fs.phase === 'fly') { const u = Math.min(1, fs.t / 0.35); bx = U.lerp(tp.x, fs.bx, u); bz = U.lerp(tp.z, fs.bz, u); by = U.lerp(tp.y, fs.by, u) + Math.sin(u * Math.PI) * 1.5; }
          else if (fs.phase === 'bite') by = fs.by - 0.12 + Math.sin(g.t * 30) * 0.08;
          else by = fs.by + Math.sin(g.t * 3) * 0.04;
          R.bob.visible = true; R.bob.position.set(bx, by, bz);
          R.line.visible = true; const pos = R.line.geometry.attributes.position; pos.setXYZ(0, tp.x, tp.y, tp.z); pos.setXYZ(1, bx, by + 0.1, bz); pos.needsUpdate = true;
        } else { R.bob.visible = false; R.line.visible = false; }
      }
      g.collide(0.5, 0.2);
      // caught fish flying to their catcher
      for (let i = s.flying.length - 1; i >= 0; i--) {
        const fl = s.flying[i]; fl.t += dt; const u = Math.min(1, fl.t / 0.55);
        const p = fl.p; fl.obj.position.set(U.lerp(fl.x0, p.x, u), U.lerp(fl.y0, 2.6, u) + Math.sin(u * Math.PI) * 2.2, U.lerp(fl.z0, p.z, u)); fl.obj.rotation.z += dt * 12;
        if (u >= 1) {
          const F = FISH[fl.kind];
          if (F.pts) { g.addScore(p, F.pts, { x: p.x, y: 3.2, z: p.z }); g.burst(p.x, 2.6, p.z, [F.col, '#ffffff', '#bfe8ff'], 18 + F.pts * 4, { speed: 5, life: 0.6, size: 0.13 }); g.sfx(fl.kind === 3 ? 'win' : 'coin'); if (fl.kind === 3) g.confetti(p.x, 2.5, p.z, 40); }
          else { g.sfx('bad'); p.mood = 'sad'; }
          g.pop(p.x, 4.1, p.z, F.name + (fl.kind === 3 ? '!!' : '!'), F.pts ? F.col : '#c9a070', fl.kind === 3 ? 34 : 26);
          g.remove(fl.obj); s.flying.splice(i, 1);
        }
      }
    },
    bot(g, p, dt) {
      const s = g.state;
      const f = p.fishing;
      if (f) {
        if (f.phase === 'bite') { p.react -= dt; return { x: 0, y: 0, a: p.react <= 0 }; }
        return { x: 0, y: 0, a: false };
      }
      let best = null, bv = -1e9;
      for (const sp of s.spots) {
        const d = Math.hypot(p.x - sp.x, p.z - sp.z);
        const rivals = g.players.filter((q) => q !== p && (q.fishing ? q.fishing.spot === sp : q.botSpot === sp)).length;
        const v = -d - rivals * 4 * p.skill + Math.min(sp.life, 4) + sp.fish;
        if (v > bv) { bv = v; best = sp; }
      }
      p.botSpot = best;
      if (!best) return wander(g, p, s.frozen ? { x0: -8, x1: 8, z0: -3, z1: 4 } : { x0: -10, x1: 10, z0: 4, z1: 6.5 }, 2);
      const d = Math.hypot(p.x - best.x, p.z - best.z);
      if (d < 3.1 && p.cd <= 0) return { x: 0, y: 0, a: Math.random() < 0.5 };
      let tx, tz;
      if (s.frozen) { const n = U.norm(p.x - best.x, p.z - best.z); tx = best.x + n.x * 1.6; tz = best.z + n.y * 1.6; }
      else if (d < 4.5) { tx = best.x; tz = best.z; }
      else {
        // walk round the shore (never straight across the water)
        const at = Math.atan2((best.z - s.lcz) / s.rz, best.x / s.rx), ab = Math.atan2((p.z - s.lcz) / s.rz, p.x / s.rx);
        let da = at - ab; while (da > Math.PI) da -= TAU; while (da < -Math.PI) da += TAU;
        const a = ab + U.clamp(da, -0.6, 0.6);
        tx = Math.cos(a) * (s.rx + 1.3); tz = Math.sin(a) * (s.rz + 1.3) + s.lcz;
      }
      return g.steer(p, tx, tz, 0.4);
    },
    hudText(g, p) { return Math.round(p.score) + '  🐟' + p.catches; },
    draw(g, c) {
      for (const p of g.players) {
        const f = p.fishing; if (!f) continue;
        if (f.phase === 'bite') label(g, c, p.x, 3.3, p.z, '!', { size: 64 + Math.sin(g.t * 30) * 6, color: '#ff4d4d' });
        else if (f.phase === 'wait') label(g, c, p.x, 3.0, p.z, '...', { size: 30, color: '#ffffff' });
      }
    },
  });
  function addSpot(g) {
    const s = g.state;
    let x, z, y, tries = 0;
    do {
      if (s.frozen) { const a = U.rand(0, TAU), r = Math.sqrt(U.rand(0.05, 0.85)); x = Math.cos(a) * s.rx * r; z = Math.sin(a) * s.rz * r + s.lcz; }
      else { const a = U.rand(0, TAU); x = Math.cos(a) * s.rx * 0.8; z = Math.sin(a) * s.rz * 0.66 + s.lcz; }
      tries++;
    } while (tries < 20 && (s.spots.some((sp) => Math.hypot(sp.x - x, sp.z - z) < 4) || (s.frozen && g.players.some((p) => Math.hypot(p.x - x, p.z - z) < 1.5))));
    y = s.frozen ? 0.03 : -0.32;
    const meshes = [];
    if (s.frozen) {
      const hole = flatDisc(0.85, M('#1d5a8a', { emissive: '#0a3050', ei: 0.4 }), 24); hole.position.set(x, 0.02, z); g.scene.add(hole); meshes.push(hole);
      const rim = flatRing(0.85, 1.05, '#ffffff', 0.95, 24); rim.position.set(x, 0.025, z); g.scene.add(rim); meshes.push(rim);
      g.burst(x, 0.3, z, ['#ffffff', '#cfeeff'], 16, { speed: 4, life: 0.6, size: 0.14 }); g.sfx('hit');
    }
    const r1 = flatRing(0.55, 0.7, '#ffffff', 0.8); r1.position.set(x, y + 0.03, z); g.scene.add(r1); meshes.push(r1);
    const r2 = flatRing(0.55, 0.7, '#ffffff', 0.8); r2.position.set(x, y + 0.03, z); g.scene.add(r2); meshes.push(r2);
    const jumper = fishMesh(s.goldBoost && Math.random() < 0.3 ? 3 : U.choice([1, 1, 2])); jumper.visible = false; g.scene.add(jumper); meshes.push(jumper);
    s.spots.push({ x, z, y, life: U.rand(9, 13), fish: g.players.length >= 3 ? 2 : U.randi(1, 2), r1, r2, jumper, meshes, ph: Math.random(), jumpT: U.rand(0.2, 1) });
  }
  function cast(g, p) {
    const s = g.state;
    let best = null, bd = 3.4;
    for (const sp of s.spots) { const d = Math.hypot(p.x - sp.x, p.z - sp.z); if (d < bd) { bd = d; best = sp; } }
    let bx, bz, by;
    if (best) { bx = best.x + U.rand(-0.3, 0.3); bz = best.z + U.rand(-0.3, 0.3); by = best.y + 0.05; }
    else {
      const d = aimDir(p); bx = p.x + d.x * 2.5; bz = p.z + d.y * 2.5;
      by = s.frozen ? 0.1 : (Math.hypot(bx / s.rx, (bz - s.lcz) / s.rz) < 1 ? -0.27 : 0.1);
    }
    p.fishing = { spot: best, phase: 'fly', t: 0, bx, by, bz, biteAt: U.rand(0.7, 2.2) };
    g.sfx('whoosh'); p.cd = 0.3;
  }
  function endFish(g, p, txt, col) { g.pop(p.x, 2.8, p.z, txt, col, 24); if (txt !== 'NOTHING...') g.sfx('bad'); p.fishing = null; p.cd = 0.45; }
  function catchFish(g, p) {
    const s = g.state; const f = p.fishing; const sp = f.spot;
    p.fishing = null; p.cd = 0.5;
    if (!sp || sp.dead || sp.fish <= 0) { g.pop(p.x, 2.8, p.z, 'GOT AWAY!', '#ff8fa3', 24); return; }
    sp.fish--; p.catches++;
    const kind = rollFish(g);
    const obj = fishMesh(kind); obj.position.set(f.bx, f.by, f.bz); g.scene.add(obj);
    s.flying.push({ obj, kind, p, t: 0, x0: f.bx, y0: f.by, z0: f.bz });
    g.burst(f.bx, f.by + 0.1, f.bz, ['#ffffff', '#bfe8ff'], 18, { speed: 4, life: 0.5, size: 0.12 }); g.sfx('splash'); p.mood = 'grin'; p.squash = 0.3;
  }

  // ===================================================================== TARGET RANGE (Target Blaster)
  // Targets pop up all over the gallery. Run around and blast them: ducks 2, golden stars 5, bombs -3!
  const TR_B = { x0: -12, x1: 12, z0: -6.4, z1: 6.6 };
  const TR_PTS = { board: 1, duck: 2, star: 5, bomb: -3 };
  let bullCache = null;
  function bullTex() {
    if (!bullCache) { bullCache = bullTexMake(); bullCache.material.userData.shared = true; bullCache.geometry.userData.shared = true; if (bullCache.material.map) bullCache.material.map.userData = { shared: true }; }
    return new T.Mesh(bullCache.geometry, bullCache.material);
  }
  function bullTexMake() {
    return canvasMesh(256, 256, 1.3, 1.3, (c, s) => { const r = s / 2; ['#ff3b3b', '#ffffff', '#ff3b3b', '#ffffff', '#ff3b3b'].forEach((col, i) => { c.fillStyle = col; c.beginPath(); c.arc(r, r, r - 2 - i * 25, 0, TAU); c.fill(); }); }, { circle: true, ei: 0.25 });
  }
  const TR_SKINS = {
    carnival(kind) {
      const grp = new T.Group();
      if (kind === 'board') { const post = cyl(0.06, 0.06, 1.1, 6, M('#8a5a2b')); post.position.y = 0.55; grp.add(post); const b = bullTex(); b.position.y = 1.35; grp.add(b); const back = cyl(0.68, 0.68, 0.08, 24, M('#7a4a22')); back.rotation.x = Math.PI / 2; back.position.set(0, 1.35, -0.06); grp.add(back); }
      else if (kind === 'duck') { const post = cyl(0.05, 0.05, 0.7, 6, M('#8a5a2b')); post.position.y = 0.35; grp.add(post); const body = sph(0.45, M('#ffd23f', { flat: false }), 14); body.scale.set(1.3, 0.85, 0.9); body.position.y = 0.95; grp.add(body); const head = sph(0.28, M('#ffd23f', { flat: false }), 12); head.position.set(0.4, 1.45, 0); grp.add(head); const beak = cone(0.12, 0.3, 8, M('#ff8c1a')); beak.rotation.z = -Math.PI / 2; beak.position.set(0.72, 1.42, 0); grp.add(beak); for (const sz of [-1, 1]) { const e = sph(0.05, M('#15122a'), 6, false); e.position.set(0.55, 1.55, sz * 0.18); grp.add(e); } }
      else if (kind === 'star') { const st = g3star('#ffd23f'); st.position.y = 1.5; grp.add(st); }
      else { const b = MM.W3.props.bomb(); b.scale.setScalar(1.7); grp.add(b); }
      return grp;
    },
    space(kind) {
      const grp = new T.Group();
      if (kind === 'board') { const disc = cyl(0.7, 0.8, 0.25, 20, M('#9aa3b5', { metal: 0.6, rough: 0.3 })); disc.position.y = 1.1; grp.add(disc); const dome = sph(0.38, M('#7dff6a', { emissive: '#2a8a1a', ei: 0.6, flat: false }), 14); dome.position.y = 1.3; grp.add(dome); const beam = cyl(0.3, 0.6, 1.0, 12, new T.MeshBasicMaterial({ color: '#7dff6a', transparent: true, opacity: 0.25 }), false); beam.position.y = 0.5; grp.add(beam); }
      else if (kind === 'duck') { const saucer = cyl(0.3, 0.9, 0.3, 20, M('#c77dff', { metal: 0.5, rough: 0.3, emissive: '#3a0a6a', ei: 0.5 })); saucer.position.y = 1.3; grp.add(saucer); const dome = sph(0.35, M('#bfe8ff', { flat: false, rough: 0.1 }), 14); dome.position.y = 1.5; grp.add(dome); for (let i = 0; i < 6; i++) { const l = sph(0.07, M('#ffe14d', { emissive: '#ffe14d', ei: 1 }), 6, false); const a = i / 6 * TAU; l.position.set(Math.cos(a) * 0.7, 1.22, Math.sin(a) * 0.7); grp.add(l); } }
      else if (kind === 'star') { const st = g3star('#ffd23f'); st.position.y = 1.5; grp.add(st); }
      else { const m = sph(0.45, M('#ff3b3b', { emissive: '#7a0000', ei: 0.5, flat: false }), 14); m.position.y = 0.9; grp.add(m); for (let i = 0; i < 8; i++) { const sp = cone(0.08, 0.35, 6, M('#3a3f4a', { metal: 0.6 })); const a = i / 8 * TAU; sp.position.set(Math.cos(a) * 0.5, 0.9 + (i % 2 ? 0.2 : -0.2), Math.sin(a) * 0.5); sp.lookAt(Math.cos(a) * 3, 0.9, Math.sin(a) * 3); sp.rotateX(Math.PI / 2); grp.add(sp); } }
      return grp;
    },
    haunted(kind) {
      const grp = new T.Group();
      if (kind === 'board') { const pk = sph(0.55, M('#ff8c1a', { emissive: '#6a2a00', ei: 0.3 }), 12); pk.scale.set(1.2, 0.9, 1.2); pk.position.y = 0.5; grp.add(pk); const st = cyl(0.06, 0.08, 0.25, 6, M('#3f7a2a')); st.position.y = 1.05; grp.add(st); for (const sx of [-1, 1]) { const e = cone(0.1, 0.15, 3, M('#ffe14d', { emissive: '#ffb000', ei: 1.2 }), false); e.rotation.x = Math.PI / 2; e.position.set(sx * 0.2, 0.62, 0.58); grp.add(e); } }
      else if (kind === 'duck') { const m = new T.MeshStandardMaterial({ color: '#e8f4ff', emissive: '#9fd8ff', emissiveIntensity: 0.5, transparent: true, opacity: 0.85 }); const b = W3.mesh(W3.geo('sk-ghost', () => new T.SphereGeometry(0.55, 14, 10, 0, TAU, 0, Math.PI * 0.6)), m); b.position.y = 1.4; grp.add(b); const skirt = W3.mesh(W3.geo('sk-ghostskirt', () => new T.CylinderGeometry(0.47, 0.6, 0.6, 14, 1, true)), m); skirt.position.y = 1.0; grp.add(skirt); for (const sx of [-1, 1]) { const e = sph(0.08, M('#1a1a40'), 6, false); e.position.set(sx * 0.17, 1.55, 0.46); grp.add(e); } grp.userData.ghostMat = m; }
      else if (kind === 'star') { const st = g3star('#ffd23f'); st.position.y = 1.5; grp.add(st); }
      else { const b = MM.W3.props.bomb(); b.scale.setScalar(1.7); grp.add(b); const sk = sph(0.12, M('#ffffff'), 8, false); sk.position.set(0, 0.62, 0.55); grp.add(sk); }
      return grp;
    },
  };
  function g3star(color) { const st = MM.W3.props.star(color); st.scale.setScalar(1.5); st.name = 'sk-spin'; return st; }
  function trMap(name, sky, ground, skin, o) {
    return {
      name,
      build(g, w) {
        w.setSky(sky);
        const gr = w.ground(ground, 160, { tile: 3 }); if (o.groundColor) gr.material.color.set(o.groundColor);
        const s = g.state; s.skin = skin; s.cover = o.cover || []; s.fade = !!o.fade;
        for (const cv of s.cover) { const m = o.coverMesh(g); g.add(m, cv.x, 0, cv.z); }
        o.decor(g, w);
        fixedCam(w, [0, 17, 15], [0, 0, 0.6]);
      },
    };
  }
  function blaster(p) {
    const grp = new T.Group();
    const body = box(0.16, 0.18, 0.42, M(p.color.dark)); grp.add(body);
    const barrel = cyl(0.06, 0.06, 0.3, 8, M('#c9ced8', { metal: 0.7, rough: 0.3 })); barrel.rotation.x = Math.PI / 2; barrel.position.z = 0.32; grp.add(barrel);
    const tip = sph(0.07, M(p.color.light, { emissive: p.color.main, ei: 0.9, flat: false }), 8, false); tip.position.z = 0.48; grp.add(tip);
    grp.position.set(0.5, 0.5, 0.3); p.obj.userData.body.add(grp);
    return grp;
  }
  MM.register({
    id: 'target-range', name: 'Target Blaster', emoji: '🎯', hue: 0, music: 'action', three: true,
    tag: 'Run, aim, blast!',
    desc: 'Targets pop up all over the place. Run around and blast them with your foam blaster before anyone else. Ducks are worth 2, golden stars 5... but hit a bomb and lose 3! Blasting another player stuns them.',
    controls: 'Move (aim with the stick) · Action = BLAST',
    goal: 'Most points when time runs out wins!',
    duration: 38, rankBy: 'score',
    maps: [
      trMap('Carnival Gallery', 'sunset', 'wood', 'carnival', {
        groundColor: '#d9b896',
        decor(g, w) {
          // striped tent walls round the back
          const stripes = canvasMesh(512, 128, 30, 4, (c, pw, ph) => { for (let i = 0; i < 16; i++) { c.fillStyle = i % 2 ? '#ffffff' : '#e63946'; c.fillRect(i * pw / 16, 0, pw / 16, ph); } }, { ei: 0.2 });
          stripes.position.set(0, 2, -8.3); w.scene.add(stripes);
          const roofb = g.props.bunting(30, ['#ffcf33', '#3fa7ff', '#ff4d6d']); roofb.position.set(0, 4.3, -8.1); w.scene.add(roofb);
          const sg = sign('TARGET BLASTER', 8, 1.4, '#3a1450', '#ffe27a'); sg.position.set(0, 4.9, -8.2); w.scene.add(sg);
          for (const x of [-13, 13]) { const p2 = g.props.pillar(4.5, '#ffcf33'); g.add(p2, x, 0, -8.2); }
          for (const sx of [-1, 1]) { const b = g.props.bleachers(14, 2); b.rotation.y = sx * Math.PI / 2; b.position.set(sx * 15, 0, 0); w.scene.add(b); }
          w.scatter(() => g.props.balloon(), 10, 18, 26);
        },
      }),
      trMap('Asteroid Outpost', 'space', 'metal', 'space', {
        cover: [{ x: -5.5, z: -1.5, r: 0.9 }, { x: 5.5, z: -1.5, r: 0.9 }, { x: 0, z: 2.8, r: 0.9 }],
        coverMesh(g) { const grp = new T.Group(); const r = g.props.rock({ color: '#8a85a8', scale: 2.1 }); grp.add(r); return grp; },
        decor(g, w) {
          const planet = new T.Mesh(new T.SphereGeometry(16, 32, 24), M('#4cc9f0', { flat: false, emissive: '#0a3a6a', ei: 0.6 })); planet.position.set(-30, 18, -95); w.scene.add(planet);
          w.scatter(() => g.props.rock({ color: '#6a6588', scale: U.rand(2, 4.5) }), 22, 15, 34);
          for (let i = 0; i < 7; i++) { const l = g.props.lamp({ color: '#9ff0ff' }); g.add(l, -12 + i * 4, 0, -7.8); }
          const ant = new T.Group(); const pole = cyl(0.12, 0.2, 6, 8, M('#c9ced8', { metal: 0.6 })); pole.position.y = 3; ant.add(pole); const dish = W3.mesh(new T.SphereGeometry(1.4, 16, 8, 0, TAU, 0, Math.PI / 3), M('#e6ecf5', { metal: 0.4 })); dish.rotation.x = Math.PI * 0.7; dish.position.y = 6; ant.add(dish); ant.position.set(13.5, 0, -9); w.scene.add(ant);
          w.scene.add(new T.AmbientLight('#9a90ff', 0.25));
        },
      }),
      trMap('Haunted Pumpkin Patch', 'night', 'dirt', 'haunted', {
        fade: true, groundColor: '#8a7a6a',
        cover: [{ x: -6, z: -2.2, r: 0.6 }, { x: 6, z: -2.2, r: 0.6 }, { x: -3, z: 3.2, r: 0.6 }, { x: 3.4, z: 3.4, r: 0.6 }],
        coverMesh(g) { const grp = new T.Group(); const st = box(1.1, 1.4, 0.35, M('#8d8f9e')); st.position.y = 0.7; grp.add(st); const top = cyl(0.55, 0.55, 0.35, 16, M('#8d8f9e')); top.rotation.x = Math.PI / 2; top.position.y = 1.4; grp.add(top); return grp; },
        decor(g, w) {
          for (let i = 0; i < 14; i++) g.add(g.props.fence(2.2, { color: '#5a4a3a' }), -14 + i * 2.2, 0, -8);
          w.scatter(() => g.props.tree({ color: '#3a2a3a', scale: U.rand(1.4, 2.2) }), 18, 15, 30);
          const house = g.props.house({ color: '#5a4a6a', roof: '#2a1a3a', w: 4, h: 3 }); g.add(house, 11, 0, -11);
          for (const [x, z] of [[-12, -7], [12, -7], [-12, 6], [12, 6]]) { const t = g.props.torch(); t.scale.setScalar(1.7); g.add(t, x, 0, z); }
          w.point('#ffa040', 1.3, 30, -7, 4, 0); w.point('#9fb4ff', 1.0, 30, 7, 5, 0);
          w.scene.add(new T.AmbientLight('#8a90d0', 0.55));
          const moon = new T.Mesh(new T.SphereGeometry(5, 24, 16), new T.MeshBasicMaterial({ color: '#f4f1d8', fog: false })); moon.position.set(-22, 30, -90); w.scene.add(moon);
        },
      }),
    ],
    init(g) {
      const s = g.state;
      s.targets = []; s.spawnT = 0;
      g.spawnLine(4.5, -6, 6);
      for (let i = 0; i < 5; i++) spawnTarget(g);
      s.shots = [];
      for (let i = 0; i < 16; i++) { const m = new T.Mesh(W3.geo('sk-shot', () => new T.SphereGeometry(0.16, 10, 8)), new T.MeshBasicMaterial({ color: '#ffffff' })); m.scale.z = 2.2; m.visible = false; g.scene.add(m); s.shots.push({ m, life: 0 }); }
      
      for (const p of g.players) { p.cd = 0; p.gun = blaster(p); p.hits = 0; }
    },
    update(g, dt) {
      const s = g.state;
      s.spawnT -= dt;
      const want = 4 + g.players.length;
      if (s.spawnT <= 0 && s.targets.length < want) { s.spawnT = U.rand(0.12, 0.35); spawnTarget(g); }
      for (let i = s.targets.length - 1; i >= 0; i--) {
        const t = s.targets[i];
        t.life -= dt; t.age += dt;
        const k = t.life < 0.3 ? Math.max(0, t.life / 0.3) : Math.min(1, t.age / 0.25);
        t.obj.scale.setScalar(Math.max(0.001, U.easeOutBack ? (t.life < 0.3 ? k : U.easeOutBack(k)) : k));
        if (t.vx || t.vz) {
          t.x += t.vx * dt; t.z += t.vz * dt;
          if (t.x < TR_B.x0 + 1 || t.x > TR_B.x1 - 1) t.vx *= -1;
          if (t.z < TR_B.z0 + 1 || t.z > TR_B.z1 - 1) t.vz *= -1;
          t.obj.position.x = t.x; t.obj.position.z = t.z;
          if (t.kind === 'duck') t.obj.rotation.y = t.vx > 0 ? 0 : Math.PI;
        }
        if (t.kind === 'star') { t.obj.rotation.y += dt * 3; t.obj.position.y = Math.sin(g.t * 3 + i) * 0.2; }
        if (t.kind === 'duck' && s.fade) { t.solid = Math.sin(t.age * 2.2) > -0.3; const gm = t.obj.userData.ghostMat; if (gm) gm.opacity = t.solid ? 0.85 : 0.18; }
        if (t.life <= 0) { g.remove(t.obj); s.targets.splice(i, 1); }
      }
      for (const p of g.players) {
        g.tickTimers(p, dt); p.cd -= dt;
        g.move(p, dt, { speed: 7.2 });
        g.physics(p, dt); g.bound(p, TR_B, 0.3);
        g.solid(p, s.cover);
        g.solid(p, s.targets.filter((t) => t.age > 0.2 && t.kind !== 'star').map((t) => ({ x: t.x, z: t.z, r: 0.35 })));
        if (p.in.ap && p.cd <= 0 && p.stun <= 0) fireShot(g, p);
        p.gun.position.z = 0.3 - Math.max(0, p.cd - 0.15) * 1.2;
        p.mood = p.stun > 0 ? 'dizzy' : p.cd > 0.1 ? 'angry' : 'happy';
      }
      g.collide(0.5, 0.25);
      // shots
      for (const sh of s.shots) {
        if (sh.life <= 0) continue;
        sh.life -= dt;
        const steps = 3;
        for (let k = 0; k < steps && sh.life > 0; k++) {
          sh.x += sh.vx * dt / steps; sh.z += sh.vz * dt / steps;
          if (s.cover.some((c) => Math.hypot(sh.x - c.x, sh.z - c.z) < c.r + 0.15)) { sh.life = 0; g.burst(sh.x, 0.9, sh.z, ['#ffffff', '#c9ced8'], 6, { speed: 2.5, life: 0.3, size: 0.1 }); break; }
          let hitT = null;
          for (const t of s.targets) if (t.age > 0.15 && t.life > 0.3 && t.solid !== false && Math.hypot(sh.x - t.x, sh.z - t.z) < (t.kind === 'star' ? 0.65 : 0.75)) { hitT = t; break; }
          if (hitT) { hitTarget(g, sh.owner, hitT); sh.life = 0; break; }
          for (const q of g.players) if (q !== sh.owner && q.stun <= 0 && Math.hypot(sh.x - q.x, sh.z - q.z) < 0.6) { q.stun = 0.45; g.knock(q, sh.vx, sh.vz, 6); g.sfx('hit'); g.burst(q.x, 1, q.z, [sh.owner.color.light, '#ffffff'], 10, { speed: 3.5, life: 0.35, size: 0.12 }); g.pop(q.x, 2.4, q.z, 'BONK!', sh.owner.color.light, 22); sh.life = 0; break; }
        }
        if (sh.x < -15 || sh.x > 15 || sh.z < -10 || sh.z > 10) sh.life = 0;
        sh.m.visible = sh.life > 0; sh.m.position.set(sh.x, 0.95, sh.z);
      }
    },
    bot(g, p) {
      const s = g.state;
      let best = null, bv = -1e9;
      for (const t of s.targets) {
        if (t.kind === 'bomb' || t.life < 0.5 || t.age < 0.1 || t.solid === false) continue;
        const d = Math.hypot(t.x - p.x, t.z - p.z);
        const v = TR_PTS[t.kind] * 3 - d * U.lerp(0.9, 0.5, p.skill) + (t === p.lastT ? 1.5 : 0);
        if (v > bv) { bv = v; best = t; }
      }
      p.lastT = best;
      if (!best) return wander(g, p, { x0: -8, x1: 8, z0: -3, z1: 4 }, 2);
      const d = Math.hypot(best.x - p.x, best.z - p.z);
      if (d > 7.5 - p.skill * 2 || (d > 3 && blocked(g, p, best))) return g.steer(p, best.x, best.z, 0.5);
      const lead = d / 26;
      const a = Math.atan2(best.z + best.vz * lead - p.z, best.x + best.vx * lead - p.x) + Math.sin(g.t * 2.3 + p.i * 3) * (1 - p.skill) * 0.55;
      const fire = p.cd <= 0 && Math.random() < 0.08 + p.skill * 0.15;
      return { x: Math.cos(a) * 0.35, y: Math.sin(a) * 0.35, a: fire };
    },
    hudText(g, p) { return Math.round(p.score) + '  🎯' + p.hits; },
  });
  function blocked(g, p, t) {
    const s = g.state; const dx = t.x - p.x, dz = t.z - p.z, L = Math.hypot(dx, dz);
    for (const c of s.cover) { const rx = c.x - p.x, rz = c.z - p.z; const al = (rx * dx + rz * dz) / L; if (al > 0 && al < L && Math.abs(rx * dz - rz * dx) / L < c.r + 0.3) return true; }
    for (const b of s.targets) if (b.kind === 'bomb') { const rx = b.x - p.x, rz = b.z - p.z; const al = (rx * dx + rz * dz) / L; if (al > 0 && al < L && Math.abs(rx * dz - rz * dx) / L < 0.8) return true; }
    return false;
  }
  function spawnTarget(g) {
    const s = g.state;
    const r = Math.random();
    const kind = r < 0.06 ? 'star' : r < 0.22 ? 'bomb' : r < 0.48 ? 'duck' : 'board';
    let x, z, tries = 0;
    do { x = U.rand(TR_B.x0 + 1.2, TR_B.x1 - 1.2); z = U.rand(TR_B.z0 + 0.8, TR_B.z1 - 1.5); tries++; }
    while (tries < 25 && (g.players.some((p) => Math.hypot(p.x - x, p.z - z) < 3) || s.targets.some((t) => Math.hypot(t.x - x, t.z - z) < 2.2) || s.cover.some((c) => Math.hypot(c.x - x, c.z - z) < c.r + 1)));
    const obj = TR_SKINS[s.skin](kind); obj.position.set(x, 0, z); obj.scale.setScalar(0.001); g.scene.add(obj);
    const mv = kind === 'duck' ? U.rand(1.6, 3) : kind === 'star' ? 3.5 : 0;
    const a = U.rand(0, TAU);
    const vx = kind === 'duck' && s.skin === 'carnival' ? U.choice([-1, 1]) * mv : Math.cos(a) * mv, vz = kind === 'duck' && s.skin === 'carnival' ? 0 : Math.sin(a) * mv * 0.7;
    s.targets.push({ obj, kind, x, z, vx, vz, life: kind === 'star' ? 4 : U.rand(4, 6.5), age: 0, solid: true });
    g.burst(x, 0.3, z, ['#ffffff', '#ffe27a'], 8, { speed: 3, life: 0.4, size: 0.1 });
  }
  function fireShot(g, p) {
    const s = g.state;
    let d = aimDir(p);
    // gentle aim assist
    let best = null, ba = 0.26;
    for (const t of s.targets) {
      if (t.age < 0.15 || t.life < 0.3) continue;
      const dx = t.x - p.x, dz = t.z - p.z, L = Math.hypot(dx, dz); if (L > 13) continue;
      const a = Math.abs(Math.atan2(d.x * dz - d.y * dx, d.x * dx + d.y * dz)); if (a < ba) { ba = a; best = t; }
    }
    if (best) d = U.norm(best.x - p.x, best.z - p.z);
    faceTo(p, d.x, d.y);
    const sh = s.shots.find((q) => q.life <= 0) || s.shots[0];
    sh.life = 0.55; sh.owner = p; sh.x = p.x + d.x * 0.7; sh.z = p.z + d.y * 0.7; sh.vx = d.x * 26; sh.vz = d.y * 26;
    sh.m.material.color.set(p.color.light); sh.m.rotation.y = Math.atan2(d.x, d.y);
    p.cd = 0.28; p.squash = 0.12; g.sfx('shoot');
    g.burst(sh.x, 0.95, sh.z, [p.color.light, '#ffffff'], 5, { speed: 2.5, life: 0.2, size: 0.1, gravity: 0 });
  }
  function hitTarget(g, p, t) {
    const s = g.state; const pts = TR_PTS[t.kind];
    t.life = Math.min(t.life, 0.3); t.solid = false;
    if (t.kind === 'bomb') {
      g.addScore(p, pts, { x: t.x, y: 2.4, z: t.z }); g.sfx('boom'); g.shake(10);
      g.burst(t.x, 0.8, t.z, ['#ff9f1c', '#ffe27a', '#ff3b3b', '#555a66'], 40, { speed: 8, life: 0.8, size: 0.2 });
      for (const q of g.players) { const d = Math.hypot(q.x - t.x, q.z - t.z); if (d < 2.6) { g.knock(q, q.x - t.x, q.z - t.z, 10); q.stun = 0.6; } }
    } else {
      p.hits++;
      g.addScore(p, pts, { x: t.x, y: 2.4, z: t.z });
      g.sfx(t.kind === 'star' ? 'win' : t.kind === 'duck' ? 'good' : 'coin');
      g.burst(t.x, 1.2, t.z, t.kind === 'star' ? ['#ffd23f', '#ffffff', '#ffe27a'] : ['#ffffff', '#ffe27a', p.color.light], t.kind === 'star' ? 40 : 18, { speed: 5, life: 0.6, size: 0.14 });
      if (t.kind === 'star') g.confetti(t.x, 1.5, t.z, 30);
    }
  }

  // ===================================================================== HAMMER STRENGTH
  // Strongman towers all over the fair. Run to a free tower, watch the needle and SWING when it hits MAX.
  // You can't use the same tower twice in a row, and the golden tower scores double!
  const HS_H = 5.2;
  function towerBoard() {
    return canvasMesh(128, 640, 1.0, HS_H, (c, w, h) => {
      const gr = c.createLinearGradient(0, h, 0, 0); gr.addColorStop(0, '#4ee07a'); gr.addColorStop(0.45, '#ffe14d'); gr.addColorStop(0.8, '#ff9f1c'); gr.addColorStop(1, '#ff3b3b');
      c.fillStyle = gr; c.fillRect(0, 0, w, h);
      c.fillStyle = 'rgba(255,255,255,0.25)'; c.fillRect(w * 0.42, 0, w * 0.16, h);
      for (let i = 1; i < 10; i++) { c.fillStyle = 'rgba(30,20,40,0.5)'; c.fillRect(0, h - i * h / 10, w * (i % 5 ? 0.25 : 0.4), 4); }
      c.save(); c.translate(w * 0.72, h * 0.5); c.rotate(-Math.PI / 2);
      [['WEAK', -0.38], ['OK', -0.12], ['STRONG', 0.14], ['HERO!', 0.38]].forEach(([t, y]) => { c.font = '900 30px system-ui, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineWidth = 6; c.strokeStyle = '#2a1408'; c.strokeText(t, y * h, 0); c.fillStyle = '#ffffff'; c.fillText(t, y * h, 0); });
      c.restore();
      c.strokeStyle = '#2a1408'; c.lineWidth = 8; c.strokeRect(4, 4, w - 8, h - 8);
    }, { ei: 0.3 });
  }
  function dialFace() {
    return canvasMesh(256, 256, 1.4, 1.4, (c, s) => {
      const r = s / 2;
      c.fillStyle = '#1b1640'; c.beginPath(); c.arc(r, r, r - 2, 0, TAU); c.fill();
      const segs = [['#ff3b3b', 0.0], ['#ff9f1c', 0.28], ['#ffe14d', 0.6], ['#4ee07a', 0.86]];
      for (let i = 0; i < 40; i++) { const u = i / 40, a0 = Math.PI + u * Math.PI, a1 = Math.PI + (u + 1 / 40) * Math.PI; const pw = 1 - Math.abs(u + 0.5 / 40 - 0.5) * 2; let col = '#ff3b3b'; for (const [cc, th] of segs) if (pw >= th) col = cc; c.fillStyle = col; c.beginPath(); c.moveTo(r, r); c.arc(r, r, r - 14, a0, a1 + 0.01); c.closePath(); c.fill(); }
      c.fillStyle = '#1b1640'; c.beginPath(); c.arc(r, r, r * 0.42, 0, TAU); c.fill();
      signText(c, 'MAX', r, r * 0.33, 34, '#ffffff', '#1b1640');
    }, { circle: true, ei: 0.45, transparent: true });
  }
  function makeTower(g, wood) {
    const grp = new T.Group();
    const base = box(2.2, 0.3, 1.6, M('#5a3a22')); base.position.y = 0.15; grp.add(base);
    const board = towerBoard(); board.position.set(0, 0.35 + HS_H / 2, -0.25); grp.add(board);
    const frame = box(1.2, HS_H + 0.3, 0.3, M(wood)); frame.position.set(0, 0.3 + HS_H / 2, -0.45); grp.add(frame);
    const bell = W3.mesh(W3.geo('sk-bell', () => new T.SphereGeometry(0.5, 16, 10, 0, TAU, 0, Math.PI / 2)), M('#ffcf33', { metal: 0.8, rough: 0.25, emissive: '#6a4a00', ei: 0.3, flat: false })); bell.position.set(0, HS_H + 0.75, -0.2); grp.add(bell);
    const puck = box(0.55, 0.3, 0.3, M('#ff3b3b', { emissive: '#7a0000', ei: 0.4 })); puck.position.set(0, 0.6, -0.05); grp.add(puck);
    const plate = cyl(0.42, 0.48, 0.2, 18, M('#c9ced8', { metal: 0.6, rough: 0.3 })); plate.position.set(0, 0.35, 0.45); grp.add(plate);
    const pad = flatRing(0.85, 1.05, '#ffffff', 0.7); pad.position.set(0, 0.03, 1.55); grp.add(pad);
    const goldRing = flatRing(1.1, 1.5, '#ffcf33', 0); goldRing.position.set(0, 0.04, 1.55); grp.add(goldRing);
    // dial on a post
    const post = cyl(0.06, 0.06, 1.8, 6, M('#3a3f4a')); post.position.set(1.4, 0.9, 0.1); grp.add(post);
    const dial = dialFace(); dial.position.set(1.4, 2.1, 0.12); grp.add(dial);
    const needle = new T.Group(); needle.position.set(1.4, 2.1, 0.16); grp.add(needle);
    const nm = box(0.07, 0.6, 0.03, M('#ffffff', { emissive: '#ffffff', ei: 0.6 }), false); nm.position.y = 0.3; needle.add(nm);
    // the hammer
    const hammer = new T.Group(); hammer.position.set(0, 1.0, 1.55); grp.add(hammer);
    const handle = cyl(0.06, 0.06, 1.3, 6, M('#8a5a2b')); handle.rotation.x = Math.PI / 2; handle.position.z = -0.65; hammer.add(handle);
    const head = cyl(0.28, 0.28, 0.7, 14, M('#ff4d6d', { rough: 0.4 })); head.rotation.z = Math.PI / 2; head.position.z = -1.3; hammer.add(head);
    hammer.rotation.x = -0.7;
    grp.userData = { puck, needle, hammer, pad, goldRing, bell, dial };
    return grp;
  }
  function hsMap(name, sky, ground, o) {
    return {
      name,
      build(g, w) {
        w.setSky(sky);
        const gr = w.ground(ground, 160, { tile: 3 }); if (o.groundColor) gr.material.color.set(o.groundColor);
        const s = g.state; s.ice = o.ice || 0; s.fast = o.fast || 1;
        s.towers = o.towers.map(([x, z], k) => { const obj = makeTower(g, o.wood || '#8a5a2b'); g.add(obj, x, 0, z); return { x, z, px: x, pz: z + 1.55, obj, state: 'idle', user: null, t: 0, phase: 0, speed: U.rand(2.8, 3.6) * s.fast, puckY: 0.6, puckV: 0, cool: 0, k }; });
        o.decor(g, w);
        fixedCam(w, [0, 14.5, 19.5], [0, 2.0, -0.4]);
      },
    };
  }
  MM.register({
    id: 'hammer-strength', name: 'Hammer Strength', emoji: '🔨', hue: 10, music: 'epic', three: true,
    tag: 'Ring the bell!',
    desc: 'Strongman towers all over the fair! Run to a free one, watch the needle swing and SMASH when it points at MAX to ring the bell. You can\'t use the same tower twice in a row, and the golden tower scores double!',
    controls: 'Move · Action = SWING (standing on a tower\'s ring)',
    goal: 'Biggest total power wins!',
    duration: 40, rankBy: 'score',
    maps: [
      hsMap('Carnival Midway', 'sunset', 'grass', {
        groundColor: '#b8d890',
        towers: [[-8, -4.0], [0, -4.6], [8, -4.0], [-11, 1.6], [11, 1.6]],
        decor(g, w) {
          const path = new T.Mesh(new T.PlaneGeometry(26, 13), new T.MeshStandardMaterial({ map: W3.surfaceTexture('dirt', 5), roughness: 0.95, color: '#e8c79a' })); path.rotation.x = -Math.PI / 2; path.position.set(0, 0.01, 0); path.receiveShadow = true; w.scene.add(path);
          for (const [x, col] of [[-14, '#ff4d6d'], [-4.5, '#3fa7ff'], [4.5, '#ffcf33'], [14, '#4ee07a']]) { const tent = new T.Group(); const base = cyl(2.6, 2.6, 2.2, 10, M('#ffffff')); base.position.y = 1.1; tent.add(base); const roof = cone(3, 2.4, 10, M(col)); roof.position.y = 3.4; tent.add(roof); tent.position.set(x, 0, -12); w.scene.add(tent); }
          const bn = g.props.bunting(28); bn.position.set(0, 7.2, -7.2); w.scene.add(bn);
          for (const x of [-14, 14]) { const p2 = g.props.pillar(7.4, '#ffcf33'); g.add(p2, x, 0, -7.2); }
          w.scatter(() => g.props.balloon(), 10, 17, 26);
          w.scatter(() => g.props.tree({ scale: U.rand(1.4, 2) }), 12, 19, 30);
        },
      }),
      hsMap('Viking Village', 'snow', 'snow', {
        ice: 0.55, wood: '#6b4423',
        towers: [[-8, -4.0], [0, -4.6], [8, -4.0], [-11, 1.6], [11, 1.6]],
        decor(g, w) {
          const ice = flatDisc(1, new T.MeshStandardMaterial({ map: W3.surfaceTexture('ice', 4), roughness: 0.12, color: '#cfeeff' }), 48); ice.scale.set(13, 7.5, 1); ice.position.set(0, 0.012, -0.3); w.scene.add(ice);
          for (const [x, z] of [[-14, -11], [-6, -13], [6, -13], [14, -11]]) { const h = new T.Group(); const body = box(4.5, 2.4, 3, M('#7a5230')); body.position.y = 1.2; h.add(body); const roof = new T.Mesh(new T.CylinderGeometry(0.01, 3.3, 2.6, 4, 1), M('#e8f4ff')); roof.rotation.y = Math.PI / 4; roof.scale.set(1.2, 1, 0.8); roof.position.y = 3.6; h.add(roof); h.position.set(x, 0, z); w.scene.add(h); }
          for (const [x, z] of [[-13, -7], [13, -7], [-13, 6], [13, 6]]) { const t = g.props.torch(); t.scale.setScalar(1.8); g.add(t, x, 0, z); }
          w.scatter(() => g.props.pine({ snow: Math.random() < 0.6, scale: U.rand(1.4, 2.2) }), 24, 17, 32);
          const ship = new T.Group(); const hull = box(8, 1.2, 2.2, M('#6b4423')); hull.position.y = 0.6; ship.add(hull); const mast = cyl(0.12, 0.12, 5, 6, M('#5a3a22')); mast.position.y = 3; ship.add(mast); const sail = box(3.2, 2.6, 0.05, M('#e63946')); sail.position.y = 3.5; ship.add(sail); ship.position.set(-2, 0, -15); w.scene.add(ship);
          w.onUpdate((dt) => { if (Math.random() < dt * 25) w.fx.burst(U.rand(-20, 20), 12, U.rand(-20, 8), '#ffffff', 1, { speed: 0.3, life: 5, size: 0.08, gravity: 0.6, drag: 0.2, up: 0 }); });
        },
      }),
      hsMap('Lava Forge', 'lava', 'stone', {
        fast: 1.4, wood: '#3a2a2a', groundColor: '#9a8a8a',
        towers: [[-8, -4.0], [0, -4.6], [8, -4.0], [-11, 1.6], [11, 1.6]],
        decor(g, w) {
          w.liquid('lava', 220, -1.2);
          const isl = w.island('stone', 1, 1.2, '#4a2a20', 'box', 1); isl.scale.set(14, 1, 8.2); isl.position.y = -0.6;
          for (const [x, z] of [[-15, -6], [15, -6]]) { const anv = new T.Group(); const b = box(1.6, 0.8, 0.9, M('#3a3f4a', { metal: 0.7, rough: 0.3 })); b.position.y = 1.0; anv.add(b); const st = box(0.8, 0.6, 0.6, M('#3a3f4a', { metal: 0.7 })); st.position.y = 0.3; anv.add(st); anv.position.set(x, 0, z); w.scene.add(anv); }
          w.scatter(() => g.props.rock({ color: '#3a2620', scale: U.rand(1.5, 3.5) }), 18, 17, 30);
          for (const [x, z] of [[-14, -8], [14, -8], [-14, 7.5], [14, 7.5]]) { const t = g.props.torch(); t.scale.setScalar(1.8); g.add(t, x, 0, z); }
          w.onUpdate((dt) => { if (Math.random() < dt * 25) w.fx.burst(U.rand(-25, 25), -1.1, U.rand(-25, 10), ['#ffb000', '#ff5a00', '#ffe27a'], 1, { speed: 0.5, life: 2.5, size: 0.12, gravity: -1.5, up: 1 }); });
        },
      }),
    ],
    init(g) {
      const s = g.state;
      s.gold = U.randi(0, s.towers.length - 1); s.goldT = 8;
      g.spawnLine(3.5, -6, 6);
      for (const p of g.players) { p.busy = null; p.lastTower = null; p.best = 0; if (g.mapIndex === 1) addHat(p, 'viking'); }
    },
    update(g, dt) {
      const s = g.state;
      s.goldT -= dt;
      if (s.goldT <= 0) { s.goldT = 8; let k; do k = U.randi(0, s.towers.length - 1); while (k === s.gold); s.gold = k; g.sfx('spin'); const t = s.towers[k]; g.burst(t.x, 3, t.z, ['#ffcf33', '#ffffff'], 24, { speed: 5, life: 0.7, size: 0.14 }); }
      for (const t of s.towers) {
        const u = t.obj.userData;
        const gold = t.k === s.gold;
        u.goldRing.material.opacity = gold ? 0.5 + Math.sin(g.t * 6) * 0.3 : 0;
        u.pad.material.color.set(t.state === 'idle' ? (gold ? '#ffcf33' : '#ffffff') : '#666a7a');
        if (gold && Math.random() < dt * 10) g.burst(t.x + U.rand(-0.6, 0.6), U.rand(0.5, 5.5), t.z + 0.2, ['#ffe27a', '#ffffff'], 1, { speed: 0.5, life: 0.7, size: 0.09, gravity: -1 });
        if (t.state === 'aim') {
          t.t += dt; t.phase += t.speed * dt * (1 + t.t * 0.08);
          const ang = Math.sin(t.phase) * 1.25; u.needle.rotation.z = -ang;
          u.hammer.rotation.x = 1.8 + Math.sin(g.t * 6) * 0.08;
          if (t.t > 4) strike(g, t);
        } else if (t.state === 'swing') {
          t.t += dt;
          u.hammer.rotation.x = U.lerp(1.8, -0.7, Math.min(1, t.t / 0.12));
          if (t.t >= 0.12 && !t.launched) launchPuck(g, t);
          if (t.t > 0.35 && t.user) { const p = t.user; p.busy = null; p.lastTower = t; p.vz = 5; t.user = null; }
          if (t.t > 1.8) { t.state = 'idle'; t.t = 0; }
        } else { u.hammer.rotation.x += (-0.7 - u.hammer.rotation.x) * Math.min(1, dt * 5); u.needle.rotation.z = Math.sin(g.t * 1.5 + t.k) * 0.2; }
        // puck physics
        if (t.puckV !== 0 || t.puckY > 0.6) {
          t.puckV -= 14 * dt; t.puckY += t.puckV * dt;
          if (t.puckY >= t.top) { t.puckY = t.top; if (t.puckV > 0) t.puckV = 0; }
          if (t.puckY <= 0.6) { t.puckY = 0.6; t.puckV = 0; }
        }
        u.puck.position.y = t.puckY;
        u.bell.rotation.z = t.ring > 0 ? Math.sin(g.t * 40) * 0.3 * t.ring : 0; t.ring = Math.max(0, (t.ring || 0) - dt);
      }
      for (const p of g.players) {
        g.tickTimers(p, dt);
        if (p.busy) {
          const t = p.busy;
          p.x += (t.px - p.x) * Math.min(1, dt * 12); p.z += (t.pz - p.z) * Math.min(1, dt * 12); p.vx = p.vz = 0;
          p.face = Math.PI;
          if (p.in.ap && t.state === 'aim') strike(g, t);
          p.mood = 'angry';
        } else {
          p.face = undefined;
          g.move(p, dt, { speed: 7.4, ice: s.ice });
          g.bound(p, { x0: -12.5, x1: 12.5, z0: -6, z1: 6.8 }, 0.3);
          g.solid(p, s.towers.map((t) => ({ x: t.x, z: t.z, r: 1.0 })));
          for (const t of s.towers) {
            if (t.state !== 'idle' || t === p.lastTower) continue;
            if (Math.hypot(p.x - t.px, p.z - t.pz) < 0.9) { t.state = 'aim'; t.user = p; t.t = 0; t.phase = U.rand(0, TAU); p.busy = t; t.launched = false; g.sfx('select'); break; }
          }
          p.mood = p.stun > 0 ? 'dizzy' : p.mood === 'grin' && p.lastTower && p.lastTower.state === 'swing' ? 'grin' : 'happy';
        }
        g.physics(p, dt);
      }
      g.collide(0.5, 0.3);
    },
    bot(g, p, dt) {
      const s = g.state;
      if (p.busy) {
        const t = p.busy; if (t.state !== 'aim') return { x: 0, y: 0 };
        const pw = 1 - Math.abs(Math.sin(t.phase));
        const thr = U.lerp(0.55, 0.95, p.skill) - Math.max(0, t.t - 1.5) * 0.2;
        const fire = pw >= thr && Math.random() < dt * U.lerp(10, 45, p.skill);
        return { x: 0, y: 0, a: fire };
      }
      let best = null, bv = -1e9;
      for (const t of s.towers) {
        if (t === p.lastTower || (t.state === 'aim' || (t.state === 'swing' && t.t < 1.0))) continue;
        const d = Math.hypot(p.x - t.px, p.z - t.pz);
        const taken = g.players.some((q) => q !== p && !q.busy && q.botT === t && Math.hypot(q.x - t.px, q.z - t.pz) < d);
        const v = -d + (t.k === s.gold ? 7 : 0) - (taken ? 10 : 0);
        if (v > bv) { bv = v; best = t; }
      }
      p.botT = best;
      if (!best) return { x: 0, y: 0 };
      // go round the tower to its front ring
      let tx = best.px, tz = best.pz;
      if (p.z < best.z + 0.6 && Math.abs(p.x - best.x) < 1.8) { tx = best.x + (p.x < best.x ? -2.2 : 2.2); tz = best.pz; }
      const m = g.steer(p, tx, tz, 0.4);
      const near = Math.hypot(p.x - tx, p.z - tz);
      const brake = s.ice ? U.clamp(near / 2, 0.35, 1) : 1;
      return { x: m.x * brake, y: m.y * brake };
    },
    hudText(g, p) { return Math.round(p.score) + (p.best ? '  best ' + p.best : ''); },
    draw(g, c) {
      const s = g.state;
      const t = s.towers[s.gold]; label(g, c, t.x, HS_H + 1.8, t.z, 'x2', { size: 30, color: '#ffcf33' });
    },
  });
  function strike(g, t) {
    const pw = 1 - Math.abs(Math.sin(t.phase));
    t.state = 'swing'; t.t = 0; t.power = pw; t.launched = false;
    g.sfx('whoosh');
  }
  function launchPuck(g, t) {
    const s = g.state; t.launched = true;
    const p = t.user; const pw = t.power;
    const bell = pw >= 0.93;
    t.top = bell ? HS_H + 0.45 : 0.6 + pw * (HS_H - 0.4);
    t.puckV = Math.sqrt(2 * 14 * Math.max(0.05, t.top - 0.6)) + (bell ? 2 : 0); t.puckY = 0.6;
    g.sfx('hit'); g.shake(4 + pw * 6);
    g.burst(t.x, 0.5, t.z + 0.45, ['#ffffff', '#ffe27a', '#c9ced8'], 14, { speed: 5, life: 0.4, size: 0.13 });
    if (!p) return;
    const gold = t.k === s.gold;
    let pts = Math.round(pw * 10) + (bell ? 5 : 0); if (gold) pts *= 2;
    p.best = Math.max(p.best, pts);
    setTimeout0(g, 0.35, () => {
      g.addScore(p, pts, { x: t.x, y: HS_H + 1.4, z: t.z });
      if (bell) { t.ring = 1; g.sfx('ding'); g.sfx('win'); g.confetti(t.x, HS_H + 0.8, t.z, 50); g.pop(t.x, HS_H + 2.4, t.z, gold ? 'GOLDEN MAX!' : 'MAX!', '#ffe27a', 40); p.mood = 'grin'; }
      else g.pop(t.x, HS_H + 2.4, t.z, pw > 0.75 ? 'STRONG!' : pw > 0.45 ? 'OK' : 'WEAK...', pw > 0.75 ? '#ffb347' : '#ffffff', 26);
    });
  }
  // tiny game-time timer list (no real timeouts: they must die with the round)
  function setTimeout0(g, delay, fn) {
    const s = g.state;
    if (!s._timers) { s._timers = []; g.w.onUpdate((dt) => { for (let i = s._timers.length - 1; i >= 0; i--) { const tm = s._timers[i]; tm.t -= dt; if (tm.t <= 0) { s._timers.splice(i, 1); tm.fn(); } } }); }
    s._timers.push({ t: delay, fn });
  }

})();
