/* Minigame Mayhem — 3D brain minigames (free roam): count-critters, odd-one-out, tug-of-war, cake-tower,
 * shell-game, musical-chairs, red-light-green-light, mole-whack. See games/README.md for the contract. */
'use strict';
(function () {
  const { U } = MM;
  const TAU = U.TAU, PI = Math.PI;
  const T = window.THREE;
  const W3 = MM.W3;

  // ------------------------------------------------------------------ shared little builders
  const sphG = () => W3.geo('b3-sph', () => new T.SphereGeometry(1, 16, 12));
  const boxG = () => W3.geo('b3-box', () => new T.BoxGeometry(1, 1, 1));
  const cylG = () => W3.geo('b3-cyl', () => new T.CylinderGeometry(1, 1, 1, 18));
  const coneG = () => W3.geo('b3-cone', () => new T.ConeGeometry(1, 1, 14));
  function ball(color, sx, sy, sz, o) { const m = W3.mesh(sphG(), W3.mat(color, Object.assign({ flat: false, rough: 0.55 }, o || {}))); m.scale.set(sx, sy ?? sx, sz ?? sx); return m; }
  function box(color, w, h, d, o) { const m = W3.mesh(boxG(), W3.mat(color, o)); m.scale.set(w, h, d); return m; }
  function cyl(color, r, h, o) { const m = W3.mesh(cylG(), W3.mat(color, Object.assign({ flat: false }, o || {}))); m.scale.set(r, h, r); return m; }
  function cone(color, r, h, o) { const m = W3.mesh(coneG(), W3.mat(color, o)); m.scale.set(r, h, r); return m; }
  function at(m, x, y, z) { m.position.set(x, y, z); return m; }
  function eyes(grp, y, z, sep = 0.12, s = 0.07) {
    for (const sx of [-1, 1]) {
      grp.add(at(ball('#ffffff', s, s * 1.15, s * 0.7, { rough: 0.2 }), sx * sep, y, z));
      grp.add(at(ball('#15122a', s * 0.55, s * 0.65, s * 0.4, { rough: 0.1 }), sx * sep, y, z + s * 0.5));
    }
  }
  // bright surfaces (snow, ice, tiles) blow out under the day/snow lights: tone them down
  const TINT = { snow: '#a9bccf', ice: '#8fb4cf', tiles: '#cdb999', checker: '#e6d6d6' };
  function tint(mesh, surface) { if (TINT[surface]) mesh.material.color.set(TINT[surface]); return mesh; }
  function bounds(p, b) { if (p.x < b.x0) { p.x = b.x0; p.vx = Math.abs(p.vx) * 0.3; } if (p.x > b.x1) { p.x = b.x1; p.vx = -Math.abs(p.vx) * 0.3; } if (p.z < b.z0) { p.z = b.z0; p.vz = Math.abs(p.vz) * 0.3; } if (p.z > b.z1) { p.z = b.z1; p.vz = -Math.abs(p.vz) * 0.3; } }
  // floor-lying (or standing) text label drawn on a canvas; .userData.set(str, color) redraws it
  function label(g, size = 1.6, flat = true, w = 128) {
    const cv = document.createElement('canvas'); cv.width = w; cv.height = 128;
    const tex = new T.CanvasTexture(cv);
    const m = new T.Mesh(new T.PlaneGeometry(size * w / 128, size), new T.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false }));
    if (flat) m.rotation.x = -PI / 2;
    m.renderOrder = 2;
    m.userData.set = (str, color = '#ffffff', fs = 86) => {
      const c = cv.getContext('2d'); c.clearRect(0, 0, w, 128);
      c.font = `900 ${fs}px system-ui, sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round';
      c.lineWidth = 14; c.strokeStyle = 'rgba(20,10,40,0.95)'; c.strokeText(str, w / 2, 70); c.fillStyle = color; c.fillText(str, w / 2, 70);
      tex.needsUpdate = true;
    };
    return m;
  }
  // a banner on the 2D overlay, below the HUD chips
  function banner(c, str, o = {}) {
    const y = o.y ?? 664, size = o.size ?? 38;
    c.font = `900 ${size}px system-ui, sans-serif`;
    const w = c.measureText(str).width + size * 1.3;
    c.fillStyle = o.bg || 'rgba(10,5,30,0.6)'; U.roundRect(c, MM.W / 2 - w / 2, y - size * 0.78, w, size * 1.56, size * 0.55); c.fill();
    if (o.edge) { c.strokeStyle = o.edge; c.lineWidth = 4; c.stroke(); }
    MM.text(c, str, MM.W / 2, y + 2, { size, color: o.color || '#ffffff' });
  }
  function fixedCam(w, pos, look) { w.cam.fixed = { pos, look }; w.cam.minDist = 18; w.cam.maxDist = 24; }
  function hedge(g, w, make, b, step) {
    for (let x = b.x0; x <= b.x1 + 0.01; x += step) { g.add(make(), x, 0, b.z0); g.add(make(), x, 0, b.z1); }
    for (let z = b.z0 + step; z < b.z1 - 0.01; z += step) { g.add(make(), b.x0, 0, z); g.add(make(), b.x1, 0, z); }
  }

  // ================================================================== COUNT CRITTERS
  // Critters stampede through the arena. Count the kind on the podium, then run onto the number pad you think is right.
  function critter(kind) {
    const g = new T.Group(); const b = new T.Group(); g.add(b); g.userData.body = b;
    const legs = (col, y, sx, sz, r = 0.07, h = 0.3) => { for (const [x, z] of [[-sx, sz], [sx, sz], [-sx, -sz], [sx, -sz]]) b.add(at(cyl(col, r, h), x, y, z)); };
    if (kind === 'sheep') {
      legs('#2b2630', 0.15, 0.2, 0.22);
      for (const [x, y, z, r] of [[0, 0.6, 0, 0.36], [-0.2, 0.62, 0.18, 0.26], [0.2, 0.62, 0.18, 0.26], [-0.2, 0.62, -0.2, 0.26], [0.2, 0.62, -0.2, 0.26], [0, 0.82, 0, 0.26]]) b.add(at(ball('#f6f2ea', r, r, r, { rough: 0.9 }), x, y, z));
      b.add(at(ball('#2b2630', 0.18, 0.2, 0.2), 0, 0.72, 0.42)); eyes(b, 0.78, 0.56, 0.08, 0.05);
      for (const sx of [-1, 1]) b.add(at(ball('#2b2630', 0.1, 0.05, 0.06), sx * 0.2, 0.82, 0.4));
    } else if (kind === 'pig') {
      legs('#f08aa8', 0.15, 0.2, 0.22, 0.08);
      b.add(at(ball('#ffa7c4', 0.42, 0.36, 0.5), 0, 0.55, 0));
      const sn = at(cyl('#ff8fb0', 0.13, 0.1), 0, 0.58, 0.5); sn.rotation.x = PI / 2; b.add(sn);
      for (const sx of [-1, 1]) { b.add(at(ball('#7a3550', 0.03, 0.04, 0.02), sx * 0.05, 0.58, 0.56)); const e = at(cone('#ff8fb0', 0.08, 0.16), sx * 0.2, 0.9, 0.25); e.rotation.x = 0.4; b.add(e); }
      eyes(b, 0.72, 0.44, 0.12, 0.055);
    } else if (kind === 'chick') {
      for (const sx of [-1, 1]) b.add(at(cyl('#ff9f1c', 0.035, 0.22), sx * 0.1, 0.11, 0));
      b.add(at(ball('#ffd93b', 0.3, 0.28, 0.32), 0, 0.42, 0)); b.add(at(ball('#ffe25a', 0.2), 0, 0.72, 0.1));
      const bk = at(cone('#ff7a00', 0.06, 0.14), 0, 0.7, 0.32); bk.rotation.x = PI / 2; b.add(bk);
      eyes(b, 0.78, 0.26, 0.08, 0.045);
      for (const sx of [-1, 1]) { const wg = at(ball('#ffc61a', 0.06, 0.15, 0.18), sx * 0.3, 0.45, 0); b.add(wg); }
    } else if (kind === 'penguin') {
      for (const sx of [-1, 1]) b.add(at(ball('#ff9f1c', 0.1, 0.04, 0.15), sx * 0.12, 0.04, 0.08));
      b.add(at(ball('#22232e', 0.32, 0.46, 0.3), 0, 0.5, 0)); b.add(at(ball('#ffffff', 0.24, 0.36, 0.12), 0, 0.46, 0.22));
      const bk = at(cone('#ff9f1c', 0.06, 0.16), 0, 0.72, 0.32); bk.rotation.x = PI / 2; b.add(bk);
      eyes(b, 0.8, 0.24, 0.09, 0.05);
      for (const sx of [-1, 1]) { const f = at(ball('#22232e', 0.06, 0.25, 0.12), sx * 0.33, 0.5, 0); f.rotation.z = sx * 0.3; b.add(f); }
    } else if (kind === 'seal') {
      b.add(at(ball('#8a96a8', 0.3, 0.26, 0.55), 0, 0.28, -0.05)); b.add(at(ball('#9aa6b8', 0.24), 0, 0.55, 0.38));
      b.add(at(ball('#15122a', 0.05), 0, 0.55, 0.62)); eyes(b, 0.64, 0.56, 0.09, 0.05);
      for (const sx of [-1, 1]) { const f = at(ball('#6f7a8c', 0.2, 0.04, 0.1), sx * 0.3, 0.1, 0.2); b.add(f); }
      b.add(at(ball('#6f7a8c', 0.22, 0.04, 0.1), 0, 0.1, -0.6));
    } else if (kind === 'bear') {
      legs('#dfe3ea', 0.15, 0.22, 0.24, 0.1);
      b.add(at(ball('#f2f4f8', 0.42, 0.38, 0.52), 0, 0.52, 0)); b.add(at(ball('#f7f8fb', 0.27), 0, 0.8, 0.42));
      for (const sx of [-1, 1]) b.add(at(ball('#e6e9ef', 0.08), sx * 0.18, 1.02, 0.38));
      b.add(at(ball('#15122a', 0.06, 0.05, 0.05), 0, 0.78, 0.7)); eyes(b, 0.88, 0.64, 0.1, 0.05);
    } else if (kind === 'alien') {
      b.add(at(ball('#5ee05a', 0.36, 0.42, 0.36, { emissive: '#1f6a1c', ei: 0.4 }), 0, 0.5, 0));
      b.add(at(ball('#ffffff', 0.16, 0.16, 0.08), 0, 0.62, 0.32)); b.add(at(ball('#15122a', 0.08, 0.08, 0.04), 0, 0.62, 0.39));
      for (const sx of [-1, 1]) { const a = at(cyl('#3fb83c', 0.025, 0.35), sx * 0.15, 1.0, 0); a.rotation.z = -sx * 0.4; b.add(a); b.add(at(ball('#ff4d6d', 0.07, 0.07, 0.07, { emissive: '#ff0040', ei: 0.6 }), sx * 0.24, 1.17, 0)); }
    } else if (kind === 'jelly') {
      b.add(at(ball('#c77dff', 0.4, 0.34, 0.4, { emissive: '#5a1a9a', ei: 0.45, opacity: 0.9 }), 0, 0.62, 0));
      for (let i = 0; i < 6; i++) { const a = i / 6 * TAU; b.add(at(cyl('#b05cf0', 0.04, 0.4), Math.cos(a) * 0.24, 0.25, Math.sin(a) * 0.24)); }
      eyes(b, 0.68, 0.36, 0.12, 0.06);
    } else { // robo
      legs('#5d6676', 0.12, 0.16, 0.12, 0.05, 0.24);
      b.add(at(box('#ff9f1c', 0.56, 0.42, 0.46), 0, 0.45, 0)); b.add(at(box('#ffb84d', 0.42, 0.3, 0.36), 0, 0.84, 0.02));
      b.add(at(box('#4cc9f0', 0.32, 0.07, 0.02, { emissive: '#00b4ff', ei: 1 }), 0, 0.86, 0.21));
      b.add(at(cyl('#5d6676', 0.02, 0.24), 0, 1.1, 0)); b.add(at(ball('#ff4d6d', 0.06, 0.06, 0.06, { emissive: '#ff0040', ei: 0.8 }), 0, 1.23, 0));
    }
    return g;
  }
  const CC = { B: { x0: -12.5, x1: 12.5, z0: -6.2, z1: 6.5 }, PICK: 4.4, SHOW: 1.7, REVEAL: 2.3, WAVES: 3 };
  function ccMap(name, sky, surface, kinds, opts) {
    return {
      name,
      build(g, w) {
        w.setSky(sky);
        const s = g.state; s.kinds = kinds; s.ice = opts.ice || 0; s.moon = !!opts.moon;
        tint(w.ground(surface, 160, { tile: 3 }), surface);
        opts.decor(g, w);
        // podium at the back showing which critter to count
        const pod = new T.Group();
        pod.add(at(cyl('#ffffff', 1.3, 0.5), 0, 0.25, 0)); pod.add(at(cyl(opts.podium || '#ffcf33', 1.15, 0.52), 0, 0.27, 0));
        g.add(pod, 0, 0, -8.6); s.podium = pod;
        w.point('#fff3c4', 0.9, 10, 0, 5, -7);
        // number pads
        s.pads = [];
        for (let i = 0; i < 5; i++) {
          const grp = new T.Group();
          grp.add(at(cyl('#ffffff', 1.55, 0.14), 0, 0.07, 0));
          const top = W3.mesh(cylG(), new T.MeshStandardMaterial({ color: ['#ff4d6d', '#3fa7ff', '#4ee07a', '#ffcf33', '#c77dff'][i], roughness: 0.5, emissive: '#000000' }));
          top.scale.set(1.38, 0.16, 1.38); top.position.y = 0.08; grp.add(top);
          const lab = label(g, 2.0); lab.position.y = 0.18; grp.add(lab);
          grp.scale.setScalar(0.001); g.add(grp, 0, 0, 0);
          s.pads.push({ obj: grp, top, lab, x: 0, z: 0, n: 0, k: 0 });
        }
        fixedCam(w, [0, 16.5, 14.5], [0, 0, -0.2]);
      },
    };
  }
  function ccWave(g) {
    const s = g.state;
    for (const c of s.critters || []) g.remove(c.obj);
    s.critters = [];
    const w = s.wave;
    s.target = U.choice(s.kinds);
    s.answer = U.randi(3, 6) + w * 2;
    const decoys = U.randi(3, 5) + w * 2;
    const list = [];
    for (let i = 0; i < s.answer; i++) list.push(s.target.key);
    for (let i = 0; i < decoys; i++) list.push(U.choice(s.kinds.filter((k) => k !== s.target)).key);
    const clumps = w >= 1;
    for (const kind of list) {
      const obj = critter(kind);
      const dir = Math.random() < (w === 0 ? 0.25 : 0.45) ? -1 : 1;
      const cross = U.rand(2.6, 3.4) - w * 0.2;
      let t0 = U.rand(0, 2.6);
      if (clumps && Math.random() < 0.35 && list.length) t0 = Math.round(t0 * 2) / 2;
      const c = { obj, kind, dir, x: -dir * 18, z: U.rand(-5.5, 5.5), v: 36 / cross, t0, ph: U.rand(0, TAU), done: false };
      obj.rotation.y = dir * PI / 2; obj.scale.setScalar(kind === 'bear' ? 1.4 : 1.25);
      obj.position.set(c.x, 0, c.z); g.add(obj, c.x, 0, c.z);
      s.critters.push(c);
    }
    // podium critter
    if (s.podCrit) s.podium.remove(s.podCrit);
    s.podCrit = critter(s.target.key); s.podCrit.scale.setScalar(1.7); s.podCrit.position.y = 0.52; s.podium.add(s.podCrit);
    s.phase = 'show'; s.pt = 0;
    for (const pd of s.pads) pd.k = 0;
  }
  function ccPadPos(g, i) {
    const s = g.state;
    if (s.moon) { const a = s.padA + i / 5 * TAU; return { x: Math.cos(a) * 7.2, z: 0.4 + Math.sin(a) * 4.4 }; }
    return { x: -9.2 + i * 4.6, z: 1.2 };
  }
  MM.register({
    id: 'count-critters', name: 'Count Critters', emoji: '🐑', hue: 100, music: 'chill', three: true,
    tag: 'How many did you see?',
    desc: 'A stampede of critters runs through the field! Count only the kind on the podium, then run onto the number pad with your answer before time is up. Three waves.',
    controls: 'Move · Action = DASH (shove)',
    goal: 'Right answer = 3 points (+1 if you got there first), one off = 1.',
    duration: 45, rankBy: 'score',
    maps: [
      ccMap('Sunny Meadow', 'day', 'grass', [{ key: 'sheep', name: 'SHEEP', col: '#ffffff' }, { key: 'pig', name: 'PIGS', col: '#ffa7c4' }, { key: 'chick', name: 'CHICKS', col: '#ffd93b' }], {
        decor(g, w) {
          hedge(g, w, () => g.props.fence(2.2), { x0: -14.5, x1: 14.5, z0: -10, z1: 8.5 }, 2.2);
          w.scatter(() => g.props.tree({ scale: U.rand(1.2, 1.9) }), 22, 19, 34);
          for (let i = 0; i < 10; i++) g.add(g.props.flowers(10, 1.2), U.rand(-13, 13), 0, U.choice([-9, 7.8]) + U.rand(-0.5, 0.5));
          const barn = g.props.house({ color: '#c0392b', roof: '#6b2a1e', w: 4, h: 2.6, d: 3 }); barn.scale.setScalar(1.4); g.add(barn, -10, 0, -14);
          const hut = g.props.house({ color: '#f6e7c8', roof: '#2e86de' }); hut.scale.setScalar(1.3); g.add(hut, 11, 0, -14);
          w.clouds(8, 14);
        },
      }),
      ccMap('Snowy Hills', 'snow', 'snow', [{ key: 'penguin', name: 'PENGUINS', col: '#bfe3ff' }, { key: 'seal', name: 'SEALS', col: '#c9d3e0' }, { key: 'bear', name: 'POLAR BEARS', col: '#ffffff' }], {
        ice: 0.5, podium: '#7fd3ff',
        decor(g, w) {
          w.scatter(() => g.props.pine({ snow: Math.random() < 0.6, scale: U.rand(1.3, 2.2) }), 34, 17, 36);
          for (let i = 0; i < 9; i++) { const r = g.props.rock({ color: '#b9c9da', scale: U.rand(1.2, 2.4) }); g.add(r, U.choice([-1, 1]) * U.rand(14, 18), 0, U.rand(-10, 8)); }
          for (let i = 0; i < 4; i++) { const sm = new T.Group(); sm.add(at(ball('#ffffff', 0.6), 0, 0.55, 0)); sm.add(at(ball('#ffffff', 0.42), 0, 1.4, 0)); { const nz = at(cone('#ff7a00', 0.07, 0.3), 0, 1.42, 0.45); nz.rotation.x = PI / 2; sm.add(nz); } eyes(sm, 1.55, 0.36, 0.13, 0.06); g.add(sm, [-12, 12, -6, 6][i], 0, i < 2 ? -9.5 : 7.8); }
          w.onUpdate((dt) => { if (Math.random() < dt * 30) w.fx.burst(U.rand(-25, 25), 12, U.rand(-20, 10), '#ffffff', 1, { speed: 0.3, life: 5, size: 0.08, gravity: 0.6, drag: 0.2, up: 0 }); });
        },
      }),
      ccMap('Moon Base', 'space', 'metal', [{ key: 'alien', name: 'ALIENS', col: '#5ee05a' }, { key: 'jelly', name: 'SPACE JELLIES', col: '#c77dff' }, { key: 'robo', name: 'ROBOTS', col: '#ff9f1c' }], {
        moon: true, podium: '#7b6cff',
        decor(g, w) {
          w.scatter(() => g.props.rock({ color: '#8a85a8', scale: U.rand(1.6, 3.5) }), 26, 16, 34);
          const planet = new T.Mesh(new T.SphereGeometry(12, 32, 24), W3.mat('#ff7ab8', { flat: false, emissive: '#6a1a4a', ei: 0.45 })); planet.position.set(34, 20, -80); w.scene.add(planet);
          for (const [x, z] of [[-13.5, -8], [13.5, -8], [-13.5, 7], [13.5, 7]]) { const l = g.props.lamp({ color: '#9ff' }); l.scale.setScalar(1.6); g.add(l, x, 0, z); }
          w.scene.add(new T.AmbientLight('#b9b0ff', 0.35));
          g.gravity = 14;
        },
      }),
    ],
    init(g) {
      const s = g.state; s.wave = 0; s.padA = 0; s.first = null;
      g.spawnLine(4.2, -6, 6);
      for (const p of g.players) { p.pad = -1; p.padT = 0; p.guess = 0; p.wait = 0; p.res = ''; p.wx = p.x; p.wz = p.z; }
      ccWave(g);
    },
    update(g, dt) {
      const s = g.state; s.pt += dt;
      for (const p of g.players) {
        g.tickTimers(p, dt);
        if (p.in.ap) g.dash(p, 12, 1.1);
        g.move(p, dt, { speed: 7, ice: s.ice });
        g.physics(p, dt);
        bounds(p, CC.B);
        p.mood = p.stun > 0 ? 'dizzy' : p.dashT > 0 ? 'angry' : s.phase === 'run' ? 'wow' : p.res === 'yes' ? 'grin' : p.res === 'no' ? 'sad' : 'happy';
      }
      g.collide(0.5, 0.4);
      if (s.podCrit) { s.podCrit.rotation.y += dt * 1.4; s.podCrit.userData.body.position.y = Math.abs(Math.sin(g.t * 4)) * 0.15; }
      // critters
      const solids = [];
      for (const c of s.critters) {
        if (s.phase !== 'run' || s.pt < c.t0) continue;
        c.x += c.dir * c.v * dt; c.ph += dt * c.v * (s.moon ? 0.7 : 1.5);
        const hop = s.moon ? Math.abs(Math.sin(c.ph * 0.5)) * 1.4 : Math.abs(Math.sin(c.ph)) * 0.25;
        c.obj.position.set(c.x, 0, c.z); c.obj.userData.body.position.y = hop;
        if (Math.abs(c.x) > 18.5 && Math.sign(c.x) === c.dir) c.done = true;
        else if (Math.abs(c.x) < 13) solids.push({ x: c.x, z: c.z, r: 0.35 });
        if (!s.moon && Math.random() < dt * 4) w3dust(g, c.x, c.z);
      }
      if (solids.length) for (const p of g.players) g.solid(p, solids);
      // pads
      if (s.moon && s.phase === 'pick') s.padA += dt * 0.4;
      s.pads.forEach((pd, i) => {
        const want = s.phase === 'pick' || s.phase === 'reveal' ? 1 : 0;
        pd.k += (want - pd.k) * Math.min(1, dt * 9);
        const q = ccPadPos(g, i); pd.x = q.x; pd.z = q.z;
        pd.obj.position.set(q.x, 0, q.z); pd.obj.scale.setScalar(Math.max(0.001, pd.k));
        const glow = s.phase === 'reveal' && pd.n === s.answer ? 0.5 + 0.5 * Math.sin(g.t * 12) : 0;
        pd.top.material.emissive.setRGB(glow, glow * 0.8, glow * 0.2);
      });
      if (s.phase === 'show') {
        if (s.pt > CC.SHOW) { s.phase = 'run'; s.pt = 0; g.sfx('go'); }
      } else if (s.phase === 'run') {
        if (s.pt > 1 && s.critters.every((c) => c.done)) {
          s.phase = 'pick'; s.pt = 0; g.sfx('select');
          const base = Math.max(1, s.answer - U.randi(0, 4));
          s.pads.forEach((pd, i) => { pd.n = base + i; pd.lab.userData.set(String(pd.n)); });
          for (const p of g.players) {
            p.pad = -1; p.res = '';
            const r = Math.random(), sk = p.skill;
            const err = r < U.lerp(0.42, 0.93, sk) ? 0 : (Math.random() < 0.5 ? -1 : 1) * (Math.random() < 0.75 ? 1 : 2);
            p.guess = U.clamp(s.answer + err, base, base + 4); p.wait = g.reaction() + U.rand(0.1, 0.7);
          }
        }
      } else if (s.phase === 'pick') {
        for (const p of g.players) {
          let on = -1;
          s.pads.forEach((pd, i) => { if (Math.hypot(p.x - pd.x, p.z - pd.z) < 1.5) on = i; });
          if (on !== p.pad) { p.pad = on; p.padT = g.t; if (on >= 0) { g.sfx('blip'); g.burst(p.x, 0.3, p.z, [p.color.light, '#ffffff'], 6, { speed: 2, life: 0.3, size: 0.1 }); } }
        }
        if (s.pt > CC.PICK) {
          s.phase = 'reveal'; s.pt = 0;
          const good = s.pads.findIndex((pd) => pd.n === s.answer);
          const right = g.players.filter((p) => p.pad === good).sort((a, b) => a.padT - b.padT);
          for (const p of g.players) {
            const n = p.pad >= 0 ? s.pads[p.pad].n : null;
            if (n === s.answer) { p.res = 'yes'; g.addScore(p, p === right[0] ? 4 : 3); if (p === right[0]) g.pop(p.x, 2.6, p.z, 'FIRST!', '#ffe27a', 26); }
            else if (n !== null && Math.abs(n - s.answer) === 1) { p.res = 'close'; g.addScore(p, 1); }
            else { p.res = 'no'; g.pop(p.x, 1.9, p.z, n === null ? 'NO PAD!' : 'MISS', '#ff8fa3', 24); }
          }
          const gp = s.pads[good];
          g.confetti(gp.x, 1, gp.z, 60); g.sfx(right.length ? 'win' : 'lose'); g.shake(4);
        }
      } else if (s.phase === 'reveal') {
        if (s.pt > CC.REVEAL) {
          s.wave++;
          if (s.wave >= CC.WAVES) g.finish();
          else { for (const p of g.players) { p.res = ''; p.pad = -1; } ccWave(g); }
        }
      }
    },
    bot(g, p, dt) {
      const s = g.state;
      if (s.phase === 'pick') {
        if (s.pt < p.wait) return { x: 0, y: 0 };
        const i = s.pads.findIndex((pd) => pd.n === p.guess);
        const pd = s.pads[i];
        if (!pd) return { x: 0, y: 0 };
        const d = Math.hypot(p.x - pd.x, p.z - pd.z);
        const st = g.steer(p, pd.x, pd.z, d < 1.2 ? 0.1 : 0.6);
        if (d < 0.5) return { x: 0, y: 0 };
        // shove a rival off my pad sometimes
        const rival = g.players.find((q) => q !== p && q.pad === i && g.dist(p, q) < 1.3);
        return Object.assign(st, { a: !!rival && d < 1.3 && g.chance(0.5 * p.skill, dt) });
      }
      // wander while watching
      if (Math.hypot(p.x - p.wx, p.z - p.wz) < 0.6 || g.chance(0.25, dt)) { p.wx = U.rand(-9, 9); p.wz = U.rand(2.5, 5.5); }
      const st = g.steer(p, p.wx, p.wz, 0.4);
      return { x: st.x * 0.45, y: st.y * 0.45 };
    },
    hudText(g, p) { const s = g.state; return s.phase === 'pick' && p.pad >= 0 ? `on ${s.pads[p.pad].n} · ${p.score}` : String(p.score); },
    draw(g, c) {
      const s = g.state; const t = s.target; if (!t) return;
      if (s.phase === 'show') banner(c, `Wave ${s.wave + 1}: count the ${t.name}!`, { color: t.col, size: 44, edge: t.col });
      else if (s.phase === 'run') banner(c, `Count the ${t.name}!`, { color: t.col, size: 32 });
      else if (s.phase === 'pick') banner(c, `How many ${t.name}? Run to the number!  ${Math.max(1, Math.ceil(CC.PICK - s.pt))}`, { color: '#ffe27a', size: 32 });
      else banner(c, `There were ${s.answer} ${t.name}!`, { color: '#ffe27a', size: 42, edge: '#ffe27a' });
    },
  });
  function w3dust(g, x, z) { g.w.fx.dust(x, z, 1); }

  // ================================================================== ODD ONE OUT
  // A field of look-alike things; one is different. Run to it and grab it before anyone else.
  const OO = { B: { x0: -12.5, x1: 12.5, z0: -7, z1: 7 } };
  function ooItem(spec, style) {
    const grp = new T.Group(); const inner = new T.Group(); grp.add(inner); grp.userData.inner = inner;
    let y0 = 0;
    if (style === 'market') { grp.add(at(box('#b57b45', 1.1, 0.55, 1.1), 0, 0.275, 0)); grp.add(at(box('#8a5530', 1.16, 0.08, 1.16), 0, 0.56, 0)); y0 = 0.6; }
    else if (style === 'cave') { grp.add(at(ball('#4a4560', 0.6, 0.22, 0.6, { flat: true }), 0, 0.08, 0)); y0 = 0.35; }
    else { grp.add(at(cyl('#ffffff', 0.72, 0.05), 0, 0.03, 0)); y0 = 0.05; }
    inner.position.y = y0;
    const sc = spec.scale, col = spec.color;
    let h = 0;
    if (spec.shape === 'sphere') { inner.add(at(ball(col, 0.42 * sc), 0, 0.42 * sc, 0)); h = 0.84 * sc; }
    else if (spec.shape === 'egg') { inner.add(at(ball(col, 0.33 * sc, 0.47 * sc, 0.33 * sc), 0, 0.47 * sc, 0)); h = 0.94 * sc; }
    else if (spec.shape === 'box') { inner.add(at(box(col, 0.78 * sc, 0.78 * sc, 0.78 * sc), 0, 0.39 * sc, 0)); h = 0.78 * sc; }
    else if (spec.shape === 'cyl') { inner.add(at(cyl(col, 0.42 * sc, 0.7 * sc), 0, 0.35 * sc, 0)); h = 0.7 * sc; }
    else if (spec.shape === 'cone') { inner.add(at(cone(col, 0.45 * sc, 1.0 * sc), 0, 0.5 * sc, 0)); h = 1.0 * sc; }
    else { const m = W3.mesh(W3.geo('b3-oct', () => new T.OctahedronGeometry(0.42)), W3.mat(col, { rough: 0.15, metal: 0.3, emissive: col, ei: 0.4 })); m.scale.set(sc, sc * 1.5, sc); m.position.y = 0.63 * sc; inner.add(m); h = 1.26 * sc; }
    if (spec.band) { const b = at(cyl(spec.bandColor || '#ffffff', (spec.shape === 'box' ? 0.4 : 0.43) * sc, 0.12 * sc), 0, h * 0.5, 0); if (spec.shape === 'box') { b.scale.set(0.8 * sc, 0.13 * sc, 0.8 * sc); b.geometry = boxG(); } inner.add(b); }
    if (spec.top === 'leaf') { inner.add(at(cyl('#6b4423', 0.035, 0.22), 0, h + 0.07, 0)); const lf = at(ball('#3fa34d', 0.16, 0.04, 0.09), 0.12, h + 0.12, 0); lf.rotation.z = 0.5; inner.add(lf); }
    else if (spec.top === 'dot') inner.add(at(ball(spec.topColor || '#ffcf33', 0.14 * sc), 0, h + 0.08 * sc, 0));
    else if (spec.top === 'ring') { const r = W3.mesh(W3.geo('b3-tor', () => new T.TorusGeometry(0.22, 0.06, 8, 20)), W3.mat(spec.topColor || '#ffcf33', { metal: 0.6, rough: 0.3 })); r.rotation.x = PI / 2; r.position.y = h + 0.25; inner.add(r); }
    if (spec.eyes) eyes(inner, h * 0.62, (spec.shape === 'box' ? 0.4 : 0.38) * sc, 0.13 * sc, 0.07 * sc);
    return grp;
  }
  const OO_FAM = {
    market: [
      { shape: 'sphere', color: '#e63946', top: 'leaf' }, { shape: 'sphere', color: '#ff9f1c', top: 'leaf' }, { shape: 'egg', color: '#ffd23f', top: 'none' },
      { shape: 'sphere', color: '#7b2cbf', top: 'leaf' }, { shape: 'egg', color: '#8ac926', top: 'leaf' },
    ],
    toy: [
      { shape: 'box', color: '#3fa7ff', top: 'dot', topColor: '#ffcf33', band: true, bandColor: '#ffffff', eyes: true },
      { shape: 'cyl', color: '#ff4d6d', top: 'none', band: true, bandColor: '#ffe27a' },
      { shape: 'cone', color: '#4ee07a', top: 'dot', topColor: '#ffffff' },
      { shape: 'sphere', color: '#ffcf33', top: 'none', eyes: true },
    ],
    cave: [
      { shape: 'gem', color: '#4cc9f0', top: 'none', spin: 1 }, { shape: 'gem', color: '#c77dff', top: 'none', spin: 1 },
      { shape: 'gem', color: '#4ee07a', top: 'ring', topColor: '#ffcf33', spin: 1 }, { shape: 'gem', color: '#ff6b9a', top: 'none', spin: 1 },
    ],
  };
  const OO_COLS = ['#e63946', '#3fa7ff', '#4ee07a', '#ffcf33', '#c77dff', '#ff9f1c', '#ffffff', '#ff6b9a'];
  function ooOdd(base, d, style) {
    const o = Object.assign({}, base);
    const ops = ['color', 'scale', 'top'];
    if (style === 'toy') ops.push('band', 'eyes');
    if (style === 'cave' && d >= 1) ops.push('spin', 'spin');
    if (style === 'cave' && d >= 2) ops.push('bob');
    const op = U.choice(ops);
    if (op === 'color') {
      if (d <= 1) o.color = U.choice(OO_COLS.filter((c) => c !== base.color));
      else { const c = new T.Color(base.color); c.offsetHSL(U.choice([-1, 1]) * (d <= 3 ? 0.11 : 0.075), 0, d <= 3 ? 0.06 : 0.03); o.color = '#' + c.getHexString(); }
    } else if (op === 'scale') o.scale = base.scale * (d <= 1 ? 1.45 : d <= 3 ? 1.28 : 1.18) * (Math.random() < 0.3 ? 0.68 : 1);
    else if (op === 'top') o.top = base.top === 'none' ? (style === 'market' ? 'leaf' : 'dot') : 'none';
    else if (op === 'band') o.band = !base.band;
    else if (op === 'eyes') o.eyes = !base.eyes;
    else if (op === 'spin') o.spin = -1;
    else if (op === 'bob') o.bob = true;
    if (op === 'scale' && o.scale < 1 && base.scale < 1) o.scale = base.scale * 1.3;
    o.op = op;
    return o;
  }
  function ooField(g) {
    const s = g.state;
    for (const it of s.items || []) g.remove(it.obj);
    s.items = [];
    const d = s.level;
    const base = Object.assign({ scale: 1, spin: s.style === 'cave' ? 1 : 0 }, U.choice(OO_FAM[s.style]));
    const odd = ooOdd(base, d, s.style);
    const spots = [];
    for (let cx = 0; cx < 6; cx++) for (let rz = 0; rz < 4; rz++) spots.push({ x: -10 + cx * 4 + U.rand(-0.6, 0.6), z: -5.4 + rz * 3.6 + U.rand(-0.5, 0.5) });
    const use = U.shuffle(spots).slice(0, 20);
    const oddI = U.randi(0, use.length - 1);
    use.forEach((pt, i) => {
      const spec = i === oddI ? odd : base;
      const obj = ooItem(spec, s.style);
      const rot = s.style === 'market' ? U.rand(0, TAU) : U.rand(-0.4, 0.4);
      obj.userData.inner.rotation.y = rot;
      obj.scale.setScalar(0.001);
      g.add(obj, pt.x, 0, pt.z);
      s.items.push({ obj, x: pt.x, z: pt.z, odd: i === oddI, spin: spec.spin || 0, bob: !!spec.bob, ph: U.rand(0, TAU), k: 0, wob: 0, delay: i * 0.02 });
    });
    s.phase = 'play'; s.pt = 0; s.oddItem = s.items[oddI];
    for (const p of g.players) {
      p.notice = U.lerp(4.0, 1.1, p.skill) * U.rand(0.7, 1.3) * (1 + 0.12 * Math.min(d, 6));
      p.fool = Math.random() < (1 - p.skill) * 0.35 ? U.choice(s.items.filter((it) => !it.odd)) : null;
      p.look = U.choice(s.items);
    }
  }
  function ooMap(name, sky, surface, style, decor) {
    return {
      name,
      build(g, w) {
        w.setSky(sky); g.state.style = style;
        tint(w.ground(surface, 140, { tile: style === 'toy' ? 7 : 3 }), surface);
        decor(g, w);
        fixedCam(w, [0, 17, 14.5], [0, 0, 0.3]);
      },
    };
  }
  MM.register({
    id: 'odd-one-out', name: 'Odd One Out', emoji: '🔍', hue: 180, music: 'funky', three: true,
    tag: 'Spot the different one!',
    desc: 'A whole field of look-alikes, and ONE of them is different. Run over to it and grab it first! Grab the wrong one and you get dizzy.',
    controls: 'Move · Action = GRAB',
    goal: 'Most finds when time runs out wins!',
    duration: 40, rankBy: 'score',
    maps: [
      ooMap('Fruit Market', 'day', 'tiles', 'market', (g, w) => {
        const cols = ['#ff4d6d', '#ffffff', '#3fa7ff', '#ffffff'];
        for (let i = 0; i < 6; i++) {
          const x = -12.5 + i * 5;
          const stall = new T.Group();
          stall.add(at(box('#a86f3c', 3.6, 1.0, 1.4), 0, 0.5, 0));
          for (const sx of [-1.7, 1.7]) stall.add(at(box('#7a4a22', 0.14, 2.6, 0.14), sx, 1.3, -0.6));
          const awn = at(box(cols[i % 4], 4.0, 0.12, 1.8), 0, 2.6, 0); awn.rotation.x = -0.25; stall.add(awn);
          for (let k = 0; k < 6; k++) stall.add(at(ball(U.choice(['#e63946', '#ff9f1c', '#ffd23f', '#8ac926']), 0.2), -1.4 + k * 0.56, 1.15, U.rand(-0.3, 0.3)));
          g.add(stall, x, 0, -10.2);
        }
        for (const sx of [-1, 1]) for (let z = -6; z <= 6; z += 4) { const b = g.props.barrel(); g.add(b, sx * 14.2, 0, z); }
        w.scatter(() => g.props.house({ scale: 1 }), 10, 26, 40, 0, -12);
        w.clouds(6, 14);
      }),
      ooMap('Toy Room', 'indoor', 'carpet', 'toy', (g, w) => {
        w.scene.add(new T.AmbientLight('#ffe6c8', 0.35));
        w.point('#ffe9c4', 1.2, 30, 0, 9, 2);
        const wall = box('#f3c6a0', 40, 10, 0.4); g.add(wall, 0, 5, -11);
        for (let i = 0; i < 7; i++) { const bl = box(U.choice(['#ff4d6d', '#3fa7ff', '#4ee07a', '#ffcf33']), 1.2, 1.2, 1.2); bl.rotation.y = U.rand(0, 1); g.add(bl, -13 + i * 4.3 + U.rand(-0.5, 0.5), 0.6 + (i % 2) * 1.2, -9.6); }
        for (const sx of [-1, 1]) { for (let k = 0; k < 4; k++) { const b = g.props.balloon(); g.add(b, sx * 14, 0, -6 + k * 4); } }
        const bear = new T.Group(); bear.add(at(ball('#b07040', 1.1, 1.2, 1), 0, 1.2, 0)); bear.add(at(ball('#c08050', 0.8), 0, 2.8, 0.1)); for (const sx of [-1, 1]) bear.add(at(ball('#b07040', 0.3), sx * 0.6, 3.5, 0)); eyes(bear, 2.95, 0.75, 0.25, 0.12); g.add(bear, -11, 0, -9.3);
        const train = new T.Group(); train.add(at(box('#e63946', 2, 1.1, 1.1), 0, 0.85, 0)); train.add(at(box('#3fa7ff', 0.9, 0.9, 1.0), 0.6, 1.8, 0)); for (const sx of [-0.6, 0.6]) for (const sz of [-0.6, 0.6]) { const wh = at(cyl('#222', 0.32, 0.15), sx, 0.32, sz); wh.rotation.x = PI / 2; train.add(wh); } g.add(train, 11, 0, -9.3);
      }),
      ooMap('Crystal Cave', 'night', 'stone', 'cave', (g, w) => {
        hedge(g, w, () => g.props.rock({ color: U.choice(['#4a4560', '#5a5070', '#3a3550']), scale: U.rand(1.8, 2.8) }), { x0: -14.5, x1: 14.5, z0: -9.5, z1: 8.6 }, 1.9);
        for (let i = 0; i < 14; i++) { const gm = g.props.gem(U.choice(['#4cc9f0', '#c77dff', '#4ee07a'])); gm.scale.setScalar(U.rand(1.6, 3.2)); g.add(gm, U.choice([-1, 1]) * U.rand(15.5, 20), -0.3, U.rand(-12, 8)); }
        w.point('#8fe9ff', 1.2, 26, -8, 6, 0); w.point('#d6a2ff', 1.2, 26, 8, 6, 0);
        w.scene.add(new T.AmbientLight('#9fb4ff', 0.45));
        w.onUpdate((dt) => { if (Math.random() < dt * 10) w.fx.burst(U.rand(-13, 13), U.rand(0.5, 3), U.rand(-8, 7), ['#bff6ff', '#e0c3ff'], 1, { speed: 0.4, life: 1.8, size: 0.07, gravity: -0.4, up: 1 }); });
      }),
    ],
    init(g) {
      const s = g.state; s.level = 0;
      g.spawnCircle(0, 0.2, 2.4);
      for (const p of g.players) { p.notice = 2; p.fool = null; p.look = null; p.grabCd = 0; }
      ooField(g);
    },
    update(g, dt) {
      const s = g.state; s.pt += dt;
      const solids = s.items.map((it) => ({ x: it.x, z: it.z, r: s.style === 'market' ? 0.62 : 0.45 }));
      for (const p of g.players) {
        g.tickTimers(p, dt); p.grabCd -= dt;
        g.move(p, dt, { speed: 7.2 });
        g.physics(p, dt);
        bounds(p, OO.B);
        g.solid(p, solids);
        p.mood = p.stun > 0 ? 'dizzy' : s.phase === 'found' ? (s.winner === p ? 'grin' : 'wow') : 'happy';
        if (s.phase === 'play' && p.in.ap && p.stun <= 0 && p.grabCd <= 0) {
          let best = null, bd = 1.45;
          for (const it of s.items) { const d = Math.hypot(p.x - it.x, p.z - it.z); if (d < bd) { bd = d; best = it; } }
          if (best) {
            p.grabCd = 0.25;
            if (best.odd) {
              s.phase = 'found'; s.pt = 0; s.winner = p; s.level++;
              g.addScore(p, 1, { x: best.x, y: 2.4, z: best.z });
              g.sfx('win'); g.confetti(best.x, 1.5, best.z, 50); g.shake(5); p.squash = 0.4;
              g.pop(best.x, 3.2, best.z, 'FOUND IT!', p.color.light, 34);
            } else {
              p.stun = 1.1; best.wob = 1; g.sfx('bad'); g.shake(3);
              g.pop(p.x, 2.2, p.z, 'NOPE!', '#ff8fa3', 28);
              g.burst(best.x, 1, best.z, ['#ff8fa3', '#ffffff'], 10, { speed: 3, life: 0.4, size: 0.1 });
            }
          }
        }
      }
      g.collide(0.5, 0.3);
      for (const it of s.items) {
        it.k = Math.min(1, it.k + dt * 4 * (s.pt > it.delay || s.phase === 'found' ? 1 : 0));
        const inner = it.obj.userData.inner;
        if (it.spin) inner.rotation.y += it.spin * dt * 1.6;
        const bob = it.bob ? Math.sin(g.t * 4.5 + it.ph) * 0.15 : s.style === 'cave' ? Math.sin(g.t * 2.2) * 0.12 : 0;
        it.wob = Math.max(0, it.wob - dt * 2);
        inner.rotation.z = Math.sin(g.t * 30) * it.wob * 0.25;
        if (s.phase === 'found' && it === s.oddItem) {
          const k = Math.min(1, s.pt / 0.35);
          it.obj.position.set(U.lerp(it.x, s.winner.x, k), k * 1.6, U.lerp(it.z, s.winner.z, k));
          inner.rotation.y += dt * 8;
        } else inner.position.y = (inner.userData.y0 ?? (inner.userData.y0 = inner.position.y)) + bob;
        const sc = s.phase === 'found' && it !== s.oddItem ? Math.max(0.001, 1 - Math.max(0, s.pt - 0.6) * 3) : U.easeOutBack(it.k);
        it.obj.scale.setScalar(Math.max(0.001, sc));
      }
      if (s.phase === 'found' && s.pt > 1.25) { g.burst(0, 1, 0, ['#ffffff'], 1, { speed: 1, life: 0.2 }); ooField(g); }
    },
    bot(g, p, dt) {
      const s = g.state;
      if (s.phase !== 'play') return { x: 0, y: 0 };
      const tgt = s.pt > p.notice ? (p.fool || s.oddItem) : p.look;
      if (!tgt) return { x: 0, y: 0 };
      if (s.pt <= p.notice && Math.hypot(p.x - tgt.x, p.z - tgt.z) < 1.6) p.look = U.choice(s.items);
      const d = Math.hypot(p.x - tgt.x, p.z - tgt.z);
      const st = g.steer(p, tgt.x, tgt.z, 0.5);
      const go = s.pt > p.notice ? 1 : 0.5;
      const r = { x: st.x * go, y: st.y * go, a: false };
      if (s.pt > p.notice && d < 1.3) { r.a = Math.random() < 0.5; if (p.fool && p.stun <= 0 && r.a) p.foolUsed = true; }
      if (p.foolUsed && p.stun > 0) { p.fool = null; p.foolUsed = false; p.notice = s.pt + U.lerp(2, 0.6, p.skill); }
      return r;
    },
    draw(g, c) {
      const s = g.state;
      if (s.phase === 'found' && s.winner) banner(c, `${s.winner.name} found it!`, { color: s.winner.color.light, size: 40, edge: s.winner.color.light });
      else if (s.pt < 2) banner(c, s.level === 0 ? 'Find the one that is DIFFERENT!' : `Round ${s.level + 1}: trickier!`, { size: 34, color: '#bff6ff' });
    },
  });

  // ================================================================== TUG OF WAR
  // Everyone holds a rope tied to one knot over a pit. Run away from the knot and MASH to pull. Dragged into the pit = out.
  const TW = { L: 6.6, R: 10.8, SEG: 9 };
  function twMap(name, sky, opts) {
    return {
      name,
      build(g, w) {
        w.setSky(sky);
        const s = g.state; s.ice = opts.ice || 0; s.grow = opts.grow || 0.1; s.pitKind = opts.pit;
        opts.ground(g, w);
        // the pit
        const pitM = new T.MeshStandardMaterial({ map: W3.surfaceTexture(opts.pit === 'lava' ? 'lava' : opts.pit === 'water' ? 'water' : 'dirt', 2), roughness: opts.pit === 'water' ? 0.2 : 0.95, color: opts.pit === 'mud' ? '#7a5a3a' : '#ffffff' });
        if (opts.pit === 'lava') { pitM.emissive = new T.Color('#ff5a00'); pitM.emissiveMap = pitM.map; pitM.emissiveIntensity = 0.9; }
        s.pit = new T.Mesh(new T.CircleGeometry(1, 48), pitM); s.pit.rotation.x = -PI / 2; s.pit.position.y = 0.03; w.scene.add(s.pit);
        s.rim = new T.Mesh(new T.TorusGeometry(1, 0.06, 6, 64), new T.MeshBasicMaterial({ color: opts.rim })); s.rim.rotation.x = PI / 2; s.rim.position.y = 0.06; w.scene.add(s.rim);
        s.bubble = opts.bubble;
        opts.decor(g, w);
        w.cam.minDist = 17; w.cam.maxDist = 22; w.cam.tilt = 0.9;
        w.cam.fixed = { pos: [0, 17.5, 13.5], look: [0, 0, 0.4] };
      },
    };
  }
  MM.register({
    id: 'tug-of-war', name: 'Tug of War', emoji: '🪢', hue: 30, music: 'epic', three: true,
    tag: 'Pull the others into the pit!',
    desc: 'Everyone holds a rope tied to one knot over a pit, and the pit keeps growing. Run AWAY from the knot and mash to heave. Circle around to pull against whoever is winning. Get dragged into the pit and you are out!',
    controls: 'Move = lean away from the knot · Mash ACTION = HEAVE',
    goal: 'Last one out of the pit wins!',
    duration: 45, rankBy: 'survival',
    maps: [
      twMap('Muddy Farm', 'day', {
        pit: 'mud', rim: '#4a3018', bubble: ['#6b4a2a', '#8a6a44'],
        ground(g, w) { w.ground('grass', 160, { tile: 3 }); },
        decor(g, w) {
          for (let i = 0; i < 16; i++) { const a = i / 16 * TAU; const f = g.props.fence(4.4); f.position.set(Math.cos(a) * 12.4, 0, Math.sin(a) * 12.4); f.rotation.y = -a + PI / 2; w.scene.add(f); }
          for (let i = 0; i < 6; i++) { const a = U.rand(0, TAU); const hb = cyl('#e8c35a', 0.7, 1.1, { flat: true }); hb.rotation.z = PI / 2; g.add(hb, Math.cos(a) * U.rand(14, 17), 0.7, Math.sin(a) * U.rand(14, 17) - 2); }
          const barn = g.props.house({ color: '#c0392b', roof: '#5a2a1e', w: 4, h: 3, d: 3.4 }); barn.scale.setScalar(1.6); g.add(barn, -11, 0, -16);
          w.scatter(() => g.props.tree({ scale: U.rand(1.3, 2) }), 18, 18, 34, 0, -6);
          const cr = g.props.crowd(10, 10); g.add(cr, 9, 0, -14.5);
          w.clouds(8, 14);
        },
      }),
      twMap('Lava Pit', 'lava', {
        pit: 'lava', rim: '#ffb000', bubble: ['#ff5a00', '#ffb000', '#ffe27a'], grow: 0.13,
        ground(g, w) { w.liquid('lava', 220, -2.6); w.island('stone', 12.2, 2.6, '#4a2a20'); },
        decor(g, w) {
          for (let i = 0; i < 10; i++) { const a = i / 10 * TAU; const t = g.props.torch(); t.scale.setScalar(1.7); g.add(t, Math.cos(a) * 11.6, 0, Math.sin(a) * 11.6); }
          w.scatter(() => g.props.rock({ color: '#3a2620', scale: U.rand(2, 4) }), 16, 17, 32);
          w.point('#ff7a2a', 1.4, 16, 0, 3, 0);
          w.onUpdate((dt) => { if (Math.random() < dt * 20) w.fx.burst(U.rand(-25, 25), -2.4, U.rand(-25, 10), ['#ffb000', '#ff5a00'], 1, { speed: 0.5, life: 2.5, size: 0.12, gravity: -1.5, up: 1 }); });
        },
      }),
      twMap('Frozen Lake', 'snow', {
        pit: 'water', rim: '#e8f6ff', bubble: ['#bfe8ff', '#ffffff'], ice: 0.55,
        ground(g, w) { tint(w.ground('ice', 160, { tile: 4 }), 'ice'); },
        decor(g, w) {
          w.scatter(() => g.props.pine({ snow: Math.random() < 0.6, scale: U.rand(1.3, 2.2) }), 34, 15, 34);
          for (let i = 0; i < 10; i++) { const r = g.props.rock({ color: '#b9c9da', scale: U.rand(1, 2.2) }); const a = U.rand(0, TAU); g.add(r, Math.cos(a) * U.rand(12.5, 14), 0, Math.sin(a) * U.rand(12.5, 14)); }
          w.onUpdate((dt) => { if (Math.random() < dt * 30) w.fx.burst(U.rand(-25, 25), 12, U.rand(-25, 10), '#ffffff', 1, { speed: 0.3, life: 5, size: 0.08, gravity: 0.6, drag: 0.2, up: 0 }); });
        },
      }),
    ],
    init(g) {
      const s = g.state; s.K = { x: 0, z: 0, vx: 0, vz: 0 }; s.pitR = 2.6;
      const n = g.players.length;
      // knot: a big ball with a flag
      s.knot = new T.Group(); s.knot.add(at(ball('#ff4d6d', 0.42), 0, 0.5, 0)); s.knot.add(at(ball('#ffffff', 0.25, 0.3, 0.25), 0, 0.85, 0));
      const fl = g.props.flag('#ffcf33'); fl.scale.setScalar(0.7); fl.position.y = 0.8; s.knot.add(fl);
      g.add(s.knot, 0, 0, 0);
      s.ropeM = W3.mat('#c9a46a', { rough: 0.9 });
      g.players.forEach((p, k) => {
        const a = -PI / 2 + PI / 4 + k * TAU / n;
        p.x = Math.cos(a) * TW.L; p.z = Math.sin(a) * TW.L;
        Object.assign(p, { heave: 0, fx: 0, fz: 0, botT: 0, botTap: false, rate: U.lerp(3.6, 7.6, p.skill) * U.rand(0.85, 1.15), rest: 0, splashed: false, surgeF: U.rand(0.5, 1.1), surgeP: U.rand(0, TAU) });
        p.rope = [];
        for (let i = 0; i < TW.SEG; i++) { const m = W3.mesh(W3.geo('tw-seg', () => new T.CylinderGeometry(0.07, 0.07, 1, 6)), i === 0 ? W3.mat(p.color.main) : s.ropeM, false); g.scene.add(m); p.rope.push(m); }
      });
    },
    update(g, dt) {
      const s = g.state, K = s.K;
      if (g.t > 7) s.pitR = Math.min(11.5, s.pitR + s.grow * dt * (1 + Math.max(0, g.t - 20) * 0.2));
      let fx = 0, fz = 0;
      for (const p of g.players) {
        if (p.out) { p.y -= dt * 1.2; continue; }
        g.tickTimers(p, dt);
        g.move(p, dt, { speed: 5.6, ice: s.ice });
        g.physics(p, dt);
        let dx = p.x - K.x, dz = p.z - K.z; let d = Math.hypot(dx, dz) || 1;
        const nx = dx / d, nz = dz / d;
        const taut = d >= TW.L - 0.2;
        p.heave *= Math.exp(-3.2 * dt);
        if (p.in.ap) { p.heave = Math.min(3.2, p.heave + 0.75); if (taut) { p.squash = 0.25; if (Math.random() < 0.35) g.sfx('tick'); g.burst(p.x - nx * 0.4, 0.15, p.z - nz * 0.4, '#d8c8a4', 2, { speed: 2, life: 0.35, size: 0.1 }); } }
        const lean = Math.max(0, p.in.x * nx + p.in.y * nz);
        const surge = 1 + 0.3 * Math.sin(g.t * p.surgeF + p.surgeP);
        const pull = taut ? (lean * 1.5 + p.heave * 2.1) * surge * (p.stun > 0 ? 0.3 : 1) : 0;
        p.fx = nx * pull; p.fz = nz * pull; fx += p.fx; fz += p.fz;
        p.face = Math.atan2(-nx, -nz);
        p.mood = pull > 3 ? 'angry' : d < s.pitR + 1.3 ? 'wow' : 'happy';
      }
      // knot moves with the net pull
      K.vx += fx * dt * 1.8; K.vz += fz * dt * 1.8;
      const damp = Math.exp(-2.0 * dt); K.vx *= damp; K.vz *= damp;
      const ks = Math.hypot(K.vx, K.vz); if (ks > 4.5) { K.vx *= 4.5 / ks; K.vz *= 4.5 / ks; }
      K.x += K.vx * dt; K.z += K.vz * dt;
      const kr = Math.hypot(K.x, K.z); if (kr > 3.6) { K.x *= 3.6 / kr; K.z *= 3.6 / kr; const vn = (K.vx * K.x + K.vz * K.z) / kr; if (vn > 0) { K.vx -= vn * K.x / kr; K.vz -= vn * K.z / kr; } }
      s.knot.position.set(K.x, Math.sin(g.t * 6) * 0.05, K.z);
      g.collide(0.5, 0.2);
      for (const p of g.players) {
        if (p.out) continue;
        // rope constraint: you can't get further than L from the knot (being dragged)
        const dx = p.x - K.x, dz = p.z - K.z, d = Math.hypot(dx, dz) || 1;
        if (d > TW.L) { const nx = dx / d, nz = dz / d; p.x = K.x + nx * TW.L; p.z = K.z + nz * TW.L; const vn = p.vx * nx + p.vz * nz; if (vn > 0) { p.vx -= vn * nx; p.vz -= vn * nz; } if (Math.random() < dt * 6) g.w.fx.dust(p.x, p.z, 1); }
        g.bound(p, { r: TW.R }, 0.2);
        p.score = Math.hypot(p.x, p.z) - s.pitR;
        if (Math.hypot(p.x, p.z) < s.pitR - 0.25) {
          g.eliminate(p, { fx: false });
          g.burst(p.x, 0.3, p.z, s.bubble, 40, { speed: 6, life: 1, size: 0.16 });
          g.pop(p.x, 1.8, p.z, 'SPLAT!', p.color.light, 36); g.sfx('splash'); g.shake(8);
          for (const m of p.rope) m.visible = false;
          K.vx -= (p.x - K.x) * 0.3; K.vz -= (p.z - K.z) * 0.3;
        }
      }
      // pit visuals
      s.pit.scale.setScalar(s.pitR); s.rim.scale.setScalar(s.pitR);
      if (Math.random() < dt * 14) { const a = U.rand(0, TAU), r = U.rand(0, s.pitR * 0.9); g.burst(Math.cos(a) * r, 0.1, Math.sin(a) * r, s.bubble, 3, { speed: 1.5, life: 0.6, size: 0.14, gravity: 4, up: 1 }); }
      // ropes: a sagging line of segments from hand to knot
      const v0 = new T.Vector3(), v1 = new T.Vector3(), up = new T.Vector3(0, 1, 0), dir = new T.Vector3();
      for (const p of g.players) {
        if (p.out) continue;
        const ax = p.x, ay = (p.y || 0) + 0.62, az = p.z, bx = K.x, by = 0.55, bz = K.z;
        const d = Math.hypot(ax - bx, az - bz);
        const sag = Math.max(0, TW.L - d) * 0.32 + 0.04;
        for (let i = 0; i < TW.SEG; i++) {
          const t0 = i / TW.SEG, t1 = (i + 1) / TW.SEG;
          v0.set(U.lerp(ax, bx, t0), U.lerp(ay, by, t0) - sag * 4 * t0 * (1 - t0), U.lerp(az, bz, t0));
          v1.set(U.lerp(ax, bx, t1), U.lerp(ay, by, t1) - sag * 4 * t1 * (1 - t1), U.lerp(az, bz, t1));
          const m = p.rope[i];
          dir.subVectors(v1, v0); const len = dir.length();
          m.position.addVectors(v0, v1).multiplyScalar(0.5);
          m.scale.set(1, len + 0.02, 1);
          m.quaternion.setFromUnitVectors(up, dir.normalize());
        }
      }
    },
    bot(g, p, dt) {
      const s = g.state, K = s.K;
      const dx = p.x - K.x, dz = p.z - K.z, d = Math.hypot(dx, dz) || 1;
      const nx = dx / d, nz = dz / d;
      // where should I stand? opposite to everyone else's pull
      let ox = 0, oz = 0; for (const q of g.players) if (q !== p && !q.out) { ox += q.fx; oz += q.fz; }
      const on = Math.hypot(ox, oz);
      let tx = nx, tz = nz;
      if (on > 0.5) { const w = U.lerp(0.15, 0.8, p.skill); tx = U.lerp(nx, -ox / on, w); tz = U.lerp(nz, -oz / on, w); }
      // and away from the pit edge
      const r = Math.hypot(p.x, p.z);
      if (r < s.pitR + 1.6) { tx += p.x / r * 1.5; tz += p.z / r * 1.5; }
      const n = U.norm(tx, tz);
      // mash rhythm
      p.botT -= dt;
      if (p.rest > 0) p.rest -= dt;
      else if (g.chance((1 - p.skill) * 0.5, dt)) p.rest = U.rand(0.3, 0.8);
      if (p.botT <= 0) { p.botT = 1 / (p.rate * 2); p.botTap = !p.botTap; }
      const wob = Math.sin(g.t * 2 + p.i * 3) * (1 - p.skill) * 0.4;
      return { x: n.x + wob * n.y, y: n.y - wob * n.x, a: p.rest <= 0 && p.botTap };
    },
    hudText(g, p) { return p.out ? 'OUT' : p.heave > 1.5 ? 'HEAVE!' : 'PULLING'; },
    draw(g, c) { const s = g.state; if (g.t < 2.5) banner(c, 'Run AWAY from the knot and MASH!', { color: '#ffe27a', size: 34 }); else if (g.t > 7 && g.t < 9) banner(c, 'The pit is growing!', { color: '#ff8fa3', size: 34 }); void s; },
  });

  // ================================================================== CAKE TOWER
  // Grab cake layers from the middle, carry them to your stand and build the tallest cake. Dash into carriers to make them drop theirs!
  const CK = { B: { x0: -12.5, x1: 12.5, z0: -6.8, z1: 6.8 }, H: 0.3, SPOTS: 7, SR: 3.4 };
  const CK_FLAV = [['#f7c6d9', '#ffffff'], ['#7a4a2a', '#ff8fb8'], ['#fff1c9', '#ff8fb8'], ['#b8e6a0', '#ffffff'], ['#ffd36b', '#ffffff'], ['#c9a0ff', '#ffffff'], ['#8a4a2a', '#fff1c9']];
  function cakeLayer(gold) {
    const grp = new T.Group();
    const [base, frost] = gold ? ['#ffcc22', '#fff6c0'] : U.choice(CK_FLAV);
    grp.add(at(cyl(base, 0.72, CK.H, gold ? { metal: 0.6, rough: 0.3, emissive: '#7a5200', ei: 0.3 } : { rough: 0.7 }), 0, CK.H / 2, 0));
    const rim = W3.mesh(W3.geo('ck-rim', () => new T.TorusGeometry(0.7, 0.07, 8, 28)), W3.mat(frost, { flat: false, rough: 0.4 })); rim.rotation.x = PI / 2; rim.position.y = CK.H; grp.add(rim);
    grp.add(at(cyl(frost, 0.68, 0.04), 0, CK.H + 0.01, 0));
    for (let i = 0; i < 5; i++) { const a = i / 5 * TAU + U.rand(0, 1); grp.add(at(box(U.choice(['#ff4d6d', '#3fa7ff', '#4ee07a', '#ffcf33']), 0.08, 0.03, 0.03), Math.cos(a) * 0.4, CK.H + 0.04, Math.sin(a) * 0.4)); }
    if (gold) { grp.add(at(ball('#e0002a', 0.15, 0.15, 0.15, { rough: 0.2 }), 0, CK.H + 0.15, 0)); }
    return grp;
  }
  function ckMap(name, sky, surface, opts) {
    return {
      name,
      build(g, w) {
        w.setSky(sky);
        const s = g.state; s.turn = !!opts.turntable; s.windy = !!opts.windy;
        tint(w.ground(surface, 150, { tile: 3 }), surface);
        // centre piece
        if (opts.turntable) {
          s.table = new T.Group(); s.table.add(at(cyl('#ff8fb8', 4.4, 0.16), 0, 0.08, 0)); s.table.add(at(cyl('#ffffff', 4.0, 0.18), 0, 0.09, 0));
          for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; s.table.add(at(ball(i % 2 ? '#ffcf33' : '#3fa7ff', 0.12), Math.cos(a) * 4.2, 0.2, Math.sin(a) * 4.2)); }
          w.scene.add(s.table);
        } else if (opts.blanket) { const bl = new T.Mesh(new T.CylinderGeometry(4.3, 4.3, 0.06, 40), new T.MeshStandardMaterial({ map: W3.surfaceTexture('checker', 5), roughness: 0.9 })); bl.position.y = 0.03; bl.receiveShadow = true; w.scene.add(bl); }
        else w.scene.add(at(cyl(opts.mat || '#c9a57a', 4.3, 0.06), 0, 0.03, 0));
        opts.centre(g, w);
        opts.decor(g, w);
        fixedCam(w, [0, 17.5, 15.5], [0, 1, 0.3]);
      },
    };
  }
  function ckSpot(g, i) { const s = g.state; const a = i / CK.SPOTS * TAU + (s.rot || 0); return { x: Math.cos(a) * CK.SR, z: Math.sin(a) * CK.SR }; }
  function ckSpawn(g) {
    const s = g.state;
    const free = []; for (let i = 0; i < CK.SPOTS; i++) if (!s.layers.some((l) => l.spot === i && !l.carrier)) free.push(i);
    if (!free.length) return;
    const i = U.choice(free); const gold = Math.random() < 0.12;
    const obj = cakeLayer(gold); const q = ckSpot(g, i);
    g.add(obj, q.x, 0, q.z);
    s.layers.push({ obj, spot: i, gold, x: q.x, y: 3, z: q.z, vx: 0, vy: 0, vz: 0, carrier: null, k: 0, free: 0 });
    g.burst(q.x, 0.6, q.z, ['#ffffff', '#ffd6e8'], 8, { speed: 2.5, life: 0.4, size: 0.1 });
  }
  MM.register({
    id: 'cake-tower', name: 'Cake Tower', emoji: '🎂', hue: 330, music: 'chill', three: true,
    tag: 'Stack the tallest cake!',
    desc: 'Cake layers pop out in the middle. Run over one to pick it up, carry it to your own cake stand and it stacks on top. Dash into someone carrying a layer to make them drop it!',
    controls: 'Move (walk over layers to grab) · Action = DASH',
    goal: 'Tallest cake wins! Golden layers count 3.',
    duration: 35, rankBy: 'score',
    maps: [
      ckMap('Sweet Bakery', 'indoor', 'tiles', {
        centre(g, w) {
          const ov = new T.Group(); ov.add(at(box('#d8d8e0', 2.0, 1.6, 1.6, { metal: 0.5, rough: 0.35 }), 0, 0.8, 0)); ov.add(at(box('#ff9a3a', 1.3, 0.8, 0.05, { emissive: '#ff6a00', ei: 0.9 }), 0, 0.8, 0.81));
          ov.add(at(cyl('#8a8f9e', 0.15, 1.4), 0.6, 2.1, -0.3)); g.add(ov, 0, 0, 0); g.state.centreR = 1.25;
          w.point('#ffb070', 1.2, 10, 0, 1.5, 1.5);
          w.onUpdate((dt) => { if (Math.random() < dt * 4) w.fx.burst(0.6, 2.9, -0.3, ['#ffffff', '#dddddd'], 1, { speed: 0.4, life: 2, size: 0.25, gravity: -1.2, up: 1 }); });
        },
        decor(g, w) {
          w.scene.add(new T.AmbientLight('#ffe6c8', 0.35));
          w.scene.add(at(box('#ffe0ec', 40, 10, 0.4), 0, 5, -11.5));
          for (let i = 0; i < 6; i++) { const ct = new T.Group(); ct.add(at(box('#b57b45', 3.4, 1.1, 1.3), 0, 0.55, 0)); ct.add(at(box('#f3e7d3', 3.6, 0.1, 1.4), 0, 1.15, 0)); for (let k = 0; k < 3; k++) { const cc = new T.Group(); cc.add(at(cyl(U.choice(['#ff8fb8', '#7a4a2a', '#fff1c9']), 0.3, 0.3), 0, 0.15, 0)); cc.add(at(ball('#ffffff', 0.3, 0.2, 0.3), 0, 0.32, 0)); cc.add(at(ball('#e0002a', 0.07), 0, 0.5, 0)); ct.add(at(cc, -1.1 + k * 1.1, 1.2, 0)); } g.add(ct, -12.5 + i * 5, 0, -9.6); }
          for (const [x, z] of [[-14, -3], [14, -3], [-14, 4], [14, 4]]) { const l = g.props.lamp(); l.scale.setScalar(1.5); g.add(l, x, 0, z); }
          w.point('#fff0d8', 0.8, 30, 0, 8, 4);
        },
      }),
      ckMap('Candy Carousel', 'sunset', 'checker', {
        turntable: true,
        centre(g, w) {
          const cup = new T.Group(); cup.add(at(cyl('#ff8fb8', 1.0, 1.0), 0, 0.5, 0)); cup.add(at(ball('#fff1f8', 1.15, 0.8, 1.15), 0, 1.25, 0)); cup.add(at(ball('#ffffff', 0.7, 0.55, 0.7), 0, 1.85, 0)); cup.add(at(ball('#e0002a', 0.25), 0, 2.45, 0));
          g.add(cup, 0, 0, 0); g.state.centreR = 1.15; g.state.cup = cup;
        },
        decor(g, w) {
          for (let i = 0; i < 16; i++) { const lp = new T.Group(); lp.add(at(cyl('#ffffff', 0.06, 2.4), 0, 1.2, 0)); const c = at(cyl(U.choice(['#ff4d6d', '#3fa7ff', '#4ee07a', '#c77dff']), 0.55, 0.12), 0, 2.6, 0); c.rotation.x = PI / 2; lp.add(c); const a = i / 16 * TAU; g.add(lp, Math.cos(a) * 15, 0, Math.sin(a) * 10 - 1); }
          w.scatter(() => g.props.mushroom(), 24, 16, 30);
          w.scatter(() => { const c = g.props.cloud({ scale: U.rand(1.5, 2.5) }); c.position.y = U.rand(-2, 0); return c; }, 10, 20, 34);
        },
      }),
      ckMap('Windy Picnic', 'day', 'grass', {
        windy: true, blanket: true,
        centre(g, w) {
          const bk = new T.Group(); bk.add(at(box('#b07a42', 2.0, 1.0, 2.0), 0, 0.5, 0)); const h = W3.mesh(W3.geo('ck-handle', () => new T.TorusGeometry(0.85, 0.07, 6, 20, PI)), W3.mat('#8a5a2b')); h.position.y = 1.0; bk.add(h);
          bk.add(at(box('#8a5a2b', 2.1, 0.08, 2.1), 0, 1.02, 0)); { const cl = at(box('#ffffff', 1.5, 0.1, 1.5), 0.15, 1.08, 0.1); cl.rotation.y = 0.6; bk.add(cl); } bk.add(at(ball('#e63946', 0.25), -0.4, 1.25, -0.3)); bk.add(at(ball('#ffd23f', 0.22, 0.3, 0.22), 0.4, 1.3, -0.4)); g.add(bk, 0, 0, 0); g.state.centreR = 1.1;
        },
        decor(g, w) {
          w.scatter(() => g.props.tree({ scale: U.rand(1.3, 2.1) }), 24, 17, 34);
          for (let i = 0; i < 12; i++) g.add(g.props.flowers(10, 1.4), U.rand(-14, 14), 0, U.choice([-9, 8.6]));
          for (const x of [-12, -4, 4, 12]) { const k = g.props.flag(U.choice(['#ff4d6d', '#3fa7ff', '#ffcf33'])); k.scale.setScalar(1.6); g.add(k, x, 0, -8.6); }
          w.clouds(8, 14);
        },
      }),
    ],
    init(g) {
      const s = g.state; s.layers = []; s.spawn = 0; s.rot = 0; s.wind = { x: 0, z: 0, t: U.rand(5, 7), on: 0 };
      const n = g.players.length;
      const corners = [[-9.6, -4.4], [9.6, -4.4], [-9.6, 4.4], [9.6, 4.4]];
      const order = n === 2 ? [0, 3] : n === 3 ? [0, 1, 3] : [0, 1, 2, 3];
      g.players.forEach((p, k) => {
        const [tx, tz] = corners[order[k]];
        const stand = new T.Group();
        stand.add(at(cyl(p.color.dark, 1.25, 0.12), 0, 0.06, 0));
        stand.add(at(cyl('#ffffff', 0.95, 0.12), 0, 0.18, 0));
        const ring = new T.Mesh(W3.geo('ck-ring', () => new T.RingGeometry(1.55, 1.75, 40)), new T.MeshBasicMaterial({ color: p.color.main, transparent: true, opacity: 0.7, depthWrite: false })); ring.rotation.x = -PI / 2; ring.position.y = 0.03; stand.add(ring);
        g.add(stand, tx, 0, tz);
        const fl = g.props.flag(p.color.main); g.add(fl, tx + (tx < 0 ? -1.6 : 1.6), 0, tz + (tz < 0 ? -1.2 : 1.2));
        Object.assign(p, { tx, tz, stack: [], carry: null, nopick: 0 });
        p.x = tx * 0.6; p.z = tz * 0.6;
      });
      for (let i = 0; i < 4; i++) ckSpawn(g);
    },
    update(g, dt) {
      const s = g.state;
      if (s.turn) { s.rot += dt * 0.45; s.table.rotation.y = -s.rot; if (s.cup) s.cup.rotation.y = -s.rot; }
      s.spawn -= dt;
      if (s.spawn <= 0) { s.spawn = 0.75; if (s.layers.filter((l) => !l.carrier && l.spot >= 0).length < 5) ckSpawn(g); }
      // wind gusts
      const wd = s.wind;
      if (s.windy) {
        wd.t -= dt;
        if (wd.on > 0) { wd.on -= dt; if (Math.random() < dt * 40) g.burst(-wd.x * 3 + U.rand(-14, 14), U.rand(0.3, 3), U.rand(-7, 7), '#ffffff', 1, { speed: 0.1, life: 0.8, size: 0.08, gravity: 0, drag: 0 }); }
        if (wd.t <= 0) { wd.t = U.rand(5.5, 8); wd.on = 2.2; const a = U.rand(0, TAU); wd.x = Math.cos(a) * 5; wd.z = Math.sin(a) * 3; g.sfx('whoosh'); }
      }
      const solid = [{ x: 0, z: 0, r: s.centreR || 1.2 }];
      for (const p of g.players) {
        g.tickTimers(p, dt); p.nopick -= dt;
        if (p.in.ap && !p.carry) g.dash(p, 13, 1.0);
        g.move(p, dt, { speed: p.carry ? 6.2 : 7.4 });
        if (s.windy && wd.on > 0) { p.x += wd.x * dt; p.z += wd.z * dt; }
        g.physics(p, dt);
        bounds(p, CK.B);
        g.solid(p, solid);
        if (s.turn) { const r = Math.hypot(p.x, p.z); if (r < 4.4 && r > 0.1) { const a = Math.atan2(p.z, p.x) + dt * 0.45; p.x = Math.cos(a) * r; p.z = Math.sin(a) * r; } }
        p.mood = p.stun > 0 ? 'dizzy' : p.dashT > 0 ? 'angry' : p.carry ? 'grin' : 'happy';
        // pick up
        if (!p.carry && p.nopick <= 0 && p.stun <= 0) {
          for (const l of s.layers) {
            if (l.carrier || l.y > 1.2 || l.k < 0.9) continue;
            if (Math.hypot(p.x - l.x, p.z - l.z) < 1.0) { l.carrier = p; l.spot = -1; p.carry = l; g.sfx('pop'); p.squash = 0.2; break; }
          }
        }
        // deliver
        if (p.carry && Math.hypot(p.x - p.tx, p.z - p.tz) < 1.75) {
          const l = p.carry; p.carry = null; l.carrier = null;
          const n = p.stack.length;
          l.place = { x: p.tx + U.rand(-0.06, 0.06), y: 0.24 + n * CK.H, z: p.tz + U.rand(-0.06, 0.06), fromX: l.x, fromY: l.y, fromZ: l.z, t: 0 };
          p.stack.push(l); s.layers.splice(s.layers.indexOf(l), 1);
          g.addScore(p, l.gold ? 3 : 1, { x: p.tx, y: 1 + n * CK.H + 1.2, z: p.tz });
          g.sfx(l.gold ? 'good' : 'coin');
          g.burst(p.tx, 0.6 + n * CK.H, p.tz, l.gold ? ['#ffe27a', '#ffffff'] : [p.color.light, '#ffffff', '#ffd6e8'], l.gold ? 26 : 14, { speed: 4, life: 0.6, size: 0.12, gravity: 5 });
        }
      }
      // dash knocks the cake out of a carrier's hands
      for (const p of g.players) for (const q of g.players) {
        if (p === q || p.dashT <= 0 || q.stun > 0 || g.dist(p, q) > 1.25) continue;
        q.stun = 0.6; g.knock(q, q.x - p.x, q.z - p.z, 9); p.dashT = 0; g.sfx('hit'); g.shake(5);
        if (q.carry) {
          const l = q.carry; q.carry = null; l.carrier = null; q.nopick = 0.8;
          const n = U.norm(q.x - p.x, q.z - p.z); l.vx = n.x * 5 + U.rand(-1, 1); l.vz = n.y * 5 + U.rand(-1, 1); l.vy = 6;
          g.pop(q.x, 2.4, q.z, 'DROPPED!', '#ff8fa3', 28);
        } else g.pop(q.x, 2.1, q.z, 'BONK!', '#ffffff', 24);
      }
      g.collide(0.5, 0.3);
      // layers
      for (const l of s.layers) {
        l.k = Math.min(1, l.k + dt * 3);
        if (l.carrier) {
          const c = l.carrier;
          l.x = c.x; l.z = c.z; l.y = (c.y || 0) + 1.55 + Math.sin(g.t * 8) * 0.04;
          l.vx = l.vy = l.vz = 0;
          l.obj.rotation.y = c.obj.userData.face;
        } else if (l.spot >= 0) {
          const q = ckSpot(g, l.spot); l.x = q.x; l.z = q.z;
          l.vy -= 25 * dt; l.y = Math.max(0.12, l.y + l.vy * dt); if (l.y <= 0.12) l.vy = 0;
          if (s.turn) l.obj.rotation.y = -s.rot;
        } else {
          l.vy -= 25 * dt; l.x += l.vx * dt; l.z += l.vz * dt; l.y += l.vy * dt;
          if (l.y <= 0) { l.y = 0; if (Math.abs(l.vy) > 3) { l.vy *= -0.35; g.sfx('tick'); } else l.vy = 0; l.vx *= 0.7; l.vz *= 0.7; }
          l.x = U.clamp(l.x, CK.B.x0, CK.B.x1); l.z = U.clamp(l.z, CK.B.z0, CK.B.z1);
          const r = Math.hypot(l.x, l.z); if (r < 1.4 && r > 0.01) { l.x *= 1.4 / r; l.z *= 1.4 / r; }
        }
        l.obj.position.set(l.x, l.y, l.z);
        l.obj.scale.setScalar(Math.max(0.001, U.easeOutBack(l.k)));
      }
      // stacked layers fly onto the tower, then sway a little
      for (const p of g.players) {
        const h = p.stack.length;
        p.stack.forEach((l, i) => {
          if (l.place.t < 1) {
            l.place.t = Math.min(1, l.place.t + dt * 4);
            const k = U.easeOutCubic(l.place.t);
            l.obj.position.set(U.lerp(l.place.fromX, l.place.x, k), U.lerp(l.place.fromY, l.place.y, k) + Math.sin(k * PI) * 0.8, U.lerp(l.place.fromZ, l.place.z, k));
            if (l.place.t >= 1) { g.sfx('ding'); }
          } else {
            const sway = Math.sin(g.t * 2.2 + p.i) * 0.012 * i * Math.min(1, h / 8);
            l.obj.position.set(l.place.x + sway, l.place.y, l.place.z);
          }
        });
      }
    },
    bot(g, p, dt) {
      const s = g.state;
      if (p.carry) return g.steer(p, p.tx, p.tz, 0.4);
      // knock a nearby carrier
      const vic = g.players.find((q) => q !== p && q.carry && q.stun <= 0 && g.dist(p, q) < 2.6);
      if (vic && (p.dashCd || 0) <= 0 && g.chance(1.6 * p.skill, dt)) return Object.assign(g.steer(p, vic.x + vic.vx * 0.15, vic.z + vic.vz * 0.15, 0.1), { a: true });
      let best = null, bv = -1e9;
      for (const l of s.layers) {
        if (l.carrier || l.k < 0.6) continue;
        const d = Math.hypot(p.x - l.x, p.z - l.z);
        let rival = 1e9; for (const q of g.players) if (q !== p && !q.carry) rival = Math.min(rival, Math.hypot(q.x - l.x, q.z - l.z));
        const v = (l.gold ? 3 : 1) * U.lerp(2, 8, p.skill) - d - (rival < d * 0.7 ? 4 * p.skill : 0) - Math.hypot(l.x - p.tx, l.z - p.tz) * 0.25;
        if (v > bv) { bv = v; best = l; }
      }
      if (!best) return g.steer(p, p.tx * 0.4, p.tz * 0.4, 0.5);
      return g.steer(p, best.x, best.z, 0.6);
    },
    hudText(g, p) { return p.score + ' layers'; },
    draw(g, c) {
      const s = g.state;
      if (g.t < 2.5) banner(c, 'Grab a layer and stack it on YOUR stand!', { color: '#ffd6e8', size: 32 });
      else if (s.windy && s.wind.on > 0) banner(c, 'WHOOSH! Wind gust!', { color: '#bff6ff', size: 34 });
    },
  });

  // ================================================================== SHELL GAME
  // Watch which giant cup hides the gem, follow the shuffle, then run to that cup before time is up.
  const SG = { Z: -1.2, ROUNDS: 4, SHOW: 1.8, PICK: 3.4, REVEAL: 2.0, ZONE: 2.5, CR: 1.35 };
  function sgSlots(n) { const sp = n === 3 ? 6 : n === 4 ? 5 : 4.2; return Array.from({ length: n }, (_, i) => (i - (n - 1) / 2) * sp); }
  function sgCup(g, style) {
    const s = g.state; const grp = new T.Group();
    const body = new T.Mesh(W3.geo('sg-cup', () => new T.CylinderGeometry(1.0, SG.CR, 2.3, 30, 1, true)), s.cupMat); body.position.y = 1.15; body.castShadow = true; grp.add(body);
    grp.add(at(cyl(style === 'pirate' ? '#7a4a22' : style === 'wizard' ? '#4a2aa0' : '#ffffff', 1.0, 0.14), 0, 2.33, 0));
    if (style === 'carnival') { grp.add(at(ball('#ff4d6d', 0.3), 0, 2.6, 0)); }
    else if (style === 'pirate') { for (const y of [0.25, 1.15, 2.05]) { const r = W3.mesh(W3.geo('sg-band' + y, () => new T.TorusGeometry(1.0 + (SG.CR - 1.0) * (1 - y / 2.3) + 0.03, 0.05, 6, 30)), W3.mat('#3a3f4a', { metal: 0.6, rough: 0.4 })); r.rotation.x = PI / 2; r.position.y = y; grp.add(r); } }
    else { const st = g.props.star('#ffcf33'); st.position.set(0, 2.75, 0); st.scale.setScalar(1.2); grp.add(st); grp.userData.star = st; }
    // a hollow look from below
    const inner = new T.Mesh(W3.geo('sg-in', () => new T.CircleGeometry(0.98, 24)), W3.mat('#1a1020')); inner.rotation.x = PI / 2; inner.position.y = 2.2; grp.add(inner);
    return grp;
  }
  function sgMap(name, sky, surface, style, opts) {
    return {
      name,
      build(g, w) {
        w.setSky(sky);
        const s = g.state; s.style = style; s.counts = opts.counts; s.tele = !!opts.tele; s.speed = opts.speed || 1;
        // cup material: stripes / wood / magic
        const cv = document.createElement('canvas'); cv.width = 256; cv.height = 64; const c = cv.getContext('2d');
        if (style === 'carnival') { for (let i = 0; i < 12; i++) { c.fillStyle = i % 2 ? '#ffffff' : '#ff3b5c'; c.fillRect(i * 256 / 12, 0, 256 / 12 + 1, 64); } }
        else if (style === 'pirate') { for (let i = 0; i < 10; i++) { c.fillStyle = i % 2 ? '#a86a34' : '#9a5e2c'; c.fillRect(i * 25.6, 0, 26, 64); c.fillStyle = 'rgba(60,30,10,0.5)'; c.fillRect(i * 25.6, 0, 2, 64); } }
        else { const gr = c.createLinearGradient(0, 0, 0, 64); gr.addColorStop(0, '#7b4cff'); gr.addColorStop(1, '#3a1a9a'); c.fillStyle = gr; c.fillRect(0, 0, 256, 64); c.fillStyle = '#ffe27a'; for (let i = 0; i < 14; i++) { c.beginPath(); c.arc(U.rand(0, 256), U.rand(6, 58), U.rand(1.5, 3.5), 0, TAU); c.fill(); } }
        const tex = new T.CanvasTexture(cv);
        s.cupMat = new T.MeshStandardMaterial({ map: tex, roughness: 0.5, side: T.DoubleSide, emissive: style === 'wizard' ? '#2a1080' : '#000000', emissiveIntensity: 0.5 });
        tint(w.ground(surface, 150, { tile: 3 }), surface);
        opts.decor(g, w);
        fixedCam(w, [0, 15.5, 15.5], [0, 0.8, 0]);
      },
    };
  }
  function sgRound(g) {
    const s = g.state;
    const n = s.counts[Math.min(s.round, s.counts.length - 1)];
    for (const cp of s.cups || []) { g.remove(cp.obj); g.remove(cp.ring); }
    const xs = sgSlots(n);
    s.cups = xs.map((x, i) => {
      const obj = sgCup(g, s.style); g.add(obj, x, 0, SG.Z);
      const ring = new T.Mesh(W3.geo('sg-ring', () => new T.RingGeometry(SG.CR + 0.25, SG.ZONE, 40)), new T.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0, depthWrite: false }));
      ring.rotation.x = -PI / 2; ring.position.set(x, 0.03, SG.Z); g.scene.add(ring);
      return { id: i, obj, ring, x, z: SG.Z, lift: 0, k: 1, moving: false };
    });
    s.gem = U.randi(0, n - 1);
    s.swapsLeft = 4 + s.round;
    s.swapDur = Math.max(0.36, (0.82 - s.round * 0.13) / s.speed);
    s.phase = 'show'; s.pt = 0; s.sw = null; s.shown = false;
    for (const p of g.players) { p.belief = s.gem; p.zone = -1; p.zoneT = 0; p.res = ''; }
  }
  MM.register({
    id: 'shell-game', name: 'Shell Game', emoji: '🥤', hue: 350, music: 'funky', three: true,
    tag: 'Follow the gem!',
    desc: 'A gem hides under one of the giant cups, then they shuffle (faster every round). Keep your eyes on it! When they stop, run and stand next to the cup you think has the gem.',
    controls: 'Move · Action = DASH (shove)',
    goal: 'Right cup = 2 points, +1 if you got there first. 4 rounds.',
    duration: 45, rankBy: 'score',
    maps: [
      sgMap('Carnival Night', 'night', 'tiles', 'carnival', {
        counts: [3, 3, 4, 4],
        decor(g, w) {
          w.scene.add(new T.AmbientLight('#c9b8ff', 0.5));
          for (const [x, z] of [[-13, -7], [13, -7], [-13, 6], [13, 6]]) { const l = g.props.lamp(); l.scale.setScalar(1.7); g.add(l, x, 0, z); }
          w.point('#ffd56b', 1.3, 22, -9, 5, 2); w.point('#ff8fd0', 1.3, 22, 9, 5, 2);
          for (let i = 0; i < 4; i++) { const tent = new T.Group(); tent.add(at(cyl(i % 2 ? '#ff4d6d' : '#3fa7ff', 2.2, 2.2, { flat: true }), 0, 1.1, 0)); tent.add(at(cone(i % 2 ? '#ffffff' : '#ffcf33', 2.6, 2.0), 0, 3.2, 0)); tent.add(at(g.props.flag('#ffcf33'), 0, 4.0, 0)); g.add(tent, -15 + i * 10, 0, -13); }
          const bl = g.props.bleachers(14, 3); g.add(bl, 0, 0, -9.5);
          const bb = g.props.bunting(28); bb.position.set(0, 5.4, -8.5); w.scene.add(bb);
          for (let i = 0; i < 8; i++) { const b = g.props.balloon(); g.add(b, U.choice([-1, 1]) * U.rand(14, 16), 0, U.rand(-5, 6)); }
        },
      }),
      sgMap('Pirate Cove', 'sunset', 'sand', 'pirate', {
        counts: [4, 4, 4, 5], speed: 1.1,
        decor(g, w) {
          w.liquid('water', 260, -0.35);
          const isl = w.island('sand', 1, 1, '#d9b877', 'box', 1); isl.scale.set(16, 1, 10); isl.position.y = -0.48;
          w.scatter(() => g.props.palm({ scale: U.rand(1.2, 1.7) }), 9, 17, 24);
          const ship = new T.Group(); ship.add(at(box('#7a4a22', 10, 2.2, 3.2), 0, 1, 0)); ship.add(at(box('#5a3418', 10.4, 0.3, 3.4), 0, 2.2, 0)); ship.add(at(cyl('#5a3418', 0.18, 7), 0, 5.5, 0)); const sail = at(box('#f6ead2', 4.5, 3.6, 0.08), 0, 6, 0.1); ship.add(sail); ship.add(at(g.props.flag('#15122a'), 0, 8.4, 0)); g.add(ship, -6, -0.3, -16);
          for (let i = 0; i < 5; i++) g.add(g.props.crate({ size: U.rand(0.8, 1.2) }), U.choice([-1, 1]) * U.rand(13.5, 15), 0, U.rand(-7, 7));
          const chest = g.props.crate({ size: 1.3 }); g.add(chest, 9, 0, -8.2);
          w.clouds(6, 14);
        },
      }),
      sgMap('Wizard Tower', 'space', 'stone', 'wizard', {
        counts: [3, 3, 4, 4], tele: true,
        decor(g, w) {
          w.scene.add(new T.AmbientLight('#b9b0ff', 0.45));
          for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; if (Math.sin(a) > 0.3) continue; const pl = g.props.pillar(U.rand(4, 6), '#b9b2d6'); g.add(pl, Math.cos(a) * 16, 0, Math.sin(a) * 11 - 1); }
          for (const [x, z] of [[-12, -7], [12, -7], [-12, 6], [12, 6]]) { const t = g.props.torch(); t.scale.setScalar(1.8); g.add(t, x, 0, z); }
          w.point('#c9a0ff', 1.4, 26, 0, 6, 2); w.point('#ffb36b', 1.0, 18, -10, 3, -4);
          const moon = new T.Mesh(new T.SphereGeometry(8, 28, 20), W3.mat('#e8e4ff', { flat: false, emissive: '#6a5aa0', ei: 0.5 })); moon.position.set(-26, 22, -70); w.scene.add(moon);
          w.onUpdate((dt) => { if (Math.random() < dt * 12) w.fx.burst(U.rand(-13, 13), U.rand(0.5, 4), U.rand(-7, 6), ['#ffe27a', '#d6a2ff'], 1, { speed: 0.3, life: 1.6, size: 0.07, gravity: -0.3, up: 1 }); });
        },
      }),
    ],
    init(g) {
      const s = g.state; s.round = 0;
      g.spawnLine(4.8, -6.5, 6.5);
      s.gemObj = g.props.gem('#4cc9f0'); s.gemObj.scale.setScalar(1.7); g.add(s.gemObj, 0, 0, SG.Z);
      sgRound(g);
    },
    update(g, dt) {
      const s = g.state; s.pt += dt;
      for (const p of g.players) {
        g.tickTimers(p, dt);
        if (p.in.ap) g.dash(p, 12, 1.1);
        g.move(p, dt, { speed: 7 });
        g.physics(p, dt);
        bounds(p, { x0: -12.5, x1: 12.5, z0: -6.8, z1: 6.8 });
        // moving cups bonk you out of the way
        for (const cp of s.cups) {
          if (cp.lift > 1.8 || cp.k < 0.5) continue;
          const d = Math.hypot(p.x - cp.x, p.z - cp.z);
          if (d < SG.CR + 0.5) {
            if (cp.moving && p.stun <= 0) { p.stun = 0.4; g.knock(p, p.x - cp.x, p.z - cp.z, 9); g.sfx('hit'); g.pop(p.x, 2, p.z, 'BONK!', '#ffffff', 22); }
            g.solid(p, [{ x: cp.x, z: cp.z, r: SG.CR }]);
          }
        }
        p.mood = p.stun > 0 ? 'dizzy' : p.res === 'yes' ? 'grin' : p.res === 'no' ? 'sad' : s.phase === 'shuffle' ? 'wow' : 'happy';
      }
      g.collide(0.5, 0.4);
      const gemCup = s.cups[s.gem];
      if (s.phase === 'show') {
        gemCup.lift = s.pt < 0.25 ? 0 : s.pt < SG.SHOW - 0.45 ? Math.min(2.6, (s.pt - 0.25) * 10) : Math.max(0, 2.6 - (s.pt - (SG.SHOW - 0.45)) * 8);
        if (s.pt > 0.3 && !s.shown) { s.shown = true; g.sfx('ding'); g.burst(gemCup.x, 1, gemCup.z, ['#bff6ff', '#ffffff', '#4cc9f0'], 20, { speed: 4, life: 0.6, size: 0.12 }); }
        if (s.pt > SG.SHOW) { gemCup.lift = 0; s.phase = 'shuffle'; s.pt = 0; g.sfx('go'); }
      } else if (s.phase === 'shuffle') {
        if (!s.sw) {
          const a = U.randi(0, s.cups.length - 1); let b = U.randi(0, s.cups.length - 2); if (b >= a) b++;
          const tele = s.tele && Math.random() < 0.35;
          s.sw = { a: s.cups[a], b: s.cups[b], xa: s.cups[a].x, xb: s.cups[b].x, t: 0, tele, zs: Math.random() < 0.5 ? 1 : -1 };
          g.sfx(tele ? 'zap' : 'whoosh');
          for (const p of g.players) {
            if (p.belief !== a && p.belief !== b) continue;
            const hard = Math.pow(0.6 / s.swapDur, 1.2) * (tele ? 1.6 : 1) * (Math.abs(s.sw.xa - s.sw.xb) > 7 ? 0.8 : 1);
            const keep = U.clamp(1 - Math.pow(1 - p.skill, 1.3) * 0.45 * hard, 0.5, 0.995);
            if (Math.random() > keep) p.belief = p.belief === a ? b : a;
          }
          if (tele) for (const cp of [s.sw.a, s.sw.b]) g.burst(cp.x, 1.2, cp.z, ['#ffe27a', '#d6a2ff', '#ffffff'], 20, { speed: 4, life: 0.5, size: 0.12, gravity: 0 });
        }
        const w = s.sw; w.t += dt / s.swapDur;
        const k = U.easeInOut(Math.min(1, w.t));
        w.a.moving = w.b.moving = !w.tele;
        if (w.tele) {
          const sc = w.t < 0.5 ? 1 - w.t * 2 : (w.t - 0.5) * 2;
          w.a.k = w.b.k = Math.max(0.001, sc);
          if (w.t >= 0.5) { w.a.x = w.xb; w.b.x = w.xa; }
        } else {
          w.a.x = U.lerp(w.xa, w.xb, k); w.a.z = SG.Z + Math.sin(k * PI) * 2.0 * w.zs;
          w.b.x = U.lerp(w.xb, w.xa, k); w.b.z = SG.Z - Math.sin(k * PI) * 2.0 * w.zs;
        }
        if (w.t >= 1) {
          w.a.x = w.xb; w.b.x = w.xa; w.a.z = w.b.z = SG.Z; w.a.k = w.b.k = 1; w.a.moving = w.b.moving = false;
          if (w.tele) for (const cp of [w.a, w.b]) g.burst(cp.x, 1.2, cp.z, ['#ffe27a', '#d6a2ff'], 14, { speed: 3, life: 0.4, size: 0.1, gravity: 0 });
          s.sw = null;
          if (--s.swapsLeft <= 0) {
            s.phase = 'pick'; s.pt = 0; g.sfx('select');
            for (const p of g.players) p.wait = U.lerp(U.rand(0.7, 1.6), U.rand(0.15, 0.4), p.skill);
          }
        }
      } else if (s.phase === 'pick') {
        for (const p of g.players) {
          let zn = -1, bd = SG.ZONE;
          for (const cp of s.cups) { const d = Math.hypot(p.x - cp.x, p.z - cp.z); if (d < bd) { bd = d; zn = cp.id; } }
          if (zn !== p.zone) { p.zone = zn; p.zoneT = g.t; if (zn >= 0) g.sfx('blip'); }
        }
        if (s.pt > SG.PICK) {
          s.phase = 'reveal'; s.pt = 0;
          const right = g.players.filter((p) => p.zone === s.gem).sort((a, b) => a.zoneT - b.zoneT);
          for (const p of g.players) {
            if (p.zone === s.gem) { p.res = 'yes'; g.addScore(p, p === right[0] ? 3 : 2); }
            else { p.res = 'no'; g.pop(p.x, 2, p.z, p.zone < 0 ? 'TOO SLOW!' : 'EMPTY!', '#ff8fa3', 24); }
          }
          g.sfx(right.length ? 'win' : 'lose'); g.shake(right.length ? 5 : 2);
          g.confetti(gemCup.x, 2, gemCup.z, right.length ? 60 : 20);
        }
      } else if (s.phase === 'reveal') {
        for (const cp of s.cups) cp.lift = Math.min(3.2, s.pt * 9);
        if (s.pt > SG.REVEAL) { s.round++; if (s.round >= SG.ROUNDS) g.finish(); else sgRound(g); }
      }
      // place cups, rings and the gem
      for (const cp of s.cups) {
        cp.obj.position.set(cp.x, cp.lift, cp.z);
        cp.obj.scale.set(cp.k, cp.k, cp.k);
        cp.obj.rotation.z = cp.moving ? Math.sin(g.t * 20) * 0.03 : 0;
        if (cp.obj.userData.star) cp.obj.userData.star.rotation.y += dt * 2;
        cp.ring.position.set(cp.x, 0.03, cp.z);
        cp.ring.material.opacity = s.phase === 'pick' ? 0.3 + 0.2 * Math.sin(g.t * 8) : 0;
        const hasP = s.phase === 'pick' && g.players.some((p) => p.zone === cp.id);
        cp.ring.material.color.set(hasP ? '#ffe27a' : '#ffffff');
      }
      const gc = s.cups[s.gem];
      s.gemObj.position.set(gc.x, 0, gc.z);
      s.gemObj.visible = gc.lift > 0.3;
      s.gemObj.children[0].rotation.y += dt * 3;
    },
    bot(g, p, dt) {
      const s = g.state;
      if (s.phase === 'pick') {
        if (s.pt < p.wait) return { x: 0, y: 0 };
        const cp = s.cups[p.belief]; if (!cp) return { x: 0, y: 0 };
        // stand in front of my cup (toward me)
        const tz = cp.z + 1.95, tx = cp.x + U.clamp(p.x - cp.x, -1.2, 1.2);
        const d = Math.hypot(p.x - tx, p.z - tz);
        if (d < 0.4) return { x: 0, y: 0 };
        return g.steer(p, tx, tz, 0.4);
      }
      if (s.phase === 'shuffle' || s.phase === 'show') {
        // stay in the watching area, drift toward my believed cup
        const cp = s.cups[p.belief] || s.cups[0];
        const tx = U.clamp(cp.x * U.lerp(0.2, 0.7, p.skill), -10, 10), tz = 4.5;
        if (Math.hypot(p.x - tx, p.z - tz) < 0.8) return { x: 0, y: 0 };
        const st = g.steer(p, tx, tz, 0.6); return { x: st.x * 0.55, y: st.y * 0.55 };
      }
      const st = g.steer(p, U.clamp(p.x, -9, 9), 4.5, 0.3); return { x: st.x * 0.5, y: st.y * 0.5 };
    },
    draw(g, c) {
      const s = g.state;
      if (s.phase === 'show') banner(c, `Round ${s.round + 1}: watch the gem!`, { color: '#bff6ff', size: 38 });
      else if (s.phase === 'shuffle') banner(c, 'Keep your eyes on it…', { color: '#ffffff', size: 30 });
      else if (s.phase === 'pick') banner(c, `Run to the cup with the gem!  ${Math.max(1, Math.ceil(SG.PICK - s.pt))}`, { color: '#ffe27a', size: 34 });
      else banner(c, g.players.some((p) => p.res === 'yes') ? 'There it is!' : 'Nobody found it!', { color: '#bff6ff', size: 38 });
    },
  });

  // ================================================================== MUSICAL CHAIRS
  // Dance around outside the glowing fence while the music plays. When it stops, the fence drops: sit on a chair!
  function mcChair(color, cushion) {
    const g = new T.Group();
    g.add(at(box(color, 0.85, 0.12, 0.8), 0, 0.46, 0));
    g.add(at(box(cushion, 0.7, 0.06, 0.65), 0, 0.54, 0.02));
    g.add(at(box(color, 0.85, 0.85, 0.1), 0, 0.9, -0.36));
    g.add(at(box(cushion, 0.6, 0.45, 0.04), 0, 0.95, -0.3));
    for (const [x, z] of [[-0.36, 0.34], [0.36, 0.34], [-0.36, -0.34], [0.36, -0.34]]) g.add(at(box(color, 0.08, 0.46, 0.08), x, 0.23, z));
    return g;
  }
  function mcLayout(g) {
    const s = g.state; const n = s.chairs.length;
    s.rc = n <= 1 ? 0 : n === 2 ? 1.1 : 1.0 + n * 0.32;
    s.rb = s.rc + 1.35;
    s.chairs.forEach((ch, i) => { ch.a0 = i / n * TAU + (n === 1 ? 0 : PI / n); });
  }
  function mcPlace(g) {
    const s = g.state;
    for (const ch of s.chairs) {
      const a = ch.a0 + s.rot;
      ch.x = Math.cos(a) * s.rc; ch.z = Math.sin(a) * s.rc;
      ch.face = s.rc > 0.01 ? Math.atan2(Math.cos(a), Math.sin(a)) : 0;
      ch.obj.position.set(ch.x, ch.pop > 0 ? -ch.pop * 2 : 0, ch.z); ch.obj.rotation.y = ch.face;
    }
  }
  function mcMap(name, sky, surface, opts) {
    return {
      name,
      build(g, w) {
        w.setSky(sky);
        const s = g.state; s.ice = opts.ice || 0; s.spin = !!opts.spin; s.chairCol = opts.chair; s.cushion = opts.cushion;
        if (opts.island) { w.liquid('water', 260, -0.35); w.island(surface, 12, 1, '#d9b877'); }
        else w.ground(surface, 150, { tile: surface === 'neon' ? 6 : 3 });
        const fm = new T.MeshBasicMaterial({ color: opts.fence, transparent: true, opacity: 0.32, side: T.DoubleSide, depthWrite: false });
        s.fence = new T.Mesh(new T.CylinderGeometry(1, 1, 1, 48, 1, true), fm); s.fence.position.y = 0.55; w.scene.add(s.fence);
        s.fenceTop = new T.Mesh(new T.TorusGeometry(1, 0.05, 6, 64), new T.MeshBasicMaterial({ color: opts.fence })); s.fenceTop.rotation.x = PI / 2; w.scene.add(s.fenceTop);
        opts.decor(g, w);
        if (opts.gravity) g.gravity = opts.gravity;
        w.cam.fixed = { pos: [0, 16.5, 13.5], look: [0, 0, 0.6] };
      },
    };
  }
  MM.register({
    id: 'musical-chairs', name: 'Musical Chairs', emoji: '🪑', hue: 280, music: 'funky', three: true,
    tag: 'When the music stops… SIT!',
    desc: 'Dance around the glowing fence while the music plays. When it stops the fence drops: race to a chair and sit! Whoever is left standing is out, and a chair disappears every round.',
    controls: 'Move · Action = DASH (bump people away from chairs)',
    goal: 'Be the last one sitting!',
    duration: 45, rankBy: 'survival',
    maps: [
      mcMap('Party Hall', 'indoor', 'wood', {
        chair: '#c0392b', cushion: '#ffcf33', fence: '#ff6bd6',
        decor(g, w) {
          w.scene.add(new T.AmbientLight('#ffe6c8', 0.35));
          const ball2 = new T.Mesh(new T.IcosahedronGeometry(0.9, 1), W3.mat('#dfe6f0', { metal: 0.9, rough: 0.15, emissive: '#5a6a8a', ei: 0.5 })); ball2.position.set(0, 4.6, -5.5); w.scene.add(ball2);
          w.scene.add(at(cyl('#cccccc', 0.02, 3), 0, 7.0, -5.5));
          const lights = [w.point('#ff4dd2', 1.3, 18, -6, 5, 2), w.point('#4dc3ff', 1.3, 18, 6, 5, 2)];
          w.onUpdate((dt, t) => { ball2.rotation.y += dt; lights[0].position.set(Math.cos(t) * 7, 5, Math.sin(t) * 5); lights[1].position.set(-Math.cos(t) * 7, 5, -Math.sin(t) * 5); });
          for (let i = 0; i < 24; i++) { const a = i / 24 * TAU; if (Math.sin(a) > 0.25) continue; const b = g.props.balloon(); g.add(b, Math.cos(a) * 12.8, 0, Math.sin(a) * 9.8); }
          const st = g.props.bleachers(16, 2); g.add(st, 0, 0, -11.5);
          const spk = (x) => { const sp = new T.Group(); sp.add(at(box('#22222e', 1.4, 2.4, 1.2), 0, 1.2, 0)); for (const y of [0.7, 1.7]) { const c = at(cyl('#555a6a', 0.42, 0.1), 0, y, 0.6); c.rotation.x = PI / 2; sp.add(c); } g.add(sp, x, 0, -9); };
          spk(-11); spk(11);
        },
      }),
      mcMap('Beach Party', 'sunset', 'sand', {
        chair: '#3fa7ff', cushion: '#ffffff', fence: '#ffe27a', spin: true, island: true,
        decor(g, w) {
          w.scatter(() => g.props.palm({ scale: U.rand(1.2, 1.7) }), 12, 12.5, 16);
          for (let i = 0; i < 6; i++) { const um = new T.Group(); um.add(at(cyl('#ffffff', 0.05, 2.4), 0, 1.2, 0)); um.add(at(cone(U.choice(['#ff4d6d', '#ffcf33', '#4ee07a']), 1.3, 0.6), 0, 2.5, 0)); const a = i / 6 * TAU + 0.3; if (Math.sin(a) > 0.2) continue; g.add(um, Math.cos(a) * 11, 0, Math.sin(a) * 9); }
          const bb = g.props.bunting(22); bb.position.set(0, 4, -9.5); w.scene.add(bb);
          for (const x of [-8, 8]) { const t = g.props.torch(); t.scale.setScalar(1.8); g.add(t, x, 0, -9.8); }
          w.clouds(6, 14);
        },
      }),
      mcMap('Space Disco', 'space', 'neon', {
        chair: '#7b6cff', cushion: '#4cc9f0', fence: '#4cc9f0', ice: 0.45, gravity: 18,
        decor(g, w) {
          w.scene.add(new T.AmbientLight('#b9b0ff', 0.5));
          const planet = new T.Mesh(new T.SphereGeometry(10, 32, 24), W3.mat('#ff9f1c', { flat: false, emissive: '#7a3a00', ei: 0.45 })); planet.position.set(-30, 16, -70); w.scene.add(planet);
          const ring = new T.Mesh(new T.TorusGeometry(15, 0.8, 6, 48), W3.mat('#ffd9a0', { emissive: '#7a5a20', ei: 0.5 })); ring.position.copy(planet.position); ring.rotation.x = 1.2; w.scene.add(ring);
          for (let i = 0; i < 10; i++) { const a = i / 10 * TAU; if (Math.sin(a) > -0.3) continue; const l = g.props.lamp({ color: i % 2 ? '#ff4dd2' : '#4dc3ff' }); l.scale.setScalar(1.5); g.add(l, Math.cos(a) * 12.5, 0, Math.sin(a) * 9.5); }
          w.scene.add(new T.AmbientLight('#ffffff', 0.35)); w.point('#ffffff', 1.0, 26, 0, 9, 4);
          w.point('#ff4dd2', 1.2, 20, -6, 4, 0); w.point('#4dc3ff', 1.2, 20, 6, 4, 0);
          w.onUpdate((dt) => { if (Math.random() < dt * 14) w.fx.burst(U.rand(-12, 12), 0.1, U.rand(-8, 8), ['#ff4dd2', '#4dc3ff', '#ffe27a'], 1, { speed: 0.5, life: 1.2, size: 0.1, gravity: -1, up: 1 }); });
        },
      }),
    ],
    init(g) {
      const s = g.state; s.rot = 0; s.rotV = 0.4; s.notes = 0;
      s.chairs = [];
      for (let i = 0; i < g.players.length - 1; i++) { const obj = mcChair(s.chairCol, s.cushion); obj.scale.setScalar(1.2); g.add(obj, 0, 0, 0); s.chairs.push({ obj, by: null, pop: 0 }); }
      mcLayout(g); mcPlace(g);
      g.spawnCircle(0, 0, s.rb + 2);
      for (const p of g.players) { p.seat = null; p.dir = Math.random() < 0.5 ? 1 : -1; p.react = 0; }
      mcMusic(g, true);
    },
    update(g, dt) {
      const s = g.state; s.pt += dt;
      if (s.phase === 'music' && s.spin) { s.rotV += U.rand(-1, 1) * dt * 2; s.rotV = U.clamp(s.rotV, -0.9, 0.9); s.rot += s.rotV * dt; }
      mcPlace(g);
      // fence
      s.fh += ((s.phase === 'music' ? 1 : 0) - s.fh) * Math.min(1, dt * (s.phase === 'music' ? 4 : 14));
      s.fence.scale.set(s.rb, Math.max(0.001, s.fh * 1.1), s.rb); s.fence.position.y = s.fh * 0.55; s.fence.visible = s.fh > 0.03;
      s.fenceTop.scale.setScalar(s.rb); s.fenceTop.position.y = s.fh * 1.1; s.fenceTop.visible = s.fh > 0.03;
      s.fence.material.opacity = 0.22 + 0.12 * Math.sin(g.t * 9);
      if (s.phase === 'music' && Math.random() < dt * 6) { const a = U.rand(0, TAU); g.burst(Math.cos(a) * s.rb, 1.2, Math.sin(a) * s.rb, ['#ff4dd2', '#ffe27a', '#4dc3ff', '#ffffff'], 1, { speed: 1, life: 1.2, size: 0.16, gravity: -1.5, up: 1 }); }
      for (const p of g.players) {
        if (p.out) continue;
        g.tickTimers(p, dt);
        if (p.seat) {
          p.x = p.seat.x; p.z = p.seat.z; p.y = 0.5; p.vx = p.vz = 0; p.vy = 0; p.face = p.seat.face; p.mood = 'grin';
          continue;
        }
        p.face = undefined;
        if (p.in.ap) g.dash(p, s.ice ? 11 : 13, 1.1);
        g.move(p, dt, { speed: 7, ice: s.ice });
        g.physics(p, dt);
        g.bound(p, { r: 11.2 }, 0.3);
        if (s.phase === 'music' || s.phase === 'after') {
          const d = Math.hypot(p.x, p.z) || 0.01, want = s.rb + 0.55;
          if (d < want) { const push = Math.min(want - d, dt * (d < s.rb ? 9 : 30)); p.x += p.x / d * push; p.z += p.z / d * push; const vn = (p.vx * p.x + p.vz * p.z) / d; if (vn < 0) { p.vx -= vn * p.x / d; p.vz -= vn * p.z / d; } }
        }
        p.mood = p.stun > 0 ? 'dizzy' : s.phase === 'race' ? 'wow' : p.dashT > 0 ? 'angry' : 'happy';
        if (s.phase === 'race' && p.stun <= 0) {
          for (const ch of s.chairs) {
            if (ch.by || ch.pop > 0) continue;
            if (Math.hypot(p.x - ch.x, p.z - ch.z) < 0.95) { ch.by = p; p.seat = ch; p.squash = 0.35; g.sfx('pop'); g.burst(ch.x, 0.8, ch.z, [p.color.light, '#ffffff'], 14, { speed: 3, life: 0.5, size: 0.12 }); break; }
          }
        }
      }
      g.collide(0.5, 0.5);
      for (const p of g.players) if (p.seat) { p.x = p.seat.x; p.z = p.seat.z; }
      // chairs are solid while you're not sitting
      const solids = s.chairs.filter((ch) => ch.pop <= 0).map((ch) => ({ x: ch.x, z: ch.z, r: 0.35 }));
      if (s.phase !== 'race') for (const p of g.players) if (!p.seat && !p.out) g.solid(p, solids);
      for (const ch of s.chairs) if (ch.pop > 0) ch.pop += dt * 2;
      s.chairs = s.chairs.filter((ch) => { if (ch.pop > 1.2) { g.remove(ch.obj); return false; } return true; });
      if (s.phase === 'music') {
        if (Math.random() < dt * 3) { const p = U.choice(g.alive()); if (p) g.pop(p.x + U.rand(-0.6, 0.6), 2.3, p.z, U.choice(['♪', '♫']), U.choice(['#ff8fd0', '#ffe27a', '#8fe9ff']), 30); }
        if (s.pt > s.music) {
          s.phase = 'race'; s.pt = 0; g.sfx('zap'); g.shake(4);
          try { MM.audio.setMood('intro', { seed: 'mc-stop' + s.round }); } catch (e) { /* ignore */ }
          for (const p of g.players) p.react = g.reaction() * (p.bot ? U.lerp(1.6, 0.8, p.skill) : 1);
        }
      } else if (s.phase === 'race') {
        const free = s.chairs.filter((ch) => !ch.by && ch.pop <= 0);
        if (!free.length || s.pt > 6) {
          const losers = g.players.filter((p) => !p.out && !p.seat);
          if (losers.length && losers.length === g.alive().length) losers.splice(0, losers.length - 1);
          for (const p of losers) g.eliminate(p);
          s.phase = 'after'; s.pt = 0;
        }
      } else if (s.phase === 'after') {
        if (s.pt > 1.6 && g.alive().length > 1) {
          // a chair disappears, everyone stands up
          for (const p of g.players) { if (p.seat) { const d = Math.hypot(p.x, p.z) || 1; p.vx = p.x / d * 7; p.vz = p.z / d * 7; p.y = 0; } p.seat = null; }
          const left = g.alive().length - 1;
          for (const ch of s.chairs) ch.by = null;
          while (s.chairs.filter((ch) => ch.pop <= 0).length > left) { const ch = U.choice(s.chairs.filter((c2) => c2.pop <= 0)); ch.pop = 0.01; g.burst(ch.x, 0.8, ch.z, ['#ffffff', s.chairCol], 20, { speed: 4, life: 0.6, size: 0.14 }); g.sfx('boom'); }
          s.chairs = s.chairs.filter((ch) => ch.pop <= 0).concat(s.chairs.filter((ch) => ch.pop > 0));
          const keep = s.chairs.filter((ch) => ch.pop <= 0);
          const n = keep.length; keep.forEach((ch, i) => { ch.a0 = i / n * TAU + PI / n; });
          s.rc = n <= 1 ? 0 : n === 2 ? 1.1 : 1.0 + n * 0.32; s.rb = s.rc + 1.35;
          mcMusic(g, false);
        }
      }
    },
    bot(g, p, dt) {
      const s = g.state;
      if (p.seat) return { x: 0, y: 0 };
      if (s.phase === 'race') {
        if (s.pt < p.react) return { x: 0, y: 0 };
        let best = null, bv = 1e9;
        for (const ch of s.chairs) {
          if (ch.by || ch.pop > 0) continue;
          const d = Math.hypot(p.x - ch.x, p.z - ch.z);
          let rival = 1e9; for (const q of g.players) if (q !== p && !q.out && !q.seat) rival = Math.min(rival, Math.hypot(q.x - ch.x, q.z - ch.z));
          const v = d + (rival < d ? (d - rival) * 1.5 * p.skill : 0);
          if (v < bv) { bv = v; best = ch; }
        }
        if (!best) return { x: 0, y: 0 };
        const st = g.steer(p, best.x, best.z, 0.25);
        const blocker = g.players.find((q) => q !== p && !q.out && !q.seat && Math.hypot(q.x - best.x, q.z - best.z) < Math.hypot(p.x - best.x, p.z - best.z) && g.dist(p, q) < 1.6);
        return Object.assign(st, { a: !!blocker && g.chance(2.5 * p.skill, dt) });
      }
      // dance around the fence, staying close (good bots hug it)
      const a = Math.atan2(p.z, p.x);
      if (g.chance(0.12, dt)) p.dir = -p.dir;
      const r = s.rb + U.lerp(2.2, 0.75, p.skill);
      const ta = a + p.dir * 0.55;
      const st = g.steer(p, Math.cos(ta) * r, Math.sin(ta) * r, 0.5);
      return { x: st.x * 0.75, y: st.y * 0.75 };
    },
    hudText(g, p) { return p.out ? 'OUT' : p.seat ? 'SITTING' : 'DANCING'; },
    draw(g, c) {
      const s = g.state;
      if (s.phase === 'music') banner(c, s.round === 1 && s.pt < 2.5 ? '♪ Dance! Wait for the music to stop… ♪' : '♪ ♫ ♪ ♫ ♪', { color: '#ff8fd0', size: 34 });
      else if (s.phase === 'race') banner(c, 'SIT DOWN!', { color: '#ffe27a', size: 52, edge: '#ffe27a' });
    },
  });
  function mcMusic(g, first) {
    const s = g.state;
    s.round = (s.round || 0) + 1; s.phase = 'music'; s.pt = 0; s.fh = first ? 0 : s.fh || 0;
    s.music = (first ? U.rand(5, 8) : U.rand(4, 7.5)) + (g.players.length === 2 ? 2.5 : 0);
    if (!first) { try { MM.audio.setMood(g.def.music, { seed: g.def.id }); } catch (e) { /* ignore */ } }
  }

  // ================================================================== RED LIGHT, GREEN LIGHT
  // Run up the field while the light is green. When the robot turns around on RED, freeze or get zapped back!
  const RL = { START: 4, FIN: -66, W: 7.4 };
  function rlRobot(style) {
    const g = new T.Group(); const head = new T.Group();
    if (style === 'ghost') {
      g.add(at(ball('#eef2ff', 1.6, 2.4, 1.6, { emissive: '#8a8fc8', ei: 0.5 }), 0, 2.6, 0));
      for (let i = 0; i < 6; i++) { const a = i / 6 * TAU; g.add(at(ball('#eef2ff', 0.5, 0.7, 0.5, { emissive: '#8a8fc8', ei: 0.5 }), Math.cos(a) * 1.2, 0.6, Math.sin(a) * 1.2)); }
      head.position.y = 4.4; g.add(head);
      head.add(at(ball('#eef2ff', 1.4, 1.3, 1.4, { emissive: '#8a8fc8', ei: 0.5 }), 0, 0.3, 0));
    } else if (style === 'snowbot') {
      g.add(at(ball('#ffffff', 1.9), 0, 1.8, 0)); g.add(at(ball('#ffffff', 1.4), 0, 4.2, 0));
      for (const y of [1.8, 3.4, 4.6]) g.add(at(ball('#22222e', 0.16), 0, y, y > 4 ? 1.35 : y > 3 ? 1.32 : 1.88));
      head.position.y = 6.0; g.add(head);
      head.add(at(ball('#ffffff', 1.05), 0, 0.3, 0)); head.add(at(cyl('#22222e', 0.9, 0.15), 0, 1.25, 0)); head.add(at(cyl('#22222e', 0.6, 1.0), 0, 1.75, 0));
      const nose = at(cone('#ff7a00', 0.16, 0.8), 0, 0.3, 1.3); nose.rotation.x = PI / 2; head.add(nose);
    } else {
      g.add(at(cyl('#ff9f1c', 1.3, 3.2), 0, 1.6, 0)); g.add(at(box('#ffffff', 1.6, 1.2, 0.1), 0, 2.0, 1.32));
      for (const sx of [-1, 1]) { const arm = at(cyl('#ff9f1c', 0.25, 2.2), sx * 1.6, 2.2, 0); arm.rotation.z = sx * 0.3; g.add(arm); }
      g.add(at(cyl('#3a3f4a', 0.4, 0.8), 0, 3.5, 0));
      head.position.y = 4.4; g.add(head);
      head.add(at(ball('#ffd6a0', 1.25), 0, 0.3, 0)); head.add(at(ball('#2b1a10', 1.3, 0.8, 1.3), 0, 0.85, -0.15));
      for (const sx of [-1, 1]) head.add(at(ball('#ff4d6d', 0.25), sx * 1.05, 1.0, 0));
    }
    const eyeM = new T.MeshStandardMaterial({ color: '#15122a', emissive: '#000000', roughness: 0.3 });
    for (const sx of [-1, 1]) { const e = new T.Mesh(sphG(), eyeM); e.scale.set(0.22, 0.28, 0.12); e.position.set(sx * 0.42, 0.45, style === 'snowbot' ? 0.98 : 1.18); head.add(e); }
    g.userData.head = head; g.userData.eyeM = eyeM;
    return g;
  }
  function rlMap(name, sky, surface, style, opts) {
    return {
      name,
      build(g, w) {
        w.setSky(sky);
        const s = g.state; s.ice = opts.ice || 0; s.spooky = !!opts.spooky; s.style = style;
        tint(w.ground(opts.edge, 300, { tile: 4 }), opts.edge);
        const len = RL.START - RL.FIN + 12;
        const field = new T.Mesh(new T.PlaneGeometry(RL.W * 2 + 1, len), new T.MeshStandardMaterial({ map: W3.surfaceTexture(surface, 1), roughness: surface === 'ice' ? 0.2 : 0.85 }));
        field.material.map.repeat.set(4, 16); tint(field, surface); field.rotation.x = -PI / 2; field.position.set(0, 0.01, (RL.START + RL.FIN) / 2 - 2); field.receiveShadow = true; w.scene.add(field);
        for (const sx of [-1, 1]) { const ln = new T.Mesh(new T.PlaneGeometry(0.22, len), new T.MeshBasicMaterial({ color: '#ffffff' })); ln.rotation.x = -PI / 2; ln.position.set(sx * (RL.W + 0.5), 0.02, field.position.z); w.scene.add(ln); }
        const st = new T.Mesh(new T.PlaneGeometry(RL.W * 2 + 1, 0.4), new T.MeshBasicMaterial({ color: '#ffffff' })); st.rotation.x = -PI / 2; st.position.set(0, 0.02, RL.START + 0.8); w.scene.add(st);
        const fc = document.createElement('canvas'); fc.width = 256; fc.height = 32; const fx = fc.getContext('2d'); for (let i = 0; i < 16; i++) for (let j = 0; j < 2; j++) { fx.fillStyle = (i + j) % 2 ? '#111' : '#fff'; fx.fillRect(i * 16, j * 16, 16, 16); }
        const fin = new T.Mesh(new T.PlaneGeometry(RL.W * 2 + 1, 1.6), new T.MeshBasicMaterial({ map: new T.CanvasTexture(fc) })); fin.rotation.x = -PI / 2; fin.position.set(0, 0.03, RL.FIN); w.scene.add(fin);
        // robot
        s.robot = rlRobot(style); g.add(s.robot, 0, 0, RL.FIN - 6);
        // a traffic light by the finish
        const tl = new T.Group(); tl.add(at(cyl('#3a3f4a', 0.15, 5), 0, 2.5, 0)); tl.add(at(box('#22222e', 1.0, 2.6, 0.7), 0, 5.6, 0));
        s.lamps = ['#ff3b3b', '#ffcf33', '#3bff6b'].map((c, i) => { const m = new T.MeshStandardMaterial({ color: '#333333', emissive: c, emissiveIntensity: 0.05 }); const l = new T.Mesh(sphG(), m); l.scale.setScalar(0.3); l.position.set(0, 6.4 - i * 0.8, 0.36); tl.add(l); return m; });
        g.add(tl, RL.W + 2.2, 0, RL.FIN + 0.5); const tl2 = tl.clone(); g.add(tl2, -RL.W - 2.2, 0, RL.FIN + 0.5);
        // obstacles to weave around
        s.obs = [];
        let tries = 0;
        while (s.obs.length < 15 && tries++ < 400) {
          const o = { x: U.rand(-RL.W + 1, RL.W - 1), z: U.rand(RL.FIN + 4, RL.START - 8), r: 0.75 };
          if (s.obs.some((q) => Math.hypot(q.x - o.x, q.z - o.z) < 3.4)) continue;
          s.obs.push(o); g.add(opts.obstacle(g), o.x, 0, o.z);
        }
        opts.decor(g, w);
        w.cam.tilt = 0.66; w.cam.minDist = 14; w.cam.maxDist = 22; w.cam.lookAhead = -3.5; w.cam.smooth = 3;
      },
    };
  }
  MM.register({
    id: 'red-light-green-light', name: 'Red Light, Green Light', emoji: '🚦', hue: 0, music: 'race', three: true,
    tag: 'Freeze when it turns red!',
    desc: 'Run up the field while the light is GREEN. On YELLOW the giant turns around, and on RED anyone still moving gets zapped way back! You slide a little when you stop, so stop early.',
    controls: 'Move · Action = SPRINT (careful!)',
    goal: 'First across the finish line wins!',
    duration: 42, rankBy: 'score',
    maps: [
      rlMap('Schoolyard', 'day', 'grass', 'doll', {
        edge: 'grass',
        obstacle: (g) => { const hb = new T.Group(); const c = at(cyl('#e8c35a', 0.75, 1.2, { flat: true }), 0, 0.75, 0); c.rotation.z = PI / 2; hb.add(c); for (const x of [-0.3, 0.3]) { const r = at(cyl('#b8902a', 0.77, 0.06), x, 0.75, 0); r.rotation.z = PI / 2; hb.add(r); } return hb; },
        decor(g, w) {
          for (let z = RL.START + 2; z > RL.FIN - 10; z -= 5) for (const sx of [-1, 1]) { g.add(g.props.tree({ scale: U.rand(1.3, 2) }), sx * U.rand(10, 14), 0, z + U.rand(-1, 1)); }
          for (let z = RL.START; z > RL.FIN - 4; z -= 2.2) for (const sx of [-1, 1]) { const f = g.props.fence(2.2); f.rotation.y = PI / 2; g.add(f, sx * (RL.W + 1.4), 0, z); }
          const school = g.props.house({ color: '#f6d6a8', roof: '#c0392b', w: 8, h: 4, d: 4 }); school.scale.setScalar(1.6); g.add(school, -14, 0, RL.FIN - 14);
          const cr = g.props.bleachers(10, 3); cr.rotation.y = -PI / 2; g.add(cr, 13, 0, -18);
          w.clouds(8, 16);
        },
      }),
      rlMap('Haunted Graveyard', 'night', 'dirt', 'ghost', {
        edge: 'dirt', spooky: true,
        obstacle: (g) => { const t = new T.Group(); t.add(at(box('#8d8f9e', 1.1, 1.3, 0.3), 0, 0.65, 0)); { const tp = at(cyl('#8d8f9e', 0.55, 0.3), 0, 1.3, 0); tp.rotation.x = PI / 2; t.add(tp); } t.add(at(box('#6b6d7c', 0.5, 0.08, 0.32), 0, 0.85, 0)); return t; },
        decor(g, w) {
          w.scene.add(new T.AmbientLight('#9fb4ff', 0.55));
          for (let z = RL.START; z > RL.FIN - 8; z -= 6) for (const sx of [-1, 1]) { const t = g.props.torch(); t.scale.setScalar(1.8); g.add(t, sx * (RL.W + 1.5), 0, z); }
          for (let i = 0; i < 26; i++) g.add(g.props.tree({ color: U.choice(['#3a2a4a', '#4a3060', '#2e3a5a']), scale: U.rand(1.4, 2.2) }), U.choice([-1, 1]) * U.rand(10.5, 16), 0, U.rand(RL.FIN - 10, RL.START + 4));
          for (let i = 0; i < 16; i++) { const p = g.props.pumpkin ? g.props.pumpkin() : at(ball('#ff7a00', 0.4, 0.32, 0.4, { emissive: '#7a2a00', ei: 0.5 }), 0, 0.3, 0); g.add(p, U.choice([-1, 1]) * U.rand(9, 12), 0, U.rand(RL.FIN, RL.START)); }
          w.point('#ff9a3a', 1.2, 24, 0, 4, -10); w.point('#9a7aff', 1.4, 30, 0, 8, RL.FIN);
          w.onUpdate((dt) => { if (Math.random() < dt * 8) w.fx.burst(U.rand(-12, 12), 0.2, U.rand(RL.FIN, RL.START), ['#c9d3ff', '#8fe9ff'], 1, { speed: 0.3, life: 2.5, size: 0.12, gravity: -0.5, up: 1 }); });
        },
      }),
      rlMap('Ice Rink', 'snow', 'ice', 'snowbot', {
        edge: 'snow', ice: 0.8,
        obstacle: (g) => { const b = box('#bfe8ff', 1.2, 1.1, 1.2, { rough: 0.1, metal: 0.2, opacity: 0.85 }); b.position.y = 0.55; b.rotation.y = U.rand(0, 1); return b; },
        decor(g, w) {
          for (let z = RL.START + 2; z > RL.FIN - 10; z -= 4) for (const sx of [-1, 1]) g.add(g.props.pine({ snow: Math.random() < 0.6, scale: U.rand(1.3, 2.1) }), sx * U.rand(10, 14), 0, z + U.rand(-1, 1));
          for (let z = RL.START; z > RL.FIN - 4; z -= 1.6) for (const sx of [-1, 1]) { const b = box('#ffffff', 0.3, 0.6, 1.5); g.add(b, sx * (RL.W + 1.2), 0.3, z); }
          w.onUpdate((dt) => { if (Math.random() < dt * 30) w.fx.burst(U.rand(-25, 25), 12, U.rand(-50, 10), '#ffffff', 1, { speed: 0.3, life: 5, size: 0.08, gravity: 0.6, drag: 0.2, up: 0 }); });
        },
      }),
    ],
    init(g) {
      const s = g.state; s.light = 'green'; s.lt = U.rand(2.6, 3.6); s.redT = 0; s.order = []; s.lastT = 0; s.turn = 0;
      g.spawnLine(RL.START + 1.2, -5.5, 5.5);
      for (const p of g.players) { p.face = undefined; p.seen = 'green'; p.lag = 0; p.pend = 'green'; p.greed = 0; p.done = false; p.zapT = 0; p.botT = 0; }
    },
    update(g, dt) {
      const s = g.state;
      // light cycle
      s.lt -= dt;
      if (s.lt <= 0) {
        if (s.light === 'green') { s.light = 'yellow'; s.lt = s.ice ? 1.0 : s.spooky ? U.rand(0.5, 0.75) : 0.75; g.sfx('tick'); }
        else if (s.light === 'yellow') { s.light = 'red'; s.lt = U.rand(1.6, 2.8); s.redT = 0; g.sfx('zap'); }
        else { s.light = 'green'; s.lt = s.spooky ? U.rand(1.0, 3.0) : U.rand(1.5, 3.0); g.sfx('go'); }
        for (const p of g.players) { p.pend = s.light; p.lag = (s.light === 'green' ? 0.6 : 1) * g.reaction() * (p.bot ? U.lerp(1.5, 0.85, p.skill) : 1); }
      }
      if (s.light === 'red') s.redT += dt;
      const want = s.light === 'green' ? PI : s.light === 'yellow' ? PI * 0.35 : 0;
      s.turn += (want - s.turn) * Math.min(1, dt * (s.light === 'green' ? 4 : 7));
      s.robot.userData.head.rotation.y = s.turn;
      s.robot.rotation.y = s.turn * 0.2;
      s.robot.userData.eyeM.emissive.set(s.light === 'red' ? '#ff2020' : '#000000');
      s.lamps.forEach((m, i) => { m.emissiveIntensity = (['red', 'yellow', 'green'][i] === s.light) ? 1.4 : 0.05; });
      for (const p of g.players) {
        g.tickTimers(p, dt);
        if (p.lag > 0) { p.lag -= dt; if (p.lag <= 0) p.seen = p.pend; }
        if (p.done) { p.vx *= 0.9; p.vz *= 0.9; p.x += p.vx * dt; p.z += p.vz * dt; p.mood = 'grin'; g.physics(p, dt); continue; }
        if (p.in.ap) g.dash(p, 8, 2);
        g.move(p, dt, { speed: 5.4, accel: 5.5, ice: s.ice });
        g.physics(p, dt);
        bounds(p, { x0: -RL.W, x1: RL.W, z0: RL.FIN - 6, z1: RL.START + 2.5 });
        g.solid(p, s.obs);
        const sp = Math.hypot(p.vx, p.vz);
        p.mood = p.stun > 0 ? 'dizzy' : s.light === 'red' ? (sp > 0.5 ? 'wow' : 'grin') : sp > 4 ? 'angry' : 'happy';
        if (s.light === 'red' && s.redT > 0.2 && sp > 0.85 && p.zapT <= 0) {
          // ZAP: back you go
          p.zapT = 1.2;
          g.burst(p.x, 0.8, p.z, ['#ff4d6d', '#ffe27a', '#ffffff'], 26, { speed: 5, life: 0.6, size: 0.14 });
          g.pop(p.x, 2.2, p.z, 'CAUGHT!', '#ff8fa3', 32); g.sfx('boom'); g.shake(5);
          p.z = Math.min(RL.START + 1, p.z + 11); p.vx = p.vz = 0; p.stun = 0.9; p.squash = 0.4;
          g.burst(p.x, 0.8, p.z, [p.color.light, '#ffffff'], 16, { speed: 3, life: 0.5, size: 0.12 });
        }
        p.zapT -= dt;
        p.score = Math.round((RL.START - p.z) * 10) / 10;
        if (p.z <= RL.FIN) {
          p.done = true; s.order.push(p); g.sfx(s.order.length === 1 ? 'win' : 'good'); g.confetti(p.x, 2, p.z, 50);
          g.pop(p.x, 2.4, p.z, ['1ST!', '2ND!', '3RD!', '4TH'][s.order.length - 1], p.color.light, 40);
        }
      }
      g.collide(0.5, 0.3);
      if (s.order.length === g.players.length) g.finish(s.order);
      else if (s.order.length) { s.lastT += dt; if (s.lastT > 5) g.finish(s.order.concat(g.players.filter((p) => !p.done).sort((a, b) => a.z - b.z))); }
    },
    bot(g, p, dt) {
      const s = g.state;
      if (p.done) return { x: 0, y: 0 };
      let go = p.seen === 'green';
      if (!go && p.greed > 0) { p.greed -= dt; go = true; }
      if (p.seen === 'yellow' && p.lastSeen === 'green' && Math.random() < (1 - p.skill) * 0.5) p.greed = U.rand(0.15, 0.4);
      p.lastSeen = p.seen;
      if (!go) return { x: 0, y: 0 };
      // weave around obstacles ahead
      let tx = p.tx ?? p.x;
      const ahead = s.obs.filter((o) => o.z < p.z && o.z > p.z - 4 && Math.abs(o.x - p.x) < o.r + 0.9);
      if (ahead.length) { const o = ahead[0]; tx = o.x + (o.x > p.x || (o.x === p.x && o.x > 0) ? -1 : 1) * (o.r + 1.3); if (Math.abs(tx) > RL.W - 0.5) tx = o.x - Math.sign(tx) * (o.r + 1.3); }
      else if (Math.abs(tx - p.x) < 0.3) tx = p.x;
      p.tx = tx;
      const dx = U.clamp((tx - p.x) * 0.8, -0.8, 0.8);
      const sprint = p.seen === 'green' && s.light === 'green' && s.lt > 1.2 && g.chance(0.5 * p.skill, dt);
      return { x: dx, y: -1, a: sprint };
    },
    hudText(g, p) { return p.done ? 'FINISHED' : Math.max(0, Math.ceil(p.z - RL.FIN)) + ' m to go'; },
    draw(g, c) {
      const s = g.state;
      // a big traffic light on the right
      const x = MM.W - 70, y = 260;
      c.fillStyle = 'rgba(10,5,30,0.75)'; U.roundRect(c, x - 40, y - 120, 80, 240, 24); c.fill();
      ['red', 'yellow', 'green'].forEach((L, i) => {
        const on = s.light === L;
        c.fillStyle = on ? { red: '#ff3b3b', yellow: '#ffcf33', green: '#3bff6b' }[L] : 'rgba(255,255,255,0.12)';
        c.beginPath(); c.arc(x, y - 75 + i * 75, on ? 30 : 26, 0, TAU); c.fill();
      });
      if (s.light === 'red') banner(c, 'RED LIGHT! FREEZE!', { color: '#ff6b6b', size: 46, edge: '#ff3b3b' });
      else if (s.light === 'yellow') banner(c, 'Yellow… stop!', { color: '#ffe27a', size: 36 });
      else if (g.t < 2) banner(c, 'GREEN: RUN!', { color: '#6bff8f', size: 40 });
    },
  });

  // ================================================================== MOLE WHACK
  // Moles pop out of holes all over the field: run to them and swing your hammer. Golden moles = 3, don't bonk the bunny!
  function moleMesh(kind) {
    const g = new T.Group();
    if (kind === 'bunny') {
      g.add(at(ball('#ffffff', 0.42, 0.5, 0.4), 0, 0.45, 0));
      for (const sx of [-1, 1]) { const e = at(ball('#ffffff', 0.09, 0.36, 0.06), sx * 0.15, 1.1, 0); e.rotation.z = -sx * 0.15; g.add(e); g.add(at(ball('#ffb3c8', 0.05, 0.26, 0.03), sx * 0.15, 1.1, 0.04)); }
      g.add(at(ball('#ff8fb0', 0.06, 0.05, 0.05), 0, 0.55, 0.4)); eyes(g, 0.68, 0.34, 0.13, 0.065);
    } else {
      const col = kind === 'gold' ? '#ffcc22' : '#8a5a36';
      g.add(at(ball(col, 0.44, 0.52, 0.42, kind === 'gold' ? { metal: 0.6, rough: 0.3, emissive: '#7a5200', ei: 0.35 } : {}), 0, 0.45, 0));
      g.add(at(ball(kind === 'gold' ? '#fff1a8' : '#d9b48a', 0.26, 0.2, 0.15), 0, 0.42, 0.33));
      g.add(at(ball('#ff6b9a', 0.08, 0.07, 0.07), 0, 0.52, 0.45)); eyes(g, 0.7, 0.34, 0.13, 0.06);
      for (const sx of [-1, 1]) g.add(at(ball(kind === 'gold' ? '#fff1a8' : '#d9b48a', 0.1, 0.06, 0.08), sx * 0.3, 0.2, 0.32));
      if (kind === 'gold') { const cr = new T.Group(); for (let i = 0; i < 5; i++) { const a = i / 5 * TAU; cr.add(at(cone('#ffe27a', 0.07, 0.18, { metal: 0.8, rough: 0.2 }), Math.cos(a) * 0.17, 0.08, Math.sin(a) * 0.17)); } cr.add(at(cyl('#ffe27a', 0.2, 0.08, { metal: 0.8, rough: 0.2 }), 0, 0, 0)); cr.position.y = 0.98; g.add(cr); }
      else g.add(at(ball('#ffcf33', 0.3, 0.16, 0.3, { rough: 0.4 }), 0, 0.86, 0));
    }
    return g;
  }
  function hammer(p) {
    const pivot = new T.Group(); pivot.position.set(0.5, 0.62, 0.05);
    const arm = new T.Group(); pivot.add(arm);
    arm.add(at(cyl('#8b5a2b', 0.05, 0.9), 0, 0.45, 0));
    const head = at(cyl(p.color.main, 0.2, 0.5, { rough: 0.4 }), 0, 0.95, 0); head.rotation.x = PI / 2; arm.add(head);
    for (const z of [-0.25, 0.25]) { const cap = at(cyl('#ffffff', 0.21, 0.05), 0, 0.95, z); cap.rotation.x = PI / 2; arm.add(cap); }
    p.obj.add(pivot);
    return arm;
  }
  function mwMap(name, sky, surface, layout, opts) {
    return {
      name,
      build(g, w) {
        w.setSky(sky);
        const s = g.state; s.fast = opts.fast || 1; s.devil = opts.devil ? { x: 6, z: -2, vx: 0, vz: 0 } : null; s.gold = opts.gold || 0.12; s.pairs = !!opts.pairs;
        w.ground(surface, 150, { tile: 3 });
        s.holes = layout().map(([x, z]) => {
          const grp = new T.Group();
          const mound = W3.mesh(W3.geo('mw-mound', () => new T.TorusGeometry(0.72, 0.2, 8, 24)), W3.mat(opts.mound)); mound.rotation.x = PI / 2; mound.position.y = 0.05; mound.scale.z = 0.7; grp.add(mound);
          const hole = new T.Mesh(W3.geo('mw-hole', () => new T.CircleGeometry(0.72, 24)), W3.mat('#1a0f08')); hole.rotation.x = -PI / 2; hole.position.y = 0.04; grp.add(hole);
          g.add(grp, x, 0, z);
          return { x, z, mole: null, cd: U.rand(0, 1) };
        });
        if (s.devil) {
          const dv = new T.Mesh(new T.ConeGeometry(1.4, 4.4, 18, 1, true), new T.MeshBasicMaterial({ color: '#d9a860', transparent: true, opacity: 0.6, side: T.DoubleSide, depthWrite: false }));
          dv.rotation.x = PI; dv.position.y = 2.2; s.devilObj = new T.Group(); s.devilObj.add(dv); w.scene.add(s.devilObj);
        }
        opts.decor(g, w);
        fixedCam(w, [0, 17, 14.5], [0, 0, 0.3]);
      },
    };
  }
  function mwSpawn(g) {
    const s = g.state;
    const free = s.holes.filter((h) => !h.mole && h.cd <= 0);
    if (!free.length) return;
    const h = U.choice(free);
    const r = Math.random();
    const kind = r < s.gold ? 'gold' : r < s.gold + 0.15 ? 'bunny' : 'mole';
    const obj = moleMesh(kind); g.add(obj, h.x, -1.1, h.z);
    obj.rotation.y = U.rand(-0.5, 0.5);
    h.mole = { obj, kind, h: -1.1, up: U.rand(1.4, 2.3) / s.fast * (kind === 'gold' ? 0.75 : 1), age: 0, hit: 0, hole: h };
  }
  MM.register({
    id: 'mole-whack', name: 'Mole Whack', emoji: '🔨', hue: 100, music: 'action', three: true,
    tag: 'Bonk the moles, spare the bunny!',
    desc: 'Moles pop out of holes all over the field. Run over and swing your hammer to bonk them before they hide! Golden moles are worth 3, but bonk a bunny and you lose 3. You can bonk other players too!',
    controls: 'Move · Action = SWING the hammer',
    goal: 'Most mole points wins!',
    duration: 32, rankBy: 'score',
    maps: [
      mwMap('Backyard Garden', 'day', 'grass', () => { const a = []; for (let i = 0; i < 5; i++) for (let j = 0; j < 3; j++) a.push([-9.6 + i * 4.8 + (j % 2) * 1.2 - 0.6, -4.6 + j * 4.6]); return a; }, {
        mound: '#8a5a36',
        decor(g, w) {
          hedge(g, w, () => g.props.fence(2.2, { color: '#ffffff' }), { x0: -14, x1: 14, z0: -8.6, z1: 8 }, 2.2);
          for (let i = 0; i < 14; i++) g.add(g.props.flowers(8, 1), U.rand(-13, 13), 0, U.choice([-7.8, 7.2]) + U.rand(-0.3, 0.3));
          const house = g.props.house({ color: '#d6ecff', roof: '#c0392b', w: 6, h: 3, d: 4 }); house.scale.setScalar(1.6); g.add(house, -6, 0, -15);
          w.scatter(() => g.props.tree({ scale: U.rand(1.3, 2) }), 18, 18, 32);
          for (let i = 0; i < 4; i++) { const cb = g.props.crate({ size: 0.8 }); g.add(cb, 14.8, 0, -6 + i * 4); }
          w.clouds(8, 14);
        },
      }),
      mwMap('Desert Dunes', 'sunset', 'sand', () => { const a = [[0, 0]]; for (let i = 0; i < 6; i++) { const t = i / 6 * TAU; a.push([Math.cos(t) * 4.6, Math.sin(t) * 3.4]); } for (let i = 0; i < 8; i++) { const t = i / 8 * TAU + 0.4; a.push([Math.cos(t) * 10, Math.sin(t) * 5.8]); } return a; }, {
        mound: '#c9a05a', devil: true, fast: 1.15,
        decor(g, w) {
          w.scatter(() => g.props.cactus(), 22, 15, 30);
          w.scatter(() => g.props.rock({ color: '#c48a5a', scale: U.rand(1.5, 3.5) }), 14, 16, 30);
          for (let i = 0; i < 3; i++) { const py = new T.Mesh(new T.ConeGeometry(9, 9, 4), W3.mat('#e0b070')); py.position.set(-30 + i * 22, 4.5, -60 - i * 8); py.rotation.y = 0.3; w.scene.add(py); }
          w.onUpdate((dt) => { if (Math.random() < dt * 10) w.fx.burst(U.rand(-20, 20), 0.1, U.rand(-10, 8), ['#e8c690', '#d9b477'], 1, { speed: 1.5, life: 1.2, size: 0.1, gravity: -0.2, up: 0.3 }); });
        },
      }),
      mwMap('Night Garden', 'night', 'grass', () => { const a = []; for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) a.push([-8.4 + i * 5.6, -4.4 + j * 4.4]); return a; }, {
        mound: '#5a3a22', fast: 1.25, gold: 0.2, pairs: true,
        decor(g, w) {
          w.scene.add(new T.AmbientLight('#b9c8ff', 0.5));
          for (const [x, z] of [[-13, -7], [13, -7], [-13, 6.5], [13, 6.5], [0, -8.5]]) { const l = g.props.lamp(); l.scale.setScalar(1.7); g.add(l, x, 0, z); }
          w.point('#ffe2a0', 1.3, 22, -7, 5, 0); w.point('#ffe2a0', 1.3, 22, 7, 5, 0); w.point('#bfe0ff', 0.8, 30, 0, 9, 6);
          w.scatter(() => g.props.mushroom(), 30, 14, 26);
          w.scatter(() => g.props.tree({ color: '#2f6a4a', scale: U.rand(1.4, 2.2) }), 18, 17, 32);
          w.onUpdate((dt) => { if (Math.random() < dt * 12) w.fx.burst(U.rand(-13, 13), U.rand(0.5, 3), U.rand(-7, 6), ['#fff7a0', '#d9ff7a'], 1, { speed: 0.4, life: 1.6, size: 0.07, gravity: -0.3, up: 1 }); });
        },
      }),
    ],
    init(g) {
      const s = g.state; s.spawn = 0.5;
      g.spawnLine(5.6, -6, 6);
      for (const p of g.players) { p.hammer = hammer(p); p.swing = 0; p.swingCd = 0; p.hitDone = true; p.tgt = null; p.wait = 0; }
    },
    update(g, dt) {
      const s = g.state;
      s.spawn -= dt;
      if (s.spawn <= 0) {
        s.spawn = U.lerp(0.62, 0.36, Math.min(1, g.t / g.duration)) / s.fast * (4 / Math.max(2, g.players.length)) ** 0.3;
        mwSpawn(g); if (s.pairs && Math.random() < 0.4) mwSpawn(g);
      }
      // dust devil
      if (s.devil) {
        const d = s.devil;
        d.vx += U.rand(-1, 1) * dt * 12 - d.x * dt * 0.3; d.vz += U.rand(-1, 1) * dt * 12 - d.z * dt * 0.5;
        const sp = Math.hypot(d.vx, d.vz); if (sp > 3) { d.vx *= 3 / sp; d.vz *= 3 / sp; }
        d.x = U.clamp(d.x + d.vx * dt, -11, 11); d.z = U.clamp(d.z + d.vz * dt, -6, 6);
        s.devilObj.position.set(d.x, 0, d.z); s.devilObj.rotation.y += dt * 9;
        if (Math.random() < dt * 30) { const a = U.rand(0, TAU); g.burst(d.x + Math.cos(a) * 0.8, U.rand(0.2, 3), d.z + Math.sin(a) * 0.8, ['#e8c690', '#c9a05a'], 1, { speed: 2, life: 0.6, size: 0.12, gravity: -1 }); }
      }
      for (const p of g.players) {
        g.tickTimers(p, dt); p.swingCd -= dt;
        g.move(p, dt, { speed: 7.2 });
        g.physics(p, dt);
        bounds(p, { x0: -12.5, x1: 12.5, z0: -6.8, z1: 6.8 });
        if (s.devil && p.stun <= 0 && Math.hypot(p.x - s.devil.x, p.z - s.devil.z) < 1.4) { p.stun = 0.7; g.knock(p, p.x - s.devil.x + 0.01, p.z - s.devil.z, 10); g.sfx('whoosh'); g.pop(p.x, 2, p.z, 'WHIRL!', '#ffe2a0', 24); }
        if (p.in.ap && p.swingCd <= 0 && p.stun <= 0) { p.swing = 0.001; p.swingCd = 0.42; p.hitDone = false; g.sfx('whoosh'); }
        if (p.swing > 0) {
          p.swing += dt;
          const k = p.swing;
          p.hammer.rotation.x = k < 0.11 ? U.lerp(-0.6, 1.75, k / 0.11) : U.lerp(1.75, -0.6, Math.min(1, (k - 0.11) / 0.22));
          if (k >= 0.11 && !p.hitDone) { p.hitDone = true; mwHit(g, p); }
          if (k > 0.33) { p.swing = 0; p.hammer.rotation.x = -0.6; }
        } else p.hammer.rotation.x = -0.6 + Math.sin(g.t * 4 + p.i) * 0.05;
        p.mood = p.stun > 0 ? 'dizzy' : p.swing > 0 ? 'angry' : p.happyT > 0 ? 'grin' : 'happy';
        p.happyT = (p.happyT || 0) - dt;
      }
      g.collide(0.5, 0.3);
      for (const h of s.holes) {
        h.cd -= dt;
        const m = h.mole; if (!m) continue;
        m.age += dt;
        if (m.hit > 0) { m.hit += dt; m.obj.scale.set(1 + m.hit, Math.max(0.05, 1 - m.hit * 4), 1 + m.hit); m.h -= dt * 2; }
        else {
          const target = m.age < m.up ? 0 : -1.2;
          m.h += (target - m.h) * Math.min(1, dt * (target === 0 ? 12 : 8));
          m.obj.rotation.z = m.kind === 'bunny' ? Math.sin(g.t * 6) * 0.08 : 0;
        }
        m.obj.position.set(h.x, m.h, h.z);
        if ((m.age > m.up + 0.5 && m.hit <= 0) || m.hit > 0.6) { g.remove(m.obj); h.mole = null; h.cd = U.rand(0.3, 0.8); }
      }
    },
    bot(g, p, dt) {
      const s = g.state;
      p.wait -= dt;
      if (p.tgt && (!p.tgt.hole.mole || p.tgt.hole.mole !== p.tgt || p.tgt.hit > 0 || p.tgt.age > p.tgt.up)) p.tgt = null;
      if (!p.tgt && p.wait <= 0) {
        let best = null, bv = -1e9;
        for (const h of s.holes) {
          const m = h.mole; if (!m || m.hit > 0 || m.age < U.lerp(0.55, 0.1, p.skill)) continue;
          const isBunny = m.kind === 'bunny';
          if (isBunny && Math.random() > (1 - p.skill) * 0.25) continue;
          const d = Math.hypot(p.x - h.x, p.z - h.z), eta = d / 7 + 0.15;
          if (eta > m.up - m.age + 0.2) continue;
          let rival = 1e9, claimed = false;
          for (const q of g.players) { if (q === p) continue; const dq = Math.hypot(q.x - h.x, q.z - h.z); rival = Math.min(rival, dq); if (q.tgt === m && dq < d) claimed = true; }
          const v = (m.kind === 'gold' ? 3 : 1) * 4 - eta * 3 - (rival < d * 0.6 ? 2 * p.skill : 0) - (claimed ? 6 * p.skill : 0);
          if (v > bv) { bv = v; best = m; }
        }
        p.tgt = best; p.wait = best ? 0 : 0.15;
      }
      if (!p.tgt) { const st = g.steer(p, 0, 0, 0.3); return Math.hypot(p.x, p.z) < 2 ? { x: 0, y: 0 } : { x: st.x * 0.6, y: st.y * 0.6 }; }
      const h = p.tgt.hole;
      const dx = h.x - p.x, dz = h.z - p.z, d = Math.hypot(dx, dz);
      // stop just short of the hole so the hammer lands on it
      if (d < 0.95) {
        const f = p.obj.userData.face, fx = Math.sin(f), fz = Math.cos(f);
        const facing = (fx * dx + fz * dz) / (d || 1) > 0.6;
        if (!facing) return { x: dx / (d || 1) * 0.35, y: dz / (d || 1) * 0.35 };
        return { x: 0, y: 0, a: p.swingCd <= 0 && Math.random() < U.lerp(0.25, 0.8, p.skill) };
      }
      return g.steer(p, h.x - dx / (d || 1) * 0.75, h.z - dz / (d || 1) * 0.75, 0.35);
    },
    draw(g, c) { if (g.t < 2.5) banner(c, 'Bonk moles! Gold = 3 · bunny = −3', { color: '#ffe27a', size: 32 }); },
  });
  function mwHit(g, p) {
    const s = g.state;
    const f = p.obj.userData.face; const hx = p.x + Math.sin(f) * 0.8, hz = p.z + Math.cos(f) * 0.8;
    let any = false;
    g.burst(hx, 0.15, hz, '#d8c8a4', 5, { speed: 2.5, life: 0.35, size: 0.1 });
    for (const h of s.holes) {
      const m = h.mole; if (!m || m.hit > 0 || m.h < -0.6) continue;
      if (Math.hypot(hx - h.x, hz - h.z) < 1.0) {
        m.hit = 0.001; any = true;
        if (m.kind === 'bunny') { g.addScore(p, -3, { x: h.x, y: 1.8, z: h.z }); g.sfx('bad'); p.stun = 0.6; g.burst(h.x, 0.8, h.z, ['#ffffff', '#ffb3c8'], 20, { speed: 4, life: 0.6, size: 0.12 }); g.pop(h.x, 2.6, h.z, 'POOR BUNNY!', '#ff8fa3', 26); }
        else { const v = m.kind === 'gold' ? 3 : 1; g.addScore(p, v, { x: h.x, y: 1.8, z: h.z }); g.sfx(v > 1 ? 'good' : 'hit'); p.happyT = 0.6; g.burst(h.x, 0.7, h.z, v > 1 ? ['#ffe27a', '#ffffff', '#ffcc22'] : ['#ffe27a', '#ffffff', '#8a5a36'], v > 1 ? 30 : 14, { speed: 5, life: 0.5, size: 0.12 }); g.shake(v > 1 ? 6 : 3); }
      }
    }
    for (const q of g.players) {
      if (q === p || q.stun > 0) continue;
      if (Math.hypot(hx - q.x, hz - q.z) < 0.85) { q.stun = 0.8; g.knock(q, q.x - p.x, q.z - p.z, 7); g.sfx('hit'); g.pop(q.x, 2.1, q.z, 'BONK!', '#ffffff', 24); g.shake(4); any = true; }
    }
    if (!any) g.sfx('tick');
  }
})();
