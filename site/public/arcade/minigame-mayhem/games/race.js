/* Minigame Mayhem — race / movement / action minigames (contract: games/README.md). */
'use strict';
(function () {
  const { U, W, H } = MM;
  const TAU = U.TAU;
  const ORD = ['1ST!', '2ND!', '3RD!', '4TH'];
  const PLACE = ['1st', '2nd', '3rd', '4th'];

  // ------------------------------------------------------------ shared helpers
  function adiff(a, b) { let d = (a - b) % TAU; if (d > Math.PI) d -= TAU; if (d < -Math.PI) d += TAU; return d; }
  function wrap(v, m) { return ((v % m) + m) % m; }
  function mkCanvas(w, h) { const cv = document.createElement('canvas'); cv.width = w; cv.height = h; return [cv, cv.getContext('2d')]; }
  function lin(c, x0, y0, x1, y1, stops) { const gr = c.createLinearGradient(x0, y0, x1, y1); stops.forEach((s, i) => gr.addColorStop(i / (stops.length - 1), s)); return gr; }
  // race bookkeeping: p.done / p.place, s.order. Finishers score above everyone still racing.
  function crossLine(g, s, p, x, y) {
    if (p.done) return;
    p.done = true; s.order.push(p); p.place = s.order.length;
    g.sfx(p.place === 1 ? 'win' : 'good');
    g.fx.confetti(x, y, p.place === 1 ? 60 : 25, { speed: 420 });
    g.fx.text(x, y - 40, ORD[p.place - 1], p.color.light, 40);
    if (p.place === 1) g.shake(6);
  }
  function raceTick(g, s, dt, prog) {
    for (const p of g.players) p.score = p.done ? 10000 - p.place : prog(p);
    const n = g.players.length;
    if (s.order.length >= n) { g.finish(s.order.slice()); return; }
    if (s.order.length >= Math.max(1, n - 1)) {
      s.lastT = (s.lastT || 0) + dt;
      if (s.lastT > 3) g.finish(s.order.concat(g.players.filter((p) => !p.done).sort((a, b) => prog(b) - prog(a))));
    }
  }
  function cloud(c, x, y, k) { c.beginPath(); c.arc(x, y, 30 * k, 0, TAU); c.arc(x + 30 * k, y - 12 * k, 38 * k, 0, TAU); c.arc(x + 66 * k, y, 28 * k, 0, TAU); c.arc(x + 32 * k, y + 10 * k, 30 * k, 0, TAU); c.fill(); }

  // ===================================================================== HURDLE HOP
  const HPX = 42, HZ = 72, HX0 = 250, HHGT = 0.55;
  MM.register({
    id: 'hurdle-hop', name: 'Hurdle Hop', emoji: '🏃', hue: 8,
    tag: 'Leap every hurdle!',
    desc: 'Everyone sprints down their own lane under the stadium lights. Press action to leap each hurdle. Clip one and you trip!',
    controls: 'Action = JUMP (time it before each hurdle)',
    goal: 'First across the finish line wins!',
    duration: 40, rankBy: 'score',
    init(g) {
      const s = g.state; s.len = 170; s.order = []; s.lastT = 0; s.cam = 0;
      s.hurdles = []; let d = 14; while (d < s.len - 8) { s.hurdles.push(d); d += U.rand(7.5, 12.5); }
      s.crowd = []; for (let i = 0; i < 90; i++) s.crowd.push({ x: i * 15.5, row: i % 3, c: MM.COLORS[i % 4].main, ph: U.rand(0, TAU) });
      s.flashes = [];
      g.players.forEach((p) => Object.assign(p, { d: 0, v: 0, z: 0, vz: 0, trip: 0, walk: 0, done: false, place: 0, knocked: [], squish: 0, botFor: -1, botTgt: 3, botPrev: false, air: false }));
    },
    update(g, dt) {
      const s = g.state;
      for (const p of g.players) {
        p.squish = Math.max(0, p.squish - dt * 2);
        if (p.done) { p.v *= Math.exp(-2.2 * dt); p.d += p.v * dt; p.walk += p.v * dt * 1.1; continue; }
        if (p.trip > 0) p.trip -= dt;
        else p.v += (9.3 - p.v) * 0.95 * dt;
        if (p.in.ap && p.z <= 0 && p.trip <= 0) {
          p.vz = 5.4; p.air = true; p.squish = 0;
          g.sfx('jump');
          g.fx.burst(lx(p), laneGround(g, p) - 4, '#f3c6a0', 6, { speed: 120, life: 0.35, gravity: 300, angle: Math.PI, spread: 0.7 });
        }
        if (p.air) {
          p.vz -= 17 * dt; p.z += p.vz * dt;
          if (p.z <= 0) { p.z = 0; p.vz = 0; p.air = false; p.squish = 0.35; g.fx.burst(lx(p), laneGround(g, p) - 2, '#f3c6a0', 5, { speed: 90, life: 0.3, gravity: 200 }); }
        }
        const prev = p.d; p.d += p.v * dt; p.walk += p.v * dt * 1.1;
        for (let k = 0; k < s.hurdles.length; k++) {
          const h = s.hurdles[k];
          if (h <= prev || h > p.d) continue;
          if (p.z < HHGT && !p.knocked.some((o) => o.k === k)) {
            p.knocked.push({ k, t: g.t }); p.trip = 0.55; p.v = 1.8;
            const x = lx(p) + 10, y = laneGround(g, p) - 30;
            g.fx.burst(x, y, ['#fff', '#ff6b6b', '#ffe27a'], 16, { speed: 280, life: 0.5, shape: 'star', gravity: 300 });
            g.fx.text(x, y - 30, 'TRIP!', '#ff8fa3', 28); g.sfx('hit'); g.shake(5);
          } else if (p.z >= 0.75) { p.v = Math.min(10.6, p.v + 0.7); g.fx.sparkle(lx(p), laneGround(g, p) - 30, '#ffe27a', 8); if (!p.bot) { g.fx.text(lx(p) + 40, laneGround(g, p) - 70, 'PERFECT!', '#ffe27a', 24); g.sfx('ding'); } }
          else if (p.z >= HHGT) g.fx.sparkle(lx(p), laneGround(g, p) - 20, p.color.light, 3);
        }
        if (p.d >= s.len) crossLine(g, s, p, lx(p), laneGround(g, p) - 40);
      }
      s.cam = U.lerp(s.cam, Math.max(...g.players.map((p) => p.d)), 1 - Math.exp(-3 * dt));
      if (Math.random() < dt * 6) s.flashes.push({ x: U.rand(0, W), y: U.rand(170, 250), life: 0.15 });
      for (let i = s.flashes.length - 1; i >= 0; i--) { s.flashes[i].life -= dt; if (s.flashes[i].life <= 0) s.flashes.splice(i, 1); }
      raceTick(g, s, dt, (p) => p.d);
    },
    bot(g, p) {
      const s = g.state;
      if (p.done) return { a: false };
      let next = null; for (const h of s.hurdles) if (h > p.d + 0.15) { next = h; break; }
      if (next === null) return { a: false };
      if (p.botFor !== next) {
        p.botFor = next;
        p.botTgt = 2.7 * p.v / 9 + 0.7 + U.rand(-1, 1) * (1 - g.botSkill) * 1.7;
        if (Math.random() < (1 - g.botSkill) * 0.2) p.botTgt = U.rand(0.1, 0.8); // late!
      }
      const a = !p.botPrev && p.z <= 0 && p.trip <= 0 && next - p.d <= p.botTgt;
      p.botPrev = a;
      return { x: 0, y: 0, a };
    },
    hudText(g, p) { return p.done ? PLACE[p.place - 1] + ' place' : Math.floor(p.d) + ' / ' + g.state.len + ' m'; },
    draw(g, c) {
      const s = g.state, n = g.players.length;
      // evening sky + floodlights
      c.fillStyle = lin(c, 0, 0, 0, 300, ['#140c3a', '#4a2a7a', '#f2777a']); c.fillRect(0, 0, W, 300);
      for (let i = 0; i < 30; i++) { c.fillStyle = `rgba(255,255,255,${0.3 + 0.3 * Math.sin(g.t * 2 + i)})`; c.fillRect((i * 97) % W, (i * 53) % 120 + 6, 2, 2); }
      for (const fxp of [120, W - 120]) {
        c.fillStyle = '#2a2140'; c.fillRect(fxp - 5, 90, 10, 170);
        c.fillStyle = '#fff8d0'; U.roundRect(c, fxp - 40, 78, 80, 22, 6); c.fill();
        const bm = c.createLinearGradient(0, 100, 0, 720); bm.addColorStop(0, 'rgba(255,250,210,0.28)'); bm.addColorStop(1, 'rgba(255,250,210,0)');
        c.fillStyle = bm; c.beginPath(); c.moveTo(fxp - 30, 100); c.lineTo(fxp + 30, 100); c.lineTo(W / 2 + (fxp - W / 2) * 0.1 + 260, 720); c.lineTo(W / 2 + (fxp - W / 2) * 0.1 - 260, 720); c.fill();
      }
      // stands + crowd (parallax with the leader)
      c.fillStyle = lin(c, 0, 150, 0, 270, ['#3a2f5e', '#241c3d']); c.fillRect(0, 150, W, 120);
      const span = 90 * 15.5;
      for (const m of s.crowd) {
        const x = wrap(m.x - s.cam * HPX * 0.25, span) - 20;
        if (x > W + 20) continue;
        const y = 180 + m.row * 26 - Math.abs(Math.sin(g.t * 7 + m.ph)) * 7;
        c.fillStyle = m.c; c.beginPath(); c.arc(x, y, 9, 0, TAU); c.fill();
        c.fillStyle = MM.shade(m.c, -0.3); c.fillRect(x - 9, y + 7, 18, 10);
      }
      for (const f of s.flashes) { c.fillStyle = `rgba(255,255,255,${f.life * 6})`; c.beginPath(); c.arc(f.x, f.y, 6, 0, TAU); c.fill(); }
      c.fillStyle = '#ece4ff'; c.fillRect(0, 262, W, 8);
      // progress bar
      const bx = 330, bw = W - 660, by = 112;
      c.fillStyle = 'rgba(10,5,30,0.6)'; U.roundRect(c, bx - 20, by - 16, bw + 60, 32, 16); c.fill();
      c.fillStyle = 'rgba(255,255,255,0.25)'; c.fillRect(bx, by - 2, bw, 4);
      for (let k = 0; k < 4; k++) { c.fillStyle = k % 2 ? '#111' : '#fff'; c.fillRect(bx + bw + 4, by - 12 + k * 6, 6, 6); c.fillStyle = k % 2 ? '#fff' : '#111'; c.fillRect(bx + bw + 10, by - 12 + k * 6, 6, 6); }
      for (const p of g.players) g.blob(c, p, bx + bw * Math.min(1, p.d / s.len), by - 2, 10, { shadow: false, feet: false, mood: p.done ? 'grin' : 'happy' });
      // lanes
      const top = 270, laneH = (H - top) / n;
      for (const p of g.players) {
        const y0 = top + p.i * laneH, gy = y0 + laneH - 14;
        c.fillStyle = p.i % 2 ? '#c8442f' : '#d6533c'; c.fillRect(0, y0, W, laneH);
        c.fillStyle = 'rgba(0,0,0,0.08)'; for (let x = wrap(-p.d * HPX, 24); x < W; x += 24) c.fillRect(x, y0, 2, laneH);
        c.fillStyle = '#fff'; c.fillRect(0, y0, W, 3);
        for (let m = Math.ceil((p.d - 8) / 10) * 10; m < p.d + 30; m += 10) {
          if (m < 0 || m > s.len) continue;
          const x = HX0 + (m - p.d) * HPX;
          c.fillStyle = 'rgba(255,255,255,0.35)'; c.fillRect(x - 1, y0 + 3, 3, laneH - 3);
          g.text(c, m + 'm', x + 22, y0 + 16, { size: 13, color: 'rgba(255,255,255,0.8)', stroke: false });
        }
        // start number + finish line
        const sx = HX0 - p.d * HPX;
        if (sx > -60) g.text(c, String(p.i + 1), sx - 60, y0 + laneH / 2, { size: Math.min(60, laneH * 0.6), color: 'rgba(255,255,255,0.5)', stroke: false });
        const fx = HX0 + (s.len - p.d) * HPX;
        if (fx > -40 && fx < W + 40) for (let yy = y0 + 3; yy < y0 + laneH; yy += 12) for (let k = 0; k < 2; k++) { c.fillStyle = (Math.floor((yy - y0) / 12) + k) % 2 ? '#111' : '#fff'; c.fillRect(fx + k * 12 - 12, yy, 12, Math.min(12, y0 + laneH - yy)); }
        // hurdles
        for (let k = 0; k < s.hurdles.length; k++) {
          const hx = HX0 + (s.hurdles[k] - p.d) * HPX;
          if (hx < -40 || hx > W + 40) continue;
          const kn = p.knocked.find((o) => o.k === k);
          const ang = kn ? Math.min(1.45, (g.t - kn.t) * 7) : 0;
          drawHurdle(c, hx, gy, ang);
        }
      }
      // runners (drawn last so jumps can overlap the lane above)
      for (const p of g.players) {
        const y0 = top + p.i * laneH, gy = y0 + laneH - 14;
        const r = Math.min(28, laneH * 0.26), x = HX0;
        const y = gy - r - p.z * HZ;
        c.fillStyle = `rgba(0,0,0,${0.3 - Math.min(0.2, p.z * 0.25)})`; c.beginPath(); c.ellipse(x, gy - 2, r * (0.9 - p.z * 0.3), r * 0.22, 0, 0, TAU); c.fill();
        if (p.v > 8.2 && p.trip <= 0) { c.strokeStyle = 'rgba(255,255,255,0.45)'; c.lineWidth = 3; for (let i = 0; i < 3; i++) { c.beginPath(); c.moveTo(x - r - 6 - i * 6, y - 8 + i * 9); c.lineTo(x - r - 46 - i * 12, y - 8 + i * 9); c.stroke(); } }
        const bob = p.air ? 0 : Math.abs(Math.sin(p.walk * 2.6)) * r * 0.25 * Math.min(1, p.v / 5);
        const sq = p.air ? -0.12 : p.squish * 0.8 - 0.05 * Math.sin(p.walk * 5.2);
        g.blob(c, p, x, y - bob, r, { look: { x: 1, y: p.air ? -0.3 : 0 }, walk: p.walk * 5.2, squash: sq, shadow: false, rot: p.trip > 0 ? (0.55 - p.trip) * 11 : p.air ? -0.15 : 0.08, mood: p.trip > 0 ? 'dizzy' : p.done ? 'grin' : p.air ? 'wow' : 'happy', crown: s.order[0] === p });
        if (p.done) g.text(c, ORD[p.place - 1], x + 90, gy - r, { size: Math.min(34, laneH * 0.35), color: p.color.light });
      }
      g.vignette(c, 0.3);
    },
  });
  function lx() { return HX0; }
  function laneGround(g, p) { const top = 270, laneH = (H - top) / g.players.length; return top + p.i * laneH + laneH - 14; }
  function drawHurdle(c, hx, gy, ang) {
    const hh = HHGT * HZ;
    c.save(); c.translate(hx, gy); c.rotate(ang);
    c.fillStyle = 'rgba(0,0,0,0.25)'; c.beginPath(); c.ellipse(8, 0, 16, 4, 0, 0, TAU); c.fill();
    c.strokeStyle = '#d9dde8'; c.lineWidth = 4; c.lineCap = 'round';
    c.beginPath(); c.moveTo(0, 0); c.lineTo(0, -hh); c.moveTo(14, -14); c.lineTo(14, -hh - 14); c.stroke();
    c.strokeStyle = '#555c70'; c.beginPath(); c.moveTo(-6, 0); c.lineTo(6, 0); c.moveTo(8, -14); c.lineTo(20, -14); c.stroke();
    c.lineWidth = 9; c.strokeStyle = '#fff'; c.beginPath(); c.moveTo(-2, -hh); c.lineTo(16, -hh - 14); c.stroke();
    c.strokeStyle = '#e63946'; c.lineWidth = 9; c.lineCap = 'butt'; c.setLineDash([5, 5]); c.beginPath(); c.moveTo(-2, -hh); c.lineTo(16, -hh - 14); c.stroke(); c.setLineDash([]);
    c.restore();
  }

  // ===================================================================== KART RING
  const KHW = 50, KLAPS = 3, KMAXV = 370;
  MM.register({
    id: 'kart-ring', name: 'Kart Ring', emoji: '🏎️', hue: 120,
    tag: 'Three laps. Go go go!',
    desc: 'Race go-karts around a twisty circuit. Point the stick where you want to drive. Stay on the asphalt, grass is slow! You have 3 boosts.',
    controls: 'Stick = steer & drive · Action = BOOST (3 per race)',
    goal: 'First to finish 3 laps wins!',
    duration: 45, rankBy: 'score',
    init(g) {
      const s = g.state; s.order = []; s.lastT = 0; s.skids = []; s.blimp = U.rand(0, W);
      const ctrl = [[150, 600], [140, 330], [230, 180], [420, 175], [520, 300], [640, 385], [760, 300], [860, 180], [1080, 175], [1160, 330], [1060, 450], [1140, 585], [960, 632], [640, 602], [380, 632]];
      s.pts = buildLoop(ctrl, 12); const N = s.N = s.pts.length;
      s.ang = s.pts.map((pt, i) => { const q = s.pts[(i + 1) % N]; return Math.atan2(q[1] - pt[1], q[0] - pt[0]); });
      s.bgc = trackCanvas(s);
      const grid = U.shuffle(g.players.map((p, k) => k));
      g.players.forEach((p, i) => {
        const k = grid[i];
        const back = 4 + Math.floor(k / 2) * 5, j = N - back, side = (k % 2 ? 1 : -1) * 22;
        const a = s.ang[j];
        Object.assign(p, { x: s.pts[j][0] - Math.sin(a) * side, y: s.pts[j][1] + Math.cos(a) * side, vx: 0, vy: 0, ang: a, seg: j, prog: -back, lap: 0, boosts: 3, boostT: 0, dashT: 0, off: false, done: false, place: 0, laneOff: U.rand(-18, 18), squish: 0, botA: false, pace: U.rand(0.95, 1.03) });
      });
    },
    update(g, dt) {
      const s = g.state, N = s.N, A = g.arena;
      for (const p of g.players) {
        const k = p.in, mag = Math.min(1, Math.hypot(k.x, k.y));
        if (mag > 0.2) { const da = adiff(Math.atan2(k.y, k.x), p.ang); const tr = 4.3 * dt; p.ang += U.clamp(da, -tr, tr); }
        p.boostT -= dt; p.dashT = p.boostT;
        if (k.ap && p.boosts > 0 && p.boostT <= 0) {
          p.boosts--; p.boostT = 1.1; g.sfx('whoosh'); g.shake(3);
          g.fx.burst(p.x - Math.cos(p.ang) * 24, p.y - Math.sin(p.ang) * 24, ['#ffd166', '#ff7b00', '#fff'], 18, { speed: 260, life: 0.4, gravity: 0, angle: p.ang + Math.PI, spread: 0.5 });
        }
        const fx = Math.cos(p.ang), fy = Math.sin(p.ang);
        let fwd = p.vx * fx + p.vy * fy, lat = -p.vx * fy + p.vy * fx;
        const thr = p.done ? 0.25 : mag;
        const top = KMAXV * (p.off ? 0.45 : 1) * (p.boostT > 0 ? 1.55 : 1) * thr;
        fwd += (top - fwd) * Math.min(1, (top > fwd ? 1.5 : 3) * dt);
        const prevLat = lat; lat *= Math.exp(-7 * dt);
        p.vx = fx * fwd - fy * lat; p.vy = fy * fwd + fx * lat;
        p.x += p.vx * dt; p.y += p.vy * dt;
        if (p.x < A.x + 20) { p.x = A.x + 20; p.vx = Math.abs(p.vx) * 0.4; } if (p.x > A.x + A.w - 20) { p.x = A.x + A.w - 20; p.vx = -Math.abs(p.vx) * 0.4; }
        if (p.y < A.y + 20) { p.y = A.y + 20; p.vy = Math.abs(p.vy) * 0.4; } if (p.y > A.y + A.h + 20) { p.y = A.y + A.h + 20; p.vy = -Math.abs(p.vy) * 0.4; }
        // nearest centreline sample (global search, progress delta clamped so shortcuts don't pay)
        let best = 0, bd = 1e12;
        for (let i = 0; i < N; i++) { const dx = s.pts[i][0] - p.x, dy = s.pts[i][1] - p.y, d = dx * dx + dy * dy; if (d < bd) { bd = d; best = i; } }
        let delta = best - p.seg; if (delta > N / 2) delta -= N; if (delta < -N / 2) delta += N;
        p.prog += U.clamp(delta, -6, 6); p.seg = best;
        const wasOff = p.off; p.off = Math.sqrt(bd) > KHW + 4;
        if (p.off && Math.random() < dt * 25 * Math.min(1, Math.abs(fwd) / 150)) g.fx.burst(p.x, p.y, ['#6ab04c', '#3d7a2a', '#a3d977'], 2, { speed: 120, life: 0.4, gravity: 150 });
        if (p.off && !wasOff && Math.abs(fwd) > 200) g.sfx('splash');
        if (Math.abs(prevLat) > 90 && !p.off && Math.random() < 0.5) { s.skids.push({ x: p.x, y: p.y, a: p.ang, life: 2.5 }); if (s.skids.length > 260) s.skids.shift(); }
        if (p.boostT > 0 && Math.random() < 0.6) g.fx.burst(p.x - fx * 26, p.y - fy * 26, ['#ffd166', '#ff7b00'], 1, { speed: 80, life: 0.25, gravity: 0, size: 7 });
        const lap = Math.floor(p.prog / N);
        if (lap > p.lap && !p.done) {
          p.lap = lap;
          if (lap >= KLAPS) crossLine(g, s, p, p.x, p.y - 30);
          else { g.fx.text(p.x, p.y - 40, lap === KLAPS - 1 ? 'FINAL LAP!' : 'LAP ' + (lap + 1), p.color.light, 26); g.sfx('ding'); }
        }
        p.squish = Math.max(0, p.squish - dt * 2);
      }
      MM.bumpPlayers(g, 24, 0.5);
      for (let i = s.skids.length - 1; i >= 0; i--) { s.skids[i].life -= dt; if (s.skids[i].life <= 0) s.skids.splice(i, 1); }
      s.blimp = (s.blimp + dt * 30) % (W + 400);
      raceTick(g, s, dt, (p) => p.prog);
    },
    bot(g, p, dt) {
      const s = g.state, N = s.N;
      if (Math.random() < dt * 0.6) p.laneOff = U.rand(-22, 22) * (1.2 - g.botSkill);
      const look = 7 + Math.round(g.botSkill * 4);
      const j = (p.seg + look) % N, a = s.ang[j];
      const tx = s.pts[j][0] - Math.sin(a) * p.laneOff, ty = s.pts[j][1] + Math.cos(a) * p.laneOff;
      const mv = g.steer(p, tx, ty, 0.5);
      const turn = Math.abs(adiff(s.ang[(p.seg + look * 2) % N], s.ang[p.seg]));
      let thr = U.lerp(0.84, 0.97, g.botSkill) * p.pace * (turn > 0.9 ? U.lerp(0.62, 0.8, g.botSkill) : 1);
      const want = p.boosts > 0 && turn < 0.25 && p.lap >= 0 && g.t > 2 && g.chance(0.35 + g.botSkill * 0.4, dt);
      const aPress = want && !p.botA; p.botA = aPress;
      return { x: mv.x * thr, y: mv.y * thr, a: aPress };
    },
    hudText(g, p) { return p.done ? PLACE[p.place - 1] + ' place' : 'Lap ' + Math.min(KLAPS, Math.max(1, p.lap + 1)) + '/' + KLAPS + '  ' + '⚡'.repeat(p.boosts); },
    draw(g, c) {
      const s = g.state;
      c.drawImage(s.bgc, 0, 0);
      // drifting cloud shadows
      for (let i = 0; i < 2; i++) { const x = wrap(g.t * 25 + i * 700, W + 600) - 300; c.fillStyle = 'rgba(0,30,0,0.08)'; c.beginPath(); c.ellipse(x, 300 + i * 220, 260, 110, 0.3, 0, TAU); c.fill(); }
      // skid marks
      c.lineWidth = 4; c.lineCap = 'round';
      for (const k of s.skids) {
        c.strokeStyle = `rgba(20,20,20,${Math.min(0.35, k.life * 0.2)})`;
        const sx = -Math.sin(k.a) * 10, sy = Math.cos(k.a) * 10, fx = Math.cos(k.a) * 6, fy = Math.sin(k.a) * 6;
        c.beginPath(); c.moveTo(k.x + sx - fx, k.y + sy - fy); c.lineTo(k.x + sx + fx, k.y + sy + fy); c.moveTo(k.x - sx - fx, k.y - sy - fy); c.lineTo(k.x - sx + fx, k.y - sy + fy); c.stroke();
      }
      // start lights gantry glow
      const sp = s.pts[0], sa = s.ang[0];
      c.save(); c.translate(sp[0], sp[1]); c.rotate(sa);
      c.fillStyle = '#333'; c.fillRect(-4, -KHW - 16, 8, 2 * KHW + 32);
      for (let i = 0; i < 3; i++) { c.fillStyle = g.t < 1 ? '#ff3030' : '#3dff6a'; c.beginPath(); c.arc(0, -24 + i * 24, 5, 0, TAU); c.fill(); }
      c.restore();
      // karts
      const ps = g.players.slice().sort((a, b) => a.y - b.y);
      for (const p of ps) drawKart(g, c, p);
      // blimp
      const bx = s.blimp - 200, by = 150 + Math.sin(g.t * 0.7) * 10;
      c.fillStyle = 'rgba(0,0,0,0.15)'; c.beginPath(); c.ellipse(bx + 40, by + 90, 70, 18, 0, 0, TAU); c.fill();
      c.fillStyle = lin(c, 0, by - 26, 0, by + 26, ['#fff', '#d9dde8', '#9aa3b8']); c.beginPath(); c.ellipse(bx, by, 80, 26, 0, 0, TAU); c.fill();
      c.fillStyle = '#ff4d6d'; c.beginPath(); c.moveTo(bx - 70, by); c.lineTo(bx - 100, by - 22); c.lineTo(bx - 100, by + 22); c.fill();
      c.fillStyle = '#3a3f55'; U.roundRect(c, bx - 18, by + 20, 36, 12, 4); c.fill();
      g.text(c, 'MAYHEM', bx, by, { size: 16, color: '#ff4d6d', stroke: false });
      g.vignette(c, 0.25);
    },
  });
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
    const out = [dense[0]]; let acc = 0;
    for (let i = 1; i <= dense.length; i++) {
      const a = dense[i - 1], b = dense[i % dense.length];
      let seg = Math.hypot(b[0] - a[0], b[1] - a[1]);
      while (acc + seg >= spacing) { const t = (spacing - acc) / seg; const q = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]; out.push(q); a[0] = q[0]; a[1] = q[1]; seg -= spacing - acc; acc = 0; }
      acc += seg;
    }
    if (out.length > 2 && Math.hypot(out[out.length - 1][0] - out[0][0], out[out.length - 1][1] - out[0][1]) < spacing * 0.5) out.pop();
    return out;
  }
  function trackCanvas(s) {
    const [cv, c] = mkCanvas(W, H);
    c.fillStyle = '#4fa83d'; c.fillRect(0, 0, W, H);
    for (let i = -10; i < 30; i++) { c.fillStyle = i % 2 ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.04)'; c.beginPath(); c.moveTo(i * 80, 0); c.lineTo(i * 80 + 80, 0); c.lineTo(i * 80 + 80 - 400, H); c.lineTo(i * 80 - 400, H); c.fill(); }
    // trees + tyre stacks away from the track
    const near = (x, y, m) => s.pts.some((q) => Math.hypot(q[0] - x, q[1] - y) < m);
    for (let i = 0; i < 70; i++) {
      const x = U.rand(20, W - 20), y = U.rand(90, H - 10);
      if (near(x, y, KHW + 45)) continue;
      if (i % 4 === 0) { for (let k = 0; k < 3; k++) { c.fillStyle = '#222'; c.beginPath(); c.arc(x + k * 13, y, 8, 0, TAU); c.fill(); c.fillStyle = k % 2 ? '#e63946' : '#fff'; c.beginPath(); c.arc(x + k * 13, y, 4, 0, TAU); c.fill(); } continue; }
      const r = U.rand(14, 24);
      c.fillStyle = 'rgba(0,0,0,0.2)'; c.beginPath(); c.arc(x + 6, y + 6, r, 0, TAU); c.fill();
      c.fillStyle = '#2d6a1f'; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill();
      c.fillStyle = '#3f8f2c'; c.beginPath(); c.arc(x - r * 0.25, y - r * 0.25, r * 0.65, 0, TAU); c.fill();
    }
    const path = () => { c.beginPath(); s.pts.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); };
    c.lineJoin = 'round'; c.lineCap = 'round';
    path(); c.strokeStyle = 'rgba(0,0,0,0.25)'; c.lineWidth = KHW * 2 + 26; c.stroke();
    path(); c.strokeStyle = '#fff'; c.lineWidth = KHW * 2 + 16; c.stroke();
    c.lineCap = 'butt'; c.setLineDash([16, 16]); path(); c.strokeStyle = '#e63946'; c.stroke(); c.setLineDash([]); c.lineCap = 'round';
    path(); c.strokeStyle = '#4a4a57'; c.lineWidth = KHW * 2; c.stroke();
    path(); c.strokeStyle = '#535361'; c.lineWidth = KHW * 1.3; c.stroke();
    c.setLineDash([18, 24]); path(); c.strokeStyle = 'rgba(255,255,255,0.45)'; c.lineWidth = 3; c.stroke(); c.setLineDash([]);
    // chevrons showing direction
    for (let i = 10; i < s.pts.length; i += 26) {
      const q = s.pts[i], a = s.ang[i];
      c.save(); c.translate(q[0], q[1]); c.rotate(a); c.strokeStyle = 'rgba(255,255,255,0.18)'; c.lineWidth = 5;
      c.beginPath(); c.moveTo(-8, -14); c.lineTo(4, 0); c.lineTo(-8, 14); c.stroke(); c.restore();
    }
    // checkered start line
    const q = s.pts[0], a = s.ang[0];
    c.save(); c.translate(q[0], q[1]); c.rotate(a);
    for (let yy = -KHW; yy < KHW; yy += 10) for (let k = 0; k < 2; k++) { c.fillStyle = (Math.floor((yy + KHW) / 10) + k) % 2 ? '#111' : '#fff'; c.fillRect(-10 + k * 10, yy, 10, 10); }
    c.restore();
    return cv;
  }
  function drawKart(g, c, p) {
    const fx = Math.cos(p.ang), fy = Math.sin(p.ang);
    if (p.boostT > 0) {
      const fl = 22 + Math.random() * 14;
      c.save(); c.translate(p.x - fx * 22, p.y - fy * 22); c.rotate(p.ang);
      c.fillStyle = '#ff7b00'; c.beginPath(); c.moveTo(0, -8); c.lineTo(-fl, 0); c.lineTo(0, 8); c.fill();
      c.fillStyle = '#ffe27a'; c.beginPath(); c.moveTo(0, -4); c.lineTo(-fl * 0.6, 0); c.lineTo(0, 4); c.fill();
      c.restore();
    }
    c.save(); c.translate(p.x, p.y); c.rotate(p.ang);
    c.fillStyle = 'rgba(0,0,0,0.3)'; U.roundRect(c, -22, -12, 48, 30, 8); c.fill();
    c.fillStyle = '#1b1b22';
    for (const [wx, wy] of [[-14, -16], [-14, 10], [12, -16], [12, 10]]) U.roundRect(c, wx - 6, wy, 13, 6, 2), c.fill();
    c.fillStyle = lin(c, 0, -13, 0, 13, [p.color.light, p.color.main, p.color.dark]);
    U.roundRect(c, -22, -13, 46, 26, 9); c.fill();
    c.strokeStyle = p.color.dark; c.lineWidth = 2.5; c.stroke();
    c.fillStyle = p.color.dark; c.fillRect(-26, -12, 6, 24);
    c.fillStyle = '#fff'; c.fillRect(17, -9, 6, 4); c.fillRect(17, 5, 6, 4);
    c.restore();
    g.blob(c, p, p.x - fx * 4, p.y - fy * 4 - 8, 15, { look: { x: fx, y: fy }, shadow: false, feet: false, mood: p.done ? 'grin' : p.boostT > 0 ? 'angry' : p.off ? 'wow' : 'happy', crown: g.state.order[0] === p });
  }

  // ===================================================================== FLAPPY FLOCK
  const FPW = 88, FGROUND = 662, FR = 21;
  MM.register({
    id: 'flappy-flock', name: 'Flappy Flock', emoji: '🐦', hue: 30,
    tag: 'Flap through the pipes!',
    desc: 'Everyone is a little bird flying through a sunset valley. Tap to flap and squeeze through the gaps. Touch a pipe or the ground and you are out!',
    controls: 'Action = FLAP',
    goal: 'Last bird flying wins!',
    duration: 40, rankBy: 'survival',
    init(g) {
      const s = g.state; s.pipes = []; s.dist = 0; s.sp = 230; s.lastGap = 380;
      for (let x = 860; x < W + 400; x += 330) addPipe(g, s, x);
      g.players.forEach((p, k) => Object.assign(p, { x: 220 + k * 58, y: 300 + k * 40, vy: -100, flapT: 0, think: 0, noise: 0, noiseFor: null, dead: null }));
    },
    update(g, dt) {
      const s = g.state;
      s.sp = 230 + Math.min(120, g.t * 3.5);
      s.dist += s.sp * dt;
      for (const pp of s.pipes) pp.x -= s.sp * dt;
      while (s.pipes.length && s.pipes[0].x < -FPW - 20) s.pipes.shift();
      const last = s.pipes[s.pipes.length - 1];
      if (last.x < W + 40) addPipe(g, s, last.x + Math.max(285, 340 - g.t * 1.6));
      for (const p of g.players) {
        if (p.out) { if (p.dead) { p.dead.vy += 1500 * dt; p.dead.y += p.dead.vy * dt; p.dead.x -= s.sp * dt * 0.5; p.dead.rot += dt * 8; } continue; }
        p.flapT = Math.max(0, p.flapT - dt);
        if (p.in.ap) { p.vy = -470; p.flapT = 0.25; g.sfx('jump'); g.fx.burst(p.x - 10, p.y + 6, [p.color.light, '#fff'], 3, { speed: 120, life: 0.5, gravity: 200, angle: Math.PI * 0.8, spread: 0.6, shape: 'square', size: 5 }); }
        p.vy = Math.min(720, p.vy + 1500 * dt); p.y += p.vy * dt;
        if (p.y < 96 + FR) { p.y = 96 + FR; p.vy = Math.max(0, p.vy); }
        let hit = p.y > FGROUND - FR;
        for (const pp of s.pipes) {
          if (!pp.passed[p.i] && pp.x + FPW < p.x - FR) { pp.passed[p.i] = true; p.score++; if (!p.bot) g.sfx('coin'); g.fx.sparkle(p.x, p.y, '#ffe27a', 4); }
          const rr = FR * 0.82;
          if (p.x + rr > pp.x - 6 && p.x - rr < pp.x + FPW + 6 && (p.y - rr < pp.gy || p.y + rr > pp.gy + pp.gh)) hit = true;
        }
        if (hit) {
          g.eliminate(p); g.flash('#fff', 0.25); g.sfx('hit');
          g.fx.burst(p.x, p.y, [p.color.main, p.color.light, '#fff'], 18, { speed: 260, life: 1, gravity: 500, shape: 'square', size: 6 });
          p.dead = { x: p.x, y: p.y, vy: -300, rot: 0 };
        }
      }
    },
    bot(g, p, dt) {
      const s = g.state;
      let nxt = null; for (const pp of s.pipes) if (pp.x + FPW > p.x - FR - 4) { nxt = pp; break; }
      if (nxt && p.noiseFor !== nxt) { p.noiseFor = nxt; p.noise = U.rand(-1, 1) * (1 - g.botSkill) * 60 + (Math.random() < (1 - g.botSkill) * 0.12 ? U.rand(-1, 1) * 70 : 0); }
      p.think -= dt;
      if (p.think > 0) return { a: false };
      p.think = U.lerp(0.13, 0.035, g.botSkill) * U.rand(0.7, 1.3);
      // aim for the gap centre; once past the pipe's front, the next pipe matters
      let ty = nxt ? nxt.gy + nxt.gh * 0.58 + p.noise : 380;
      if (nxt && nxt.x - p.x > 220) ty = U.lerp(ty, 380, 0.3);
      const py = p.y + p.vy * 0.09;
      return { a: py > ty && p.vy > -120 };
    },
    hudText(g, p) { return p.out ? 'OUT · ' + p.score : p.score + ' pipes'; },
    draw(g, c) {
      const s = g.state;
      c.fillStyle = lin(c, 0, 0, 0, FGROUND, ['#3b1d5e', '#c2457a', '#ff9a55', '#ffd27a']); c.fillRect(0, 0, W, FGROUND);
      // sun
      const sg = c.createRadialGradient(900, 470, 20, 900, 470, 260); sg.addColorStop(0, 'rgba(255,250,200,0.95)'); sg.addColorStop(0.25, 'rgba(255,220,120,0.6)'); sg.addColorStop(1, 'rgba(255,150,80,0)');
      c.fillStyle = sg; c.fillRect(640, 210, 520, 520);
      c.fillStyle = '#fff4c2'; c.beginPath(); c.arc(900, 470, 70, 0, TAU); c.fill();
      // clouds + parallax hills
      c.fillStyle = 'rgba(255,210,230,0.55)'; for (let i = 0; i < 5; i++) cloud(c, wrap(i * 330 - s.dist * 0.08, W + 300) - 150, 150 + (i % 3) * 50, 0.8 + (i % 2) * 0.4);
      hills(c, s.dist * 0.15, 520, 90, '#7a3b7a', 0.004, 1.3);
      hills(c, s.dist * 0.3, 580, 70, '#5a2a63', 0.006, 2.1);
      // city silhouette
      c.fillStyle = '#3a1f4a';
      for (let i = 0; i < 26; i++) { const x = wrap(i * 60 - s.dist * 0.5, 26 * 60) - 60; const h = 40 + ((i * 37) % 70); c.fillRect(x, FGROUND - h, 46, h); c.fillStyle = 'rgba(255,220,120,0.6)'; for (let wy = FGROUND - h + 8; wy < FGROUND - 8; wy += 14) c.fillRect(x + 8 + ((wy + i) % 3) * 10, wy, 5, 6); c.fillStyle = '#3a1f4a'; }
      // pipes
      for (const pp of s.pipes) {
        const gr = c.createLinearGradient(pp.x, 0, pp.x + FPW, 0); gr.addColorStop(0, '#2b7a2b'); gr.addColorStop(0.35, '#9be35b'); gr.addColorStop(0.6, '#5cbf3a'); gr.addColorStop(1, '#1f5c1f');
        c.fillStyle = gr;
        c.fillRect(pp.x, 0, FPW, pp.gy); c.fillRect(pp.x, pp.gy + pp.gh, FPW, FGROUND - pp.gy - pp.gh);
        c.fillRect(pp.x - 7, pp.gy - 30, FPW + 14, 30); c.fillRect(pp.x - 7, pp.gy + pp.gh, FPW + 14, 30);
        c.strokeStyle = '#174a17'; c.lineWidth = 3;
        c.strokeRect(pp.x - 7, pp.gy - 30, FPW + 14, 30); c.strokeRect(pp.x - 7, pp.gy + pp.gh, FPW + 14, 30);
        c.fillStyle = 'rgba(255,255,255,0.25)'; c.fillRect(pp.x + 12, 0, 6, pp.gy - 30); c.fillRect(pp.x + 12, pp.gy + pp.gh + 30, 6, FGROUND);
      }
      // ground
      c.fillStyle = lin(c, 0, FGROUND, 0, H, ['#7ccf4a', '#4f9a2c', '#3b6e22']); c.fillRect(0, FGROUND, W, H - FGROUND);
      c.fillStyle = '#d9b26a'; c.fillRect(0, FGROUND + 18, W, H);
      c.fillStyle = 'rgba(0,0,0,0.12)'; for (let x = wrap(-s.dist, 40) - 40; x < W; x += 40) { c.beginPath(); c.moveTo(x, FGROUND + 18); c.lineTo(x + 20, FGROUND + 18); c.lineTo(x + 4, H); c.lineTo(x - 16, H); c.fill(); }
      c.fillStyle = '#8be04e'; c.fillRect(0, FGROUND, W, 6);
      // birds
      for (const p of g.players) {
        if (p.out) { if (p.dead && p.dead.y < H + 60) g.blob(c, p, p.dead.x, p.dead.y, FR, { rot: p.dead.rot, mood: 'dizzy', shadow: false, feet: false }); continue; }
        drawBird(g, c, p, p.x, p.y, FR);
      }
    },
  });
  function addPipe(g, s, x) {
    const gh = Math.max(168, 265 - g.t * 2.6);
    let gy = U.clamp(s.lastGap + U.rand(-170, 170), 130, FGROUND - gh - 50);
    s.lastGap = gy;
    s.pipes.push({ x, gy, gh, passed: {} });
  }
  function hills(c, off, base, amp, col, f, ph) {
    c.fillStyle = col; c.beginPath(); c.moveTo(0, FGROUND);
    for (let x = 0; x <= W; x += 20) c.lineTo(x, base - amp * (0.5 + 0.5 * Math.sin((x + off) * f + ph) * Math.cos((x + off) * f * 0.37)));
    c.lineTo(W, FGROUND); c.closePath(); c.fill();
  }
  function drawBird(g, c, p, x, y, r) {
    const rot = U.clamp(p.vy / 900, -0.45, 0.8);
    const wing = p.flapT > 0 ? Math.sin(p.flapT * 40) : Math.sin(g.t * 10 + p.i) * 0.3;
    c.save(); c.translate(x, y); c.rotate(rot);
    c.fillStyle = p.color.dark; c.beginPath(); c.ellipse(-r * 0.3, -r * 0.2, r * 0.7, r * 0.3, -0.6 - wing * 0.6, 0, TAU); c.fill();
    c.fillStyle = '#ff9f1c'; c.beginPath(); c.moveTo(r * 0.85, -r * 0.15); c.lineTo(r * 1.45, r * 0.05); c.lineTo(r * 0.85, r * 0.3); c.fill();
    c.strokeStyle = '#a65a00'; c.lineWidth = 1.5; c.stroke();
    c.restore();
    g.blob(c, p, x, y, r, { rot, look: { x: 1, y: p.vy / 600 }, shadow: false, feet: false, squash: p.flapT > 0.15 ? -0.1 : 0.04, mood: p.vy > 500 ? 'wow' : 'happy' });
    c.save(); c.translate(x, y); c.rotate(rot);
    c.fillStyle = p.color.main; c.strokeStyle = p.color.dark; c.lineWidth = 2;
    c.beginPath(); c.ellipse(-r * 0.75, r * 0.3, r * 0.5, r * 0.24, 0.3 + wing * 0.8, 0, TAU); c.fill(); c.stroke();
    c.restore();
  }

  // ===================================================================== JETPACK CLIMB
  const JL = 220, JR = 1060, JRAD = 24;
  MM.register({
    id: 'jetpack-climb', name: 'Jetpack Climb', emoji: '🚀', hue: 265,
    tag: 'Blast up the tower!',
    desc: 'Rocket up a glowing sky tower. Hold action to thrust and steer through the laser gates and saw blades. Fall off the bottom of the screen and you are out!',
    controls: 'Move left/right · Hold ACTION = THRUST',
    goal: 'Climb the highest!',
    duration: 35, rankBy: 'score',
    init(g) {
      const s = g.state; s.cam = 0; s.obs = []; s.nextY = 200; s.top = 600; s.endT = 0;
      s.bld = []; for (let i = 0; i < 24; i++) s.bld.push({ x: i * 60 - 40, w: U.rand(40, 70), h: U.rand(150, 420), c: i % 3 });
      g.players.forEach((p, k) => Object.assign(p, { x: 400 + k * 160, y: 600, vx: 0, vy: 0, stun: 0, inv: 0, best: 600, thrust: false, botX: 640, think: 0, hold: true, fall: false }));
      genObs(g, s);
    },
    update(g, dt) {
      const s = g.state;
      for (const p of g.players) {
        if (p.out) continue;
        p.stun -= dt; p.inv -= dt;
        p.thrust = p.in.a && p.stun <= 0;
        p.vy += ((p.thrust ? -2350 : 0) + 1200) * dt; p.vy *= Math.exp(-2.9 * dt);
        p.vx += p.in.x * 2400 * dt * (p.stun > 0 ? 0.3 : 1); p.vx *= Math.exp(-5 * dt);
        p.x += p.vx * dt; p.y += p.vy * dt;
        if (p.x < JL + JRAD) { p.x = JL + JRAD; p.vx = Math.abs(p.vx) * 0.5; }
        if (p.x > JR - JRAD) { p.x = JR - JRAD; p.vx = -Math.abs(p.vx) * 0.5; }
        if (p.thrust && Math.random() < dt * 30) g.fx.burst(p.x + U.rand(-8, 8), p.y - s.cam + 40, ['#ffd166', '#ff7b00', '#ffffff'], 1, { speed: 160, life: 0.35, gravity: 0, angle: Math.PI / 2, spread: 0.3, size: 7 });
        if (p.inv <= 0) for (const o of s.obs) {
          if (Math.abs(o.y - p.y) > 60) continue;
          let hit = false, hx = p.x;
          if (o.type === 'laser') { const gx = gapX(o, g.t); if (Math.abs(o.y - p.y) < JRAD * 0.8 + 6 && Math.abs(p.x - gx) > o.gw / 2 - JRAD * 0.7) hit = true; }
          else { const sx = sawX(o, g.t); if (U.dist(p.x, p.y, sx, o.y) < o.r + JRAD * 0.8) { hit = true; hx = sx; } }
          if (hit) {
            p.stun = 0.6; p.inv = 1.1; p.vy = 480; p.vx += (p.x > hx ? 1 : -1) * 200;
            g.fx.burst(p.x, p.y - s.cam, ['#fff', '#ff4d6d', '#ffe27a'], 20, { speed: 320, life: 0.5, shape: 'star', gravity: 200 });
            g.fx.text(p.x, p.y - s.cam - 40, o.type === 'laser' ? 'ZAP!' : 'CLANG!', '#ff8fa3', 28);
            g.sfx(o.type === 'laser' ? 'zap' : 'hit'); g.shake(7);
            break;
          }
        }
        p.best = Math.min(p.best, p.y);
        p.score = Math.max(0, Math.round((600 - p.best) / 20));
      }
      MM.bumpPlayers(g, JRAD + 2, 0.3);
      // camera: auto-rises (faster over time) and chases the leader
      const alive = g.alive();
      const lead = alive.length ? Math.min(...alive.map((p) => p.y)) : s.cam;
      const rise = 45 + g.t * 4.5;
      s.cam = Math.min(s.cam - rise * dt, s.cam + (lead - 260 - s.cam) * Math.min(1, 3 * dt));
      for (const p of alive) if (p.y - s.cam > H + 30) { g.eliminate(p, { y: H - 30 }); g.fx.text(p.x, H - 80, 'FELL!', p.color.light, 32); }
      genObs(g, s);
      while (s.obs.length && s.obs[0].y > s.cam + H + 100) s.obs.shift();
      if (g.alive().length <= 1 && g.players.length > 1) { s.endT += dt; if (s.endT > 1.2) g.finish(); }
    },
    bot(g, p, dt) {
      const s = g.state;
      p.think -= dt;
      let nxt = null; for (const o of s.obs) if (o.y < p.y + 20 && o.y > p.y - 420) { if (!nxt || o.y > nxt.y) nxt = o; }
      if (p.think <= 0) {
        p.think = g.reaction() * 0.5;
        p.hold = true; p.botX = 640;
        if (nxt) {
          const dy = p.y - nxt.y;
          if (nxt.type === 'laser') {
            const gx = gapX(nxt, g.t + dy / 380 * g.botSkill);
            p.botX = gx + U.rand(-1, 1) * (1 - g.botSkill) * 60;
            if (dy < 170 && Math.abs(p.x - gx) > nxt.gw / 2 - JRAD - 6) p.hold = Math.random() < (1 - g.botSkill) * 0.4;
          } else {
            const sx = sawX(nxt, g.t + 0.3);
            p.botX = sx > 640 ? sx - 280 : sx + 280;
            if (dy < 130 && Math.abs(p.x - sx) < nxt.r + JRAD + 30) p.hold = Math.random() < (1 - g.botSkill) * 0.4;
          }
        }
        if (p.y - s.cam > H - 160) p.hold = true;
      }
      const dx = p.botX - p.x;
      return { x: Math.abs(dx) < 12 ? 0 : U.clamp(dx / 80, -1, 1), y: 0, a: p.hold };
    },
    hudText(g, p) { return (p.out ? 'OUT · ' : '') + p.score + ' m'; },
    draw(g, c) {
      const s = g.state;
      const alt = Math.max(0, -s.cam);
      const k = Math.min(1, alt / 9000);
      c.fillStyle = lin(c, 0, 0, 0, H, [`hsl(${250 - k * 20},60%,${14 - k * 8}%)`, `hsl(${280 - k * 30},55%,${30 - k * 15}%)`, `hsl(${330 - k * 40},70%,${50 - k * 25}%)`]); c.fillRect(0, 0, W, H);
      for (let i = 0; i < 60; i++) { const y = wrap(i * 47 - s.cam * 0.05, H); c.fillStyle = `rgba(255,255,255,${(0.2 + k * 0.6) * (0.5 + 0.5 * Math.sin(g.t * 3 + i))})`; c.fillRect((i * 131) % W, y, 2, 2); }
      // parallax city below (sinks as we climb)
      for (const b of s.bld) {
        const by = H - b.h * 0.6 - s.cam * 0.3;
        if (by > H) continue;
        c.fillStyle = ['#2a1b4d', '#33215c', '#241640'][b.c]; c.fillRect(b.x, by, b.w, H);
        c.fillStyle = 'rgba(255,200,90,0.5)'; for (let wy = by + 10; wy < H; wy += 20) for (let wx = b.x + 6; wx < b.x + b.w - 8; wx += 14) if ((wx * 7 + wy * 3) % 5 < 2) c.fillRect(wx, wy, 5, 8);
      }
      // floating neon signs + clouds beside the tower
      for (let i = 0; i < 8; i++) {
        const side = i % 2 ? JR + 40 : 30, y = wrap(i * 190 - s.cam * 0.45, 8 * 190) - 120;
        c.fillStyle = 'rgba(255,255,255,0.08)'; cloud(c, side + (i % 3) * 30, y + 60, 0.9);
        const hue = (i * 70 + 300) % 360;
        c.strokeStyle = `hsla(${hue},95%,65%,${0.55 + 0.35 * Math.sin(g.t * 3 + i)})`; c.lineWidth = 4;
        U.roundRect(c, side + 20, y, 110, 46, 10); c.stroke();
        g.text(c, ['ZOOM', 'UP!', 'SKY', 'GO!'][i % 4], side + 75, y + 24, { size: 22, color: `hsl(${hue},95%,75%)`, stroke: false });
      }
      // tower shaft (glass + girders scrolling with the camera)
      c.fillStyle = 'rgba(120,200,255,0.07)'; c.fillRect(JL, 0, JR - JL, H);
      for (const side of [JL, JR]) {
        c.fillStyle = lin(c, side - 30, 0, side + 30, 0, ['#1c2340', '#5b6aa0', '#1c2340']); c.fillRect(side - 26, 0, 52, H);
        for (let y = wrap(-s.cam, 120) - 120; y < H; y += 120) { c.fillStyle = '#8fa0d8'; c.fillRect(side - 26, y, 52, 6); c.fillStyle = `hsl(${(y + s.cam) * 0.3 % 360},90%,65%)`; c.beginPath(); c.arc(side, y + 60, 5, 0, TAU); c.fill(); }
      }
      c.strokeStyle = 'rgba(150,200,255,0.12)'; c.lineWidth = 2;
      for (let y = wrap(-s.cam, 120) - 120; y < H; y += 120) { c.beginPath(); c.moveTo(JL, y); c.lineTo(JR, y + 120); c.moveTo(JR, y); c.lineTo(JL, y + 120); c.stroke(); }
      for (let m = Math.ceil((600 - (s.cam + H)) / 200) * 200; 600 - m > s.cam - 50; m += 200) {
        const y = 600 - m - s.cam; if (m <= 0 || y < 100) continue;
        g.text(c, (m / 20) + 'm', JL - 60, y, { size: 18, color: '#cfe3ff' });
      }
      // obstacles
      for (const o of s.obs) {
        const y = o.y - s.cam; if (y < -60 || y > H + 60) continue;
        if (o.type === 'laser') {
          const gx = gapX(o, g.t), l = gx - o.gw / 2, r = gx + o.gw / 2;
          const fl = 0.75 + 0.25 * Math.sin(g.t * 40 + o.y);
          c.fillStyle = `rgba(255,40,80,${0.28 * fl})`; c.fillRect(JL, y - 10, l - JL, 20); c.fillRect(r, y - 10, JR - r, 20);
          c.fillStyle = '#ffd0dc'; c.fillRect(JL, y - 2.5, l - JL, 5); c.fillRect(r, y - 2.5, JR - r, 5);
          c.fillStyle = '#3a3f55'; U.roundRect(c, l - 16, y - 12, 18, 24, 4); c.fill(); U.roundRect(c, r - 2, y - 12, 18, 24, 4); c.fill();
          c.fillStyle = '#ff4d6d'; c.beginPath(); c.arc(l - 7, y, 4, 0, TAU); c.arc(r + 7, y, 4, 0, TAU); c.fill();
        } else {
          const sx = sawX(o, g.t);
          c.strokeStyle = 'rgba(200,210,255,0.25)'; c.lineWidth = 4; c.beginPath(); c.moveTo(JL, y); c.lineTo(JR, y); c.stroke();
          c.save(); c.translate(sx, y); c.rotate(g.t * 9 * o.dir);
          c.fillStyle = '#c9d1e6'; c.beginPath();
          for (let i = 0; i < 24; i++) { const a = i * TAU / 24, rr = i % 2 ? o.r : o.r * 0.78; c.lineTo(Math.cos(a) * rr, Math.sin(a) * rr); }
          c.fill(); c.strokeStyle = '#5b6380'; c.lineWidth = 2; c.stroke();
          c.fillStyle = '#7d86a6'; c.beginPath(); c.arc(0, 0, o.r * 0.45, 0, TAU); c.fill();
          c.fillStyle = '#ff4d6d'; c.beginPath(); c.arc(0, 0, o.r * 0.15, 0, TAU); c.fill();
          c.restore();
        }
      }
      // climbers
      for (const p of g.players) {
        if (p.out) continue;
        const x = p.x, y = p.y - s.cam;
        if (p.inv > 0 && Math.sin(g.t * 40) > 0.3) continue;
        c.fillStyle = '#59607a'; U.roundRect(c, x - 20, y - 6, 12, 28, 4); c.fill(); U.roundRect(c, x + 8, y - 6, 12, 28, 4); c.fill();
        if (p.thrust) for (const ox of [-14, 14]) {
          const fl = 18 + Math.random() * 16;
          c.fillStyle = '#ff7b00'; c.beginPath(); c.moveTo(x + ox - 6, y + 22); c.lineTo(x + ox, y + 22 + fl); c.lineTo(x + ox + 6, y + 22); c.fill();
          c.fillStyle = '#fff3b0'; c.beginPath(); c.moveTo(x + ox - 3, y + 22); c.lineTo(x + ox, y + 22 + fl * 0.55); c.lineTo(x + ox + 3, y + 22); c.fill();
        }
        g.blob(c, p, x, y, JRAD, { look: { x: p.in.x, y: -0.6 }, shadow: false, squash: p.thrust ? -0.08 : 0.06, mood: p.stun > 0 ? 'dizzy' : p.y - s.cam > H - 140 ? 'wow' : p.thrust ? 'grin' : 'happy', crown: g.players.every((q) => q.score <= p.score) && p.score > 0 });
        if (y > H - 130) { c.strokeStyle = `rgba(255,60,60,${0.5 + 0.5 * Math.sin(g.t * 20)})`; c.lineWidth = 4; c.beginPath(); c.arc(x, y, JRAD + 8, 0, TAU); c.stroke(); }
      }
      // danger zone glow at bottom
      const dz = c.createLinearGradient(0, H - 70, 0, H); dz.addColorStop(0, 'rgba(255,40,60,0)'); dz.addColorStop(1, `rgba(255,40,60,${0.35 + 0.15 * Math.sin(g.t * 6)})`);
      c.fillStyle = dz; c.fillRect(0, H - 70, W, 70);
    },
  });
  function gapX(o, t) { return o.base + Math.sin(t * o.sp + o.ph) * o.amp; }
  function sawX(o, t) { return (JL + JR) / 2 + Math.sin(t * o.sp + o.ph) * ((JR - JL) / 2 - o.r - 10); }
  function genObs(g, s) {
    while (s.nextY > s.cam - 400) {
      const y = s.nextY;
      const lvl = Math.min(1, Math.max(0, (200 - y) / 9000));
      if (y < 0 && Math.random() < 0.35) s.obs.push({ type: 'saw', y, r: 32, sp: U.rand(0.8, 1.4), ph: U.rand(0, TAU), dir: Math.random() < 0.5 ? 1 : -1 });
      else if (y < 100) { const gw = U.lerp(250, 170, lvl); const amp = Math.min((JR - JL - gw) / 2 - 20, U.rand(60, 220) * (0.5 + lvl)); s.obs.push({ type: 'laser', y, gw, amp, base: U.clamp(640 + U.rand(-1, 1) * 160, JL + gw / 2 + amp, JR - gw / 2 - amp), sp: U.rand(0.6, 1.3), ph: U.rand(0, TAU) }); }
      s.nextY -= U.rand(250, 330);
    }
  }

  // ===================================================================== MAZE RACE
  const MC = 21, MR = 11, MS = 52, MOX = (W - MC * MS) / 2, MOY = 102;
  const DX = [0, 1, 0, -1], DY = [-1, 0, 1, 0], WB = [1, 2, 4, 8]; // N E S W
  MM.register({
    id: 'maze-race', name: 'Maze Race', emoji: '🗝️', hue: 95,
    tag: 'Find the treasure first!',
    desc: 'A brand new jungle temple maze every time! Everyone starts in a corner. Find your way to the golden treasure in the middle before anyone else.',
    controls: 'Move through the maze (hold a direction to turn at the next gap)',
    goal: 'First to the treasure wins!',
    duration: 45, rankBy: 'score',
    init(g) {
      const s = g.state; s.order = []; s.lastT = 0; s.tx = Math.floor(MC / 2); s.ty = Math.floor(MR / 2);
      let best = null;
      for (let tries = 0; tries < 40; tries++) {
        const m = genMaze(), d = mazeDist(m, s.tx, s.ty);
        const cd = [d[0], d[MC - 1], d[(MR - 1) * MC], d[(MR - 1) * MC + MC - 1]];
        const spread = (Math.max(...cd) - Math.min(...cd)) / Math.max(...cd);
        if (!best || spread < best.spread) best = { m, d, spread };
        if (spread < 0.1) break;
      }
      s.walls = best.m; s.dist = best.d;
      s.bgc = mazeCanvas(s);
      s.flies = []; for (let i = 0; i < 26; i++) s.flies.push({ x: U.rand(0, W), y: U.rand(100, H), ph: U.rand(0, TAU), sp: U.rand(0.3, 0.9) });
      const corners = U.shuffle([[0, 0], [MC - 1, 0], [0, MR - 1], [MC - 1, MR - 1]]);
      g.players.forEach((p, k) => {
        const [cx, cy] = corners[k];
        Object.assign(p, { cx, cy, t: 0, dir: -1, x: 0, y: 0, walk: 0, done: false, place: 0, prints: [], printT: 0, plan: null, planKey: -1, lost: 0, home: [cx, cy], squish: 0 });
        mazePos(p);
      });
    },
    update(g, dt) {
      const s = g.state, sp = 3.4;
      for (const p of g.players) {
        p.squish = Math.max(0, p.squish - dt * 2);
        if (p.done) { p.walk += dt * 4; continue; }
        const want = dirOf(p.in);
        if (p.dir >= 0 && want === (p.dir + 2) % 4 && p.t > 0) { p.cx += DX[p.dir]; p.cy += DY[p.dir]; p.t = 1 - p.t; p.dir = want; }
        let move = sp * dt;
        let guard = 0;
        while (move > 0 && guard++ < 4) {
          if (p.t === 0) {
            const w = s.walls[p.cy * MC + p.cx];
            if (want >= 0 && !(w & WB[want])) p.dir = want;
            else if (p.dir >= 0 && (w & WB[p.dir])) p.dir = -1;
            if (p.dir < 0) break;
          }
          const step = Math.min(move, 1 - p.t); p.t += step; move -= step;
          if (p.t >= 1 - 1e-9) { p.cx += DX[p.dir]; p.cy += DY[p.dir]; p.t = 0; }
        }
        if (p.dir >= 0) p.walk += dt * 9;
        mazePos(p);
        p.printT -= dt;
        if (p.printT <= 0 && p.dir >= 0) { p.printT = 0.12; p.prints.push({ x: p.x, y: p.y + 8, t: g.t }); if (p.prints.length > 40) p.prints.shift(); }
        if (p.cx === s.tx && p.cy === s.ty && p.t < 0.3) {
          crossLine(g, s, p, p.x, p.y - 30); p.squish = 0.4;
          if (p.place === 1) { g.flash('#ffe27a', 0.4); g.fx.burst(p.x, p.y, ['#ffd000', '#fff4b0', '#ffffff'], 40, { speed: 500, shape: 'star', gravity: 100 }); }
        }
      }
      for (const f of s.flies) { f.x += Math.cos(g.t * f.sp + f.ph) * 20 * dt; f.y += Math.sin(g.t * f.sp * 1.3 + f.ph) * 14 * dt; }
      const prog = (p) => -s.dist[p.cy * MC + p.cx] - (p.t > 0 && p.dir >= 0 ? (s.dist[(p.cy + DY[p.dir]) * MC + p.cx + DX[p.dir]] - s.dist[p.cy * MC + p.cx]) * p.t : 0);
      for (const p of g.players) p.score = p.done ? 10000 - p.place : prog(p);
      if (s.order.length) {
        s.lastT += dt;
        if (s.order.length >= g.players.length || s.lastT > 5) g.finish(s.order.concat(g.players.filter((p) => !p.done).sort((a, b) => prog(b) - prog(a))));
      }
    },
    bot(g, p) {
      const s = g.state;
      if (p.done) return { x: 0, y: 0 };
      // plan for the next cell centre we will stand on
      const nx = p.t > 0 && p.dir >= 0 ? p.cx + DX[p.dir] : p.cx, ny = p.t > 0 && p.dir >= 0 ? p.cy + DY[p.dir] : p.cy;
      const key = ny * MC + nx;
      if (p.planKey !== key) {
        p.planKey = key;
        const w = s.walls[key];
        const opts = [0, 1, 2, 3].filter((d) => !(w & WB[d]));
        const fwd = opts.filter((d) => p.dir < 0 || d !== (p.dir + 2) % 4);
        const dd = (d) => s.dist[(ny + DY[d]) * MC + nx + DX[d]];
        if (p.lost > 0) { p.lost--; p.plan = fwd.length ? U.choice(fwd) : opts[0]; } // exploring a wrong turn
        else {
          opts.sort((a, b) => dd(a) - dd(b));
          p.plan = opts[0];
          const wrong = fwd.filter((d) => d !== p.plan);
          if (wrong.length && Math.random() < (1 - g.botSkill) * 0.5 + 0.04) { p.plan = U.choice(wrong); p.lost = U.randi(1, 4); }
        }
      }
      return { x: DX[p.plan], y: DY[p.plan] };
    },
    hudText(g, p) { return p.done ? PLACE[p.place - 1] + ' place' : (g.state.dist[p.cy * MC + p.cx]) + ' steps away'; },
    draw(g, c) {
      const s = g.state;
      c.drawImage(s.bgc, 0, 0);
      // footprints
      for (const p of g.players) for (const f of p.prints) {
        const a = 1 - (g.t - f.t) / 4; if (a <= 0) continue;
        c.fillStyle = p.color.main; c.globalAlpha = a * 0.45; c.beginPath(); c.arc(f.x, f.y, 4, 0, TAU); c.fill();
      }
      c.globalAlpha = 1;
      // treasure with god rays
      const tx = MOX + (s.tx + 0.5) * MS, ty = MOY + (s.ty + 0.5) * MS;
      c.save(); c.translate(tx, ty); c.rotate(g.t * 0.4);
      for (let i = 0; i < 10; i++) { c.rotate(TAU / 10); c.fillStyle = 'rgba(255,230,120,0.13)'; c.beginPath(); c.moveTo(0, 0); c.lineTo(150, -16); c.lineTo(150, 16); c.fill(); }
      c.restore();
      const gl = c.createRadialGradient(tx, ty, 4, tx, ty, 60); gl.addColorStop(0, 'rgba(255,240,150,0.8)'); gl.addColorStop(1, 'rgba(255,200,50,0)');
      c.fillStyle = gl; c.beginPath(); c.arc(tx, ty, 60, 0, TAU); c.fill();
      const bob = Math.sin(g.t * 3) * 3;
      c.fillStyle = '#7a4a1a'; U.roundRect(c, tx - 18, ty - 8 + bob, 36, 22, 4); c.fill();
      c.fillStyle = '#a8692a'; U.roundRect(c, tx - 18, ty - 18 + bob, 36, 13, 6); c.fill();
      c.fillStyle = '#ffd000'; c.fillRect(tx - 18, ty - 7 + bob, 36, 4); c.fillRect(tx - 3, ty - 10 + bob, 6, 10);
      if (Math.random() < 0.3) g.fx.sparkle(tx + U.rand(-20, 20), ty + U.rand(-20, 10), '#fff4b0', 1);
      // fireflies
      for (const f of s.flies) { const a = 0.4 + 0.4 * Math.sin(g.t * 4 + f.ph); c.fillStyle = `rgba(220,255,120,${a})`; c.beginPath(); c.arc(wrap(f.x, W), 100 + wrap(f.y - 100, H - 100), 2.5, 0, TAU); c.fill(); }
      // players
      for (const p of g.players.slice().sort((a, b) => a.y - b.y)) {
        const off = p.done ? Math.cos(p.i * TAU / 4 + g.t) * 14 : 0, offy = p.done ? Math.sin(p.i * TAU / 4 + g.t) * 10 : 0;
        const look = p.dir >= 0 ? { x: DX[p.dir], y: DY[p.dir] } : { x: 0, y: 0 };
        const hop = p.done ? Math.abs(Math.sin(g.t * 8 + p.i)) * 8 : 0;
        g.blob(c, p, p.x + off, p.y + offy - hop, 17, { look, walk: p.walk, squash: p.squish * Math.sin(g.t * 30) * 0.5 - (p.dir >= 0 ? 0.04 * Math.sin(p.walk) : 0), mood: p.done ? 'grin' : 'happy', crown: s.order[0] === p });
      }
      g.vignette(c, 0.45);
    },
  });
  function dirOf(k) { if (Math.abs(k.x) < 0.35 && Math.abs(k.y) < 0.35) return -1; return Math.abs(k.x) > Math.abs(k.y) ? (k.x > 0 ? 1 : 3) : (k.y > 0 ? 2 : 0); }
  function mazePos(p) { const fx = p.dir >= 0 ? DX[p.dir] * p.t : 0, fy = p.dir >= 0 ? DY[p.dir] * p.t : 0; p.x = MOX + (p.cx + 0.5 + fx) * MS; p.y = MOY + (p.cy + 0.5 + fy) * MS; }
  function genMaze() {
    const m = new Array(MC * MR).fill(15), seen = new Uint8Array(MC * MR);
    const st = [[0, 0]]; seen[0] = 1;
    while (st.length) {
      const [x, y] = st[st.length - 1];
      const ds = U.shuffle([0, 1, 2, 3]).filter((d) => { const nx = x + DX[d], ny = y + DY[d]; return nx >= 0 && ny >= 0 && nx < MC && ny < MR && !seen[ny * MC + nx]; });
      if (!ds.length) { st.pop(); continue; }
      const d = ds[0], nx = x + DX[d], ny = y + DY[d];
      m[y * MC + x] &= ~WB[d]; m[ny * MC + nx] &= ~WB[(d + 2) % 4]; seen[ny * MC + nx] = 1; st.push([nx, ny]);
    }
    // braid: knock out some walls so there is more than one way
    for (let i = 0; i < 5; i++) {
      const x = U.randi(1, MC - 2), y = U.randi(1, MR - 2), d = U.randi(0, 3);
      m[y * MC + x] &= ~WB[d]; m[(y + DY[d]) * MC + x + DX[d]] &= ~WB[(d + 2) % 4];
    }
    return m;
  }
  function mazeDist(m, tx, ty) {
    const d = new Array(MC * MR).fill(1e9); d[ty * MC + tx] = 0;
    const q = [[tx, ty]];
    for (let h = 0; h < q.length; h++) {
      const [x, y] = q[h];
      for (let k = 0; k < 4; k++) { if (m[y * MC + x] & WB[k]) continue; const nx = x + DX[k], ny = y + DY[k], j = ny * MC + nx; if (d[j] > d[y * MC + x] + 1) { d[j] = d[y * MC + x] + 1; q.push([nx, ny]); } }
    }
    return d;
  }
  function mazeCanvas(s) {
    const [cv, c] = mkCanvas(W, H);
    c.fillStyle = lin(c, 0, 0, 0, H, ['#0f2a1a', '#1d3b22', '#12261a']); c.fillRect(0, 0, W, H);
    // floor tiles
    for (let y = 0; y < MR; y++) for (let x = 0; x < MC; x++) {
      c.fillStyle = (x + y) % 2 ? '#5b5a43' : '#64624a'; c.fillRect(MOX + x * MS, MOY + y * MS, MS, MS);
      if (Math.random() < 0.25) { c.fillStyle = 'rgba(90,160,70,0.35)'; c.beginPath(); c.arc(MOX + x * MS + U.rand(8, MS - 8), MOY + y * MS + U.rand(8, MS - 8), U.rand(4, 10), 0, TAU); c.fill(); }
    }
    // start pads
    [[0, 0], [MC - 1, 0], [0, MR - 1], [MC - 1, MR - 1]].forEach(([x, y]) => { c.strokeStyle = 'rgba(255,255,255,0.35)'; c.lineWidth = 3; c.beginPath(); c.arc(MOX + (x + 0.5) * MS, MOY + (y + 0.5) * MS, 20, 0, TAU); c.stroke(); });
    const segs = [];
    for (let y = 0; y < MR; y++) for (let x = 0; x < MC; x++) {
      const w = s.walls[y * MC + x], x0 = MOX + x * MS, y0 = MOY + y * MS;
      if (w & 1) segs.push([x0, y0, x0 + MS, y0]);
      if (w & 8) segs.push([x0, y0, x0, y0 + MS]);
      if (y === MR - 1 && (w & 4)) segs.push([x0, y0 + MS, x0 + MS, y0 + MS]);
      if (x === MC - 1 && (w & 2)) segs.push([x0 + MS, y0, x0 + MS, y0 + MS]);
    }
    const stroke = (col, wdt, ox, oy) => { c.strokeStyle = col; c.lineWidth = wdt; c.lineCap = 'round'; c.beginPath(); for (const [a, b, e, d] of segs) { c.moveTo(a + ox, b + oy); c.lineTo(e + ox, d + oy); } c.stroke(); };
    stroke('rgba(0,0,0,0.45)', 16, 4, 6);
    stroke('#6e5c40', 14, 0, 3);
    stroke('#a89070', 12, 0, 0);
    stroke('#d2bd92', 4, -2, -2);
    // vines on walls
    for (let i = 0; i < 50; i++) { const sg = U.choice(segs); const t = Math.random(); const x = sg[0] + (sg[2] - sg[0]) * t, y = sg[1] + (sg[3] - sg[1]) * t; c.fillStyle = Math.random() < 0.5 ? '#3f8f2c' : '#5cb13a'; c.beginPath(); c.ellipse(x, y, 7, 4, U.rand(0, 3), 0, TAU); c.fill(); }
    return cv;
  }

  // ===================================================================== SKI SLALOM
  MM.register({
    id: 'ski-slalom', name: 'Ski Slalom', emoji: '⛷️', hue: 200,
    tag: 'Carve through the gates!',
    desc: 'Race down a snowy mountain together. Ski between the flags of a gate to score: gold gates are narrow but worth 3. Hit a tree and you wipe out!',
    controls: 'Left/right = carve · Up = slow down · Down = tuck (faster)',
    goal: 'Most gate points wins!',
    duration: 35, rankBy: 'score',
    init(g) {
      const s = g.state; s.cam = 0; s.sp = 270; s.objs = []; s.nextY = 520; s.snow = [];
      for (let i = 0; i < 70; i++) s.snow.push({ x: U.rand(0, W), y: U.rand(0, H), r: U.rand(1, 3.5), v: U.rand(30, 90) });
      g.spawnRow(220, 360, W - 360).forEach((pt, k) => Object.assign(g.players[k], { x: pt.x, sy: 220, y: 220, vx: 0, vy: 0, crash: 0, trail: [], tx: pt.x, think: 0, squish: 0 }));
      genSki(g, s);
    },
    update(g, dt) {
      const s = g.state;
      s.sp = 270 + Math.min(150, g.t * 4.5);
      s.cam += s.sp * dt;
      for (const p of g.players) {
        p.crash -= dt;
        if (p.crash > 0) { p.sy -= s.sp * 0.55 * dt; p.vx *= Math.exp(-6 * dt); }
        else {
          p.vx += p.in.x * 1500 * dt; p.vx *= Math.exp(-2.6 * dt);
          const target = 270 + p.in.y * 150;
          p.sy += (target - p.sy) * Math.min(1, 1.6 * dt);
          if (Math.abs(p.in.x) > 0.5 && Math.abs(p.vx) > 200 && Math.random() < dt * 20) g.fx.burst(p.x, p.sy + 20, ['#ffffff', '#dff3ff'], 2, { speed: 150, life: 0.4, gravity: 0, angle: p.vx > 0 ? Math.PI : 0, spread: 0.8 });
        }
        p.sy = U.clamp(p.sy, 130, 480);
        p.x += p.vx * dt;
        if (p.x < 60) { p.x = 60; p.vx = Math.abs(p.vx) * 0.3; } if (p.x > W - 60) { p.x = W - 60; p.vx = -Math.abs(p.vx) * 0.3; }
        p.y = p.sy; p.vy = 0;
        p.squish = Math.max(0, p.squish - dt * 2);
      }
      MM.bumpPlayers(g, 24, 0.5);
      for (const p of g.players) {
        p.sy = p.y;
        const wy = s.cam + p.sy, prevWy = p.prevWy === undefined ? wy : p.prevWy; p.prevWy = wy;
        p.trail.push({ x: p.x, y: wy }); if (p.trail.length > 50) p.trail.shift();
        for (const o of s.objs) {
          if (o.type === 'tree') {
            if (p.crash <= 0 && Math.abs(o.y - wy) < 26 && Math.abs(o.x - p.x) < o.r * 0.55 + 16) {
              p.crash = 1.1; p.vx = (p.x > o.x ? 1 : -1) * 120; o.shake = 0.5;
              g.fx.burst(p.x, p.sy, ['#ffffff', '#cfe9ff', '#2d6a4f'], 24, { speed: 300, life: 0.7, gravity: 300 });
              g.fx.text(p.x, p.sy - 40, 'WIPEOUT!', '#bde0fe', 28); g.sfx('hit'); g.shake(6);
            }
          } else if (!o.done[p.i] && prevWy < o.y && wy >= o.y) {
            o.done[p.i] = true;
            if (p.crash <= 0 && Math.abs(p.x - o.x) < o.w / 2) {
              g.addScore(p, o.gold ? 3 : 1, { fx: false }); g.fx.text(p.x, p.sy - 44, o.gold ? '+3' : '+1', o.gold ? '#ffb000' : p.color.main, o.gold ? 36 : 28);
              g.sfx(o.gold ? 'win' : 'coin'); g.fx.sparkle(o.x, o.y - s.cam, o.gold ? '#ffd000' : '#7cc7ff', o.gold ? 16 : 8); p.squish = 0.25;
              o.hit = 0.6;
            }
          }
        }
      }
      for (const o of s.objs) { if (o.shake) o.shake = Math.max(0, o.shake - dt); if (o.hit) o.hit = Math.max(0, o.hit - dt); }
      while (s.objs.length && s.objs[0].y < s.cam - 100) s.objs.shift();
      genSki(g, s);
      for (const f of s.snow) { f.y += f.v * dt - s.sp * dt * 0.25; f.x += Math.sin(g.t + f.r) * 20 * dt; if (f.y < -10) { f.y = H + 10; f.x = U.rand(0, W); } }
    },
    bot(g, p, dt) {
      const s = g.state;
      p.think -= dt;
      if (p.think <= 0) {
        p.think = g.reaction() * 0.6;
        const wy = s.cam + p.sy;
        let best = null, bv = -1e9;
        for (const o of s.objs) {
          if (o.type !== 'gate' || o.done[p.i] || o.y < wy + 30 || o.y > wy + 520) continue;
          const t = (o.y - wy) / s.sp, reach = 420 * t + 30;
          const dx = Math.abs(o.x - p.x);
          if (dx > reach + o.w / 2) continue;
          const crowd = g.players.filter((q) => q !== p && q.tgtGate === o).length;
          const v = (o.gold ? 2.2 : 1) * 100 - (o.y - wy) * 0.15 - dx * 0.08 - crowd * 45 + U.rand(-15, 15) * (1 - g.botSkill);
          if (v > bv) { bv = v; best = o; }
        }
        p.tgtGate = best;
        p.tx = best ? best.x + U.rand(-1, 1) * (1 - g.botSkill) * best.w * 0.45 : U.lerp(p.x, W / 2, 0.3);
        // dodge trees on the line
        if (Math.random() < 0.55 + g.botSkill * 0.45) for (const o of s.objs) {
          if (o.type !== 'tree' || o.y < wy || o.y > wy + 200) continue;
          const lineX = U.lerp(p.x, p.tx, (o.y - wy) / 200);
          if (Math.abs(lineX - o.x) < 46) p.tx = o.x + (p.x > o.x ? 1 : -1) * 80;
        }
      }
      const dx = p.tx - p.x;
      return { x: U.clamp(dx / 70 - p.vx / 500, -1, 1), y: g.botSkill > 0.5 ? 0.3 : 0 };
    },
    draw(g, c) {
      const s = g.state;
      c.fillStyle = lin(c, 0, 0, 0, H, ['#cfe6fb', '#f4faff', '#d3e8fb']); c.fillRect(0, 0, W, H);
      for (let i = 0; i < 5; i++) { const y = wrap(i * 260 - s.cam * 0.9, 1300) - 200; c.fillStyle = 'rgba(255,255,255,0.5)'; c.beginPath(); c.moveTo(0, y); c.lineTo(W, y + 160); c.lineTo(W, y + 230); c.lineTo(0, y + 70); c.fill(); }
      // moguls + texture scrolling with the slope
      for (let i = 0; i < 18; i++) {
        const y = wrap(i * 97 - s.cam, 18 * 97) - 60, x = (i * 271) % W;
        c.fillStyle = 'rgba(120,170,220,0.12)'; c.beginPath(); c.ellipse(x, y, 70, 22, 0, 0, TAU); c.fill();
        c.fillStyle = 'rgba(255,255,255,0.8)'; c.beginPath(); c.ellipse(x - 10, y - 6, 50, 12, 0, 0, TAU); c.fill();
      }
      // side forests / fences
      for (const side of [0, 1]) {
        const x0 = side ? W - 40 : 40;
        c.strokeStyle = '#ff7b00'; c.lineWidth = 3;
        c.beginPath(); for (let y = wrap(-s.cam, 40) - 40; y < H; y += 40) { c.moveTo(x0, y); c.lineTo(x0, y + 30); } c.stroke();
        c.strokeStyle = 'rgba(255,123,0,0.5)'; c.beginPath(); c.moveTo(x0, 0); c.lineTo(x0, H); c.stroke();
      }
      // ski trails
      c.lineWidth = 3; c.lineCap = 'round';
      for (const p of g.players) {
        c.strokeStyle = 'rgba(140,170,210,0.45)';
        for (const o of [-7, 7]) { c.beginPath(); p.trail.forEach((t, i) => (i ? c.lineTo(t.x + o, t.y - s.cam) : c.moveTo(t.x + o, t.y - s.cam))); c.stroke(); }
      }
      // objects, back to front
      for (const o of s.objs) {
        const y = o.y - s.cam; if (y < -80 || y > H + 80) continue;
        if (o.type === 'tree') drawPine(c, o.x + (o.shake ? Math.sin(g.t * 60) * 4 : 0), y, o.r);
        else {
          const col = o.gold ? '#ffcc00' : (o.red ? '#e63946' : '#1d70d6');
          if (o.gold) { const gl = c.createRadialGradient(o.x, y, 5, o.x, y, o.w * 0.7); gl.addColorStop(0, 'rgba(255,220,80,0.35)'); gl.addColorStop(1, 'rgba(255,220,80,0)'); c.fillStyle = gl; c.beginPath(); c.arc(o.x, y, o.w * 0.7, 0, TAU); c.fill(); }
          c.strokeStyle = `rgba(0,0,0,0.12)`; c.lineWidth = 2; c.setLineDash([6, 6]); c.beginPath(); c.moveTo(o.x - o.w / 2, y); c.lineTo(o.x + o.w / 2, y); c.stroke(); c.setLineDash([]);
          for (const sx of [-1, 1]) {
            const px = o.x + sx * o.w / 2;
            c.fillStyle = 'rgba(0,0,0,0.15)'; c.beginPath(); c.ellipse(px + 6, y + 4, 8, 3, 0, 0, TAU); c.fill();
            c.strokeStyle = '#444'; c.lineWidth = 4; c.beginPath(); c.moveTo(px, y); c.lineTo(px, y - 44); c.stroke();
            const wave = Math.sin(g.t * 8 + o.y + sx) * 4;
            c.fillStyle = col; c.beginPath(); c.moveTo(px, y - 44); c.lineTo(px - sx * 26, y - 36 + wave); c.lineTo(px, y - 26); c.fill();
          }
        }
      }
      // skiers
      for (const p of g.players.slice().sort((a, b) => a.sy - b.sy)) {
        const ang = p.crash > 0 ? g.t * 14 : U.clamp(p.vx / 600, -0.9, 0.9);
        c.save(); c.translate(p.x, p.sy + 4); c.rotate(-ang);
        c.fillStyle = 'rgba(0,0,0,0.15)'; c.beginPath(); c.ellipse(0, 6, 24, 30, 0, 0, TAU); c.fill();
        c.fillStyle = p.color.dark;
        for (const o of [-11, 11]) { U.roundRect(c, o - 4, -44, 8, 86, 4); c.fill(); c.fillStyle = '#fff'; c.fillRect(o - 4, 30, 8, 3); c.fillStyle = p.color.dark; }
        c.strokeStyle = '#333'; c.lineWidth = 2; c.beginPath(); c.moveTo(-20, -6); c.lineTo(-24, 22); c.moveTo(20, -6); c.lineTo(24, 22); c.stroke();
        c.restore();
        g.blob(c, p, p.x, p.sy, 21, { look: { x: U.clamp(p.vx / 300, -1, 1), y: 1 }, shadow: false, feet: false, squash: p.squish * 0.6 + (p.in.y > 0.5 ? 0.1 : 0), rot: p.crash > 0 ? g.t * 14 : -ang * 0.3, mood: p.crash > 0 ? 'dizzy' : p.in.y > 0.5 ? 'angry' : 'happy', crown: p.score > 0 && g.players.every((q) => q.score <= p.score) });
      }
      // falling snow
      c.fillStyle = 'rgba(255,255,255,0.9)';
      for (const f of s.snow) { c.beginPath(); c.arc(f.x, f.y, f.r, 0, TAU); c.fill(); }
      c.fillStyle = 'rgba(160,200,240,0.6)'; for (const f of s.snow) if (f.r > 2.8) { c.beginPath(); c.arc(f.x, f.y, f.r * 0.5, 0, TAU); c.fill(); }
      g.vignette(c, 0.18);
    },
  });
  function genSki(g, s) {
    while (s.nextY < s.cam + H + 200) {
      const y = s.nextY, gold = Math.random() < 0.28, w = gold ? 110 : 170;
      const xs = [];
      const ng = Math.random() < 0.55 ? 2 : 1;
      for (let k = 0; k < ng; k++) {
        let x, tries = 0; do { x = U.rand(160, W - 160); tries++; } while (xs.some((q) => Math.abs(q - x) < 330) && tries < 20);
        xs.push(x);
        s.objs.push({ type: 'gate', x, y: y + k * 30, w: k ? 170 : w, gold: k ? false : gold, red: Math.random() < 0.5, done: {}, hit: 0 });
      }
      const nt = U.randi(2, 4);
      for (let k = 0; k < nt; k++) {
        let x, tries = 0; do { x = U.rand(90, W - 90); tries++; } while (xs.some((q) => Math.abs(q - x) < 140) && tries < 20);
        s.objs.push({ type: 'tree', x, y: y + U.rand(80, 160), r: U.rand(34, 48), shake: 0 });
      }
      s.nextY += U.rand(240, 300);
    }
    s.objs.sort((a, b) => a.y - b.y);
  }
  function drawPine(c, x, y, r) {
    c.fillStyle = 'rgba(40,80,120,0.18)'; c.beginPath(); c.ellipse(x + 10, y + 4, r * 0.7, r * 0.22, 0, 0, TAU); c.fill();
    c.fillStyle = '#6b4226'; c.fillRect(x - 4, y - 12, 8, 14);
    for (let k = 0; k < 3; k++) {
      const yy = y - 10 - k * r * 0.45, ww = r * (0.75 - k * 0.18);
      c.fillStyle = k % 2 ? '#2f7a4b' : '#256b3f'; c.beginPath(); c.moveTo(x - ww, yy); c.lineTo(x, yy - r * 0.75); c.lineTo(x + ww, yy); c.fill();
      c.fillStyle = '#fff'; c.beginPath(); c.moveTo(x - ww * 0.45, yy - r * 0.4); c.lineTo(x, yy - r * 0.75); c.lineTo(x + ww * 0.45, yy - r * 0.4); c.fill();
    }
  }

  // ===================================================================== POGO PEAKS
  const PG = 1500, PB = -880, PR = 20;
  MM.register({
    id: 'pogo-peaks', name: 'Pogo Peaks', emoji: '🦘', hue: 170,
    tag: 'Bounce ever higher!',
    desc: 'Everyone is on a pogo stick, bouncing up floating islands into the sky. Steer onto the next island! The sky keeps rising, so fall off the bottom and you are out.',
    controls: 'Left/right = steer (you bounce by yourself) · land on heads to STOMP',
    goal: 'Last one bouncing wins!',
    duration: 45, rankBy: 'survival',
    init(g) {
      const s = g.state; s.cam = 0; s.plats = []; s.topY = 640;
      s.plats.push({ x: W / 2, y: 640, w: 3000, type: 'n', vx: 0, base: true });
      genPogo(g, s);
      g.spawnRow(560, 360, W - 360).forEach((pt, k) => Object.assign(g.players[k], { x: pt.x, y: 600, vx: 0, vy: PB * 0.6, squish: 0, tgt: null, think: 0, best: 600, stompT: 0 }));
    },
    update(g, dt) {
      const s = g.state;
      for (const pl of s.plats) {
        if (pl.type === 'move') { pl.x += pl.vx * dt; if (pl.x < 120 || pl.x > W - 120) pl.vx *= -1; }
        if (pl.crack !== undefined && pl.fall === undefined) { pl.crack -= dt; if (pl.crack <= 0) pl.fall = 0; }
        if (pl.fall !== undefined) { pl.fall += dt; pl.y += pl.fall * 600 * dt; }
      }
      for (const p of g.players) {
        if (p.out) continue;
        p.vx += p.in.x * 2300 * dt; p.vx *= Math.exp(-4 * dt);
        const prevY = p.y;
        p.vy = Math.min(950, p.vy + PG * dt);
        p.x = wrap(p.x + p.vx * dt, W); p.y += p.vy * dt;
        p.squish = Math.max(0, p.squish - dt * 3);
        p.stompT -= dt;
        if (p.vy > 0) {
          for (const pl of s.plats) {
            if (pl.fall !== undefined) continue;
            const foot = PR + 22;
            if (prevY + foot <= pl.y + 2 && p.y + foot >= pl.y && Math.abs(xd(p.x, pl.x)) < pl.w / 2 + 8) {
              p.y = pl.y - foot; p.vy = pl.type === 'spring' ? PB * 1.35 : PB; p.squish = 0.45; p.bounced = true;
              g.fx.burst(p.x, pl.y, pl.type === 'spring' ? ['#ff4d6d', '#ffe27a'] : ['#ffffff', '#c4f7d2'], pl.type === 'spring' ? 14 : 5, { speed: 140, life: 0.35, gravity: 300, angle: -Math.PI / 2, spread: 1.2 });
              if (pl.type === 'spring') { g.sfx('zap'); g.fx.text(p.x, p.y - 40, 'BOING!', '#ffe27a', 28); pl.spr = 0.3; } else if (!p.bot) g.sfx('jump');
              if (pl.type === 'crumble' && pl.crack === undefined) { pl.crack = 0.15; g.sfx('pop'); g.fx.burst(pl.x, pl.y + 10, ['#8d6e63', '#5d4037'], 12, { speed: 180, life: 0.6, gravity: 500, shape: 'square' }); }
              break;
            }
          }
          // stomp someone's head
          for (const q of g.players) {
            if (q === p || q.out || p.stompT > 0) continue;
            if (Math.abs(xd(p.x, q.x)) < PR * 1.6 && p.y + PR > q.y - PR - 6 && prevY + PR <= q.y - PR + 8 && p.y < q.y) {
              p.vy = PB * 0.9; q.vy = Math.max(q.vy, 520); p.stompT = 0.3; q.squish = 0.5;
              g.fx.burst((p.x + q.x) / 2, q.y - PR, ['#fff', '#ffe27a'], 14, { speed: 260, life: 0.45, shape: 'star', gravity: 200 });
              g.fx.text(q.x, q.y - s.cam - 50, 'STOMP!', p.color.light, 30); g.sfx('hit'); g.shake(6);
            }
          }
        }
        p.best = Math.min(p.best, p.y);
        p.score = Math.round((600 - p.best) / 10);
      }
      // bouncers side by side nudge apart (so nobody shares a pogo stick)
      const al = g.alive();
      for (let a = 0; a < al.length; a++) for (let b = a + 1; b < al.length; b++) {
        const p = al[a], q = al[b], dx = xd(q.x, p.x);
        if (Math.abs(dx) < PR * 1.8 && Math.abs(q.y - p.y) < PR * 1.5) { const push = (dx >= 0 ? 1 : -1) * 260 * dt; p.vx -= push * 4; q.vx += push * 4; }
      }
      // camera: rises by itself (faster over time) and chases whoever is highest
      const alive = g.alive();
      const lead = alive.length ? Math.min(...alive.map((p) => p.y)) : s.cam + 300;
      s.cam -= (12 + g.t * 3.4) * dt;
      if (g.t < 2) s.cam = Math.min(s.cam, 0);
      const avg = alive.length ? alive.reduce((a, p) => a + p.y, 0) / alive.length : lead;
      const want = Math.min(avg - 430, lead - 20); // centre the pack (a spring can launch the leader off the top for a moment)
      if (want < s.cam) s.cam += (want - s.cam) * Math.min(1, 1.1 * dt);
      s.lead = lead;
      for (const p of alive) if (p.y - s.cam > H + 40) { g.eliminate(p, { y: H - 40 }); g.fx.text(p.x, H - 90, 'BYE!', p.color.light, 32); }
      genPogo(g, s);
      s.plats = s.plats.filter((pl) => pl.y < s.cam + H + 120);
      for (const pl of s.plats) if (pl.spr) pl.spr = Math.max(0, pl.spr - dt);
    },
    bot(g, p, dt) {
      const s = g.state;
      p.think -= dt;
      const lost = p.tgt && (p.tgt.fall !== undefined || p.tgt.y > s.cam + H || (p.vy > 0 && p.y + PR + 22 > p.tgt.y + 4));
      if (p.bounced) { p.bounced = false; p.think = U.lerp(0.3, 0.06, g.botSkill) * U.rand(0.7, 1.3); p.replan = true; }
      if (lost || !p.tgt) p.replan = true;
      if (p.replan && p.think <= 0) {
        p.replan = false;
        // how high can I still get on this bounce?
        const apex = p.vy < 0 ? p.y - (p.vy * p.vy) / (2 * PG) : p.y;
        let best = null, bv = -1e9;
        for (const pl of s.plats) {
          if (pl.fall !== undefined) continue;
          const top = pl.y - PR - 22;
          if (top < apex + 8) continue; // unreachable this bounce
          const fallT = Math.sqrt(Math.max(0, 2 * (top - apex) / PG)) + (p.vy < 0 ? -p.vy / PG : 0);
          const dx = Math.abs(xd(p.x, pl.x + pl.vx * fallT));
          if (dx > U.lerp(300, 380, g.botSkill) * fallT + pl.w / 2 - 10) continue;
          if (pl.y > s.cam + H - 60) continue;
          const taken = g.players.some((q) => q !== p && !q.out && q.tgt === pl) ? 45 : 0;
          const v = -pl.y * 1 - dx * 0.25 - taken + (pl.type === 'spring' ? 150 : 0) - (pl.type === 'crumble' || pl.crack !== undefined ? 60 : 0) + U.rand(-1, 1) * ((1 - g.botSkill) * 120 + 20);
          if (v > bv) { bv = v; best = pl; }
        }
        if (!best) { // nothing reachable above: dive for the closest island below
          let bd = 1e9;
          for (const pl of s.plats) { if (pl.fall !== undefined || pl.y < p.y + 30) continue; const d = Math.abs(xd(p.x, pl.x)) + (pl.y - p.y) * 0.5; if (d < bd) { bd = d; best = pl; } }
        }
        p.tgt = best;
        p.aimOff = U.rand(-1, 1) * ((1 - g.botSkill) * 50 + 15);
      }
      if (!p.tgt) return { x: 0, y: 0 };
      const dx = xd(p.tgt.x + p.tgt.vx * 0.25 + p.aimOff, p.x);
      return { x: U.clamp(dx / 90 - p.vx / 900, -1, 1), y: 0 };
    },
    hudText(g, p) { return (p.out ? 'OUT · ' : '') + p.score + ' m'; },
    draw(g, c) {
      const s = g.state, alt = Math.max(0, -s.cam), k = Math.min(1, alt / 7000);
      c.fillStyle = lin(c, 0, 0, 0, H, [`hsl(${205 + k * 40},${70 - k * 20}%,${62 - k * 45}%)`, `hsl(${195 + k * 50},70%,${80 - k * 45}%)`, `hsl(${40 + k * 250},80%,${85 - k * 40}%)`]); c.fillRect(0, 0, W, H);
      if (k > 0.2) for (let i = 0; i < 50; i++) { c.fillStyle = `rgba(255,255,255,${(k - 0.2) * (0.5 + 0.5 * Math.sin(g.t * 2 + i))})`; c.fillRect((i * 137) % W, wrap(i * 71 - s.cam * 0.02, H), 2, 2); }
      // far peaks + near peaks (parallax with the climb)
      const range = (off, base, amp, col, seed) => { c.fillStyle = col; c.beginPath(); c.moveTo(0, H); for (let x = 0; x <= W; x += 40) { const h = Math.abs(Math.sin(x * 0.006 + seed) * Math.cos(x * 0.011 + seed * 2)); c.lineTo(x, base + off - h * amp); } c.lineTo(W, H); c.fill(); };
      range(-s.cam * 0.05, 560, 300, 'rgba(110,130,190,0.55)', 1);
      range(-s.cam * 0.12, 650, 260, 'rgba(80,100,160,0.7)', 3);
      c.fillStyle = 'rgba(255,255,255,0.75)'; for (let i = 0; i < 6; i++) cloud(c, wrap(i * 260 + g.t * (12 + i * 3), W + 300) - 150, wrap(i * 170 - s.cam * 0.3, H + 200) - 100, 0.9 + (i % 3) * 0.3);
      // platforms
      for (const pl of s.plats) {
        const y = pl.y - s.cam; if (y < -40 || y > H + 60) continue;
        const x = pl.x - pl.w / 2, w = pl.w;
        if (pl.type === 'move') {
          c.fillStyle = lin(c, 0, y, 0, y + 22, ['#e0fbff', '#7fd3f7', '#3a86c8']); U.roundRect(c, x, y, w, 20, 10); c.fill();
          c.fillStyle = 'rgba(255,255,255,0.7)'; c.fillRect(x + 10, y + 4, w * 0.3, 3);
        } else {
          c.fillStyle = pl.type === 'crumble' ? '#7a5a48' : '#7b5533';
          c.beginPath(); c.moveTo(x, y + 6); c.quadraticCurveTo(x + w / 2, y + 60, x + w, y + 6); c.fill();
          c.fillStyle = pl.type === 'crumble' ? '#b0a080' : '#5cc94a'; U.roundRect(c, x - 4, y - 2, w + 8, 14, 7); c.fill();
          c.fillStyle = 'rgba(255,255,255,0.35)'; c.fillRect(x + 6, y, w - 12, 3);
          if (pl.type === 'crumble') { c.strokeStyle = '#4a3428'; c.lineWidth = 2; c.beginPath(); c.moveTo(x + w * 0.3, y); c.lineTo(x + w * 0.38, y + 18); c.lineTo(x + w * 0.32, y + 28); c.moveTo(x + w * 0.7, y); c.lineTo(x + w * 0.62, y + 20); c.stroke(); }
          if (pl.type === 'spring') {
            const h = 16 - (pl.spr ? pl.spr * 30 : 0) * 0 + (pl.spr ? 10 : 0);
            c.strokeStyle = '#ff4d6d'; c.lineWidth = 3; c.beginPath();
            for (let i = 0; i <= 6; i++) c.lineTo(pl.x + (i % 2 ? 8 : -8), y - i * h / 6);
            c.stroke(); c.fillStyle = '#ffcf33'; U.roundRect(c, pl.x - 13, y - h - 5, 26, 6, 3); c.fill();
          }
        }
      }
      // bouncers on pogo sticks
      for (const p of g.players) {
        if (p.out) continue;
        const y = p.y - s.cam, sq = p.squish;
        const stick = 22 - sq * 14;
        c.strokeStyle = '#555'; c.lineWidth = 4; c.beginPath(); c.moveTo(p.x, y + PR - 2); c.lineTo(p.x, y + PR + stick); c.stroke();
        c.strokeStyle = '#999'; c.lineWidth = 2; c.beginPath(); for (let i = 0; i <= 5; i++) c.lineTo(p.x + (i % 2 ? 5 : -5), y + PR + 4 + i * (stick - 6) / 5); c.stroke();
        c.strokeStyle = '#333'; c.lineWidth = 4; c.beginPath(); c.moveTo(p.x - 12, y + PR + 4); c.lineTo(p.x + 12, y + PR + 4); c.stroke();
        g.blob(c, p, p.x, y, PR, { look: { x: U.clamp(p.vx / 400, -1, 1), y: p.vy > 0 ? 0.8 : -0.6 }, shadow: false, feet: false, squash: sq * 0.7 - (p.vy < -500 ? 0.1 : 0), mood: y > H - 150 ? 'wow' : p.vy < -600 ? 'grin' : 'happy' });
        if (y > H - 130) { c.strokeStyle = `rgba(255,60,60,${0.5 + 0.5 * Math.sin(g.t * 20)})`; c.lineWidth = 4; c.beginPath(); c.arc(p.x, y, PR + 8, 0, TAU); c.stroke(); }
      }
      for (const p of g.players) if (!p.out && p.y - s.cam < 90) {
        c.fillStyle = p.color.main; c.strokeStyle = '#fff'; c.lineWidth = 3;
        c.beginPath(); c.moveTo(p.x, 84); c.lineTo(p.x - 14, 108); c.lineTo(p.x + 14, 108); c.closePath(); c.fill(); c.stroke();
      }
      const dz = c.createLinearGradient(0, H - 60, 0, H); dz.addColorStop(0, 'rgba(120,60,255,0)'); dz.addColorStop(1, 'rgba(120,60,255,0.35)');
      c.fillStyle = dz; c.fillRect(0, H - 60, W, 60);
    },
  });
  function xd(a, b) { let d = a - b; if (d > W / 2) d -= W; if (d < -W / 2) d += W; return d; }
  function genPogo(g, s) {
    while (s.topY > Math.min(s.cam, (s.lead || 0) - 300) - 200) {
      const lvl = Math.min(1, Math.max(0, (600 - s.topY) / 12000));
      s.topY -= U.rand(80, 112) + lvl * 30;
      const n = Math.random() < 0.35 - lvl * 0.3 ? 3 : Math.random() < 0.85 - lvl * 0.4 ? 2 : 1;
      const xs = [];
      for (let k = 0; k < n; k++) {
        let x, tries = 0;
        if (k === 0) x = U.clamp((s.lastX || W / 2) + U.rand(-340, 340), 110, W - 110); // always one reachable island
        else do { x = U.rand(110, W - 110); tries++; } while (xs.some((q) => Math.abs(q - x) < 260) && tries < 20);
        xs.push(x);
        const r = Math.random();
        let type = r < 0.07 ? 'spring' : r < 0.07 + 0.15 * (0.5 + lvl) ? 'crumble' : r < 0.45 ? 'move' : 'n';
        if (k === 0 && type === 'crumble') type = 'n';
        if (k === 0) s.lastX = x;
        s.plats.push({ x, y: s.topY + U.rand(-15, 15), w: U.rand(110, 150) - lvl * 20, type, vx: type === 'move' ? U.choice([-1, 1]) * U.rand(60, 140) : 0 });
      }
    }
  }

  // ===================================================================== GRAVITY FLIP
  const GF = 612, GC = 158, GR = 20, GT = 40;
  MM.register({
    id: 'gravity-flip', name: 'Gravity Flip', emoji: '🔃', hue: 290,
    tag: 'Flip floor and ceiling!',
    desc: 'Auto-run through a neon tunnel. Press action to flip gravity and fall up to the ceiling (or back down). Dodge the gaps and spikes!',
    controls: 'Action = FLIP GRAVITY (when standing)',
    goal: 'Last runner standing wins!',
    duration: 40, rankBy: 'survival',
    init(g) {
      const s = g.state; s.dist = 0; s.sp = 330; s.floor = []; s.ceil = []; s.gen = 0;
      while (s.floor.length < 34) { s.floor.push(0); s.ceil.push(0); }
      genFlip(g, s);
      g.players.forEach((p, k) => Object.assign(p, { px: 210 + k * 85, y: GF - GR, vy: 0, gs: 1, grounded: true, rot: 0, ghost: [], botFor: -1, botLead: 0.25, dead: null }));
    },
    update(g, dt) {
      const s = g.state;
      s.sp = 330 + Math.min(280, g.t * 7);
      s.dist += s.sp * dt;
      genFlip(g, s);
      for (const p of g.players) {
        if (p.out) { if (p.dead) { p.dead.y += p.dead.vy * dt; p.dead.vy += 1400 * p.dead.gs * dt; p.dead.x -= s.sp * dt; } continue; }
        if (p.in.ap && p.grounded) {
          p.gs = -p.gs; p.grounded = false; p.vy = p.gs * 120;
          g.sfx('whoosh');
          g.fx.burst(p.px, p.y, [p.color.light, '#ffffff', '#ff71ce'], 8, { speed: 200, life: 0.35, gravity: 0, angle: p.gs > 0 ? Math.PI / 2 : -Math.PI / 2, spread: 0.9, shape: 'star' });
        }
        const prevY = p.y;
        p.vy += 2600 * p.gs * dt; p.y += p.vy * dt;
        const k = Math.floor((s.dist + p.px) / GT);
        const ti = k - s.base0();
        const tile = p.gs > 0 ? s.floor[ti] : s.ceil[ti];
        const surf = p.gs > 0 ? GF - GR : GC + GR;
        const crossed = p.gs > 0 ? (p.y >= surf && prevY <= surf + 2) : (p.y <= surf && prevY >= surf - 2);
        p.grounded = false;
        if (crossed && tile !== 1) {
          if (tile === 2) { killFlip(g, p, 'SPIKED!'); continue; }
          if (!p.wasGround) { p.land = 0.25; g.fx.burst(p.px, p.gs > 0 ? GF : GC, ['#01cdfe', '#ffffff'], 5, { speed: 120, life: 0.3, gravity: 0 }); }
          p.y = surf; p.vy = 0; p.grounded = true;
        }
        p.wasGround = p.grounded;
        p.land = Math.max(0, (p.land || 0) - dt);
        const tr = p.gs > 0 ? 0 : Math.PI; p.rot += (tr - p.rot) * Math.min(1, 12 * dt);
        if (p.y > H + 30 || p.y < 70) { killFlip(g, p, 'LOST!'); continue; }
        p.ghost.push(p.y); if (p.ghost.length > 6) p.ghost.shift();
        p.score = s.dist / 100;
      }
    },
    bot(g, p) {
      const s = g.state;
      if (!p.grounded) return { a: false };
      const b0 = s.base0();
      const look = (side, x0, x1) => { for (let x = x0; x <= x1; x += GT / 2) { const t = (side > 0 ? s.floor : s.ceil)[Math.floor((s.dist + x) / GT) - b0]; if (t) return x; } return null; };
      const hz = look(p.gs, p.px - GR * 0.5, p.px + s.sp * 0.9);
      if (hz === null) return { a: false };
      if (p.botFor !== Math.floor((s.dist + hz) / GT) - (hz - p.px > 2 * GT ? 0 : 0)) {
        p.botFor = Math.floor((s.dist + hz) / GT);
        p.botLead = U.lerp(0.32, 0.2, g.botSkill) + U.rand(-1, 1) * (1 - g.botSkill) * 0.16;
        if (Math.random() < (0.03 + (1 - g.botSkill) * 0.12) * (0.6 + Math.min(1, g.t / 30))) p.botLead = -1; // daydreaming
      }
      const dist = hz - p.px;
      if (dist > s.sp * p.botLead) return { a: false };
      if (p.botLead < 0) return { a: false };
      // only flip if the other side is safe where we'd land
      const land = look(-p.gs, p.px + s.sp * 0.45, p.px + s.sp * 0.75);
      return { a: land === null || Math.random() < (1 - g.botSkill) * 0.3 };
    },
    hudText(g, p) { return p.out ? 'OUT · ' + Math.round(p.score) + ' m' : Math.round(p.score) + ' m'; },
    draw(g, c) {
      const s = g.state;
      c.fillStyle = lin(c, 0, 0, 0, H, ['#0b0221', '#2d0b59', '#7b1fa2', '#ff4fa3']); c.fillRect(0, 0, W, H);
      for (let i = 0; i < 50; i++) { c.fillStyle = `rgba(255,255,255,${0.3 + 0.3 * Math.sin(g.t * 3 + i)})`; c.fillRect(wrap(i * 173 - s.dist * 0.05, W), 170 + (i * 59) % 200, 2, 2); }
      // striped retro sun
      const sx = W / 2, sy = 420;
      c.save(); c.beginPath(); c.arc(sx, sy, 150, 0, TAU); c.clip();
      c.fillStyle = lin(c, 0, sy - 150, 0, sy + 150, ['#fff35c', '#ff9a3c', '#ff2e88']); c.fillRect(sx - 150, sy - 150, 300, 300);
      c.fillStyle = '#5a1270'; for (let i = 0; i < 8; i++) { const yy = sy + 10 + i * 18 + (g.t * 20) % 18; c.fillRect(sx - 150, yy, 300, 3 + i * 1.2); }
      c.restore();
      // wireframe mountains
      c.strokeStyle = 'rgba(1,205,254,0.5)'; c.lineWidth = 2; c.beginPath();
      for (let x = -40; x <= W + 40; x += 40) { const wx = x + wrap(s.dist * 0.15, 40); const h = 60 + Math.abs(Math.sin((x + Math.floor(s.dist * 0.15 / 40) * 40) * 0.013)) * 120; c.lineTo(wx - wrap(s.dist * 0.15, 40) * 2, GF - h * 0.6); }
      c.stroke();
      // perspective grid on the floor slab
      c.fillStyle = '#16012e'; c.fillRect(0, GF, W, H - GF); c.fillRect(0, 0, W, GC);
      // tiles
      const b0 = s.base0(), first = Math.floor(s.dist / GT);
      for (let k = first; k < first + Math.ceil(W / GT) + 2; k++) {
        const x = k * GT - s.dist, ti = k - b0;
        for (const side of [1, -1]) {
          const t = (side > 0 ? s.floor : s.ceil)[ti];
          const sy0 = side > 0 ? GF : 96, sh = side > 0 ? H - GF : GC - 96;
          if (t === 1) { const gl = c.createLinearGradient(0, side > 0 ? GF : GC, 0, side > 0 ? H : 96); gl.addColorStop(0, 'rgba(255,40,120,0.5)'); gl.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = gl; c.fillRect(x, sy0, GT, sh); continue; }
          c.fillStyle = (k % 2) ? '#2a0a4a' : '#240842'; c.fillRect(x, sy0, GT, sh);
          c.fillStyle = '#01cdfe'; c.fillRect(x, side > 0 ? GF : GC - 4, GT, 4);
          if (t === 2) {
            c.fillStyle = '#ff2e88'; c.beginPath();
            const yb = side > 0 ? GF : GC, tip = side > 0 ? GF - 22 : GC + 22;
            c.moveTo(x + 2, yb); c.lineTo(x + GT / 4, tip); c.lineTo(x + GT / 2, yb); c.lineTo(x + GT * 3 / 4, tip); c.lineTo(x + GT - 2, yb); c.fill();
            c.fillStyle = 'rgba(255,255,255,0.6)'; c.fillRect(x + GT / 4 - 1, Math.min(yb, tip) + (side > 0 ? 2 : 10), 2, 8);
          }
        }
      }
      c.strokeStyle = 'rgba(1,205,254,0.25)'; c.lineWidth = 1.5; c.beginPath();
      for (let i = 0; i < 6; i++) { const yy = GF + 8 + i * i * 3.5; c.moveTo(0, yy); c.lineTo(W, yy); }
      c.stroke();
      // runners
      for (const p of g.players) {
        if (p.out) { if (p.dead && p.dead.y > 0 && p.dead.y < H + 40) g.blob(c, p, p.dead.x, p.dead.y, GR, { mood: 'dizzy', shadow: false, rot: g.t * 10, alpha: 0.8 }); continue; }
        p.ghost.forEach((gy, i) => { c.globalAlpha = 0.08 * (i + 1); c.fillStyle = p.color.main; c.beginPath(); c.arc(p.px - (p.ghost.length - i) * 9, gy, GR * 0.9, 0, TAU); c.fill(); });
        c.globalAlpha = 1;
        const run = s.dist * 0.05;
        g.blob(c, p, p.px, p.y, GR, { rot: p.rot, walk: p.grounded ? run : 0, look: { x: 1, y: 0 }, shadow: false, squash: p.land * 1.2 - (p.grounded ? 0 : 0.1), mood: p.grounded ? 'happy' : 'wow' });
      }
      g.vignette(c, 0.3);
    },
  });
  function killFlip(g, p, msg) {
    g.eliminate(p, { x: p.px, y: p.y }); g.fx.text(p.px, p.y - 40 * Math.sign(p.gs || 1), msg, '#ff71ce', 28);
    p.dead = { x: p.px, y: p.y, vy: -p.gs * 300, gs: p.gs };
  }
  function genFlip(g, s) {
    // tiles are indexed from s.b0; drop ones far behind
    if (!s.base0) { s.b0 = 0; s.base0 = () => s.b0; }
    const first = Math.floor(s.dist / GT) - 4;
    while (first - s.b0 > 20) { s.floor.shift(); s.ceil.shift(); s.b0++; }
    const need = Math.floor((s.dist + W + 300) / GT) - s.b0;
    while (s.floor.length < need) {
      const lvl = Math.min(1, g.t / 40);
      const side = Math.random() < 0.5 ? 1 : -1, kind = Math.random() < 0.5 ? 1 : 2;
      const len = U.randi(2, 4 + Math.round(lvl * 2));
      for (let i = 0; i < len; i++) { s.floor.push(side > 0 ? kind : 0); s.ceil.push(side < 0 ? kind : 0); }
      const safe = U.randi(Math.round(9 - lvl * 3.5), Math.round(14 - lvl * 5.5));
      for (let i = 0; i < safe; i++) { s.floor.push(0); s.ceil.push(0); }
    }
  }

  // ===================================================================== LIGHT CYCLES
  const LC = 12, LCOLS = 100, LROWS = 48, LOX = 40, LOY = 100;
  MM.register({
    id: 'light-cycles', name: 'Light Cycles', emoji: '🏍️', hue: 190,
    tag: 'Box them in with light!',
    desc: 'Ride a neon light cycle that leaves a glowing wall behind it. Turn to cut the others off. Crash into any wall or trail and you are out!',
    controls: 'Directions = turn (no U-turns!)',
    goal: 'Last rider standing wins!',
    duration: 45, rankBy: 'survival',
    init(g) {
      const s = g.state; s.grid = new Uint8Array(LCOLS * LROWS); s.acc = 0; s.stepN = 0; s.sp = 11; s.wall = 0; s.wallT = 0;
      s.vis = new Uint32Array(LCOLS * LROWS); s.gen = 1; s.q = new Int32Array(LCOLS * LROWS);
      s.bgc = cyclesCanvas();
      const starts = U.shuffle([[12, 10, 1], [87, 37, 3], [87, 10, 2], [12, 37, 0]]).slice(0, g.players.length);
      g.players.forEach((p, k) => {
        const [x, y, d] = starts[k];
        Object.assign(p, { gx: x, gy: y, dir: d, want: d, pts: [[x, y]], derez: 0, botStep: -1, botDir: d, trailN: 0 });
        s.grid[y * LCOLS + x] = k + 1;
      });
    },
    update(g, dt) {
      const s = g.state;
      s.sp = 11 + Math.min(8, g.t * 0.22);
      for (const p of g.players) {
        if (p.out) { p.derez = Math.max(0, p.derez - dt); continue; }
        const d = dirOf(p.in);
        if (d >= 0 && d !== (p.dir + 2) % 4) p.want = d;
      }
      // closing walls late in the round
      if (g.t > 26) { s.wallT -= dt; if (s.wallT <= 0 && s.wall < 18) { s.wallT = 1.1; s.wall++; closeWall(g, s); } }
      s.acc += s.sp * dt;
      while (s.acc >= 1 && !g.finished) {
        s.acc -= 1; s.stepN++;
        const alive = g.alive(), tgt = new Map();
        for (const p of alive) {
          if (p.want !== p.dir) { p.pts.push([p.gx, p.gy]); p.dir = p.want; }
          p.nx = p.gx + DX[p.dir]; p.ny = p.gy + DY[p.dir];
          const key = p.ny * LCOLS + p.nx;
          tgt.set(key, (tgt.get(key) || 0) + 1);
        }
        const crash = [];
        for (const p of alive) {
          const key = p.ny * LCOLS + p.nx;
          if (p.nx < 0 || p.ny < 0 || p.nx >= LCOLS || p.ny >= LROWS || s.grid[key] || tgt.get(key) > 1) crash.push(p);
        }
        for (const p of alive) {
          if (crash.includes(p)) continue;
          p.gx = p.nx; p.gy = p.ny; s.grid[p.gy * LCOLS + p.gx] = p.i + 1; p.trailN++;
          p.score = p.trailN / 10;
        }
        for (const p of crash) {
          const x = LOX + (p.gx + 0.5) * LC, y = LOY + (p.gy + 0.5) * LC;
          g.eliminate(p, { x, y }); g.fx.burst(x, y, [p.color.light, '#ffffff', '#00f0ff'], 30, { speed: 380, life: 0.7, gravity: 0, shape: 'square', size: 5 });
          g.flash(p.color.main, 0.2); p.derez = 1;
          p.pts.push([p.gx, p.gy]); p.deadPts = p.pts.slice();
          for (let i = 0; i < s.grid.length; i++) if (s.grid[i] === p.i + 1) s.grid[i] = 0;
        }
      }
    },
    bot(g, p) {
      const s = g.state;
      if (p.botStep === s.stepN) return { x: DX[p.botDir], y: DY[p.botDir] };
      p.botStep = s.stepN;
      const opts = [p.dir, (p.dir + 1) % 4, (p.dir + 3) % 4];
      const careless = Math.random() < (1 - g.botSkill) * 0.05;
      const cap = Math.round(U.lerp(60, 420, g.botSkill));
      let best = p.dir, bv = -1e9;
      for (const d of opts) {
        const nx = p.gx + DX[d], ny = p.gy + DY[d];
        if (nx < 0 || ny < 0 || nx >= LCOLS || ny >= LROWS || s.grid[ny * LCOLS + nx]) continue;
        let run = 0; for (let k = 1; k < 25; k++) { const x = p.gx + DX[d] * k, y = p.gy + DY[d] * k; if (x < 0 || y < 0 || x >= LCOLS || y >= LROWS || s.grid[y * LCOLS + x]) break; run++; }
        // other heads nearby are dangerous cells too
        let headRisk = 0; for (const q of g.players) if (q !== p && !q.out && Math.abs(q.gx + DX[q.dir] - nx) + Math.abs(q.gy + DY[q.dir] - ny) <= 1) headRisk = 300;
        const room = careless ? 50 : flood(s, nx, ny, cap);
        const v = room * 3 + run * 2 + (d === p.dir ? 6 : 0) - headRisk + U.rand(0, 25) * (1 - g.botSkill) + U.rand(0, 8);
        if (v > bv) { bv = v; best = d; }
      }
      if (Math.random() < 0.03 && bv > 0) { const d = U.choice(opts.slice(1)); const nx = p.gx + DX[d], ny = p.gy + DY[d]; if (nx >= 0 && ny >= 0 && nx < LCOLS && ny < LROWS && !s.grid[ny * LCOLS + nx] && flood(s, nx, ny, 120) >= 120) best = d; }
      p.botDir = best;
      return { x: DX[best], y: DY[best] };
    },
    hudText(g, p) { return p.out ? 'DEREZZED' : 'RIDING'; },
    draw(g, c) {
      const s = g.state;
      c.drawImage(s.bgc, 0, 0);
      // travelling scan pulse
      const py = LOY + wrap(g.t * 160, LROWS * LC);
      const pg = c.createLinearGradient(0, py - 40, 0, py); pg.addColorStop(0, 'rgba(0,240,255,0)'); pg.addColorStop(1, 'rgba(0,240,255,0.12)');
      c.fillStyle = pg; c.fillRect(LOX, Math.max(LOY, py - 40), LCOLS * LC, Math.min(40, py - LOY));
      // closing walls
      if (s.wall) {
        c.fillStyle = `rgba(255,40,90,${0.35 + 0.15 * Math.sin(g.t * 8)})`;
        const w = s.wall * LC;
        c.fillRect(LOX, LOY, LCOLS * LC, w); c.fillRect(LOX, LOY + LROWS * LC - w, LCOLS * LC, w);
        c.fillRect(LOX, LOY, w, LROWS * LC); c.fillRect(LOX + LCOLS * LC - w, LOY, w, LROWS * LC);
      }
      const fr = s.acc;
      const cx = (x) => LOX + (x + 0.5) * LC, cy = (y) => LOY + (y + 0.5) * LC;
      c.lineJoin = 'round'; c.lineCap = 'round';
      for (const p of g.players) {
        const pts = p.out ? p.deadPts : p.pts;
        if (!pts) continue;
        if (p.out && p.derez <= 0) continue;
        const hx = p.out ? null : p.gx + DX[p.dir] * fr, hy = p.out ? null : p.gy + DY[p.dir] * fr;
        const path = () => { c.beginPath(); pts.forEach(([x, y], i) => (i ? c.lineTo(cx(x), cy(y)) : c.moveTo(cx(x), cy(y)))); if (!p.out) { c.lineTo(cx(p.gx), cy(p.gy)); c.lineTo(cx(hx), cy(hy)); } };
        const a = p.out ? p.derez : 1;
        c.globalAlpha = 0.25 * a; c.strokeStyle = p.color.main; c.lineWidth = 12; path(); c.stroke();
        c.globalAlpha = a; c.strokeStyle = p.color.main; c.lineWidth = 5; path(); c.stroke();
        c.strokeStyle = '#fff'; c.lineWidth = 1.5; c.globalAlpha = 0.8 * a; path(); c.stroke();
        c.globalAlpha = 1;
      }
      for (const p of g.players) {
        if (p.out) continue;
        const x = cx(p.gx + DX[p.dir] * fr), y = cy(p.gy + DY[p.dir] * fr), ang = Math.atan2(DY[p.dir], DX[p.dir]);
        const gl = c.createRadialGradient(x, y, 2, x, y, 40); gl.addColorStop(0, p.color.main + 'aa'); gl.addColorStop(1, p.color.main + '00');
        c.fillStyle = gl; c.beginPath(); c.arc(x, y, 40, 0, TAU); c.fill();
        c.save(); c.translate(x, y); c.rotate(ang);
        c.fillStyle = '#111'; c.beginPath(); c.arc(-11, 0, 7, 0, TAU); c.arc(12, 0, 7, 0, TAU); c.fill();
        c.strokeStyle = p.color.light; c.lineWidth = 2.5; c.beginPath(); c.arc(-11, 0, 6, 0, TAU); c.stroke(); c.beginPath(); c.arc(12, 0, 6, 0, TAU); c.stroke();
        c.fillStyle = p.color.main; U.roundRect(c, -14, -5, 30, 10, 5); c.fill();
        c.fillStyle = '#fff'; c.fillRect(14, -2, 5, 4);
        c.restore();
        g.blob(c, p, x - DX[p.dir] * 2, y - DY[p.dir] * 2 - 9, 12, { look: { x: DX[p.dir], y: DY[p.dir] }, shadow: false, feet: false, mood: 'angry' });
      }
      g.vignette(c, 0.4);
    },
  });
  function flood(s, x0, y0, cap) {
    s.gen++; const vis = s.vis, q = s.q, gen = s.gen;
    let h = 0, t = 0; q[t++] = y0 * LCOLS + x0; vis[y0 * LCOLS + x0] = gen;
    while (h < t && t < cap) {
      const k = q[h++], x = k % LCOLS, y = (k / LCOLS) | 0;
      if (x > 0 && !s.grid[k - 1] && vis[k - 1] !== gen) { vis[k - 1] = gen; q[t++] = k - 1; }
      if (x < LCOLS - 1 && !s.grid[k + 1] && vis[k + 1] !== gen) { vis[k + 1] = gen; q[t++] = k + 1; }
      if (y > 0 && !s.grid[k - LCOLS] && vis[k - LCOLS] !== gen) { vis[k - LCOLS] = gen; q[t++] = k - LCOLS; }
      if (y < LROWS - 1 && !s.grid[k + LCOLS] && vis[k + LCOLS] !== gen) { vis[k + LCOLS] = gen; q[t++] = k + LCOLS; }
    }
    return t;
  }
  function closeWall(g, s) {
    const w = s.wall - 1;
    for (let x = 0; x < LCOLS; x++) for (const y of [w, LROWS - 1 - w]) if (!s.grid[y * LCOLS + x]) s.grid[y * LCOLS + x] = 9;
    for (let y = 0; y < LROWS; y++) for (const x of [w, LCOLS - 1 - w]) if (!s.grid[y * LCOLS + x]) s.grid[y * LCOLS + x] = 9;
    g.sfx('tick');
  }
  function cyclesCanvas() {
    const [cv, c] = mkCanvas(W, H);
    c.fillStyle = lin(c, 0, 0, 0, H, ['#02010a', '#0a0630', '#120a3a']); c.fillRect(0, 0, W, H);
    c.fillStyle = '#050318'; c.fillRect(LOX, LOY, LCOLS * LC, LROWS * LC);
    c.strokeStyle = 'rgba(0,200,255,0.10)'; c.lineWidth = 1; c.beginPath();
    for (let x = 0; x <= LCOLS; x += 2) { c.moveTo(LOX + x * LC, LOY); c.lineTo(LOX + x * LC, LOY + LROWS * LC); }
    for (let y = 0; y <= LROWS; y += 2) { c.moveTo(LOX, LOY + y * LC); c.lineTo(LOX + LCOLS * LC, LOY + y * LC); }
    c.stroke();
    c.strokeStyle = 'rgba(0,200,255,0.25)'; c.beginPath();
    for (let x = 0; x <= LCOLS; x += 10) { c.moveTo(LOX + x * LC, LOY); c.lineTo(LOX + x * LC, LOY + LROWS * LC); }
    for (let y = 0; y <= LROWS; y += 10) { c.moveTo(LOX, LOY + y * LC); c.lineTo(LOX + LCOLS * LC, LOY + y * LC); }
    c.stroke();
    c.strokeStyle = 'rgba(0,240,255,0.3)'; c.lineWidth = 10; c.strokeRect(LOX - 5, LOY - 5, LCOLS * LC + 10, LROWS * LC + 10);
    c.strokeStyle = '#00f0ff'; c.lineWidth = 3; c.strokeRect(LOX - 2, LOY - 2, LCOLS * LC + 4, LROWS * LC + 4);
    return cv;
  }

  // ===================================================================== ASTEROID BLASTERS
  const AR = [0, 16, 30, 50], APTS = [0, 3, 2, 1];
  MM.register({
    id: 'asteroid-blasters', name: 'Asteroid Blast', emoji: '☄️', hue: 230,
    tag: 'Blast rocks for points!',
    desc: 'Fly a little spaceship through an asteroid storm. Shoot rocks to break them up: smaller pieces are worth more! Crash into a rock and you lose 3 points.',
    controls: 'Stick = turn & fly · Action = SHOOT (hold for rapid fire)',
    goal: 'Most points wins!',
    duration: 40, rankBy: 'score',
    init(g) {
      const s = g.state; s.rocks = []; s.shots = []; s.bgc = spaceCanvas();
      s.stars = [[], [], []]; for (let l = 0; l < 3; l++) for (let i = 0; i < 40; i++) s.stars[l].push({ x: U.rand(0, W), y: U.rand(0, H), r: 0.6 + l * 0.6 });
      for (let i = 0; i < 5; i++) addRock(s, 3, null);
      g.spawnRing(W / 2, H / 2 + 30, 130).forEach((pt, k) => Object.assign(g.players[k], { x: pt.x, y: pt.y, vx: 0, vy: 0, ang: Math.atan2(pt.y - H / 2 - 30, pt.x - W / 2), cd: 0, inv: 2, dead: 0, thrust: 0, aimN: 0, dashT: 0 }));
    },
    update(g, dt) {
      const s = g.state;
      for (const p of g.players) {
        if (p.dead > 0) {
          p.dead -= dt;
          if (p.dead <= 0) { const sp = safeSpot(s); p.x = sp.x; p.y = sp.y; p.vx = 0; p.vy = 0; p.inv = 2; g.fx.ring(p.x, p.y, p.color.light, 60); g.sfx('ding'); }
          continue;
        }
        p.inv -= dt; p.cd -= dt;
        const k = p.in, mag = Math.min(1, Math.hypot(k.x, k.y));
        p.thrust = 0;
        if (mag > 0.2) {
          const da = adiff(Math.atan2(k.y, k.x), p.ang); p.ang += U.clamp(da, -6.5 * dt, 6.5 * dt);
          p.thrust = mag * Math.max(0, Math.cos(da));
          p.vx += Math.cos(p.ang) * 560 * p.thrust * dt; p.vy += Math.sin(p.ang) * 560 * p.thrust * dt;
        }
        p.vx *= Math.exp(-0.9 * dt); p.vy *= Math.exp(-0.9 * dt);
        const sp = Math.hypot(p.vx, p.vy); if (sp > 430) { p.vx *= 430 / sp; p.vy *= 430 / sp; }
        p.x = wrap(p.x + p.vx * dt, W); p.y = 96 + wrap(p.y - 96 + p.vy * dt, H - 96);
        if ((k.ap || k.a) && p.cd <= 0) {
          p.cd = k.ap ? 0.16 : 0.26;
          s.shots.push({ x: p.x + Math.cos(p.ang) * 24, y: p.y + Math.sin(p.ang) * 24, vx: Math.cos(p.ang) * 760 + p.vx * 0.5, vy: Math.sin(p.ang) * 760 + p.vy * 0.5, life: 0.85, p });
          if (!p.bot || Math.random() < 0.3) g.sfx('shoot');
          p.vx -= Math.cos(p.ang) * 20; p.vy -= Math.sin(p.ang) * 20;
        }
        if (p.thrust > 0.3 && Math.random() < dt * 40) g.fx.burst(p.x - Math.cos(p.ang) * 20, p.y - Math.sin(p.ang) * 20, ['#ffd166', '#ff7b00', p.color.light], 1, { speed: 140, life: 0.3, gravity: 0, angle: p.ang + Math.PI, spread: 0.4, size: 5 });
      }
      MM.bumpPlayers(g, 20, 0.6);
      // shots
      for (let i = s.shots.length - 1; i >= 0; i--) {
        const b = s.shots[i];
        b.life -= dt; b.x = wrap(b.x + b.vx * dt, W); b.y = 96 + wrap(b.y - 96 + b.vy * dt, H - 96);
        let hit = false;
        for (let j = s.rocks.length - 1; j >= 0; j--) {
          const r = s.rocks[j];
          if (U.dist(b.x, b.y, r.x, r.y) < r.r) { hit = true; breakRock(g, s, j, b.vx, b.vy); g.addScore(b.p, APTS[r.size], { x: r.x, y: r.y - r.r }); break; }
        }
        if (hit || b.life <= 0) s.shots.splice(i, 1);
      }
      // rocks
      for (const r of s.rocks) { r.x = wrap(r.x + r.vx * dt + 60, W + 120) - 60; r.y = 36 + wrap(r.y - 36 + r.vy * dt, H - 36 + 60); r.rot += r.vr * dt; }
      for (const p of g.players) {
        if (p.dead > 0 || p.inv > 0) continue;
        for (let j = s.rocks.length - 1; j >= 0; j--) {
          const r = s.rocks[j];
          if (U.dist(p.x, p.y, r.x, r.y) < r.r + 14) {
            breakRock(g, s, j, p.vx, p.vy);
            p.score = Math.max(0, p.score - 3); p.dead = 1.4;
            g.fx.burst(p.x, p.y, [p.color.main, p.color.light, '#ffd166', '#fff'], 36, { speed: 420, life: 0.8, gravity: 0 });
            g.fx.text(p.x, p.y - 30, '-3', '#ff8fa3', 34); g.sfx('boom'); g.shake(10);
            break;
          }
        }
      }
      let mass = 0; for (const r of s.rocks) mass += r.size;
      if (mass < 9 + g.t / 6) addRock(s, 3, g.players);
      for (const l of s.stars) for (const st of l) { st.x = wrap(st.x - st.r * 6 * dt, W); }
    },
    bot(g, p, dt) {
      const s = g.state;
      if (p.dead > 0) return { x: 0, y: 0 };
      // danger first
      let flee = null;
      for (const r of s.rocks) {
        const dx = r.x - p.x, dy = r.y - p.y, d = Math.hypot(dx, dy) - r.r;
        const closing = -(dx * (r.vx - p.vx) + dy * (r.vy - p.vy)) / Math.max(1, Math.hypot(dx, dy));
        if (d < 70 + closing * 0.35 * g.botSkill && (!flee || d < flee.d)) flee = { d, dx, dy };
      }
      if (flee && Math.random() < 0.6 + g.botSkill * 0.4) { const n = U.norm(-flee.dy, flee.dx); const sgn = (n.x * p.vx + n.y * p.vy) >= 0 ? 1 : -1; return { x: n.x * sgn - flee.dx / 400, y: n.y * sgn - flee.dy / 400, a: true }; }
      let best = null, bv = -1e9;
      for (const r of s.rocks) { const d = U.dist(p.x, p.y, r.x, r.y); const v = APTS[r.size] * 90 - d; if (v > bv) { bv = v; best = r; } }
      if (!best) return { x: 0, y: 0 };
      const d = U.dist(p.x, p.y, best.x, best.y), tt = d / 760 * g.botSkill;
      p.aimN += (U.rand(-1, 1) - p.aimN) * 0.05;
      const ang = Math.atan2(best.y + best.vy * tt - p.y, best.x + best.vx * tt - p.x) + p.aimN * (1 - g.botSkill) * 0.4;
      const err = Math.abs(adiff(ang, p.ang));
      const m = d > 360 ? 0.75 : d < 170 ? 0.22 : 0.3;
      return { x: Math.cos(ang) * m, y: Math.sin(ang) * m, a: err < 0.25 && d < 520 && g.chance(2 + g.botSkill * 6, dt) };
    },
    draw(g, c) {
      const s = g.state;
      c.drawImage(s.bgc, 0, 0);
      s.stars.forEach((l, li) => { c.fillStyle = `rgba(255,255,255,${0.35 + li * 0.25})`; for (const st of l) c.fillRect(st.x, st.y, st.r * 2, st.r * 2); });
      // rocks
      for (const r of s.rocks) {
        c.save(); c.translate(r.x, r.y); c.rotate(r.rot);
        c.fillStyle = 'rgba(0,0,0,0.3)'; c.beginPath(); r.shape.forEach((k, i) => { const a = i * TAU / r.shape.length; c.lineTo(Math.cos(a) * r.r * k + 5, Math.sin(a) * r.r * k + 6); }); c.fill();
        const gr = c.createRadialGradient(-r.r * 0.3, -r.r * 0.3, 2, 0, 0, r.r * 1.1); gr.addColorStop(0, '#c9b8a6'); gr.addColorStop(0.6, '#8a7563'); gr.addColorStop(1, '#4e3f35');
        c.fillStyle = gr; c.beginPath(); r.shape.forEach((k, i) => { const a = i * TAU / r.shape.length; c.lineTo(Math.cos(a) * r.r * k, Math.sin(a) * r.r * k); }); c.closePath(); c.fill();
        c.strokeStyle = '#3a2f28'; c.lineWidth = 2; c.stroke();
        c.fillStyle = 'rgba(60,45,35,0.45)'; for (const cr of r.craters) { c.beginPath(); c.arc(cr[0] * r.r, cr[1] * r.r, cr[2] * r.r, 0, TAU); c.fill(); }
        c.restore();
      }
      // shots
      c.lineCap = 'round';
      for (const b of s.shots) {
        c.strokeStyle = b.p.color.main; c.lineWidth = 6; c.globalAlpha = 0.5; c.beginPath(); c.moveTo(b.x, b.y); c.lineTo(b.x - b.vx * 0.03, b.y - b.vy * 0.03); c.stroke();
        c.globalAlpha = 1; c.fillStyle = '#fff'; c.beginPath(); c.arc(b.x, b.y, 3.5, 0, TAU); c.fill();
      }
      // ships
      for (const p of g.players) {
        if (p.dead > 0) continue;
        if (p.inv > 0 && Math.sin(g.t * 30) > 0.4) continue;
        c.save(); c.translate(p.x, p.y); c.rotate(p.ang);
        if (p.thrust > 0.1) { const fl = 14 + Math.random() * 14 * p.thrust; c.fillStyle = '#ff9f1c'; c.beginPath(); c.moveTo(-16, -7); c.lineTo(-16 - fl, 0); c.lineTo(-16, 7); c.fill(); c.fillStyle = '#fff3b0'; c.beginPath(); c.moveTo(-16, -3); c.lineTo(-16 - fl * 0.5, 0); c.lineTo(-16, 3); c.fill(); }
        c.fillStyle = lin(c, 0, -20, 0, 20, [p.color.light, p.color.main, p.color.dark]);
        c.beginPath(); c.moveTo(28, 0); c.lineTo(-14, -22); c.lineTo(-8, 0); c.lineTo(-14, 22); c.closePath(); c.fill();
        c.strokeStyle = '#fff'; c.lineWidth = 2; c.stroke();
        c.restore();
        g.blob(c, p, p.x - Math.cos(p.ang) * 2, p.y - Math.sin(p.ang) * 2, 11, { look: { x: Math.cos(p.ang), y: Math.sin(p.ang) }, shadow: false, feet: false, mood: p.inv > 1 ? 'wow' : 'happy', crown: p.score > 0 && g.players.every((q) => q.score <= p.score) });
        if (p.inv > 0) { c.strokeStyle = `rgba(180,240,255,${p.inv * 0.4})`; c.lineWidth = 3; c.beginPath(); c.arc(p.x, p.y, 32, 0, TAU); c.stroke(); }
      }
    },
  });
  function addRock(s, size, players) {
    let x, y, tries = 0;
    do {
      if (Math.random() < 0.5) { x = Math.random() < 0.5 ? -40 : W + 40; y = U.rand(120, H); } else { x = U.rand(0, W); y = Math.random() < 0.5 ? 70 : H + 30; }
      tries++;
    } while (players && players.some((p) => U.dist(p.x, p.y, x, y) < 200) && tries < 10);
    if (!players) { x = U.rand(100, W - 100); y = U.rand(130, H - 40); if (Math.abs(x - W / 2) < 220 && Math.abs(y - H / 2 - 30) < 200) x += x < W / 2 ? -260 : 260; }
    const a = U.rand(0, TAU), v = U.rand(40, 90);
    s.rocks.push(mkRock(x, y, Math.cos(a) * v, Math.sin(a) * v, size));
  }
  function mkRock(x, y, vx, vy, size) {
    const n = 11, shape = []; for (let i = 0; i < n; i++) shape.push(U.rand(0.78, 1.1));
    const craters = []; for (let i = 0; i < size + 1; i++) craters.push([U.rand(-0.45, 0.45), U.rand(-0.45, 0.45), U.rand(0.1, 0.22)]);
    return { x, y, vx, vy, size, r: AR[size], rot: U.rand(0, TAU), vr: U.rand(-1.5, 1.5), shape, craters };
  }
  function breakRock(g, s, j, ix, iy) {
    const r = s.rocks[j]; s.rocks.splice(j, 1);
    g.fx.burst(r.x, r.y, ['#c9b8a6', '#8a7563', '#ffd166'], 8 + r.size * 6, { speed: 180 + r.size * 60, life: 0.6, gravity: 0, shape: 'square', size: 3 + r.size * 1.5 });
    g.sfx(r.size === 3 ? 'boom' : 'pop'); g.shake(2 + r.size * 2);
    if (r.size > 1) for (let k = 0; k < 2; k++) {
      const a = Math.atan2(iy, ix) + (k ? 1 : -1) * U.rand(0.6, 1.3), v = U.rand(70, 140) + (3 - r.size) * 30;
      s.rocks.push(mkRock(r.x, r.y, r.vx * 0.5 + Math.cos(a) * v, r.vy * 0.5 + Math.sin(a) * v, r.size - 1));
    }
  }
  function safeSpot(s) {
    let best = { x: W / 2, y: H / 2 }, bd = -1;
    for (let i = 0; i < 12; i++) {
      const x = U.rand(120, W - 120), y = U.rand(170, H - 70);
      let d = 1e9; for (const r of s.rocks) d = Math.min(d, U.dist(x, y, r.x, r.y) - r.r);
      if (d > bd) { bd = d; best = { x, y }; }
    }
    return best;
  }
  function spaceCanvas() {
    const [cv, c] = mkCanvas(W, H);
    c.fillStyle = lin(c, 0, 0, W, H, ['#03021a', '#0b0533', '#050212']); c.fillRect(0, 0, W, H);
    for (const [x, y, r, col] of [[260, 260, 320, 'rgba(160,40,200,0.28)'], [980, 520, 380, 'rgba(30,120,220,0.25)'], [700, 180, 220, 'rgba(255,80,140,0.18)'], [200, 620, 240, 'rgba(40,200,180,0.14)']]) {
      const gr = c.createRadialGradient(x, y, 10, x, y, r); gr.addColorStop(0, col); gr.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = gr; c.fillRect(0, 0, W, H);
    }
    for (let i = 0; i < 160; i++) { c.fillStyle = `rgba(255,255,255,${U.rand(0.1, 0.5)})`; c.fillRect(U.rand(0, W), U.rand(0, H), 1, 1); }
    // a ringed planet
    const px = 1080, py = 190;
    c.fillStyle = lin(c, px - 60, py - 60, px + 60, py + 60, ['#ffb86b', '#d9534f', '#5a1f4a']); c.beginPath(); c.arc(px, py, 56, 0, TAU); c.fill();
    c.strokeStyle = 'rgba(255,220,180,0.6)'; c.lineWidth = 6; c.beginPath(); c.ellipse(px, py, 100, 22, -0.35, 0, TAU); c.stroke();
    return cv;
  }

  // ===================================================================== BOWLING BLAST
  const BM = 4, PKNOCK = 95, PT = 0.85, BL = 600, BLH = 70, BBR = 11, BPR = 5, BFAR = 175, BNEAR = 640;
  MM.register({
    id: 'bowling-blast', name: 'Bowling Blast', emoji: '🎳', hue: 280,
    tag: 'Strike! Strike! Strike!',
    desc: 'Everyone gets their own lane at the neon bowling alley. Aim with left/right, then press action when the power meter is high. Three rolls each, fresh pins every roll!',
    controls: 'Left/right = aim · Action = ROLL (watch the power meter!)',
    goal: 'Knock down the most pins in 3 rolls!',
    duration: 45, rankBy: 'score',
    init(g) {
      const s = g.state; s.endT = 0;
      const n = g.players.length; s.lw = Math.min(270, 1180 / n);
      g.players.forEach((p, k) => Object.assign(p, { cx: W / 2 + (k - (n - 1) / 2) * s.lw, roll: 0, phase: 'aim', aim: U.rand(-0.04, 0.04), pt: U.rand(0, 3), phT: 0, ball: null, pins: rack(), rolls: [], botT: 0, botPow: 0.8, botAim: 0, botArmed: false, flashT: 0, msg: '' }));
    },
    update(g, dt) {
      const s = g.state;
      for (const p of g.players) {
        p.phT += dt; p.flashT = Math.max(0, p.flashT - dt);
        if (p.phase === 'aim') {
          p.pt += dt;
          p.aim = U.clamp(p.aim + p.in.x * 0.11 * dt, -0.11, 0.11);
          const pow = power(p);
          if (p.in.ap || p.phT > 7) {
            const v = 330 + pow * 520;
            p.ball = { x: 0, y: 18, vx: Math.sin(p.aim) * v, vy: Math.cos(p.aim) * v, spin: 0, gutter: false, pow };
            p.phase = 'roll'; p.phT = 0; g.sfx('whoosh');
          }
        } else if (p.phase === 'roll') {
          const b = p.ball;
          b.x += b.vx * dt; b.y += b.vy * dt; b.spin += b.vy * dt * 0.08;
          if (!b.gutter && Math.abs(b.x) > BLH - 2) { b.gutter = true; b.vx = 0; b.x = Math.sign(b.x) * (BLH + 8); if (!p.bot || true) g.fx.text(laneX(s, p, b.x, b.y), laneY(b.y) - 20, 'GUTTER!', '#b8b8ff', 22); g.sfx('bad'); }
          // ball vs pins, pins vs pins
          const all = p.pins;
          if (!b.gutter && b.y < BL + 20) for (const q of all) {
            if (q.gone) continue;
            const dx = q.x - b.x, dy = q.y - b.y, d = Math.hypot(dx, dy);
            if (d < BBR + BPR && d > 0) {
              const nx = dx / d, ny = dy / d, rel = (b.vx - q.vx) * nx + (b.vy - q.vy) * ny;
              if (rel > 0) { const j = rel * 2 * BM / (BM + 1) * 0.8; q.vx += nx * j + U.rand(-1, 1) * j * 0.12; q.vy += ny * j; b.vx -= nx * j / BM; b.vy -= ny * j / BM; q.spinV = U.rand(-12, 12); if (!q.down) pinFall(g, s, p, q); }
              q.x = b.x + nx * (BBR + BPR); q.y = b.y + ny * (BBR + BPR);
            }
          }
          for (let a = 0; a < all.length; a++) for (let c2 = a + 1; c2 < all.length; c2++) {
            const q1 = all[a], q2 = all[c2]; if (q1.gone || q2.gone) continue;
            const dx = q2.x - q1.x, dy = q2.y - q1.y, d = Math.hypot(dx, dy);
            if (d < BPR * 2 && d > 0) {
              const nx = dx / d, ny = dy / d, rel = (q1.vx - q2.vx) * nx + (q1.vy - q2.vy) * ny;
              if (rel > 0) { q1.vx -= nx * rel * PT; q1.vy -= ny * rel * PT; q2.vx += nx * rel * PT; q2.vy += ny * rel * PT; if (rel > PKNOCK) { if (!q1.down) pinFall(g, s, p, q1); if (!q2.down) pinFall(g, s, p, q2); } }
              const ov = (BPR * 2 - d) / 2; q1.x -= nx * ov; q1.y -= ny * ov; q2.x += nx * ov; q2.y += ny * ov;
            }
          }
          for (const q of all) {
            if (q.gone) continue;
            q.x += q.vx * dt; q.y += q.vy * dt; const fr = Math.exp(-1.3 * dt); q.vx *= fr; q.vy *= fr; q.rot += (q.spinV || 0) * dt; if (q.spinV) q.spinV *= fr;
            if (Math.abs(q.x) > BLH + 6 || q.y > BL + 40 || q.y < 300) { q.gone = true; if (!q.down) pinFall(g, s, p, q); }
          }
          const moving = all.some((q) => !q.gone && Math.hypot(q.vx, q.vy) > 8);
          if ((b.y > BL + 60 && !moving && p.phT > 1.2) || p.phT > 4.5) {
            const n = all.filter((q) => q.down).length;
            p.rolls.push(n); g.addScore(p, n, { x: p.cx, y: 300 });
            p.msg = n === 10 ? 'STRIKE!' : n >= 8 ? 'GREAT!' : n === 0 ? 'OOPS!' : n + ' PINS';
            p.flashT = 1.2;
            if (n === 10) { g.fx.confetti(p.cx, 260, 70); g.sfx('fanfare'); g.shake(8); g.flash(p.color.light, 0.25); } else g.sfx(n >= 7 ? 'good' : 'ding');
            p.phase = 'show'; p.phT = 0;
          }
        } else if (p.phase === 'show') {
          if (p.phT > 1.8) {
            p.roll++;
            if (p.roll >= 3) p.phase = 'done';
            else { p.phase = 'aim'; p.phT = 0; p.pins = rack(); p.ball = null; p.botArmed = false; g.sfx('select'); }
          }
        }
      }
      if (g.players.every((p) => p.phase === 'done')) { s.endT += dt; if (s.endT > 1.2) g.finish(); }
    },
    bot(g, p, dt) {
      if (p.phase !== 'aim') return { x: 0, y: 0 };
      if (!p.botArmed) {
        p.botArmed = true;
        const side = Math.random() < 0.5 ? 1 : -1;
        p.botAim = side * 0.011 + U.rand(-1, 1) * ((1 - g.botSkill) * 0.08 + 0.006);
        p.botPow = U.clamp(U.lerp(0.65, 0.92, g.botSkill) + U.rand(-0.1, 0.1), 0.3, 1);
        p.botT = 1.1 + g.reaction() * 2;
      }
      const err = p.botAim - p.aim;
      const x = Math.abs(err) < 0.002 ? 0 : U.clamp(err * 60, -1, 1);
      p.botT -= dt;
      const pow = power(p), rising = Math.sin(p.pt * 3.1) > 0;
      const a = p.botT <= 0 && Math.abs(err) < 0.006 && Math.abs(pow - p.botPow) < 0.05 + (1 - g.botSkill) * 0.06 && rising;
      return { x, y: 0, a };
    },
    hudText(g, p) { return p.rolls.length ? p.rolls.join(' · ') + '  = ' + p.score : 'Roll 1 of 3'; },
    draw(g, c) {
      const s = g.state;
      c.fillStyle = lin(c, 0, 0, 0, H, ['#12051f', '#24093d', '#0c0416']); c.fillRect(0, 0, W, H);
      // disco beams
      for (let i = 0; i < 4; i++) {
        const a = Math.sin(g.t * 0.8 + i * 1.7) * 0.6, x0 = 160 + i * 320;
        c.fillStyle = `hsla(${(i * 90 + g.t * 40) % 360},90%,60%,0.08)`;
        c.beginPath(); c.moveTo(x0, 90); c.lineTo(x0 + Math.sin(a) * 900 - 120, H); c.lineTo(x0 + Math.sin(a) * 900 + 120, H); c.fill();
      }
      for (const p of g.players) drawLane(g, c, s, p);
      g.vignette(c, 0.35);
    },
  });
  function rack() {
    const pins = [];
    for (let r = 0; r < 4; r++) for (let k = 0; k <= r; k++) pins.push({ x: (k - r / 2) * 21, y: 500 + r * 18, vx: 0, vy: 0, down: false, gone: false, rot: 0, spinV: 0 });
    return pins;
  }
  function power(p) { return 0.5 - 0.5 * Math.cos(p.pt * 3.1); }
  function pinFall(g, s, p, q) {
    q.down = true; q.rot = Math.atan2(q.vy, q.vx);
    if (Math.random() < 0.5) g.sfx('hit');
    g.fx.burst(laneX(s, p, q.x, q.y), laneY(q.y) - 10, ['#ffffff', '#ff4d6d'], 3, { speed: 150, life: 0.4, gravity: 300, shape: 'square', size: 4 });
  }
  function bt(y) { return U.clamp(y / BL, -0.1, 1.15); }
  function laneY(y) { const t = bt(y); return BNEAR - (BNEAR - BFAR) * t * (1.3 - 0.3 * t); }
  function laneS(y) { return 1 - 0.5 * bt(y); }
  function laneX(s, p, x, y) { return p.cx + x * (s.lw * 0.36 / BLH) * laneS(y); }
  function drawLane(g, c, s, p) {
    const hw = s.lw * 0.36, gw = s.lw * 0.07;
    const quad = (w0, w1, y0, y1) => { c.beginPath(); c.moveTo(p.cx - w0 * laneS(y0), laneY(y0)); c.lineTo(p.cx + w0 * laneS(y0), laneY(y0)); c.lineTo(p.cx + w1 * laneS(y1), laneY(y1)); c.lineTo(p.cx - w1 * laneS(y1), laneY(y1)); c.closePath(); };
    // gutters + lane
    quad(hw + gw, hw + gw, -20, BL + 40); c.fillStyle = '#1c1c28'; c.fill();
    quad(hw, hw, -20, BL + 40); c.fillStyle = lin(c, 0, BFAR, 0, BNEAR, ['#b0703a', '#e6b47a', '#f2cf9a']); c.fill();
    c.strokeStyle = 'rgba(120,70,30,0.25)'; c.lineWidth = 1; c.beginPath();
    for (let k = -6; k <= 6; k++) { const x = k / 6 * BLH; c.moveTo(laneX(s, p, x, -20), laneY(-20)); c.lineTo(laneX(s, p, x, BL + 40), laneY(BL + 40)); }
    c.stroke();
    // lane arrows + dots
    for (let k = -2; k <= 2; k++) { const x = k * 16, y = 170 - Math.abs(k) * 12; const sx = laneX(s, p, x, y), sy = laneY(y), sc = laneS(y); c.fillStyle = '#6b3a1a'; c.beginPath(); c.moveTo(sx, sy - 10 * sc); c.lineTo(sx - 4 * sc, sy + 4 * sc); c.lineTo(sx + 4 * sc, sy + 4 * sc); c.fill(); }
    // shine
    quad(hw * 0.25, hw * 0.25, -20, BL); c.fillStyle = 'rgba(255,255,255,0.08)'; c.fill();
    // pit + back wall
    quad(hw + gw, hw + gw, BL + 40, BL + 80); c.fillStyle = '#05030a'; c.fill();
    c.fillStyle = p.color.dark; c.fillRect(p.cx - (hw + gw) * laneS(BL + 80), 96, (hw + gw) * 2 * laneS(BL + 80), laneY(BL + 80) - 96);
    c.fillStyle = 'rgba(0,0,0,0.35)'; c.fillRect(p.cx - (hw + gw) * laneS(BL + 80), 96, (hw + gw) * 2 * laneS(BL + 80), laneY(BL + 80) - 96);
    // scoreboard frames
    const fw = Math.min(46, s.lw * 0.2);
    for (let r = 0; r < 3; r++) {
      const x = p.cx + (r - 1) * (fw + 6) - fw / 2, y = 102;
      c.fillStyle = r === p.roll && p.phase !== 'done' ? p.color.main : 'rgba(255,255,255,0.12)'; U.roundRect(c, x, y, fw, 30, 6); c.fill();
      if (p.rolls[r] !== undefined) g.text(c, p.rolls[r] === 10 ? 'X' : String(p.rolls[r]), x + fw / 2, y + 16, { size: 18, color: '#fff' });
    }
    // foul line
    c.fillStyle = '#ff2e88'; c.fillRect(laneX(s, p, -BLH - 8, 0), laneY(0) - 2, (hw + gw) * 2 * laneS(0), 4);
    // aim line
    if (p.phase === 'aim') {
      c.strokeStyle = p.color.light; c.lineWidth = 3; c.setLineDash([8, 10]); c.lineDashOffset = -g.t * 30; c.beginPath();
      c.moveTo(laneX(s, p, 0, 18), laneY(18));
      const yEnd = 470; c.lineTo(laneX(s, p, Math.tan(p.aim) * (yEnd - 18), yEnd), laneY(yEnd)); c.stroke(); c.setLineDash([]);
    }
    // pins + ball (far to near)
    const items = p.pins.filter((q) => !q.gone).map((q) => ({ q, y: q.y }));
    if (p.ball && p.ball.y < BL + 80) items.push({ ball: p.ball, y: p.ball.y });
    items.sort((a, b) => b.y - a.y);
    for (const it of items) {
      if (it.ball) {
        const b = it.ball, sx = laneX(s, p, b.x, b.y), sy = laneY(b.y), r = BBR * (hw / BLH) * laneS(b.y) * 1.3;
        c.fillStyle = 'rgba(0,0,0,0.3)'; c.beginPath(); c.ellipse(sx, sy + r * 0.7, r, r * 0.35, 0, 0, TAU); c.fill();
        const gr = c.createRadialGradient(sx - r * 0.35, sy - r * 0.4, r * 0.1, sx, sy, r); gr.addColorStop(0, p.color.light); gr.addColorStop(0.5, p.color.main); gr.addColorStop(1, p.color.dark);
        c.fillStyle = gr; c.beginPath(); c.arc(sx, sy - r * 0.2, r, 0, TAU); c.fill();
        const hy = Math.sin(b.spin) * r * 0.5;
        if (Math.cos(b.spin) > 0) { c.fillStyle = '#1a1a2e'; for (const [ox, oy] of [[-0.25, 0], [0.25, 0], [0, 0.3]]) { c.beginPath(); c.arc(sx + ox * r, sy - r * 0.2 + hy + oy * r, r * 0.1, 0, TAU); c.fill(); } }
      } else drawPin(c, laneX(s, p, it.q.x, it.q.y), laneY(it.q.y), laneS(it.q.y) * (hw / BLH) * 1.25, it.q);
    }
    // bowler
    const by = 680, bob = p.phase === 'roll' && p.phT < 0.4 ? -Math.sin(p.phT / 0.4 * Math.PI) * 14 : 0;
    g.blob(c, p, p.cx + (p.ball && p.phase === 'roll' ? 0 : -6), by + bob, 24, { look: { x: 0, y: -1 }, mood: p.flashT > 0 && p.rolls[p.rolls.length - 1] >= 8 ? 'grin' : p.flashT > 0 && p.rolls[p.rolls.length - 1] < 3 ? 'sad' : p.phase === 'roll' ? 'wow' : 'happy', crown: g.players.every((q) => q.score <= p.score) && p.score > 0 });
    // power meter
    if (p.phase === 'aim') {
      const mx = p.cx + hw * 0.8 + 14, mh = 120, my = 620 - mh, pow = power(p);
      c.fillStyle = 'rgba(10,5,30,0.8)'; U.roundRect(c, mx - 9, my - 4, 18, mh + 8, 8); c.fill();
      c.fillStyle = lin(c, 0, my + mh, 0, my, ['#4ee07a', '#ffcf33', '#ff4d6d']); c.fillRect(mx - 5, my + mh * (1 - pow), 10, mh * pow);
      c.strokeStyle = '#fff'; c.lineWidth = 2; c.strokeRect(mx - 5, my, 10, mh);
      g.text(c, 'POWER', mx, my - 14, { size: 12, color: '#fff' });
    }
    if (p.flashT > 0) { const k = U.easeOutBack(Math.min(1, (1.2 - p.flashT) * 4)); g.text(c, p.msg, p.cx, 330, { size: Math.min(40, s.lw * 0.17) * k, color: p.msg === 'STRIKE!' ? '#ffe27a' : p.color.light }); }
    if (p.phase === 'done') g.text(c, p.score + ' pins', p.cx, 400, { size: Math.min(34, s.lw * 0.15), color: p.color.light });
  }
  function drawPin(c, x, y, sc, q) {
    c.save(); c.translate(x, y);
    if (q.down) { c.rotate(q.rot); c.scale(sc, sc); c.fillStyle = 'rgba(0,0,0,0.25)'; c.beginPath(); c.ellipse(2, 3, 13, 5, 0, 0, TAU); c.fill(); c.fillStyle = '#f4f4f8'; c.beginPath(); c.ellipse(0, 0, 12, 5, 0, 0, TAU); c.fill(); c.fillStyle = '#e63946'; c.fillRect(3, -4.5, 3, 9); c.restore(); return; }
    c.scale(sc, sc);
    c.fillStyle = 'rgba(0,0,0,0.25)'; c.beginPath(); c.ellipse(0, 1, 7, 2.5, 0, 0, TAU); c.fill();
    c.fillStyle = '#f7f7fb'; c.strokeStyle = '#9aa0b5'; c.lineWidth = 1;
    c.beginPath(); c.moveTo(-4, 0); c.quadraticCurveTo(-8, -10, -4, -16); c.quadraticCurveTo(-2, -20, -3, -24); c.arc(0, -25, 3.4, Math.PI, 0); c.quadraticCurveTo(2, -20, 4, -16); c.quadraticCurveTo(8, -10, 4, 0); c.closePath(); c.fill(); c.stroke();
    c.fillStyle = '#e63946'; c.fillRect(-2.8, -20, 5.6, 1.6); c.fillRect(-2.8, -17.5, 5.6, 1.6);
    c.restore();
  }

  // ===================================================================== DODGEBALL
  const DR = 24, BR = 12, BSPD = 580;
  MM.register({
    id: 'dodgeball', name: 'Dodgeball', emoji: '🔴', hue: 0,
    tag: 'Dodge, duck, dip, dive!',
    desc: 'Grab a ball by walking over it and press action to throw it at the nearest player. Three hits and you are out! Press action just as a ball reaches you to CATCH it.',
    controls: 'Move · Action = THROW (holding a ball) / CATCH (empty hands)',
    goal: 'Last player standing wins!',
    duration: 45, rankBy: 'survival',
    init(g) {
      const s = g.state; s.balls = []; s.A = { x: 70, y: 150, w: W - 140, h: H - 190 }; s.bgc = gymCanvas(s.A);
      s.crowd = []; for (let i = 0; i < 46; i++) s.crowd.push({ x: 30 + i * 27, row: i % 2, c: MM.COLORS[i % 4].main, ph: U.rand(0, TAU) });
      for (let i = 0; i < 5; i++) s.balls.push({ x: W / 2, y: s.A.y + 50 + i * (s.A.h - 100) / 4, vx: 0, vy: 0, z: 0, vz: 0, state: 'free', owner: null, bounces: 0, trail: [] });
      g.spawnRing(W / 2, H / 2 + 40, 250, Math.PI).forEach((pt, k) => Object.assign(g.players[k], { x: pt.x, y: pt.y, vx: 0, vy: 0, hold: null, catchT: 0, catchCd: 0, stun: 0, walk: 0, fx: 1, fy: 0, botT: U.rand(0.8, 2), dodge: 0, dodgeDir: 1, squish: 0, inv: 1.2, hp: 3 }));
    },
    update(g, dt) {
      const s = g.state, A = s.A;
      for (const p of g.players) {
        if (p.out) continue;
        p.stun -= dt; p.catchT -= dt; p.catchCd -= dt; p.inv -= dt; p.squish = Math.max(0, p.squish - dt * 2);
        const k = p.in, acc = p.stun > 0 ? 0 : 2300 * (p.hold ? 0.85 : 1);
        p.vx += k.x * acc * dt; p.vy += k.y * acc * dt;
        const dr = Math.exp(-6 * dt); p.vx *= dr; p.vy *= dr;
        p.x = U.clamp(p.x + p.vx * dt, A.x + DR, A.x + A.w - DR); p.y = U.clamp(p.y + p.vy * dt, A.y + DR, A.y + A.h - DR);
        if (Math.hypot(k.x, k.y) > 0.3) { const n = U.norm(k.x, k.y); p.fx = n.x; p.fy = n.y; }
        p.walk += Math.hypot(p.vx, p.vy) * dt * 0.05;
        if (k.ap && p.stun <= 0) {
          if (p.hold) throwBall(g, s, p);
          else if (p.catchCd <= 0) { p.catchT = 0.28; p.catchCd = 0.75; }
        }
        if (!p.hold) for (const b of s.balls) if (b.state === 'free' && b.z < 12 && U.dist(p.x, p.y, b.x, b.y) < DR + BR) { b.state = 'held'; b.owner = p; p.hold = b; g.sfx('pop'); break; }
      }
      MM.bumpPlayers(g, DR, 0.4);
      for (const b of s.balls) {
        if (b.state === 'held') { const p = b.owner; if (p.out) { b.state = 'free'; b.owner = null; continue; } b.x = p.x + p.fx * 26; b.y = p.y + p.fy * 14 + 4; b.z = 14; continue; }
        b.x += b.vx * dt; b.y += b.vy * dt;
        b.vz -= 900 * dt; b.z += b.vz * dt; if (b.z < 0) { b.z = 0; b.vz = Math.abs(b.vz) > 90 ? -b.vz * 0.45 : 0; }
        const fr = Math.exp((b.state === 'live' ? -0.3 : -1.6) * dt); b.vx *= fr; b.vy *= fr;
        if (b.x < A.x + BR || b.x > A.x + A.w - BR) { b.vx *= -0.8; b.x = U.clamp(b.x, A.x + BR, A.x + A.w - BR); b.bounces++; }
        if (b.y < A.y + BR || b.y > A.y + A.h - BR) { b.vy *= -0.8; b.y = U.clamp(b.y, A.y + BR, A.y + A.h - BR); b.bounces++; }
        if (b.state === 'live') {
          b.trail.push([b.x, b.y - b.z]); if (b.trail.length > 8) b.trail.shift();
          if (Math.hypot(b.vx, b.vy) < 260 || b.bounces > 1) { b.state = 'free'; b.thrower = null; }
          else for (const p of g.players) {
            if (p.out || p === b.thrower || U.dist(p.x, p.y, b.x, b.y) > DR + BR) continue;
            if (p.catchT > 0 && !p.hold) {
              b.state = 'held'; b.owner = p; p.hold = b; p.catchT = 0; p.inv = 0.6;
              if (b.thrower && !b.thrower.out) { b.thrower.stun = 0.9; }
              g.fx.text(p.x, p.y - 50, 'CATCH!', '#7cffb2', 34); g.fx.ring(p.x, p.y, '#7cffb2', 70); g.sfx('good'); g.shake(4);
            } else if (p.inv <= 0) {
              p.hp--; if (b.thrower) g.addScore(b.thrower, 1, {});
              if (p.hp <= 0) { g.eliminate(p); g.fx.text(p.x, p.y - 70, 'BONK!', '#ffb703', 30); }
              else {
                p.inv = 1.6; p.stun = 0.35; p.squish = 0.5; p.vx += b.vx * 0.5; p.vy += b.vy * 0.5;
                g.fx.burst(p.x, p.y, ['#fff', '#ff4d6d', p.color.light], 18, { speed: 300, life: 0.5, shape: 'star', gravity: 200 });
                g.fx.text(p.x, p.y - 50, 'OUCH!', '#ffb703', 30); g.sfx('hit'); g.shake(7);
              }
              b.vx *= -0.3; b.vy *= -0.3; b.vz = 260; b.state = 'free'; b.thrower = null;
              if (p.hold) { p.hold.state = 'free'; p.hold.owner = null; p.hold.vz = 200; p.hold = null; }
            } else { b.vx *= -0.4; b.vy *= -0.4; b.state = 'free'; b.thrower = null; }
            break;
          }
        } else if (b.trail.length) b.trail.shift();
      }
      // top up balls if they're scarce
      if (s.balls.filter((b) => b.state === 'free').length + s.balls.filter((b) => b.state === 'held').length < 3 && s.balls.length < 8) {
        const side = Math.random() < 0.5;
        s.balls.push({ x: side ? A.x + 20 : A.x + A.w - 20, y: U.rand(A.y + 60, A.y + A.h - 60), vx: (side ? 1 : -1) * 260, vy: 0, z: 0, vz: 0, state: 'free', owner: null, bounces: 0, trail: [] });
      }
      for (const p of g.players) if (!p.out) p.score = Math.floor(p.score);
    },
    bot(g, p, dt) {
      const s = g.state;
      if (p.out) return { x: 0, y: 0 };
      // incoming ball?
      let inc = null;
      for (const b of s.balls) {
        if (b.state !== 'live' || b.thrower === p) continue;
        const rx = p.x - b.x, ry = p.y - b.y, sp2 = b.vx * b.vx + b.vy * b.vy, tt = (rx * b.vx + ry * b.vy) / sp2;
        if (tt < 0 || tt > 0.9) continue;
        const cx = b.x + b.vx * tt - p.x, cy = b.y + b.vy * tt - p.y;
        if (Math.hypot(cx, cy) < DR + BR + 22) { inc = { b, tt, cx, cy }; break; }
      }
      if (inc && !p.noticed) { p.noticed = inc.b; p.react = g.reaction() * 0.7; p.plan = !p.hold && Math.random() < 0.1 + g.botSkill * 0.3 ? 'catch' : 'dodge'; p.catchAt = U.rand(0.04, 0.12) + (1 - g.botSkill) * U.rand(-0.1, 0.25); }
      if (!inc) p.noticed = null;
      if (inc) {
        p.react -= dt;
        if (p.react <= 0) {
          if (p.plan === 'catch') return { x: 0, y: 0, a: inc.tt < p.catchAt };
          const n = U.norm(-inc.b.vy, inc.b.vx); const sg = (n.x * -inc.cx + n.y * -inc.cy) >= 0 ? 1 : -1;
          return { x: n.x * sg, y: n.y * sg };
        }
      }
      const others = g.players.filter((q) => q !== p && !q.out);
      if (!p.hold) {
        let best = null, bd = 1e9;
        for (const b of s.balls) { if (b.state !== 'free') continue; const d = U.dist(p.x, p.y, b.x, b.y); let rival = 1e9; for (const q of others) if (!q.hold) rival = Math.min(rival, U.dist(q.x, q.y, b.x, b.y)); const v = d - (rival < d ? -80 : 0); if (v < bd) { bd = v; best = b; } }
        if (best) return g.steer(p, best.x, best.y, 0.5);
        // nothing to grab: keep away from armed players
        const armed = others.filter((q) => q.hold);
        if (armed.length) { const q = armed[0]; return g.steer(p, p.x + (p.x - q.x), p.y + (p.y - q.y), 1); }
        return { x: 0, y: 0 };
      }
      // armed: line up a throw
      p.botT -= dt;
      const tgt = others.sort((a, b) => U.dist(p.x, p.y, a.x, a.y) - U.dist(p.x, p.y, b.x, b.y))[0];
      if (!tgt) return { x: 0, y: 0 };
      const d = U.dist(p.x, p.y, tgt.x, tgt.y);
      const want = d > 420 ? g.steer(p, tgt.x, tgt.y, 0.6) : d < 220 ? g.steer(p, p.x - (tgt.x - p.x), p.y - (tgt.y - p.y), 0.6) : { x: Math.sin(g.t * 2 + p.i) * 0.6, y: Math.cos(g.t * 1.7 + p.i) * 0.6 };
      if (p.botT <= 0 && d < 470) { p.botT = U.rand(1.0, 2.2) - g.botSkill * 0.4; return { x: (tgt.x - p.x) / d, y: (tgt.y - p.y) / d, a: true }; }
      return want;
    },
    hudText(g, p) { return p.out ? 'OUT · ' + p.score + ' hits' : '♥'.repeat(p.hp) + '  ' + p.score + (p.score === 1 ? ' hit' : ' hits'); },
    draw(g, c) {
      const s = g.state;
      c.drawImage(s.bgc, 0, 0);
      for (const m of s.crowd) { const y = 108 + m.row * 16 - Math.abs(Math.sin(g.t * 6 + m.ph)) * 6; c.fillStyle = m.c; c.beginPath(); c.arc(m.x + m.row * 13, y, 8, 0, TAU); c.fill(); }
      // ball shadows, then players + balls sorted by y
      for (const b of s.balls) { c.fillStyle = 'rgba(0,0,0,0.25)'; c.beginPath(); c.ellipse(b.x, b.y + BR * 0.6, BR * (1 - Math.min(0.5, b.z / 200)), BR * 0.35, 0, 0, TAU); c.fill(); }
      const items = g.players.filter((p) => !p.out).map((p) => ({ p, y: p.y })).concat(s.balls.map((b) => ({ b, y: b.y + 1 })));
      items.sort((a, b) => a.y - b.y);
      for (const it of items) {
        if (it.b) {
          const b = it.b;
          if (b.trail.length > 1 && b.thrower) { c.strokeStyle = b.thrower.color.light; c.lineCap = 'round'; for (let i = 1; i < b.trail.length; i++) { c.globalAlpha = i / b.trail.length * 0.6; c.lineWidth = BR * 1.6 * i / b.trail.length; c.beginPath(); c.moveTo(b.trail[i - 1][0], b.trail[i - 1][1]); c.lineTo(b.trail[i][0], b.trail[i][1]); c.stroke(); } c.globalAlpha = 1; }
          const y = b.y - b.z;
          const gr = c.createRadialGradient(b.x - 4, y - 4, 1, b.x, y, BR); gr.addColorStop(0, '#ff9aa8'); gr.addColorStop(0.5, '#e63946'); gr.addColorStop(1, '#8a1020');
          c.fillStyle = gr; c.beginPath(); c.arc(b.x, y, BR, 0, TAU); c.fill();
          c.strokeStyle = 'rgba(255,255,255,0.35)'; c.lineWidth = 1.5; c.beginPath(); c.arc(b.x, y, BR * 0.6, -0.5, 1.2); c.stroke();
          if (b.state === 'live') { c.strokeStyle = '#fff'; c.lineWidth = 2; c.beginPath(); c.arc(b.x, y, BR + 3, 0, TAU); c.stroke(); }
        } else {
          const p = it.p;
          if (p.catchT > 0) { c.strokeStyle = `rgba(124,255,178,${p.catchT * 3})`; c.lineWidth = 5; c.beginPath(); c.arc(p.x, p.y, DR + 12, 0, TAU); c.stroke(); }
          if (p.inv > 0 && Math.sin(g.t * 30) > 0.5) c.globalAlpha = 0.5;
          g.blob(c, p, p.x, p.y, DR, { look: { x: p.fx, y: p.fy }, walk: p.walk, squash: p.squish, mood: p.stun > 0 ? 'dizzy' : p.catchT > 0 ? 'wow' : p.hold ? 'angry' : 'happy' });
          c.globalAlpha = 1;
          if (p.stun > 0) for (let i = 0; i < 3; i++) { const a = g.t * 6 + i * TAU / 3; g.text(c, '★', p.x + Math.cos(a) * 24, p.y - 36 + Math.sin(a) * 7, { size: 15, color: '#ffe27a', stroke: false }); }
        }
      }
      g.vignette(c, 0.3);
    },
  });
  function throwBall(g, s, p) {
    const b = p.hold;
    const others = g.players.filter((q) => q !== p && !q.out);
    let tgt = null, bv = 1e9;
    const aimed = Math.hypot(p.in.x, p.in.y) > 0.3;
    for (const q of others) {
      const d = U.dist(p.x, p.y, q.x, q.y), off = Math.abs(adiff(Math.atan2(q.y - p.y, q.x - p.x), Math.atan2(p.fy, p.fx)));
      const v = aimed ? (off < 0.9 ? d : d + 2000 + off * 100) : d;
      if (v < bv) { bv = v; tgt = q; }
    }
    let ang = Math.atan2(p.fy, p.fx);
    if (tgt) {
      const d = U.dist(p.x, p.y, tgt.x, tgt.y), lead = (p.bot ? g.botSkill * 0.6 : 0.5) * d / BSPD;
      ang = Math.atan2(tgt.y + tgt.vy * lead - p.y, tgt.x + tgt.vx * lead - p.x) + (p.bot ? U.rand(-1, 1) * ((1 - g.botSkill) * 0.3 + 0.08) : 0);
    }
    b.state = 'live'; b.owner = null; b.thrower = p; b.bounces = 0; b.trail = [];
    b.vx = Math.cos(ang) * BSPD; b.vy = Math.sin(ang) * BSPD; b.z = 16; b.vz = 60;
    b.x = p.x + Math.cos(ang) * (DR + BR + 2); b.y = p.y + Math.sin(ang) * (DR + BR + 2);
    p.hold = null; p.squish = 0.25; p.vx -= Math.cos(ang) * 80; p.vy -= Math.sin(ang) * 80;
    g.sfx('whoosh'); g.fx.burst(b.x, b.y, ['#ffffff', p.color.light], 6, { speed: 160, life: 0.3, gravity: 0, angle: ang, spread: 0.5 });
  }
  function gymCanvas(A) {
    const [cv, c] = mkCanvas(W, H);
    c.fillStyle = lin(c, 0, 0, 0, H, ['#2b1d3a', '#3d2a50', '#22182e']); c.fillRect(0, 0, W, H);
    // bleachers
    c.fillStyle = '#4a3560'; c.fillRect(0, 96, W, 46);
    for (let i = 0; i < 3; i++) { c.fillStyle = i % 2 ? '#5b4474' : '#523c6a'; c.fillRect(0, 100 + i * 14, W, 7); }
    // wooden floor
    c.fillStyle = '#c98f52'; c.fillRect(A.x, A.y, A.w, A.h);
    for (let y = A.y; y < A.y + A.h; y += 18) { c.fillStyle = (y / 18) % 2 < 1 ? 'rgba(120,70,20,0.10)' : 'rgba(255,230,180,0.08)'; c.fillRect(A.x, y, A.w, 18); for (let x = A.x + ((y * 7) % 160); x < A.x + A.w; x += 160) { c.fillStyle = 'rgba(90,50,15,0.25)'; c.fillRect(x, y, 2, 18); } }
    const sheen = c.createLinearGradient(A.x, A.y, A.x + A.w, A.y + A.h); sheen.addColorStop(0, 'rgba(255,255,255,0.15)'); sheen.addColorStop(0.5, 'rgba(255,255,255,0)'); sheen.addColorStop(1, 'rgba(255,255,255,0.1)');
    c.fillStyle = sheen; c.fillRect(A.x, A.y, A.w, A.h);
    // court paint
    c.strokeStyle = '#fff'; c.lineWidth = 5; c.strokeRect(A.x + 12, A.y + 12, A.w - 24, A.h - 24);
    c.beginPath(); c.moveTo(W / 2, A.y + 12); c.lineTo(W / 2, A.y + A.h - 12); c.stroke();
    c.strokeStyle = '#3fa7ff'; c.beginPath(); c.arc(W / 2, A.y + A.h / 2, 90, 0, TAU); c.stroke();
    c.fillStyle = 'rgba(63,167,255,0.25)'; c.beginPath(); c.arc(W / 2, A.y + A.h / 2, 90, 0, TAU); c.fill();
    c.strokeStyle = '#ff4d6d'; c.lineWidth = 4; for (const x of [A.x + 220, A.x + A.w - 220]) { c.beginPath(); c.moveTo(x, A.y + 12); c.lineTo(x, A.y + A.h - 12); c.stroke(); }
    // padded walls
    c.strokeStyle = '#1d4ed8'; c.lineWidth = 14; c.strokeRect(A.x - 7, A.y - 7, A.w + 14, A.h + 14);
    c.strokeStyle = 'rgba(255,255,255,0.25)'; c.lineWidth = 2; c.strokeRect(A.x - 12, A.y - 12, A.w + 24, A.h + 24);
    return cv;
  }
})();
