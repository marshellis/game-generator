/* Minigame Mayhem — 3D race minigames (free roam, several maps each). Contract: games/README.md. */
'use strict';
(function () {
  const { U } = MM;
  const TAU = U.TAU;
  const W3 = MM.W3;
  const ORD = ['1ST!', '2ND!', '3RD!', '4TH'];
  const PLACE = ['1st', '2nd', '3rd', '4th'];

  // ------------------------------------------------------------ shared helpers
  function adiff(a, b) { let d = (a - b) % TAU; if (d > Math.PI) d -= TAU; if (d < -Math.PI) d += TAU; return d; }
  const texCache = {};
  function canvasTexture(key, w, h, paint) {
    if (!texCache[key]) {
      const cv = document.createElement('canvas'); cv.width = w; cv.height = h;
      paint(cv.getContext('2d'), w, h);
      texCache[key] = cv;
    }
    const t = new THREE.CanvasTexture(texCache[key]);
    t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 4;
    return t;
  }
  function checkerTex(nx = 16, ny = 2) {
    return canvasTexture('chk' + nx + 'x' + ny, nx * 16, ny * 16, (c) => { for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) { c.fillStyle = (i + j) % 2 ? '#15121f' : '#ffffff'; c.fillRect(i * 16, j * 16, 16, 16); } });
  }
  // flat plane on the ground (XZ), rotated by ry
  function groundPlane(g, w, d, mat, x, y, z, ry = 0) {
    const m = new g.T.Mesh(new g.T.PlaneGeometry(w, d), mat);
    m.rotation.x = -Math.PI / 2; m.rotation.z = ry; m.position.set(x, y, z); m.receiveShadow = true; g.scene.add(m); return m;
  }
  // a finish arch across the course at (x, z), width wd, facing along Z
  function finishArch(g, x, y, z, wd, color = '#ff4d6d', ry = 0) {
    const T = g.T, grp = new T.Group();
    const strip = new T.Mesh(new T.PlaneGeometry(wd, 1.6), new T.MeshBasicMaterial({ map: checkerTex(Math.round(wd), 2) }));
    strip.rotation.x = -Math.PI / 2; strip.position.y = 0.03; grp.add(strip);
    for (const sx of [-1, 1]) { const post = g.props.pillar(4.6, color); post.position.x = sx * (wd / 2 + 0.5); grp.add(post); }
    const banner = W3.mesh(new T.BoxGeometry(wd + 1.6, 1, 0.3), W3.mat(color)); banner.position.y = 4.9; grp.add(banner);
    const chk = new T.Mesh(new T.PlaneGeometry(wd + 1.2, 0.7), new T.MeshBasicMaterial({ map: checkerTex(Math.round(wd + 1), 2) })); chk.position.set(0, 4.9, 0.16); grp.add(chk);
    const bb = g.props.bunting(wd); bb.position.set(0, 4.3, 0.2); grp.add(bb);
    grp.position.set(x, y, z); grp.rotation.y = ry; g.scene.add(grp);
    return grp;
  }
  // race bookkeeping: p.done / p.place / s.order; finishers score above everyone still racing
  function crossLine(g, s, p) {
    if (p.done) return;
    p.done = true; s.order.push(p); p.place = s.order.length;
    g.sfx(p.place === 1 ? 'win' : 'good');
    g.confetti(p.x, (p.y || 0) + 2, p.z, p.place === 1 ? 60 : 30);
    g.pop(p.x, (p.y || 0) + 2.6, p.z, ORD[p.place - 1], p.color.light, 42);
    if (p.place === 1) g.shake(5);
  }
  function raceTick(g, s, dt, prog, wait = 5) {
    for (const p of g.players) p.score = p.done ? 1000 - p.place : prog(p);
    const n = g.players.length;
    if (s.order.length >= n) { g.finish(s.order.slice()); return; }
    if (s.order.length) {
      s.lastT = (s.lastT || 0) + dt;
      if (s.lastT > wait) g.finish(s.order.concat(g.players.filter((p) => !p.done).sort((a, b) => prog(b) - prog(a))));
    }
  }
  // keep the sun (and its shadow camera) above the action when the action climbs or descends
  function sunFollows(w) {
    const f = w.frame;
    w.frame = function (pts, dt) { f(pts, dt); w.sun.position.y = w.cam.target.y + 22; };
  }
  function ambient(g, color, i) { g.scene.add(new g.T.AmbientLight(color, i)); }
  function fogRange(w, near, far) { if (w.scene.fog) { w.scene.fog.near = near; w.scene.fog.far = far; } }
  function snowfall(g, w, rate = 30, y = 12) {
    w.onUpdate((dt) => { const c = w.cam.target; if (Math.random() < dt * rate) w.fx.burst(c.x + U.rand(-22, 22), c.y + y, c.z + U.rand(-24, 8), '#ffffff', 1, { speed: 0.3, life: 5, size: 0.08, gravity: 0.6, drag: 0.2, up: 0 }); });
  }

  // keep scenery coming: anything that falls behind the camera jumps ahead by `len` (and down the slope, if any)
  function recycler(w, list, getZ, len, behind = 24, slope = 0) {
    w.onUpdate(() => { const z0 = getZ(); for (const o of list) { while (o.position.z > z0 + behind) { o.position.z -= len; o.position.y -= slope * len; } } });
  }
  // everything a decor() call added to the scene (meshes and groups), so it can be recycled
  function decorOf(g, fn) { const n0 = g.scene.children.length; fn(); return g.scene.children.slice(n0).filter((o) => o.isMesh || o.type === 'Group'); }

  // ===================================================================== HURDLE HOP
  // A wide running track. Steer anywhere, jump the hurdles (or find a gap), first over the line wins.
  const HL = 165, HW = 7;
  function trackTexture(base, line, lanes) {
    return canvasTexture('htrack' + base + line + lanes, 256, 64, (c, w, h) => {
      c.fillStyle = base; c.fillRect(0, 0, w, h);
      for (let i = 0; i < 500; i++) { c.fillStyle = Math.random() < 0.5 ? 'rgba(0,0,0,0.12)' : 'rgba(255,255,255,0.1)'; c.fillRect(Math.random() * w, Math.random() * h, 2, 2); }
      c.fillStyle = line; for (let k = 0; k <= lanes; k++) { const x = Math.round(k / lanes * (w - 4)); c.fillRect(x, 0, 4, h); }
    });
  }
  function hurdleMesh(g, wd, barCol, postCol) {
    const T = g.T, grp = new T.Group(), inner = new T.Group(); grp.add(inner);
    const post = W3.geo('hpost', () => new T.BoxGeometry(0.12, 0.92, 0.12)), foot = W3.geo('hfoot', () => new T.BoxGeometry(0.12, 0.06, 0.7));
    for (const sx of [-1, 1]) {
      const p = W3.mesh(post, W3.mat(postCol, { metal: 0.3, rough: 0.5 })); p.position.set(sx * (wd / 2 - 0.12), 0.46, 0); inner.add(p);
      const f = W3.mesh(foot, W3.mat(postCol, { metal: 0.3, rough: 0.5 })); f.position.set(sx * (wd / 2 - 0.12), 0.03, 0.2); inner.add(f);
    }
    const bar = W3.mesh(W3.geo('hbar' + wd, () => new T.BoxGeometry(wd - 0.1, 0.22, 0.1)), W3.mat(barCol)); bar.position.y = 0.86; inner.add(bar);
    const stripe = W3.mesh(W3.geo('hstripe' + wd, () => new T.BoxGeometry(wd * 0.34, 0.23, 0.11)), W3.mat('#ffffff')); stripe.position.y = 0.86; inner.add(stripe);
    return grp;
  }
  function hurdleMap(name, sky, o) {
    return {
      name,
      build(g, w) {
        w.setSky(sky);
        const T = g.T, s = g.state;
        s.ice = o.ice || 0; s.mud = []; s.rows = [];
        w.ground(o.edge, 420, { tile: 4 });
        const tm = new T.MeshStandardMaterial({ map: trackTexture(o.track, o.line, 5), roughness: o.ice ? 0.2 : 0.85, metalness: o.ice ? 0.1 : 0 });
        tm.map.repeat.set(1, (HL + 40) / 8);
        groundPlane(g, HW * 2 + 0.6, HL + 40, tm, 0, 0.01, -HL / 2 + 6);
        // hurdle rows: 5 segments across; some rows leave a gap you can steer through instead of jumping
        const segW = (HW * 2) / 5;
        for (let z = -12; z > -HL + 8; z -= U.rand(8.5, 11.5)) {
          const gap = Math.random() < (o.gaps ?? 0.45) ? U.randi(0, 4) : -1;
          const row = { z, segs: [] };
          for (let k = 0; k < 5; k++) {
            if (k === gap) continue;
            const x = -HW + segW * (k + 0.5);
            const obj = hurdleMesh(g, segW, o.bar, o.post); g.add(obj, x, 0, z);
            row.segs.push({ x, w: segW, obj, down: false, fall: 0 });
          }
          s.rows.push(row);
        }
        if (o.mud) for (let i = 0; i < 9; i++) {
          const r = U.rand(1.3, 2.2), x = U.rand(-HW + 1.5, HW - 1.5), z = U.rand(-20, -HL + 15);
          if (s.rows.some((rw) => Math.abs(rw.z - z) < r + 1.2)) continue;
          const m = new T.Mesh(W3.geo('mud', () => new T.CircleGeometry(1, 20)), W3.mat('#5a3a1e', { rough: 0.3, flat: false }));
          m.rotation.x = -Math.PI / 2; m.scale.set(r, r * 0.8, 1); m.position.set(x, 0.025, z); m.receiveShadow = true; g.scene.add(m);
          s.mud.push({ x, z, r: r * 0.85 });
        }
        finishArch(g, 0, 0, -HL, HW * 2 + 0.6, o.arch || '#ff4d6d');
        // start line
        const sl = new T.Mesh(new T.PlaneGeometry(HW * 2, 0.3), new T.MeshBasicMaterial({ color: '#ffffff' })); sl.rotation.x = -Math.PI / 2; sl.position.set(0, 0.03, 0.6); g.scene.add(sl);
        for (let m = 25; m < HL; m += 25) for (const sx of [-1, 1]) g.add(g.props.flag(m % 50 ? '#3fa7ff' : '#ffcf33'), sx * (HW + 0.6), 0, -m);
        recycler(w, decorOf(g, () => o.decor(g, w)), () => w.cam.target.z, 90, 26);
        w.cam.tilt = 0.55; w.cam.minDist = 12; w.cam.maxDist = 24; w.cam.lookAhead = -4; w.cam.smooth = 3;
      },
    };
  }
  MM.register({
    id: 'hurdle-hop', name: 'Hurdle Hop', emoji: '🏃', hue: 8, music: 'race', three: true,
    tag: 'Leap every hurdle!',
    desc: 'Sprint down a wide track and jump the hurdles. Clip one and you trip! Spot a gap in a row and you can run straight through it.',
    controls: 'Move = run & steer · Action = JUMP',
    goal: 'First across the finish line wins!',
    duration: 40, rankBy: 'score',
    maps: [
      hurdleMap('Stadium Lights', 'night', {
        edge: 'grass', track: '#c4473a', line: '#f3eee6', bar: '#ff4d6d', post: '#e8e8f0', arch: '#3fa7ff',
        decor(g, w) {
          ambient(g, '#c9d4ff', 0.45);
          for (let z = 4; z > -86; z -= 9) for (const sx of [-1, 1]) { const b = g.props.bleachers(8.6, 3); b.position.set(sx * (HW + 4.2), 0, z); b.rotation.y = -sx * Math.PI / 2; w.scene.add(b); }
          for (let z = -10; z > -86; z -= 30) for (const sx of [-1, 1]) {
            const pole = g.props.pillar(9, '#3a3f52'); g.add(pole, sx * (HW + 2.2), 0, z);
            const lamp = W3.mesh(W3.geo('flood', () => new THREE.BoxGeometry(2.2, 1, 0.5)), W3.mat('#fffbe0', { emissive: '#fff4b0', ei: 1.5 })); lamp.position.set(sx * (HW + 2.2), 9.6, z); lamp.rotation.x = -0.5; w.scene.add(lamp);
          }
          const l1 = w.point('#fff2c8', 1.1, 40, 0, 10, 0);
          w.onUpdate(() => { l1.position.z = w.cam.target.z - 4; });
          w.onUpdate((dt) => { if (Math.random() < dt * 5) { const sx = U.choice([-1, 1]); w.fx.burst(sx * U.rand(HW + 4, HW + 7), U.rand(1.5, 3.5), w.cam.target.z + U.rand(-15, 5), '#ffffff', 1, { speed: 0, life: 0.12, size: 0.35, gravity: 0 }); } });
        },
      }),
      hurdleMap('Farm Fields', 'day', {
        edge: 'grass', track: '#9c6a42', line: '#e9d9b0', bar: '#c58d55', post: '#7a4a22', arch: '#ff9f1c', mud: true, gaps: 0.35,
        decor(g, w) {
          for (let z = 0; z > -90; z -= 4) for (const sx of [-1, 1]) { const f = g.props.fence(4); f.rotation.y = Math.PI / 2; g.add(f, sx * (HW + 0.9), 0, z - 2); }
          for (let z = -5; z > -88; z -= U.rand(5, 9)) for (const sx of [-1, 1]) g.add(g.props.tree({ scale: U.rand(1.6, 2.4) }), sx * U.rand(HW + 3, HW + 12), 0, z);
          for (let z = -20; z > -88; z -= 30) { const sx = U.choice([-1, 1]); const h = g.props.house({ w: 4, d: 3.4, h: 2.8, color: '#c0392b', roof: '#5a3a2a' }); h.rotation.y = -sx * Math.PI / 2; g.add(h, sx * (HW + 9), 0, z); }
          for (let i = 0; i < 18; i++) g.add(g.props.flowers(6, 1), U.choice([-1, 1]) * U.rand(HW + 2, HW + 10), 0, U.rand(5, -85));
          w.clouds(10, 14);
        },
      }),
      hurdleMap('Frosty Fjord', 'snow', {
        edge: 'snow', track: '#a9dcf5', line: '#ffffff', bar: '#3fa7ff', post: '#ffffff', arch: '#c77dff', ice: 0.55, gaps: 0.55,
        decor(g, w) {
          for (let z = 0; z > -88; z -= U.rand(3, 6)) for (const sx of [-1, 1]) g.add(g.props.pine({ snow: Math.random() < 0.6, scale: U.rand(1.5, 2.6) }), sx * U.rand(HW + 2, HW + 14), 0, z);
          for (let i = 0; i < 10; i++) g.add(g.props.rock({ color: '#e8f2fb', scale: U.rand(1, 2.4) }), U.choice([-1, 1]) * U.rand(HW + 1.5, HW + 6), 0, U.rand(0, -88));
          snowfall(g, w, 40);
        },
      }),
    ],
    init(g) {
      const s = g.state; s.order = []; s.lastT = 0;
      g.spawnLine(2, -5, 5);
      for (const p of g.players) Object.assign(p, { done: false, place: 0, boostT: 0, botRow: null, botLead: 0.3, botTx: p.x, botPrev: false, face: Math.PI });
    },
    update(g, dt) {
      const s = g.state;
      for (const row of s.rows) for (const sg of row.segs) if (sg.down && sg.fall < 1) { sg.fall = Math.min(1, sg.fall + dt * 5); sg.obj.rotation.x = -1.5 * U.easeOutCubic(sg.fall); }
      for (const p of g.players) {
        g.tickTimers(p, dt);
        p.boostT -= dt;
        const prevZ = p.z;
        if (p.done) { p.vx *= Math.exp(-3 * dt); p.vz *= Math.exp(-3 * dt); p.x += p.vx * dt; p.z += p.vz * dt; g.physics(p, dt); p.mood = 'grin'; p.face = undefined; continue; }
        const mud = s.mud.some((m) => Math.hypot(p.x - m.x, p.z - m.z) < m.r);
        const top = 8.6 * (mud && p.grounded ? 0.5 : 1) * (p.boostT > 0 ? 1.18 : 1);
        if (p.grounded) {
          if (p.in.ap && p.stun <= 0 && g.jump(p, 10.5)) g.burst(p.x, 0.1, p.z, s.ice ? '#ffffff' : '#e8c9a0', 6, { speed: 2, life: 0.35, size: 0.12, gravity: 2 });
          const k = p.stun > 0 ? 3 : s.ice ? 2.2 : 6.5, f = 1 - Math.exp(-k * dt);
          const ix = p.stun > 0 ? 0 : p.in.x, iz = p.stun > 0 ? 0 : p.in.y;
          p.vx += (ix * 6.5 - p.vx) * f; p.vz += (iz * (iz < 0 ? top : top * 0.5) - p.vz) * f;
          if (mud && Math.hypot(p.vx, p.vz) > 2 && Math.random() < dt * 14) g.burst(p.x, 0.1, p.z, ['#5a3a1e', '#7a5230'], 1, { speed: 2.5, life: 0.4, size: 0.12, gravity: 9 });
        } else { p.vx += p.in.x * 6 * dt; }
        p.x += p.vx * dt; p.z += p.vz * dt;
        g.physics(p, dt);
        g.bound(p, { x0: -HW + 0.45, x1: HW - 0.45, z0: -HL - 30, z1: 3 }, 0.2);
        p.mood = p.stun > 0 ? 'dizzy' : !p.grounded ? 'wow' : p.boostT > 0 ? 'grin' : 'happy';
        p.face = p.stun > 0 ? undefined : Math.atan2(p.vx * 0.5, Math.min(-0.6, p.vz));
        // hurdles
        for (const row of s.rows) {
          if (!(prevZ > row.z && p.z <= row.z)) continue;
          for (const sg of row.segs) {
            if (sg.down || Math.abs(p.x - sg.x) > sg.w / 2 + 0.3) continue;
            if (p.y < 0.78) {
              sg.down = true; p.stun = 0.6; p.vz = 2.5; p.vx *= 0.3; p.squash = 0.4;
              g.burst(p.x, 0.9, p.z, ['#ffffff', '#ffe27a', '#ff6b6b'], 16, { speed: 5, life: 0.5, size: 0.13 });
              g.pop(p.x, 2.2, p.z, 'TRIP!', '#ff8fa3', 30); g.sfx('hit'); g.shake(4);
            } else if (p.y > 1.2) {
              p.boostT = 0.9; g.burst(p.x, p.y, ['#ffe27a', '#ffffff'], 10, { speed: 3, life: 0.5, size: 0.1, gravity: 2 });
              if (!p.bot) { g.pop(p.x, p.y + 1.6, p.z, 'NICE!', '#ffe27a', 26); g.sfx('ding'); }
            }
          }
        }
        if (p.boostT > 0 && Math.random() < dt * 20) g.burst(p.x, 0.3, p.z + 0.4, ['#ffffff', p.color.light], 1, { speed: 1, life: 0.35, size: 0.11, gravity: -1 });
        if (p.z <= -HL) crossLine(g, s, p);
      }
      g.collide(0.5, 0.2);
      raceTick(g, s, dt, (p) => -p.z);
    },
    bot(g, p) {
      const s = g.state;
      if (p.done) return { x: 0, y: 0 };
      const sk = g.botSkill;
      const row = s.rows.find((r) => r.z < p.z - 0.25);
      let a = false;
      if (row) {
        if (p.botRow !== row) {
          p.botRow = row;
          // look for an open slot (a gap or a knocked-down hurdle) we can reach in time
          const segW = (HW * 2) / 5, t = (p.z - row.z) / 8.6;
          let best = null, bd = 1e9;
          for (let k = 0; k < 5; k++) {
            const x = -HW + segW * (k + 0.5);
            const sg = row.segs.find((q) => Math.abs(q.x - x) < 0.1);
            if (sg && !sg.down) continue;
            const d = Math.abs(x - p.x);
            if (d < bd && d < t * 6.5 * U.lerp(0.4, 0.85, sk)) { bd = d; best = x; }
          }
          p.botGap = best !== null && Math.random() < 0.3 + sk * 0.6;
          p.botTx = p.botGap ? best : U.clamp(p.x + U.rand(-1, 1), -HW + 1, HW - 1);
          p.botLead = 0.31 + U.rand(-1, 1) * (1 - sk) * 0.34 + (Math.random() < (1 - sk) * 0.12 ? -0.25 : 0);
        }
        if (!p.botGap) {
          const t = (p.z - row.z) / Math.max(3, -p.vz);
          a = !p.botPrev && p.grounded && t <= p.botLead;
        }
      }
      p.botPrev = a;
      let tx = p.botTx;
      for (const m of s.mud) if (m.z < p.z && m.z > p.z - 7 && Math.abs(m.x - tx) < m.r + 0.6 && sk > 0.4) tx = m.x + (tx > m.x ? 1 : -1) * (m.r + 0.9);
      return { x: U.clamp((tx - p.x) * 0.9, -1, 1), y: -U.lerp(0.88, 1, sk), a };
    },
    hudText(g, p) { return p.done ? PLACE[p.place - 1] + ' place' : Math.max(0, Math.round(HL + p.z)) + ' m to go'; },
  });

  // ===================================================================== KART RING
  // Go-karts on a looping 3D circuit. Point the stick where you want to drive; 3 laps.
  const KLAPS = 3, KHALF = 2.7;
  function buildLoop(ctrl, spacing) {
    const dense = [], n = ctrl.length;
    for (let i = 0; i < n; i++) {
      const p0 = ctrl[(i - 1 + n) % n], p1 = ctrl[i], p2 = ctrl[(i + 1) % n], p3 = ctrl[(i + 2) % n];
      for (let k = 0; k < 24; k++) {
        const t = k / 24, t2 = t * t, t3 = t2 * t;
        const f = (a, b, c2, d) => 0.5 * (2 * b + (-a + c2) * t + (2 * a - 5 * b + 4 * c2 - d) * t2 + (-a + 3 * b - 3 * c2 + d) * t3);
        dense.push([f(p0[0], p1[0], p2[0], p3[0]), f(p0[1], p1[1], p2[1], p3[1])]);
      }
    }
    const out = [dense[0].slice()]; let acc = 0;
    for (let i = 1; i <= dense.length; i++) {
      const a = dense[i - 1].slice(), b = dense[i % dense.length];
      let seg = Math.hypot(b[0] - a[0], b[1] - a[1]);
      while (acc + seg >= spacing) { const t = (spacing - acc) / seg; const q = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]; out.push(q); a[0] = q[0]; a[1] = q[1]; seg = Math.hypot(b[0] - a[0], b[1] - a[1]); acc = 0; }
      acc += seg;
    }
    if (Math.hypot(out[out.length - 1][0] - out[0][0], out[out.length - 1][1] - out[0][1]) < spacing * 0.6) out.pop();
    return out;
  }
  function ribbon(T, pts, half, y, vLen, closed = true) {
    const N = pts.length, M = closed ? N + 1 : N;
    const pos = new Float32Array(M * 6), uv = new Float32Array(M * 4), nrm = new Float32Array(M * 6), idx = [];
    let acc = 0;
    for (let i = 0; i < M; i++) {
      const p = pts[i % N], a = pts[(i - 1 + N) % N], b = pts[(i + 1) % N];
      const t = U.norm(b[0] - a[0], b[1] - a[1]); const nx = -t.y, nz = t.x;
      if (i) acc += Math.hypot(p[0] - pts[(i - 1) % N][0], p[1] - pts[(i - 1) % N][1]);
      pos.set([p[0] + nx * half, y, p[1] + nz * half, p[0] - nx * half, y, p[1] - nz * half], i * 6);
      uv.set([0, acc / vLen, 1, acc / vLen], i * 4);
      nrm.set([0, 1, 0, 0, 1, 0], i * 6);
      if (i < M - 1) { const k = i * 2; idx.push(k, k + 1, k + 2, k + 1, k + 3, k + 2); }
    }
    const gm = new T.BufferGeometry();
    gm.setAttribute('position', new T.BufferAttribute(pos, 3)); gm.setAttribute('uv', new T.BufferAttribute(uv, 2)); gm.setAttribute('normal', new T.BufferAttribute(nrm, 3));
    gm.setIndex(idx);
    return gm;
  }
  function kartMesh(g, col) {
    const T = g.T, k = new T.Group();
    const body = W3.mesh(W3.geo('kbody', () => new T.BoxGeometry(1.25, 0.32, 1.9)), W3.mat(col.main, { rough: 0.35, metal: 0.2 })); body.position.y = 0.32; k.add(body);
    const nose = W3.mesh(W3.geo('knose', () => new T.BoxGeometry(0.9, 0.22, 0.5)), W3.mat(col.dark, { rough: 0.4 })); nose.position.set(0, 0.3, 1.1); k.add(nose);
    const bump = W3.mesh(W3.geo('kbump', () => new T.BoxGeometry(1.4, 0.16, 0.18)), W3.mat('#2a2a36')); bump.position.set(0, 0.24, 1.38); k.add(bump);
    const wing = W3.mesh(W3.geo('kwing', () => new T.BoxGeometry(1.4, 0.08, 0.36)), W3.mat(col.light)); wing.position.set(0, 0.85, -0.95); k.add(wing);
    for (const sx of [-0.45, 0.45]) { const st = W3.mesh(W3.geo('kstrut', () => new T.BoxGeometry(0.08, 0.4, 0.08)), W3.mat('#2a2a36')); st.position.set(sx, 0.62, -0.95); k.add(st); }
    const wheelG = W3.geo('kwheel', () => new T.CylinderGeometry(0.27, 0.27, 0.24, 14)), wheelM = W3.mat('#1d1d26', { rough: 0.8 });
    const hubM = W3.mat('#c8ccd8', { metal: 0.6, rough: 0.3 });
    for (const [x, z] of [[-0.72, 0.62], [0.72, 0.62], [-0.72, -0.62], [0.72, -0.62]]) {
      const wh = W3.mesh(wheelG, wheelM); wh.rotation.z = Math.PI / 2; wh.position.set(x, 0.27, z); k.add(wh);
      const hub = W3.mesh(W3.geo('khub', () => new T.CylinderGeometry(0.12, 0.12, 0.26, 8)), hubM); hub.rotation.z = Math.PI / 2; hub.position.set(x, 0.27, z); k.add(hub);
    }
    const flame = new T.Mesh(W3.geo('kflame', () => new T.ConeGeometry(0.2, 0.8, 8)), W3.mat('#ffb000', { emissive: '#ff6a00', ei: 2 }));
    flame.rotation.x = -Math.PI / 2; flame.position.set(0, 0.35, -1.35); flame.visible = false; k.add(flame);
    k.userData.flame = flame;
    g.scene.add(k);
    return k;
  }
  function kartMap(name, sky, o) {
    return {
      name,
      build(g, w) {
        w.setSky(sky);
        const T = g.T, s = g.state;
        s.grip = o.grip || 8; s.offK = o.offK || 0.45; s.pads = []; s.solids = [];
        const pts = s.pts = buildLoop(o.ctrl, 1.0); const N = s.N = pts.length;
        s.dir = pts.map((p, i) => { const q = pts[(i + 1) % N]; return Math.atan2(q[0] - p[0], q[1] - p[1]); });
        w.ground(o.ground, 300, { tile: 4 });
        // asphalt + red/white kerbs
        const asphalt = canvasTexture('asph' + (o.road || ''), 128, 128, (c) => { c.fillStyle = o.road || '#6e7280'; c.fillRect(0, 0, 128, 128); for (let i = 0; i < 900; i++) { c.fillStyle = Math.random() < 0.5 ? 'rgba(0,0,0,0.13)' : 'rgba(255,255,255,0.12)'; c.fillRect(Math.random() * 128, Math.random() * 128, 2, 2); } c.fillStyle = 'rgba(255,255,255,0.75)'; c.fillRect(61, 0, 6, 64); });
        const road = new T.MeshStandardMaterial({ map: asphalt, roughness: o.grip < 4 ? 0.2 : 0.85, metalness: o.grip < 4 ? 0.2 : 0, color: o.roadTint || '#ffffff', side: THREE.DoubleSide });
        road.map.repeat.set(1, 1);
        const rm = new T.Mesh(ribbon(T, pts, KHALF, 0.02, KHALF * 2), road); rm.receiveShadow = true; w.scene.add(rm);
        const kerbTex = canvasTexture('kerb' + o.kerb, 16, 32, (c) => { c.fillStyle = o.kerb || '#e63946'; c.fillRect(0, 0, 16, 16); c.fillStyle = '#ffffff'; c.fillRect(0, 16, 16, 16); });
        const km = new T.MeshStandardMaterial({ map: kerbTex, roughness: 0.6, side: THREE.DoubleSide });
        for (const side of [-1, 1]) {
          const off = pts.map((p, i) => { const a = pts[(i - 1 + N) % N], b = pts[(i + 1) % N]; const t = U.norm(b[0] - a[0], b[1] - a[1]); return [p[0] - t.y * side * (KHALF + 0.25), p[1] + t.x * side * (KHALF + 0.25)]; });
          const kerb = new T.Mesh(ribbon(T, off, 0.28, 0.04, 2), km); kerb.receiveShadow = true; w.scene.add(kerb);
        }
        // direction chevrons on the road
        const chev = canvasTexture('chev', 64, 64, (c) => { c.strokeStyle = 'rgba(255,255,255,0.55)'; c.lineWidth = 9; c.beginPath(); c.moveTo(8, 50); c.lineTo(32, 18); c.lineTo(56, 50); c.stroke(); });
        const chm = new T.MeshBasicMaterial({ map: chev, transparent: true, depthWrite: false });
        for (let i = 12; i < N - 6; i += 24) { const p = pts[i]; const m = groundPlane(g, 2.2, 2.2, chm, p[0], 0.035, p[1]); m.rotation.z = s.dir[i] + Math.PI; }
        // boost pads
        if (o.pads) {
          const pm = new T.MeshBasicMaterial({ map: canvasTexture('bpad', 64, 64, (c) => { c.fillStyle = '#ff9f1c'; c.fillRect(0, 0, 64, 64); c.strokeStyle = '#fff3b0'; c.lineWidth = 8; for (const y of [14, 36]) { c.beginPath(); c.moveTo(10, y + 20); c.lineTo(32, y); c.lineTo(54, y + 20); c.stroke(); } }) });
          for (const f of o.pads) { const i = Math.floor(f * N); const p = pts[i]; const m = groundPlane(g, 2, 2.4, pm, p[0], 0.04, p[1]); m.rotation.z = s.dir[i] + Math.PI; s.pads.push({ x: p[0], z: p[1] }); }
        }
        // start/finish
        finishArch(g, pts[0][0], 0, pts[0][1], KHALF * 2 + 0.4, o.arch || '#ff4d6d', s.dir[0]);
        // scenery away from the road
        const nearRoad = (x, z, m) => { for (let i = 0; i < N; i += 2) if (Math.hypot(pts[i][0] - x, pts[i][1] - z) < m) return true; return false; };
        s.nearRoad = nearRoad;
        for (let i = 0, n = 0; i < 400 && n < (o.nDecor || 60); i++) {
          const x = U.rand(-34, 34), z = U.rand(-24, 18);
          if (nearRoad(x, z, KHALF + 2.2)) continue;
          const inside = Math.abs(x) < 24 && Math.abs(z) < 15;
          const pr = o.decor(g, inside); if (!pr) continue;
          g.add(pr, x, 0, z); n++;
          if (inside && o.solid) s.solids.push({ x, z, r: 0.7 });
        }
        if (o.extra) o.extra(g, w, s);
        fogRange(w, 60, 140);
        w.cam.tilt = 1.0; w.cam.minDist = 20; w.cam.maxDist = 34; w.cam.smooth = 2.5;
      },
    };
  }
  function tyreStack(g) {
    const grp = new g.T.Group();
    for (let i = 0; i < 3; i++) { const t = W3.mesh(W3.geo('tyre', () => new g.T.TorusGeometry(0.32, 0.16, 8, 14)), W3.mat(i % 2 ? '#e63946' : '#22222c')); t.rotation.x = Math.PI / 2; t.position.y = 0.16 + i * 0.3; grp.add(t); }
    return grp;
  }
  MM.register({
    id: 'kart-ring', name: 'Kart Ring', emoji: '🏎️', hue: 120, music: 'race', three: true,
    tag: 'Three laps. Go go go!',
    desc: 'Race go-karts around a twisty circuit. Point the stick where you want to drive. Stay on the road, the edges are slow! You have 3 boosts.',
    controls: 'Stick = steer & drive · Action = BOOST (3 per race)',
    goal: 'First to finish 3 laps wins!',
    duration: 45, rankBy: 'score',
    maps: [
      kartMap('Sunny Circuit', 'day', {
        ground: 'grass', arch: '#ff4d6d', pads: [0.18, 0.55, 0.8],
        ctrl: [[-17, 9], [-21, -1], [-15, -10], [-5, -11], [1, -5], [7, -11], [17, -10], [21, -1], [16, 7], [7, 5], [1, 11], [-9, 12]],
        decor: (g, inside) => (inside ? (Math.random() < 0.6 ? g.props.flowers(8, 1) : tyreStack(g)) : Math.random() < 0.7 ? g.props.tree({ scale: U.rand(1.5, 2.3) }) : tyreStack(g)),
        extra(g, w) { const b = g.props.bleachers(16, 4); b.position.set(-2, 0, -17); w.scene.add(b); const b2 = g.props.bleachers(16, 4); b2.position.set(2, 0, 18); b2.rotation.y = Math.PI; w.scene.add(b2); w.clouds(10, 18); },
      }),
      kartMap('Desert Canyon', 'sunset', {
        ground: 'sand', road: '#b89a7c', arch: '#ff9f1c', kerb: '#ff9f1c', offK: 0.33, solid: true, nDecor: 70,
        ctrl: [[-19, 7], [-20, -5], [-12, -11], [-2, -7], [8, -12], [19, -7], [19, 5], [11, 11], [4, 5], [-4, 11], [-12, 12]],
        decor: (g, inside) => (Math.random() < 0.55 ? g.props.cactus() : g.props.rock({ color: U.choice(['#c46a3a', '#a8552e', '#d9895a']), scale: U.rand(1.2, inside ? 1.6 : 4) })),
        extra(g, w) { for (let i = 0; i < 12; i++) { const r = g.props.rock({ color: U.choice(['#b0502a', '#c46a3a']), scale: U.rand(6, 11) }); g.add(r, U.rand(-50, 50), 0, U.rand(-48, -32)); } },
      }),
      kartMap('Frosty Loop', 'snow', {
        ground: 'snow', road: '#8fc6e6', arch: '#3fa7ff', kerb: '#3fa7ff', grip: 2.2,
        ctrl: [[-17, 9], [-21, 0], [-15, -9], [-5, -8], [0, -12], [9, -11], [19, -6], [20, 3], [13, 6], [6, 11], [-2, 12], [-10, 8]],
        decor: (g, inside) => (Math.random() < 0.75 ? g.props.pine({ snow: Math.random() < 0.6, scale: U.rand(1.4, inside ? 1.8 : 2.6) }) : g.props.rock({ color: '#e8f2fb', scale: U.rand(1, 2) })),
        extra(g, w) { snowfall(g, w, 40, 14); },
      }),
    ],
    init(g) {
      const s = g.state, N = s.N; s.order = []; s.lastT = 0;
      const grid = U.shuffle(g.players.map((p, k) => k));
      g.players.forEach((p, i) => {
        const k = grid[i], back = 3 + Math.floor(k / 2) * 3, j = N - back, side = (k % 2 ? 1 : -1) * 1.2;
        const h = s.dir[j];
        p.x = s.pts[j][0] + Math.cos(h) * side; p.z = s.pts[j][1] - Math.sin(h) * side; p.y = 0.32;
        Object.assign(p, { h, seg: j, prog: -back, lap: 0, boosts: 3, boostT: 0, padT: 0, off: false, done: false, place: 0, pace: U.rand(0.96, 1.02), laneOff: 0, botA: false, face: h, scale: 0.82 });
        p.kart = kartMesh(g, p.color); p.kart.position.set(p.x, 0, p.z); p.kart.rotation.y = h;
      });
    },
    update(g, dt) {
      const s = g.state, N = s.N;
      for (const p of g.players) {
        const k = p.in, mag = Math.min(1, Math.hypot(k.x, k.y));
        if (mag > 0.2 && !p.done) { const da = adiff(Math.atan2(k.x, k.y), p.h); const tr = 3.4 * dt; p.h += U.clamp(da, -tr, tr); }
        p.boostT -= dt; p.padT -= dt; p.dashT = p.boostT;
        if (k.ap && p.boosts > 0 && p.boostT <= 0 && !p.done) {
          p.boosts--; p.boostT = 1.1; g.sfx('whoosh'); g.shake(2);
          g.burst(p.x - Math.sin(p.h) * 1.3, 0.4, p.z - Math.cos(p.h) * 1.3, ['#ffd166', '#ff7b00', '#ffffff'], 16, { speed: 4, life: 0.4, size: 0.14, gravity: 0 });
        }
        for (const pd of s.pads) if (Math.hypot(p.x - pd.x, p.z - pd.z) < 1.4 && p.padT <= 0) { p.padT = 0.8; p.boostT = Math.max(p.boostT, 0.7); g.sfx('zap'); g.burst(p.x, 0.3, p.z, ['#ff9f1c', '#fff3b0'], 10, { speed: 3, life: 0.4, size: 0.12 }); }
        const fx = Math.sin(p.h), fz = Math.cos(p.h);
        let fwd = p.vx * fx + p.vz * fz, lat = p.vx * fz - p.vz * fx;
        const thr = p.done ? 0.2 : mag;
        const top = 13 * (p.off ? s.offK : 1) * (p.boostT > 0 ? 1.5 : 1) * thr;
        fwd += (top - fwd) * Math.min(1, (top > fwd ? 1.5 : 2.6) * dt);
        const prevLat = lat; lat *= Math.exp(-s.grip * dt);
        p.vx = fx * fwd + fz * lat; p.vz = fz * fwd - fx * lat;
        p.x += p.vx * dt; p.z += p.vz * dt;
        if (g.bound(p, { x0: -30, x1: 30, z0: -22, z1: 20 }, 0.3)) p.h += Math.PI * 0.02;
        g.solid(p, s.solids, 0.7);
        // nearest centreline sample (local search; delta clamped so shortcuts don't pay)
        let best = p.seg, bd = 1e12;
        for (let o = -14; o <= 14; o++) { const i = (p.seg + o + N) % N; const dx = s.pts[i][0] - p.x, dz = s.pts[i][1] - p.z, d = dx * dx + dz * dz; if (d < bd) { bd = d; best = i; } }
        let delta = best - p.seg; if (delta > N / 2) delta -= N; if (delta < -N / 2) delta += N;
        p.prog += U.clamp(delta, -3, 3); p.seg = best;
        const wasOff = p.off; p.off = Math.sqrt(bd) > KHALF + 0.5;
        const dust = g.mapIndex === 2 ? ['#ffffff', '#dff3ff'] : g.mapIndex === 1 ? ['#e8c48a', '#c9a06a'] : ['#6ab04c', '#3d7a2a', '#a3d977'];
        if (p.off && Math.random() < dt * 22 * Math.min(1, Math.abs(fwd) / 5)) g.burst(p.x, 0.2, p.z, dust, 1, { speed: 2.5, life: 0.4, size: 0.13, gravity: 6 });
        if (p.off && !wasOff && Math.abs(fwd) > 8) g.sfx('splash');
        if (Math.abs(prevLat) > 3 && !p.off && Math.random() < dt * 30) g.burst(p.x - fx * 0.8, 0.1, p.z - fz * 0.8, '#d0d4de', 1, { speed: 0.6, life: 0.7, size: 0.18, gravity: -0.5 });
        if (p.boostT > 0 && Math.random() < dt * 40) g.burst(p.x - fx * 1.4, 0.4, p.z - fz * 1.4, ['#ffd166', '#ff7b00'], 1, { speed: 1, life: 0.25, size: 0.14, gravity: 0 });
        const lap = Math.floor(p.prog / N);
        if (lap > p.lap && !p.done) {
          p.lap = lap;
          if (lap >= KLAPS) crossLine(g, s, p);
          else { g.pop(p.x, 2.2, p.z, lap === KLAPS - 1 ? 'FINAL LAP!' : 'LAP ' + (lap + 1), p.color.light, 28); g.sfx('ding'); }
        }
        p.y = 0.32; p.vy = 0; p.face = p.h;
        p.mood = p.done ? 'grin' : p.boostT > 0 ? 'angry' : p.off ? 'wow' : 'happy';
        // kart visual
        const kt = p.kart; kt.position.set(p.x, 0, p.z); kt.rotation.y = p.h; kt.rotation.z = U.clamp(-lat * 0.03, -0.12, 0.12);
        kt.userData.flame.visible = p.boostT > 0; if (p.boostT > 0) kt.userData.flame.scale.set(1, 0.8 + Math.random() * 0.6, 1);
      }
      g.collide(0.8, 0.5);
      raceTick(g, s, dt, (p) => p.prog, 6);
    },
    bot(g, p, dt) {
      const s = g.state, N = s.N, sk = g.botSkill;
      if (g.chance(0.7, dt)) p.laneOff = U.rand(-1, 1) * (1.3 - sk) * 1.4;
      const look = Math.round(5 + sk * 4 + (s.grip < 4 ? 2 : 0));
      const j = (p.seg + look) % N, h = s.dir[j];
      const tx = s.pts[j][0] + Math.cos(h) * p.laneOff, tz = s.pts[j][1] - Math.sin(h) * p.laneOff;
      const mv = g.steer(p, tx, tz, 0.4);
      const turn = Math.abs(adiff(s.dir[(p.seg + look * 2) % N], s.dir[p.seg]));
      const slow = turn > 0.8 ? U.lerp(0.6, 0.8, sk) * (s.grip < 4 ? 0.85 : 1) : turn > 0.45 ? U.lerp(0.8, 0.92, sk) : 1;
      const thr = U.lerp(0.86, 0.99, sk) * p.pace * slow;
      const want = p.boosts > 0 && turn < 0.25 && g.t > 2 && g.chance(0.25 + sk * 0.4, dt);
      const a = want && !p.botA; p.botA = a;
      return { x: mv.x * thr, y: mv.y * thr, a };
    },
    hudText(g, p) { return p.done ? PLACE[p.place - 1] + ' place' : 'Lap ' + Math.min(KLAPS, Math.max(1, p.lap + 1)) + '/' + KLAPS + '  ' + '⚡'.repeat(p.boosts); },
  });
  // ===================================================================== FLAPPY FLOCK
  // Fly forward through rows of 3D pipes. Each column has its own gap: steer left/right AND flap to line up.
  const FX = 6, FCOLS = 4, FCW = 3, FROWS = 8, FSPACE = 12.5, FCEIL = 10.5;
  function pipeMap(name, sky, o) {
    return {
      name,
      build(g, w) {
        w.setSky(sky);
        const T = g.T, s = g.state;
        s.G = o.G || 21; s.flap = o.flap || 6.6; s.move = o.move || 0; s.sp0 = o.sp || 9;
        const gr = w.ground(o.ground, 260, { tile: 4 }); s.groundMesh = gr; s.groundTile = 4;
        // pipe rows (pooled, recycled ahead of the flock)
        const body = W3.geo('fpipe', () => new T.CylinderGeometry(1.42, 1.42, 1, 20)), lip = W3.geo('flip', () => new T.CylinderGeometry(1.56, 1.56, 0.55, 20));
        const pm = W3.mat(o.pipe, { rough: 0.45, flat: false, emissive: o.glow || '#000000', ei: o.glow ? 0.35 : 1 }), lm = W3.mat(o.lip || o.pipe, { rough: 0.4, flat: false, emissive: o.glow || '#000000', ei: o.glow ? 0.5 : 1 });
        const pm2 = W3.mat(o.pipe2 || o.pipe, { rough: 0.45, flat: false, emissive: o.glow || '#000000', ei: o.glow ? 0.35 : 1 });
        s.rows = [];
        for (let r = 0; r < FROWS; r++) {
          const row = { z: 0, cols: [], passed: {} };
          for (let c = 0; c < FCOLS; c++) {
            const x = -FX + FCW * (c + 0.5);
            const col = { x, gy: 4, gh: 3.4, ph: U.rand(0, TAU), amp: 0, parts: [] };
            const pmc = c % 2 ? pm2 : pm;
            for (let k = 0; k < 4; k++) { const m = W3.mesh(k < 2 ? body : lip, k < 2 ? pmc : lm); g.scene.add(m); col.parts.push(m); }
            if (o.cap) { const cap = o.cap(g); g.scene.add(cap); col.cap = cap; }
            row.cols.push(col);
          }
          s.rows.push(row);
        }
        s.decor = [];
        o.decor(g, w, s);
        recycler(w, s.decor, () => s.z, 130, 20);
        w.cam.smooth = 5; w.cam.fixed = { pos: [0, 6.5, 13], look: [0, 4, -4] };
      },
    };
  }
  function placePipe(col, top) {
    const lo = col.gy - col.gh / 2, hi = col.gy + col.gh / 2;
    const [b1, b2, l1, l2] = col.parts;
    b1.scale.y = Math.max(0.01, lo); b1.position.set(col.x, lo / 2, col.zz);
    const th = top - hi; b2.scale.y = Math.max(0.01, th); b2.position.set(col.x, hi + th / 2, col.zz);
    l1.position.set(col.x, lo - 0.25, col.zz); l2.position.set(col.x, hi + 0.25, col.zz);
    if (col.cap) col.cap.position.set(col.x, top, col.zz);
  }
  function resetRow(g, s, row, z) {
    row.z = z; row.passed = {};
    const lvl = Math.min(1, g.t / 40);
    const gh = U.lerp(3.8, 3.1, lvl);
    // one "easy" column that is close to the previous row's easy gap, the rest random
    const easyC = U.clamp((s.lastEasyC ?? 1) + U.randi(-1, 1), 0, FCOLS - 1); s.lastEasyC = easyC;
    const easyY = U.clamp((s.lastEasyY ?? 4.5) + U.rand(-2.2, 2.2), 2.4, FCEIL - 3); s.lastEasyY = easyY;
    for (let c = 0; c < FCOLS; c++) {
      const col = row.cols[c];
      col.gh = c === easyC ? gh + 0.3 : gh; col.zz = z;
      col.base = c === easyC ? easyY : U.rand(2.2, FCEIL - 2.6);
      col.amp = s.move ? U.rand(0.5, 1.0) * s.move : 0; col.sp = U.rand(0.8, 1.4); col.ph = U.rand(0, TAU);
      col.gy = col.base;
      placePipe(col, FCEIL + 2.5);
    }
  }
  function gapY(col, t) { return col.base + Math.sin(t * (col.sp || 1) + col.ph) * col.amp; }
  MM.register({
    id: 'flappy-flock', name: 'Flappy Flock', emoji: '🐦', hue: 30, music: 'race', three: true,
    tag: 'Flap through the pipes!',
    desc: 'Everyone is a little bird flying through rows of pipes. Each pipe has its gap at a different height: steer left and right to pick one, and flap to line up. Touch a pipe or the ground and you are out!',
    controls: 'Move = steer (left/right, speed up/slow down) · Action = FLAP',
    goal: 'Last bird flying wins!',
    duration: 40, rankBy: 'survival',
    maps: [
      pipeMap('Sunset Valley', 'sunset', {
        ground: 'grass', pipe: '#4cb84a', pipe2: '#3fa03f', lip: '#7ee25a',
        decor(g, w, s) {
          for (let i = 0; i < 26; i++) { const sx = i % 2 ? 1 : -1; const t = g.props.tree({ scale: U.rand(2, 3.5) }); g.add(t, sx * U.rand(FX + 3, FX + 16), 0, -i * 5); s.decor.push(t); }
          const hm = W3.mat('#6a3f7a', { flat: false, rough: 1 });
          for (let i = 0; i < 10; i++) { const h = new g.T.Mesh(W3.geo('hill', () => new g.T.SphereGeometry(1, 20, 12)), hm); h.scale.set(U.rand(10, 18), U.rand(5, 10), 8); g.add(h, (i % 2 ? 1 : -1) * U.rand(26, 40), -1, -i * 13); s.decor.push(h); }
          w.clouds(10, 10);
        },
      }),
      pipeMap('Sky Castle', 'day', {
        ground: 'snow', pipe: '#a593d6', pipe2: '#9180c4', lip: '#ffcf33', move: 1, sp: 8.5,
        cap: (g) => { const c = W3.mesh(W3.geo('fcap', () => new g.T.ConeGeometry(1.4, 2.2, 10)), W3.mat('#e63946')); c.position.y = 1.1; const grp = new g.T.Group(); grp.add(c); return grp; },
        decor(g, w, s) {
          s.groundMesh.material.color.set('#f4f8ff');
          for (let i = 0; i < 30; i++) { const c = g.props.cloud({ scale: U.rand(1.5, 3) }); g.add(c, (i % 2 ? 1 : -1) * U.rand(FX + 3, FX + 20), U.rand(-0.5, 6), -i * 4.5); s.decor.push(c); }
          for (let i = 0; i < 6; i++) { const t = g.props.pillar(U.rand(8, 14), '#d8d2e6'); g.add(t, (i % 2 ? 1 : -1) * U.rand(18, 28), 0, -i * 22); s.decor.push(t); }
          for (let i = 0; i < 8; i++) { const b = g.props.balloon(); b.scale.setScalar(2.5); g.add(b, (i % 2 ? 1 : -1) * U.rand(FX + 2, FX + 9), U.rand(2, 6), -i * 16); s.decor.push(b); }
        },
      }),
      pipeMap('Coral Reef', 'underwater', {
        ground: 'sand', pipe: '#ff7aa8', pipe2: '#f2668f', lip: '#ffb3c1', G: 13, flap: 5.2, sp: 7.5, glow: '#5a1030',
        decor(g, w, s) {
          ambient(g, '#9fe6ff', 0.3);
          for (let i = 0; i < 30; i++) { const r = g.props.rock({ color: U.choice(['#e07a5f', '#f2cc8f', '#81b29a', '#c77dff']), scale: U.rand(1.5, 3.5) }); g.add(r, (i % 2 ? 1 : -1) * U.rand(FX + 2, FX + 14), 0, -i * 4); s.decor.push(r); }
          for (let i = 0; i < 20; i++) { const k = new g.T.Group(); const km = W3.mat(U.choice(['#4ee07a', '#2fb36b']), { flat: false }); for (let j = 0; j < 5; j++) { const b = W3.mesh(W3.geo('kelp', () => new g.T.SphereGeometry(0.35, 8, 6)), km); b.scale.y = 2; b.position.set(Math.sin(j) * 0.2, 0.6 + j * 1.2, 0); k.add(b); } g.add(k, (i % 2 ? 1 : -1) * U.rand(FX + 1.5, FX + 6), 0, -i * 6); s.decor.push(k); w.onUpdate((dt, t) => { k.rotation.z = Math.sin(t * 1.3 + i) * 0.12; }); }
          w.onUpdate((dt) => { if (Math.random() < dt * 14) { const c = w.cam.target; w.fx.burst(c.x + U.rand(-12, 12), 0.3, c.z + U.rand(-20, 4), ['#e0fbff', '#9fe6ff'], 1, { speed: 0.3, life: 4, size: 0.12, gravity: -1.5, drag: 0.3, up: 1 }); } });
        },
      }),
    ],
    init(g) {
      const s = g.state; s.z = 0; s.sp = s.sp0;
      s.rows.forEach((row, i) => resetRow(g, s, row, -16 - i * FSPACE));
      g.players.forEach((p, k) => Object.assign(p, { x: -4.5 + k * 3, y: 4 + (k % 2) * 0.8, z: -(k % 2) * 1.2, off: -(k % 2) * 1.2, vy: 2, flapT: 0, think: 0, aimC: null, aimY: 4, noise: 0, face: Math.PI }));
      for (const p of g.players) {
        const body = p.obj.userData.body, wm = W3.mat(p.color.light, { flat: false, rough: 0.5 });
        p.wings = [-1, 1].map((sx) => { const piv = new g.T.Group(); piv.position.set(sx * 0.42, 0.62, -0.05); const wg = W3.mesh(W3.geo('wing', () => new g.T.SphereGeometry(1, 12, 8)), wm); wg.scale.set(0.42, 0.07, 0.24); wg.position.x = sx * 0.36; piv.add(wg); body.add(piv); return piv; });
        const beak = W3.mesh(W3.geo('beak', () => new g.T.ConeGeometry(0.11, 0.3, 8)), W3.mat('#ffb000')); beak.rotation.x = Math.PI / 2; beak.position.set(0, 0.6, 0.55); body.add(beak);
        p.ring = false; p.keepVisible = false;
      }
      s.groundMesh.position.z = 0;
    },
    update(g, dt) {
      const s = g.state;
      s.sp = s.sp0 + Math.min(3, g.t * 0.08);
      s.z -= s.sp * dt;
      // recycle rows that fell behind
      for (const row of s.rows) {
        if (row.z > s.z + 10) { const front = Math.min(...s.rows.map((r) => r.z)); resetRow(g, s, row, front - FSPACE); }
        if (s.move) for (const col of row.cols) { col.gy = gapY(col, g.t); placePipe(col, FCEIL + 2.5); }
        const vis = row.z < s.z + 1.9; for (const col of row.cols) { for (const m of col.parts) m.visible = vis; if (col.cap) col.cap.visible = vis; }
      }
      s.groundMesh.position.z = s.z - 60; s.groundMesh.material.map.offset.y = -s.groundMesh.position.z / s.groundTile;
      for (const p of g.players) {
        if (p.out) { p.vy -= 30 * dt; p.y = Math.max(0, p.y + p.vy * dt); p.z -= s.sp * 0.5 * dt; continue; }
        p.flapT = Math.max(0, p.flapT - dt);
        if (p.in.ap) { p.vy = s.flap; p.flapT = 0.3; g.sfx('jump'); g.burst(p.x, p.y + 0.3, p.z + 0.3, [p.color.light, '#ffffff'], 3, { speed: 2, life: 0.5, size: 0.1, gravity: 3 }); }
        p.vy = Math.max(-12, p.vy - s.G * dt); p.y += p.vy * dt;
        if (p.y > FCEIL - 0.9) { p.y = FCEIL - 0.9; p.vy = Math.min(0, p.vy); }
        p.vx += (p.in.x * 6 - p.vx) * (1 - Math.exp(-7 * dt)); p.x = U.clamp(p.x + p.vx * dt, -FX + 0.5, FX - 0.5);
        p.off = U.clamp(p.off + p.in.y * 2.5 * dt, -2.2, 0.3);
        p.z = s.z + p.off; p.vz = -s.sp;
        p.face = Math.PI + U.clamp(-p.vx * 0.06, -0.4, 0.4);
        p.wings.forEach((wg, k) => { wg.rotation.z = (k ? -1 : 1) * (p.flapT > 0 ? Math.sin(p.flapT * 32) * 0.9 : Math.sin(g.t * 9 + p.i) * 0.25); });
        p.mood = p.vy < -8 ? 'wow' : 'happy';
        let hit = p.y < 0.35 ? 'ground' : null;
        for (const row of s.rows) {
          if (Math.abs(row.z - p.z) < 1.5) {
            let col = row.cols[0]; for (const c of row.cols) if (Math.abs(c.x - p.x) < Math.abs(col.x - p.x)) col = c;
            const by = p.y + 0.55, r = 0.36;
            if (by - r < col.gy - col.gh / 2 || by + r > col.gy + col.gh / 2) hit = 'pipe';
          }
          if (!row.passed[p.i] && p.z < row.z - 1.5) { row.passed[p.i] = true; p.score++; if (!p.bot) g.sfx('coin'); g.burst(p.x, p.y + 0.6, p.z, ['#ffe27a', '#ffffff'], 6, { speed: 2.5, life: 0.4, size: 0.1, gravity: 0 }); }
        }
        if (hit) {
          g.eliminate(p); g.sfx('hit'); g.shake(6);
          g.burst(p.x, p.y + 0.6, p.z, [p.color.main, p.color.light, '#ffffff'], 18, { speed: 5, life: 0.8, size: 0.14 });
          p.vy = hit === 'pipe' ? 4 : 0;
        }
      }
      // birds bump softly instead of overlapping
      const al = g.alive();
      for (let a = 0; a < al.length; a++) for (let b = a + 1; b < al.length; b++) {
        const p = al[a], q = al[b], dx = q.x - p.x, dy = q.y - p.y, d = Math.hypot(dx, dy, q.z - p.z);
        if (d < 0.85 && d > 1e-4) { const k = (0.85 - d) * 0.25 / d; p.x -= dx * k; q.x += dx * k; p.y -= dy * k; q.y += dy * k; }
      }
    },
    bot(g, p, dt) {
      const s = g.state, sk = g.botSkill;
      const row = s.rows.filter((r) => r.z < p.z + 1.7).sort((a, b) => b.z - a.z)[0];
      p.think -= dt;
      if (row && p.aimRow !== row) {
        p.aimRow = row;
        const t = Math.max(0.2, (p.z - row.z) / s.sp);
        let best = null, bv = 1e9;
        for (const c of row.cols) {
          const dx = Math.abs(c.x - p.x), dy = Math.abs(gapY(c, g.t + t) - p.y - 0.55);
          if (dx > t * 6 * 0.7 + 0.3) continue;
          const v = dx * 0.8 + dy * 2 - c.gh * 1.5 + U.rand(0, 2) * (1 - sk);
          if (v < bv) { bv = v; best = c; }
        }
        p.aimC = best || row.cols.reduce((a, c) => (Math.abs(c.x - p.x) < Math.abs(a.x - p.x) ? c : a));
        p.noise = U.rand(-1, 1) * (1 - sk) * 0.7 + (Math.random() < (1 - sk) * 0.08 ? U.rand(-1, 1) * 1.2 : 0);
      }
      let ty = 4.5, tx = p.x;
      if (p.aimC) {
        const t = Math.max(0, (p.z - p.aimC.zz) / s.sp);
        ty = gapY(p.aimC, g.t + Math.min(t, 0.5)) - 0.55 - (s.flap * s.flap) / (2 * s.G) * 0.4 + p.noise;
        tx = p.aimC.x;
        // still lined up with the old row's gap? keep the height until we are through it
      }
      if (p.think > 0) return { x: U.clamp((tx - p.x) * 2, -1, 1), y: 0, a: false };
      p.think = U.lerp(0.12, 0.03, sk) * U.rand(0.7, 1.3);
      const py = p.y + p.vy * (p.think + 1 / 60) + (p.vy < 0 ? -0.5 * s.G * p.think * p.think : 0);
      return { x: U.clamp((tx - p.x) * 2, -1, 1), y: 0, a: py < ty && p.vy < s.flap * 0.4 };
    },
    camera(g, cam) {
      const s = g.state, al = g.alive();
      const ax = al.length ? al.reduce((a, p) => a + p.x, 0) / al.length : 0;
      const ay = al.length ? al.reduce((a, p) => a + p.y, 0) / al.length : 4;
      cam.fixed.pos = [ax * 0.4, 7 + ay * 0.12, s.z + 15.5];
      cam.fixed.look = [ax * 0.4, 4.4 + ay * 0.1, s.z - 10];
    },
    hudText(g, p) { return (p.out ? 'OUT · ' : '') + p.score + ' pipes'; },
  });

  // ===================================================================== JETPACK CLIMB
  // Free-roam inside a tall 3D shaft: hold action to thrust, dodge laser gates, spinning bars and drones, race to the top.
  const JX = 6, JZ = 3.4, JGOAL = 170;
  function jetMap(name, sky, o) {
    return {
      name,
      build(g, w) {
        w.setSky(sky);
        const T = g.T, s = g.state;
        s.obs = []; s.lava = o.lava ? -6 : null; s.wind = o.wind || 0;
        sunFollows(w);
        w.ground(o.ground, 200, { tile: 4 });
        // shaft: back wall, side walls, corner girders, floor frames every 10 m
        const wallTex = canvasTexture('jwall' + o.wall + o.line, 128, 128, (c) => { c.fillStyle = o.wall; c.fillRect(0, 0, 128, 128); c.strokeStyle = o.line; c.lineWidth = 3; c.strokeRect(4, 4, 120, 120); c.globalAlpha = 0.35; c.beginPath(); c.moveTo(4, 64); c.lineTo(124, 64); c.moveTo(64, 4); c.lineTo(64, 124); c.stroke(); c.globalAlpha = 1; });
        const wmat = new T.MeshStandardMaterial({ map: wallTex, roughness: 0.8, emissive: o.wallGlow || '#000000', emissiveIntensity: 0.25, emissiveMap: o.wallGlow ? wallTex : null });
        wmat.map.repeat.set(3, (JGOAL + 20) / 4);
        const back = new T.Mesh(new T.PlaneGeometry(JX * 2 + 1, JGOAL + 20), wmat); back.position.set(0, (JGOAL + 20) / 2, -JZ - 0.6); back.receiveShadow = true; w.scene.add(back);
        const smat = wmat.clone(); smat.map = wallTex.clone(); smat.map.needsUpdate = true; smat.map.repeat.set(2, (JGOAL + 20) / 4); smat.side = T.DoubleSide;
        for (const sx of [-1, 1]) { const sd = new T.Mesh(new T.PlaneGeometry(JZ * 2 + 1.2, JGOAL + 20), smat); sd.rotation.y = sx * Math.PI / 2; sd.position.set(-sx * (JX + 0.6), (JGOAL + 20) / 2, 0); sd.receiveShadow = true; w.scene.add(sd); }
        const gm = W3.mat(o.girder, { metal: 0.5, rough: 0.4, emissive: o.girderGlow || '#000000', ei: o.girderGlow ? 0.9 : 1 });
        for (const [x, z] of [[-JX - 0.6, JZ + 0.6], [JX + 0.6, JZ + 0.6], [-JX - 0.6, -JZ - 0.6], [JX + 0.6, -JZ - 0.6]]) { const gd = W3.mesh(new T.BoxGeometry(0.5, JGOAL + 20, 0.5), gm); gd.position.set(x, (JGOAL + 20) / 2, z); w.scene.add(gd); }
        for (let y = 10; y < JGOAL; y += 10) {
          for (const sx of [-1, 1]) { const bar = W3.mesh(W3.geo('jframe', () => new T.BoxGeometry(0.3, 0.3, JZ * 2 + 1.2)), gm, false); bar.position.set(sx * (JX + 0.6), y, 0); w.scene.add(bar); }
          const sign = makeSign(g, String(y) + ' m', o.sign || '#ffcf33'); sign.position.set(-JX - 0.25, y + 0.9, JZ - 0.3); sign.rotation.y = Math.PI / 2; w.scene.add(sign);
        }
        // goal pad at the top
        const pad = W3.mesh(new T.CylinderGeometry(2.6, 2.8, 0.5, 28), W3.mat('#ffcf33', { metal: 0.5, rough: 0.3, emissive: '#6a4a00', ei: 0.5 })); pad.position.set(0, JGOAL - 0.25, 0); w.scene.add(pad);
        const beam = new T.Mesh(new T.CylinderGeometry(1.2, 2.4, 14, 20, 1, true), new T.MeshBasicMaterial({ color: '#fff3b0', transparent: true, opacity: 0.25, side: T.DoubleSide, depthWrite: false })); beam.position.set(0, JGOAL + 7, 0); w.scene.add(beam);
        const fl = g.props.flag('#ff4d6d'); fl.scale.setScalar(1.6); g.add(fl, 0, JGOAL, 0);
        s.goalFx = () => { if (Math.random() < 0.3) w.fx.burst(U.rand(-2, 2), JGOAL + 0.3, U.rand(-2, 2), ['#fff3b0', '#ffe27a'], 1, { speed: 1, life: 1.2, size: 0.12, gravity: -2 }); };
        // obstacles
        const beamG = W3.geo('jlaser', () => new T.CylinderGeometry(0.07, 0.07, JZ * 2 + 1, 6));
        const lm = W3.mat(o.laser, { emissive: o.laser, ei: 1.6 });
        const emit = W3.mat('#2f3340', { metal: 0.6, rough: 0.4 });
        const kinds = o.kinds || ['laser', 'bar', 'laser', 'drone', 'bar', 'laser'];
        let y = 11, i = 0;
        while (y < JGOAL - 6) {
          const kind = kinds[i++ % kinds.length], lvl = y / JGOAL;
          const ob = { kind, y, ph: U.rand(0, TAU), sp: U.rand(0.7, 1.2) * (0.8 + lvl * 0.6) };
          if (kind === 'laser') {
            ob.gw = U.lerp(4.4, 3.5, lvl); ob.amp = JX - ob.gw / 2 - 0.3; ob.beams = []; ob.sp = U.rand(0.45, 0.8) * (0.8 + lvl * 0.4);
            for (let x = -JX + 0.3; x <= JX - 0.3; x += 0.6) { const b = new T.Mesh(beamG, lm); b.rotation.x = Math.PI / 2; b.position.set(x, y, 0); w.scene.add(b); ob.beams.push(b); }
            for (const sz of [-1, 1]) { const rail = W3.mesh(W3.geo('jrail', () => new T.BoxGeometry(JX * 2 + 0.4, 0.25, 0.3)), emit); rail.position.set(0, y, sz * (JZ + 0.4)); w.scene.add(rail); }
          } else if (kind === 'bar') {
            ob.len = 3.6; ob.dir = U.choice([-1, 1]);
            const grp = new T.Group(); grp.position.set(0, y, 0); w.scene.add(grp);
            const hub = W3.mesh(W3.geo('jhub', () => new T.CylinderGeometry(0.45, 0.45, 0.5, 12)), emit); grp.add(hub);
            const arm = W3.mesh(W3.geo('jarm', () => new T.BoxGeometry(7.2, 0.3, 0.4)), W3.mat(o.bar, { metal: 0.4, rough: 0.35, emissive: o.bar, ei: 0.3 })); grp.add(arm);
            for (const sx of [-1, 1]) { const tip = W3.mesh(W3.geo('jtip', () => new T.SphereGeometry(0.35, 10, 8)), lm); tip.position.x = sx * 3.6; grp.add(tip); }
            const pole = W3.mesh(W3.geo('jpole', () => new T.CylinderGeometry(0.12, 0.12, 2.5, 6)), emit); pole.position.y = 1.2; grp.add(pole);
            ob.obj = grp;
          } else {
            ob.z = U.rand(-JZ + 1, JZ - 1);
            const dr = new T.Group(); const core = W3.mesh(W3.geo('jdrone', () => new T.SphereGeometry(0.6, 14, 10)), W3.mat('#2f3340', { metal: 0.5, rough: 0.3, flat: false })); dr.add(core);
            const eye = new T.Mesh(W3.geo('jeye', () => new T.SphereGeometry(0.22, 10, 8)), lm); eye.position.z = 0.5; dr.add(eye);
            for (const sx of [-1, 1]) { const rot = W3.mesh(W3.geo('jrot', () => new T.BoxGeometry(1.1, 0.05, 0.15)), W3.mat('#c8ccd8')); rot.position.set(sx * 0.75, 0.45, 0); dr.add(rot); }
            dr.position.set(0, y, ob.z); w.scene.add(dr); ob.obj = dr;
          }
          s.obs.push(ob);
          // a boost ring between obstacles
          if (Math.random() < 0.6) { const rg = new T.Mesh(W3.geo('jring', () => new T.TorusGeometry(0.9, 0.12, 8, 24)), W3.mat('#4ee07a', { emissive: '#1a8a3a', ei: 0.8 })); rg.rotation.x = Math.PI / 2; const rx = U.rand(-JX + 1.2, JX - 1.2), rz = U.rand(-JZ + 1, JZ - 1); rg.position.set(rx, y + 5, rz); w.scene.add(rg); s.obs.push({ kind: 'ring', y: y + 5, x: rx, z: rz, obj: rg, used: {} }); }
          y += U.rand(8.5, 11);
        }
        if (o.lava) { s.lavaMesh = w.liquid('lava', 40, -6); }
        o.decor(g, w, s);
        w.cam.smooth = 3.5; w.cam.fixed = { pos: [0, 6, 22], look: [0, 3, 0] };
      },
    };
  }
  function makeSign(g, txt, color) {
    const tex = canvasTexture('sign' + txt + color, 128, 48, (c) => { c.fillStyle = 'rgba(10,5,30,0.8)'; c.fillRect(0, 0, 128, 48); c.fillStyle = color; c.font = 'bold 30px system-ui, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(txt, 64, 25); });
    return new g.T.Mesh(W3.geo('signq', () => new g.T.PlaneGeometry(2, 0.75)), new g.T.MeshBasicMaterial({ map: tex, transparent: true }));
  }
  function jpOf(ob, t) {
    if (ob.kind === 'laser') return Math.sin(t * ob.sp + ob.ph) * ob.amp;
    if (ob.kind === 'bar') return ob.dir * (t * ob.sp * 1.3 + ob.ph);
    return Math.sin(t * ob.sp * 0.9 + ob.ph) * (JX - 1);
  }
  MM.register({
    id: 'jetpack-climb', name: 'Jetpack Climb', emoji: '🚀', hue: 265, music: 'race', three: true,
    tag: 'Blast up the tower!',
    desc: 'Rocket up a tall tower shaft. Hold action to thrust and fly anywhere inside it. Slip through the gaps in the laser gates, dodge spinning bars and drones, and grab green rings for a boost!',
    controls: 'Move = fly around · Hold ACTION = THRUST',
    goal: 'First to the top pad wins!',
    duration: 45, rankBy: 'score',
    maps: [
      jetMap('Neon Tower', 'night', {
        ground: 'neon', wall: '#1a1640', line: '#ff4fd8', wallGlow: '#ff4fd8', girder: '#3a2f7a', girderGlow: '#2a1a6a', laser: '#ff2d55', bar: '#3fa7ff', sign: '#ff9be6',
        decor(g, w) {
          ambient(g, '#b8a8ff', 0.5);
          for (let i = 0; i < 30; i++) { const h = U.rand(6, 30); const b = W3.mesh(new g.T.BoxGeometry(U.rand(3, 6), h, U.rand(3, 6)), W3.mat(U.choice(['#241d52', '#2c2466', '#1c1840']), { emissive: U.choice(['#ff4fd8', '#3fa7ff', '#ffcf33']), ei: 0.08 })); b.position.set(U.choice([-1, 1]) * U.rand(12, 40), h / 2, U.rand(-40, -6)); w.scene.add(b); }
        },
      }),
      jetMap('Volcano Vent', 'lava', {
        ground: 'stone', wall: '#4a2a20', line: '#ff7a1a', girder: '#2a1a14', laser: '#ffb000', bar: '#ff5a00', sign: '#ffb000', lava: true, kinds: ['laser', 'bar', 'drone', 'laser', 'bar'],
        decor(g, w) {
          ambient(g, '#ffb080', 0.35);
          w.scatter(() => g.props.rock({ color: '#3a2620', scale: U.rand(2, 5) }), 20, 12, 30);
          w.onUpdate((dt) => { if (Math.random() < dt * 20) { const c = w.cam.target; w.fx.burst(U.rand(-JX, JX), c.y - 8, U.rand(-JZ, JZ), ['#ffb000', '#ff5a00', '#ffe27a'], 1, { speed: 0.5, life: 3, size: 0.1, gravity: -3, up: 1 }); } });
        },
      }),
      jetMap('Beanstalk Breeze', 'day', {
        ground: 'grass', wall: '#7fb069', line: '#4c7a3a', girder: '#6b4423', laser: '#c77dff', bar: '#4ee07a', sign: '#ffffff', wind: 1, kinds: ['bar', 'laser', 'drone', 'bar', 'laser'],
        decor(g, w, s) {
          const vm = W3.mat('#3f9d4b', { flat: false });
          for (let y = 0; y < JGOAL + 10; y += 0.9) { const b = W3.mesh(W3.geo('vine', () => new g.T.SphereGeometry(0.6, 10, 8)), vm, false); b.position.set(Math.sin(y * 0.3) * 1.5, y, -JZ - 0.2); w.scene.add(b); if (y % 6 < 0.9) { const lf = W3.mesh(W3.geo('leaf', () => new g.T.SphereGeometry(1, 10, 6)), W3.mat('#5cc46a'), false); lf.scale.set(1.2, 0.12, 0.6); lf.position.set(Math.sin(y * 0.3) * 1.5 + U.choice([-1.4, 1.4]), y, -JZ + 0.1); w.scene.add(lf); } }
          w.scatter(() => g.props.tree({ scale: U.rand(2, 3) }), 25, 12, 30);
          w.clouds(12, 30); w.clouds(12, 70);
          for (let i = 0; i < 20; i++) { const c = g.props.cloud({ scale: U.rand(2, 4) }); c.position.set(U.choice([-1, 1]) * U.rand(12, 25), U.rand(10, JGOAL), U.rand(-20, -6)); w.scene.add(c); }
          s.windArrow = 0;
        },
      }),
    ],
    init(g) {
      const s = g.state; s.order = []; s.lastT = 0; s.gust = 0; s.gustT = 6;
      g.players.forEach((p, k) => {
        p.x = -4.5 + k * 3; p.z = 1; p.y = 0;
        Object.assign(p, { done: false, place: 0, best: 0, inv: 0, think: 0, hold: true, tx: p.x, tz: 0, face: 0 });
        const pack = new g.T.Group();
        for (const sx of [-1, 1]) { const tank = W3.mesh(W3.geo('jtank', () => new g.T.CylinderGeometry(0.15, 0.15, 0.55, 10)), W3.mat('#c8ccd8', { metal: 0.6, rough: 0.3 })); tank.position.set(sx * 0.17, 0.62, -0.5); pack.add(tank); }
        const fl = new g.T.Mesh(W3.geo('jflame', () => new g.T.ConeGeometry(0.13, 0.6, 8)), W3.mat('#ffb000', { emissive: '#ff6a00', ei: 2 })); fl.rotation.x = Math.PI; fl.position.set(0, 0.15, -0.5); pack.add(fl);
        const fl2 = fl.clone(); fl.position.x = -0.17; fl2.position.x = 0.17; pack.add(fl2);
        p.obj.userData.body.add(pack); p.flames = [fl, fl2];
      });
    },
    update(g, dt) {
      const s = g.state;
      if (s.lava !== null) { s.lava += dt * (0.9 + g.t * 0.035); s.lavaMesh.position.y = s.lava; }
      if (s.wind) { s.gustT -= dt; if (s.gustT <= 0) { s.gust = s.gust ? 0 : U.choice([-1, 1]) * 3.2; s.gustT = s.gust ? 2.5 : U.rand(4, 6); } }
      s.goalFx();
      s.leadY = Math.max(...g.players.filter((p) => !p.done).map((p) => p.y), 0);
      for (const ob of s.obs) {
        const v = jpOf(ob, g.t);
        if (ob.kind === 'laser') for (const b of ob.beams) b.visible = Math.abs(b.position.x - v) > ob.gw / 2;
        else if (ob.kind === 'bar') ob.obj.rotation.y = v;
        else if (ob.kind === 'drone') { ob.obj.position.set(v, ob.y + Math.sin(g.t * 3 + ob.ph) * 0.3, ob.z); ob.obj.rotation.y = Math.cos(g.t * ob.sp * 0.9 + ob.ph) > 0 ? 0.5 : -0.5; }
        else if (ob.kind === 'ring') ob.obj.rotation.z += dt * 2;
      }
      for (const p of g.players) {
        g.tickTimers(p, dt); p.inv -= dt;
        if (p.done) { p.vx *= 0.9; p.vz *= 0.9; p.vy = 0; p.y = JGOAL; p.x += p.vx * dt; p.z += p.vz * dt; p.mood = 'grin'; p.flames.forEach((f) => (f.visible = false)); p.grounded = true; continue; }
        const thrust = p.in.a && p.stun <= 0;
        const behind = U.clamp((s.leadY - p.y - 8) / 10, 0, 1); // stragglers get a little catch-up push
        p.vy += (thrust ? 35 * (1 + behind * 0.35) : 0) * dt - 21 * dt;
        p.vy = U.clamp(p.vy, -14, p.boostT > 0 ? 14 : 7.5 + behind * 2.5);
        p.boostT = (p.boostT || 0) - dt;
        const k = 1 - Math.exp(-(p.stun > 0 ? 1 : 6) * dt);
        p.vx += ((p.stun > 0 ? 0 : p.in.x * 6.5) + s.gust - p.vx) * k; p.vz += ((p.stun > 0 ? 0 : p.in.y * 5) - p.vz) * k;
        p.x += p.vx * dt; p.z += p.vz * dt; p.y += p.vy * dt;
        g.bound(p, { x0: -JX + 0.5, x1: JX - 0.5, z0: -JZ + 0.5, z1: JZ - 0.5 }, 0.3);
        if (p.y <= 0) { if (!p.grounded) p.squash = 0.3; p.y = 0; p.vy = Math.max(0, p.vy); p.grounded = true; } else p.grounded = false;
        p.flames.forEach((f) => { f.visible = thrust; f.scale.set(1, 0.7 + Math.random() * 0.7, 1); });
        if (thrust && Math.random() < dt * 25) g.burst(p.x, p.y + 0.1, p.z - 0.4, ['#ffd166', '#ff7b00', '#ffffff'], 1, { speed: 1.5, life: 0.35, size: 0.13, gravity: 6, up: -1 });
        p.mood = p.stun > 0 ? 'dizzy' : thrust ? 'angry' : 'happy';
        p.face = 0;
        // hazards
        if (s.lava !== null && p.y < s.lava + 0.3 && p.inv <= 0) { p.vy = 15; p.stun = 0.5; p.inv = 1; g.sfx('boom'); g.pop(p.x, p.y + 2, p.z, 'HOT!', '#ffb000', 32); g.burst(p.x, p.y, p.z, ['#ffb000', '#ff5a00', '#ffe27a'], 20, { speed: 5, life: 0.7 }); }
        for (const ob of s.obs) {
          if (Math.abs(ob.y - (p.y + 0.6)) > 1.2) continue;
          const v = jpOf(ob, g.t);
          if (ob.kind === 'ring') { if (!ob.used[p.i] && Math.hypot(p.x - ob.x, p.z - ob.z) < 1.2 && Math.abs(p.y + 0.6 - ob.y) < 0.8) { ob.used[p.i] = true; p.vy = 14; p.boostT = 0.8; g.sfx('ding'); g.burst(ob.x, ob.y, ob.z, ['#4ee07a', '#c4f7d2', '#ffffff'], 14, { speed: 4, life: 0.5, size: 0.12, gravity: 0 }); } continue; }
          if (p.inv > 0) continue;
          let hit = false, hx = p.x;
          const cy = p.y + 0.6;
          if (ob.kind === 'laser') hit = Math.abs(ob.y - cy) < 0.6 && Math.abs(p.x - v) > ob.gw / 2 - 0.45;
          else if (ob.kind === 'bar') {
            if (Math.abs(ob.y - cy) < 0.7) { const ax = Math.cos(v), az = -Math.sin(v); const along = U.clamp(p.x * ax + p.z * az, -3.6, 3.6); hit = Math.hypot(p.x - ax * along, p.z - az * along) < 0.75; hx = ax * along; }
          } else { const dx = p.x - ob.obj.position.x, dz = p.z - ob.obj.position.z; hit = Math.hypot(dx, dz, cy - ob.obj.position.y) < 1.15; hx = ob.obj.position.x; }
          if (hit) {
            p.stun = 0.55; p.inv = 1.2; p.vy = -4.5; p.vx = (p.x >= hx ? 1 : -1) * 5; p.squash = 0.4;
            g.burst(p.x, cy, p.z, ['#ffffff', '#ff4d6d', '#ffe27a'], 18, { speed: 5, life: 0.5, size: 0.13 });
            g.pop(p.x, cy + 1.4, p.z, ob.kind === 'laser' ? 'ZAP!' : 'CLANG!', '#ff8fa3', 30);
            g.sfx(ob.kind === 'laser' ? 'zap' : 'hit'); g.shake(5);
            break;
          }
        }
        p.hidden = p.inv > 0 && Math.sin(g.t * 40) > 0.4;
        p.best = Math.max(p.best, p.y);
        if (p.y >= JGOAL) { p.y = JGOAL; p.hidden = false; crossLine(g, s, p); }
      }
      g.collide(0.5, 0.3);
      raceTick(g, s, dt, (p) => p.y, 6);
    },
    bot(g, p, dt) {
      const s = g.state, sk = g.botSkill;
      if (p.done) return { x: 0, y: 0, a: false };
      p.think -= dt;
      if (p.think <= 0) {
        p.think = g.reaction() * 0.45;
        const cy = p.y + 0.6;
        const nxt = s.obs.filter((o) => o.kind !== 'ring' && o.y > cy - 0.8 && o.y < cy + 7).sort((a, b) => a.y - b.y)[0];
        const ring = s.obs.find((o) => o.kind === 'ring' && !o.used[p.i] && o.y > cy + 0.5 && o.y < cy + 5);
        p.hold = true; p.tx = 0; p.tz = 0;
        if (ring && sk > 0.4) { p.tx = ring.x; p.tz = ring.z; }
        if (nxt) {
          const dy = nxt.y - cy, tt = Math.max(0, dy / 7) * sk;
          if (nxt.kind === 'laser') {
            const gx = jpOf(nxt, g.t + tt);
            p.tx = gx + U.rand(-1, 1) * (1 - sk) * 1.2; p.tz = 0;
            if (dy < 2.6 && Math.abs(p.x - jpOf(nxt, g.t + 0.25)) > nxt.gw / 2 - 0.8) p.hold = Math.random() < (1 - sk) * 0.5;
          } else if (nxt.kind === 'bar') {
            // hide in a corner the arm can't reach, then go up when it has swept past
            const cx = p.x >= 0 ? JX - 0.7 : -JX + 0.7, cz = p.z >= 0 ? JZ - 0.7 : -JZ + 0.7;
            p.tx = cx; p.tz = cz;
            const inCorner = Math.hypot(p.x, p.z) > 4.1;
            if (dy < 2.4 && !inCorner) p.hold = Math.random() < (1 - sk) * 0.5;
          } else {
            const dx = jpOf(nxt, g.t + 0.5);
            p.tx = 0; p.tz = nxt.z > 0 ? -JZ + 0.7 : JZ - 0.7;
            if (dy < 2.4 && Math.abs(p.z - nxt.z) < 1.6 && Math.abs(p.x - dx) < 2.2) p.hold = Math.random() < (1 - sk) * 0.5;
          }
        }
        if (s.lava !== null && p.y - s.lava < 3) p.hold = true;
      }
      const thr = p.hold && (p.vy < 7 || Math.random() < 0.7);
      const tx = p.tx - s.gust * 0.15;
      return { x: U.clamp((tx - p.x) * 0.9, -1, 1), y: U.clamp((p.tz - p.z) * 0.9, -1, 1), a: thr };
    },
    camera(g, cam) {
      const ps = g.players.filter((p) => !p.done);
      const list = ps.length ? ps : g.players;
      let lo = 1e9, hi = -1e9, ax = 0;
      for (const p of list) { lo = Math.min(lo, p.y); hi = Math.max(hi, p.y); ax += p.x; }
      ax /= list.length;
      lo = Math.max(lo, hi - 18);
      const cy = (lo + hi) / 2 + 1, dist = U.clamp((hi - lo) * 1.15 + 16, 18, 34);
      cam.fixed.pos = [ax * 0.25, cy + 1.8, dist + 1];
      cam.fixed.look = [ax * 0.2, cy + 3, 0];
    },
    hudText(g, p) { return p.done ? PLACE[p.place - 1] + ' place' : Math.floor(p.y) + ' / ' + JGOAL + ' m'; },
  });
  // ===================================================================== MAZE RACE
  // A 3D hedge maze. Run anywhere through the corridors (with a dash), first to the treasure in the middle wins.
  const MC = 15, MRW = 9, MCS = 2.3, MDX = [0, 1, 0, -1], MDY = [-1, 0, 1, 0], MWB = [1, 2, 4, 8];
  const mcx = (cx) => (cx - (MC - 1) / 2) * MCS, mcz = (cy) => (cy - (MRW - 1) / 2) * MCS;
  function genMaze() {
    const m = new Array(MC * MRW).fill(15), seen = new Uint8Array(MC * MRW);
    const st = [[0, 0]]; seen[0] = 1;
    while (st.length) {
      const [x, y] = st[st.length - 1];
      const ds = U.shuffle([0, 1, 2, 3]).filter((d) => { const nx = x + MDX[d], ny = y + MDY[d]; return nx >= 0 && ny >= 0 && nx < MC && ny < MRW && !seen[ny * MC + nx]; });
      if (!ds.length) { st.pop(); continue; }
      const d = ds[0], nx = x + MDX[d], ny = y + MDY[d];
      m[y * MC + x] &= ~MWB[d]; m[ny * MC + nx] &= ~MWB[(d + 2) % 4]; seen[ny * MC + nx] = 1; st.push([nx, ny]);
    }
    for (let i = 0; i < 9; i++) { const x = U.randi(1, MC - 2), y = U.randi(1, MRW - 2), d = U.randi(0, 3); m[y * MC + x] &= ~MWB[d]; m[(y + MDY[d]) * MC + x + MDX[d]] &= ~MWB[(d + 2) % 4]; }
    return m;
  }
  function mazeDist(m, tx, ty) {
    const d = new Array(MC * MRW).fill(1e9); d[ty * MC + tx] = 0;
    const q = [[tx, ty]];
    for (let h = 0; h < q.length; h++) {
      const [x, y] = q[h];
      for (let k = 0; k < 4; k++) { if (m[y * MC + x] & MWB[k]) continue; const nx = x + MDX[k], ny = y + MDY[k], j = ny * MC + nx; if (d[j] > d[y * MC + x] + 1) { d[j] = d[y * MC + x] + 1; q.push([nx, ny]); } }
    }
    return d;
  }
  function hedgeTex(base, dark, light) {
    return canvasTexture('hedge' + base, 64, 64, (c) => { c.fillStyle = base; c.fillRect(0, 0, 64, 64); for (let i = 0; i < 160; i++) { c.fillStyle = Math.random() < 0.5 ? dark : light; c.globalAlpha = U.rand(0.3, 0.8); c.beginPath(); c.arc(Math.random() * 64, Math.random() * 64, U.rand(2, 5), 0, TAU); c.fill(); } c.globalAlpha = 1; });
  }
  function mazeMap(name, sky, o) {
    return {
      name,
      build(g, w) {
        w.setSky(sky);
        const T = g.T, s = g.state;
        s.ice = o.ice || 0; s.ghosts = [];
        s.tx = Math.floor(MC / 2); s.ty = Math.floor(MRW / 2);
        let best = null;
        for (let tries = 0; tries < 40; tries++) {
          const m = genMaze(), d = mazeDist(m, s.tx, s.ty);
          const cd = [d[0], d[MC - 1], d[(MRW - 1) * MC], d[(MRW - 1) * MC + MC - 1]];
          const spread = (Math.max(...cd) - Math.min(...cd)) / Math.max(...cd) + (Math.max(...cd) > 34 ? 1 : 0);
          if (!best || spread < best.spread) best = { m, d, spread };
          if (spread < 0.12) break;
        }
        s.walls = best.m; s.dist = best.d;
        w.ground(o.outside, 200, { tile: 4 });
        const fl = new T.MeshStandardMaterial({ map: W3.surfaceTexture(o.floor, 1), roughness: s.ice ? 0.15 : 0.9, metalness: s.ice ? 0.15 : 0 }); fl.map.repeat.set(MC, MRW);
        groundPlane(g, MC * MCS + 0.6, MRW * MCS + 0.6, fl, 0, 0.01, 0);
        // hedges
        const th = 0.55, hh = o.h || 1.25;
        const tex = o.tex(), mat = new T.MeshStandardMaterial({ map: tex, roughness: 0.9, transparent: !!o.opacity, opacity: o.opacity || 1, emissive: o.glow || '#000000', emissiveIntensity: 0.3 });
        const topM = W3.mat(o.top || '#5cc46a', { rough: 0.8 });
        const hG = new T.BoxGeometry(MCS + th, hh, th), vG = new T.BoxGeometry(th, hh, MCS + th);
        s.boxes = [];
        const wall = (x, z, horiz) => {
          const m = W3.mesh(horiz ? hG : vG, mat); m.position.set(x, hh / 2, z); g.scene.add(m);
          const tp = new T.Mesh(W3.geo(horiz ? 'mtopH' : 'mtopV', () => (horiz ? new T.BoxGeometry(MCS + th + 0.08, 0.12, th + 0.08) : new T.BoxGeometry(th + 0.08, 0.12, MCS + th + 0.08))), topM); tp.position.set(x, hh + 0.04, z); g.scene.add(tp);
          s.boxes.push(horiz ? { x0: x - (MCS + th) / 2, x1: x + (MCS + th) / 2, z0: z - th / 2, z1: z + th / 2 } : { x0: x - th / 2, x1: x + th / 2, z0: z - (MCS + th) / 2, z1: z + (MCS + th) / 2 });
        };
        for (let y = 0; y < MRW; y++) for (let x = 0; x < MC; x++) {
          const wv = s.walls[y * MC + x], cx = mcx(x), cz = mcz(y);
          if (wv & 1) wall(cx, cz - MCS / 2, true);
          if (wv & 8) wall(cx - MCS / 2, cz, false);
          if (y === MRW - 1 && (wv & 4)) wall(cx, cz + MCS / 2, true);
          if (x === MC - 1 && (wv & 2)) wall(cx + MCS / 2, cz, false);
        }
        // start pads in the corners
        for (const [x, y] of [[0, 0], [MC - 1, 0], [0, MRW - 1], [MC - 1, MRW - 1]]) { const pad = new T.Mesh(W3.geo('mpad', () => new T.CircleGeometry(1.05, 24)), new T.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.35 })); pad.rotation.x = -Math.PI / 2; pad.position.set(mcx(x), 0.03, mcz(y)); g.scene.add(pad); }
        // the treasure
        const tx = mcx(s.tx), tz = mcz(s.ty);
        const dais = W3.mesh(new T.CylinderGeometry(1.05, 1.15, 0.2, 24), W3.mat('#ffcf33', { metal: 0.6, rough: 0.3, emissive: '#6a4a00', ei: 0.4 })); dais.position.set(tx, 0.1, tz); g.scene.add(dais);
        const chest = new T.Group(); const cb = W3.mesh(new T.BoxGeometry(0.9, 0.5, 0.6), W3.mat('#a0612e')); cb.position.y = 0.45; chest.add(cb);
        const lid = W3.mesh(new T.CylinderGeometry(0.3, 0.3, 0.9, 12, 1, false, 0, Math.PI), W3.mat('#b8733a')); lid.rotation.z = Math.PI / 2; lid.position.y = 0.7; chest.add(lid);
        const band = W3.mesh(new T.BoxGeometry(0.95, 0.12, 0.65), W3.mat('#ffcc22', { metal: 0.8, rough: 0.3 })); band.position.y = 0.62; chest.add(band);
        chest.position.set(tx, 0.2, tz); g.scene.add(chest);
        const gem = g.props.gem('#ff4fd8'); gem.scale.setScalar(1.3); g.add(gem, tx, 1.0, tz); s.gem = gem;
        const beam = new T.Mesh(new T.CylinderGeometry(0.9, 0.9, 14, 20, 1, true), new T.MeshBasicMaterial({ color: '#fff3b0', transparent: true, opacity: 0.18, side: T.DoubleSide, depthWrite: false })); beam.position.set(tx, 7, tz); g.scene.add(beam);
        if (o.ghosts) {
          for (let i = 0; i < o.ghosts; i++) {
            const gh = new T.Group();
            const bm = W3.mat('#f4f0ff', { flat: false, opacity: 0.82, emissive: '#9a8fd0', ei: 0.4 });
            const b = new T.Mesh(W3.geo('ghost', () => new T.SphereGeometry(0.55, 16, 12)), bm); b.scale.y = 1.25; gh.add(b);
            const tail = new T.Mesh(W3.geo('gtail', () => new T.ConeGeometry(0.55, 0.6, 16, 1, true)), bm); tail.rotation.x = Math.PI; tail.position.y = -0.7; gh.add(tail);
            for (const sx of [-1, 1]) { const e = new T.Mesh(W3.geo('geye', () => new T.SphereGeometry(0.1, 8, 6)), W3.mat('#15122a')); e.position.set(sx * 0.18, 0.15, 0.48); gh.add(e); }
            const cx = U.choice([2, 3, MC - 4, MC - 3]), cy = U.randi(1, MRW - 2);
            g.scene.add(gh);
            s.ghosts.push({ obj: gh, cx, cy, nx: cx, ny: cy, t: 1, x: mcx(cx), z: mcz(cy), ph: U.rand(0, TAU) });
          }
        }
        // keys: you need one before the chest opens. Put them in far-off cells, spread apart.
        s.keys = [];
        const cand = U.shuffle([...Array(MC * MRW).keys()]).filter((i) => s.dist[i] >= 5 && ![0, MC - 1, (MRW - 1) * MC, MRW * MC - 1].includes(i));
        for (const i of cand) {
          if (s.keys.length >= g.players.length * 2 + 1) break;
          const cx = i % MC, cy = Math.floor(i / MC);
          if (s.keys.some((k) => Math.abs(k.cx - cx) + Math.abs(k.cy - cy) < 4)) continue;
          const kg = new T.Group();
          const km = W3.mat('#ffcc22', { metal: 0.8, rough: 0.25, emissive: '#7a5200', ei: 0.5, flat: false });
          const ring = W3.mesh(W3.geo('keyring', () => new T.TorusGeometry(0.2, 0.06, 8, 16)), km); ring.position.y = 0.3; kg.add(ring);
          const shaft = W3.mesh(W3.geo('keyshaft', () => new T.BoxGeometry(0.08, 0.5, 0.08)), km); shaft.position.y = -0.1; kg.add(shaft);
          for (const yy of [-0.25, -0.12]) { const t = W3.mesh(W3.geo('keytooth', () => new T.BoxGeometry(0.16, 0.06, 0.06)), km); t.position.set(0.1, yy, 0); kg.add(t); }
          const glow = new T.Mesh(W3.geo('keyglow', () => new T.CircleGeometry(0.7, 20)), new T.MeshBasicMaterial({ color: '#ffe27a', transparent: true, opacity: 0.35, depthWrite: false })); glow.rotation.x = -Math.PI / 2; glow.position.y = -0.95; kg.add(glow);
          kg.scale.setScalar(1.3); kg.position.set(mcx(cx), 1.2, mcz(cy)); g.scene.add(kg);
          s.keys.push({ cx, cy, x: mcx(cx), z: mcz(cy), obj: kg, taken: null, dist: mazeDist(s.walls, cx, cy) });
        }
        o.decor(g, w, s);
        w.cam.fixed = { pos: [0, 28.5, 16], look: [0, 0, 0.7] };
      },
    };
  }
  function mazeCell(p) { return { cx: U.clamp(Math.round(p.x / MCS + (MC - 1) / 2), 0, MC - 1), cy: U.clamp(Math.round(p.z / MCS + (MRW - 1) / 2), 0, MRW - 1) }; }
  MM.register({
    id: 'maze-race', name: 'Maze Race', emoji: '🗝️', hue: 95, music: 'race', three: true,
    tag: 'Find the treasure first!',
    desc: 'A brand new hedge maze every time! Everyone starts in a corner. Grab two of the golden keys hidden in the maze, then run them to the treasure chest in the middle before anyone else. Dash to zoom down long paths.',
    controls: 'Move = run through the maze · Action = DASH',
    goal: 'Grab 2 keys, then reach the treasure first!',
    duration: 45, rankBy: 'score',
    maps: [
      mazeMap('Hedge Garden', 'day', {
        outside: 'grass', floor: 'dirt', tex: () => hedgeTex('#3f9433', '#2f7a28', '#5cbf4a'), top: '#6fd05a',
        decor(g, w) {
          w.scatter(() => g.props.tree({ scale: U.rand(1.6, 2.4) }), 30, 21, 34);
          for (let x = -16; x <= 16; x += 4) for (const sz of [-1, 1]) g.add(g.props.flowers(8, 0.8), x, 0, sz * 11.6);
          w.clouds(8, 16);
        },
      }),
      mazeMap('Haunted Hedges', 'night', {
        outside: 'grass', floor: 'stone', tex: () => hedgeTex('#2a4a3a', '#1a3328', '#3a6a50'), top: '#3a6a50', ghosts: 3,
        decor(g, w) {
          ambient(g, '#a8b8ff', 0.55);
          for (const [x, z] of [[-18.2, -11.3], [18.2, -11.3], [-18.2, 11.3], [18.2, 11.3]]) { const t = g.props.torch(); t.scale.setScalar(1.8); g.add(t, x, 0, z); }
          w.point('#ffd56b', 1.2, 40, 0, 6, 0);
          w.scatter(() => g.props.pine({ scale: U.rand(1.5, 2.5) }), 30, 21, 34);
          w.scatter(() => g.props.pillar(U.rand(1, 1.8), '#8a8fa8'), 14, 19, 24);
          w.onUpdate((dt) => { if (Math.random() < dt * 6) w.fx.burst(U.rand(-15, 15), 0.3, U.rand(-9, 9), '#fff3b0', 1, { speed: 0.4, life: 2.5, size: 0.08, gravity: -0.3, up: 1 }); });
        },
      }),
      mazeMap('Ice Palace', 'snow', {
        outside: 'snow', floor: 'ice', ice: 0.55, tex: () => hedgeTex('#9fd4f0', '#7fbfe6', '#e6f6ff'), top: '#ffffff', opacity: 0.88, glow: '#3a7aa0', h: 1.4,
        decor(g, w) {
          w.scatter(() => g.props.pine({ snow: true, scale: U.rand(1.5, 2.5) }), 30, 21, 34);
          for (let i = 0; i < 10; i++) { const c = W3.mesh(W3.geo('icecry', () => new THREE.OctahedronGeometry(0.8)), W3.mat('#bfe8ff', { emissive: '#4cc9f0', ei: 0.3, opacity: 0.9 })); c.scale.y = 2; c.position.set(U.choice([-1, 1]) * U.rand(19.5, 22), 1.4, U.rand(-10, 10)); g.scene.add(c); }
          snowfall(g, w, 30);
        },
      }),
    ],
    init(g) {
      const s = g.state; s.order = []; s.lastT = 0;
      const corners = U.shuffle([[0, 0], [MC - 1, 0], [0, MRW - 1], [MC - 1, MRW - 1]]);
      g.players.forEach((p, k) => {
        const [cx, cy] = corners[k];
        p.x = mcx(cx); p.z = mcz(cy);
        Object.assign(p, { done: false, place: 0, planKey: -1, plan: -1, lost: 0, fell: false, nk: 0, goal: null });
      });
    },
    update(g, dt) {
      const s = g.state;
      s.gem.rotation.y += dt * 2; s.gem.position.y = 0.4 + Math.sin(g.t * 3) * 0.15;
      if (Math.random() < dt * 8) g.burst(mcx(s.tx) + U.rand(-0.8, 0.8), 1.5, mcz(s.ty) + U.rand(-0.8, 0.8), ['#fff3b0', '#ffe27a', '#ffffff'], 1, { speed: 1, life: 0.9, size: 0.1, gravity: -1 });
      // ghosts drift from cell to cell
      for (const k of s.keys) {
        if (k.taken) { const p = k.taken; k.obj.position.set(p.x + (k.slot ? 0.35 : -0.35), p.y + 2.2, p.z); k.obj.rotation.y += dt * 4; k.obj.children[k.obj.children.length - 1].visible = false; }
        else { k.obj.rotation.y += dt * 2; k.obj.position.y = 1.2 + Math.sin(g.t * 3 + k.cx) * 0.15; }
      }
      for (const gh of s.ghosts) {
        gh.t += dt * 0.8;
        if (gh.t >= 1) {
          gh.cx = gh.nx; gh.cy = gh.ny; gh.t = 0;
          const wv = s.walls[gh.cy * MC + gh.cx];
          const opts = [0, 1, 2, 3].filter((d) => !(wv & MWB[d]) && !(gh.cx + MDX[d] === s.tx && gh.cy + MDY[d] === s.ty));
          const fwd = opts.filter((d) => d !== (gh.dir + 2) % 4);
          gh.dir = U.choice(fwd.length ? fwd : opts.length ? opts : [0]);
          gh.nx = gh.cx + MDX[gh.dir]; gh.ny = gh.cy + MDY[gh.dir];
          if (gh.nx < 0 || gh.ny < 0 || gh.nx >= MC || gh.ny >= MRW) { gh.nx = gh.cx; gh.ny = gh.cy; }
        }
        gh.x = U.lerp(mcx(gh.cx), mcx(gh.nx), gh.t); gh.z = U.lerp(mcz(gh.cy), mcz(gh.ny), gh.t);
        gh.obj.position.set(gh.x, 1.1 + Math.sin(g.t * 3 + gh.ph) * 0.2, gh.z);
        gh.obj.rotation.y = Math.atan2(gh.nx - gh.cx, gh.ny - gh.cy);
      }
      for (const p of g.players) {
        g.tickTimers(p, dt);
        if (p.done) { p.vx = p.vz = 0; g.physics(p, dt); if (p.grounded) g.jump(p, 7); p.mood = 'grin'; continue; }
        if (p.in.ap) g.dash(p, 10, 1.3);
        g.move(p, dt, { speed: 5.4, ice: s.ice, dust: g.mapIndex === 2 ? '#ffffff' : '#c8a878' });
        g.physics(p, dt);
        // hedge collisions (circle vs boxes)
        for (const b of s.boxes) {
          const qx = U.clamp(p.x, b.x0, b.x1), qz = U.clamp(p.z, b.z0, b.z1), dx = p.x - qx, dz = p.z - qz, d = Math.hypot(dx, dz);
          if (d < 0.45) {
            if (d > 1e-4) { p.x = qx + dx / d * 0.45; p.z = qz + dz / d * 0.45; const vn = (p.vx * dx + p.vz * dz) / d; if (vn < 0) { p.vx -= vn * dx / d; p.vz -= vn * dz / d; } }
            else { p.x += (p.x > (b.x0 + b.x1) / 2 ? 0.05 : -0.05); }
          }
        }
        g.bound(p, { x0: mcx(0) - MCS / 2 + 0.5, x1: mcx(MC - 1) + MCS / 2 - 0.5, z0: mcz(0) - MCS / 2 + 0.5, z1: mcz(MRW - 1) + MCS / 2 - 0.5 });
        p.mood = p.stun > 0 ? 'dizzy' : p.dashT > 0 ? 'angry' : 'happy';
        for (const gh of s.ghosts) if (p.stun <= 0 && Math.hypot(p.x - gh.x, p.z - gh.z) < 0.9) { p.stun = 0.8; g.knock(p, p.x - gh.x, p.z - gh.z, 7); g.sfx('zap'); g.pop(p.x, 2.2, p.z, 'BOO!', '#e0d8ff', 32); g.burst(p.x, 1, p.z, ['#f4f0ff', '#c9b8ff'], 12, { speed: 3, life: 0.5, size: 0.12 }); }
        if (p.nk < 2) for (const k of s.keys) if (!k.taken && Math.hypot(p.x - k.x, p.z - k.z) < 0.9) { k.taken = p; k.slot = p.nk++; p.goal = null; p.planKey = -1; g.sfx('good'); g.pop(k.x, 2.6, k.z, p.nk === 2 ? '2 KEYS! GO!' : 'KEY!', '#ffe27a', 32); g.burst(k.x, 1.2, k.z, ['#ffe27a', '#ffcc22', '#ffffff'], 18, { speed: 4, life: 0.6, size: 0.12 }); break; }
        if (p.nk >= 2 && Math.hypot(p.x - mcx(s.tx), p.z - mcz(s.ty)) < 1.05) {
          for (const k of s.keys) if (k.taken === p) k.obj.visible = false;
          crossLine(g, s, p); p.fell = true;
          if (p.place === 1) { g.burst(mcx(s.tx), 1.2, mcz(s.ty), ['#ffd000', '#fff4b0', '#ffffff'], 40, { speed: 7, life: 1, size: 0.15 }); }
        }
      }
      g.collide(0.5, 0.3);
      const prog = (p) => { const c = mazeCell(p), i = c.cy * MC + c.cx; return p.nk * 100 + (p.nk >= 2 ? -s.dist[i] : -Math.min(...s.keys.filter((k) => !k.taken).map((k) => k.dist[i]), 99)); };
      raceTick(g, s, dt, prog, 6);
    },
    bot(g, p) {
      const s = g.state, sk = g.botSkill;
      if (p.done) return { x: 0, y: 0 };
      const c = mazeCell(p), key = c.cy * MC + c.cx;
      // goal: the nearest free key, then the chest
      let dm = s.dist;
      if (p.nk < 2) {
        if (!p.goal || p.goal.taken) { p.goal = null; let bd = 1e9; for (const k of s.keys) if (!k.taken) { const d = k.dist[key] + U.rand(0, 3) * (1 - sk); if (d < bd) { bd = d; p.goal = k; } } p.planKey = -1; }
        if (p.goal) dm = p.goal.dist;
      }
      if (p.planKey !== key) {
        const back = p.plan >= 0 ? (p.plan + 2) % 4 : -1;
        p.planKey = key;
        const wv = s.walls[key];
        const opts = [0, 1, 2, 3].filter((d) => !(wv & MWB[d]));
        const fwd = opts.filter((d) => d !== back);
        const dd = (d) => dm[(c.cy + MDY[d]) * MC + c.cx + MDX[d]];
        if (p.lost > 0) { p.lost--; p.plan = fwd.length ? U.choice(fwd) : opts[0]; }
        else {
          opts.sort((a, b) => dd(a) - dd(b));
          p.plan = opts[0];
          const wrong = fwd.filter((d) => d !== p.plan);
          if (wrong.length && Math.random() < (1 - sk) * 0.4 + 0.03) { p.plan = U.choice(wrong); p.lost = U.randi(1, 3); }
        }
      }
      const tx = mcx(c.cx + MDX[p.plan]), tz = mcz(c.cy + MDY[p.plan]);
      // stay on the corridor's centre line before turning so we don't snag a hedge corner
      // keep to the right of the path so two runners heading opposite ways slide past each other
      const ox = -MDY[p.plan] * 0.42, oz = MDX[p.plan] * 0.42;
      const ax = mcx(c.cx) + ox, az = mcz(c.cy) + oz;
      let gx = tx + ox, gz = tz + oz;
      if (MDX[p.plan] !== 0 && Math.abs(p.z - az) > 0.35) { gx = ax + MDX[p.plan] * 0.2; gz = az; }
      if (MDY[p.plan] !== 0 && Math.abs(p.x - ax) > 0.35) { gx = ax; gz = az + MDY[p.plan] * 0.2; }
      // dash down a long straight
      let straight = 0; { let x = c.cx, y = c.cy; while (straight < 4 && !(s.walls[y * MC + x] & MWB[p.plan])) { x += MDX[p.plan]; y += MDY[p.plan]; straight++; } }
      for (const gh of s.ghosts) if (Math.hypot(gh.x - p.x, gh.z - p.z) < 2.2 && sk > 0.5) { const f = g.flee(p, gh.x, gh.z); return { x: f.x * 0.6 + (gx - p.x) * 0.2, y: f.y * 0.6 + (gz - p.z) * 0.2 }; }
      const mv = g.steer(p, gx, gz, 0.25);
      return { x: mv.x, y: mv.y, a: straight >= 3 && (p.dashCd || 0) <= 0 && Math.random() < 0.05 * sk };
    },
    hudText(g, p) { if (p.done) return PLACE[p.place - 1] + ' place'; if (p.nk < 2) return '🔑 ' + p.nk + '/2 keys'; const c = mazeCell(p); return g.state.dist[c.cy * MC + c.cx] + ' steps to go'; },
  });

  // ===================================================================== SKI SLALOM
  // A real tilted slope. Carve anywhere, ski between the gates for points, hop the logs, dodge trees.
  const SL = 330, SK = 0.2, SXW = 13;
  function skiMap(name, sky, o) {
    return {
      name,
      build(g, w) {
        w.setSky(sky);
        const T = g.T, s = g.state;
        sunFollows(w);
        s.objs = []; s.gates = []; s.logs = [];
        const ang = Math.atan(SK), len = (SL + 120) / Math.cos(ang);
        const gm = new T.MeshStandardMaterial({ map: W3.surfaceTexture(o.ground, 1), roughness: 0.9 }); gm.map.repeat.set(30, len / 4);
        const slope = new T.Mesh(new T.PlaneGeometry(140, len), gm);
        slope.rotation.x = -Math.PI / 2 - ang; slope.position.set(0, -SK * (SL / 2 + 20), -(SL / 2 + 20)); slope.receiveShadow = true; w.scene.add(slope);
        const tm = new T.MeshStandardMaterial({ map: W3.surfaceTexture(o.piste, 1), roughness: 0.6, transparent: true, opacity: 0.85 }); tm.map.repeat.set(5, len / 6);
        const piste = new T.Mesh(new T.PlaneGeometry(SXW * 2 + 2, len), tm);
        piste.rotation.x = -Math.PI / 2 - ang; piste.position.set(0, -SK * (SL / 2 + 20) + 0.03, -(SL / 2 + 20)); piste.receiveShadow = true; w.scene.add(piste);
        g.floorAt = (x, z) => SK * z;
        const put = (obj, x, z) => { obj.position.x = x; obj.position.z = z; obj.position.y += SK * z; g.scene.add(obj); return obj; };
        s.put = put;
        // edge markers
        const edge = () => { for (let z = 4; z > -116; z -= 8) for (const sx of [-1, 1]) { const pole = W3.mesh(W3.geo('skipole', () => new T.CylinderGeometry(0.06, 0.06, 1.6, 6)), W3.mat(o.edgeCol || '#ff9f1c')); pole.position.y = 0.8; const grp = new T.Group(); grp.add(pole); put(grp, sx * (SXW + 0.8), z); } };
        // gates, trees, logs
        for (let z = -16; z > -SL + 10; z -= U.rand(13, 17)) {
          const ng = Math.random() < 0.55 ? 2 : 1, xs = [];
          for (let k = 0; k < ng; k++) {
            let x, tries = 0; do { x = U.rand(-SXW + 3, SXW - 3); tries++; } while (xs.some((q) => Math.abs(q - x) < 8) && tries < 20);
            xs.push(x);
            const gold = k === 0 && Math.random() < 0.3, wd = gold ? 2.6 : 4;
            const col = gold ? '#ffcc00' : (Math.random() < 0.5 ? '#e63946' : '#1d70d6');
            const gate = { x, z: z - k * 2, w: wd, gold, done: {}, flags: [] };
            for (const sx of [-1, 1]) { const f = new T.Group(); const pole = W3.mesh(W3.geo('gpole', () => new T.CylinderGeometry(0.06, 0.06, 2.2, 6)), W3.mat('#ffffff')); pole.position.y = 1.1; f.add(pole); const cl = W3.mesh(W3.geo('gflag', () => new T.BoxGeometry(0.9, 0.7, 0.04)), W3.mat(col, { emissive: col, ei: gold ? 0.4 : 0.15 })); cl.position.set(sx * -0.45, 1.75, 0); cl.name = 'cloth'; f.add(cl); put(f, x + sx * wd / 2, gate.z); gate.flags.push(f); }
            const bnr = W3.mesh(W3.geo('gbanner' + wd, () => new T.BoxGeometry(wd, 0.1, 0.04)), W3.mat(col)); bnr.position.y = 2.15; const bg = new T.Group(); bg.add(bnr); put(bg, x, gate.z);
            s.gates.push(gate);
          }
          const nt = U.randi(1, 3);
          for (let k = 0; k < nt; k++) {
            let x, tries = 0; do { x = U.rand(-SXW + 1, SXW - 1); tries++; } while (xs.some((q) => Math.abs(q - x) < 4) && tries < 20);
            const tz = z - U.rand(5, 10);
            put(o.obstacle(g), x, tz); s.objs.push({ x, z: tz, r: 0.75 });
          }
          if (Math.random() < 0.3 && z < -40) {
            const lx = U.rand(-SXW + 4, SXW - 4), lz = z - U.rand(6, 9), lw = U.rand(4, 7);
            const log = W3.mesh(W3.geo('slog' + lw.toFixed(1), () => new T.CylinderGeometry(0.28, 0.28, lw, 10)), W3.mat(o.logCol || '#8b5a2b')); log.rotation.z = Math.PI / 2; log.position.y = 0.28; const lg = new T.Group(); lg.add(log); put(lg, lx, lz);
            s.logs.push({ x: lx, z: lz, w: lw });
          }
        }
        // side forest and finish
        recycler(w, decorOf(g, () => { edge(); for (let z = 10; z > -110; z -= U.rand(3, 5.5)) for (const sx of [-1, 1]) put(o.side(g), sx * U.rand(SXW + 2.5, SXW + 18), z); }), () => w.cam.target.z, 120, 26, SK);
        const fa = finishArch(g, 0, 0, 0, SXW * 2 + 1, o.arch || '#ff4d6d'); put(fa, 0, -SL); fa.children[0].rotation.x = -Math.PI / 2 - ang; fa.children[0].position.y = 0.08;
        const st = finishArch(g, 0, 0, 0, SXW * 2 + 1, '#4ee07a'); put(st, 0, 1.5);
        st.children[0].visible = false;
        o.decor(g, w, s);
        g.camPoints = (gg) => gg.players.filter((p) => !p.done || gg.players.every((q) => q.done)).map((p) => ({ x: p.x, z: p.z, y: p.y * 2 }));
        w.cam.tilt = 0.5; w.cam.minDist = 12; w.cam.maxDist = 22; w.cam.lookAhead = -5; w.cam.smooth = 3;
      },
    };
  }
  MM.register({
    id: 'ski-slalom', name: 'Ski Slalom', emoji: '⛷️', hue: 200, music: 'race', three: true,
    tag: 'Carve through the gates!',
    desc: 'Race down a steep slope. Ski between the flags of a gate to score: gold gates are narrow but worth 3. Hop over logs and dodge the trees. The first ones down get bonus points!',
    controls: 'Left/right = carve · Up = tuck (faster) · Down = brake · Action = HOP',
    goal: 'Most points at the bottom wins!',
    duration: 40, rankBy: 'score',
    maps: [
      skiMap('Alpine Run', 'snow', {
        ground: 'snow', piste: 'snow', edgeCol: '#ff9f1c',
        obstacle: (g) => g.props.pine({ snow: Math.random() < 0.5, scale: U.rand(1.3, 1.7) }),
        side: (g) => (Math.random() < 0.85 ? g.props.pine({ snow: Math.random() < 0.6, scale: U.rand(1.6, 2.8) }) : g.props.rock({ color: '#e8f2fb', scale: U.rand(1.5, 3) })),
        decor(g, w) { snowfall(g, w, 40); w.clouds(8, 10); },
      }),
      skiMap('Torch Night', 'night', {
        ground: 'snow', piste: 'ice', edgeCol: '#ffcf33', arch: '#c77dff',
        obstacle: (g) => g.props.rock({ color: '#c8d4e6', scale: U.rand(1.3, 1.7) }),
        side: (g) => (Math.random() < 0.15 ? (() => { const t = g.props.torch(); t.scale.setScalar(1.8); return t; })() : g.props.pine({ snow: true, scale: U.rand(1.6, 2.8) })),
        decor(g, w) {
          ambient(g, '#b8c8ff', 0.6);
          const l = w.point('#ffd9a0', 1.3, 30, 0, 8, 0);
          w.onUpdate(() => { l.position.set(w.cam.target.x, w.cam.target.y + 8, w.cam.target.z - 4); });
          snowfall(g, w, 30);
        },
      }),
      skiMap('Dune Surf', 'sunset', {
        ground: 'sand', piste: 'sand', edgeCol: '#ff4d6d', arch: '#ff9f1c', logCol: '#a0703c',
        obstacle: (g) => g.props.cactus(),
        side: (g) => (Math.random() < 0.4 ? g.props.palm({ scale: U.rand(1.2, 1.8) }) : g.props.rock({ color: U.choice(['#c46a3a', '#d9895a']), scale: U.rand(1.5, 4) })),
        decor(g, w) { w.onUpdate((dt) => { if (Math.random() < dt * 10) { const c = w.cam.target; w.fx.burst(c.x - 20, c.y + U.rand(0, 3), c.z + U.rand(-20, 5), '#f6e3b3', 1, { speed: 4, life: 3, size: 0.07, gravity: 0, drag: 0, up: 0, flat: true }); } }); },
      }),
    ],
    init(g) {
      const s = g.state; s.order = []; s.lastT = 0;
      g.spawnLine(0, -6, 6);
      for (const p of g.players) { Object.assign(p, { done: false, place: 0, v: 4, crash: 0, tx: p.x, think: 0, tgt: null, face: Math.PI, air: 0 }); p.y = SK * p.z; }
    },
    update(g, dt) {
      const s = g.state;
      for (const p of g.players) {
        g.tickTimers(p, dt);
        const prevZ = p.z;
        if (p.done) { p.v *= Math.exp(-2 * dt); p.vx *= Math.exp(-3 * dt); }
        else if (p.stun > 0) { p.v = Math.max(1.5, p.v - 12 * dt); p.vx *= Math.exp(-5 * dt); }
        else {
          const tuck = p.in.y < -0.3, brake = p.in.y > 0.3;
          const vT = brake ? 6 : tuck ? 16.5 : 13;
          p.v += (vT - p.v) * (1 - Math.exp(-(p.v < vT ? 0.9 : 2) * dt));
          p.vx += (p.in.x * 9 - p.vx) * (1 - Math.exp(-4 * dt));
          p.v -= Math.abs(p.in.x) * 1.2 * dt;
          if (p.in.ap && p.grounded) { p.vy = 7; p.grounded = false; p.squash = -0.2; g.sfx('jump'); }
          if (Math.abs(p.vx) > 4 && p.grounded && Math.random() < dt * 30) g.burst(p.x, p.y + 0.1, p.z, g.mapIndex === 2 ? ['#f6e3b3', '#ecd49a'] : ['#ffffff', '#dff3ff'], 1, { speed: 2.5, life: 0.4, size: 0.12, gravity: 6 });
        }
        p.vz = -p.v;
        p.x += p.vx * dt; p.z += p.vz * dt;
        g.bound(p, { x0: -SXW, x1: SXW, z0: -SL - 40, z1: 5 }, 0.3);
        // glued to the slope, with little hops
        const fl = SK * p.z;
        if (!p.grounded) { p.vy -= 26 * dt; p.y += p.vy * dt + SK * p.vz * dt; if (p.y <= fl) { p.y = fl; p.grounded = true; p.squash = 0.3; } }
        else { p.y = fl; p.vy = 0; }
        p.face = p.stun > 0 ? (p.face || 0) + dt * 14 : Math.PI + U.clamp(-p.vx * 0.07, -0.8, 0.8);
        p.mood = p.stun > 0 ? 'dizzy' : p.done ? 'grin' : p.v > 15 ? 'angry' : !p.grounded ? 'wow' : 'happy';
        if (p.done) continue;
        // crashes
        if (p.stun <= 0) {
          for (const o of s.objs) if (Math.abs(o.z - p.z) < 0.8 && Math.abs(o.x - p.x) < o.r + 0.35) {
            p.stun = 1.0; p.vx = (p.x > o.x ? 1 : -1) * 4; p.squash = 0.4;
            g.burst(p.x, p.y + 0.8, p.z, ['#ffffff', '#cfe9ff', '#2d6a4f'], 22, { speed: 5, life: 0.7 });
            g.pop(p.x, p.y + 2.2, p.z, 'WIPEOUT!', '#bde0fe', 30); g.sfx('hit'); g.shake(5);
            break;
          }
          for (const lg of s.logs) if (prevZ > lg.z && p.z <= lg.z && Math.abs(p.x - lg.x) < lg.w / 2 + 0.3 && p.y - SK * p.z < 0.5) {
            p.stun = 0.9; p.squash = 0.4; g.pop(p.x, p.y + 2.2, p.z, 'TRIP!', '#ff8fa3', 30); g.sfx('hit'); g.shake(4);
            g.burst(p.x, p.y + 0.5, p.z, ['#ffffff', '#a0703c'], 14, { speed: 4, life: 0.5 });
          }
        }
        // gates
        for (const gt of s.gates) {
          if (gt.done[p.i] || !(prevZ > gt.z && p.z <= gt.z)) continue;
          gt.done[p.i] = true;
          if (p.stun <= 0 && Math.abs(p.x - gt.x) < gt.w / 2) {
            g.addScore(p, gt.gold ? 3 : 1, { x: p.x, y: p.y + 2, z: p.z }); g.sfx(gt.gold ? 'good' : 'coin');
            g.burst(gt.x, p.y + 1.5, gt.z, gt.gold ? ['#ffd000', '#fff4b0', '#ffffff'] : ['#7cc7ff', '#ffffff'], gt.gold ? 18 : 10, { speed: 4, life: 0.6, size: 0.12, gravity: 2 });
            p.squash = 0.2;
          }
        }
        if (p.z <= -SL) {
          const bonus = [3, 2, 1, 0][s.order.length] || 0;
          crossLine(g, s, p);
          if (bonus) { p.score += bonus; g.pop(p.x, p.y + 3.6, p.z, '+' + bonus + ' BONUS', '#ffe27a', 28); }
        }
      }
      g.collide(0.5, 0.4);
      if (s.order.length >= g.players.length) g.finish();
      else if (s.order.length) { s.lastT += dt; if (s.lastT > 7) g.finish(); }
    },
    bot(g, p, dt) {
      const s = g.state, sk = g.botSkill;
      if (p.done) return { x: 0, y: 0 };
      p.think -= dt;
      if (p.think <= 0) {
        p.think = g.reaction() * 0.6;
        let best = null, bv = -1e9;
        for (const gt of s.gates) {
          if (gt.done[p.i] || gt.z > p.z - 2 || gt.z < p.z - 34) continue;
          const t = (p.z - gt.z) / Math.max(4, p.v), reach = 8 * t * U.lerp(0.6, 0.9, sk) + 0.5;
          const dx = Math.abs(gt.x - p.x);
          if (dx > reach + gt.w / 2) continue;
          const crowd = g.players.filter((q) => q !== p && q.tgt === gt).length;
          const v = (gt.gold ? 2.4 : 1) * 10 - (p.z - gt.z) * 0.2 - dx * 0.25 - crowd * 3 + U.rand(-2, 2) * (1 - sk);
          if (v > bv) { bv = v; best = gt; }
        }
        p.tgt = best;
        p.tx = best ? best.x + U.rand(-1, 1) * (1 - sk) * best.w * 0.4 : U.lerp(p.x, 0, 0.3);
        if (Math.random() < 0.55 + sk * 0.45) for (const o of s.objs) {
          if (o.z > p.z || o.z < p.z - 12) continue;
          const lineX = U.lerp(p.x, p.tx, (p.z - o.z) / 12);
          if (Math.abs(lineX - o.x) < 1.4) p.tx = o.x + (p.x > o.x ? 1 : -1) * 2.2;
        }
        p.tuck = sk > 0.45 && !s.objs.some((o) => o.z < p.z && o.z > p.z - 10 && Math.abs(o.x - p.x) < 3) && Math.random() < sk;
      }
      let a = false;
      for (const lg of s.logs) { const d = p.z - lg.z; if (d > 0 && d < p.v * U.lerp(0.32, 0.22, sk) && Math.abs(p.x - lg.x) < lg.w / 2 + 0.6 && Math.random() < 0.6 + sk * 0.4) a = true; }
      a = a && !p.botA; p.botA = a;
      return { x: U.clamp((p.tx - p.x) * 0.7 - p.vx * 0.08, -1, 1), y: p.tuck ? -1 : 0, a };
    },
    hudText(g, p) { return p.score + ' pts' + (p.done ? ' · ' + PLACE[p.place - 1] + ' down' : ''); },
  });

  // ===================================================================== POGO PEAKS
  // Bounce on a pogo stick up floating 3D islands. The floor floods upward: fall into it and you are out.
  const PX = 7, PZ = 4.2, PSTICK = 0.55;
  function pogoMap(name, sky, o) {
    return {
      name,
      build(g, w) {
        w.setSky(sky);
        const T = g.T, s = g.state;
        sunFollows(w);
        s.G = o.G || 24; s.B = o.B || 13; s.plats = [];
        s.floor = -2.5; s.floorK = o.floorK || 1;
        // base island
        const base = w.island(o.top, 8, 3, o.side); base.position.y = -1.5;
        s.plats.push({ x: 0, z: 0, y: 0, r: 8, type: 'base', obj: base });
        // stacked levels of floating islands
        const topTex = new T.MeshStandardMaterial({ map: W3.surfaceTexture(o.top, 1), roughness: 0.85 });
        const sideM = W3.mat(o.side), springM = W3.mat('#ff4d6d', { emissive: '#7a0020', ei: 0.4 }), crumM = W3.mat('#8d6e63'), moveM = W3.mat(o.moveCol || '#3fa7ff', { emissive: o.moveCol || '#3fa7ff', ei: 0.2 });
        let y = 0, lx = 0, lz = 0;
        while (y < 140) {
          const lvl = Math.min(1, y / 100);
          y += U.rand(1.9, 2.5) + lvl * 0.3;
          const n = Math.random() < 0.35 - lvl * 0.2 ? 3 : Math.random() < 0.85 - lvl * 0.4 ? 2 : 1;
          const xs = [];
          for (let k = 0; k < n; k++) {
            let x, z, tries = 0;
            if (k === 0) { const a = U.rand(0, TAU), d = U.rand(1.5, 3.4); x = U.clamp(lx + Math.cos(a) * d, -PX + 1, PX - 1); z = U.clamp(lz + Math.sin(a) * d, -PZ + 0.8, PZ - 0.8); }
            else do { x = U.rand(-PX + 1, PX - 1); z = U.rand(-PZ + 0.8, PZ - 0.8); tries++; } while (xs.some((q) => Math.hypot(q[0] - x, q[1] - z) < 3.2) && tries < 20);
            xs.push([x, z]);
            const rr = Math.random();
            let type = rr < (o.springs || 0.07) ? 'spring' : rr < 0.07 + 0.14 * (0.4 + lvl) * (o.crumble || 1) ? 'crumble' : rr < 0.4 * (o.moving || 1) ? 'move' : 'n';
            if (k === 0 && type === 'crumble') type = 'n';
            if (k === 0) { lx = x; lz = z; }
            const r = U.rand(1.15, 1.5) - lvl * 0.15;
            const grp = new T.Group();
            const top = W3.mesh(W3.geo('pgtop', () => new T.CylinderGeometry(1, 1, 0.35, 18)), type === 'crumble' ? crumM : type === 'move' ? moveM : topTex); top.position.y = -0.175; top.scale.set(r, 1, r); grp.add(top);
            const under = W3.mesh(W3.geo('pgund', () => new T.ConeGeometry(1, 1.4, 7)), sideM); under.rotation.x = Math.PI; under.position.y = -1.05; under.scale.set(r * 0.92, 1, r * 0.92); grp.add(under);
            if (type === 'spring') { const sp = W3.mesh(W3.geo('pgspr', () => new T.CylinderGeometry(0.45, 0.55, 0.25, 14)), springM); sp.position.y = 0.12; grp.add(sp); grp.userData.spr = sp; }
            grp.position.set(x, y + U.rand(-0.2, 0.2), z); g.scene.add(grp);
            s.plats.push({ x, z, x0: x, y: grp.position.y, r, type, obj: grp, ph: U.rand(0, TAU), amp: type === 'move' ? U.rand(1.5, 3) : 0, sp: U.rand(0.6, 1.1) });
          }
        }
        const fm = o.flood(g, w); s.floodMesh = fm;
        o.decor(g, w, s);
        w.cam.smooth = 3; w.cam.fixed = { pos: [0, 7, 18], look: [0, 2, 0] };
      },
    };
  }
  MM.register({
    id: 'pogo-peaks', name: 'Pogo Peaks', emoji: '🦘', hue: 170, music: 'race', three: true,
    tag: 'Bounce ever higher!',
    desc: 'Everyone is on a pogo stick, bouncing up floating islands into the sky. You bounce by yourself: steer onto the next island! The flood keeps rising, so fall into it and you are out. Land on heads to STOMP!',
    controls: 'Move = steer in the air (you bounce by yourself) · Action = BIG BOUNCE (when ready)',
    goal: 'Last one bouncing wins!',
    duration: 45, rankBy: 'survival',
    maps: [
      pogoMap('Sky Islands', 'day', {
        top: 'grass', side: '#8a6a4a',
        flood: (g, w) => { const m = w.liquid('water', 200, -2.5); return m; },
        decor(g, w) { w.clouds(10, 8); w.clouds(10, 40); for (let i = 0; i < 20; i++) { const c = g.props.cloud({ scale: U.rand(2, 4) }); c.position.set(U.choice([-1, 1]) * U.rand(14, 30), U.rand(5, 120), U.rand(-25, -8)); w.scene.add(c); } },
      }),
      pogoMap('Lava Peaks', 'lava', {
        top: 'stone', side: '#4a2a20', crumble: 1.6, floorK: 1.1, moveCol: '#ff9f1c',
        flood: (g, w) => w.liquid('lava', 200, -2.5),
        decor(g, w) {
          ambient(g, '#ffb080', 0.35);
          for (let i = 0; i < 16; i++) { const r = g.props.rock({ color: '#3a2620', scale: U.rand(4, 9) }); r.position.set(U.choice([-1, 1]) * U.rand(14, 30), U.rand(-2, 60), U.rand(-30, -10)); w.scene.add(r); }
          w.onUpdate((dt) => { if (Math.random() < dt * 25) { const c = w.cam.target; w.fx.burst(U.rand(-12, 12), c.y - 6, U.rand(-6, 4), ['#ffb000', '#ff5a00', '#ffe27a'], 1, { speed: 0.5, life: 3, size: 0.1, gravity: -2.5, up: 1 }); } });
        },
      }),
      pogoMap('Star Hop', 'space', {
        top: 'metal', side: '#5a5478', G: 15, B: 10.2, moving: 1.6, springs: 0.12, moveCol: '#c77dff',
        flood: (g, w) => { const m = new g.T.Mesh(new g.T.PlaneGeometry(200, 200), new g.T.MeshStandardMaterial({ color: '#7a2aff', emissive: '#4a10c0', emissiveIntensity: 0.8, transparent: true, opacity: 0.85 })); m.rotation.x = -Math.PI / 2; m.position.y = -2.5; w.scene.add(m); return m; },
        decor(g, w) {
          ambient(g, '#c8b8ff', 0.45);
          const planet = new g.T.Mesh(new g.T.SphereGeometry(12, 32, 24), W3.mat('#ff7a9a', { flat: false, emissive: '#7a1a40', ei: 0.4 })); planet.position.set(28, 30, -60); w.scene.add(planet);
          const ring = new g.T.Mesh(new g.T.TorusGeometry(18, 1.2, 8, 48), W3.mat('#ffd6a0', { emissive: '#7a5a20', ei: 0.4 })); ring.position.copy(planet.position); ring.rotation.x = 1.2; w.scene.add(ring);
          for (let i = 0; i < 20; i++) { const r = g.props.rock({ color: '#8a85a8', scale: U.rand(1, 3) }); r.position.set(U.choice([-1, 1]) * U.rand(12, 30), U.rand(0, 110), U.rand(-25, -5)); w.scene.add(r); }
        },
      }),
    ],
    init(g) {
      const s = g.state;
      g.spawnCircle(0, 0, 3);
      for (const p of g.players) {
        p.y = 2; p.vy = 0;
        Object.assign(p, { best: 0, tgt: null, think: 0, bounced: false, stompT: 0, charge: 0, aim: { x: 0, z: 0 } });
        const st = new g.T.Group();
        const pole = W3.mesh(W3.geo('pogo', () => new g.T.CylinderGeometry(0.05, 0.05, 0.9, 8)), W3.mat('#c8ccd8', { metal: 0.6, rough: 0.3 })); pole.position.y = -0.05; st.add(pole);
        const spring = W3.mesh(W3.geo('pogospr', () => new g.T.TorusGeometry(0.09, 0.03, 6, 12)), W3.mat('#2f3340')); spring.rotation.x = Math.PI / 2; spring.position.y = -0.35; st.add(spring);
        const peg = W3.mesh(W3.geo('pogopeg', () => new g.T.BoxGeometry(0.6, 0.05, 0.1)), W3.mat(p.color.dark)); peg.position.y = 0.06; st.add(peg);
        const tip = W3.mesh(W3.geo('pogotip', () => new g.T.SphereGeometry(0.08, 8, 6)), W3.mat('#22222c')); tip.position.y = -0.47; st.add(tip);
        st.position.set(0, 0, 0.05); p.obj.add(st); p.stick = st;
      }
      s.camY = 2;
    },
    update(g, dt) {
      const s = g.state;
      s.floor += dt * (0.7 + g.t * 0.065) * s.floorK;
      if (g.t < 3) s.floor = Math.min(s.floor, -1.2);
      s.floodMesh.position.y = s.floor;
      for (const pl of s.plats) {
        if (pl.type === 'move') { pl.x = pl.x0 + Math.sin(g.t * pl.sp + pl.ph) * pl.amp; pl.x = U.clamp(pl.x, -PX + 0.8, PX - 0.8); pl.obj.position.x = pl.x; }
        if (pl.crack !== undefined && pl.fall === undefined) { pl.crack -= dt; pl.obj.position.x = pl.x + Math.sin(g.t * 60) * 0.05; if (pl.crack <= 0) pl.fall = 0; }
        if (pl.fall !== undefined) { pl.fall += dt; pl.y -= pl.fall * 14 * dt; pl.obj.position.y = pl.y; pl.obj.rotation.z += dt * 1.5; }
        if (pl.obj.userData.spr) pl.obj.userData.spr.scale.y = 1 + Math.max(0, (pl.spr || 0)) * 3;
        if (pl.spr) pl.spr = Math.max(0, pl.spr - dt);
        pl.obj.visible = pl.y > s.camY - 22 && pl.y < s.camY + 26;
      }
      for (const p of g.players) {
        if (p.out) continue;
        p.stompT -= dt; p.stun = (p.stun || 0) - dt;
        const ix = p.stun > 0 ? 0 : p.in.x, iz = p.stun > 0 ? 0 : p.in.y;
        p.vx += (ix * 5.6 - p.vx) * (1 - Math.exp(-5 * dt)); p.vz += (iz * 5.6 - p.vz) * (1 - Math.exp(-5 * dt));
        const prevY = p.y;
        p.vy = Math.max(-20, p.vy - s.G * dt);
        p.x += p.vx * dt; p.z += p.vz * dt; p.y += p.vy * dt;
        g.bound(p, { x0: -PX, x1: PX, z0: -PZ, z1: PZ }, 0.3);
        if (p.in.ap) p.charge = 0.35;
        p.charge -= dt;
        if (p.vy < 0) {
          for (const pl of s.plats) {
            if (pl.fall !== undefined) continue;
            const tipPrev = prevY - PSTICK, tip = p.y - PSTICK;
            if (tipPrev >= pl.y - 0.05 && tip <= pl.y && Math.hypot(p.x - pl.x, p.z - pl.z) < pl.r + 0.15) {
              const big = p.charge > 0 && p.stun <= 0;
              p.y = pl.y + PSTICK; p.vy = pl.type === 'spring' ? s.B * 1.4 : big ? s.B * 1.18 : s.B; p.squash = 0.45; p.bounced = true;
              if (big) { p.charge = 0; g.burst(p.x, pl.y + 0.1, p.z, [p.color.light, '#ffffff'], 8, { speed: 3, life: 0.4, size: 0.12, gravity: 4 }); }
              g.burst(p.x, pl.y + 0.05, p.z, pl.type === 'spring' ? ['#ff4d6d', '#ffe27a'] : ['#ffffff', '#c4f7d2'], pl.type === 'spring' ? 14 : 4, { speed: 2.5, life: 0.35, size: 0.1, gravity: 6 });
              if (pl.type === 'spring') { g.sfx('zap'); g.pop(p.x, p.y + 1.6, p.z, 'BOING!', '#ffe27a', 28); pl.spr = 0.3; } else if (!p.bot) g.sfx('jump');
              if (pl.type === 'crumble' && pl.crack === undefined) { pl.crack = 0.2; g.sfx('pop'); g.burst(pl.x, pl.y - 0.2, pl.z, ['#8d6e63', '#5d4037'], 12, { speed: 3, life: 0.6, size: 0.14 }); }
              if (pl.type === 'move') p.vx += (Math.cos(g.t * pl.sp + pl.ph) * pl.amp * pl.sp) * 0.3;
              break;
            }
          }
          for (const q of g.players) {
            if (q === p || q.out || p.stompT > 0) continue;
            if (Math.hypot(p.x - q.x, p.z - q.z) < 0.8 && p.y - PSTICK <= q.y + 1.25 && prevY - PSTICK >= q.y + 1.0) {
              p.vy = s.B * 0.9; q.vy = Math.min(q.vy, -6); q.stun = 0.5; p.stompT = 0.3; q.squash = 0.5;
              g.burst(q.x, q.y + 1.2, q.z, ['#ffffff', '#ffe27a'], 14, { speed: 4, life: 0.45, size: 0.12 });
              g.pop(q.x, q.y + 2.4, q.z, 'STOMP!', p.color.light, 30); g.sfx('hit'); g.shake(5);
            }
          }
        }
        p.grounded = false;
        p.face = Math.hypot(p.vx, p.vz) > 0.8 ? Math.atan2(p.vx, p.vz) : undefined;
        p.mood = p.stun > 0 ? 'dizzy' : p.vy < -10 ? 'wow' : p.charge > 0 ? 'angry' : 'happy';
        p.best = Math.max(p.best, p.y); p.score = Math.round(p.best);
        if (p.y < s.floor + 0.2) {
          g.eliminate(p);
          g.burst(p.x, s.floor + 0.2, p.z, g.mapIndex === 1 ? ['#ff5a00', '#ffb000', '#ffe27a'] : g.mapIndex === 2 ? ['#c77dff', '#7a2aff', '#ffffff'] : ['#bfe8ff', '#ffffff'], 26, { speed: 5, life: 0.8 });
          g.sfx(g.mapIndex === 0 ? 'splash' : 'boom');
        }
      }
      // bouncers side by side nudge apart
      const al = g.alive();
      for (let a = 0; a < al.length; a++) for (let b = a + 1; b < al.length; b++) {
        const p = al[a], q = al[b], dx = q.x - p.x, dz = q.z - p.z, d = Math.hypot(dx, dz);
        if (d < 0.95 && d > 1e-4 && Math.abs(q.y - p.y) < 0.9) { const k = (0.95 - d) / 2; p.x -= dx / d * k; p.z -= dz / d * k; q.x += dx / d * k; q.z += dz / d * k; }
      }
    },
    bot(g, p, dt) {
      const s = g.state, sk = g.botSkill;
      p.think -= dt;
      const lost = p.tgt && (p.tgt.fall !== undefined || (p.vy < 0 && p.y - PSTICK < p.tgt.y - 0.3));
      if (p.bounced) { p.bounced = false; p.think = U.lerp(0.25, 0.04, sk) * U.rand(0.7, 1.3); p.replan = true; }
      if (lost || !p.tgt) p.replan = true;
      if (p.replan && p.think <= 0) {
        p.replan = false;
        const apex = p.vy > 0 ? p.y - PSTICK + (p.vy * p.vy) / (2 * s.G) : p.y - PSTICK;
        let best = null, bv = -1e9;
        for (const pl of s.plats) {
          if (pl.fall !== undefined || pl.y > apex - 0.25 || pl.y < s.floor + 0.8) continue;
          const ft = (p.vy + Math.sqrt(Math.max(0, p.vy * p.vy + 2 * s.G * (p.y - PSTICK - pl.y)))) / s.G;
          if (ft <= 0.05) continue;
          const px = pl.type === 'move' ? U.clamp(pl.x0 + Math.sin((g.t + ft) * pl.sp + pl.ph) * pl.amp, -PX + 0.8, PX - 0.8) : pl.x;
          const d = Math.hypot(px - p.x, pl.z - p.z);
          if (d > 5.6 * ft * U.lerp(0.65, 0.9, sk) + pl.r - 0.3) continue;
          const taken = g.players.some((q) => q !== p && !q.out && q.tgt === pl) ? 1.2 : 0;
          const v = pl.y * 1.0 - d * 0.18 - taken + (pl.type === 'spring' ? 2.5 : 0) - (pl.type === 'crumble' || pl.crack !== undefined ? 1.5 : 0) - (pl.type === 'move' ? 0.6 : 0) + U.rand(-1, 1) * (1 - sk) * 2.2;
          if (v > bv) { bv = v; best = pl; }
        }
        if (!best) { // nothing reachable on this bounce: line up under the nearest island just above
          let bd = 1e9;
          for (const pl of s.plats) { if (pl.fall !== undefined || pl.type === 'base' || pl.y < p.y - PSTICK + 0.3 || pl.y > p.y + 5) continue; const d = Math.hypot(pl.x - p.x, pl.z - p.z) + (pl.y - p.y) * 0.5; if (d < bd) { bd = d; best = pl; } }
        }
        p.tgt = best;
        p.aimOff = { x: U.rand(-1, 1) * (1 - sk) * 0.6, z: U.rand(-1, 1) * (1 - sk) * 0.6 };
      }
      if (!p.tgt) return { x: 0, y: 0 };
      const pl = p.tgt;
      const tx = (pl.type === 'move' ? U.clamp(pl.x0 + Math.sin((g.t + 0.3) * pl.sp + pl.ph) * pl.amp, -PX + 0.8, PX - 0.8) : pl.x) + p.aimOff.x, tz = pl.z + p.aimOff.z;
      const dx = tx - p.x, dz = tz - p.z;
      const k = 0.9;
      return { x: U.clamp(dx * k - p.vx * 0.12, -1, 1), y: U.clamp(dz * k - p.vz * 0.12, -1, 1), a: sk > 0.5 && p.vy < -2 && p.y - PSTICK - pl.y < 1.2 && Math.random() < 0.1 };
    },
    camera(g, cam) {
      const s = g.state, al = g.alive();
      const list = al.length ? al : g.players;
      let lo = 1e9, hi = -1e9, ax = 0;
      for (const p of list) { lo = Math.min(lo, p.y); hi = Math.max(hi, p.y); ax += p.x; }
      ax /= list.length;
      lo = Math.max(lo, s.floor);
      hi = Math.min(hi, lo + 16);
      const cy = Math.max((lo + hi) / 2, s.floor + 4.5);
      s.camY = cy;
      const dist = U.clamp((hi - lo) * 1.1 + 16, 17, 27);
      cam.fixed.pos = [ax * 0.3, cy + 6, dist];
      cam.fixed.look = [ax * 0.2, cy + 0.5, 0];
    },
    hudText(g, p) { return (p.out ? 'OUT · ' : '') + p.score + ' m'; },
  });

  // ===================================================================== GRAVITY FLIP
  // Run down a neon tunnel. Move side to side to dodge, or flip gravity to run on the ceiling. Holes and spikes are deadly!
  const GRL = 2, GROWS = 48;
  function flipMap(name, sky, o) {
    return {
      name,
      build(g, w) {
        w.setSky(sky);
        const T = g.T, s = g.state;
        s.NC = o.cols || 4; s.CW = 2; s.GH = o.h || 5.5; s.XW = s.NC * s.CW / 2; s.sp0 = o.sp || 8.5; s.holeOnly = !!o.holeOnly;
        s.tiles = []; s.base = 0;
        const cap = GROWS * s.NC * 2;
        const tileG = new T.BoxGeometry(s.CW - 0.08, 0.4, GRL - 0.08);
        const tm = new T.MeshStandardMaterial({ color: '#ffffff', roughness: 0.5, metalness: 0.2, emissive: o.tileGlow || '#000000', emissiveIntensity: 0.35 });
        s.tileIM = new T.InstancedMesh(tileG, tm, cap); s.tileIM.receiveShadow = true; s.tileIM.frustumCulled = false; w.scene.add(s.tileIM);
        const spikeG = new T.ConeGeometry(0.32, 0.8, 6);
        s.spikeIM = new T.InstancedMesh(spikeG, W3.mat(o.spike, { emissive: o.spike, ei: 0.5, metal: 0.3 }), cap * 3); s.spikeIM.frustumCulled = false; w.scene.add(s.spikeIM);
        s.tileCols = o.tiles; s.spikeTile = o.spikeTile;
        // edge rails along the whole run
        const rm = W3.mat(o.rail, { emissive: o.rail, ei: 1.2 });
        for (const sx of [-1, 1]) for (const y of [0.05, s.GH - 0.05]) { const r = new T.Mesh(new T.BoxGeometry(0.16, 0.16, 700), rm); r.position.set(sx * (s.XW + 0.1), y, -330); w.scene.add(r); }
        for (let z = 0; z > -700; z -= 12) for (const sx of [-1, 1]) { const post = new T.Mesh(W3.geo('gfpost' + s.GH, () => new T.BoxGeometry(0.2, s.GH, 0.2)), W3.mat(o.post || '#2a2f45', { metal: 0.5 })); post.position.set(sx * (s.XW + 0.2), s.GH / 2, z); w.scene.add(post); }
        if (o.below) o.below(g, w, s);
        o.decor(g, w, s);
        w.cam.smooth = 6; w.cam.fixed = { pos: [0, s.GH / 2, 10], look: [0, s.GH / 2, -8] };
      },
    };
  }
  // tile kinds: 0 floor, 1 hole, 2 spikes. s.tiles[row] = { f: [..NC], c: [..NC] }; rows are queued in blocks, built one at a time
  function flipFill(g, s) {
    const lvl = Math.min(1, g.t / 35), z0 = () => new Array(s.NC).fill(0);
    const safeLen = U.randi(Math.round(6 - lvl * 2.5), Math.round(9 - lvl * 3.5));
    for (let i = 0; i < safeLen; i++) s.queue.push([z0(), z0()]);
    if (s.base + s.tiles.length + s.queue.length < 14) return;
    const len = U.randi(2, 3 + Math.round(lvl * 2));
    const f = z0(), c = z0();
    const kind = () => (s.holeOnly || Math.random() < 0.5 ? 1 : 2);
    const pick = (n) => U.shuffle([...Array(s.NC).keys()]).slice(0, n);
    if (Math.random() < 0.35 + lvl * 0.2) {
      const fl = Math.random() < 0.5, side = fl ? f : c, other = fl ? c : f;
      side.fill(kind());
      if (Math.random() < lvl * 0.6) { const ks = kind(); pick(U.randi(1, s.NC - 2)).forEach((j) => (other[j] = ks)); }
    } else {
      const kf = kind(), kc = kind();
      pick(U.randi(1, s.NC - 1)).forEach((j) => (f[j] = kf)); pick(U.randi(0, s.NC - 1)).forEach((j) => (c[j] = kc));
    }
    if (f.every((v) => v) && c.every((v) => v)) c[U.randi(0, s.NC - 1)] = 0;
    for (let i = 0; i < len; i++) s.queue.push([f, c]);
  }
  function flipNext(g, s) {
    if (s.tiles.length >= GROWS - 2) { s.tiles.shift(); s.base++; }
    if (!s.queue.length) flipFill(g, s);
    const [f, c] = s.queue.shift();
    flipRow(g, s, f, c);
  }
  function flipRow(g, s, f, c) {
    const row = s.base + s.tiles.length; s.tiles.push({ f: f.slice(), c: c.slice() });
    const slot = row % GROWS, M = new THREE.Matrix4(), col = new THREE.Color(), q = new THREE.Quaternion(), one = new THREE.Vector3(1, 1, 1), zero = new THREE.Vector3(0, 0, 0);
    const z = -(row + 0.5) * GRL;
    for (let side = 0; side < 2; side++) for (let j = 0; j < s.NC; j++) {
      const k = (side ? c : f)[j], idx = (slot * s.NC + j) * 2 + side;
      const x = -s.XW + s.CW * (j + 0.5), y = side ? s.GH + 0.2 : -0.2;
      M.compose(new THREE.Vector3(x, y, z), q, k === 1 ? zero : one); s.tileIM.setMatrixAt(idx, M);
      s.tileIM.setColorAt(idx, col.set(k === 2 ? s.spikeTile : s.tileCols[(row + j) % 2]));
      for (let n = 0; n < 3; n++) {
        const qq = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), side ? Math.PI : 0);
        M.compose(new THREE.Vector3(x - 0.6 + n * 0.6, side ? s.GH - 0.4 : 0.4, z + (n % 2 ? 0.4 : -0.3)), qq, k === 2 ? one : zero);
        s.spikeIM.setMatrixAt(idx * 3 + n, M);
      }
    }
    s.tileIM.instanceMatrix.needsUpdate = true; if (s.tileIM.instanceColor) s.tileIM.instanceColor.needsUpdate = true; s.spikeIM.instanceMatrix.needsUpdate = true;
  }
  function flipTile(s, x, z, side) {
    const row = Math.floor(-z / GRL);
    if (row < 0) return 0;
    const t = s.tiles[row - s.base]; if (!t) return 0;
    const j = Math.floor((x + s.XW) / s.CW); if (j < 0 || j >= s.NC) return 1;
    return (side ? t.c : t.f)[j];
  }
  MM.register({
    id: 'gravity-flip', name: 'Gravity Flip', emoji: '🔃', hue: 290, music: 'race', three: true,
    tag: 'Flip floor and ceiling!',
    desc: 'Run down a tunnel that never ends. Move left and right to dodge, or press action to flip gravity and fall up onto the ceiling (and back). Holes and spikes knock you out!',
    controls: 'Move = side to side (and a bit faster/slower) · Action = FLIP GRAVITY (when standing)',
    goal: 'Last runner standing wins!',
    duration: 40, rankBy: 'survival',
    maps: [
      flipMap('Neon Tunnel', 'night', {
        tiles: ['#3a2f7a', '#4c3f9e'], spikeTile: '#6a1a5a', spike: '#ff4fd8', rail: '#01cdfe', tileGlow: '#1a1040',
        decor(g, w, s) {
          ambient(g, '#c8b8ff', 0.7);
          const sun = new g.T.Mesh(new g.T.CircleGeometry(30, 40), new g.T.MeshBasicMaterial({ color: '#ff7ad9', fog: false })); sun.position.set(0, 12, -200); w.scene.add(sun);
          s.follow = [sun];
          for (let i = 0; i < 40; i++) { const h = U.rand(8, 30); const b = W3.mesh(W3.geo('gfbld' + (i % 5), () => new g.T.BoxGeometry(4, 1, 4)), W3.mat(U.choice(['#1c1840', '#241d52']), { emissive: U.choice(['#ff4fd8', '#01cdfe']), ei: 0.12 })); b.scale.y = h; b.position.set(U.choice([-1, 1]) * U.rand(9, 30), h / 2 - 6, -i * 6); w.scene.add(b); s.decor = (s.decor || []).concat(b); }
          recycler(w, s.decor, () => s.z, 240, 20);
        },
      }),
      flipMap('Space Station', 'space', {
        tiles: ['#7d8899', '#a9b3c2'], spikeTile: '#7a3a2a', spike: '#ff9f1c', rail: '#4ee07a', h: 4.6, sp: 9, post: '#c8ccd8', tileGlow: '#202838',
        decor(g, w, s) {
          ambient(g, '#d0d8ff', 0.75);
          const planet = new g.T.Mesh(new g.T.SphereGeometry(40, 32, 24), W3.mat('#3fa7ff', { flat: false, emissive: '#0b2f6c', ei: 0.5 })); planet.position.set(-40, -50, -150); w.scene.add(planet);
          s.follow = [planet];
        },
      }),
      flipMap('Lava Mine', 'lava', {
        tiles: ['#6b5a50', '#5a4a44'], spikeTile: '#4a2a20', spike: '#c8ccd8', rail: '#ffb000', cols: 5, holeOnly: false, post: '#6b4423', tileGlow: '#2a1008',
        below(g, w, s) { const l = w.liquid('lava', 120, -3.5); s.follow = [l]; },
        decor(g, w, s) {
          ambient(g, '#ffc8a0', 0.55);
          for (let z = 0; z > -700; z -= 12) for (const sx of [-1, 1]) { const t = g.props.torch(); t.scale.setScalar(1.3); t.rotation.z = sx * 0.3; t.position.set(sx * (s.XW + 0.35), 1.6, z - 6); w.scene.add(t); }
          w.onUpdate((dt) => { if (Math.random() < dt * 25) { const c = w.cam.target; w.fx.burst(U.rand(-6, 6), -3, c.z + U.rand(-25, 5), ['#ffb000', '#ff5a00'], 1, { speed: 0.5, life: 2, size: 0.1, gravity: -3, up: 1 }); } });
        },
      }),
    ],
    init(g) {
      const s = g.state; s.z = 0; s.sp = s.sp0; s.queue = [];
      while (s.tiles.length < GROWS - 4) flipNext(g, s);
      g.players.forEach((p, k) => {
        p.x = -s.XW + s.CW * (k + 0.5) * (s.NC / Math.max(4, g.players.length)) + (s.NC > 4 ? 0.5 : 0); p.y = 0; p.off = (k % 2) * 1.2; p.z = p.off;
        Object.assign(p, { gs: 1, grounded: true, botFor: -1, lead: 0.3, tx: p.x, face: Math.PI, flipT: 0, falling: false });
      });
    },
    update(g, dt) {
      const s = g.state;
      s.sp = s.sp0 + Math.min(5.5, g.t * 0.14);
      s.z -= s.sp * dt;
      // generate ahead; recycle rows far behind
      const need = Math.floor((-s.z + 70) / GRL);
      while (s.tiles.length + s.base <= need) flipNext(g, s);
      if (s.follow) for (const f of s.follow) f.position.z = s.z - (f.geometry.type === 'PlaneGeometry' ? 30 : 200);
      for (const p of g.players) {
        if (p.out) { p.vy -= 30 * p.gs * dt; p.y += p.vy * dt; p.z -= s.sp * 0.6 * dt; continue; }
        const up = p.gs < 0;
        if (p.in.ap && p.grounded && !p.falling) {
          p.gs = -p.gs; p.grounded = false; p.vy = p.gs * -3; p.flipT = 0.25;
          g.sfx('whoosh');
          g.burst(p.x, up ? s.GH - 0.3 : 0.3, p.z, [p.color.light, '#ffffff', '#ff71ce'], 10, { speed: 3, life: 0.35, size: 0.12, gravity: 0 });
        }
        p.flipT -= dt;
        p.vx += (p.in.x * 6 - p.vx) * (1 - Math.exp(-9 * dt));
        p.x = U.clamp(p.x + p.vx * dt, -s.XW + 0.4, s.XW - 0.4);
        p.off = U.clamp(p.off + p.in.y * 3 * dt, -2, 2);
        p.z = s.z + p.off; p.vz = -s.sp;
        // gravity toward the current side
        const prevY = p.y;
        p.vy -= 40 * p.gs * dt; p.y += p.vy * dt;
        const side = p.gs > 0 ? 0 : 1, surf = side ? s.GH : 0;
        const tile = flipTile(s, p.x, p.z, side);
        const crossed = side ? p.y >= surf && prevY <= surf + 0.05 : p.y <= surf && prevY >= surf - 0.05;
        if (crossed && !p.falling) {
          if (tile === 1) { p.falling = true; }
          else if (tile === 2) { flipOut(g, p, 'SPIKED!'); continue; }
          else { if (!p.grounded) { p.squash = 0.35; g.burst(p.x, surf, p.z, [s.tileCols[1], '#ffffff'], 5, { speed: 2, life: 0.3, size: 0.1, gravity: 0 }); } p.y = surf; p.vy = 0; p.grounded = true; }
        } else if (p.grounded) {
          if (tile === 1) { p.grounded = false; p.falling = true; }
          else if (tile === 2) { flipOut(g, p, 'SPIKED!'); continue; }
          else { p.y = surf; p.vy = 0; }
        }
        if (p.y < -3.5 || p.y > s.GH + 3.5) { flipOut(g, p, 'LOST!'); continue; }
        p.obj.rotation.z += ((side ? Math.PI : 0) - p.obj.rotation.z) * Math.min(1, 14 * dt);
        p.face = Math.PI + U.clamp(-p.vx * 0.08, -0.5, 0.5) * (side ? -1 : 1);
        p.mood = p.falling ? 'wow' : !p.grounded ? 'grin' : 'happy';
        p.score = Math.round(-s.z / 2);
      }
      // runners on the same side don't overlap
      const al = g.alive();
      for (let a = 0; a < al.length; a++) for (let b = a + 1; b < al.length; b++) {
        const p = al[a], q = al[b], dx = q.x - p.x;
        if (p.gs === q.gs && Math.abs(q.z - p.z) < 0.9 && Math.abs(q.y - p.y) < 1 && Math.abs(dx) < 0.95) { const k = (0.95 - Math.abs(dx)) / 2 * (dx >= 0 ? 1 : -1); p.x = U.clamp(p.x - k, -s.XW + 0.4, s.XW - 0.4); q.x = U.clamp(q.x + k, -s.XW + 0.4, s.XW - 0.4); }
      }
    },
    bot(g, p) {
      const s = g.state, sk = g.botSkill;
      if (!p.grounded) {
        // in the air: drift toward a column that is safe where we will land
        const side = p.gs > 0 ? 0 : 1;
        let bx = p.x, bd = 1e9;
        for (let j = 0; j < s.NC; j++) { const x = -s.XW + s.CW * (j + 0.5); let ok = true; for (let d = 0; d <= s.sp * 0.7; d += 0.5) if (flipTile(s, x, p.z - d, side)) { ok = false; break; } if (ok && Math.abs(x - p.x) < bd) { bd = Math.abs(x - p.x); bx = x; } }
        return { x: U.clamp((bx - p.x) * 1.2, -1, 1), y: 0, a: false };
      }
      const side = p.gs > 0 ? 0 : 1;
      const horizon = s.sp * U.lerp(0.7, 1.1, sk);
      const colX = (j) => -s.XW + s.CW * (j + 0.5);
      const clear = (x, sd, d0, d1) => { for (let d = d0; d <= d1; d += 0.5) if (flipTile(s, x, p.z - d, sd)) return false; return true; };
      let hz = null;
      for (let d = 0; d <= horizon; d += 0.5) if (flipTile(s, p.x, p.z - d, side) || flipTile(s, p.x - 0.3, p.z - d, side) || flipTile(s, p.x + 0.3, p.z - d, side)) { hz = d; break; }
      if (hz === null) {
        // nothing ahead: drift toward the middle of the column we're in
        const j = U.clamp(Math.floor((p.x + s.XW) / s.CW), 0, s.NC - 1);
        return { x: U.clamp((colX(j) - p.x) * 1.0, -1, 1), y: 0, a: false };
      }
      const key = Math.floor((-(p.z - hz)) / GRL);
      if (p.botFor !== key) {
        p.botFor = key;
        p.lead = U.lerp(0.36, 0.24, sk) + U.rand(-1, 1) * (1 - sk) * 0.12;
        p.daydream = Math.random() < (0.02 + (1 - sk) * 0.08) * (0.5 + Math.min(1, g.t / 30));
        // can we sidestep on this side?
        p.tx = null;
        let bd = 1e9;
        for (let j = 0; j < s.NC; j++) {
          const x = colX(j), dx = Math.abs(x - p.x);
          if (dx / 6 > hz / s.sp * 0.85) continue;
          if (!clear(x, side, Math.max(0, hz - 1.5), hz + 8)) continue;
          if (dx < bd) { bd = dx; p.tx = x; }
        }
        if (p.tx !== null && Math.random() > 0.35 + sk * 0.6) p.tx = null; // didn't spot it
      }
      if (p.daydream) return { x: 0, y: 0, a: false };
      if (p.tx !== null) return { x: U.clamp((p.tx - p.x) * 1.4, -1, 1), y: 0, a: false };
      // flip if the other side is clear where we'd land
      const flipTime = Math.sqrt(2 * s.GH / 40);
      const land = clear(p.x, 1 - side, s.sp * flipTime * 0.6, s.sp * flipTime * 1.4 + 2);
      const go = hz < s.sp * p.lead + 0.6 && (land || Math.random() < (1 - sk) * 0.2);
      return { x: 0, y: 0, a: go };
    },
    camera(g, cam) {
      const s = g.state, al = g.alive();
      const ax = al.length ? al.reduce((a, p) => a + p.x, 0) / al.length : 0;
      cam.fixed.pos = [ax * 0.35, s.GH / 2 + 0.5, s.z + 13.5];
      cam.fixed.look = [ax * 0.2, s.GH / 2 - 0.2, s.z - 10];
    },
    hudText(g, p) { return (p.out ? 'OUT · ' : '') + p.score + ' m'; },
  });
  function flipOut(g, p, msg) {
    g.eliminate(p); p.keepVisible = false;
    g.pop(p.x, p.y + (p.gs > 0 ? 1.6 : -1.6), p.z, msg, '#ff71ce', 30);
    p.vy = p.gs * 6;
  }
})();
