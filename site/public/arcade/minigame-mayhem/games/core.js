/* Minigame Mayhem — core minigames, 3D free-roam versions (the worked examples for games/README.md). */
'use strict';
(function () {
  const { U } = MM;
  const TAU = U.TAU;

  // 2D helper kept for any 2D minigame still in the set
  MM.bumpPlayers = function (g, r, strength = 1) {
    const ps = g.players.filter((p) => !p.out && !p.falling);
    for (let a = 0; a < ps.length; a++) for (let b = a + 1; b < ps.length; b++) {
      const p = ps[a], q = ps[b];
      const dx = q.x - p.x, dy = q.y - p.y, d = Math.hypot(dx, dy);
      if (d > 0 && d < r * 2) {
        const nx = dx / d, ny = dy / d, ov = r * 2 - d;
        p.x -= nx * ov / 2; p.y -= ny * ov / 2; q.x += nx * ov / 2; q.y += ny * ov / 2;
        const rel = (q.vx - p.vx) * nx + (q.vy - p.vy) * ny;
        if (rel < 0) { const j = -rel * (1 + 0.6 * strength) * 0.6; p.vx -= nx * j; p.vy -= ny * j; q.vx += nx * j; q.vy += ny * j; }
      }
    }
  };

  // ===================================================================== SUMO SMASH
  // A floating ring that shrinks. Dash into people to knock them off. Last one standing wins.
  function sumoMap(name, sky, top, side, below, opts = {}) {
    return {
      name,
      build(g, w) {
        w.setSky(sky);
        const s = g.state;
        s.R0 = 10; s.R = 10; s.ice = opts.ice || 0;
        if (below === 'lava' || below === 'water') w.liquid(below, 220, -2.5);
        s.island = w.island(top, s.R0, 2.4, side);
        // a white boundary ring on the island
        const T = g.T;
        s.edge = new T.Mesh(new T.TorusGeometry(1, 0.035, 6, 72), new T.MeshBasicMaterial({ color: opts.edge || '#ffffff' }));
        s.edge.rotation.x = Math.PI / 2; s.edge.position.y = 0.03; w.scene.add(s.edge);
        const mark = new T.Mesh(new T.RingGeometry(2.6, 2.85, 48), new T.MeshBasicMaterial({ color: opts.edge || '#ffffff', transparent: true, opacity: 0.5 }));
        mark.rotation.x = -Math.PI / 2; mark.position.y = 0.02; w.scene.add(mark);
        if (opts.decor) opts.decor(g, w);
        g.floorAt = (x, z) => (Math.hypot(x, z) <= s.R + 0.15 ? 0 : null);
        w.cam.minDist = 15; w.cam.maxDist = 21; w.cam.tilt = 0.82;
      },
    };
  }
  MM.register({
    id: 'sumo-smash', name: 'Sumo Smash', emoji: '🤼', hue: 20, music: 'action', three: true,
    tag: 'Push everyone off the ring!',
    desc: 'The ring floats over danger and keeps shrinking. Ram the others off the edge and be the last one standing.',
    controls: 'Move · Action = DASH (charge into people)',
    goal: 'Last one on the ring wins!',
    duration: 45, rankBy: 'survival',
    maps: [
      sumoMap('Lava Lake', 'lava', 'stone', '#4a2a20', 'lava', {
        edge: '#ffb000',
        decor(g, w) {
          w.scatter(() => g.props.rock({ color: '#3a2620', scale: U.rand(1.5, 3.5) }), 18, 16, 30);
          for (let i = 0; i < 8; i++) { const a = i / 8 * TAU; const t = g.props.torch(); t.scale.setScalar(1.6); g.add(t, Math.cos(a) * 12.5, -2.4, Math.sin(a) * 12.5); }
          w.onUpdate((dt) => { if (Math.random() < dt * 25) w.fx.burst(U.rand(-25, 25), -2.3, U.rand(-25, 10), ['#ffb000', '#ff5a00', '#ffe27a'], 1, { speed: 0.5, life: 2.5, size: 0.12, gravity: -1.5, up: 1 }); });
        },
      }),
      sumoMap('Sky Temple', 'day', 'grass', '#8a6a4a', 'none', {
        decor(g, w) {
          for (let i = 0; i < 10; i++) { const a = i / 10 * TAU; const pl = g.props.pillar(U.rand(3, 5)); g.add(pl, Math.cos(a) * 14, -6, Math.sin(a) * 14); }
          w.clouds(10, -4); w.clouds(8, 18);
          const ground = w.ground('grass', 300, { y: -40 });
          ground.material.color.set('#9fd18a');
        },
      }),
      sumoMap('Frozen Pond', 'snow', 'ice', '#9fc4dc', 'water', {
        ice: 0.65, edge: '#3fa7ff',
        decor(g, w) {
          w.scatter(() => g.props.pine({ snow: Math.random() < 0.5, scale: U.rand(1.2, 2) }), 30, 15, 34);
          w.scatter(() => g.props.rock({ color: '#e8f2fb', scale: U.rand(1, 2.5) }), 10, 13, 25);
          w.onUpdate((dt) => { if (Math.random() < dt * 30) w.fx.burst(U.rand(-25, 25), 12, U.rand(-25, 10), '#ffffff', 1, { speed: 0.3, life: 5, size: 0.08, gravity: 0.6, drag: 0.2, up: 0 }); });
        },
      }),
    ],
    init(g) {
      g.spawnCircle(0, 0, 4);
      for (const p of g.players) p.splashed = false;
    },
    update(g, dt) {
      const s = g.state;
      s.R = Math.max(4.2, s.R0 - Math.max(0, g.t - 6) * 0.17);
      const k = s.R / s.R0;
      s.island.scale.set(k, 1, k); s.edge.scale.setScalar(s.R - 0.15);
      s.edge.material.color.setHSL(0.08, 1, 0.55 + 0.25 * Math.sin(g.t * 6));
      for (const p of g.players) {
        if (p.out) continue;
        g.tickTimers(p, dt);
        if (p.grounded) {
          if (p.in.ap) g.dash(p, 13, 1.2);
          g.move(p, dt, { speed: 6.5, ice: s.ice, accel: 9 });
        } else { p.x += p.vx * dt; p.z += p.vz * dt; }
        p.mood = p.dashT > 0 ? 'angry' : !p.grounded ? 'wow' : 'happy';
        const ev = g.physics(p, dt);
        if (!p.grounded && p.y < -1.2 && !p.splashed) {
          p.splashed = true; g.sfx(g.mapIndex === 1 ? 'whoosh' : 'splash');
          g.burst(p.x, -2.2, p.z, g.mapIndex === 0 ? ['#ff5a00', '#ffb000', '#ffe27a'] : ['#bfe8ff', '#ffffff'], 30, { speed: 6, life: 0.9 });
        }
        if (ev === 'fall') g.eliminate(p, { fx: false });
        p.score = -Math.hypot(p.x, p.z);
      }
      g.collide(0.5, 0, (a, b) => { if (a.dashT > 0) b.stun = 0.22; if (b.dashT > 0) a.stun = 0.22; });
    },
    bot(g, p) {
      const s = g.state;
      const look = U.lerp(0.15, 0.5, g.botSkill);
      const fx = p.x + p.vx * look, fz = p.z + p.vz * look;
      if (Math.hypot(fx, fz) > s.R * U.lerp(0.95, 0.72, g.botSkill)) return g.steer(p, 0, 0, 0.3);
      const others = g.players.filter((q) => q !== p && !q.out && q.grounded);
      let tgt = null, best = 1e9;
      for (const q of others) { const v = g.dist(p, q) - Math.hypot(q.x, q.z) * 0.6; if (v < best) { best = v; tgt = q; } }
      if (!tgt) return { x: 0, y: 0 };
      const n = U.norm(tgt.x, tgt.z);
      const near = g.dist(p, tgt) < 2.8;
      const mv = near ? g.steer(p, tgt.x, tgt.z) : g.steer(p, tgt.x - n.x * 1.2, tgt.z - n.y * 1.2);
      // only dash when the target is between me and the edge
      const aligned = (tgt.x - p.x) * n.x + (tgt.z - p.z) * n.y > 0.4;
      return Object.assign(mv, { a: near && aligned && (p.dashCd || 0) <= 0 && Math.random() < 0.06 * (0.4 + g.botSkill) });
    },
  });

  // ===================================================================== COIN RUSH
  function coinMap(name, sky, ground, decor) {
    return { name, build(g, w) { w.setSky(sky); w.ground(ground, 120, { tile: 3 }); decor(g, w); g.state.bounds = { x0: -13, x1: 13, z0: -7.5, z1: 7.5 }; w.cam.minDist = 20; w.cam.maxDist = 23; w.cam.tilt = 1.05; w.cam.fixed = { pos: [0, 15.5, 15], look: [0, 0, 1.2] }; } };
  }
  function wallRing(g, w, make, step = 2.2) {
    const b = { x0: -14.2, x1: 14.2, z0: -8.7, z1: 8.7 };
    for (let x = b.x0; x <= b.x1 + 0.01; x += step) { g.add(make(), x, 0, b.z0); g.add(make(), x, 0, b.z1); }
    for (let z = b.z0 + step; z < b.z1; z += step) { g.add(make(), b.x0, 0, z); g.add(make(), b.x1, 0, z); }
  }
  MM.register({
    id: 'coin-rush', name: 'Coin Rush', emoji: '🪙', hue: 48, music: 'funky', three: true,
    tag: 'Grab the most coins!',
    desc: 'Coins rain down from the sky. Grab as many as you can. Dash into someone and their coins go flying for you to steal!',
    controls: 'Move · Action = DASH (knock coins loose)',
    goal: 'Most coins when time runs out wins!',
    duration: 30, rankBy: 'score',
    maps: [
      coinMap('Treasure Cave', 'indoor', 'stone', (g, w) => {
        wallRing(g, w, () => g.props.rock({ color: U.choice(['#5a4a44', '#6b5a50', '#4a3a34']), scale: U.rand(1.6, 2.4) }), 1.8);
        for (const [x, z] of [[-14, -8.5], [14, -8.5], [-14, 8.5], [14, 8.5], [0, -9]]) { const t = g.props.torch(); t.scale.setScalar(1.8); g.add(t, x, 0, z); w.point('#ffaa44', 1.4, 16, x, 2.6, z); }
        for (let i = 0; i < 12; i++) { const gm = g.props.gem(U.choice(['#4cc9f0', '#c77dff', '#4ee07a'])); gm.scale.setScalar(U.rand(1.5, 3)); g.add(gm, U.choice([-1, 1]) * U.rand(15, 22), -0.5, U.rand(-12, 10)); }
        w.scene.add(new g.T.AmbientLight('#ffcc88', 0.15));
      }),
      coinMap('Pirate Beach', 'day', 'sand', (g, w) => {
        w.liquid('water', 240, -0.3);
        const isl = w.island('sand', 1, 1, '#d9b877', 'box', 1); isl.scale.set(16, 1, 10.5); isl.position.y = -0.48;
        w.scatter(() => g.props.palm({ scale: U.rand(1.1, 1.6) }), 10, 18, 26);
        for (let i = 0; i < 8; i++) g.add(g.props.barrel(), U.choice([-1, 1]) * U.rand(14.5, 16), 0, U.rand(-9, 9));
        const chest = g.props.crate({ size: 1.4 }); g.add(chest, 0, 0, -9.6);
        w.clouds(6, 14);
      }),
      coinMap('Candy Clouds', 'sunset', 'checker', (g, w) => {
        wallRing(g, w, () => g.props.balloon(), 2.4);
        w.scatter(() => g.props.mushroom(), 30, 16, 30);
        w.scatter(() => { const c = g.props.cloud({ scale: U.rand(1.5, 2.5) }); c.position.y = U.rand(-3, -1); return c; }, 14, 18, 32);
      }),
    ],
    init(g) {
      const s = g.state; s.coins = []; s.spawn = 0;
      g.spawnCircle(0, 0, 3.5);
      for (let i = 0; i < 10; i++) addCoin(g, false, true);
    },
    update(g, dt) {
      const s = g.state;
      s.spawn -= dt;
      if (s.spawn <= 0 && s.coins.length < 26) { s.spawn = 0.25; addCoin(g, Math.random() < 0.07); }
      for (const p of g.players) {
        g.tickTimers(p, dt);
        if (p.in.ap) g.dash(p, 14, 1);
        g.move(p, dt, { speed: 7.5 });
        g.physics(p, dt);
        g.bound(p, s.bounds, 0.3);
        p.mood = p.stun > 0 ? 'dizzy' : p.dashT > 0 ? 'angry' : 'happy';
        for (let i = s.coins.length - 1; i >= 0; i--) {
          const c = s.coins[i];
          if (c.y > 1.2) continue;
          if (Math.hypot(p.x - c.x, p.z - c.z) < 0.95) {
            g.addScore(p, c.big ? 5 : 1, { x: c.x, y: 1.4, z: c.z });
            g.sfx(c.big ? 'good' : 'coin');
            g.burst(c.x, 0.6, c.z, c.big ? ['#bff6ff', '#4cc9f0', '#ffffff'] : ['#ffe27a', '#ffcc22', '#ffffff'], c.big ? 24 : 10, { speed: 4, life: 0.5, size: 0.1, gravity: 4 });
            g.remove(c.obj); s.coins.splice(i, 1);
          }
        }
      }
      // dash hits knock coins loose
      for (const p of g.players) for (const q of g.players) {
        if (p === q || p.dashT <= 0 || q.stun > 0) continue;
        if (g.dist(p, q) < 1.3) {
          const drop = Math.min(q.score, 3);
          q.score -= drop; q.stun = 0.7; g.knock(q, q.x - p.x, q.z - p.z, 10);
          for (let i = 0; i < drop; i++) addCoin(g, false, false, q.x, q.z);
          g.pop(q.x, 1.8, q.z, drop ? '-' + drop : 'BONK!', '#ff8fa3', 32); g.sfx('hit'); g.shake(6);
          p.dashT = 0;
        }
      }
      g.collide(0.5, 0.2);
      for (const c of s.coins) {
        c.vy -= 22 * dt; c.x += c.vx * dt; c.z += c.vz * dt; c.y += c.vy * dt;
        c.x = U.clamp(c.x, s.bounds.x0, s.bounds.x1); c.z = U.clamp(c.z, s.bounds.z0, s.bounds.z1);
        if (c.y <= 0) { c.y = 0; if (Math.abs(c.vy) > 3) { c.vy = -c.vy * 0.4; if (c.fresh) { g.sfx('tick'); c.fresh = false; } } else c.vy = 0; c.vx *= 0.6; c.vz *= 0.6; }
        c.obj.position.set(c.x, c.y + Math.sin(g.t * 3 + c.ph) * 0.08, c.z);
        c.obj.rotation.y += dt * 3;
        c.shadow.position.set(c.x, 0.02, c.z); c.shadow.scale.setScalar(Math.max(0.2, 1 - c.y / 14));
      }
    },
    bot(g, p) {
      const s = g.state;
      let best = null, bv = -1e9;
      for (const c of s.coins) {
        const d = Math.hypot(p.x - c.x, p.z - c.z);
        let rival = 1e9; for (const q of g.players) if (q !== p) rival = Math.min(rival, Math.hypot(q.x - c.x, q.z - c.z));
        const v = (c.big ? 5 : 1) * 12 - d * U.lerp(1.6, 1, g.botSkill) - (rival < d * 0.6 ? 8 : 0) - (c.y > 4 ? 3 : 0);
        if (v > bv) { bv = v; best = c; }
      }
      const leader = g.players.filter((q) => q !== p).sort((a, b) => b.score - a.score)[0];
      if (leader && leader.score > 2 && g.dist(p, leader) < 3 && Math.random() < 0.06 * g.botSkill) return Object.assign(g.steer(p, leader.x, leader.z), { a: true });
      if (!best) return { x: 0, y: 0 };
      return g.steer(p, best.x, best.z);
    },
  });
  function addCoin(g, big, onGround, x, z) {
    const s = g.state;
    const obj = big ? g.props.gem('#4cc9f0') : g.props.coin();
    if (!big) obj.children[0].position.y = 0.4;
    obj.scale.setScalar(big ? 1.3 : 1.15);
    g.add(obj);
    const shadow = new g.T.Mesh(MM.W3.geo('coinshadow', () => new g.T.CircleGeometry(0.35, 16)), new g.T.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.3, depthWrite: false }));
    shadow.rotation.x = -Math.PI / 2; g.scene.add(shadow);
    const dropped = x !== undefined;
    s.coins.push({
      obj, shadow, big: !!big, ph: U.rand(0, TAU), fresh: true,
      x: dropped ? x : U.rand(s.bounds.x0 + 1, s.bounds.x1 - 1), z: dropped ? z : U.rand(s.bounds.z0 + 1, s.bounds.z1 - 1),
      y: onGround ? 0 : dropped ? 1 : 14, vx: dropped ? U.rand(-6, 6) : 0, vz: dropped ? U.rand(-6, 6) : 0, vy: dropped ? U.rand(6, 10) : 0,
    });
  }

  // ===================================================================== MASH DASH
  // Free-roam sprint down a long course: mash to build speed, steer around obstacles, first over the line wins.
  const LEN = 70;
  function dashMap(name, sky, ground, edge, decor) {
    return {
      name,
      build(g, w) {
        w.setSky(sky);
        w.ground(edge, 300, { tile: 4 });
        const T = g.T;
        const track = new T.Mesh(new T.PlaneGeometry(13, LEN + 20), new T.MeshStandardMaterial({ map: MM.W3.surfaceTexture(ground, 1), roughness: 0.85 }));
        track.material.map.repeat.set(3, 20); track.rotation.x = -Math.PI / 2; track.position.set(0, 0.01, -LEN / 2 + 4); track.receiveShadow = true; w.scene.add(track);
        for (const sx of [-1, 1]) { const line = new T.Mesh(new T.PlaneGeometry(0.25, LEN + 20), new T.MeshBasicMaterial({ color: '#ffffff' })); line.rotation.x = -Math.PI / 2; line.position.set(sx * 6.5, 0.02, -LEN / 2 + 4); w.scene.add(line); }
        // finish line: checker strip + arch
        const fc = document.createElement('canvas'); fc.width = 256; fc.height = 32; const fx = fc.getContext('2d'); for (let i = 0; i < 16; i++) for (let j = 0; j < 2; j++) { fx.fillStyle = (i + j) % 2 ? '#111' : '#fff'; fx.fillRect(i * 16, j * 16, 16, 16); }
        const fin = new T.Mesh(new T.PlaneGeometry(13, 1.6), new T.MeshBasicMaterial({ map: new T.CanvasTexture(fc) })); fin.rotation.x = -Math.PI / 2; fin.position.set(0, 0.03, -LEN); w.scene.add(fin);
        for (const sx of [-1, 1]) { const post = g.props.pillar(4.5, '#ff4d6d'); g.add(post, sx * 7, 0, -LEN); }
        const banner = MM.W3.mesh(new T.BoxGeometry(14.5, 1, 0.3), MM.W3.mat('#ff4d6d')); banner.position.set(0, 4.6, -LEN); w.scene.add(banner);
        const bb = g.props.bunting(14); bb.position.set(0, 4.0, -LEN + 0.2); w.scene.add(bb);
        // distance markers
        for (let m = 10; m < LEN; m += 10) { const fl = g.props.flag(m % 20 ? '#3fa7ff' : '#ffcf33'); g.add(fl, -7.2, 0, -m); g.add(g.props.flag(m % 20 ? '#3fa7ff' : '#ffcf33'), 7.2, 0, -m); }
        // obstacles: rows of cones/hay with gaps
        const obs = [];
        for (let z = -10; z > -LEN + 6; z -= U.rand(7, 9)) {
          const gap = U.randi(0, 3);
          for (let k = 0; k < 4; k++) {
            if (k === gap) continue;
            const x = -4.9 + k * 3.27 + U.rand(-0.4, 0.4);
            const o = decor.obstacle(g); g.add(o, x, 0, z);
            obs.push({ x, z, r: 0.8 });
          }
        }
        g.state.obs = obs;
        decor.scene(g, w);
        w.cam.tilt = 0.62; w.cam.minDist = 13; w.cam.maxDist = 22; w.cam.lookAhead = -3; w.cam.smooth = 3;
      },
    };
  }
  MM.register({
    id: 'mash-dash', name: 'Mash Dash', emoji: '🏃', hue: 120, music: 'race', three: true,
    tag: 'Mash to sprint!',
    desc: 'A sprint down an obstacle course! Tap your action button as fast as you can to build speed, and steer around the obstacles.',
    controls: 'Tap ACTION fast to run · steer left/right',
    goal: 'First across the finish line wins!',
    duration: 35, rankBy: 'score',
    maps: [
      dashMap('Stadium Sprint', 'day', 'road', 'grass', {
        obstacle: (g) => { const c = new g.T.Group(); const cone = MM.W3.mesh(MM.W3.geo('cone', () => new g.T.ConeGeometry(0.45, 1.1, 12)), MM.W3.mat('#ff7a00')); cone.position.y = 0.55; c.add(cone); const band = MM.W3.mesh(MM.W3.geo('coneband', () => new g.T.CylinderGeometry(0.27, 0.33, 0.18, 12)), MM.W3.mat('#ffffff')); band.position.y = 0.6; c.add(band); return c; },
        scene: (g, w) => { for (let z = 0; z > -LEN - 10; z -= 9) for (const sx of [-1, 1]) { const b = g.props.bleachers(9, 3); b.position.set(sx * 10.5, 0, z); b.rotation.y = sx * Math.PI / 2; w.scene.add(b); } w.clouds(8, 16); },
      }),
      dashMap('Beach Dash', 'sunset', 'sand', 'sand', {
        obstacle: (g) => { const c = g.props.crate({ size: 1.1 }); return c; },
        scene: (g, w) => { w.liquid('water', 300, -0.2).position.x = 60; for (let z = 0; z > -LEN - 10; z -= 6) { g.add(g.props.palm(), -9 - U.rand(0, 3), 0, z + U.rand(-2, 2)); g.add(g.props.palm(), 9 + U.rand(0, 3), 0, z + U.rand(-2, 2)); } },
      }),
      dashMap('Moon Run', 'space', 'metal', 'space', {
        obstacle: (g) => g.props.rock({ color: '#b7b2d6', scale: 1.3 }),
        scene: (g, w) => { w.scatter(() => g.props.rock({ color: '#8a85a8', scale: U.rand(2, 5) }), 30, 12, 40, 0, -35); g.gravity = 20; const planet = new g.T.Mesh(new g.T.SphereGeometry(14, 32, 24), MM.W3.mat('#7b6cff', { flat: false, emissive: '#2a1a7a', ei: 0.5 })); planet.position.set(-30, 18, -90); w.scene.add(planet); },
      }),
    ],
    init(g) {
      const s = g.state; s.order = []; s.lastT = 0;
      g.spawnLine(2, -4.5, 4.5);
      for (const p of g.players) { p.boost = 0; p.done = false; p.taps = 0; p.botT = 0; p.face = Math.PI; }
    },
    update(g, dt) {
      const s = g.state;
      for (const p of g.players) {
        g.tickTimers(p, dt);
        if (p.done) { p.vx *= 0.9; p.vz *= 0.9; p.x += p.vx * dt; p.z += p.vz * dt; p.mood = 'grin'; g.physics(p, dt); continue; }
        if (p.in.ap && p.stun <= 0) { p.boost = Math.min(9, p.boost + 1.2); p.taps++; if (p.taps % 2) g.sfx('tick'); }
        p.boost *= Math.exp(-1.1 * dt);
        const fwd = p.stun > 0 ? 0 : 1.2 + p.boost;
        p.vz += (-fwd - p.vz) * (1 - Math.exp(-8 * dt));
        p.vx += (p.in.x * 5.5 - p.vx) * (1 - Math.exp(-10 * dt));
        p.x += p.vx * dt; p.z += p.vz * dt;
        g.bound(p, { x0: -6, x1: 6, z0: -LEN - 30, z1: 3 });
        g.physics(p, dt);
        p.face = Math.atan2(p.vx * 0.4, -1) ;
        p.mood = p.stun > 0 ? 'dizzy' : p.boost > 6 ? 'angry' : 'happy';
        if (p.boost > 6 && Math.random() < dt * 20) g.burst(p.x, 0.2, p.z + 0.5, ['#ffffff', p.color.light], 1, { speed: 1, life: 0.4, size: 0.12, gravity: -1 });
        for (const o of s.obs) {
          if (Math.hypot(p.x - o.x, p.z - o.z) < o.r + 0.45 && p.stun <= 0) {
            p.stun = 0.55; p.boost *= 0.3; p.vz = 4; g.sfx('hit'); g.shake(4); p.squash = 0.35;
            g.burst(p.x, 0.8, p.z - 0.5, ['#ffffff', '#ffe27a'], 10, { speed: 4, life: 0.4, size: 0.12 });
          }
        }
        p.score = -p.z;
        if (p.z <= -LEN) {
          p.done = true; s.order.push(p);
          g.sfx(s.order.length === 1 ? 'win' : 'good');
          g.confetti(p.x, 2, p.z, 50);
          g.pop(p.x, 2.4, p.z, ['1ST!', '2ND!', '3RD!', '4TH'][s.order.length - 1], p.color.light, 40);
        }
      }
      g.collide(0.5, 0.2);
      if (s.order.length === g.players.length) g.finish(s.order);
      else if (s.order.length) { s.lastT += dt; if (s.lastT > 4) g.finish(s.order.concat(g.players.filter((p) => !p.done).sort((a, b) => a.z - b.z))); }
    },
    bot(g, p, dt) {
      const s = g.state;
      p.rate = p.rate || U.lerp(4.2, 8, g.botSkill) * U.rand(0.9, 1.1);
      p.botT -= dt;
      if (p.botT <= 0) { p.botT = 1 / (p.rate * 2); p.botTap = !p.botTap; }
      // steer toward the gap in the next obstacle row ahead
      let ahead = s.obs.filter((o) => o.z < p.z - 0.5 && o.z > p.z - U.lerp(3.5, 8, g.botSkill));
      let tx = p.tx ?? p.x;
      if (ahead.length) {
        const rowZ = Math.max(...ahead.map((o) => o.z));
        const row = ahead.filter((o) => Math.abs(o.z - rowZ) < 0.5).map((o) => o.x).sort((a, b) => a - b);
        const lanes = [-4.9, -1.63, 1.63, 4.9];
        let bestL = lanes[0], bd = 1e9;
        for (const L of lanes) { const blocked = row.some((x) => Math.abs(x - L) < 1.4); if (!blocked && Math.abs(L - p.x) < bd) { bd = Math.abs(L - p.x); bestL = L; } }
        tx = bestL; p.tx = tx;
      }
      const dx = tx - p.x;
      return { x: U.clamp(dx * 1.5, -1, 1) * (0.6 + 0.4 * g.botSkill), y: 0, a: !!p.botTap };
    },
    hudText(g, p) { return p.done ? 'FINISHED' : Math.max(0, Math.floor(LEN + p.z)) + ' m to go'; },
  });
})();
