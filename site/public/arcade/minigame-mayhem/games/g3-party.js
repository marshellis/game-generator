/* Minigame Mayhem — 3D party minigames (free roam, several maps each).
 * light-cycles, bowling-blast, chomp-champs, pizza-catch, pinata-party, firefly-night, treasure-dig
 */
'use strict';
(function () {
  const { U } = MM;
  const TAU = U.TAU;
  const W3 = MM.W3;
  const T = window.THREE;

  // ------------------------------------------------------------------ shared helpers
  const angDiff = (a, b) => { let d = a - b; while (d > Math.PI) d -= TAU; while (d < -Math.PI) d += TAU; return d; };
  const fwd = (p) => { const f = p.obj.userData.face; return { x: Math.sin(f), z: Math.cos(f) }; };
  let glowT = null;
  function glowTex() {
    if (!glowT) {
      const cv = document.createElement('canvas'); cv.width = cv.height = 64; const c = cv.getContext('2d');
      const gr = c.createRadialGradient(32, 32, 0, 32, 32, 32);
      gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.22, 'rgba(255,255,255,0.7)'); gr.addColorStop(0.5, 'rgba(255,255,255,0.18)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
      c.fillStyle = gr; c.fillRect(0, 0, 64, 64);
      glowT = new T.CanvasTexture(cv); glowT.userData = { shared: true };
    }
    return glowT;
  }
  const glowMats = {};
  function glowMat(color, opacity = 1) {
    const k = color + ':' + opacity;
    if (!glowMats[k]) { const m = new T.SpriteMaterial({ map: glowTex(), color, transparent: true, opacity, blending: T.AdditiveBlending, depthWrite: false, fog: false }); m.userData.shared = true; glowMats[k] = m; }
    return glowMats[k];
  }
  function glow(color, size = 1, opacity = 1) { const s = new T.Sprite(glowMat(color, opacity)); s.scale.setScalar(size); return s; }
  const basicC = {};
  function basic(color, opacity = 1) {
    const k = color + ':' + opacity;
    if (!basicC[k]) { const m = new T.MeshBasicMaterial({ color, transparent: opacity < 1, opacity, depthWrite: opacity >= 1 }); m.userData.shared = true; basicC[k] = m; }
    return basicC[k];
  }
  function blobShadow(g, r = 0.4) {
    const m = new T.Mesh(W3.geo('pp-shadow', () => new T.CircleGeometry(1, 20)), basic('#000000', 0.28));
    m.rotation.x = -Math.PI / 2; m.position.y = 0.025; m.scale.setScalar(r); g.scene.add(m); return m;
  }
  function flatDisc(g, r, color, opacity, y = 0.02, seg = 32) {
    const m = new T.Mesh(W3.geo('pp-disc' + seg, () => new T.CircleGeometry(1, seg)), opacity < 1 ? basic(color, opacity) : W3.mat(color, { rough: 0.9 }));
    m.rotation.x = -Math.PI / 2; m.position.y = y; m.scale.setScalar(r); m.receiveShadow = true; g.scene.add(m); return m;
  }
  function fixedCam(w, pos, look) { w.cam.fixed = { pos, look }; }
  function hold(p, obj, x = 0.52, y = 0.5, z = 0.12) { obj.position.set(x, y, z); p.obj.userData.body.add(obj); return obj; }
  // a ring of props around a rectangle
  function edgeRing(g, b, make, step = 2.2) {
    for (let x = b.x0; x <= b.x1 + 0.01; x += step) { g.add(make(), x, 0, b.z0); g.add(make(), x, 0, b.z1); }
    for (let z = b.z0 + step; z < b.z1 - 0.01; z += step) { g.add(make(), b.x0, 0, z); g.add(make(), b.x1, 0, z); }
  }
  function gridTexture(bg, line, n = 4) {
    const cv = document.createElement('canvas'); cv.width = cv.height = 128; const c = cv.getContext('2d');
    c.fillStyle = bg; c.fillRect(0, 0, 128, 128);
    const w = 128 / n; c.strokeStyle = line;
    c.globalAlpha = 0.45; c.lineWidth = 2;
    for (let i = 0; i <= n; i++) { c.beginPath(); c.moveTo(i * w, 0); c.lineTo(i * w, 128); c.moveTo(0, i * w); c.lineTo(128, i * w); c.stroke(); }
    c.globalAlpha = 0.9; c.lineWidth = 3; c.strokeRect(0, 0, 128, 128);
    const t = new T.CanvasTexture(cv); t.wrapS = t.wrapT = T.RepeatWrapping; t.anisotropy = 4; return t;
  }
  // brighten a night scene a little so kids can see the action
  function nightLift(w, hemi = 0.8, sun = 0.55) { w.hemi.intensity = hemi; w.sun.intensity = sun; }
  function moon(g, w, x = -34, y = 34, z = -85) {
    const m = new T.Mesh(W3.geo('pp-moon', () => new T.SphereGeometry(5, 24, 16)), W3.mat('#fff6d8', { emissive: '#fff1c0', ei: 0.9, flat: false }));
    m.position.set(x, y, z); w.scene.add(m);
    const gl = glow('#fff3c4', 26, 0.45); gl.position.set(x, y, z + 1); w.scene.add(gl);
  }
  const BOX = { x0: -13, x1: 13, z0: -7.5, z1: 7.5 };
  const pickW = (list) => { let s = 0; for (const o of list) s += o.w; let r = Math.random() * s; for (const o of list) { r -= o.w; if (r <= 0) return o; } return list[0]; };

  // ===================================================================== LIGHT CYCLES
  // Neon bikes on a grid; every bike leaves a wall of light. Turns snap to the grid. Last rider standing wins.
  const LCC = 0.6, LCW = 44, LCH = 28;
  const DX = [1, 0, -1, 0], DZ = [0, 1, 0, -1];
  const lcX = (c) => (c - (LCW - 1) / 2) * LCC, lcZ = (r) => (r - (LCH - 1) / 2) * LCC;
  function lcMap(name, sky, o) {
    return {
      name,
      build(g, w) {
        w.setSky(sky);
        const s = g.state; s.opts = o;
        const base = w.ground(o.outer || 'road', 260, { y: -0.03, tile: 4 });
        if (o.outerTint) base.material.color.set(o.outerTint);
        const tex = gridTexture(o.bg, o.line, 4); tex.repeat.set(LCW / 4, LCH / 4);
        const floor = new T.Mesh(new T.PlaneGeometry(LCW * LCC, LCH * LCC), new T.MeshStandardMaterial({ map: tex, emissive: '#ffffff', emissiveMap: tex, emissiveIntensity: 0.55, roughness: 0.35, metalness: 0.2 }));
        floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; w.scene.add(floor);
        const wm = new T.MeshStandardMaterial({ color: o.wall, emissive: o.wall, emissiveIntensity: 1.1, roughness: 0.3 });
        s.wallMat = wm;
        s.walls = [0, 1, 2, 3].map(() => { const m = new T.Mesh(W3.geo('lc-unit', () => new T.BoxGeometry(1, 1, 1)), wm); w.scene.add(m); return m; });
        lcWalls(s, 0);
        // corner pylons
        for (const [sx, sz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) {
          const py = W3.mesh(W3.geo('lc-pylon', () => new T.CylinderGeometry(0.35, 0.45, 2.4, 6)), W3.mat('#20223a', { metal: 0.6, rough: 0.3 }));
          py.position.set(sx * (LCW * LCC / 2 + 0.4), 1.2, sz * (LCH * LCC / 2 + 0.4)); w.scene.add(py);
          const top = new T.Mesh(W3.geo('lc-pytop', () => new T.OctahedronGeometry(0.4)), W3.mat(o.wall, { emissive: o.wall, ei: 1.5 }));
          top.position.set(py.position.x, 2.85, py.position.z); w.scene.add(top);
          w.onUpdate((dt, t) => { top.rotation.y = t * 2; top.position.y = 2.85 + Math.sin(t * 3 + sx) * 0.15; });
        }
        s.blocks = [];
        if (o.blocks) {
          for (let tries = 0; tries < 200 && s.blocks.length < 7; tries++) {
            const bw = U.randi(2, 3), bh = U.randi(2, 3), cx = U.randi(9, LCW - 10 - bw), cz = U.randi(8, LCH - 9 - bh);
            if (s.blocks.some((b) => cx < b.cx + b.w + 3 && cx + bw + 3 > b.cx && cz < b.cz + b.h + 3 && cz + bh + 3 > b.cz)) continue;
            s.blocks.push({ cx, cz, w: bw, h: bh });
            const m = W3.mesh(W3.geo('lc-unit', () => new T.BoxGeometry(1, 1, 1)), W3.mat('#2a2236', { metal: 0.5, rough: 0.35 }));
            const X = (lcX(cx) + lcX(cx + bw - 1)) / 2, Z = (lcZ(cz) + lcZ(cz + bh - 1)) / 2;
            m.scale.set(bw * LCC, 1.3, bh * LCC); m.position.set(X, 0.65, Z); w.scene.add(m);
            const cap = new T.Mesh(W3.geo('lc-unit', () => new T.BoxGeometry(1, 1, 1)), W3.mat(o.wall, { emissive: o.wall, ei: 1.3 }));
            cap.scale.set(bw * LCC + 0.08, 0.12, bh * LCC + 0.08); cap.position.set(X, 1.34, Z); w.scene.add(cap);
          }
        }
        o.decor(g, w);
        fixedCam(w, [0, 17.5, 14.5], [0, 0, 0.9]);
      },
    };
  }
  function lcWalls(s, k) {
    const x0 = lcX(k) - LCC / 2, x1 = lcX(LCW - 1 - k) + LCC / 2, z0 = lcZ(k) - LCC / 2, z1 = lcZ(LCH - 1 - k) + LCC / 2;
    const t = 0.3, wd = x1 - x0 + t * 2, d = z1 - z0;
    s.walls[0].position.set((x0 + x1) / 2, 0.45, z0 - t / 2); s.walls[0].scale.set(wd, 0.9, t);
    s.walls[1].position.set((x0 + x1) / 2, 0.2, z1 + t / 2); s.walls[1].scale.set(wd, 0.4, t);
    s.walls[2].position.set(x0 - t / 2, 0.45, (z0 + z1) / 2); s.walls[2].scale.set(t, 0.9, d);
    s.walls[3].position.set(x1 + t / 2, 0.45, (z0 + z1) / 2); s.walls[3].scale.set(t, 0.9, d);
  }
  function makeBike(col) {
    const gr = new T.Group();
    const dark = W3.mat('#1b1d2e', { rough: 0.3, metal: 0.6 });
    const body = W3.mesh(W3.geo('lc-body', () => new T.BoxGeometry(0.4, 0.3, 1.1)), dark); body.position.y = 0.33; gr.add(body);
    const stripe = new T.Mesh(W3.geo('lc-stripe', () => new T.BoxGeometry(0.44, 0.07, 1.16)), W3.mat(col.main, { emissive: col.main, ei: 1.3 })); stripe.position.y = 0.36; gr.add(stripe);
    const nose = W3.mesh(W3.geo('lc-nose', () => new T.ConeGeometry(0.2, 0.5, 4)), dark); nose.rotation.x = Math.PI / 2; nose.rotation.y = Math.PI / 4; nose.position.set(0, 0.33, 0.78); gr.add(nose);
    const shield = new T.Mesh(W3.geo('lc-shield', () => new T.BoxGeometry(0.34, 0.2, 0.05)), W3.mat(col.light, { emissive: col.main, ei: 0.6, opacity: 0.7 })); shield.position.set(0, 0.55, 0.45); shield.rotation.x = -0.5; gr.add(shield);
    for (const z of [-0.42, 0.48]) {
      const wh = new T.Mesh(W3.geo('lc-wheel', () => new T.TorusGeometry(0.23, 0.07, 8, 20)), W3.mat(col.light, { emissive: col.main, ei: 1.6 }));
      wh.rotation.y = Math.PI / 2; wh.position.set(0, 0.25, z); gr.add(wh);
      const hub = W3.mesh(W3.geo('lc-hub', () => new T.CylinderGeometry(0.17, 0.17, 0.3, 12)), dark); hub.rotation.z = Math.PI / 2; hub.position.set(0, 0.25, z); gr.add(hub);
    }
    const gl = glow(col.main, 2.2, 0.35); gl.position.y = 0.2; gr.add(gl);
    gr.scale.setScalar(1.3);
    return gr;
  }
  function lcFlood(s, x, z, cap) {
    s.gen++; const gen = s.gen; let h = 0, t = 0, n = 0;
    const k0 = z * LCW + x; s.q[t++] = k0; s.vis[k0] = gen;
    while (h < t && n < cap) {
      const k = s.q[h++]; n++;
      const cx = k % LCW, cz = (k / LCW) | 0;
      for (let d = 0; d < 4; d++) {
        const nx = cx + DX[d], nz = cz + DZ[d];
        if (nx < 0 || nz < 0 || nx >= LCW || nz >= LCH) continue;
        const kk = nz * LCW + nx; if (s.grid[kk] || s.vis[kk] === gen) continue;
        s.vis[kk] = gen; s.q[t++] = kk;
      }
    }
    return n;
  }
  const lcBlocked = (s, x, z) => x < 0 || z < 0 || x >= LCW || z >= LCH || s.grid[z * LCW + x] !== 0;
  function lcSeg(g, p) {
    if (p.seg) lcSetSeg(p.seg, p.seg.sx, p.seg.sz, lcX(p.cx), lcZ(p.cz));
    const m = new T.Mesh(W3.geo('lc-unit', () => new T.BoxGeometry(1, 1, 1)), W3.mat(p.color.main, { emissive: p.color.main, ei: 1.0, rough: 0.3 }));
    g.scene.add(m);
    p.seg = { m, sx: lcX(p.cx), sz: lcZ(p.cz) };
    lcSetSeg(p.seg, p.seg.sx, p.seg.sz, p.seg.sx, p.seg.sz);
    p.segs.push(p.seg);
  }
  function lcSetSeg(seg, x0, z0, x1, z1) {
    const th = 0.13, H = 0.75;
    seg.m.position.set((x0 + x1) / 2, H / 2, (z0 + z1) / 2);
    if (Math.abs(x1 - x0) >= Math.abs(z1 - z0)) seg.m.scale.set(Math.abs(x1 - x0) + th, H, th); else seg.m.scale.set(th, H, Math.abs(z1 - z0) + th);
  }
  function lcCrash(g, p) {
    if (p.out) return;
    g.eliminate(p);
    p.derez = 0; p.bike.visible = false; p.light.intensity = 0;
    g.burst(p.x, 0.5, p.z, [p.color.main, p.color.light, '#ffffff'], 46, { speed: 9, life: 1, size: 0.15, gravity: 6 });
    g.sfx('zap');
  }
  MM.register({
    id: 'light-cycles', botRaw: true, name: 'Light Cycles', emoji: '🏍️', hue: 190, music: 'epic', three: true,
    tag: 'Box them in with light!',
    desc: 'Ride a neon light bike that leaves a glowing wall behind it. Turn to cut the others off. Hit any wall or trail and you are derezzed!',
    controls: 'Stick/arrows = turn (no U-turns) · Action = TURBO',
    goal: 'Last rider standing wins!',
    duration: 45, rankBy: 'survival',
    maps: [
      lcMap('Neon Grid', 'night', {
        bg: '#0a0e2c', line: '#36e2ff', wall: '#36e2ff', outer: 'neon', outerTint: '#6a6a9a',
        decor(g, w) {
          nightLift(w, 0.7, 0.45);
          for (let i = 0; i < 46; i++) {
            const a = U.rand(0, TAU), r = U.rand(22, 46);
            const x = Math.cos(a) * r, z = Math.sin(a) * r * 0.8 - 12;
            if (z > 6) continue;
            const h = U.rand(3, 14), wd = U.rand(1.8, 3.5);
            const b = W3.mesh(W3.geo('lc-unit', () => new T.BoxGeometry(1, 1, 1)), W3.mat(U.choice(['#161838', '#1c1f45', '#121430'])), false);
            b.scale.set(wd, h, wd); b.position.set(x, h / 2, z); w.scene.add(b);
            const c = U.choice(['#36e2ff', '#ff4fd8', '#7c5cff']);
            const cap = new T.Mesh(W3.geo('lc-unit', () => new T.BoxGeometry(1, 1, 1)), W3.mat(c, { emissive: c, ei: 1.4 }));
            cap.scale.set(wd + 0.1, 0.15, wd + 0.1); cap.position.set(x, h, z); w.scene.add(cap);
          }
        },
      }),
      lcMap('Sunset Highway', 'sunset', {
        bg: '#1d1726', line: '#ff9f43', wall: '#ff7b39', outer: 'sand', blocks: true,
        decor(g, w) {
          for (let i = 0; i < 9; i++) {
            const m = W3.mesh(W3.geo('lc-mesa', () => new T.CylinderGeometry(1, 1.25, 1, 7)), W3.mat(U.choice(['#b5654a', '#a0533f', '#c27a52'])), false);
            const sc = U.rand(4, 9); m.scale.set(sc, U.rand(3, 8), sc * 0.8);
            m.position.set(U.rand(-60, 60), m.scale.y / 2, U.rand(-70, -35)); w.scene.add(m);
          }
          w.scatter(() => g.props.cactus(), 16, 17, 30);
          w.scatter(() => g.props.rock({ color: '#b98a6a', scale: U.rand(1, 2.2) }), 14, 16, 28);
          w.clouds(5, 14);
        },
      }),
      lcMap('Space Station', 'space', {
        bg: '#150a2e', line: '#c77dff', wall: '#ff4fd8', outer: 'metal', outerTint: '#55506e', shrink: true,
        decor(g, w) {
          const pl = new T.Mesh(new T.SphereGeometry(12, 32, 24), W3.mat('#4cc9f0', { flat: false, emissive: '#14507a', ei: 0.6 })); pl.position.set(34, 16, -80); w.scene.add(pl);
          const ring = new T.Mesh(new T.TorusGeometry(19, 1.2, 4, 64), W3.mat('#c9b8ff', { emissive: '#5a3a9a', ei: 0.6 })); ring.position.copy(pl.position); ring.rotation.x = 1.25; ring.rotation.y = 0.3; w.scene.add(ring);
          const rocks = [];
          for (let i = 0; i < 14; i++) { const r = g.props.rock({ color: '#8a85a8', scale: U.rand(1.2, 3) }); const a = U.rand(Math.PI * 1.1, Math.PI * 1.9), d = U.rand(26, 40); r.position.set(Math.cos(a) * d, U.rand(3, 9), Math.sin(a) * d * 0.6 - 10); w.scene.add(r); rocks.push(r); }
          w.onUpdate((dt) => rocks.forEach((r, i) => { r.rotation.x += dt * 0.3; r.rotation.y += dt * (0.2 + i * 0.02); }));
        },
      }),
    ],
    init(g) {
      const s = g.state;
      s.grid = new Uint8Array(LCW * LCH); s.vis = new Uint32Array(LCW * LCH); s.q = new Int32Array(LCW * LCH); s.gen = 1;
      s.ringN = 0; s.nextShrink = 20; s.sp = 8.5;
      for (const b of s.blocks) for (let x = b.cx; x < b.cx + b.w; x++) for (let z = b.cz; z < b.cz + b.h; z++) s.grid[z * LCW + x] = 255;
      const A = [5, 5, 0], B = [LCW - 6, LCH - 6, 2], C = [LCW - 6, 5, 1], D = [5, LCH - 6, 3];
      const starts = Math.random() < 0.5 ? [A, B, C, D] : [C, D, A, B];
      g.players.forEach((p, k) => {
        const [cx, cz, d] = starts[k];
        Object.assign(p, { cx, cz, dir: d, want: d, prog: 0, cellN: 0, botN: -1, botDir: d, turboT: 0, turboCd: 1, segs: [], seg: null, derez: -1, ring: false, scale: 0.85, y: 0.5, vx: 0, vz: 0 });
        s.grid[cz * LCW + cx] = k + 1;
        p.bike = makeBike(p.color); g.scene.add(p.bike);
        p.light = g.w.point(p.color.main, 1.3, 6, 0, 1, 0);
        lcSeg(g, p);
        p.x = lcX(cx); p.z = lcZ(cz); p.face = Math.atan2(DX[d], DZ[d]);
      });
    },
    update(g, dt) {
      const s = g.state;
      s.sp = 8.5 + Math.min(5, g.t * 0.14);
      // closing walls (Space Station)
      if (s.opts.shrink && s.ringN < 7) {
        const warn = s.nextShrink - g.t;
        s.wallMat.emissiveIntensity = warn < 1.6 ? 0.6 + Math.abs(Math.sin(g.t * 12)) * 1.4 : 1.1;
        if (warn < 1.6 && Math.floor(warn * 4) !== s.lastWarn) { s.lastWarn = Math.floor(warn * 4); if (s.lastWarn % 2 === 0) g.sfx('tick'); }
        if (g.t >= s.nextShrink) {
          s.ringN++; s.nextShrink += 3;
          for (let x = 0; x < LCW; x++) for (let z = 0; z < LCH; z++) if (Math.min(x, z, LCW - 1 - x, LCH - 1 - z) < s.ringN && !s.grid[z * LCW + x]) s.grid[z * LCW + x] = 254;
          lcWalls(s, s.ringN); g.sfx('zap'); g.shake(4);
          for (const p of g.players) if (!p.out && Math.min(p.cx, p.cz, LCW - 1 - p.cx, LCH - 1 - p.cz) < s.ringN) lcCrash(g, p);
        }
      }
      for (const p of g.players) {
        if (p.out) {
          if (p.derez >= 0) {
            p.derez += dt;
            const k = Math.max(0.01, 1 - p.derez / 0.7);
            for (const sg of p.segs) { sg.m.scale.y = 0.75 * k; sg.m.position.y = 0.375 * k; }
            if (p.derez > 0.7) {
              for (const sg of p.segs) g.remove(sg.m);
              p.segs = []; p.derez = -1;
              for (let i = 0; i < s.grid.length; i++) if (s.grid[i] === p.i + 1) s.grid[i] = 0;
            }
          }
          continue;
        }
        // stick -> wanted direction (grid turns, no U-turns)
        const ix = p.in.x, iz = p.in.y; let d = -1;
        if (Math.abs(ix) > 0.5 && Math.abs(ix) >= Math.abs(iz)) d = ix > 0 ? 0 : 2;
        else if (Math.abs(iz) > 0.5) d = iz > 0 ? 1 : 3;
        if (d >= 0 && d !== (p.dir + 2) % 4) p.want = d;
        if (p.want !== p.dir && p.prog < 0.5) { p.dir = p.want; p.prog = 0; lcSeg(g, p); g.sfx('tick'); }
        p.turboT -= dt; p.turboCd -= dt;
        if (p.in.ap && p.turboCd <= 0) { p.turboT = 0.8; p.turboCd = 3.2; g.sfx('whoosh'); g.burst(p.x, 0.4, p.z, [p.color.light, '#ffffff'], 14, { speed: 4, life: 0.4, size: 0.1, gravity: 0 }); }
        p.prog += s.sp * (p.turboT > 0 ? 1.7 : 1) * dt;
        while (p.prog >= 1 && !p.out) {
          p.prog -= 1;
          const nx = p.cx + DX[p.dir], nz = p.cz + DZ[p.dir];
          if (lcBlocked(s, nx, nz)) { p.prog = 0; lcCrash(g, p); break; }
          p.cx = nx; p.cz = nz; s.grid[nz * LCW + nx] = p.i + 1; p.cellN++;
          if (p.want !== p.dir) { p.dir = p.want; lcSeg(g, p); }
        }
        if (p.out) continue;
        p.x = lcX(p.cx) + DX[p.dir] * p.prog * LCC; p.z = lcZ(p.cz) + DZ[p.dir] * p.prog * LCC;
        p.vx = 0; p.vz = 0; p.y = 0.5;
        p.face = Math.atan2(DX[p.dir], DZ[p.dir]);
        p.mood = p.turboT > 0 ? 'angry' : 'grin';
        const L = Math.max(0, (p.x - p.seg.sx) * DX[p.dir] + (p.z - p.seg.sz) * DZ[p.dir] - 0.45);
        lcSetSeg(p.seg, p.seg.sx, p.seg.sz, p.seg.sx + DX[p.dir] * L, p.seg.sz + DZ[p.dir] * L);
        p.bike.position.set(p.x + DX[p.dir] * 0.12, 0, p.z + DZ[p.dir] * 0.12); p.bike.rotation.y = p.face;
        p.light.position.set(p.x, 1, p.z);
        p.score = Math.floor(g.t);
        if (p.turboT > 0 && Math.random() < dt * 30) g.burst(p.x - DX[p.dir] * 0.6, 0.3, p.z - DZ[p.dir] * 0.6, [p.color.light, '#ffffff'], 1, { speed: 1, life: 0.35, size: 0.1, gravity: 0 });
      }
    },
    bot(g, p) {
      const s = g.state;
      if (p.botN === p.cellN) return { x: DX[p.botDir], y: DZ[p.botDir], a: false };
      p.botN = p.cellN;
      const opts = [p.dir, (p.dir + 1) % 4, (p.dir + 3) % 4];
      const careless = Math.random() < (1 - g.botSkill) * 0.06;
      const cap = Math.round(U.lerp(40, 360, g.botSkill));
      let best = p.dir, bv = -1e9, bestRun = 0;
      for (const d of opts) {
        const nx = p.cx + DX[d], nz = p.cz + DZ[d];
        if (lcBlocked(s, nx, nz)) continue;
        let run = 0; for (let k = 1; k < 20; k++) { if (lcBlocked(s, p.cx + DX[d] * k, p.cz + DZ[d] * k)) break; run++; }
        let headRisk = 0;
        for (const q of g.players) if (q !== p && !q.out && Math.abs(q.cx + DX[q.dir] - nx) + Math.abs(q.cz + DZ[q.dir] - nz) <= 1) headRisk = 300 * g.botSkill;
        const room = careless ? 40 : lcFlood(s, nx, nz, cap);
        const v = room * 3 + run * 2 + (d === p.dir ? 6 : 0) - headRisk + U.rand(0, 30) * (1 - g.botSkill) + U.rand(0, 8);
        if (v > bv) { bv = v; best = d; bestRun = run; }
      }
      p.botDir = best;
      const a = p.turboCd <= 0 && bestRun > 12 && Math.random() < 0.05 * g.botSkill;
      return { x: DX[best], y: DZ[best], a };
    },
    hudText(g, p) { return p.out ? 'DEREZZED' : p.turboCd <= 0 ? 'TURBO READY' : 'RIDING'; },
  });

  // ===================================================================== BOWLING BLAST
  // Free-roam bowling: run along the foul line, hold to wind up and aim, release to roll. Racks of pins appear all over the field.
  const BW = 12.5, BBACK = -11, FOUL = 1.4;
  function makePin(heavyGlow) {
    const g = new T.Group();
    const pts = [[0, 0], [0.1, 0], [0.155, 0.1], [0.175, 0.26], [0.14, 0.46], [0.075, 0.6], [0.08, 0.7], [0.1, 0.8], [0.075, 0.9], [0, 0.94]].map(([x, y]) => new T.Vector2(x, y));
    const body = W3.mesh(W3.geo('bb-pin', () => new T.LatheGeometry(pts, 12)), W3.mat('#f7f4ee', heavyGlow ? { rough: 0.3, emissive: '#c8f6ff', ei: 0.5, flat: false } : { rough: 0.25, flat: false }));
    g.add(body);
    for (const y of [0.62, 0.69]) { const st = new T.Mesh(W3.geo('bb-stripe', () => new T.CylinderGeometry(0.081, 0.081, 0.03, 12)), W3.mat('#e63946', heavyGlow ? { emissive: '#ff2a6d', ei: 1 } : {})); st.position.y = y; g.add(st); }
    return g;
  }
  function makeBall(col) {
    const g = new T.Group();
    const b = W3.mesh(W3.geo('bb-ball', () => new T.SphereGeometry(0.36, 22, 16)), W3.mat(col.dark, { rough: 0.12, metal: 0.35, flat: false, emissive: col.main, ei: 0.25 }));
    g.add(b);
    for (const [x, y] of [[-0.09, 0.12], [0.09, 0.12], [0, -0.04]]) { const h = new T.Mesh(W3.geo('bb-hole', () => new T.CircleGeometry(0.05, 10)), W3.mat('#15122a')); h.position.set(x, y, 0.355); g.add(h); }
    return g;
  }
  function makeArrow(col) {
    const g = new T.Group();
    const m = basic(col.main, 0.75);
    const shaft = new T.Mesh(W3.geo('bb-shaft', () => { const ge = new T.PlaneGeometry(0.22, 1); ge.translate(0, 0.5, 0); return ge; }), m); shaft.rotation.x = -Math.PI / 2; shaft.name = 'shaft'; g.add(shaft);
    const head = new T.Mesh(W3.geo('bb-head', () => { const sh = new T.Shape(); sh.moveTo(-0.35, 0); sh.lineTo(0.35, 0); sh.lineTo(0, 0.5); sh.lineTo(-0.35, 0); return new T.ShapeGeometry(sh); }), m); head.rotation.x = -Math.PI / 2; head.name = 'head'; g.add(head);
    g.position.y = 0.05; g.visible = false;
    return g;
  }
  function bowlMap(name, sky, o) {
    return {
      name,
      build(g, w) {
        w.setSky(sky);
        const s = g.state; s.o = o;
        w.ground(o.outer, 240, { tile: 4 });
        // lanes field (pins) and the approach (players)
        const fieldTex = o.fieldTex ? o.fieldTex() : W3.surfaceTexture(o.field, 1);
        fieldTex.repeat.set(6, 3);
        const field = new T.Mesh(new T.PlaneGeometry(BW * 2, FOUL - BBACK), new T.MeshStandardMaterial({ map: fieldTex, roughness: o.field === 'ice' ? 0.15 : 0.45, metalness: 0.05, emissive: o.fieldGlow ? '#ffffff' : '#000000', emissiveMap: o.fieldGlow ? fieldTex : null, emissiveIntensity: o.fieldGlow || 0 }));
        if (o.fieldTint) field.material.color.set(o.fieldTint); field.rotation.x = -Math.PI / 2; field.position.set(0, 0.01, (FOUL + BBACK) / 2); field.receiveShadow = true; w.scene.add(field);
        const appr = new T.Mesh(new T.PlaneGeometry(BW * 2, 7.5), new T.MeshStandardMaterial({ map: W3.surfaceTexture(o.approach, 4), roughness: 0.8 }));
        if (o.apprTint) appr.material.color.set(o.apprTint); appr.rotation.x = -Math.PI / 2; appr.position.set(0, 0.012, FOUL + 3.75); appr.receiveShadow = true; w.scene.add(appr);
        const line = new T.Mesh(new T.PlaneGeometry(BW * 2, 0.16), basic(o.lineColor || '#ff3b6b')); line.rotation.x = -Math.PI / 2; line.position.set(0, 0.02, FOUL); w.scene.add(line);
        // arrows on the lane like a real alley
        for (let i = -4; i <= 4; i++) { const ar = new T.Mesh(W3.geo('bb-dart', () => { const sh = new T.Shape(); sh.moveTo(-0.18, 0); sh.lineTo(0.18, 0); sh.lineTo(0, 0.5); return new T.ShapeGeometry(sh); }), basic(o.lineColor || '#ff3b6b', 0.6)); ar.rotation.x = -Math.PI / 2; ar.position.set(i * 2.6, 0.02, FOUL - 1.6 - Math.abs(i) * 0.25); w.scene.add(ar); }
        // side rails + back pit
        const railM = W3.mat(o.rail || '#3a3550', { rough: 0.4, metal: 0.3 });
        for (const sx of [-1, 1]) { const r = W3.mesh(W3.geo('bb-rail', () => new T.BoxGeometry(0.5, 0.6, 1)), railM); r.scale.z = 9.5 - BBACK; r.position.set(sx * (BW + 0.25), 0.3, (9.5 + BBACK) / 2); w.scene.add(r); }
        const back = W3.mesh(new T.BoxGeometry(BW * 2 + 1, 2.2, 0.5), W3.mat(o.backColor || '#2a2440')); back.position.set(0, 1.1, BBACK - 0.6); w.scene.add(back);
        const sign = new T.Mesh(new T.BoxGeometry(BW * 2 + 1, 0.25, 0.55), W3.mat(o.lineColor || '#ff3b6b', { emissive: o.lineColor || '#ff3b6b', ei: 1.2 })); sign.position.set(0, 2.3, BBACK - 0.6); w.scene.add(sign);
        o.decor(g, w);
        fixedCam(w, [0, 16.5, 15.5], [0, 0, -0.8]);
      },
    };
  }
  function bbPlaceRack(g, rack) {
    const s = g.state;
    if (rack.cx === undefined) { rack.cx = U.rand(-9, 9); rack.cz = U.rand(-8.6, -2.6); }
    for (let tries = 0; tries < 40; tries++) {
      const cx = U.rand(-9, 9), cz = U.rand(-8.6, -2.6);
      if (s.racks.every((r) => r === rack || Math.hypot(r.cx - cx, r.cz - cz) > 5)) { rack.cx = cx; rack.cz = cz; break; }
    }
    rack.ph = U.rand(0, TAU);
    rack.standing = 10; rack.since = 0; rack.wait = -1; rack.owner = null; rack.mixed = false; rack.pins = [];
    for (let r = 0; r < 4; r++) for (let k = 0; k <= r; k++) {
      const pin = bbGetPin(g);
      pin.ox = (k - r / 2) * 0.6; pin.oz = -r * 0.52 + 0.8; pin.rack = rack;
      pin.state = 'drop'; pin.y = 5 + r * 0.6 + U.rand(0, 0.6); pin.vy = 0; pin.t = 0; pin.vx = pin.vz = 0;
      pin.obj.quaternion.set(0, 0, 0, 1); pin.obj.visible = true; pin.obj.scale.setScalar(1);
      rack.pins.push(pin);
    }
    bbRackX(g, rack);
  }
  function bbRackX(g, rack) { rack.x = rack.cx + (g.state.o.drift ? Math.sin(g.t * 0.7 + rack.ph) * 2.2 : 0); rack.z = rack.cz; }
  function bbGetPin(g) {
    const s = g.state;
    let pin = s.pins.find((q) => q.state === 'gone');
    if (!pin) { pin = { obj: makePin(s.o.glowPins), axis: new T.Vector3(1, 0, 0), x: 0, y: 0, z: 0 }; g.scene.add(pin.obj); s.pins.push(pin); }
    return pin;
  }
  function bbKnock(g, pin, owner, nx, nz, sp) {
    const s = g.state;
    pin.state = 'fall'; pin.t = 0; pin.owner = owner;
    const n = U.norm(nx + U.rand(-0.35, 0.35), nz + U.rand(-0.35, 0.35));
    const v = Math.max(2.5, sp * U.rand(0.45, 0.75));
    pin.vx = n.x * v; pin.vz = n.y * v; pin.vy = s.o.drift ? U.rand(4, 8) : U.rand(0.6, 2.4);
    pin.axis.set(n.y, 0, -n.x).normalize(); pin.spin = U.rand(4, 9);
    g.sfx(Math.random() < 0.5 ? 'hit' : 'tick');
    g.burst(pin.x, 0.5, pin.z, ['#ffffff', '#ffe27a'], 5, { speed: 3, life: 0.35, size: 0.08, gravity: 6 });
    const rk = pin.rack;
    if (rk && owner) {
      rk.standing--; rk.since = 0;
      if (!rk.owner) rk.owner = owner; else if (rk.owner !== owner) rk.mixed = true;
      g.addScore(owner, 1, { fx: false }); owner.tally = (owner.tally || 0) + 1;
      if (rk.standing === 0) {
        rk.wait = 1.0;
        if (!rk.mixed) {
          g.addScore(owner, 5, { fx: false });
          g.pop(rk.x, 2.6, rk.z, 'STRIKE! +5', owner.color.light, 46); g.confetti(rk.x, 1.5, rk.z, 60); g.sfx('fanfare'); g.shake(8);
        } else { g.pop(rk.x, 2.2, rk.z, 'CLEARED!', '#ffffff', 34); g.sfx('good'); }
      }
    }
    pin.rack = null;
  }
  MM.register({
    id: 'bowling-blast', name: 'Bowling Blast', emoji: '🎳', hue: 280, music: 'funky', three: true,
    tag: 'Strike! Strike! Strike!',
    desc: 'Racks of pins pop up all over the alley. Run along the line, hold Action to wind up and aim, then let go to roll. Knock a whole rack down by yourself for a STRIKE bonus!',
    controls: 'Move · Hold ACTION = aim (stick) · Release = ROLL',
    goal: 'Knock down the most pins!',
    duration: 40, rankBy: 'score',
    maps: [
      bowlMap('Cosmic Lanes', 'night', {
        field: 'wood', fieldTex: () => gridTexture('#1a1040', '#ff4fd8', 2), fieldGlow: 0.35, approach: 'carpet', outer: 'neon', glowPins: true, lineColor: '#36e2ff', rail: '#2a2050', backColor: '#1a1238',
        decor(g, w) {
          nightLift(w, 0.85, 0.6);
          for (const sx of [-1, 1]) { const b = g.props.bleachers(14, 3); b.position.set(sx * 15.5, 0, -3); b.rotation.y = -sx * Math.PI / 2; w.scene.add(b); }
          for (let i = 0; i < 8; i++) { const c = U.choice(['#36e2ff', '#ff4fd8', '#ffe27a']); const st = g.props.star(c); st.scale.setScalar(1.6); st.position.set(-14 + i * 4, 6 + Math.sin(i) * 0.8, -13); w.scene.add(st); w.onUpdate((dt) => { st.rotation.y += dt * 1.2; }); }
          w.point('#ff4fd8', 1.2, 26, 0, 6, -6);
        },
      }),
      bowlMap('Frozen Lake', 'snow', {
        field: 'ice', fieldTint: '#8fc8ee', approach: 'wood', apprTint: '#d8c0a0', outer: 'snow', ice: 0.6, slide: true, lineColor: '#3fa7ff', rail: '#9fc4dc', backColor: '#cfe6f5',
        decor(g, w) {
          w.scatter(() => g.props.pine({ snow: Math.random() < 0.6, scale: U.rand(1.3, 2.2) }), 30, 17, 36);
          w.scatter(() => g.props.rock({ color: '#e8f2fb', scale: U.rand(1, 2.4) }), 10, 15, 26);
          w.onUpdate((dt) => { if (Math.random() < dt * 30) w.fx.burst(U.rand(-25, 25), 12, U.rand(-22, 10), '#ffffff', 1, { speed: 0.3, life: 5, size: 0.08, gravity: 0.6, drag: 0.2, up: 0 }); });
        },
      }),
      bowlMap('Moon Bowl', 'space', {
        field: 'metal', fieldTex: () => gridTexture('#241a4a', '#9fe6ff', 2), fieldGlow: 0.2, approach: 'space', outer: 'space', drift: true, glowPins: true, lineColor: '#ffcf33', rail: '#4a3f7a', backColor: '#2c2258',
        decor(g, w) {
          g.gravity = 20;
          const pl = new T.Mesh(new T.SphereGeometry(14, 32, 24), W3.mat('#7b6cff', { flat: false, emissive: '#2a1a7a', ei: 0.5 })); pl.position.set(-32, 20, -90); w.scene.add(pl);
          w.scatter(() => g.props.rock({ color: '#8a85a8', scale: U.rand(2, 4) }), 18, 17, 34);
        },
      }),
    ],
    init(g) {
      const s = g.state; s.pins = []; s.racks = [];
      g.spawnLine(5, -7, 7);
      for (const p of g.players) {
        p.ball = makeBall(p.color); g.scene.add(p.ball);
        p.arrow = makeArrow(p.color); g.scene.add(p.arrow);
        Object.assign(p, { ballOut: false, ballCd: 0, charge: 0, charging: false, aim: Math.PI, tally: 0, botWalk: 0, botOff: U.rand(-1.5, 1.5) });
        p.obj.userData.face = Math.PI;
        p.bv = { x: 0, z: 0, t: 0, x0: 0 };
      }
      const nr = g.players.length >= 3 ? 3 : 2;
      for (let i = 0; i < nr; i++) { const rk = {}; s.racks.push(rk); bbPlaceRack(g, rk); for (const pin of rk.pins) { pin.state = 'stand'; pin.y = 0; pin.x = rk.x + pin.ox; pin.z = rk.z + pin.oz; pin.obj.position.set(pin.x, 0, pin.z); } }
    },
    update(g, dt) {
      const s = g.state, o = s.o;
      for (const p of g.players) {
        g.tickTimers(p, dt);
        p.ballCd -= dt;
        const ready = !p.ballOut && p.ballCd <= 0;
        if (ready && p.in.a && p.stun <= 0) {
          if (!p.charging) { p.charging = true; p.charge = 0; p.aim = p.obj.userData.face; g.sfx('blip'); }
          p.charge = Math.min(1, p.charge + dt * 1.4);
          if (Math.hypot(p.in.x, p.in.y) > 0.3) { const ta = Math.atan2(p.in.x, p.in.y); p.aim += U.clamp(angDiff(ta, p.aim), -dt * 5, dt * 5); }
          // can't bowl backwards into the crowd
          if (Math.cos(p.aim) > 0.2) p.aim = p.aim > 0 ? Math.acos(0.2) : -Math.acos(0.2);
          p.face = p.aim;
          p.vx *= Math.exp(-10 * dt); p.vz *= Math.exp(-10 * dt); p.x += p.vx * dt; p.z += p.vz * dt;
          p.mood = 'angry';
        } else {
          if (p.charging && p.stun <= 0) {
            // ROLL!
            const sp = 8 + 14 * p.charge, dx = Math.sin(p.aim), dz = Math.cos(p.aim);
            p.ballOut = true; p.tally = 0;
            p.bv = { x: p.x + dx * 0.7, z: p.z + dz * 0.7, vx: dx * sp, vz: dz * sp, t: 0 };
            p.squash = 0.3; g.sfx('whoosh');
            g.burst(p.bv.x, 0.2, p.bv.z, [p.color.light, '#ffffff'], 10, { speed: 3, life: 0.4, size: 0.1 });
          }
          p.charging = false; p.face = undefined;
          g.move(p, dt, { speed: 7, ice: o.ice || 0 });
          p.mood = p.stun > 0 ? 'dizzy' : 'happy';
        }
        g.physics(p, dt);
        g.bound(p, { x0: -BW + 0.6, x1: BW - 0.6, z0: FOUL + 0.5, z1: 8.6 }, 0.2);
        // aim arrow
        p.arrow.visible = p.charging;
        if (p.charging) {
          p.arrow.position.set(p.x + Math.sin(p.aim) * 0.6, 0.05, p.z + Math.cos(p.aim) * 0.6);
          p.arrow.rotation.y = p.aim + Math.PI;
          const len = 1 + p.charge * 3.2;
          const sh = p.arrow.children[0], hd = p.arrow.children[1];
          sh.scale.y = len; hd.position.z = -len;
        }
        // the ball: in hand, rolling, or coming back
        const b = p.ball;
        if (p.ballOut) {
          const v = p.bv; v.t += dt;
          v.x += v.vx * dt; v.z += v.vz * dt;
          const fr = Math.exp(-(o.slide ? 0.08 : 0.3) * dt); v.vx *= fr; v.vz *= fr;
          if (Math.abs(v.x) > BW - 0.36) { v.x = Math.sign(v.x) * (BW - 0.36); v.vx = -v.vx * 0.6; g.sfx('tick'); }
          const sp = Math.hypot(v.vx, v.vz);
          b.position.set(v.x, 0.36, v.z);
          if (sp > 0.01) { const ax = new T.Vector3(v.vz, 0, -v.vx).normalize(); b.rotateOnWorldAxis(ax, sp * dt / 0.36); }
          // pins
          for (const pin of s.pins) {
            if (pin.state !== 'stand' && pin.state !== 'fall') continue;
            const dx = pin.x - v.x, dz = pin.z - v.z, d = Math.hypot(dx, dz);
            if (d < 0.53) {
              if (pin.state === 'stand') { bbKnock(g, pin, p, dx / d + v.vx / (sp + 1e-6), dz / d + v.vz / (sp + 1e-6), sp); v.vx *= 0.86; v.vz *= 0.86; const dv = U.rand(-1, 1) * 0.12; const c = Math.cos(dv), sn = Math.sin(dv); const nvx = v.vx * c - v.vz * sn; v.vz = v.vx * sn + v.vz * c; v.vx = nvx; }
            }
          }
          // bonk people who wander into a rolling ball
          for (const q of g.players) {
            if (q === p || q.stun > 0) continue;
            if (Math.hypot(q.x - v.x, q.z - v.z) < 0.85 && sp > 3) { q.stun = 0.8; g.knock(q, q.x - v.x, q.z - v.z, 9); g.sfx('hit'); g.shake(4); g.pop(q.x, 2, q.z, 'BONK!', '#ff8fa3', 30); v.vx *= 0.5; v.vz *= 0.5; }
          }
          if (v.z < BBACK || v.z > 9.5 || v.t > 4.5 || sp < 0.7) {
            p.ballOut = false; p.ballCd = 0.6;
            g.burst(v.x, 0.4, v.z, [p.color.main, p.color.light], 10, { speed: 3, life: 0.4, size: 0.12 });
            if (p.tally > 0) g.pop(Math.max(-10, Math.min(10, v.x)), 1.6, Math.max(BBACK + 1, v.z), '+' + p.tally, p.color.light, p.tally >= 5 ? 40 : 30);
            p.tally = 0;
          }
          b.visible = true;
        } else {
          b.visible = p.ballCd <= 0;
          const f = p.charging ? p.aim : p.obj.userData.face;
          const sc = p.scale ?? 1;
          b.position.set(p.x + Math.sin(f) * 0.55 * sc, (p.y || 0) + 0.62 - (p.charging ? p.charge * 0.25 : 0), p.z + Math.cos(f) * 0.55 * sc);
        }
      }
      g.collide(0.5, 0.2);
      // pins
      const grav = o.drift ? 6 : 18;
      for (const pin of s.pins) {
        if (pin.state === 'gone') continue;
        pin.t += dt;
        if (pin.state === 'drop' || pin.state === 'stand') {
          const rk = pin.rack;
          if (rk) { pin.x = rk.x + pin.ox; pin.z = rk.z + pin.oz; }
          if (pin.state === 'drop') { pin.vy -= 30 * dt; pin.y += pin.vy * dt; if (pin.y <= 0) { pin.y = 0; pin.state = 'stand'; g.burst(pin.x, 0.05, pin.z, '#ffffff', 2, { speed: 1.5, life: 0.3, size: 0.08 }); } }
          pin.obj.position.set(pin.x, pin.y, pin.z);
        } else if (pin.state === 'fall') {
          pin.x += pin.vx * dt; pin.z += pin.vz * dt;
          pin.vy -= grav * dt; pin.y += pin.vy * dt;
          if (pin.y < 0) { pin.y = 0; pin.vy = Math.abs(pin.vy) > 2 ? -pin.vy * 0.3 : 0; }
          const fr = Math.exp(-(o.slide ? 0.8 : 2.2) * dt); pin.vx *= fr; pin.vz *= fr;
          if (Math.abs(pin.x) > BW - 0.2) { pin.x = Math.sign(pin.x) * (BW - 0.2); pin.vx = -pin.vx * 0.5; }
          const sp = Math.hypot(pin.vx, pin.vz);
          if (sp > 2.6 && pin.t < 0.5) {
            for (const q of s.pins) {
              if (q.state !== 'stand') continue;
              const dx = q.x - pin.x, dz = q.z - pin.z, d = Math.hypot(dx, dz);
              if (d < 0.36) { bbKnock(g, q, pin.owner, dx / d + pin.vx / sp, dz / d + pin.vz / sp, sp * 0.9); pin.vx *= 0.55; pin.vz *= 0.55; }
            }
          }
          const ang = Math.min(Math.PI / 2, pin.t * 9) + (pin.y > 0.2 ? pin.t * pin.spin : 0);
          pin.obj.quaternion.setFromAxisAngle(pin.axis, ang);
          pin.obj.position.set(pin.x, pin.y + 0.15, pin.z);
          if (pin.t > 1.4) { const k = Math.max(0.001, 1 - (pin.t - 1.4) / 0.4); pin.obj.scale.setScalar(k); }
          if (pin.t > 1.8 || pin.z < BBACK - 0.5) { pin.state = 'gone'; pin.obj.visible = false; }
        } else if (pin.state === 'sweep') {
          const k = Math.max(0.001, 1 - pin.t / 0.35); pin.obj.scale.setScalar(k); pin.obj.position.y = pin.t * 3;
          if (pin.t > 0.35) { pin.state = 'gone'; pin.obj.visible = false; }
        }
      }
      // racks: respawn when cleared, sweep leftovers when nobody hits them for a while
      for (const rk of s.racks) {
        bbRackX(g, rk);
        rk.since += dt;
        if (rk.wait >= 0) { rk.wait -= dt; if (rk.wait < 0) bbPlaceRack(g, rk); continue; }
        if (rk.standing <= 4 && rk.since > 3.5) {
          for (const pin of rk.pins) if (pin.rack === rk && pin.state === 'stand') { pin.state = 'sweep'; pin.t = 0; pin.rack = null; g.burst(pin.x, 0.5, pin.z, '#ffffff', 4, { speed: 2, life: 0.4, size: 0.1 }); }
          rk.standing = 0; rk.wait = 0.6; g.sfx('pop');
        }
      }
    },
    bot(g, p, dt) {
      const s = g.state;
      if (p.ballOut || p.ballCd > 0) {
        // walk somewhere useful while waiting
        if (!p.botSpot) p.botSpot = { x: U.rand(-9, 9), z: FOUL + 1.2 };
        return g.steer(p, p.botSpot.x, p.botSpot.z, 0.5);
      }
      p.botSpot = null;
      if (!p.botRack || p.botRack.standing <= 0 || p.botRack.wait >= 0) {
        let best = null, bv = -1e9;
        for (const rk of s.racks) { if (rk.wait >= 0 || rk.standing <= 0) continue; const v = rk.standing * 3 - Math.abs(rk.x - p.x) * 0.5 + U.rand(0, 4) + (rk.owner && rk.owner !== p ? -3 * g.botSkill : 0); if (v > bv) { bv = v; best = rk; } }
        p.botRack = best; p.botWalk = 0; p.botNoise = U.rand(-1, 1) * (1 - g.botSkill) * 1.5; p.botPow = U.lerp(0.55, 0.95, g.botSkill) * U.rand(0.85, 1.1);
        p.botOff = U.rand(-2, 2);
      }
      const rk = p.botRack; if (!rk) return { x: 0, y: 0 };
      // aim at the standing pins' middle, a little lead for drifting racks
      let tx = 0, tz = 0, n = 0;
      for (const pin of rk.pins) if (pin.rack === rk && (pin.state === 'stand' || pin.state === 'drop')) { tx += pin.x; tz += pin.z; n++; }
      if (!n) return { x: 0, y: 0 };
      tx /= n; tz /= n;
      if (s.o.drift) { const tt = Math.hypot(tx - p.x, tz - p.z) / 16; tx += Math.cos(g.t * 0.7 + rk.ph) * 0.7 * 2.2 * tt * g.botSkill; }
      tx += p.botNoise;
      if (!p.charging) {
        const sx = U.clamp(tx + p.botOff, -BW + 1, BW - 1), sz = FOUL + 1.1;
        p.botWalk += dt;
        if (Math.hypot(p.x - sx, p.z - sz) > 0.7 && p.botWalk < 2.2) return g.steer(p, sx, sz, 0.6);
        const a0 = Math.atan2(tx - p.x, tz - p.z);
        return { x: Math.sin(a0) * 0.5, y: Math.cos(a0) * 0.5, a: true };
      }
      const want = Math.atan2(tx - p.x, tz - p.z);
      const aimed = Math.abs(angDiff(want, p.aim)) < U.lerp(0.09, 0.03, g.botSkill);
      const release = p.charge >= Math.min(1, p.botPow) && aimed;
      return { x: Math.sin(want) * 0.6, y: Math.cos(want) * 0.6, a: !release };
    },
    hudText(g, p) { return Math.round(p.score) + ' pins'; },
  });

  // ===================================================================== CHOMP CHAMPS
  // Free-roam gobbling: run into tasty food to eat it and grow. Rotten food rolls around: don't eat it!
  const FOODS = [
    { k: 'apple', pts: 1, w: 26 }, { k: 'orange', pts: 1, w: 18 }, { k: 'banana', pts: 1, w: 16 },
    { k: 'grapes', pts: 2, w: 12 }, { k: 'melon', pts: 3, w: 7 }, { k: 'cake', pts: 5, w: 3 }, { k: 'rotten', pts: -3, w: 15 },
  ];
  function makeFood(k) {
    const g = new T.Group();
    const sph = W3.geo('cc-sph', () => new T.SphereGeometry(1, 16, 12));
    const stemG = W3.geo('cc-stem', () => new T.CylinderGeometry(0.03, 0.04, 0.16, 6));
    if (k === 'apple' || k === 'rotten') {
      const b = W3.mesh(sph, W3.mat(k === 'apple' ? '#e63946' : '#6e6a2a', { rough: 0.35, flat: false })); b.scale.set(0.32, 0.29, 0.32); b.position.y = 0.3; g.add(b);
      const st = W3.mesh(stemG, W3.mat('#6b4423')); st.position.y = 0.62; g.add(st);
      const lf = W3.mesh(sph, W3.mat(k === 'apple' ? '#4cb85c' : '#4a4a20')); lf.scale.set(0.1, 0.03, 0.06); lf.position.set(0.08, 0.62, 0); lf.rotation.z = 0.5; g.add(lf);
      if (k === 'rotten') {
        for (let i = 0; i < 4; i++) { const sp = new T.Mesh(sph, W3.mat('#3a2a14')); sp.scale.setScalar(0.07); const a = i * 1.7; sp.position.set(Math.cos(a) * 0.27, 0.3 + Math.sin(i * 2.3) * 0.12, Math.sin(a) * 0.27); g.add(sp); }
        for (let i = 0; i < 2; i++) { const fly = new T.Mesh(sph, W3.mat('#1a1a1a')); fly.scale.setScalar(0.045); fly.name = 'fly'; fly.userData.a = i * Math.PI; g.add(fly); }
        const stink = glow('#9acd32', 1.4, 0.35); stink.position.y = 0.35; g.add(stink);
      }
    } else if (k === 'orange') {
      const b = W3.mesh(sph, W3.mat('#ff9f1c', { rough: 0.5, flat: false })); b.scale.setScalar(0.3); b.position.y = 0.3; g.add(b);
      const lf = W3.mesh(sph, W3.mat('#3f9d4b')); lf.scale.set(0.09, 0.03, 0.06); lf.position.set(0.05, 0.6, 0); g.add(lf);
    } else if (k === 'banana') {
      const b = W3.mesh(W3.geo('cc-banana', () => new T.TorusGeometry(0.3, 0.09, 8, 14, Math.PI * 0.85)), W3.mat('#ffd23f', { rough: 0.45, flat: false })); b.rotation.x = Math.PI / 2; b.rotation.z = 0.4; b.position.y = 0.12; g.add(b);
    } else if (k === 'grapes') {
      for (let i = 0; i < 9; i++) { const r = W3.mesh(sph, W3.mat('#8e44ad', { rough: 0.25, flat: false })); r.scale.setScalar(0.12); const lay = i < 4 ? 0 : i < 7 ? 1 : 2; const a = i * 2.1; r.position.set(Math.cos(a) * (0.16 - lay * 0.05), 0.55 - lay * 0.17, Math.sin(a) * (0.16 - lay * 0.05)); g.add(r); }
      const st = W3.mesh(stemG, W3.mat('#6b4423')); st.position.y = 0.7; g.add(st);
    } else if (k === 'melon') {
      const b = W3.mesh(sph, W3.mat('#2f8f3e', { rough: 0.4, flat: false })); b.scale.set(0.55, 0.42, 0.42); b.position.y = 0.42; g.add(b);
      for (let i = -1; i <= 1; i++) { const st = new T.Mesh(W3.geo('cc-mstripe', () => new T.TorusGeometry(1, 0.06, 6, 24)), W3.mat('#1d5e27')); st.scale.set(0.42, 0.42, 1); st.position.set(i * 0.2, 0.42, 0); st.rotation.y = Math.PI / 2; st.scale.set(0.425 * Math.sqrt(1 - (i * 0.36) ** 2), 0.425 * Math.sqrt(1 - (i * 0.36) ** 2), 1); g.add(st); }
    } else if (k === 'cake') {
      const base = W3.mesh(W3.geo('cc-cup', () => new T.CylinderGeometry(0.3, 0.22, 0.3, 14)), W3.mat('#c97b4a')); base.position.y = 0.15; g.add(base);
      const fr = W3.mesh(W3.geo('cc-frost', () => new T.SphereGeometry(0.33, 16, 10, 0, TAU, 0, Math.PI / 2)), W3.mat('#ff8fc8', { flat: false, rough: 0.3 })); fr.position.y = 0.3; g.add(fr);
      const ch = W3.mesh(sph, W3.mat('#e00034', { flat: false, rough: 0.2, emissive: '#600010', ei: 0.4 })); ch.scale.setScalar(0.09); ch.position.y = 0.66; g.add(ch);
      const sp = glow('#ffe27a', 1.6, 0.55); sp.position.y = 0.45; g.add(sp);
    }
    return g;
  }
  function chompMap(name, sky, ground, o) {
    return {
      name,
      build(g, w) {
        w.setSky(sky); const s = g.state; s.o = o;
        const gr = w.ground(ground, 150, { tile: 3 }); if (o.tint) gr.material.color.set(o.tint);
        o.decor(g, w);
        fixedCam(w, [0, 15.5, 15], [0, 0, 1.2]);
      },
    };
  }
  function ccSpawn(g, x, z, kind) {
    const s = g.state;
    const f = kind ? FOODS.find((q) => q.k === kind) : pickW(FOODS);
    const obj = makeFood(f.k); obj.scale.setScalar(1.45); g.add(obj);
    const it = { f, obj, x: x ?? U.rand(BOX.x0 + 1, BOX.x1 - 1), z: z ?? U.rand(BOX.z0 + 1, BOX.z1 - 1), y: x !== undefined ? 0.5 : U.rand(7, 10), vy: x !== undefined ? U.rand(5, 8) : 0, vx: x !== undefined ? U.rand(-4, 4) : 0, vz: x !== undefined ? U.rand(-4, 4) : 0, age: 0, ph: U.rand(0, TAU), shadow: blobShadow(g, 0.35), wd: U.rand(0, TAU) };
    if (f.k === 'rotten') { it.vx = Math.cos(it.wd) * 1.4; it.vz = Math.sin(it.wd) * 1.4; }
    s.food.push(it);
    return it;
  }
  function ccRemove(g, i) { const s = g.state; const it = s.food[i]; g.remove(it.obj); g.remove(it.shadow); s.food.splice(i, 1); }
  MM.register({
    id: 'chomp-champs', name: 'Chomp Champs', emoji: '😋', hue: 15, music: 'funky', three: true,
    tag: 'Gobble the snacks, dodge the rotten!',
    desc: 'Snacks drop all over the place: run into them to gobble them up and grow bigger! Cake is worth 5. Rotten food rolls around and makes you sick, so dodge it.',
    controls: 'Move = gobble · Action = CHOMP DASH (bonk others to make them drop food)',
    goal: 'Most yummy points wins!',
    duration: 30, rankBy: 'score',
    maps: [
      chompMap('Picnic Park', 'day', 'grass', {
        decor(g, w) {
          const tex = W3.surfaceTexture('checker', 1); tex.repeat.set(4, 4);
          for (const [x, z, r] of [[-7, -3, 0.2], [6, 2.5, -0.15]]) { const bl = new T.Mesh(new T.PlaneGeometry(6, 4.5), new T.MeshStandardMaterial({ map: tex, roughness: 0.9 })); bl.rotation.x = -Math.PI / 2; bl.rotation.z = r; bl.position.set(x, 0.015, z); bl.receiveShadow = true; w.scene.add(bl); }
          edgeRing(g, { x0: -14.5, x1: 14.5, z0: -9, z1: 9 }, () => (Math.random() < 0.35 ? g.props.flowers(10, 0.8) : g.props.fence(2.2)), 2.4);
          w.scatter(() => g.props.tree({ scale: U.rand(1.4, 2.2) }), 22, 17, 30);
          const basket = new T.Group(); const bb = W3.mesh(new T.CylinderGeometry(0.9, 0.7, 0.8, 12), W3.mat('#c08850')); bb.position.y = 0.4; basket.add(bb); const hd = W3.mesh(new T.TorusGeometry(0.75, 0.07, 6, 16, Math.PI), W3.mat('#9c6533')); hd.position.y = 0.8; basket.add(hd); g.add(basket, 0, 0, -9.3);
          w.clouds(7, 14);
        },
      }),
      chompMap('Giant Kitchen', 'indoor', 'wood', {
        susan: true,
        decor(g, w) {
          const s = g.state;
          const d = new T.Group();
          const top = W3.mesh(new T.CylinderGeometry(4.2, 4.2, 0.18, 48), new T.MeshStandardMaterial({ map: W3.surfaceTexture('tiles', 3), roughness: 0.6 })); top.position.y = 0.09; d.add(top);
          const rim = new T.Mesh(new T.TorusGeometry(4.2, 0.08, 6, 48), W3.mat('#ffd166', { metal: 0.6, rough: 0.3 })); rim.rotation.x = Math.PI / 2; rim.position.y = 0.18; d.add(rim);
          for (let i = 0; i < 6; i++) { const a = i / 6 * TAU; const dot = new T.Mesh(W3.geo('cc-dot', () => new T.CircleGeometry(0.35, 16)), W3.mat(['#ff4d6d', '#3fa7ff', '#4ee07a', '#ffcf33', '#c77dff', '#ff9f1c'][i])); dot.rotation.x = -Math.PI / 2; dot.position.set(Math.cos(a) * 3.3, 0.19, Math.sin(a) * 3.3); d.add(dot); }
          w.scene.add(d); s.susanObj = d;
          // giant cups, plates and a teapot on the table edges
          const cols = ['#ff8fa3', '#8fd0ff', '#ffe27a', '#c4f7d2'];
          for (let i = 0; i < 8; i++) {
            const side = i % 2 ? 1 : -1, z = -8 + Math.floor(i / 2) * 5;
            const cup = new T.Group(); const c = W3.mesh(W3.geo('cc-cupbig', () => new T.CylinderGeometry(1.1, 0.8, 2, 16)), W3.mat(cols[i % 4], { flat: false, rough: 0.3 })); c.position.y = 1; cup.add(c);
            const h = W3.mesh(W3.geo('cc-cuph', () => new T.TorusGeometry(0.5, 0.12, 6, 14)), W3.mat(cols[i % 4], { flat: false })); h.position.set(1.15, 1.1, 0); cup.add(h);
            g.add(cup, side * U.rand(15.5, 17.5), 0, z);
          }
          for (let x = -12; x <= 12; x += 6) { const pl = new T.Mesh(W3.geo('cc-plate', () => new T.CylinderGeometry(1.4, 1.1, 0.12, 24)), W3.mat('#ffffff', { flat: false, rough: 0.25 })); pl.position.set(x, 0.06, -9.6); pl.receiveShadow = true; w.scene.add(pl); }
          const floor = w.ground('tiles', 300, { y: -9, tile: 3 }); floor.material.color.set('#c9b48f');
          w.point('#ffe2b0', 1.2, 40, 0, 12, 2);
          w.scene.add(new T.AmbientLight('#ffe6c8', 0.25));
        },
      }),
      chompMap('Windy Orchard', 'sunset', 'grass', {
        wind: true, tint: '#d9e8a0',
        decor(g, w) {
          const s = g.state;
          const mk = () => { const t = g.props.tree({ scale: U.rand(1.7, 2.3) }); t.children.forEach((c, i) => { if (i > 0 && Math.random() < 0.8) { const ap = new T.Mesh(W3.geo('cc-sph', () => new T.SphereGeometry(1, 16, 12)), W3.mat('#e63946', { flat: false })); ap.scale.setScalar(0.12); ap.position.set(c.position.x + 0.45, c.position.y - 0.2, c.position.z + 0.3); t.add(ap); } }); return t; };
          for (let x = -15; x <= 15; x += 3.3) g.add(mk(), x + U.rand(-0.4, 0.4), 0, -10 + U.rand(-0.5, 0.5));
          for (let z = -6.5; z <= 6; z += 3.6) for (const sx of [-1, 1]) g.add(mk(), sx * (16 + U.rand(0, 1)), 0, z);
          for (let x = -14; x <= 14; x += 4) { const b = g.props.fence(3.6, { color: '#a0703c' }); g.add(b, x, 0, 9.4); }
          w.scatter(() => g.props.tree({ scale: U.rand(1.6, 2.4) }), 16, 21, 32, 0, -12);
          w.clouds(6, 14);
          // wind leaves
          s.leaves = [];
          for (let i = 0; i < 26; i++) { const l = new T.Mesh(W3.geo('cc-leaf', () => new T.PlaneGeometry(0.28, 0.16)), W3.mat(U.choice(['#e9a03b', '#c8553d', '#8fbf4a', '#f2c14e']))); l.material.side = T.DoubleSide; l.position.set(U.rand(-18, 18), U.rand(0.5, 5), U.rand(-10, 9)); w.scene.add(l); s.leaves.push(l); }
        },
      }),
    ],
    init(g) {
      const s = g.state; s.food = []; s.spawn = 0; s.windT = 4; s.gust = 0; s.wx = 0; s.wz = 0; s.susanA = 0;
      g.spawnCircle(0, 0, 3.5);
      for (let i = 0; i < 9; i++) { const it = ccSpawn(g, undefined, undefined, i < 2 ? 'rotten' : FOODS[U.randi(0, 3)].k); it.y = 0; }
      for (const p of g.players) { p.sick = 0; p.bonkCd = 0; }
    },
    update(g, dt) {
      const s = g.state, o = s.o;
      s.spawn -= dt;
      const goods = s.food.filter((f) => f.f.pts > 0).length;
      if (s.spawn <= 0 && s.food.length < 20) { s.spawn = goods < 6 ? 0.25 : 0.55; const it = ccSpawn(g); if (s.food.filter((f) => f.f.pts < 0).length > 5 && it.f.pts < 0) { ccRemove(g, s.food.length - 1); ccSpawn(g, undefined, undefined, 'apple'); } }
      // wind gusts (Windy Orchard)
      if (o.wind) {
        s.windT -= dt;
        if (s.windT <= 0 && s.gust <= 0) { s.gust = 2.6; const a = U.rand(0, TAU); s.wx = Math.cos(a) * 4.2; s.wz = Math.sin(a) * 2.6; g.sfx('whoosh'); }
        if (s.gust > 0) { s.gust -= dt; if (s.gust <= 0) s.windT = U.rand(3.5, 5.5); }
        const k = s.gust > 0 ? 1 : 0.08;
        for (const l of s.leaves) {
          l.position.x += (s.wx * 3 * k + 0.3) * dt; l.position.z += s.wz * 3 * k * dt; l.position.y += Math.sin(g.t * 3 + l.id) * dt * 0.8 - dt * 0.15;
          l.rotation.x += dt * 4; l.rotation.y += dt * 3;
          if (l.position.x > 19) l.position.x = -19; if (l.position.x < -19) l.position.x = 19;
          if (l.position.z > 10) l.position.z = -10; if (l.position.z < -10) l.position.z = 10;
          if (l.position.y < 0.3) l.position.y = U.rand(3, 5);
        }
      }
      if (o.susan) { s.susanA += dt * 0.7; s.susanObj.rotation.y = -s.susanA; }
      const spin = (e) => { if (!o.susan) return; const d = Math.hypot(e.x, e.z); if (d < 4.2) { const a = 0.7 * dt, c = Math.cos(a), sn = Math.sin(a); const x = e.x * c - e.z * sn, z = e.x * sn + e.z * c; e.x = x; e.z = z; } };
      for (const p of g.players) {
        g.tickTimers(p, dt);
        p.sick -= dt; p.bonkCd -= dt;
        p.speedMul = p.sick > 0 ? 0.5 : 1;
        if (p.in.ap && p.sick <= 0) g.dash(p, 12, 1.1);
        const sc = p.scale ?? 1;
        g.move(p, dt, { speed: 7.4 - (sc - 1) * 2.2 });
        if (p.grounded) spin(p);
        if (s.gust > 0) { p.x += s.wx * 0.55 * dt; p.z += s.wz * 0.55 * dt; }
        g.physics(p, dt);
        g.bound(p, BOX, 0.3);
        p.mood = p.sick > 0 ? 'dizzy' : p.stun > 0 ? 'dizzy' : p.dashT > 0 ? 'wow' : p.eatT > 0 ? 'grin' : 'happy';
        p.eatT = (p.eatT || 0) - dt;
        if (p.sick > 0 && Math.random() < dt * 8) g.burst(p.x, 1.4 * sc, p.z, ['#9acd32', '#6b8e23'], 1, { speed: 1, life: 0.6, size: 0.12, gravity: -2 });
        // gobble
        const reach = 0.55 + 0.45 * sc;
        for (let i = s.food.length - 1; i >= 0; i--) {
          const it = s.food[i];
          if (it.y > 1 || it.age < 0.15) continue;
          if (Math.hypot(p.x - it.x, p.z - it.z) < reach) {
            const pts = it.f.pts;
            if (pts > 0) {
              g.addScore(p, pts, { x: it.x, y: 1.6, z: it.z });
              g.sfx(pts >= 5 ? 'fanfare' : pts >= 3 ? 'good' : 'pop'); p.eatT = 0.3; p.squash = 0.25;
              g.burst(it.x, 0.5, it.z, pts >= 5 ? ['#ff8fc8', '#ffffff', '#ffe27a'] : ['#ffffff', '#ffe27a', '#ff6b9a'], pts >= 5 ? 26 : 10, { speed: 4, life: 0.45, size: 0.1 });
            } else {
              p.score = Math.max(0, p.score + pts); g.pop(it.x, 1.8, it.z, 'YUCK! ' + pts, '#b5e36a', 34);
              p.sick = 2.2; g.sfx('bad'); g.shake(4);
              g.burst(it.x, 0.6, it.z, ['#9acd32', '#6b8e23', '#4a4a20'], 22, { speed: 4, life: 0.7, size: 0.13 });
            }
            ccRemove(g, i);
          }
        }
        p.scale = 1 + Math.min(0.55, Math.max(0, p.score) * 0.022);
      }
      // chomp dash bonks: victim drops food
      for (const p of g.players) for (const q of g.players) {
        if (p === q || p.dashT <= 0 || q.stun > 0 || q.bonkCd > 0) continue;
        if (g.dist(p, q) < 0.6 + 0.5 * (p.scale + q.scale) / 2) {
          const drop = Math.min(q.score, 2);
          q.score -= drop; q.stun = 0.7; q.bonkCd = 1.2; g.knock(q, q.x - p.x, q.z - p.z, 10);
          for (let k = 0; k < drop; k++) ccSpawn(g, q.x, q.z, 'apple');
          g.pop(q.x, 2.1, q.z, drop ? '-' + drop : 'BONK!', '#ff8fa3', 32); g.sfx('hit'); g.shake(6); p.dashT = 0;
        }
      }
      g.collide(0.55, 0.2);
      // food physics
      for (let i = s.food.length - 1; i >= 0; i--) {
        const it = s.food[i]; it.age += dt;
        if (it.y > 0 || it.vy > 0) { it.vy -= 22 * dt; it.y += it.vy * dt; if (it.y <= 0) { it.y = 0; if (Math.abs(it.vy) > 3) { it.vy = -it.vy * 0.35; g.burst(it.x, 0.1, it.z, '#ffffff', 2, { speed: 1.5, life: 0.3, size: 0.08 }); } else it.vy = 0; } }
        if (it.f.k === 'rotten') {
          it.wd += U.rand(-1, 1) * dt * 2; const sp = 1.4;
          it.vx += (Math.cos(it.wd) * sp - it.vx) * dt * 2; it.vz += (Math.sin(it.wd) * sp - it.vz) * dt * 2;
          it.obj.children.forEach((c) => { if (c.name === 'fly') { c.userData.a += dt * 7; c.position.set(Math.cos(c.userData.a) * 0.45, 0.75 + Math.sin(c.userData.a * 2) * 0.1, Math.sin(c.userData.a) * 0.45); } });
        } else if (it.y <= 0) { it.vx *= Math.exp(-4 * dt); it.vz *= Math.exp(-4 * dt); }
        if (s.gust > 0 && it.y <= 0.01) { it.vx += s.wx * dt * 1.2; it.vz += s.wz * dt * 1.2; }
        it.x += it.vx * dt; it.z += it.vz * dt;
        spin(it);
        if (it.x < BOX.x0) { it.x = BOX.x0; it.vx = Math.abs(it.vx); it.wd = Math.PI - it.wd; } if (it.x > BOX.x1) { it.x = BOX.x1; it.vx = -Math.abs(it.vx); it.wd = Math.PI - it.wd; }
        if (it.z < BOX.z0) { it.z = BOX.z0; it.vz = Math.abs(it.vz); it.wd = -it.wd; } if (it.z > BOX.z1) { it.z = BOX.z1; it.vz = -Math.abs(it.vz); it.wd = -it.wd; }
        const bob = it.y <= 0 ? Math.abs(Math.sin(g.t * 4 + it.ph)) * 0.08 : 0;
        it.obj.position.set(it.x, it.y + bob + (o.susan && Math.hypot(it.x, it.z) < 4.2 ? 0.18 : 0), it.z);
        it.obj.rotation.y += dt * (it.f.k === 'rotten' ? 3 : 0.8);
        it.shadow.position.set(it.x, 0.03 + (o.susan && Math.hypot(it.x, it.z) < 4.2 ? 0.17 : 0), it.z); it.shadow.scale.setScalar(Math.max(0.12, 0.38 - it.y * 0.03));
        if (it.age > (it.f.k === 'rotten' ? 14 : 11)) { g.burst(it.x, 0.4, it.z, '#ffffff', 6, { speed: 2, life: 0.3, size: 0.08 }); ccRemove(g, i); }
      }
    },
    bot(g, p) {
      const s = g.state;
      const rot = s.food.filter((f) => f.f.pts < 0);
      let best = null, bv = -1e9;
      for (const it of s.food) {
        if (it.f.pts <= 0) continue;
        const d = Math.hypot(p.x - it.x, p.z - it.z);
        let rival = 1e9; for (const q of g.players) if (q !== p) rival = Math.min(rival, Math.hypot(q.x - it.x, q.z - it.z));
        let danger = 0; for (const r of rot) if (Math.hypot(r.x - it.x, r.z - it.z) < 1.2) danger += 6 * g.botSkill;
        const v = it.f.pts * 7 - d * U.lerp(1.8, 1, g.botSkill) - (rival < d * 0.6 ? 6 : 0) - danger - (it.y > 3 ? 2 : 0);
        if (v > bv) { bv = v; best = it; }
      }
      let mv = best ? g.steer(p, best.x, best.z) : { x: -p.x * 0.1, y: -p.z * 0.1 };
      // steer around rotten food
      const see = U.lerp(0.8, 2.6, g.botSkill) * (p.scale || 1);
      for (const r of rot) {
        const dx = p.x - r.x, dz = p.z - r.z, d = Math.hypot(dx, dz);
        if (d < see && d > 0.01) { const k = (see - d) / see * 2.4; mv.x += dx / d * k; mv.y += dz / d * k; }
      }
      const m = Math.hypot(mv.x, mv.y); if (m > 1) { mv.x /= m; mv.y /= m; }
      let a = false;
      if (best && (p.dashCd || 0) <= 0 && p.sick <= 0) {
        const d = Math.hypot(p.x - best.x, p.z - best.z);
        const rivalNear = g.players.some((q) => q !== p && Math.hypot(q.x - best.x, q.z - best.z) < d + 1);
        if (d < 3 && d > 1.2 && rivalNear && Math.random() < 0.12 * g.botSkill) a = true;
      }
      const leader = g.players.filter((q) => q !== p && q.stun <= 0).sort((x, y) => y.score - x.score)[0];
      if (leader && leader.score > 3 && g.dist(p, leader) < 2.5 && Math.random() < 0.05 * g.botSkill) return Object.assign(g.steer(p, leader.x, leader.z), { a: true });
      return Object.assign(mv, { a });
    },
  });

  // ===================================================================== PIZZA CATCH
  // Hold your pizza up and run under the falling toppings. Gold slices are worth 5, fish are gross, bombs burn!
  const TOPS = [
    { k: 'pep', pts: 1, w: 26, bad: false }, { k: 'mush', pts: 1, w: 18 }, { k: 'olive', pts: 1, w: 15 }, { k: 'basil', pts: 1, w: 12 },
    { k: 'cheese', pts: 2, w: 12 }, { k: 'gold', pts: 5, w: 3 }, { k: 'fish', pts: -2, w: 9, bad: true }, { k: 'bomb', pts: -3, w: 7, bad: true },
  ];
  function topGeo(k) {
    if (k === 'pep') return W3.geo('pz-pep', () => new T.CylinderGeometry(0.15, 0.15, 0.05, 14));
    if (k === 'mush') return W3.geo('pz-mush', () => new T.SphereGeometry(0.15, 10, 6, 0, TAU, 0, Math.PI / 2));
    if (k === 'olive') return W3.geo('pz-olive', () => new T.TorusGeometry(0.08, 0.04, 6, 12));
    if (k === 'basil') return W3.geo('pz-basil', () => { const ge = new T.SphereGeometry(0.15, 8, 6); ge.scale(1, 0.25, 0.6); return ge; });
    if (k === 'cheese') return W3.geo('pz-cheese', () => new T.CylinderGeometry(0.22, 0.22, 0.13, 3));
    if (k === 'gold') return W3.geo('pz-gold', () => new T.CylinderGeometry(0.32, 0.32, 0.07, 3));
    if (k === 'fish') return W3.geo('pz-fish', () => { const ge = new T.SphereGeometry(0.2, 10, 8); ge.scale(1.3, 0.45, 0.5); return ge; });
    return W3.geo('pz-bomb', () => new T.SphereGeometry(0.22, 12, 10));
  }
  const TOPMAT = { pep: ['#c0392b'], mush: ['#efe3cf'], olive: ['#1d1d24'], basil: ['#2f9e44'], cheese: ['#ffd23f'], gold: ['#ffcc22', { emissive: '#ffae00', ei: 0.7, metal: 0.5, rough: 0.3 }], fish: ['#7d93a8', { metal: 0.4, rough: 0.3 }], bomb: ['#22222e', { metal: 0.3, rough: 0.35, flat: false }] };
  const topMat = (k) => W3.mat(TOPMAT[k][0], TOPMAT[k][1] || {});
  function makeTopping(k) {
    if (k === 'bomb') { const b = g0bomb(); return b; }
    const g = new T.Group(); const m = W3.mesh(topGeo(k), topMat(k)); g.add(m);
    if (k === 'olive') m.rotation.x = Math.PI / 2;
    if (k === 'mush') { const st = W3.mesh(W3.geo('pz-mstem', () => new T.CylinderGeometry(0.05, 0.06, 0.12, 6)), W3.mat('#f6ead2')); st.position.y = -0.05; g.add(st); }
    if (k === 'fish') { const tail = W3.mesh(W3.geo('pz-tail', () => new T.ConeGeometry(0.13, 0.2, 4)), topMat('fish')); tail.rotation.z = Math.PI / 2; tail.position.x = -0.32; g.add(tail); const eye = new T.Mesh(W3.geo('pz-eye', () => new T.SphereGeometry(0.035, 6, 5)), W3.mat('#ffffff')); eye.position.set(0.18, 0.04, 0.08); g.add(eye); }
    if (k === 'gold') { const sp = glow('#ffe27a', 1.6, 0.6); g.add(sp); const crust = W3.mesh(W3.geo('pz-gcrust', () => new T.TorusGeometry(0.3, 0.05, 6, 3)), W3.mat('#e0a458')); crust.rotation.x = Math.PI / 2; g.add(crust); }
    if (k === 'cheese') { const h = new T.Mesh(W3.geo('pz-hole', () => new T.CircleGeometry(0.04, 8)), W3.mat('#e8b800')); h.rotation.x = -Math.PI / 2; h.position.y = 0.066; g.add(h); }
    return g;
  }
  function g0bomb() { const b = W3.props.bomb(); b.children.forEach((c) => { c.position.y -= 0.35; }); return b; }
  function makeTray() {
    const g = new T.Group();
    const crust = W3.mesh(W3.geo('pz-crust', () => new T.CylinderGeometry(0.72, 0.68, 0.12, 24)), W3.mat('#e0a458', { flat: false, rough: 0.7 })); g.add(crust);
    const sauce = new T.Mesh(W3.geo('pz-sauce', () => new T.CylinderGeometry(0.62, 0.62, 0.03, 24)), W3.mat('#c0392b', { flat: false, rough: 0.5 })); sauce.position.y = 0.065; g.add(sauce);
    const ch = new T.Mesh(W3.geo('pz-chz', () => new T.CylinderGeometry(0.55, 0.55, 0.03, 18)), W3.mat('#ffd56b', { flat: true, rough: 0.6 })); ch.position.y = 0.08; g.add(ch);
    g.userData.slots = [];
    for (let i = 0; i < 9; i++) {
      const a = i * 2.4, r = i === 0 ? 0 : 0.2 + (i % 3) * 0.13;
      const m = new T.Mesh(topGeo('pep'), topMat('pep')); m.position.set(Math.cos(a) * r, 0.12, Math.sin(a) * r); m.scale.setScalar(0.85); m.visible = false; g.add(m); g.userData.slots.push(m);
    }
    return g;
  }
  function pizzaMap(name, sky, ground, o) {
    return {
      name,
      build(g, w) {
        w.setSky(sky); const s = g.state; s.o = o;
        o.floor(g, w);
        o.decor(g, w);
        fixedCam(w, [0, 15, 16], [0, 1, 1.2]);
      },
    };
  }
  MM.register({
    id: 'pizza-catch', name: 'Pizza Catch', emoji: '🍕', hue: 30, music: 'funky', three: true,
    tag: 'Catch the toppings on your pizza!',
    desc: 'Toppings rain from the sky! Run under them to catch them on the pizza over your head. Gold slices are worth 5. Stinky fish and bombs are bad news: watch the red rings!',
    controls: 'Move · Action = JUMP (snatch toppings early)',
    goal: 'Most topping points wins!',
    duration: 30, rankBy: 'score',
    maps: [
      pizzaMap('Pizzeria Plaza', 'day', 'tiles', {
        floor(g, w) { w.ground('tiles', 160, { tile: 3 }).material.color.set('#e0b88c'); },
        decor(g, w) {
          const hs = [-13, -7.5, -2, 3.5, 9, 14];
          for (const x of hs) { const h = g.props.house({ w: 4.4, d: 3, h: U.rand(2.6, 3.8) }); g.add(h, x, 0, -11.5); }
          for (const sx of [-1, 1]) for (let z = -6; z <= 6; z += 4) { const l = g.props.lamp(); l.scale.setScalar(1.3); g.add(l, sx * 14.6, 0, z); }
          // pizza oven
          const ov = new T.Group(); const dome = W3.mesh(new T.SphereGeometry(1.8, 18, 12, 0, TAU, 0, Math.PI / 2), W3.mat('#c0622d', { flat: false })); ov.add(dome); const mouth = new T.Mesh(new T.CircleGeometry(0.7, 16, 0, Math.PI), W3.mat('#ff8a1c', { emissive: '#ff5a00', ei: 1.4 })); mouth.position.set(0, 0, 1.79); ov.add(mouth); const ch = W3.mesh(new T.CylinderGeometry(0.3, 0.3, 1.6, 10), W3.mat('#8a4a2a')); ch.position.set(0.6, 2, -0.4); ov.add(ch);
          g.add(ov, -15.5, 0, -8.5); ov.rotation.y = 0.6;
          w.onUpdate((dt) => { if (Math.random() < dt * 6) w.fx.burst(-15.2, 3.7, -8.9, ['#dddddd', '#bbbbbb'], 1, { speed: 0.5, life: 2, size: 0.25, gravity: -1.5, up: 1 }); });
          for (let i = 0; i < 4; i++) { const b = g.props.bunting(9); b.position.set(-12 + i * 8, 5.2, -9.8); w.scene.add(b); }
          w.clouds(6, 14);
        },
      }),
      pizzaMap('Rooftop Breeze', 'sunset', 'stone', {
        wind: true,
        floor(g, w) {
          const roof = g.props.platform(30, 19, 1.2, '#8d8f9e', 'stone'); roof.position.y = -0.6; w.scene.add(roof);
          const city = w.ground('road', 300, { y: -14 }); city.material.color.set('#6a5a78');
        },
        decor(g, w) {
          for (let i = 0; i < 26; i++) { const h = U.rand(6, 22), wd = U.rand(3, 6); const b = W3.mesh(W3.geo('pz-unit', () => new T.BoxGeometry(1, 1, 1)), W3.mat(U.choice(['#5a4a6e', '#6e5a7a', '#4a3e5e'])), false); b.scale.set(wd, h, wd); const a = U.rand(Math.PI * 1.05, Math.PI * 1.95), r = U.rand(24, 50); b.position.set(Math.cos(a) * r, -14 + h / 2, Math.sin(a) * r * 0.7 - 6); w.scene.add(b); }
          edgeRing(g, { x0: -14.6, x1: 14.6, z0: -9.2, z1: 9.2 }, () => g.props.fence(2.4, { color: '#4a4d57' }), 2.4);
          const s = g.state; s.vents = [];
          for (const [x, z] of [[-9, -4.5], [9.5, 3.5], [0, -6.8]]) { const c = W3.mesh(W3.geo('pz-vent', () => new T.CylinderGeometry(0.55, 0.6, 1.4, 12)), W3.mat('#9aa3b2', { metal: 0.6, rough: 0.35 })); c.position.set(x, 0.7, z); w.scene.add(c); s.vents.push({ x, z, r: 0.6 }); }
          const sock = g.props.flag('#ff4d6d'); sock.scale.setScalar(1.6); g.add(sock, 13.5, 0, -8.5); s.sock = sock;
          w.clouds(6, 12);
        },
      }),
      pizzaMap('Volcano Kitchen', 'lava', 'stone', {
        round: true, bombs: 2.2,
        floor(g, w) { w.liquid('lava', 220, -1.2); w.island('stone', 12.2, 2.6, '#4a2a20'); },
        decor(g, w) {
          w.scatter(() => g.props.rock({ color: '#3a2620', scale: U.rand(1.8, 3.8) }), 18, 16, 30);
          for (let i = 0; i < 10; i++) { const a = i / 10 * TAU; const t = g.props.torch(); t.scale.setScalar(1.5); g.add(t, Math.cos(a) * 12.9, -0.5, Math.sin(a) * 12.9); }
          const vol = W3.mesh(new T.ConeGeometry(16, 18, 9, 1, true), W3.mat('#3a1a12')); vol.position.set(14, 6, -55); w.scene.add(vol);
          const vg = glow('#ff7a1a', 16, 0.6); vg.position.set(14, 15, -55); w.scene.add(vg);
          w.onUpdate((dt) => { if (Math.random() < dt * 25) w.fx.burst(U.rand(-28, 28), -1.1, U.rand(-28, 8), ['#ffb000', '#ff5a00', '#ffe27a'], 1, { speed: 0.5, life: 2.5, size: 0.12, gravity: -1.5, up: 1 }); });
        },
      }),
    ],
    init(g) {
      const s = g.state; s.items = []; s.spawn = 0.5; s.wind = 0; s.windT = 0;
      g.spawnCircle(0, 0, 3.5);
      for (const p of g.players) { p.tray = makeTray(); g.scene.add(p.tray); p.topN = 0; p.burnT = 0; }
    },
    update(g, dt) {
      const s = g.state, o = s.o;
      if (o.wind) { s.windT -= dt; if (s.windT <= 0) { s.windT = U.rand(4, 6); s.windTo = U.choice([-1, 1]) * U.rand(1.6, 2.8); } s.wind += ((s.windTo || 0) - s.wind) * dt * 1.2; if (s.sock) s.sock.rotation.y = s.wind > 0 ? 0 : Math.PI; }
      s.spawn -= dt;
      const rate = 0.42 - Math.min(0.17, g.t * 0.006);
      if (s.spawn <= 0) {
        s.spawn = rate * U.rand(0.7, 1.3);
        const tp = o.bombs ? pickW(TOPS.map((t) => (t.k === 'bomb' ? Object.assign({}, t, { w: t.w * o.bombs }) : t))) : pickW(TOPS);
        const obj = makeTopping(tp.k); obj.scale.setScalar(tp.k === 'bomb' ? 1.7 : 2.3); g.add(obj);
        let x, z; for (let k = 0; k < 6; k++) { x = U.rand(-12, 12); z = U.rand(-7, 7); if (!o.round || Math.hypot(x, z) < 10.5) break; x *= 0.6; z *= 0.6; }
        if (s.wind) x -= s.wind * 2.2;
        const mark = new T.Mesh(W3.geo('pz-mark', () => new T.RingGeometry(0.55, 0.72, 24)), basic(tp.bad ? '#ff3030' : tp.k === 'gold' ? '#ffe27a' : '#ffffff', 0.7)); mark.rotation.x = -Math.PI / 2; g.scene.add(mark);
        s.items.push({ tp, obj, mark, shadow: blobShadow(g, 0.4), x, z, y: 11, vy: -U.rand(4.6, 5.6), spin: U.rand(-3, 3) });
      }
      for (const p of g.players) {
        g.tickTimers(p, dt);
        p.burnT -= dt;
        if (p.in.ap && p.grounded && p.stun <= 0) g.jump(p, 9.5);
        g.move(p, dt, { speed: 7.6 });
        g.physics(p, dt);
        if (o.round) g.bound(p, { r: 11.3 }, 0.3); else g.bound(p, { x0: -13.6, x1: 13.6, z0: -8.4, z1: 8.4 }, 0.3);
        if (s.vents) g.solid(p, s.vents);
        p.mood = p.stun > 0 ? 'dizzy' : p.burnT > 0 ? 'sad' : p.catchT > 0 ? 'grin' : !p.grounded ? 'wow' : 'happy';
        p.catchT = (p.catchT || 0) - dt;
        const sc = p.scale ?? 1;
        p.tray.position.set(p.x, (p.y || 0) + 1.55 * sc + Math.sin(g.t * 6 + p.i) * 0.03, p.z);
        p.tray.rotation.z = U.clamp(-p.vx * 0.02, -0.15, 0.15); p.tray.rotation.x = U.clamp(p.vz * 0.02, -0.15, 0.15);
        if (p.burnT > 0 && Math.random() < dt * 14) g.burst(p.x, p.tray.position.y + 0.2, p.z, ['#555555', '#888888'], 1, { speed: 0.6, life: 0.8, size: 0.18, gravity: -2 });
      }
      g.collide(0.5, 0.2);
      for (let i = s.items.length - 1; i >= 0; i--) {
        const it = s.items[i];
        it.y += it.vy * dt; it.x += s.wind * dt;
        it.obj.position.set(it.x, it.y, it.z); it.obj.rotation.y += it.spin * dt; it.obj.rotation.x = Math.sin(g.t * 2 + i) * 0.4;
        const k = U.clamp(1 - it.y / 11, 0.15, 1);
        it.mark.position.set(it.x, 0.03, it.z); it.mark.scale.setScalar(1.4 - k * 0.6);
        it.shadow.position.set(it.x, 0.025, it.z); it.shadow.scale.setScalar(0.15 + k * 0.3);
        let caught = null;
        for (const p of g.players) {
          if (p.stun > 0) continue;
          const ty = p.tray.position.y;
          if (it.y < ty + 0.55 && it.y > ty - 0.25 && Math.hypot(p.x - it.x, p.z - it.z) < 0.8) { caught = p; break; }
        }
        let gone = false;
        if (caught) {
          const p = caught, tp = it.tp;
          if (tp.k === 'bomb') {
            p.score = Math.max(0, p.score - 3); p.stun = 0.9; p.burnT = 2.5; g.sfx('boom'); g.shake(10);
            g.burst(it.x, it.y, it.z, ['#ff5a00', '#ffb000', '#444444', '#ffe27a'], 34, { speed: 7, life: 0.8, size: 0.18 });
            g.pop(p.x, 2.8, p.z, 'BURNT! -3', '#ff9f43', 36);
            for (const m of p.tray.userData.slots) m.visible = false; p.topN = 0;
          } else if (tp.k === 'fish') {
            p.score = Math.max(0, p.score - 2); g.sfx('bad'); g.pop(p.x, 2.8, p.z, 'EW, FISH! -2', '#9fd3ff', 32);
            g.burst(it.x, it.y, it.z, ['#9fd3ff', '#7d93a8', '#ffffff'], 14, { speed: 3, life: 0.6, size: 0.12 });
            p.burnT = 1.2;
          } else {
            g.addScore(p, tp.pts, { x: p.x, y: p.tray.position.y + 0.9, z: p.z });
            g.sfx(tp.k === 'gold' ? 'fanfare' : tp.pts > 1 ? 'good' : 'coin'); p.catchT = 0.3;
            g.burst(it.x, it.y, it.z, tp.k === 'gold' ? ['#ffe27a', '#ffffff', '#ffae00'] : ['#ffffff', '#ffe27a', TOPMAT[tp.k][0]], tp.k === 'gold' ? 26 : 9, { speed: 3.5, life: 0.45, size: 0.1 });
            const slot = p.tray.userData.slots[p.topN % 9]; p.topN++;
            slot.geometry = topGeo(tp.k); slot.material = topMat(tp.k); slot.visible = true; slot.rotation.set(tp.k === 'olive' ? Math.PI / 2 : 0, U.rand(0, TAU), 0);
          }
          gone = true;
        } else if (it.y <= 0.15) {
          if (it.tp.k === 'bomb') {
            g.sfx('boom'); g.shake(7);
            g.burst(it.x, 0.4, it.z, ['#ff5a00', '#ffb000', '#555555', '#ffe27a'], 30, { speed: 7, life: 0.7, size: 0.18 });
            for (const p of g.players) { const d = Math.hypot(p.x - it.x, p.z - it.z); if (d < 2.2 && p.stun <= 0) { p.stun = 0.6; g.knock(p, p.x - it.x, p.z - it.z, 9); } }
          } else { g.burst(it.x, 0.1, it.z, [TOPMAT[it.tp.k][0], '#ffffff'], 6, { speed: 2.5, life: 0.4, size: 0.1 }); if (Math.random() < 0.35) g.sfx('tick'); }
          gone = true;
        }
        if (gone) { g.remove(it.obj); g.remove(it.mark); g.remove(it.shadow); s.items.splice(i, 1); }
      }
    },
    bot(g, p) {
      const s = g.state;
      const ty = 1.55 * (p.scale ?? 1);
      const sp = 7.6 * U.lerp(0.7, 1, g.botSkill);
      let best = null, bv = -1e9, danger = null;
      for (const it of s.items) {
        const tt = (it.y - ty) / -it.vy;
        if (tt < 0) continue;
        const lx = it.x + s.wind * tt * U.lerp(0.3, 1, g.botSkill), lz = it.z;
        const d = Math.hypot(p.x - lx, p.z - lz);
        if (it.tp.bad) { if (d < 1.4 && tt < 1.1 && Math.random() < 0.3 + g.botSkill) { if (!danger || tt < danger.tt) danger = { lx, lz, tt }; } continue; }
        const need = d / sp;
        if (need > tt + 0.25) continue;
        let rival = 1e9; for (const q of g.players) if (q !== p) rival = Math.min(rival, Math.hypot(q.x - lx, q.z - lz));
        const v = it.tp.pts * 6 - d * 0.8 - tt * 1.2 - (rival < d * 0.7 ? 4 : 0);
        if (v > bv) { bv = v; best = { lx, lz, it, d, tt }; }
      }
      if (danger) return g.flee(p, danger.lx, danger.lz);
      if (!best) return g.steer(p, 0, 0, 0.5);
      const jump = best.d < 1 && best.it.y - ty > 0.8 && best.it.y - ty < 1.6 && g.players.some((q) => q !== p && Math.hypot(q.x - best.lx, q.z - best.lz) < 1.5) && Math.random() < 0.3 * g.botSkill;
      return Object.assign(g.steer(p, best.lx, best.lz), { a: jump });
    },
  });

  // ===================================================================== PIÑATA PARTY
  // A piñata swings around the party. Run under it and WHACK it for candy, then scoop the candy up. Smash it for a bonus!
  const PCOLS = ['#ff4d6d', '#ffcf33', '#3fa7ff', '#4ee07a', '#c77dff', '#ff9f1c'];
  function makeDonkey() {
    const g = new T.Group();
    const cols = U.shuffle(PCOLS);
    for (let i = 0; i < 6; i++) { const sl = W3.mesh(W3.geo('pn-slice', () => new T.BoxGeometry(0.2, 0.62, 0.62)), W3.mat(cols[i % 6])); sl.position.x = -0.5 + i * 0.2; sl.scale.setScalar(i % 2 ? 1.06 : 1); g.add(sl); }
    const neck = W3.mesh(W3.geo('pn-neck', () => new T.BoxGeometry(0.32, 0.6, 0.34)), W3.mat(cols[1])); neck.position.set(0.62, 0.4, 0); neck.rotation.z = -0.35; g.add(neck);
    const head = W3.mesh(W3.geo('pn-head', () => new T.BoxGeometry(0.55, 0.34, 0.36)), W3.mat(cols[2])); head.position.set(0.86, 0.72, 0); g.add(head);
    for (const sz of [-1, 1]) {
      const ear = W3.mesh(W3.geo('pn-ear', () => new T.ConeGeometry(0.08, 0.34, 5)), W3.mat(cols[3])); ear.position.set(0.72, 1.0, sz * 0.12); ear.rotation.z = 0.25; g.add(ear);
      const eye = new T.Mesh(W3.geo('pn-eye', () => new T.SphereGeometry(0.045, 8, 6)), W3.mat('#15122a')); eye.position.set(0.95, 0.8, sz * 0.185); g.add(eye);
      for (const sx of [-1, 1]) { const leg = W3.mesh(W3.geo('pn-leg', () => new T.BoxGeometry(0.16, 0.42, 0.16)), W3.mat(cols[(sx + 4) % 6])); leg.position.set(sx * 0.35, -0.48, sz * 0.18); g.add(leg); }
    }
    for (let i = 0; i < 3; i++) { const t = W3.mesh(W3.geo('pn-tail', () => new T.BoxGeometry(0.05, 0.4, 0.05)), W3.mat(PCOLS[i])); t.position.set(-0.64, -0.05, (i - 1) * 0.07); t.rotation.z = -0.3; g.add(t); }
    return g;
  }
  function makeStarPinata() {
    const g = new T.Group();
    const cols = U.shuffle(PCOLS);
    const core = W3.mesh(W3.geo('pn-core', () => new T.IcosahedronGeometry(0.5, 0)), W3.mat(cols[0])); g.add(core);
    for (let i = 0; i < 6; i++) {
      const a = i / 6 * TAU;
      const sp = W3.mesh(W3.geo('pn-spike', () => new T.ConeGeometry(0.22, 0.75, 6)), W3.mat(cols[(i % 5) + 1]));
      sp.position.set(Math.cos(a) * 0.7, Math.sin(a) * 0.7, 0); sp.rotation.z = a - Math.PI / 2; g.add(sp);
      const ts = W3.mesh(W3.geo('pn-tassel', () => new T.BoxGeometry(0.04, 0.35, 0.04)), W3.mat(PCOLS[i % 6])); ts.position.set(Math.cos(a) * 1.05, Math.sin(a) * 1.05 - 0.2, 0); g.add(ts);
    }
    for (const sx of [-1, 1]) { const eye = new T.Mesh(W3.geo('pn-eye2', () => new T.SphereGeometry(0.07, 8, 6)), W3.mat('#15122a')); eye.position.set(sx * 0.15, 0.1, 0.45); g.add(eye); }
    const sm = new T.Mesh(W3.geo('pn-smile', () => new T.TorusGeometry(0.12, 0.03, 6, 12, Math.PI)), W3.mat('#15122a')); sm.rotation.z = Math.PI; sm.position.set(0, -0.08, 0.46); g.add(sm);
    return g;
  }
  function makeCandy(kind) {
    const g = new T.Group();
    if (kind === 1) {
      const c = U.choice(PCOLS);
      const b = W3.mesh(W3.geo('pn-cb', () => new T.SphereGeometry(0.17, 12, 8)), W3.mat(c, { flat: false, rough: 0.2 })); b.scale.set(1.3, 1, 1); b.position.y = 0.17; g.add(b);
      for (const sx of [-1, 1]) { const w = W3.mesh(W3.geo('pn-wrap', () => new T.ConeGeometry(0.12, 0.18, 6)), W3.mat(c, { rough: 0.3 })); w.rotation.z = sx * Math.PI / 2; w.position.set(sx * 0.29, 0.17, 0); g.add(w); }
    } else if (kind === 2) {
      const st = W3.mesh(W3.geo('pn-stick', () => new T.CylinderGeometry(0.025, 0.025, 0.5, 6)), W3.mat('#ffffff')); st.position.y = 0.25; g.add(st);
      const pop = W3.mesh(W3.geo('pn-pop', () => new T.CylinderGeometry(0.24, 0.24, 0.08, 16)), W3.mat('#3fa7ff', { flat: false, rough: 0.2, emissive: '#0b4f9c', ei: 0.4 })); pop.rotation.x = Math.PI / 2; pop.position.y = 0.58; g.add(pop);
      const sw = new T.Mesh(W3.geo('pn-swirl', () => new T.TorusGeometry(0.13, 0.03, 5, 14)), W3.mat('#ffffff')); sw.position.set(0, 0.58, 0.045); g.add(sw);
    } else {
      const st = W3.props.star('#ffd23f'); st.scale.setScalar(0.85); st.position.y = 0.45; g.add(st);
      const gl = glow('#ffe27a', 1.6, 0.6); gl.position.y = 0.45; g.add(gl);
    }
    return g;
  }
  function makeBat(col) {
    const g = new T.Group();
    const h = W3.mesh(W3.geo('pn-handle', () => new T.CylinderGeometry(0.035, 0.04, 0.4, 6)), W3.mat('#7a4a22')); h.position.y = 0.2; g.add(h);
    const b = W3.mesh(W3.geo('pn-barrel', () => new T.CylinderGeometry(0.08, 0.05, 0.6, 8)), W3.mat(col.main)); b.position.y = 0.7; g.add(b);
    const tip = W3.mesh(W3.geo('pn-tip', () => new T.SphereGeometry(0.08, 8, 6)), W3.mat(col.light)); tip.position.y = 1.0; g.add(tip);
    return g;
  }
  function pinataMap(name, sky, ground, o) {
    return {
      name,
      build(g, w) {
        w.setSky(sky); const s = g.state; s.o = o;
        const gr = w.ground(ground, 160, { tile: 3 }); if (o.tint) gr.material.color.set(o.tint);
        // the frame the piñatas hang from
        const postM = W3.mat(o.post || '#8b5a2b');
        for (const sx of [-1, 1]) { const p = W3.mesh(W3.geo('pn-post', () => new T.CylinderGeometry(0.22, 0.28, 8, 8)), postM); p.position.set(sx * 13.5, 4, -1); p.castShadow = false; w.scene.add(p); }
        const beam = W3.mesh(W3.geo('pn-beam', () => new T.BoxGeometry(27.5, 0.4, 0.4)), postM); beam.position.set(0, 8, -1); beam.castShadow = false; w.scene.add(beam);
        const bt = g.props.bunting(26); bt.position.set(0, 7.75, -0.75); w.scene.add(bt);
        o.decor(g, w);
        fixedCam(w, [0, 14, 17], [0, 1.6, 0.6]);
      },
    };
  }
  function pnNew(g, pn) {
    const s = g.state;
    if (pn.obj) g.remove(pn.obj);
    pn.obj = s.o.star ? makeStarPinata() : makeDonkey();
    pn.obj.scale.setScalar((s.o.scale || 1) * 1.45);
    g.scene.add(pn.obj);
    pn.hp = pn.maxHp; pn.state = 'lower'; pn.t = 0; pn.ox = pn.oz = pn.vox = pn.voz = 0; pn.drop = 6; pn.hitT = 0;
    pn.ph = U.rand(0, TAU);
  }
  function pnBase(g, pn, t) {
    const s = g.state, k = s.o.wild ? 1.35 : 1;
    const rx = pn.rail0 + Math.sin(t * 0.32 * k + pn.ph) * pn.railA;
    return {
      ax: rx,
      x: rx + Math.sin(t * 1.7 * k + pn.ph * 2) * 1.6 * k,
      z: -1 + Math.sin(t * 1.1 * k + pn.ph) * 4.2,
      y: 2.3 + Math.sin(t * 0.9 * k + pn.ph) * 0.8,
    };
  }
  function pnSpill(g, x, y, z, n, big) {
    const s = g.state;
    for (let i = 0; i < n; i++) {
      const r = Math.random(); const kind = big && i < 2 ? 5 : r < 0.06 ? 5 : r < 0.3 ? 2 : 1;
      const obj = makeCandy(kind); obj.scale.setScalar(1.4); g.add(obj);
      const a = U.rand(0, TAU), sp = U.rand(2, big ? 7 : 5);
      s.candy.push({ obj, kind, x, y, z, vx: Math.cos(a) * sp, vz: Math.sin(a) * sp, vy: U.rand(3, 7), age: 0, rot: U.rand(0, TAU) });
    }
    while (s.candy.length > 70) { const c = s.candy.shift(); g.remove(c.obj); }
  }
  MM.register({
    id: 'pinata-party', name: 'Piñata Party', emoji: '🪅', hue: 320, music: 'funky', three: true,
    tag: 'Whack it, grab the candy!',
    desc: 'A piñata swings around the party! Run under it and WHACK it to knock candy out, then scoop the candy up. Lollipops are worth 2, gold stars 5. Break it for a SMASH bonus!',
    controls: 'Move · Action = WHACK (bonk others to make them drop candy)',
    goal: 'Most candy points wins!',
    duration: 35, rankBy: 'score',
    maps: [
      pinataMap('Backyard Fiesta', 'day', 'grass', {
        hp: 9,
        decor(g, w) {
          edgeRing(g, { x0: -15, x1: 15, z0: -9.5, z1: 9.5 }, () => g.props.fence(2.4, { color: '#f2e6d0' }), 2.4);
          for (let i = 0; i < 10; i++) { const b = g.props.balloon(); b.scale.setScalar(1.3); g.add(b, U.choice([-1, 1]) * U.rand(14, 16), 0, U.rand(-9, 8)); }
          w.scatter(() => g.props.tree({ scale: U.rand(1.5, 2.3) }), 18, 19, 32);
          g.add(g.props.house({ w: 6, d: 4, h: 3.2, color: '#ffe0b0', roof: '#c0392b' }), -9, 0, -13);
          for (const x of [7, 11]) { const tb = new T.Group(); const top = W3.mesh(W3.geo('pn-tabletop', () => new T.CylinderGeometry(1.1, 1.1, 0.1, 16)), W3.mat('#ff8fa3')); top.position.y = 0.9; tb.add(top); const leg = W3.mesh(W3.geo('pn-tableleg', () => new T.CylinderGeometry(0.08, 0.1, 0.9, 6)), W3.mat('#dddddd')); leg.position.y = 0.45; tb.add(leg); const cake = W3.mesh(W3.geo('pn-cake', () => new T.CylinderGeometry(0.45, 0.45, 0.45, 16)), W3.mat('#fff1f5')); cake.position.y = 1.18; tb.add(cake); g.add(tb, x, 0, -11.5); }
          w.clouds(7, 14);
        },
      }),
      pinataMap('Beach Bash', 'sunset', 'sand', {
        hp: 6, two: true, scale: 0.82, post: '#a0703c',
        decor(g, w) {
          w.liquid('water', 260, -0.25).position.z = -40;
          w.scatter(() => g.props.palm({ scale: U.rand(1.3, 1.8) }), 14, 17, 26);
          for (let i = 0; i < 6; i++) { const um = new T.Group(); const pole = W3.mesh(W3.geo('pn-upole', () => new T.CylinderGeometry(0.05, 0.05, 2.4, 6)), W3.mat('#ffffff')); pole.position.y = 1.2; um.add(pole); const top = W3.mesh(W3.geo('pn-utop', () => new T.ConeGeometry(1.3, 0.6, 8)), W3.mat(PCOLS[i])); top.position.y = 2.5; um.add(top); g.add(um, (i % 2 ? 1 : -1) * U.rand(15, 17), 0, -8 + i * 3); }
          for (let i = 0; i < 8; i++) { const b = new T.Mesh(W3.geo('pn-ball', () => new T.SphereGeometry(0.4, 12, 8)), W3.mat(PCOLS[i % 6], { flat: false })); b.position.set(U.choice([-1, 1]) * U.rand(14.5, 18), 0.4, U.rand(-9, 9)); w.scene.add(b); }
        },
      }),
      pinataMap('Lantern Night', 'night', 'tiles', {
        hp: 10, star: true, wild: true, post: '#5a3a2a', tint: '#c9b8d8',
        decor(g, w) {
          nightLift(w, 0.95, 0.55);
          const lc = ['#ff6b6b', '#ffd23f', '#ff9f1c', '#ff8fc8'];
          for (let i = 0; i < 12; i++) {
            const x = -12 + i * 2.2, y = 7.4 - Math.sin(i / 11 * Math.PI) * 0.6;
            const l = new T.Mesh(W3.geo('pn-lantern', () => new T.SphereGeometry(0.35, 12, 8)), W3.mat(lc[i % 4], { emissive: lc[i % 4], ei: 1.2, flat: false })); l.scale.y = 1.3; l.position.set(x, y, -0.6); w.scene.add(l);
            const gl = glow(lc[i % 4], 2.2, 0.5); gl.position.copy(l.position); w.scene.add(gl);
          }
          w.point('#ffb36b', 1.2, 26, -7, 6, 0); w.point('#ff8fc8', 1.2, 26, 7, 6, 0);
          for (let i = 0; i < 14; i++) { const t = g.props.torch(); t.scale.setScalar(1.6); const a = i / 14 * TAU; g.add(t, Math.cos(a) * 15.5, 0, Math.sin(a) * 9.8); }
          w.scatter(() => g.props.pine({ scale: U.rand(1.5, 2.5) }), 20, 19, 32);
          moon(g, w);
        },
      }),
    ],
    init(g) {
      const s = g.state; s.candy = []; s.pns = [];
      const o = s.o;
      const n = o.two ? 2 : 1;
      for (let i = 0; i < n; i++) {
        const pn = { maxHp: o.hp, rail0: n === 1 ? 0 : (i ? 6 : -6), railA: n === 1 ? 7 : 4.5 };
        s.pns.push(pn); pnNew(g, pn); pn.drop = 0; pn.state = 'swing';
        const rope = new T.Mesh(W3.geo('pn-rope', () => { const ge = new T.CylinderGeometry(0.025, 0.025, 1, 5); ge.translate(0, 0.5, 0); return ge; }), W3.mat('#f2e6d0')); g.scene.add(rope); pn.rope = rope;
        const shadow = blobShadow(g, 0.8); pn.shadow = shadow;
      }
      g.spawnCircle(0, 1.5, 4.5);
      for (const p of g.players) { p.bat = hold(p, makeBat(p.color), 0.5, 0.45, 0.1); p.swingT = 0; p.swingCd = 0; p.bonkCd = 0; }
    },
    update(g, dt) {
      const s = g.state;
      const up = new T.Vector3(0, 1, 0), dir = new T.Vector3();
      // piñatas
      for (const pn of s.pns) {
        pn.t += dt; pn.hitT -= dt;
        const b = pnBase(g, pn, g.t);
        pn.vox += (-18 * pn.ox - 2.2 * pn.vox) * dt; pn.voz += (-18 * pn.oz - 2.2 * pn.voz) * dt; pn.ox += pn.vox * dt; pn.oz += pn.voz * dt;
        if (pn.state === 'lower') { pn.drop = Math.max(0, pn.drop - dt * 4); if (pn.drop <= 0) pn.state = 'swing'; }
        pn.x = b.x + pn.ox; pn.z = b.z + pn.oz; pn.y = b.y + pn.drop;
        pn.obj.visible = pn.state !== 'broken';
        pn.obj.position.set(pn.x, pn.y, pn.z);
        pn.obj.rotation.y = Math.sin(g.t * 0.8 + pn.ph) * 1.2 + pn.ox * 0.3;
        pn.obj.rotation.z = -pn.vox * 0.05; pn.obj.rotation.x = pn.voz * 0.05;
        const sq = pn.hitT > 0 ? 1 + Math.sin(pn.hitT * 40) * 0.12 : 1; const sc = (s.o.scale || 1) * 1.45;
        pn.obj.scale.set(sc * sq, sc / sq, sc * sq);
        // rope from the beam to the piñata
        const top = new T.Vector3(b.ax, 8, -1), end = new T.Vector3(pn.x, pn.y + 0.45 * sc, pn.z);
        dir.subVectors(end, top); const len = dir.length();
        pn.rope.position.copy(top); pn.rope.scale.set(1, pn.state === 'broken' ? len * 0.5 : len, 1); pn.rope.quaternion.setFromUnitVectors(up, dir.normalize());
        pn.shadow.position.set(pn.x, 0.03, pn.z); pn.shadow.scale.setScalar(pn.state === 'broken' ? 0.001 : 0.9 - pn.y * 0.08);
        if (pn.state === 'broken') { pn.wait -= dt; if (pn.wait <= 0) { pnNew(g, pn); g.sfx('spin'); } }
      }
      for (const p of g.players) {
        g.tickTimers(p, dt);
        p.swingCd -= dt; p.swingT -= dt; p.bonkCd -= dt;
        g.move(p, dt, { speed: 7.2 });
        g.physics(p, dt);
        g.bound(p, { x0: -13.4, x1: 13.4, z0: -8.6, z1: 8.6 }, 0.3);
        // bat pose: resting on the shoulder, chop forward when swinging
        const k = p.swingT > 0 ? 1 - p.swingT / 0.28 : -1;
        p.bat.rotation.x = k >= 0 ? U.lerp(-2.4, 1.6, Math.min(1, k * 1.6)) : -0.5;
        p.bat.rotation.z = -0.25;
        p.mood = p.stun > 0 ? 'dizzy' : p.swingT > 0 ? 'angry' : p.gotT > 0 ? 'grin' : 'happy';
        p.gotT = (p.gotT || 0) - dt;
        if (p.in.ap && p.swingCd <= 0 && p.stun <= 0) {
          p.swingCd = 0.42; p.swingT = 0.28; g.sfx('whoosh');
          const f = fwd(p), hx = p.x + f.x * 0.75, hz = p.z + f.z * 0.75;
          let hit = false;
          for (const pn of s.pns) {
            if (pn.state !== 'swing') continue;
            if (Math.hypot(pn.x - hx, pn.z - hz) < 1.5 && pn.y < 2.75) {
              hit = true; pn.hp--; pn.hitT = 0.3;
              const n = U.norm(pn.x - p.x, pn.z - p.z); pn.vox += n.x * 7; pn.voz += n.y * 7;
              g.sfx('hit'); g.shake(5);
              g.burst(pn.x, pn.y, pn.z, PCOLS, 14, { speed: 5, life: 0.7, size: 0.12, gravity: 6 });
              if (pn.hp <= 0) {
                pn.state = 'broken'; pn.wait = 2.6;
                g.addScore(p, 3, { x: pn.x, y: pn.y + 1.6, z: pn.z }); g.pop(pn.x, pn.y + 2.4, pn.z, 'SMASH!', p.color.light, 48);
                g.sfx('boom'); g.sfx('fanfare'); g.shake(12); g.confetti(pn.x, pn.y, pn.z, 80);
                g.burst(pn.x, pn.y, pn.z, PCOLS, 40, { speed: 8, life: 1.1, size: 0.2, gravity: 10 });
                pnSpill(g, pn.x, pn.y, pn.z, 16, true);
              } else pnSpill(g, pn.x, pn.y - 0.3, pn.z, U.randi(2, 3));
            }
          }
          if (!hit) {
            for (const q of g.players) {
              if (q === p || q.bonkCd > 0) continue;
              if (Math.hypot(q.x - hx, q.z - hz) < 0.95) {
                q.stun = 0.8; q.bonkCd = 1.4; g.knock(q, q.x - p.x, q.z - p.z, 9);
                const drop = Math.min(q.score, 2); q.score -= drop;
                for (let i = 0; i < drop; i++) { const obj = makeCandy(1); g.add(obj); const a = U.rand(0, TAU); s.candy.push({ obj, kind: 1, x: q.x, y: 1, z: q.z, vx: Math.cos(a) * 4, vz: Math.sin(a) * 4, vy: 6, age: 0, rot: 0 }); }
                g.pop(q.x, 2.2, q.z, drop ? '-' + drop : 'BONK!', '#ff8fa3', 32); g.sfx('hit'); g.shake(5);
              }
            }
          }
        }
      }
      g.collide(0.5, 0.25);
      // candy
      for (let i = s.candy.length - 1; i >= 0; i--) {
        const c = s.candy[i]; c.age += dt;
        c.vy -= 20 * dt; c.x += c.vx * dt; c.z += c.vz * dt; c.y += c.vy * dt;
        if (c.y <= 0) { c.y = 0; c.vy = Math.abs(c.vy) > 2.5 ? -c.vy * 0.4 : 0; c.vx *= 0.6; c.vz *= 0.6; }
        if (Math.abs(c.x) > 13.5) { c.x = Math.sign(c.x) * 13.5; c.vx = -c.vx * 0.5; } if (Math.abs(c.z) > 8.7) { c.z = Math.sign(c.z) * 8.7; c.vz = -c.vz * 0.5; }
        c.rot += dt * (c.y > 0 ? 8 : 1.5);
        c.obj.position.set(c.x, c.y, c.z); c.obj.rotation.y = c.rot;
        let took = false;
        if (c.age > 0.35 && c.y < 0.8) {
          for (const p of g.players) {
            if (p.stun > 0) continue;
            if (Math.hypot(p.x - c.x, p.z - c.z) < 0.85) {
              g.addScore(p, c.kind, { x: c.x, y: 1.4, z: c.z }); p.gotT = 0.25;
              g.sfx(c.kind >= 5 ? 'good' : 'coin');
              g.burst(c.x, 0.4, c.z, c.kind >= 5 ? ['#ffe27a', '#ffffff'] : c.kind === 2 ? ['#3fa7ff', '#ffffff'] : ['#ff8fc8', '#ffffff'], c.kind >= 5 ? 18 : 7, { speed: 3, life: 0.4, size: 0.09 });
              took = true; break;
            }
          }
        }
        if (took || c.age > 16) { g.remove(c.obj); s.candy.splice(i, 1); }
      }
    },
    bot(g, p) {
      const s = g.state;
      // candy worth grabbing?
      let best = null, bv = -1e9;
      for (const c of s.candy) {
        if (c.age < 0.2) continue;
        const d = Math.hypot(p.x - c.x, p.z - c.z);
        let rival = 1e9; for (const q of g.players) if (q !== p) rival = Math.min(rival, Math.hypot(q.x - c.x, q.z - c.z));
        const v = c.kind * 5 - d * U.lerp(1.6, 1, g.botSkill) - (rival < d * 0.6 ? 4 : 0);
        if (v > bv) { bv = v; best = c; }
      }
      // the piñata
      let pin = null, pd = 1e9;
      for (const pn of s.pns) { if (pn.state !== 'swing') continue; const d = Math.hypot(pn.x - p.x, pn.z - p.z); if (d < pd) { pd = d; pin = pn; } }
      const goCandy = best && (bv > 2 || !pin);
      if (pin && (!goCandy || pd < 2.2)) {
        const lead = U.lerp(0.1, 0.4, g.botSkill);
        const b = pnBase(g, pin, g.t + lead);
        const tx = b.x + pin.ox, tz = b.z + pin.oz;
        const mv = g.steer(p, tx, tz, 0.7);
        const f = fwd(p);
        const inRange = Math.hypot(pin.x - (p.x + f.x * 0.75), pin.z - (p.z + f.z * 0.75)) < 1.35 && pin.y < 2.7;
        return Object.assign(mv, { a: inRange && p.swingCd <= 0 && g.chance(2 + 8 * g.botSkill, 1 / 60) });
      }
      if (goCandy) {
        const rv = g.players.find((q) => q !== p && q.score > 4 && q.bonkCd <= 0 && g.dist(p, q) < 1.3);
        if (rv && Math.random() < 0.04 * g.botSkill && p.swingCd <= 0) return Object.assign(g.steer(p, rv.x, rv.z), { a: true });
        return g.steer(p, best.x, best.z);
      }
      return g.steer(p, 0, 0, 0.5);
    },
  });

  // ===================================================================== FIREFLY NIGHT
  // A night meadow full of fireflies that blink on and off. Swing your net at the glowing ones to fill your lantern.
  function makeNet(col) {
    const g = new T.Group();
    const h = W3.mesh(W3.geo('ff-handle', () => new T.CylinderGeometry(0.03, 0.035, 1.0, 6)), W3.mat('#a0703c')); h.position.y = 0.5; g.add(h);
    const ring = new T.Mesh(W3.geo('ff-ring', () => new T.TorusGeometry(0.28, 0.025, 6, 18)), W3.mat(col.main)); ring.position.y = 1.25; g.add(ring);
    const mesh = new T.Mesh(W3.geo('ff-mesh', () => { const ge = new T.ConeGeometry(0.27, 0.5, 12, 1, true); ge.rotateX(Math.PI / 2); return ge; }), W3.mat('#ffffff', { opacity: 0.45 })); mesh.material.side = T.DoubleSide; mesh.position.set(0, 1.25, -0.25); g.add(mesh);
    ring.rotation.x = 0;
    return g;
  }
  function makeJar() {
    const g = new T.Group();
    const glass = new T.Mesh(W3.geo('ff-jar', () => new T.CylinderGeometry(0.16, 0.16, 0.34, 12)), W3.mat('#cfefff', { opacity: 0.4, rough: 0.1, flat: false })); g.add(glass);
    const lid = W3.mesh(W3.geo('ff-lid', () => new T.CylinderGeometry(0.17, 0.17, 0.06, 12)), W3.mat('#c9a227', { metal: 0.6 })); lid.position.y = 0.2; g.add(lid);
    const gl = glow('#d9ff6b', 0.3, 0.9); g.add(gl); g.userData.glow = gl;
    return g;
  }
  function ffMap(name, o) {
    return {
      name,
      build(g, w) {
        w.setSky('night'); const s = g.state; s.o = o;
        nightLift(w, 0.95, 0.6);
        w.sun.color.set('#b8c8ff');
        const gr = w.ground(o.ground || 'grass', 160, { tile: 3 }); gr.material.color.set(o.tint || '#9ab8c8');
        moon(g, w);
        o.decor(g, w);
        fixedCam(w, [0, 15.5, 15], [0, 0, 1.2]);
      },
    };
  }
  function ffSpawn(g, f, edge) {
    const s = g.state;
    f.x = edge ? U.choice([-1, 1]) * 14 : U.rand(-12, 12); f.z = edge ? U.rand(-7, 7) : U.rand(-7, 7); f.y = U.rand(0.8, 2.4);
    f.vx = f.vz = f.vy = 0; f.tx = U.rand(-12, 12); f.tz = U.rand(-7, 7); f.ty = U.rand(0.7, 2.4);
    f.per = U.rand(2.6, 3.6); f.on = U.rand(1.4, 1.9); f.ph = U.rand(0, 10); f.state = 'fly'; f.t = 0; f.lvl = 0; f.who = null;
    f.obj.visible = true; f.obj.scale.setScalar(f.gold ? 1.5 : 1);
    if (f.gold) { f.on = f.per; }
  }
  const ffLit = (f, t) => ((t + f.ph) % f.per) < f.on;
  MM.register({
    id: 'firefly-night', name: 'Firefly Night', emoji: '✨', hue: 230, music: 'chill', three: true,
    tag: 'Catch the glowing fireflies!',
    desc: 'A warm summer night! Fireflies blink on and off over the meadow, and you can only catch one while it glows. Swing your net to fill your lantern. The golden firefly is worth 3!',
    controls: 'Move · Action = SWING NET',
    goal: 'Most fireflies in your lantern wins!',
    duration: 30, rankBy: 'score',
    maps: [
      ffMap('Moonlit Meadow', {
        decor(g, w) {
          w.scatter(() => g.props.tree({ scale: U.rand(1.5, 2.4), color: U.choice(['#2f6b4a', '#2a5e44', '#3a7a55']) }), 26, 17, 32);
          for (let i = 0; i < 14; i++) { const f = g.props.flowers(14, 1.2); f.position.set(U.rand(-13, 13), 0, U.rand(-8, 8)); w.scene.add(f); }
          // little pond with lily pads
          const pond = flatDisc(g, 2.6, '#1d4f7a', 1, 0.02); pond.position.set(-15.5, 0.02, -6); pond.material = new T.MeshStandardMaterial({ color: '#2a6aa0', roughness: 0.1, metalness: 0.3 });
          for (let i = 0; i < 4; i++) { const lp = flatDisc(g, 0.4, '#3f9d4b', 1, 0.04, 10); lp.position.set(-15.5 + U.rand(-1.5, 1.5), 0.04, -6 + U.rand(-1.5, 1.5)); }
          edgeRing(g, { x0: -14.5, x1: 14.5, z0: -9, z1: 9 }, () => (Math.random() < 0.5 ? g.props.rock({ color: '#6a7088', scale: U.rand(0.6, 1.1) }) : g.props.flowers(8, 0.6)), 2.2);
        },
      }),
      ffMap('Glow Swamp', {
        ground: 'dirt', tint: '#c8d8b0', mud: true,
        decor(g, w) {
          const s = g.state; s.mud = [];
          for (const [x, z, r] of [[-7, -3, 2.2], [6, 3, 2.4], [1, -5.5, 1.6], [-3, 4.5, 1.7], [10, -4, 1.6]]) {
            const m = flatDisc(g, r, '#3b2a1a', 1, 0.02, 24); m.position.set(x, 0.02, z); m.material = new T.MeshStandardMaterial({ color: '#7a5a34', roughness: 0.55, emissive: '#2a1a08', emissiveIntensity: 0.6 }); s.mud.push({ x, z, r });
            for (let k = 0; k < 3; k++) { const b = flatDisc(g, r * U.rand(0.1, 0.18), '#9a7a50', 1, 0.03, 10); b.position.set(x + U.rand(-r, r) * 0.5, 0.03, z + U.rand(-r, r) * 0.5); }
          }
          const cols = ['#4cf0d0', '#ff6bd8', '#9fff5a'];
          const shrooms = [];
          for (let i = 0; i < 22; i++) {
            const c = cols[i % 3], m = g.props.mushroom();
            m.children[1].material = W3.mat(c, { emissive: c, ei: 1.0 });
            const a = U.rand(0, TAU), r = U.rand(14.5, 20); m.position.set(Math.cos(a) * r, 0, Math.sin(a) * r * 0.62); m.scale.multiplyScalar(1.8); w.scene.add(m);
            if (i % 3 === 0) { const gl = glow(c, 2.2, 0.35); gl.position.set(m.position.x, 0.8, m.position.z); w.scene.add(gl); shrooms.push(gl); }
          }
          w.onUpdate((dt, t) => shrooms.forEach((s2, i) => s2.scale.setScalar(2 + Math.sin(t * 2 + i) * 0.4)));
          for (let i = 0; i < 30; i++) { const reed = W3.mesh(W3.geo('ff-reed', () => new T.CylinderGeometry(0.03, 0.04, 1.4, 4)), W3.mat('#4a6a3a')); const a = U.rand(0, TAU), r = U.rand(14, 18); reed.position.set(Math.cos(a) * r, 0.7, Math.sin(a) * r * 0.62); reed.rotation.z = U.rand(-0.2, 0.2); w.scene.add(reed); }
          w.scatter(() => g.props.tree({ scale: U.rand(1.8, 2.6), color: '#2e4e36' }), 18, 21, 32);
        },
      }),
      ffMap('Pine Forest', {
        tint: '#7fa08a', trees: true,
        decor(g, w) {
          const s = g.state; s.trees = [];
          const spots = [[-8, -3], [-3.5, 3.5], [3.5, -2.5], [8, 3], [-10.5, 5], [10.5, -4.5], [0.5, -6.3], [-5.5, -6.5]];
          for (const [x, z] of spots) { const t = g.props.pine({ scale: U.rand(1.05, 1.3) }); g.add(t, x + U.rand(-0.5, 0.5), 0, z + U.rand(-0.4, 0.4)); s.trees.push({ x: t.position.x, z: t.position.z, r: 0.55 }); }
          w.scatter(() => g.props.pine({ scale: U.rand(1.8, 3), snow: false }), 40, 16, 34);
          for (let i = 0; i < 8; i++) { const f = g.props.flowers(10, 1); f.position.set(U.rand(-13, 13), 0, U.rand(-8, 8)); w.scene.add(f); }
          // campfire
          const fire = new T.Group(); for (let i = 0; i < 4; i++) { const log = W3.mesh(W3.geo('ff-log', () => new T.CylinderGeometry(0.1, 0.1, 1.1, 6)), W3.mat('#6b4423')); log.rotation.z = Math.PI / 2; log.rotation.y = i * Math.PI / 4; log.position.y = 0.1; fire.add(log); }
          const fl = new T.Mesh(W3.geo('flame', () => new T.ConeGeometry(0.14, 0.35, 8)), W3.mat('#ffb000', { emissive: '#ff6a00', ei: 2 })); fl.scale.setScalar(2.4); fl.position.y = 0.5; fl.name = 'flame'; fire.add(fl);
          const gl = glow('#ff9a3a', 5, 0.55); gl.position.y = 0.6; fire.add(gl);
          g.add(fire, -14.5, 0, -7.2);
        },
      }),
    ],
    init(g) {
      const s = g.state; s.flies = [];
      const n = 20 + g.players.length * 2;
      for (let i = 0; i < n; i++) {
        const gold = i === 0;
        const obj = new T.Group();
        const core = new T.Mesh(W3.geo('ff-core', () => new T.SphereGeometry(0.09, 8, 6)), W3.mat(gold ? '#ffd23f' : '#d9ff6b', { emissive: gold ? '#ffb000' : '#b8ff3a', ei: 1.5 }));
        obj.add(core);
        const sm = new T.SpriteMaterial({ map: glowTex(), color: gold ? '#ffd23f' : '#c8ff4a', transparent: true, blending: T.AdditiveBlending, depthWrite: false, fog: false });
        const halo = new T.Sprite(sm); halo.scale.setScalar(1.2); obj.add(halo);
        for (const sx of [-1, 1]) { const wing = new T.Mesh(W3.geo('ff-wing', () => new T.PlaneGeometry(0.16, 0.08)), W3.mat('#e8f4ff', { opacity: 0.6 })); wing.position.set(sx * 0.09, 0.05, 0); wing.name = 'wing'; obj.add(wing); }
        g.scene.add(obj);
        const f = { obj, core, halo, gold };
        ffSpawn(g, f, false);
        if (gold) { f.state = 'wait'; f.t = -6; f.obj.visible = false; }
        s.flies.push(f);
      }
      g.spawnCircle(0, 0, 3.5);
      for (const p of g.players) {
        p.net = hold(p, makeNet(p.color), 0.5, 0.35, 0.1);
        p.jar = hold(p, makeJar(), -0.55, 0.4, 0.15);
        p.lamp = g.w.point('#ffe9a0', 0.5, 6, 0, 1.6, 0);
        p.swingT = 0; p.swingCd = 0;
      }
    },
    update(g, dt) {
      const s = g.state, o = s.o;
      for (const p of g.players) {
        g.tickTimers(p, dt);
        p.swingT -= dt; p.swingCd -= dt;
        let inMud = false;
        if (s.mud) for (const m of s.mud) if (Math.hypot(p.x - m.x, p.z - m.z) < m.r) inMud = true;
        p.speedMul = inMud ? 0.5 : 1;
        if (inMud && Math.hypot(p.vx, p.vz) > 1 && Math.random() < dt * 10) g.burst(p.x, 0.1, p.z, ['#5a4028', '#3b2a1a'], 1, { speed: 1.5, life: 0.4, size: 0.1 });
        g.move(p, dt, { speed: 7.2 });
        g.physics(p, dt);
        g.bound(p, { x0: -13.5, x1: 13.5, z0: -8.2, z1: 8.2 }, 0.3);
        if (s.trees) g.solid(p, s.trees);
        const k = p.swingT > 0 ? 1 - p.swingT / 0.3 : -1;
        p.net.rotation.x = k >= 0 ? U.lerp(-1.8, 1.4, k) : -0.35;
        p.mood = p.stun > 0 ? 'dizzy' : p.gotT > 0 ? 'grin' : p.swingT > 0 ? 'wow' : 'happy';
        p.gotT = (p.gotT || 0) - dt;
        const bright = Math.min(1.6, 0.45 + p.score * 0.07);
        p.lamp.intensity = bright; p.lamp.position.set(p.x, 1.8, p.z);
        p.jar.userData.glow.scale.setScalar(0.3 + Math.min(1.6, p.score * 0.09));
        if (p.in.ap && p.swingCd <= 0) {
          p.swingCd = 0.5; p.swingT = 0.3; g.sfx('whoosh');
          const f0 = fwd(p), hx = p.x + f0.x * 0.8, hz = p.z + f0.z * 0.8;
          let got = 0;
          for (const f of s.flies) {
            if (f.state !== 'fly') continue;
            const d = Math.hypot(f.x - hx, f.z - hz);
            if (d < 1.45 && f.y < 3.1) {
              if (f.lvl > 0.45) {
                f.state = 'zip'; f.t = 0; f.who = p; f.sx = f.x; f.sy = f.y; f.sz = f.z;
                const pts = f.gold ? 3 : 1; got += pts;
                g.addScore(p, pts, { x: f.x, y: f.y + 0.8, z: f.z });
                g.burst(f.x, f.y, f.z, f.gold ? ['#ffd23f', '#ffffff'] : ['#d9ff6b', '#ffffff'], f.gold ? 20 : 8, { speed: 2.5, life: 0.5, size: 0.08, gravity: 0 });
              } else if (d < 1.2) {
                const n = U.norm(f.x - p.x, f.z - p.z); f.vx += n.x * 6; f.vz += n.y * 6; f.vy += 2;
              }
            }
          }
          if (got) { g.sfx(got >= 3 ? 'fanfare' : 'ding'); p.gotT = 0.3; }
        }
      }
      g.collide(0.5, 0.2);
      for (const f of s.flies) {
        f.t += dt;
        if (f.state === 'wait') { if (f.t >= 0) { ffSpawn(g, f, true); } continue; }
        if (f.state === 'zip') {
          const p = f.who, k = Math.min(1, f.t / 0.35);
          const jp = { x: p.x, y: 1.0 * (p.scale ?? 1), z: p.z };
          f.obj.position.set(U.lerp(f.sx, jp.x, k), U.lerp(f.sy, jp.y, k) + Math.sin(k * Math.PI) * 0.8, U.lerp(f.sz, jp.z, k));
          f.obj.scale.setScalar((f.gold ? 1.5 : 1) * (1 - k * 0.7));
          if (k >= 1) { f.state = 'wait'; f.t = f.gold ? -6 : -U.rand(0.6, 1.6); f.obj.visible = false; }
          continue;
        }
        // wander + flee
        if (Math.hypot(f.tx - f.x, f.tz - f.z) < 0.8 || Math.random() < dt * 0.3) { f.tx = U.rand(-12.5, 12.5); f.tz = U.rand(-7.5, 7.5); f.ty = U.rand(0.7, 2.5); }
        const n = U.norm(f.tx - f.x, f.tz - f.z), sp = f.gold ? 2.6 : 1.5;
        f.vx += (n.x * sp - f.vx) * dt * 1.5; f.vz += (n.y * sp - f.vz) * dt * 1.5; f.vy += ((f.ty - f.y) * 1.2 - f.vy) * dt * 2;
        for (const p of g.players) {
          const dx = f.x - p.x, dz = f.z - p.z, d = Math.hypot(dx, dz);
          const fr = f.gold ? 3 : 1.9;
          if (d < fr && d > 0.01) { const k = (fr - d) / fr * (f.gold ? 9 : 4.5); f.vx += dx / d * k * dt; f.vz += dz / d * k * dt; }
        }
        const vm = Math.hypot(f.vx, f.vz), vmax = f.gold ? 4.6 : 3.4; if (vm > vmax) { f.vx *= vmax / vm; f.vz *= vmax / vm; }
        f.x += f.vx * dt; f.z += f.vz * dt; f.y += f.vy * dt;
        if (f.x < -13.5 || f.x > 13.5) { f.vx = -f.vx; f.x = U.clamp(f.x, -13.5, 13.5); }
        if (f.z < -8.2 || f.z > 8.2) { f.vz = -f.vz; f.z = U.clamp(f.z, -8.2, 8.2); }
        f.y = U.clamp(f.y, 0.4, 2.8);
        const lit = ffLit(f, g.t);
        f.lvl += ((lit ? 1 : 0) - f.lvl) * Math.min(1, dt * 9);
        f.obj.position.set(f.x, f.y + Math.sin(g.t * 5 + f.ph) * 0.06, f.z);
        f.halo.scale.setScalar(0.25 + f.lvl * (f.gold ? 1.9 : 1.35));
        f.halo.material.opacity = 0.25 + f.lvl * 0.75;
        f.core.scale.setScalar(0.55 + f.lvl * 0.6);
        f.obj.children.forEach((c) => { if (c.name === 'wing') c.rotation.y = Math.sin(g.t * 40 + f.ph) * 0.9 * Math.sign(c.position.x); });
        if (f.gold && Math.random() < dt * 8) g.burst(f.x, f.y, f.z, ['#ffe27a', '#ffffff'], 1, { speed: 0.5, life: 0.5, size: 0.06, gravity: 1 });
      }
    },
    bot(g, p) {
      const s = g.state;
      const sp = 7.2;
      let best = null, bv = -1e9;
      for (const f of s.flies) {
        if (f.state !== 'fly') continue;
        const d = Math.hypot(p.x - f.x, p.z - f.z);
        const arrive = g.t + d / sp * 0.9;
        const litThen = ffLit(f, arrive) || f.gold;
        let rival = 1e9; for (const q of g.players) if (q !== p) rival = Math.min(rival, Math.hypot(q.x - f.x, q.z - f.z));
        const v = (f.gold ? 3 : 1) * 8 - d * U.lerp(1.6, 0.9, g.botSkill) + (litThen ? 4 : -4) * g.botSkill - (rival < d * 0.6 ? 3 : 0);
        if (v > bv) { bv = v; best = f; }
      }
      if (!best) return g.steer(p, 0, 0, 0.5);
      if (p.botT !== best) { p.botT = best; p.botReact = g.reaction(); }
      const lead = U.lerp(0, 0.35, g.botSkill);
      const tx = best.x + best.vx * lead, tz = best.z + best.vz * lead;
      const d = Math.hypot(p.x - tx, p.z - tz);
      const mv = d < 0.5 ? { x: 0, y: 0 } : g.steer(p, tx, tz, 0.7);
      const f0 = fwd(p);
      const near = Math.hypot(best.x - (p.x + f0.x * 0.8), best.z - (p.z + f0.z * 0.8)) < 1.25;
      const lit = best.lvl > 0.6 || (g.botSkill < 0.5 && Math.random() < 0.3);
      return Object.assign(mv, { a: near && lit && p.swingCd <= 0 && g.chance(3 + 9 * g.botSkill, 1 / 60) });
    },
  });

  // ===================================================================== TREASURE DIG
  // A beach full of buried loot. Stand on a sand pile and mash to dig. Sparkles = gems, bubbles = a grumpy crab, some piles hide bombs!
  const LOOT = {
    coin: { pts: 1, col: '#ffcc22' }, coins: { pts: 2, col: '#ffcc22' }, gem: { pts: 3, col: '#4cc9f0' }, crown: { pts: 5, col: '#ffd23f' },
    crab: { pts: 0, col: '#ff5a3a' }, bomb: { pts: 0, col: '#22222e' },
  };
  function rollLoot(cue) {
    const r = Math.random();
    if (cue === 'sparkle') return r < 0.6 ? 'gem' : 'crown';
    if (cue === 'bubble') return r < 0.75 ? 'crab' : 'coins';
    return r < 0.38 ? 'coin' : r < 0.66 ? 'coins' : r < 0.9 ? 'bomb' : 'gem';
  }
  function makeLoot(k) {
    if (k === 'gem') { const gm = W3.props.gem('#4cc9f0'); gm.children[0].position.y = 0; return gm; }
    if (k === 'crown') {
      const g = new T.Group(); const gold = W3.mat('#ffcc22', { rough: 0.25, metal: 0.8, emissive: '#6a4a00', ei: 0.5 });
      const band = W3.mesh(W3.geo('td-cband', () => new T.CylinderGeometry(0.35, 0.35, 0.2, 16, 1, true)), gold); band.material.side = T.DoubleSide; g.add(band);
      for (let i = 0; i < 5; i++) { const sp = W3.mesh(W3.geo('td-cspike', () => new T.ConeGeometry(0.09, 0.25, 6)), gold); const a = i / 5 * TAU; sp.position.set(Math.cos(a) * 0.33, 0.2, Math.sin(a) * 0.33); g.add(sp); }
      const j = W3.mesh(W3.geo('td-cj', () => new T.SphereGeometry(0.07, 8, 6)), W3.mat('#ff3b6b', { emissive: '#7a0020', ei: 0.6 })); j.position.set(0, 0.02, 0.35); g.add(j);
      return g;
    }
    if (k === 'bomb') { const b = W3.props.bomb(); b.children.forEach((c) => { c.position.y -= 0.35; }); return b; }
    const g = new T.Group();
    const n = k === 'coins' ? 3 : 1;
    for (let i = 0; i < n; i++) { const c = W3.props.coin(); c.children[0].position.set((i - (n - 1) / 2) * 0.35, i === 1 ? 0.15 : 0, 0); c.children[0].rotation.y = i * 0.4; g.add(c); }
    return g;
  }
  function makeCrab() {
    const g = new T.Group(); const m = W3.mat('#ff5a3a', { rough: 0.4, flat: false });
    const body = W3.mesh(W3.geo('td-crab', () => new T.SphereGeometry(0.4, 14, 10)), m); body.scale.set(1.2, 0.55, 0.9); body.position.y = 0.3; g.add(body);
    for (const sx of [-1, 1]) {
      const claw = W3.mesh(W3.geo('td-claw', () => new T.SphereGeometry(0.16, 10, 8)), m); claw.scale.set(1.2, 0.8, 0.8); claw.position.set(sx * 0.55, 0.35, 0.3); claw.name = 'claw'; g.add(claw);
      const stalk = W3.mesh(W3.geo('td-stalk', () => new T.CylinderGeometry(0.025, 0.025, 0.2, 5)), m); stalk.position.set(sx * 0.12, 0.6, 0.2); g.add(stalk);
      const eye = new T.Mesh(W3.geo('td-eye', () => new T.SphereGeometry(0.06, 8, 6)), W3.mat('#ffffff')); eye.position.set(sx * 0.12, 0.72, 0.2); g.add(eye);
      const pup = new T.Mesh(W3.geo('td-pup', () => new T.SphereGeometry(0.03, 6, 5)), W3.mat('#15122a')); pup.position.set(sx * 0.12, 0.73, 0.25); g.add(pup);
      for (let i = 0; i < 3; i++) { const leg = W3.mesh(W3.geo('td-leg', () => new T.BoxGeometry(0.32, 0.05, 0.05)), m); leg.position.set(sx * 0.5, 0.15, -0.2 + i * 0.2); leg.rotation.z = sx * -0.5; leg.name = 'leg'; g.add(leg); }
    }
    return g;
  }
  function makeShovel() {
    const g = new T.Group();
    const h = W3.mesh(W3.geo('td-sh', () => new T.CylinderGeometry(0.03, 0.03, 0.9, 6)), W3.mat('#a0703c')); h.position.y = 0.45; g.add(h);
    const blade = W3.mesh(W3.geo('td-blade', () => new T.BoxGeometry(0.26, 0.32, 0.04)), W3.mat('#b8c2cc', { metal: 0.7, rough: 0.3 })); blade.position.y = 1.0; g.add(blade);
    g.rotation.x = Math.PI; g.position.y = 1.2;
    return g;
  }
  function tdMap(name, sky, o) {
    return {
      name,
      build(g, w) {
        w.setSky(sky); const s = g.state; s.o = o;
        o.floor(g, w);
        o.decor(g, w);
        fixedCam(w, [0, 15.5, 15], [0, 0, 1.2]);
      },
    };
  }
  function tdNewSpot(g, sp) {
    const s = g.state;
    let x = 0, z = 0;
    for (let k = 0; k < 40; k++) {
      x = U.rand(-12, 12); z = U.rand(-6.8, s.o.tide ? Math.min(6.8, s.tideZ - 1.5) : 6.8);
      if (s.spots.every((q) => q === sp || Math.hypot(q.x - x, q.z - z) > 2.6) && g.players.every((p) => Math.hypot(p.x - x, p.z - z) > 1.4)) break;
    }
    const r = Math.random();
    sp.cue = r < 0.22 ? 'sparkle' : r < 0.4 ? 'bubble' : 'plain';
    sp.loot = rollLoot(sp.cue); sp.need = sp.loot === 'crown' ? 8 : 6; sp.prog = 0;
    sp.x = x; sp.z = z; sp.state = 'mound'; sp.t = 0; sp.rise = 0;
    sp.mound.visible = true; sp.hole.visible = false; sp.ring.visible = false; sp.x1.visible = true;
    sp.mound.position.set(x, 0, z); sp.hole.position.set(x, 0.06, z); sp.ring.position.set(x, 0.07, z); sp.x1.position.set(x, 0.6, z);
  }
  function tdHit(g, p, pts, msg) {
    const lose = Math.min(p.score, pts);
    p.score -= lose; g.pop(p.x, 2.2, p.z, msg + (lose ? ' -' + lose : ''), '#ff8fa3', 32);
  }
  MM.register({
    id: 'treasure-dig', name: 'Treasure Dig', emoji: '🏴‍☠️', hue: 40, music: 'action', three: true,
    tag: 'Dig up the pirate loot!',
    desc: 'The beach is full of buried treasure! Stand on a sand pile and MASH to dig. Sparkly piles hide gems and crowns, bubbling piles hide a grumpy crab, and some piles hide a bomb!',
    controls: 'Move · Mash ACTION on a sand pile = DIG',
    goal: 'Most treasure points wins!',
    duration: 35, rankBy: 'score',
    maps: [
      tdMap('Pirate Cove', 'day', {
        floor(g, w) {
          w.liquid('water', 240, -0.3);
          const isl = w.island('sand', 1, 1, '#d9b877', 'box', 1); isl.scale.set(15.5, 1, 9.6); isl.position.y = -0.48; isl.material[2].color.set('#f0d49a');
        },
        decor(g, w) {
          w.scatter(() => g.props.palm({ scale: U.rand(1.2, 1.7) }), 9, 19, 26);
          for (let i = 0; i < 10; i++) { const st = g.props.star(U.choice(['#ff8f6b', '#ffb36b', '#ff6b9a'])); st.rotation.x = -Math.PI / 2; st.scale.setScalar(0.7); st.position.set(U.choice([-1, 1]) * U.rand(9, 14.5), 0.02, U.rand(-8.5, 8.5)); w.scene.add(st); }
          for (let i = 0; i < 6; i++) g.add(g.props.rock({ color: '#b0a090', scale: U.rand(0.5, 0.9) }), U.choice([-1, 1]) * U.rand(13, 15), 0, U.rand(-8.5, 8.5));
          for (const [x, z] of [[-14.6, -8.8], [14.6, -8.8], [-14.8, 4], [14.8, 6]]) g.add(g.props.palm({ scale: 1.5 }), x, 0, z);
          // shipwreck in the water
          const ship = new T.Group(); const hull = W3.mesh(new T.BoxGeometry(7, 2, 2.6), W3.mat('#7a4a22')); hull.position.y = 0.4; hull.rotation.z = 0.25; ship.add(hull);
          const mast = W3.mesh(new T.CylinderGeometry(0.15, 0.15, 6, 8), W3.mat('#6b4423')); mast.position.set(0.5, 3.4, 0); mast.rotation.z = 0.3; ship.add(mast);
          const sail = W3.mesh(new T.PlaneGeometry(2.6, 2.4), W3.mat('#f2e6d0')); sail.material.side = T.DoubleSide; sail.position.set(1.1, 4.2, 0.1); sail.rotation.z = 0.3; ship.add(sail);
          const fl = g.props.flag('#15122a'); fl.position.set(1.5, 5.8, 0); fl.rotation.z = 0.3; ship.add(fl);
          g.add(ship, 9, -0.4, -15);
          for (let i = 0; i < 6; i++) g.add(g.props.barrel(), U.choice([-1, 1]) * U.rand(13.5, 15), 0, U.rand(-8, 8));
          const chest = g.props.crate({ size: 1.3 }); g.add(chest, -11, 0, -8.6);
          w.clouds(6, 14);
        },
      }),
      tdMap('Tide Pool Bay', 'sunset', {
        tide: true,
        floor(g, w) {
          w.ground('sand', 200, { tile: 3 });
          const s = g.state;
          const sea = new T.Mesh(new T.PlaneGeometry(80, 40), new T.MeshStandardMaterial({ map: W3.surfaceTexture('water', 6), roughness: 0.15, metalness: 0.1, transparent: true, opacity: 0.82 }));
          sea.rotation.x = -Math.PI / 2; sea.position.y = 0.06; w.scene.add(sea); s.sea = sea;
          const foam = new T.Mesh(new T.PlaneGeometry(80, 0.5), basic('#ffffff', 0.8)); foam.rotation.x = -Math.PI / 2; foam.position.y = 0.07; w.scene.add(foam); s.foam = foam;
        },
        decor(g, w) {
          w.scatter(() => g.props.palm({ scale: U.rand(1.2, 1.7) }), 8, 16, 22, 0, -10);
          for (let i = 0; i < 10; i++) g.add(g.props.rock({ color: '#8a7a6a', scale: U.rand(0.8, 1.6) }), U.choice([-1, 1]) * U.rand(14, 17), 0, U.rand(-9, 9));
          for (let i = 0; i < 8; i++) { const sh = W3.mesh(W3.geo('td-shell', () => new T.SphereGeometry(0.18, 8, 6, 0, TAU, 0, Math.PI / 2)), W3.mat(U.choice(['#ffd1dc', '#fff1c0', '#ffc8a0']))); sh.scale.set(1, 0.5, 1); sh.position.set(U.rand(-13, 13), 0, U.rand(-8, -2)); w.scene.add(sh); }
          const hut = g.props.house({ w: 4, d: 3, h: 2.4, color: '#e9c891', roof: '#a0703c' }); g.add(hut, -10, 0, -12.5);
        },
      }),
      tdMap('Frozen Shore', 'snow', {
        ice: 0.45,
        floor(g, w) {
          w.liquid('water', 240, -0.3);
          const isl = w.island('snow', 1, 1, '#cfe0f5', 'box', 1); isl.scale.set(15.5, 1, 9.6); isl.position.y = -0.48; isl.material[2].color.set('#b4c9de');
          for (const [x, z, r] of [[-5, 2, 2.4], [6, -3, 2.8], [-10, -4, 1.8], [10, 4.5, 2]]) { const ice = flatDisc(g, r, '#bfe6ff', 1, 0.05, 24); ice.position.set(x, 0.05, z); ice.material = new T.MeshStandardMaterial({ map: W3.surfaceTexture('ice', 1), color: '#8fcdf5', roughness: 0.1, metalness: 0.2 }); }
        },
        decor(g, w) {
          w.scatter(() => g.props.pine({ snow: true, scale: U.rand(1.3, 2.2) }), 24, 18, 30);
          const igloo = W3.mesh(new T.SphereGeometry(2, 18, 12, 0, TAU, 0, Math.PI / 2), W3.mat('#f4f9ff', { flat: false })); igloo.position.set(-12, 0, -12); w.scene.add(igloo);
          for (let i = 0; i < 5; i++) { const b = W3.mesh(W3.geo('td-berg', () => new T.ConeGeometry(1.5, 2.5, 6)), W3.mat('#e6f4ff')); b.position.set(U.rand(-30, 30), 0.6, U.rand(-30, -14)); b.scale.setScalar(U.rand(1, 2.2)); w.scene.add(b); }
          w.onUpdate((dt) => { if (Math.random() < dt * 30) w.fx.burst(U.rand(-25, 25), 12, U.rand(-25, 10), '#ffffff', 1, { speed: 0.3, life: 5, size: 0.08, gravity: 0.6, drag: 0.2, up: 0 }); });
        },
      }),
    ],
    init(g) {
      const s = g.state; s.spots = []; s.crabs = []; s.bombs = []; s.pops = [];
      s.tideZ = 7;
      for (let i = 0; i < 7; i++) {
        const mound = W3.mesh(W3.geo('td-mound', () => new T.SphereGeometry(0.85, 16, 8, 0, TAU, 0, Math.PI / 2)), W3.mat(s.o.ice ? '#f6fbff' : '#d9a65a', { flat: true, rough: 0.95 }));
        mound.scale.set(1, 0.7, 1); g.scene.add(mound);
        const hole = new T.Mesh(W3.geo('td-hole', () => new T.CircleGeometry(0.6, 18)), W3.mat('#5a4024')); hole.rotation.x = -Math.PI / 2; g.scene.add(hole);
        const ring = new T.Mesh(W3.geo('td-ring0', () => new T.RingGeometry(0.95, 1.1, 32, 1, 0, 0.01)), basic('#ffffff', 0.9)); ring.rotation.x = -Math.PI / 2; g.scene.add(ring);
        const x1 = new T.Group(); for (const r of [0.7, -0.7]) { const b = new T.Mesh(W3.geo('td-x', () => new T.BoxGeometry(0.7, 0.04, 0.12)), W3.mat('#d62828')); b.rotation.y = r; x1.add(b); } g.scene.add(x1);
        const sp = { mound, hole, ring, x1 };
        s.spots.push(sp);
      }
      g.spawnCircle(0, 0, 2.5);
      for (const sp of s.spots) tdNewSpot(g, sp);
      for (const p of g.players) { p.shovel = hold(p, makeShovel(), 0.5, 0.2, 0.25); p.digT = 0; p.pinchCd = 0; }
    },
    update(g, dt) {
      const s = g.state, o = s.o;
      if (o.tide) {
        s.tideZ = 3.2 + Math.cos(g.t * 0.42) * 4;
        s.sea.position.z = s.tideZ + 20; s.foam.position.z = s.tideZ + Math.sin(g.t * 3) * 0.08;
        s.sea.material.map.offset.x = g.t * 0.02;
      }
      for (const p of g.players) {
        g.tickTimers(p, dt);
        p.digT -= dt; p.pinchCd -= dt;
        const wet = o.tide && p.z > s.tideZ;
        p.speedMul = wet ? 0.6 : 1;
        if (wet && Math.hypot(p.vx, p.vz) > 1.5 && Math.random() < dt * 10) g.burst(p.x, 0.15, p.z, ['#bfe8ff', '#ffffff'], 2, { speed: 2, life: 0.4, size: 0.09 });
        g.move(p, dt, { speed: 7, ice: o.ice || 0 });
        g.physics(p, dt);
        g.bound(p, { x0: -14.2, x1: 14.2, z0: -8.6, z1: 8.6 }, 0.3);
        // dig
        let spot = null, bd = 1e9;
        for (const sp of s.spots) { if (sp.state !== 'mound') continue; const d = Math.hypot(p.x - sp.x, p.z - sp.z); if (d < 1.15 && d < bd) { bd = d; spot = sp; } }
        p.onSpot = spot;
        if (p.in.ap && spot && p.stun <= 0) {
          if (o.tide && spot.z > s.tideZ) { g.burst(spot.x, 0.3, spot.z, ['#bfe8ff', '#ffffff'], 4, { speed: 2, life: 0.3, size: 0.08 }); }
          else {
            spot.prog++; p.digT = 0.16; p.squash = 0.22; g.sfx('tick');
            g.burst(spot.x, 0.35, spot.z, o.ice ? ['#ffffff', '#dbe9fb'] : ['#e2c27e', '#cfae6a', '#fff2cc'], 6, { speed: 4, life: 0.45, size: 0.11 });
            if (spot.prog >= spot.need) tdReveal(g, spot, p);
          }
        }
        if (p.shovel) { p.shovel.rotation.x = Math.PI + (p.digT > 0 ? 0.9 : 0.2); }
        p.mood = p.stun > 0 ? 'dizzy' : p.digT > 0 ? 'angry' : p.gotT > 0 ? 'grin' : 'happy';
        p.gotT = (p.gotT || 0) - dt;
      }
      g.collide(0.5, 0.2);
      // spots
      for (const sp of s.spots) {
        sp.t += dt;
        if (sp.state === 'mound') {
          const k = sp.prog / sp.need;
          sp.mound.scale.set(1 - k * 0.3, 0.7 * (1 - k * 0.65), 1 - k * 0.3);
          sp.x1.position.y = 0.6 * (1 - k * 0.65) + 0.01;
          sp.ring.visible = sp.prog > 0;
          if (sp.prog > 0) { const q = Math.min(16, Math.round(k * 16)); sp.ring.geometry = W3.geo('td-ring' + q, () => new T.RingGeometry(0.95, 1.12, 32, 1, Math.PI / 2, Math.max(0.01, q / 16 * TAU))); }
          const under = o.tide && sp.z > s.tideZ;
          if (sp.cue === 'sparkle' && Math.random() < dt * 5) g.burst(sp.x + U.rand(-0.5, 0.5), 0.5, sp.z + U.rand(-0.5, 0.5), ['#ffffff', '#ffe27a', '#bff6ff'], 1, { speed: 1, life: 0.5, size: 0.09, gravity: -0.5 });
          if ((sp.cue === 'bubble' || under) && Math.random() < dt * 5) g.burst(sp.x + U.rand(-0.4, 0.4), 0.35, sp.z + U.rand(-0.4, 0.4), ['#bfe8ff', '#ffffff'], 1, { speed: 0.5, life: 0.7, size: 0.1, gravity: -1.5 });
        } else if (sp.state === 'open') {
          if (sp.t > 2.2) tdNewSpot(g, sp);
        }
      }
      // loot pop-ups
      for (let i = s.pops.length - 1; i >= 0; i--) {
        const pp = s.pops[i]; pp.t += dt;
        pp.obj.position.set(pp.x, 0.3 + Math.min(1, pp.t / 0.35) * 1.4, pp.z); pp.obj.rotation.y += dt * 6;
        if (pp.t > 0.9) { const k = Math.max(0.001, 1 - (pp.t - 0.9) / 0.3); pp.obj.scale.setScalar(k * 1.4); }
        if (pp.t > 1.2) { g.remove(pp.obj); s.pops.splice(i, 1); }
      }
      // bombs
      for (let i = s.bombs.length - 1; i >= 0; i--) {
        const b = s.bombs[i]; b.t += dt;
        b.obj.position.set(b.x, 0.35 + Math.abs(Math.sin(b.t * 12)) * 0.1, b.z); b.obj.scale.setScalar(1.2 + b.t * 0.4);
        if (b.t > 0.9) {
          g.sfx('boom'); g.shake(10);
          g.burst(b.x, 0.5, b.z, ['#ff5a00', '#ffb000', '#555555', '#ffe27a'], 40, { speed: 8, life: 0.8, size: 0.2 });
          for (const p of g.players) { const d = Math.hypot(p.x - b.x, p.z - b.z); if (d < 2.7) { p.stun = 1; g.knock(p, p.x - b.x + 0.01, p.z - b.z, 12); tdHit(g, p, 2, 'BOOM!'); } }
          g.remove(b.obj); s.bombs.splice(i, 1);
        }
      }
      // crabs
      for (let i = s.crabs.length - 1; i >= 0; i--) {
        const c = s.crabs[i]; c.t += dt; c.cd -= dt;
        const tgt = g.nearest(c, g.players.filter((p) => p.stun <= 0));
        if (tgt) { const n = U.norm(tgt.x - c.x, tgt.z - c.z); c.vx += (n.x * 3.2 - c.vx) * dt * 3; c.vz += (n.y * 3.2 - c.vz) * dt * 3; }
        c.x += c.vx * dt; c.z += c.vz * dt;
        c.x = U.clamp(c.x, -14, 14); c.z = U.clamp(c.z, -8.5, 8.5);
        c.obj.position.set(c.x, c.t < 0.3 ? -0.4 + c.t * 1.33 : 0, c.z);
        c.obj.rotation.y = Math.atan2(c.vx, c.vz) + Math.PI / 2 * Math.sin(c.t * 3) * 0.3;
        c.obj.children.forEach((m) => { if (m.name === 'claw') m.position.y = 0.35 + Math.abs(Math.sin(c.t * 10)) * 0.1; if (m.name === 'leg') m.rotation.x = Math.sin(c.t * 25 + m.position.z * 10) * 0.4; });
        for (const p of g.players) {
          if (c.cd > 0 || p.stun > 0 || p.pinchCd > 0) continue;
          if (Math.hypot(p.x - c.x, p.z - c.z) < 0.85) { c.cd = 1; p.pinchCd = 1.5; p.stun = 0.7; g.knock(p, p.x - c.x, p.z - c.z, 7); tdHit(g, p, 1, 'PINCH!'); g.sfx('hit'); g.shake(4); }
        }
        if (c.t > 6.5) { g.burst(c.x, 0.3, c.z, o.ice ? '#ffffff' : '#e2c27e', 12, { speed: 3, life: 0.5, size: 0.12 }); g.remove(c.obj); s.crabs.splice(i, 1); }
      }
    },
    bot(g, p, dt) {
      const s = g.state, o = s.o;
      // run from crabs and lit bombs
      for (const b of s.bombs) if (Math.hypot(p.x - b.x, p.z - b.z) < 3.3 && Math.random() < 0.5 + g.botSkill) return g.flee(p, b.x, b.z);
      for (const c of s.crabs) if (Math.hypot(p.x - c.x, p.z - c.z) < 1.8 + g.botSkill && c.cd <= 0.3) return g.flee(p, c.x, c.z);
      const val = { sparkle: 4.2, plain: U.lerp(1.6, 1.0, g.botSkill), bubble: U.lerp(1.5, -1.5, g.botSkill) };
      let best = null, bv = -1e9;
      for (const sp of s.spots) {
        if (sp.state !== 'mound') continue;
        if (o.tide && sp.z > s.tideZ - 0.6) continue;
        const d = Math.hypot(p.x - sp.x, p.z - sp.z);
        let rival = 0; for (const q of g.players) if (q !== p && Math.hypot(q.x - sp.x, q.z - sp.z) < 1.2) rival++;
        const v = val[sp.cue] * 4 - d * U.lerp(1.3, 0.8, g.botSkill) + sp.prog / sp.need * 3 - rival * 1.5 + (sp === p.botSpot ? 2 : 0);
        if (v > bv) { bv = v; best = sp; }
      }
      p.botSpot = best;
      if (!best) return g.steer(p, 0, -3, 0.5);
      const d = Math.hypot(p.x - best.x, p.z - best.z);
      if (d > 0.7) return g.steer(p, best.x, best.z, 0.5);
      p.mashT = (p.mashT || 0) - dt;
      if (p.mashT <= 0) { p.mashT = 1 / (U.lerp(5, 10, g.botSkill) * 2) * U.rand(0.8, 1.2); p.mashOn = !p.mashOn; }
      return { x: (best.x - p.x) * 0.3, y: (best.z - p.z) * 0.3, a: !!p.mashOn };
    },
  });
  function tdReveal(g, sp, p) {
    const s = g.state;
    sp.state = 'open'; sp.t = 0;
    sp.mound.visible = false; sp.x1.visible = false; sp.ring.visible = false; sp.hole.visible = true;
    g.burst(sp.x, 0.4, sp.z, s.o.ice ? ['#ffffff', '#dbe9fb'] : ['#e2c27e', '#cfae6a'], 24, { speed: 6, life: 0.6, size: 0.14 });
    const k = sp.loot, L = LOOT[k];
    if (k === 'crab') {
      const obj = makeCrab(); g.add(obj, sp.x, 0, sp.z);
      s.crabs.push({ obj, x: sp.x, z: sp.z, vx: 0, vz: 0, t: 0, cd: 0.5 });
      g.pop(sp.x, 2, sp.z, 'CRAB!', '#ff7a5a', 38); g.sfx('bad');
    } else if (k === 'bomb') {
      const obj = makeLoot('bomb'); g.add(obj, sp.x, 0.35, sp.z);
      s.bombs.push({ obj, x: sp.x, z: sp.z, t: 0 });
      g.pop(sp.x, 2, sp.z, 'BOMB! RUN!', '#ff9f43', 38); g.sfx('zap');
    } else {
      g.addScore(p, L.pts, { x: sp.x, y: 2.4, z: sp.z }); p.gotT = 0.4;
      g.sfx(L.pts >= 5 ? 'fanfare' : L.pts >= 3 ? 'good' : 'coin');
      const obj = makeLoot(k); obj.scale.setScalar(1.4); g.add(obj, sp.x, 0.3, sp.z);
      s.pops.push({ obj, x: sp.x, z: sp.z, t: 0 });
      g.burst(sp.x, 1.2, sp.z, [L.col, '#ffffff'], L.pts >= 3 ? 26 : 12, { speed: 4, life: 0.6, size: 0.11 });
      if (L.pts >= 5) g.confetti(sp.x, 1.5, sp.z, 40);
    }
  }
})();
