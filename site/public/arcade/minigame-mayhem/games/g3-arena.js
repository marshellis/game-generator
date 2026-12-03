/* Minigame Mayhem — 3D arena minigames (free roam, several maps each). See games/README.md. */
'use strict';
(function () {
  const { U } = MM;
  const TAU = U.TAU;
  const W3 = MM.W3;

  // ------------------------------------------------------------------ shared helpers
  const wrapA = (a) => { a = (a + Math.PI) % TAU; if (a < 0) a += TAU; return a - Math.PI; };
  function basic(g, color, opacity = 1) {
    return new g.T.MeshBasicMaterial({ color, transparent: opacity < 1, opacity, depthWrite: opacity >= 1 });
  }
  // flat disc / ring decals lying on the ground (unit radius, scaled)
  function disc(g, r, color, opacity = 0.5, y = 0.03) {
    const T = g.T;
    const m = new T.Mesh(W3.geo('a3disc', () => new T.CircleGeometry(1, 40)), basic(g, color, opacity));
    m.rotation.x = -Math.PI / 2; m.scale.setScalar(r); m.position.y = y; m.renderOrder = 1; g.scene.add(m); return m;
  }
  function ring(g, r, color, opacity = 0.8, thick = 0.12, y = 0.04) {
    const T = g.T;
    const key = 'a3ring' + Math.round(thick * 100);
    const m = new T.Mesh(W3.geo(key, () => new T.RingGeometry(1 - thick, 1, 56)), basic(g, color, opacity));
    m.rotation.x = -Math.PI / 2; m.scale.setScalar(r); m.position.y = y; m.renderOrder = 2; g.scene.add(m); return m;
  }
  function fixCam(w, y, z, lookZ = 1) { w.cam.fixed = { pos: [0, y, z], look: [0, 0, lookZ] }; }
  // props all around a rectangle
  // front: the row nearest the camera (null = leave it open so it does not block the view)
  function rectRing(g, make, b, step = 2.2, front) {
    const mf = front === undefined ? make : front;
    for (let x = b.x0; x <= b.x1 + 0.01; x += step) { g.add(make(), x, 0, b.z0); if (mf) g.add(mf(), x, 0, b.z1); }
    for (let z = b.z0 + step; z < b.z1 - 0.01; z += step) { for (const x of [b.x0, b.x1]) { const o = make(); o.rotation.y += Math.PI / 2; g.add(o, x, 0, z); } }
  }
  function circleRing(g, make, r, n, y = 0, skipFront = false) {
    for (let i = 0; i < n; i++) { const a = i / n * TAU; if (skipFront && Math.sin(a) * r > 5) continue; const o = make(i); o.rotation.y = -a + Math.PI / 2; g.add(o, Math.cos(a) * r, y, Math.sin(a) * r); }
  }
  // falling snow / embers / dust drifting around the arena
  function drift(w, rate, colors, o = {}) {
    w.onUpdate((dt) => {
      if (Math.random() < dt * rate) w.fx.burst(U.rand(-24, 24), o.y ?? 12, U.rand(-20, 10), colors, 1, { speed: o.speed ?? 0.3, life: o.life ?? 5, size: o.size ?? 0.08, gravity: o.gravity ?? 0.6, drag: 0.2, up: o.up ?? 0 });
    });
  }
  // scenery in a ring band around the arena, but only behind and beside it (never between camera and play)
  function backdrop(w, make, n, rMin, rMax) {
    for (let i = 0; i < n; i++) {
      let x = 0, z = 0;
      for (let k = 0; k < 20; k++) { const a = U.rand(0, TAU), r = U.rand(rMin, rMax); x = Math.cos(a) * r; z = Math.sin(a) * r - 4; if (z < 2 && (Math.abs(x) > 14.5 || z < -9.5)) break; }
      const o = make(); o.position.x = x; o.position.z = z; o.rotation.y = U.rand(0, TAU); w.scene.add(o);
    }
  }
  // a simple object pool (hidden when free)
  function pool(make) {
    const free = [], all = [];
    return {
      get() { const o = free.pop() || (() => { const n = make(); all.push(n); return n; })(); o.visible = true; return o; },
      put(o) { o.visible = false; free.push(o); },
      all,
    };
  }
  // bot steering toward a point that slides around round obstacles
  function steerSafe(g, p, tx, tz, solids, wobble = 0.6) {
    const mv = g.steer(p, tx, tz, wobble);
    if (solids) for (const o of solids) {
      const dx = p.x - o.x, dz = p.z - o.z, d = Math.hypot(dx, dz), m = o.r + 1.5;
      if (d < m && d > 0.01 && -(dx * mv.x + dz * mv.y) / d > -0.2) {
        const k = (m - d) / m * 1.8;
        let sx = -dz / d, sz = dx / d; if (sx * mv.x + sz * mv.y < 0) { sx = -sx; sz = -sz; }
        mv.x += sx * k + dx / d * k * 0.4; mv.y += sz * k + dz / d * k * 0.4;
      }
    }
    const n = Math.hypot(mv.x, mv.y); if (n > 1) { mv.x /= n; mv.y /= n; }
    return mv;
  }
  // bounds helpers: rect {x0,x1,z0,z1} or circle {r}
  function wallPush(p, B, margin) {
    let fx = 0, fz = 0;
    if (B.r !== undefined) { const d = Math.hypot(p.x, p.z) || 1; const k = Math.max(0, 1 - (B.r - d) / margin); fx -= p.x / d * k * 1.8; fz -= p.z / d * k * 1.8; }
    else {
      fx += Math.max(0, 1 - (p.x - B.x0) / margin) * 1.8 - Math.max(0, 1 - (B.x1 - p.x) / margin) * 1.8;
      fz += Math.max(0, 1 - (p.z - B.z0) / margin) * 1.8 - Math.max(0, 1 - (B.z1 - p.z) / margin) * 1.8;
    }
    return { x: fx, z: fz };
  }
  function randIn(B, pad = 2) {
    if (B.r !== undefined) { const a = U.rand(0, TAU), r = Math.sqrt(Math.random()) * (B.r - pad); return { x: Math.cos(a) * r, z: Math.sin(a) * r }; }
    return { x: U.rand(B.x0 + pad, B.x1 - pad), z: U.rand(B.z0 + pad, B.z1 - pad) };
  }
  // shared chase / flee bot (Hot Potato, Tag)
  function chaseFlee(g, p, dt, hunter, B, solids, o = {}) {
    const others = g.players.filter((q) => q !== p && !q.out && (!o.canTarget || o.canTarget(q)));
    if (hunter === p) {
      let tgt = null, bd = 1e9;
      for (const q of others) { const d = g.dist(p, q) * (0.85 + 0.3 * Math.sin(q.i * 3 + g.t * 0.2)); if (d < bd) { bd = d; tgt = q; } }
      if (!tgt) return steerSafe(g, p, 0, 0, solids);
      const lead = 0.45 * g.botSkill;
      const mv = steerSafe(g, p, tgt.x + tgt.vx * lead, tgt.z + tgt.vz * lead, solids, 0.7);
      mv.a = bd < 3.4 && bd > 1.2 && g.chance(0.5 + 2.5 * g.botSkill, dt);
      return mv;
    }
    if (!p.wander || g.chance(0.45, dt) || Math.hypot(p.wander.x - p.x, p.wander.z - p.z) < 1) p.wander = randIn(B, 2.5);
    if (!hunter || hunter.out || o.calm) { const mv = steerSafe(g, p, p.wander.x, p.wander.z, solids, 0.5); mv.x *= 0.5; mv.y *= 0.5; return mv; }
    const dx = p.x - hunter.x, dz = p.z - hunter.z, d = Math.hypot(dx, dz) || 1;
    const alert = 4.5 + 5 * g.botSkill;
    if (d > alert) { const mv = steerSafe(g, p, p.wander.x, p.wander.z, solids, 0.5); mv.x *= 0.45; mv.y *= 0.45; return mv; }
    let fx = dx / d, fz = dz / d;
    const wp = wallPush(p, B, 3.2); fx += wp.x; fz += wp.z;
    // slide sideways around the hunter toward the open middle
    let sx = -dz / d, sz = dx / d;
    if (sx * -p.x + sz * -p.z < 0) { sx = -sx; sz = -sz; }
    const side = 0.35 + 0.6 * g.botSkill * (1 - d / alert);
    fx += sx * side; fz += sz * side;
    const n = U.norm(fx, fz);
    const mv = steerSafe(g, p, p.x + n.x * 3, p.z + n.y * 3, solids, 0.8);
    mv.a = d < 2.4 && g.chance(0.4 + 3 * g.botSkill, dt);
    return mv;
  }
  function heartText(n, max) { return n > 0 ? '♥'.repeat(n) + '♡'.repeat(Math.max(0, max - n)) : 'OUT'; }
  // simple snowman / sandcastle / igloo builders
  function snowman(g) {
    const T = g.T, grp = new T.Group(), m = W3.mat('#f4f9ff', { flat: false, rough: 0.9 });
    const s = W3.geo('a3sph', () => new T.SphereGeometry(1, 16, 12));
    for (const [y, r] of [[0.45, 0.5], [1.15, 0.36], [1.68, 0.26]]) { const b = W3.mesh(s, m); b.scale.setScalar(r); b.position.y = y; grp.add(b); }
    const nose = W3.mesh(W3.geo('a3nose', () => new T.ConeGeometry(0.06, 0.3, 8)), W3.mat('#ff8a1f')); nose.rotation.x = Math.PI / 2; nose.position.set(0, 1.68, 0.35); grp.add(nose);
    for (const sx of [-1, 1]) { const e = W3.mesh(s, W3.mat('#1a1a22')); e.scale.setScalar(0.04); e.position.set(sx * 0.09, 1.76, 0.23); grp.add(e); }
    const hat = W3.mesh(W3.geo('a3hat', () => new T.CylinderGeometry(0.18, 0.18, 0.3, 12)), W3.mat('#2a2a36')); hat.position.y = 2.0; grp.add(hat);
    const brim = W3.mesh(W3.geo('a3brim', () => new T.CylinderGeometry(0.3, 0.3, 0.04, 14)), W3.mat('#2a2a36')); brim.position.y = 1.86; grp.add(brim);
    const scarf = W3.mesh(W3.geo('a3scarf', () => new T.TorusGeometry(0.3, 0.07, 6, 16)), W3.mat('#e63946')); scarf.rotation.x = Math.PI / 2; scarf.position.y = 1.45; grp.add(scarf);
    return grp;
  }
  function mound(g, r, color, h = 0.7) {
    const T = g.T;
    const m = W3.mesh(W3.geo('a3dome', () => new T.SphereGeometry(1, 18, 10, 0, TAU, 0, Math.PI / 2)), W3.mat(color, { flat: false, rough: 0.9 }));
    m.scale.set(r, h, r); return m;
  }
  function igloo(g, r) {
    const T = g.T, grp = new T.Group();
    const d = mound(g, r, '#f2f8ff', r * 0.85); grp.add(d);
    const ringM = W3.mat('#cfe2f3');
    for (let k = 1; k < 4; k++) { const rr = W3.mesh(W3.geo('a3igr' + k, () => new T.TorusGeometry(1, 0.025, 4, 32)), ringM); const a = k / 4 * Math.PI / 2; rr.scale.setScalar(r * Math.cos(a) * 1.005); rr.position.y = r * 0.85 * Math.sin(a); rr.rotation.x = Math.PI / 2; grp.add(rr); }
    const door = W3.mesh(W3.geo('a3igd', () => new T.CylinderGeometry(0.5, 0.5, 0.9, 12, 1, false, 0, Math.PI)), W3.mat('#e8f2fb')); door.rotation.z = Math.PI / 2; door.rotation.y = Math.PI / 2; door.position.set(0, 0, r * 0.85); door.scale.set(r * 0.5, 1, r * 0.55); grp.add(door);
    const hole = W3.mesh(W3.geo('a3igh', () => new T.CircleGeometry(0.42, 12, 0, Math.PI)), W3.mat('#33445a')); hole.position.set(0, 0.02, r * 0.85 + 0.46); hole.scale.setScalar(r * 0.5); grp.add(hole);
    return grp;
  }
  function sandcastle(g) {
    const T = g.T, grp = new T.Group(), m = W3.mat('#e6c98a');
    const base = W3.mesh(W3.geo('a3scb', () => new T.CylinderGeometry(1.05, 1.2, 0.7, 10)), m); base.position.y = 0.35; grp.add(base);
    for (let i = 0; i < 4; i++) { const a = i / 4 * TAU + 0.4; const tw = W3.mesh(W3.geo('a3sct', () => new T.CylinderGeometry(0.25, 0.3, 0.9, 8)), m); tw.position.set(Math.cos(a) * 0.8, 0.75, Math.sin(a) * 0.8); grp.add(tw); const c = W3.mesh(W3.geo('a3scc', () => new T.ConeGeometry(0.3, 0.35, 8)), W3.mat('#d9b06a')); c.position.set(Math.cos(a) * 0.8, 1.35, Math.sin(a) * 0.8); grp.add(c); }
    const keep = W3.mesh(W3.geo('a3sck', () => new T.CylinderGeometry(0.45, 0.5, 0.8, 8)), m); keep.position.y = 1.05; grp.add(keep);
    const fl = g.props.flag('#ff4d6d'); fl.scale.setScalar(0.5); fl.position.y = 1.4; grp.add(fl);
    return grp;
  }
  function giantMushroom(g, r, cap) {
    const T = g.T, grp = new T.Group();
    const st = W3.mesh(W3.geo('a3gms', () => new T.CylinderGeometry(0.35, 0.5, 2.2, 10)), W3.mat('#f3e6cc')); st.position.y = 1.1; grp.add(st);
    const c = W3.mesh(W3.geo('a3gmc', () => new T.SphereGeometry(1, 18, 10, 0, TAU, 0, Math.PI / 2)), W3.mat(cap, { flat: false, rough: 0.5 })); c.scale.set(r, r * 0.7, r); c.position.y = 2.0; grp.add(c);
    const dotM = W3.mat('#ffffff', { flat: false });
    for (let i = 0; i < 6; i++) { const a = i / 6 * TAU, e = 0.55; const d = W3.mesh(W3.geo('a3sph', () => new T.SphereGeometry(1, 16, 12)), dotM); d.scale.setScalar(r * 0.14); d.position.set(Math.cos(a) * r * Math.cos(e), 2.0 + r * 0.7 * Math.sin(e), Math.sin(a) * r * Math.cos(e)); grp.add(d); }
    return grp;
  }
  function firework(g, color) {
    const T = g.T, grp = new T.Group();
    const tube = W3.mesh(W3.geo('a3fwt', () => new T.CylinderGeometry(0.18, 0.18, 1.1, 10)), W3.mat(color)); tube.position.y = 0.55; grp.add(tube);
    const band = W3.mesh(W3.geo('a3fwb', () => new T.CylinderGeometry(0.19, 0.19, 0.16, 10)), W3.mat('#ffffff')); band.position.y = 0.7; grp.add(band);
    const tip = W3.mesh(W3.geo('a3fwc', () => new T.ConeGeometry(0.22, 0.4, 10)), W3.mat('#ffcf33')); tip.position.y = 1.3; grp.add(tip);
    return grp;
  }

  // ===================================================================== HOT POTATO
  // A lit bomb sits on someone's head. Touch another player to pass it. When the fuse runs out, BOOM.
  const HP_B = { x0: -12, x1: 12, z0: -7, z1: 7 };
  function hpMap(name, sky, ground, o) {
    return {
      name,
      build(g, w) {
        w.setSky(sky);
        const gr = w.ground(ground, 120, { tile: 3 });
        if (o.tint) gr.material.color.set(o.tint);
        g.state.solids = [];
        g.state.ice = o.ice || 0;
        fixCam(w, 16, 15.5, 1.2);
        o.decor(g, w, g.state.solids);
      },
    };
  }
  function makeBomb(g) {
    const T = g.T, grp = new T.Group();
    const bodyM = new T.MeshStandardMaterial({ color: '#2a2934', roughness: 0.3, metalness: 0.35, emissive: '#ff2a00', emissiveIntensity: 0 });
    const body = W3.mesh(W3.geo('a3bomb', () => new T.SphereGeometry(0.45, 22, 16)), bodyM); grp.add(body);
    const cap = W3.mesh(W3.geo('a3bcap', () => new T.CylinderGeometry(0.15, 0.17, 0.16, 12)), W3.mat('#8a8a98', { metal: 0.7, rough: 0.35 })); cap.position.y = 0.45; grp.add(cap);
    const fuse = W3.mesh(W3.geo('a3bfuse', () => new T.CylinderGeometry(0.04, 0.04, 0.34, 6)), W3.mat('#d6b070')); fuse.position.set(0.07, 0.62, 0); fuse.rotation.z = -0.4; grp.add(fuse);
    const spark = new T.Mesh(W3.geo('a3bspark', () => new T.OctahedronGeometry(0.14)), W3.mat('#fff3a0', { emissive: '#ff9900', ei: 2 })); spark.position.set(0.15, 0.8, 0); grp.add(spark);
    const hl = new T.Mesh(W3.geo('a3bhl', () => new T.SphereGeometry(0.1, 8, 6)), W3.mat('#ffffff', { emissive: '#ffffff', ei: 0.7 })); hl.position.set(-0.18, 0.2, 0.32); hl.scale.set(1, 0.7, 0.4); grp.add(hl);
    // face on the bomb: angry eyes
    for (const sx of [-1, 1]) { const e = new T.Mesh(W3.geo('a3bhl', () => new T.SphereGeometry(0.1, 8, 6)), W3.mat('#ffffff', { emissive: '#ffffff', ei: 0.7 })); e.scale.set(0.6, 0.75, 0.3); e.position.set(sx * 0.15, 0.08, 0.41); grp.add(e); }
    grp.traverse((m) => { m.castShadow = true; });
    g.scene.add(grp);
    return { grp, bodyM, spark };
  }
  MM.register({
    id: 'hot-potato', name: 'Hot Potato', emoji: '💣', hue: 25, music: 'action', three: true,
    tag: 'Pass the bomb or go BOOM!',
    desc: 'A lit bomb is stuck on someone\'s head. Run into another player to pass it on. Nobody knows how long the fuse is... when it blows, whoever holds it is out!',
    controls: 'Move · Action = DASH',
    goal: 'Last one not blown up wins!',
    duration: 45, rankBy: 'survival',
    maps: [
      hpMap('Fireworks Factory', 'night', 'metal', {
        decor(g, w, solids) {
          rectRing(g, () => { const c = g.props.crate({ size: U.rand(1.1, 1.5) }); c.rotation.y = U.rand(-0.3, 0.3); return c; }, { x0: -13.4, x1: 13.4, z0: -8.4, z1: 8.4 }, 1.6, () => g.props.crate({ size: 0.55 }));
          for (const [x, z] of [[-6, -3], [6, 3], [6, -3.2], [-6, 3.2]]) {
            const st = g.props.crate({ size: 1.3 }); g.add(st, x, 0, z);
            const top = g.props.crate({ size: 0.9 }); top.rotation.y = 0.5; g.add(top, x, 1.3, z);
            solids.push({ x, z, r: 0.95 });
          }
          const cols = ['#ff4d6d', '#3fa7ff', '#4ee07a', '#c77dff', '#ffcf33'];
          for (let i = 0; i < 18; i++) { const f = firework(g, U.choice(cols)); f.scale.setScalar(U.rand(1, 1.8)); g.add(f, U.choice([-1, 1]) * U.rand(14.5, 19), 0, U.rand(-11, 9)); }
          for (let i = 0; i < 10; i++) g.add(g.props.barrel(), U.rand(-12, 12), 0, -U.rand(9.6, 11));
          for (const x of [-9, 0, 9]) { const l = g.props.lamp({ color: '#ffe6a8' }); l.scale.setScalar(1.6); g.add(l, x, 0, -9.4); }
          w.point('#ffd28a', 1.4, 30, -7, 6, 0); w.point('#ffd28a', 1.4, 30, 7, 6, 0);
          w.scene.add(new g.T.AmbientLight('#8890c0', 0.35));
          // fireworks bursting in the night sky
          w.onUpdate((dt) => { if (Math.random() < dt * 1.2) { const x = U.rand(-30, 30), y = U.rand(14, 22), z = U.rand(-45, -30); w.fx.burst(x, y, z, [U.choice(cols), '#ffffff'], 40, { speed: 9, life: 1.4, size: 0.25, gravity: 3, up: U.rand(-0.5, 0.8) }); } });
        },
      }),
      hpMap('Picnic Park', 'day', 'grass', {
        decor(g, w, solids) {
          rectRing(g, () => g.props.fence(2.2), { x0: -13, x1: 13, z0: -8, z1: 8 }, 2.2);
          for (const [x, z, s] of [[-5.5, -2.2, 1.6], [5, 2.6, 1.7], [0, -4.5, 1.4], [-1, 3.5, 1.3]]) { g.add(g.props.tree({ scale: s }), x, 0, z); solids.push({ x, z, r: 0.55 }); }
          const T = g.T;
          const cv = document.createElement('canvas'); cv.width = cv.height = 64; const c = cv.getContext('2d');
          for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { c.fillStyle = (i + j) % 2 ? '#ffffff' : '#e63946'; c.fillRect(i * 16, j * 16, 16, 16); }
          const blanket = new T.Mesh(new T.PlaneGeometry(4, 3), new T.MeshStandardMaterial({ map: new T.CanvasTexture(cv), roughness: 1 })); blanket.rotation.x = -Math.PI / 2; blanket.rotation.z = 0.2; blanket.position.set(7.5, 0.02, -3.8); blanket.receiveShadow = true; w.scene.add(blanket);
          const basket = g.props.crate({ size: 0.7 }); g.add(basket, 7.2, 0, -3.6);
          for (let i = 0; i < 4; i++) g.add(g.props.flowers(8, 0.8), U.rand(-11, 11), 0, U.rand(-6.5, 6.5));
          backdrop(w, () => g.props.tree({ scale: U.rand(1.4, 2.2) }), 26, 17, 30);
          for (let i = 0; i < 7; i++) g.add(g.props.balloon(), -12 + i * 4, 0, -8.6);
          w.clouds(8, 14);
        },
      }),
      hpMap('Igloo Ice', 'snow', 'ice', {
        ice: 0.55, tint: '#c4e6f7',
        decor(g, w, solids) {
          rectRing(g, () => mound(g, U.rand(0.9, 1.3), '#eaf4ff', U.rand(0.6, 0.9)), { x0: -13.2, x1: 13.2, z0: -8.2, z1: 8.2 }, 1.8, () => mound(g, 0.55, '#eaf4ff', 0.35));
          for (const [x, z, r] of [[-6.5, -2.5, 1.5], [6.5, 2.5, 1.5]]) { const ig = igloo(g, r); ig.rotation.y = x < 0 ? 0.6 : -2.5; g.add(ig, x, 0, z); solids.push({ x, z, r: r * 0.95 }); }
          for (const [x, z] of [[0, -4.2], [0, 4.4]]) { g.add(snowman(g), x, 0, z); solids.push({ x, z, r: 0.5 }); }
          backdrop(w, () => g.props.pine({ snow: Math.random() < 0.6, scale: U.rand(1.3, 2.2) }), 34, 16, 32);
          drift(w, 30, '#ffffff');
        },
      }),
    ],
    init(g) {
      const s = g.state;
      g.spawnCircle(0, 0, 4.2);
      s.bomb = makeBomb(g);
      s.glow = disc(g, 1.1, '#ff7a1a', 0.35);
      s.holder = U.choice(g.players); s.fuse = U.rand(5, 7.5) * (g.players.length === 2 ? 1.6 : 1); s.passCd = 0.8; s.drop = 0; s.gap = 0; s.tick = 0;
      s.fuseMax = s.fuse;
    },
    update(g, dt) {
      const s = g.state;
      for (const p of g.players) {
        if (p.out) continue;
        const hot = s.holder === p;
        g.tickTimers(p, dt);
        if (p.in.ap) g.dash(p, hot ? 13 : 11.5, 1.3);
        p.speedMul = hot ? 1.1 : 1;
        g.move(p, dt, { speed: 6.8, ice: s.ice, accel: 12 });
        g.physics(p, dt);
        g.bound(p, HP_B, 0.5);
        g.solid(p, s.solids);
        p.mood = hot ? 'wow' : p.stun > 0 ? 'dizzy' : p.dashT > 0 ? 'angry' : 'happy';
        p.score = -(p.held = (p.held || 0) + (hot ? dt : 0));
      }
      g.collide(0.5, 0.5);
      const h = s.holder, B = s.bomb;
      if (h && !h.out) {
        s.fuse -= dt; s.passCd -= dt; s.drop = Math.min(1, s.drop + dt * 2.2);
        s.tick -= dt;
        const late = s.fuse < 1.6;
        if (s.tick <= 0) { s.tick = late ? 0.14 : 0.45; g.sfx('tick'); }
        // the bomb rides on the holder's head (dropping in when new)
        const k = U.easeOutBack(s.drop);
        const pul = 1 + (late ? 0.14 : 0.06) * Math.sin(g.t * (late ? 40 : 12));
        B.grp.visible = true;
        B.grp.position.set(h.x, U.lerp(12, (h.y || 0) + 1.85, k) + Math.sin(g.t * 9) * 0.06, h.z);
        B.grp.scale.setScalar(1.15 * pul); B.grp.rotation.z = Math.sin(g.t * 7) * 0.15; B.grp.rotation.y += dt * 1.5;
        B.bodyM.emissiveIntensity = late ? 0.5 + 0.5 * Math.sin(g.t * 40) : Math.max(0, 0.25 * Math.sin(g.t * 8)) * (1 - s.fuse / s.fuseMax + 0.3);
        B.spark.scale.setScalar(0.7 + Math.random() * 0.8);
        if (Math.random() < dt * 30) g.burst(h.x + 0.15, B.grp.position.y + 0.9, h.z, ['#fff3a0', '#ffb000', '#ff6a00'], 1, { speed: 2, life: 0.4, size: 0.1, gravity: -2 });
        s.glow.visible = true; s.glow.position.set(h.x, 0.03, h.z); s.glow.material.opacity = 0.25 + 0.2 * Math.sin(g.t * (late ? 30 : 8));
        if (s.passCd <= 0 && s.drop >= 1) {
          for (const q of g.players) {
            if (q === h || q.out || Math.abs((q.y || 0) - (h.y || 0)) > 1) continue;
            if (g.dist(h, q) < 1.2) {
              s.holder = q; s.passCd = 0.6; q.squash = 0.35; h.squash = 0.25;
              const n = U.norm(q.x - h.x, q.z - h.z); q.vx += n.x * 6; q.vz += n.y * 6; h.vx -= n.x * 5; h.vz -= n.y * 5;
              g.sfx('pop'); g.burst((h.x + q.x) / 2, 1.6, (h.z + q.z) / 2, ['#ffe066', '#ff6b35', '#ffffff'], 18, { speed: 5, life: 0.45, gravity: 2 });
              g.pop(q.x, 2.9, q.z, 'PASSED!', '#ffd166', 26);
              break;
            }
          }
        }
        if (s.fuse <= 0) {
          const x = h.x, z = h.z;
          g.burst(x, 1.4, z, ['#fff3b0', '#ffb703', '#fb8500', '#d62828'], 80, { speed: 12, life: 0.9, size: 0.3, gravity: 6 });
          g.burst(x, 1.0, z, ['#444', '#666', '#888'], 26, { speed: 3, life: 1.6, size: 0.45, gravity: -2, drag: 1 });
          g.pop(x, 3, z, 'KABOOM!', '#ffb703', 54);
          g.shake(22); g.flash('#ffd27a', 0.5);
          const sc = disc(g, U.rand(1.6, 2.1), '#120808', 0.55, 0.025 + Math.random() * 0.004); sc.position.x = x; sc.position.z = z;
          for (const q of g.players) {
            if (q === h || q.out) continue;
            const d = g.dist(q, { x, z });
            if (d < 6) { g.knock(q, q.x - x, q.z - z, 16 - d * 2); q.stun = 0.35; }
          }
          g.eliminate(h, { fx: false });
          s.holder = null; s.gap = 1.6; B.grp.visible = false; s.glow.visible = false;
        }
      } else if (g.alive().length > 1) {
        B.grp.visible = false; s.glow.visible = false;
        s.gap -= dt;
        if (s.gap <= 0) {
          const al = g.alive();
          s.holder = U.choice(al); s.fuse = U.rand(4.5, 7.5) * (al.length > 2 ? 1 : 1.4); s.fuseMax = s.fuse; s.passCd = 0.9; s.drop = 0;
          g.sfx('jump'); g.pop(s.holder.x, 3, s.holder.z, 'NEW BOMB!', '#ff9f1c', 32);
        }
      }
    },
    bot(g, p, dt) {
      const s = g.state;
      return chaseFlee(g, p, dt, s.holder, HP_B, s.solids, { calm: s.holder && s.drop < 1 && s.holder !== p });
    },
    hudText(g, p) { return p.out ? 'BOOM' : g.state.holder === p ? 'HAS BOMB!' : 'SAFE'; },
  });

  // ===================================================================== TAG, YOU'RE IT
  const TG_B = { x0: -12.2, x1: 12.2, z0: -7.4, z1: 7.4 };
  function tagMap(name, sky, ground, o) {
    return {
      name,
      build(g, w) {
        w.setSky(sky);
        const gr = w.ground(ground, 120, { tile: 3 });
        if (o.tint) gr.material.color.set(o.tint);
        g.state.solids = []; g.state.pads = [];
        fixCam(w, 16, 15.5, 1.2);
        o.decor(g, w, g.state.solids, g.state.pads);
      },
    };
  }
  MM.register({
    id: 'tag-its-it', name: "Tag, You're It!", emoji: '🏃', hue: 100, music: 'race', three: true,
    tag: "Don't be IT!",
    desc: 'One player is IT and is on fire! IT touches someone to make THEM it. Everyone who is not IT earns points every second.',
    controls: 'Move · Action = DASH',
    goal: 'Most points (time NOT being it) wins!',
    duration: 35, rankBy: 'score',
    maps: [
      tagMap('Backyard', 'day', 'grass', {
        decor(g, w, solids) {
          rectRing(g, () => g.props.fence(2.2, { color: '#f2e6d0' }), { x0: -13.2, x1: 13.2, z0: -8.4, z1: 8.4 }, 2.2);
          for (const [x, z, s] of [[-7, -3, 1.7], [7, -3, 1.6], [0, 0.5, 1.8], [-6.5, 4, 1.4], [6.5, 4, 1.5]]) { g.add(g.props.tree({ scale: s }), x, 0, z); solids.push({ x, z, r: 0.6 }); }
          const hs = g.props.house({ w: 5, d: 3, h: 2.6, color: '#ffe2b8', roof: '#c0392b' }); g.add(hs, -5, 0, -11.5);
          const hs2 = g.props.house({ w: 3.4, d: 2.4, h: 2, color: '#d6ecff', roof: '#2e86de' }); g.add(hs2, 6, 0, -11);
          for (let i = 0; i < 5; i++) g.add(g.props.flowers(8, 0.8), U.rand(-11, 11), 0, U.rand(-6.5, 6.5));
          backdrop(w, () => g.props.tree({ scale: U.rand(1.5, 2.3) }), 22, 18, 30);
          w.clouds(8, 14);
        },
      }),
      tagMap('Glow Playground', 'night', 'sand', {
        tint: '#d8c49e',
        decor(g, w, solids) {
          const T = g.T;
          rectRing(g, () => { const l = g.props.lamp({ color: U.choice(['#ff9de2', '#9de7ff', '#fff1b8']) }); l.scale.setScalar(1.2); return l; }, { x0: -13, x1: 13, z0: -8.2, z1: 8.2 }, 4.33, null);
          rectRing(g, () => g.props.fence(2.2, { color: '#6a5acd' }), { x0: -13.2, x1: 13.2, z0: -8.6, z1: 8.6 }, 2.2);
          // playground bits that block you: slide tower, tyre, spring riders
          const tower = new T.Group();
          for (const [x, z] of [[-0.8, -0.8], [0.8, -0.8], [-0.8, 0.8], [0.8, 0.8]]) { const post = W3.mesh(W3.geo('a3post', () => new T.CylinderGeometry(0.1, 0.1, 2.6, 8)), W3.mat('#ff4d6d')); post.position.set(x, 1.3, z); tower.add(post); }
          const deck = W3.mesh(new T.BoxGeometry(2, 0.15, 2), W3.mat('#ffcf33')); deck.position.y = 1.5; tower.add(deck);
          const roof = W3.mesh(new T.ConeGeometry(1.6, 1, 4), W3.mat('#3fa7ff')); roof.position.y = 3.1; roof.rotation.y = Math.PI / 4; tower.add(roof);
          const slide = W3.mesh(new T.BoxGeometry(0.9, 0.1, 3.2), W3.mat('#4ee07a')); slide.position.set(0, 0.8, 2.3); slide.rotation.x = 0.5; tower.add(slide);
          g.add(tower, 0, 0, -1.2); solids.push({ x: 0, z: -1.2, r: 1.4 }, { x: 0, z: 1.4, r: 0.55 });
          for (const [x, z, c] of [[-7, -3, '#c77dff'], [7, 3, '#ff9f1c'], [-7, 3.5, '#3fa7ff'], [7, -3.5, '#ff4d6d']]) {
            const tyre = W3.mesh(W3.geo('a3tyre', () => new T.TorusGeometry(0.8, 0.3, 10, 20)), W3.mat(c, { flat: false })); tyre.rotation.x = Math.PI / 2; tyre.position.set(x, 0.3, z); w.scene.add(tyre);
            solids.push({ x, z, r: 1.0 });
          }
          w.point('#ff9de2', 1.6, 22, -7, 4, 0); w.point('#9de7ff', 1.6, 22, 7, 4, 0);
          w.scene.add(new T.AmbientLight('#8a90d0', 0.35));
          backdrop(w, () => g.props.pine({ scale: U.rand(1.5, 2.4) }), 26, 17, 30);
          drift(w, 14, ['#fff7a0', '#b8ff9e'], { y: 3, gravity: -0.05, speed: 0.6, size: 0.07, life: 4 });
        },
      }),
      tagMap('Mushroom Forest', 'sunset', 'grass', {
        tint: '#c9a2d8',
        decor(g, w, solids, pads) {
          rectRing(g, () => g.props.mushroom(), { x0: -13, x1: 13, z0: -8.2, z1: 8.2 }, 1.3);
          for (const [x, z, r, c] of [[-6.5, -2.5, 1.5, '#e63946'], [6.5, -2.5, 1.4, '#ff7a00'], [0, 3.6, 1.5, '#9b5de5'], [0, -4.6, 1.2, '#e63946']]) {
            g.add(giantMushroom(g, r, c), x, 0, z); solids.push({ x, z, r: 0.6 });
          }
          // bouncy mushroom pads launch you over everyone (you can't be tagged in the air)
          for (const [x, z] of [[-9, 4], [9, 4], [-3.5, 0], [3.5, 0], [-9.5, -5], [9.5, -5]]) {
            const pad = mound(g, 0.8, '#ff6bd5', 0.35); g.add(pad, x, 0, z);
            const rim = ring(g, 1.05, '#ffffff', 0.7, 0.15); rim.position.x = x; rim.position.z = z;
            pads.push({ x, z, obj: pad, t: 0 });
          }
          backdrop(w, () => { const m = giantMushroom(g, U.rand(1.2, 2.2), U.choice(['#e63946', '#ff7a00', '#9b5de5', '#ff6bd5'])); m.scale.setScalar(U.rand(1, 1.6)); return m; }, 18, 17, 30);
          drift(w, 18, ['#ffd1f5', '#fff4a8'], { y: 4, gravity: -0.05, speed: 0.5, size: 0.08, life: 4 });
        },
      }),
    ],
    init(g) {
      const s = g.state;
      g.spawnCircle(0, 0.6, 5);
      s.it = U.choice(g.players); s.tagCd = 1; s.freeze = 0; s.scoreT = 0;
      s.ring = ring(g, 0.95, '#ff3b1a', 0.85, 0.25);
      s.itGlow = disc(g, 1.3, '#ff6a00', 0.25);
      for (const p of g.players) { p.itT = 0; }
    },
    update(g, dt) {
      const s = g.state;
      s.tagCd -= dt; s.freeze -= dt;
      for (const p of g.players) {
        g.tickTimers(p, dt);
        const isIt = s.it === p;
        const frozen = isIt && s.freeze > 0;
        if (p.in.ap && !frozen) g.dash(p, isIt ? 13 : 11, isIt ? 1.1 : 1.4);
        p.speedMul = frozen ? 0 : isIt ? 1.14 : 1;
        g.move(p, dt, { speed: 7, accel: 13 });
        const ev = g.physics(p, dt);
        if (ev === 'land') g.burst(p.x, 0.2, p.z, ['#ffffff', p.color.light], 8, { speed: 3, life: 0.4, size: 0.1 });
        g.bound(p, TG_B, 0.4);
        g.solid(p, s.solids);
        for (const pd of s.pads) {
          if (p.grounded && Math.hypot(p.x - pd.x, p.z - pd.z) < 0.9) {
            g.jump(p, 14); p.vx *= 1.25; p.vz *= 1.25; pd.t = 0.3; g.sfx('spin');
            g.burst(pd.x, 0.5, pd.z, ['#ff6bd5', '#ffffff', '#ffd1f5'], 14, { speed: 5, life: 0.5, size: 0.12 });
          }
        }
        p.mood = isIt ? (frozen ? 'dizzy' : 'angry') : p.grounded ? 'happy' : 'wow';
        p.scale = isIt ? 1.12 : 1;
        if (!isIt && !g.finished) p.score += dt; else p.itT += dt;
      }
      for (const pd of s.pads) { pd.t = Math.max(0, pd.t - dt); pd.obj.scale.set(0.8 * (1 + pd.t), 0.35 * (1 - pd.t * 1.5), 0.8 * (1 + pd.t)); }
      g.collide(0.5, 0.4);
      const it = s.it;
      // fire on IT
      if (Math.random() < dt * 40) g.burst(it.x + U.rand(-0.3, 0.3), (it.y || 0) + 1.4, it.z + U.rand(-0.3, 0.3), ['#ffb000', '#ff5a00', '#ffe27a'], 1, { speed: 1.2, life: 0.5, size: 0.16, gravity: -5, up: 1 });
      s.ring.position.set(it.x, 0.04, it.z); s.ring.rotation.z += dt * 3; s.ring.scale.setScalar(0.95 + 0.08 * Math.sin(g.t * 10));
      s.itGlow.position.set(it.x, 0.03, it.z);
      if (s.tagCd <= 0 && s.freeze <= 0) {
        for (const q of g.players) {
          if (q === it || (q.y || 0) > 0.9 || (it.y || 0) > 1.2) continue;
          if (g.dist(it, q) < 1.15) {
            s.it = q; s.tagCd = 0.9; s.freeze = 0.8;
            const n = U.norm(q.x - it.x, q.z - it.z); g.knock(q, n.x, n.y, 4); g.knock(it, -n.x, -n.y, 6);
            q.vx *= 0.3; q.vz *= 0.3;
            g.sfx('pop'); g.shake(5);
            g.burst(q.x, 1.2, q.z, ['#ff5a00', '#ffb000', '#ffffff'], 26, { speed: 6, life: 0.5, gravity: 2 });
            g.pop(q.x, 2.8, q.z, "YOU'RE IT!", '#ff8a3d', 32);
            break;
          }
        }
      }
    },
    bot(g, p, dt) {
      const s = g.state;
      if (s.it === p && s.freeze > 0) return { x: 0, y: 0 };
      // use a bouncy pad to escape when IT is close
      const mv = chaseFlee(g, p, dt, s.it, TG_B, s.solids, { canTarget: (q) => (q.y || 0) < 0.8, calm: s.it !== p && s.freeze > 0.4 });
      if (s.it !== p && s.pads.length && g.dist(p, s.it) < 4 && g.botSkill > 0.5) {
        const pd = g.nearest({ x: p.x, z: p.z }, s.pads);
        if (pd && Math.hypot(pd.x - p.x, pd.z - p.z) < 2.5 && Math.hypot(pd.x - s.it.x, pd.z - s.it.z) > 1.5) return Object.assign(g.steer(p, pd.x, pd.z, 0.2), { a: false });
      }
      return mv;
    },
    hudText(g, p) { return (g.state.it === p ? 'IT · ' : '') + Math.floor(p.score); },
  });
  // ===================================================================== KING OF THE HILL
  // A golden zone wanders around the map. Stand in it ALONE to score. Dash to shove the others out.
  function kothMap(name, sky, o) {
    return {
      name,
      build(g, w) {
        w.setSky(sky);
        const s = g.state;
        s.solids = []; s.B = o.B; s.ice = o.ice || 0; s.canFall = !!o.canFall;
        o.decor(g, w, s.solids);
        if (o.canFall) g.floorAt = (x, z) => (Math.hypot(x, z) <= o.B.r + 0.2 ? 0 : null);
        fixCam(w, o.camY || 17, o.camZ || 15.5, 1.4);
      },
    };
  }
  function makeZone(g) {
    const T = g.T, grp = new T.Group();
    const gold = '#ffcf33';
    const fill = new T.Mesh(W3.geo('a3disc', () => new T.CircleGeometry(1, 40)), basic(g, gold, 0.28)); fill.rotation.x = -Math.PI / 2; fill.position.y = 0.035; grp.add(fill);
    const rim = new T.Mesh(W3.geo('a3ring12', () => new T.RingGeometry(0.88, 1, 56)), basic(g, gold, 0.95)); rim.rotation.x = -Math.PI / 2; rim.position.y = 0.045; grp.add(rim);
    const wallM = new T.MeshBasicMaterial({ color: gold, transparent: true, opacity: 0.22, side: T.DoubleSide, depthWrite: false });
    const wall = new T.Mesh(W3.geo('a3zwall', () => new T.CylinderGeometry(1, 1, 1.2, 40, 1, true)), wallM); wall.position.y = 0.6; grp.add(wall);
    const beamM = new T.MeshBasicMaterial({ color: '#fff2b0', transparent: true, opacity: 0.12, depthWrite: false });
    const beam = new T.Mesh(W3.geo('a3zbeam', () => new T.CylinderGeometry(0.35, 0.6, 14, 16, 1, true)), beamM); beam.position.y = 7; grp.add(beam);
    const crown = new T.Group();
    const cm = W3.mat('#ffcc22', { rough: 0.25, metal: 0.8, emissive: '#7a5200', ei: 0.5 });
    const band = W3.mesh(W3.geo('a3cband', () => new T.CylinderGeometry(0.45, 0.45, 0.25, 16, 1, true)), cm); crown.add(band);
    for (let i = 0; i < 5; i++) { const sp = W3.mesh(W3.geo('a3cspike', () => new T.ConeGeometry(0.13, 0.35, 6)), cm); const a = i / 5 * TAU; sp.position.set(Math.cos(a) * 0.43, 0.28, Math.sin(a) * 0.43); crown.add(sp); }
    crown.position.y = 3; grp.add(crown);
    g.scene.add(grp);
    return { grp, fill, rim, wall, crown, beam };
  }
  MM.register({
    id: 'king-of-the-hill', name: 'King of the Hill', emoji: '👑', hue: 40, music: 'action', three: true,
    tag: 'Hold the golden zone!',
    desc: 'A golden zone keeps moving around the map. Stand in it to score: alone you score fast, in a crowd only a trickle. Dash into the others to shove them out!',
    controls: 'Move · Action = SHOVE DASH',
    goal: 'Most seconds as king wins!',
    duration: 40, rankBy: 'score',
    maps: [
      kothMap('Sky Island', 'day', {
        B: { r: 11.5 }, canFall: true, camY: 18, camZ: 16,
        decor(g, w) {
          w.island('grass', 11.5, 3, '#8a6a4a');
          const under = mound(g, 9.5, '#7a5a3a', 6); under.rotation.x = Math.PI; under.position.y = -2.9; w.scene.add(under);
          for (let i = 0; i < 10; i++) { const a = i / 10 * TAU + 0.3; const fl = g.props.flowers(6, 0.8); g.add(fl, Math.cos(a) * 9, 0, Math.sin(a) * 9); }
          for (const a of [0.4, 1.6, 2.6]) { const t = g.props.tree({ scale: 1.6 }); g.add(t, Math.cos(-a) * 10.3, 0, Math.sin(-a) * 10.3); }
          for (let i = 0; i < 6; i++) { const a = U.rand(0, TAU); const mini = w.island('grass', U.rand(1.5, 3), 1.8, '#8a6a4a'); mini.position.set(Math.cos(a) * U.rand(18, 28), U.rand(-6, 3), Math.sin(a) * U.rand(16, 24) - 8); const tr = g.props.tree(); tr.position.set(mini.position.x, mini.position.y + 0.9, mini.position.z); w.scene.add(tr); }
          w.clouds(10, -6); w.clouds(8, 16);
          for (let i = 0; i < 6; i++) g.add(g.props.balloon(), U.rand(-10, 10), U.rand(3, 6), -U.rand(14, 20));
        },
      }),
      kothMap('Cactus Canyon', 'sunset', {
        B: { x0: -12, x1: 12, z0: -7.4, z1: 7.4 },
        decor(g, w, solids) {
          w.ground('sand', 140, { tile: 3 });
          rectRing(g, () => g.props.rock({ color: U.choice(['#c4703c', '#b0602f', '#d98a52']), scale: U.rand(1.6, 2.4) }), { x0: -13.4, x1: 13.4, z0: -8.6, z1: 8.6 }, 1.8, () => g.props.rock({ color: '#c4703c', scale: 0.8 }));
          for (const [x, z] of [[-6, -2.5], [6, 2.5], [-3, 4], [3, -4.2], [-9, 3.5], [9, -3.2]]) { const c = g.props.cactus(); c.scale.setScalar(1.3); g.add(c, x, 0, z); solids.push({ x, z, r: 0.4 }); }
          // mesas in the distance
          for (let i = 0; i < 9; i++) { const m = W3.mesh(new g.T.CylinderGeometry(U.rand(4, 7), U.rand(6, 9), U.rand(6, 12), 7), W3.mat(U.choice(['#c4703c', '#a8552a', '#d9874e']))); m.position.set(U.rand(-55, 55), 2, -U.rand(30, 55)); w.scene.add(m); }
          backdrop(w, () => g.props.cactus(), 24, 17, 32);
          drift(w, 10, ['#e8c890', '#d9a86a'], { y: 1, speed: 2, gravity: 0, size: 0.06, life: 3, up: 0.1 });
        },
      }),
      kothMap('Frozen Summit', 'snow', {
        B: { r: 11 }, ice: 0.5,
        decor(g, w, solids) {
          const isl = w.island('ice', 11.3, 3, '#9fc4dc'); isl.material[1].color.set('#cfe9f7');
          const sn = w.ground('snow', 160, { tile: 4, y: -0.6 }); sn.material.color.set('#e4eefa');
          for (const [x, z] of [[-5, -3], [5, 3]]) { g.add(snowman(g), x, 0, z); solids.push({ x, z, r: 0.5 }); }
          circleRing(g, () => mound(g, U.rand(0.7, 1.1), '#f4f9ff', U.rand(0.5, 0.8)), 11.9, 36, 0);
          backdrop(w, () => g.props.pine({ snow: true, scale: U.rand(1.5, 2.6) }), 36, 15, 34);
          for (let i = 0; i < 6; i++) { const pk = W3.mesh(new g.T.ConeGeometry(U.rand(8, 14), U.rand(12, 22), 6), W3.mat('#e8f2fb')); pk.position.set(U.rand(-60, 60), 0, -U.rand(45, 70)); w.scene.add(pk); }
          drift(w, 30, '#ffffff');
        },
      }),
    ],
    init(g) {
      const s = g.state;
      g.spawnCircle(0, 0, 6);
      s.zone = { x: 0, z: 0, r: 2.7 }; s.from = null; s.glide = 1; s.next = null; s.moveT = 8; s.king = null; s.cont = 0;
      s.Z = makeZone(g);
      s.nextRing = ring(g, 2.7, '#ffffff', 0.6, 0.08); s.nextRing.visible = false;
      for (const p of g.players) p.whole = 0;
    },
    update(g, dt) {
      const s = g.state, z = s.zone;
      // the zone hops to a new spot every few seconds (preview ring first)
      s.moveT -= dt;
      if (!s.next && s.moveT < 2.2) {
        let best = null;
        for (let k = 0; k < 12; k++) { const c = randIn(s.B, 3.6); if (s.solids.some((o) => Math.hypot(o.x - c.x, o.z - c.z) < 2)) continue; if (!best || Math.hypot(c.x - z.x, c.z - z.z) > 6) { best = c; if (Math.hypot(c.x - z.x, c.z - z.z) > 6) break; } }
        s.next = best || { x: 0, z: 0 };
        s.nextRing.visible = true; s.nextRing.position.set(s.next.x, 0.05, s.next.z); g.sfx('blip');
      }
      if (s.next) { s.nextRing.material.opacity = 0.35 + 0.35 * Math.sin(g.t * 12); s.nextRing.rotation.z += dt; }
      if (s.moveT <= 0 && s.next) {
        s.from = { x: z.x, z: z.z }; s.to = s.next; s.glide = 0; s.next = null; s.nextRing.visible = false;
        s.moveT = U.rand(6.5, 8.5) - Math.min(2, g.t * 0.04); g.sfx('whoosh');
      }
      if (s.glide < 1) {
        s.glide = Math.min(1, s.glide + dt * 1.6);
        const k = U.easeInOut(s.glide); z.x = U.lerp(s.from.x, s.to.x, k); z.z = U.lerp(s.from.z, s.to.z, k);
        if (s.glide >= 1) g.burst(z.x, 0.4, z.z, ['#ffcf33', '#fff2b0', '#ffffff'], 30, { speed: 6, life: 0.6, gravity: 4 });
      }
      for (const p of g.players) {
        g.tickTimers(p, dt);
        if (p.grounded && p.in.ap) g.dash(p, 13, 1.1);
        if (p.grounded || !s.canFall) g.move(p, dt, { speed: 7, ice: s.ice, accel: 12 });
        else { p.x += p.vx * dt; p.z += p.vz * dt; }
        const ev = g.physics(p, dt);
        if (s.canFall) {
          if (!p.grounded && p.y < -1 && !p.splashed) { p.splashed = true; g.sfx('whoosh'); g.pop(p.x, 0, p.z, 'WHOOPS!', p.color.light, 28); }
          if (ev === 'fall') {
            const c = randIn({ r: 5 }, 0);
            Object.assign(p, { x: c.x, z: c.z, y: 9, vx: 0, vz: 0, vy: 0, fell: false, splashed: false, stun: 0.5 });
          }
        } else g.bound(p, s.B, 0.4);
        g.solid(p, s.solids);
        p.inZone = Math.hypot(p.x - z.x, p.z - z.z) < z.r + 0.1 && Math.abs(p.y || 0) < 1;
        p.crown = false;
        p.mood = p.stun > 0 ? 'dizzy' : p.dashT > 0 ? 'angry' : !p.grounded ? 'wow' : 'happy';
      }
      g.collide(0.5, 0.6, (a, b) => {
        for (const [x, y] of [[a, b], [b, a]]) if (x.dashT > 0 && y.dashT <= 0) { y.stun = 0.6; g.knock(y, y.x - x.x, y.z - x.z, 9); x.dashT = 0; g.pop(y.x, 2.4, y.z, 'SHOVE!', '#ffffff', 22); }
      });
      const inZ = g.players.filter((p) => p.inZone);
      const Z = s.Z;
      Z.grp.position.set(z.x, 0, z.z); Z.grp.scale.set(z.r, 1, z.r);
      Z.crown.rotation.y += dt * 2; Z.crown.position.y = 3 + Math.sin(g.t * 3) * 0.2; Z.crown.scale.set(1 / z.r, 1, 1 / z.r);
      s.king = null;
      // alone in the zone = 1 point a second; a crowded zone trickles slowly for everyone in it
      if (inZ.length && s.glide >= 1) {
        const rate = inZ.length === 1 ? 1 : 0.3 / (inZ.length - 1);
        for (const k of inZ) {
          k.score += dt * rate;
          if (Math.floor(k.score) > k.whole) { k.whole = Math.floor(k.score); g.pop(k.x, 2.6, k.z, '+1', k.color.light, 28); g.sfx('coin'); g.burst(k.x, 2.2, k.z, ['#ffcf33', '#ffffff'], 8, { speed: 3, life: 0.5, size: 0.1, gravity: 3 }); }
        }
      }
      if (inZ.length === 1 && s.glide >= 1) {
        const k = inZ[0]; s.king = k; k.crown = true; k.mood = 'grin';
        Z.fill.material.color.set(k.color.main); Z.wall.material.color.set(k.color.main);
        Z.fill.material.opacity = 0.35;
      } else if (inZ.length > 1) {
        const f = Math.sin(g.t * 16) > 0;
        Z.fill.material.color.set(f ? '#ff4d6d' : '#ffcf33'); Z.wall.material.color.set(f ? '#ff4d6d' : '#ffcf33'); Z.fill.material.opacity = 0.3;
        s.cont -= dt; if (s.cont <= 0) { s.cont = 1.6; g.pop(z.x, 2.4, z.z, 'CROWDED!', '#ff8fa3', 24); }
      } else { Z.fill.material.color.set('#ffcf33'); Z.wall.material.color.set('#ffcf33'); Z.fill.material.opacity = 0.22 + 0.08 * Math.sin(g.t * 4); }
      Z.rim.material.opacity = 0.75 + 0.25 * Math.sin(g.t * 6);
    },
    bot(g, p, dt) {
      const s = g.state, z = s.zone;
      const goal = s.next && s.moveT < U.lerp(0.1, 1.4, g.botSkill) ? s.next : s.glide < 1 ? s.to : z;
      const dz = Math.hypot(p.x - goal.x, p.z - goal.z);
      if (dz > z.r * 0.55) {
        const mv = steerSafe(g, p, goal.x, goal.z, s.solids, 0.6);
        // dash to get there faster (not near an edge you could fall off)
        mv.a = dz > 6 && g.chance(0.5 * g.botSkill, dt) && (!s.canFall || Math.hypot(p.x, p.z) < 7);
        return mv;
      }
      const rivals = g.players.filter((q) => q !== p && Math.hypot(q.x - goal.x, q.z - goal.z) < z.r + 1.2);
      if (rivals.length) {
        const q = g.nearest(p, rivals);
        const out = U.norm(q.x - goal.x, q.z - goal.z);
        // get on the inside, then shove outward
        const sx = q.x - out.x * 1.1, sz = q.z - out.y * 1.1;
        const behind = Math.hypot(p.x - sx, p.z - sz) < 1.0;
        const mv = behind ? g.steer(p, q.x, q.z, 0.4) : g.steer(p, sx, sz, 0.4);
        mv.a = g.dist(p, q) < 2.4 && (behind || g.botSkill < 0.5) && g.chance(1 + 3 * g.botSkill, dt);
        return mv;
      }
      if (!p.idle || g.chance(1, dt)) p.idle = { x: goal.x + U.rand(-0.8, 0.8), z: goal.z + U.rand(-0.8, 0.8) };
      const mv = g.steer(p, p.idle.x, p.idle.z, 0.3); mv.x *= 0.4; mv.y *= 0.4; return mv;
    },
    hudText(g, p) { return Math.floor(p.score) + 's'; },
  });

  // ===================================================================== SNOWBALL FIGHT
  const SB_B = { x0: -12, x1: 12, z0: -7.4, z1: 7.4 };
  function sbMap(name, sky, o) {
    return {
      name,
      build(g, w) {
        w.setSky(sky);
        const s = g.state;
        s.forts = []; s.balloons = !!o.balloons;
        o.decor(g, w, s.forts);
        fixCam(w, 16, 15.5, 1.2);
      },
    };
  }
  MM.register({
    id: 'snowball-fight', name: 'Snowball Fight', emoji: '❄️', hue: 200, music: 'chill', three: true,
    tag: 'Splat! Freeze! Repeat!',
    desc: 'Run around and throw snowballs the way you point. Every hit scores a point and freezes your target for a moment. Hide behind the forts!',
    controls: 'Move (aim) · Action = THROW',
    goal: 'Most hits when time runs out wins!',
    duration: 35, rankBy: 'score',
    maps: [
      sbMap('Snowy Village', 'snow', {
        decor(g, w, forts) {
          w.ground('snow', 140, { tile: 3 }).material.color.set('#cfdcec');
          for (const [x, z, r] of [[-6, -2.2, 1.2], [6, 2.4, 1.2], [0, -4.3, 1.0], [0, 4.1, 1.0], [-7.5, 4.2, 0.9], [7.5, -4, 0.9]]) {
            const m = mound(g, r, '#ffffff', 0.9); g.add(m, x, 0, z); forts.push({ x, z, r, h: 0.9 });
            const rim = ring(g, r + 0.12, '#9fb8d6', 0.5, 0.12); rim.position.x = x; rim.position.z = z;
          }
          for (const [x, z] of [[-10, -6], [10, 6]]) g.add(snowman(g), x, 0, z);
          for (let i = 0; i < 6; i++) { const h = g.props.house({ w: U.rand(3, 4.4), d: 2.6, h: U.rand(2, 2.8), roof: '#ffffff' }); g.add(h, -15 + i * 6, 0, -11.5); }
          backdrop(w, () => g.props.pine({ snow: Math.random() < 0.7, scale: U.rand(1.4, 2.3) }), 24, 16, 30);
          rectRing(g, () => g.props.fence(2.2, { color: '#8a5a36' }), { x0: -13.2, x1: 13.2, z0: -8.6, z1: 8.6 }, 2.2);
          drift(w, 30, '#ffffff');
        },
      }),
      sbMap('Moonlit Woods', 'night', {
        decor(g, w, forts) {
          const gr = w.ground('snow', 140, { tile: 3 }); gr.material.color.set('#dfe8ff');
          for (const [x, z] of [[-5.5, -2.5], [5.5, 2.5], [-1.5, 3.5], [1.5, -3.8], [-9, 2], [9, -2]]) {
            const p = g.props.pine({ snow: false, scale: 1.7 }); g.add(p, x, 0, z); forts.push({ x, z, r: 0.75, h: 2.5 });
          }
          for (const [x, z] of [[-9, -5], [9, 5]]) { const log = W3.mesh(W3.geo('a3log', () => new g.T.CylinderGeometry(0.4, 0.4, 2.4, 10)), W3.mat('#7a4a22')); log.rotation.z = Math.PI / 2; log.position.set(x, 0.4, z); w.scene.add(log); forts.push({ x: x - 0.7, z, r: 0.5, h: 0.8 }, { x: x + 0.7, z, r: 0.5, h: 0.8 }); }
          backdrop(w, () => g.props.pine({ snow: Math.random() < 0.5, scale: U.rand(1.6, 2.8) }), 46, 15, 32);
          for (const [x, z] of [[-12.5, -7.5], [12.5, -7.5], [-12.5, 7.5], [12.5, 7.5]]) { const l = g.props.lamp({ color: '#ffe6a8' }); l.scale.setScalar(1.5); g.add(l, x, 0, z); }
          w.point('#ffe6a8', 1.3, 26, -8, 5, 0); w.point('#bcd0ff', 1.3, 26, 8, 5, 0);
          w.scene.add(new g.T.AmbientLight('#9aa8e0', 0.45));
          const moon = new g.T.Mesh(new g.T.SphereGeometry(5, 24, 16), W3.mat('#fffbe8', { emissive: '#fff4c0', ei: 0.8, flat: false })); moon.position.set(30, 30, -80); w.scene.add(moon);
          drift(w, 18, '#ffffff');
        },
      }),
      sbMap('Water Balloon Beach', 'day', {
        balloons: true,
        decor(g, w, forts) {
          w.liquid('water', 240, -0.3);
          const isl = w.island('sand', 1, 1, '#d9b877', 'box', 1); isl.scale.set(15.5, 1, 10); isl.position.y = -0.48;
          for (const [x, z] of [[-6, -2.4], [6, 2.4], [0, -4.4], [0, 4.2], [-8, 4.4], [8, -4.4]]) { const c = sandcastle(g); g.add(c, x, 0, z); forts.push({ x, z, r: 1.1, h: 1.4 }); }
          for (const [x, z] of [[-14, -9], [14, -9], [-14.5, 4], [14.5, 4], [-6, -10], [6, -10]]) g.add(g.props.palm({ scale: 1.5 }), x, 0, z);
          const umb = new g.T.Group(); const pole = W3.mesh(new g.T.CylinderGeometry(0.06, 0.06, 2.6, 6), W3.mat('#eeeeee')); pole.position.y = 1.3; umb.add(pole); const top = W3.mesh(new g.T.ConeGeometry(1.6, 0.6, 10), W3.mat('#ff4d6d')); top.position.y = 2.6; umb.add(top); g.add(umb, -12.5, 0, -8.2);
          const umb2 = umb.clone(); umb2.children[1].material = W3.mat('#3fa7ff'); g.add(umb2, 12.5, 0, -8.2);
          w.clouds(8, 14);
        },
      }),
    ],
    init(g) {
      const s = g.state;
      g.spawnCircle(0, 0.3, 6.5);
      const T = g.T;
      s.balls = [];
      const ballCols = ['#ff4d6d', '#3fa7ff', '#4ee07a', '#ffcf33', '#c77dff'];
      s.pool = pool(() => { const m = W3.mesh(W3.geo('a3ball', () => new T.SphereGeometry(0.22, 14, 10)), s.balloons ? W3.mat(U.choice(ballCols), { flat: false, rough: 0.2 }) : W3.mat('#ffffff', { flat: false, rough: 0.8 })); g.scene.add(m); return m; });
      const iceM = new T.MeshStandardMaterial({ color: '#bfe8ff', transparent: true, opacity: 0.45, roughness: 0.1, metalness: 0.1, emissive: '#3a8ac0', emissiveIntensity: 0.25 });
      for (const p of g.players) {
        p.throwCd = 0.5; p.frozen = 0;
        if (!s.balloons) { const cube = new T.Mesh(W3.geo('a3cube', () => new T.BoxGeometry(1.25, 1.35, 1.25)), iceM); cube.position.y = 0.62; cube.visible = false; p.obj.add(cube); p.cube = cube; }
      }
    },
    update(g, dt) {
      const s = g.state;
      for (const p of g.players) {
        g.tickTimers(p, dt);
        p.throwCd -= dt; p.frozen -= dt;
        const frozen = p.frozen > 0;
        p.speedMul = frozen ? 0 : 1;
        g.move(p, dt, { speed: 7, accel: 13, dust: '#ffffff' });
        g.physics(p, dt);
        g.bound(p, SB_B, 0.3);
        g.solid(p, s.forts);
        if (p.cube) p.cube.visible = frozen;
        p.mood = frozen ? (s.balloons ? 'dizzy' : 'wow') : p.throwCd > 0.25 ? 'angry' : 'happy';
        if (frozen && s.balloons && Math.random() < dt * 20) g.burst(p.x, 1.2, p.z, ['#9fe0ff', '#ffffff'], 1, { speed: 1.5, life: 0.4, size: 0.08, gravity: 6 });
        if (p.in.ap && !frozen && p.throwCd <= 0) throwBall(g, p);
      }
      g.collide(0.5, 0.3);
      for (let i = s.balls.length - 1; i >= 0; i--) {
        const b = s.balls[i];
        b.vy -= 11 * dt; b.x += b.vx * dt; b.y += b.vy * dt; b.z += b.vz * dt;
        b.m.position.set(b.x, b.y, b.z);
        let dead = false, hitP = null;
        for (const q of g.players) {
          if (q === b.owner || q.frozen > 0) continue;
          if (Math.hypot(q.x - b.x, q.z - b.z) < 0.7 && b.y < 1.6 + (q.y || 0) && b.y > (q.y || 0) - 0.2) { hitP = q; break; }
        }
        if (hitP) {
          const q = hitP; dead = true;
          q.frozen = s.balloons ? 0.75 : 1.0; q.stun = q.frozen;
          g.knock(q, b.vx, b.vz, 5);
          g.addScore(b.owner, 1, { x: q.x, y: 2.4, z: q.z });
          g.sfx(s.balloons ? 'splash' : 'hit'); g.shake(4);
          g.burst(b.x, b.y, b.z, s.balloons ? ['#3fa7ff', '#9fe0ff', '#ffffff'] : ['#ffffff', '#dff2ff', '#bfe8ff'], 26, { speed: 6, life: 0.6, size: 0.14, gravity: 8 });
          g.pop(q.x, 3.0, q.z, s.balloons ? 'SPLASH!' : 'FROZEN!', s.balloons ? '#7fd3ff' : '#bfe8ff', 24);
        } else if (b.y < 0.08) {
          dead = true; g.burst(b.x, 0.1, b.z, s.balloons ? ['#3fa7ff', '#9fe0ff'] : ['#ffffff', '#e6f2ff'], 8, { speed: 2.5, life: 0.4, size: 0.1 });
          if (s.balloons) g.sfx('splash');
        } else {
          for (const f of s.forts) if (b.y < f.h && Math.hypot(b.x - f.x, b.z - f.z) < f.r + 0.15) { dead = true; g.burst(b.x, b.y, b.z, ['#ffffff', '#f2f8ff', '#cfe0f5'], 12, { speed: 3, life: 0.5, size: 0.12 }); g.sfx('pop'); break; }
        }
        if (dead) { s.pool.put(b.m); s.balls.splice(i, 1); }
      }
    },
    bot(g, p, dt) {
      const s = g.state;
      if (p.frozen > 0) return { x: 0, y: 0 };
      p.tT = (p.tT || 0) - dt;
      if (!p.tgt || p.tgt.frozen > 0.3 || p.tT <= 0) {
        p.tT = U.rand(1.2, 2.4);
        let best = null, bv = 1e9;
        for (const q of g.players) { if (q === p || q.frozen > 0.3) continue; const v = g.dist(p, q) - q.score * 0.4 * g.botSkill + (clearShot(s, p, q) ? 0 : 4); if (v < bv) { bv = v; best = q; } }
        p.tgt = best;
      }
      // dodge incoming balls
      for (const b of s.balls) {
        if (b.owner === p) continue;
        const rx = p.x - b.x, rz = p.z - b.z, sp2 = b.vx * b.vx + b.vz * b.vz;
        const tc = (rx * b.vx + rz * b.vz) / sp2;
        if (tc < 0 || tc > 0.7) continue;
        const cx = b.x + b.vx * tc - p.x, cz = b.z + b.vz * tc - p.z;
        if (Math.hypot(cx, cz) < 0.9 && (p.dodgeR ??= Math.random()) < g.botSkill * 0.5) {
          const n = U.norm(-b.vz, b.vx); const sgn = n.x * -cx + n.y * -cz > 0 ? 1 : -1;
          return { x: n.x * sgn, y: n.y * sgn };
        }
      }
      p.dodgeR = undefined;
      const q = p.tgt;
      if (!q) return { x: 0, y: 0 };
      const d = g.dist(p, q);
      if (p.throwCd <= 0 && d < 12 && clearShot(s, p, q) && g.chance(0.8 + 2.5 * g.botSkill, dt)) {
        const err = (1 - g.botSkill) * U.rand(-0.5, 0.5);
        const a = Math.atan2(q.z - p.z, q.x - p.x) + err;
        return { x: Math.cos(a), y: Math.sin(a), a: true };
      }
      if (!p.strafe || g.chance(0.6, dt)) p.strafe = U.choice([-1, 1]);
      const n = U.norm(q.x - p.x, q.z - p.z);
      const want = U.lerp(4, 6, g.botSkill);
      let mx = n.x * U.clamp((d - want) * 0.6, -1, 1) + -n.y * p.strafe * 0.7, mz = n.y * U.clamp((d - want) * 0.6, -1, 1) + n.x * p.strafe * 0.7;
      const wp = wallPush(p, SB_B, 2.5); mx += wp.x; mz += wp.z;
      const mv = steerSafe(g, p, p.x + mx * 2, p.z + mz * 2, s.forts, 0.4);
      return mv;
    },
    hudText(g, p) { return String(Math.round(p.score)); },
  });
  function clearShot(s, p, q) {
    for (const f of s.forts) {
      if (f.h < 0.7) continue;
      const vx = q.x - p.x, vz = q.z - p.z, L2 = vx * vx + vz * vz || 1;
      const t = U.clamp(((f.x - p.x) * vx + (f.z - p.z) * vz) / L2, 0, 1);
      if (Math.hypot(p.x + vx * t - f.x, p.z + vz * t - f.z) < f.r + 0.25) return false;
    }
    return true;
  }
  function throwBall(g, p) {
    const s = g.state;
    let dx = p.in.x, dz = p.in.y;
    if (Math.hypot(dx, dz) < 0.3) { const f = p.obj.userData.face; dx = Math.sin(f); dz = Math.cos(f); }
    let a = Math.atan2(dz, dx);
    // gentle aim assist toward the player closest to where you point
    let best = null, ba = 0.5;
    for (const q of g.players) {
      if (q === p || q.frozen > 0) continue;
      const d = g.dist(p, q); if (d > 15) continue;
      const da = Math.abs(wrapA(Math.atan2(q.z - p.z, q.x - p.x) - a));
      if (da < ba) { ba = da; best = q; }
    }
    if (best) { const d = g.dist(p, best), tf = d / 18 * 0.9; a = Math.atan2(best.z + best.vz * tf - p.z, best.x + best.vx * tf - p.x); }
    const sp = 18;
    const m = s.pool.get();
    const b = { m, owner: p, x: p.x + Math.cos(a) * 0.6, y: 1.1, z: p.z + Math.sin(a) * 0.6, vx: Math.cos(a) * sp, vz: Math.sin(a) * sp, vy: 2.6 };
    m.position.set(b.x, b.y, b.z);
    s.balls.push(b);
    p.throwCd = 0.45; p.squash = -0.2; p.obj.userData.face = Math.atan2(b.vx, b.vz);
    g.sfx('shoot');
  }
  // ===================================================================== LAVA FLOOR
  // Tiles flash, then sink into lava in bigger and bigger patterns. Jump over gaps, stay on safe stone.
  function lfPattern(s, wave) {
    const C = s.cols, R = s.rows;
    const cx = U.randi(1, C - 2), cy = U.randi(1, R - 2), ph = U.randi(0, 1);
    const P = [
      (c, r) => r % 2 === ph,
      (c, r) => c % 2 === ph,
      (c, r) => (c + r) % 2 === ph,
      (c, r) => Math.floor(Math.hypot(c - cx, (r - cy) * 1.2)) % 3 !== 0,
      (c, r) => Math.abs(c - cx) <= 1 || r === cy,
      (c, r) => (ph ? c < C / 2 : c >= C / 2) !== (r === cy),
      (c, r) => (Math.abs(c - cx) + Math.abs(r - cy)) % 3 !== ph,
      (c, r) => Math.floor(c / 3) % 2 === ph,
      () => Math.random() < 0.5,
    ];
    return U.choice(P.slice(0, Math.min(P.length, 3 + wave)));
  }
  function lfMap(name, sky, o) {
    return {
      name,
      build(g, w) {
        w.setSky(sky);
        const s = g.state, T = g.T;
        s.cfg = o; s.cols = o.cols || 9; s.rows = o.rows || 6; s.ts = o.ts || 2.4;
        s.x0 = -s.cols * s.ts / 2; s.z0 = -s.rows * s.ts / 2;
        if (o.gravity) g.gravity = o.gravity;
        const geoT = new T.BoxGeometry(s.ts - 0.14, 0.8, s.ts - 0.14); w.disposables.push(geoT);
        const mats = (o.tileCols || ['#ffffff', '#eeeeee', '#dddddd']).map((c) => { const m = new T.MeshStandardMaterial({ map: W3.surfaceTexture(o.surface, 1), color: c, roughness: 0.85, metalness: o.surface === 'metal' ? 0.35 : 0 }); w.disposables.push(m); return m; });
        s.warnM = new T.MeshStandardMaterial({ map: W3.surfaceTexture(o.surface, 1), color: '#ffd0a0', emissive: o.warn || '#ff3a00', emissiveIntensity: 0.6, roughness: 0.7 }); w.disposables.push(s.warnM);
        s.tiles = [];
        for (let r = 0; r < s.rows; r++) for (let c = 0; c < s.cols; c++) {
          const shade = (c + r) % 2 ? 0 : 1 + (Math.random() < 0.3 ? 1 : 0);
          const m = W3.mesh(geoT, mats[shade]); m.castShadow = false;
          const x = s.x0 + (c + 0.5) * s.ts, z = s.z0 + (r + 0.5) * s.ts;
          m.position.set(x, -0.4, z); w.scene.add(m);
          s.tiles.push({ c, r, x, z, st: 0, perm: false, mesh: m, base: mats[shade], h: 0, t: 0 });
        }
        g.floorAt = (x, z) => {
          const c = Math.floor((x - s.x0) / s.ts), r = Math.floor((z - s.z0) / s.ts);
          if (c < 0 || r < 0 || c >= s.cols || r >= s.rows) return null;
          const t = s.tiles[r * s.cols + c];
          return t.st === 2 || t.perm || t.h < -0.15 ? null : 0;
        };
        o.decor(g, w);
        fixCam(w, o.camY || 17, o.camZ || 15, 1.2);
      },
    };
  }
  function lfTile(s, x, z) {
    const c = Math.floor((x - s.x0) / s.ts), r = Math.floor((z - s.z0) / s.ts);
    if (c < 0 || r < 0 || c >= s.cols || r >= s.rows) return null;
    return s.tiles[r * s.cols + c];
  }
  MM.register({
    id: 'lava-floor', name: 'The Floor is Lava', emoji: '🌋', hue: 12, music: 'epic', three: true,
    tag: 'The floor is LAVA!',
    desc: 'Tiles glow, then sink into lava in bigger and bigger patterns. Watch the warnings, run to safe tiles and JUMP over the gaps. Fall in and you are toast!',
    controls: 'Move · Action = JUMP',
    goal: 'Last one not melted wins!',
    duration: 45, rankBy: 'survival',
    maps: [
      lfMap('Volcano Core', 'lava', {
        surface: 'stone', tileCols: ['#c9b8b0', '#a8968e', '#8f7d76'],
        decor(g, w) {
          const lv = w.liquid('lava', 220, -0.7);
          backdrop(w, () => g.props.rock({ color: U.choice(['#3a2620', '#4a3028', '#2e1c18']), scale: U.rand(2, 4) }), 26, 15, 30);
          for (const [x, z] of [[-12.5, -8.5], [12.5, -8.5], [-12.5, 0], [12.5, 0]]) { const t = g.props.torch(); t.scale.setScalar(2); g.add(t, x, -0.7, z); const b = g.props.rock({ color: '#3a2620', scale: 1.4 }); g.add(b, x, -0.9, z); }
          for (const [x, z, h] of [[-26, -40, 18], [22, -48, 24], [0, -60, 14]]) {
            const v = W3.mesh(new g.T.CylinderGeometry(3, h * 0.7, h, 9, 1, true), W3.mat('#3a2018')); v.position.set(x, h / 2 - 1, z); w.scene.add(v);
            const top = W3.mesh(new g.T.CircleGeometry(3, 9), W3.mat('#ff7a1a', { emissive: '#ff5a00', ei: 1.2 })); top.rotation.x = -Math.PI / 2; top.position.set(x, h - 1.05, z); w.scene.add(top);
            w.onUpdate((dt) => { if (Math.random() < dt * 6) w.fx.burst(x, h, z, ['#555', '#777', '#ff7a1a'], 1, { speed: 1.5, life: 3, size: 1.2, gravity: -2, up: 1, drag: 0.5 }); });
          }
          w.onUpdate((dt) => { if (Math.random() < dt * 20) w.fx.burst(U.rand(-25, 25), -0.6, U.rand(-25, 10), ['#ffb000', '#ff5a00', '#ffe27a'], 1, { speed: 0.5, life: 2.5, size: 0.12, gravity: -1.5, up: 1 }); });
        },
      }),
      lfMap('Toxic Lab', 'night', {
        surface: 'tiles', tileCols: ['#eef6ff', '#d6e6f5', '#c4d6ea'], warn: '#7aff00',
        decor(g, w) {
          const goo = w.liquid('lava', 220, -0.7); goo.material.map = W3.surfaceTexture('water', 36); goo.material.emissiveMap = null; goo.material.color.set('#6dff4a'); goo.material.emissive.set('#1e9a00'); goo.material.emissiveIntensity = 0.45; goo.material.needsUpdate = true;
          for (let i = 0; i < 14; i++) { const b = g.props.barrel(); const ring2 = b.children[0]; ring2.material = W3.mat('#ffcf33'); b.scale.setScalar(1.3); g.add(b, U.choice([-1, 1]) * U.rand(13, 17), -0.7, U.rand(-10, 4)); }
          const T = g.T, pipeM = W3.mat('#8a93a6', { metal: 0.6, rough: 0.35 });
          for (let i = 0; i < 6; i++) { const p = W3.mesh(W3.geo('a3pipe', () => new T.CylinderGeometry(0.5, 0.5, 14, 12)), pipeM); p.position.set(-15 + i * 6, 6, -12); w.scene.add(p); const jt = W3.mesh(W3.geo('a3pipej', () => new T.CylinderGeometry(0.65, 0.65, 0.5, 12)), W3.mat('#ffcf33')); jt.position.set(-15 + i * 6, 3, -12); w.scene.add(jt); }
          const back = W3.mesh(new T.BoxGeometry(60, 14, 1), W3.mat('#2e3446')); back.position.set(0, 6, -13); w.scene.add(back);
          for (const x of [-10, 0, 10]) { const l = W3.mesh(new T.BoxGeometry(3.5, 0.3, 0.3), W3.mat('#e8fff0', { emissive: '#b8ffd0', ei: 1 })); l.position.set(x, 9, -12.4); w.scene.add(l); }
          w.point('#d8ffe0', 0.8, 30, 0, 6, -2); w.point('#c8d8ff', 1.0, 30, 0, 8, 8);
          w.scene.add(new T.AmbientLight('#a0b0d0', 0.5));
          w.onUpdate((dt) => { if (Math.random() < dt * 18) w.fx.burst(U.rand(-20, 20), -0.6, U.rand(-12, 10), ['#b8ff5a', '#7dff4a', '#e8ffd0'], 1, { speed: 0.4, life: 2, size: 0.14, gravity: -1.2, up: 1 }); });
        },
      }),
      lfMap('Sky Tiles', 'day', {
        surface: 'wood', cols: 8, rows: 5, ts: 2.6, gravity: 24, sky: true, camY: 16.5, camZ: 14.5,
        decor(g, w) {
          w.clouds(10, -10); w.clouds(10, 14);
          for (let i = 0; i < 14; i++) { const c = g.props.cloud({ scale: U.rand(2, 3.5) }); c.position.set(U.rand(-30, 30), U.rand(-9, -5), U.rand(-25, 8)); w.scene.add(c); }
          for (let i = 0; i < 8; i++) g.add(g.props.balloon(), U.choice([-1, 1]) * U.rand(12.5, 16), U.rand(-1, 3), U.rand(-8, 2));
          for (const [x, z] of [[-12, -7], [12, -7]]) { const f = g.props.flag('#ffcf33'); f.scale.setScalar(1.6); g.add(f, x, -1, z); }
          const T = g.T;
          for (let i = 0; i < 5; i++) { const isl = w.island('grass', U.rand(2, 3.5), 2, '#8a6a4a'); isl.position.set(U.choice([-1, 1]) * U.rand(16, 26), U.rand(-6, 2), -U.rand(8, 24)); const tr = g.props.tree(); tr.position.set(isl.position.x, isl.position.y + 1, isl.position.z); w.scene.add(tr); }
          // a frame under the tiles so the grid reads as a floating raft
          const frame = W3.mesh(new T.BoxGeometry(8 * 2.6 + 0.6, 0.4, 5 * 2.6 + 0.6), W3.mat('#7a4a22')); frame.position.y = -1.1; w.scene.add(frame);
        },
      }),
    ],
    init(g) {
      const s = g.state;
      s.phase = 'calm'; s.pt = 2.2; s.wave = 0; s.waveStart = -9;
      const n = g.players.length;
      g.players.forEach((p, k) => { const a = -Math.PI / 2 + k * TAU / n + Math.PI / 4; p.x = Math.cos(a) * s.ts * 1.6; p.z = Math.sin(a) * s.ts * 1.2; p.jumpCd = 0; p.tgt = null; p.thinkT = 0; });
    },
    update(g, dt) {
      const s = g.state;
      s.pt -= dt;
      const N = s.tiles.length;
      if (s.phase === 'calm' && s.pt <= 0) {
        s.wave++;
        const f = Math.min(0.8, 0.36 + g.t * 0.014);
        const pat = lfPattern(s, s.wave);
        const free = s.tiles.filter((t) => !t.perm);
        let set = free.filter((t) => pat(t.c, t.r));
        const want = Math.round(free.length * f);
        const rest = U.shuffle(free.filter((t) => !set.includes(t)));
        while (set.length < want && rest.length) set.push(rest.pop());
        const keep = Math.max(5, Math.round(free.length * 0.12));
        set = U.shuffle(set).slice(0, Math.max(0, free.length - keep));
        for (const t of set) { t.st = 1; t.t = 0; t.mesh.material = s.warnM; }
        s.warnT = Math.max(0.8, 1.7 - g.t * 0.03);
        s.phase = 'warn'; s.pt = s.warnT; s.waveStart = g.t;
        g.sfx('tick');
      } else if (s.phase === 'warn' && s.pt <= 0) {
        for (const t of s.tiles) if (t.st === 1) { t.st = 2; t.t = 0; t.mesh.material = t.base; if (Math.random() < 0.35) g.burst(t.x, -0.3, t.z, s.cfg.sky ? ['#ffffff', '#dfefff'] : s.cfg.warn ? ['#b8ff5a', '#7dff4a'] : ['#ffd000', '#ff6d00'], 5, { speed: 4, life: 0.6, size: 0.15, gravity: 10, up: 1 }); }
        s.phase = 'lava'; s.pt = 2.4; g.sfx(s.cfg.sky ? 'whoosh' : 'splash'); g.shake(5);
      } else if (s.phase === 'lava' && s.pt <= 0) {
        for (const t of s.tiles) if (t.st === 2) t.st = 0;
        // the lava creeps in from the edges: a few tiles stay gone for good
        if (g.t > 12) {
          const perm = s.tiles.filter((t) => t.perm).length;
          if (perm < N * 0.36) {
            const cand = s.tiles.filter((t) => !t.perm && (t.c === 0 || t.r === 0 || t.c === s.cols - 1 || t.r === s.rows - 1 || s.tiles.some((u) => u.perm && Math.abs(u.c - t.c) + Math.abs(u.r - t.r) === 1)));
            for (let k = 0; k < 3 && cand.length; k++) { const t = cand.splice(U.randi(0, cand.length - 1), 1)[0]; t.perm = true; }
          }
        }
        s.phase = 'calm'; s.pt = Math.max(0.4, 1.1 - g.t * 0.02);
      }
      const deep = s.cfg.sky ? -9 : -1.7;
      for (const t of s.tiles) {
        t.t += dt;
        const down = t.st === 2 || t.perm;
        const goal = down ? deep : 0;
        t.h += (goal - t.h) * Math.min(1, dt * (down ? 6 : 9));
        if (!down && t.h > -0.02) t.h = 0;
        t.mesh.position.y = -0.4 + t.h;
        t.mesh.visible = t.h > -8.5;
        if (t.st === 1) { t.mesh.position.x = t.x + Math.sin(g.t * 50 + t.c) * 0.03 * (t.t / s.warnT); }
        else t.mesh.position.x = t.x;
      }
      s.warnM.emissiveIntensity = 0.35 + 0.45 * Math.abs(Math.sin(g.t * (s.pt < 0.5 ? 18 : 9)));
      for (const p of g.players) {
        if (p.out) continue;
        g.tickTimers(p, dt);
        p.jumpCd -= dt;
        if (p.in.ap && p.grounded && p.jumpCd <= 0 && g.jump(p, s.cfg.sky ? 9.5 : 10)) { p.jumpCd = 0.35; g.burst(p.x, 0.1, p.z, ['#ffffff', p.color.light], 6, { speed: 2.5, life: 0.35, size: 0.1 }); }
        g.move(p, dt, { speed: 6.2, accel: 16 });
        const ev = g.physics(p, dt);
        if (ev === 'land') p.squash = 0.35;
        g.bound(p, { x0: s.x0 + 0.35, x1: -s.x0 - 0.35, z0: s.z0 + 0.35, z1: -s.z0 - 0.35 }, 0);
        p.mood = !p.grounded ? (p.vy < -4 ? 'wow' : 'grin') : lfTile(s, p.x, p.z)?.st === 1 ? 'wow' : 'happy';
        if (!s.cfg.sky && p.y < -0.45) {
          g.burst(p.x, -0.4, p.z, s.cfg.warn ? ['#b8ff5a', '#7dff4a', '#2a4a1a'] : ['#ff6d00', '#ffd000', '#ff3d00', '#444'], 40, { speed: 7, life: 0.8, gravity: 8, up: 1 });
          g.pop(p.x, 1.5, p.z, s.cfg.warn ? 'SPLAT!' : 'SIZZLE!', '#ffb703', 36);
          g.sfx('splash'); g.eliminate(p, { fx: false }); g.shake(12);
        } else if (s.cfg.sky && (ev === 'fall' || p.y < -4)) {
          g.pop(p.x, 0, p.z, 'BYE!', p.color.light, 34); g.sfx('whoosh'); g.eliminate(p, { fx: false });
        }
        p.score = g.t;
      }
      g.collide(0.5, 0.6);
      if (!s.cfg.sky && Math.random() < dt * 14) {
        const lt = s.tiles.filter((t) => t.h < -1);
        if (lt.length) { const t = U.choice(lt); g.burst(t.x + U.rand(-0.8, 0.8), -0.6, t.z + U.rand(-0.8, 0.8), s.cfg.warn ? ['#b8ff5a', '#e8ffd0'] : ['#ffd000', '#ff6d00'], 2, { speed: 2, life: 0.5, size: 0.12, gravity: 8, up: 1 }); }
      }
    },
    bot(g, p, dt) {
      const s = g.state;
      const seen = g.t - s.waveStart > U.lerp(0.75, 0.18, g.botSkill) + p.i * 0.06;
      const bad = (t) => !t || t.perm || t.st === 2 || t.h < -0.15 || (t.st === 1 && seen);
      const cur = lfTile(s, p.x, p.z);
      p.thinkT -= dt;
      if (!p.tgt || bad(p.tgt) || (p.thinkT <= 0 && !bad(cur) && Math.random() < 0.3)) {
        p.thinkT = U.rand(1.5, 3.5);
        const opts = [];
        for (const t of s.tiles) {
          if (bad(t)) continue;
          let d = Math.hypot(p.x - t.x, p.z - t.z);
          let gaps = 0;
          for (let k = 1; k < 8; k++) { const u = lfTile(s, U.lerp(p.x, t.x, k / 8), U.lerp(p.z, t.z, k / 8)); if (u && (u.st === 2 || u.perm || u.h < -0.15)) gaps++; }
          d += gaps > 2 ? 40 : gaps * (g.botSkill > 0.5 ? 2.5 : 8);
          for (const u of s.tiles) if (Math.abs(u.c - t.c) + Math.abs(u.r - t.r) === 1 && bad(u)) d += 1.2;
          // don't all pile onto one tile
          for (const q of g.players) if (q !== p && !q.out && Math.hypot(q.x - t.x, q.z - t.z) < 1.2) d += 2;
          opts.push({ t, d: d + Math.random() * 6 * (1 - g.botSkill) });
        }
        opts.sort((a, b) => a.d - b.d);
        const pick = opts[Math.random() < 0.7 + 0.3 * g.botSkill ? 0 : Math.min(opts.length - 1, U.randi(1, 4))];
        p.tgt = pick ? pick.t : cur;
      }
      if (!p.tgt) return { x: 0, y: 0 };
      const mv = g.steer(p, p.tgt.x, p.tgt.z, 0.5);
      const dd = Math.hypot(p.x - p.tgt.x, p.z - p.tgt.z);
      if (dd < 0.35) { mv.x = 0; mv.y = 0; }
      // jump over a gap right in front
      if (p.grounded && dd > 1) {
        const n = U.norm(p.tgt.x - p.x, p.tgt.z - p.z);
        const look = U.lerp(0.45, 0.75, g.botSkill);
        const a1 = lfTile(s, p.x + n.x * look, p.z + n.y * look);
        if (a1 && (a1.st === 2 || a1.perm || a1.h < -0.15) && Math.random() < 0.6 + 0.4 * g.botSkill) mv.a = true;
        if (cur && cur.st === 1 && s.phase === 'warn' && s.pt < 0.12 && dd > 1.2) mv.a = true;
      }
      return mv;
    },
    hudText(g, p) { return p.out ? 'MELTED' : 'ALIVE'; },
  });

  // ===================================================================== METEOR SHOWER
  // Meteors rain down. Watch their shadows grow and get out of the way before they land.
  function msMap(name, sky, o) {
    return {
      name,
      build(g, w) {
        w.setSky(sky);
        const s = g.state;
        s.R = 11; s.cfg = o; s.ice = o.ice || 0;
        o.decor(g, w);
        fixCam(w, 20, 15.5, 0.6);
      },
    };
  }
  MM.register({
    id: 'meteor-shower', name: 'Meteor Shower', emoji: '☄️', hue: 275, music: 'epic', three: true,
    tag: 'Dodge the falling rocks!',
    desc: 'Meteors are raining down! Watch for their red target rings on the ground and get out of the way before they land. Dash to dodge in a hurry!',
    controls: 'Move · Action = DASH',
    goal: 'Last one not squashed wins!',
    duration: 40, rankBy: 'survival',
    maps: [
      msMap('Tiny Moon', 'space', {
        rock: '#6e6a8a', glow: '#ff7a1a',
        decor(g, w) {
          const isl = w.island('stone', 11.4, 3, '#4a4660'); isl.material[1].color.set('#ddd8f2');
          for (let i = 0; i < 10; i++) { const c = disc(g, U.rand(0.6, 1.5), '#8f8aae', 0.45, 0.02 + i * 0.0005); const p = randIn({ r: 10 }, 1); c.position.x = p.x; c.position.z = p.z; }
          w.scene.add(new g.T.AmbientLight('#b0a8ff', 0.35));
          backdrop(w, () => g.props.rock({ color: '#8a85a8', scale: U.rand(1.5, 3) }), 14, 13, 18);
          const planet = new g.T.Mesh(new g.T.SphereGeometry(12, 32, 24), W3.mat('#4cc9f0', { flat: false, emissive: '#1a4a7a', ei: 0.5 })); planet.position.set(-34, 16, -80); w.scene.add(planet);
          const pr = new g.T.Mesh(new g.T.TorusGeometry(18, 1.2, 4, 48), W3.mat('#c77dff', { emissive: '#5a2a8a', ei: 0.5 })); pr.position.copy(planet.position); pr.rotation.x = 1.2; w.scene.add(pr);
          const flagp = g.props.flag('#ff4d6d'); flagp.scale.setScalar(1.6); g.add(flagp, 9, 0, -7);
        },
      }),
      msMap('Dino Valley', 'sunset', {
        rock: '#5a3a2a', glow: '#ff5a00', hot: true,
        decor(g, w) {
          w.ground('grass', 200, { tile: 4, y: -0.02 }).material.color.set('#b7d88a');
          const isl = w.island('dirt', 11.4, 0.4, '#6b4125'); isl.position.y = -0.18;
          backdrop(w, () => g.props.palm({ scale: U.rand(1.4, 2.2) }), 24, 15, 30);
          backdrop(w, () => g.props.rock({ color: '#8a6a50', scale: U.rand(1.5, 3) }), 14, 13, 24);
          const v = W3.mesh(new g.T.CylinderGeometry(5, 22, 20, 10, 1, true), W3.mat('#5a3a2a')); v.position.set(14, 9, -55); w.scene.add(v);
          const vt = W3.mesh(new g.T.CircleGeometry(5, 10), W3.mat('#ff7a1a', { emissive: '#ff5a00', ei: 1.2 })); vt.rotation.x = -Math.PI / 2; vt.position.set(14, 18.9, -55); w.scene.add(vt);
          w.onUpdate((dt) => { if (Math.random() < dt * 8) w.fx.burst(14, 19, -55, ['#555', '#777', '#ff7a1a'], 1, { speed: 2, life: 3, size: 1.5, gravity: -2, up: 1, drag: 0.5 }); });
          // a friendly dino (made of blocks) watching from the back
          const T = g.T, dm = W3.mat('#4ee07a'), dino = new T.Group();
          const body = W3.mesh(new T.SphereGeometry(1.6, 12, 10), dm); body.scale.set(1.4, 1, 1); body.position.y = 2.6; dino.add(body);
          const neck = W3.mesh(new T.CylinderGeometry(0.5, 0.7, 3, 8), dm); neck.position.set(1.8, 4.2, 0); neck.rotation.z = -0.5; dino.add(neck);
          const head = W3.mesh(new T.SphereGeometry(0.8, 10, 8), dm); head.scale.set(1.4, 0.9, 1); head.position.set(2.8, 5.6, 0); dino.add(head);
          for (const sx of [-1, 1]) for (const fx of [-0.9, 0.9]) { const leg = W3.mesh(new T.CylinderGeometry(0.35, 0.35, 1.6, 8), dm); leg.position.set(fx, 0.8, sx * 0.8); dino.add(leg); }
          const tail = W3.mesh(new T.ConeGeometry(0.7, 3.5, 8), dm); tail.rotation.z = Math.PI / 2 + 0.3; tail.position.set(-3.2, 2.3, 0); dino.add(tail);
          for (const sz of [-0.35, 0.35]) { const e = W3.mesh(new T.SphereGeometry(0.15, 8, 6), W3.mat('#15122a')); e.position.set(3.5, 5.8, sz); dino.add(e); }
          dino.position.set(-17, 0, -10); dino.rotation.y = 0.5; w.scene.add(dino);
          w.onUpdate((dt, t) => { head.position.y = 5.6 + Math.sin(t * 2) * 0.15; });
        },
      }),
      msMap('Frozen Peak', 'snow', {
        rock: '#6a7a9a', glow: '#7ad0ff', ice: 0.5,
        decor(g, w) {
          const isl = w.island('ice', 11.4, 3, '#9fc4dc'); isl.material[1].color.set('#cfe9f7');
          w.ground('snow', 200, { tile: 4, y: -3 }).material.color.set('#e4eefa');
          circleRing(g, () => mound(g, U.rand(0.6, 0.9), '#f4f9ff', 0.4), 11.8, 30, 0);
          backdrop(w, () => g.props.pine({ snow: true, scale: U.rand(1.6, 2.6) }), 30, 15, 32);
          for (let i = 0; i < 6; i++) { const pk = W3.mesh(new g.T.ConeGeometry(U.rand(8, 14), U.rand(12, 22), 6), W3.mat('#dce9f7')); pk.position.set(U.rand(-60, 60), 0, -U.rand(45, 70)); w.scene.add(pk); }
          drift(w, 25, '#ffffff');
        },
      }),
    ],
    init(g) {
      const s = g.state, T = g.T;
      g.spawnCircle(0, 0, 4.5);
      s.meteors = []; s.craters = []; s.spawn = 1.2; s.big = 9;
      const rockM = W3.mat(s.cfg.rock, { emissive: s.cfg.glow, ei: 0.45 });
      const glowM = new T.MeshBasicMaterial({ color: s.cfg.glow, transparent: true, opacity: 0.35, depthWrite: false });
      s.mPool = pool(() => {
        const grp = new T.Group();
        const r = W3.mesh(W3.geo('a3met', () => new T.DodecahedronGeometry(1, 0)), rockM); grp.add(r);
        const gl = new T.Mesh(W3.geo('a3metg', () => new T.SphereGeometry(1.35, 14, 10)), glowM); grp.add(gl);
        grp.userData.rock = r; g.scene.add(grp); return grp;
      });
      s.shPool = pool(() => { const d = disc(g, 1, '#000000', 0.3, 0.05); const r = ring(g, 1, '#ff2a2a', 0.8, 0.16, 0.06); return { visible: true, d, r, set visible(v) { d.visible = r.visible = v; } }; });
      s.crPool = pool(() => { const d = disc(g, 1, '#1a1008', 0.5, 0.035); return d; });
      for (const p of g.players) { p.thinkT = 0; p.mv = { x: 0, y: 0 }; p.noticed = new WeakMap(); }
    },
    update(g, dt) {
      const s = g.state;
      s.spawn -= dt; s.big -= dt;
      const lvl = Math.min(1.25, g.t / 30);
      const al = g.alive();
      if (s.spawn <= 0) {
        s.spawn = Math.max(0.13, U.lerp(0.6, 0.15, lvl)) * U.rand(0.7, 1.3);
        let tx, tz;
        if (Math.random() < (g.t < 7 ? 0.2 : 0.45 + lvl * 0.3) && al.length) { const q = U.choice(al); tx = q.x + U.rand(-1.3, 1.3) + q.vx * 0.5; tz = q.z + U.rand(-1.3, 1.3) + q.vz * 0.5; }
        else { const c = randIn({ r: s.R }, 0.5); tx = c.x; tz = c.z; }
        const d = Math.hypot(tx, tz); if (d > s.R - 0.5) { tx *= (s.R - 0.5) / d; tz *= (s.R - 0.5) / d; }
        addMeteor(g, tx, tz, U.rand(1.0, 1.5) + lvl * 0.4, Math.max(0.9, U.lerp(1.6, 1.0, lvl)) * U.rand(0.9, 1.1), false);
      }
      if (s.big <= 0 && al.length) {
        s.big = U.rand(6, 9);
        const q = U.choice(al); const c = { x: q.x + U.rand(-1.5, 1.5), z: q.z + U.rand(-1.5, 1.5) };
        const d = Math.hypot(c.x, c.z); if (d > 7) { c.x *= 7 / d; c.z *= 7 / d; }
        addMeteor(g, c.x, c.z, 2.9, 2.3, true); g.sfx('whoosh');
      }
      for (const p of g.players) {
        if (p.out) continue;
        g.tickTimers(p, dt);
        if (p.in.ap) g.dash(p, 13, 1.3);
        g.move(p, dt, { speed: 6.6, ice: s.ice, accel: 13 });
        g.physics(p, dt);
        g.bound(p, { r: s.R - 0.45 }, 0.3);
        p.score = g.t;
        let danger = false;
        for (const m of s.meteors) if (m.t / m.T > 0.5 && Math.hypot(p.x - m.x, p.z - m.z) < m.r + 0.4) danger = true;
        p.mood = p.dashT > 0 ? 'angry' : danger ? 'wow' : 'happy';
      }
      g.collide(0.5, 0.4);
      for (let i = s.meteors.length - 1; i >= 0; i--) {
        const m = s.meteors[i];
        m.t += dt;
        const k = Math.min(1, m.t / m.T), e = k * k;
        m.obj.position.set(m.x + m.dx * (1 - e), m.r * 0.5 + m.dy * (1 - e), m.z + m.dz * (1 - e));
        m.obj.userData.rock.rotation.x += dt * 3; m.obj.userData.rock.rotation.y += dt * 2;
        if (Math.random() < dt * 40) g.burst(m.obj.position.x, m.obj.position.y, m.obj.position.z, [s.cfg.glow, '#ffe27a', '#ffffff'], 1, { speed: 1, life: 0.5, size: m.big ? 0.5 : 0.3, gravity: 0 });
        m.sh.d.scale.setScalar(m.r * (0.3 + 0.7 * k)); m.sh.d.material.opacity = 0.15 + 0.35 * k;
        m.sh.r.material.opacity = 0.5 + 0.5 * Math.abs(Math.sin(g.t * (8 + k * 14)));
        if (k >= 1) {
          s.meteors.splice(i, 1);
          s.mPool.put(m.obj); s.shPool.put(m.sh);
          const cr = s.crPool.get(); cr.position.set(m.x, 0.035 + Math.random() * 0.004, m.z); cr.scale.setScalar(m.r * 0.8); cr.material.opacity = 0.55;
          s.craters.push({ d: cr, life: 6, x: m.x, z: m.z, r: m.r * 0.8, hot: s.cfg.hot ? 1.4 : 0 });
          if (s.cfg.hot) cr.material.color.set('#ff6a1a');
          g.burst(m.x, 0.4, m.z, ['#ffb347', '#ff6a00', '#fff2b3', s.cfg.rock], m.big ? 70 : 26, { speed: m.big ? 12 : 8, life: 0.7, size: m.big ? 0.35 : 0.22, gravity: 10 });
          g.burst(m.x, 0.3, m.z, [s.cfg.rock, '#a1887f'], m.big ? 18 : 8, { speed: 5, life: 1, size: 0.3, gravity: 14 });
          g.shake(m.big ? 16 : 6); g.sfx(m.big ? 'boom' : 'hit');
          if (m.big) g.flash('#ffe0b2', 0.3);
          for (const p of g.players) {
            if (p.out) continue;
            const d = Math.hypot(p.x - m.x, p.z - m.z);
            if (d < m.r + 0.35) { g.pop(p.x, 2, p.z, 'SQUASHED!', '#ffcc80', 30); g.eliminate(p); }
            else if (d < m.r + 2.5) g.knock(p, p.x - m.x, p.z - m.z, m.big ? 8 : 4);
          }
        }
      }
      for (let i = s.craters.length - 1; i >= 0; i--) {
        const c = s.craters[i];
        c.life -= dt; c.hot -= dt;
        if (c.hot > 0) {
          c.d.material.color.set(Math.sin(g.t * 20) > 0 ? '#ff6a1a' : '#ffb000');
          if (Math.random() < dt * 10) g.burst(c.x + U.rand(-0.5, 0.5), 0.2, c.z + U.rand(-0.5, 0.5), ['#ff6a1a', '#ffb000'], 1, { speed: 1, life: 0.5, size: 0.12, gravity: -3, up: 1 });
          for (const p of g.players) if (!p.out && p.grounded && Math.hypot(p.x - c.x, p.z - c.z) < c.r * 0.75) { g.pop(p.x, 2, p.z, 'HOT HOT!', '#ffb000', 28); g.eliminate(p); }
        } else if (c.hot > -0.1) c.d.material.color.set('#1a1008');
        c.d.material.opacity = Math.min(0.55, c.life * 0.3);
        if (c.life <= 0) { s.crPool.put(c.d); s.craters.splice(i, 1); }
      }
    },
    bot(g, p, dt) {
      const s = g.state;
      p.thinkT -= dt;
      if (p.thinkT > 0) return p.mv;
      const sk = Math.pow(g.botSkill, 1.6);
      p.thinkT = U.lerp(0.25, 0.05, sk) * U.rand(0.7, 1.3);
      const react = U.lerp(0.7, 0.08, sk);
      // threats this bot has noticed (after its reaction time)
      const vis = [];
      for (const m of s.meteors) {
        let n = p.noticed.get(m);
        if (n === undefined) { n = U.rand(0.6, 1.5) + (g.t > 8 && Math.random() < (1 - sk) * 0.3 ? 2.5 : 0); p.noticed.set(m, n); }
        if (m.t > react * n) vis.push(m);
      }
      for (const c of s.craters) if (c.hot > 0) vis.push({ x: c.x, z: c.z, r: c.r * 0.8, t: 0, T: 0.3, crater: true });
      const speed = 6.6;
      let best = { x: 0, y: 0 }, bv = 1e9;
      const cands = [[0, 0]];
      for (let k = 0; k < 12; k++) { const a = k / 12 * TAU; cands.push([Math.cos(a), Math.sin(a)]); }
      for (const [cx, cz] of cands) {
        let v = 0;
        for (const m of vis) {
          const tl = Math.max(0, m.T - m.t);
          const tt = Math.min(tl, 0.9);
          const fx = p.x + cx * speed * tt, fz = p.z + cz * speed * tt;
          const d = Math.hypot(fx - m.x, fz - m.z);
          const margin = m.r + 0.9;
          if (d < margin) v += (margin - d) * 10 / (tl + 0.25) * (m.big ? 1.5 : 1);
        }
        const fx = p.x + cx * 2.5, fz = p.z + cz * 2.5;
        const dc = Math.hypot(fx, fz);
        v += Math.max(0, dc - (s.R - 2.5)) * 3 + dc * 0.12;
        v += (cx - p.mv.x) ** 2 * 0.4 + (cz - p.mv.y) ** 2 * 0.4;
        for (const q of g.players) if (q !== p && !q.out && Math.hypot(fx - q.x, fz - q.z) < 1.5) v += 1;
        if (v < bv) { bv = v; best = { x: cx, y: cz }; }
      }
      // dash out of a big shadow that is about to land
      let a = false;
      for (const m of vis) if (!m.crater && m.T - m.t < 0.6 && Math.hypot(p.x - m.x, p.z - m.z) < m.r + 0.5 && Math.random() < g.botSkill) a = true;
      p.mv = { x: best.x, y: best.y, a };
      return p.mv;
    },
    hudText(g, p) { return p.out ? 'SQUASHED' : 'ALIVE'; },
  });
  function addMeteor(g, x, z, r, T, big) {
    const s = g.state;
    const obj = s.mPool.get(); obj.scale.setScalar(r * 0.7);
    const sh = s.shPool.get(); sh.d.position.set(x, 0.05, z); sh.r.position.set(x, 0.06, z); sh.r.scale.setScalar(r); sh.d.scale.setScalar(r * 0.3);
    const L = 30;
    s.meteors.push({ x, z, r, T, t: 0, big, obj, sh, dx: L * 0.35, dy: L, dz: -L * 0.45, notice: U.rand(0.7, 1.3) });
  }
  // ===================================================================== BUMPER CARS
  // Drive a bumper car inside ELECTRIC walls that close in. Every zap costs a life.
  function bcMap(name, sky, o) {
    return {
      name,
      build(g, w) {
        w.setSky(sky);
        const s = g.state;
        s.cfg = o; s.grip = o.grip || 7;
        o.decor(g, w);
        fixCam(w, 17, 15, 1.0);
      },
    };
  }
  function makeCar(g, p) {
    const T = g.T, car = new T.Group();
    const bodyM = new T.MeshStandardMaterial({ color: p.color.main, roughness: 0.3, metalness: 0.15, emissive: '#ffffff', emissiveIntensity: 0 });
    const body = W3.mesh(W3.geo('a3carb', () => new T.BoxGeometry(1.25, 0.45, 1.75)), bodyM); body.position.y = 0.36; car.add(body);
    const hood = W3.mesh(W3.geo('a3carh', () => new T.BoxGeometry(1.1, 0.2, 0.6)), bodyM); hood.position.set(0, 0.62, 0.55); car.add(hood);
    const bump = W3.mesh(W3.geo('a3carr', () => new T.TorusGeometry(1, 0.13, 8, 32)), W3.mat('#22222c', { rough: 0.8 })); bump.rotation.x = Math.PI / 2; bump.scale.set(0.74, 1.0, 1); bump.position.y = 0.2; car.add(bump);
    const pole = W3.mesh(W3.geo('a3carp', () => new T.CylinderGeometry(0.035, 0.035, 2.0, 6)), W3.mat('#c0c4d0', { metal: 0.7, rough: 0.3 })); pole.position.set(0, 1.5, -0.75); car.add(pole);
    const spark = new T.Mesh(W3.geo('a3cars', () => new T.OctahedronGeometry(0.12)), W3.mat('#fff7b0', { emissive: '#ffd000', ei: 1.5 })); spark.position.set(0, 2.55, -0.75); car.add(spark);
    for (const sx of [-0.4, 0.4]) { const hl = new T.Mesh(W3.geo('a3carl', () => new T.SphereGeometry(0.11, 10, 8)), W3.mat('#fff6c8', { emissive: '#ffe680', ei: 1.2, flat: false })); hl.position.set(sx, 0.42, 0.88); car.add(hl); }
    car.scale.setScalar(0.85);
    p.obj.add(car);
    return { car, bodyM, spark };
  }
  MM.register({
    id: 'bumper-cars', name: 'Bumper Cars', emoji: '🚗', hue: 300, music: 'funky', three: true,
    tag: 'Ram them into the zap walls!',
    desc: 'Drive a bumper car in a rink with ELECTRIC walls that slowly close in. Every zap costs a heart. Ram the others into the walls!',
    controls: 'Steer · Action = TURBO',
    goal: 'Three zaps and you are out. Last car driving wins!',
    duration: 45, rankBy: 'survival',
    maps: [
      bcMap('Neon Rink', 'night', {
        wall: '#3ff0ff',
        decor(g, w) {
          w.ground('neon', 140, { tile: 2 });
          const T = g.T;
          for (let i = 0; i < 4; i++) { const b = g.props.bleachers(14, 3); b.position.set(-21 + i * 14, 0, -12); w.scene.add(b); }
          for (const sx of [-1, 1]) for (let i = 0; i < 4; i++) { const l = g.props.lamp({ color: i % 2 ? '#ff5ad8' : '#5af0ff' }); l.scale.setScalar(1.7); g.add(l, sx * 15, 0, -8 + i * 5); }
          const ball = new T.Mesh(new T.IcosahedronGeometry(1.6, 1), W3.mat('#d8dce8', { metal: 0.9, rough: 0.15 })); ball.position.set(0, 9, -12); w.scene.add(ball);
          w.onUpdate((dt) => { ball.rotation.y += dt * 1.2; });
          w.point('#ff5ad8', 1.5, 30, -8, 6, 0); w.point('#5af0ff', 1.5, 30, 8, 6, 0);
          w.scene.add(new T.AmbientLight('#9090d0', 0.45));
          w.onUpdate((dt) => { if (Math.random() < dt * 3) w.fx.burst(U.rand(-20, 20), U.rand(6, 12), U.rand(-20, -10), [U.choice(['#ff5ad8', '#5af0ff', '#fff27a'])], 12, { speed: 4, life: 0.8, size: 0.15, gravity: 2 }); });
        },
      }),
      bcMap('Carnival', 'sunset', {
        wall: '#ffb000',
        decor(g, w) {
          w.ground('checker', 140, { tile: 2.5 });
          const T = g.T;
          // ferris wheel
          const fw = new T.Group(); fw.position.set(-14, 11, -20); w.scene.add(fw);
          const rim = W3.mesh(new T.TorusGeometry(8, 0.25, 8, 48), W3.mat('#ffffff')); fw.add(rim);
          const spokes = new T.Group(); fw.add(spokes);
          for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; const sp = W3.mesh(W3.geo('a3fws', () => new T.BoxGeometry(0.12, 8, 0.12)), W3.mat('#ff4d6d')); sp.position.set(Math.cos(a) * 4, Math.sin(a) * 4, 0); sp.rotation.z = a - Math.PI / 2; spokes.add(sp); const cab = W3.mesh(W3.geo('a3fwc', () => new T.BoxGeometry(1, 0.9, 0.9)), W3.mat(['#3fa7ff', '#ffcf33', '#4ee07a', '#c77dff'][i % 4])); cab.userData.a = a; spokes.add(cab); }
          for (const sx of [-1, 1]) { const leg = W3.mesh(new T.BoxGeometry(0.4, 13, 0.4), W3.mat('#dddddd')); leg.position.set(-14 + sx * 3, 5, -20); leg.rotation.z = sx * 0.22; w.scene.add(leg); }
          w.onUpdate((dt, t) => { spokes.rotation.z = t * 0.3; spokes.children.forEach((c) => { if (c.userData.a !== undefined) { const a = c.userData.a + t * 0.3; c.position.set(Math.cos(c.userData.a) * 8, Math.sin(c.userData.a) * 8, 0); c.rotation.z = -t * 0.3; } }); });
          // tents
          for (const [x, z, c] of [[10, -16, '#ff4d6d'], [18, -12, '#3fa7ff'], [3, -19, '#4ee07a']]) {
            const base = W3.mesh(new T.CylinderGeometry(3, 3, 3, 12), W3.mat('#ffffff')); base.position.set(x, 1.5, z); w.scene.add(base);
            const roof = W3.mesh(new T.ConeGeometry(3.6, 3, 12), W3.mat(c)); roof.position.set(x, 4.5, z); w.scene.add(roof);
            const fl = g.props.flag(c); fl.position.set(x, 6, z); w.scene.add(fl);
          }
          for (let i = 0; i < 10; i++) g.add(g.props.balloon(), U.choice([-1, 1]) * U.rand(14, 18), 0, U.rand(-9, 6));
          const bt = g.props.bunting(30); bt.position.set(0, 5, -10); w.scene.add(bt);
          for (const sx of [-1, 1]) { const pl = g.props.pillar(5.2, '#ff4d6d'); g.add(pl, sx * 15, 0, -10); }
          const cr = g.props.crowd(20, 26); cr.position.set(0, 0, -10.5); w.scene.add(cr);
        },
      }),
      bcMap('Ice Rink', 'snow', {
        wall: '#4aa8ff', grip: 1.8,
        decor(g, w) {
          w.ground('snow', 140, { tile: 4 }).material.color.set('#e4eefa');
          const T = g.T;
          const ice = new T.Mesh(new T.PlaneGeometry(27, 17), new T.MeshStandardMaterial({ map: W3.surfaceTexture('ice', 4), color: '#bfe6ff', roughness: 0.1, metalness: 0.1 })); ice.rotation.x = -Math.PI / 2; ice.position.y = 0.01; ice.receiveShadow = true; w.scene.add(ice);
          for (const [x, z] of [[-16, -6], [16, -6], [-16, 4], [16, 4]]) g.add(snowman(g), x, 0, z);
          backdrop(w, () => g.props.pine({ snow: Math.random() < 0.7, scale: U.rand(1.6, 2.6) }), 36, 16, 32);
          for (let i = 0; i < 3; i++) { const b = g.props.bleachers(12, 3); b.position.set(-13 + i * 13, 0, -12.5); w.scene.add(b); }
          drift(w, 30, '#ffffff');
        },
      }),
    ],
    init(g) {
      const s = g.state, T = g.T;
      g.spawnCircle(0, 0, 4.5);
      for (const p of g.players) {
        p.lives = 3; p.inv = 0; p.head = Math.atan2(-p.x, -p.z); p.face = p.head; p.turboCd = 0.5;
        p.car = makeCar(g, p);
      }
      s.X = 12.4; s.Z = 7.6;
      s.wallM = new T.MeshStandardMaterial({ color: s.cfg.wall, emissive: s.cfg.wall, emissiveIntensity: 0.8, roughness: 0.4 });
      s.glowM = new T.MeshBasicMaterial({ color: s.cfg.wall, transparent: true, opacity: 0.25, depthWrite: false });
      s.walls = [0, 1, 2, 3].map(() => {
        const grp = new T.Group();
        const bar = new T.Mesh(W3.geo('a3wbar', () => new T.BoxGeometry(1, 0.35, 0.22)), s.wallM); bar.position.y = 0.55; grp.add(bar);
        const glow = new T.Mesh(W3.geo('a3wglow', () => new T.BoxGeometry(1, 0.9, 0.6)), s.glowM); glow.position.y = 0.55; grp.add(glow);
        const low = new T.Mesh(W3.geo('a3wlow', () => new T.BoxGeometry(1, 0.2, 0.3)), W3.mat('#30344a')); low.position.y = 0.1; grp.add(low);
        g.scene.add(grp); return grp;
      });
      s.posts = [0, 1, 2, 3].map(() => { const pp = g.props.pillar(1.3, '#30344a'); g.scene.add(pp); return pp; });
    },
    update(g, dt) {
      const s = g.state;
      const k = U.clamp((g.t - 10) / 26, 0, 1);
      s.X = U.lerp(12.4, 7.2, k); s.Z = U.lerp(7.6, 4.6, k);
      const ws = s.walls;
      ws[0].position.set(0, 0, -s.Z - 0.15); ws[0].scale.set(s.X * 2 + 0.3, 1, 1); ws[0].rotation.y = 0;
      ws[1].position.set(0, 0, s.Z + 0.15); ws[1].scale.set(s.X * 2 + 0.3, 1, 1); ws[1].rotation.y = 0;
      ws[2].position.set(-s.X - 0.15, 0, 0); ws[2].scale.set(s.Z * 2 + 0.3, 1, 1); ws[2].rotation.y = Math.PI / 2;
      ws[3].position.set(s.X + 0.15, 0, 0); ws[3].scale.set(s.Z * 2 + 0.3, 1, 1); ws[3].rotation.y = Math.PI / 2;
      s.posts.forEach((pp, i) => pp.position.set((i % 2 ? 1 : -1) * (s.X + 0.15), 0, (i < 2 ? -1 : 1) * (s.Z + 0.15)));
      s.flash = Math.max(0, (s.flash || 0) - dt * 3);
      s.wallM.emissiveIntensity = 0.6 + 0.3 * Math.sin(g.t * 12) + s.flash;
      s.glowM.opacity = 0.18 + 0.1 * Math.sin(g.t * 9) + s.flash * 0.3;
      if (Math.random() < dt * 12) { const side = U.randi(0, 3); const x = side < 2 ? U.rand(-s.X, s.X) : (side === 2 ? -s.X : s.X), z = side < 2 ? (side ? s.Z : -s.Z) : U.rand(-s.Z, s.Z); g.burst(x, 0.6, z, ['#ffffff', s.cfg.wall], 3, { speed: 3, life: 0.3, size: 0.08, gravity: 6 }); }
      if (k > 0 && k < 1 && Math.floor(g.t * 2) !== Math.floor((g.t - dt) * 2) && Math.random() < 0.2) g.sfx('tick');
      for (const p of g.players) {
        if (p.out) continue;
        g.tickTimers(p, dt);
        p.inv -= dt; p.turboCd -= dt;
        const ix = p.in.x, iz = p.in.y, m = Math.min(1, Math.hypot(ix, iz));
        const fx = Math.sin(p.head), fz = Math.cos(p.head);
        let thr = 0;
        if (p.stun <= 0 && m > 0.2) {
          const dh = wrapA(Math.atan2(ix, iz) - p.head);
          p.head += U.clamp(dh, -4.2 * dt, 4.2 * dt);
          thr = m * (Math.cos(dh) > -0.3 ? 1 : 0.4);
        }
        p.vx += fx * thr * 15 * dt; p.vz += fz * thr * 15 * dt;
        if (p.in.ap && p.turboCd <= 0 && p.stun <= 0) {
          p.vx += fx * 9; p.vz += fz * 9; p.turboCd = 1.6; p.dashT = 0.35; g.sfx('whoosh');
          g.burst(p.x - fx * 1, 0.4, p.z - fz * 1, ['#ffb000', '#ff5a00', '#ffffff'], 14, { speed: 4, life: 0.4, size: 0.14, gravity: -1 });
        }
        // grip: kill sideways sliding (low grip on ice = drifting)
        const lx = fz, lz = -fx;
        const vl = p.vx * lx + p.vz * lz;
        const kl = vl * (1 - Math.exp(-s.grip * dt));
        p.vx -= lx * kl; p.vz -= lz * kl;
        const drag = Math.exp(-(thr > 0 ? 0.9 : 1.6) * dt); p.vx *= drag; p.vz *= drag;
        const sp = Math.hypot(p.vx, p.vz), max = p.dashT > 0 ? 16 : 9.5;
        if (sp > max) { const f = Math.max(max / sp, Math.exp(-4 * dt)); p.vx *= f; p.vz *= f; }
        p.x += p.vx * dt; p.z += p.vz * dt;
        p.face = p.head;
        g.physics(p, dt);
        // electric walls
        const r = 0.8;
        // a soft touch just bounces you off; slamming in (or being rammed in) zaps
        let zap = false, imp = 0;
        if (p.x < -s.X + r) { p.x = -s.X + r; imp = Math.max(imp, -p.vx); p.vx = Math.max(Math.abs(p.vx) * 0.7, 4); zap = true; }
        if (p.x > s.X - r) { p.x = s.X - r; imp = Math.max(imp, p.vx); p.vx = -Math.max(Math.abs(p.vx) * 0.7, 4); zap = true; }
        if (p.z < -s.Z + r) { p.z = -s.Z + r; imp = Math.max(imp, -p.vz); p.vz = Math.max(Math.abs(p.vz) * 0.7, 4); zap = true; }
        if (p.z > s.Z - r) { p.z = s.Z - r; imp = Math.max(imp, p.vz); p.vz = -Math.max(Math.abs(p.vz) * 0.7, 4); zap = true; }
        if (zap && imp < 3.5 && p.inv <= 0) { zap = false; if (Math.random() < dt * 20) g.burst(p.x, 0.6, p.z, ['#ffffff', s.cfg.wall], 2, { speed: 2, life: 0.2, size: 0.08 }); }
        if (zap) {
          g.burst(p.x, 0.7, p.z, ['#ffffff', s.cfg.wall, '#fff27a'], 18, { speed: 6, life: 0.4, size: 0.12, gravity: 4 });
          if (p.inv <= 0) {
            p.lives--; p.inv = 1.8; p.stun = 0.45; s.flash = 1;
            g.sfx('zap'); g.shake(8);
            if (p.lives <= 0) { g.pop(p.x, 2.4, p.z, 'KAPUT!', '#ff8fa3', 36); g.eliminate(p); }
            else g.pop(p.x, 2.4, p.z, 'ZAP!', '#fff27a', 32);
          }
        }
        const blink = p.inv > 0 && Math.sin(g.t * 40) > 0;
        p.car.bodyM.emissiveIntensity = blink ? 0.7 : 0;
        p.car.spark.scale.setScalar(0.7 + Math.random() * 0.6);
        p.mood = p.stun > 0 ? 'dizzy' : p.dashT > 0 ? 'angry' : sp > 7 ? 'grin' : 'happy';
        if (sp > 6 && Math.random() < dt * 10) g.burst(p.x - fx * 0.9, 0.15, p.z - fz * 0.9, s.grip < 3 ? '#ffffff' : '#bbbbbb', 1, { speed: 1, life: 0.4, size: 0.12, gravity: -1 });
        p.score = p.lives;
      }
      g.collide(0.8, 0.9, (a, b, rel) => { if (rel > 9) { g.pop((a.x + b.x) / 2, 2, (a.z + b.z) / 2, 'BONK!', '#ffffff', 26); } if (a.dashT > 0) b.stun = 0.3; if (b.dashT > 0) a.stun = 0.3; });
    },
    bot(g, p, dt) {
      const s = g.state;
      const look = U.lerp(0.25, 0.6, g.botSkill);
      const fx = p.x + p.vx * look, fz = p.z + p.vz * look;
      const mg = U.lerp(1.4, 2.4, g.botSkill);
      if (Math.abs(fx) > s.X - mg || Math.abs(fz) > s.Z - mg) return g.steer(p, 0, 0, 0.3);
      // pick the victim that is closest to a wall (and not too far from me)
      let tgt = null, best = 1e9;
      for (const q of g.players) {
        if (q === p || q.out) continue;
        const wallD = Math.min(s.X - Math.abs(q.x), s.Z - Math.abs(q.z));
        const v = wallD * 1.2 + g.dist(p, q) * 0.35 + (q.inv > 0 ? 4 : 0);
        if (v < best) { best = v; tgt = q; }
      }
      if (!tgt) return g.steer(p, 0, 0);
      // come at it from the middle side so the hit sends it into the wall
      const wx = s.X - Math.abs(tgt.x) < s.Z - Math.abs(tgt.z) ? Math.sign(tgt.x) : 0, wz = wx ? 0 : Math.sign(tgt.z);
      const lead = 0.35 * g.botSkill;
      const ax = tgt.x + tgt.vx * lead, az = tgt.z + tgt.vz * lead;
      const sx = ax - wx * 2.2, sz = az - wz * 2.2;
      const behind = ((p.x - ax) * -wx + (p.z - az) * -wz) > 0.6;
      const mv = behind || g.botSkill < 0.45 ? g.steer(p, ax, az, 0.4) : g.steer(p, sx, sz, 0.4);
      const dh = Math.abs(wrapA(Math.atan2(ax - p.x, az - p.z) - p.head));
      mv.a = g.dist(p, tgt) < 4.5 && dh < 0.4 && behind && g.chance(1 + 3 * g.botSkill, dt);
      return mv;
    },
    hudText(g, p) { return heartText(p.lives, 3); },
  });

  // ===================================================================== LASER JUMP
  // Laser beams sweep around the reactor, faster and faster. Jump right as one reaches you!
  function ljMap(name, sky, o) {
    return {
      name,
      build(g, w) {
        w.setSky(sky);
        const s = g.state;
        s.cfg = o; s.R = 10; s.r0 = 1.5; s.hitH = o.hitH || 0.5;
        if (o.gravity) g.gravity = o.gravity;
        o.decor(g, w);
        fixCam(w, 19, 15, 0.6);
      },
    };
  }
  function makeBeam(g, s) {
    const T = g.T, piv = new T.Group(), L = s.R + 0.7 - s.r0, cfg = s.cfg;
    if (cfg.log) {
      const log = W3.mesh(W3.geo('a3llog' + L, () => new T.CylinderGeometry(0.3, 0.3, L, 10)), W3.mat('#8b5a2b')); log.rotation.z = Math.PI / 2; log.position.set(s.r0 + L / 2, 0.32, 0); piv.add(log);
      for (let i = 0; i < 4; i++) { const rr = W3.mesh(W3.geo('a3llr', () => new T.TorusGeometry(0.31, 0.04, 5, 14)), W3.mat('#5a3a1a')); rr.rotation.y = Math.PI / 2; rr.position.set(s.r0 + 0.8 + i * (L - 1.4) / 3, 0.32, 0); piv.add(rr); }
      const tip = W3.mesh(W3.geo('a3lltip', () => new T.CircleGeometry(0.3, 10)), W3.mat('#d9a066')); tip.rotation.y = Math.PI / 2; tip.position.set(s.r0 + L + 0.001, 0.32, 0); piv.add(tip);
      piv.userData.mat = null;
    } else {
      const m = new T.MeshStandardMaterial({ color: cfg.beam, emissive: cfg.beam, emissiveIntensity: 1.2 });
      const core = new T.Mesh(W3.geo('a3lcore' + L, () => new T.BoxGeometry(L, 0.16, 0.16)), m); core.position.set(s.r0 + L / 2, 0.35, 0); piv.add(core);
      const gm = new T.MeshBasicMaterial({ color: cfg.beam, transparent: true, opacity: 0.3, depthWrite: false });
      const glow = new T.Mesh(W3.geo('a3lglow' + L, () => new T.BoxGeometry(L, 0.42, 0.42)), gm); glow.position.copy(core.position); piv.add(glow);
      const em = new T.Mesh(W3.geo('a3lem', () => new T.SphereGeometry(0.28, 12, 10)), m); em.position.set(s.r0 + L, 0.35, 0); piv.add(em);
      const shadow = disc(g, 1, cfg.beam, 0.25, 0.04); g.remove(shadow); shadow.scale.set(L / 2, 0.35, 1); shadow.position.set(s.r0 + L / 2, 0.04, 0); piv.add(shadow);
      piv.userData.mat = m; piv.userData.gm = gm;
    }
    g.scene.add(piv);
    return piv;
  }
  MM.register({
    id: 'laser-jump', name: 'Laser Jump', emoji: '⚡', hue: 330, music: 'race', three: true,
    tag: 'Jump the sweeping lasers!',
    desc: 'Beams sweep around the arena, faster and faster. Run anywhere, and JUMP right as one reaches you. Watch out when they REVERSE!',
    controls: 'Move · Action = JUMP',
    goal: 'Three zaps and you are out. Last one standing wins!',
    duration: 45, rankBy: 'survival',
    maps: [
      ljMap('Reactor Core', 'night', {
        beam: '#ff2a5a', second: 16, w0: 1.1,
        decor(g, w) {
          const T = g.T;
          const isl = w.island('neon', 10.3, 2.5, '#2a2050');
          const edge = ring(g, 10.3, '#ff5ad8', 0.9, 0.025);
          const core = new T.Mesh(new T.CylinderGeometry(1.4, 1.5, 1.6, 24), W3.mat('#3a3f5a', { metal: 0.6, rough: 0.3 })); core.position.y = 0.8; w.scene.add(core);
          const glass = new T.Mesh(new T.CylinderGeometry(0.9, 0.9, 2.6, 20), new T.MeshStandardMaterial({ color: '#7af0ff', emissive: '#2ad0ff', emissiveIntensity: 1, transparent: true, opacity: 0.85 })); glass.position.y = 2.2; w.scene.add(glass);
          const rr = []; for (let i = 0; i < 2; i++) { const r = new T.Mesh(new T.TorusGeometry(1.3, 0.08, 6, 28), W3.mat('#ff5ad8', { emissive: '#ff2ad0', ei: 1 })); r.position.y = 1.8 + i * 1; r.rotation.x = Math.PI / 2; w.scene.add(r); rr.push(r); }
          w.onUpdate((dt, t) => { rr[0].rotation.y = t * 2; rr[1].rotation.x = Math.PI / 2 + Math.sin(t * 2) * 0.3; rr.forEach((r, i) => { r.position.y = 2.2 + Math.sin(t * 3 + i * 3) * 0.7; }); });
          circleRing(g, (i) => { const pl = g.props.pillar(2.5, '#3a3f5a'); const l = new T.Mesh(W3.geo('a3pl', () => new T.SphereGeometry(0.3, 10, 8)), W3.mat(i % 2 ? '#ff5ad8' : '#5af0ff', { emissive: i % 2 ? '#ff2ad0' : '#2ad0ff', ei: 1.2 })); l.position.y = 2.95; pl.add(l); return pl; }, 11.4, 10, 0, true);
          w.point('#5af0ff', 1.6, 26, 0, 4, 0);
          w.scene.add(new T.AmbientLight('#8080c0', 0.4));
        },
      }),
      ljMap('Jungle Temple', 'day', {
        log: true, hitH: 0.62, second: 0, w0: 0.85, jumpV: 10.5,
        decor(g, w) {
          const T = g.T;
          w.ground('grass', 200, { tile: 4, y: -0.6 });
          w.island('stone', 10.3, 1.2, '#7a7a68');
          const totem = new T.Group();
          const tb = W3.mesh(new T.CylinderGeometry(1.3, 1.5, 3, 8), W3.mat('#8a8a74')); tb.position.y = 1.5; totem.add(tb);
          for (const sx of [-0.45, 0.45]) { const e = W3.mesh(new T.BoxGeometry(0.4, 0.4, 0.2), W3.mat('#4ee07a', { emissive: '#1a8a3a', ei: 0.8 })); e.position.set(sx, 2.2, 1.35); totem.add(e); }
          const mouth = W3.mesh(new T.BoxGeometry(1, 0.25, 0.2), W3.mat('#3a3a30')); mouth.position.set(0, 1.4, 1.38); totem.add(mouth);
          const top = W3.mesh(new T.ConeGeometry(1.6, 1, 8), W3.mat('#6f9a4a')); top.position.y = 3.5; totem.add(top);
          w.scene.add(totem);
          circleRing(g, () => { const pl = g.props.pillar(U.rand(2.5, 4), '#a8a68e'); return pl; }, 11.6, 12, 0, true);
          backdrop(w, () => g.props.palm({ scale: U.rand(1.5, 2.3) }), 20, 15, 28);
          backdrop(w, () => g.props.tree({ scale: U.rand(1.8, 2.6), color: U.choice(['#2f8f3e', '#3fa34d']) }), 20, 16, 30);
          for (let i = 0; i < 8; i++) { const a = U.rand(0, TAU); const f = g.props.flowers(8, 1); g.add(f, Math.cos(a) * 13, -0.55, Math.sin(a) * 13); }
        },
      }),
      ljMap('Moon Base', 'space', {
        beam: '#4ab0ff', second: 22, w0: 1.0, gravity: 14, jumpV: 8, rings: true,
        decor(g, w) {
          const T = g.T;
          const isl = w.island('metal', 10.3, 2.5, '#4a5060'); isl.material[1].color.set('#c8d0e0');
          const edge = ring(g, 10.3, '#4ab0ff', 0.9, 0.025);
          const dome = mound(g, 1.5, '#d8e0f0', 1.4); w.scene.add(dome);
          const ant = W3.mesh(new T.CylinderGeometry(0.05, 0.05, 2, 6), W3.mat('#cccccc')); ant.position.y = 2.2; w.scene.add(ant);
          const blink = new T.Mesh(new T.SphereGeometry(0.15, 8, 6), W3.mat('#ff4d6d', { emissive: '#ff2a2a', ei: 1.5 })); blink.position.y = 3.25; w.scene.add(blink);
          w.onUpdate((dt, t) => { blink.visible = Math.sin(t * 5) > 0; });
          backdrop(w, () => g.props.rock({ color: '#8a85a8', scale: U.rand(1.5, 3.5) }), 16, 13, 22);
          const planet = new T.Mesh(new T.SphereGeometry(16, 32, 24), W3.mat('#4cc9f0', { flat: false, emissive: '#1a4a7a', ei: 0.4 })); planet.position.set(30, 10, -90); w.scene.add(planet);
          const land = new T.Mesh(new T.SphereGeometry(16.2, 16, 12), W3.mat('#4ee07a', { emissive: '#1a5a2a', ei: 0.3 })); land.scale.set(0.5, 0.6, 0.5); land.position.set(24, 14, -78); w.scene.add(land);
          for (const [x, z] of [[-14, -6], [14, -6]]) { const dish = new T.Mesh(new T.SphereGeometry(1.6, 16, 8, 0, TAU, 0, Math.PI / 2), W3.mat('#e0e4ee', { flat: false })); dish.rotation.x = 2.3; dish.position.set(x, 2.5, z); w.scene.add(dish); const leg = g.props.pillar(2, '#9aa0b0'); g.add(leg, x, 0, z); }
          w.scene.add(new T.AmbientLight('#b0b8ff', 0.35));
        },
      }),
    ],
    init(g) {
      const s = g.state;
      g.spawnCircle(0, 0, 5.5);
      s.beams = [{ a: -Math.PI / 2 + 0.3, obj: makeBeam(g, s) }];
      if (s.cfg.log) s.beams.push({ a: Math.PI / 2 + 0.3, obj: makeBeam(g, s) });
      s.dir = 1; s.flipT = U.rand(11, 14); s.warn = 0; s.rings = []; s.ringT = 6;
      s.ringPool = pool(() => { const T = g.T; const m = new T.Mesh(W3.geo('a3shock', () => new T.TorusGeometry(1, 0.09, 6, 64)), W3.mat('#7ad0ff', { emissive: '#2a9aff', ei: 1.2 })); m.rotation.x = Math.PI / 2; g.scene.add(m); return m; });
      for (const p of g.players) { p.lives = 3; p.inv = 0; p.plan = null; p.home = null; }
    },
    update(g, dt) {
      const s = g.state, cfg = s.cfg;
      if (cfg.second && g.t >= cfg.second && s.beams.length < 2) {
        s.beams.push({ a: s.beams[0].a + Math.PI, obj: makeBeam(g, s) });
        g.sfx('zap'); g.pop(0, 3, 0, 'DOUBLE TROUBLE!', '#ff8fa3', 34);
      }
      // reverse every so often, with a warning
      s.flipT -= dt;
      if (s.flipT < 1.1 && s.warn === 0) { s.warn = 1; g.sfx('ding'); g.pop(0, 3.4, 0, 'REVERSE!', '#fff27a', 38); }
      if (s.flipT <= 0) { s.dir *= -1; s.flipT = U.rand(8, 12); s.warn = 0; g.shake(4); }
      const om = (cfg.w0 + g.t * 0.034) * s.dir;
      s.om = om;
      for (const b of s.beams) {
        b.a = wrapA(b.a + om * dt);
        b.obj.rotation.y = -b.a;
        if (b.obj.userData.mat) {
          const flash = s.warn && Math.sin(g.t * 30) > 0;
          b.obj.userData.mat.emissive.set(flash ? '#fff27a' : cfg.beam);
          b.obj.userData.gm.opacity = 0.22 + 0.12 * Math.sin(g.t * 20);
        }
        const tx = Math.cos(b.a) * (s.R + 0.7), tz = Math.sin(b.a) * (s.R + 0.7);
        if (Math.random() < dt * 30) g.burst(tx, 0.35, tz, cfg.log ? ['#c8a070', '#8b5a2b'] : [cfg.beam, '#ffffff'], 1, { speed: 2, life: 0.35, size: 0.1, gravity: 3 });
      }
      // shockwave rings (Moon Base)
      if (cfg.rings) {
        s.ringT -= dt;
        if (s.ringT <= 0) { s.ringT = U.rand(4, 5.5) - Math.min(1.5, g.t * 0.03); s.rings.push({ r: s.r0 + 0.2, m: s.ringPool.get() }); g.sfx('whoosh'); }
        for (let i = s.rings.length - 1; i >= 0; i--) {
          const rg = s.rings[i]; rg.r += dt * 4.2;
          rg.m.scale.setScalar(rg.r); rg.m.position.y = 0.3;
          if (rg.r > s.R + 0.8) { s.ringPool.put(rg.m); s.rings.splice(i, 1); }
        }
      }
      for (const p of g.players) {
        if (p.out) continue;
        g.tickTimers(p, dt);
        p.inv -= dt;
        if (p.in.ap && p.grounded && p.stun <= 0) g.jump(p, cfg.jumpV || 10);
        g.move(p, dt, { speed: 6.2, accel: 14 });
        const ev = g.physics(p, dt);
        if (ev === 'land') g.burst(p.x, 0.1, p.z, ['#ffffff', p.color.light], 6, { speed: 2.5, life: 0.35, size: 0.1 });
        g.bound(p, { r: s.R - 0.45 }, 0.2);
        g.solid(p, [{ x: 0, z: 0, r: s.r0 }]);
        const rp = Math.hypot(p.x, p.z), th = Math.atan2(p.z, p.x);
        let hit = null;
        if (p.inv <= 0 && (p.y || 0) < s.hitH) {
          for (const b of s.beams) if (Math.abs(wrapA(th - b.a)) * rp < 0.5) hit = b;
          for (const rg of s.rings) if (Math.abs(rp - rg.r) < 0.42 && (p.y || 0) < 0.42) hit = rg;
        }
        if (hit) {
          p.lives--; p.inv = 1.4; p.stun = 0.35;
          if (hit.a !== undefined) { const sgn = Math.sign(om) || 1; g.knock(p, -Math.sin(th) * sgn, Math.cos(th) * sgn, 7); }
          else g.knock(p, p.x, p.z, 6);
          g.burst(p.x, 0.6, p.z, cfg.log ? ['#c8a070', '#ffffff', '#ffe27a'] : ['#ffffff', cfg.beam, '#fff27a'], 24, { speed: 6, life: 0.5, size: 0.12, gravity: 4 });
          g.sfx(cfg.log ? 'hit' : 'zap'); g.shake(7);
          if (p.lives <= 0) { g.pop(p.x, 2.4, p.z, cfg.log ? 'BONKED!' : 'ZAPPED!', '#ff8fa3', 34); g.eliminate(p); }
          else g.pop(p.x, 2.4, p.z, cfg.log ? 'OUCH!' : 'ZAP!', '#fff27a', 30);
        }
        p.hidden = p.inv > 0 && Math.sin(g.t * 36) > 0.3;
        p.mood = p.stun > 0 ? 'dizzy' : !p.grounded ? 'grin' : 'happy';
        p.score = p.lives;
      }
      g.collide(0.5, 0.4);
    },
    bot(g, p, dt) {
      const s = g.state, cfg = s.cfg;
      const v = cfg.jumpV || 10, G = g.gravity, h = s.hitH + 0.05;
      const disc2 = Math.max(0, v * v - 2 * G * h), tUp = (v - Math.sqrt(disc2)) / G, tDown = (v + Math.sqrt(disc2)) / G;
      const rp = Math.max(0.5, Math.hypot(p.x, p.z)), th = Math.atan2(p.z, p.x);
      // earliest hazard reaching me
      let tHit = 1e9, dwell = 0;
      const wabs = Math.abs(s.om || 1), half = 0.55 / rp;
      for (const b of s.beams) {
        const gap = s.om >= 0 ? th - b.a : b.a - th;
        const ang = ((gap - half) % TAU + TAU) % TAU;
        const t = ang / wabs;
        if (t < tHit) { tHit = t; dwell = 2 * half / wabs; }
      }
      for (const rg of s.rings) { if (rg.r < rp) { const t = (rp - rg.r - 0.42) / 4.2; if (t >= -0.05 && t < tHit) { tHit = Math.max(0, t); dwell = 0.84 / 4.2; } } }
      // plan the jump for each new approach (with skill-based timing error)
      if (!p.plan || tHit > p.plan.seen + 0.3) {
        const ideal = Math.max(tUp, (tUp + tDown - dwell) / 2);
        let err = U.rand(-1, 1) * (1 - g.botSkill) * 0.22;
        if (Math.random() < (1 - g.botSkill) * 0.32) err += U.choice([-1, 1]) * U.rand(0.18, 0.3);
        p.plan = { lead: Math.max(0.01, ideal + err) };
      }
      p.plan.seen = tHit;
      const jump = p.grounded && tHit <= p.plan.lead;
      // wander gently around the middle ring, stand still when a hazard is close
      if (!p.home || g.chance(0.35, dt)) { const a = U.rand(0, TAU), r = U.rand(3.5, 7.5); p.home = { x: Math.cos(a) * r, z: Math.sin(a) * r }; }
      let mv = tHit < 0.9 ? { x: 0, y: 0 } : g.steer(p, p.home.x, p.home.z, 0.4);
      if (tHit >= 0.9) { mv.x *= 0.6; mv.y *= 0.6; }
      return Object.assign(mv, { a: jump });
    },
    hudText(g, p) { return heartText(p.lives, 3); },
  });
})();
