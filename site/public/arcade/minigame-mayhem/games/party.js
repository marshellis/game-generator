/* Minigame Mayhem — party minigames. */
'use strict';
(function () {
  const { U, W, H } = MM;
  const TAU = U.TAU;
  const PI = Math.PI;

  // ------------------------------------------------------------ shared helpers
  // steer from an arbitrary point (cursor, reticle) with the same skill wobble as g.steer
  function steerFrom(g, p, x, y, tx, ty, wob = 1) {
    const n = U.norm(tx - x, ty - y);
    const noise = (1 - g.botSkill) * 0.9 * wob;
    const a = Math.atan2(n.y, n.x) + Math.sin(g.t * 2.1 + p.i * 7.3) * noise;
    const d = U.dist(x, y, tx, ty);
    const m = d < 5 ? 0 : Math.min(1, d / 40);
    return { x: Math.cos(a) * m, y: Math.sin(a) * m };
  }
  // momentum walking inside a box
  function walk(g, p, dt, o = {}) {
    const acc = o.acc || 1800, drag = o.drag || 5.5, B = o.box || g.arena, pad = o.pad || 30;
    const m = p.stun > 0 ? 0 : (o.mult || 1);
    p.vx += p.in.x * acc * m * dt; p.vy += p.in.y * acc * m * dt;
    const d = Math.exp(-drag * dt); p.vx *= d; p.vy *= d;
    p.x = U.clamp(p.x + p.vx * dt, B.x + pad, B.x + B.w - pad);
    p.y = U.clamp(p.y + p.vy * dt, B.y + pad, B.y + B.h - pad);
    p.walk = (p.walk || 0) + Math.hypot(p.vx, p.vy) * dt * 0.05;
    p.squish = Math.max(0, (p.squish || 0) - dt * 2);
  }
  // soft circle separation between a list of movers
  function separate(list, r, bounce = 0.5) {
    for (let a = 0; a < list.length; a++) for (let b = a + 1; b < list.length; b++) {
      const p = list[a], q = list[b];
      const dx = q.x - p.x, dy = q.y - p.y, d = Math.hypot(dx, dy);
      if (d > 0 && d < r * 2) {
        const nx = dx / d, ny = dy / d, o = (r * 2 - d) / 2;
        p.x -= nx * o; p.y -= ny * o; q.x += nx * o; q.y += ny * o;
        const rel = (q.vx - p.vx) * nx + (q.vy - p.vy) * ny;
        if (rel < 0) { const j = -rel * bounce; p.vx -= nx * j; p.vy -= ny * j; q.vx += nx * j; q.vy += ny * j; }
      }
    }
  }
  // cached soft glow sprites (no per-frame gradients for many small lights)
  const glowCache = {};
  function glow(rgb, r) {
    const k = rgb + '|' + r;
    if (glowCache[k]) return glowCache[k];
    const cv = document.createElement('canvas'); cv.width = cv.height = r * 2;
    const x = cv.getContext('2d');
    const gr = x.createRadialGradient(r, r, 0, r, r, r);
    gr.addColorStop(0, `rgba(${rgb},1)`); gr.addColorStop(0.35, `rgba(${rgb},0.45)`); gr.addColorStop(1, `rgba(${rgb},0)`);
    x.fillStyle = gr; x.fillRect(0, 0, r * 2, r * 2);
    glowCache[k] = cv; return cv;
  }
  function drawGlow(c, rgb, r, x, y, a = 1) {
    if (a <= 0.01) return;
    const s = glow(rgb, r); const pa = c.globalAlpha;
    c.globalAlpha = pa * a; c.drawImage(s, x - r, y - r); c.globalAlpha = pa;
  }
  function pickW(list) {
    let tot = 0; for (const e of list) tot += e.w;
    let r = Math.random() * tot;
    for (const e of list) { r -= e.w; if (r <= 0) return e; }
    return list[list.length - 1];
  }
  function cloud(c, x, y, k, col = '#fff') {
    c.fillStyle = col; c.beginPath();
    c.arc(x, y, 30 * k, 0, TAU); c.arc(x + 32 * k, y - 12 * k, 36 * k, 0, TAU); c.arc(x + 66 * k, y, 28 * k, 0, TAU);
    c.rect(x, y - 4 * k, 66 * k, 30 * k); c.fill();
  }
  function wrapX(x, span) { return ((x % span) + span) % span; }
  function stunStars(g, c, p, y) {
    for (let i = 0; i < 3; i++) { const a = g.t * 6 + i * TAU / 3; g.text(c, '★', p.x + Math.cos(a) * 26, y + Math.sin(a) * 8, { size: 16, color: '#ffe27a', stroke: false }); }
  }

  // ===================================================================== CHOMP CHAMPS
  const CH = { CX: 640, CY: 420, SY: 0.64, R: 262, SEAT: 362, REACH: 390, LT: 0.42 };
  const FOODS = [
    { k: 'apple', v: 1, w: 22, r: 20, col: ['#ff4d4d', '#ffd1d1'] },
    { k: 'orange', v: 1, w: 16, r: 20, col: ['#ff9f1c', '#ffe0a8'] },
    { k: 'cherry', v: 1, w: 12, r: 17, col: ['#d00036', '#ff8fa3'] },
    { k: 'candy', v: 2, w: 16, r: 17, col: ['#ff6fb5', '#ffffff'] },
    { k: 'donut', v: 3, w: 9, r: 21, col: ['#ff8fc7', '#ffe27a'] },
    { k: 'cake', v: 5, w: 4, r: 24, col: ['#fff1b8', '#ff4d6d'] },
    { k: 'rotten', v: -3, w: 17, r: 20, col: ['#7d8a2e', '#3b4a12'] },
  ];
  function chompScreen(u, v) { return { x: CH.CX + u, y: CH.CY + v * CH.SY }; }
  function addFood(s, scatter) {
    const def = pickW(FOODS);
    const a = U.rand(0, TAU), sp = U.rand(90, 170);
    const r0 = scatter ? U.rand(0, 200) : 0, a0 = U.rand(0, TAU);
    s.food.push({ def, u: Math.cos(a0) * r0, v: Math.sin(a0) * r0, vu: Math.cos(a) * sp, vv: Math.sin(a) * sp, spin: U.rand(0, TAU), z: scatter ? 0 : 1, flies: U.rand(0, 6) });
  }
  function drawFood(c, x, y, f, t) {
    const d = f.def, r = d.r;
    c.save(); c.translate(x, y);
    if (d.k === 'cake' || d.k === 'donut') c.rotate(Math.sin(f.spin) * 0.25); else c.rotate(f.spin);
    if (d.k === 'apple' || d.k === 'orange' || d.k === 'rotten') {
      const gr = c.createRadialGradient(-r * 0.35, -r * 0.35, 2, 0, 0, r);
      gr.addColorStop(0, d.k === 'rotten' ? '#b5c25a' : d.col[1]); gr.addColorStop(1, d.k === 'rotten' ? '#4f5c16' : d.col[0]);
      c.fillStyle = gr; c.beginPath(); c.arc(0, 0, r, 0, TAU); c.fill();
      if (d.k === 'rotten') {
        c.fillStyle = '#2e2a10'; for (let i = 0; i < 4; i++) { c.beginPath(); c.arc(Math.cos(i * 1.9) * r * 0.5, Math.sin(i * 1.9) * r * 0.5, r * 0.16, 0, TAU); c.fill(); }
      }
      if (d.k === 'orange') { c.fillStyle = 'rgba(180,80,0,0.35)'; for (let i = 0; i < 6; i++) { c.beginPath(); c.arc(Math.cos(i) * r * 0.55, Math.sin(i * 2) * r * 0.5, 1.6, 0, TAU); c.fill(); } }
      c.strokeStyle = '#5a3a1a'; c.lineWidth = 3; c.beginPath(); c.moveTo(0, -r * 0.8); c.lineTo(2, -r * 1.2); c.stroke();
      c.fillStyle = d.k === 'rotten' ? '#5c4a1e' : '#3cb043'; c.beginPath(); c.ellipse(7, -r * 1.05, 7, 3.5, -0.5, 0, TAU); c.fill();
    } else if (d.k === 'cherry') {
      c.strokeStyle = '#2e7d32'; c.lineWidth = 2.5; c.beginPath(); c.moveTo(-8, 0); c.quadraticCurveTo(-2, -22, 4, -24); c.moveTo(8, 2); c.quadraticCurveTo(6, -18, 4, -24); c.stroke();
      for (const sx of [-8, 8]) { const gr = c.createRadialGradient(sx - 3, -2, 1, sx, 3, 11); gr.addColorStop(0, '#ff8fa3'); gr.addColorStop(1, '#a4002a'); c.fillStyle = gr; c.beginPath(); c.arc(sx, 4, 10, 0, TAU); c.fill(); }
    } else if (d.k === 'candy') {
      c.fillStyle = '#ff6fb5'; c.beginPath(); c.moveTo(-r * 0.8, 0); c.lineTo(-r * 1.5, -r * 0.6); c.lineTo(-r * 1.5, r * 0.6); c.closePath(); c.fill();
      c.beginPath(); c.moveTo(r * 0.8, 0); c.lineTo(r * 1.5, -r * 0.6); c.lineTo(r * 1.5, r * 0.6); c.closePath(); c.fill();
      c.fillStyle = '#fff'; c.beginPath(); c.arc(0, 0, r * 0.9, 0, TAU); c.fill();
      c.strokeStyle = '#ff2e88'; c.lineWidth = 4; c.beginPath(); c.arc(0, 0, r * 0.55, 0, PI * 1.4); c.stroke(); c.beginPath(); c.arc(0, 0, r * 0.2, PI, PI * 2.6); c.stroke();
    } else if (d.k === 'donut') {
      c.fillStyle = '#d4a056'; c.beginPath(); c.arc(0, 0, r, 0, TAU); c.fill();
      c.fillStyle = '#ff8fc7'; c.beginPath(); c.arc(0, -1, r * 0.85, 0, TAU); c.fill();
      const cols = ['#fff', '#4ee07a', '#3fa7ff', '#ffcf33'];
      for (let i = 0; i < 8; i++) { c.fillStyle = cols[i % 4]; c.save(); c.rotate(i * 0.8); c.fillRect(r * 0.55, -1.5, 6, 3); c.restore(); }
      c.fillStyle = '#5a3a1a'; c.beginPath(); c.arc(0, 0, r * 0.3, 0, TAU); c.fill();
    } else if (d.k === 'cake') {
      c.fillStyle = '#ff9ec7'; c.beginPath(); c.moveTo(-r * 0.8, 0); c.lineTo(r * 0.8, 0); c.lineTo(r * 0.6, r * 0.9); c.lineTo(-r * 0.6, r * 0.9); c.closePath(); c.fill();
      c.strokeStyle = '#e0559a'; c.lineWidth = 2; for (let i = -2; i <= 2; i++) { c.beginPath(); c.moveTo(i * r * 0.28, 2); c.lineTo(i * r * 0.22, r * 0.88); c.stroke(); }
      c.fillStyle = '#fff8e7'; c.beginPath(); c.arc(-r * 0.4, -r * 0.1, r * 0.42, 0, TAU); c.arc(r * 0.4, -r * 0.1, r * 0.42, 0, TAU); c.arc(0, -r * 0.45, r * 0.5, 0, TAU); c.fill();
      c.fillStyle = '#ff2e4d'; c.beginPath(); c.arc(0, -r * 0.95, r * 0.22, 0, TAU); c.fill();
    }
    c.restore();
    if (d.k === 'rotten') { // buzzing flies
      c.fillStyle = '#111';
      for (let i = 0; i < 2; i++) { const a = t * 7 + f.flies + i * PI; c.beginPath(); c.arc(x + Math.cos(a) * r * 1.3, y - r * 0.6 + Math.sin(a * 1.3) * r * 0.6, 2.2, 0, TAU); c.fill(); }
    }
    if (d.v >= 3) drawGlow(c, '255,240,170', 22, x + Math.cos(t * 3 + f.flies) * r * 0.7, y - r * 0.6, 0.5 + 0.5 * Math.sin(t * 6 + f.flies));
  }

  MM.register({
    id: 'chomp-champs', name: 'Chomp Champs', emoji: '😋', hue: 15,
    tag: 'Lunge and chomp the snacks!',
    desc: 'Snacks roll around the giant table. Move your target over a treat, then LUNGE and CHOMP it! Cake and donuts score big, rotten fruit makes you sick.',
    controls: 'Move = aim target · Action = LUNGE & CHOMP',
    goal: 'Most yummy points wins!',
    duration: 30, rankBy: 'score',
    init(g) {
      const s = g.state; s.food = []; s.spawn = 0; s.susan = 0; s.steam = [];
      const n = g.players.length;
      const seats = n === 2 ? [PI, 0] : n === 3 ? [PI * 0.82, PI * 0.18, -PI / 2] : [-0.75 * PI, -0.25 * PI, 0.25 * PI, 0.75 * PI];
      g.players.forEach((p, k) => {
        const a = seats[k];
        Object.assign(p, { seat: a, su: Math.cos(a) * CH.SEAT, sv: Math.sin(a) * CH.SEAT, lt: -1, cd: 0, mood: 'happy', moodT: 0, squish: 0, careless: 0, ext: 0 });
        p.tu = p.su * 0.45; p.tv = p.sv * 0.45; p.lu = 0; p.lv = 0;
      });
      for (let i = 0; i < 6 + n; i++) addFood(s, true);
    },
    update(g, dt) {
      const s = g.state, n = g.players.length;
      s.susan += dt * 0.8;
      s.spawn -= dt;
      if (s.spawn <= 0 && s.food.length < 6 + n * 1.5) { s.spawn = 0.35; addFood(s, false); }
      for (const f of s.food) {
        f.u += f.vu * dt; f.v += f.vv * dt; f.spin += dt * Math.hypot(f.vu, f.vv) / f.def.r * 0.6;
        if (f.z > 0) f.z = Math.max(0, f.z - dt * 2.2);
        const d = Math.hypot(f.u, f.v);
        if (d > CH.R - f.def.r) {
          const nx = f.u / d, ny = f.v / d, dot = f.vu * nx + f.vv * ny;
          if (dot > 0) { f.vu -= 2 * dot * nx; f.vv -= 2 * dot * ny; }
          f.u = nx * (CH.R - f.def.r); f.v = ny * (CH.R - f.def.r);
        }
      }
      for (const p of g.players) {
        p.cd -= dt; p.moodT -= dt; p.squish = Math.max(0, p.squish - dt * 2.5);
        if (p.moodT <= 0) p.mood = 'happy';
        // move the target reticle
        p.tu += p.in.x * 560 * dt; p.tv += p.in.y * 560 * dt;
        let d = Math.hypot(p.tu, p.tv);
        if (d > CH.R - 10) { p.tu *= (CH.R - 10) / d; p.tv *= (CH.R - 10) / d; }
        const ds = Math.hypot(p.tu - p.su, p.tv - p.sv);
        if (ds > CH.REACH) { p.tu = p.su + (p.tu - p.su) * CH.REACH / ds; p.tv = p.sv + (p.tv - p.sv) * CH.REACH / ds; }
        if (p.in.ap && p.lt < 0 && p.cd <= 0) {
          p.lt = 0; p.lu = p.tu; p.lv = p.tv; p.ate = false; g.sfx('whoosh');
        }
        if (p.lt >= 0) {
          p.lt += dt;
          const k = p.lt / CH.LT;
          p.ext = Math.sin(PI * Math.min(1, k));
          const hu = p.su + (p.lu - p.su) * p.ext, hv = p.sv + (p.lv - p.sv) * p.ext;
          if (k > 0.38 && k < 0.66) {
            for (let i = s.food.length - 1; i >= 0; i--) {
              const f = s.food[i];
              if (f.z > 0.3 || Math.hypot(f.u - hu, f.v - hv) > 48 + f.def.r * 0.5) continue;
              const sc = chompScreen(f.u, f.v);
              g.addScore(p, f.def.v, { x: sc.x, y: sc.y - 30 });
              if (f.def.v < 0) {
                g.sfx('bad'); g.shake(6); p.mood = 'sad'; p.moodT = 0.9;
                g.fx.burst(sc.x, sc.y, ['#7d8a2e', '#b5c25a', '#3b4a12'], 16, { speed: 220, life: 0.6, gravity: 300 });
                g.fx.text(sc.x, sc.y - 70, 'YUCK!', '#c5e063', 30);
              } else {
                g.sfx(f.def.v >= 3 ? 'win' : 'coin'); g.shake(f.def.v >= 3 ? 7 : 3);
                p.mood = 'grin'; p.moodT = 0.6;
                g.fx.burst(sc.x, sc.y, [f.def.col[0], f.def.col[1], '#fff'], 14 + f.def.v * 4, { speed: 260, life: 0.55, gravity: 200, shape: f.def.v >= 3 ? 'star' : 'circle' });
                if (f.def.v >= 3) g.fx.ring(sc.x, sc.y, '#ffe27a', 60);
              }
              p.squish = 0.35; p.ate = true;
              s.food.splice(i, 1);
            }
          }
          if (k >= 1) { p.lt = -1; p.ext = 0; p.cd = 0.22; if (!p.ate) { p.mood = 'sad'; p.moodT = 0.25; } }
        }
      }
    },
    bot(g, p, dt) {
      const s = g.state;
      if (g.chance(1, dt)) p.careless = Math.random() < (1 - g.botSkill) * 0.45 ? 1 : 0;
      let best = null, bv = -1e9;
      const look = U.lerp(0.15, 0.24, g.botSkill);
      for (const f of s.food) {
        if (f.z > 0.2 || (f.def.v < 0 && !p.careless)) continue;
        const pu = f.u + f.vu * look, pv = f.v + f.vv * look;
        const ds = Math.hypot(pu - p.su, pv - p.sv);
        if (ds > CH.REACH - 10) continue;
        const dr = Math.hypot(pu - p.tu, pv - p.tv);
        const sc = Math.abs(f.def.v) * 110 - dr * 0.7 - ds * 0.12;
        if (sc > bv) { bv = sc; best = { u: pu, v: pv }; }
      }
      if (!best) best = { u: p.su * 0.45, v: p.sv * 0.45 };
      const mv = steerFrom(g, p, p.tu, p.tv, best.u, best.v, 0.6);
      let a = false;
      if (p.lt < 0 && p.cd <= 0 && Math.hypot(best.u - p.tu, best.v - p.tv) < 26 + (1 - g.botSkill) * 30) {
        let bad = false;
        if (!p.careless) for (const f of s.food) if (f.def.v < 0 && Math.hypot(f.u + f.vu * look - best.u, f.v + f.vv * look - best.v) < 55) bad = true;
        a = !bad && g.chance(3 + 7 * g.botSkill, dt);
      }
      return { x: mv.x, y: mv.y, a };
    },
    draw(g, c) {
      const s = g.state;
      // restaurant wall + checker floor
      g.bg(c, '#5a1a1a', '#2a0b0b');
      c.fillStyle = 'rgba(255,200,150,0.06)';
      for (let x = -40; x < W + 40; x += 80) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x + 40, 60); c.lineTo(x, 120); c.lineTo(x - 40, 60); c.fill(); }
      const fy = 250;
      for (let row = 0; row < 8; row++) {
        const y0 = fy + row * row * 8 + row * 10, y1 = fy + (row + 1) * (row + 1) * 8 + (row + 1) * 10;
        for (let col = -10; col < 10; col++) {
          const sp0 = 40 + row * 18, sp1 = 40 + (row + 1) * 18;
          c.fillStyle = (row + col) % 2 ? '#e8dcc8' : '#3a2a2a';
          c.beginPath(); c.moveTo(W / 2 + col * sp0, y0); c.lineTo(W / 2 + (col + 1) * sp0, y0); c.lineTo(W / 2 + (col + 1) * sp1, y1); c.lineTo(W / 2 + col * sp1, y1); c.fill();
        }
      }
      // string lights
      for (let i = 0; i < 22; i++) {
        const x = 30 + i * 58, y = 110 + Math.sin(i * 0.55) * 18;
        const on = 0.5 + 0.5 * Math.sin(g.t * 3 + i * 1.7);
        drawGlow(c, ['255,120,120', '255,220,120', '140,220,255'][i % 3], 22, x, y, 0.4 + on * 0.5);
        c.fillStyle = '#fff6d0'; c.beginPath(); c.arc(x, y, 4, 0, TAU); c.fill();
      }
      // lamp light pool
      const lp = c.createRadialGradient(CH.CX, CH.CY - 40, 40, CH.CX, CH.CY, 470);
      lp.addColorStop(0, 'rgba(255,230,170,0.35)'); lp.addColorStop(1, 'rgba(255,200,120,0)');
      c.fillStyle = lp; c.fillRect(0, 0, W, H);
      // table: shadow, edge, cloth
      const rx = CH.R + 34, ry = (CH.R + 34) * CH.SY;
      c.fillStyle = 'rgba(0,0,0,0.4)'; c.beginPath(); c.ellipse(CH.CX, CH.CY + 46, rx + 20, ry + 14, 0, 0, TAU); c.fill();
      c.fillStyle = '#7a3e1d'; c.beginPath(); c.ellipse(CH.CX, CH.CY + 22, rx, ry, 0, 0, TAU); c.fill();
      const cl = c.createRadialGradient(CH.CX - 80, CH.CY - 60, 30, CH.CX, CH.CY, rx);
      cl.addColorStop(0, '#fff8ee'); cl.addColorStop(0.8, '#f3e2c8'); cl.addColorStop(1, '#d8bf9a');
      c.fillStyle = cl; c.beginPath(); c.ellipse(CH.CX, CH.CY, rx, ry, 0, 0, TAU); c.fill();
      // red checker ring on the cloth
      c.save(); c.translate(CH.CX, CH.CY); c.scale(1, CH.SY);
      for (let i = 0; i < 28; i++) {
        if (i % 2) continue;
        const a0 = i * TAU / 28, a1 = (i + 1) * TAU / 28;
        c.fillStyle = 'rgba(214,40,57,0.8)'; c.beginPath(); c.arc(0, 0, rx - 4, a0, a1); c.arc(0, 0, rx - 30, a1, a0, true); c.fill();
      }
      // lazy susan in the middle
      c.rotate(s.susan);
      c.fillStyle = '#c98b4f'; c.beginPath(); c.arc(0, 0, 62, 0, TAU); c.fill();
      c.strokeStyle = '#8a5a2e'; c.lineWidth = 4; c.stroke();
      for (let i = 0; i < 6; i++) { c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(i * TAU / 6) * 60, Math.sin(i * TAU / 6) * 60); c.stroke(); }
      c.restore();
      // reticles
      for (const p of g.players) {
        const r = chompScreen(p.tu, p.tv);
        c.strokeStyle = p.color.main; c.lineWidth = 4; c.globalAlpha = 0.85;
        c.beginPath(); c.ellipse(r.x, r.y, 30, 30 * CH.SY, 0, 0, TAU); c.stroke();
        const k = 10 + Math.sin(g.t * 8) * 3;
        c.beginPath(); c.moveTo(r.x - 30 - k, r.y); c.lineTo(r.x - 30 + 6, r.y); c.moveTo(r.x + 30 + k, r.y); c.lineTo(r.x + 30 - 6, r.y); c.stroke();
        c.globalAlpha = 1;
      }
      // food (spawning ones hop out of the lazy susan)
      const fs = s.food.slice().sort((a, b) => a.v - b.v);
      for (const f of fs) {
        const sc = chompScreen(f.u, f.v);
        const hop = f.z > 0 ? Math.sin(f.z * PI) * 90 : 0;
        c.fillStyle = 'rgba(80,40,20,0.25)'; c.beginPath(); c.ellipse(sc.x, sc.y + f.def.r * 0.7, f.def.r, f.def.r * 0.35, 0, 0, TAU); c.fill();
        drawFood(c, sc.x, sc.y - hop - 4, f, g.t);
      }
      // creatures (sorted by screen y)
      const ps = g.players.slice().sort((a, b) => (a.sv + (a.lv - a.sv) * a.ext) - (b.sv + (b.lv - b.sv) * b.ext));
      for (const p of ps) {
        const seat = chompScreen(p.su, p.sv);
        const hu = p.su + (p.lu - p.su) * p.ext, hv = p.sv + (p.lv - p.sv) * p.ext;
        const h = chompScreen(hu, hv);
        const R = 44;
        if (p.ext > 0.02) {
          c.strokeStyle = p.color.dark; c.lineWidth = 40; c.lineCap = 'round';
          c.beginPath(); c.moveTo(seat.x, seat.y); c.lineTo(h.x, h.y); c.stroke();
          c.strokeStyle = p.color.main; c.lineWidth = 30; c.beginPath(); c.moveTo(seat.x, seat.y); c.lineTo(h.x, h.y); c.stroke();
        }
        const look = U.norm(p.tu - hu, (p.tv - hv) * CH.SY);
        const opening = p.lt >= 0 && p.lt / CH.LT < 0.5;
        g.blob(c, p, h.x, h.y - 6, R, { look, mood: opening ? 'wow' : p.mood, squash: p.squish * Math.sin(g.t * 35) * 0.5 - p.ext * 0.1, feet: p.ext < 0.1, crown: p.score > 0 && p.score === Math.max(...g.players.map((q) => q.score)) });
        if (opening) { // giant chomper
          const k = Math.min(1, p.lt / CH.LT * 4);
          c.fillStyle = '#5a0b1f'; c.beginPath(); c.ellipse(h.x, h.y + R * 0.22, R * 0.55 * k, R * 0.42 * k, 0, 0, TAU); c.fill();
          c.fillStyle = '#ff6f91'; c.beginPath(); c.ellipse(h.x, h.y + R * 0.42, R * 0.3 * k, R * 0.14 * k, 0, 0, TAU); c.fill();
          c.fillStyle = '#fff';
          for (let i = -2; i <= 2; i++) { c.beginPath(); c.moveTo(h.x + i * R * 0.18 - 5 * k, h.y + R * 0.22 - R * 0.36 * k); c.lineTo(h.x + i * R * 0.18 + 5 * k, h.y + R * 0.22 - R * 0.36 * k); c.lineTo(h.x + i * R * 0.18, h.y + R * 0.22 - R * 0.2 * k); c.fill(); }
        }
        // bib
        if (p.ext < 0.1) {
          c.fillStyle = '#fff'; c.beginPath(); c.moveTo(h.x - 22, h.y + 26); c.lineTo(h.x + 22, h.y + 26); c.lineTo(h.x, h.y + 50); c.closePath(); c.fill();
          c.fillStyle = p.color.main; c.beginPath(); c.arc(h.x, h.y + 34, 4, 0, TAU); c.fill();
        }
      }
      g.vignette(c, 0.4);
    },
  });

  // ===================================================================== PIZZA CATCH
  const PZ = { PLATE: 588, BODY: 642 };
  const TOPPINGS = [
    { k: 'pepperoni', v: 1, w: 26 }, { k: 'mushroom', v: 1, w: 18 }, { k: 'olive', v: 1, w: 14 }, { k: 'pepper', v: 1, w: 12 },
    { k: 'cheese', v: 2, w: 11 }, { k: 'slice', v: 5, w: 4 }, { k: 'anchovy', v: -1, w: 10 }, { k: 'bomb', v: -3, w: 11 },
  ];
  function drawTopping(c, k, x, y, rot, sz = 1, t = 0) {
    c.save(); c.translate(x, y); c.rotate(rot); c.scale(sz, sz);
    if (k === 'pepperoni') {
      c.fillStyle = '#c62828'; c.beginPath(); c.arc(0, 0, 17, 0, TAU); c.fill();
      c.fillStyle = '#e57373'; c.beginPath(); c.arc(-4, -5, 7, 0, TAU); c.fill();
      c.fillStyle = '#8e0000'; for (let i = 0; i < 5; i++) { c.beginPath(); c.arc(Math.cos(i * 1.3) * 9, Math.sin(i * 1.3) * 9, 2.4, 0, TAU); c.fill(); }
    } else if (k === 'mushroom') {
      c.fillStyle = '#efe0c8'; c.fillRect(-5, -2, 10, 14);
      c.fillStyle = '#b08968'; c.beginPath(); c.arc(0, 0, 16, PI, 0); c.closePath(); c.fill();
      c.fillStyle = '#e6ccb2'; c.beginPath(); c.arc(-5, -8, 3, 0, TAU); c.arc(6, -6, 2.5, 0, TAU); c.fill();
    } else if (k === 'olive') {
      c.strokeStyle = '#1b1b1b'; c.lineWidth = 8; c.beginPath(); c.arc(0, 0, 10, 0, TAU); c.stroke();
      c.strokeStyle = '#555'; c.lineWidth = 2; c.beginPath(); c.arc(-1, -1, 12, PI * 1.1, PI * 1.6); c.stroke();
    } else if (k === 'pepper') {
      c.strokeStyle = '#2e9e3a'; c.lineWidth = 7; c.lineCap = 'round'; c.beginPath(); c.arc(0, 0, 12, 0.3, PI * 1.6); c.stroke();
      c.strokeStyle = '#7ee08a'; c.lineWidth = 2; c.beginPath(); c.arc(0, 0, 12, 0.6, PI * 1.2); c.stroke();
    } else if (k === 'cheese') {
      c.fillStyle = '#ffd23f'; c.beginPath(); c.moveTo(-18, 12); c.lineTo(18, 12); c.lineTo(10, -14); c.closePath(); c.fill();
      c.fillStyle = '#e0a800'; c.beginPath(); c.arc(-4, 4, 4, 0, TAU); c.arc(8, 6, 3, 0, TAU); c.arc(6, -4, 2.5, 0, TAU); c.fill();
    } else if (k === 'slice') {
      c.fillStyle = '#e9a23b'; c.beginPath(); c.moveTo(-22, -18); c.quadraticCurveTo(0, -28, 22, -18); c.lineTo(0, 24); c.closePath(); c.fill();
      c.fillStyle = '#ffd23f'; c.beginPath(); c.moveTo(-17, -13); c.lineTo(17, -13); c.lineTo(0, 18); c.closePath(); c.fill();
      c.fillStyle = '#c62828'; c.beginPath(); c.arc(-5, -6, 4, 0, TAU); c.arc(5, -3, 4, 0, TAU); c.arc(0, 6, 3.5, 0, TAU); c.fill();
    } else if (k === 'anchovy') {
      c.fillStyle = '#8d99ae'; c.beginPath(); c.ellipse(0, 0, 20, 7, 0, 0, TAU); c.fill();
      c.beginPath(); c.moveTo(16, 0); c.lineTo(28, -8); c.lineTo(28, 8); c.closePath(); c.fill();
      c.fillStyle = '#c0c9d6'; c.fillRect(-14, -1, 24, 2);
      c.strokeStyle = '#2b2d42'; c.lineWidth = 2; c.beginPath(); c.moveTo(-15, -4); c.lineTo(-11, 0); c.moveTo(-11, -4); c.lineTo(-15, 0); c.stroke();
    } else if (k === 'bomb') {
      const gr = c.createRadialGradient(-6, -6, 2, 0, 0, 19); gr.addColorStop(0, '#666'); gr.addColorStop(1, '#111');
      c.fillStyle = gr; c.beginPath(); c.arc(0, 2, 18, 0, TAU); c.fill();
      c.fillStyle = '#333'; c.fillRect(-6, -20, 12, 7);
      c.strokeStyle = '#a1887f'; c.lineWidth = 3; c.beginPath(); c.moveTo(0, -20); c.quadraticCurveTo(8, -30, 14, -26); c.stroke();
      const f = 0.6 + 0.4 * Math.sin(t * 40);
      c.fillStyle = '#ffeb3b'; c.beginPath(); c.arc(14, -26, 4 + f * 3, 0, TAU); c.fill();
      c.fillStyle = '#ff5722'; c.beginPath(); c.arc(14, -26, 2 + f * 1.5, 0, TAU); c.fill();
      c.fillStyle = '#fff'; c.font = '900 14px sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('!', 0, 3);
    }
    c.restore();
  }

  MM.register({
    id: 'pizza-catch', name: 'Pizza Catch', emoji: '🍕', hue: 30,
    tag: 'Build the tastiest pizza!',
    desc: 'Toppings are raining from the sky! Slide your pizza under the good stuff. Golden slices are worth 5. Fishy anchovies are gross and bombs burn your pizza!',
    controls: 'Left / Right = move your pizza',
    goal: 'Most topping points wins!',
    duration: 30, rankBy: 'score',
    init(g) {
      const s = g.state; s.items = []; s.spawn = 0.4; s.clouds = [];
      for (let i = 0; i < 6; i++) s.clouds.push({ x: U.rand(0, W), y: U.rand(110, 300), k: U.rand(0.6, 1.3), v: U.rand(10, 30) });
      g.spawnRow(PZ.BODY, 200, W - 200).forEach((pt, k) => Object.assign(g.players[k], { x: pt.x, y: PZ.BODY, vx: 0, vy: 0, stun: 0, tops: [], walk: 0, squish: 0, tx: pt.x, think: 0, err: 0 }));
    },
    update(g, dt) {
      const s = g.state, n = g.players.length;
      s.spawn -= dt;
      if (s.spawn <= 0) {
        s.spawn = (0.5 - Math.min(0.22, g.t * 0.008)) * (3 / (n + 1)) * U.rand(0.7, 1.3);
        const d = pickW(TOPPINGS);
        s.items.push({ d, x: U.rand(70, W - 70), y: -20, vx: U.rand(-30, 30), vy: U.rand(160, 260) + g.t * 5, rot: U.rand(0, TAU), vr: U.rand(-3, 3) });
      }
      for (const p of g.players) {
        p.stun -= dt; p.squish = Math.max(0, p.squish - dt * 2.5);
        const m = p.stun > 0 ? 0 : 1;
        p.vx += p.in.x * 3000 * m * dt; p.vx *= Math.exp(-8 * dt);
        p.x = U.clamp(p.x + p.vx * dt, 60, W - 60); p.walk += Math.abs(p.vx) * dt * 0.05;
      }
      const ps = g.players.slice().sort((a, b) => a.x - b.x);
      for (let i = 0; i + 1 < ps.length; i++) { const a = ps[i], b = ps[i + 1], o = 84 - (b.x - a.x); if (o > 0) { a.x -= o / 2; b.x += o / 2; const v = (a.vx + b.vx) / 2; a.vx = v; b.vx = v; } }
      for (let i = s.items.length - 1; i >= 0; i--) {
        const it = s.items[i], py = it.y;
        it.y += it.vy * dt; it.x += it.vx * dt; it.rot += it.vr * dt;
        let gone = false;
        if (py < PZ.PLATE && it.y >= PZ.PLATE) {
          for (const p of g.players) {
            if (Math.abs(it.x - p.x) > 62) continue;
            gone = true;
            g.addScore(p, it.d.v, { x: p.x, y: PZ.PLATE - 40 });
            p.squish = 0.3;
            if (it.d.k === 'bomb') {
              p.stun = 1.0; p.tops.length = 0; g.sfx('boom'); g.shake(12);
              g.fx.burst(p.x, PZ.PLATE, ['#ff5722', '#ffeb3b', '#333', '#fff'], 36, { speed: 420, life: 0.7 });
              g.fx.ring(p.x, PZ.PLATE, '#ffb703', 90); g.fx.text(p.x, PZ.PLATE - 80, 'BURNT!', '#ff7043', 34);
            } else if (it.d.k === 'anchovy') {
              g.sfx('bad'); g.fx.text(p.x, PZ.PLATE - 80, 'FISHY!', '#c0c9d6', 28);
              g.fx.burst(p.x, PZ.PLATE, ['#8d99ae', '#c0c9d6'], 10, { speed: 160, life: 0.5 });
            } else {
              g.sfx(it.d.v >= 5 ? 'win' : 'pop');
              if (it.d.v >= 5) { g.fx.sparkle(p.x, PZ.PLATE - 10, '#ffe27a', 24); g.fx.ring(p.x, PZ.PLATE, '#ffe27a', 70); g.shake(5); }
              else g.fx.burst(p.x, PZ.PLATE - 6, ['#fff', '#ffd23f'], 8, { speed: 150, life: 0.4, gravity: 300 });
              p.tops.push({ k: it.d.k, ox: U.rand(-36, 36), oy: U.rand(-8, 8), rot: U.rand(0, TAU) });
              if (p.tops.length > 16) p.tops.shift();
            }
            break;
          }
        }
        if (!gone && it.y > 680) {
          gone = true;
          if (it.d.k === 'bomb') {
            g.sfx('hit'); g.shake(5);
            g.fx.burst(it.x, 680, ['#ff5722', '#ffeb3b', '#555'], 24, { speed: 320, life: 0.5 });
            for (const p of g.players) if (Math.abs(p.x - it.x) < 80 && p.stun <= 0) { p.stun = 0.6; g.fx.text(p.x, PZ.BODY - 60, 'ZAP!', '#ffeb3b', 26); }
          } else g.fx.burst(it.x, 680, ['#e9c46a', '#fff'], 5, { speed: 120, life: 0.3, gravity: 400 });
        }
        if (gone) s.items.splice(i, 1);
      }
      for (const cl of s.clouds) { cl.x += cl.v * dt; if (cl.x > W + 120) cl.x = -200; }
    },
    bot(g, p, dt) {
      const s = g.state;
      const sk = g.botSkill;
      if (p.stun > 0) return { x: 0, y: 0 };
      p.think -= dt;
      if (p.think <= 0) {
        // Expert: re-plans constantly, tries every spot it can reach and adds up everything it
        // would catch there (and every bomb it would eat) over the next second or so.
        // Easy: re-plans slowly, only notices toppings once they've fallen a while, misjudges
        // where things land and often doesn't notice a bomb in time.
        p.think = U.lerp(0.4, 0.04, sk) * U.rand(0.7, 1.3);
        const vmax = 360, hz = U.lerp(0.6, 3.0, sk * sk), noticeY = U.lerp(260, -20, sk);
        const bombEye = U.lerp(0.35, 1, sk);
        p.blind = p.blind || new WeakMap();
        const vis = [];
        for (const it of s.items) {
          if (it.y > PZ.PLATE - 2 || it.y < noticeY) continue;
          if (!p.blind.has(it)) p.blind.set(it, { miss: it.d.v < 0 && Math.random() > bombEye, e: U.rand(-1, 1) * Math.pow(1 - sk, 1.5) * 150 });
          const t = (PZ.PLATE - it.y) / it.vy; if (t > hz) continue;
          const bl = p.blind.get(it);
          if (bl.miss) continue;
          vis.push({ v: it.d.v, bomb: it.d.k === 'bomb', t, xi: it.x + it.vx * t + bl.e, ground: (680 - it.y) / it.vy, gx: it.x + it.vx * (680 - it.y) / it.vy });
        }
        let best = p.x, bv = -1e9;
        for (let k = -20; k <= 20; k++) {
          const X = U.clamp(p.x + k * 30, 60, W - 60);
          let v = -Math.abs(X - p.x) * 0.004 + (p.tx != null && Math.abs(X - p.tx) < 25 ? 0.6 * sk : 0);
          for (const o of vis) {
            const reach = Math.abs(X - p.x) <= vmax * o.t ? X : p.x + Math.sign(X - p.x) * vmax * o.t;
            const near = Math.abs(reach - o.xi);
            if (o.bomb) { if (near < 68) v -= sk > 0.5 ? 6 : 4; const r2 = Math.abs(X - o.gx); if (o.ground < hz && r2 < 85 && near >= 70) v -= 1.5 * sk; }
            else if (near < 52) v += o.v * (1.2 - o.t * 0.15);
            else if (sk < 0.5 && near < 120) v += o.v * 0.3; // Easy goes "close enough"
          }
          v += Math.random() * U.lerp(1.5, 0, sk);
          if (v > bv) { bv = v; best = X; }
        }
        p.tx = best;
      }
      const dx = p.tx - p.x;
      return { x: U.clamp(dx / U.lerp(70, 30, sk), -1, 1) * U.lerp(0.85, 1, sk), y: 0 };
    },
    draw(g, c) {
      const s = g.state;
      g.bg(c, '#58c4ff', '#ffe5bd');
      // sun
      drawGlow(c, '255,240,180', 140, 1080, 170, 0.8);
      c.fillStyle = '#fff4b0'; c.beginPath(); c.arc(1080, 170, 52, 0, TAU); c.fill();
      for (const cl of s.clouds) cloud(c, cl.x, cl.y, cl.k, 'rgba(255,255,255,0.85)');
      // hills + village
      c.fillStyle = '#9ccc65'; c.beginPath(); c.moveTo(0, 520);
      for (let x = 0; x <= W; x += 40) c.lineTo(x, 470 + Math.sin(x * 0.006 + 1) * 40); c.lineTo(W, 720); c.lineTo(0, 720); c.fill();
      c.fillStyle = '#7cb342'; c.beginPath(); c.moveTo(0, 560);
      for (let x = 0; x <= W; x += 40) c.lineTo(x, 540 + Math.sin(x * 0.01 + 3) * 22); c.lineTo(W, 720); c.lineTo(0, 720); c.fill();
      for (let i = 0; i < 9; i++) {
        const x = 40 + i * 150, hh = 60 + (i * 37) % 50, y = 560;
        c.fillStyle = ['#ffcc80', '#ffe0b2', '#ffab91', '#fff3e0'][i % 4]; c.fillRect(x, y - hh, 70, hh + 40);
        c.fillStyle = '#d84315'; c.beginPath(); c.moveTo(x - 8, y - hh); c.lineTo(x + 35, y - hh - 28); c.lineTo(x + 78, y - hh); c.fill();
        c.fillStyle = '#5d4037'; c.fillRect(x + 12, y - hh + 16, 14, 16); c.fillRect(x + 44, y - hh + 16, 14, 16);
      }
      // leaning tower
      c.save(); c.translate(1180, 580); c.rotate(0.09);
      for (let k = 0; k < 6; k++) { c.fillStyle = k % 2 ? '#f5f0e1' : '#e8e0c8'; c.fillRect(-26, -k * 38 - 38, 52, 38); c.fillStyle = 'rgba(0,0,0,0.15)'; for (let j = 0; j < 4; j++) c.fillRect(-22 + j * 13, -k * 38 - 30, 5, 20); }
      c.restore();
      // cobblestone ground
      c.fillStyle = '#8d6e63'; c.fillRect(0, 668, W, 52);
      c.fillStyle = '#a1887f'; for (let x = 0; x < W; x += 34) for (let r = 0; r < 2; r++) { U.roundRect(c, x + (r ? 17 : 0), 672 + r * 24, 30, 20, 6); c.fill(); }
      // item shadows + items
      for (const it of s.items) {
        const k = U.clamp(it.y / 680, 0, 1);
        c.fillStyle = `rgba(0,0,0,${0.08 + k * 0.2})`; c.beginPath(); c.ellipse(it.x, 676, 8 + k * 14, 4, 0, 0, TAU); c.fill();
      }
      for (const it of s.items) {
        if (it.d.v >= 5) drawGlow(c, '255,230,120', 40, it.x, it.y, 0.7);
        if (it.d.k === 'bomb') drawGlow(c, '255,80,40', 34, it.x, it.y, 0.45 + 0.2 * Math.sin(g.t * 20));
        drawTopping(c, it.d.k, it.x, it.y, it.d.k === 'bomb' ? Math.sin(it.rot) * 0.3 : it.rot, 1.15, g.t);
      }
      // chefs with pizzas
      for (const p of g.players) {
        const bob = Math.abs(Math.sin(p.walk * 3)) * 5;
        const tilt = U.clamp(p.vx / 900, -0.25, 0.25);
        c.strokeStyle = p.color.dark; c.lineWidth = 8; c.lineCap = 'round';
        c.beginPath(); c.moveTo(p.x - 26, PZ.BODY - 6 - bob); c.lineTo(p.x - 40, PZ.PLATE + 8); c.moveTo(p.x + 26, PZ.BODY - 6 - bob); c.lineTo(p.x + 40, PZ.PLATE + 8); c.stroke();
        g.blob(c, p, p.x, PZ.BODY - bob, 32, { look: { x: p.vx / 300, y: -1 }, walk: p.walk * 4, mood: p.stun > 0 ? 'dizzy' : p.squish > 0.1 ? 'grin' : 'happy', squash: p.squish * 0.5, rot: tilt * 0.5 });
        // chef hat
        c.fillStyle = '#fff'; c.fillRect(p.x - 18, PZ.BODY - bob - 46, 36, 14);
        c.beginPath(); c.arc(p.x - 10, PZ.BODY - bob - 52, 12, 0, TAU); c.arc(p.x + 10, PZ.BODY - bob - 52, 12, 0, TAU); c.arc(p.x, PZ.BODY - bob - 60, 13, 0, TAU); c.fill();
        // plate + pizza
        c.save(); c.translate(p.x, PZ.PLATE + 4); c.rotate(tilt * 0.4);
        c.fillStyle = '#e0e0e0'; c.beginPath(); c.ellipse(0, 4, 66, 16, 0, 0, TAU); c.fill();
        c.fillStyle = '#fff'; c.beginPath(); c.ellipse(0, 0, 62, 14, 0, 0, TAU); c.fill();
        c.fillStyle = p.stun > 0 ? '#5d4037' : '#e9a23b'; c.beginPath(); c.ellipse(0, -3, 52, 11, 0, 0, TAU); c.fill();
        c.fillStyle = p.stun > 0 ? '#3e2723' : '#d84315'; c.beginPath(); c.ellipse(0, -4, 45, 8.5, 0, 0, TAU); c.fill();
        c.fillStyle = p.stun > 0 ? '#4e342e' : '#ffd54f'; c.beginPath(); c.ellipse(0, -5, 40, 7, 0, 0, TAU); c.fill();
        c.scale(1, 0.35);
        for (const tp of p.tops) drawTopping(c, tp.k, tp.ox, -14 + tp.oy, tp.rot, 0.55, g.t);
        c.restore();
        if (p.stun > 0) stunStars(g, c, p, PZ.BODY - 80);
        c.fillStyle = p.color.main; c.beginPath(); c.moveTo(p.x - 9, PZ.BODY + 40); c.lineTo(p.x + 9, PZ.BODY + 40); c.lineTo(p.x, PZ.BODY + 30); c.fill();
      }
    },
  });

  // ===================================================================== PIÑATA PARTY
  const PN = { L: 315, AY: 30, GY: 505 };
  const CANDY = [{ v: 1, w: 70, col: '#ff4d6d' }, { v: 2, w: 25, col: '#3fa7ff' }, { v: 5, w: 5, col: '#ffcf33' }];
  function pinPos(s) {
    const drop = U.easeOutBack(Math.min(1, s.pin.drop));
    return { x: s.pin.ax + Math.sin(s.pin.th) * PN.L, y: PN.AY + Math.cos(s.pin.th) * PN.L - (1 - drop) * 340 };
  }
  function newPin(s, n) { s.pin = { ax: W / 2, th: U.rand(-0.5, 0.5), w: 0, hp: 9 + n * 2, max: 9 + n * 2, kind: (s.pinCount++) % 3, drop: 0, wob: 0 }; }
  function drawPinata(c, s, t) {
    const pin = s.pin, pp = pinPos(s), dmg = 1 - pin.hp / pin.max;
    c.strokeStyle = '#d7ccc8'; c.lineWidth = 3; c.beginPath(); c.moveTo(pin.ax, PN.AY - 40); c.lineTo(pp.x, pp.y - 50); c.stroke();
    c.save(); c.translate(pp.x, pp.y); c.rotate(-pin.th * 0.8 + Math.sin(pin.wob * 30) * pin.wob * 0.6);
    const stripes = ['#ff4d6d', '#ff9f1c', '#ffcf33', '#4ee07a', '#3fa7ff', '#c77dff'];
    const fringe = (x, y, w, h, off) => {
      const n = 5;
      for (let i = 0; i < n; i++) {
        c.fillStyle = stripes[(i + off) % stripes.length]; c.fillRect(x, y + i * h / n, w, h / n + 0.5);
        c.fillStyle = 'rgba(255,255,255,0.25)'; for (let j = 0; j < w; j += 8) c.fillRect(x + j, y + (i + 1) * h / n - 3, 4, 3 + Math.sin(t * 6 + j + i) * 1.5);
      }
    };
    if (pin.kind === 0) { // donkey
      c.fillStyle = '#7e57c2'; c.fillRect(-48, 34, 12, 34); c.fillRect(-20, 34, 12, 34); c.fillRect(14, 34, 12, 34); c.fillRect(38, 34, 12, 34);
      fringe(-62, -16, 124, 54, 0);
      fringe(34, -66, 34, 56, 2);
      fringe(30, -84, 64, 34, 4);
      c.fillStyle = '#ff6fb5'; c.beginPath(); c.moveTo(40, -84); c.lineTo(46, -114); c.lineTo(54, -84); c.fill(); c.beginPath(); c.moveTo(58, -84); c.lineTo(66, -112); c.lineTo(72, -84); c.fill();
      c.fillStyle = '#1a1a2e'; c.beginPath(); c.arc(76, -70, 5, 0, TAU); c.fill();
      c.strokeStyle = '#ff4d6d'; c.lineWidth = 5; for (let i = 0; i < 3; i++) { c.beginPath(); c.moveTo(-62, -8 + i * 6); c.quadraticCurveTo(-80, 10 + i * 6 + Math.sin(t * 5 + i) * 8, -86, 30 + i * 8); c.stroke(); }
    } else if (pin.kind === 1) { // star
      for (let i = 0; i < 5; i++) {
        const a = -PI / 2 + i * TAU / 5;
        c.save(); c.rotate(a); c.fillStyle = stripes[i];
        c.beginPath(); c.moveTo(30, -18); c.lineTo(92, 0); c.lineTo(30, 18); c.closePath(); c.fill();
        c.strokeStyle = stripes[(i + 2) % 6]; c.lineWidth = 4; c.beginPath(); c.moveTo(92, 0); c.lineTo(104 + Math.sin(t * 6 + i) * 6, 26); c.stroke();
        c.restore();
      }
      c.fillStyle = '#fff3e0'; c.beginPath(); c.arc(0, 0, 40, 0, TAU); c.fill();
      fringe(-30, -30, 60, 60, 1);
    } else { // fish
      fringe(-70, -36, 120, 72, 3);
      c.fillStyle = '#ff9f1c'; c.beginPath(); c.moveTo(-66, 0); c.lineTo(-108, -36 + Math.sin(t * 8) * 6); c.lineTo(-108, 36 - Math.sin(t * 8) * 6); c.closePath(); c.fill();
      c.fillStyle = '#ffcf33'; c.beginPath(); c.moveTo(50, -36); c.quadraticCurveTo(86, 0, 50, 36); c.fill();
      c.fillStyle = '#fff'; c.beginPath(); c.arc(56, -10, 9, 0, TAU); c.fill(); c.fillStyle = '#1a1a2e'; c.beginPath(); c.arc(59, -10, 4.5, 0, TAU); c.fill();
    }
    if (dmg > 0.3) { // cracks
      c.strokeStyle = '#3e2723'; c.lineWidth = 3;
      const k = Math.floor(dmg * 6);
      for (let i = 0; i < k; i++) { c.beginPath(); c.moveTo(-30 + i * 14, -10 + (i % 2) * 14); c.lineTo(-24 + i * 14, 2); c.lineTo(-32 + i * 14, 12); c.lineTo(-26 + i * 14, 24); c.stroke(); }
    }
    c.restore();
  }

  MM.register({
    id: 'pinata-party', name: 'Piñata Party', emoji: '🪅', hue: 320,
    tag: 'Whack it, grab the candy!',
    desc: 'A piñata swings over the party! Walk under it and WHACK it to knock candy out, then scoop the candy off the floor. Blue lollipops are worth 2, gold stars 5. Break it for a SMASH bonus!',
    controls: 'Move · Action = WHACK',
    goal: 'Most candy points wins!',
    duration: 35, rankBy: 'score',
    init(g) {
      const s = g.state; s.candy = []; s.pinCount = 0; s.next = 0; s.balloons = [];
      newPin(s, g.players.length);
      for (let i = 0; i < 9; i++) s.balloons.push({ x: U.rand(0, W), y: U.rand(100, 360), v: U.rand(14, 30), col: MM.COLORS[i % 4].main, ph: U.rand(0, 6) });
      g.spawnRow(600, 260, W - 260).forEach((pt, k) => Object.assign(g.players[k], { x: pt.x, y: pt.y, vx: 0, vy: 0, cd: 0, swing: 0, walk: 0, squish: 0, face: k < g.players.length / 2 ? 1 : -1 }));
    },
    update(g, dt) {
      const s = g.state, pin = s.pin;
      const box = { x: 40, y: 320, w: W - 80, h: 380 };
      if (s.next > 0) { s.next -= dt; if (s.next <= 0) { newPin(s, g.players.length); g.sfx('whoosh'); } }
      else {
        pin.drop = Math.min(1, pin.drop + dt * 1.4);
        pin.w += (-6.5 * Math.sin(pin.th) - 0.25 * pin.w + Math.sin(g.t * 2.55) * 0.9) * dt;
        pin.th = U.clamp(pin.th + pin.w * dt, -1.1, 1.1);
        pin.wob = Math.max(0, pin.wob - dt);
      }
      const pp = s.next > 0 ? null : pinPos(s);
      for (const p of g.players) {
        walk(g, p, dt, { acc: 1900, drag: 6, box, pad: 30 });
        if (Math.abs(p.vx) > 30) p.face = Math.sign(p.vx);
        p.cd -= dt; p.swing = Math.max(0, p.swing - dt);
        if (p.in.ap && p.cd <= 0) {
          p.cd = 0.38; p.swing = 0.22; g.sfx('whoosh');
          if (pp && pin.drop > 0.8) {
            const dx = (p.x - pp.x) / 115, dy = (p.y - PN.GY) / 80;
            if (dx * dx + dy * dy < 1) {
              p.face = Math.sign(pp.x - p.x) || 1;
              pin.w += p.face * 1.3; pin.hp--; pin.wob = 0.25; p.squish = 0.3;
              g.sfx('hit'); g.shake(6);
              g.fx.burst(pp.x, pp.y, ['#ff4d6d', '#ffcf33', '#4ee07a', '#3fa7ff', '#c77dff'], 14, { speed: 300, life: 0.8, gravity: 300, shape: 'confetti', size: 7 });
              const k = pin.hp <= 0 ? 16 + g.players.length * 3 : 2 + (Math.random() < 0.45 ? 1 : 0);
              for (let i = 0; i < k; i++) {
                const d = pickW(CANDY);
                s.candy.push({ d, x: pp.x, y: PN.GY + U.rand(-20, 20), z: PN.GY - pp.y, vx: U.rand(-300, 300), vy: U.rand(-170, 170), vz: U.rand(100, 420), rot: U.rand(0, TAU), bounced: false });
              }
              if (pin.hp <= 0) {
                g.addScore(p, 3, { x: pp.x, y: pp.y - 60 });
                g.fx.text(pp.x, pp.y - 100, 'SMASH!', p.color.light, 46);
                g.fx.confetti(pp.x, pp.y, 90, { speed: 600 }); g.fx.ring(pp.x, pp.y, '#fff', 140);
                g.sfx('boom'); g.sfx('fanfare'); g.shake(16); g.flash('#fff', 0.35);
                s.next = 2.2;
              }
            }
          }
        }
      }
      separate(g.players, 30, 0.6);
      for (let i = s.candy.length - 1; i >= 0; i--) {
        const cn = s.candy[i];
        if (cn.z > 0 || cn.vz > 0) {
          cn.vz -= 1300 * dt; cn.z += cn.vz * dt; cn.x += cn.vx * dt; cn.y += cn.vy * dt; cn.rot += dt * 8;
          cn.x = U.clamp(cn.x, 70, W - 70); cn.y = U.clamp(cn.y, 345, 690);
          if (cn.z <= 0) { cn.z = 0; if (!cn.bounced) { cn.bounced = true; cn.vz = 220; cn.vx *= 0.4; cn.vy *= 0.4; } else { cn.vz = 0; cn.vx = 0; cn.vy = 0; } }
        }
        if (cn.z < 12) for (const p of g.players) {
          if (U.dist(p.x, p.y, cn.x, cn.y) < 40) {
            g.addScore(p, cn.d.v, { x: cn.x, y: cn.y - 30 });
            g.sfx(cn.d.v >= 5 ? 'win' : 'coin'); g.fx.sparkle(cn.x, cn.y, cn.d.col, cn.d.v >= 5 ? 22 : 7);
            s.candy.splice(i, 1); break;
          }
        }
      }
      for (const b of s.balloons) { b.y -= b.v * dt; if (b.y < 60) { b.y = 380; b.x = U.rand(0, W); } }
    },
    bot(g, p, dt) {
      const s = g.state;
      let best = null, bv = -1e9;
      for (const cn of s.candy) {
        if (cn.z > 60) continue;
        const d = U.dist(p.x, p.y, cn.x, cn.y);
        let rival = 1e9; for (const q of g.players) if (q !== p) rival = Math.min(rival, U.dist(q.x, q.y, cn.x, cn.y));
        const sc = cn.d.v * 160 - d - (rival < d * 0.6 ? 150 : 0);
        if (sc > bv) { bv = sc; best = cn; }
      }
      if (best && bv > -170) return g.steer(p, best.x, best.y);
      if (s.next > 0) return g.steer(p, W / 2 + Math.sin(g.t + p.i * 2) * 200, 520);
      const pp = pinPos(s);
      const lead = pp.x + s.pin.w * PN.L * 0.25 * g.botSkill;
      const tx = lead + (p.x < lead ? -40 : 40);
      const mv = g.steer(p, tx, PN.GY + (p.i - 1.5) * 18);
      const dx = (p.x - pp.x) / 115, dy = (p.y - PN.GY) / 80;
      return Object.assign(mv, { a: dx * dx + dy * dy < 0.8 && g.chance(2 + 6 * g.botSkill, dt) });
    },
    draw(g, c) {
      const s = g.state;
      // party room wall
      g.bg(c, '#7b2ff7', '#ff6fb5');
      c.fillStyle = 'rgba(255,255,255,0.07)'; for (let x = 0; x < W; x += 64) c.fillRect(x, 0, 32, 330);
      for (const b of s.balloons) {
        const x = b.x + Math.sin(g.t * 1.5 + b.ph) * 12;
        c.strokeStyle = 'rgba(255,255,255,0.5)'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(x, b.y + 26); c.quadraticCurveTo(x + 8, b.y + 50, x, b.y + 70); c.stroke();
        c.fillStyle = b.col; c.globalAlpha = 0.75; c.beginPath(); c.ellipse(x, b.y, 20, 26, 0, 0, TAU); c.fill(); c.globalAlpha = 1;
        c.fillStyle = 'rgba(255,255,255,0.5)'; c.beginPath(); c.ellipse(x - 7, b.y - 9, 5, 8, -0.4, 0, TAU); c.fill();
      }
      // bunting
      for (let row = 0; row < 2; row++) {
        const y0 = 100 + row * 70;
        c.strokeStyle = '#fff'; c.lineWidth = 2; c.beginPath();
        for (let x = 0; x <= W; x += 20) c.lineTo(x, y0 + Math.sin(x / W * PI) * 40 + Math.sin(g.t * 2 + x * 0.01 + row) * 4); c.stroke();
        for (let i = 0; i < 20; i++) {
          const x = 20 + i * 64 + row * 32, y = y0 + Math.sin(x / W * PI) * 40 + Math.sin(g.t * 2 + x * 0.01 + row) * 4;
          c.fillStyle = ['#ffcf33', '#4ee07a', '#3fa7ff', '#ff4d6d', '#fff'][(i + row) % 5];
          c.beginPath(); c.moveTo(x - 16, y); c.lineTo(x + 16, y); c.lineTo(x + Math.sin(g.t * 3 + i) * 4, y + 34); c.fill();
        }
      }
      // wooden floor with perspective planks
      const fl = c.createLinearGradient(0, 320, 0, H); fl.addColorStop(0, '#a0643a'); fl.addColorStop(1, '#5c3417');
      c.fillStyle = fl; c.fillRect(0, 320, W, H - 320);
      c.strokeStyle = 'rgba(40,20,5,0.35)'; c.lineWidth = 2;
      for (let i = -12; i <= 12; i++) { c.beginPath(); c.moveTo(W / 2 + i * 60, 320); c.lineTo(W / 2 + i * 150, H); c.stroke(); }
      for (let y = 340; y < H; y += 40 + (y - 320) * 0.15) { c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); }
      c.fillStyle = '#ff9ad5'; c.fillRect(0, 314, W, 8);
      // candy on the floor (shadows first)
      for (const cn of s.candy) { c.fillStyle = 'rgba(0,0,0,0.25)'; c.beginPath(); c.ellipse(cn.x, cn.y + 8, 12, 4, 0, 0, TAU); c.fill(); }
      const drawCandy = (cn) => {
        const x = cn.x, y = cn.y - cn.z;
        if (cn.d.v === 5) {
          drawGlow(c, '255,230,120', 30, x, y, 0.7);
          c.save(); c.translate(x, y); c.rotate(cn.rot * 0.3); c.fillStyle = '#ffcf33'; c.beginPath();
          for (let i = 0; i < 10; i++) { const r = i % 2 ? 7 : 16, a = -PI / 2 + i * PI / 5; c.lineTo(Math.cos(a) * r, Math.sin(a) * r); } c.fill(); c.strokeStyle = '#b07d00'; c.lineWidth = 2; c.stroke(); c.restore();
        } else if (cn.d.v === 2) {
          c.strokeStyle = '#fff'; c.lineWidth = 4; c.beginPath(); c.moveTo(x, y); c.lineTo(x, y + 22); c.stroke();
          c.fillStyle = '#3fa7ff'; c.beginPath(); c.arc(x, y, 12, 0, TAU); c.fill();
          c.strokeStyle = '#fff'; c.lineWidth = 3; c.beginPath(); c.arc(x, y, 7, cn.rot, cn.rot + PI * 1.3); c.stroke();
        } else {
          c.save(); c.translate(x, y); c.rotate(cn.rot);
          c.fillStyle = '#ff9fb2'; c.beginPath(); c.moveTo(-8, 0); c.lineTo(-17, -7); c.lineTo(-17, 7); c.fill(); c.beginPath(); c.moveTo(8, 0); c.lineTo(17, -7); c.lineTo(17, 7); c.fill();
          c.fillStyle = '#ff4d6d'; c.beginPath(); c.ellipse(0, 0, 10, 8, 0, 0, TAU); c.fill();
          c.fillStyle = 'rgba(255,255,255,0.6)'; c.fillRect(-4, -5, 3, 10); c.restore();
        }
      };
      for (const cn of s.candy) if (cn.z < 5) drawCandy(cn);
      // piñata shadow + players + piñata
      if (s.next <= 0) {
        const pp = pinPos(s);
        c.fillStyle = 'rgba(0,0,0,0.25)'; c.beginPath(); c.ellipse(pp.x, PN.GY, 110 * s.pin.drop, 26 * s.pin.drop, 0, 0, TAU); c.fill();
        c.strokeStyle = 'rgba(255,255,255,0.18)'; c.lineWidth = 3; c.setLineDash([10, 8]); c.beginPath(); c.ellipse(pp.x, PN.GY, 115, 80, 0, 0, TAU); c.stroke(); c.setLineDash([]);
      }
      const ps = g.players.slice().sort((a, b) => a.y - b.y);
      for (const p of ps) {
        g.blob(c, p, p.x, p.y, 30, { look: { x: p.face, y: -0.6 }, walk: p.walk, squash: p.squish * Math.sin(g.t * 40) * 0.5, mood: p.swing > 0 ? 'angry' : 'happy' });
        // bat
        const k = p.swing > 0 ? 1 - p.swing / 0.22 : 0;
        const a = p.face > 0 ? (-0.3 - k * 2.2) : (PI + 0.3 + k * 2.2);
        const bx = p.x + p.face * 22, by = p.y - 6;
        c.strokeStyle = '#6d4c41'; c.lineWidth = 9; c.lineCap = 'round';
        c.beginPath(); c.moveTo(bx, by); c.lineTo(bx + Math.cos(a) * 58, by + Math.sin(a) * 58); c.stroke();
        c.strokeStyle = '#a1887f'; c.lineWidth = 4; c.beginPath(); c.moveTo(bx + Math.cos(a) * 30, by + Math.sin(a) * 30); c.lineTo(bx + Math.cos(a) * 56, by + Math.sin(a) * 56); c.stroke();
        if (p.swing > 0.12) { c.strokeStyle = 'rgba(255,255,255,0.5)'; c.lineWidth = 3; c.beginPath(); c.arc(bx, by, 62, Math.min(a, -0.3 * p.face), Math.max(a, -0.3 * p.face)); c.stroke(); }
      }
      if (s.next <= 0) drawPinata(c, s, g.t);
      for (const cn of s.candy) if (cn.z >= 5) drawCandy(cn);
      if (s.next <= 0) {
        const pp = pinPos(s), w = 120, k = s.pin.hp / s.pin.max;
        c.fillStyle = 'rgba(0,0,0,0.4)'; U.roundRect(c, pp.x - w / 2, pp.y - 130, w, 12, 6); c.fill();
        c.fillStyle = k > 0.4 ? '#4ee07a' : '#ff4d6d'; U.roundRect(c, pp.x - w / 2 + 2, pp.y - 128, (w - 4) * k, 8, 4); c.fill();
      }
      g.vignette(c, 0.35);
    },
  });

  // ===================================================================== MUSICAL CHAIRS
  const MC = { CX: 640, CY: 420, RING: 250 };
  function placeChairs(s, m) {
    s.chairs = [];
    const off = U.rand(0, TAU), r = m <= 1 ? 0 : m === 2 ? 95 : 120;
    for (let i = 0; i < m; i++) { const a = off + i * TAU / m; s.chairs.push({ x: MC.CX + Math.cos(a) * r, y: MC.CY + Math.sin(a) * r * 0.85, by: null, pop: 0 }); }
  }
  function drawChair(c, ch, hl, t) {
    const x = ch.x, y = ch.y, k = U.easeOutBack(Math.min(1, ch.pop));
    c.save(); c.translate(x, y); c.scale(k, k);
    if (hl) { c.strokeStyle = `rgba(255,255,140,${0.5 + 0.4 * Math.sin(t * 14)})`; c.lineWidth = 5; c.beginPath(); c.ellipse(0, 18, 48, 18, 0, 0, TAU); c.stroke(); }
    c.fillStyle = 'rgba(0,0,0,0.3)'; c.beginPath(); c.ellipse(0, 26, 34, 10, 0, 0, TAU); c.fill();
    c.fillStyle = '#5d2e0f'; c.fillRect(-26, 0, 7, 28); c.fillRect(19, 0, 7, 28);
    c.fillStyle = '#8d4a1f'; c.fillRect(-26, -52, 8, 56); c.fillRect(18, -52, 8, 56);
    const bg = c.createLinearGradient(0, -56, 0, -20); bg.addColorStop(0, '#e8a33d'); bg.addColorStop(1, '#b8691f');
    c.fillStyle = bg; U.roundRect(c, -28, -58, 56, 26, 10); c.fill();
    c.fillStyle = '#d4233b'; U.roundRect(c, -30, -8, 60, 14, 5); c.fill();
    c.fillStyle = '#ff6b81'; U.roundRect(c, -28, -9, 56, 6, 3); c.fill();
    c.restore();
  }
  MM.register({
    id: 'musical-chairs', name: 'Musical Chairs', emoji: '🪑', hue: 280,
    tag: 'When the music stops… SIT!',
    desc: 'Dance around the chairs while the music plays. The second it stops, race to a chair! Whoever is left standing is out. One chair disappears every round.',
    controls: 'Left / Right = dance faster or slower · Move = race to a chair when the music stops',
    goal: 'Be the last one sitting!',
    duration: 60, rankBy: 'survival',
    init(g) {
      const s = g.state; s.phase = 'music'; s.pt = 0; s.music = U.rand(4.5, 7.5) + (g.players.length === 2 ? 3 : 0); s.beat = 0; s.beats = 0; s.notes = []; s.msg = ''; s.round = 1;
      placeChairs(s, g.players.length - 1); s.chairs.forEach((ch) => (ch.pop = 1));
      g.players.forEach((p, k) => Object.assign(p, { ang: -PI / 2 + k * TAU / g.players.length, x: 0, y: 0, vx: 0, vy: 0, seated: null, walk: 0, squish: 0, react: 0, hop: 0, fromX: 0, fromY: 0 }));
      for (const p of g.players) { p.x = MC.CX + Math.cos(p.ang) * MC.RING; p.y = MC.CY + Math.sin(p.ang) * MC.RING * 0.85; }
    },
    update(g, dt) {
      const s = g.state;
      s.pt += dt;
      for (const ch of s.chairs) ch.pop = Math.min(1, ch.pop + dt * 3);
      const alive = g.alive();
      if (s.phase === 'music') {
        s.beat -= dt;
        if (s.beat <= 0) {
          s.beat = 0.3; s.beats++;
          g.sfx(s.beats % 4 === 0 ? 'blip' : 'tick');
          s.notes.push({ x: 150 + U.rand(-10, 10), y: 190, vx: U.rand(60, 160), vy: U.rand(-60, -20), ch: s.beats % 2 ? '♪' : '♫', col: ['#ff6fb5', '#ffcf33', '#4ee07a', '#3fa7ff'][s.beats % 4], life: 4 });
        }
        for (const p of alive) {
          p.ang += (0.85 + 0.45 * p.in.x) * dt;
          const r = MC.RING + p.in.y * 20;
          const nx = MC.CX + Math.cos(p.ang) * r, ny = MC.CY + Math.sin(p.ang) * r * 0.85;
          p.vx = (nx - p.x) / dt; p.vy = (ny - p.y) / dt; p.x = nx; p.y = ny;
          p.walk += dt * 9; p.hop = Math.abs(Math.sin(s.beats * PI / 2 + g.t * 10.5)) * 8;
        }
        if (s.pt >= s.music) {
          s.phase = 'scramble'; s.pt = 0;
          g.sfx('zap'); g.flash('#fff', 0.3); g.shake(6);
          g.fx.text(MC.CX, 170, 'STOP!', '#ff4d6d', 70);
          for (const p of alive) { p.vx *= 0.2; p.vy *= 0.2; p.hop = 0; p.react = g.reaction() * U.rand(0.9, 1.4); }
        }
      } else if (s.phase === 'scramble') {
        const free = alive.filter((p) => !p.seated);
        for (const p of free) {
          walk(g, p, dt, { acc: 2300, drag: 5.5, box: { x: 40, y: 110, w: W - 80, h: H - 130 }, pad: 28 });
          for (const ch of s.chairs) {
            if (ch.by || p.seated) continue;
            if (U.dist(p.x, p.y, ch.x, ch.y - 10) < 38) {
              ch.by = p; p.seated = ch; p.squish = 0.4; p.fromX = p.x; p.fromY = p.y; p.sitT = 0;
              g.sfx('good'); g.fx.burst(ch.x, ch.y - 20, [p.color.main, p.color.light, '#fff'], 14, { speed: 220, life: 0.5, shape: 'star' });
            }
          }
        }
        separate(free, 28, 0.9);
        for (const p of alive) if (p.seated) { p.sitT += dt; const k = Math.min(1, p.sitT * 8); p.x = U.lerp(p.fromX, p.seated.x, k); p.y = U.lerp(p.fromY, p.seated.y - 22, k); p.squish = Math.max(0, p.squish - dt); }
        const left = alive.filter((p) => !p.seated);
        if (s.chairs.every((ch) => ch.by) || s.pt > 6) {
          if (s.pt > 6 && left.length > 1) { // nobody claimed in time: farthest players go
            left.sort((a, b) => U.dist(a.x, a.y, MC.CX, MC.CY) - U.dist(b.x, b.y, MC.CX, MC.CY));
            left.slice(1).forEach((p) => g.eliminate(p));
          } else left.forEach((p) => g.eliminate(p));
          s.msg = left.length === 1 ? left[0].name + ' is OUT!' : 'OUT!';
          s.phase = 'result'; s.pt = 0; g.sfx('lose'); g.shake(8);
        }
      } else if (s.phase === 'result') {
        for (const p of alive) { p.squish = 0; }
        if (s.pt > 1.6 && alive.length > 1) {
          s.phase = 'reset'; s.pt = 0; s.round++;
          alive.forEach((p, k) => { p.fromX = p.x; p.fromY = p.y; p.ang = -PI / 2 + k * TAU / alive.length; p.seated = null; });
          s.chairs = [];
        }
      } else if (s.phase === 'reset') {
        const k = U.easeInOut(Math.min(1, s.pt / 1.1));
        for (const p of alive) { p.x = U.lerp(p.fromX, MC.CX + Math.cos(p.ang) * MC.RING, k); p.y = U.lerp(p.fromY, MC.CY + Math.sin(p.ang) * MC.RING * 0.85, k); p.walk += dt * 6; }
        if (s.pt > 1.1) {
          placeChairs(s, alive.length - 1); g.sfx('pop');
          s.phase = 'music'; s.pt = 0; s.music = U.rand(3, 7.5); s.beat = 0; s.msg = '';
        }
      }
      for (let i = s.notes.length - 1; i >= 0; i--) { const n = s.notes[i]; n.x += n.vx * dt; n.y += n.vy * dt + Math.sin(g.t * 4 + i) * 0.6; n.life -= dt; if (n.life <= 0) s.notes.splice(i, 1); }
      for (const p of g.players) p.score = p.out ? 0 : p.seated ? 2 : 1;
    },
    bot(g, p, dt) {
      const s = g.state;
      const sk = g.botSkill;
      if (s.phase === 'music') {
        // Easy just dances. A good bot lingers where the ring passes closest to a chair (dance
        // slow there, hurry past the far bits) and dances on the inside of the ring
        if (sk < 0.5 || !s.chairs.length) return { x: Math.sin(g.t * 0.7 + p.i * 2) * 0.6, y: 0 };
        const near = (ang) => { const x = MC.CX + Math.cos(ang) * (MC.RING - 20), y = MC.CY + Math.sin(ang) * (MC.RING - 20) * 0.85; let d = 1e9; for (const ch of s.chairs) d = Math.min(d, U.dist(x, y, ch.x, ch.y - 10)); return d; };
        const here = near(p.ang), ahead = near(p.ang + 0.25);
        const k = (sk - 0.5) * 2;
        return { x: (here <= ahead ? -1 : 1) * k + Math.sin(g.t * 0.7 + p.i * 2) * 0.6 * (1 - k), y: -k };
      }
      if (s.phase !== 'scramble' || p.seated) return { x: 0, y: 0 };
      // each bot's own reaction to the music stopping (Easy is slow and sometimes zones out)
      if (p.rRound !== s.round) { p.rRound = s.round; p.rT = U.lerp(0.7, 0.1, sk) * U.rand(0.8, 1.25) + (Math.random() < U.lerp(0.3, 0, sk) ? U.rand(0.2, 0.5) : 0); p.mc = null; }
      if (s.pt < p.rT) return { x: 0, y: 0 };
      const free = s.chairs.filter((ch) => !ch.by);
      if (!free.length) return { x: 0, y: 0 };
      if (!p.mc || p.mc.by || g.chance(U.lerp(0.4, 4, sk), dt)) {
        let best = null, bd = 1e9;
        for (const ch of free) {
          const d = U.dist(p.x, p.y, ch.x, ch.y);
          let rival = 1e9; for (const q of g.alive()) if (q !== p && !q.seated) rival = Math.min(rival, U.dist(q.x, q.y, ch.x, ch.y));
          // Expert skips chairs a rival will reach first; Easy just picks one (sometimes the wrong one)
          const sc = d + (rival < d * 0.85 && free.length > 1 ? 250 * sk : 0) + Math.random() * U.lerp(200, 0, sk);
          if (sc < bd) { bd = sc; best = ch; }
        }
        p.mc = best;
      }
      const mv = g.steer(p, p.mc.x, p.mc.y - 10, U.lerp(1.0, 0.2, sk));
      const e = U.lerp(0.8, 1, sk);
      return { x: mv.x * e, y: mv.y * e };
    },
    hudText(g, p) { return p.out ? 'OUT' : p.seated ? 'SITTING' : 'DANCING'; },
    draw(g, c) {
      const s = g.state;
      g.bg(c, '#12052b', '#3d0a5c');
      // dance floor tiles
      const lit = s.phase === 'music';
      for (let y = 150; y < H; y += 58) for (let x = 0; x < W; x += 80) {
        const ix = x / 80 | 0, iy = (y - 150) / 58 | 0;
        const on = lit && (ix + iy + s.beats) % 3 === 0;
        c.fillStyle = on ? ['#ff4d6d', '#3fa7ff', '#4ee07a', '#ffcf33'][(ix + iy * 2) % 4] : ((ix + iy) % 2 ? '#2a1450' : '#22103f');
        c.globalAlpha = on ? 0.55 : 1; c.fillRect(x + 2, y + 2, 76, 54); c.globalAlpha = 1;
      }
      // spotlight beams
      c.save(); c.globalCompositeOperation = 'lighter';
      for (let i = 0; i < 4; i++) {
        const ox = i < 2 ? 0 : W, a = PI / 2 + (i < 2 ? -0.6 : 0.6) + Math.sin(g.t * (0.7 + i * 0.2) + i) * 0.45;
        c.fillStyle = ['rgba(255,80,160,0.09)', 'rgba(80,160,255,0.09)', 'rgba(255,220,80,0.09)', 'rgba(100,255,160,0.09)'][i];
        c.beginPath(); c.moveTo(ox, 90); c.lineTo(ox + Math.cos(a - 0.12) * 1100, 90 + Math.sin(a - 0.12) * 1100); c.lineTo(ox + Math.cos(a + 0.12) * 1100, 90 + Math.sin(a + 0.12) * 1100); c.fill();
      }
      c.restore();
      // stage rug
      c.fillStyle = 'rgba(200,30,80,0.35)'; c.beginPath(); c.ellipse(MC.CX, MC.CY + 10, 300, 255, 0, 0, TAU); c.fill();
      c.strokeStyle = 'rgba(255,215,0,0.45)'; c.lineWidth = 4; c.setLineDash([16, 10]); c.lineDashOffset = -g.t * 30;
      c.beginPath(); c.ellipse(MC.CX, MC.CY, MC.RING, MC.RING * 0.85, 0, 0, TAU); c.stroke(); c.setLineDash([]);
      // gramophone
      c.save(); c.translate(150, 210);
      c.fillStyle = '#5d2e0f'; U.roundRect(c, -40, 10, 80, 44, 8); c.fill();
      c.fillStyle = '#333'; c.beginPath(); c.ellipse(0, 10, 36, 9, 0, 0, TAU); c.fill();
      c.strokeStyle = '#c9a227'; c.lineWidth = 5; c.beginPath(); c.moveTo(10, 8); c.lineTo(26, -30); c.stroke();
      const pulse = lit ? 1 + Math.abs(Math.sin(g.t * 10.5)) * 0.08 : 1;
      c.scale(pulse, pulse);
      const hg = c.createLinearGradient(20, -90, 80, -20); hg.addColorStop(0, '#ffe680'); hg.addColorStop(1, '#b8860b');
      c.fillStyle = hg; c.beginPath(); c.moveTo(22, -26); c.lineTo(30, -36); c.quadraticCurveTo(50, -110, 100, -84); c.quadraticCurveTo(80, -40, 22, -26); c.fill();
      c.restore();
      for (const n of s.notes) { c.globalAlpha = Math.min(1, n.life); g.text(c, n.ch, n.x, n.y, { size: 34, color: n.col, stroke: '#12052b', strokeWidth: 5 }); }
      c.globalAlpha = 1;
      // chairs + players in depth order
      const items = [];
      for (const ch of s.chairs) items.push({ y: ch.y, ch });
      for (const p of g.players) if (!p.out) items.push({ y: p.seated ? p.seated.y + 1 : p.y + 18, p });
      items.sort((a, b) => a.y - b.y);
      for (const it of items) {
        if (it.ch) { drawChair(c, it.ch, s.phase === 'scramble' && !it.ch.by, g.t); continue; }
        const p = it.p;
        const mood = p.seated ? 'grin' : s.phase === 'scramble' ? 'wow' : s.phase === 'result' ? 'sad' : 'happy';
        g.blob(c, p, p.x, p.y - (p.hop || 0), 30, { look: U.norm(p.vx, p.vy), walk: p.walk, mood, squash: p.seated ? 0.12 : (s.phase === 'music' ? Math.sin(g.t * 21) * 0.07 : 0), feet: !p.seated, shadow: !p.seated });
      }
      if (s.phase === 'music') {
        g.text(c, '♪ DANCE! ♪', W / 2, 120, { size: 30, color: '#ffcf33' });
      } else if (s.phase === 'scramble') {
        g.text(c, 'FIND A CHAIR!', W / 2, 120, { size: 34 + Math.sin(g.t * 20) * 3, color: '#ff4d6d' });
      } else if (s.phase === 'result' && s.msg) {
        g.text(c, s.msg, W / 2, 120, { size: 40, color: '#fff' });
      } else if (s.phase === 'reset') {
        g.text(c, 'ROUND ' + s.round, W / 2, 120, { size: 36, color: '#4ee07a' });
      }
      g.vignette(c, 0.5);
    },
  });

  // ===================================================================== MOLE WHACK
  const MW = { COLS: 5, ROWS: 3, X0: 240, DX: 200, Y0: 268, DY: 148 };
  function moleHoles() {
    const hs = [];
    for (let r = 0; r < MW.ROWS; r++) for (let q = 0; q < MW.COLS; q++) hs.push({ x: MW.X0 + q * MW.DX, y: MW.Y0 + r * MW.DY, row: r, m: null });
    return hs;
  }
  function drawMole(c, m, x, y, t) {
    const h = m.h;
    const by = y - h * 62 + 18;
    c.save(); c.translate(x, by);
    if (m.kind === 'bunny') {
      c.fillStyle = '#f5f5f5';
      c.save(); c.rotate(-0.15); U.roundRect(c, -24, -76, 16, 50, 8); c.fill(); c.restore();
      c.save(); c.rotate(0.15); U.roundRect(c, 8, -76, 16, 50, 8); c.fill(); c.restore();
      c.fillStyle = '#ffb3c6'; c.save(); c.rotate(-0.15); U.roundRect(c, -20, -70, 8, 38, 4); c.fill(); c.restore(); c.save(); c.rotate(0.15); U.roundRect(c, 12, -70, 8, 38, 4); c.fill(); c.restore();
      const gr = c.createRadialGradient(-10, -14, 4, 0, 0, 40); gr.addColorStop(0, '#fff'); gr.addColorStop(1, '#d9d9e3');
      c.fillStyle = gr; c.beginPath(); c.ellipse(0, 6, 36, 40, 0, 0, TAU); c.fill();
      c.fillStyle = '#ff8fab'; c.beginPath(); c.arc(0, 4, 5, 0, TAU); c.fill();
      c.fillStyle = 'rgba(255,140,170,0.45)'; c.beginPath(); c.arc(-20, 10, 7, 0, TAU); c.arc(20, 10, 7, 0, TAU); c.fill();
    } else {
      const gold = m.kind === 'gold';
      const gr = c.createRadialGradient(-12, -16, 4, 0, 0, 44);
      gr.addColorStop(0, gold ? '#fff6b0' : '#a1785c'); gr.addColorStop(1, gold ? '#d49b00' : '#5d4037');
      c.fillStyle = gr; c.beginPath(); c.ellipse(0, 6, 38, 44, 0, 0, TAU); c.fill();
      c.fillStyle = gold ? '#ffe9a3' : '#d7b899'; c.beginPath(); c.ellipse(0, 14, 20, 16, 0, 0, TAU); c.fill();
      c.fillStyle = '#ff6f91'; c.beginPath(); c.ellipse(0, 4, 8, 6, 0, 0, TAU); c.fill();
      c.fillStyle = '#fff'; c.fillRect(-6, 18, 5, 8); c.fillRect(1, 18, 5, 8);
      c.fillStyle = gold ? '#a06a00' : '#3e2723'; c.beginPath(); c.ellipse(-30, 30, 11, 7, 0.5, 0, TAU); c.ellipse(30, 30, 11, 7, -0.5, 0, TAU); c.fill();
    }
    // eyes
    c.strokeStyle = '#1a1a2e'; c.fillStyle = '#1a1a2e'; c.lineWidth = 3; c.lineCap = 'round';
    for (const sx of [-14, 14]) {
      if (m.hit) { c.beginPath(); c.moveTo(sx - 5, -14); c.lineTo(sx + 5, -6); c.moveTo(sx + 5, -14); c.lineTo(sx - 5, -6); c.stroke(); }
      else { c.beginPath(); c.arc(sx, -10, 5, 0, TAU); c.fill(); c.fillStyle = '#fff'; c.beginPath(); c.arc(sx - 1.5, -12, 1.8, 0, TAU); c.fill(); c.fillStyle = '#1a1a2e'; }
    }
    if (m.kind === 'gold') { c.fillStyle = '#fff'; const a = t * 5; c.beginPath(); c.arc(Math.cos(a) * 30, -30 + Math.sin(a) * 10, 3, 0, TAU); c.fill(); }
    if (m.hit) for (let i = 0; i < 3; i++) { const a = t * 7 + i * TAU / 3; c.fillStyle = '#ffe27a'; c.beginPath(); c.arc(Math.cos(a) * 28, -44 + Math.sin(a) * 6, 4, 0, TAU); c.fill(); }
    c.restore();
  }
  MM.register({
    id: 'mole-whack', name: 'Mole Whack', emoji: '🔨', hue: 100,
    tag: 'Bonk the moles, spare the bunny!',
    desc: 'Moles pop out of the garden. Move your hammer over one and WHACK it before it hides! Golden moles are worth 3. Hit the bunny and you lose 3 points.',
    controls: 'Move = hammer · Action = WHACK',
    goal: 'Most mole points wins!',
    duration: 30, rankBy: 'score',
    init(g) {
      const s = g.state; s.holes = moleHoles(); s.spawn = 0.3; s.flowers = [];
      for (let i = 0; i < 26; i++) s.flowers.push({ x: U.rand(20, W - 20), y: U.rand(190, 700), col: ['#ff6fb5', '#fff', '#ffcf33', '#c77dff'][i % 4], ph: U.rand(0, 6) });
      g.spawnRow(640, 260, W - 260).forEach((pt, k) => Object.assign(g.players[k], { x: pt.x, y: pt.y, vx: 0, vy: 0, cd: 0, swing: 0, stun: 0, tgt: null, wait: 0, delay: 0 }));
    },
    update(g, dt) {
      const s = g.state, n = g.players.length;
      s.spawn -= dt;
      const up = s.holes.filter((h) => h.m).length;
      if (s.spawn <= 0 && up < 2 + n) {
        s.spawn = U.rand(0.25, 0.55) * (4 / (n + 2)) * (1 - Math.min(0.3, g.t * 0.01));
        const empty = s.holes.filter((h) => !h.m);
        if (empty.length) {
          const h = U.choice(empty), r = Math.random();
          h.m = { kind: r < 0.1 ? 'gold' : r < 0.27 ? 'bunny' : 'mole', t: 0, dur: U.rand(0.9, 1.5) - Math.min(0.3, g.t * 0.01), h: 0, hit: false, ht: 0 };
          if (h.m.kind === 'gold') h.m.dur *= 0.8;
        }
      }
      for (const h of s.holes) {
        const m = h.m; if (!m) continue;
        m.t += dt;
        if (m.hit) { m.ht += dt; m.h = m.ht < 0.25 ? m.h : Math.max(0, m.h - dt * 6); if (m.ht > 0.45) h.m = null; continue; }
        m.h = m.t < 0.15 ? U.easeOutBack(m.t / 0.15) : m.t > m.dur - 0.15 ? Math.max(0, (m.dur - m.t) / 0.15) : 1;
        if (m.t >= m.dur) h.m = null;
      }
      for (const p of g.players) {
        p.stun -= dt; p.cd -= dt; p.swing = Math.max(0, p.swing - dt);
        walk(g, p, dt, { acc: 5200, drag: 9, box: { x: 40, y: 140, w: W - 80, h: 560 }, pad: 10 });
        if (p.in.ap && p.cd <= 0 && p.stun <= 0) {
          p.cd = 0.3; p.swing = 0.16;
          let hitAny = false;
          for (const h of s.holes) {
            const m = h.m;
            if (!m || m.hit || m.h < 0.45) continue;
            if (Math.abs(p.x - h.x) < 58 && p.y > h.y - 105 && p.y < h.y + 30) {
              m.hit = true; m.ht = 0; hitAny = true;
              const v = m.kind === 'gold' ? 3 : m.kind === 'bunny' ? -3 : 1;
              g.addScore(p, v, { x: h.x, y: h.y - 90 });
              if (v < 0) { g.sfx('bad'); g.fx.text(h.x, h.y - 130, 'NOT THE BUNNY!', '#ffb3c6', 26); p.stun = 0.8; g.shake(5); g.fx.burst(h.x, h.y - 40, ['#ffb3c6', '#fff'], 14, { speed: 200, life: 0.6, shape: 'star' }); }
              else {
                g.sfx(v === 3 ? 'win' : 'hit'); g.shake(v === 3 ? 9 : 5);
                g.fx.burst(h.x, h.y - 40, v === 3 ? ['#ffe27a', '#fff', '#ffb703'] : ['#fff', '#ffe27a', p.color.light], 16 + v * 6, { speed: 300, life: 0.5, gravity: 200, shape: 'star' });
                g.fx.ring(h.x, h.y - 40, p.color.light, 60);
              }
              break;
            }
          }
          if (!hitAny) { g.sfx('tick'); g.fx.burst(p.x, p.y, ['#8d6e63', '#a1887f', '#6d4c41'], 6, { speed: 140, life: 0.4, gravity: 400, angle: -PI / 2, spread: 1 }); }
        }
      }
    },
    bot(g, p, dt) {
      const s = g.state;
      if (g.chance(0.8, dt)) p.careless = Math.random() < (1 - g.botSkill) * 0.4;
      const valid = (h) => h && h.m && !h.m.hit && (h.m.kind !== 'bunny' || p.careless);
      if (!valid(p.tgt)) {
        p.tgt = null; let bv = -1e9;
        for (const h of s.holes) {
          if (!valid(h)) continue;
          const d = U.dist(p.x, p.y, h.x, h.y - 40), left = h.m.dur - h.m.t;
          if (d / 520 + 0.2 > left) continue;
          let rival = 1e9; for (const q of g.players) if (q !== p) rival = Math.min(rival, U.dist(q.x, q.y, h.x, h.y - 40));
          const sc = (h.m.kind === 'gold' ? 3 : 1) * 120 - d * 0.35 - (rival < d * 0.6 ? 90 : 0);
          if (sc > bv) { bv = sc; p.tgt = h; }
        }
        p.wait = 0; p.delay = g.reaction() * 0.55;
      }
      if (!p.tgt) return g.steer(p, W / 2 + Math.sin(g.t * 0.6 + p.i * 1.7) * 300, 400 + Math.cos(g.t * 0.5 + p.i) * 120, 0.4);
      const h = p.tgt, tx = h.x, ty = h.y - 40;
      const mv = steerFrom(g, p, p.x, p.y, tx, ty, 0.5);
      let a = false;
      if (U.dist(p.x, p.y, tx, ty) < 34) { p.wait += dt; a = p.wait > p.delay && h.m.h > 0.55 && p.cd <= 0; }
      return { x: mv.x, y: mv.y, a };
    },
    draw(g, c) {
      const s = g.state;
      g.bg(c, '#7fd3ff', '#d6f3ff');
      cloud(c, wrapX(g.t * 20, W + 300) - 150, 110, 0.9); cloud(c, wrapX(g.t * 12 + 600, W + 300) - 150, 140, 0.7);
      // lawn with stripes
      const lg = c.createLinearGradient(0, 170, 0, H); lg.addColorStop(0, '#7ccf4f'); lg.addColorStop(1, '#3e8e2a');
      c.fillStyle = lg; c.fillRect(0, 170, W, H - 170);
      c.fillStyle = 'rgba(255,255,255,0.06)'; for (let x = 0; x < W; x += 120) c.fillRect(x, 170, 60, H - 170);
      // fence
      for (let x = 0; x < W; x += 36) {
        c.fillStyle = '#fff8e7'; c.beginPath(); c.moveTo(x + 4, 196); c.lineTo(x + 4, 150); c.lineTo(x + 16, 138); c.lineTo(x + 28, 150); c.lineTo(x + 28, 196); c.fill();
      }
      c.fillStyle = '#e8dcc0'; c.fillRect(0, 156, W, 8); c.fillRect(0, 180, W, 8);
      for (const f of s.flowers) {
        const sw = Math.sin(g.t * 2 + f.ph) * 3;
        c.strokeStyle = '#2e7d32'; c.lineWidth = 2; c.beginPath(); c.moveTo(f.x, f.y); c.lineTo(f.x + sw, f.y - 12); c.stroke();
        c.fillStyle = f.col; for (let i = 0; i < 5; i++) { c.beginPath(); c.arc(f.x + sw + Math.cos(i * 1.256) * 4, f.y - 12 + Math.sin(i * 1.256) * 4, 3, 0, TAU); c.fill(); }
        c.fillStyle = '#ffcf33'; c.beginPath(); c.arc(f.x + sw, f.y - 12, 2, 0, TAU); c.fill();
      }
      // holes + moles row by row
      for (const h of s.holes) {
        c.fillStyle = '#6d4c41'; c.beginPath(); c.ellipse(h.x, h.y + 6, 74, 28, 0, 0, TAU); c.fill();
        c.fillStyle = '#8d6e63'; c.beginPath(); c.ellipse(h.x, h.y + 2, 68, 24, 0, 0, TAU); c.fill();
        c.fillStyle = '#1b0f0a'; c.beginPath(); c.ellipse(h.x, h.y, 54, 17, 0, 0, TAU); c.fill();
        if (h.m && h.m.h > 0.01) {
          if (h.m.kind === 'gold') drawGlow(c, '255,220,100', 70, h.x, h.y - 40, 0.6 * h.m.h);
          c.save(); c.beginPath(); c.rect(h.x - 80, h.y - 160, 160, 160); c.ellipse(h.x, h.y, 54, 17, 0, 0, PI); c.clip();
          drawMole(c, h.m, h.x, h.y, g.t);
          c.restore();
        }
        c.fillStyle = '#7a5444'; c.beginPath(); c.ellipse(h.x, h.y + 4, 56, 12, 0, 0.1, PI - 0.1); c.lineTo(h.x - 54, h.y + 2); c.fill();
      }
      // hammers
      for (const p of g.players) {
        c.strokeStyle = p.color.light; c.globalAlpha = 0.6; c.lineWidth = 3; c.beginPath(); c.ellipse(p.x, p.y + 8, 30, 11, 0, 0, TAU); c.stroke(); c.globalAlpha = 1;
        const k = p.swing > 0 ? p.swing / 0.16 : 0;
        const rot = p.swing > 0 ? -0.2 + (1 - k) * 0.9 - 0.7 * k : -0.9 + Math.sin(g.t * 3 + p.i) * 0.05;
        c.save(); c.translate(p.x + 52, p.y + 30); c.rotate(rot);
        c.fillStyle = '#8d5a2b'; U.roundRect(c, -6, -78, 12, 80, 5); c.fill();
        const hg = c.createLinearGradient(0, -104, 0, -72); hg.addColorStop(0, p.color.light); hg.addColorStop(1, p.color.dark);
        c.fillStyle = hg; U.roundRect(c, -38, -104, 76, 36, 10); c.fill();
        c.strokeStyle = p.color.dark; c.lineWidth = 3; c.stroke();
        c.fillStyle = 'rgba(255,255,255,0.5)'; c.fillRect(-30, -98, 50, 6);
        c.restore();
        g.blob(c, p, p.x + 64, p.y + 46, 16, { mood: p.stun > 0 ? 'dizzy' : p.swing > 0 ? 'angry' : 'happy', look: { x: -1, y: -1 }, feet: false, shadow: false });
        if (p.stun > 0) stunStars(g, c, { x: p.x + 64 }, p.y + 22);
      }
    },
  });

  // ===================================================================== FIREFLY NIGHT
  function newFly(s, ps) {
    let x = 0, y = 0;
    for (let k = 0; k < 12; k++) {
      x = U.rand(80, W - 80); y = U.rand(170, 650);
      if (!ps || ps.every((p) => U.dist(p.x, p.y, x, y) > 260)) break;
    }
    const per = U.rand(2.4, 3.8);
    // fresh flies start in their dark phase so nobody can camp a spawn
    s.flies.push({ x, y, a: U.rand(0, TAU), sp: U.rand(40, 70), ph: ps ? per * 0.62 - s.t : U.rand(0, 5), per, seed: U.rand(0, 100), gold: false });
  }
  function flyLit(f, t) { return f.gold || ((t + f.ph) % f.per) / f.per < 0.6; }
  MM.register({
    id: 'firefly-night', name: 'Firefly Night', emoji: '✨', hue: 230,
    tag: 'Catch the glowing fireflies!',
    desc: 'It is a warm summer night. Fireflies blink on and off in the meadow: you can only catch one while it glows! Swing your net to grab them from further away. The golden firefly is worth 3.',
    controls: 'Move · Action = SWING NET',
    goal: 'Most fireflies in your jar wins!',
    duration: 30, rankBy: 'score',
    init(g) {
      const s = g.state; s.flies = []; s.goldT = 6; s.stars = [];
      s.t = 0; for (let i = 0; i < 10 + g.players.length * 2; i++) newFly(s, null);
      for (let i = 0; i < 70; i++) s.stars.push({ x: U.rand(0, W), y: U.rand(80, 320), r: U.rand(0.8, 2.2), ph: U.rand(0, 6) });
      g.spawnRing(W / 2, H / 2 + 60, 200).forEach((pt, k) => Object.assign(g.players[k], { x: pt.x, y: pt.y, vx: 0, vy: 0, net: 0, cd: 0, walk: 0, squish: 0, face: 1 }));
    },
    update(g, dt) {
      const s = g.state;
      s.t = g.t; s.goldT -= dt;
      if (s.goldT <= 0 && !s.flies.some((f) => f.gold)) {
        s.goldT = U.rand(6, 9);
        s.flies.push({ x: U.rand(200, W - 200), y: U.rand(200, 600), a: U.rand(0, TAU), sp: 150, ph: 0, per: 1, seed: U.rand(0, 100), gold: true, life: 6 });
        g.sfx('ding'); g.fx.text(W / 2, 140, 'GOLDEN FIREFLY!', '#ffe27a', 30);
      }
      for (const p of g.players) {
        walk(g, p, dt, { acc: 1600, drag: 4.8, box: { x: 40, y: 130, w: W - 80, h: 560 } });
        if (Math.abs(p.vx) > 20) p.face = Math.sign(p.vx);
        p.cd -= dt; p.net = Math.max(0, p.net - dt);
        if (p.in.ap && p.cd <= 0) { p.cd = 0.75; p.net = 0.28; g.sfx('whoosh'); }
      }
      separate(g.players, 28, 0.5);
      for (let i = s.flies.length - 1; i >= 0; i--) {
        const f = s.flies[i];
        f.a += Math.sin(g.t * 1.3 + f.seed) * dt * 2.2;
        let sp = f.sp;
        let near = null, nd = f.gold ? 200 : 115;
        for (const p of g.players) { const d = U.dist(p.x, p.y, f.x, f.y); if (d < nd) { nd = d; near = p; } }
        if (near) {
          const away = Math.atan2(f.y - near.y, f.x - near.x);
          let da = ((away - f.a + PI * 3) % TAU) - PI; f.a += da * dt * (f.gold ? 5 : 2.5); sp *= f.gold ? 1.3 : 1.6;
        }
        f.x += Math.cos(f.a) * sp * dt; f.y += Math.sin(f.a) * sp * dt;
        if (f.x < 60 || f.x > W - 60) { f.a = PI - f.a; f.x = U.clamp(f.x, 60, W - 60); }
        if (f.y < 150 || f.y > 670) { f.a = -f.a; f.y = U.clamp(f.y, 150, 670); }
        if (f.gold) { f.life -= dt; if (f.life <= 0) { s.flies.splice(i, 1); continue; } }
        if (!flyLit(f, g.t)) continue;
        for (const p of g.players) {
          const reach = p.net > 0 ? 84 : 34;
          const nx = p.net > 0 ? p.x + p.face * 34 : p.x, ny = p.net > 0 ? p.y - 20 : p.y;
          if (U.dist(nx, ny, f.x, f.y) < reach) {
            const v = f.gold ? 3 : 1;
            g.addScore(p, v, { x: f.x, y: f.y - 24 }); p.squish = 0.3;
            g.sfx(f.gold ? 'win' : 'coin'); g.fx.sparkle(f.x, f.y, f.gold ? '#ffe27a' : '#d4ff6a', f.gold ? 26 : 10);
            if (f.gold) { g.fx.ring(f.x, f.y, '#ffe27a', 80); g.shake(6); }
            s.flies.splice(i, 1);
            if (!f.gold) newFly(s, g.players);
            break;
          }
        }
      }
    },
    bot(g, p, dt) {
      const s = g.state;
      let best = null, bv = -1e9;
      for (const f of s.flies) {
        const lit = flyLit(f, g.t);
        const d = U.dist(p.x, p.y, f.x, f.y);
        let rival = 1e9; for (const q of g.players) if (q !== p) rival = Math.min(rival, U.dist(q.x, q.y, f.x, f.y));
        const sc = (f.gold ? 3 : 1) * 140 - d - (lit ? 0 : 120 * g.botSkill) - (rival < d * 0.5 ? 120 : 0);
        if (sc > bv) { bv = sc; best = f; }
      }
      if (!best) return { x: 0, y: 0 };
      const lead = 0.35 * g.botSkill;
      const mv = g.steer(p, best.x + Math.cos(best.a) * best.sp * lead, best.y + Math.sin(best.a) * best.sp * lead);
      const d = U.dist(p.x + p.face * 34, p.y - 20, best.x, best.y);
      return Object.assign(mv, { a: d < 80 && flyLit(best, g.t) && g.chance(2 + 5 * g.botSkill, dt) });
    },
    draw(g, c) {
      const s = g.state;
      g.bg(c, '#050a24', '#1b1446');
      for (const st of s.stars) { c.fillStyle = `rgba(255,255,255,${0.35 + 0.35 * Math.sin(g.t * 2 + st.ph)})`; c.fillRect(st.x, st.y, st.r, st.r); }
      drawGlow(c, '200,210,255', 120, 1080, 160, 0.5);
      c.fillStyle = '#f4f1de'; c.beginPath(); c.arc(1080, 160, 44, 0, TAU); c.fill();
      c.fillStyle = 'rgba(200,190,160,0.5)'; c.beginPath(); c.arc(1066, 150, 9, 0, TAU); c.arc(1094, 174, 6, 0, TAU); c.fill();
      // hills
      c.fillStyle = '#10183b'; c.beginPath(); c.moveTo(0, 340);
      for (let x = 0; x <= W; x += 40) c.lineTo(x, 300 + Math.sin(x * 0.005 + 2) * 50); c.lineTo(W, H); c.lineTo(0, H); c.fill();
      // tree silhouettes
      c.fillStyle = '#0a1028';
      for (const tx of [90, 330, 960, 1200]) { c.fillRect(tx - 8, 230, 16, 120); c.beginPath(); c.arc(tx, 220, 52, 0, TAU); c.arc(tx - 34, 250, 38, 0, TAU); c.arc(tx + 34, 250, 38, 0, TAU); c.fill(); }
      const mg = c.createLinearGradient(0, 330, 0, H); mg.addColorStop(0, '#13304a'); mg.addColorStop(1, '#0c2a1f');
      c.fillStyle = mg; c.beginPath(); c.moveTo(0, 360);
      for (let x = 0; x <= W; x += 40) c.lineTo(x, 345 + Math.sin(x * 0.008) * 18); c.lineTo(W, H); c.lineTo(0, H); c.fill();
      // lantern light pools
      c.save(); c.globalCompositeOperation = 'lighter';
      for (const p of g.players) drawGlow(c, '255,190,90', 130, p.x + p.face * 26, p.y - 4, 0.28 + Math.min(0.25, p.score * 0.012));
      c.restore();
      // fireflies
      c.save(); c.globalCompositeOperation = 'lighter';
      for (const f of s.flies) {
        const lit = flyLit(f, g.t);
        if (f.gold) { drawGlow(c, '255,215,80', 46, f.x, f.y, 0.9); continue; }
        const k = lit ? 0.75 + 0.25 * Math.sin(g.t * 12 + f.seed) : 0.12;
        drawGlow(c, '190,255,90', lit ? 30 : 10, f.x, f.y, k);
      }
      c.restore();
      for (const f of s.flies) {
        const lit = flyLit(f, g.t);
        c.fillStyle = f.gold ? '#fff6b0' : lit ? '#f4ffb0' : 'rgba(120,140,60,0.6)';
        c.beginPath(); c.arc(f.x, f.y, f.gold ? 6 : lit ? 4 : 2.5, 0, TAU); c.fill();
        if (f.gold || lit) { c.fillStyle = 'rgba(255,255,255,0.35)'; const fl = Math.sin(g.t * 40 + f.seed) * 3; c.beginPath(); c.ellipse(f.x - 4, f.y - 4, 4, 2 + fl * 0.3, -0.5, 0, TAU); c.ellipse(f.x + 4, f.y - 4, 4, 2 - fl * 0.3, 0.5, 0, TAU); c.fill(); }
      }
      // players with nets and jars
      for (const p of g.players.slice().sort((a, b) => a.y - b.y)) {
        g.blob(c, p, p.x, p.y, 28, { look: { x: p.face, y: -0.3 }, walk: p.walk, mood: p.net > 0 ? 'wow' : p.squish > 0.1 ? 'grin' : 'happy', squash: p.squish * 0.4 });
        // jar
        const jx = p.x - p.face * 30, jy = p.y + 4;
        drawGlow(c, '200,255,110', 26, jx, jy, Math.min(1, 0.2 + p.score * 0.08));
        c.strokeStyle = 'rgba(220,240,255,0.8)'; c.lineWidth = 2; U.roundRect(c, jx - 9, jy - 12, 18, 24, 5); c.stroke();
        c.fillStyle = p.color.main; c.fillRect(jx - 10, jy - 15, 20, 5);
        // net
        const a = p.net > 0 ? -1.6 + (1 - p.net / 0.28) * 2.2 : -0.6;
        const ang = p.face > 0 ? a : PI - a;
        const hx = p.x + p.face * 18, hy = p.y - 6;
        const ex = hx + Math.cos(ang) * 50, ey = hy + Math.sin(ang) * 50;
        c.strokeStyle = '#c8a26a'; c.lineWidth = 4; c.beginPath(); c.moveTo(hx, hy); c.lineTo(ex, ey); c.stroke();
        c.strokeStyle = 'rgba(255,255,255,0.75)'; c.lineWidth = 2.5; c.beginPath(); c.arc(ex + Math.cos(ang) * 16, ey + Math.sin(ang) * 16, 16, 0, TAU); c.stroke();
        if (p.net > 0) { c.strokeStyle = 'rgba(255,255,255,0.3)'; c.lineWidth = 10; c.beginPath(); c.arc(p.x + p.face * 34, p.y - 20, 70, ang - 0.6, ang + 0.2); c.stroke(); }
      }
      // grass blades in front
      c.strokeStyle = '#0a2416'; c.lineWidth = 3;
      for (let x = 0; x < W; x += 14) { const sw = Math.sin(g.t * 1.6 + x * 0.05) * 6; c.beginPath(); c.moveTo(x, H); c.quadraticCurveTo(x + sw * 0.5, H - 18, x + sw, H - 30 - (x * 7) % 16); c.stroke(); }
    },
  });
  // ===================================================================== CANNON DUEL
  const CD = { GY: 612, G: 900, HP: 6 };
  function cdPivot(p) { const dir = Math.cos(p.ang) >= 0 ? 1 : -1; return { x: p.x + dir * 10, y: CD.GY - 104, dir }; }
  function cdFire(g, s, p) {
    const pv = cdPivot(p), v = 330 + p.pow * 820;
    s.balls.push({ x: pv.x + Math.cos(p.ang) * 48, y: pv.y - Math.sin(p.ang) * 48, vx: Math.cos(p.ang) * v, vy: -Math.sin(p.ang) * v, owner: p, trail: [] });
    p.recoil = 1; p.want = null; p.cd = 1.0;
    g.sfx('shoot'); g.shake(4);
    g.fx.burst(pv.x + Math.cos(p.ang) * 52, pv.y - Math.sin(p.ang) * 52, ['#fff', '#ffd166', '#aaa'], 14, { speed: 220, life: 0.45, gravity: -60, angle: -p.ang, spread: 0.5 });
  }
  function cdHit(g, s, q, b, x, y) {
    q.hp--; b.owner.dealt++; q.wob = 0.4;
    g.sfx('boom'); g.shake(10);
    g.fx.burst(x, y, ['#ff7b00', '#ffd000', '#6d6d6d', '#fff'], 30, { speed: 380, life: 0.6 });
    g.fx.burst(x, y, ['#9e9e9e', '#757575', '#bdbdbd'], 10, { speed: 300, life: 1, gravity: 900, shape: 'square', size: 8 });
    g.fx.ring(x, y, '#ffd166', 70);
    g.fx.text(q.x, CD.GY - 200, q.hp > 0 ? 'BOOM!' : 'CRUMBLE!', b.owner.color.light, 34);
    if (q.hp <= 0) { g.eliminate(q, { x: q.x, y: CD.GY - 70 }); g.flash('#ffb703', 0.25); }
  }
  function drawCastle(c, p, t) {
    const x = p.x, y = CD.GY, out = p.out;
    c.save(); c.translate(x + (p.wob > 0 ? Math.sin(t * 60) * p.wob * 8 : 0), y);
    if (out) {
      c.fillStyle = '#6d6d6d'; c.beginPath(); c.moveTo(-70, 0); c.lineTo(-50, -30); c.lineTo(-20, -18); c.lineTo(0, -40); c.lineTo(26, -22); c.lineTo(50, -34); c.lineTo(72, 0); c.fill();
      c.fillStyle = '#8d8d8d'; for (let i = 0; i < 6; i++) c.fillRect(-55 + i * 18, -14 - (i % 3) * 8, 14, 10);
      c.fillStyle = p.color.dark; c.fillRect(-4, -70, 4, 40); c.fillStyle = p.color.main; c.beginPath(); c.moveTo(0, -70); c.lineTo(22, -64); c.lineTo(0, -56); c.fill();
      c.restore(); return;
    }
    const sg = c.createLinearGradient(-60, -100, 60, 0); sg.addColorStop(0, '#d7d2c8'); sg.addColorStop(1, '#8f877b');
    c.fillStyle = sg; c.fillRect(-52, -92, 104, 92);
    for (let i = 0; i < 5; i++) c.fillRect(-52 + i * 23, -102, 13, 12);
    for (const tx of [-62, 38]) {
      c.fillStyle = sg; c.fillRect(tx, -124, 24, 124);
      c.fillStyle = p.color.main; c.beginPath(); c.moveTo(tx - 5, -124); c.lineTo(tx + 12, -156); c.lineTo(tx + 29, -124); c.fill();
      c.fillStyle = p.color.dark; c.fillRect(tx - 5, -126, 34, 5);
      c.fillStyle = '#3a3026'; c.fillRect(tx + 8, -104, 8, 14);
    }
    // flag
    c.strokeStyle = '#5d4037'; c.lineWidth = 3; c.beginPath(); c.moveTo(50, -156); c.lineTo(50, -186); c.stroke();
    c.fillStyle = p.color.light; c.beginPath(); c.moveTo(50, -186);
    for (let i = 0; i <= 6; i++) c.lineTo(50 + i * 5, -186 + Math.sin(t * 8 + i * 0.9) * 3 * (i / 6));
    for (let i = 6; i >= 0; i--) c.lineTo(50 + i * 5, -172 + Math.sin(t * 8 + i * 0.9) * 3 * (i / 6));
    c.fill();
    c.strokeStyle = 'rgba(60,50,40,0.35)'; c.lineWidth = 2;
    for (let r = 0; r < 5; r++) { c.beginPath(); c.moveTo(-52, -18 * r - 2); c.lineTo(52, -18 * r - 2); c.stroke(); }
    c.fillStyle = '#4e342e'; c.beginPath(); c.moveTo(-16, 0); c.lineTo(-16, -30); c.arc(0, -30, 16, PI, 0); c.lineTo(16, 0); c.fill();
    const dmg = CD.HP - p.hp;
    c.strokeStyle = '#2b2118'; c.lineWidth = 3;
    for (let i = 0; i < dmg; i++) { const ox = [-30, 24, -6, 34, -40][i], oy = [-70, -50, -84, -20, -30][i]; c.beginPath(); c.moveTo(ox, oy); c.lineTo(ox + 8, oy + 12); c.lineTo(ox + 2, oy + 20); c.lineTo(ox + 12, oy + 32); c.stroke(); }
    c.restore();
  }
  MM.register({
    id: 'cannon-duel', name: 'Cannon Duel', emoji: '💣', hue: 25,
    tag: 'Blast the other castles!',
    desc: 'Everyone has a castle and a cannon. Aim, HOLD Action to charge, and LET GO to fire! The power bar goes up and down, and the wind pushes your shots. Six hits and a castle crumbles.',
    controls: 'Left / Right = aim · Hold Action = charge, release = FIRE',
    goal: 'Last castle standing wins!',
    duration: 50, rankBy: 'survival',
    init(g) {
      const s = g.state; s.balls = []; s.wind = U.rand(-0.5, 0.5); s.windT = 8; s.clouds = [];
      for (let i = 0; i < 6; i++) s.clouds.push({ x: U.rand(0, W), y: U.rand(110, 260), k: U.rand(0.6, 1.2) });
      const n = g.players.length;
      g.spawnRow(CD.GY, n === 2 ? 210 : 140, n === 2 ? W - 210 : W - 140).forEach((pt, k) => {
        Object.assign(g.players[k], { x: pt.x, y: CD.GY, hp: CD.HP, ang: pt.x < W / 2 ? 0.95 : PI - 0.95, charging: false, ct: 0, pow: 0, cd: 1 + k * 0.35, dealt: 0, recoil: 0, wob: 0, want: null, tgt: null, wait: 0 });
      });
    },
    update(g, dt) {
      const s = g.state;
      s.windT -= dt;
      if (s.windT <= 0) { s.windT = 8; s.wind = U.rand(-1, 1); g.sfx('whoosh'); g.fx.text(W / 2, 200, 'WIND SHIFT!', '#e0f7ff', 26); }
      for (const cl of s.clouds) { cl.x += (8 + s.wind * 40) * dt; if (cl.x > W + 150) cl.x = -200; if (cl.x < -220) cl.x = W + 140; }
      for (const p of g.players) {
        p.wob = Math.max(0, p.wob - dt); p.recoil = Math.max(0, p.recoil - dt * 4);
        if (p.out) continue;
        p.cd -= dt;
        p.ang = U.clamp(p.ang - p.in.x * 1.5 * dt, 0.12, PI - 0.12);
        if (p.in.a && p.cd <= 0) {
          if (!p.charging) { p.charging = true; p.ct = 0; g.sfx('select'); }
          p.ct += dt; const m = (p.ct / 1.0) % 2; p.pow = m < 1 ? m : 2 - m;
        } else if (p.charging) { p.charging = false; cdFire(g, s, p); }
      }
      for (let i = s.balls.length - 1; i >= 0; i--) {
        const b = s.balls[i];
        b.vy += CD.G * dt; b.vx += s.wind * 120 * dt; b.x += b.vx * dt; b.y += b.vy * dt;
        b.trail.push(b.x, b.y); if (b.trail.length > 20) b.trail.splice(0, 2);
        let done = false;
        for (const q of g.players) {
          if (q.out || q === b.owner) continue;
          if (b.x > q.x - 62 && b.x < q.x + 62 && b.y > CD.GY - 128 && b.y < CD.GY) { cdHit(g, s, q, b, b.x, b.y); done = true; break; }
        }
        if (!done && b.y >= CD.GY) {
          done = true;
          let hit = null;
          for (const q of g.players) if (!q.out && q !== b.owner && Math.abs(q.x - b.x) < 80) hit = q;
          if (hit) cdHit(g, s, hit, b, b.x, CD.GY - 10);
          else { g.sfx('hit'); g.shake(4); g.fx.burst(b.x, CD.GY, ['#8d6e63', '#a1887f', '#5d4037', '#7cb342'], 18, { speed: 280, life: 0.6, gravity: 700, angle: -PI / 2, spread: 0.9 }); }
        }
        if (!done && (b.x < -80 || b.x > W + 80)) done = true;
        if (done) s.balls.splice(i, 1);
      }
      for (const p of g.players) p.score = p.hp * 100 + p.dealt;
    },
    bot(g, p, dt) {
      const s = g.state;
      const foes = g.alive().filter((q) => q !== p);
      if (!foes.length) return { x: 0, y: 0, a: false };
      if (!p.want || !p.tgt || p.tgt.out) {
        p.tgt = Math.random() < 0.3 ? foes.slice().sort((a, b) => Math.abs(a.x - p.x) - Math.abs(b.x - p.x))[0] : U.choice(foes);
        const pv = cdPivot(p);
        const dir = p.tgt.x > p.x ? 1 : -1;
        const a = U.rand(0.8, 1.05), h = 44;
        let D = Math.abs(p.tgt.x - pv.x) - 18, v = 600;
        for (let it = 0; it < 3; it++) {
          const T = (Math.abs(p.tgt.x - pv.x)) / (v * Math.cos(a));
          const shift = 0.5 * s.wind * 120 * T * T * dir * g.botSkill;
          const De = Math.max(80, D - shift);
          v = Math.sqrt(CD.G * De * De / (2 * Math.cos(a) ** 2 * (De * Math.tan(a) + h)));
        }
        const pow = U.clamp((v - 330) / 820 + U.rand(-1, 1) * (1 - g.botSkill) * 0.18, 0.02, 0.99);
        p.want = { ang: dir > 0 ? a : PI - a, pow };
        p.wait = g.reaction() + U.rand(0.5, 1.3);
      }
      const da = p.want.ang - p.ang;
      if (Math.abs(da) > 0.02) return { x: -Math.sign(da) * Math.min(1, Math.abs(da) * 5), y: 0, a: false };
      p.wait -= dt;
      if (p.wait > 0 || p.cd > 0) return { x: 0, y: 0, a: false };
      const rising = ((p.ct / 1.0) % 2) < 1;
      if (!p.charging) return { x: 0, y: 0, a: true };
      return { x: 0, y: 0, a: !(rising && p.pow >= p.want.pow) };
    },
    hudText(g, p) { return p.out ? 'OUT' : '♥'.repeat(Math.max(0, p.hp)); },
    draw(g, c) {
      const s = g.state;
      g.bg(c, '#3b2a6b', '#ffb37a');
      drawGlow(c, '255,200,120', 220, W / 2, 470, 0.7);
      c.fillStyle = '#ffe6a8'; c.beginPath(); c.arc(W / 2, 470, 80, 0, TAU); c.fill();
      for (const cl of s.clouds) cloud(c, cl.x, cl.y, cl.k, 'rgba(255,220,230,0.7)');
      c.fillStyle = '#6c4f9e'; c.beginPath(); c.moveTo(0, 520);
      for (let x = 0; x <= W; x += 80) c.lineTo(x, 430 + ((x * 37) % 120) - Math.abs(Math.sin(x * 0.004)) * 60); c.lineTo(W, CD.GY); c.lineTo(0, CD.GY); c.fill();
      c.fillStyle = '#4b3577'; c.beginPath(); c.moveTo(0, 560);
      for (let x = 0; x <= W; x += 60) c.lineTo(x, 520 + Math.sin(x * 0.01 + 1) * 30); c.lineTo(W, CD.GY); c.lineTo(0, CD.GY); c.fill();
      // ground
      const gg = c.createLinearGradient(0, CD.GY, 0, H); gg.addColorStop(0, '#6a4a2a'); gg.addColorStop(1, '#3e2a16');
      c.fillStyle = gg; c.fillRect(0, CD.GY, W, H - CD.GY);
      c.fillStyle = '#7cb342'; c.fillRect(0, CD.GY - 4, W, 14);
      c.fillStyle = '#9ccc65'; for (let x = 0; x < W; x += 18) { c.beginPath(); c.moveTo(x, CD.GY - 2); c.lineTo(x + 5, CD.GY - 12 - Math.sin(g.t * 2 + x) * 2); c.lineTo(x + 10, CD.GY - 2); c.fill(); }
      // wind sock
      c.save(); c.translate(W / 2, 120);
      c.strokeStyle = '#ddd'; c.lineWidth = 4; c.beginPath(); c.moveTo(0, 0); c.lineTo(0, 60); c.stroke();
      const wl = 20 + Math.abs(s.wind) * 70, wd = Math.sign(s.wind) || 1;
      c.fillStyle = '#ff6b6b'; c.beginPath(); c.moveTo(0, -2);
      for (let i = 0; i <= 8; i++) c.lineTo(wd * i * wl / 8, -2 + i * 1.5 + Math.sin(g.t * 10 + i) * (4 - Math.abs(s.wind) * 3));
      for (let i = 8; i >= 0; i--) c.lineTo(wd * i * wl / 8, 18 - i * 1.5 + Math.sin(g.t * 10 + i) * (4 - Math.abs(s.wind) * 3));
      c.fill();
      c.restore();
      g.text(c, 'WIND ' + (Math.abs(s.wind) < 0.15 ? '·' : (s.wind > 0 ? '→'.repeat(1 + Math.round(Math.abs(s.wind) * 2)) : '←'.repeat(1 + Math.round(Math.abs(s.wind) * 2)))), W / 2, 196, { size: 20, color: '#e0f7ff' });
      // castles, gunners, cannons
      for (const p of g.players) {
        drawCastle(c, p, g.t);
        if (p.out) continue;
        const pv = cdPivot(p);
        g.blob(c, p, p.x - pv.dir * 22, CD.GY - 120, 24, { look: { x: Math.cos(p.ang), y: -Math.sin(p.ang) }, mood: p.charging ? 'angry' : p.wob > 0 ? 'wow' : 'happy', feet: false, shadow: false, squash: p.recoil * 0.15 });
        // aim preview
        if (p.charging || !p.bot) {
          const v = 330 + (p.charging ? p.pow : 0.5) * 820;
          c.fillStyle = p.color.light;
          for (let k = 1; k <= 7; k++) { const t = k * 0.06; const x = pv.x + Math.cos(p.ang) * v * t, y = pv.y - Math.sin(p.ang) * v * t + 0.5 * CD.G * t * t; c.globalAlpha = 0.8 - k * 0.09; c.beginPath(); c.arc(x, y, 4, 0, TAU); c.fill(); }
          c.globalAlpha = 1;
        }
        c.save(); c.translate(pv.x, pv.y); c.rotate(-p.ang);
        c.fillStyle = '#263238'; U.roundRect(c, -8 - p.recoil * 10, -11, 56, 22, 8); c.fill();
        c.fillStyle = '#455a64'; c.fillRect(-4 - p.recoil * 10, -8, 46, 6);
        c.fillStyle = '#111'; c.beginPath(); c.arc(48 - p.recoil * 10, 0, 9, 0, TAU); c.fill();
        c.restore();
        c.fillStyle = '#5d4037'; c.beginPath(); c.arc(pv.x, pv.y + 4, 12, 0, TAU); c.fill();
        // power bar
        if (p.charging) {
          const bx = p.x + (pv.dir > 0 ? -88 : 74), by = CD.GY - 190;
          c.fillStyle = 'rgba(0,0,0,0.5)'; U.roundRect(c, bx, by, 16, 110, 8); c.fill();
          const ph = 104 * p.pow;
          const pg = c.createLinearGradient(0, by + 110, 0, by); pg.addColorStop(0, '#4ee07a'); pg.addColorStop(0.6, '#ffcf33'); pg.addColorStop(1, '#ff4d6d');
          c.fillStyle = pg; U.roundRect(c, bx + 3, by + 107 - ph, 10, ph, 5); c.fill();
        }
        for (let k = 0; k < p.hp; k++) g.text(c, '♥', p.x - (p.hp - 1) * 11 + k * 22, CD.GY - 232, { size: 22, color: '#ff4d6d', strokeWidth: 4 });
      }
      // cannonballs
      for (const b of s.balls) {
        for (let k = 0; k < b.trail.length; k += 2) { c.fillStyle = `rgba(255,255,255,${0.05 + k / b.trail.length * 0.35})`; c.beginPath(); c.arc(b.trail[k], b.trail[k + 1], 3 + k * 0.3, 0, TAU); c.fill(); }
        drawGlow(c, '255,160,60', 24, b.x, b.y, 0.5);
        const bg = c.createRadialGradient(b.x - 4, b.y - 4, 1, b.x, b.y, 11); bg.addColorStop(0, '#888'); bg.addColorStop(1, '#111');
        c.fillStyle = bg; c.beginPath(); c.arc(b.x, b.y, 11, 0, TAU); c.fill();
      }
      g.vignette(c, 0.35);
    },
  });

  // ===================================================================== TREASURE DIG
  const TD = { COLS: 7, ROWS: 4, X0: 190, DX: 150, Y0: 278, DY: 108, NEED: 6 };
  const LOOT = [{ k: 'coin', v: 1, w: 30 }, { k: 'pearl', v: 2, w: 18 }, { k: 'gem', v: 3, w: 14 }, { k: 'crown', v: 5, w: 5 }, { k: 'crab', v: 0, w: 18 }, { k: 'bomb', v: -2, w: 13 }];
  function drawLoot(c, k, x, y, t) {
    c.save(); c.translate(x, y);
    if (k === 'coin') { const w = Math.abs(Math.cos(t * 5)) * 16 + 3; c.fillStyle = '#ffcc00'; c.beginPath(); c.ellipse(0, 0, w, 16, 0, 0, TAU); c.fill(); c.strokeStyle = '#b37400'; c.lineWidth = 2; c.stroke(); }
    else if (k === 'pearl') { c.fillStyle = '#f8bbd0'; c.beginPath(); c.moveTo(-22, 4); c.quadraticCurveTo(0, 24, 22, 4); c.fill(); const gr = c.createRadialGradient(-4, -4, 1, 0, 0, 12); gr.addColorStop(0, '#fff'); gr.addColorStop(1, '#d1c4e9'); c.fillStyle = gr; c.beginPath(); c.arc(0, -2, 11, 0, TAU); c.fill(); }
    else if (k === 'gem') { c.fillStyle = '#4cc9f0'; c.beginPath(); c.moveTo(0, -18); c.lineTo(16, -4); c.lineTo(0, 18); c.lineTo(-16, -4); c.closePath(); c.fill(); c.fillStyle = '#b9f6ff'; c.beginPath(); c.moveTo(0, -18); c.lineTo(6, -4); c.lineTo(-6, -4); c.fill(); }
    else if (k === 'crown') { MM.crown(c, 0, 10, 40); }
    else if (k === 'bomb') { c.fillStyle = '#222'; c.beginPath(); c.arc(0, 2, 16, 0, TAU); c.fill(); c.fillStyle = '#ff7043'; c.beginPath(); c.arc(10, -16, 4 + Math.sin(t * 40) * 2, 0, TAU); c.fill(); }
    c.restore();
  }
  function drawCrab(c, x, y, t, s = 1) {
    c.save(); c.translate(x, y); c.scale(s, s);
    c.strokeStyle = '#c62828'; c.lineWidth = 3;
    for (const sx of [-1, 1]) for (let i = 0; i < 3; i++) { c.beginPath(); c.moveTo(sx * 10, 4 + i * 3); c.lineTo(sx * 22, 10 + i * 4 + Math.sin(t * 20 + i) * 3); c.stroke(); }
    c.fillStyle = '#e53935'; c.beginPath(); c.ellipse(0, 0, 18, 12, 0, 0, TAU); c.fill();
    for (const sx of [-1, 1]) { c.beginPath(); c.arc(sx * 24, -12 + Math.sin(t * 12) * 2, 8, 0, TAU); c.fill(); c.fillStyle = '#fff3e0'; c.beginPath(); c.moveTo(sx * 24, -12); c.lineTo(sx * 32, -16); c.lineTo(sx * 30, -8); c.fill(); c.fillStyle = '#e53935'; }
    c.fillStyle = '#fff'; c.beginPath(); c.arc(-5, -12, 4, 0, TAU); c.arc(5, -12, 4, 0, TAU); c.fill();
    c.fillStyle = '#111'; c.beginPath(); c.arc(-5, -12, 2, 0, TAU); c.arc(5, -12, 2, 0, TAU); c.fill();
    c.restore();
  }
  MM.register({
    id: 'treasure-dig', name: 'Treasure Dig', emoji: '🏴‍☠️', hue: 40,
    tag: 'Dig up the pirate loot!',
    desc: 'The beach is full of buried treasure! Stand on a sand pile and MASH to dig. Sparkly spots hide gems and crowns. Bubbles mean a grumpy crab, and some spots hide a bomb!',
    controls: 'Move · Mash Action = DIG',
    goal: 'Most treasure points wins!',
    duration: 35, rankBy: 'score',
    init(g) {
      const s = g.state; s.spots = []; s.crabs = []; s.gulls = [];
      for (let r = 0; r < TD.ROWS; r++) for (let q = 0; q < TD.COLS; q++) s.spots.push({ x: TD.X0 + q * TD.DX + (r % 2 ? 30 : -30), y: TD.Y0 + r * TD.DY, loot: pickW(LOOT), prog: 0, state: 'sand', t: 0, hintT: U.rand(0, 2.5), glint: 0, bub: 0, rev: null, pop: 1 });
      for (let i = 0; i < 3; i++) s.gulls.push({ x: U.rand(0, W), y: U.rand(110, 170), v: U.rand(40, 80) });
      g.spawnRow(670, 260, W - 260).forEach((pt, k) => Object.assign(g.players[k], { x: pt.x, y: pt.y, vx: 0, vy: 0, stun: 0, dig: 0, walk: 0, squish: 0, tgt: null, tapT: 0, tap: false, face: 1, spot: null }));
    },
    update(g, dt) {
      const s = g.state;
      for (const sp of s.spots) {
        sp.glint = Math.max(0, sp.glint - dt); sp.bub = Math.max(0, sp.bub - dt); sp.pop = Math.min(1, sp.pop + dt * 3);
        if (sp.rev) sp.rev.t += dt;
        if (sp.state === 'open') {
          sp.t -= dt;
          if (sp.t <= 0) { sp.state = 'sand'; sp.loot = pickW(LOOT); sp.prog = 0; sp.rev = null; sp.pop = 0; sp.hintT = U.rand(0.5, 2); }
          continue;
        }
        sp.hintT -= dt;
        if (sp.hintT <= 0) {
          sp.hintT = U.rand(1.6, 3);
          if (sp.loot.v >= 3) { sp.glint = 0.7; sp.glintAt = g.t; }
          else if (sp.loot.k === 'crab') { sp.bub = 0.9; sp.bubAt = g.t; }
        }
      }
      for (const p of g.players) {
        p.stun -= dt; p.dig = Math.max(0, p.dig - dt);
        walk(g, p, dt, { acc: 1800, drag: 6.5, box: { x: 40, y: 225, w: W - 80, h: 470 }, pad: 28 });
        if (Math.abs(p.vx) > 20) p.face = Math.sign(p.vx);
        p.spot = null; let bd = 46;
        for (const sp of s.spots) { if (sp.state !== 'sand') continue; const d = U.dist(p.x, p.y, sp.x, sp.y); if (d < bd) { bd = d; p.spot = sp; } }
        if (p.in.ap && p.spot && p.stun <= 0) {
          const sp = p.spot;
          sp.prog++; p.dig = 0.12; p.squish = 0.25;
          g.sfx('tick'); g.fx.burst(sp.x, sp.y, ['#f6d7a7', '#e0b77a', '#c8a165'], 5, { speed: 220, life: 0.45, gravity: 900, angle: -PI / 2, spread: 1.1, shape: 'square', size: 5 });
          if (sp.prog >= TD.NEED) {
            const L = sp.loot;
            sp.state = 'open'; sp.t = 5.5; sp.rev = { k: L.k, t: 0 };
            if (L.k === 'crab') {
              p.stun = 1.5; g.sfx('bad'); g.shake(5); g.fx.text(sp.x, sp.y - 70, 'PINCH!', '#ff8a80', 32);
              s.crabs.push({ x: sp.x, y: sp.y, vx: U.choice([-1, 1]) * 140, vy: -60, t: 0 });
            } else if (L.k === 'bomb') {
              g.addScore(p, L.v, { x: sp.x, y: sp.y - 60 });
              g.sfx('boom'); g.shake(14); g.flash('#fff3e0', 0.3);
              g.fx.burst(sp.x, sp.y, ['#ff7b00', '#ffd000', '#555', '#f6d7a7'], 40, { speed: 460, life: 0.7 });
              g.fx.ring(sp.x, sp.y, '#ffd166', 130);
              for (const q of g.players) { const d = U.dist(q.x, q.y, sp.x, sp.y); if (d < 140) { const n = U.norm(q.x - sp.x || 1, q.y - sp.y); q.vx += n.x * 900; q.vy += n.y * 900; q.stun = Math.max(q.stun, 0.8); } }
            } else {
              g.addScore(p, L.v, { x: sp.x, y: sp.y - 60 });
              g.sfx(L.v >= 3 ? 'win' : 'coin'); g.shake(L.v >= 3 ? 7 : 3);
              g.fx.sparkle(sp.x, sp.y - 20, L.k === 'gem' ? '#b9f6ff' : '#ffe27a', 8 + L.v * 4);
              if (L.v >= 3) g.fx.ring(sp.x, sp.y, '#ffe27a', 80);
            }
          }
        }
      }
      separate(g.players, 28, 0.5);
      for (let i = s.crabs.length - 1; i >= 0; i--) { const cr = s.crabs[i]; cr.t += dt; cr.x += cr.vx * dt; cr.y += cr.vy * dt; if (cr.t > 4) s.crabs.splice(i, 1); }
      for (const gl of s.gulls) { gl.x += gl.v * dt; if (gl.x > W + 40) { gl.x = -40; gl.y = U.rand(110, 170); } }
    },
    bot(g, p, dt) {
      const s = g.state;
      if (p.stun > 0) return { x: 0, y: 0 };
      if (!p.tgt || p.tgt.state !== 'sand' || g.chance(0.15, dt)) {
        p.tgt = null; let bv = -1e9;
        for (const sp of s.spots) {
          if (sp.state !== 'sand') continue;
          const d = U.dist(p.x, p.y, sp.x, sp.y);
          let est = 0.9;
          const sees = Math.random() < 0.3 + g.botSkill * 0.7;
          if (sees && sp.glintAt && g.t - sp.glintAt < 3.5) est = 4;
          if (sees && sp.bubAt && g.t - sp.bubAt < 3.5) est = -2;
          let occ = 0; for (const q of g.players) if (q !== p && (q.spot === sp || q.tgt === sp)) occ = 1.2;
          const sc = est - d / 260 - occ + sp.prog * 0.2;
          if (sc > bv) { bv = sc; p.tgt = sp; }
        }
      }
      if (!p.tgt) return g.steer(p, W / 2, 450);
      if (p.spot === p.tgt && U.dist(p.x, p.y, p.tgt.x, p.tgt.y) < 30) {
        p.tapT -= dt;
        if (p.tapT <= 0) { p.tapT = 1 / (2 * U.lerp(5, 10, g.botSkill)) * U.rand(0.8, 1.3); p.tap = !p.tap; }
        return { x: 0, y: 0, a: p.tap };
      }
      return g.steer(p, p.tgt.x, p.tgt.y, 0.5);
    },
    draw(g, c) {
      const s = g.state;
      g.bg(c, '#4fc3f7', '#f6d7a7');
      // ocean band
      const og = c.createLinearGradient(0, 60, 0, 215); og.addColorStop(0, '#0277bd'); og.addColorStop(1, '#4dd0e1');
      c.fillStyle = og; c.fillRect(0, 60, W, 150);
      for (let k = 0; k < 3; k++) {
        c.fillStyle = `rgba(255,255,255,${0.12 + k * 0.08})`; c.beginPath(); c.moveTo(0, 215);
        for (let x = 0; x <= W; x += 30) c.lineTo(x, 110 + k * 30 + Math.sin(x * 0.02 + g.t * (1.2 + k * 0.4) + k) * 6); c.lineTo(W, 215); c.fill();
      }
      for (const gl of s.gulls) { c.strokeStyle = '#fff'; c.lineWidth = 3; const f = Math.sin(g.t * 8 + gl.x * 0.01) * 6; c.beginPath(); c.moveTo(gl.x - 14, gl.y - f); c.quadraticCurveTo(gl.x - 6, gl.y - 8, gl.x, gl.y); c.quadraticCurveTo(gl.x + 6, gl.y - 8, gl.x + 14, gl.y - f); c.stroke(); }
      // sand
      const sg = c.createLinearGradient(0, 200, 0, H); sg.addColorStop(0, '#fbe3b8'); sg.addColorStop(1, '#e0b77a');
      c.fillStyle = sg; c.beginPath(); c.moveTo(0, 215);
      const shore = (x) => 205 + Math.sin(x * 0.012 + g.t * 1.4) * 8 + Math.sin(x * 0.03) * 4;
      for (let x = 0; x <= W; x += 20) c.lineTo(x, shore(x)); c.lineTo(W, H); c.lineTo(0, H); c.fill();
      c.strokeStyle = 'rgba(255,255,255,0.85)'; c.lineWidth = 5; c.beginPath(); for (let x = 0; x <= W; x += 20) c.lineTo(x, shore(x)); c.stroke();
      c.strokeStyle = 'rgba(190,150,90,0.25)'; c.lineWidth = 2;
      for (let i = 0; i < 18; i++) { const x = (i * 211) % W, y = 260 + (i * 97) % 420; c.beginPath(); c.arc(x, y, 30, PI * 1.15, PI * 1.85); c.stroke(); }
      // palms
      for (const [px, flip] of [[20, 1], [W - 20, -1]]) {
        c.strokeStyle = '#8d6e63'; c.lineWidth = 18; c.lineCap = 'round'; c.beginPath(); c.moveTo(px, 470); c.quadraticCurveTo(px + flip * 30, 360, px + flip * 10, 250); c.stroke();
        c.fillStyle = '#2e7d32';
        for (let i = 0; i < 5; i++) { const a = -PI / 2 + (i - 2) * 0.6 + Math.sin(g.t * 1.5 + i) * 0.06; c.save(); c.translate(px + flip * 10, 250); c.rotate(a); c.beginPath(); c.ellipse(55, 0, 60, 14, 0.15, 0, TAU); c.fill(); c.restore(); }
      }
      // dig spots
      for (const sp of s.spots) {
        const k = U.easeOutBack(sp.pop);
        if (sp.state === 'sand') {
          c.fillStyle = 'rgba(150,100,40,0.2)'; c.beginPath(); c.ellipse(sp.x, sp.y + 8, 44 * k, 14 * k, 0, 0, TAU); c.fill();
          c.fillStyle = '#f9dfae'; c.beginPath(); c.ellipse(sp.x, sp.y, 40 * k, 18 * k, 0, PI, TAU); c.ellipse(sp.x, sp.y, 40 * k, 10 * k, 0, 0, PI); c.fill();
          c.strokeStyle = 'rgba(180,60,40,0.55)'; c.lineWidth = 4; c.beginPath(); c.moveTo(sp.x - 9, sp.y - 9); c.lineTo(sp.x + 9, sp.y + 3); c.moveTo(sp.x + 9, sp.y - 9); c.lineTo(sp.x - 9, sp.y + 3); c.stroke();
          if (sp.prog > 0) {
            c.fillStyle = '#8d6235'; c.beginPath(); c.ellipse(sp.x, sp.y, 30 * sp.prog / TD.NEED, 10 * sp.prog / TD.NEED, 0, 0, TAU); c.fill();
            c.strokeStyle = '#fff'; c.lineWidth = 5; c.beginPath(); c.arc(sp.x, sp.y - 48, 12, -PI / 2, -PI / 2 + TAU * sp.prog / TD.NEED); c.stroke();
          }
          if (sp.glint > 0) { const a = Math.sin(sp.glint / 0.7 * PI); drawGlow(c, '255,255,200', 30, sp.x + 12, sp.y - 10, a); g.text(c, '✦', sp.x + 12, sp.y - 10, { size: 26 * a + 4, color: '#fff', stroke: false }); }
          if (sp.bub > 0) { c.strokeStyle = 'rgba(255,255,255,0.8)'; c.lineWidth = 2; for (let i = 0; i < 3; i++) { const by = sp.y - 6 - ((0.9 - sp.bub) * 50 + i * 12) % 36; c.beginPath(); c.arc(sp.x - 8 + i * 8, by, 3 + i, 0, TAU); c.stroke(); } }
        } else {
          c.fillStyle = '#e8c48c'; c.beginPath(); c.ellipse(sp.x, sp.y + 2, 46, 18, 0, 0, TAU); c.fill();
          c.fillStyle = '#6d4520'; c.beginPath(); c.ellipse(sp.x, sp.y, 34, 12, 0, 0, TAU); c.fill();
          if (sp.rev && sp.rev.t < 1.3 && sp.rev.k !== 'crab') {
            const t = sp.rev.t; c.globalAlpha = Math.min(1, (1.3 - t) * 3);
            drawLoot(c, sp.rev.k, sp.x, sp.y - 20 - U.easeOutCubic(Math.min(1, t * 2)) * 40, g.t); c.globalAlpha = 1;
          }
        }
      }
      for (const cr of s.crabs) drawCrab(c, cr.x, cr.y, g.t, 1.1);
      for (const p of g.players.slice().sort((a, b) => a.y - b.y)) {
        g.blob(c, p, p.x, p.y - 20, 28, { look: { x: p.face, y: 0.4 }, walk: p.walk, mood: p.stun > 0 ? 'dizzy' : p.dig > 0 ? 'angry' : 'happy', squash: p.squish * 0.6 });
        // shovel
        const a = p.dig > 0 ? 0.9 : 0.3;
        const sx = p.x + p.face * 26, sy = p.y - 30;
        c.save(); c.translate(sx, sy); c.scale(p.face, 1); c.rotate(a);
        c.fillStyle = '#8d6e63'; c.fillRect(-3, -6, 6, 40);
        c.fillStyle = '#b0bec5'; c.beginPath(); c.moveTo(-10, 32); c.lineTo(10, 32); c.lineTo(8, 50); c.lineTo(0, 56); c.lineTo(-8, 50); c.fill();
        c.restore();
        if (p.stun > 0) stunStars(g, c, p, p.y - 70);
        c.fillStyle = p.color.main; c.beginPath(); c.moveTo(p.x - 10, p.y - 74); c.lineTo(p.x + 10, p.y - 74); c.lineTo(p.x, p.y - 62); c.fill();
      }
    },
  });

  // ===================================================================== BALLOON JOUST
  const BJ = { SEA: 640, TOP: 150, STORM: 205, R: 24, PLAT: [{ x: 300, y: 450, w: 210 }, { x: 980, y: 450, w: 210 }, { x: 640, y: 300, w: 230 }] };
  function bjDx(a, b) { let d = b - a; if (d > W / 2) d -= W; if (d < -W / 2) d += W; return d; }
  function bjPop(g, b, a) {
    b.balloons--; b.inv = 1.6; b.vy = 260;
    const bx = b.x, by = b.y - 58;
    g.sfx('pop'); g.shake(6);
    g.fx.burst(bx, by, [b.color.main, b.color.light, '#fff'], 22, { speed: 320, life: 0.5, gravity: 200, shape: 'confetti', size: 8 });
    g.fx.ring(bx, by, b.color.light, 50);
    g.fx.text(bx, by - 30, 'POP!', a ? a.color.light : '#fff', 32);
    if (a) { a.pops++; a.squish = 0.4; }
    if (b.balloons <= 0) { b.falling = true; b.vy = -200; g.sfx('lose'); g.fx.text(b.x, b.y - 90, 'FALLING!', b.color.light, 30); }
  }
  MM.register({
    id: 'balloon-joust', name: 'Balloon Joust', emoji: '🎈', hue: 195,
    tag: 'Pop balloons from above!',
    desc: 'Flap to fly! Everyone has three balloons. Bonk someone from ABOVE to pop one of theirs. Touch the sea and you lose one too. No balloons left and you fall!',
    controls: 'Left / Right = fly · Tap Action = FLAP',
    goal: 'Last flyer with balloons wins!',
    duration: 45, rankBy: 'survival',
    init(g) {
      const s = g.state; s.clouds = [];
      for (let i = 0; i < 5; i++) s.clouds.push({ x: U.rand(0, W), y: U.rand(120, 300), k: U.rand(0.5, 1), v: U.rand(8, 20) });
      g.spawnRow(200, 180, W - 180).forEach((pt, k) => Object.assign(g.players[k], { x: pt.x, y: pt.y + (k % 2) * 160, vx: 0, vy: 0, balloons: 3, inv: 1.5, flap: 0, falling: false, pops: 0, squish: 0, face: pt.x < W / 2 ? 1 : -1, flapCd: 0, err: 0, ground: false }));
    },
    update(g, dt) {
      const s = g.state, R = BJ.R;
      for (const cl of s.clouds) { cl.x += cl.v * dt; if (cl.x > W + 150) cl.x = -200; }
      for (const p of g.players) {
        if (p.out) continue;
        p.squish = Math.max(0, p.squish - dt * 2); p.flap = Math.max(0, p.flap - dt);
        if (p.falling) { p.vy += 900 * dt; p.y += p.vy * dt; p.x += p.vx * dt; if (p.y > BJ.SEA + 10) { g.fx.burst(p.x, BJ.SEA, ['#fff', '#81d4fa'], 30, { speed: 300, angle: -PI / 2, spread: 0.7, gravity: 700 }); g.sfx('splash'); g.eliminate(p, { x: p.x, y: BJ.SEA - 30 }); } continue; }
        p.inv -= dt;
        if (p.in.ap) {
          p.vy = Math.max(-440, Math.min(p.vy, 80) - 320); p.flap = 0.2; p.squish = 0.2;
          g.sfx('jump'); g.fx.burst(p.x, p.y + 20, ['#fff', p.color.light], 4, { speed: 120, life: 0.35, gravity: 100, angle: PI / 2, spread: 0.8 });
        }
        p.vx += p.in.x * 900 * dt; p.vx *= Math.exp(-1.3 * dt); p.vx = U.clamp(p.vx, -330, 330);
        if (Math.abs(p.in.x) > 0.2) p.face = Math.sign(p.in.x);
        p.vy = Math.min(600, p.vy + 650 * dt);
        const py = p.y;
        p.x += p.vx * dt; p.y += p.vy * dt;
        if (p.x < -30) p.x += W + 60; if (p.x > W + 30) p.x -= W + 60;
        p.ground = false;
        for (const pl of BJ.PLAT) {
          if (p.vy >= 0 && py + R <= pl.y + 4 && p.y + R >= pl.y && Math.abs(p.x - pl.x) < pl.w / 2) { p.y = pl.y - R; p.vy = 0; p.ground = true; p.vx *= Math.exp(-5 * dt); }
        }
        if (p.y < BJ.STORM) {
          if (p.inv <= 0) { g.sfx('zap'); g.flash('#e1f5fe', 0.2); g.fx.text(p.x, p.y - 100, 'ZAPPED!', '#fff59d', 28); bjPop(g, p, null); p.vy = 320; }
          else if (p.y < BJ.TOP) { p.y = BJ.TOP; p.vy = Math.abs(p.vy) * 0.3; }
        }
        if (p.y + R > BJ.SEA) {
          p.y = BJ.SEA - R; p.vy = -560; g.sfx('splash');
          g.fx.burst(p.x, BJ.SEA, ['#fff', '#81d4fa', '#4fc3f7'], 20, { speed: 280, angle: -PI / 2, spread: 0.6, gravity: 800 });
          if (p.inv <= 0) bjPop(g, p, null);
        }
      }
      const live = g.players.filter((p) => !p.out && !p.falling);
      for (let i = 0; i < live.length; i++) for (let j = i + 1; j < live.length; j++) {
        const p = live[i], q = live[j];
        for (const [a, b] of [[p, q], [q, p]]) {
          if (b.inv > 0 || b.falling || a.falling) continue;
          const dx = bjDx(a.x, b.x), dy = (b.y - 58) - a.y;
          if (Math.hypot(dx, dy) < R + 24 && a.y < b.y - 16) { bjPop(g, b, a); a.vy = -380; }
        }
        const dx = bjDx(p.x, q.x), dy = q.y - p.y, d = Math.hypot(dx, dy);
        if (d > 0 && d < R * 2) {
          const nx = dx / d, ny = dy / d, o = (R * 2 - d) / 2;
          p.x -= nx * o; p.y -= ny * o; q.x += nx * o; q.y += ny * o;
          const rel = (q.vx - p.vx) * nx + (q.vy - p.vy) * ny;
          if (rel < 0) { p.vx += nx * rel; p.vy += ny * rel; q.vx -= nx * rel; q.vy -= ny * rel; if (rel < -150) { g.sfx('hit'); g.fx.burst(p.x + dx / 2, p.y + dy / 2, '#fff', 8, { speed: 200, life: 0.3, gravity: 0, shape: 'star' }); } }
        }
      }
      for (const p of g.players) p.score = (p.out ? 0 : p.balloons * 10) + p.pops;
    },
    bot(g, p, dt) {
      if (p.falling) return { x: 0, y: 0 };
      const sk = g.botSkill;
      p.flapCd -= dt;
      // Easy: sees the others late, holds its height badly and forgets to look up; Expert keeps
      // the high ground, drops straight onto balloons and slides away from anyone above it
      if (g.chance(0.7, dt)) p.err = U.rand(-1, 1) * Math.pow(1 - sk, 1.2) * 110;
      p.seeT = (p.seeT || 0) - dt;
      if (p.seeT <= 0 || !p.see) {
        p.seeT = U.lerp(0.4, 0.03, sk) * U.rand(0.7, 1.3);
        p.see = g.players.filter((q) => q !== p && !q.out && !q.falling).map((q) => ({ q, x: q.x, y: q.y, vx: q.vx, vy: q.vy, inv: q.inv }));
        p.lookUp = Math.random() < U.lerp(0.15, 0.92, sk);
      }
      const others = p.see.filter((o) => !o.q.out && !o.q.falling);
      let tgt = null, bd = 1e9;
      for (const o of others) { const d = Math.hypot(bjDx(p.x, o.x), o.y - p.y) + (o.inv > 0 ? 250 : 0); if (d < bd) { bd = d; tgt = o; } }
      let x = 0, wantY = 380;
      p.atk = (p.atk || 0) - dt;
      if (tgt) {
        const lead = U.lerp(0, 0.35, sk);
        const dx = bjDx(p.x, tgt.x + tgt.vx * lead);
        let threat = p.lookUp && p.inv <= 0 && others.find((o) => o.y < p.y - 10 && Math.abs(bjDx(p.x, o.x)) < U.lerp(100, 170, sk) && o.y > p.y - 190 && o.inv <= 0);
        // nobody can run forever: after a while a bot gives up fleeing and tries to turn the tables
        p.evCd = (p.evCd || 0) - dt;
        if (p.evCd > 0) threat = null;
        if (threat) { p.evT = (p.evT || 0) + dt; if (p.evT > U.lerp(0.5, 4, sk * sk) * U.rand(0.7, 1.3)) { p.evT = 0; p.evCd = U.lerp(1.4, 0.7, sk); } }
        else p.evT = 0;
        if (threat) {
          // get out from under them: sideways, and climb past if there's room
          x = -Math.sign(bjDx(p.x, threat.x)) || 1;
          wantY = sk > 0.5 && threat.y > BJ.STORM + 120 ? threat.y - 40 : p.y + 20;
        } else if (tgt.inv > 0) { wantY = tgt.y - 140; x = Math.abs(dx) < 200 ? -Math.sign(dx) : 0; }
        // (a good bot won't bonk someone flying so high that the bounce throws it into the storm)
        else if (p.y < tgt.y - 18 && sk > 0.6 && tgt.y - 140 < BJ.STORM) { wantY = tgt.y - 90; x = Math.abs(dx) < 110 ? -Math.sign(dx) : 0; }
        else if ((p.y < tgt.y - 18 || (p.atk > 0 && p.y < tgt.y + 10)) && Math.abs(dx) < U.lerp(50, 70, sk)) {
          // drop on them (a good bot first sinks low enough that the bounce can't reach the storm)
          if (sk > 0.6 && p.y < BJ.STORM + 128) { wantY = BJ.STORM + 160; x = -Math.sign(dx) * 0.4; }
          else { wantY = tgt.y - U.lerp(40, 26, sk) + p.err * 0.5; x = U.clamp(dx / 40, -1, 1); }
        }
        else if (p.y < tgt.y - 18 || (p.atk > 0 && p.y < tgt.y + 10)) {
          // above them: commit to the attack for a moment (even if the heights wobble)
          if (!(p.atk > 0)) p.atk = U.rand(0.8, 1.6);
          wantY = tgt.y - U.lerp(60, 85, sk) + p.err; x = U.clamp(dx / 60, -1, 1);
        }
        else { wantY = tgt.y - 120 + p.err; x = Math.abs(dx) < 150 ? -Math.sign(dx) : Math.sign(dx) * 0.3; }
      }
      // how high a bot dares to fly: a good one stays just low enough that a bonk's bounce
      // can't carry it into the storm; a weak one wanders lower (and loses the high ground)
      if (!p.cap || g.chance(0.4, dt)) p.cap = BJ.STORM + U.lerp(U.rand(150, 250), U.rand(120, 200 - 60 * Math.max(0, sk - 0.6) / 0.4), sk);
      wantY = U.clamp(wantY, p.cap, BJ.SEA - 90);
      // flap control: predict where I'll be a moment from now
      const T = U.lerp(0.25, 0.08, sk), yAhead = p.y + p.vy * T + 325 * T * T - 30; // flap just below the wanted height
      const flapV = Math.max(-440, Math.min(p.vy, 80) - 320), apex = p.y - (flapV < 0 ? flapV * flapV / 1300 : 0);
      const stormSafe = sk < 0.5 ? Math.random() < U.lerp(0.75, 0.98, sk) || apex > BJ.STORM + 10 : apex > BJ.STORM + 15;
      const seaPanic = p.y + p.vy * 0.25 > BJ.SEA - U.lerp(70, 110, sk);
      let a = false;
      if (p.flapCd <= 0 && (seaPanic || (yAhead > wantY && p.vy > -150 && stormSafe))) {
        a = true; p.flapCd = U.lerp(0.42, 0.15, sk) * U.rand(0.8, 1.3);
        if (sk < 0.5 && !seaPanic && Math.random() < U.lerp(0.25, 0, sk / 0.5)) { a = false; p.flapCd = 0.4; } // fumbles a flap
      }
      return { x: x * U.lerp(0.8, 1, sk), y: 0, a };
    },
    hudText(g, p) { return p.out ? 'OUT' : '🎈'.repeat(Math.max(0, p.balloons)); },
    draw(g, c) {
      const s = g.state, R = BJ.R;
      g.bg(c, '#3fa9f5', '#c9ecff');
      c.save(); c.translate(140, 120); c.rotate(g.t * 0.1);
      c.fillStyle = 'rgba(255,255,220,0.18)'; for (let i = 0; i < 10; i++) { c.rotate(TAU / 10); c.beginPath(); c.moveTo(0, 0); c.lineTo(700, -50); c.lineTo(700, 50); c.fill(); }
      c.restore();
      c.fillStyle = '#fff59d'; c.beginPath(); c.arc(140, 120, 46, 0, TAU); c.fill();
      for (const cl of s.clouds) cloud(c, cl.x, cl.y + 80, cl.k, 'rgba(255,255,255,0.6)');
      // storm ceiling: balloons that touch it get zapped
      const bolt = Math.floor(g.t * 3) % 7 === 0;
      c.fillStyle = bolt ? '#78909c' : '#546e7a';
      c.beginPath(); c.moveTo(0, 0); c.lineTo(W, 0);
      for (let x = W; x >= 0; x -= 40) c.lineTo(x, 112 + Math.sin(x * 0.03 + g.t * 1.5) * 10 + ((x / 40) % 2) * 12);
      c.fill();
      c.fillStyle = '#37474f';
      for (let x = 20; x < W; x += 90) { c.beginPath(); c.arc(x + Math.sin(g.t + x) * 6, 96, 34, 0, TAU); c.fill(); }
      if (bolt) {
        const bx = (Math.floor(g.t * 3) * 271) % W;
        c.strokeStyle = '#fff59d'; c.lineWidth = 4; c.beginPath(); c.moveTo(bx, 110); c.lineTo(bx - 14, 140); c.lineTo(bx + 6, 146); c.lineTo(bx - 10, 178); c.stroke();
      }
      c.strokeStyle = 'rgba(255,245,157,0.35)'; c.lineWidth = 2; c.setLineDash([6, 10]); c.lineDashOffset = g.t * 20;
      c.beginPath(); c.moveTo(0, BJ.STORM - 82); c.lineTo(W, BJ.STORM - 82); c.stroke(); c.setLineDash([]);
      c.fillStyle = '#5c9ead'; c.beginPath(); c.moveTo(780, BJ.SEA); c.quadraticCurveTo(900, 520, 1040, BJ.SEA); c.fill();
      c.fillStyle = '#7fb5c1'; c.beginPath(); c.moveTo(60, BJ.SEA); c.quadraticCurveTo(200, 560, 330, BJ.SEA); c.fill();
      // platforms
      for (const pl of BJ.PLAT) {
        c.fillStyle = 'rgba(0,0,0,0.12)'; c.beginPath(); c.ellipse(pl.x, pl.y + 26, pl.w / 2, 10, 0, 0, TAU); c.fill();
        c.fillStyle = '#e3f2fd';
        c.beginPath(); for (let i = 0; i <= 5; i++) { const x = pl.x - pl.w / 2 + i * pl.w / 5; c.arc(x, pl.y + 8, 22, 0, TAU); } c.fill();
        c.fillStyle = '#fff'; c.beginPath(); for (let i = 0; i < 5; i++) { const x = pl.x - pl.w / 2 + 20 + i * (pl.w - 40) / 4; c.arc(x, pl.y - 2 + Math.sin(g.t * 2 + i) * 1.5, 20, 0, TAU); } c.fill();
      }
      // players
      for (const p of g.players) {
        if (p.out) continue;
        const flick = p.inv > 0 && !p.falling && Math.floor(g.t * 14) % 2 === 0;
        if (!p.falling) {
          for (let k = 0; k < p.balloons; k++) {
            const off = (k - (p.balloons - 1) / 2) * 22, bx = p.x + off + Math.sin(g.t * 2 + k) * 3, by = p.y - 62 - (k === 1 ? 6 : 0);
            c.strokeStyle = 'rgba(255,255,255,0.8)'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(p.x, p.y - R + 2); c.lineTo(bx, by + 18); c.stroke();
            c.globalAlpha = flick ? 0.4 : 1;
            const bg = c.createRadialGradient(bx - 6, by - 8, 2, bx, by, 22); bg.addColorStop(0, p.color.light); bg.addColorStop(0.6, p.color.main); bg.addColorStop(1, p.color.dark);
            c.fillStyle = bg; c.beginPath(); c.ellipse(bx, by, 16, 20, 0, 0, TAU); c.fill();
            c.fillStyle = p.color.dark; c.beginPath(); c.moveTo(bx - 4, by + 22); c.lineTo(bx + 4, by + 22); c.lineTo(bx, by + 18); c.fill();
            c.globalAlpha = 1;
          }
        }
        // flapping arms
        const fa = p.flap > 0 ? -0.9 : 0.4 + Math.sin(g.t * 6) * 0.1;
        c.fillStyle = p.color.dark;
        for (const sx of [-1, 1]) { c.save(); c.translate(p.x + sx * R * 0.8, p.y); c.rotate(sx * fa); c.beginPath(); c.ellipse(sx * 12, 0, 14, 7, 0, 0, TAU); c.fill(); c.restore(); }
        c.globalAlpha = flick ? 0.5 : 1;
        g.blob(c, p, p.x, p.y, R, { look: { x: p.face, y: 0.2 }, mood: p.falling ? 'dizzy' : p.flap > 0 ? 'grin' : 'happy', squash: p.squish * Math.sin(g.t * 30) * 0.5, feet: true, shadow: false, rot: p.falling ? g.t * 8 : p.vx / 2000 });
        c.globalAlpha = 1;
      }
      // sea
      const sg = c.createLinearGradient(0, BJ.SEA - 10, 0, H); sg.addColorStop(0, '#29b6f6'); sg.addColorStop(1, '#01579b');
      c.fillStyle = sg; c.beginPath(); c.moveTo(0, H);
      for (let x = 0; x <= W; x += 30) c.lineTo(x, BJ.SEA + Math.sin(x * 0.02 + g.t * 2) * 6); c.lineTo(W, H); c.fill();
      c.strokeStyle = 'rgba(255,255,255,0.7)'; c.lineWidth = 4; c.beginPath();
      for (let x = 0; x <= W; x += 30) c.lineTo(x, BJ.SEA + Math.sin(x * 0.02 + g.t * 2) * 6); c.stroke();
      c.fillStyle = 'rgba(255,255,255,0.15)'; c.beginPath(); c.moveTo(0, H);
      for (let x = 0; x <= W; x += 30) c.lineTo(x, BJ.SEA + 30 + Math.sin(x * 0.015 - g.t * 1.5) * 8); c.lineTo(W, H); c.fill();
    },
  });

  // ===================================================================== RED LIGHT, GREEN LIGHT
  const RL = { X0: 130, X1: 1100, TOP: 252, VMAX: 125 };
  function rlLane(g, p) { const n = g.players.length, lh = (H - RL.TOP - 8) / n; return { y: RL.TOP + lh * (p.i + 0.62), r: Math.min(30, lh * 0.3), lh }; }
  MM.register({
    id: 'red-light-green-light', name: 'Red Light Green', emoji: '🚦', hue: 0,
    tag: 'Freeze when it turns red!',
    desc: 'Run to the finish line while the light is GREEN. When it turns RED the robot spins around: if it catches you moving, you go all the way back to the start! You slide a little when you stop, so stop on yellow.',
    controls: 'Hold Right (or Action) = RUN · Let go = STOP',
    goal: 'First across the finish line wins!',
    duration: 40, rankBy: 'score',
    init(g) {
      const s = g.state; s.light = 'green'; s.lt = U.rand(2, 3.2); s.redT = 0; s.turn = 0; s.order = []; s.doneT = 0; s.petals = [];
      for (let i = 0; i < 24; i++) s.petals.push({ x: U.rand(0, W), y: U.rand(90, 700), v: U.rand(20, 50), ph: U.rand(0, 6) });
      g.players.forEach((p) => Object.assign(p, { x: RL.X0, v: 0, done: false, back: 0, bx: 0, walk: 0, zap: 0, seen: 'green', pend: 'green', pendT: 0, greed: 0, twitch: 0, caught: 0 }));
    },
    update(g, dt) {
      const s = g.state, n = g.players.length;
      s.lt -= dt;
      if (s.lt <= 0) {
        if (s.light === 'green') { s.light = 'yellow'; s.lt = U.rand(0.32, 0.62); g.sfx('tick'); }
        else if (s.light === 'yellow') { s.light = 'red'; s.lt = U.rand(1.4, 2.8); s.redT = 0; g.sfx('zap'); g.flash('#ff1744', 0.15); }
        else { s.light = 'green'; s.lt = U.rand(1.3, 3.4); g.sfx('go'); }
      }
      if (s.light === 'red') s.redT += dt;
      s.turn = U.lerp(s.turn, s.light === 'red' ? 1 : 0, 1 - Math.exp(-14 * dt));
      for (const p of g.players) {
        p.zap = Math.max(0, p.zap - dt);
        if (p.done) { p.v *= Math.exp(-3 * dt); p.x += p.v * dt; p.walk += p.v * dt * 0.08; continue; }
        if (p.back > 0) { p.back -= dt; p.x = U.lerp(p.bx, RL.X0, U.easeInOut(1 - Math.max(0, p.back) / 0.9)); p.walk += dt * 20; continue; }
        const go = p.in.x > 0.3 || p.in.a;
        p.v = go ? Math.min(RL.VMAX, p.v + 420 * dt) : Math.max(0, p.v - 560 * dt);
        p.x += p.v * dt; p.walk += p.v * dt * 0.08;
        if (s.light === 'red' && s.redT > 0.16 && p.v > 14) {
          p.back = 0.9; p.bx = p.x; p.v = 0; p.zap = 0.5; p.caught++;
          const L = rlLane(g, p);
          g.sfx('bad'); g.shake(9);
          g.fx.text(p.x, L.y - 50, 'BACK TO START!', '#ff8a80', 28);
          g.fx.burst(p.x, L.y, ['#ff1744', '#ff8a80', '#fff'], 22, { speed: 300, life: 0.5, shape: 'star' });
        }
        if (p.x >= RL.X1) {
          p.done = true; s.order.push(p);
          const L = rlLane(g, p);
          g.sfx(s.order.length === 1 ? 'win' : 'good'); g.fx.confetti(p.x, L.y - 30, 50, { speed: 420 });
          g.fx.text(p.x, L.y - 60, ['1ST!', '2ND!', '3RD!', '4TH'][s.order.length - 1], p.color.light, 36);
        }
        p.score = p.done ? 1000 - s.order.indexOf(p) * 100 : Math.floor((p.x - RL.X0) / (RL.X1 - RL.X0) * 100);
      }
      if (s.order.length) {
        s.doneT += dt;
        if (s.order.length >= n || s.doneT > 7 || (s.order.length === n - 1 && s.doneT > 3)) g.finish(s.order.concat(g.players.filter((p) => !p.done).sort((a, b) => b.x - a.x)));
      }
    },
    bot(g, p, dt) {
      const s = g.state;
      if (s.light !== p.pend) {
        p.pend = s.light; p.pendT = g.reaction();
        if (s.light === 'yellow') p.greed = Math.random() < (1 - g.botSkill) * 0.5 ? U.rand(0.3, 0.7) : 0;
      }
      if (p.seen !== p.pend) { p.pendT -= dt; if (p.pendT <= 0) p.seen = p.pend; }
      p.twitch -= dt;
      if (p.seen === 'red' && g.chance((1 - g.botSkill) * 0.18, dt)) p.twitch = 0.25;
      let go = p.seen === 'green';
      if (p.seen === 'yellow' && p.greed > 0) { p.greed -= dt; go = true; }
      if (p.twitch > 0) go = true;
      return { x: go ? 1 : 0, y: 0, a: false };
    },
    hudText(g, p) { return p.done ? ['1ST!', '2ND!', '3RD!', '4TH'][g.state.order.indexOf(p)] : Math.max(0, Math.floor((p.x - RL.X0) / (RL.X1 - RL.X0) * 100)) + '%'; },
    draw(g, c) {
      const s = g.state, n = g.players.length;
      g.bg(c, '#8fd3ff', '#e6f7ff');
      // far trees + wall
      c.fillStyle = '#e9d5b5'; c.fillRect(0, 190, W, 62);
      c.fillStyle = '#d4b88f'; for (let x = 0; x < W; x += 60) c.fillRect(x, 190, 4, 62);
      for (let i = 0; i < 8; i++) { const x = 60 + i * 150; c.fillStyle = '#6d4c41'; c.fillRect(x - 5, 150, 10, 50); c.fillStyle = i % 2 ? '#ffb7c5' : '#ff9eb5'; c.beginPath(); c.arc(x, 140, 34, 0, TAU); c.arc(x - 26, 158, 24, 0, TAU); c.arc(x + 26, 158, 24, 0, TAU); c.fill(); }
      // lanes
      const lh = (H - RL.TOP - 8) / n;
      for (let i = 0; i < n; i++) { c.fillStyle = i % 2 ? '#6fcf5a' : '#5fbf4b'; c.fillRect(0, RL.TOP + i * lh, W, lh); }
      c.fillStyle = 'rgba(255,255,255,0.08)'; for (let x = 0; x < W; x += 90) c.fillRect(x, RL.TOP, 45, H - RL.TOP);
      c.fillStyle = '#fff'; for (let i = 0; i <= n; i++) c.fillRect(0, RL.TOP + i * lh - 2, W, 4);
      c.fillRect(RL.X0 - 3, RL.TOP, 6, H - RL.TOP);
      for (let y = RL.TOP; y < H; y += 18) for (let k = 0; k < 2; k++) { c.fillStyle = ((y - RL.TOP) / 18 + k) % 2 ? '#111' : '#fff'; c.fillRect(RL.X1 + k * 18, y, 18, 18); }
      // petals
      c.fillStyle = '#ffc1d0'; for (const pt of s.petals) { const x = wrapX(pt.x + g.t * pt.v, W), y = wrapX(pt.y + g.t * pt.v * 0.6 - 90, H - 90) + 90; c.beginPath(); c.ellipse(x, y, 5, 3, g.t + pt.ph, 0, TAU); c.fill(); }
      // traffic light
      c.save(); c.translate(W / 2, 140);
      c.fillStyle = '#263238'; U.roundRect(c, -120, -40, 240, 80, 24); c.fill();
      c.fillStyle = '#37474f'; c.fillRect(-6, 40, 12, 60);
      const lamps = [['red', '#ff1744', '255,40,60'], ['yellow', '#ffd600', '255,214,0'], ['green', '#00e676', '0,230,118']];
      lamps.forEach(([nm, col, rgb], k) => {
        const on = s.light === nm, x = -75 + k * 75;
        if (on) drawGlow(c, rgb, 80, x, 0, 0.8);
        c.fillStyle = on ? col : 'rgba(255,255,255,0.12)'; c.beginPath(); c.arc(x, 0, 28, 0, TAU); c.fill();
        if (on) { c.fillStyle = 'rgba(255,255,255,0.6)'; c.beginPath(); c.arc(x - 8, -9, 8, 0, TAU); c.fill(); }
      });
      c.restore();
      g.text(c, s.light === 'green' ? 'RUN!' : s.light === 'yellow' ? 'GET READY…' : 'FREEZE!', W / 2, 218, { size: s.light === 'red' ? 40 : 32, color: s.light === 'green' ? '#00e676' : s.light === 'yellow' ? '#ffd600' : '#ff1744' });
      // the robot doll at the finish
      c.save(); c.translate(1185, 200);
      c.fillStyle = '#ff9800'; c.beginPath(); c.moveTo(-34, 0); c.lineTo(34, 0); c.lineTo(46, 52); c.lineTo(-46, 52); c.fill();
      c.fillStyle = '#ffe082'; c.fillRect(-26, -6, 52, 10);
      const face = s.turn > 0.5, sx = Math.max(0.15, Math.abs(Math.cos(s.turn * PI)));
      c.save(); c.translate(0, -40); c.scale(sx, 1);
      c.fillStyle = '#ffe0bd'; c.beginPath(); c.arc(0, 0, 38, 0, TAU); c.fill();
      c.fillStyle = '#3e2723';
      if (face) { c.beginPath(); c.arc(0, -10, 40, PI, TAU); c.fill(); c.beginPath(); c.arc(-40, -2, 12, 0, TAU); c.arc(40, -2, 12, 0, TAU); c.fill(); }
      else { c.beginPath(); c.arc(0, -2, 40, 0, TAU); c.fill(); c.beginPath(); c.arc(-40, -2, 12, 0, TAU); c.arc(40, -2, 12, 0, TAU); c.fill(); }
      if (face) {
        const red = s.light === 'red';
        if (red) { drawGlow(c, '255,30,30', 26, -13, 4, 0.9); drawGlow(c, '255,30,30', 26, 13, 4, 0.9); }
        c.fillStyle = red ? '#ff1744' : '#1a1a2e'; c.beginPath(); c.arc(-13, 4, 6, 0, TAU); c.arc(13, 4, 6, 0, TAU); c.fill();
        c.strokeStyle = '#c62828'; c.lineWidth = 3; c.beginPath(); c.arc(0, 16, 8, 0.2, PI - 0.2); c.stroke();
      }
      c.restore(); c.restore();
      if (s.light === 'red') { c.fillStyle = `rgba(255,0,40,${0.05 + 0.03 * Math.sin(g.t * 12)})`; c.fillRect(0, 0, W, H); }
      // runners
      for (const p of g.players) {
        const L = rlLane(g, p);
        if (p.zap > 0) { c.strokeStyle = `rgba(255,30,30,${p.zap * 1.6})`; c.lineWidth = 6; c.beginPath(); c.moveTo(1185, 164); c.lineTo(p.bx || p.x, L.y); c.stroke(); }
        const bob = Math.abs(Math.sin(p.walk * 3)) * 10 * Math.min(1, p.v / 60);
        if (p.v > 100) { c.strokeStyle = 'rgba(255,255,255,0.6)'; c.lineWidth = 3; for (let k = 0; k < 3; k++) { c.beginPath(); c.moveTo(p.x - 38 - k * 8, L.y - 12 + k * 10); c.lineTo(p.x - 76 - k * 14, L.y - 12 + k * 10); c.stroke(); } }
        const frozen = s.light === 'red' && !p.done && p.back <= 0;
        g.blob(c, p, p.x, L.y - bob, L.r, { look: { x: frozen ? 0 : 1, y: 0 }, walk: p.walk * 6, mood: p.back > 0 ? 'dizzy' : p.done ? 'grin' : frozen ? 'wow' : p.v > 100 ? 'angry' : 'happy', squash: frozen ? Math.sin(g.t * 50) * 0.03 : -0.06 * Math.sin(p.walk * 6), crown: s.order[0] === p });
      }
      g.vignette(c, 0.3);
    },
  });

  // ===================================================================== SHELL GAME
  const SG = { XS: [380, 640, 900], Y: 470, ROUNDS: 4, PICK: 3.6 };
  function sgSlotCup(s, slot) { return s.cups.find((cp) => cp.slot === slot); }
  function sgStart(g, s) {
    s.round++; s.phase = 'show'; s.pt = 0;
    s.swapsLeft = 3 + s.round * 2; s.swapDur = [0.55, 0.42, 0.33, 0.26][s.round - 1] || 0.24; s.sw = null;
    for (const cp of s.cups) { cp.x = SG.XS[cp.slot]; cp.y = SG.Y; cp.lift = 0; }
    for (const p of g.players) { p.lock = null; p.lockT = 0; p.belief = Math.random() < 0.9 + (p.skill ?? g.botSkill) * 0.1 ? s.gem : U.randi(0, 2); p.res = null; } // each bot's own eye
  }
  function drawCup(c, x, y, lift, t, hl) {
    c.fillStyle = `rgba(0,0,0,${0.35 - lift * 0.003})`; c.beginPath(); c.ellipse(x, y + 4, 62, 14, 0, 0, TAU); c.fill();
    const top = y - lift;
    c.save(); c.translate(x, top);
    const gr = c.createLinearGradient(-60, 0, 60, 0); gr.addColorStop(0, '#7b1022'); gr.addColorStop(0.35, '#e63950'); gr.addColorStop(0.55, '#ff8095'); gr.addColorStop(1, '#8e1328');
    c.fillStyle = gr; c.beginPath(); c.moveTo(-56, 0); c.lineTo(56, 0); c.lineTo(38, -118); c.quadraticCurveTo(0, -128, -38, -118); c.closePath(); c.fill();
    c.fillStyle = '#ffd166'; c.beginPath(); c.moveTo(-54, -14); c.lineTo(54, -14); c.lineTo(52, -26); c.lineTo(-52, -26); c.fill();
    c.beginPath(); c.moveTo(-44, -88); c.lineTo(44, -88); c.lineTo(42, -98); c.lineTo(-42, -98); c.fill();
    c.fillStyle = '#fff6d0'; for (let i = -1; i <= 1; i++) { const sx = i * 22, sy = -56; c.beginPath(); for (let k = 0; k < 10; k++) { const r = k % 2 ? 4 : 9, a = -PI / 2 + k * PI / 5; c.lineTo(sx + Math.cos(a) * r, sy + Math.sin(a) * r); } c.fill(); }
    c.fillStyle = '#c1121f'; c.beginPath(); c.ellipse(0, -120, 38, 8, 0, 0, TAU); c.fill();
    c.fillStyle = '#5a0a14'; c.beginPath(); c.ellipse(0, 0, 56, 10, 0, 0, PI); c.fill();
    if (hl) { c.strokeStyle = hl; c.lineWidth = 5; c.beginPath(); c.moveTo(-56, 0); c.lineTo(38, -118 + 0); c.stroke(); }
    c.restore();
  }
  function drawGem(c, x, y, t) {
    drawGlow(c, '120,230,255', 60, x, y - 22, 0.7 + 0.3 * Math.sin(t * 6));
    c.save(); c.translate(x, y - 24);
    c.fillStyle = '#4cc9f0'; c.beginPath(); c.moveTo(-26, -6); c.lineTo(-14, -20); c.lineTo(14, -20); c.lineTo(26, -6); c.lineTo(0, 24); c.closePath(); c.fill();
    c.fillStyle = '#b9f6ff'; c.beginPath(); c.moveTo(-14, -20); c.lineTo(14, -20); c.lineTo(8, -6); c.lineTo(-8, -6); c.fill();
    c.fillStyle = '#3a0ca3'; c.globalAlpha = 0.35; c.beginPath(); c.moveTo(0, 24); c.lineTo(26, -6); c.lineTo(8, -6); c.fill(); c.globalAlpha = 1;
    c.restore();
  }
  MM.register({
    id: 'shell-game', name: 'Shell Game', emoji: '🥤', hue: 350,
    tag: 'Follow the gem!',
    desc: 'Watch which cup hides the gem… then the cups shuffle, faster every round! Walk under the cup you think has the gem and press Action to lock in. Faster correct picks score more.',
    controls: 'Left / Right = choose a cup · Action = LOCK IN',
    goal: 'Most points after 4 rounds wins!',
    duration: 45, noTimer: true, rankBy: 'score',
    init(g) {
      const s = g.state; s.round = 0; s.cups = [0, 1, 2].map((k) => ({ id: k, slot: k, x: SG.XS[k], y: SG.Y, lift: 0 })); s.gem = U.randi(0, 2); s.bulbs = 26;
      g.players.forEach((p, k) => Object.assign(p, { cx: 640 + (k - (g.players.length - 1) / 2) * 90, vx: 0, walk: 0, lock: null, lockT: 0, belief: 0, res: null, delay: 1, squish: 0 }));
      sgStart(g, s);
    },
    update(g, dt) {
      const s = g.state;
      s.pt += dt;
      for (const p of g.players) {
        p.squish = Math.max(0, p.squish - dt * 2);
        if (p.lock === null) { p.vx += p.in.x * 3200 * dt; }
        p.vx *= Math.exp(-9 * dt);
        p.cx = U.clamp(p.cx + p.vx * dt, 300, 980); p.walk += Math.abs(p.vx) * dt * 0.05;
      }
      if (s.phase === 'show') {
        const gc = s.cups.find((cp) => cp.id === s.gem);
        gc.lift = s.pt < 0.3 ? 0 : s.pt < 1.5 ? Math.sin(Math.min(1, (s.pt - 0.3) / 0.3) * PI / 2) * 110 : Math.max(0, 110 - (s.pt - 1.5) * 500);
        if (s.pt > 0.32 && !s.shown) { s.shown = true; g.sfx('ding'); g.fx.sparkle(SG.XS[gc.slot], SG.Y - 30, '#b9f6ff', 16); }
        if (s.pt > 1.9) { s.phase = 'shuffle'; s.pt = 0; s.shown = false; g.sfx('go'); }
      } else if (s.phase === 'shuffle') {
        if (!s.sw) {
          const a = U.randi(0, 2); let b = U.randi(0, 1); if (b >= a) b++;
          s.sw = { a: sgSlotCup(s, a), b: sgSlotCup(s, b), xa: SG.XS[a], xb: SG.XS[b], sa: a, sb: b, t: 0 };
          g.sfx('whoosh');
          // each bot tries to follow the cup it believes in
          for (const p of g.players) {
            if (p.belief !== s.sw.a.id && p.belief !== s.sw.b.id) continue;
            const sk = p.skill ?? g.botSkill; // each bot tracks with its own skill (fast swaps are harder)
            const pf = U.clamp(1 - Math.pow(1 - sk, 1.3) * 0.5 * Math.pow(0.55 / s.swapDur, 1.2), 0.5, 0.997);
            if (Math.random() > pf) p.belief = p.belief === s.sw.a.id ? s.sw.b.id : s.sw.a.id;
          }
        }
        const w = s.sw; w.t += dt / s.swapDur;
        const k = U.easeInOut(Math.min(1, w.t));
        w.a.x = U.lerp(w.xa, w.xb, k); w.a.y = SG.Y - Math.sin(k * PI) * 46;
        w.b.x = U.lerp(w.xb, w.xa, k); w.b.y = SG.Y + Math.sin(k * PI) * 30;
        if (w.t >= 1) {
          w.a.slot = w.sb; w.b.slot = w.sa; w.a.x = w.xb; w.b.x = w.xa; w.a.y = w.b.y = SG.Y; s.sw = null;
          if (--s.swapsLeft <= 0) { s.phase = 'pick'; s.pt = 0; g.sfx('select'); for (const p of g.players) { const sk = p.skill ?? g.botSkill; p.delay = U.lerp(U.rand(0.9, 2.2), U.rand(0.25, 0.5), sk); } }
        }
      } else if (s.phase === 'pick') {
        for (const p of g.players) {
          if (p.lock === null && p.in.ap) {
            let best = 0; for (let k = 1; k < 3; k++) if (Math.abs(SG.XS[k] - p.cx) < Math.abs(SG.XS[best] - p.cx)) best = k;
            p.lock = best; p.lockT = s.pt; p.squish = 0.4; p.vx = 0;
            g.sfx('blip'); g.fx.ring(SG.XS[best], SG.Y + 40, p.color.light, 40);
          }
        }
        if (s.pt > SG.PICK || (g.players.every((p) => p.lock !== null) && s.pt > 0.6)) {
          s.phase = 'reveal'; s.pt = 0;
          const gslot = s.cups.find((cp) => cp.id === s.gem).slot;
          let any = false;
          for (const p of g.players) {
            if (p.lock === gslot) {
              const pts = 10 + Math.ceil(10 * (1 - p.lockT / SG.PICK)); any = true;
              g.addScore(p, pts, { x: p.cx, y: 560 }); p.res = 'win';
              g.fx.confetti(SG.XS[gslot], SG.Y - 80, 26, { speed: 360 });
            } else { p.res = 'lose'; g.fx.text(p.cx, 570, p.lock === null ? 'TOO SLOW!' : 'MISS!', '#ff8fa3', 24); }
          }
          g.sfx(any ? 'win' : 'lose'); g.shake(any ? 6 : 3);
          g.fx.sparkle(SG.XS[gslot], SG.Y - 30, '#b9f6ff', 24);
        }
      } else if (s.phase === 'reveal') {
        for (const cp of s.cups) cp.lift = Math.min(1, s.pt / 0.35) * 110;
        if (s.pt > 2.3) {
          if (s.round >= SG.ROUNDS) g.finish();
          else { for (const cp of s.cups) cp.lift = 0; s.gem = U.randi(0, 2); sgStart(g, s); }
        }
      }
    },
    bot(g, p, dt) {
      const s = g.state;
      const cp = s.cups.find((q) => q.id === p.belief);
      const tx = cp.x + (p.i - (g.players.length - 1) / 2) * 14;
      const dx = tx - p.cx;
      const x = Math.abs(dx) < 8 ? 0 : U.clamp(dx / 60, -1, 1) * U.lerp(0.6, 1, g.botSkill);
      const a = s.phase === 'pick' && p.lock === null && Math.abs(dx) < 40 && s.pt > p.delay;
      return { x, y: 0, a };
    },
    draw(g, c) {
      const s = g.state;
      // carnival tent
      for (let i = 0; i < 16; i++) { c.fillStyle = i % 2 ? '#c1121f' : '#fdf0d5'; c.beginPath(); c.moveTo(W / 2, -200); c.lineTo(i * 80 - 40 + Math.sin(g.t + i) * 4, H); c.lineTo(i * 80 + 40 + Math.sin(g.t + i + 1) * 4, H); c.fill(); }
      const sh = c.createLinearGradient(0, 0, 0, H); sh.addColorStop(0, 'rgba(40,0,30,0.55)'); sh.addColorStop(1, 'rgba(40,0,30,0.15)');
      c.fillStyle = sh; c.fillRect(0, 0, W, H);
      // scalloped valance
      c.fillStyle = '#ffd166'; for (let x = 0; x < W; x += 64) { c.beginPath(); c.arc(x + 32, 92, 32, 0, PI); c.fill(); }
      c.fillStyle = '#003049'; c.fillRect(0, 76, W, 18);
      for (let i = 0; i < s.bulbs; i++) { const x = 25 + i * 49, y = 102 + Math.sin(i * 0.7) * 4; const on = (Math.floor(g.t * 4) + i) % 3 === 0; drawGlow(c, '255,220,120', 18, x, y, on ? 0.9 : 0.3); c.fillStyle = on ? '#fff6c2' : '#d4a017'; c.beginPath(); c.arc(x, y, 4, 0, TAU); c.fill(); }
      // spotlight + table
      const sp = c.createRadialGradient(W / 2, SG.Y - 60, 30, W / 2, SG.Y - 60, 420); sp.addColorStop(0, 'rgba(255,240,200,0.35)'); sp.addColorStop(1, 'rgba(255,240,200,0)');
      c.fillStyle = sp; c.fillRect(0, 0, W, H);
      c.fillStyle = '#5d2e0f'; c.fillRect(220, SG.Y + 30, 840, 30);
      const tg = c.createLinearGradient(0, SG.Y - 40, 0, SG.Y + 40); tg.addColorStop(0, '#1b7a43'); tg.addColorStop(1, '#0f5130');
      c.fillStyle = tg; c.beginPath(); c.moveTo(270, SG.Y - 40); c.lineTo(1010, SG.Y - 40); c.lineTo(1060, SG.Y + 32); c.lineTo(220, SG.Y + 32); c.fill();
      c.strokeStyle = '#ffd166'; c.lineWidth = 4; c.stroke();
      // gem (under its cup) then cups, back-most first
      const gc = s.cups.find((cp) => cp.id === s.gem);
      const cups = s.cups.slice().sort((a, b) => a.y - b.y);
      if (gc.lift > 20) drawGem(c, gc.x, SG.Y, g.t);
      for (const cp of cups) drawCup(c, cp.x, cp.y, cp.lift, g.t, null);
      // player pointers over the cups
      for (const p of g.players) {
        let best = 0; for (let k = 1; k < 3; k++) if (Math.abs(SG.XS[k] - p.cx) < Math.abs(SG.XS[best] - p.cx)) best = k;
        const slot = p.lock !== null ? p.lock : best;
        const x = SG.XS[slot] + (p.i - (g.players.length - 1) / 2) * 26, y = SG.Y - 165 - (p.lock !== null ? 0 : Math.abs(Math.sin(g.t * 5 + p.i)) * 8);
        c.fillStyle = p.color.main; c.strokeStyle = '#1a0b33'; c.lineWidth = 3;
        c.beginPath(); c.moveTo(x - 11, y - 14); c.lineTo(x + 11, y - 14); c.lineTo(x, y + 2); c.closePath(); c.fill(); c.stroke();
        if (p.lock !== null) g.text(c, '✓', x, y - 30, { size: 20, color: p.color.light });
      }
      // players along the front
      for (const p of g.players.slice().sort((a, b) => (a.i % 2) - (b.i % 2))) {
        const y = 612 + (p.i % 2) * 52, x = p.cx + (p.i - (g.players.length - 1) / 2) * 30;
        const mood = p.res === 'win' && s.phase === 'reveal' ? 'grin' : p.res === 'lose' && s.phase === 'reveal' ? 'sad' : p.lock !== null ? 'happy' : 'wow';
        g.blob(c, p, x, y, 28, { look: { x: 0, y: -1 }, walk: p.walk, mood, squash: p.squish * 0.4, crown: s.phase === 'reveal' && p.res === 'win' });
      }
      const label = s.phase === 'show' ? 'WATCH THE GEM!' : s.phase === 'shuffle' ? 'SHUFFLE!' : s.phase === 'pick' ? 'PICK A CUP! ' + Math.max(0, Math.ceil(SG.PICK - s.pt)) : 'REVEAL!';
      g.text(c, 'ROUND ' + s.round + ' / ' + SG.ROUNDS, W / 2, 150, { size: 24, color: '#ffd166' });
      g.text(c, label, W / 2, 196, { size: 40, color: s.phase === 'pick' ? '#4ee07a' : '#fff' });
      g.vignette(c, 0.35);
    },
  });
})();
