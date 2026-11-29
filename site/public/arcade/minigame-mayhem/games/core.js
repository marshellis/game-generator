/* Minigame Mayhem — core minigames (worked examples of the contract in games/README.md). */
'use strict';
(function () {
  const { U, W, H } = MM;
  const TAU = U.TAU;

  // shared: momentum movement + circle bumps between players
  function bumpPlayers(g, r, strength = 1) {
    const ps = g.players.filter((p) => !p.out && !p.falling);
    for (let a = 0; a < ps.length; a++) for (let b = a + 1; b < ps.length; b++) {
      const p = ps[a], q = ps[b];
      const dx = q.x - p.x, dy = q.y - p.y, d = Math.hypot(dx, dy);
      if (d > 0 && d < r * 2) {
        const nx = dx / d, ny = dy / d, overlap = r * 2 - d;
        p.x -= nx * overlap / 2; p.y -= ny * overlap / 2; q.x += nx * overlap / 2; q.y += ny * overlap / 2;
        const rel = (q.vx - p.vx) * nx + (q.vy - p.vy) * ny;
        if (rel < 0) {
          const j = -rel * (1.0 + 0.6 * strength);
          const pd = p.dashT > 0 ? 1.8 : 1, qd = q.dashT > 0 ? 1.8 : 1;
          p.vx -= nx * j * qd / pd * 0.6; p.vy -= ny * j * qd / pd * 0.6;
          q.vx += nx * j * pd / qd * 0.6; q.vy += ny * j * pd / qd * 0.6;
          if (Math.abs(rel) > 150) {
            g.fx.burst((p.x + q.x) / 2, (p.y + q.y) / 2, ['#fff', '#ffe27a'], 10, { speed: 260, life: 0.4, gravity: 0, shape: 'star' });
            g.sfx('hit'); g.shake(Math.min(12, Math.abs(rel) / 60));
            p.squish = 0.25; q.squish = 0.25;
            p.hitBy = q; q.hitBy = p;
          }
        }
      }
    }
  }
  MM.bumpPlayers = bumpPlayers;

  // ===================================================================== SUMO SMASH
  MM.register({
    id: 'sumo-smash', name: 'Sumo Smash', emoji: '🤼', hue: 20,
    tag: 'Push everyone off the ring!',
    desc: 'The ring is floating over lava and it keeps shrinking. Ram the others off the edge and be the last one standing.',
    controls: 'Move · Action = DASH (charge into people)',
    goal: 'Last one on the ring wins!',
    duration: 45, rankBy: 'survival',
    init(g) {
      const s = g.state;
      s.cx = W / 2; s.cy = H / 2 + 40; s.R = 290; s.embers = [];
      g.spawnRing(s.cx, s.cy, 140).forEach((pt, k) => { const p = g.players[k]; p.x = pt.x; p.y = pt.y; p.vx = 0; p.vy = 0; p.dashCd = 0; p.dashT = 0; p.squish = 0; p.fall = 0; p.walk = 0; });
    },
    update(g, dt) {
      const s = g.state;
      s.R = Math.max(130, 290 - Math.max(0, g.t - 5) * 5.5);
      for (const p of g.players) {
        if (p.out) continue;
        if (p.falling) { p.fall += dt; if (p.fall > 0.6) g.eliminate(p, { fx: false }); continue; }
        const k = p.in;
        const acc = 1100;
        p.vx += k.x * acc * dt; p.vy += k.y * acc * dt;
        p.dashCd -= dt; p.dashT -= dt;
        if (k.ap && p.dashCd <= 0) {
          const n = U.norm(k.x || p.vx, k.y || p.vy);
          p.vx += n.x * 620; p.vy += n.y * 620; p.dashCd = 1.3; p.dashT = 0.25;
          g.sfx('whoosh'); g.fx.burst(p.x, p.y, p.color.light, 12, { speed: 200, life: 0.35, gravity: 0, angle: Math.atan2(-n.y, -n.x), spread: 0.5 });
        }
        const drag = Math.exp(-3.6 * dt); p.vx *= drag; p.vy *= drag;
        p.x += p.vx * dt; p.y += p.vy * dt;
        p.walk += Math.hypot(p.vx, p.vy) * dt * 0.05;
        p.squish = Math.max(0, p.squish - dt * 1.5);
        if (U.dist(p.x, p.y, s.cx, s.cy) > s.R + 10) {
          p.falling = true; p.fall = 0; g.sfx('lose');
          g.fx.burst(p.x, p.y, ['#ff7b00', '#ffd000', '#ff3d00'], 40, { speed: 380, gravity: 300 });
          g.fx.text(p.x, p.y - 40, 'SPLASH!', '#ffb703', 34); g.shake(10);
        }
      }
      bumpPlayers(g, 34, 0);
      if (Math.random() < dt * 30) s.embers.push({ x: U.rand(0, W), y: H + 10, v: U.rand(40, 120), r: U.rand(2, 5), life: U.rand(2, 5) });
      for (let i = s.embers.length - 1; i >= 0; i--) { const e = s.embers[i]; e.y -= e.v * dt; e.life -= dt; if (e.life <= 0) s.embers.splice(i, 1); }
      // tiebreak: closer to center ranks higher if time runs out
      for (const p of g.players) if (!p.out) p.score = -U.dist(p.x, p.y, s.cx, s.cy);
    },
    bot(g, p) {
      const s = g.state;
      const others = g.players.filter((q) => q !== p && !q.out && !q.falling);
      // look ahead: where will momentum carry me?
      const look = U.lerp(0.15, 0.45, g.botSkill);
      const fx = p.x + p.vx * look, fy = p.y + p.vy * look;
      const dc = U.dist(fx, fy, s.cx, s.cy);
      if (dc > s.R * U.lerp(0.95, 0.7, g.botSkill)) return Object.assign(g.steer(p, s.cx, s.cy, 0.3), { a: false });
      let tgt = null, bd = 1e9;
      for (const q of others) { const d = U.dist(p.x, p.y, q.x, q.y) - U.dist(q.x, q.y, s.cx, s.cy) * 0.5; if (d < bd) { bd = d; tgt = q; } }
      if (!tgt) return { x: 0, y: 0 };
      // aim to push the target outward: approach from the center side
      const n = U.norm(tgt.x - s.cx, tgt.y - s.cy);
      const ax = tgt.x - n.x * 50, ay = tgt.y - n.y * 50;
      const near = U.dist(p.x, p.y, tgt.x, tgt.y) < 140;
      const mv = near ? g.steer(p, tgt.x, tgt.y) : g.steer(p, ax, ay);
      const aimed = Math.abs(Math.atan2(tgt.y - p.y, tgt.x - p.x) - Math.atan2(n.y, n.x)) < 0.9;
      return Object.assign(mv, { a: near && aimed && p.dashCd <= 0 && Math.random() < 0.05 * (0.4 + g.botSkill) });
    },
    draw(g, c) {
      const s = g.state;
      // lava sea
      const lg = c.createLinearGradient(0, 0, 0, H);
      lg.addColorStop(0, '#2a0500'); lg.addColorStop(0.5, '#8a1c00'); lg.addColorStop(1, '#ff5e00');
      c.fillStyle = lg; c.fillRect(0, 0, W, H);
      for (let i = 0; i < 7; i++) {
        c.fillStyle = `rgba(255,${120 + i * 15},0,${0.07 + i * 0.02})`;
        c.beginPath(); c.moveTo(0, H);
        for (let x = 0; x <= W; x += 40) c.lineTo(x, 300 + i * 60 + Math.sin(x * 0.01 + g.t * (1 + i * 0.3) + i) * 16);
        c.lineTo(W, H); c.closePath(); c.fill();
      }
      for (const e of s.embers) { c.fillStyle = `rgba(255,${180 + Math.random() * 60},60,${Math.min(1, e.life)})`; c.beginPath(); c.arc(e.x, e.y, e.r, 0, TAU); c.fill(); }
      // ring platform (3D-ish disc)
      c.save(); c.translate(s.cx, s.cy);
      c.fillStyle = 'rgba(0,0,0,0.35)'; c.beginPath(); c.ellipse(0, 40, s.R + 20, s.R * 0.9, 0, 0, TAU); c.fill();
      const side = c.createLinearGradient(0, 0, 0, 40); side.addColorStop(0, '#6d4c41'); side.addColorStop(1, '#3e2723');
      c.fillStyle = side; c.beginPath(); c.ellipse(0, 24, s.R + 10, s.R + 10, 0, 0, TAU); c.fill();
      const top = c.createRadialGradient(-60, -80, 20, 0, 0, s.R + 10);
      top.addColorStop(0, '#fff3d6'); top.addColorStop(0.7, '#e9c46a'); top.addColorStop(1, '#b5892e');
      c.fillStyle = top; c.beginPath(); c.arc(0, 0, s.R + 10, 0, TAU); c.fill();
      c.strokeStyle = '#fff'; c.lineWidth = 8; c.beginPath(); c.arc(0, 0, s.R - 8, 0, TAU); c.stroke();
      c.strokeStyle = 'rgba(160,40,40,0.55)'; c.lineWidth = 5; c.beginPath(); c.arc(0, 0, s.R * 0.35, 0, TAU); c.stroke();
      c.beginPath(); c.moveTo(-40, 0); c.lineTo(-12, 0); c.moveTo(12, 0); c.lineTo(40, 0); c.stroke();
      // warning glow at edge when shrinking
      c.strokeStyle = `rgba(255,80,0,${0.4 + 0.3 * Math.sin(g.t * 8)})`; c.lineWidth = 6; c.beginPath(); c.arc(0, 0, s.R + 8, 0, TAU); c.stroke();
      c.restore();
      // players, back to front
      const ps = g.players.filter((p) => !p.out).sort((a, b) => a.y - b.y);
      for (const p of ps) {
        if (p.falling) { const k = Math.min(1, p.fall / 0.6); g.blob(c, p, p.x, p.y + k * 40, 34 * (1 - k * 0.8), { mood: 'wow', alpha: 1 - k, shadow: false }); continue; }
        if (p.dashT > 0) { c.globalAlpha = 0.3; g.blob(c, p, p.x - p.vx * 0.04, p.y - p.vy * 0.04, 34, { shadow: false }); c.globalAlpha = 1; }
        const lk = U.norm(p.vx, p.vy);
        g.blob(c, p, p.x, p.y, 34, { look: lk, squash: p.squish * Math.sin(g.t * 40) * 0.6, mood: p.dashT > 0 ? 'angry' : 'happy', walk: p.walk });
        if (p.dashCd > 0) { c.strokeStyle = 'rgba(255,255,255,0.6)'; c.lineWidth = 4; c.beginPath(); c.arc(p.x, p.y - 52, 8, -Math.PI / 2, -Math.PI / 2 + TAU * (1 - p.dashCd / 1.1)); c.stroke(); }
      }
    },
  });

  // ===================================================================== COIN RUSH
  MM.register({
    id: 'coin-rush', name: 'Coin Rush', emoji: '🪙', hue: 48,
    tag: 'Grab the most coins!',
    desc: 'Coins rain onto the treasure room floor. Grab as many as you can. Dash into someone and they drop coins for you to steal!',
    controls: 'Move · Action = DASH (knock coins loose)',
    goal: 'Most coins when time runs out wins!',
    duration: 30, rankBy: 'score',
    init(g) {
      const s = g.state; s.coins = []; s.spawn = 0; s.sparkles = [];
      g.spawnRing(W / 2, H / 2 + 40, 200).forEach((pt, k) => { const p = g.players[k]; Object.assign(p, { x: pt.x, y: pt.y, vx: 0, vy: 0, dashCd: 0, dashT: 0, squish: 0, walk: 0, stun: 0 }); });
      for (let i = 0; i < 10; i++) addCoin(s);
    },
    update(g, dt) {
      const s = g.state, A = g.arena;
      s.spawn -= dt;
      if (s.spawn <= 0 && s.coins.length < 26) { s.spawn = 0.25; addCoin(s, Math.random() < 0.06); }
      for (const p of g.players) {
        const k = p.in;
        p.stun -= dt; p.dashCd -= dt; p.dashT -= dt;
        const acc = p.stun > 0 ? 0 : 1700;
        p.vx += k.x * acc * dt; p.vy += k.y * acc * dt;
        if (k.ap && p.dashCd <= 0 && p.stun <= 0) {
          const n = U.norm(k.x || p.vx, k.y || p.vy);
          p.vx += n.x * 800; p.vy += n.y * 800; p.dashCd = 1.0; p.dashT = 0.25; g.sfx('whoosh');
        }
        const drag = Math.exp(-5 * dt); p.vx *= drag; p.vy *= drag;
        p.x = U.clamp(p.x + p.vx * dt, A.x + 30, A.x + A.w - 30); p.y = U.clamp(p.y + p.vy * dt, A.y + 30, A.y + A.h - 30);
        p.walk += Math.hypot(p.vx, p.vy) * dt * 0.05; p.squish = Math.max(0, p.squish - dt * 1.5);
        for (let i = s.coins.length - 1; i >= 0; i--) {
          const cn = s.coins[i];
          if (cn.z > 4) continue;
          if (U.dist(p.x, p.y, cn.x, cn.y) < 44) {
            const v = cn.big ? 5 : 1;
            g.addScore(p, v, { x: cn.x, y: cn.y - 20 });
            g.sfx(cn.big ? 'win' : 'coin');
            g.fx.sparkle(cn.x, cn.y, cn.big ? '#b9f6ff' : '#ffe27a', cn.big ? 24 : 8);
            s.coins.splice(i, 1);
          }
        }
      }
      // dash hits knock coins loose
      for (const p of g.players) for (const q of g.players) {
        if (p === q || p.dashT <= 0 || q.stun > 0) continue;
        if (U.dist(p.x, p.y, q.x, q.y) < 70) {
          const drop = Math.min(q.score, 3);
          q.score -= drop; q.stun = 0.7;
          const n = U.norm(q.x - p.x, q.y - p.y); q.vx += n.x * 700; q.vy += n.y * 700;
          for (let i = 0; i < drop; i++) s.coins.push({ x: q.x, y: q.y, z: 60, vz: U.rand(200, 380), vx: U.rand(-260, 260), vy: U.rand(-260, 260), big: false, spin: U.rand(0, 6) });
          g.fx.text(q.x, q.y - 50, drop ? '-' + drop : 'BONK!', '#ff8fa3', 30); g.sfx('hit'); g.shake(8);
          p.dashT = 0;
        }
      }
      bumpPlayers(g, 30, 0.4);
      for (const cn of s.coins) {
        cn.spin += dt * 6;
        if (cn.z > 0 || cn.vz) {
          cn.vz -= 1400 * dt; cn.z += cn.vz * dt; cn.x += cn.vx * dt; cn.y += cn.vy * dt;
          cn.x = U.clamp(cn.x, A.x + 20, A.x + A.w - 20); cn.y = U.clamp(cn.y, A.y + 20, A.y + A.h - 20);
          if (cn.z <= 0) { cn.z = 0; if (Math.abs(cn.vz) > 200) cn.vz = -cn.vz * 0.4; else { cn.vz = 0; cn.vx = 0; cn.vy = 0; } cn.vx *= 0.6; cn.vy *= 0.6; }
        }
      }
    },
    bot(g, p) {
      const s = g.state;
      let best = null, bv = -1e9;
      for (const cn of s.coins) {
        const d = U.dist(p.x, p.y, cn.x, cn.y);
        // avoid coins someone else is clearly closer to
        let rival = 1e9; for (const q of g.players) if (q !== p) rival = Math.min(rival, U.dist(q.x, q.y, cn.x, cn.y));
        const v = (cn.big ? 5 : 1) * 300 - d - (rival < d * 0.6 ? 200 : 0);
        if (v > bv) { bv = v; best = cn; }
      }
      const leader = g.players.filter((q) => q !== p).sort((a, b) => b.score - a.score)[0];
      const dashAt = leader && leader.score > 2 && U.dist(p.x, p.y, leader.x, leader.y) < 120 && Math.random() < 0.06 * g.botSkill;
      if (dashAt) return Object.assign(g.steer(p, leader.x, leader.y), { a: true });
      if (!best) return { x: 0, y: 0 };
      return g.steer(p, best.x, best.y);
    },
    draw(g, c) {
      const s = g.state, A = g.arena;
      // treasure room floor: checker tiles with warm lighting
      c.fillStyle = '#3b2416'; c.fillRect(0, 0, W, H);
      const ts = 80;
      for (let y = A.y; y < A.y + A.h; y += ts) for (let x = A.x; x < A.x + A.w; x += ts) {
        c.fillStyle = ((x + y) / ts) % 2 ? '#7a4b2a' : '#8d5a33';
        c.fillRect(x, y, Math.min(ts, A.x + A.w - x), Math.min(ts, A.y + A.h - y));
      }
      const glow = c.createRadialGradient(W / 2, H / 2, 50, W / 2, H / 2, 700);
      glow.addColorStop(0, 'rgba(255,210,120,0.25)'); glow.addColorStop(1, 'rgba(0,0,0,0.55)');
      c.fillStyle = glow; c.fillRect(0, 0, W, H);
      c.strokeStyle = '#d4a017'; c.lineWidth = 10; U.roundRect(c, A.x - 5, A.y - 5, A.w + 10, A.h + 10, 18); c.stroke();
      // torches
      for (const tx of [A.x + 10, A.x + A.w - 10]) for (const ty of [A.y + 60, A.y + A.h - 60]) {
        const f = 1 + Math.sin(g.t * 20 + tx) * 0.15;
        const tg = c.createRadialGradient(tx, ty, 2, tx, ty, 60 * f);
        tg.addColorStop(0, 'rgba(255,240,180,0.9)'); tg.addColorStop(0.3, 'rgba(255,150,30,0.5)'); tg.addColorStop(1, 'rgba(255,100,0,0)');
        c.fillStyle = tg; c.beginPath(); c.arc(tx, ty, 60 * f, 0, TAU); c.fill();
      }
      // coins
      for (const cn of s.coins) {
        const r = cn.big ? 22 : 15;
        c.fillStyle = 'rgba(0,0,0,0.3)'; c.beginPath(); c.ellipse(cn.x, cn.y + r * 0.8, r * 0.9, r * 0.3, 0, 0, TAU); c.fill();
        const w = Math.abs(Math.cos(cn.spin)) * r + 2;
        const y = cn.y - cn.z - Math.sin(g.t * 4 + cn.spin) * 3;
        if (cn.big) {
          c.save(); c.translate(cn.x, y); c.rotate(g.t * 2);
          const gg = c.createLinearGradient(-r, -r, r, r); gg.addColorStop(0, '#e0fbff'); gg.addColorStop(0.5, '#4cc9f0'); gg.addColorStop(1, '#3a0ca3');
          c.fillStyle = gg; c.beginPath(); for (let i = 0; i < 6; i++) { const a = i * TAU / 6; c.lineTo(Math.cos(a) * r, Math.sin(a) * r); } c.closePath(); c.fill();
          c.strokeStyle = '#fff'; c.lineWidth = 2; c.stroke(); c.restore();
        } else {
          const cg = c.createLinearGradient(cn.x - w, y - r, cn.x + w, y + r); cg.addColorStop(0, '#fff6c2'); cg.addColorStop(0.5, '#ffcc00'); cg.addColorStop(1, '#b37400');
          c.fillStyle = cg; c.beginPath(); c.ellipse(cn.x, y, w, r, 0, 0, TAU); c.fill();
          c.strokeStyle = '#8a5a00'; c.lineWidth = 2; c.stroke();
        }
      }
      for (const p of g.players.slice().sort((a, b) => a.y - b.y)) {
        if (p.dashT > 0) { c.globalAlpha = 0.3; g.blob(c, p, p.x - p.vx * 0.05, p.y - p.vy * 0.05, 30, { shadow: false }); c.globalAlpha = 1; }
        g.blob(c, p, p.x, p.y, 30, { look: U.norm(p.vx, p.vy), mood: p.stun > 0 ? 'dizzy' : p.dashT > 0 ? 'angry' : 'happy', walk: p.walk });
        if (p.stun > 0) for (let i = 0; i < 3; i++) { const a = g.t * 6 + i * TAU / 3; g.text(c, '★', p.x + Math.cos(a) * 26, p.y - 40 + Math.sin(a) * 8, { size: 16, color: '#ffe27a', stroke: false }); }
      }
    },
  });
  function addCoin(s, big) {
    s.coins.push({ x: U.rand(120, W - 120), y: U.rand(150, H - 80), z: 400, vz: 0, vx: 0, vy: 0, big: !!big, spin: U.rand(0, 6) });
  }

  // ===================================================================== MASH DASH
  MM.register({
    id: 'mash-dash', name: 'Mash Dash', emoji: '🏃', hue: 120,
    tag: 'Mash to sprint!',
    desc: 'A 100 meter sprint! Tap your action button as fast as you can to run. The faster you tap, the faster you go.',
    controls: 'Tap ACTION as fast as you can!',
    goal: 'First across the finish line wins!',
    duration: 25, rankBy: 'score',
    init(g) {
      const s = g.state; s.len = 100; s.order = []; s.cam = 0;
      g.players.forEach((p) => { p.d = 0; p.v = 0; p.walk = 0; p.done = false; p.botT = 0; p.taps = 0; });
    },
    update(g, dt) {
      const s = g.state;
      for (const p of g.players) {
        if (p.done) { p.v *= Math.exp(-3 * dt); p.d += p.v * dt * 0.3; continue; }
        if (p.in.ap) { p.v = Math.min(13, p.v + 1.7); p.taps++; if (p.taps % 2) g.sfx('tick'); g.fx.burst(lanePos(g, p, s).x - 20, lanePos(g, p, s).y + 30, '#e9d8a6', 3, { speed: 120, life: 0.3, gravity: 200, angle: Math.PI, spread: 0.6 }); }
        p.v *= Math.exp(-1.3 * dt);
        p.d += p.v * dt; p.walk += p.v * dt * 1.2;
        p.score = p.d;
        if (p.d >= s.len) {
          p.done = true; s.order.push(p); g.sfx(s.order.length === 1 ? 'win' : 'good');
          const lp = lanePos(g, p, s); g.fx.confetti(lp.x, lp.y - 40, 40, { speed: 400 });
          g.fx.text(lp.x, lp.y - 70, ['1ST!', '2ND!', '3RD!', '4TH'][s.order.length - 1], p.color.light, 36);
        }
      }
      const lead = Math.max(...g.players.map((p) => p.d));
      s.cam = U.lerp(s.cam, Math.min(lead, s.len + 6), 1 - Math.exp(-4 * dt));
      if (s.order.length === g.players.length) g.finish(s.order);
      else if (s.order.length) {
        // once someone finishes, the rest get 4 seconds
        s.lastT = (s.lastT || 0) + dt;
        if (s.lastT > 4) g.finish(s.order.concat(g.players.filter((p) => !p.done).sort((a, b) => b.d - a.d)));
      }
    },
    bot(g, p, dt) {
      p.botT -= dt;
      p.rate = p.rate || U.lerp(4.2, 7.6, g.botSkill) * U.rand(0.88, 1.12);
      const rate = p.rate * (0.85 + 0.25 * Math.sin(g.t * 1.3 + p.i * 2));
      if (p.botT <= 0) { p.botT = 1 / (rate * 2); p.botTap = !p.botTap; }
      return { x: 0, y: 0, a: !!p.botTap };
    },
    hudText(g, p) { return p.done ? 'FINISHED' : Math.floor(p.d) + ' m'; },
    draw(g, c) {
      const s = g.state;
      const px = (m) => 260 + (m - s.cam) * 60;
      // sky + parallax
      g.bg(c, '#5ec8ff', '#d9f3ff');
      c.fillStyle = '#fff'; for (let i = 0; i < 6; i++) { const x = ((i * 300 - s.cam * 8) % (W + 300) + W + 300) % (W + 300) - 150; cloud(c, x, 120 + (i % 3) * 30, 1 + (i % 2) * 0.4); }
      c.fillStyle = '#7fb069'; c.beginPath(); c.moveTo(0, 300);
      for (let x = 0; x <= W; x += 20) c.lineTo(x, 270 + Math.sin((x + s.cam * 20) * 0.006) * 40); c.lineTo(W, 330); c.lineTo(0, 330); c.fill();
      // crowd stand
      c.fillStyle = '#5c4d7d'; c.fillRect(0, 250, W, 90);
      for (let i = 0; i < 70; i++) {
        const x = ((i * 37 - s.cam * 30) % (W + 40) + W + 40) % (W + 40) - 20;
        const y = 290 + (i % 3) * 18 - Math.abs(Math.sin(g.t * 8 + i)) * 8;
        c.fillStyle = MM.COLORS[i % 4].main; c.beginPath(); c.arc(x, y, 9, 0, TAU); c.fill();
      }
      // track
      const n = g.players.length;
      const top = 340, laneH = (H - top) / n;
      c.fillStyle = '#c0392b'; c.fillRect(0, top, W, H - top);
      for (let i = 0; i <= n; i++) { c.fillStyle = '#fff'; c.fillRect(0, top + i * laneH - 2, W, 4); }
      // distance markers
      for (let m = 0; m <= s.len; m += 10) {
        const x = px(m); if (x < -50 || x > W + 50) continue;
        c.fillStyle = 'rgba(255,255,255,0.35)'; c.fillRect(x - 2, top, 4, H - top);
        g.text(c, m + 'm', x, top - 16, { size: 16, color: '#fff' });
      }
      // finish line
      const fx = px(s.len);
      for (let y = top; y < H; y += 20) for (let k = 0; k < 2; k++) { c.fillStyle = ((y - top) / 20 + k) % 2 ? '#111' : '#fff'; c.fillRect(fx + k * 20 - 20, y, 20, 20); }
      g.text(c, 'FINISH', fx, top - 40, { size: 28, color: '#ffcf33' });
      // runners
      g.players.forEach((p) => {
        const lp = lanePos(g, p, s);
        const bob = Math.abs(Math.sin(p.walk * 3)) * 14 * Math.min(1, p.v / 4);
        if (p.v > 9) { c.strokeStyle = 'rgba(255,255,255,0.5)'; c.lineWidth = 3; for (let i = 0; i < 3; i++) { c.beginPath(); c.moveTo(lp.x - 40 - i * 10, lp.y - 10 + i * 10); c.lineTo(lp.x - 90 - i * 18, lp.y - 10 + i * 10); c.stroke(); } }
        g.blob(c, p, lp.x, lp.y - bob, Math.min(34, laneH * 0.36), { look: { x: 1, y: 0 }, walk: p.walk * 6, squash: -0.08 * Math.sin(p.walk * 6), mood: p.done ? 'grin' : p.v > 9 ? 'angry' : 'happy', crown: s.order[0] === p });
      });
      function cloud(cc, x, y, k) { cc.beginPath(); cc.arc(x, y, 30 * k, 0, TAU); cc.arc(x + 30 * k, y - 10 * k, 36 * k, 0, TAU); cc.arc(x + 64 * k, y, 28 * k, 0, TAU); cc.fill(); }
    },
  });
  function lanePos(g, p, s) {
    const n = g.players.length, top = 340, laneH = (H - top) / n;
    return { x: 260 + (p.d - s.cam) * 60, y: top + laneH * (p.i + 0.6) };
  }
})();
