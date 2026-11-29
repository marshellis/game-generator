/* Minigame Mayhem — 3D battle minigames (free roam, several maps each). See games/README.md. */
'use strict';
(function () {
  const { U } = MM;
  const TAU = U.TAU, PI = Math.PI;
  const W3 = MM.W3;

  // ------------------------------------------------------------------ shared helpers
  const adiff = (a, b) => { let d = a - b; while (d > PI) d -= TAU; while (d < -PI) d += TAU; return d; };
  const hearts = (n, max = 3) => '♥'.repeat(Math.max(0, n)) + '♡'.repeat(Math.max(0, max - Math.max(0, n)));
  function glow(color, ei = 1.2) { return W3.mat(color, { emissive: color, ei, flat: false, rough: 0.3 }); }
  // a soft round shadow on the floor (own material so opacity can change)
  function shadowDisc(g, r = 0.4, op = 0.3) {
    const m = new g.T.Mesh(W3.geo('g3b-shadow', () => new g.T.CircleGeometry(1, 20)), new g.T.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: op, depthWrite: false }));
    m.rotation.x = -PI / 2; m.scale.setScalar(r); m.position.y = 0.03; g.scene.add(m); return m;
  }
  // flat ring on the floor (own material)
  function floorRing(g, r0, r1, color, op = 0.8, seg = 40) {
    const m = new g.T.Mesh(new g.T.RingGeometry(r0, r1, seg), new g.T.MeshBasicMaterial({ color, transparent: true, opacity: op, depthWrite: false, side: g.T.DoubleSide }));
    m.rotation.x = -PI / 2; m.position.y = 0.04; g.scene.add(m); return m;
  }
  // an expanding shockwave ring pool (one per world)
  function waves(g) {
    const s = g.state;
    if (!s._waves) {
      s._waves = [];
      g.w.onUpdate((dt) => {
        for (const wv of s._waves) {
          if (wv.t >= wv.life) { wv.m.visible = false; continue; }
          wv.t += dt; const k = wv.t / wv.life;
          wv.m.visible = true; wv.m.scale.setScalar(0.3 + k * wv.r); wv.m.material.opacity = (1 - k) * 0.8;
        }
      });
    }
    return {
      fire(x, y, z, r, color, life = 0.45) {
        let wv = s._waves.find((q) => q.t >= q.life);
        if (!wv) {
          if (s._waves.length > 14) wv = s._waves[0];
          else { const m = new g.T.Mesh(W3.geo('g3b-wave', () => new g.T.RingGeometry(0.85, 1, 40)), new g.T.MeshBasicMaterial({ transparent: true, depthWrite: false, side: g.T.DoubleSide })); m.rotation.x = -PI / 2; g.scene.add(m); wv = { m, t: 1, life: 1 }; s._waves.push(wv); }
        }
        wv.m.material.color.set(color); wv.m.position.set(x, y, z); wv.t = 0; wv.life = life; wv.r = r;
      },
    };
  }
  // box wall of props around a rectangle
  function ringOf(g, b, make, step = 2.2) {
    for (let x = b.x0; x <= b.x1 + 0.01; x += step) { g.add(make(), x, 0, b.z0); g.add(make(), x, 0, b.z1); }
    for (let z = b.z0 + step; z < b.z1 - 0.01; z += step) { g.add(make(), b.x0, 0, z); g.add(make(), b.x1, 0, z); }
  }
  function box(g, w, h, d, color, x, y, z, o) { const m = W3.mesh(new g.T.BoxGeometry(w, h, d), typeof color === 'string' ? W3.mat(color, o) : color); m.position.set(x, y, z); g.scene.add(m); return m; }

  // ===================================================================== PAINT SPLAT
  // Run around to paint the floor in your colour; dash for a fat brush; paint buckets fall from the sky.
  const PSG = { cols: 32, rows: 20, cs: 0.8, px: 16 };
  PSG.x0 = -PSG.cols * PSG.cs / 2; PSG.z0 = -PSG.rows * PSG.cs / 2;
  function psMap(name, sky, around, o) {
    return {
      name,
      build(g, w) {
        const T = g.T, s = g.state;
        w.setSky(sky);
        w.ground(around, 160, { tile: o.tile || 3 });
        const cv = document.createElement('canvas'); cv.width = PSG.cols * PSG.px; cv.height = PSG.rows * PSG.px;
        // the blank canvas look (pre-drawn once)
        const bg = document.createElement('canvas'); bg.width = cv.width; bg.height = cv.height;
        const b = bg.getContext('2d'); b.fillStyle = o.base; b.fillRect(0, 0, bg.width, bg.height);
        b.strokeStyle = o.weave; b.lineWidth = 1;
        for (let x = 0; x <= bg.width; x += 8) { b.globalAlpha = x % 32 ? 0.25 : 0.6; b.beginPath(); b.moveTo(x, 0); b.lineTo(x, bg.height); b.stroke(); }
        for (let y = 0; y <= bg.height; y += 8) { b.globalAlpha = y % 32 ? 0.25 : 0.6; b.beginPath(); b.moveTo(0, y); b.lineTo(bg.width, y); b.stroke(); }
        b.globalAlpha = 1;
        s.bg = bg; s.cv = cv; s.c2 = cv.getContext('2d'); s.c2.drawImage(bg, 0, 0);
        s.tex = new T.CanvasTexture(cv); s.tex.anisotropy = 4;
        const floor = new T.Mesh(new T.PlaneGeometry(PSG.cols * PSG.cs, PSG.rows * PSG.cs), new T.MeshStandardMaterial({ map: s.tex, roughness: 0.55, emissive: '#ffffff', emissiveMap: s.tex, emissiveIntensity: o.glow ?? 0.35 }));
        floor.rotation.x = -PI / 2; floor.position.y = 0.03; floor.receiveShadow = true; w.scene.add(floor);
        // raised frame around the canvas
        const fw = PSG.cols * PSG.cs, fd = PSG.rows * PSG.cs, fm = W3.mat(o.frame);
        box(g, fw + 1.2, 0.35, 0.6, fm, 0, 0.17, PSG.z0 - 0.3); box(g, fw + 1.2, 0.35, 0.6, fm, 0, 0.17, -PSG.z0 + 0.3);
        box(g, 0.6, 0.35, fd, fm, PSG.x0 - 0.3, 0.17, 0); box(g, 0.6, 0.35, fd, fm, -PSG.x0 + 0.3, 0.17, 0);
        s.jit = new Float32Array(PSG.cols * PSG.rows * 3).map(() => Math.random());
        s.twist = o.twist || null;
        o.decor(g, w);
        w.cam.fixed = { pos: [0, 16.5, 15.2], look: [0, 0, 1.2] };
      },
    };
  }
  // a paint pot prop: bucket + coloured paint + drip
  function paintPot(g, color, sc = 1) {
    const T = g.T, grp = new T.Group();
    const pot = W3.mesh(W3.geo('pspot', () => new T.CylinderGeometry(0.5, 0.42, 0.8, 16)), W3.mat('#d9dce6', { metal: 0.6, rough: 0.35, flat: false })); pot.position.y = 0.4; grp.add(pot);
    const top = W3.mesh(W3.geo('pspaint', () => new T.CylinderGeometry(0.46, 0.46, 0.06, 16)), W3.mat(color, { rough: 0.2, flat: false })); top.position.y = 0.8; grp.add(top);
    const drip = W3.mesh(W3.geo('psdrip', () => new T.CylinderGeometry(0.08, 0.06, 0.4, 8)), W3.mat(color, { rough: 0.2, flat: false })); drip.position.set(0.45, 0.62, 0); grp.add(drip);
    grp.scale.setScalar(sc); return grp;
  }
  function easel(g, color) {
    const T = g.T, grp = new T.Group(), wood = W3.mat('#a8743f');
    for (const sx of [-1, 1]) { const leg = W3.mesh(W3.geo('easleg', () => new T.BoxGeometry(0.12, 3, 0.12)), wood); leg.position.set(sx * 0.6, 1.45, 0); leg.rotation.z = sx * 0.12; grp.add(leg); }
    const back = W3.mesh(W3.geo('easleg', () => new T.BoxGeometry(0.12, 3, 0.12)), wood); back.position.set(0, 1.4, -0.5); back.rotation.x = -0.3; grp.add(back);
    const art = W3.mesh(W3.geo('easart', () => new T.BoxGeometry(1.7, 1.3, 0.08)), W3.mat('#fbf7ee')); art.position.set(0, 2.0, 0.1); art.rotation.x = -0.08; grp.add(art);
    for (let i = 0; i < 3; i++) { const sp = W3.mesh(W3.geo('easblob', () => new T.SphereGeometry(0.22, 10, 8)), W3.mat(U.choice(['#ff4d6d', '#3fa7ff', '#4ee07a', '#ffcf33', '#c77dff']), { flat: false })); sp.scale.z = 0.25; sp.position.set(U.rand(-0.55, 0.55), 2.0 + U.rand(-0.4, 0.4), 0.16); grp.add(sp); }
    const tray = W3.mesh(W3.geo('eastray', () => new T.BoxGeometry(1.6, 0.08, 0.3)), wood); tray.position.set(0, 1.32, 0.15); grp.add(tray);
    return grp;
  }
  function paintTube(g, color) {
    const T = g.T, grp = new T.Group();
    const body = W3.mesh(W3.geo('tube', () => new T.CylinderGeometry(0.5, 0.5, 2.6, 14)), W3.mat('#eef0f6', { metal: 0.5, rough: 0.3, flat: false })); body.rotation.z = PI / 2; body.position.y = 0.5; grp.add(body);
    const band = W3.mesh(W3.geo('tubeband', () => new T.CylinderGeometry(0.52, 0.52, 1.2, 14)), W3.mat(color, { flat: false })); band.rotation.z = PI / 2; band.position.y = 0.5; grp.add(band);
    const cap = W3.mesh(W3.geo('tubecap', () => new T.CylinderGeometry(0.25, 0.3, 0.5, 10)), W3.mat('#2b2b38')); cap.rotation.z = PI / 2; cap.position.set(1.5, 0.5, 0); grp.add(cap);
    const puddle = W3.mesh(W3.geo('tubepud', () => new T.CylinderGeometry(0.9, 0.9, 0.04, 16)), W3.mat(color, { rough: 0.15, flat: false })); puddle.position.set(2.2, 0.02, 0); puddle.scale.z = 0.6; grp.add(puddle);
    return grp;
  }
  function psPaint(g, p, x, z, r) {
    const s = g.state;
    const c0 = Math.floor((x - r - PSG.x0) / PSG.cs), c1 = Math.floor((x + r - PSG.x0) / PSG.cs);
    const r0 = Math.floor((z - r - PSG.z0) / PSG.cs), r1 = Math.floor((z + r - PSG.z0) / PSG.cs);
    let n = 0;
    for (let rr = Math.max(0, r0); rr <= Math.min(PSG.rows - 1, r1); rr++) for (let cc = Math.max(0, c0); cc <= Math.min(PSG.cols - 1, c1); cc++) {
      const tx = PSG.x0 + (cc + 0.5) * PSG.cs, tz = PSG.z0 + (rr + 0.5) * PSG.cs;
      if ((tx - x) * (tx - x) + (tz - z) * (tz - z) > r * r) continue;
      const i = rr * PSG.cols + cc, o = s.own[i];
      if (p && o === p.i) continue;
      if (!p && o < 0) continue;
      if (o >= 0) s.count[o]--;
      if (p) { s.own[i] = p.i; s.count[p.i]++; } else s.own[i] = -1;
      n++;
    }
    if (n) s.dirty = true;
    return n;
  }
  function psRedraw(g) {
    const s = g.state, c = s.c2, P = PSG.px;
    c.drawImage(s.bg, 0, 0);
    const cols = g.players.map((p) => p.color.main), lights = g.players.map((p) => p.color.light);
    for (let k = 0; k < g.players.length; k++) {
      c.fillStyle = cols[k]; c.beginPath();
      for (let i = 0; i < s.own.length; i++) {
        if (s.own[i] !== k) continue;
        const cc = i % PSG.cols, rr = (i / PSG.cols) | 0;
        const x = (cc + 0.5) * P + (s.jit[i * 3] - 0.5) * 4, y = (rr + 0.5) * P + (s.jit[i * 3 + 1] - 0.5) * 4, r = P * 0.66 + s.jit[i * 3 + 2] * 3;
        c.moveTo(x + r, y); c.arc(x, y, r, 0, TAU);
      }
      c.fill();
      c.fillStyle = lights[k]; c.globalAlpha = 0.55; c.beginPath();
      for (let i = 0; i < s.own.length; i++) {
        if (s.own[i] !== k || s.jit[i * 3 + 2] < 0.6) continue;
        const cc = i % PSG.cols, rr = (i / PSG.cols) | 0, x = (cc + 0.35) * P, y = (rr + 0.35) * P;
        c.moveTo(x + 2.5, y); c.arc(x, y, 2.5, 0, TAU);
      }
      c.fill(); c.globalAlpha = 1;
    }
    s.tex.needsUpdate = true; s.dirty = false;
  }
  MM.register({
    id: 'paint-splat', name: 'Paint Splat', emoji: '🎨', hue: 320, music: 'funky', three: true,
    tag: 'Paint the floor your colour!',
    desc: 'Run around a giant canvas painting it in your colour. Paint over the others to steal their floor, dash for a fat brush, and grab falling paint pots for a giant SPLAT!',
    controls: 'Move · Action = DASH (big brush)',
    goal: 'Most floor painted at the end wins!',
    duration: 35, rankBy: 'score',
    maps: [
      psMap('Art Studio', 'indoor', 'wood', {
        base: '#fbf6ea', weave: '#d8ccb2', frame: '#8a5a36', tile: 3, glow: 0,
        decor(g, w) {
          const cols = ['#ff4d6d', '#3fa7ff', '#4ee07a', '#ffcf33', '#c77dff', '#ff9f1c'];
          for (let i = 0; i < 6; i++) { const e = easel(g, cols[i]); e.rotation.y = U.rand(-0.3, 0.3); g.add(e, -12 + i * 4.8, 0, -10.6); }
          g.add(paintTube(g, '#ff4d6d'), -16.5, 0, -3).rotation.y = 0.4;
          g.add(paintTube(g, '#3fa7ff'), 15.5, 0, 2).rotation.y = 2.6;
          g.add(paintTube(g, '#ffcf33'), -16, 0, 5).rotation.y = -0.5;
          for (let i = 0; i < 8; i++) g.add(paintPot(g, cols[i % 6], U.rand(0.8, 1.2)), U.choice([-1, 1]) * U.rand(14.2, 17), 0, U.rand(-9, 8));
          for (const [x, z] of [[-14, -10], [14, -10]]) { const l = g.props.lamp({ color: '#fff1c8' }); l.scale.setScalar(1.6); g.add(l, x, 0, z); }
          w.point('#ffe3b0', 0.35, 40, 0, 9, 0);
        },
      }),
      psMap('Rainy Park', 'day', 'grass', {
        base: '#f4f7fb', weave: '#c9d3e0', frame: '#e8e1d0', twist: 'rain', glow: 0,
        decor(g, w) {
          w.scatter(() => g.props.tree({ scale: U.rand(1.3, 2) }), 22, 17, 30);
          w.scatter(() => g.props.flowers(14, 1.5), 20, 15, 24);
          for (let i = 0; i < 6; i++) { const b = g.props.fence(3.2); g.add(b, -11 + i * 4.4, 0, -9.4); }
          for (const x of [-14.5, 14.5]) for (const z of [-6, 0, 6]) { const l = g.props.lamp(); g.add(l, x, 0, z); }
          w.clouds(8, 12);
          // the rain cloud that washes paint away
          const s = g.state;
          s.cloud = g.props.cloud({ scale: 1.15 }); s.cloud.traverse((m) => { if (m.isMesh) m.material = W3.mat('#6f7a92', { rough: 1, flat: false, emissive: '#2a3044', ei: 0.4 }); });
          s.cloud.position.set(0, 7, -3); w.scene.add(s.cloud);
          s.cloudShadow = shadowDisc(g, 2.4, 0.28);
          s.cl = { x: -6, z: -2, tx: 6, tz: 2, t: 0 };
        },
      }),
      psMap('Neon Rooftop', 'night', 'metal', {
        base: '#eceaf6', weave: '#b9b2dc', frame: '#ff3ec8', twist: 'roller', glow: 0.12,
        decor(g, w) {
          for (let i = 0; i < 14; i++) { const h = U.rand(6, 18); const b = box(g, U.rand(3, 6), h, U.rand(3, 6), U.choice(['#2a2550', '#33295e', '#1f2445']), U.choice([-1, 1]) * U.rand(19, 34), h / 2 - 3, U.rand(-30, -12)); b.castShadow = false; }
          for (let i = 0; i < 10; i++) { const n = box(g, U.rand(2, 4), 0.25, 0.1, U.choice(['#ff3ec8', '#3ef2ff', '#ffe23e']), U.rand(-30, 30), U.rand(4, 12), -12.5, { emissive: '#ffffff', ei: 0.6 }); n.castShadow = false; n.material = glow(U.choice(['#ff3ec8', '#3ef2ff', '#ffe23e']), 1.4); }
          for (const x of [-14.5, 14.5]) for (const z of [-7, 0, 7]) { const l = g.props.lamp({ color: U.choice(['#ff8ae2', '#8af6ff']) }); g.add(l, x, 0, z); }
          w.point('#ff6ad5', 1.0, 30, -10, 5, 0); w.point('#5ae8ff', 1.0, 30, 10, 5, 0);
          w.scene.add(new g.T.AmbientLight('#8a86c0', 0.35));
          // the giant paint roller that wipes stripes clean
          const T = g.T, s = g.state, r = new T.Group();
          const drum = W3.mesh(new T.CylinderGeometry(0.75, 0.75, 5, 20), W3.mat('#f2f2f2', { rough: 0.9, flat: false })); drum.rotation.z = PI / 2; drum.position.y = 0.75; r.add(drum);
          const arm = W3.mesh(new T.BoxGeometry(0.2, 0.2, 2.4), W3.mat('#ffcf33', { metal: 0.4 })); arm.position.set(0, 1.6, 1.0); arm.rotation.x = 0.5; r.add(arm);
          for (const sx of [-1, 1]) { const cap = W3.mesh(new T.CylinderGeometry(0.8, 0.8, 0.15, 20), W3.mat('#ff3ec8', { flat: false })); cap.rotation.z = PI / 2; cap.position.set(sx * 2.55, 0.75, 0); r.add(cap); }
          r.position.set(0, 0, -30); w.scene.add(r); s.roller = { obj: r, drum, x: 0, z: -30, vz: 0, t: 6, on: false };
          s.rollWarn = new T.Mesh(new T.PlaneGeometry(5.4, PSG.rows * PSG.cs), new T.MeshBasicMaterial({ color: '#ff3ec8', transparent: true, opacity: 0, depthWrite: false }));
          s.rollWarn.rotation.x = -PI / 2; w.scene.add(s.rollWarn);
        },
      }),
    ],
    init(g) {
      const s = g.state, n = PSG.cols * PSG.rows;
      s.own = new Int8Array(n).fill(-1); s.count = [0, 0, 0, 0]; s.bombs = []; s.bombT = 2.5; s.drawT = 0; s.washT = 0;
      s.wv = waves(g);
      g.spawnCircle(0, 0, 4.5);
      for (const p of g.players) { p.thinkT = 0; p.tgt = null; psPaint(g, p, p.x, p.z, 1.4); }
      psRedraw(g);
    },
    update(g, dt) {
      const s = g.state;
      s.bombT -= dt;
      if (s.bombT <= 0 && s.bombs.length < 2) {
        s.bombT = U.rand(2.5, 4) * (g.mapIndex === 0 ? 0.75 : 1);
        const obj = paintPot(g, '#ffffff', 1.1); g.add(obj);
        const x = U.rand(PSG.x0 + 2, -PSG.x0 - 2), z = U.rand(PSG.z0 + 2, -PSG.z0 - 2);
        s.bombs.push({ obj, x, z, y: 14, vy: 0, t: 0, ring: floorRing(g, 0.7, 0.95, '#ffffff', 0.8), hue: Math.random() });
      }
      for (let i = s.bombs.length - 1; i >= 0; i--) {
        const b = s.bombs[i]; b.t += dt;
        if (b.y > 0) { b.vy -= 26 * dt; b.y = Math.max(0, b.y + b.vy * dt); if (b.y === 0) { g.sfx('tick'); g.burst(b.x, 0.3, b.z, ['#ffffff', '#ffe27a'], 8, { speed: 3, life: 0.4, size: 0.1 }); } }
        b.obj.position.set(b.x, b.y + (b.y === 0 ? Math.abs(Math.sin(b.t * 4)) * 0.25 : 0), b.z); b.obj.rotation.y += dt * 2;
        b.ring.position.set(b.x, 0.05, b.z); b.ring.material.color.setHSL((g.t * 0.6 + b.hue) % 1, 0.9, 0.6);
        b.obj.children[1].material = W3.mat(['#ff4d6d', '#3fa7ff', '#4ee07a', '#ffcf33'][Math.floor(g.t * 4 + b.hue * 4) % 4], { rough: 0.2, flat: false });
      }
      for (const p of g.players) {
        g.tickTimers(p, dt);
        if (p.in.ap) g.dash(p, 13, 1.1);
        g.move(p, dt, { speed: 7.2, dust: p.color.light });
        g.physics(p, dt);
        g.bound(p, { x0: PSG.x0 + 0.4, x1: -PSG.x0 - 0.4, z0: PSG.z0 + 0.4, z1: -PSG.z0 - 0.4 }, 0.4);
        const big = p.dashT > 0;
        psPaint(g, p, p.x, p.z, big ? 1.45 : 0.95);
        p.mood = p.stun > 0 ? 'dizzy' : big ? 'angry' : 'grin';
        if (Math.random() < dt * (big ? 30 : 6)) g.burst(p.x, 0.15, p.z, [p.color.main, p.color.light], 1, { speed: 1.5, life: 0.5, size: 0.14, gravity: 4 });
        for (let i = s.bombs.length - 1; i >= 0; i--) {
          const b = s.bombs[i];
          if (b.y < 0.6 && Math.hypot(p.x - b.x, p.z - b.z) < 1.1) {
            s.bombs.splice(i, 1); g.remove(b.obj); g.remove(b.ring);
            const n = psPaint(g, p, b.x, b.z, 3.3);
            g.burst(b.x, 0.8, b.z, [p.color.main, p.color.light, p.color.dark], 50, { speed: 9, life: 0.8, size: 0.2, gravity: 14 });
            s.wv.fire(b.x, 0.08, b.z, 3.6, p.color.light, 0.5);
            g.pop(b.x, 2.2, b.z, 'SPLAT! +' + n, p.color.light, 38);
            g.sfx('splash'); g.shake(8); p.squash = 0.4;
          }
        }
      }
      g.collide(0.5, 0.6);
      // twists
      if (s.twist === 'rain') {
        const cl = s.cl; cl.t -= dt;
        if (cl.t <= 0 || Math.hypot(cl.tx - cl.x, cl.tz - cl.z) < 0.5) { cl.t = U.rand(3, 5); const q = U.choice(g.players); cl.tx = U.clamp(q.x + U.rand(-4, 4), -10, 10); cl.tz = U.clamp(q.z + U.rand(-3, 3), -6, 6); }
        const n = U.norm(cl.tx - cl.x, cl.tz - cl.z); cl.x += n.x * 2.4 * dt; cl.z += n.y * 2.4 * dt;
        s.cloud.position.set(cl.x, 4.6 + Math.sin(g.t) * 0.3, cl.z); s.cloudShadow.position.set(cl.x, 0.06, cl.z);
        if (Math.random() < dt * 60) g.burst(cl.x + U.rand(-2, 2), 4.0, cl.z + U.rand(-1.5, 1.5), ['#5fb4ff', '#9fd4ff'], 1, { speed: 0.5, life: 0.5, size: 0.1, gravity: 30, up: 0, drag: 0 });
        s.washT -= dt;
        if (s.washT <= 0) { s.washT = 0.3; psPaint(g, null, cl.x + U.rand(-1, 1), cl.z + U.rand(-1, 1), 1.6); }
      } else if (s.twist === 'roller') {
        const r = s.roller;
        if (!r.on) {
          r.t -= dt; r.obj.position.set(0, -20, 0);
          if (r.nx === undefined) r.nx = U.rand(-9, 9);
          s.rollWarn.position.set(r.nx, 0.06, 0);
          s.rollWarn.material.opacity = r.t < 1.6 ? 0.22 + 0.18 * Math.sin(g.t * 14) : 0;
          if (r.t <= 0) { r.on = true; r.dir = Math.random() < 0.5 ? 1 : -1; r.z = -r.dir * 10.5; r.x = r.nx; r.vz = r.dir * 4.2; g.sfx('spin'); s.rollWarn.material.opacity = 0; }
        } else {
          r.z += r.vz * dt; r.drum.rotation.x += r.vz * dt / 0.75;
          r.obj.position.set(r.x, 0, r.z); r.obj.rotation.y = r.dir > 0 ? PI : 0;
          for (let k = -2; k <= 2; k++) psPaint(g, null, r.x + k * 1.0, r.z, 0.9);
          for (const p of g.players) if (Math.abs(p.x - r.x) < 3 && Math.abs(p.z - r.z) < 1.1 && p.stun <= 0) { p.stun = 0.8; g.knock(p, 0, r.dir, 9); p.vy = 6; p.grounded = false; g.sfx('hit'); g.shake(6); g.pop(p.x, 2, p.z, 'SQUISH!', '#ff8ae2', 30); }
          if (Math.abs(r.z) > 11) { r.on = false; r.t = U.rand(4.5, 6.5); r.nx = U.rand(-9, 9); }
        }
      }
      s.drawT -= dt;
      if (s.dirty && s.drawT <= 0) { s.drawT = 0.1; psRedraw(g); }
      for (const p of g.players) p.score = s.count[p.i];
    },
    bot(g, p, dt) {
      const s = g.state;
      p.thinkT -= dt;
      if (p.thinkT <= 0 || !p.tgt || Math.hypot(p.x - p.tgt.x, p.z - p.tgt.z) < 0.8) {
        p.thinkT = U.rand(0.6, 1.3);
        let best = null, bv = -1e9;
        for (const b of s.bombs) { const v = 60 - Math.hypot(p.x - b.x, p.z - b.z) * 3.3 * (2 - g.botSkill) - (b.y > 4 ? 10 : 0); if (v > bv) { bv = v; best = { x: b.x, z: b.z }; } }
        for (let k = 0; k < 10; k++) {
          const a = U.rand(0, TAU), r = U.rand(2.5, 11);
          const x = U.clamp(p.x + Math.cos(a) * r, PSG.x0 + 1, -PSG.x0 - 1), z = U.clamp(p.z + Math.sin(a) * r, PSG.z0 + 1, -PSG.z0 - 1);
          const c0 = Math.floor((x - PSG.x0) / PSG.cs), r0 = Math.floor((z - PSG.z0) / PSG.cs);
          let v = 0;
          for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) {
            const cc = c0 + dx, rr = r0 + dy;
            if (cc < 0 || rr < 0 || cc >= PSG.cols || rr >= PSG.rows) continue;
            const o = s.own[rr * PSG.cols + cc];
            if (o !== p.i) v += o >= 0 ? 0.9 : 1.2;
          }
          v -= r * 0.4 + Math.random() * 8 * (1 - g.botSkill);
          for (const q of g.players) if (q !== p && Math.hypot(q.x - x, q.z - z) < 3.5) v -= 9 * g.botSkill;
          if (v > bv) { bv = v; best = { x, z }; }
        }
        p.tgt = best;
      }
      if (!p.tgt) return { x: 0, y: 0 };
      // dodge the roller
      const r = s.roller;
      if (r && r.on && Math.abs(p.x - r.x) < 3.6 && (p.z - r.z) * r.dir > -0.5 && (p.z - r.z) * r.dir < 4 && Math.random() < 0.4 + g.botSkill) return { x: p.x > r.x ? 1 : -1, y: 0, a: g.botSkill > 0.6 };
      const mv = g.steer(p, p.tgt.x, p.tgt.z, 0.7);
      mv.a = g.chance(0.5 * g.botSkill, dt);
      return mv;
    },
    hudText(g, p) { return Math.round(g.state.count[p.i] / (PSG.cols * PSG.rows) * 100) + '%'; },
  });

  // ===================================================================== ICE SUMO
  // A slippery ice floe cracks apart into the freezing sea. Belly-slide into people to bump them in.
  const IS = { cols: 11, rows: 7, cs: 2.1 };
  IS.x0 = -IS.cols * IS.cs / 2; IS.z0 = -IS.rows * IS.cs / 2;
  function penguin(g) {
    const T = g.T, grp = new T.Group(), sph = W3.geo('sph16', () => new T.SphereGeometry(1, 16, 12));
    const body = W3.mesh(sph, W3.mat('#1d2233', { flat: false, rough: 0.4 })); body.scale.set(0.35, 0.5, 0.32); body.position.y = 0.5; grp.add(body);
    const belly = W3.mesh(sph, W3.mat('#f4f6fb', { flat: false })); belly.scale.set(0.26, 0.38, 0.2); belly.position.set(0, 0.45, 0.16); grp.add(belly);
    const beak = W3.mesh(W3.geo('beak', () => new T.ConeGeometry(0.07, 0.18, 6)), W3.mat('#ff9f1c')); beak.rotation.x = PI / 2; beak.position.set(0, 0.72, 0.33); grp.add(beak);
    for (const sx of [-1, 1]) { const e = W3.mesh(sph, W3.mat('#ffffff', { flat: false })); e.scale.setScalar(0.05); e.position.set(sx * 0.1, 0.8, 0.27); grp.add(e); }
    grp.userData.ph = U.rand(0, TAU);
    return grp;
  }
  function iceMap(name, sky, o) {
    return {
      name,
      build(g, w) {
        const T = g.T, s = g.state;
        w.setSky(sky);
        w.liquid('water', 260, -0.9);
        s.wind = { x: 0, z: 0, tx: 0, tz: 0, t: 5 }; s.windy = !!o.wind;
        const top = new T.MeshStandardMaterial({ map: W3.surfaceTexture('ice', 1), color: o.iceTint || '#ffffff', roughness: 0.12, metalness: 0.05, emissive: '#9fd8ff', emissiveIntensity: o.iceGlow ?? 0.2 });
        const topCrack = new T.MeshStandardMaterial({ map: W3.surfaceTexture('ice', 1), roughness: 0.3, color: '#8fb8de', emissive: '#1a4a8a', emissiveIntensity: 0.25 });
        const side = new T.MeshStandardMaterial({ color: '#9fd4f2', roughness: 0.4, flatShading: true });
        const sideD = new T.MeshStandardMaterial({ color: '#5f9fd0', roughness: 0.5, flatShading: true });
        s.matsOK = [side, side, top, side, side, side]; s.matsCrack = [sideD, sideD, topCrack, sideD, sideD, sideD];
        const geo = new T.BoxGeometry(IS.cs - 0.07, 1.3, IS.cs - 0.07);
        s.chunks = [];
        for (let r = 0; r < IS.rows; r++) for (let c = 0; c < IS.cols; c++) {
          const x = IS.x0 + (c + 0.5) * IS.cs, z = IS.z0 + (r + 0.5) * IS.cs;
          const inShape = o.round ? (x * x) / (11.6 * 11.6) + (z * z) / (7.8 * 7.8) <= 1 : true;
          const k = { c, r, x, z, st: inShape ? 0 : 3, t: 0, m: null, tilt: U.rand(-1, 1) };
          if (inShape) { const m = new T.Mesh(geo, s.matsOK); m.position.set(x, -0.65, z); m.castShadow = false; m.receiveShadow = true; w.scene.add(m); k.m = m; }
          s.chunks.push(k);
        }
        g.floorAt = (x, z) => { const k = isChunk(s, Math.floor((x - IS.x0) / IS.cs), Math.floor((z - IS.z0) / IS.cs)); return k && (k.st <= 1 || (k.st === 2 && k.t < 0.12)) ? 0 : null; };
        o.decor(g, w);
        w.cam.minDist = 17; w.cam.maxDist = 22; w.cam.tilt = 0.9;
      },
    };
  }
  function isChunk(s, c, r) { return c < 0 || r < 0 || c >= IS.cols || r >= IS.rows ? null : s.chunks[r * IS.cols + c]; }
  function iceberg(g, sc) {
    const T = g.T, grp = new T.Group();
    const a = W3.mesh(W3.geo('berg', () => new T.ConeGeometry(1, 1.6, 6)), W3.mat('#eef8ff', { rough: 0.3 })); a.position.y = 0.4; grp.add(a);
    const b = W3.mesh(W3.geo('berg2', () => new T.DodecahedronGeometry(0.8, 0)), W3.mat('#cfeaff', { rough: 0.3 })); b.position.set(0.7, 0, 0.3); grp.add(b);
    grp.scale.setScalar(sc); return grp;
  }
  MM.register({
    id: 'ice-sumo', name: 'Ice Floe Sumo', emoji: '🧊', hue: 195, music: 'chill', three: true,
    tag: 'Slip, slide, SPLASH!',
    desc: 'A super slippery ice floe is cracking apart in the freezing sea, chunk by chunk. Belly-slide into the others to bump them into the water!',
    controls: 'Move (slippery!) · Action = BELLY SLIDE',
    goal: 'Last one on the ice wins!',
    duration: 45, rankBy: 'survival',
    maps: [
      iceMap('Polar Sea', 'snow', {
        iceTint: '#a8c8e0', iceGlow: 0.05,
        decor(g, w) {
          for (let i = 0; i < 12; i++) { const a = i / 12 * TAU + U.rand(-0.2, 0.2), r = U.rand(17, 30); g.add(iceberg(g, U.rand(1.5, 4)), Math.cos(a) * r, -0.8, Math.sin(a) * r - 4); }
          const s = g.state; s.pengs = [];
          for (const [cx, cz] of [[-17.5, -7], [17.5, -6], [0, -15]]) {
            const slab = W3.mesh(W3.geo('pslab', () => new g.T.CylinderGeometry(2.6, 2.3, 0.9, 10)), W3.mat('#eef8ff', { rough: 0.3 })); slab.position.set(cx, -0.5, cz); w.scene.add(slab);
            for (let i = 0; i < 3; i++) { const pg = penguin(g); pg.scale.setScalar(1.3); g.add(pg, cx + U.rand(-1.4, 1.4), 0, cz + U.rand(-1.2, 1.2)); pg.rotation.y = Math.atan2(-cx, -cz) + U.rand(-0.5, 0.5); s.pengs.push(pg); }
          }
          w.onUpdate((dt, t) => { for (const pg of s.pengs) { pg.position.y = Math.abs(Math.sin(t * 3 + pg.userData.ph)) * 0.25; pg.rotation.z = Math.sin(t * 3 + pg.userData.ph) * 0.15; } });
          w.onUpdate((dt) => { if (Math.random() < dt * 25) w.fx.burst(U.rand(-25, 25), 12, U.rand(-25, 10), '#ffffff', 1, { speed: 0.3, life: 5, size: 0.08, gravity: 0.6, drag: 0.2, up: 0 }); });
        },
      }),
      iceMap('Aurora Lake', 'night', {
        round: true,
        decor(g, w) {
          w.scatter(() => g.props.pine({ snow: true, scale: U.rand(1.6, 2.6) }), 34, 18, 34, 0, -6);
          w.scatter(() => g.props.rock({ color: '#dfe9f5', scale: U.rand(1.5, 3) }), 10, 15, 22);
          // aurora ribbons
          const T = g.T, rib = [];
          for (let i = 0; i < 3; i++) {
            const m = new T.Mesh(new T.PlaneGeometry(90, 9, 30, 1), new T.MeshBasicMaterial({ color: ['#4effa1', '#3fd0ff', '#c77dff'][i], transparent: true, opacity: 0.32, side: T.DoubleSide, depthWrite: false, fog: false }));
            m.position.set(0, 20 + i * 4, -55 - i * 6); w.scene.add(m); rib.push(m);
          }
          w.onUpdate((dt, t) => rib.forEach((m, i) => { const pos = m.geometry.attributes.position; for (let k = 0; k < pos.count; k++) pos.setZ(k, Math.sin(pos.getX(k) * 0.08 + t * (0.5 + i * 0.2) + i) * 4); pos.needsUpdate = true; m.material.opacity = 0.25 + 0.1 * Math.sin(t + i); }));
          for (let i = 0; i < 6; i++) { const a = i / 6 * TAU; const t = g.props.torch(); t.scale.setScalar(1.6); g.add(t, Math.cos(a) * 14, -0.3, Math.sin(a) * 9.5); }
          w.scene.add(new g.T.AmbientLight('#7f9fd8', 0.45));
        },
      }),
      iceMap('Blizzard Bay', 'storm', {
        wind: true,
        decor(g, w) {
          for (let i = 0; i < 10; i++) { const a = i / 10 * TAU, r = U.rand(17, 28); g.add(iceberg(g, U.rand(1.5, 3.5)), Math.cos(a) * r, -0.8, Math.sin(a) * r - 3); }
          // a lighthouse + flags that show the wind
          const T = g.T, lh = new T.Group();
          const tower = W3.mesh(new T.CylinderGeometry(0.9, 1.3, 7, 14), W3.mat('#f4f4f4', { flat: false })); tower.position.y = 3.5; lh.add(tower);
          for (const y of [1.5, 4]) { const st = W3.mesh(new T.CylinderGeometry(1.05, 1.15, 1, 14), W3.mat('#e63946', { flat: false })); st.position.y = y; lh.add(st); }
          const lamp = new T.Mesh(new T.SphereGeometry(0.7, 12, 10), glow('#fff3a0', 1.6)); lamp.position.y = 7.6; lh.add(lamp);
          g.add(lh, -17, -0.6, -10);
          const s = g.state; s.flags = [];
          for (const [x, z] of [[-13.5, -8.5], [13.5, -8.5], [-13.5, 8.5], [13.5, 8.5]]) { const f = g.props.flag('#3fa7ff'); f.scale.setScalar(1.4); g.add(f, x, -0.6, z); s.flags.push(f); }
          w.onUpdate((dt) => { const wd = s.wind; if (Math.random() < dt * 90) w.fx.burst(U.rand(-22, 22) - wd.x * 2, U.rand(1, 9), U.rand(-16, 10), '#ffffff', 1, { speed: 0.2, life: 1.6, size: 0.07, gravity: 0.5, drag: 0, up: 0, lift: 0 }); });
        },
      }),
    ],
    init(g) {
      const s = g.state;
      s.crackT = 3; s.wv = waves(g);
      g.spawnCircle(0, 0, 3.6);
      for (const p of g.players) { p.splashed = false; p.thinkT = 0; }
    },
    update(g, dt) {
      const s = g.state;
      s.crackT -= dt;
      const solid = s.chunks.filter((k) => k.st === 0);
      if (s.crackT <= 0 && solid.length > 10) {
        s.crackT = Math.max(0.36, 0.9 - g.t * 0.014);
        const edge = solid.filter((k) => [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([dx, dy]) => { const n = isChunk(s, k.c + dx, k.r + dy); return !n || n.st >= 2; }));
        if (edge.length) { const k = U.choice(edge); k.st = 1; k.t = 0; k.m.material = s.matsCrack; g.sfx('tick'); }
      }
      let sx = 0, sz = 0, sn = 0;
      for (const k of s.chunks) {
        if (!k.m) continue;
        k.t += dt;
        if (k.st === 1) {
          const q = k.t / 1.3;
          k.m.position.set(k.x + Math.sin(g.t * 50 + k.c) * 0.05 * q, -0.65 - q * 0.08, k.z + Math.cos(g.t * 43 + k.r) * 0.05 * q);
          if (Math.random() < dt * 6) g.burst(k.x + U.rand(-0.9, 0.9), 0.1, k.z + U.rand(-0.9, 0.9), ['#ffffff', '#bfe8ff'], 1, { speed: 1, life: 0.4, size: 0.08 });
          if (k.t > 1.3) { k.st = 2; k.t = 0; g.sfx('splash'); g.burst(k.x, 0, k.z, ['#e1f5fe', '#81d4fa', '#ffffff'], 16, { speed: 5, life: 0.7, size: 0.16 }); s.wv.fire(k.x, -0.7, k.z, 2.8, '#ffffff', 0.7); }
        } else if (k.st === 2) {
          k.m.position.y = -0.73 - k.t * 2.2; k.m.rotation.x = k.tilt * k.t * 0.8; k.m.rotation.z = -k.tilt * k.t * 0.5;
          if (k.t > 1.2) { k.st = 3; k.m.visible = false; }
        }
        if (k.st <= 1) { sx += k.x; sz += k.z; sn++; }
      }
      if (sn) { s.ccx = sx / sn; s.ccz = sz / sn; } else { s.ccx = 0; s.ccz = 0; }
      // blizzard gusts
      if (s.windy) {
        const wd = s.wind; wd.t -= dt;
        if (wd.t <= 0) { wd.t = U.rand(5, 7); const a = U.rand(0, TAU), m = U.rand(2.5, 4); wd.tx = Math.cos(a) * m; wd.tz = Math.sin(a) * m * 0.6; g.sfx('whoosh'); g.pop(0, 4, -2, 'GUST ' + (Math.abs(wd.tx) > Math.abs(wd.tz) ? (wd.tx > 0 ? '→' : '←') : (wd.tz > 0 ? '↓' : '↑')), '#e0f7ff', 34); }
        wd.x += (wd.tx - wd.x) * Math.min(1, dt * 1.5); wd.z += (wd.tz - wd.z) * Math.min(1, dt * 1.5);
        for (const f of s.flags) f.rotation.y = Math.atan2(-wd.z, wd.x);
      }
      for (const p of g.players) {
        if (p.out) continue;
        g.tickTimers(p, dt);
        if (p.grounded) {
          if (p.in.ap && g.dash(p, 11, 1.4)) { p.squash = -0.2; }
          // skates bite harder when you push against your slide
          const opp = p.in.x * p.vx + p.in.y * p.vz < 0;
          const k = p.stun > 0 ? 0.6 : opp ? 4.2 : 2.4, f = 1 - Math.exp(-k * dt);
          const ix = p.stun > 0 ? 0 : p.in.x, iz = p.stun > 0 ? 0 : p.in.y;
          p.vx += (ix * 7.5 - p.vx) * f; p.vz += (iz * 7.5 - p.vz) * f;
          if (s.windy) { p.vx += s.wind.x * dt; p.vz += s.wind.z * dt; }
          const sp = Math.hypot(p.vx, p.vz); if (sp > 13) { p.vx *= 13 / sp; p.vz *= 13 / sp; }
          p.x += p.vx * dt; p.z += p.vz * dt;
          if (Math.abs(ix) + Math.abs(iz) > 0.2) p.lookX = ix;
          if (sp > 3 && Math.random() < dt * sp * 2) g.burst(p.x, 0.05, p.z, '#ffffff', 1, { speed: 1, life: 0.35, size: 0.08, gravity: 2 });
        } else { p.x += p.vx * dt; p.z += p.vz * dt; }
        p.mood = p.dashT > 0 ? 'angry' : !p.grounded ? 'wow' : Math.hypot(p.vx, p.vz) > 7 ? 'wow' : 'happy';
        const ev = g.physics(p, dt);
        if (!p.grounded && p.y < -0.8 && !p.splashed) {
          p.splashed = true; g.sfx('splash'); g.shake(8);
          g.burst(p.x, -0.6, p.z, ['#e1f5fe', '#4fc3f7', '#ffffff'], 34, { speed: 7, life: 0.9, size: 0.16 });
          s.wv.fire(p.x, -0.75, p.z, 3, '#bfe8ff', 0.8);
          g.pop(p.x, 1.5, p.z, 'SPLASH!', '#b3e5fc', 34);
        }
        if (ev === 'fall') g.eliminate(p, { fx: false });
        p.score = -Math.hypot(p.x - s.ccx, p.z - s.ccz);
      }
      g.collide(0.5, 0.9, (a, b) => { if (a.dashT > 0) b.stun = 0.25; if (b.dashT > 0) a.stun = 0.25; });
    },
    bot(g, p, dt) {
      const s = g.state, sk = g.botSkill, K = 0.03;
      p.thinkT -= dt;
      if (p.thinkT > 0 && p.mv) return p.mv;
      p.thinkT = U.lerp(0.4, 0.02, sk) * U.rand(0.7, 1.3);
      const strict = sk > 0.55;
      const safe = (x, z) => { const k = isChunk(s, Math.floor((x - IS.x0) / IS.cs), Math.floor((z - IS.z0) / IS.cs)); return !!k && (k.st === 0 || (k.st === 1 && (!strict || k.t < 0.4))); };
      const brake = U.lerp(0.3, 1.0, sk), look = U.lerp(0.35, 1.0, sk);
      let danger = false;
      for (const f of [0.25, 0.5, 0.75, 1]) if (!safe(p.x + p.vx * look * f, p.z + p.vz * look * f)) { danger = true; break; }
      let tx = s.ccx, tz = s.ccz, att = false;
      if (sk > 0.5) {
        const bad = [];
        for (let r = -1; r <= IS.rows; r++) for (let c = -1; c <= IS.cols; c++) { const k = isChunk(s, c, r); if (!k || k.st >= 1) bad.push([IS.x0 + (c + 0.5) * IS.cs, IS.z0 + (r + 0.5) * IS.cs]); }
        let bv = -1e9;
        for (const k of s.chunks) {
          if (k.st !== 0) continue;
          let cl = 1e9; for (const [bx, bz] of bad) cl = Math.min(cl, (bx - k.x) * (bx - k.x) + (bz - k.z) * (bz - k.z));
          const v = Math.min(Math.sqrt(cl), 7.8) * sk - Math.hypot(k.x - s.ccx, k.z - s.ccz) * 0.35 - Math.hypot(k.x - p.x, k.z - p.z) * 0.15;
          if (v > bv) { bv = v; tx = k.x; tz = k.z; }
        }
      }
      const homeX = tx, homeZ = tz, myD = Math.hypot(p.x - homeX, p.z - homeZ);
      const foes = g.players.filter((q) => q !== p && !q.out && q.grounded);
      if (sk > 0.5) for (const q of foes) {
        const rx = p.x - q.x, rz = p.z - q.z, rd = Math.hypot(rx, rz) || 1;
        const cv = (q.vx * rx + q.vz * rz) / rd - (p.vx * rx + p.vz * rz) / rd;
        if (rd < 150 * K && cv > 150 * K && p.dashCd <= 0 && q.dashT > 0 && safe(p.x - rx / rd * 3, p.z - rz / rd * 3) && Math.random() < sk) { p.mv = { x: -rx / rd, y: -rz / rd, a: true }; return p.mv; }
        if (rd < 170 * K && cv > 230 * K && Math.random() < sk) {
          let jx = -rz / rd, jz = rx / rd;
          if (jx * (s.ccx - p.x) + jz * (s.ccz - p.z) < 0) { jx = -jx; jz = -jz; }
          p.mv = { x: jx, y: jz, a: false }; return p.mv;
        }
      }
      if (!danger && g.t > U.lerp(4, 2, sk)) {
        let tgt = null, bd = 1e9;
        for (const q of foes) { const d = Math.hypot(p.x - q.x, p.z - q.z) - Math.hypot(q.x - s.ccx, q.z - s.ccz) * 0.6; if (d < bd) { bd = d; tgt = q; } }
        const tH = tgt ? Math.hypot(tgt.x - homeX, tgt.z - homeZ) : 0;
        if (tgt && myD < 3.4 && tH > myD - U.lerp(1.2, 0.3, sk) && tH < U.lerp(12, 6, sk)) {
          const n = U.norm(tgt.x - homeX, tgt.z - homeZ);
          const dT = Math.hypot(p.x - tgt.x, p.z - tgt.z), near = dT < 3.3, lead = 0.25 * sk;
          tx = near ? tgt.x + tgt.vx * lead : tgt.x - n.x * 2.1; tz = near ? tgt.z + tgt.vz * lead : tgt.z - n.y * 2.1;
          const dn = U.norm(tgt.x - p.x, tgt.z - p.z), lineUp = dn.x * n.x + dn.y * n.y;
          if (near && p.dashCd <= 0) {
            if (g.chance(U.lerp(0.7, 0, sk), p.thinkT)) att = true;
            else att = lineUp > U.lerp(0.2, 0.55, sk) && safe(p.x + dn.x * 6, p.z + dn.y * 6) && safe(p.x + dn.x * 3.6, p.z + dn.y * 3.6) && Math.random() < sk;
          }
        }
      }
      let dx = tx - p.x - p.vx * brake, dz = tz - p.z - p.vz * brake;
      if (s.windy) { dx -= s.wind.x * sk * 0.5; dz -= s.wind.z * sk * 0.5; }
      const ang = Math.atan2(dz, dx) + Math.sin(g.t * 2.3 + p.i * 5) * (1 - sk);
      const m = Math.hypot(dx, dz) < 0.45 ? 0 : 1;
      p.mv = { x: Math.cos(ang) * m, y: Math.sin(ang) * m, a: att && (!danger || sk < 0.5) };
      return p.mv;
    },
  });

  // ===================================================================== SHEEP HERDING
  // Fluffy sheep flee from you: get behind them and drive them into the pen in YOUR colour. BARK to scare them fast.
  const SH = { x0: -14, x1: 14, z0: -9, z1: 9, penR: 3.4, inR: 2.8 };
  function sheepMesh(g, woolC = '#fbfbf6') {
    const T = g.T, grp = new T.Group(), body = new T.Group(); grp.add(body);
    const puff = W3.geo('wool', () => new T.IcosahedronGeometry(0.32, 1)), wool = W3.mat(woolC, { rough: 1 });
    for (const [x, y, z, s] of [[0, 0.62, 0, 1.25], [0.22, 0.7, 0.12, 0.9], [-0.22, 0.68, 0.1, 0.9], [0, 0.78, -0.2, 0.95], [0, 0.66, 0.26, 0.85], [0.18, 0.6, -0.2, 0.8], [-0.2, 0.6, -0.18, 0.8]]) { const m = W3.mesh(puff, wool); m.position.set(x, y, z); m.scale.setScalar(s); body.add(m); }
    const head = W3.mesh(W3.geo('shead', () => new T.SphereGeometry(0.2, 12, 10)), W3.mat('#2b2530', { flat: false, rough: 0.6 })); head.scale.set(1, 1.05, 1.25); head.position.set(0, 0.72, 0.5); body.add(head);
    for (const sx of [-1, 1]) {
      const ear = W3.mesh(W3.geo('sear', () => new T.SphereGeometry(0.08, 8, 6)), W3.mat('#2b2530')); ear.scale.set(1.6, 0.6, 0.8); ear.position.set(sx * 0.2, 0.8, 0.45); body.add(ear);
      const eye = new T.Mesh(W3.geo('seye', () => new T.SphereGeometry(0.045, 8, 6)), W3.mat('#ffffff', { flat: false })); eye.position.set(sx * 0.09, 0.78, 0.7); body.add(eye);
    }
    const legs = [];
    for (const [x, z] of [[-0.17, 0.2], [0.17, 0.2], [-0.17, -0.2], [0.17, -0.2]]) { const l = W3.mesh(W3.geo('sleg', () => new T.CylinderGeometry(0.06, 0.05, 0.4, 6)), W3.mat('#2b2530')); l.position.set(x, 0.2, z); grp.add(l); legs.push(l); }
    grp.userData = { body, legs };
    return grp;
  }
  function newSheep(a, x, z) { return Object.assign(a, { x, z, vx: 0, vz: 0, h: 0, vh: 0, wph: U.rand(0, 6), walk: U.rand(0, 6), scared: 0, face: U.rand(0, TAU) }); }
  function sheepSpawn(g) {
    const s = g.state;
    for (let k = 0; k < 20; k++) { const x = U.rand(-7, 7), z = U.rand(-4.5, 4.5); if (!s.pond || Math.hypot(x - s.pond.x, z - s.pond.z) > s.pond.r + 1) return { x, z }; }
    return { x: 0, z: 4 };
  }
  function sheepMap(name, sky, ground, o) {
    return {
      name,
      build(g, w) {
        const s = g.state;
        w.setSky(sky);
        const gr = w.ground(ground, 160, { tile: 3 }); if (o.tint) gr.material.color.set(o.tint);
        s.drag = o.drag || 2.4; s.pond = o.pond || null;
        // fence around the field
        const fc = o.fence || '#c58d55';
        for (let x = SH.x0 + 2; x < SH.x1 - 2; x += 3.2) { g.add(g.props.fence(3.2, { color: fc }), x + 1.6, 0, SH.z0 - 0.5); g.add(g.props.fence(3.2, { color: fc }), x + 1.6, 0, SH.z1 + 0.5); }
        for (let z = SH.z0 + 2; z < SH.z1 - 2; z += 3.2) { const a = g.props.fence(3.2, { color: fc }); a.rotation.y = PI / 2; g.add(a, SH.x0 - 0.5, 0, z + 1.6); const b = g.props.fence(3.2, { color: fc }); b.rotation.y = PI / 2; g.add(b, SH.x1 + 0.5, 0, z + 1.6); }
        o.decor(g, w);
        w.cam.fixed = { pos: [0, 22, 18.5], look: [0, 0, 0.9] };
        s.wool = o.wool || '#fbfbf6';
      },
    };
  }
  MM.register({
    id: 'sheep-herding', name: 'Sheep Herding', emoji: '🐑', hue: 90, music: 'chill', three: true,
    tag: 'Herd sheep into your pen!',
    desc: 'Fluffy sheep run away from you. Get behind them and push them into the pen in YOUR colour. BARK to scare them fast, but careful: they scatter!',
    controls: 'Move · Action = BARK (scares sheep away)',
    goal: 'Most sheep penned wins!',
    duration: 45, rankBy: 'score',
    maps: [
      sheepMap('Green Meadow', 'day', 'grass', {
        decor(g, w) {
          w.scatter(() => g.props.tree({ scale: U.rand(1.4, 2.2) }), 26, 19, 34);
          const barn = g.props.house({ w: 5, d: 4, h: 3.2, color: '#c0392b', roof: '#6b2a1a' }); barn.rotation.y = 0.2; g.add(barn, 0, 0, -14);
          for (let i = 0; i < 14; i++) g.add(g.props.flowers(10, 1.6), U.rand(-12, 12), 0, U.rand(-7, 7));
          w.clouds(9, 14);
        },
      }),
      sheepMap('Sunset Pond', 'sunset', 'grass', {
        pond: { x: 0, z: 0.5, r: 2.3 },
        decor(g, w) {
          const T = g.T;
          const water = new T.Mesh(new T.CircleGeometry(2.3, 32), new T.MeshStandardMaterial({ map: W3.surfaceTexture('water', 1), roughness: 0.15, transparent: true, opacity: 0.92 }));
          water.rotation.x = -PI / 2; water.position.set(0, 0.04, 0.5); w.scene.add(water);
          w.onUpdate((dt, t) => { water.material.map.offset.x = t * 0.05; });
          for (let i = 0; i < 14; i++) { const a = i / 14 * TAU; const r = g.props.rock({ color: '#9a8a7a', scale: U.rand(0.5, 0.8) }); g.add(r, Math.cos(a) * 2.45, 0, 0.5 + Math.sin(a) * 2.45); }
          for (let i = 0; i < 5; i++) { const pad = W3.mesh(W3.geo('lily', () => new T.CylinderGeometry(0.3, 0.3, 0.03, 10)), W3.mat('#3fa34d')); g.add(pad, U.rand(-1.4, 1.4), 0.06, 0.5 + U.rand(-1.2, 1.2)); }
          w.scatter(() => g.props.tree({ scale: U.rand(1.4, 2.2), color: U.choice(['#d9822b', '#e0a030', '#b85c2e']) }), 24, 19, 34);
          // windmill
          const mill = new T.Group();
          const tower = W3.mesh(new T.CylinderGeometry(1, 1.6, 6, 8), W3.mat('#e9dcc4')); tower.position.y = 3; mill.add(tower);
          const roof = W3.mesh(new T.ConeGeometry(1.3, 1.4, 8), W3.mat('#8a3a2a')); roof.position.y = 6.7; mill.add(roof);
          const hub = new T.Group(); hub.position.set(0, 5.6, 1.3); mill.add(hub);
          for (let i = 0; i < 4; i++) { const b = W3.mesh(W3.geo('millblade', () => new T.BoxGeometry(0.5, 3.4, 0.08)), W3.mat('#f6efe0')); b.position.y = 1.8; const arm = new T.Group(); arm.rotation.z = i * PI / 2; arm.add(b); hub.add(arm); }
          g.add(mill, -9, 0, -15);
          w.onUpdate((dt) => { hub.rotation.z += dt * 0.8; });
          w.clouds(6, 14);
        },
      }),
      sheepMap('Snowy Farm', 'snow', 'snow', {
        drag: 1.3, fence: '#8a6a4a', wool: '#4a4250', tint: '#a4b6ca',
        decor(g, w) {
          w.scatter(() => g.props.pine({ snow: Math.random() < 0.6, scale: U.rand(1.5, 2.4) }), 30, 19, 34);
          const barn = g.props.house({ w: 5, d: 4, h: 3.2, color: '#a33a2a', roof: '#f4f8ff' }); g.add(barn, 8, 0, -14);
          const T = g.T;
          // a snowman
          const sm = new T.Group(), sn = W3.mat('#ffffff', { flat: false });
          for (const [y, r] of [[0.7, 0.8], [1.8, 0.58], [2.65, 0.42]]) { const b = W3.mesh(new T.SphereGeometry(r, 14, 10), sn); b.position.y = y; sm.add(b); }
          const nose = W3.mesh(new T.ConeGeometry(0.09, 0.4, 8), W3.mat('#ff7a00')); nose.rotation.x = PI / 2; nose.position.set(0, 2.65, 0.5); sm.add(nose);
          g.add(sm, -8, 0, -13);
          w.onUpdate((dt) => { if (Math.random() < dt * 30) w.fx.burst(U.rand(-25, 25), 12, U.rand(-25, 10), '#ffffff', 1, { speed: 0.3, life: 5, size: 0.08, gravity: 0.6, drag: 0.2, up: 0 }); });
        },
      }),
    ],
    init(g) {
      const s = g.state, T = g.T;
      s.wv = waves(g);
      const corners = [[SH.x0, SH.z0], [SH.x1, SH.z1], [SH.x1, SH.z0], [SH.x0, SH.z1]];
      s.pens = corners.map(([x, z], k) => ({ x, z, owner: g.players[k] || null }));
      for (const pen of s.pens) {
        const col = pen.owner ? pen.owner.color : null;
        const sa = Math.atan2(-pen.z, -pen.x);
        // coloured grass patch (quarter disc)
        const patch = new T.Mesh(new T.CircleGeometry(SH.penR, 24, -sa - PI / 4 - 0.02, PI / 2 + 0.04), new T.MeshBasicMaterial({ color: col ? col.main : '#777777', transparent: true, opacity: col ? 0.45 : 0.3, depthWrite: false }));
        patch.rotation.x = -PI / 2; patch.position.set(pen.x, 0.04, pen.z); g.scene.add(patch);
        const arc = new T.Mesh(new T.RingGeometry(SH.penR - 0.12, SH.penR + 0.05, 24, 1, -sa - PI / 4, PI / 2), new T.MeshBasicMaterial({ color: col ? col.light : '#bbbbbb', transparent: true, opacity: 0.9, depthWrite: false }));
        arc.rotation.x = -PI / 2; arc.position.set(pen.x, 0.05, pen.z); g.scene.add(arc);
        // fence posts along the arc; unowned pens are closed all round
        const n = 7;
        for (let i = 0; i <= n; i++) {
          if (col && i > 1 && i < n - 1) continue;
          const a = sa - PI / 4 + i * (PI / 2) / n;
          const post = W3.mesh(W3.geo('penpost', () => new T.BoxGeometry(0.22, 1.1, 0.22)), W3.mat(col ? col.main : '#8a8a8a')); post.position.set(pen.x + Math.cos(a) * SH.penR, 0.55, pen.z + Math.sin(a) * SH.penR); g.scene.add(post);
        }
        if (col) {
          const f = g.props.flag(col.main); f.scale.setScalar(1.5); g.add(f, pen.x + Math.cos(sa) * 1.3, 0, pen.z + Math.sin(sa) * 1.3);
          const tr = W3.mesh(W3.geo('trough', () => new T.BoxGeometry(1.4, 0.4, 0.6)), W3.mat('#8a5a36')); tr.position.set(pen.x + Math.cos(sa) * 0.6, 0.2, pen.z + Math.sin(sa) * 0.6); tr.rotation.y = -sa; g.scene.add(tr);
        } else {
          const rail = new T.Mesh(new T.TorusGeometry(SH.penR, 0.06, 4, 24, PI / 2), W3.mat('#8a8a8a')); rail.rotation.x = -PI / 2; rail.rotation.z = sa - PI / 4; rail.position.set(pen.x, 0.75, pen.z); g.scene.add(rail);
        }
      }
      s.sheep = [];
      const n = 10 + g.players.length * 2;
      for (let i = 0; i < n; i++) { const sp = sheepSpawn(g); const a = newSheep({}, sp.x, sp.z); a.obj = sheepMesh(g, s.wool); g.scene.add(a.obj); a.shadow = shadowDisc(g, 0.5, 0.25); s.sheep.push(a); }
      g.spawnCircle(0, 0, 7.5);
      for (const p of g.players) { p.barkCd = 0; p.barkT = 0; p.tgt = null; p.tgtT = 0; }
    },
    update(g, dt) {
      const s = g.state;
      for (const p of g.players) {
        p.barkCd -= dt; p.barkT -= dt;
        g.tickTimers(p, dt);
        g.move(p, dt, { speed: 7, dust: '#bfe39a' });
        g.physics(p, dt);
        g.bound(p, { x0: SH.x0 + 0.4, x1: SH.x1 - 0.4, z0: SH.z0 + 0.4, z1: SH.z1 - 0.4 }, 0.3);
        if (s.pond) g.solid(p, [{ x: s.pond.x, z: s.pond.z, r: s.pond.r }]);
        p.mood = p.barkT > 0 ? 'wow' : 'happy';
        if (p.in.ap && p.barkCd <= 0) {
          p.barkCd = 1.6; p.barkT = 0.35; p.squash = 0.3;
          g.sfx('pop'); s.wv.fire(p.x, 0.1, p.z, 5.3, p.color.light, 0.4);
          g.pop(p.x, 2.2, p.z, 'WOOF!', p.color.light, 28);
          for (const a of s.sheep) {
            if (a.h > 0) continue;
            const d = Math.hypot(a.x - p.x, a.z - p.z);
            if (d < 5.3 && d > 0) { const n = U.norm(a.x - p.x, a.z - p.z); a.vx += n.x * (12.5 - d); a.vz += n.y * (12.5 - d); a.scared = 0.6; }
          }
        }
      }
      g.collide(0.5, 0.5);
      const sh = s.sheep;
      for (let i = 0; i < sh.length; i++) {
        const a = sh[i];
        if (a.h > 0 || a.vh) {
          a.vh -= 28 * dt; a.h += a.vh * dt;
          if (a.h <= 0) { a.h = 0; if (a.vh < -7) { a.vh = 6; g.burst(a.x, 0.2, a.z, '#ffffff', 6, { speed: 3, life: 0.3, size: 0.12 }); g.sfx('tick'); } else a.vh = 0; }
        } else {
          let ax = 0, az = 0, cx = 0, cz = 0, vx = 0, vz = 0, nn = 0;
          for (let j = 0; j < sh.length; j++) {
            if (i === j) continue;
            const b = sh[j]; if (b.h > 0) continue;
            const dx = a.x - b.x, dz = a.z - b.z, d2 = dx * dx + dz * dz;
            if (d2 < 2.9) {
              nn++; cx += b.x; cz += b.z; vx += b.vx; vz += b.vz;
              if (d2 < 0.85) { const d = Math.sqrt(d2) || 0.01; ax += dx / d * (0.92 - d) * 18; az += dz / d * (0.92 - d) * 18; }
            }
          }
          if (nn) { ax += (cx / nn - a.x) * 1.2 + (vx / nn - a.vx) * 0.8; az += (cz / nn - a.z) * 1.2 + (vz / nn - a.vz) * 0.8; }
          for (const p of g.players) {
            const dx = a.x - p.x, dz = a.z - p.z, d = Math.hypot(dx, dz);
            if (d < 4.1 && d > 0) { const f = (4.1 - d) / 4.1; ax += dx / d * f * 31; az += dz / d * f * 31; a.scared = Math.max(a.scared, 0.2); }
          }
          a.wph += dt * U.rand(0.5, 1.5);
          ax += Math.cos(a.wph); az += Math.sin(a.wph * 0.7);
          const m = 1;
          if (a.x < SH.x0 + m) ax += (SH.x0 + m - a.x) * 30; if (a.x > SH.x1 - m) ax -= (a.x - (SH.x1 - m)) * 30;
          if (a.z < SH.z0 + m) az += (SH.z0 + m - a.z) * 30; if (a.z > SH.z1 - m) az -= (a.z - (SH.z1 - m)) * 30;
          if (s.pond) { const dx = a.x - s.pond.x, dz = a.z - s.pond.z, d = Math.hypot(dx, dz) || 0.01; if (d < s.pond.r + 0.9) { ax += dx / d * (s.pond.r + 0.9 - d) * 40; az += dz / d * (s.pond.r + 0.9 - d) * 40; } }
          a.vx += ax * dt; a.vz += az * dt;
          const drag = Math.exp(-s.drag * dt); a.vx *= drag; a.vz *= drag;
          const sp = Math.hypot(a.vx, a.vz), mx = a.scared > 0 ? 6.5 : 2.2;
          if (sp > mx) { a.vx *= mx / sp; a.vz *= mx / sp; }
          a.scared -= dt;
          a.x = U.clamp(a.x + a.vx * dt, SH.x0 + 0.35, SH.x1 - 0.35); a.z = U.clamp(a.z + a.vz * dt, SH.z0 + 0.35, SH.z1 - 0.35);
          if (s.pond) { const dx = a.x - s.pond.x, dz = a.z - s.pond.z, d = Math.hypot(dx, dz) || 0.01; if (d < s.pond.r + 0.35) { a.x = s.pond.x + dx / d * (s.pond.r + 0.35); a.z = s.pond.z + dz / d * (s.pond.r + 0.35); } }
          a.walk += sp * dt * 3;
          if (sp > 0.4) { let d = Math.atan2(a.vx, a.vz) - a.face; while (d > PI) d -= TAU; while (d < -PI) d += TAU; a.face += d * Math.min(1, dt * 8); }
          for (const pen of s.pens) {
            const d = Math.hypot(a.x - pen.x, a.z - pen.z);
            if (d < SH.inR) {
              if (pen.owner) {
                const o = pen.owner;
                g.addScore(o, 1, { x: a.x, y: 1.6, z: a.z });
                g.burst(a.x, 0.8, a.z, [o.color.main, o.color.light, '#ffffff'], 24, { speed: 5, life: 0.6, size: 0.14 });
                s.wv.fire(a.x, 0.1, a.z, 1.8, o.color.light, 0.4);
                g.sfx('coin');
                const sp2 = sheepSpawn(g); newSheep(a, sp2.x, sp2.z); a.h = 12; a.vh = 0;
              } else if (d < SH.penR + 0.3) { const n = U.norm(a.x - pen.x, a.z - pen.z); a.vx += n.x * 144 * dt; a.vz += n.y * 144 * dt; }
              break;
            } else if (!pen.owner && d < SH.penR + 0.3) { const n = U.norm(a.x - pen.x, a.z - pen.z); a.vx += n.x * 144 * dt; a.vz += n.y * 144 * dt; }
          }
        }
        // pose
        const u = a.obj.userData, sp = Math.hypot(a.vx, a.vz);
        a.obj.position.set(a.x, a.h, a.z); a.obj.rotation.y = a.face;
        u.body.position.y = Math.abs(Math.sin(a.walk)) * 0.08 * Math.min(1, sp);
        u.legs.forEach((l, k) => { l.rotation.x = Math.sin(a.walk + (k % 2 ? PI : 0) + (k > 1 ? PI : 0)) * 0.5 * Math.min(1, sp / 2); });
        a.shadow.position.set(a.x, 0.035, a.z); a.shadow.scale.setScalar(0.55 * Math.max(0.3, 1 - a.h / 14));
      }
    },
    bot(g, p, dt) {
      const s = g.state;
      const pen = s.pens.find((q) => q.owner === p), sk = g.botSkill;
      const live = s.sheep.filter((a) => a.h <= 0);
      p.tgtT -= dt;
      if (!p.tgt || p.tgt.h > 0 || p.tgtT <= 0) {
        p.tgtT = U.lerp(2.6, 0.5, sk) * U.rand(0.8, 1.2);
        let best = null, bv = 1e9;
        for (const a of live) {
          let nb = 0; for (const b of live) if (b !== a && Math.abs(b.x - a.x) < 2.2 && Math.abs(b.z - a.z) < 2.2) nb++;
          const v = Math.hypot(a.x - pen.x, a.z - pen.z) + Math.hypot(p.x - a.x, p.z - a.z) * 0.7 - sk * Math.min(4, nb) * 1.1 + Math.random() * U.lerp(12, 0, sk);
          if (v < bv) { bv = v; best = a; }
        }
        p.tgt = best;
      }
      const a = p.tgt;
      if (!a) return { x: 0, y: 0 };
      let cx = a.x, cz = a.z;
      if (sk > 0.5) { let n = 1; for (const b of live) if (b !== a && Math.hypot(a.x - b.x, a.z - b.z) < 2.2) { cx += b.x; cz += b.z; n++; } cx /= n; cz /= n; }
      p.seeT = (p.seeT || 0) - dt;
      if (p.seeT <= 0 || !p.seeC) { p.seeT = U.lerp(0.4, 0.02, sk) * U.rand(0.7, 1.3); p.seeC = { x: cx, z: cz }; }
      cx = p.seeC.x; cz = p.seeC.z;
      const n = U.norm(cx - pen.x, cz - pen.z);
      const back = U.lerp(2.05, 1.8, sk), bx = cx + n.x * back, bz = cz + n.y * back;
      let tx = bx, tz = bz;
      const dS = Math.hypot(p.x - cx, p.z - cz), aD = Math.atan2(p.z - cz, p.x - cx), aB = Math.atan2(n.y, n.x), dA = adiff(aB, aD);
      if (sk > 0.5) {
        const R = 4.5;
        if (Math.abs(dA) > 0.55 && dS < R + 1.45) { const wv = aD + Math.sign(dA) * Math.min(Math.abs(dA), 0.7), r = Math.max(R, dS * 0.9); tx = cx + Math.cos(wv) * r; tz = cz + Math.sin(wv) * r; }
        else if (Math.abs(dA) <= 0.55 && Math.hypot(p.x - bx, p.z - bz) < 2.2) { tx = cx - n.x * 0.7; tz = cz - n.y * 0.7; }
        else if (Math.abs(dA) > 0.55) { tx = cx + Math.cos(aB) * (R + 0.5); tz = cz + Math.sin(aB) * (R + 0.5); }
      } else {
        const dot = (p.x - cx) * -n.x + (p.z - cz) * -n.y, swing = 4.8;
        if (dot > -0.5 && dS < swing + 1) { const side = (p.x - cx) * -n.y + (p.z - cz) * n.x >= 0 ? 1 : -1; tx = cx - n.y * side * swing + n.x * 1.45; tz = cz + n.x * side * swing + n.y * 1.45; }
        else if (Math.hypot(p.x - bx, p.z - bz) < 1.7) { tx = cx - n.x * 0.5; tz = cz - n.y * 0.5; }
      }
      tx = U.clamp(tx, SH.x0 + 0.6, SH.x1 - 0.6); tz = U.clamp(tz, SH.z0 + 0.6, SH.z1 - 0.6);
      if (s.pond) { const dx = tx - s.pond.x, dz = tz - s.pond.z, d = Math.hypot(dx, dz) || 0.01; if (d < s.pond.r + 0.7) { tx = s.pond.x + dx / d * (s.pond.r + 0.7); tz = s.pond.z + dz / d * (s.pond.r + 0.7); } }
      const mv = g.steer(p, tx, tz, 1.0);
      const behind = Math.hypot(p.x - bx, p.z - bz) < 1.9, dPen = Math.hypot(cx - pen.x, cz - pen.z);
      if (sk > 0.5) { const toS = U.norm(cx - p.x, cz - p.z), al = toS.x * -n.x + toS.y * -n.y; mv.a = behind && al > 0.92 && dPen < 12.5 && dPen > 3.6 && Math.random() < sk; }
      else mv.a = Math.hypot(p.x - a.x, p.z - a.z) < 4.8 && g.chance(U.lerp(0.9, 0.3, sk / 0.5), dt);
      return mv;
    },
    hudText(g, p) { return p.score + ' 🐑'; },
  });

  // ===================================================================== BULLET SPIRAL
  // A spinning boss in the middle fires spirals, rings and bursts of glowing orbs. Three hits and you're out.
  const BS_COLS = ['#ff4fd8', '#4fd1ff', '#ffde4f', '#8cff4f', '#ff7a3d'];
  function bossMesh(g, o) {
    const T = g.T, grp = new T.Group();
    const coreM = new T.MeshStandardMaterial({ color: o.core, emissive: o.core, emissiveIntensity: 0.7, roughness: 0.3, metalness: 0.2 });
    const core = W3.mesh(new T.IcosahedronGeometry(1.5, 1), coreM); core.position.y = 1.8; grp.add(core);
    const spikes = new T.Group(); spikes.position.y = 1.8; grp.add(spikes);
    const spM = W3.mat(o.spike, { metal: 0.6, rough: 0.3 });
    for (let i = 0; i < 10; i++) { const sp = W3.mesh(W3.geo('bspike', () => new T.ConeGeometry(0.32, 1.1, 6)), spM); const a = i / 10 * TAU; sp.position.set(Math.cos(a) * 1.65, (i % 2 ? 0.4 : -0.4), Math.sin(a) * 1.65); sp.lookAt(Math.cos(a) * 4, (i % 2 ? 1.2 : -1.2), Math.sin(a) * 4); sp.rotateX(PI / 2); spikes.add(sp); }
    const rings = [];
    for (let i = 0; i < 2; i++) { const r = new T.Mesh(new T.TorusGeometry(2.4 + i * 0.4, 0.09, 8, 48), glow(o.ring, 1.2)); r.position.y = 1.8; grp.add(r); rings.push(r); }
    const eye = new T.Group(); eye.position.y = 1.8; grp.add(eye);
    const white = W3.mesh(new T.SphereGeometry(0.7, 16, 12), W3.mat('#ffffff', { flat: false, rough: 0.2 })); white.position.z = 1.0; eye.add(white);
    const pupil = new T.Mesh(new T.SphereGeometry(0.36, 12, 10), W3.mat('#15122a', { flat: false })); pupil.position.z = 1.55; eye.add(pupil);
    const base = W3.mesh(new T.CylinderGeometry(1.8, 2.3, 0.6, 24), W3.mat(o.base, { metal: 0.5, rough: 0.4 })); base.position.y = 0.3; grp.add(base);
    grp.userData = { core, coreM, spikes, rings, eye };
    return grp;
  }
  function bulletMap(name, sky, ground, o) {
    return {
      name,
      build(g, w) {
        const T = g.T, s = g.state;
        w.setSky(sky);
        s.R = o.R || 11; s.speed = o.speed || 1; s.pillars = [];
        if (o.below) w.liquid(o.below, 240, -2.5);
        if (o.ground) w.ground(o.ground, 200, { tile: 4, y: o.groundY || 0 });
        w.island(ground, s.R + 0.6, 2.2, o.side || '#3a3550');
        const rim = new T.Mesh(new T.TorusGeometry(s.R + 0.6, 0.12, 8, 80), glow(o.rim, 1.3)); rim.rotation.x = PI / 2; rim.position.y = 0.05; w.scene.add(rim);
        const inner = new T.Mesh(new T.RingGeometry(5.8, 6.0, 64), new T.MeshBasicMaterial({ color: o.rim, transparent: true, opacity: 0.35, depthWrite: false })); inner.rotation.x = -PI / 2; inner.position.y = 0.03; w.scene.add(inner);
        s.boss = bossMesh(g, o.boss); w.scene.add(s.boss);
        g.floorAt = (x, z) => (Math.hypot(x, z) <= s.R + 0.6 ? 0 : null);
        o.decor(g, w);
        w.cam.fixed = { pos: [0, 19, 16.5], look: [0, 0, 0.6] };
      },
    };
  }
  MM.register({
    id: 'bullet-spiral', name: 'Bullet Spiral', emoji: '🌀', hue: 260, music: 'epic', three: true,
    tag: 'Dodge the bullet storm!',
    desc: 'A spinning boss in the middle fires spirals, rings and bursts of glowing orbs that get crazier over time. Run through the gaps! Three hits and you are out.',
    controls: 'Move · Action = DASH (with a tiny shield)',
    goal: 'Last one standing wins!',
    duration: 45, rankBy: 'survival',
    maps: [
      bulletMap('Star Core', 'space', 'metal', {
        rim: '#4fd1ff', side: '#2a2f45', boss: { core: '#b388ff', spike: '#d9d4ff', ring: '#4fd1ff', base: '#4a4f6a' },
        decor(g, w) {
          const T = g.T;
          const planet = new T.Mesh(new T.SphereGeometry(16, 32, 24), W3.mat('#ff7ab6', { flat: false, emissive: '#5a1a4a', ei: 0.5 })); planet.position.set(32, 6, -70); w.scene.add(planet);
          const ring = new T.Mesh(new T.RingGeometry(20, 27, 64), new T.MeshBasicMaterial({ color: '#ffd1ec', transparent: true, opacity: 0.5, side: T.DoubleSide, fog: false })); ring.position.copy(planet.position); ring.rotation.set(1.2, 0.3, 0); w.scene.add(ring);
          w.scatter(() => { const r = g.props.rock({ color: '#8a85a8', scale: U.rand(1.5, 4) }); r.position.y = U.rand(-8, -3); return r; }, 20, 16, 40);
          for (let i = 0; i < 8; i++) { const a = i / 8 * TAU; const l = g.props.lamp({ color: '#8ae6ff' }); g.add(l, Math.cos(a) * 11.4, 0, Math.sin(a) * 11.4); }
        },
      }),
      bulletMap('Haunted Crypt', 'night', 'stone', {
        rim: '#9dff6a', side: '#3a3a44', ground: 'dirt', groundY: -2.2, boss: { core: '#6aff9d', spike: '#4a4a58', ring: '#9dff6a', base: '#4a4450' },
        decor(g, w) {
          const s = g.state, T = g.T;
          // tombstones: bullets can't pass them (hide behind!)
          for (let i = 0; i < 5; i++) {
            const a = i / 5 * TAU + 0.3, x = Math.cos(a) * 7.6, z = Math.sin(a) * 7.6;
            const tomb = new T.Group();
            const slab = W3.mesh(W3.geo('tomb', () => new T.BoxGeometry(1.5, 1.8, 0.5)), W3.mat('#8d8f9e')); slab.position.y = 0.9; tomb.add(slab);
            const top = W3.mesh(W3.geo('tombtop', () => new T.CylinderGeometry(0.75, 0.75, 0.5, 14, 1, false, 0, PI)), W3.mat('#8d8f9e')); top.rotation.z = PI / 2; top.rotation.y = PI / 2; top.position.y = 1.8; tomb.add(top);
            const cross = W3.mesh(W3.geo('tombx', () => new T.BoxGeometry(0.5, 0.12, 0.06)), W3.mat('#5a5c6a')); cross.position.set(0, 1.4, 0.27); tomb.add(cross);
            const cross2 = W3.mesh(W3.geo('tombx2', () => new T.BoxGeometry(0.12, 0.7, 0.06)), W3.mat('#5a5c6a')); cross2.position.set(0, 1.35, 0.27); tomb.add(cross2);
            tomb.rotation.y = -a + PI / 2; g.add(tomb, x, 0, z);
            s.pillars.push({ x, z, r: 0.85 });
          }
          w.scatter(() => g.props.tree({ color: '#3a2f4a', scale: U.rand(1.5, 2.4) }), 20, 15, 30);
          for (let i = 0; i < 8; i++) { const a = i / 8 * TAU + 0.2; const t = g.props.torch(); t.scale.setScalar(1.5); g.add(t, Math.cos(a) * 12.2, 0, Math.sin(a) * 12.2); }
          w.point('#9dff6a', 1.0, 30, 0, 6, 0);
          w.scene.add(new T.AmbientLight('#8a7fc0', 0.3));
          w.onUpdate((dt) => { if (Math.random() < dt * 10) w.fx.burst(U.rand(-14, 14), 0.2, U.rand(-14, 8), ['#9dff6a', '#c9ffb0'], 1, { speed: 0.3, life: 2.5, size: 0.08, gravity: -0.6, up: 1 }); });
        },
      }),
      bulletMap('Volcano Heart', 'lava', 'stone', {
        R: 9.5, speed: 0.92, below: 'lava', rim: '#ffb000', side: '#4a2a20', boss: { core: '#ff5a00', spike: '#3a2620', ring: '#ffd24a', base: '#3a2620' },
        decor(g, w) {
          w.scatter(() => g.props.rock({ color: '#3a2620', scale: U.rand(1.5, 3.5) }), 18, 14, 30);
          for (let i = 0; i < 6; i++) { const a = i / 6 * TAU; const t = g.props.torch(); t.scale.setScalar(1.6); g.add(t, Math.cos(a) * 10.6, 0, Math.sin(a) * 10.6); }
          w.onUpdate((dt) => { if (Math.random() < dt * 25) w.fx.burst(U.rand(-25, 25), -2.3, U.rand(-25, 10), ['#ffb000', '#ff5a00', '#ffe27a'], 1, { speed: 0.5, life: 2.5, size: 0.12, gravity: -1.5, up: 1 }); });
        },
      }),
    ],
    init(g) {
      const s = g.state, T = g.T;
      s.bullets = []; s.pat = -1; s.patT = 1.6; s.fireT = 0; s.spin = 0; s.charge = 1; s.dir = 1;
      const MAX = 520;
      const geoB = W3.geo('bsorb', () => new T.SphereGeometry(1, 10, 8));
      s.imCore = new T.InstancedMesh(geoB, new T.MeshBasicMaterial({ color: '#ffffff' }), MAX);
      s.imGlow = new T.InstancedMesh(geoB, new T.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.35, depthWrite: false, blending: T.AdditiveBlending }), MAX);
      for (const im of [s.imCore, s.imGlow]) { im.instanceMatrix.setUsage(T.DynamicDrawUsage); im.frustumCulled = false; const c = new T.Color(); for (let i = 0; i < MAX; i++) im.setColorAt(i, c.set('#ffffff')); im.count = 0; g.scene.add(im); }
      s.dummy = new T.Object3D(); s.col = new T.Color(); s.MAX = MAX;
      s.wv = waves(g);
      g.spawnCircle(0, 0, 7.2);
      for (const p of g.players) {
        Object.assign(p, { lives: 3, inv: 1, thinkT: 0, mv: { x: 0, y: 0 }, hitT: 0 });
        const sh = new T.Mesh(W3.geo('bshield', () => new T.SphereGeometry(0.85, 16, 12)), new T.MeshBasicMaterial({ color: '#b388ff', transparent: true, opacity: 0.35, depthWrite: false }));
        sh.position.y = 0.6; sh.visible = false; p.obj.add(sh); p.shield = sh;
      }
    },
    update(g, dt) {
      const s = g.state;
      const L = Math.min(5, Math.floor(g.t / 8));
      s.patT -= dt; s.charge = Math.max(0, s.charge - dt);
      if (s.patT <= 0) {
        s.pat = s.pat < 0 ? 0 : U.choice([0, 1, 2, 3, 4].filter((k) => k !== s.pat && k < 2 + L));
        s.patT = U.rand(4, 5.5); s.charge = 0.6; s.dir = Math.random() < 0.5 ? 1 : -1; s.fireT = 0.6;
        g.sfx('spin');
      }
      s.fireT -= dt; s.spin += dt * 1.7 * s.dir;
      const sp = (3.6 + L * 0.48) * s.speed;
      const fire = (a, v, col, r = 0.2) => { if (s.bullets.length < s.MAX) s.bullets.push({ x: Math.cos(a) * 2.3, z: Math.sin(a) * 2.3, vx: Math.cos(a) * v, vz: Math.sin(a) * v, r, col }); };
      if (s.fireT <= 0 && s.charge <= 0) {
        switch (s.pat) {
          case 0: { const arms = 3 + Math.floor(L / 2); for (let k = 0; k < arms; k++) fire(s.spin * 1.3 + k * TAU / arms, sp, 0); s.fireT = 0.11; break; }
          case 1: { const n = 16 + L * 3, gap = U.randi(0, n - 1); for (let k = 0; k < n; k++) if (Math.abs(k - gap) > 1) fire(s.spin + k * TAU / n, sp * 0.9, 1, 0.23); s.fireT = Math.max(0.55, 1.0 - L * 0.08); g.sfx('shoot'); break; }
          case 2: { const al = g.alive(); if (al.length) { const q = U.choice(al); const a = Math.atan2(q.z, q.x); const n = 3 + Math.floor(L / 2); for (let k = 0; k < n; k++) fire(a + (k - (n - 1) / 2) * 0.13, sp * 1.35, 2, 0.18); } s.fireT = 0.6; g.sfx('zap'); break; }
          case 3: { for (let k = 0; k < 2; k++) { fire(s.spin * 1.6 + k * PI, sp, 3); fire(-s.spin * 1.6 + k * PI + 0.5, sp, 3); } s.fireT = 0.13; break; }
          case 4: { const n = 22 + L * 2; for (let k = 0; k < n; k++) fire(s.spin + k * TAU / n, sp * (k % 2 ? 0.7 : 1.05), 4, 0.18); s.fireT = Math.max(0.7, 1.1 - L * 0.06); g.sfx('shoot'); break; }
        }
      }
      for (let i = s.bullets.length - 1; i >= 0; i--) {
        const b = s.bullets[i];
        b.x += b.vx * dt; b.z += b.vz * dt;
        let dead = b.x * b.x + b.z * b.z > (s.R + 3) * (s.R + 3);
        for (const pl of s.pillars) if (!dead && (b.x - pl.x) ** 2 + (b.z - pl.z) ** 2 < (pl.r + b.r) ** 2) { dead = true; if (Math.random() < 0.5) g.burst(b.x, 0.6, b.z, BS_COLS[b.col], 3, { speed: 2, life: 0.3, size: 0.1 }); }
        if (dead) s.bullets.splice(i, 1);
      }
      for (const p of g.players) {
        if (p.out) { p.shield.visible = false; continue; }
        p.inv -= dt; p.hitT -= dt;
        g.tickTimers(p, dt);
        if (p.in.ap && g.dash(p, 12, 1.4)) p.inv = Math.max(p.inv, 0.3);
        g.move(p, dt, { speed: 6.6, accel: 16, dust: '#b9b2dc' });
        g.physics(p, dt);
        g.bound(p, { r: s.R - 0.2 }, 0.2);
        g.solid(p, [{ x: 0, z: 0, r: 2.1 }].concat(s.pillars));
        p.shield.visible = p.dashT > -0.05 && p.inv > 0 && p.hitT <= 0;
        p.hidden = p.inv > 0 && p.hitT < 1.2 && p.hitT > -0.5 && Math.sin(g.t * 36) > 0.3 && !p.shield.visible;
        p.mood = p.hitT > 0 ? 'dizzy' : p.dashT > 0 ? 'angry' : 'wow';
        if (p.inv <= 0) {
          for (let i = s.bullets.length - 1; i >= 0; i--) {
            const b = s.bullets[i], dx = b.x - p.x, dz = b.z - p.z, rr = b.r + 0.32;
            if (dx * dx + dz * dz < rr * rr) {
              s.bullets.splice(i, 1);
              p.lives--; p.inv = 1.6; p.hitT = 0.45; p.squash = 0.4;
              g.burst(p.x, 0.8, p.z, [BS_COLS[b.col], '#ffffff', p.color.light], 22, { speed: 6, life: 0.5, size: 0.14 });
              g.sfx('hit'); g.shake(8);
              if (p.lives <= 0) { p.hidden = false; g.eliminate(p); } else g.pop(p.x, 2, p.z, 'OUCH!', '#ff8fa3', 30);
              break;
            }
          }
        }
        p.score = p.lives;
      }
      g.collide(0.45, 0.4);
      // boss look
      const B = s.boss.userData, col = s.pat >= 0 ? BS_COLS[s.pat] : '#b388ff';
      B.coreM.emissive.set(col); B.coreM.color.set(col); B.coreM.emissiveIntensity = 0.5 + s.charge * 1.2 + 0.15 * Math.sin(g.t * 8);
      const pul = 1 + 0.05 * Math.sin(g.t * 8) + s.charge * 0.25; B.core.scale.setScalar(pul);
      B.spikes.rotation.y = s.spin * 1.3; B.rings[0].rotation.set(PI / 2 + Math.sin(g.t) * 0.3, g.t * 0.7, 0); B.rings[1].rotation.set(PI / 2 + Math.cos(g.t * 0.8) * 0.35, -g.t, 0);
      const tgt = g.nearest({ x: 0, z: 0 }, g.alive());
      if (tgt) { const a = Math.atan2(tgt.x, tgt.z); B.eye.rotation.y += adiff(a, B.eye.rotation.y) * Math.min(1, dt * 6); }
      if (s.charge > 0 && Math.random() < dt * 40) { const a = U.rand(0, TAU); g.burst(Math.cos(a) * 3, 1.8, Math.sin(a) * 3, col, 1, { speed: 2, life: 0.4, size: 0.12, gravity: 0 }); }
      // bullets -> instances
      const d = s.dummy;
      for (let i = 0; i < s.bullets.length; i++) {
        const b = s.bullets[i]; s.col.set(BS_COLS[b.col]);
        d.position.set(b.x, 0.62, b.z); d.scale.setScalar(b.r); d.updateMatrix(); s.imCore.setMatrixAt(i, d.matrix); s.imCore.setColorAt(i, s.col);
        d.scale.setScalar(b.r * 1.9); d.updateMatrix(); s.imGlow.setMatrixAt(i, d.matrix); s.imGlow.setColorAt(i, s.col);
      }
      for (const im of [s.imCore, s.imGlow]) { im.count = s.bullets.length; im.instanceMatrix.needsUpdate = true; if (im.instanceColor) im.instanceColor.needsUpdate = true; }
    },
    bot(g, p, dt) {
      const s = g.state;
      p.thinkT -= dt;
      if (p.thinkT > 0) return p.mv;
      const sk = Math.pow(g.botSkill, 0.9), PX = 41.7;
      p.thinkT = U.lerp(0.26, 0.03, sk) * U.rand(0.7, 1.3);
      const spd = 6.5, look = U.lerp(0.12, 0.42, sk), rad = U.lerp(2.9, 5.5, sk);
      const near = s.bullets.filter((b) => Math.abs(b.x - p.x) < rad && Math.abs(b.z - p.z) < rad);
      const taus = sk > 0.5 ? [look * 0.25, look * 0.55, look] : [look * 0.4, look];
      const N = sk > 0.5 ? 16 : 8, want = s.R * U.lerp(0.56, 0.62, sk);
      let best = { x: 0, y: 0 }, bs = 1e18;
      for (let k = -1; k < N; k++) {
        const dx = k < 0 ? 0 : Math.cos(k * TAU / N), dz = k < 0 ? 0 : Math.sin(k * TAU / N);
        let pen = 0;
        for (const tau of taus) {
          const px = p.x + dx * spd * tau, pz = p.z + dz * spd * tau, wgt = 1 + (look - tau) * 4;
          for (const b of near) {
            const ex = b.x + b.vx * tau - px, ez = b.z + b.vz * tau - pz;
            const d2 = ex * ex + ez * ez, R = b.r + 0.32 + U.lerp(0.15, 0.45, sk);
            if (d2 < R * R) { const d = Math.sqrt(d2); pen += ((R - d) * PX) ** 2 * wgt; }
          }
          const dc = Math.hypot(px, pz);
          if (dc > s.R - 1) pen += 800;
          for (const pl of s.pillars) if (Math.hypot(px - pl.x, pz - pl.z) < pl.r + 0.4) pen += 300;
          pen += Math.abs(dc - want) * PX * 0.6;
        }
        pen += Math.random() * 900 * (1 - sk);
        if (pen < bs) { bs = pen; best = { x: dx, y: dz }; }
      }
      if (sk < 0.5 && bs > 600 && Math.random() < U.lerp(0.35, 0, sk / 0.5)) best = { x: 0, y: 0 };
      const hitSoon = near.some((b) => { const ex = b.x + b.vx * 0.12 - p.x, ez = b.z + b.vz * 0.12 - p.z; return ex * ex + ez * ez < (b.r + 0.4) ** 2; });
      p.mv = { x: best.x, y: best.y, a: (p.dashCd || 0) <= 0 && p.inv <= 0 && (sk > 0.4 ? hitSoon && bs > 300 : bs > 1400 && Math.random() < 0.3) && Math.random() < U.lerp(0.2, 1, sk) };
      return p.mv;
    },
    hudText(g, p) { return p.out ? 'OUT' : hearts(p.lives); },
  });

  // ===================================================================== BALLOON JOUST
  // Flap to fly in 3D! Bonk someone from ABOVE to pop a balloon. Touch the sea or the storm and you lose one too.
  const BJ = { R: 12, STORM: 9.2, TOP: 10, GR: 14 };
  function floatIsland(g, r, top, side) {
    const T = g.T, grp = new T.Group();
    const tm = new T.MeshStandardMaterial({ map: W3.surfaceTexture(top, 1), roughness: 0.85 });
    const isl = new T.Mesh(new T.CylinderGeometry(r, r * 0.9, 0.6, 20), [W3.mat(side), tm, W3.mat(side)]); isl.position.y = -0.3; isl.castShadow = true; isl.receiveShadow = true; grp.add(isl);
    const under = W3.mesh(new T.ConeGeometry(r * 0.88, r * 1.3, 9), W3.mat(side)); under.rotation.x = PI; under.position.y = -0.6 - r * 0.65; grp.add(under);
    return grp;
  }
  function bjMap(name, sky, o) {
    return {
      name,
      build(g, w) {
        const T = g.T, s = g.state;
        w.setSky(sky);
        w.liquid(o.sea, 260, 0);
        s.lava = o.sea === 'lava'; s.plats = o.plats; s.vents = o.vents || []; s.storm = !!o.lightning;
        for (const pl of s.plats) { const isl = floatIsland(g, pl.r, o.top, o.side); g.add(isl, pl.x, pl.y, pl.z); if (o.platDecor) o.platDecor(g, pl); }
        // storm ceiling: a ring of dark clouds overhead
        const cm = W3.mat(o.cloud || '#5a6078', { rough: 1, flat: false, emissive: '#20243a', ei: 0.5 });
        for (let i = 0; i < 16; i++) { const a = i / 16 * TAU; const c = g.props.cloud({ scale: U.rand(1.2, 1.8) }); c.traverse((m) => { if (m.isMesh) { m.material = cm; m.castShadow = false; } }); c.position.set(Math.cos(a) * U.rand(8, 14), BJ.STORM + 2.6 + U.rand(0, 1), Math.sin(a) * U.rand(6, 10) - 6); c.rotation.y = U.rand(0, TAU); w.scene.add(c); }
        // border buoys
        for (let i = 0; i < 14; i++) { const a = i / 14 * TAU; const b = W3.mesh(W3.geo('buoy', () => new T.SphereGeometry(0.35, 10, 8)), W3.mat(i % 2 ? '#ffffff' : (o.buoy || '#ff4d6d'), { flat: false })); b.position.set(Math.cos(a) * (BJ.R + 0.8), 0.1, Math.sin(a) * (BJ.R + 0.8)); w.scene.add(b); }
        for (const v of s.vents) {
          const ring = floorRing(g, 0.9, 1.4, '#ffd24a', 0.9); ring.position.set(v.x, 0.08, v.z);
          const col = new T.Mesh(new T.CylinderGeometry(1.4, 1.4, 9, 16, 1, true), new T.MeshBasicMaterial({ color: '#ffb000', transparent: true, opacity: 0.12, depthWrite: false, side: T.DoubleSide })); col.position.set(v.x, 4.5, v.z); w.scene.add(col);
        }
        o.decor(g, w);
        w.cam.fixed = { pos: [0, 12.8, 21.5], look: [0, 3.9, -1.5] };
      },
    };
  }
  function bjPop(g, b, a) {
    const s = g.state;
    if (b.balloons <= 0) return;
    b.balloons--; b.inv = 1.6; b.vy = Math.min(b.vy, -4);
    const bl = b.bal[b.balloons]; bl.visible = false;
    const bx = b.x, by = b.y + 2.0, bz = b.z;
    g.sfx('pop'); g.shake(6);
    g.burst(bx, by, bz, [b.color.main, b.color.light, '#ffffff'], 26, { speed: 6, life: 0.6, size: 0.14, gravity: 6 });
    s.wv.fire(bx, by, bz, 1.6, b.color.light, 0.35);
    g.pop(bx, by + 0.8, bz, 'POP!', a ? a.color.light : '#ffffff', 34);
    if (a) { a.pops++; a.squash = 0.4; }
    if (b.balloons <= 0) { b.falling = true; b.vy = 2; g.sfx('lose'); g.pop(b.x, b.y + 2.6, b.z, 'FALLING!', b.color.light, 30); }
  }
  MM.register({
    id: 'balloon-joust', name: 'Balloon Joust', emoji: '🎈', hue: 195, music: 'action', three: true,
    tag: 'Pop balloons from above!',
    desc: 'Flap your little wings to fly! Everyone has three balloons. Bonk someone from ABOVE to pop one of theirs. Touch the sea or the storm clouds and you lose one too. No balloons left and you fall!',
    controls: 'Move = fly around · Tap Action = FLAP (up!)',
    goal: 'Last flyer with balloons wins!',
    duration: 45, rankBy: 'survival',
    maps: [
      bjMap('Sky Harbor', 'day', {
        sea: 'water', top: 'grass', side: '#8a6a4a',
        plats: [{ x: -6, z: 1.5, y: 3.6, r: 2.2 }, { x: 6, z: 1.5, y: 3.6, r: 2.2 }, { x: 0, z: -4.5, y: 6.3, r: 2.4 }],
        platDecor(g, pl) { const t = g.props.palm({ scale: 0.8 }); g.add(t, pl.x + pl.r * 0.55, pl.y, pl.z - pl.r * 0.4); },
        decor(g, w) {
          const T = g.T, lh = new T.Group();
          const tower = W3.mesh(new T.CylinderGeometry(0.9, 1.3, 8, 14), W3.mat('#f4f4f4', { flat: false })); tower.position.y = 4; lh.add(tower);
          for (const y of [1.6, 4.6]) { const st = W3.mesh(new T.CylinderGeometry(1.05, 1.15, 1, 14), W3.mat('#e63946', { flat: false })); st.position.y = y; lh.add(st); }
          const lamp = new T.Mesh(new T.SphereGeometry(0.7, 12, 10), glow('#fff3a0', 1.6)); lamp.position.y = 8.6; lh.add(lamp);
          const rock = W3.mesh(new T.CylinderGeometry(2.4, 3, 1.4, 10), W3.mat('#8d8f9e')); rock.position.y = -0.3; lh.add(rock);
          g.add(lh, -17, 0, -12);
          // a boat
          const boat = new T.Group();
          const hull = W3.mesh(new T.BoxGeometry(4, 0.9, 1.6), W3.mat('#a0612e')); hull.position.y = 0.3; boat.add(hull);
          const mast = W3.mesh(new T.CylinderGeometry(0.08, 0.08, 4, 6), W3.mat('#6b4423')); mast.position.y = 2.6; boat.add(mast);
          const sail = W3.mesh(new T.BoxGeometry(0.06, 2.6, 2), W3.mat('#ffffff')); sail.position.set(0.3, 2.8, 0); sail.rotation.y = PI / 2; boat.add(sail);
          g.add(boat, 17, 0, -9).rotation.y = 0.4;
          w.clouds(8, 12);
        },
      }),
      bjMap('Volcano Vents', 'lava', {
        sea: 'lava', top: 'stone', side: '#3a2620', cloud: '#3a2a2a', buoy: '#ffb000',
        plats: [{ x: -6.5, z: 2, y: 3.4, r: 2.1 }, { x: 6.5, z: -1, y: 4.2, r: 2.1 }],
        vents: [{ x: -1.5, z: 4.5 }, { x: 2.5, z: -5.5 }, { x: -7, z: -5 }],
        decor(g, w) {
          const T = g.T;
          for (const [x, z, sc] of [[-20, -16, 1.3], [19, -14, 1]]) { const v = new T.Group(); const cone = W3.mesh(new T.CylinderGeometry(2, 7, 9, 12), W3.mat('#3a2620')); cone.position.y = 3.5; v.add(cone); const top = new T.Mesh(new T.CylinderGeometry(1.9, 1.9, 0.3, 12), glow('#ff6a00', 1.5)); top.position.y = 8; v.add(top); v.scale.setScalar(sc); g.add(v, x, -1, z); }
          w.scatter(() => g.props.rock({ color: '#3a2620', scale: U.rand(1.5, 3.5) }), 14, 15, 28);
          const s = g.state;
          w.onUpdate((dt) => {
            for (const v of s.vents) if (Math.random() < dt * 18) w.fx.burst(v.x + U.rand(-1, 1), 0.3, v.z + U.rand(-1, 1), ['#ffb000', '#ff5a00', '#ffe27a'], 1, { speed: 0.5, life: 1.4, size: 0.14, gravity: -7, up: 1 });
            if (Math.random() < dt * 15) w.fx.burst(U.rand(-25, 25), 0, U.rand(-25, 10), ['#ffb000', '#ff5a00'], 1, { speed: 0.5, life: 2, size: 0.12, gravity: -1.5, up: 1 });
          });
        },
      }),
      bjMap('Thunder Storm', 'storm', {
        sea: 'water', top: 'stone', side: '#5a5c6a', cloud: '#40465a', lightning: true,
        plats: [{ x: -5, z: -2, y: 4.4, r: 2.3 }, { x: 5.5, z: 2.5, y: 3.2, r: 2.1 }],
        decor(g, w) {
          w.scatter(() => g.props.rock({ color: '#5a5c6a', scale: U.rand(2, 4) }), 10, 16, 28);
          const s = g.state, T = g.T; s.bolts = [];
          for (let i = 0; i < 3; i++) {
            const warn = floorRing(g, 1.2, 1.6, '#ffe23e', 0); warn.position.y = 0.1;
            const bolt = new T.Mesh(new T.CylinderGeometry(0.25, 0.45, 16, 8), new T.MeshBasicMaterial({ color: '#fffbd0', transparent: true, opacity: 0 })); bolt.visible = false; w.scene.add(bolt);
            s.bolts.push({ warn, bolt, t: 99, x: 0, z: 0, struck: true });
          }
          s.boltT = 3;
          w.onUpdate((dt) => { if (Math.random() < dt * 60) w.fx.burst(U.rand(-20, 20), U.rand(4, 14), U.rand(-18, 10), '#bfd8ff', 1, { speed: 0.2, life: 0.6, size: 0.06, gravity: 26, drag: 0, up: 0 }); });
        },
      }),
    ],
    init(g) {
      const s = g.state, T = g.T;
      s.wv = waves(g);
      g.spawnCircle(0, 2, 6.5);
      g.players.forEach((p, k) => {
        Object.assign(p, { y: k % 2 ? 6 : 4.2, vy: 0, balloons: 3, inv: 1.5, flap: 0, falling: false, pops: 0, flapCd: 0, err: 0, grounded: false, ring: false });
        p.bal = [];
        for (let i = 0; i < 3; i++) {
          const b = new T.Group();
          const sph = W3.mesh(W3.geo('bjball', () => new T.SphereGeometry(0.34, 16, 12)), W3.mat(p.color.main, { flat: false, rough: 0.25, emissive: p.color.dark, ei: 0.25 })); sph.scale.y = 1.2; b.add(sph);
          const shine = new T.Mesh(W3.geo('bjshine', () => new T.SphereGeometry(0.08, 8, 6)), W3.mat('#ffffff', { flat: false })); shine.position.set(-0.12, 0.15, 0.25); b.add(shine);
          const str = new T.Mesh(W3.geo('bjstr', () => new T.CylinderGeometry(0.012, 0.012, 0.75, 4)), W3.mat('#eeeeee')); str.position.y = -0.75; b.add(str);
          b.position.set((i - 1) * 0.42, 1.75 + (i === 1 ? 0.18 : 0), -0.15); b.rotation.z = -(i - 1) * 0.25;
          p.obj.add(b); p.bal.push(b);
        }
        p.wings = [-1, 1].map((sx) => {
          const pv = new T.Group(); pv.position.set(sx * 0.32, 0.72, -0.3);
          const wg = W3.mesh(W3.geo('bjwing', () => new T.SphereGeometry(0.3, 10, 8)), W3.mat('#ffffff', { flat: false, rough: 0.6 })); wg.scale.set(1.5, 0.35, 0.9); wg.position.x = sx * 0.4; pv.add(wg);
          p.obj.userData.body.add(pv); return pv;
        });
        p.shadow = shadowDisc(g, 0.55, 0.3);
      });
    },
    update(g, dt) {
      const s = g.state;
      // lightning (Thunder Storm)
      if (s.storm) {
        s.boltT -= dt;
        if (s.boltT <= 0) {
          s.boltT = U.rand(1.6, 2.6);
          const b = s.bolts.find((q) => q.t > 1.6);
          const al = g.players.filter((p) => !p.out && !p.falling);
          if (b && al.length) { const q = U.choice(al); b.x = U.clamp(q.x + U.rand(-1.5, 1.5), -10, 10); b.z = U.clamp(q.z + U.rand(-1.5, 1.5), -9, 9); b.t = 0; b.struck = false; }
        }
        for (const b of s.bolts) {
          b.t += dt;
          b.warn.position.set(b.x, 0.1, b.z);
          b.warn.material.opacity = b.t < 1.3 ? 0.4 + 0.4 * Math.sin(b.t * 20) : 0;
          if (b.t < 1.3) { b.warn.scale.setScalar(1.3 - b.t * 0.4); }
          if (b.t >= 1.3 && !b.struck) {
            b.struck = true; g.sfx('zap'); g.shake(10);
            g.burst(b.x, 0.3, b.z, ['#fffbd0', '#bfe8ff', '#ffffff'], 30, { speed: 8, life: 0.5, size: 0.14 });
            s.wv.fire(b.x, 0.1, b.z, 3, '#fffbd0', 0.5);
            for (const p of g.players) if (!p.out && !p.falling && Math.hypot(p.x - b.x, p.z - b.z) < 1.7 && p.inv <= 0) { g.pop(p.x, p.y + 3, p.z, 'ZAPPED!', '#fff59d', 30); bjPop(g, p, null); }
          }
          b.bolt.visible = b.t >= 1.3 && b.t < 1.55;
          if (b.bolt.visible) { b.bolt.position.set(b.x + U.rand(-0.1, 0.1), 8, b.z); b.bolt.material.opacity = 1 - (b.t - 1.3) * 4; b.bolt.rotation.z = U.rand(-0.06, 0.06); }
        }
      }
      for (const p of g.players) {
        if (p.out) { p.shadow.visible = false; continue; }
        p.flap = Math.max(0, p.flap - dt);
        p.wings.forEach((wg, k) => { const sx = k ? 1 : -1; wg.rotation.z = sx * (p.flap > 0 ? 0.9 * Math.sin(p.flap * 30) : -0.3 + Math.sin(g.t * 8 + p.i) * 0.15); });
        if (p.falling) {
          p.vy -= 30 * dt; p.y += p.vy * dt; p.x += p.vx * dt; p.z += p.vz * dt; p.mood = 'dizzy';
          if (p.y < 0.2) {
            g.burst(p.x, 0.2, p.z, s.lava ? ['#ff5a00', '#ffb000', '#ffe27a'] : ['#ffffff', '#81d4fa'], 34, { speed: 7, life: 0.8, size: 0.16 });
            s.wv.fire(p.x, 0.1, p.z, 3, '#ffffff', 0.6); g.sfx('splash');
            p.y = 0; g.eliminate(p, { fx: false }); p.shadow.visible = false;
          }
          p.shadow.position.set(p.x, 0.08, p.z);
          continue;
        }
        p.inv -= dt;
        if (p.in.ap) {
          p.vy = Math.min(8.8, Math.max(p.vy, -1.6) + 6.4); p.flap = 0.22; p.squash = 0.2; p.grounded = false;
          if (!p.bot || Math.random() < 0.3) g.sfx('jump');
          g.burst(p.x, p.y + 0.3, p.z, ['#ffffff', p.color.light], 4, { speed: 2, life: 0.35, size: 0.1, gravity: 4 });
        }
        const air = p.grounded ? 0.6 : 1;
        p.vx += p.in.x * 18 * air * dt; p.vz += p.in.y * 18 * air * dt;
        const dr = Math.exp(-(p.grounded ? 4 : 1.3) * dt); p.vx *= dr; p.vz *= dr;
        const hs = Math.hypot(p.vx, p.vz); if (hs > 6.6) { p.vx *= 6.6 / hs; p.vz *= 6.6 / hs; }
        if (!p.grounded) p.vy = Math.max(-12, p.vy - BJ.GR * dt);
        for (const v of s.vents) if (Math.hypot(p.x - v.x, p.z - v.z) < 1.5) { p.vy = Math.min(9, p.vy + 30 * dt); p.grounded = false; if (Math.random() < dt * 20) g.burst(p.x, p.y, p.z, ['#ffb000', '#ffe27a'], 1, { speed: 1, life: 0.4, size: 0.1, gravity: -4 }); }
        const py = p.y;
        p.x += p.vx * dt; p.z += p.vz * dt; p.y += p.vy * dt;
        g.bound(p, { r: BJ.R }, 0.5);
        if (Math.abs(p.in.x) + Math.abs(p.in.y) > 0.2) p.lookX = p.in.x;
        // platforms (land from above)
        let floor = 0;
        if (p.grounded) { const pl = s.plats.find((q) => Math.hypot(p.x - q.x, p.z - q.z) < q.r); if (!pl) p.grounded = false; else p.y = pl.y; }
        for (const pl of s.plats) {
          const d = Math.hypot(p.x - pl.x, p.z - pl.z);
          if (d < pl.r) { floor = Math.max(floor, pl.y); if (p.vy <= 0 && py >= pl.y - 0.05 && p.y <= pl.y) { p.y = pl.y; if (!p.grounded) { p.squash = 0.3; g.w.fx.dust(p.x, p.z, 4); } p.vy = 0; p.grounded = true; } }
        }
        // storm ceiling
        if (p.y > BJ.STORM) {
          if (p.inv <= 0) { g.sfx('zap'); g.pop(p.x, p.y + 3, p.z, 'ZAPPED!', '#fff59d', 28); g.burst(p.x, p.y + 1, p.z, ['#fffbd0', '#bfe8ff'], 20, { speed: 6, life: 0.4, size: 0.1 }); bjPop(g, p, null); p.vy = -6.4; }
          else if (p.y > BJ.TOP) { p.y = BJ.TOP; p.vy = -Math.abs(p.vy) * 0.3; }
        }
        // sea / lava
        if (p.y < 0.05) {
          p.y = 0.05; p.vy = 11.2; g.sfx(s.lava ? 'boom' : 'splash');
          g.burst(p.x, 0.1, p.z, s.lava ? ['#ff5a00', '#ffb000', '#ffe27a'] : ['#ffffff', '#81d4fa', '#4fc3f7'], 20, { speed: 5, life: 0.6, size: 0.14 });
          s.wv.fire(p.x, 0.1, p.z, 2, s.lava ? '#ffb000' : '#ffffff', 0.5);
          if (p.inv <= 0) bjPop(g, p, null);
        }
        p.hidden = p.inv > 0 && !p.falling && Math.sin(g.t * 36) > 0.5 && g.t > 1.6;
        p.mood = p.flap > 0 ? 'grin' : p.vy < -6 ? 'wow' : 'happy';
        p.shadow.visible = true; p.shadow.position.set(p.x, floor + 0.08, p.z);
        p.shadow.scale.setScalar(0.6 * Math.max(0.35, 1 - (p.y - floor) / 12)); p.shadow.material.opacity = 0.35 * Math.max(0.3, 1 - (p.y - floor) / 12);
      }
      // bonks from above + bumps
      const live = g.players.filter((p) => !p.out && !p.falling);
      for (let i = 0; i < live.length; i++) for (let j = i + 1; j < live.length; j++) {
        const p = live[i], q = live[j];
        for (const [a, b] of [[p, q], [q, p]]) {
          if (b.inv > 0 || b.falling || a.falling) continue;
          const hd = Math.hypot(a.x - b.x, a.z - b.z), dy = a.y - (b.y + 2.0);
          if (hd < 1.05 && dy > -0.75 && dy < 0.6 && a.y > b.y + 1.0) { bjPop(g, b, a); a.vy = 7.6; a.flap = 0.2; }
        }
        const dx = q.x - p.x, dz = q.z - p.z, dy = q.y - p.y, d = Math.hypot(dx, dy, dz);
        if (d > 0 && d < 1.0) {
          const nx = dx / d, ny = dy / d, nz = dz / d, o = (1.0 - d) / 2;
          p.x -= nx * o; p.y -= ny * o; p.z -= nz * o; q.x += nx * o; q.y += ny * o; q.z += nz * o;
          const rel = (q.vx - p.vx) * nx + (q.vy - p.vy) * ny + (q.vz - p.vz) * nz;
          if (rel < 0) { p.vx += nx * rel; p.vy += ny * rel; p.vz += nz * rel; q.vx -= nx * rel; q.vy -= ny * rel; q.vz -= nz * rel; if (rel < -3) { g.sfx('hit'); g.burst(p.x + dx / 2, p.y + 0.6 + dy / 2, p.z + dz / 2, '#ffffff', 8, { speed: 4, life: 0.3, size: 0.1 }); } }
        }
      }
      for (const p of g.players) p.score = (p.out ? 0 : p.balloons * 10) + p.pops;
    },
    bot(g, p, dt) {
      if (p.falling) return { x: 0, y: 0 };
      const s = g.state, sk = g.botSkill;
      p.flapCd -= dt;
      if (g.chance(0.7, dt)) p.err = U.rand(-1, 1) * Math.pow(1 - sk, 1.2) * 2.2;
      p.seeT = (p.seeT || 0) - dt;
      if (p.seeT <= 0 || !p.see) {
        p.seeT = U.lerp(0.4, 0.03, sk) * U.rand(0.7, 1.3);
        p.see = g.players.filter((q) => q !== p && !q.out && !q.falling).map((q) => ({ q, x: q.x, y: q.y, z: q.z, vx: q.vx, vz: q.vz, inv: q.inv }));
        p.lookUp = Math.random() < U.lerp(0.15, 0.92, sk);
      }
      const others = p.see.filter((o) => !o.q.out && !o.q.falling);
      let tgt = null, bd = 1e9;
      for (const o of others) { const d = Math.hypot(o.x - p.x, o.y - p.y, o.z - p.z) + (o.inv > 0 ? 5 : 0); if (d < bd) { bd = d; tgt = o; } }
      let mx = 0, mz = 0, wantY = 5.2;
      p.atk = (p.atk || 0) - dt;
      if (tgt) {
        const lead = U.lerp(0, 0.35, sk);
        const hx = tgt.x + tgt.vx * lead - p.x, hz = tgt.z + tgt.vz * lead - p.z, hd = Math.hypot(hx, hz);
        const hn = hd > 0.01 ? { x: hx / hd, z: hz / hd } : { x: 0, z: 0 };
        let threat = p.lookUp && p.inv <= 0 && others.find((o) => o.y > p.y + 0.2 && o.y < p.y + 3.8 && Math.hypot(o.x - p.x, o.z - p.z) < U.lerp(2, 3.4, sk) && o.inv <= 0);
        p.evCd = (p.evCd || 0) - dt;
        if (p.evCd > 0) threat = null;
        if (threat) { p.evT = (p.evT || 0) + dt; if (p.evT > U.lerp(0.5, 4, sk * sk) * U.rand(0.7, 1.3)) { p.evT = 0; p.evCd = U.lerp(1.4, 0.7, sk); } } else p.evT = 0;
        if (threat) {
          let ax = p.x - threat.x, az = p.z - threat.z; const ad = Math.hypot(ax, az);
          if (ad < 0.1) { ax = Math.cos(p.i * 2); az = Math.sin(p.i * 2); } else { ax /= ad; az /= ad; }
          mx = ax; mz = az; wantY = sk > 0.5 && threat.y < BJ.STORM - 2.4 ? threat.y + 0.8 : p.y - 0.4;
        } else if (tgt.inv > 0) { wantY = tgt.y + 2.8; if (hd < 4) { mx = -hn.x; mz = -hn.z; } }
        else if ((p.y > tgt.y + 0.35 || (p.atk > 0 && p.y > tgt.y - 0.2)) && hd < U.lerp(1.0, 1.4, sk)) {
          if (sk > 0.6 && p.y > BJ.STORM - 2.6) { wantY = BJ.STORM - 3.2; mx = -hn.x * 0.4; mz = -hn.z * 0.4; }
          else { wantY = tgt.y + U.lerp(0.8, 0.5, sk) + p.err * 0.5; mx = U.clamp(hx / 0.8, -1, 1); mz = U.clamp(hz / 0.8, -1, 1); }
        } else if (p.y > tgt.y + 0.35 || (p.atk > 0 && p.y > tgt.y - 0.2)) {
          if (!(p.atk > 0)) p.atk = U.rand(0.8, 1.6);
          wantY = tgt.y + U.lerp(1.2, 1.7, sk) + p.err; mx = U.clamp(hx / 1.2, -1, 1); mz = U.clamp(hz / 1.2, -1, 1);
        } else { wantY = tgt.y + 2.4 + p.err; if (hd < 3) { mx = -hn.x; mz = -hn.z; } else { mx = hn.x * 0.3; mz = hn.z * 0.3; } }
      }
      if (!p.cap || g.chance(0.4, dt)) p.cap = BJ.STORM - U.lerp(U.rand(3, 5), U.rand(2.4, 4 - 1.2 * Math.max(0, sk - 0.6) / 0.4), sk);
      wantY = U.clamp(wantY, 1.8, p.cap);
      // stay in the arena, keep away from lightning
      const dc = Math.hypot(p.x, p.z + 1); if (dc > 7.5) { mx -= p.x / dc * 0.9; mz -= (p.z + 1) / dc * 0.9; }
      if (s.bolts) for (const b of s.bolts) if (b.t < 1.4 && Math.hypot(p.x - b.x, p.z - b.z) < 2.6 && Math.random() < 0.3 + sk) { const n = U.norm(p.x - b.x, p.z - b.z); mx = n.x; mz = n.y; }
      const T = U.lerp(0.25, 0.08, sk), yAhead = p.y + p.vy * T - 0.5 * BJ.GR * T * T + 0.6;
      const flapV = Math.min(8.8, Math.max(p.vy, -1.6) + 6.4), apex = p.y + flapV * flapV / (2 * BJ.GR);
      const stormSafe = sk < 0.5 ? Math.random() < U.lerp(0.75, 0.98, sk) || apex < BJ.STORM - 0.2 : apex < BJ.STORM - 0.3;
      const seaPanic = p.y + p.vy * 0.25 < U.lerp(1.4, 2.2, sk);
      let a = false;
      if (p.flapCd <= 0 && (seaPanic || (yAhead < wantY && p.vy < 3 && stormSafe))) {
        a = true; p.flapCd = U.lerp(0.42, 0.15, sk) * U.rand(0.8, 1.3);
        if (sk < 0.5 && !seaPanic && Math.random() < U.lerp(0.25, 0, sk / 0.5)) { a = false; p.flapCd = 0.4; }
      }
      const k = U.lerp(0.8, 1, sk);
      return { x: U.clamp(mx, -1, 1) * k, y: U.clamp(mz, -1, 1) * k, a };
    },
    hudText(g, p) { return p.out ? 'OUT' : '🎈'.repeat(Math.max(0, p.balloons)); },
  });

  // ===================================================================== CANNON DUEL
  // Grab a cannonball, run to any cannon, aim, HOLD to charge and LET GO to fire. Five hits and a castle crumbles.
  const CN = { HP: 5, G: 18, EL: PI / 4, VMIN: 6, VMAX: 19.5, B: { x0: -14, x1: 14, z0: -9, z1: 9 } };
  const CN_CASTLES = { 2: [[-12, 0], [12, 0]], 3: [[-12, -5.5], [12, -5.5], [0, 7.8]], 4: [[-12, -6.3], [12, -6.3], [12, 6.3], [-12, 6.3]] };
  const CN_CANNONS = [[-5.5, -3.4], [5.5, -3.4], [5.5, 3.4], [-5.5, 3.4]];
  function castleMesh(g, col, st) {
    const T = g.T, grp = new T.Group();
    const wallM = W3.mat(st.wall), trimM = W3.mat(st.trim);
    const keep = W3.mesh(W3.geo('ckeep', () => new T.BoxGeometry(2.6, 2.2, 2.6)), wallM); keep.position.y = 1.1; grp.add(keep);
    for (let i = 0; i < 8; i++) { const a = i / 8 * TAU + PI / 8; const m = W3.mesh(W3.geo('cmerlon', () => new T.BoxGeometry(0.45, 0.45, 0.45)), trimM); m.position.set(Math.cos(a) * 1.25, 2.4, Math.sin(a) * 1.25); grp.add(m); }
    const door = W3.mesh(W3.geo('cdoor', () => new T.BoxGeometry(0.8, 1.1, 0.1)), W3.mat('#5a3a1e')); door.position.set(0, 0.55, 1.31); grp.add(door);
    const towers = [];
    for (const [x, z] of [[-1.3, -1.3], [1.3, -1.3], [1.3, 1.3], [-1.3, 1.3]]) {
      const t = new T.Group();
      const body = W3.mesh(W3.geo('ctower', () => new T.CylinderGeometry(0.55, 0.62, 3.2, 10)), wallM); body.position.y = 1.6; t.add(body);
      const roof = W3.mesh(W3.geo('croof', () => new T.ConeGeometry(0.75, 1.1, 10)), W3.mat(col.main)); roof.position.y = 3.75; t.add(roof);
      t.position.set(x, 0, z); grp.add(t); towers.push(t);
    }
    const flag = g.props.flag(col.main); flag.scale.setScalar(1.4); flag.position.y = 2.2; grp.add(flag);
    grp.userData = { towers, flag, keep };
    return grp;
  }
  function cannonMesh(g) {
    const T = g.T, grp = new T.Group();
    const cart = W3.mesh(W3.geo('ncart', () => new T.BoxGeometry(0.9, 0.35, 1.2)), W3.mat('#8a5a36')); cart.position.y = 0.38; grp.add(cart);
    for (const sx of [-1, 1]) { const wh = W3.mesh(W3.geo('nwheel', () => new T.CylinderGeometry(0.38, 0.38, 0.14, 14)), W3.mat('#3a2a20')); wh.rotation.z = PI / 2; wh.position.set(sx * 0.52, 0.38, 0.05); grp.add(wh); }
    const piv = new T.Group(); piv.position.y = 0.7; grp.add(piv);
    const barrel = W3.mesh(W3.geo('nbarrel', () => new T.CylinderGeometry(0.2, 0.28, 1.5, 14)), W3.mat('#2b2d38', { metal: 0.7, rough: 0.35, flat: false })); barrel.rotation.x = PI / 2; barrel.position.z = 0.45; piv.add(barrel);
    const lip = W3.mesh(W3.geo('nlip', () => new T.TorusGeometry(0.22, 0.06, 6, 14)), W3.mat('#4a4d5a', { metal: 0.7 })); lip.position.z = 1.2; piv.add(lip);
    piv.rotation.x = -CN.EL;
    return grp;
  }
  function cnMap(name, sky, ground, st) {
    return {
      name,
      build(g, w) {
        const s = g.state;
        w.setSky(sky);
        if (st.island) { w.liquid('water', 260, -0.4); const isl = w.island(ground, 1, 1.2, '#d9b877', 'box', 1); isl.scale.set(16, 1, 11); isl.position.y = -0.6; }
        else { const gr = w.ground(ground, 160, { tile: 3 }); if (st.tint) gr.material.color.set(st.tint); }
        s.st = st; s.ice = st.ice || 0; s.windy = !!st.wind;
        st.decor(g, w);
        w.cam.fixed = { pos: [0, 22, 19.5], look: [0, 0, 0.6] };
      },
    };
  }
  function cnExplode(g, x, y, z, big) {
    const s = g.state;
    g.burst(x, y + 0.3, z, ['#ff7b00', '#ffd000', '#ffffff'], big ? 34 : 18, { speed: big ? 8 : 5, life: 0.6, size: 0.18 });
    g.burst(x, y + 0.3, z, ['#6d6d6d', '#9e9e9e', '#4a4a4a'], big ? 16 : 8, { speed: 3, life: 1.2, size: 0.25, gravity: -1.5 });
    s.wv.fire(x, Math.max(0.08, y), z, big ? 3.2 : 2, '#ffd166', 0.45);
    g.sfx(big ? 'boom' : 'hit'); g.shake(big ? 10 : 4);
  }
  function cnDrop(g, p) { if (!p.ball) return; const b = p.ball; b.carrier = null; b.x = p.x + U.rand(-0.6, 0.6); b.z = p.z + U.rand(-0.6, 0.6); p.ball = null; }
  MM.register({
    id: 'cannon-duel', name: 'Cannon Clash', emoji: '💣', hue: 25, music: 'epic', three: true,
    tag: 'Blast the other castles!',
    desc: 'Everyone has a castle. Grab a cannonball, run to ANY cannon, aim it with the stick, HOLD Action to charge and LET GO to fire! Five hits and a castle crumbles.',
    controls: 'Move · Action at a cannon = HOLD to charge, release = FIRE',
    goal: 'Last castle standing wins!',
    duration: 45, rankBy: 'survival',
    maps: [
      cnMap('Castle Meadow', 'day', 'grass', {
        wall: '#c9c2b4', trim: '#a9a294',
        decor(g, w) {
          w.scatter(() => g.props.tree({ scale: U.rand(1.4, 2.2) }), 26, 18, 34);
          for (let i = 0; i < 10; i++) g.add(g.props.flowers(10, 1.4), U.rand(-12, 12), 0, U.rand(-8, 8));
          ringOf(g, { x0: -15.5, x1: 15.5, z0: -10.5, z1: 10.5 }, () => { const f = g.props.fence(2.2); return f; }, 2.2);
          w.clouds(8, 14);
        },
      }),
      cnMap('Pirate Cove', 'sunset', 'sand', {
        wall: '#a0703c', trim: '#7a5230', island: true, wind: true,
        decor(g, w) {
          w.scatter(() => g.props.palm({ scale: U.rand(1.1, 1.6) }), 10, 17, 22);
          const T = g.T;
          for (const [x, z, r] of [[-22, -16, 0.4], [21, -18, -0.5]]) {
            const ship = new T.Group();
            const hull = W3.mesh(new T.BoxGeometry(7, 1.6, 2.4), W3.mat('#6b4423')); hull.position.y = 0.6; ship.add(hull);
            for (const mx of [-1.5, 1.5]) { const mast = W3.mesh(new T.CylinderGeometry(0.12, 0.12, 6, 6), W3.mat('#4a2f18')); mast.position.set(mx, 4, 0); ship.add(mast); const sail = W3.mesh(new T.BoxGeometry(0.08, 3, 2.6), W3.mat('#f4ead2')); sail.position.set(mx + 0.2, 4.2, 0); ship.add(sail); }
            g.add(ship, x, -0.3, z).rotation.y = r;
          }
          const s = g.state; s.socks = [];
          for (const [x, z] of [[-14.5, -9.5], [14.5, -9.5], [-14.5, 9.5], [14.5, 9.5]]) { const f = g.props.flag('#ffffff'); f.scale.setScalar(1.6); g.add(f, x, 0, z); s.socks.push(f); }
          w.clouds(6, 14);
        },
      }),
      cnMap('Snow Fort', 'snow', 'snow', {
        wall: '#d0deec', trim: '#a9c0da', ice: 0.6, tint: '#98abc2',
        decor(g, w) {
          w.scatter(() => g.props.pine({ snow: Math.random() < 0.6, scale: U.rand(1.5, 2.4) }), 30, 18, 34);
          for (let i = 0; i < 6; i++) { const ice = W3.mesh(new g.T.CylinderGeometry(U.rand(1.2, 2.2), U.rand(1.2, 2.2), 0.04, 18), W3.mat('#8fb8d8', { rough: 0.1, flat: false })); ice.position.set(U.rand(-9, 9), 0.02, U.rand(-6, 6)); w.scene.add(ice); }
          w.scene.add(new g.T.AmbientLight('#ffffff', 0.05));
          w.onUpdate((dt) => { if (Math.random() < dt * 30) w.fx.burst(U.rand(-25, 25), 12, U.rand(-25, 10), '#ffffff', 1, { speed: 0.3, life: 5, size: 0.08, gravity: 0.6, drag: 0.2, up: 0 }); });
        },
      }),
    ],
    init(g) {
      const s = g.state, T = g.T, n = g.players.length;
      s.wv = waves(g); s.balls = []; s.shots = []; s.spawnT = 0.5; s.HP = n === 2 ? 7 : 5; s.wind = { x: 0, z: 0, t: 0.1 };
      s.castles = g.players.map((p, k) => {
        const [x, z] = CN_CASTLES[n] ? CN_CASTLES[n][k] : [Math.cos(k * TAU / n) * 12, Math.sin(k * TAU / n) * 6.3];
        const obj = castleMesh(g, p.color, s.st); obj.rotation.y = Math.atan2(-x, -z); g.add(obj, x, 0, z);
        const pad = floorRing(g, 2.2, 2.45, p.color.main, 0.7); pad.position.set(x, 0.05, z);
        return { x, z, owner: p, hp: s.HP, obj, dead: false, sink: 0 };
      });
      s.cannons = CN_CANNONS.map(([x, z]) => { const obj = cannonMesh(g); g.add(obj, x, 0, z); const ang = Math.atan2(-z, -x); const ring = floorRing(g, 1.0, 1.15, '#ffd166', 0.6); ring.position.set(x, 0.05, z); return { x, z, obj, ang, user: null, ring, recoil: 0 }; });
      g.players.forEach((p, k) => {
        const c = s.castles[k], n2 = U.norm(-c.x, -c.z);
        p.x = c.x + n2.x * 2.6; p.z = c.z + n2.y * 2.6;
        Object.assign(p, { ball: null, mount: null, ct: 0, pow: 0, dealt: 0, plan: null, tick: false });
        p.dots = [];
        for (let i = 0; i < 12; i++) { const d = new T.Mesh(W3.geo('cndot', () => new T.SphereGeometry(0.09, 6, 5)), new T.MeshBasicMaterial({ color: p.color.light, transparent: true, opacity: 0.9 })); d.visible = false; g.scene.add(d); p.dots.push(d); }
        p.aimRing = floorRing(g, 0.5, 0.7, p.color.light, 0.9); p.aimRing.visible = false;
      });
      s.pool = [];
    },
    update(g, dt) {
      const s = g.state, T = g.T;
      // wind (Pirate Cove)
      if (s.windy) {
        s.wind.t -= dt;
        if (s.wind.t <= 0) { s.wind.t = 8; const a = U.rand(0, TAU), m = U.rand(1.5, 3.5); s.wind.x = Math.cos(a) * m; s.wind.z = Math.sin(a) * m * 0.6; if (g.t > 1) { g.sfx('whoosh'); g.pop(0, 3, 0, 'WIND SHIFT!', '#e0f7ff', 32); } }
        for (const f of s.socks) f.rotation.y = Math.atan2(-s.wind.z, s.wind.x);
      }
      // ammo
      s.spawnT -= dt;
      const free = s.balls.filter((b) => !b.carrier).length;
      if (s.spawnT <= 0 && free < g.alive().length + 1 && s.balls.length < 10) {
        s.spawnT = 1.0;
        let x = 0, z = 0;
        for (let k = 0; k < 12; k++) { x = U.rand(-8.5, 8.5); z = U.rand(-6, 6); if (s.cannons.every((c) => Math.hypot(c.x - x, c.z - z) > 1.8)) break; }
        const obj = new T.Mesh(W3.geo('cnball', () => new T.SphereGeometry(0.32, 14, 10)), W3.mat('#22232c', { metal: 0.5, rough: 0.3, flat: false })); obj.castShadow = true; g.scene.add(obj);
        s.balls.push({ x, z, y: 10, vy: 0, obj, carrier: null });
      }
      for (const b of s.balls) {
        if (b.carrier) { const p = b.carrier; b.obj.position.set(p.x, p.y + 1.75, p.z); continue; }
        if (b.y > 0.32) { b.vy -= 25 * dt; b.y = Math.max(0.32, b.y + b.vy * dt); if (b.y === 0.32) { b.vy = 0; g.burst(b.x, 0.1, b.z, '#d8c8a4', 5, { speed: 2, life: 0.4, size: 0.12 }); } }
        b.obj.position.set(b.x, b.y, b.z);
      }
      const castleSolids = s.castles.filter((c) => !c.dead).map((c) => ({ x: c.x, z: c.z, r: 1.85 }));
      const cannonSolids = s.cannons.map((c) => ({ x: c.x, z: c.z, r: 0.55 }));
      for (const p of g.players) {
        for (const d of p.dots) d.visible = false; p.aimRing.visible = false;
        if (p.out) continue;
        g.tickTimers(p, dt);
        if (p.mount) {
          const c = p.mount;
          if (Math.hypot(p.in.x, p.in.y) > 0.3) { const ta = Math.atan2(p.in.y, p.in.x); c.ang += U.clamp(adiff(ta, c.ang), -2.6 * dt, 2.6 * dt); }
          p.x = c.x - Math.cos(c.ang) * 1.15; p.z = c.z - Math.sin(c.ang) * 1.15; p.vx = p.vz = 0; p.face = Math.atan2(Math.cos(c.ang), Math.sin(c.ang));
          p.ct += dt; const m = (p.ct / 1.1) % 2; p.pow = m < 1 ? m : 2 - m;
          p.mood = 'angry';
          // aim preview
          const v = U.lerp(CN.VMIN, CN.VMAX, p.pow), cx = Math.cos(c.ang), cz = Math.sin(c.ang);
          let x = c.x + cx * 0.9, y = 1.25, z = c.z + cz * 0.9, vx = cx * v * Math.cos(CN.EL), vy = v * Math.sin(CN.EL), vz = cz * v * Math.cos(CN.EL);
          const tl = (vy + Math.sqrt(vy * vy + 2 * CN.G * y)) / CN.G;
          for (let i = 0; i < p.dots.length; i++) {
            const t = (i + 1) / p.dots.length * tl;
            p.dots[i].visible = true; p.dots[i].position.set(x + vx * t + 0.5 * s.wind.x * t * t, y + vy * t - 0.5 * CN.G * t * t, z + vz * t + 0.5 * s.wind.z * t * t);
          }
          p.aimRing.visible = true; p.aimRing.position.set(x + vx * tl + 0.5 * s.wind.x * tl * tl, 0.06, z + vz * tl + 0.5 * s.wind.z * tl * tl);
          if (!p.in.a || p.stun > 0) {
            // FIRE
            const ball = p.ball; p.ball = null;
            if (ball) { s.balls.splice(s.balls.indexOf(ball), 1); g.remove(ball.obj); }
            let obj = s.pool.pop(); if (!obj) obj = new T.Mesh(W3.geo('cnball', () => new T.SphereGeometry(0.32, 14, 10)), W3.mat('#22232c', { metal: 0.5, rough: 0.3, flat: false }));
            obj.visible = true; g.scene.add(obj);
            s.shots.push({ x, y, z, vx, vy, vz, owner: p, obj });
            c.recoil = 1; c.user = null; p.mount = null; p.face = undefined; p.plan = null;
            p.knockback = 0.2; g.knock(p, -cx, -cz, 4);
            g.sfx('shoot'); g.shake(4);
            g.burst(x, y, z, ['#ffffff', '#ffd166', '#aaaaaa'], 16, { speed: 4, life: 0.45, size: 0.16, gravity: -2 });
          }
          continue;
        }
        g.move(p, dt, { speed: p.ball ? 6.2 : 7, ice: s.ice, dust: '#d8c8a4' });
        g.physics(p, dt);
        g.bound(p, { x0: CN.B.x0 + 0.4, x1: CN.B.x1 - 0.4, z0: CN.B.z0 + 0.4, z1: CN.B.z1 - 0.4 }, 0.3);
        g.solid(p, castleSolids.concat(cannonSolids));
        p.mood = p.stun > 0 ? 'dizzy' : p.ball ? 'grin' : 'happy';
        if (!p.ball && p.stun <= 0) for (const b of s.balls) if (!b.carrier && b.y < 1 && Math.hypot(b.x - p.x, b.z - p.z) < 0.95) { b.carrier = p; p.ball = b; g.sfx('pop'); p.squash = 0.25; break; }
        if (p.in.ap && p.ball && p.stun <= 0) {
          let best = null, bd = 1.7;
          for (const c of s.cannons) { const d = Math.hypot(c.x - p.x, c.z - p.z); if (!c.user && d < bd) { bd = d; best = c; } }
          if (best) { p.mount = best; best.user = p; p.ct = 0; p.pow = 0; g.sfx('select'); }
          else if (!p.bot) g.pop(p.x, 2.6, p.z, 'find a cannon!', '#ffffff', 22);
        }
      }
      g.collide(0.5, 0.3);
      // shots in flight
      for (let i = s.shots.length - 1; i >= 0; i--) {
        const b = s.shots[i];
        b.vy -= CN.G * dt; b.vx += s.wind.x * dt; b.vz += s.wind.z * dt;
        b.x += b.vx * dt; b.y += b.vy * dt; b.z += b.vz * dt;
        b.obj.position.set(b.x, b.y, b.z);
        if (Math.random() < dt * 40) g.burst(b.x, b.y, b.z, ['#dddddd', '#bbbbbb'], 1, { speed: 0.3, life: 0.5, size: 0.14, gravity: -0.5 });
        let done = false;
        for (const c of s.castles) {
          if (c.dead || Math.hypot(b.x - c.x, b.z - c.z) > 1.9 || b.y > 3.4) continue;
          done = true; cnExplode(g, b.x, b.y, b.z, true);
          if (c.owner === b.owner) { g.pop(c.x, 4, c.z, 'OOPS!', '#ffffff', 28); break; }
          c.hp--; b.owner.dealt++;
          const tw = c.obj.userData.towers[c.hp]; if (c.hp < 4 && tw) { tw.visible = false; g.burst(c.x + tw.position.x, 2, c.z + tw.position.z, ['#9e9e9e', '#757575', s.st.wall], 14, { speed: 5, life: 1, size: 0.3, gravity: 14 }); }
          g.pop(c.x, 4.4, c.z, c.hp > 0 ? 'BOOM!' : 'CRUMBLE!', b.owner.color.light, 36);
          if (c.hp <= 0) { c.dead = true; g.flash && g.flash('#ffb703', 0.25); cnDrop(g, c.owner); if (c.owner.mount) { c.owner.mount.user = null; c.owner.mount = null; c.owner.face = undefined; } g.eliminate(c.owner); }
          break;
        }
        if (!done) for (const q of g.players) {
          if (q.out || q === b.owner || Math.hypot(q.x - b.x, q.z - b.z) > 0.8 || b.y > 1.7) continue;
          done = true; cnExplode(g, b.x, b.y, b.z, false);
          q.stun = 1.1; g.knock(q, b.vx, b.vz, 8); cnDrop(g, q); g.pop(q.x, 2.4, q.z, 'BONK!', '#ffb703', 30);
          if (q.mount) { q.mount.user = null; q.mount = null; q.face = undefined; }
          break;
        }
        if (!done && b.y <= 0) {
          done = true; cnExplode(g, b.x, 0, b.z, false);
          for (const q of g.players) if (!q.out && !q.mount && Math.hypot(q.x - b.x, q.z - b.z) < 1.6) { q.stun = Math.max(q.stun, 0.6); g.knock(q, q.x - b.x, q.z - b.z, 7); }
        }
        if (!done && (Math.abs(b.x) > 30 || Math.abs(b.z) > 30)) done = true;
        if (done) { g.remove(b.obj); s.pool.push(b.obj); s.shots.splice(i, 1); }
      }
      // cannons + castles visuals
      for (const c of s.cannons) {
        c.recoil = Math.max(0, c.recoil - dt * 4);
        c.obj.rotation.y = Math.atan2(Math.cos(c.ang), Math.sin(c.ang));
        c.obj.children[3].position.z = -c.recoil * 0.3;
        c.ring.material.opacity = c.user ? 0.15 : 0.35 + 0.25 * Math.sin(g.t * 4);
      }
      for (const c of s.castles) {
        if (c.dead) { c.sink += dt; c.obj.position.y = -c.sink * 1.2; c.obj.rotation.z = Math.sin(c.sink * 20) * 0.03; if (c.sink < 2 && Math.random() < dt * 20) g.burst(c.x + U.rand(-1.3, 1.3), 0.5, c.z + U.rand(-1.3, 1.3), ['#9e9e9e', '#cfcfcf'], 1, { speed: 1, life: 1, size: 0.3, gravity: -1 }); if (c.sink > 2.5) c.obj.visible = false; }
        else if (c.hp <= 2 && Math.random() < dt * 6) g.burst(c.x + U.rand(-1, 1), 2.6, c.z + U.rand(-1, 1), ['#5a5a5a', '#7a7a7a'], 1, { speed: 0.5, life: 1.5, size: 0.25, gravity: -2 });
      }
      for (const p of g.players) p.score = s.castles[p.i].hp * 100 + p.dealt;
    },
    bot(g, p, dt) {
      const s = g.state, sk = g.botSkill;
      if (p.mount) {
        const c = p.mount;
        if (!p.plan) {
          const foes = s.castles.filter((k) => !k.dead && k.owner !== p);
          if (!foes.length) return { x: 0, y: 0, a: false };
          let tgt = Math.random() < 0.5 * sk ? foes.slice().sort((a, b) => a.hp - b.hp)[0] : foes.slice().sort((a, b) => Math.hypot(a.x - c.x, a.z - c.z) - Math.hypot(b.x - c.x, b.z - c.z))[0];
          if (Math.random() < 0.25) tgt = U.choice(foes);
          let ax = tgt.x, az = tgt.z, v = 10, ang = 0;
          for (let it = 0; it < 4; it++) {
            ang = Math.atan2(az - c.z, ax - c.x);
            const D = Math.max(2, Math.hypot(ax - c.x, az - c.z) - 0.9 - 0.4);
            v = Math.sqrt(D * CN.G);
            const tf = D / (v * Math.cos(CN.EL));
            ax = tgt.x - 0.5 * s.wind.x * tf * tf * sk; az = tgt.z - 0.5 * s.wind.z * tf * tf * sk;
          }
          const pow = U.clamp((v - CN.VMIN) / (CN.VMAX - CN.VMIN) + U.rand(-1, 1) * (1 - sk) * 0.14, 0.02, 0.99);
          p.plan = { ang: ang + U.rand(-1, 1) * (1 - sk) * 0.12, pow, wait: g.reaction() + U.rand(0.1, 0.5) };
        }
        const da = adiff(p.plan.ang, c.ang);
        p.plan.wait -= dt;
        const rising = ((p.ct / 1.1) % 2) < 1;
        const release = (Math.abs(da) < 0.05 && p.plan.wait <= 0 && rising && p.pow >= p.plan.pow) || p.ct > 7;
        return { x: Math.cos(p.plan.ang), y: Math.sin(p.plan.ang), a: !release };
      }
      // dodge shells about to land near me
      if (sk > 0.45) for (const b of s.shots) {
        const tl = (b.vy + Math.sqrt(Math.max(0, b.vy * b.vy + 2 * CN.G * b.y))) / CN.G;
        const lx = b.x + b.vx * tl, lz = b.z + b.vz * tl;
        if (tl < 1.2 && Math.hypot(lx - p.x, lz - p.z) < 1.9 && Math.random() < sk) { const n = U.norm(p.x - lx, p.z - lz); return { x: n.x, y: n.y }; }
      }
      if (p.ball) {
        let best = null, bv = 1e9;
        for (const c of s.cannons) { if (c.user && c.user !== p) continue; const d = Math.hypot(c.x - p.x, c.z - p.z); const own = s.castles[p.i]; const v = d - Math.hypot(c.x - own.x, c.z - own.z) * 0.15 * sk; if (v < bv) { bv = v; best = c; } }
        if (!best) return g.steer(p, 0, 0, 0.6);
        const d = Math.hypot(best.x - p.x, best.z - p.z);
        p.tick = !p.tick;
        const mv = d < 1.3 ? { x: 0, y: 0 } : g.steer(p, best.x, best.z, 0.6);
        mv.a = d < 1.5 && p.tick;
        return mv;
      }
      let best = null, bv = 1e9;
      for (const b of s.balls) {
        if (b.carrier) continue;
        const d = Math.hypot(b.x - p.x, b.z - p.z);
        let rival = 1e9; for (const q of g.players) if (q !== p && !q.out && !q.ball) rival = Math.min(rival, Math.hypot(b.x - q.x, b.z - q.z));
        const v = d + (rival < d * 0.7 ? 6 * sk : 0) + (b.y > 3 ? 2 : 0);
        if (v < bv) { bv = v; best = b; }
      }
      if (best) return g.steer(p, best.x, best.z, 0.6);
      return g.steer(p, 0, 0, 0.8);
    },
    hudText(g, p) { const c = g.state.castles[p.i]; return c.dead ? 'CRUMBLED' : hearts(c.hp, g.state.HP) + (p.ball ? ' 💣' : ''); },
    draw(g, c) {
      for (const p of g.players) {
        if (!p.mount || p.out) continue;
        const sp = g.w.toScreen(p.x, 2.9, p.z); if (sp.behind) continue;
        const w = 70, h = 12, x = sp.x - w / 2, y = sp.y - 20;
        c.fillStyle = 'rgba(10,8,30,0.75)'; c.fillRect(x - 3, y - 3, w + 6, h + 6);
        const gr = c.createLinearGradient(x, 0, x + w, 0); gr.addColorStop(0, '#4ee07a'); gr.addColorStop(0.6, '#ffcf33'); gr.addColorStop(1, '#ff4d6d');
        c.fillStyle = gr; c.fillRect(x, y, w * p.pow, h);
        c.strokeStyle = '#ffffff'; c.lineWidth = 2; c.strokeRect(x - 3, y - 3, w + 6, h + 6);
      }
    },
  });

  // ===================================================================== DODGEBALL
  // Walk over a ball to grab it, Action to throw it at someone. Empty hands? Action just as a ball arrives = CATCH!
  const DB = { x0: -12, x1: 12, z0: -7, z1: 7 };
  function beachTex() {
    if (!beachTex.t) {
      const cv = document.createElement('canvas'); cv.width = 128; cv.height = 64; const c = cv.getContext('2d');
      const cols = ['#ff4d6d', '#ffffff', '#3fa7ff', '#ffcf33', '#4ee07a', '#ffffff'];
      cols.forEach((col, i) => { c.fillStyle = col; c.fillRect(i * 128 / 6, 0, 128 / 6 + 1, 64); });
      c.fillStyle = '#ffffff'; c.fillRect(0, 0, 128, 6); c.fillRect(0, 58, 128, 6);
      beachTex.t = new THREE.CanvasTexture(cv);
    }
    return beachTex.t;
  }
  function dbBallMesh(g, style, r) {
    const T = g.T, grp = new T.Group();
    let m;
    if (style === 'beach') { if (!dbBallMesh.beach) { dbBallMesh.beach = new T.MeshStandardMaterial({ map: beachTex(), roughness: 0.4 }); dbBallMesh.beach.userData.shared = true; } m = W3.mesh(W3.geo('dbb' + r, () => new T.SphereGeometry(r, 18, 14)), dbBallMesh.beach); }
    else if (style === 'energy') m = W3.mesh(W3.geo('dbb' + r, () => new T.SphereGeometry(r, 18, 14)), glow('#4fd1ff', 0.9));
    else { m = W3.mesh(W3.geo('dbb' + r, () => new T.SphereGeometry(r, 18, 14)), W3.mat('#e63946', { flat: false, rough: 0.45 })); const seam = new T.Mesh(W3.geo('dbseam' + r, () => new T.TorusGeometry(r * 1.0, r * 0.08, 6, 24)), W3.mat('#8a1020', { flat: false })); m.add(seam); }
    grp.add(m); grp.userData.ball = m;
    return grp;
  }
  function dbMap(name, sky, ground, o) {
    return {
      name,
      build(g, w) {
        const T = g.T, s = g.state;
        w.setSky(sky);
        const gr = w.ground(ground, o.size || 160, { tile: o.tile || 2 }); if (o.tint) gr.material.color.set(o.tint);
        s.ballR = o.ballR || 0.32; s.ballG = o.grav || 18; s.bounce = o.bounce || 0.45; s.speed = o.speed || 13; s.cover = o.cover || []; s.style = o.style || 'rubber';
        // court lines
        const lm = new T.MeshBasicMaterial({ color: o.line || '#ffffff', transparent: true, opacity: 0.85, depthWrite: false });
        const line = (w2, d2, x, z) => { const m = new T.Mesh(new T.PlaneGeometry(w2, d2), lm); m.rotation.x = -PI / 2; m.position.set(x, 0.03, z); g.scene.add(m); };
        line(24, 0.12, 0, DB.z0); line(24, 0.12, 0, DB.z1); line(0.12, 14, DB.x0, 0); line(0.12, 14, DB.x1, 0); line(0.12, 14, 0, 0);
        const cc = floorRing(g, 2.3, 2.42, o.line || '#ffffff', 0.85, 48); cc.position.y = 0.03;
        // padded walls
        const pad = W3.mat(o.pad || '#3f6fd8');
        box(g, 25.4, 0.8, 0.5, pad, 0, 0.4, DB.z0 - 0.45); box(g, 25.4, 0.8, 0.5, pad, 0, 0.4, DB.z1 + 0.45);
        box(g, 0.5, 0.8, 14.4, pad, DB.x0 - 0.45, 0.4, 0); box(g, 0.5, 0.8, 14.4, pad, DB.x1 + 0.45, 0.4, 0);
        for (const c of s.cover) { const cr = g.props.crate({ size: 1.4 }); g.add(cr, c.x, 0, c.z); const glowR = floorRing(g, 0.95, 1.05, '#4fd1ff', 0.6); glowR.position.set(c.x, 0.04, c.z); }
        o.decor(g, w);
        w.cam.fixed = { pos: [0, 17.5, 17], look: [0, 0, 0.9] };
      },
    };
  }
  function dbThrow(g, p) {
    const s = g.state, b = p.hold;
    const others = g.players.filter((q) => q !== p && !q.out);
    let tgt = null, bv = 1e9;
    const aimed = Math.hypot(p.in.x, p.in.y) > 0.3;
    const fa = Math.atan2(p.fz, p.fx);
    for (const q of others) {
      const d = Math.hypot(q.x - p.x, q.z - p.z), off = Math.abs(adiff(Math.atan2(q.z - p.z, q.x - p.x), fa));
      const v = aimed ? (off < 0.9 ? d : d + 200 + off * 10) : d;
      if (v < bv) { bv = v; tgt = q; }
    }
    let ang = fa;
    if (tgt) {
      const d = Math.hypot(tgt.x - p.x, tgt.z - p.z), lead = (p.bot ? g.botSkill * 0.6 : 0.5) * d / s.speed;
      ang = Math.atan2(tgt.z + tgt.vz * lead - p.z, tgt.x + tgt.vx * lead - p.x) + (p.bot ? U.rand(-1, 1) * ((1 - g.botSkill) * 0.3 + 0.08) : 0);
    }
    Object.assign(b, { state: 'live', owner: null, thrower: p, bounces: 0, vx: Math.cos(ang) * s.speed, vz: Math.sin(ang) * s.speed, h: 1.0, vh: 1.8 });
    b.x = p.x + Math.cos(ang) * (0.6 + s.ballR); b.z = p.z + Math.sin(ang) * (0.6 + s.ballR);
    p.hold = null; p.squash = 0.25; p.vx -= Math.cos(ang) * 2; p.vz -= Math.sin(ang) * 2; p.throwT = 0.25;
    g.sfx('whoosh'); g.burst(b.x, 1, b.z, ['#ffffff', p.color.light], 6, { speed: 3, life: 0.3, size: 0.1 });
  }
  function dbAddBall(g, x, z, vx = 0) {
    const s = g.state, obj = dbBallMesh(g, s.style, s.ballR); g.scene.add(obj);
    const sh = shadowDisc(g, s.ballR * 1.1, 0.3);
    s.balls.push({ x, z, h: s.ballR, vx, vz: 0, vh: 0, state: 'free', owner: null, thrower: null, bounces: 0, obj, sh });
  }
  MM.register({
    id: 'dodgeball', name: 'Dodgeball', emoji: '🔴', hue: 0, music: 'action', three: true,
    tag: 'Dodge, duck, dip, dive!',
    desc: 'Run over a ball to grab it and press Action to throw it at the nearest player. Three hits and you are out! Empty hands? Press Action just as a ball reaches you to CATCH it and stun the thrower.',
    controls: 'Move · Action = THROW (with a ball) / CATCH (empty hands)',
    goal: 'Last player standing wins!',
    duration: 45, rankBy: 'survival',
    maps: [
      dbMap('School Gym', 'indoor', 'wood', {
        pad: '#3f6fd8', tile: 1.5,
        decor(g, w) {
          const T = g.T;
          for (const sx of [-1, 1]) {
            const b = g.props.bleachers(22, 4); b.position.set(0, 0, -10.2); if (sx > 0) w.scene.add(b);
            const side = g.props.bleachers(12, 3); side.position.set(sx * 15.2, 0, 0); side.rotation.y = -sx * PI / 2; w.scene.add(side);
            // hoop
            const hoop = new T.Group();
            const pole = W3.mesh(new T.CylinderGeometry(0.12, 0.12, 4, 8), W3.mat('#8a8f9e', { metal: 0.6 })); pole.position.y = 2; hoop.add(pole);
            const board = W3.mesh(new T.BoxGeometry(0.1, 1.4, 2), W3.mat('#ffffff')); board.position.set(sx * -0.3, 4.2, 0); hoop.add(board);
            const rim = new T.Mesh(new T.TorusGeometry(0.4, 0.04, 6, 16), W3.mat('#ff7a00', { metal: 0.4 })); rim.rotation.x = PI / 2; rim.position.set(sx * -0.8, 3.7, 0); hoop.add(rim);
            g.add(hoop, sx * 13.2, 0, -4);
          }
          for (let i = 0; i < 5; i++) { const ban = box(g, 2.2, 1.2, 0.1, ['#ff4d6d', '#3fa7ff', '#4ee07a', '#ffcf33', '#c77dff'][i], -10 + i * 5, 5.6, -12.8); ban.castShadow = false; }
          w.point('#fff3dc', 0.9, 40, 0, 10, 2);
          w.scene.add(new T.AmbientLight('#fff0dc', 0.25));
        },
      }),
      dbMap('Beach Court', 'day', 'sand', {
        pad: '#2fb5c8', line: '#ffffff', style: 'beach', size: 50, tint: '#d2ad70', ballR: 0.45, speed: 10.5, grav: 9, bounce: 0.7,
        decor(g, w) {
          w.liquid('water', 260, -0.25);
          w.scatter(() => g.props.palm({ scale: U.rand(1.2, 1.7) }), 14, 16, 26);
          const T = g.T;
          for (const [x, z, col] of [[-15, -9, '#ff4d6d'], [15, -9, '#3fa7ff'], [-15.5, 6, '#ffcf33']]) {
            const um = new T.Group();
            const pole = W3.mesh(new T.CylinderGeometry(0.06, 0.06, 2.6, 6), W3.mat('#eeeeee')); pole.position.y = 1.3; um.add(pole);
            const top = W3.mesh(new T.ConeGeometry(1.6, 0.7, 10), W3.mat(col)); top.position.y = 2.7; um.add(top);
            g.add(um, x, 0, z);
          }
          for (const [x, z] of [[-9, -10.5], [9, -10.5]]) { const sc = new T.Group(); for (const [dx, dy, r] of [[0, 0.5, 1], [0, 1.3, 0.7], [-0.9, 0.4, 0.5], [0.9, 0.4, 0.5]]) { const b = W3.mesh(new T.CylinderGeometry(r * 0.8, r, 0.9, 8), W3.mat('#d9b877')); b.position.set(dx, dy, 0); sc.add(b); } const fl = g.props.flag('#ff4d6d'); fl.position.y = 1.7; sc.add(fl); g.add(sc, x, 0, z); }
          w.clouds(7, 14);
        },
      }),
      dbMap('Moon Base', 'space', 'metal', {
        pad: '#7b6cff', line: '#4fd1ff', style: 'energy', grav: 5, bounce: 0.8, tint: '#9aa3b8',
        cover: [{ x: -5, z: -2.8 }, { x: 5, z: 2.8 }, { x: -5, z: 2.8 }, { x: 5, z: -2.8 }],
        decor(g, w) {
          const T = g.T;
          const earth = new T.Mesh(new T.SphereGeometry(10, 32, 24), W3.mat('#3f8fe0', { flat: false, emissive: '#10306a', ei: 0.5 })); earth.position.set(-28, 14, -70); w.scene.add(earth);
          w.scatter(() => g.props.rock({ color: '#b7b2d6', scale: U.rand(1.5, 4) }), 24, 16, 34);
          for (const [x, z] of [[-14, -9], [14, -9], [-14, 9], [14, 9]]) { const l = g.props.lamp({ color: '#8ae6ff' }); l.scale.setScalar(1.4); g.add(l, x, 0, z); }
          const dome = new T.Mesh(new T.SphereGeometry(4, 20, 12, 0, TAU, 0, PI / 2), W3.mat('#bfe8ff', { opacity: 0.5, flat: false, rough: 0.1 })); dome.position.set(0, 0, -14); w.scene.add(dome);
        },
      }),
    ],
    init(g) {
      const s = g.state;
      s.balls = []; s.wv = waves(g);
      for (let i = 0; i < 5; i++) dbAddBall(g, 0, DB.z0 + 1.6 + i * (DB.z1 - DB.z0 - 3.2) / 4);
      g.spawnCircle(0, 0, 6, PI);
      for (const p of g.players) Object.assign(p, { hold: null, catchT: 0, catchCd: 0, botT: U.rand(0.8, 2), hp: 3, inv: 0, fx: -Math.sign(p.x) || 1, fz: 0, noticed: null, throwT: 0 });
    },
    update(g, dt) {
      const s = g.state, R = s.ballR, solids = s.cover.map((c) => ({ x: c.x, z: c.z, r: 0.85 }));
      for (const p of g.players) {
        if (p.out) continue;
        p.catchT -= dt; p.catchCd -= dt; p.inv -= dt; p.throwT -= dt;
        g.tickTimers(p, dt);
        g.move(p, dt, { speed: p.hold ? 6.4 : 7.2, dust: '#d8c8a4' });
        g.physics(p, dt);
        g.bound(p, { x0: DB.x0 + 0.45, x1: DB.x1 - 0.45, z0: DB.z0 + 0.45, z1: DB.z1 - 0.45 }, 0.2);
        g.solid(p, solids);
        if (Math.hypot(p.in.x, p.in.y) > 0.3) { const n = U.norm(p.in.x, p.in.y); p.fx = n.x; p.fz = n.y; }
        if (p.in.ap && p.stun <= 0) {
          if (p.hold) dbThrow(g, p);
          else if (p.catchCd <= 0) { p.catchT = 0.3; p.catchCd = 0.75; s.wv.fire(p.x, 0.1, p.z, 1.4, '#7cffb2', 0.3); }
        }
        if (!p.hold && p.stun <= 0) for (const b of s.balls) if (b.state === 'free' && b.h < 0.9 && Math.hypot(p.x - b.x, p.z - b.z) < 0.55 + R) { b.state = 'held'; b.owner = p; p.hold = b; g.sfx('pop'); break; }
        p.hidden = p.inv > 0 && Math.sin(g.t * 30) > 0.5;
        p.mood = p.stun > 0 ? 'dizzy' : p.catchT > 0 ? 'wow' : p.hold ? 'angry' : 'happy';
      }
      g.collide(0.5, 0.4);
      for (const b of s.balls) {
        if (b.state === 'held') {
          const p = b.owner;
          if (p.out) { b.state = 'free'; b.owner = null; }
          else { b.x = p.x + p.fx * 0.62; b.z = p.z + p.fz * 0.62; b.h = 0.75 + Math.sin(g.t * 6) * 0.05; b.vx = b.vz = b.vh = 0; }
        }
        if (b.state !== 'held') {
          b.x += b.vx * dt; b.z += b.vz * dt;
          b.vh -= s.ballG * dt; b.h += b.vh * dt;
          if (b.h < R) { b.h = R; b.vh = Math.abs(b.vh) > 2 ? -b.vh * s.bounce : 0; if (Math.abs(b.vh) > 2 && b.state === 'free') g.sfx('tick'); }
          const fr = Math.exp((b.state === 'live' ? -0.3 : (b.h <= R + 0.01 ? -1.6 : -0.2)) * dt); b.vx *= fr; b.vz *= fr;
          if (b.x < DB.x0 + R || b.x > DB.x1 - R) { b.vx *= -0.8; b.x = U.clamp(b.x, DB.x0 + R, DB.x1 - R); b.bounces++; }
          if (b.z < DB.z0 + R || b.z > DB.z1 - R) { b.vz *= -0.8; b.z = U.clamp(b.z, DB.z0 + R, DB.z1 - R); b.bounces++; }
          for (const c of solids) {
            const dx = b.x - c.x, dz = b.z - c.z, d = Math.hypot(dx, dz) || 0.01;
            if (d < c.r + R && b.h < 1.6) { const nx = dx / d, nz = dz / d, vn = b.vx * nx + b.vz * nz; b.x = c.x + nx * (c.r + R); b.z = c.z + nz * (c.r + R); if (vn < 0) { b.vx -= 1.8 * vn * nx; b.vz -= 1.8 * vn * nz; } b.bounces++; if (b.state === 'live') { g.sfx('hit'); g.burst(b.x, b.h, b.z, '#4fd1ff', 6, { speed: 3, life: 0.3, size: 0.1 }); } }
          }
        }
        if (b.state === 'live') {
          const th = b.thrower;
          if (Math.random() < dt * 40) g.burst(b.x, b.h, b.z, [th ? th.color.light : '#ffffff', '#ffffff'], 1, { speed: 0.3, life: 0.3, size: R * 0.6, gravity: 0 });
          if (Math.hypot(b.vx, b.vz) < 6 || b.bounces > 1) { b.state = 'free'; b.thrower = null; }
          else for (const p of g.players) {
            if (p.out || p === b.thrower || Math.hypot(p.x - b.x, p.z - b.z) > 0.55 + R || b.h > 1.6) continue;
            if (p.catchT > 0 && !p.hold) {
              b.state = 'held'; b.owner = p; p.hold = b; p.catchT = 0; p.inv = 0.6; p.hidden = false;
              if (th && !th.out) { th.stun = 0.9; g.pop(th.x, 2.2, th.z, 'STUNNED', '#7cffb2', 22); }
              g.pop(p.x, 2.4, p.z, 'CATCH!', '#7cffb2', 36); s.wv.fire(p.x, 0.1, p.z, 2.2, '#7cffb2', 0.45); g.sfx('good'); g.shake(4);
            } else if (p.inv <= 0) {
              p.hp--; if (th) g.addScore(th, 1, { fx: false });
              g.burst(p.x, 1, p.z, ['#ffffff', '#ff4d6d', p.color.light], 20, { speed: 6, life: 0.5, size: 0.14 });
              if (p.hp <= 0) { p.hidden = false; g.eliminate(p); g.pop(p.x, 3, p.z, 'BONK!', '#ffb703', 32); }
              else { p.inv = 1.6; p.stun = 0.35; p.squash = 0.5; g.knock(p, b.vx, b.vz, 5); g.pop(p.x, 2.4, p.z, 'OUCH!', '#ffb703', 30); g.sfx('hit'); g.shake(7); }
              b.vx *= -0.3; b.vz *= -0.3; b.vh = 5; b.state = 'free'; b.thrower = null;
              if (p.hold) { p.hold.state = 'free'; p.hold.owner = null; p.hold.vh = 4; p.hold = null; }
            } else { b.vx *= -0.4; b.vz *= -0.4; b.state = 'free'; b.thrower = null; }
            break;
          }
        }
        b.obj.position.set(b.x, b.h, b.z);
        const sp = Math.hypot(b.vx, b.vz);
        if (sp > 0.1) { b.obj.userData.ball.rotation.x += sp * dt / R * Math.sign(b.vz || 1); b.obj.userData.ball.rotation.z -= b.vx * dt / R; }
        b.sh.position.set(b.x, 0.035, b.z); b.sh.scale.setScalar(R * 1.1 * Math.max(0.4, 1 - b.h / 6));
      }
      const avail = s.balls.filter((b) => b.state === 'free' || b.state === 'held').length;
      if (avail < 3 && s.balls.length < 8) { const side = Math.random() < 0.5; dbAddBall(g, side ? DB.x0 + 0.6 : DB.x1 - 0.6, U.rand(DB.z0 + 1.5, DB.z1 - 1.5), side ? 6 : -6); }
    },
    bot(g, p, dt) {
      const s = g.state, sk = g.botSkill, R = s.ballR;
      let inc = null;
      for (const b of s.balls) {
        if (b.state !== 'live' || b.thrower === p) continue;
        const rx = p.x - b.x, rz = p.z - b.z, sp2 = b.vx * b.vx + b.vz * b.vz, tt = (rx * b.vx + rz * b.vz) / sp2;
        if (tt < 0 || tt > 0.9) continue;
        const cx = b.x + b.vx * tt - p.x, cz = b.z + b.vz * tt - p.z;
        if (Math.hypot(cx, cz) < 0.55 + R + 0.5) { inc = { b, tt, cx, cz }; break; }
      }
      if (inc && p.noticed !== inc.b) { p.noticed = inc.b; p.react = g.reaction() * 0.7; p.plan = !p.hold && Math.random() < 0.1 + sk * 0.3 ? 'catch' : 'dodge'; p.catchAt = U.rand(0.04, 0.12) + (1 - sk) * U.rand(-0.1, 0.25); }
      if (!inc) p.noticed = null;
      if (inc) {
        p.react -= dt;
        if (p.react <= 0) {
          if (p.plan === 'catch') return { x: 0, y: 0, a: inc.tt < p.catchAt };
          const n = U.norm(-inc.b.vz, inc.b.vx); const sg = (n.x * -inc.cx + n.y * -inc.cz) >= 0 ? 1 : -1;
          return { x: n.x * sg, y: n.y * sg };
        }
      }
      const others = g.players.filter((q) => q !== p && !q.out);
      if (!p.hold) {
        let best = null, bd = 1e9;
        for (const b of s.balls) { if (b.state !== 'free') continue; const d = Math.hypot(p.x - b.x, p.z - b.z); let rival = 1e9; for (const q of others) if (!q.hold) rival = Math.min(rival, Math.hypot(q.x - b.x, q.z - b.z)); const v = d + (rival < d ? 1.8 : 0); if (v < bd) { bd = v; best = b; } }
        if (best) return g.steer(p, best.x, best.z, 0.5);
        const armed = others.filter((q) => q.hold);
        if (armed.length) { const q = armed[0]; return g.steer(p, U.clamp(p.x + (p.x - q.x), DB.x0 + 1, DB.x1 - 1), U.clamp(p.z + (p.z - q.z), DB.z0 + 1, DB.z1 - 1), 1); }
        return { x: 0, y: 0 };
      }
      p.botT -= dt;
      const tgt = others.slice().sort((a, b) => Math.hypot(p.x - a.x, p.z - a.z) - Math.hypot(p.x - b.x, p.z - b.z))[0];
      if (!tgt) return { x: 0, y: 0 };
      const d = Math.hypot(p.x - tgt.x, p.z - tgt.z);
      const want = d > 9.7 ? g.steer(p, tgt.x, tgt.z, 0.6) : d < 5 ? g.steer(p, U.clamp(p.x - (tgt.x - p.x), DB.x0 + 1, DB.x1 - 1), U.clamp(p.z - (tgt.z - p.z), DB.z0 + 1, DB.z1 - 1), 0.6) : { x: Math.sin(g.t * 2 + p.i) * 0.6, y: Math.cos(g.t * 1.7 + p.i) * 0.6 };
      if (p.botT <= 0 && d < 10.8) { p.botT = U.rand(1.0, 2.2) - sk * 0.4; return { x: (tgt.x - p.x) / d, y: (tgt.z - p.z) / d, a: true }; }
      return want;
    },
    hudText(g, p) { return p.out ? 'OUT · ' + p.score + ' hits' : hearts(p.hp) + '  ' + p.score + (p.score === 1 ? ' hit' : ' hits'); },
  });

  // ===================================================================== ASTEROID BLASTERS
  // Ride a hover-saucer through an asteroid storm. Shoot rocks to break them up: smaller pieces are worth more!
  const AB = { x0: -15, x1: 15, z0: -9, z1: 9 }, AR = [0, 0.45, 0.8, 1.25], APTS = [0, 3, 2, 1];
  function saucer(g, col) {
    const T = g.T, grp = new T.Group();
    const disc = W3.mesh(W3.geo('sdisc', () => new T.CylinderGeometry(0.85, 0.55, 0.28, 24)), W3.mat(col.main, { metal: 0.5, rough: 0.3, flat: false })); disc.position.y = 0.02; grp.add(disc);
    const rim = new T.Mesh(W3.geo('srim', () => new T.TorusGeometry(0.85, 0.06, 6, 28)), glow(col.light, 1.3)); rim.rotation.x = PI / 2; rim.position.y = 0.12; grp.add(rim);
    const under = new T.Mesh(W3.geo('sunder', () => new T.SphereGeometry(0.3, 12, 8)), glow('#bff6ff', 1.4)); under.scale.y = 0.4; under.position.y = -0.14; grp.add(under);
    const noz = W3.mesh(W3.geo('snoz', () => new T.CylinderGeometry(0.16, 0.2, 0.5, 10)), W3.mat('#4a4d5a', { metal: 0.7 })); noz.rotation.x = PI / 2; noz.position.set(0, 0.1, -0.85); grp.add(noz);
    const flame = new T.Mesh(W3.geo('sflame', () => new T.ConeGeometry(0.16, 0.8, 10)), W3.mat('#ffb000', { emissive: '#ff6a00', ei: 2 })); flame.rotation.x = -PI / 2; flame.position.set(0, 0.1, -1.4); grp.add(flame);
    grp.userData.flame = flame;
    return grp;
  }
  function abMap(name, sky, ground, o) {
    return {
      name,
      build(g, w) {
        const T = g.T, s = g.state;
        w.setSky(sky);
        const gr = w.ground(ground, 200, { tile: 4 }); if (o.tint) gr.material.color.set(o.tint);
        s.rockCol = o.rock; s.hole = !!o.hole; s.meteorsOn = !!o.meteors;
        const fm = glow(o.field, 1.4);
        box(g, 30.4, 0.12, 0.12, fm, 0, 0.3, AB.z0 - 0.2).castShadow = false; box(g, 30.4, 0.12, 0.12, fm, 0, 0.3, AB.z1 + 0.2).castShadow = false;
        box(g, 0.12, 0.12, 18.4, fm, AB.x0 - 0.2, 0.3, 0).castShadow = false; box(g, 0.12, 0.12, 18.4, fm, AB.x1 + 0.2, 0.3, 0).castShadow = false;
        for (const [x, z] of [[AB.x0, AB.z0], [AB.x1, AB.z0], [AB.x0, AB.z1], [AB.x1, AB.z1]]) { const py = W3.mesh(W3.geo('pylon', () => new T.CylinderGeometry(0.25, 0.4, 1.4, 8)), W3.mat('#4a4d5a', { metal: 0.6 })); py.position.set(x, 0.7, z); g.scene.add(py); const tip = new T.Mesh(W3.geo('pyltip', () => new T.SphereGeometry(0.25, 10, 8)), fm); tip.position.set(x, 1.5, z); g.scene.add(tip); }
        o.decor(g, w);
        w.cam.fixed = { pos: [0, 22, 18], look: [0, 0, 0.6] };
      },
    };
  }
  function abRock(g, x, z, vx, vz, size) {
    const s = g.state;
    const obj = W3.mesh(W3.geo('abrock' + size, () => { const gg = new g.T.DodecahedronGeometry(AR[size], size > 1 ? 1 : 0); const pos = gg.attributes.position; for (let i = 0; i < pos.count; i++) { const k = 1 + Math.sin(pos.getX(i) * 7 + pos.getZ(i) * 5) * 0.12; pos.setXYZ(i, pos.getX(i) * k, pos.getY(i) * k * 0.9, pos.getZ(i) * k); } gg.computeVertexNormals(); return gg; }), W3.mat(s.rockCol, { rough: 0.9 }));
    obj.rotation.set(U.rand(0, TAU), U.rand(0, TAU), 0); g.scene.add(obj);
    const r = { x, z, vx, vz, size, r: AR[size], obj, vr: U.rand(-1.5, 1.5), ph: U.rand(0, TAU), sh: shadowDisc(g, AR[size], 0.25) };
    s.rocks.push(r); return r;
  }
  function abBreak(g, j, ix, iz) {
    const s = g.state, r = s.rocks[j]; s.rocks.splice(j, 1); g.remove(r.obj); g.remove(r.sh);
    g.burst(r.x, 1, r.z, [s.rockCol, '#c9b8a6', '#ffd166'], 8 + r.size * 6, { speed: 3 + r.size * 1.5, life: 0.6, size: 0.1 + r.size * 0.05, gravity: 2 });
    g.sfx(r.size === 3 ? 'boom' : 'pop'); g.shake(1 + r.size * 1.5);
    if (r.size > 1) for (let k = 0; k < 2; k++) { const a = Math.atan2(iz, ix) + (k ? 1 : -1) * U.rand(0.6, 1.3), v = U.rand(1.7, 3.5) + (3 - r.size) * 0.7; abRock(g, r.x, r.z, r.vx * 0.5 + Math.cos(a) * v, r.vz * 0.5 + Math.sin(a) * v, r.size - 1); }
  }
  function abSafe(g) {
    const s = g.state; let best = { x: 0, z: 0 }, bd = -1;
    for (let i = 0; i < 14; i++) { const x = U.rand(-12, 12), z = U.rand(-6.5, 6.5); if (s.hole && Math.hypot(x, z) < 5) continue; let d = 1e9; for (const r of s.rocks) d = Math.min(d, Math.hypot(x - r.x, z - r.z) - r.r); if (d > bd) { bd = d; best = { x, z }; } }
    return best;
  }
  function abCrash(g, p, why) {
    const s = g.state;
    p.score = Math.max(0, p.score - 3); p.dead = 1.4; p.hidden = true; p.vx = p.vz = 0;
    g.burst(p.x, 1, p.z, [p.color.main, p.color.light, '#ffd166', '#ffffff'], 36, { speed: 8, life: 0.8, size: 0.16 });
    s.wv.fire(p.x, 0.1, p.z, 2.5, p.color.light, 0.5);
    g.pop(p.x, 2.2, p.z, why || '-3', '#ff8fa3', 34); g.sfx('boom'); g.shake(10);
  }
  MM.register({
    id: 'asteroid-blasters', name: 'Asteroid Blasters', emoji: '☄️', hue: 230, music: 'race', three: true,
    tag: 'Blast rocks for points!',
    desc: 'Zoom around in your own hover-saucer through an asteroid storm. Shoot rocks to break them up: smaller pieces are worth more! Crash into a rock and you lose 3 points.',
    controls: 'Stick = fly · Action = SHOOT (hold for rapid fire)',
    goal: 'Most points wins!',
    duration: 40, rankBy: 'score',
    maps: [
      abMap('Starfield', 'space', 'space', {
        rock: '#9a8a7a', field: '#4fd1ff',
        decor(g, w) {
          const T = g.T;
          const planet = new T.Mesh(new T.SphereGeometry(14, 32, 24), W3.mat('#7b6cff', { flat: false, emissive: '#2a1a7a', ei: 0.5 })); planet.position.set(-34, 4, -70); w.scene.add(planet);
          const ring = new T.Mesh(new T.RingGeometry(18, 24, 64), new T.MeshBasicMaterial({ color: '#c9bfff', transparent: true, opacity: 0.45, side: T.DoubleSide, fog: false })); ring.position.copy(planet.position); ring.rotation.set(1.25, -0.3, 0); w.scene.add(ring);
          const moon = new T.Mesh(new T.SphereGeometry(4, 20, 16), W3.mat('#d9d4ff', { flat: false, emissive: '#4a4470', ei: 0.4 })); moon.position.set(30, 8, -60); w.scene.add(moon);
          w.scatter(() => { const r = g.props.rock({ color: '#6a6488', scale: U.rand(1.5, 4) }); r.position.y = U.rand(-6, -2); return r; }, 14, 22, 40);
        },
      }),
      abMap('Black Hole', 'space', 'neon', {
        rock: '#8a7fa8', field: '#ff3ec8', hole: true, tint: '#c8b8ff',
        decor(g, w) {
          const T = g.T, s = g.state;
          const hole = new T.Mesh(new T.SphereGeometry(1.0, 24, 16), new T.MeshBasicMaterial({ color: '#000000' })); hole.position.y = 0.9; w.scene.add(hole);
          const disc1 = new T.Mesh(new T.RingGeometry(1.2, 3.3, 48), new T.MeshBasicMaterial({ color: '#ff9f40', transparent: true, opacity: 0.55, side: T.DoubleSide, depthWrite: false, blending: T.AdditiveBlending })); disc1.rotation.x = -PI / 2 + 0.25; disc1.position.y = 0.9; w.scene.add(disc1);
          const disc2 = new T.Mesh(new T.RingGeometry(1.1, 2.2, 48), new T.MeshBasicMaterial({ color: '#c77dff', transparent: true, opacity: 0.6, side: T.DoubleSide, depthWrite: false, blending: T.AdditiveBlending })); disc2.rotation.x = -PI / 2 - 0.2; disc2.position.y = 0.9; w.scene.add(disc2);
          const warn = floorRing(g, 4.6, 4.75, '#ff3ec8', 0.4, 64); warn.position.y = 0.05;
          w.onUpdate((dt, t) => {
            disc1.rotation.z += dt * 1.6; disc2.rotation.z -= dt * 2.4; disc1.scale.setScalar(1 + Math.sin(t * 3) * 0.05);
            if (Math.random() < dt * 30) { const a = U.rand(0, TAU), r = U.rand(3, 6); w.fx.burst(Math.cos(a) * r, 0.9, Math.sin(a) * r, ['#ff9f40', '#c77dff', '#ffffff'], 1, { speed: 0.2, life: 0.6, size: 0.1, gravity: 0 }); }
          });
          s.holeMesh = hole;
        },
      }),
      abMap('Red Planet', 'sunset', 'dirt', {
        rock: '#a0583a', field: '#ffcf33', meteors: true, tint: '#e29a74',
        decor(g, w) {
          const T = g.T, s = g.state;
          w.scatter(() => g.props.rock({ color: '#8a4a30', scale: U.rand(1.5, 4) }), 22, 18, 34);
          for (let i = 0; i < 10; i++) { const c = W3.mesh(W3.geo('crystal', () => new T.OctahedronGeometry(0.6)), glow(U.choice(['#ff9fd8', '#9fe8ff', '#ffe27a']), 0.7)); c.scale.set(1, 2.2, 1); const a = U.rand(0, TAU), r = U.rand(17, 26); c.position.set(Math.cos(a) * r, 1, Math.sin(a) * r * 0.8); w.scene.add(c); }
          const sun = new T.Mesh(new T.SphereGeometry(8, 24, 16), new T.MeshBasicMaterial({ color: '#ffd29a', fog: false })); sun.position.set(25, 12, -90); w.scene.add(sun);
          s.mets = [];
          for (let i = 0; i < 2; i++) { const warn = floorRing(g, 1.4, 1.8, '#ff4d00', 0); const m = W3.mesh(W3.geo('meteor', () => new T.DodecahedronGeometry(0.9, 0)), glow('#ff6a00', 1.0)); m.visible = false; w.scene.add(m); s.mets.push({ warn, m, t: 99, x: 0, z: 0, done: true }); }
          s.metT = 3.5;
          w.onUpdate((dt) => { if (Math.random() < dt * 12) w.fx.burst(U.rand(-25, 25), 0.2, U.rand(-20, 10), ['#e29a74', '#c97a54'], 1, { speed: 1, life: 2, size: 0.12, gravity: -0.3, up: 0.3 }); });
        },
      }),
    ],
    init(g) {
      const s = g.state, T = g.T;
      s.rocks = []; s.shots = []; s.pool = []; s.wv = waves(g);
      for (let i = 0; i < 5; i++) { let x, z; do { x = U.rand(-13, 13); z = U.rand(-7.5, 7.5); } while (Math.hypot(x, z) < 6); const a = U.rand(0, TAU), v = U.rand(1, 2.2); abRock(g, x, z, Math.cos(a) * v, Math.sin(a) * v, 3); }
      g.spawnCircle(0, 0, s.hole ? 6 : 3.4);
      for (const p of g.players) {
        Object.assign(p, { ang: Math.atan2(p.z, p.x), cd: 0, inv: 2, dead: 0, thrust: 0, aimN: 0, y: 0.6, grounded: false, ring: false });
        p.ship = saucer(g, p.color); p.obj.add(p.ship);
        p.shadow = shadowDisc(g, 0.85, 0.3);
      }
    },
    update(g, dt) {
      const s = g.state, T = g.T;
      // meteor strikes (Red Planet)
      if (s.meteorsOn) {
        s.metT -= dt;
        if (s.metT <= 0) { s.metT = U.rand(2.8, 4); const m = s.mets.find((q) => q.done); const al = g.players.filter((p) => !p.dead); if (m && al.length) { const q = U.choice(al); m.x = U.clamp(q.x + U.rand(-2, 2), -12, 12); m.z = U.clamp(q.z + U.rand(-2, 2), -7, 7); m.t = 0; m.done = false; m.m.visible = true; } }
        for (const m of s.mets) {
          if (m.done) { m.warn.material.opacity = 0; continue; }
          m.t += dt; const k = Math.min(1, m.t / 1.5);
          m.warn.position.set(m.x, 0.06, m.z); m.warn.material.opacity = 0.45 + 0.35 * Math.sin(m.t * 18); m.warn.scale.setScalar(1.4 - k * 0.4);
          m.m.position.set(m.x - 10 * (1 - k), 0.9 + 18 * (1 - k), m.z - 6 * (1 - k)); m.m.rotation.x += dt * 5;
          if (Math.random() < dt * 40) g.burst(m.m.position.x, m.m.position.y, m.m.position.z, ['#ffb000', '#ff5a00', '#ffe27a'], 1, { speed: 0.5, life: 0.5, size: 0.2, gravity: 0 });
          if (k >= 1) {
            m.done = true; m.m.visible = false;
            g.burst(m.x, 0.6, m.z, ['#ff5a00', '#ffb000', '#ffe27a', '#6d4a3a'], 40, { speed: 9, life: 0.8, size: 0.2 });
            s.wv.fire(m.x, 0.1, m.z, 3.2, '#ffb000', 0.6); g.sfx('boom'); g.shake(12);
            for (const p of g.players) if (!p.dead && p.inv <= 0 && Math.hypot(p.x - m.x, p.z - m.z) < 1.9) abCrash(g, p, 'METEOR! -3');
            const a = U.rand(0, TAU); abRock(g, m.x, m.z, Math.cos(a) * 1.5, Math.sin(a) * 1.5, 3);
          }
        }
      }
      for (const p of g.players) {
        if (p.dead > 0) {
          p.dead -= dt; p.shadow.visible = false;
          if (p.dead <= 0) { const sp = abSafe(g); p.x = sp.x; p.z = sp.z; p.vx = p.vz = 0; p.inv = 2; p.hidden = false; s.wv.fire(p.x, 0.1, p.z, 2, p.color.light, 0.5); g.sfx('ding'); }
          continue;
        }
        p.inv -= dt; p.cd -= dt;
        const k = p.in, mag = Math.min(1, Math.hypot(k.x, k.y));
        p.thrust = 0;
        if (mag > 0.2) {
          const da = adiff(Math.atan2(k.y, k.x), p.ang); p.ang += U.clamp(da, -6.5 * dt, 6.5 * dt);
          p.thrust = mag * Math.max(0, Math.cos(da));
          p.vx += Math.cos(p.ang) * 14 * p.thrust * dt; p.vz += Math.sin(p.ang) * 14 * p.thrust * dt;
          p.lookX = k.x;
        }
        if (s.hole) { const d = Math.hypot(p.x, p.z) || 0.01, a = 9 / (d + 1.5); p.vx -= p.x / d * a * dt; p.vz -= p.z / d * a * dt; }
        const dr = Math.exp(-0.9 * dt); p.vx *= dr; p.vz *= dr;
        const sp = Math.hypot(p.vx, p.vz); if (sp > 10) { p.vx *= 10 / sp; p.vz *= 10 / sp; }
        p.x += p.vx * dt; p.z += p.vz * dt;
        if (g.bound(p, { x0: AB.x0 + 0.6, x1: AB.x1 - 0.6, z0: AB.z0 + 0.6, z1: AB.z1 - 0.6 }, 0.6) && sp > 4) { g.sfx('tick'); g.burst(p.x, 0.6, p.z, s.rockCol, 3, { speed: 2, life: 0.3, size: 0.08 }); }
        p.y = 0.55 + Math.sin(g.t * 3 + p.i) * 0.08; p.vy = 0;
        p.face = Math.atan2(Math.cos(p.ang), Math.sin(p.ang));
        p.ship.userData.flame.scale.set(1, 0.3 + p.thrust * (0.8 + Math.random() * 0.5), 1);
        p.ship.userData.flame.visible = p.thrust > 0.05;
        p.hidden = p.inv > 0 && Math.sin(g.t * 30) > 0.4;
        p.mood = p.inv > 1 ? 'wow' : p.cd > 0 ? 'angry' : 'happy';
        p.shadow.visible = true; p.shadow.position.set(p.x, 0.04, p.z);
        if ((k.ap || k.a) && p.cd <= 0) {
          p.cd = k.ap ? 0.16 : 0.26;
          let obj = s.pool.pop();
          if (!obj) { obj = new T.Mesh(W3.geo('abshot', () => new T.CylinderGeometry(0.13, 0.13, 0.9, 8)), glow(p.color.main, 0.7)); obj.rotation.order = 'YXZ'; }
          obj.material = glow(p.color.main, 0.7); obj.visible = true; g.scene.add(obj);
          const cx = Math.cos(p.ang), cz = Math.sin(p.ang);
          s.shots.push({ x: p.x + cx * 0.95, z: p.z + cz * 0.95, vx: cx * 19 + p.vx * 0.5, vz: cz * 19 + p.vz * 0.5, life: 0.85, p, obj });
          obj.rotation.set(PI / 2, Math.atan2(cx, cz), 0);
          if (!p.bot || Math.random() < 0.3) g.sfx('shoot');
          p.vx -= cx * 0.5; p.vz -= cz * 0.5;
        }
        if (Math.random() < dt * 30 * p.thrust) g.burst(p.x - Math.cos(p.ang) * 1.5, 0.65, p.z - Math.sin(p.ang) * 1.5, ['#ffd166', '#ff7b00', p.color.light], 1, { speed: 1, life: 0.3, size: 0.12, gravity: 0 });
      }
      for (const p of g.players) p.fell = p.dead > 0;
      g.collide(0.85, 0.6);
      // shots
      for (let i = s.shots.length - 1; i >= 0; i--) {
        const b = s.shots[i];
        b.life -= dt; b.x += b.vx * dt; b.z += b.vz * dt;
        b.obj.position.set(b.x, 0.9, b.z);
        let hit = b.x < AB.x0 - 1 || b.x > AB.x1 + 1 || b.z < AB.z0 - 1 || b.z > AB.z1 + 1;
        if (!hit) for (let j = s.rocks.length - 1; j >= 0; j--) {
          const r = s.rocks[j];
          if (Math.hypot(b.x - r.x, b.z - r.z) < r.r + 0.12) { hit = true; const pts = APTS[r.size]; g.addScore(b.p, pts, { x: r.x, y: 1.8, z: r.z }); abBreak(g, j, b.vx, b.vz); break; }
        }
        if (hit || b.life <= 0) { g.remove(b.obj); s.pool.push(b.obj); s.shots.splice(i, 1); }
      }
      // rocks
      for (let j = s.rocks.length - 1; j >= 0; j--) {
        const r = s.rocks[j];
        if (s.hole) { const d = Math.hypot(r.x, r.z) || 0.01, a = 6 / (d + 1.5); r.vx -= r.x / d * a * dt; r.vz -= r.z / d * a * dt; const v = Math.hypot(r.vx, r.vz); if (v > 5) { r.vx *= 5 / v; r.vz *= 5 / v; } if (d < 1.1) { s.rocks.splice(j, 1); g.remove(r.obj); g.remove(r.sh); g.burst(0, 0.9, 0, ['#c77dff', '#ff9f40', '#ffffff'], 14, { speed: 3, life: 0.5, size: 0.12, gravity: 0 }); g.sfx('zap'); continue; } }
        r.x += r.vx * dt; r.z += r.vz * dt;
        if (r.x < AB.x0 + r.r) { r.x = AB.x0 + r.r; r.vx = Math.abs(r.vx); } if (r.x > AB.x1 - r.r) { r.x = AB.x1 - r.r; r.vx = -Math.abs(r.vx); }
        if (r.z < AB.z0 + r.r) { r.z = AB.z0 + r.r; r.vz = Math.abs(r.vz); } if (r.z > AB.z1 - r.r) { r.z = AB.z1 - r.r; r.vz = -Math.abs(r.vz); }
        r.obj.position.set(r.x, 0.9 + r.r * 0.3 + Math.sin(g.t * 1.5 + r.ph) * 0.12, r.z); r.obj.rotation.x += r.vr * dt; r.obj.rotation.y += r.vr * 0.7 * dt;
        r.sh.position.set(r.x, 0.035, r.z);
      }
      for (const p of g.players) {
        if (p.dead > 0) continue;
        if (s.hole && Math.hypot(p.x, p.z) < 1.2) { abCrash(g, p, 'SUCKED IN! -3'); continue; }
        if (p.inv > 0) continue;
        for (let j = s.rocks.length - 1; j >= 0; j--) {
          const r = s.rocks[j];
          if (Math.hypot(p.x - r.x, p.z - r.z) < r.r + 0.6) { abBreak(g, j, p.vx, p.vz); abCrash(g, p); break; }
        }
      }
      let mass = 0; for (const r of s.rocks) mass += r.size;
      if (mass < 9 + g.t / 6) {
        let x, z, tries = 0;
        do { if (Math.random() < 0.5) { x = Math.random() < 0.5 ? AB.x0 + 1.4 : AB.x1 - 1.4; z = U.rand(AB.z0 + 1.4, AB.z1 - 1.4); } else { x = U.rand(AB.x0 + 1.4, AB.x1 - 1.4); z = Math.random() < 0.5 ? AB.z0 + 1.4 : AB.z1 - 1.4; } tries++; } while (g.players.some((p) => Math.hypot(p.x - x, p.z - z) < 4.5) && tries < 10);
        const a = Math.atan2(-z, -x) + U.rand(-0.8, 0.8), v = U.rand(1, 2.2);
        abRock(g, x, z, Math.cos(a) * v, Math.sin(a) * v, 3);
      }
    },
    bot(g, p, dt) {
      const s = g.state, sk = g.botSkill;
      if (p.dead > 0) return { x: 0, y: 0 };
      // black hole / meteor danger first
      if (s.hole) { const d = Math.hypot(p.x, p.z); if (d < U.lerp(3, 5, sk)) return { x: p.x / (d || 1), y: p.z / (d || 1), a: true }; }
      if (s.mets) for (const m of s.mets) if (!m.done && Math.hypot(p.x - m.x, p.z - m.z) < 2.8 && Math.random() < 0.4 + sk) { const n = U.norm(p.x - m.x, p.z - m.z); return { x: n.x, y: n.y, a: true }; }
      let flee = null;
      for (const r of s.rocks) {
        const dx = r.x - p.x, dz = r.z - p.z, d = Math.hypot(dx, dz) - r.r;
        const closing = -(dx * (r.vx - p.vx) + dz * (r.vz - p.vz)) / Math.max(0.1, Math.hypot(dx, dz));
        if (d < 1.75 + closing * 0.35 * sk && (!flee || d < flee.d)) flee = { d, dx, dz };
      }
      if (flee && Math.random() < 0.6 + sk * 0.4) { const n = U.norm(-flee.dz, flee.dx); const sg = (n.x * p.vx + n.y * p.vz) >= 0 ? 1 : -1; return { x: n.x * sg - flee.dx / 10, y: n.y * sg - flee.dz / 10, a: true }; }
      let best = null, bv = -1e9;
      for (const r of s.rocks) { const d = Math.hypot(p.x - r.x, p.z - r.z); let v = APTS[r.size] * 2.25 - d; if (s.hole && Math.hypot(r.x, r.z) < 3) v -= 4; if (v > bv) { bv = v; best = r; } }
      if (!best) return g.steer(p, 0, s.hole ? 5 : 0, 0.5);
      const d = Math.hypot(p.x - best.x, p.z - best.z), tt = d / 19 * sk;
      p.aimN += (U.rand(-1, 1) - p.aimN) * 0.05;
      const ang = Math.atan2(best.z + best.vz * tt - p.z, best.x + best.vx * tt - p.x) + p.aimN * (1 - sk) * 0.4;
      const err = Math.abs(adiff(ang, p.ang));
      const m = d > 9 ? 0.75 : d < 4.2 ? 0.22 : 0.3;
      return { x: Math.cos(ang) * m, y: Math.sin(ang) * m, a: err < 0.25 && d < 13 && g.chance(2 + sk * 6, dt) };
    },
    hudText(g, p) { return p.score + ' pts' + (p.dead > 0 ? ' 💥' : ''); },
  });
})();
