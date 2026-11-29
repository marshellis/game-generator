/* Minigame Mayhem — arena minigames (see games/README.md for the contract). */
'use strict';
(function () {
  const { U, W, H } = MM;
  const TAU = U.TAU;

  // ------------------------------------------------------------------ shared helpers
  function place(g, pts, extra) {
    g.players.forEach((p, k) => Object.assign(p, { x: pts[k].x, y: pts[k].y, vx: 0, vy: 0, dashCd: 0, dashT: 0, squish: 0, walk: 0, fdx: 1, fdy: 0 }, extra ? extra(p, k) : null));
  }
  function physics(p, dt, acc, drag) {
    const k = p.in;
    p.vx += k.x * acc * dt; p.vy += k.y * acc * dt;
    const d = Math.exp(-drag * dt); p.vx *= d; p.vy *= d;
    p.x += p.vx * dt; p.y += p.vy * dt;
    p.walk += Math.hypot(p.vx, p.vy) * dt * 0.05;
    p.squish = Math.max(0, p.squish - dt * 1.5);
    if (Math.abs(k.x) + Math.abs(k.y) > 0.25) { const n = U.norm(k.x, k.y); p.fdx = n.x; p.fdy = n.y; }
  }
  function dash(g, p, dt, power, cd, color) {
    p.dashCd -= dt; p.dashT -= dt;
    if (p.in.ap && p.dashCd <= 0) {
      const n = U.norm(p.in.x || p.vx || p.fdx, p.in.y || p.vy || p.fdy);
      p.vx += n.x * power; p.vy += n.y * power; p.dashCd = cd; p.dashT = 0.25; p.squish = 0.22;
      g.sfx('whoosh');
      g.fx.burst(p.x, p.y, color || p.color.light, 10, { speed: 200, life: 0.35, gravity: 0, angle: Math.atan2(-n.y, -n.x), spread: 0.5 });
      return true;
    }
    return false;
  }
  function boxClamp(p, x0, y0, x1, y1, r, bounce = 0.4) {
    let hit = false;
    if (p.x < x0 + r) { p.x = x0 + r; p.vx = Math.abs(p.vx) * bounce; hit = true; }
    if (p.x > x1 - r) { p.x = x1 - r; p.vx = -Math.abs(p.vx) * bounce; hit = true; }
    if (p.y < y0 + r) { p.y = y0 + r; p.vy = Math.abs(p.vy) * bounce; hit = true; }
    if (p.y > y1 - r) { p.y = y1 - r; p.vy = -Math.abs(p.vy) * bounce; hit = true; }
    return hit;
  }
  function bump(g, r, strength, skip) {
    const ps = g.players.filter((p) => !p.out && !p.falling && !(skip && skip(p)));
    for (let a = 0; a < ps.length; a++) for (let b = a + 1; b < ps.length; b++) {
      const p = ps[a], q = ps[b];
      const dx = q.x - p.x, dy = q.y - p.y, d = Math.hypot(dx, dy);
      if (d > 0 && d < r * 2) {
        const nx = dx / d, ny = dy / d, ov = r * 2 - d;
        p.x -= nx * ov / 2; p.y -= ny * ov / 2; q.x += nx * ov / 2; q.y += ny * ov / 2;
        const rel = (q.vx - p.vx) * nx + (q.vy - p.vy) * ny;
        if (rel < 0) {
          const j = -rel * (1 + 0.6 * strength);
          const pd = p.dashT > 0 ? 1.8 : 1, qd = q.dashT > 0 ? 1.8 : 1;
          p.vx -= nx * j * qd / pd * 0.6; p.vy -= ny * j * qd / pd * 0.6;
          q.vx += nx * j * pd / qd * 0.6; q.vy += ny * j * pd / qd * 0.6;
          if (Math.abs(rel) > 160) {
            g.fx.burst((p.x + q.x) / 2, (p.y + q.y) / 2, ['#fff', '#ffe27a'], 8, { speed: 240, life: 0.35, gravity: 0, shape: 'star' });
            g.sfx('hit'); g.shake(Math.min(10, Math.abs(rel) / 70));
            p.squish = 0.25; q.squish = 0.25; p.hitBy = q; q.hitBy = p;
          }
        }
      }
    }
  }
  function byY(g) { return g.players.filter((p) => !p.out).sort((a, b) => a.y - b.y); }
  function drawP(g, c, p, r, o = {}) {
    const z = o.z || 0;
    if (p.dashT > 0) { c.globalAlpha = 0.3; g.blob(c, p, p.x - p.vx * 0.05, p.y - z - p.vy * 0.05, r, { shadow: false, feet: false }); c.globalAlpha = 1; }
    const sp = Math.hypot(p.vx, p.vy);
    const opt = Object.assign({ look: U.norm(p.vx, p.vy), squash: p.squish * Math.sin(g.t * 40) * 0.6 - Math.min(0.08, sp / 6000), walk: p.walk, mood: p.dashT > 0 ? 'angry' : 'happy', shadowOffset: z }, o);
    delete opt.z;
    g.blob(c, p, p.x, p.y - z, r, opt);
  }
  function cdArc(c, x, y, k, col = 'rgba(255,255,255,0.7)') {
    if (k <= 0) return;
    c.strokeStyle = col; c.lineWidth = 4; c.lineCap = 'round';
    c.beginPath(); c.arc(x, y, 8, -Math.PI / 2, -Math.PI / 2 + TAU * (1 - k)); c.stroke();
  }
  function wrapA(a) { a = (a + Math.PI) % TAU; if (a < 0) a += TAU; return a - Math.PI; }
  function heart(c, x, y, s, col) {
    c.fillStyle = col; c.beginPath();
    c.moveTo(x, y + s * 0.35);
    c.bezierCurveTo(x - s, y - s * 0.3, x - s * 0.45, y - s, x, y - s * 0.45);
    c.bezierCurveTo(x + s * 0.45, y - s, x + s, y - s * 0.3, x, y + s * 0.35);
    c.fill();
  }
  function hearts(c, x, y, n, max, s = 8) {
    for (let i = 0; i < max; i++) {
      const hx = x + (i - (max - 1) / 2) * s * 2.2;
      heart(c, hx, y, s + 1.5, 'rgba(10,5,30,0.7)');
      heart(c, hx, y, s, i < n ? '#ff4d6d' : 'rgba(255,255,255,0.25)');
    }
  }
  const heartText = (n) => (n > 0 ? '♥'.repeat(n) : 'OUT');
  // bot perception with a skill-scaled reaction lag: call inside bot(). The bot sees `q` (a
  // player or anything with x/y/vx/vy) where it was a moment ago: Easy ~0.35 s, Expert ~0.03 s.
  function seen(g, p, q, key) {
    const m = p._seen || (p._seen = {}), k = key ?? q.i, lag = U.lerp(0.35, 0.03, g.botSkill);
    let e = m[k];
    if (!e || g.t - e.t >= lag * e.j || g.t < e.t) e = m[k] = { t: g.t, j: U.rand(0.7, 1.3), x: q.x, y: q.y, vx: q.vx || 0, vy: q.vy || 0 };
    return e;
  }

  // chase / flee bot shared by Hot Potato and Tag
  function chaseFlee(g, p, dt, hunter, A, canTarget) {
    const others = g.players.filter((q) => q !== p && !q.out);
    if (hunter === p) {
      let tgt = null, bd = 1e9;
      for (const q of others) {
        if (canTarget && !canTarget(q)) continue;
        const d = U.dist(p.x, p.y, q.x, q.y) * (0.85 + 0.3 * Math.sin(q.i * 3 + g.t * 0.2));
        if (d < bd) { bd = d; tgt = q; }
      }
      if (!tgt) return Object.assign(g.steer(p, A.x + A.w / 2, A.y + A.h / 2, 0.6), { a: false });
      const lead = 0.4 * g.botSkill;
      const mv = g.steer(p, tgt.x + tgt.vx * lead, tgt.y + tgt.vy * lead, 0.7);
      mv.a = bd < 180 && g.chance(0.6 + 2.5 * g.botSkill, dt);
      return mv;
    }
    const cx = A.x + A.w / 2, cy = A.y + A.h / 2;
    if (!hunter || hunter.out) {
      if (!p.wander || g.chance(0.4, dt)) p.wander = { x: U.rand(A.x + 150, A.x + A.w - 150), y: U.rand(A.y + 120, A.y + A.h - 120) };
      const mv = g.steer(p, p.wander.x, p.wander.y, 0.5); mv.x *= 0.5; mv.y *= 0.5; return mv;
    }
    const dx = p.x - hunter.x, dy = p.y - hunter.y, d = Math.hypot(dx, dy) || 1;
    const alert = 230 + 170 * g.botSkill;
    if (d > alert) {
      if (!p.wander || g.chance(0.5, dt)) p.wander = { x: U.rand(A.x + 150, A.x + A.w - 150), y: U.rand(A.y + 120, A.y + A.h - 120) };
      const mv = g.steer(p, p.wander.x, p.wander.y, 0.5); mv.x *= 0.45; mv.y *= 0.45; return mv;
    }
    let fx = dx / d, fy = dy / d;
    const m = 170;
    fx += Math.max(0, 1 - (p.x - A.x) / m) * 1.7 - Math.max(0, 1 - (A.x + A.w - p.x) / m) * 1.7;
    fy += Math.max(0, 1 - (p.y - A.y) / m) * 1.7 - Math.max(0, 1 - (A.y + A.h - p.y) / m) * 1.7;
    // slide sideways around the hunter toward the open middle
    let px = -dy / d, py = dx / d;
    if (px * (cx - p.x) + py * (cy - p.y) < 0) { px = -px; py = -py; }
    const side = 0.35 + 0.6 * g.botSkill * (1 - d / alert);
    fx += px * side; fy += py * side;
    const n = U.norm(fx, fy);
    const mv = g.steer(p, p.x + n.x * 120, p.y + n.y * 120, 0.8);
    mv.a = d < 120 && g.chance(0.5 + 3 * g.botSkill, dt);
    return mv;
  }

  // ===================================================================== 1. HOT POTATO
  MM.register({
    id: 'hot-potato', name: 'Hot Potato', emoji: '💣', hue: 25,
    tag: 'Pass the bomb or go BOOM!',
    desc: 'A lit bomb is stuck to someone. Touch another player to pass it on. Nobody knows how long the fuse is... when it blows, the holder is out!',
    controls: 'Move · Action = DASH',
    goal: 'Last one not blown up wins!',
    duration: 45, rankBy: 'survival',
    init(g) {
      const s = g.state, A = g.arena;
      place(g, g.spawnRing(W / 2, H / 2 + 40, 210), () => ({ held: 0 }));
      s.holder = U.choice(g.players); s.fuse = U.rand(5, 7.5) * (g.players.length === 2 ? 1.7 : 1); s.fuseMax = s.fuse; s.gap = 0; s.passCd = 0.6; s.drop = 1;
      s.scorch = []; s.tick = 0; s.beacon = 0;
      s.rivets = [];
      for (let x = A.x + 40; x < A.x + A.w; x += 80) for (let y = A.y + 40; y < A.y + A.h; y += 80) s.rivets.push(x, y);
    },
    update(g, dt) {
      const s = g.state, A = g.arena;
      s.beacon += dt;
      for (const p of g.players) {
        if (p.out) continue;
        const hot = s.holder === p;
        dash(g, p, dt, hot ? 700 : 620, 1.3);
        physics(p, dt, hot ? 2050 : 1750, 4.4);
        boxClamp(p, A.x + 14, A.y + 14, A.x + A.w - 14, A.y + A.h - 14, 30, 0.6);
        if (hot) p.held += dt;
        p.score = -p.held;
      }
      bump(g, 30, 0.6);
      const h = s.holder;
      if (h && !h.out) {
        s.fuse -= dt; s.passCd -= dt; s.drop = Math.min(1, s.drop + dt * 2.5);
        // tick faster near the end (a small tell)
        s.tick -= dt;
        if (s.tick <= 0) { s.tick = s.fuse < 1.6 ? 0.14 : 0.45; g.sfx('tick'); }
        if (Math.random() < dt * 30) g.fx.burst(h.x + 14, h.y - 84, ['#ffe066', '#ff9f1c', '#fff'], 1, { speed: 90, life: 0.4, size: 4, gravity: -60 });
        if (s.passCd <= 0 && s.drop >= 1) {
          for (const q of g.players) {
            if (q === h || q.out) continue;
            if (U.dist(h.x, h.y, q.x, q.y) < 68) {
              s.holder = q; s.passCd = 0.55; q.squish = 0.3; h.squish = 0.2;
              const n = U.norm(q.x - h.x, q.y - h.y); q.vx += n.x * 260; q.vy += n.y * 260; h.vx -= n.x * 200; h.vy -= n.y * 200;
              g.sfx('pop'); g.fx.burst((h.x + q.x) / 2, (h.y + q.y) / 2 - 30, ['#ffe066', '#ff6b35', '#fff'], 14, { speed: 260, life: 0.4, gravity: 0, shape: 'star' });
              g.fx.text(q.x, q.y - 110, 'PASSED!', '#ffd166', 24);
              break;
            }
          }
        }
        if (s.fuse <= 0) {
          const x = h.x, y = h.y;
          g.fx.burst(x, y - 20, ['#fff3b0', '#ffb703', '#fb8500', '#d62828', '#333'], 70, { speed: 560, life: 0.9, size: 9, gravity: 120 });
          g.fx.burst(x, y - 20, ['#555', '#777'], 20, { speed: 160, life: 1.4, size: 14, gravity: -80 });
          g.fx.ring(x, y, '#ffb703', 200); g.fx.ring(x, y, '#fff', 120, 0.3);
          g.fx.text(x, y - 70, 'KABOOM!', '#ffb703', 52);
          g.shake(22); g.flash('#ffd27a', 0.55);
          s.scorch.push({ x, y, r: U.rand(70, 90), a: U.rand(0, TAU) });
          for (const q of g.players) {
            if (q === h || q.out) continue;
            const d = U.dist(x, y, q.x, q.y);
            if (d < 260) { const n = U.norm(q.x - x, q.y - y); q.vx += n.x * (900 - d * 2.5); q.vy += n.y * (900 - d * 2.5); q.squish = 0.3; }
          }
          g.eliminate(h, { fx: false });
          s.holder = null; s.gap = 1.7;
        }
      } else if (g.alive().length > 1) {
        s.gap -= dt;
        if (s.gap <= 0) {
          const al = g.alive();
          s.holder = U.choice(al); s.fuse = U.rand(4.5, 7.5) * (al.length > 2 ? 1 : 1.3); s.fuseMax = s.fuse; s.passCd = 0.8; s.drop = 0;
          g.sfx('jump'); g.fx.text(s.holder.x, s.holder.y - 120, 'NEW BOMB!', '#ff9f1c', 30);
        }
      }
    },
    bot(g, p, dt) {
      const s = g.state;
      return chaseFlee(g, p, dt, s.holder, g.arena);
    },
    hudText(g, p) { return p.out ? 'BOOM' : g.state.holder === p ? 'HAS BOMB!' : 'SAFE'; },
    draw(g, c) {
      const s = g.state, A = g.arena;
      g.bg(c, '#140b26', '#2b1444');
      // floor plate
      const fg = c.createLinearGradient(0, A.y, 0, A.y + A.h);
      fg.addColorStop(0, '#47425e'); fg.addColorStop(1, '#2a2640');
      c.fillStyle = fg; U.roundRect(c, A.x, A.y, A.w, A.h, 22); c.fill();
      c.strokeStyle = 'rgba(255,255,255,0.06)'; c.lineWidth = 2; c.beginPath();
      for (let x = A.x + 80; x < A.x + A.w; x += 80) { c.moveTo(x, A.y); c.lineTo(x, A.y + A.h); }
      for (let y = A.y + 80; y < A.y + A.h; y += 80) { c.moveTo(A.x, y); c.lineTo(A.x + A.w, y); }
      c.stroke();
      c.fillStyle = 'rgba(0,0,0,0.3)'; c.beginPath();
      for (let i = 0; i < s.rivets.length; i += 2) { c.moveTo(s.rivets[i] + 4, s.rivets[i + 1]); c.arc(s.rivets[i], s.rivets[i + 1], 4, 0, TAU); }
      c.fill();
      // scorch marks
      for (const sc of s.scorch) {
        const rg = c.createRadialGradient(sc.x, sc.y, 5, sc.x, sc.y, sc.r);
        rg.addColorStop(0, 'rgba(10,5,5,0.75)'); rg.addColorStop(1, 'rgba(10,5,5,0)');
        c.fillStyle = rg; c.beginPath(); c.arc(sc.x, sc.y, sc.r, 0, TAU); c.fill();
      }
      // rotating warning beacons
      for (const [bx, by, ph] of [[A.x + 30, A.y + 30, 0], [A.x + A.w - 30, A.y + 30, 2], [A.x + 30, A.y + A.h - 30, 4], [A.x + A.w - 30, A.y + A.h - 30, 1]]) {
        const a = s.beacon * 2.4 + ph;
        c.fillStyle = 'rgba(255,140,0,0.08)';
        c.beginPath(); c.moveTo(bx, by); c.arc(bx, by, 520, a - 0.25, a + 0.25); c.closePath(); c.fill();
        c.fillStyle = '#ff8c00'; c.beginPath(); c.arc(bx, by, 12, 0, TAU); c.fill();
        c.fillStyle = '#ffe0a0'; c.beginPath(); c.arc(bx - 3, by - 3, 4, 0, TAU); c.fill();
      }
      // hazard border (animated stripes)
      c.lineWidth = 12; c.strokeStyle = '#ffcc00'; U.roundRect(c, A.x, A.y, A.w, A.h, 22); c.stroke();
      c.setLineDash([22, 22]); c.lineDashOffset = -g.t * 50; c.strokeStyle = '#1b1b1b'; c.stroke(); c.setLineDash([]); c.lineDashOffset = 0;
      // tension pulse
      const h = s.holder;
      if (h && !h.out && s.fuse < 1.6) { c.fillStyle = `rgba(255,30,0,${0.06 + 0.06 * Math.sin(g.t * 30)})`; c.fillRect(0, 0, W, H); }
      for (const p of byY(g)) {
        const hot = p === h;
        if (hot) {
          const rg = c.createRadialGradient(p.x, p.y, 10, p.x, p.y, 80);
          rg.addColorStop(0, 'rgba(255,120,0,0.45)'); rg.addColorStop(1, 'rgba(255,60,0,0)');
          c.fillStyle = rg; c.beginPath(); c.arc(p.x, p.y, 80, 0, TAU); c.fill();
        }
        drawP(g, c, p, 30, { mood: hot ? 'wow' : p.dashT > 0 ? 'angry' : 'happy' });
        if (hot) {
          // sweat drops
          const sw = (g.t * 2) % 1;
          c.fillStyle = `rgba(160,220,255,${1 - sw})`; c.beginPath(); c.ellipse(p.x + 30, p.y - 20 + sw * 24, 4, 6, 0, 0, TAU); c.fill();
        }
        cdArc(c, p.x, p.y + 46, p.dashCd / 1.3, 'rgba(255,255,255,0.5)');
      }
      if (h && !h.out) {
        const k = U.easeOutBack(s.drop);
        const bx = h.x, by = U.lerp(-60, h.y - 66, k) + Math.sin(g.t * 9) * 4;
        const pul = 1 + 0.08 * Math.sin(g.t * (s.fuse < 1.6 ? 40 : 14));
        c.save(); c.translate(bx, by); c.scale(pul, pul);
        // fuse
        c.strokeStyle = '#c9a27a'; c.lineWidth = 4; c.lineCap = 'round';
        c.beginPath(); c.moveTo(6, -18); c.quadraticCurveTo(14, -30, 14, -20 - 8 * Math.sin(g.t * 6)); c.stroke();
        const bg = c.createRadialGradient(-7, -8, 2, 0, 0, 24);
        bg.addColorStop(0, '#6b6b7b'); bg.addColorStop(0.5, '#25252e'); bg.addColorStop(1, '#0a0a0e');
        c.fillStyle = bg; c.beginPath(); c.arc(0, 0, 22, 0, TAU); c.fill();
        c.fillStyle = '#3a3a44'; c.fillRect(-7, -25, 14, 8);
        c.fillStyle = s.fuse < 1.6 && Math.sin(g.t * 40) > 0 ? '#ff2d2d' : '#ff7b00';
        c.beginPath(); c.arc(0, 2, 6, 0, TAU); c.fill();
        // spark
        const sp = 7 + Math.random() * 5;
        c.fillStyle = '#fff6b0'; c.beginPath();
        for (let i = 0; i < 8; i++) { const rr = i % 2 ? sp * 0.35 : sp; const a = i * Math.PI / 4 + g.t * 10; c.lineTo(14 + Math.cos(a) * rr, -22 - 8 * Math.sin(g.t * 6) + Math.sin(a) * rr); }
        c.fill();
        c.restore();
      }
      g.vignette(c, 0.4);
    },
  });

  // ===================================================================== 2. LAVA FLOOR
  const LF = { cols: 15, rows: 7, ts: 80, ox: 40, oy: 106 };
  function lfPatterns(n) {
    const cx = U.randi(2, LF.cols - 3), cy = U.randi(1, LF.rows - 2), ph = U.randi(0, 1);
    const P = [
      (c, r) => r % 2 === ph,
      (c, r) => c % 2 === ph,
      (c, r) => (c + r) % 2 === ph,
      (c, r) => { const d = Math.hypot(c - cx, (r - cy) * 1.2); return Math.floor(d) % 3 !== 0; },
      (c, r) => Math.abs(c - cx) <= 1 || Math.abs(r - cy) <= 0,
      (c, r) => (ph ? c < LF.cols / 2 : c >= LF.cols / 2) !== (r === cy),
      (c, r) => (Math.abs(c - cx) + Math.abs(r - cy)) % 3 !== ph,
      (c, r) => Math.floor(c / 3) % 2 === ph,
      () => Math.random() < 0.5,
    ];
    return U.choice(P.slice(0, n));
  }
  MM.register({
    id: 'lava-floor', name: 'Lava Floor', emoji: '🌋', hue: 12,
    tag: 'The floor is LAVA!',
    desc: 'Tiles flash, then melt into lava in bigger and bigger patterns. Watch the warnings and hop to safe stone. Touch lava and you are toast!',
    controls: 'Move · Action = SHOVE',
    goal: 'Last one not melted wins!',
    duration: 45, rankBy: 'survival',
    init(g) {
      const s = g.state;
      s.tiles = [];
      for (let r = 0; r < LF.rows; r++) for (let c = 0; c < LF.cols; c++) s.tiles.push({ c, r, st: 0, t: 0, perm: false, shade: U.randi(0, 2), rise: 1 });
      s.phase = 'calm'; s.pt = 2.0; s.wave = 0; s.bubbles = []; s.waveStart = -9;
      place(g, g.spawnRing(W / 2, H / 2 + 40, 200), () => ({ burn: 0, tgt: null, thinkT: 0 }));
    },
    update(g, dt) {
      const s = g.state;
      s.pt -= dt;
      const N = s.tiles.length;
      if (s.phase === 'calm' && s.pt <= 0) {
        // new wave: pick a pattern, scale coverage with time
        s.wave++;
        const f = Math.min(0.8, 0.36 + g.t * 0.014);
        const pat = lfPatterns(Math.min(9, 3 + s.wave));
        const free = s.tiles.filter((t) => !t.perm);
        let set = free.filter((t) => pat(t.c, t.r));
        const want = Math.round(free.length * f);
        const rest = U.shuffle(free.filter((t) => !set.includes(t)));
        while (set.length < want && rest.length) set.push(rest.pop());
        const keep = Math.max(5, Math.round(free.length * 0.11));
        set = U.shuffle(set).slice(0, Math.max(0, free.length - keep));
        for (const t of set) { t.st = 1; t.t = 0; }
        s.warnT = Math.max(0.75, 1.7 - g.t * 0.03);
        s.phase = 'warn'; s.pt = s.warnT; s.waveStart = g.t;
        g.sfx('tick');
      } else if (s.phase === 'warn' && s.pt <= 0) {
        for (const t of s.tiles) if (t.st === 1) { t.st = 2; t.t = 0; }
        s.phase = 'lava'; s.pt = 2.4; g.sfx('splash'); g.shake(5);
        for (const t of s.tiles) if (t.st === 2 && Math.random() < 0.3) g.fx.burst(LF.ox + (t.c + 0.5) * LF.ts, LF.oy + (t.r + 0.5) * LF.ts, ['#ffd000', '#ff6d00'], 4, { speed: 220, life: 0.6, gravity: 500, angle: -Math.PI / 2, spread: 0.8 });
      } else if (s.phase === 'lava' && s.pt <= 0) {
        for (const t of s.tiles) if (t.st === 2) { t.st = 0; t.rise = 0; }
        // the crust creeps in: a few tiles stay lava for good
        if (g.t > 12) {
          const perm = s.tiles.filter((t) => t.perm).length;
          if (perm < N * 0.38) {
            const cand = s.tiles.filter((t) => !t.perm && (t.c === 0 || t.r === 0 || t.c === LF.cols - 1 || t.r === LF.rows - 1 || s.tiles.some((u) => u.perm && Math.abs(u.c - t.c) + Math.abs(u.r - t.r) === 1)));
            for (let k = 0; k < 4 && cand.length; k++) { const t = cand.splice(U.randi(0, cand.length - 1), 1)[0]; t.perm = true; t.st = 2; }
          }
        }
        s.phase = 'calm'; s.pt = Math.max(0.35, 1.1 - g.t * 0.02);
      }
      for (const t of s.tiles) { t.t += dt; if (t.rise < 1) t.rise = Math.min(1, t.rise + dt * 3); }
      for (const p of g.players) {
        if (p.out) continue;
        dash(g, p, dt, 520, 1.2);
        physics(p, dt, 2600, 8);
        boxClamp(p, LF.ox, LF.oy, LF.ox + LF.cols * LF.ts, LF.oy + LF.rows * LF.ts, 14, 0.2);
        const t = lfTile(s, p.x, p.y);
        if (t && t.st === 2) {
          p.burn += dt;
          if (Math.random() < dt * 30) g.fx.burst(p.x, p.y + 10, ['#ff6d00', '#ffd000', '#777'], 1, { speed: 80, life: 0.5, gravity: -200 });
          if (p.burn > 0.12) {
            g.fx.burst(p.x, p.y, ['#ff6d00', '#ffd000', '#ff3d00', '#444'], 40, { speed: 380, gravity: 200 });
            g.fx.text(p.x, p.y - 50, 'SIZZLE!', '#ffb703', 36);
            g.sfx('splash'); g.eliminate(p, { fx: false }); g.shake(12);
          }
        } else p.burn = Math.max(0, p.burn - dt);
        p.score = g.t;
      }
      bump(g, 28, 0.9);
      // lava bubbles
      if (Math.random() < dt * 18) {
        const lt = s.tiles.filter((t) => t.st === 2);
        if (lt.length) { const t = U.choice(lt); s.bubbles.push({ x: LF.ox + (t.c + U.rand(0.2, 0.8)) * LF.ts, y: LF.oy + (t.r + U.rand(0.2, 0.8)) * LF.ts, t: 0, r: U.rand(4, 10) }); }
      }
      for (let i = s.bubbles.length - 1; i >= 0; i--) { s.bubbles[i].t += dt; if (s.bubbles[i].t > 0.8) s.bubbles.splice(i, 1); }
    },
    bot(g, p, dt) {
      const s = g.state;
      const seen = g.t - s.waveStart > U.lerp(0.75, 0.2, g.botSkill) + (p.i * 0.07);
      const bad = (t) => !t || t.perm || t.st === 2 || (t.st === 1 && seen);
      const cur = lfTile(s, p.x, p.y);
      p.thinkT -= dt;
      if (!p.tgt || bad(p.tgt) || (p.thinkT <= 0 && !bad(cur) && Math.random() < 0.3)) {
        p.thinkT = U.rand(1.5, 3.5);
        if (s.phase === 'lava' && !bad(cur) && !p.tgt) p.tgt = cur;
        else {
          const opts = [];
          for (const t of s.tiles) {
            if (bad(t)) continue;
            const x = LF.ox + (t.c + 0.5) * LF.ts, y = LF.oy + (t.r + 0.5) * LF.ts;
            let d = U.dist(p.x, p.y, x, y);
            // avoid paths across lava
            let crosses = false;
            for (let k = 1; k < 6; k++) { const u = lfTile(s, U.lerp(p.x, x, k / 6), U.lerp(p.y, y, k / 6)); if (u && (u.st === 2 || u.perm)) { crosses = true; break; } }
            if (crosses) d += 600;
            // prefer tiles with safe neighbours
            for (const u of s.tiles) if (Math.abs(u.c - t.c) + Math.abs(u.r - t.r) === 1 && bad(u)) d += 25;
            opts.push({ t, d: d + Math.random() * 160 * (1 - g.botSkill) });
          }
          opts.sort((a, b) => a.d - b.d);
          const pick = opts[Math.random() < 0.7 + 0.3 * g.botSkill ? 0 : Math.min(opts.length - 1, U.randi(1, 4))];
          p.tgt = pick ? pick.t : cur;
        }
      }
      if (!p.tgt) return { x: 0, y: 0 };
      const tx = LF.ox + (p.tgt.c + 0.5) * LF.ts, ty = LF.oy + (p.tgt.r + 0.5) * LF.ts;
      const mv = g.steer(p, tx, ty, 0.6);
      if (U.dist(p.x, p.y, tx, ty) < 14) { mv.x = 0; mv.y = 0; }
      // shove someone off a safe tile now and then
      const near = g.players.find((q) => q !== p && !q.out && U.dist(p.x, p.y, q.x, q.y) < 90);
      mv.a = !!near && s.phase === 'warn' && g.chance(0.6 * g.botSkill, dt);
      return mv;
    },
    draw(g, c) {
      const s = g.state;
      // molten sea
      const lg = c.createLinearGradient(0, 0, 0, H);
      lg.addColorStop(0, '#3a0800'); lg.addColorStop(0.35, '#b32100'); lg.addColorStop(1, '#ff8a00');
      c.fillStyle = lg; c.fillRect(0, 0, W, H);
      for (let i = 0; i < 5; i++) {
        c.fillStyle = `rgba(255,${150 + i * 20},0,${0.12 + i * 0.03})`;
        c.beginPath(); c.moveTo(0, H);
        for (let x = 0; x <= W; x += 40) c.lineTo(x, 140 + i * 120 + Math.sin(x * 0.012 + g.t * (0.8 + i * 0.35) + i) * 22);
        c.lineTo(W, H); c.closePath(); c.fill();
      }
      for (const b of s.bubbles) {
        const k = b.t / 0.8;
        c.strokeStyle = `rgba(255,240,150,${1 - k})`; c.lineWidth = 2;
        c.beginPath(); c.arc(b.x, b.y, b.r * (0.5 + k), 0, TAU); c.stroke();
      }
      // stone tiles
      const ts = LF.ts;
      const stones = ['#6d5a52', '#7a655b', '#62504a'];
      const blink = s.phase === 'warn' ? Math.sin((g.t - s.waveStart) * (10 + (g.t - s.waveStart) * 14)) > 0 : false;
      for (const t of s.tiles) {
        if (t.st === 2) continue;
        const x = LF.ox + t.c * ts, y = LF.oy + t.r * ts;
        const k = U.easeOutBack(t.rise), inset = 3 + (1 - k) * 20;
        c.fillStyle = '#2a1a16'; c.fillRect(x + inset, y + inset + 8, ts - inset * 2, ts - inset * 2);
        c.fillStyle = stones[t.shade]; c.fillRect(x + inset, y + inset, ts - inset * 2, ts - inset * 2 - 6);
        c.fillStyle = 'rgba(255,255,255,0.12)'; c.fillRect(x + inset, y + inset, ts - inset * 2, 6);
        c.fillStyle = 'rgba(0,0,0,0.12)'; c.fillRect(x + inset + 12 + t.shade * 9, y + inset + 22, 14, 10); c.fillRect(x + inset + 40 - t.shade * 6, y + inset + 40, 10, 8);
        c.strokeStyle = 'rgba(255,140,40,0.35)'; c.lineWidth = 2; c.strokeRect(x + inset - 1, y + inset - 1, ts - inset * 2 + 2, ts - inset * 2 + 8);
        if (t.st === 1) {
          const q = U.clamp((g.t - s.waveStart) / (s.warnT || 1), 0, 1);
          c.fillStyle = blink ? `rgba(255,90,0,${0.35 + q * 0.45})` : `rgba(255,200,0,${0.15 + q * 0.2})`;
          c.fillRect(x + inset, y + inset, ts - inset * 2, ts - inset * 2 - 6);
          c.strokeStyle = `rgba(255,${200 - q * 120},0,0.9)`; c.lineWidth = 2;
          c.beginPath();
          c.moveTo(x + 14, y + 20); c.lineTo(x + 36, y + 34 + q * 6); c.lineTo(x + 30, y + 52); c.moveTo(x + 36, y + 34); c.lineTo(x + 62, y + 30 - q * 8);
          if (q > 0.5) { c.moveTo(x + 50, y + 58); c.lineTo(x + 40, y + 44); }
          c.stroke();
        }
      }
      // heat haze over lava holes
      c.fillStyle = 'rgba(255,220,120,0.06)';
      for (const t of s.tiles) if (t.st === 2) c.fillRect(LF.ox + t.c * ts, LF.oy + t.r * ts + Math.sin(g.t * 6 + t.c) * 3, ts, ts);
      for (const p of byY(g)) {
        drawP(g, c, p, 26, { mood: p.burn > 0 ? 'wow' : (s.phase === 'warn' ? 'wow' : p.dashT > 0 ? 'angry' : 'happy') });
      }
      if (s.phase === 'warn') {
        const q = (g.t - s.waveStart) / s.warnT;
        g.text(c, q < 0.5 ? 'GET READY...' : 'MOVE!', W / 2, 92 + 0 * q, { size: 22, color: q < 0.5 ? '#ffd166' : '#ff6d00' });
      }
      g.vignette(c, 0.45);
    },
  });
  function lfTile(s, x, y) {
    const c = Math.floor((x - LF.ox) / LF.ts), r = Math.floor((y - LF.oy) / LF.ts);
    if (c < 0 || r < 0 || c >= LF.cols || r >= LF.rows) return null;
    return s.tiles[r * LF.cols + c];
  }

  // ===================================================================== 3. METEOR SHOWER
  MM.register({
    id: 'meteor-shower', name: 'Meteor Shower', emoji: '☄️', hue: 275,
    tag: 'Dodge the falling rocks!',
    desc: 'Meteors are raining down on a tiny moon. Watch for their shadows growing on the ground and get out of the way before they land!',
    controls: 'Move · Action = DASH',
    goal: 'Last one not squashed wins!',
    duration: 40, rankBy: 'survival',
    init(g) {
      const s = g.state, A = g.arena;
      s.meteors = []; s.craters = []; s.spawn = 1.2; s.big = 9; s.stars = [];
      for (let i = 0; i < 90; i++) s.stars.push({ x: U.rand(0, W), y: U.rand(0, H), r: U.rand(0.6, 2), tw: U.rand(0, 6) });
      s.rocks = [];
      for (let i = 0; i < 26; i++) s.rocks.push({ x: U.rand(A.x + 30, A.x + A.w - 30), y: U.rand(A.y + 30, A.y + A.h - 30), r: U.rand(10, 34) });
      place(g, g.spawnRing(W / 2, H / 2 + 40, 200), () => ({ thinkT: 0, mv: { x: 0, y: 0 } }));
    },
    update(g, dt) {
      const s = g.state, A = g.arena;
      s.spawn -= dt; s.big -= dt;
      const lvl = Math.min(1.25, g.t / 30);
      if (s.spawn <= 0) {
        s.spawn = Math.max(0.13, U.lerp(0.75, 0.2, lvl)) * U.rand(0.7, 1.3);
        const al = g.alive();
        let tx, ty;
        if (Math.random() < 0.35 + lvl * 0.25 && al.length) { const q = U.choice(al); tx = q.x + U.rand(-60, 60) + q.vx * 0.5; ty = q.y + U.rand(-60, 60) + q.vy * 0.5; }
        else { tx = U.rand(A.x + 30, A.x + A.w - 30); ty = U.rand(A.y + 30, A.y + A.h - 30); }
        s.meteors.push({ x: U.clamp(tx, A.x + 20, A.x + A.w - 20), y: U.clamp(ty, A.y + 20, A.y + A.h - 20), r: U.rand(48, 72) + lvl * 14, t: 0, T: Math.max(0.95, U.lerp(1.8, 1.1, lvl)) * U.rand(0.9, 1.1), seen: 0, rot: U.rand(0, TAU) });
      }
      if (s.big <= 0) {
        s.big = U.rand(6, 9);
        const al = g.alive(); const q = U.choice(al);
        s.meteors.push({ x: U.clamp(q.x + U.rand(-80, 80), A.x + 100, A.x + A.w - 100), y: U.clamp(q.y + U.rand(-60, 60), A.y + 100, A.y + A.h - 100), r: 135, t: 0, T: 2.3, big: true, rot: 0 });
        g.sfx('whoosh');
      }
      for (const p of g.players) {
        if (p.out) continue;
        dash(g, p, dt, 560, 1.4);
        physics(p, dt, 2300, 7.5);
        boxClamp(p, A.x, A.y, A.x + A.w, A.y + A.h, 24, 0.3);
        p.score = g.t;
      }
      bump(g, 26, 0.5);
      for (let i = s.meteors.length - 1; i >= 0; i--) {
        const m = s.meteors[i];
        m.t += dt; m.rot += dt * 3;
        if (m.t >= m.T) {
          s.meteors.splice(i, 1);
          s.craters.push({ x: m.x, y: m.y, r: m.r * 0.75, life: 6 });
          g.fx.burst(m.x, m.y, ['#ffb347', '#ff6a00', '#fff2b3', '#8d6e63'], m.big ? 60 : 22, { speed: m.big ? 520 : 340, life: 0.7, gravity: 300 });
          g.fx.burst(m.x, m.y, ['#6d4c41', '#a1887f'], m.big ? 18 : 8, { speed: 220, life: 1, size: 8, shape: 'square', gravity: 500 });
          g.fx.ring(m.x, m.y, '#ffcc80', m.r * 1.3);
          g.shake(m.big ? 16 : 6); g.sfx(m.big ? 'boom' : 'hit');
          if (m.big) g.flash('#ffe0b2', 0.35);
          for (const p of g.players) {
            if (p.out) continue;
            if (U.dist(p.x, p.y, m.x, m.y) < m.r + 14) {
              g.fx.text(p.x, p.y - 50, 'SQUASHED!', '#ffcc80', 32);
              g.eliminate(p);
            }
          }
        }
      }
      for (let i = s.craters.length - 1; i >= 0; i--) { s.craters[i].life -= dt; if (s.craters[i].life <= 0) s.craters.splice(i, 1); }
    },
    bot(g, p, dt) {
      const s = g.state, A = g.arena;
      p.thinkT -= dt;
      if (p.thinkT > 0) return p.mv;
      const sk = Math.pow(g.botSkill, 2.2); // dodging quality climbs steeply toward Expert
      p.thinkT = U.lerp(0.28, 0.04, sk) * U.rand(0.7, 1.3);
      // each bot notices a meteor's shadow after its own reaction time (Easy: late, and some
      // shadows it never notices until they are huge); Expert sees them at once
      const nm = p.noticed || (p.noticed = new WeakMap());
      const sp = 300, hz = U.lerp(0.35, 1.0, sk);
      const vis = [];
      for (const m of s.meteors) {
        if (!nm.has(m)) nm.set(m, U.lerp(0.75, 0.05, sk) * U.rand(0.7, 1.3) + (Math.random() < U.lerp(0.3, 0, sk) ? 0.5 : 0));
        if (m.t >= nm.get(m)) vis.push(m);
      }
      let best = { x: 0, y: 0 }, bs = 1e18;
      const N = sk > 0.7 ? 16 : 8;
      for (let k = -1; k < N; k++) {
        const dx = k < 0 ? 0 : Math.cos(k * TAU / N), dy = k < 0 ? 0 : Math.sin(k * TAU / N);
        let pen = 0;
        for (const m of vis) {
          const left = m.T - m.t, tt = Math.min(left, hz);
          const px = U.clamp(p.x + dx * sp * tt, A.x + 24, A.x + A.w - 24), py = U.clamp(p.y + dy * sp * tt, A.y + 24, A.y + A.h - 24);
          const d = U.dist(px, py, m.x, m.y), R = m.r + 14 + U.lerp(5, 30, sk);
          if (d < R) pen += (R - d) * (R - d) * (left < hz ? 4 : 1) / (0.3 + left);
          else if (sk > 0.6) pen += Math.max(0, 60 - (d - R)) * 2; // an Expert keeps a safety gap
        }
        const px = p.x + dx * sp * 0.4, py = p.y + dy * sp * 0.4;
        if (px < A.x + 40 || px > A.x + A.w - 40 || py < A.y + 40 || py > A.y + A.h - 40) pen += 2500 * U.lerp(0.4, 1, sk);
        // a good dodger drifts toward open ground away from the other players (meteors aim at people)
        if (sk > 0.5) for (const q of g.players) if (q !== p && !q.out) { const dq = U.dist(px, py, q.x, q.y); if (dq < 220) pen += (220 - dq) * 3 * sk; }
        pen += k < 0 ? 0 : 60;
        pen += Math.random() * 3000 * (1 - sk) * (1 - sk);
        if (pen < bs) { bs = pen; best = { x: dx, y: dy }; }
      }
      // Easy sometimes freezes in panic
      if (sk < 0.6 && bs > 3000 && Math.random() < U.lerp(0.3, 0, sk / 0.6)) best = { x: 0, y: 0 };
      const urgent = vis.some((m) => m.T - m.t < 0.45 && U.dist(p.x, p.y, m.x, m.y) < m.r + 20);
      p.mv = { x: best.x, y: best.y, a: urgent && (best.x || best.y) && p.dashCd <= 0 && Math.random() < U.lerp(0.15, 1, sk) };
      return p.mv;
    },
    draw(g, c) {
      const s = g.state, A = g.arena;
      g.bg(c, '#07031a', '#2a0f4a');
      for (const st of s.stars) { c.globalAlpha = 0.5 + 0.5 * Math.sin(g.t * 2 + st.tw); c.fillStyle = '#fff'; c.fillRect(st.x, st.y, st.r, st.r); }
      c.globalAlpha = 1;
      // distant planet
      const pg = c.createRadialGradient(1100, 120, 10, 1120, 140, 160);
      pg.addColorStop(0, '#ffb3e6'); pg.addColorStop(0.6, '#9c4dcc'); pg.addColorStop(1, 'rgba(60,0,90,0)');
      c.fillStyle = pg; c.beginPath(); c.arc(1120, 140, 160, 0, TAU); c.fill();
      // moon ground
      const mg = c.createLinearGradient(0, A.y, 0, A.y + A.h);
      mg.addColorStop(0, '#8a7a9e'); mg.addColorStop(1, '#5a4a6e');
      c.fillStyle = '#3b2f4d'; U.roundRect(c, A.x - 6, A.y + 4, A.w + 12, A.h + 8, 40); c.fill();
      c.fillStyle = mg; U.roundRect(c, A.x, A.y, A.w, A.h, 36); c.fill();
      c.fillStyle = 'rgba(40,20,60,0.25)';
      for (const r of s.rocks) { c.beginPath(); c.ellipse(r.x, r.y, r.r, r.r * 0.6, 0, 0, TAU); c.fill(); }
      c.fillStyle = 'rgba(255,255,255,0.08)';
      for (const r of s.rocks) { c.beginPath(); c.ellipse(r.x - r.r * 0.2, r.y - r.r * 0.25, r.r * 0.6, r.r * 0.3, 0, 0, TAU); c.fill(); }
      for (const cr of s.craters) {
        c.globalAlpha = Math.min(1, cr.life / 2);
        c.fillStyle = 'rgba(190,175,210,0.5)'; c.beginPath(); c.ellipse(cr.x, cr.y - 4, cr.r * 1.08, cr.r * 0.74, 0, 0, TAU); c.fill();
        c.fillStyle = 'rgba(60,40,80,0.45)'; c.beginPath(); c.ellipse(cr.x, cr.y + 2, cr.r * 0.85, cr.r * 0.55, 0, 0, TAU); c.fill();
        if (cr.life > 4) { c.fillStyle = `rgba(255,140,40,${(cr.life - 4) * 0.35})`; c.beginPath(); c.ellipse(cr.x, cr.y + 2, cr.r * 0.6, cr.r * 0.38, 0, 0, TAU); c.fill(); }
      }
      c.globalAlpha = 1;
      // shadows / warnings
      for (const m of s.meteors) {
        const k = m.t / m.T;
        c.fillStyle = `rgba(20,0,20,${0.15 + k * 0.4})`;
        c.beginPath(); c.ellipse(m.x, m.y, m.r * (0.3 + 0.7 * k), m.r * 0.7 * (0.3 + 0.7 * k), 0, 0, TAU); c.fill();
        c.strokeStyle = `rgba(255,${80 + 100 * (1 - k)},60,${0.5 + 0.5 * Math.sin(g.t * (8 + k * 20))})`;
        c.lineWidth = m.big ? 5 : 3; c.beginPath(); c.ellipse(m.x, m.y, m.r, m.r * 0.7, 0, 0, TAU); c.stroke();
      }
      for (const p of byY(g)) drawP(g, c, p, 24, { mood: p.dashT > 0 ? 'angry' : s.meteors.some((m) => U.dist(m.x, m.y, p.x, p.y) < m.r + 20) ? 'wow' : 'happy' });
      // falling rocks with fiery trails
      for (const m of s.meteors) {
        const k = m.t / m.T, e = k * k;
        const fall = 1 - e;
        const mx = m.x + fall * 380, my = m.y - fall * 640 - 10;
        const rr = (m.big ? 46 : 22) * (0.6 + 0.4 * k);
        const tg = c.createLinearGradient(mx, my, mx + 160, my - 260);
        tg.addColorStop(0, 'rgba(255,220,120,0.9)'); tg.addColorStop(0.4, 'rgba(255,90,0,0.5)'); tg.addColorStop(1, 'rgba(255,40,0,0)');
        c.fillStyle = tg; c.beginPath();
        c.moveTo(mx - rr * 0.85, my - rr * 0.5); c.lineTo(mx + 180, my - 300); c.lineTo(mx + rr * 0.85, my + rr * 0.5); c.closePath(); c.fill();
        c.save(); c.translate(mx, my); c.rotate(m.rot);
        const rg = c.createRadialGradient(-rr * 0.3, -rr * 0.3, 2, 0, 0, rr);
        rg.addColorStop(0, '#ffe0b2'); rg.addColorStop(0.4, '#a1574a'); rg.addColorStop(1, '#3e1f1a');
        c.fillStyle = rg; c.beginPath();
        for (let i = 0; i < 7; i++) { const a = i * TAU / 7, q = rr * (0.85 + 0.15 * Math.sin(i * 2.7)); c.lineTo(Math.cos(a) * q, Math.sin(a) * q); }
        c.closePath(); c.fill(); c.restore();
      }
      g.vignette(c, 0.4);
    },
  });

  // ===================================================================== 4. BUMPER CARS
  MM.register({
    id: 'bumper-cars', name: 'Bumper Cars', emoji: '🚗', hue: 300,
    tag: 'Ram them into the zap walls!',
    desc: 'Drive a bumper car in a neon rink with ELECTRIC walls that slowly close in. Every zap costs a life. Ram the others into the walls!',
    controls: 'Steer · Action = TURBO',
    goal: 'Three zaps and you are out. Last car driving wins!',
    duration: 45, rankBy: 'survival',
    init(g) {
      const s = g.state;
      s.x0 = 40; s.y0 = 96; s.x1 = W - 40; s.y1 = H - 40; s.lights = 0;
      place(g, g.spawnRing(W / 2, H / 2 + 30, 180), (p) => ({ lives: 3, inv: 1, head: 0, zap: 0 }));
      for (const p of g.players) p.head = Math.atan2(H / 2 + 30 - p.y, W / 2 - p.x);
    },
    update(g, dt) {
      const s = g.state;
      const k = Math.min(1, Math.max(0, g.t - 5) / 30);
      s.x0 = 40 + k * 230; s.x1 = W - 40 - k * 230; s.y0 = 96 + k * 95; s.y1 = H - 40 - k * 95;
      s.lights += dt;
      for (const p of g.players) {
        if (p.out) continue;
        p.inv -= dt; p.zap -= dt;
        dash(g, p, dt, 520, 1.5, ['#fff', '#00e5ff']);
        physics(p, dt, 1100, 1.7);
        const sp = Math.hypot(p.vx, p.vy);
        if (sp > 30) { const want = Math.atan2(p.vy, p.vx); p.head += wrapA(want - p.head) * Math.min(1, dt * 6); }
        const R = 32;
        let hit = false;
        if (p.x < s.x0 + R) { p.x = s.x0 + R; p.vx = Math.abs(p.vx) * 0.6 + 380; hit = true; }
        if (p.x > s.x1 - R) { p.x = s.x1 - R; p.vx = -Math.abs(p.vx) * 0.6 - 380; hit = true; }
        if (p.y < s.y0 + R) { p.y = s.y0 + R; p.vy = Math.abs(p.vy) * 0.6 + 380; hit = true; }
        if (p.y > s.y1 - R) { p.y = s.y1 - R; p.vy = -Math.abs(p.vy) * 0.6 - 380; hit = true; }
        if (hit) {
          g.fx.burst(p.x, p.y, ['#00e5ff', '#fff', '#ffee58'], 18, { speed: 340, life: 0.4, gravity: 0, shape: 'star' });
          if (p.inv <= 0) {
            p.lives--; p.inv = 1.3; p.zap = 0.5; p.squish = 0.35;
            g.sfx('zap'); g.shake(10); g.flash('#80f7ff', 0.25);
            if (p.lives <= 0) { g.fx.text(p.x, p.y - 50, 'FRIED!', '#80f7ff', 36); g.eliminate(p); }
            else g.fx.text(p.x, p.y - 50, 'ZAP!', '#ffee58', 30);
          } else g.sfx('blip');
        }
        p.score = p.lives;
      }
      bump(g, 32, 1.5);
    },
    bot(g, p, dt) {
      const s = g.state;
      const R = 32, margin = U.lerp(70, 130, g.botSkill);
      const look = U.lerp(0.25, 0.5, g.botSkill);
      const fx = p.x + p.vx * look, fy = p.y + p.vy * look;
      // danger: about to hit a wall → steer away
      let ax = 0, ay = 0;
      if (fx < s.x0 + R + margin) ax += 1; if (fx > s.x1 - R - margin) ax -= 1;
      if (fy < s.y0 + R + margin) ay += 1; if (fy > s.y1 - R - margin) ay -= 1;
      if ((ax || ay) && Math.random() < 0.5 + 0.5 * g.botSkill) return { x: ax, y: ay, a: false };
      let tgt = null, bd = 1e9;
      for (const q of g.players) {
        if (q === p || q.out) continue;
        const wall = Math.min(q.x - s.x0, s.x1 - q.x, q.y - s.y0, s.y1 - q.y);
        const d = U.dist(p.x, p.y, q.x, q.y) + wall * 0.8;
        if (d < bd) { bd = d; tgt = q; }
      }
      if (!tgt) return { x: 0, y: 0 };
      // push toward the target's nearest wall
      const dl = tgt.x - s.x0, dr = s.x1 - tgt.x, du = tgt.y - s.y0, dd = s.y1 - tgt.y;
      const m = Math.min(dl, dr, du, dd);
      const n = m === dl ? { x: -1, y: 0 } : m === dr ? { x: 1, y: 0 } : m === du ? { x: 0, y: -1 } : { x: 0, y: 1 };
      const bx = tgt.x - n.x * 90, by = tgt.y - n.y * 90;
      const dist = U.dist(p.x, p.y, tgt.x, tgt.y);
      const behind = U.dist(p.x, p.y, bx, by) < 80;
      const mv = behind || dist < 90 ? g.steer(p, tgt.x + n.x * 40, tgt.y + n.y * 40, 0.6) : g.steer(p, bx, by, 0.6);
      // brake when going too fast in the wrong direction
      const vv = U.norm(p.vx, p.vy);
      if (Math.hypot(p.vx, p.vy) > 420 && vv.x * mv.x + vv.y * mv.y < 0.2) { mv.x -= vv.x * 0.6 * g.botSkill; mv.y -= vv.y * 0.6 * g.botSkill; }
      mv.a = (behind || dist < 160) && g.chance(1.2 * g.botSkill, dt);
      return mv;
    },
    hudText(g, p) { return heartText(p.lives); },
    draw(g, c) {
      const s = g.state;
      g.bg(c, '#12002b', '#2c0047');
      // rink floor
      const fg = c.createRadialGradient(W / 2, H / 2, 40, W / 2, H / 2, 700);
      fg.addColorStop(0, '#3a1466'); fg.addColorStop(1, '#170530');
      c.fillStyle = fg; c.fillRect(40, 96, W - 80, H - 136);
      // moving disco spots
      for (let i = 0; i < 6; i++) {
        const a = s.lights * (0.4 + i * 0.13) + i;
        const x = W / 2 + Math.cos(a) * 420 * Math.sin(i + s.lights * 0.2), y = H / 2 + 40 + Math.sin(a * 1.3) * 220;
        const cols = ['255,0,170', '0,229,255', '255,238,88', '118,255,3', '255,110,64', '170,0,255'];
        const rg = c.createRadialGradient(x, y, 5, x, y, 130);
        rg.addColorStop(0, `rgba(${cols[i]},0.25)`); rg.addColorStop(1, `rgba(${cols[i]},0)`);
        c.fillStyle = rg; c.beginPath(); c.arc(x, y, 130, 0, TAU); c.fill();
      }
      c.strokeStyle = 'rgba(0,229,255,0.12)'; c.lineWidth = 2; c.beginPath();
      for (let x = 40; x <= W - 40; x += 60) { c.moveTo(x, 96); c.lineTo(x, H - 40); }
      for (let y = 96; y <= H - 40; y += 60) { c.moveTo(40, y); c.lineTo(W - 40, y); }
      c.stroke();
      // the outside of the shrinking rink: dark hazard
      c.fillStyle = 'rgba(5,0,15,0.72)';
      c.fillRect(0, 0, W, s.y0); c.fillRect(0, s.y1, W, H - s.y1); c.fillRect(0, s.y0, s.x0, s.y1 - s.y0); c.fillRect(s.x1, s.y0, W - s.x1, s.y1 - s.y0);
      // spikes
      c.fillStyle = '#b0bec5';
      c.beginPath();
      for (let x = s.x0; x < s.x1; x += 26) { c.moveTo(x, s.y0); c.lineTo(x + 13, s.y0 + 14); c.lineTo(x + 26, s.y0); c.moveTo(x, s.y1); c.lineTo(x + 13, s.y1 - 14); c.lineTo(x + 26, s.y1); }
      for (let y = s.y0; y < s.y1; y += 26) { c.moveTo(s.x0, y); c.lineTo(s.x0 + 14, y + 13); c.lineTo(s.x0, y + 26); c.moveTo(s.x1, y); c.lineTo(s.x1 - 14, y + 13); c.lineTo(s.x1, y + 26); }
      c.fill();
      // electric arcs
      c.strokeStyle = `rgba(0,229,255,${0.6 + 0.4 * Math.random()})`; c.lineWidth = 3;
      c.beginPath();
      const zig = (x0, y0, x1, y1) => { const n = 24; c.moveTo(x0, y0); for (let i = 1; i <= n; i++) { const t = i / n; c.lineTo(U.lerp(x0, x1, t) + (y0 === y1 ? 0 : U.rand(-6, 6)), U.lerp(y0, y1, t) + (y0 === y1 ? U.rand(-6, 6) : 0)); } };
      zig(s.x0, s.y0, s.x1, s.y0); zig(s.x1, s.y0, s.x1, s.y1); zig(s.x1, s.y1, s.x0, s.y1); zig(s.x0, s.y1, s.x0, s.y0);
      c.stroke();
      c.strokeStyle = 'rgba(255,255,255,0.85)'; c.lineWidth = 1.5; c.strokeRect(s.x0, s.y0, s.x1 - s.x0, s.y1 - s.y0);
      for (const p of byY(g)) {
        if (p.inv > 0 && Math.sin(g.t * 40) > 0.3) c.globalAlpha = 0.45;
        // car body
        c.save(); c.translate(p.x, p.y + 6); c.rotate(p.head);
        c.fillStyle = 'rgba(0,0,0,0.35)'; U.roundRect(c, -38, -26, 78, 60, 24); c.fill();
        c.fillStyle = '#1b1b24'; U.roundRect(c, -40, -30, 80, 60, 26); c.fill();
        const cg = c.createLinearGradient(0, -26, 0, 26);
        cg.addColorStop(0, p.color.light); cg.addColorStop(0.5, p.color.main); cg.addColorStop(1, p.color.dark);
        c.fillStyle = cg; U.roundRect(c, -34, -24, 68, 48, 20); c.fill();
        c.fillStyle = 'rgba(255,255,255,0.85)'; c.beginPath(); c.arc(30, -14, 5, 0, TAU); c.arc(30, 14, 5, 0, TAU); c.fill();
        c.fillStyle = p.color.dark; U.roundRect(c, -30, -8, 14, 16, 5); c.fill();
        c.restore();
        // pole + spark
        c.strokeStyle = '#ccc'; c.lineWidth = 3; c.beginPath(); c.moveTo(p.x - 10, p.y - 8); c.lineTo(p.x - 18, p.y - 62); c.stroke();
        c.fillStyle = Math.random() < 0.5 ? '#fff' : '#00e5ff'; c.beginPath(); c.arc(p.x - 18, p.y - 64, 3 + Math.random() * 3, 0, TAU); c.fill();
        g.blob(c, p, p.x + 2, p.y - 4, 19, { shadow: false, feet: false, look: { x: Math.cos(p.head), y: Math.sin(p.head) }, mood: p.zap > 0 ? 'dizzy' : p.dashT > 0 ? 'angry' : 'grin', squash: p.squish * Math.sin(g.t * 40) * 0.5 });
        if (p.zap > 0) { c.strokeStyle = '#ffee58'; c.lineWidth = 2; c.beginPath(); for (let i = 0; i < 4; i++) { const a = U.rand(0, TAU); c.moveTo(p.x, p.y); c.lineTo(p.x + Math.cos(a) * 46, p.y + Math.sin(a) * 46); } c.stroke(); }
        c.globalAlpha = 1;
        hearts(c, p.x, p.y - 44, p.lives, 3, 6);
      }
      g.vignette(c, 0.35);
    },
  });

  // ===================================================================== 5. SNOWBALL FIGHT
  MM.register({
    id: 'snowball-fight', name: 'Snowball Fight', emoji: '❄️', hue: 200,
    tag: 'Splat! Freeze! Repeat!',
    desc: 'Throw snowballs the way you are facing. Every hit scores a point and freezes your target for a moment. Hide behind snow piles!',
    controls: 'Move (aim) · Action = THROW',
    goal: 'Most hits when time runs out wins!',
    duration: 35, rankBy: 'score',
    init(g) {
      const s = g.state;
      s.balls = []; s.flakes = [];
      for (let i = 0; i < 70; i++) s.flakes.push({ x: U.rand(0, W), y: U.rand(0, H), v: U.rand(30, 80), r: U.rand(1.5, 3.5), ph: U.rand(0, 6) });
      s.piles = [[330, 260, 50], [950, 260, 50], [640, 390, 60], [330, 550, 48], [950, 550, 48], [640, 600, 34], [640, 180, 34]].map(([x, y, r]) => ({ x, y, r, max: r }));
      s.trees = [];
      for (let x = 20; x < W; x += 70) s.trees.push({ x: x + U.rand(-10, 10), y: H + 4, s: U.rand(0.5, 0.75) });
      place(g, g.spawnRing(W / 2, H / 2 + 40, 270), (p) => ({ cd: 0, frozen: 0, throwT: 0, aimErr: 0, hits: 0 }));
      for (const p of g.players) { const n = U.norm(W / 2 - p.x, H / 2 - p.y); p.fdx = n.x; p.fdy = n.y; }
    },
    update(g, dt) {
      const s = g.state, A = g.arena;
      for (const f of s.flakes) { f.y += f.v * dt; f.x += Math.sin(g.t + f.ph) * 20 * dt; if (f.y > H) { f.y = -5; f.x = U.rand(0, W); } }
      for (const pl of s.piles) pl.r = Math.min(pl.max, pl.r + dt * 1.5);
      for (const p of g.players) {
        p.cd -= dt; p.throwT -= dt; p.frozen -= dt;
        if (p.frozen > 0) { const d = Math.exp(-6 * dt); p.vx *= d; p.vy *= d; p.x += p.vx * dt; p.y += p.vy * dt; }
        else physics(p, dt, 2100, 7);
        boxClamp(p, A.x, A.y, A.x + A.w, A.y + A.h, 26, 0.3);
        for (const pl of s.piles) {
          if (pl.r < 16) continue;
          const d = U.dist(p.x, p.y, pl.x, pl.y), m = pl.r * 0.85 + 24;
          if (d < m && d > 0) { const n = U.norm(p.x - pl.x, p.y - pl.y); p.x = pl.x + n.x * m; p.y = pl.y + n.y * m; }
        }
        if (p.in.ap && p.cd <= 0 && p.frozen <= 0) {
          p.cd = 0.5; p.throwT = 0.2;
          s.balls.push({ x: p.x + p.fdx * 30, y: p.y + p.fdy * 30, vx: p.fdx * 780 + p.vx * 0.3, vy: p.fdy * 780 + p.vy * 0.3, life: 0.85, max: 0.85, from: p });
          g.sfx('shoot'); p.squish = 0.15;
        }
      }
      bump(g, 26, 0.4);
      for (let i = s.balls.length - 1; i >= 0; i--) {
        const b = s.balls[i];
        b.x += b.vx * dt; b.y += b.vy * dt; b.life -= dt;
        let dead = b.life <= 0 || b.x < A.x || b.x > A.x + A.w || b.y < A.y || b.y > A.y + A.h;
        if (!dead) for (const pl of s.piles) {
          if (pl.r >= 16 && U.dist(b.x, b.y, pl.x, pl.y) < pl.r * 0.9) { pl.r = Math.max(8, pl.r - 6); dead = true; g.sfx('pop'); g.fx.burst(b.x, b.y, ['#fff', '#e3f2fd'], 10, { speed: 180, life: 0.4, gravity: 300 }); break; }
        }
        if (!dead) for (const q of g.players) {
          if (q === b.from || q.frozen > 0) continue;
          if (U.dist(b.x, b.y, q.x, q.y) < 34) {
            dead = true;
            q.frozen = 0.9; q.vx += b.vx * 0.35; q.vy += b.vy * 0.35; q.squish = 0.3;
            g.addScore(b.from, 1, { x: q.x, y: q.y - 60 });
            g.fx.burst(b.x, b.y, ['#fff', '#bbdefb', '#e1f5fe'], 22, { speed: 300, life: 0.5, gravity: 250 });
            g.fx.sparkle(q.x, q.y, '#b3e5fc', 8);
            g.sfx('hit'); g.shake(6);
            break;
          }
        }
        if (dead) { if (b.life <= 0) g.fx.burst(b.x, b.y, '#fff', 5, { speed: 90, life: 0.3, gravity: 200 }); s.balls.splice(i, 1); }
      }
    },
    bot(g, p, dt) {
      const s = g.state, A = g.arena;
      if (p.frozen > 0) return { x: 0, y: 0 };
      const los = (q) => { for (const pl of s.piles) if (pl.r >= 16 && segDist(p.x, p.y, q.x, q.y, pl.x, pl.y) < pl.r * 0.9) return false; return true; };
      let tgt = null, bd = 1e9;
      for (const q of g.players) {
        if (q === p) continue;
        const d = U.dist(p.x, p.y, q.x, q.y) + (q.frozen > 0 ? 300 : 0) + (los(q) ? 0 : 250) - q.score * 15 * g.botSkill;
        if (d < bd) { bd = d; tgt = q; }
      }
      if (!tgt) return { x: 0, y: 0 };
      const d = U.dist(p.x, p.y, tgt.x, tgt.y);
      if (p.cd <= 0 && tgt.frozen <= 0.15 && d < 620 && los(tgt) && g.chance(1 + 3 * g.botSkill, dt)) {
        const tt = d / 780 * g.botSkill;
        const a = Math.atan2(tgt.y + tgt.vy * tt - p.y, tgt.x + tgt.vx * tt - p.x) + U.rand(-1, 1) * (1 - g.botSkill) * 0.35;
        return { x: Math.cos(a), y: Math.sin(a), a: true };
      }
      // dodge incoming snowballs
      for (const b of s.balls) {
        if (b.from === p) continue;
        const rx = p.x - b.x, ry = p.y - b.y;
        const v = Math.hypot(b.vx, b.vy), along = (rx * b.vx + ry * b.vy) / v;
        if (along > 0 && along < 260 * g.botSkill) {
          const perp = (rx * b.vy - ry * b.vx) / v;
          if (Math.abs(perp) < 45 && Math.random() < g.botSkill) { const sg = perp >= 0 ? 1 : -1; return { x: b.vy / v * sg, y: -b.vx / v * sg }; }
        }
      }
      // keep a throwing distance, strafe
      const want = 300;
      const n = U.norm(tgt.x - p.x, tgt.y - p.y);
      const k = d > want + 60 ? 1 : d < want - 60 ? -1 : 0;
      const sg = Math.sin(g.t * 0.9 + p.i * 2) > 0 ? 1 : -1;
      let mx = n.x * k + -n.y * sg * 0.8, my = n.y * k + n.x * sg * 0.8;
      // stay off walls
      if (p.x < A.x + 90) mx += 1; if (p.x > A.x + A.w - 90) mx -= 1; if (p.y < A.y + 90) my += 1; if (p.y > A.y + A.h - 90) my -= 1;
      const m = U.norm(mx, my);
      return g.steer(p, p.x + m.x * 100, p.y + m.y * 100, 0.6);
    },
    draw(g, c) {
      const s = g.state, A = g.arena;
      g.bg(c, '#9fc6ee', '#eef6ff');
      // soft snow drifts
      for (let i = 0; i < 4; i++) {
        c.fillStyle = `rgba(255,255,255,${0.35 + i * 0.12})`;
        c.beginPath(); c.moveTo(0, H);
        for (let x = 0; x <= W; x += 40) c.lineTo(x, 120 + i * 150 + Math.sin(x * 0.006 + i * 1.7) * 30);
        c.lineTo(W, H); c.closePath(); c.fill();
      }
      c.strokeStyle = 'rgba(120,160,210,0.5)'; c.lineWidth = 4; U.roundRect(c, A.x, A.y, A.w, A.h, 30); c.stroke();
      // footprints-ish sparkles
      for (let i = 0; i < 30; i++) {
        const x = (i * 197) % A.w + A.x, y = (i * 131) % A.h + A.y;
        const tw = Math.sin(g.t * 3 + i);
        if (tw > 0.7) { c.fillStyle = '#fff'; c.beginPath(); c.arc(x, y, 2 + tw * 2, 0, TAU); c.fill(); }
      }
      // piles
      for (const pl of s.piles) {
        if (pl.r < 10) continue;
        c.fillStyle = 'rgba(70,110,170,0.25)'; c.beginPath(); c.ellipse(pl.x + 6, pl.y + pl.r * 0.4, pl.r * 1.05, pl.r * 0.45, 0, 0, TAU); c.fill();
        const pg = c.createRadialGradient(pl.x - pl.r * 0.3, pl.y - pl.r * 0.5, 4, pl.x, pl.y, pl.r * 1.1);
        pg.addColorStop(0, '#ffffff'); pg.addColorStop(0.7, '#e3eefc'); pg.addColorStop(1, '#a9c4e8');
        c.fillStyle = pg;
        c.beginPath(); c.ellipse(pl.x, pl.y, pl.r, pl.r * 0.75, 0, Math.PI, 0); c.ellipse(pl.x, pl.y, pl.r, pl.r * 0.35, 0, 0, Math.PI); c.fill();
      }
      // players
      for (const p of g.players.slice().sort((a, b) => a.y - b.y)) {
        // aim arrow
        if (p.frozen <= 0) {
          c.fillStyle = p.color.main; c.globalAlpha = 0.85;
          const ax = p.x + p.fdx * 44, ay = p.y + p.fdy * 44, a = Math.atan2(p.fdy, p.fdx);
          c.beginPath(); c.moveTo(ax + Math.cos(a) * 12, ay + Math.sin(a) * 12); c.lineTo(ax + Math.cos(a + 2.4) * 10, ay + Math.sin(a + 2.4) * 10); c.lineTo(ax + Math.cos(a - 2.4) * 10, ay + Math.sin(a - 2.4) * 10); c.fill();
          c.globalAlpha = 1;
        }
        drawP(g, c, p, 26, { look: { x: p.fdx, y: p.fdy }, mood: p.frozen > 0 ? 'dizzy' : p.throwT > 0 ? 'grin' : 'happy', squash: p.throwT > 0 ? -0.12 : p.squish * Math.sin(g.t * 40) * 0.6 });
        // beanie
        c.fillStyle = p.color.dark; c.beginPath(); c.arc(p.x, p.y - 14, 22, Math.PI * 1.08, Math.PI * 1.92); c.fill();
        c.fillStyle = '#fff'; c.beginPath(); c.arc(p.x, p.y - 38, 6, 0, TAU); c.fill();
        if (p.frozen > 0) {
          c.fillStyle = 'rgba(180,230,255,0.55)'; U.roundRect(c, p.x - 34, p.y - 36, 68, 68, 12); c.fill();
          c.strokeStyle = 'rgba(255,255,255,0.9)'; c.lineWidth = 3; c.stroke();
          c.beginPath(); c.moveTo(p.x - 24, p.y - 20); c.lineTo(p.x - 10, p.y - 30); c.stroke();
        }
        cdArc(c, p.x, p.y + 42, p.cd / 0.5, p.color.dark);
      }
      // snowballs (with a little arc)
      for (const b of s.balls) {
        const k = 1 - b.life / b.max, z = Math.sin(k * Math.PI) * 26;
        c.fillStyle = 'rgba(60,90,140,0.25)'; c.beginPath(); c.ellipse(b.x, b.y + 8, 9, 4, 0, 0, TAU); c.fill();
        c.fillStyle = b.from.color.main; c.globalAlpha = 0.35; c.beginPath(); c.arc(b.x - b.vx * 0.02, b.y - z - b.vy * 0.02, 7, 0, TAU); c.fill(); c.globalAlpha = 1;
        c.fillStyle = '#fff'; c.beginPath(); c.arc(b.x, b.y - z, 10, 0, TAU); c.fill();
        c.strokeStyle = '#6f8fb8'; c.lineWidth = 2; c.stroke();
        c.fillStyle = '#dbe8f7'; c.beginPath(); c.arc(b.x + 3, b.y - z + 3, 4, 0, TAU); c.fill();
      }
      // trees front border + snowfall
      for (const t of s.trees) {
        c.fillStyle = '#2e7d5b';
        c.beginPath(); c.moveTo(t.x, t.y - 60 * t.s); c.lineTo(t.x - 26 * t.s, t.y); c.lineTo(t.x + 26 * t.s, t.y); c.fill();
        c.fillStyle = '#fff'; c.beginPath(); c.moveTo(t.x, t.y - 60 * t.s); c.lineTo(t.x - 10 * t.s, t.y - 38 * t.s); c.lineTo(t.x + 10 * t.s, t.y - 38 * t.s); c.fill();
      }
      c.fillStyle = 'rgba(255,255,255,0.9)';
      c.beginPath(); for (const f of s.flakes) { c.moveTo(f.x + f.r, f.y); c.arc(f.x, f.y, f.r, 0, TAU); } c.fill();
      g.vignette(c, 0.25);
    },
  });
  function segDist(ax, ay, bx, by, px, py) {
    const dx = bx - ax, dy = by - ay, l = dx * dx + dy * dy || 1;
    const t = U.clamp(((px - ax) * dx + (py - ay) * dy) / l, 0, 1);
    return Math.hypot(ax + dx * t - px, ay + dy * t - py);
  }

  // ===================================================================== 6. LASER JUMP
  MM.register({
    id: 'laser-jump', name: 'Laser Jump', emoji: '⚡', hue: 330,
    tag: 'Jump the sweeping lasers!',
    desc: 'Laser beams sweep around the reactor floor, faster and faster. Press action to jump right as one reaches you. Watch out when they REVERSE!',
    controls: 'Move · Action = JUMP',
    goal: 'Last one not zapped wins!',
    duration: 45, rankBy: 'survival',
    init(g) {
      const s = g.state;
      s.cx = W / 2; s.cy = H / 2 + 40; s.R = 268; s.w = 1.5; s.dir = 1; s.flipT = U.rand(13, 16); s.warn = 0;
      place(g, g.spawnRing(s.cx, s.cy, 170, -Math.PI * 0.5 + 0.4), () => ({ z: 0, vz: 0, lead: 0.11, land: 0 }));
      const a0 = -Math.PI * 0.5 + 0.4 + 0.5;
      s.beams = [{ a: a0, prev: a0 }];
    },
    update(g, dt) {
      const s = g.state;
      s.w = Math.min(3.6, 1.5 + g.t * 0.055);
      if (s.beams.length === 1 && g.t > 11) { s.beams.push({ a: s.beams[0].a + Math.PI, prev: s.beams[0].a + Math.PI }); g.sfx('zap'); g.fx.text(s.cx, s.cy - 90, 'DOUBLE BEAM!', '#ff4fd8', 34); }
      if (s.beams.length === 2 && g.t > 26) { s.beams.push({ a: s.beams[0].a + Math.PI / 2, prev: s.beams[0].a + Math.PI / 2 }); g.sfx('zap'); g.fx.text(s.cx, s.cy - 90, 'TRIPLE BEAM!', '#ff4fd8', 34); }
      s.flipT -= dt;
      if (s.flipT < 0.9 && s.warn <= 0) { s.warn = 0.9; g.sfx('ding'); g.fx.text(s.cx, s.cy - 60, 'REVERSE!', '#ffffff', 40); }
      if (s.warn > 0) { s.warn -= dt; }
      if (s.flipT <= 0) { s.dir = -s.dir; s.flipT = U.rand(7, 11); s.warn = 0; g.shake(5); }
      for (const b of s.beams) { b.prev = b.a; b.a += s.w * s.dir * dt; }
      for (const p of g.players) {
        if (p.out) continue;
        physics(p, dt, 1500, 6);
        const d = U.dist(p.x, p.y, s.cx, s.cy), n = U.norm(p.x - s.cx, p.y - s.cy);
        if (d < 82) { p.x = s.cx + n.x * 82; p.y = s.cy + n.y * 82; }
        if (d > s.R - 24) { p.x = s.cx + n.x * (s.R - 24); p.y = s.cy + n.y * (s.R - 24); p.vx *= 0.5; p.vy *= 0.5; }
        p.land -= dt;
        if (p.z <= 0 && p.in.ap && p.land <= 0) { p.vz = 760; p.squish = -0.25; g.sfx('jump'); g.fx.burst(p.x, p.y + 20, ['#80deea', '#fff'], 6, { speed: 120, life: 0.3, gravity: 0 }); }
        if (p.z > 0 || p.vz > 0) {
          p.vz -= 2400 * dt; p.z += p.vz * dt;
          if (p.z <= 0) { p.z = 0; p.vz = 0; p.land = 0.08; p.squish = 0.3; g.fx.burst(p.x, p.y + 24, ['#80deea'], 5, { speed: 100, life: 0.25, gravity: 0 }); }
        }
        // swept beam test
        const pa = Math.atan2(p.y - s.cy, p.x - s.cx);
        const pd = U.dist(p.x, p.y, s.cx, s.cy);
        const half = 20 / Math.max(60, pd);
        for (const b of s.beams) {
          const d0 = wrapA(b.prev - pa), d1 = wrapA(b.a - pa);
          const crossed = (Math.abs(d1) < half) || (Math.sign(d0) !== Math.sign(d1) && Math.abs(d0) < 1 && Math.abs(d1) < 1);
          if (crossed) {
            if (p.z < 22) {
              g.fx.burst(p.x, p.y, ['#ff4fd8', '#fff', '#ff80ab'], 30, { speed: 380, life: 0.5, gravity: 0, shape: 'star' });
              g.fx.text(p.x, p.y - 50, 'ZAPPED!', '#ff80ab', 34); g.sfx('zap'); g.flash('#ff4fd8', 0.2);
              g.eliminate(p); break;
            } else if (!p.cleared || p.cleared < g.t - 0.3) { p.cleared = g.t; g.fx.sparkle(p.x, p.y - p.z, '#ffe27a', 5); }
          }
        }
        p.score = g.t;
      }
      bump(g, 24, 0.5, (p) => p.z > 10);
    },
    bot(g, p, dt) {
      const s = g.state;
      const pa = Math.atan2(p.y - s.cy, p.x - s.cx);
      const half = 20 / Math.max(60, U.dist(p.x, p.y, s.cx, s.cy));
      let tmin = 1e9;
      for (const b of s.beams) {
        let d = s.dir > 0 ? pa - b.a : b.a - pa;
        d = ((d % TAU) + TAU) % TAU;
        tmin = Math.min(tmin, (d - half - 0.04) / s.w);
      }
      if (tmin > 0.8 || p.z > 0) {
        p.lead = 0.11 + U.rand(-1, 1) * (0.025 + (1 - g.botSkill) * 0.1);
        if (g.t > 7 && Math.random() < 0.05 * (1.3 - g.botSkill)) p.lead = Math.random() < 0.5 ? -1 : 0.7;
      }
      let jump = false;
      if (p.z <= 0 && p.land <= 0 && tmin < p.lead) jump = true;
      if (!p.wander || g.chance(0.4, dt)) { const a = U.rand(0, TAU), r = U.rand(110, s.R - 50); p.wander = { x: s.cx + Math.cos(a) * r, y: s.cy + Math.sin(a) * r }; }
      const mv = g.steer(p, p.wander.x, p.wander.y, 0.5);
      return { x: mv.x * 0.5, y: mv.y * 0.5, a: jump };
    },
    draw(g, c) {
      const s = g.state;
      g.bg(c, '#04101c', '#0b2236');
      // station ribs
      c.strokeStyle = 'rgba(0,229,255,0.08)'; c.lineWidth = 2;
      for (let i = 0; i < 12; i++) { const a = i * TAU / 12 + g.t * 0.05; c.beginPath(); c.moveTo(s.cx, s.cy); c.lineTo(s.cx + Math.cos(a) * 900, s.cy + Math.sin(a) * 900); c.stroke(); }
      for (let r = 320; r < 900; r += 90) { c.beginPath(); c.arc(s.cx, s.cy, r + (g.t * 30) % 90, 0, TAU); c.stroke(); }
      // platform
      c.fillStyle = '#02070d'; c.beginPath(); c.ellipse(s.cx, s.cy + 22, s.R + 12, s.R + 6, 0, 0, TAU); c.fill();
      const pg = c.createRadialGradient(s.cx, s.cy, 40, s.cx, s.cy, s.R);
      pg.addColorStop(0, '#1f3b4d'); pg.addColorStop(0.8, '#14283a'); pg.addColorStop(1, '#0d1c2a');
      c.fillStyle = pg; c.beginPath(); c.arc(s.cx, s.cy, s.R, 0, TAU); c.fill();
      c.strokeStyle = 'rgba(128,222,234,0.12)'; c.lineWidth = 2;
      for (let r = 100; r < s.R; r += 45) { c.beginPath(); c.arc(s.cx, s.cy, r, 0, TAU); c.stroke(); }
      c.strokeStyle = s.warn > 0 && Math.sin(g.t * 30) > 0 ? '#fff' : '#00e5ff'; c.lineWidth = 6; c.beginPath(); c.arc(s.cx, s.cy, s.R, 0, TAU); c.stroke();
      // direction chevrons on the rim
      c.fillStyle = 'rgba(255,79,216,0.5)';
      for (let i = 0; i < 16; i++) {
        const a = i * TAU / 16 + s.beams[0].a * 0.25, r = s.R + 0;
        c.save(); c.translate(s.cx + Math.cos(a) * r, s.cy + Math.sin(a) * r); c.rotate(a + (s.dir > 0 ? Math.PI / 2 : -Math.PI / 2));
        c.beginPath(); c.moveTo(6, 0); c.lineTo(-4, -5); c.lineTo(-4, 5); c.fill(); c.restore();
      }
      // beams (drawn under players that are in the air, over the floor)
      const bw = 10;
      for (const b of s.beams) {
        const ca = Math.cos(b.a), sa = Math.sin(b.a);
        // afterglow wedge
        c.fillStyle = s.warn > 0 ? 'rgba(255,255,255,0.12)' : 'rgba(255,40,200,0.14)';
        c.beginPath(); c.moveTo(s.cx, s.cy); c.arc(s.cx, s.cy, s.R, b.a - 0.35 * s.dir, b.a, s.dir < 0); c.closePath(); c.fill();
        c.lineCap = 'round';
        c.strokeStyle = 'rgba(255,40,200,0.35)'; c.lineWidth = bw * 2.4;
        c.beginPath(); c.moveTo(s.cx + ca * 60, s.cy + sa * 60); c.lineTo(s.cx + ca * s.R, s.cy + sa * s.R); c.stroke();
        c.strokeStyle = '#ff4fd8'; c.lineWidth = bw;
        c.stroke();
        c.strokeStyle = '#fff'; c.lineWidth = 3; c.stroke();
        c.fillStyle = '#fff'; c.beginPath(); c.arc(s.cx + ca * s.R, s.cy + sa * s.R, 8 + Math.random() * 4, 0, TAU); c.fill();
      }
      // core
      const k = 1 + 0.08 * Math.sin(g.t * 10);
      const cg = c.createRadialGradient(s.cx, s.cy, 5, s.cx, s.cy, 70 * k);
      cg.addColorStop(0, '#ffffff'); cg.addColorStop(0.3, '#ff80df'); cg.addColorStop(0.7, '#9c27b0'); cg.addColorStop(1, 'rgba(80,0,120,0)');
      c.fillStyle = cg; c.beginPath(); c.arc(s.cx, s.cy, 70 * k, 0, TAU); c.fill();
      c.strokeStyle = '#80deea'; c.lineWidth = 4; c.beginPath(); c.arc(s.cx, s.cy, 54, g.t * 3, g.t * 3 + 4); c.stroke();
      for (const p of byY(g)) {
        drawP(g, c, p, 24, { z: p.z, mood: p.z > 0 ? 'grin' : 'happy', squash: p.z > 0 ? -0.12 : p.squish * Math.sin(g.t * 30) * 0.5 });
      }
      g.vignette(c, 0.5);
    },
  });

  // ===================================================================== 7. KING OF THE HILL
  MM.register({
    id: 'king-of-the-hill', name: 'King of the Hill', emoji: '👑', hue: 40,
    tag: 'Hold the golden zone!',
    desc: 'A golden zone appears on the sky island and keeps moving. Stand in it ALONE to score every second. Dash to shove others out!',
    controls: 'Move · Action = SHOVE DASH',
    goal: 'Most seconds as king wins!',
    duration: 40, rankBy: 'score',
    init(g) {
      const s = g.state;
      s.zone = { x: W / 2, y: H / 2 + 40, r: 105 }; s.next = null; s.moveT = 7; s.king = null; s.clouds = [];
      for (let i = 0; i < 8; i++) s.clouds.push({ x: U.rand(0, W), y: U.rand(80, H), s: U.rand(0.6, 1.4), v: U.rand(10, 30) });
      s.flowers = [];
      for (let i = 0; i < 60; i++) s.flowers.push({ x: U.rand(90, W - 90), y: U.rand(140, H - 70), c: U.choice(['#ff8fab', '#fff', '#ffd166', '#cdb4db']) });
      place(g, g.spawnRing(W / 2, H / 2 + 40, 260), () => ({ tick: 0, stun: 0 }));
    },
    update(g, dt) {
      const s = g.state, A = g.arena;
      for (const cl of s.clouds) { cl.x += cl.v * dt; if (cl.x > W + 150) cl.x = -150; }
      s.moveT -= dt;
      if (s.moveT < 1.6 && !s.next) {
        let x, y, tries = 0;
        do { x = U.rand(A.x + 170, A.x + A.w - 170); y = U.rand(A.y + 130, A.y + A.h - 110); } while (U.dist(x, y, s.zone.x, s.zone.y) < 360 && ++tries < 30);
        s.next = { x, y }; g.sfx('ding');
      }
      if (s.moveT <= 0) {
        s.zone.x = s.next.x; s.zone.y = s.next.y; s.zone.r = Math.max(80, 105 - g.t * 0.6); s.next = null; s.moveT = U.rand(5.5, 7.5);
        g.fx.ring(s.zone.x, s.zone.y, '#ffd166', 160); g.fx.sparkle(s.zone.x, s.zone.y, '#fff3b0', 20); g.sfx('whoosh');
      }
      for (const p of g.players) {
        p.stun -= dt;
        if (p.stun > 0) { p.dashCd -= dt; const d = Math.exp(-3 * dt); p.vx *= d; p.vy *= d; p.x += p.vx * dt; p.y += p.vy * dt; }
        else { dash(g, p, dt, 820, 1.0); physics(p, dt, 1900, 4.6); }
        boxClamp(p, A.x + 20, A.y + 20, A.x + A.w - 20, A.y + A.h - 20, 28, 0.5);
      }
      bump(g, 30, 1.3);
      for (const p of g.players) {
        if (p.dashT <= 0) continue;
        for (const q of g.players) {
          if (q === p || q.stun > 0 || U.dist(p.x, p.y, q.x, q.y) > 66) continue;
          const n = U.norm(q.x - p.x, q.y - p.y);
          q.vx += n.x * 760; q.vy += n.y * 760; q.stun = 0.6; p.dashT = 0;
          g.fx.burst(q.x, q.y, ['#fff', '#ffd166'], 14, { speed: 300, life: 0.4, gravity: 0, shape: 'star' });
          g.fx.text(q.x, q.y - 50, 'SHOVED!', '#fff3b0', 24); g.sfx('hit'); g.shake(7);
        }
      }
      const inside = g.players.filter((p) => U.dist(p.x, p.y, s.zone.x, s.zone.y) < s.zone.r);
      s.king = inside.length === 1 ? inside[0] : null;
      s.contested = inside.length > 1;
      if (s.king) {
        const p = s.king;
        p.score += dt; p.tick += dt;
        if (p.tick >= 1) { p.tick -= 1; g.fx.text(p.x, p.y - 60, '+1', p.color.light, 26); g.sfx('coin'); g.fx.sparkle(p.x, p.y - 30, '#ffe27a', 6); }
      }
    },
    bot(g, p, dt) {
      const s = g.state;
      let tx = s.zone.x, ty = s.zone.y;
      if (s.next && s.moveT < 0.4 + g.botSkill * 0.9) { tx = s.next.x; ty = s.next.y; }
      // offset so bots don't all sit on the exact same pixel
      tx += Math.cos(p.i * 1.7) * 30; ty += Math.sin(p.i * 1.7) * 30;
      const mv = g.steer(p, tx, ty, 0.8);
      const dz = U.dist(p.x, p.y, s.zone.x, s.zone.y);
      if (dz < 30) { mv.x *= 0.3; mv.y *= 0.3; }
      let rival = null, rd = 1e9;
      for (const q of g.players) if (q !== p && U.dist(q.x, q.y, s.zone.x, s.zone.y) < s.zone.r + 30) { const d = U.dist(p.x, p.y, q.x, q.y); if (d < rd) { rd = d; rival = q; } }
      if (rival && rd < 150 && p.dashCd <= 0 && g.chance(1 + 2.5 * g.botSkill, dt)) {
        const m = g.steer(p, rival.x, rival.y, 0.5); return { x: m.x, y: m.y, a: true };
      }
      return mv;
    },
    hudText(g, p) { return p.score.toFixed(1) + ' s'; },
    draw(g, c) {
      const s = g.state, A = g.arena;
      g.bg(c, '#ff9a8b', '#ffe3a3');
      for (const cl of s.clouds) {
        c.fillStyle = 'rgba(255,255,255,0.55)';
        c.beginPath(); c.arc(cl.x, cl.y, 34 * cl.s, 0, TAU); c.arc(cl.x + 36 * cl.s, cl.y - 12 * cl.s, 40 * cl.s, 0, TAU); c.arc(cl.x + 74 * cl.s, cl.y, 30 * cl.s, 0, TAU); c.fill();
      }
      // floating island
      c.fillStyle = '#7b5a3c';
      c.beginPath(); c.moveTo(A.x + 20, A.y + A.h - 10); c.lineTo(A.x + A.w - 20, A.y + A.h - 10); c.lineTo(A.x + A.w - 140, H + 30); c.lineTo(A.x + 140, H + 30); c.fill();
      const gg = c.createLinearGradient(0, A.y, 0, A.y + A.h);
      gg.addColorStop(0, '#8fd16a'); gg.addColorStop(1, '#4f9a3a');
      c.fillStyle = gg; U.roundRect(c, A.x, A.y, A.w, A.h, 50); c.fill();
      c.fillStyle = 'rgba(255,255,255,0.06)';
      for (let x = A.x; x < A.x + A.w; x += 120) c.fillRect(x, A.y + 10, 60, A.h - 20);
      for (const f of s.flowers) { c.fillStyle = f.c; c.beginPath(); c.arc(f.x, f.y + Math.sin(g.t * 2 + f.x) * 1.5, 3, 0, TAU); c.fill(); }
      // next zone preview
      if (s.next) {
        c.setLineDash([12, 10]); c.lineDashOffset = -g.t * 40;
        c.strokeStyle = 'rgba(255,255,255,0.85)'; c.lineWidth = 4; c.beginPath(); c.arc(s.next.x, s.next.y, s.zone.r, 0, TAU); c.stroke();
        c.setLineDash([]); c.lineDashOffset = 0;
        g.text(c, 'NEXT', s.next.x, s.next.y, { size: 22, color: '#fff' });
      }
      // zone
      const z = s.zone, kc = s.king ? s.king.color : null;
      const pulse = 1 + 0.04 * Math.sin(g.t * 6);
      const zg = c.createRadialGradient(z.x, z.y, 5, z.x, z.y, z.r * pulse);
      if (s.contested && Math.sin(g.t * 20) > 0) { zg.addColorStop(0, 'rgba(255,80,80,0.6)'); zg.addColorStop(1, 'rgba(255,80,80,0.15)'); }
      else { zg.addColorStop(0, kc ? kc.light : 'rgba(255,240,160,0.75)'); zg.addColorStop(1, 'rgba(255,200,50,0.25)'); }
      c.fillStyle = zg; c.beginPath(); c.arc(z.x, z.y, z.r * pulse, 0, TAU); c.fill();
      c.strokeStyle = kc ? kc.main : '#ffcf33'; c.lineWidth = 6; c.stroke();
      // light pillar
      const lg = c.createLinearGradient(0, z.y - 400, 0, z.y);
      lg.addColorStop(0, 'rgba(255,240,160,0)'); lg.addColorStop(1, 'rgba(255,240,160,0.35)');
      c.fillStyle = lg; c.fillRect(z.x - z.r * 0.7, z.y - 400, z.r * 1.4, 400);
      for (let i = 0; i < 6; i++) {
        const a = g.t * 1.5 + i * TAU / 6;
        c.fillStyle = '#fff8d0'; c.beginPath(); c.arc(z.x + Math.cos(a) * z.r * 0.8, z.y + Math.sin(a) * z.r * 0.8 - ((g.t * 40 + i * 20) % 60), 3, 0, TAU); c.fill();
      }
      if (s.contested) g.text(c, 'CONTESTED!', z.x, z.y + z.r + 20, { size: 20, color: '#ff6b6b' });
      for (const p of byY(g)) {
        drawP(g, c, p, 28, { crown: s.king === p, mood: p.stun > 0 ? 'dizzy' : s.king === p ? 'grin' : p.dashT > 0 ? 'angry' : 'happy' });
        cdArc(c, p.x, p.y + 44, p.dashCd / 1.0, 'rgba(60,40,0,0.5)');
      }
      g.vignette(c, 0.25);
    },
  });

  // ===================================================================== 8. TAG
  MM.register({
    id: 'tag-its-it', name: "Tag, You're It!", emoji: '🏃', hue: 100,
    tag: "Don't be IT!",
    desc: 'One player is IT and glows with fire. Touch someone to make THEM it. Everyone who is not IT earns points every second.',
    controls: 'Move · Action = DASH',
    goal: 'Most points (time NOT being it) wins!',
    duration: 35, rankBy: 'score',
    init(g) {
      const s = g.state, A = g.arena;
      s.bushes = [[340, 270, 46], [940, 270, 46], [640, 420, 54], [340, 570, 42], [940, 570, 42]].map(([x, y, r]) => ({ x, y, r, ph: U.rand(0, 6) }));
      s.leaves = [];
      place(g, g.spawnRing(W / 2, H / 2 + 40, 250), () => ({ immune: 0, freeze: 0, tick: 0 }));
      s.it = U.choice(g.players); s.it.freeze = 1.0;
      s.butterflies = [];
      for (let i = 0; i < 6; i++) s.butterflies.push({ x: U.rand(A.x, A.x + A.w), y: U.rand(A.y, A.y + A.h), ph: U.rand(0, 6), c: U.choice(['#ffafcc', '#ffd166', '#bde0fe']) });
    },
    update(g, dt) {
      const s = g.state, A = g.arena;
      for (const b of s.butterflies) { b.ph += dt * 1.3; b.x += Math.cos(b.ph * 0.7) * 40 * dt; b.y += Math.sin(b.ph) * 30 * dt; }
      for (const p of g.players) {
        p.immune -= dt; p.freeze -= dt;
        const it = s.it === p;
        if (p.freeze > 0) { p.vx *= Math.exp(-8 * dt); p.vy *= Math.exp(-8 * dt); p.x += p.vx * dt; p.y += p.vy * dt; p.dashCd -= dt; }
        else { dash(g, p, dt, it ? 700 : 600, 1.2); physics(p, dt, it ? 2050 : 1800, 4.8); }
        boxClamp(p, A.x + 12, A.y + 12, A.x + A.w - 12, A.y + A.h - 12, 28, 0.5);
        for (const b of s.bushes) {
          const d = U.dist(p.x, p.y, b.x, b.y), m = b.r + 26;
          if (d < m && d > 0) { const n = U.norm(p.x - b.x, p.y - b.y); p.x = b.x + n.x * m; p.y = b.y + n.y * m; const vn = p.vx * n.x + p.vy * n.y; if (vn < 0) { p.vx -= n.x * vn; p.vy -= n.y * vn; } }
        }
        if (!it) {
          p.score += dt; p.tick += dt;
          if (p.tick >= 5) { p.tick -= 5; g.fx.text(p.x, p.y - 56, '+5', p.color.light, 22); }
        }
      }
      bump(g, 28, 0.6);
      const it = s.it;
      if (it.freeze <= 0) {
        for (const q of g.players) {
          if (q === it || q.immune > 0) continue;
          if (U.dist(it.x, it.y, q.x, q.y) < 62) {
            s.it = q; q.freeze = 0.8; it.immune = 1.3; q.tick = 0;
            const n = U.norm(q.x - it.x, q.y - it.y); q.vx += n.x * 300; q.vy += n.y * 300; it.vx -= n.x * 150; it.vy -= n.y * 150;
            q.squish = 0.35;
            g.fx.burst(q.x, q.y, ['#ff7b00', '#ffd000', '#fff'], 24, { speed: 320, life: 0.5, gravity: 0, shape: 'star' });
            g.fx.text(q.x, q.y - 64, "YOU'RE IT!", '#ffb703', 28);
            g.sfx('hit'); g.shake(8);
            break;
          }
        }
      }
      if (Math.random() < dt * 35) g.fx.burst(s.it.x + U.rand(-16, 16), s.it.y - 20, ['#ff7b00', '#ffd000', '#ff3d00'], 1, { speed: 60, life: 0.5, size: 6, gravity: -260 });
    },
    bot(g, p, dt) {
      const s = g.state, A = g.arena, sk = g.botSkill;
      if (p.freeze > 0) return { x: 0, y: 0 };
      const eff = U.lerp(0.8, 1, sk); // a weak bot doesn't run flat out
      const others = g.players.filter((q) => q !== p);
      if (s.it === p) {
        // ---- hunter: Easy loses focus, reacts late and aims where you ARE; Expert cuts you off
        p.daze = (p.daze || 0) - dt;
        if (p.daze <= 0 && g.chance(U.lerp(0.4, 0, sk), dt)) p.daze = U.rand(0.5, 1.2);
        let tgt = null, bd = 1e9;
        for (const q of others) {
          const e = seen(g, p, q);
          const d = U.dist(p.x, p.y, e.x, e.y) + Math.max(0, q.immune) * 300 * sk;
          if (d < bd) { bd = d; tgt = q; }
        }
        if (!tgt) return { x: 0, y: 0 };
        const e = seen(g, p, tgt), d = U.dist(p.x, p.y, e.x, e.y);
        if (p.daze > 0) { const mv = g.steer(p, A.x + A.w / 2, A.y + A.h / 2, 1.5); mv.x *= 0.5; mv.y *= 0.5; return mv; }
        const lead = Math.min(0.7, d / 430) * sk * sk;
        const tx = U.clamp(e.x + e.vx * lead, A.x + 30, A.x + A.w - 30), ty = U.clamp(e.y + e.vy * lead, A.y + 30, A.y + A.h - 30);
        const mv = g.steer(p, tx, ty, 1.2);
        mv.x *= eff; mv.y *= eff;
        const n = U.norm(tx - p.x, ty - p.y), along = p.vx * n.x + p.vy * n.y;
        if (tgt.immune <= 0.1 && p.dashCd <= 0) {
          if (sk > 0.5) mv.a = d < U.lerp(90, 175, sk) && along > 150 && Math.random() < sk;
          else mv.a = d < 260 && g.chance(1.5, dt);
        }
        return mv;
      }
      // ---- runner: Easy notices late and runs straight away (into corners); Expert reads the
      // hunter's path, keeps to open ground and dashes sideways right before the tag
      const h = s.it, e = seen(g, p, h), d = U.dist(p.x, p.y, e.x, e.y);
      const alert = U.lerp(190, 460, sk);
      if (d > alert && h.freeze <= 0.2) {
        if (!p.wander || g.chance(0.5, dt)) p.wander = { x: U.rand(A.x + 150, A.x + A.w - 150), y: U.rand(A.y + 120, A.y + A.h - 120) };
        const mv = g.steer(p, p.wander.x, p.wander.y, 0.5); mv.x *= 0.45; mv.y *= 0.45; return mv;
      }
      p.thinkT = (p.thinkT || 0) - dt;
      if (p.thinkT <= 0 || !p.fl) {
        p.thinkT = U.lerp(0.3, 0.05, sk) * U.rand(0.7, 1.3);
        const look = U.lerp(0.15, 0.55, sk);
        const hx = e.x + e.vx * look * sk, hy = e.y + e.vy * look * sk;
        let best = null, bs = -1e9;
        for (let k = 0; k < 16; k++) {
          const a = k * TAU / 16, dx = Math.cos(a), dy = Math.sin(a);
          const px = p.x + dx * 380 * look, py = p.y + dy * 380 * look;
          let v = U.dist(px, py, hx, hy);
          // walls / corners (an Easy bot barely thinks about them)
          const m = 150, wk = U.lerp(0.25, 1, sk);
          v -= wk * 260 * (Math.max(0, 1 - (px - A.x) / m) + Math.max(0, 1 - (A.x + A.w - px) / m) + Math.max(0, 1 - (py - A.y) / m) + Math.max(0, 1 - (A.y + A.h - py) / m));
          for (const b of s.bushes) { const bd2 = U.dist(px, py, b.x, b.y); if (bd2 < b.r + 60) v -= wk * (b.r + 60 - bd2) * 3; }
          // the open middle is safer (only a good runner keeps that in mind)
          v -= sk * U.dist(px, py, A.x + A.w / 2, A.y + A.h / 2) * 0.25;
          v += Math.random() * 160 * (1 - sk);
          if (v > bs) { bs = v; best = { x: dx, y: dy }; }
        }
        p.fl = best;
      }
      const mv = { x: p.fl.x * eff, y: p.fl.y * eff };
      if (p.dashCd <= 0 && h.freeze <= 0) {
        if (sk > 0.5) {
          const close = (e.vx * (p.x - e.x) + e.vy * (p.y - e.y)) / (d || 1);
          if (d < U.lerp(70, 115, sk) && close > 120 && Math.random() < sk) {
            // sideways juke: perpendicular to the hunter's run, toward open ground
            let jx = -(p.y - e.y) / d, jy = (p.x - e.x) / d;
            if (jx * (A.x + A.w / 2 - p.x) + jy * (A.y + A.h / 2 - p.y) < 0) { jx = -jx; jy = -jy; }
            return { x: jx * 0.8 + p.fl.x * 0.4, y: jy * 0.8 + p.fl.y * 0.4, a: true };
          }
        } else if (d < 200 && g.chance(1.2, dt)) mv.a = true;
      }
      return mv;
    },
    hudText(g, p) { return g.state.it === p ? "IT! " + Math.floor(p.score) : String(Math.floor(p.score)); },
    draw(g, c) {
      const s = g.state, A = g.arena;
      g.bg(c, '#6fcf6f', '#3f9b4a');
      c.fillStyle = 'rgba(255,255,255,0.07)';
      for (let x = 0; x < W; x += 100) c.fillRect(x, 0, 50, H);
      // path loop
      c.strokeStyle = '#e9d8a6'; c.lineWidth = 46; c.lineJoin = 'round'; U.roundRect(c, 200, 200, W - 400, H - 280, 110); c.stroke();
      c.strokeStyle = 'rgba(160,120,60,0.25)'; c.lineWidth = 4; c.setLineDash([14, 16]); c.stroke(); c.setLineDash([]);
      c.strokeStyle = '#fff'; c.lineWidth = 6; U.roundRect(c, A.x, A.y, A.w, A.h, 24); c.stroke();
      // fence posts
      c.fillStyle = '#8d6e63';
      for (let x = A.x; x <= A.x + A.w; x += 60) { c.fillRect(x - 4, A.y - 10, 8, 16); c.fillRect(x - 4, A.y + A.h - 6, 8, 16); }
      // bushes
      for (const b of s.bushes) {
        c.fillStyle = 'rgba(0,0,0,0.2)'; c.beginPath(); c.ellipse(b.x, b.y + b.r * 0.7, b.r * 1.05, b.r * 0.35, 0, 0, TAU); c.fill();
        const w = Math.sin(g.t * 2 + b.ph) * 2;
        c.fillStyle = '#2d6a4f';
        c.beginPath(); c.arc(b.x - b.r * 0.4, b.y + 4, b.r * 0.7, 0, TAU); c.arc(b.x + b.r * 0.45, b.y + 2, b.r * 0.65, 0, TAU); c.arc(b.x + w, b.y - b.r * 0.3, b.r * 0.75, 0, TAU); c.fill();
        c.fillStyle = '#40916c';
        c.beginPath(); c.arc(b.x - b.r * 0.3 + w, b.y - b.r * 0.35, b.r * 0.45, 0, TAU); c.arc(b.x + b.r * 0.3, b.y - b.r * 0.1, b.r * 0.35, 0, TAU); c.fill();
        c.fillStyle = '#ff6b6b'; c.beginPath(); c.arc(b.x - 10, b.y - 8, 4, 0, TAU); c.arc(b.x + 14, b.y + 10, 4, 0, TAU); c.fill();
      }
      for (const b of s.butterflies) {
        const f = Math.abs(Math.sin(g.t * 14 + b.ph)) * 7 + 2;
        c.fillStyle = b.c; c.beginPath(); c.ellipse(b.x - 4, b.y, f, 5, 0, 0, TAU); c.ellipse(b.x + 4, b.y, f, 5, 0, 0, TAU); c.fill();
      }
      for (const p of byY(g)) {
        const it = s.it === p;
        if (it) {
          const rg = c.createRadialGradient(p.x, p.y, 10, p.x, p.y, 70);
          rg.addColorStop(0, 'rgba(255,170,0,0.6)'); rg.addColorStop(1, 'rgba(255,60,0,0)');
          c.fillStyle = rg; c.beginPath(); c.arc(p.x, p.y, 70, 0, TAU); c.fill();
        }
        if (p.immune > 0 && Math.sin(g.t * 30) > 0) c.globalAlpha = 0.55;
        drawP(g, c, p, 28, { mood: it ? (p.freeze > 0 ? 'dizzy' : 'angry') : 'happy' });
        c.globalAlpha = 1;
        if (it) {
          g.text(c, 'IT!', p.x, p.y - 52 + Math.sin(g.t * 8) * 3, { size: 24, color: '#ffb703' });
          if (p.freeze > 0) g.text(c, String(Math.ceil(p.freeze * 3)), p.x, p.y + 50, { size: 20, color: '#fff' });
        }
      }
      g.vignette(c, 0.25);
    },
  });

  // ===================================================================== 9. PAINT SPLAT
  const PS = { cols: 30, rows: 14, ts: 40, ox: 40, oy: 100 };
  MM.register({
    id: 'paint-splat', name: 'Paint Splat', emoji: '🎨', hue: 320,
    tag: 'Paint the floor your colour!',
    desc: 'Run around to paint the floor in your colour. Paint over other colours to steal them. Grab paint bombs for a giant SPLAT!',
    controls: 'Move · Action = DASH',
    goal: 'Most floor painted at the end wins!',
    duration: 35, rankBy: 'score',
    init(g) {
      const s = g.state;
      const n = PS.cols * PS.rows;
      s.own = new Int8Array(n).fill(-1); s.pop = new Float32Array(n); s.count = [0, 0, 0, 0];
      s.bombs = []; s.bombT = 2.5; s.drips = [];
      place(g, g.spawnRing(W / 2, H / 2 + 40, 230), () => ({ thinkT: 0, tgt: null }));
    },
    update(g, dt) {
      const s = g.state;
      s.bombT -= dt;
      if (s.bombT <= 0 && s.bombs.length < 2) { s.bombT = U.rand(2.5, 4); s.bombs.push({ x: U.rand(120, W - 120), y: U.rand(160, H - 80), z: 300, t: 0 }); }
      for (let i = 0; i < s.pop.length; i++) if (s.pop[i] > 0) s.pop[i] = Math.max(0, s.pop[i] - dt);
      for (const b of s.bombs) { b.t += dt; b.z = Math.max(0, b.z - dt * 600); }
      for (const p of g.players) {
        dash(g, p, dt, 700, 1.1);
        physics(p, dt, 2200, 6);
        boxClamp(p, PS.ox, PS.oy, PS.ox + PS.cols * PS.ts, PS.oy + PS.rows * PS.ts, 22, 0.5);
        psPaint(s, p, p.x, p.y + 10, p.dashT > 0 ? 50 : 34);
        if (Math.random() < dt * 8) s.drips.push({ x: p.x + U.rand(-14, 14), y: p.y + 20, r: U.rand(4, 8), life: 1, c: p.color.main });
        for (let i = s.bombs.length - 1; i >= 0; i--) {
          const b = s.bombs[i];
          if (b.z <= 0 && U.dist(p.x, p.y, b.x, b.y) < 44) {
            s.bombs.splice(i, 1);
            psPaint(s, p, b.x, b.y, 130);
            g.fx.burst(b.x, b.y, [p.color.main, p.color.light, p.color.dark], 50, { speed: 520, life: 0.7, size: 10, gravity: 200 });
            g.fx.ring(b.x, b.y, p.color.main, 160);
            g.fx.text(b.x, b.y - 50, 'SPLAT!', p.color.light, 40);
            g.sfx('splash'); g.shake(10);
          }
        }
      }
      bump(g, 24, 0.8);
      for (let i = s.drips.length - 1; i >= 0; i--) { s.drips[i].life -= dt; if (s.drips[i].life <= 0) s.drips.splice(i, 1); }
      for (const p of g.players) p.score = s.count[p.i];
    },
    bot(g, p, dt) {
      const s = g.state;
      p.thinkT -= dt;
      if (p.thinkT <= 0 || !p.tgt || U.dist(p.x, p.y, p.tgt.x, p.tgt.y) < 30) {
        p.thinkT = U.rand(0.6, 1.3);
        let best = null, bv = -1e9;
        for (const b of s.bombs) { const v = 60 - U.dist(p.x, p.y, b.x, b.y) * 0.08 * (2 - g.botSkill); if (b.z <= 0 && v > bv) { bv = v; best = { x: b.x, y: b.y }; } }
        for (let k = 0; k < 10; k++) {
          const a = U.rand(0, TAU), r = U.rand(80, 360);
          const x = U.clamp(p.x + Math.cos(a) * r, PS.ox + 30, PS.ox + PS.cols * PS.ts - 30), y = U.clamp(p.y + Math.sin(a) * r, PS.oy + 30, PS.oy + PS.rows * PS.ts - 30);
          const c0 = Math.floor((x - PS.ox) / PS.ts), r0 = Math.floor((y - PS.oy) / PS.ts);
          let v = 0;
          for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) {
            const cc = c0 + dx, rr = r0 + dy;
            if (cc < 0 || rr < 0 || cc >= PS.cols || rr >= PS.rows) continue;
            const o = s.own[rr * PS.cols + cc];
            if (o !== p.i) v += o >= 0 ? 1.3 : 1;
          }
          v -= r * 0.01 + Math.random() * 8 * (1 - g.botSkill);
          if (v > bv) { bv = v; best = { x, y }; }
        }
        p.tgt = best;
      }
      if (!p.tgt) return { x: 0, y: 0 };
      const mv = g.steer(p, p.tgt.x, p.tgt.y, 0.7);
      mv.a = g.chance(0.5 * g.botSkill, dt);
      return mv;
    },
    hudText(g, p) { return Math.round(g.state.count[p.i] / (PS.cols * PS.rows) * 100) + '%'; },
    draw(g, c) {
      const s = g.state;
      g.bg(c, '#3d2c5e', '#1d1433');
      // easel-ish frame
      c.fillStyle = '#c49a6c'; U.roundRect(c, PS.ox - 16, PS.oy - 16, PS.cols * PS.ts + 32, PS.rows * PS.ts + 32, 14); c.fill();
      c.fillStyle = '#8b6440'; U.roundRect(c, PS.ox - 8, PS.oy - 8, PS.cols * PS.ts + 16, PS.rows * PS.ts + 16, 10); c.fill();
      c.fillStyle = '#f7f3ea'; c.fillRect(PS.ox, PS.oy, PS.cols * PS.ts, PS.rows * PS.ts);
      // canvas weave
      c.strokeStyle = 'rgba(0,0,0,0.04)'; c.lineWidth = 1; c.beginPath();
      for (let x = PS.ox; x <= PS.ox + PS.cols * PS.ts; x += PS.ts) { c.moveTo(x, PS.oy); c.lineTo(x, PS.oy + PS.rows * PS.ts); }
      for (let y = PS.oy; y <= PS.oy + PS.rows * PS.ts; y += PS.ts) { c.moveTo(PS.ox, y); c.lineTo(PS.ox + PS.cols * PS.ts, y); }
      c.stroke();
      const ts = PS.ts;
      c.save(); c.beginPath(); c.rect(PS.ox, PS.oy, PS.cols * ts, PS.rows * ts); c.clip();
      for (const p of g.players) {
        c.fillStyle = p.color.main;
        c.beginPath();
        for (let i = 0; i < s.own.length; i++) {
          if (s.own[i] !== p.i) continue;
          const cc = i % PS.cols, rr = (i / PS.cols) | 0;
          const pp = s.pop[i] / 0.3, gr = pp > 0 ? Math.sin(pp * Math.PI) * 7 : 0;
          const x = PS.ox + (cc + 0.5) * ts, y = PS.oy + (rr + 0.5) * ts, r = ts * 0.68 + gr + ((i * 13) % 5);
          c.moveTo(x + r, y); c.arc(x, y, r, 0, TAU);
        }
        c.fill();
        // glossy highlight on blobs
        c.fillStyle = p.color.light; c.globalAlpha = 0.35; c.beginPath();
        for (let i = 0; i < s.own.length; i += 1) {
          if (s.own[i] !== p.i || ((i * 7) % 5)) continue;
          const cc = i % PS.cols, rr = (i / PS.cols) | 0;
          const x = PS.ox + cc * ts + 12, y = PS.oy + rr * ts + 12;
          c.moveTo(x + 5, y); c.arc(x, y, 5, 0, TAU);
        }
        c.fill(); c.globalAlpha = 1;
      }
      c.restore();
      for (const d of s.drips) { c.globalAlpha = d.life * 0.8; c.fillStyle = d.c; c.beginPath(); c.arc(d.x, d.y, d.r * (1.4 - d.life * 0.4), 0, TAU); c.fill(); }
      c.globalAlpha = 1;
      // paint bombs
      for (const b of s.bombs) {
        c.fillStyle = 'rgba(0,0,0,0.25)'; c.beginPath(); c.ellipse(b.x, b.y + 16, 22, 7, 0, 0, TAU); c.fill();
        const y = b.y - b.z - Math.abs(Math.sin(b.t * 4)) * 8;
        const hue = (g.t * 120 + b.x) % 360;
        c.fillStyle = `hsl(${hue},90%,60%)`; c.beginPath(); c.arc(b.x, y, 20, 0, TAU); c.fill();
        c.strokeStyle = '#222'; c.lineWidth = 3; c.stroke();
        c.fillStyle = '#fff'; c.beginPath(); c.arc(b.x - 6, y - 7, 5, 0, TAU); c.fill();
        g.text(c, '★', b.x, y + 1, { size: 18, color: '#fff', stroke: false });
      }
      for (const p of byY(g)) drawP(g, c, p, 26, { mood: p.dashT > 0 ? 'angry' : 'grin' });
      // live percentage bar
      const total = PS.cols * PS.rows;
      let x = PS.ox;
      const bw = 900; x = W / 2 - bw / 2;
      for (const p of g.players) { const w = s.count[p.i] / total * bw; c.fillStyle = p.color.main; c.fillRect(x, H - 26, w, 12); x += w; }
      c.strokeStyle = 'rgba(255,255,255,0.6)'; c.lineWidth = 2; c.strokeRect(W / 2 - bw / 2, H - 26, bw, 12);
    },
  });
  function psPaint(s, p, x, y, r) {
    const c0 = Math.floor((x - r - PS.ox) / PS.ts), c1 = Math.floor((x + r - PS.ox) / PS.ts);
    const r0 = Math.floor((y - r - PS.oy) / PS.ts), r1 = Math.floor((y + r - PS.oy) / PS.ts);
    for (let rr = Math.max(0, r0); rr <= Math.min(PS.rows - 1, r1); rr++) for (let cc = Math.max(0, c0); cc <= Math.min(PS.cols - 1, c1); cc++) {
      const tx = PS.ox + (cc + 0.5) * PS.ts, ty = PS.oy + (rr + 0.5) * PS.ts;
      if ((tx - x) * (tx - x) + (ty - y) * (ty - y) > r * r) continue;
      const i = rr * PS.cols + cc, o = s.own[i];
      if (o === p.i) continue;
      if (o >= 0) s.count[o]--;
      s.own[i] = p.i; s.count[p.i]++; s.pop[i] = 0.3;
    }
  }

  // ===================================================================== 10. ICE RINK SUMO
  const IS = { cols: 13, rows: 7, cs: 70, ox: 185, oy: 150 };
  MM.register({
    id: 'ice-sumo', name: 'Ice Rink Sumo', emoji: '🧊', hue: 195,
    tag: 'Slip, slide, SPLASH!',
    desc: 'A super slippery ice floe is cracking apart in the freezing sea. Chunks break off from the edges. Bump the others into the water!',
    controls: 'Move (slippery!) · Action = BELLY SLIDE',
    goal: 'Last one on the ice wins!',
    duration: 45, rankBy: 'survival',
    init(g) {
      const s = g.state;
      s.chunks = [];
      for (let r = 0; r < IS.rows; r++) for (let c = 0; c < IS.cols; c++) s.chunks.push({ c, r, st: 0, t: 0, crack: null, spk: [U.rand(8, 62), U.rand(8, 62), U.rand(8, 62), U.rand(8, 62)] });
      s.crackT = 3; s.waves = 0; s.ccx = W / 2; s.ccy = IS.oy + IS.rows * IS.cs / 2;
      s.bergs = [[120, 120, 60], [400, 100, 40], [900, 110, 70], [1180, 130, 45]];
      place(g, g.spawnRing(W / 2, s.ccy, 160), () => ({ fall: 0, falling: false }));
    },
    update(g, dt) {
      const s = g.state;
      s.waves += dt;
      s.crackT -= dt;
      const solid = s.chunks.filter((k) => k.st === 0);
      if (s.crackT <= 0 && solid.length > 12) {
        s.crackT = Math.max(0.32, 0.85 - g.t * 0.014);
        const edge = solid.filter((k) => [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([dx, dy]) => { const n = isChunk(s, k.c + dx, k.r + dy); return !n || n.st >= 2; }));
        if (edge.length) {
          const k = U.choice(edge); k.st = 1; k.t = 0;
          k.crack = []; for (let i = 0; i < 4; i++) k.crack.push(U.rand(5, 65), U.rand(5, 65));
          g.sfx('tick');
        }
      }
      let sx = 0, sy = 0, sn = 0;
      for (const k of s.chunks) {
        k.t += dt;
        if (k.st === 1 && k.t > 1.3) { k.st = 2; k.t = 0; const x = IS.ox + (k.c + 0.5) * IS.cs, y = IS.oy + (k.r + 0.5) * IS.cs; g.fx.burst(x, y, ['#e1f5fe', '#81d4fa', '#fff'], 14, { speed: 220, life: 0.6, gravity: 300, shape: 'square' }); g.sfx('splash'); g.shake(3); }
        else if (k.st === 2 && k.t > 0.8) k.st = 3;
        if (k.st <= 1) { sx += IS.ox + (k.c + 0.5) * IS.cs; sy += IS.oy + (k.r + 0.5) * IS.cs; sn++; }
      }
      if (sn) { s.ccx = sx / sn; s.ccy = sy / sn; }
      for (const p of g.players) {
        if (p.out) continue;
        if (p.falling) { p.fall += dt; if (p.fall > 0.6) g.eliminate(p, { fx: false }); continue; }
        dash(g, p, dt, 440, 1.4, ['#fff', '#b3e5fc']);
        // skates bite harder when you push against your slide
        const opp = p.in.x * p.vx + p.in.y * p.vy < 0 ? 1.7 : 1;
        physics(p, dt, 600 * opp, 0.8);
        const sp = Math.hypot(p.vx, p.vy);
        if (sp > 400) { p.vx *= 400 / sp; p.vy *= 400 / sp; }
        if (!isSolid(s, p.x, p.y + 8)) {
          p.falling = true; p.fall = 0; g.sfx('lose');
          g.fx.burst(p.x, p.y + 10, ['#e1f5fe', '#4fc3f7', '#fff'], 40, { speed: 380, gravity: 600, angle: -Math.PI / 2, spread: 1.2 });
          g.fx.ring(p.x, p.y + 10, '#b3e5fc', 80);
          g.fx.text(p.x, p.y - 40, 'SPLASH!', '#b3e5fc', 34); g.shake(10);
        }
        if (Math.random() < dt * sp / 40) g.fx.burst(p.x, p.y + 22, '#ffffff', 1, { speed: 40, life: 0.4, size: 4, gravity: 0 });
        p.score = -U.dist(p.x, p.y, s.ccx, s.ccy);
      }
      bump(g, 28, 0.9);
    },
    bot(g, p, dt) {
      const s = g.state;
      const sk = g.botSkill;
      // Easy: brakes late, looks a short way ahead, treats cracking ice as fine, and sometimes
      // belly-slides without checking where it ends up. Expert: steers by its stopping distance,
      // stays off cracking chunks, side-steps rams and only slides when the push is safe.
      p.thinkT = (p.thinkT || 0) - dt;
      if (p.thinkT > 0 && p.mv) return p.mv;
      p.thinkT = U.lerp(0.4, 0.02, sk) * U.rand(0.7, 1.3);
      const strict = sk > 0.55;
      const safe = (x, y) => { const k = isChunk(s, Math.floor((x - IS.ox) / IS.cs), Math.floor((y + 8 - IS.oy) / IS.cs)); return !!k && (k.st === 0 || (k.st === 1 && (!strict || k.t < 0.4))); };
      const brake = U.lerp(0.3, 1.0, sk), look = U.lerp(0.35, 1.0, sk);
      let danger = false;
      for (const f of [0.25, 0.5, 0.75, 1]) if (!safe(p.x + p.vx * look * f, p.y + p.vy * look * f)) { danger = true; break; }
      let tx = s.ccx, ty = s.ccy, att = false;
      // a good bot doesn't just aim for the middle of what's left: it picks the spot with the
      // most ice around it (holes open up inside the floe too)
      if (sk > 0.5) {
        const bad = [];
        for (let r = -1; r <= IS.rows; r++) for (let c = -1; c <= IS.cols; c++) { const k = isChunk(s, c, r); if (!k || k.st >= 1) bad.push([IS.ox + (c + 0.5) * IS.cs, IS.oy + (r + 0.5) * IS.cs]); }
        let bv = -1e9;
        for (const k of s.chunks) {
          if (k.st !== 0) continue;
          const x = IS.ox + (k.c + 0.5) * IS.cs, y = IS.oy + (k.r + 0.5) * IS.cs;
          let cl = 1e9; for (const [bx, by] of bad) cl = Math.min(cl, (bx - x) * (bx - x) + (by - y) * (by - y));
          const v = Math.min(Math.sqrt(cl), 260) * sk - U.dist(x, y, s.ccx, s.ccy) * 0.35 - U.dist(x, y, p.x, p.y) * 0.15;
          if (v > bv) { bv = v; tx = x; ty = y; }
        }
      }
      const homeX = tx, homeY = ty;
      const myD = U.dist(p.x, p.y, homeX, homeY);
      const foes = g.players.filter((q) => q !== p && !q.out && !q.falling);
      // dodge a ram coming at me
      if (sk > 0.5) for (const q of foes) {
        const rx = p.x - q.x, ry = p.y - q.y, rd = Math.hypot(rx, ry) || 1;
        const cv = (q.vx * rx + q.vy * ry) / rd - (p.vx * rx + p.vy * ry) / rd;
        // a ram I can meet: belly-slide straight back into it (two slides cancel out)
        if (rd < 150 && cv > 150 && p.dashCd <= 0 && q.dashT > 0 && safe(p.x - rx / rd * 100, p.y - ry / rd * 100) && Math.random() < sk) {
          p.mv = { x: -rx / rd, y: -ry / rd, a: true }; return p.mv;
        }
        if (rd < 170 && cv > 230 && Math.random() < sk) {
          let jx = -ry / rd, jy = rx / rd;
          if (jx * (s.ccx - p.x) + jy * (s.ccy - p.y) < 0) { jx = -jx; jy = -jy; }
          if (jx * (homeX - p.x) + jy * (homeY - p.y) < 0 && U.dist(p.x, p.y, homeX, homeY) > 40) { jx = -jx; jy = -jy; }
          p.mv = { x: jx, y: jy, a: false }; return p.mv;
        }
      }
      if (!danger && g.t > U.lerp(4, 2, sk)) {
        let tgt = null, bd = 1e9;
        for (const q of foes) { const d = U.dist(p.x, p.y, q.x, q.y) - U.dist(q.x, q.y, s.ccx, s.ccy) * 0.6; if (d < bd) { bd = d; tgt = q; } }
        const tH = tgt ? U.dist(tgt.x, tgt.y, homeX, homeY) : 0;
        if (tgt && myD < U.lerp(110, 120, sk) && tH > myD - U.lerp(40, 10, sk) && tH < U.lerp(400, 200, sk)) {
          // get on the inside of them and shove them outward
          const n = U.norm(tgt.x - homeX, tgt.y - homeY);
          const dT = U.dist(p.x, p.y, tgt.x, tgt.y), near = dT < 110;
          const lead = 0.25 * sk;
          tx = near ? tgt.x + tgt.vx * lead : tgt.x - n.x * 70; ty = near ? tgt.y + tgt.vy * lead : tgt.y - n.y * 70;
          const dn = U.norm(tgt.x - p.x, tgt.y - p.y);
          const lineUp = dn.x * n.x + dn.y * n.y;
          if (near && p.dashCd <= 0) {
            if (g.chance(U.lerp(0.7, 0, sk), p.thinkT)) att = true; // reckless
            else att = lineUp > U.lerp(0.2, 0.55, sk) && safe(p.x + dn.x * 200, p.y + dn.y * 200) && safe(p.x + dn.x * 120, p.y + dn.y * 120) && Math.random() < sk;
          }
        }
      }
      const dx = tx - p.x - p.vx * brake, dy = ty - p.y - p.vy * brake;
      const ang = Math.atan2(dy, dx) + Math.sin(g.t * 2.3 + p.i * 5) * (1 - sk) * 1.0;
      const m = Math.hypot(dx, dy) < 15 ? 0 : 1;
      p.mv = { x: Math.cos(ang) * m, y: Math.sin(ang) * m, a: att && (!danger || sk < 0.5) };
      return p.mv;
    },
    draw(g, c) {
      const s = g.state;
      // polar night sky + aurora
      g.bg(c, '#05132b', '#0a3a5c');
      for (let i = 0; i < 3; i++) {
        c.fillStyle = i === 1 ? 'rgba(180,90,255,0.12)' : 'rgba(80,255,170,0.12)';
        c.beginPath(); c.moveTo(0, 0);
        for (let x = 0; x <= W; x += 40) c.lineTo(x, 50 + i * 25 + Math.sin(x * 0.006 + s.waves * (0.4 + i * 0.2) + i * 2) * 30);
        c.lineTo(W, 0); c.closePath(); c.fill();
      }
      // sea
      const sg = c.createLinearGradient(0, 100, 0, H);
      sg.addColorStop(0, '#0d4a78'); sg.addColorStop(1, '#03233f');
      c.fillStyle = sg; c.fillRect(0, 100, W, H - 100);
      for (const [x, y, r] of s.bergs) {
        c.fillStyle = '#cfe8ff'; c.beginPath(); c.moveTo(x - r, y + 10); c.lineTo(x - r * 0.3, y - r * 0.6); c.lineTo(x + r * 0.2, y - r * 0.3); c.lineTo(x + r, y + 10); c.fill();
        c.fillStyle = 'rgba(207,232,255,0.2)'; c.fillRect(x - r, y + 12, r * 2, 6);
      }
      c.strokeStyle = 'rgba(160,220,255,0.18)'; c.lineWidth = 2;
      for (let i = 0; i < 9; i++) {
        c.beginPath();
        for (let x = 0; x <= W; x += 30) c.lineTo(x, 130 + i * 66 + Math.sin(x * 0.02 + s.waves * 1.5 + i) * 6);
        c.stroke();
      }
      const cs = IS.cs;
      const ig = c.createLinearGradient(IS.ox, IS.oy, IS.ox + IS.cols * cs, IS.oy + IS.rows * cs);
      ig.addColorStop(0, '#ffffff'); ig.addColorStop(0.5, '#d7f0ff'); ig.addColorStop(1, '#a8d8f5');
      // sides (3D thickness)
      c.fillStyle = '#4b8fc2';
      for (const k of s.chunks) {
        if (k.st >= 2) continue;
        const below = isChunk(s, k.c, k.r + 1);
        if (!below || below.st >= 2) c.fillRect(IS.ox + k.c * cs, IS.oy + k.r * cs + cs - 2, cs, 14);
      }
      for (const k of s.chunks) {
        const x = IS.ox + k.c * cs, y = IS.oy + k.r * cs;
        if (k.st === 3) continue;
        if (k.st === 2) {
          const q = k.t / 0.8;
          c.globalAlpha = 1 - q;
          c.save(); c.translate(x + cs / 2, y + cs / 2 + q * 30); c.rotate(q * 0.6 * ((k.c + k.r) % 2 ? 1 : -1)); c.scale(1 - q * 0.4, 1 - q * 0.4);
          c.fillStyle = '#9fd3f5'; c.fillRect(-cs / 2, -cs / 2, cs, cs); c.restore();
          c.globalAlpha = 1; continue;
        }
        const shake = k.st === 1 ? Math.sin(g.t * 50 + k.c) * 1.5 * (k.t / 1.3) : 0;
        c.fillStyle = ig; c.fillRect(x + shake, y, cs + 1, cs + 1);
        if (k.st === 1) { c.fillStyle = `rgba(30,90,160,${0.1 + k.t * 0.2})`; c.fillRect(x + shake, y, cs, cs); }
        c.fillStyle = 'rgba(255,255,255,0.7)';
        c.fillRect(x + k.spk[0] + shake, y + k.spk[1], 3, 3); c.fillRect(x + k.spk[2] + shake, y + k.spk[3], 2, 2);
        if (k.st === 1) {
          c.strokeStyle = `rgba(30,80,140,${0.4 + k.t / 2})`; c.lineWidth = 2;
          c.beginPath(); c.moveTo(x + cs / 2, y + cs / 2);
          const n = Math.ceil(k.t / 1.3 * 4);
          for (let i = 0; i < n; i++) c.lineTo(x + k.crack[i * 2], y + k.crack[i * 2 + 1]);
          c.stroke();
        }
      }
      // moving glint across the ice
      const gx = IS.ox + ((s.waves * 160) % (IS.cols * cs + 400)) - 200;
      c.fillStyle = 'rgba(255,255,255,0.18)';
      c.beginPath(); c.moveTo(gx, IS.oy); c.lineTo(gx + 60, IS.oy); c.lineTo(gx - 60, IS.oy + IS.rows * cs); c.lineTo(gx - 120, IS.oy + IS.rows * cs); c.fill();
      const ps = g.players.filter((p) => !p.out).sort((a, b) => a.y - b.y);
      for (const p of ps) {
        if (p.falling) { const k = Math.min(1, p.fall / 0.6); g.blob(c, p, p.x, p.y + k * 30, 28 * (1 - k * 0.7), { mood: 'wow', alpha: 1 - k, shadow: false }); continue; }
        const sp = Math.hypot(p.vx, p.vy);
        drawP(g, c, p, 28, { mood: p.dashT > 0 ? 'angry' : sp > 300 ? 'wow' : 'happy', rot: U.clamp(p.vx / 1600, -0.25, 0.25) });
        // earmuffs
        c.strokeStyle = '#eceff1'; c.lineWidth = 4; c.beginPath(); c.arc(p.x, p.y - 4, 27, Math.PI * 1.15, Math.PI * 1.85); c.stroke();
        c.fillStyle = '#ffffff'; c.beginPath(); c.arc(p.x - 26, p.y - 4, 7, 0, TAU); c.arc(p.x + 26, p.y - 4, 7, 0, TAU); c.fill();
        cdArc(c, p.x, p.y + 44, p.dashCd / 1.4, 'rgba(20,60,110,0.6)');
      }
      g.vignette(c, 0.4);
    },
  });
  function isChunk(s, c, r) { return c < 0 || r < 0 || c >= IS.cols || r >= IS.rows ? null : s.chunks[r * IS.cols + c]; }
  function isSolid(s, x, y) {
    const k = isChunk(s, Math.floor((x - IS.ox) / IS.cs), Math.floor((y - IS.oy) / IS.cs));
    return !!k && (k.st <= 1 || (k.st === 2 && k.t < 0.12));
  }

  // ===================================================================== 11. SHEEP HERDING
  MM.register({
    id: 'sheep-herding', name: 'Sheep Herding', emoji: '🐑', hue: 90,
    tag: 'Herd sheep into your pen!',
    desc: 'Fluffy sheep run away from you. Get behind them and push them into the pen in YOUR colour. BARK to scare them fast!',
    controls: 'Move · Action = BARK (scares sheep away)',
    goal: 'Most sheep penned wins!',
    duration: 45, rankBy: 'score',
    init(g) {
      const s = g.state, A = g.arena;
      const corners = [[A.x, A.y], [A.x + A.w, A.y + A.h], [A.x + A.w, A.y], [A.x, A.y + A.h]];
      s.pens = corners.map(([x, y], k) => ({ x, y, owner: g.players[k] || null }));
      s.penR = 135;
      s.sheep = [];
      const n = 10 + g.players.length * 2;
      for (let i = 0; i < n; i++) s.sheep.push(newSheep(W / 2 + U.rand(-200, 200), H / 2 + 40 + U.rand(-130, 130)));
      s.cloudT = 0; s.flowers = [];
      for (let i = 0; i < 70; i++) s.flowers.push({ x: U.rand(A.x, A.x + A.w), y: U.rand(A.y, A.y + A.h), c: U.choice(['#fff', '#ffe066', '#ffafcc']) });
      place(g, g.spawnRing(W / 2, H / 2 + 40, 250), (p) => ({ barkCd: 0, barkT: 0, tgt: null, tgtT: 0 }));
    },
    update(g, dt) {
      const s = g.state, A = g.arena;
      s.cloudT += dt;
      for (const p of g.players) {
        p.barkCd -= dt; p.barkT -= dt;
        physics(p, dt, 2000, 6);
        boxClamp(p, A.x, A.y, A.x + A.w, A.y + A.h, 24, 0.3);
        if (p.in.ap && p.barkCd <= 0) {
          p.barkCd = 1.6; p.barkT = 0.35; p.squish = 0.3;
          g.sfx('pop'); g.fx.ring(p.x, p.y, p.color.light, 210);
          g.fx.text(p.x, p.y - 50, 'WOOF!', p.color.light, 26);
          for (const sh of s.sheep) {
            if (sh.z > 0) continue;
            const d = U.dist(p.x, p.y, sh.x, sh.y);
            if (d < 220 && d > 0) { const n = U.norm(sh.x - p.x, sh.y - p.y); sh.vx += n.x * (520 - d); sh.vy += n.y * (520 - d); sh.scared = 0.6; }
          }
        }
      }
      bump(g, 24, 0.5);
      const sh = s.sheep;
      for (let i = 0; i < sh.length; i++) {
        const a = sh[i];
        if (a.z > 0 || a.vz) {
          a.vz -= 1200 * dt; a.z += a.vz * dt;
          if (a.z <= 0) { a.z = 0; if (a.vz < -300) { a.vz = 260; g.fx.burst(a.x, a.y + 14, '#fff', 6, { speed: 120, life: 0.3, gravity: 0 }); } else a.vz = 0; }
          continue;
        }
        let ax = 0, ay = 0, cx = 0, cy = 0, vx = 0, vy = 0, nn = 0;
        for (let j = 0; j < sh.length; j++) {
          if (i === j) continue;
          const b = sh[j]; if (b.z > 0) continue;
          const dx = a.x - b.x, dy = a.y - b.y, d2 = dx * dx + dy * dy;
          if (d2 < 4900) {
            nn++; cx += b.x; cy += b.y; vx += b.vx; vy += b.vy;
            if (d2 < 1300) { const d = Math.sqrt(d2) || 1; ax += dx / d * (36 - d) * 18; ay += dy / d * (36 - d) * 18; }
          }
        }
        if (nn) { ax += (cx / nn - a.x) * 1.2 + (vx / nn - a.vx) * 0.8; ay += (cy / nn - a.y) * 1.2 + (vy / nn - a.vy) * 0.8; }
        for (const p of g.players) {
          const dx = a.x - p.x, dy = a.y - p.y, d = Math.hypot(dx, dy);
          if (d < 170 && d > 0) { const f = (170 - d) / 170; ax += dx / d * f * 1300; ay += dy / d * f * 1300; a.scared = Math.max(a.scared, 0.2); }
        }
        a.wph += dt * U.rand(0.5, 1.5);
        ax += Math.cos(a.wph) * 40; ay += Math.sin(a.wph * 0.7) * 40;
        // walls & unowned corners push back
        const m = 40;
        if (a.x < A.x + m) ax += (A.x + m - a.x) * 30; if (a.x > A.x + A.w - m) ax -= (a.x - (A.x + A.w - m)) * 30;
        if (a.y < A.y + m) ay += (A.y + m - a.y) * 30; if (a.y > A.y + A.h - m) ay -= (a.y - (A.y + A.h - m)) * 30;
        a.vx += ax * dt; a.vy += ay * dt;
        const drag = Math.exp(-2.4 * dt); a.vx *= drag; a.vy *= drag;
        const sp = Math.hypot(a.vx, a.vy), mx = a.scared > 0 ? 270 : 90;
        if (sp > mx) { a.vx *= mx / sp; a.vy *= mx / sp; }
        a.scared -= dt;
        a.x = U.clamp(a.x + a.vx * dt, A.x + 14, A.x + A.w - 14); a.y = U.clamp(a.y + a.vy * dt, A.y + 14, A.y + A.h - 14);
        a.walk += sp * dt * 0.08;
        for (const pen of s.pens) {
          const d = U.dist(a.x, a.y, pen.x, pen.y);
          if (d < s.penR - 20) {
            if (pen.owner) {
              const o = pen.owner;
              g.addScore(o, 1, { x: a.x, y: a.y - 40 });
              g.fx.burst(a.x, a.y, [o.color.main, o.color.light, '#fff'], 24, { speed: 260, life: 0.6, gravity: 100, shape: 'star' });
              g.sfx('coin');
              Object.assign(a, newSheep(W / 2 + U.rand(-180, 180), H / 2 + 40 + U.rand(-120, 120)), { z: 420, vz: 0 });
            } else { const n = U.norm(a.x - pen.x, a.y - pen.y); a.vx += n.x * 600 * dt * 10; a.vy += n.y * 600 * dt * 10; }
            break;
          }
        }
      }
    },
    bot(g, p, dt) {
      const s = g.state;
      const pen = s.pens.find((q) => q.owner === p), sk = g.botSkill;
      const live = s.sheep.filter((a) => a.z <= 0);
      p.tgtT -= dt;
      // pick what to herd: Easy re-thinks rarely and often picks a poor sheep; Expert picks a
      // bunch near its own pen and drives the whole group
      if (!p.tgt || p.tgt.z > 0 || p.tgtT <= 0) {
        p.tgtT = U.lerp(2.6, 0.5, sk) * U.rand(0.8, 1.2);
        let best = null, bv = 1e9;
        for (const a of live) {
          let nb = 0; for (const b of live) if (b !== a && Math.abs(b.x - a.x) < 90 && Math.abs(b.y - a.y) < 90) nb++;
          const v = U.dist(a.x, a.y, pen.x, pen.y) + U.dist(p.x, p.y, a.x, a.y) * 0.7 - sk * Math.min(4, nb) * 45 + Math.random() * U.lerp(500, 0, sk);
          if (v < bv) { bv = v; best = a; }
        }
        p.tgt = best;
      }
      const a = p.tgt;
      if (!a) return { x: 0, y: 0 };
      // aim at the group around the chosen sheep (Expert) or just that sheep (Easy)
      let cx = a.x, cy = a.y;
      if (sk > 0.5) { let n = 1; for (const b of live) if (b !== a && U.dist(a.x, a.y, b.x, b.y) < 90) { cx += b.x; cy += b.y; n++; } cx /= n; cy /= n; }
      // a slow bot steers from where things were a moment ago
      p.seeT = (p.seeT || 0) - dt;
      if (p.seeT <= 0 || !p.seeC) { p.seeT = U.lerp(0.4, 0.02, sk) * U.rand(0.7, 1.3); p.seeC = { x: cx, y: cy }; }
      cx = p.seeC.x; cy = p.seeC.y;
      const n = U.norm(cx - pen.x, cy - pen.y);
      const back = U.lerp(85, 75, sk), bx = cx + n.x * back, by = cy + n.y * back;
      let tx = bx, ty = by;
      const dS = U.dist(p.x, p.y, cx, cy), aD = Math.atan2(p.y - cy, p.x - cx), aB = Math.atan2(n.y, n.x), dA = wrapA(aB - aD);
      if (sk > 0.5) {
        // Expert: circle around the sheep just outside their scare range, then close in behind
        const R = 185;
        if (Math.abs(dA) > 0.55 && dS < R + 60) {
          const w = aD + Math.sign(dA) * Math.min(Math.abs(dA), 0.7), r = Math.max(R, dS * 0.9);
          tx = cx + Math.cos(w) * r; ty = cy + Math.sin(w) * r;
        } else if (Math.abs(dA) <= 0.55 && U.dist(p.x, p.y, bx, by) < 90) { tx = cx - n.x * 30; ty = cy - n.y * 30; }
        else if (Math.abs(dA) > 0.55) { tx = cx + Math.cos(aB) * (R + 20); ty = cy + Math.sin(aB) * (R + 20); }
      } else {
        // Easy: swings around clumsily (and often scatters the sheep doing it)
        const dot = (p.x - cx) * -n.x + (p.y - cy) * -n.y, swing = 200;
        if (dot > -20 && dS < swing + 40) {
          const side = (p.x - cx) * -n.y + (p.y - cy) * n.x >= 0 ? 1 : -1;
          tx = cx - n.y * side * swing + n.x * 60; ty = cy + n.x * side * swing + n.y * 60;
        } else if (U.dist(p.x, p.y, bx, by) < 70) { tx = cx - n.x * 20; ty = cy - n.y * 20; }
      }
      const A = g.arena; tx = U.clamp(tx, A.x + 26, A.x + A.w - 26); ty = U.clamp(ty, A.y + 26, A.y + A.h - 26);
      const mv = g.steer(p, tx, ty, 1.0);
      const behind = U.dist(p.x, p.y, bx, by) < 80;
      const dPen = U.dist(cx, cy, pen.x, pen.y);
      if (sk > 0.5) {
        // bark only when it drives the group straight at my pen and won't scatter sheep elsewhere
        const toS = U.norm(cx - p.x, cy - p.y), al = toS.x * -n.x + toS.y * -n.y;
        mv.a = behind && al > 0.92 && dPen < 520 && dPen > 150 && Math.random() < sk;
      } else mv.a = U.dist(p.x, p.y, a.x, a.y) < 200 && g.chance(U.lerp(0.9, 0.3, sk / 0.5), dt); // barks whenever
      return mv;
    },
    hudText(g, p) { return p.score + ' 🐑'; },
    draw(g, c) {
      const s = g.state, A = g.arena;
      g.bg(c, '#8ed16f', '#5aa64a');
      c.fillStyle = 'rgba(255,255,255,0.06)';
      for (let y = 0; y < H; y += 80) c.fillRect(0, y, W, 40);
      for (const f of s.flowers) { c.fillStyle = f.c; c.beginPath(); c.arc(f.x, f.y, 2.5, 0, TAU); c.fill(); }
      // pens
      for (const pen of s.pens) {
        const sa = pen.x < W / 2 ? (pen.y < H / 2 ? 0 : -Math.PI / 2) : (pen.y < H / 2 ? Math.PI / 2 : Math.PI);
        if (pen.owner) {
          c.fillStyle = pen.owner.color.main; c.globalAlpha = 0.35 + 0.1 * Math.sin(g.t * 3);
          c.beginPath(); c.moveTo(pen.x, pen.y); c.arc(pen.x, pen.y, s.penR, sa, sa + Math.PI / 2); c.closePath(); c.fill();
          c.globalAlpha = 1;
          c.strokeStyle = '#8d6e63'; c.lineWidth = 6; c.beginPath(); c.arc(pen.x, pen.y, s.penR, sa, sa + Math.PI / 2); c.stroke();
          c.fillStyle = '#5d4037';
          for (let k = 0; k <= 6; k++) { const a = sa + k * Math.PI / 12; c.fillRect(pen.x + Math.cos(a) * s.penR - 4, pen.y + Math.sin(a) * s.penR - 10, 8, 18); }
          // flag
          const fa = sa + Math.PI / 4, fx = pen.x + Math.cos(fa) * 60, fy = pen.y + Math.sin(fa) * 60;
          c.strokeStyle = '#4e342e'; c.lineWidth = 3; c.beginPath(); c.moveTo(fx, fy + 20); c.lineTo(fx, fy - 30); c.stroke();
          c.fillStyle = pen.owner.color.main; c.beginPath(); c.moveTo(fx, fy - 30); c.quadraticCurveTo(fx + 18, fy - 26 + Math.sin(g.t * 6) * 4, fx + 30, fy - 22); c.lineTo(fx, fy - 12); c.fill();
          g.text(c, String(pen.owner.score), pen.x + Math.cos(fa) * 92, pen.y + Math.sin(fa) * 92, { size: 30, color: pen.owner.color.light });
        } else {
          c.fillStyle = '#c8a45a'; c.beginPath(); c.moveTo(pen.x, pen.y); c.arc(pen.x, pen.y, s.penR - 20, sa, sa + Math.PI / 2); c.closePath(); c.fill();
          c.strokeStyle = '#a07a30'; c.lineWidth = 3; for (let k = 1; k < 5; k++) { c.beginPath(); c.arc(pen.x, pen.y, k * 24, sa, sa + Math.PI / 2); c.stroke(); }
        }
      }
      // drifting cloud shadows
      c.fillStyle = 'rgba(0,40,0,0.08)';
      for (let i = 0; i < 3; i++) { const x = ((s.cloudT * 25 + i * 500) % (W + 400)) - 200; c.beginPath(); c.ellipse(x, 200 + i * 170, 180, 70, 0, 0, TAU); c.fill(); }
      // sheep + players by y
      const list = s.sheep.map((a) => ({ y: a.y, a })).concat(g.players.map((p) => ({ y: p.y, p }))).sort((u, v) => u.y - v.y);
      for (const it of list) {
        if (it.p) {
          const p = it.p;
          drawP(g, c, p, 26, { mood: p.barkT > 0 ? 'wow' : 'happy' });
          // dog ears
          c.fillStyle = p.color.dark;
          c.beginPath(); c.ellipse(p.x - 22, p.y - 14, 7, 14, 0.4, 0, TAU); c.ellipse(p.x + 22, p.y - 14, 7, 14, -0.4, 0, TAU); c.fill();
          cdArc(c, p.x, p.y + 42, p.barkCd / 1.6, 'rgba(0,60,0,0.5)');
          continue;
        }
        drawSheep(c, it.a, g.t);
      }
      g.vignette(c, 0.3);
    },
  });
  function newSheep(x, y) { return { x, y, vx: 0, vy: 0, z: 0, vz: 0, wph: U.rand(0, 6), walk: U.rand(0, 6), scared: 0, face: 1 }; }
  function drawSheep(c, a, t) {
    const z = a.z;
    c.fillStyle = 'rgba(0,0,0,0.22)'; c.beginPath(); c.ellipse(a.x, a.y + 14, 20 * (1 - Math.min(0.6, z / 600)), 6, 0, 0, TAU); c.fill();
    if (Math.abs(a.vx) > 5) a.face = a.vx > 0 ? 1 : -1;
    const y = a.y - z - Math.abs(Math.sin(a.walk)) * 3;
    c.fillStyle = '#3e2723';
    for (const lx of [-9, -3, 4, 10]) c.fillRect(a.x + lx, y + 6 + Math.sin(a.walk + lx) * 2, 3, 9);
    c.fillStyle = '#ffffff';
    c.beginPath();
    c.arc(a.x - 9, y, 10, 0, TAU); c.arc(a.x + 8, y, 10, 0, TAU); c.arc(a.x, y - 6, 11, 0, TAU); c.arc(a.x, y + 4, 10, 0, TAU);
    c.fill();
    c.strokeStyle = '#d7d7d7'; c.lineWidth = 1.5; c.stroke();
    c.fillStyle = '#3e2723'; c.beginPath(); c.ellipse(a.x + a.face * 16, y - 3, 7, 6, 0, 0, TAU); c.fill();
    c.fillStyle = '#fff'; c.beginPath(); c.arc(a.x + a.face * 18, y - 5, 2, 0, TAU); c.fill();
    if (a.scared > 0.3) MM.text(c, '!', a.x, y - 26, { size: 18, color: '#ff4d6d' });
  }

  // ===================================================================== 12. BULLET SPIRAL
  const BS_COLS = ['#ff4fd8', '#4fd1ff', '#ffde4f', '#8cff4f', '#ff7a3d'];
  MM.register({
    id: 'bullet-spiral', name: 'Bullet Spiral', emoji: '🌀', hue: 260,
    tag: 'Dodge the bullet storm!',
    desc: 'A space boss spins in the middle firing spirals, rings and bursts of glowing bullets that get crazier over time. Three hits and you are out!',
    controls: 'Move · Action = DASH (tiny shield)',
    goal: 'Last one standing wins!',
    duration: 45, rankBy: 'survival',
    init(g) {
      const s = g.state;
      s.bx = W / 2; s.by = H / 2 + 40; s.bullets = []; s.pat = -1; s.patT = 1.5; s.fireT = 0; s.spin = 0; s.charge = 1; s.dir = 1;
      s.stars = [];
      for (let i = 0; i < 120; i++) s.stars.push({ a: U.rand(0, TAU), r: U.rand(40, 800), s: U.rand(0.5, 2) });
      place(g, g.spawnRing(s.bx, s.by, 250), () => ({ lives: 3, inv: 1, thinkT: 0, mv: { x: 0, y: 0 }, hitT: 0 }));
    },
    update(g, dt) {
      const s = g.state, A = g.arena;
      const L = Math.min(5, Math.floor(g.t / 8));
      s.patT -= dt; s.charge = Math.max(0, s.charge - dt);
      if (s.patT <= 0) {
        s.pat = s.pat < 0 ? 0 : U.choice([0, 1, 2, 3, 4].filter((k) => k !== s.pat && (k < 2 + L)));
        s.patT = U.rand(4, 5.5); s.charge = 0.6; s.dir = Math.random() < 0.5 ? 1 : -1; s.fireT = 0.6;
        g.sfx('spin');
      }
      s.fireT -= dt; s.spin += dt * 1.7 * s.dir;
      const sp = 150 + L * 20;
      const fire = (a, v, col, r = 8) => { if (s.bullets.length < 520) s.bullets.push({ x: s.bx + Math.cos(a) * 60, y: s.by + Math.sin(a) * 60, vx: Math.cos(a) * v, vy: Math.sin(a) * v, r, col }); };
      if (s.fireT <= 0 && s.charge <= 0) {
        switch (s.pat) {
          case 0: { const arms = 3 + Math.floor(L / 2); for (let k = 0; k < arms; k++) fire(s.spin * 1.3 + k * TAU / arms, sp, 0); s.fireT = 0.11; break; }
          case 1: { const n = 16 + L * 3, gap = U.randi(0, n - 1); for (let k = 0; k < n; k++) if (Math.abs(k - gap) > 1) fire(s.spin + k * TAU / n, sp * 0.9, 1, 9); s.fireT = Math.max(0.55, 1.0 - L * 0.08); g.sfx('shoot'); break; }
          case 2: { const al = g.alive(); if (al.length) { const q = U.choice(al); const a = Math.atan2(q.y - s.by, q.x - s.bx); const n = 3 + Math.floor(L / 2); for (let k = 0; k < n; k++) fire(a + (k - (n - 1) / 2) * 0.13, sp * 1.35, 2, 7); } s.fireT = 0.6; g.sfx('shoot'); break; }
          case 3: { for (let k = 0; k < 2; k++) { fire(s.spin * 1.6 + k * Math.PI, sp, 3); fire(-s.spin * 1.6 + k * Math.PI + 0.5, sp, 3); } s.fireT = 0.13; break; }
          case 4: { const n = 22 + L * 2; for (let k = 0; k < n; k++) fire(s.spin + k * TAU / n, sp * (k % 2 ? 0.7 : 1.05), 4, 7); s.fireT = Math.max(0.7, 1.1 - L * 0.06); g.sfx('shoot'); break; }
        }
      }
      for (let i = s.bullets.length - 1; i >= 0; i--) {
        const b = s.bullets[i];
        b.x += b.vx * dt; b.y += b.vy * dt;
        if (b.x < -20 || b.x > W + 20 || b.y < 70 || b.y > H + 20) s.bullets.splice(i, 1);
      }
      for (const p of g.players) {
        if (p.out) continue;
        p.inv -= dt; p.hitT -= dt;
        if (dash(g, p, dt, 650, 1.4, ['#fff', '#b388ff'])) p.inv = Math.max(p.inv, 0.25);
        physics(p, dt, 2500, 9);
        boxClamp(p, A.x, A.y, A.x + A.w, A.y + A.h, 20, 0.2);
        const d = U.dist(p.x, p.y, s.bx, s.by);
        if (d < 100) { const n = U.norm(p.x - s.bx, p.y - s.by); p.x = s.bx + n.x * 100; p.y = s.by + n.y * 100; }
        if (p.inv <= 0) {
          for (let i = s.bullets.length - 1; i >= 0; i--) {
            const b = s.bullets[i], dx = b.x - p.x, dy = b.y - p.y, rr = b.r + 12;
            if (dx * dx + dy * dy < rr * rr) {
              s.bullets.splice(i, 1);
              p.lives--; p.inv = 1.6; p.hitT = 0.4; p.squish = 0.35;
              g.fx.burst(p.x, p.y, [BS_COLS[b.col], '#fff', p.color.light], 22, { speed: 320, life: 0.5, gravity: 0, shape: 'star' });
              g.sfx('hit'); g.shake(8);
              if (p.lives <= 0) g.eliminate(p); else g.fx.text(p.x, p.y - 50, 'OUCH!', '#ff8fa3', 28);
              break;
            }
          }
        }
        p.score = p.lives;
      }
      bump(g, 20, 0.4);
    },
    bot(g, p, dt) {
      const s = g.state, A = g.arena;
      p.thinkT -= dt;
      if (p.thinkT > 0) return p.mv;
      const sk = Math.pow(g.botSkill, 0.9); // dodging quality climbs steeply toward Expert
      p.thinkT = U.lerp(0.26, 0.03, sk) * U.rand(0.7, 1.3);
      // Easy reads only the bullets right next to it, a short moment ahead, and sometimes
      // freezes; Expert scans wider, further ahead, and blinks through with the dash shield
      const sp = 270, look = U.lerp(0.12, 0.42, sk), rad = U.lerp(120, 230, sk);
      const near = s.bullets.filter((b) => Math.abs(b.x - p.x) < rad && Math.abs(b.y - p.y) < rad);
      const taus = sk > 0.5 ? [look * 0.25, look * 0.55, look] : [look * 0.4, look];
      const N = sk > 0.5 ? 16 : 8;
      let best = { x: 0, y: 0 }, bs = 1e18, stay = 0;
      for (let k = -1; k < N; k++) {
        const dx = k < 0 ? 0 : Math.cos(k * TAU / N), dy = k < 0 ? 0 : Math.sin(k * TAU / N);
        let pen = 0;
        for (const tau of taus) {
          const px = p.x + dx * sp * tau, py = p.y + dy * sp * tau, w = 1 + (look - tau) * 4;
          for (const b of near) {
            const ex = b.x + b.vx * tau - px, ey = b.y + b.vy * tau - py;
            const d2 = ex * ex + ey * ey, R = b.r + 12 + U.lerp(6, 18, sk);
            if (d2 < R * R) { const d = Math.sqrt(d2); pen += (R - d) * (R - d) * w; }
          }
          if (px < A.x + 40 || px > A.x + A.w - 40 || py < A.y + 40 || py > A.y + A.h - 40) pen += 800;
          const dc = U.dist(px, py, s.bx, s.by);
          pen += Math.abs(dc - U.lerp(260, 300, sk)) * 0.6;
        }
        pen += Math.random() * 900 * (1 - sk);
        if (k < 0) stay = pen;
        if (pen < bs) { bs = pen; best = { x: dx, y: dy }; }
      }
      if (sk < 0.5 && bs > 600 && Math.random() < U.lerp(0.35, 0, sk / 0.5)) best = { x: 0, y: 0 };
      // dash = a tiny shield: an Expert saves it for a hit it can't otherwise avoid
      const hitSoon = near.some((b) => { const ex = b.x + b.vx * 0.12 - p.x, ey = b.y + b.vy * 0.12 - p.y; return ex * ex + ey * ey < (b.r + 16) * (b.r + 16); });
      p.mv = { x: best.x, y: best.y, a: p.dashCd <= 0 && p.inv <= 0 && (sk > 0.4 ? hitSoon && bs > 300 : bs > 1400 && Math.random() < 0.3) && Math.random() < U.lerp(0.2, 1, sk) };
      return p.mv;
    },
    hudText(g, p) { return heartText(p.lives); },
    draw(g, c) {
      const s = g.state;
      g.bg(c, '#05010f', '#1a0636');
      // nebula
      for (const [x, y, r, col] of [[260, 220, 300, '120,40,200'], [1050, 520, 340, '200,30,120'], [700, 650, 260, '30,90,200']]) {
        const ng = c.createRadialGradient(x, y, 10, x, y, r);
        ng.addColorStop(0, `rgba(${col},0.35)`); ng.addColorStop(1, `rgba(${col},0)`);
        c.fillStyle = ng; c.fillRect(x - r, y - r, r * 2, r * 2);
      }
      // swirling stars
      c.fillStyle = '#fff';
      for (const st of s.stars) {
        const a = st.a + g.t * (20 / st.r);
        c.globalAlpha = 0.4 + 0.4 * Math.sin(g.t * 3 + st.r);
        c.fillRect(s.bx + Math.cos(a) * st.r, s.by + Math.sin(a) * st.r * 0.7, st.s, st.s);
      }
      c.globalAlpha = 1;
      // arena rim
      c.strokeStyle = 'rgba(179,136,255,0.35)'; c.lineWidth = 3; U.roundRect(c, g.arena.x, g.arena.y, g.arena.w, g.arena.h, 20); c.stroke();
      // boss
      const col = s.pat >= 0 ? BS_COLS[s.pat] : '#b388ff';
      const pul = 1 + 0.06 * Math.sin(g.t * 8) + s.charge * 0.25;
      c.save(); c.translate(s.bx, s.by);
      const hg = c.createRadialGradient(0, 0, 20, 0, 0, 130 * pul);
      hg.addColorStop(0, 'rgba(255,255,255,0.35)'); hg.addColorStop(0.4, col + '55'); hg.addColorStop(1, 'rgba(0,0,0,0)');
      c.fillStyle = hg; c.beginPath(); c.arc(0, 0, 130 * pul, 0, TAU); c.fill();
      c.rotate(s.spin);
      c.fillStyle = '#2a1650';
      c.beginPath();
      for (let i = 0; i < 16; i++) { const r = i % 2 ? 58 : 76; const a = i * TAU / 16; c.lineTo(Math.cos(a) * r * pul, Math.sin(a) * r * pul); }
      c.closePath(); c.fill();
      c.strokeStyle = col; c.lineWidth = 4; c.stroke();
      c.rotate(-s.spin * 2);
      c.strokeStyle = 'rgba(255,255,255,0.6)'; c.lineWidth = 3;
      for (let i = 0; i < 3; i++) { c.beginPath(); c.arc(0, 0, 48, i * TAU / 3, i * TAU / 3 + 1.2); c.stroke(); }
      c.restore();
      // the eye
      let tgt = null, bd = 1e9;
      for (const p of g.players) if (!p.out) { const d = U.dist(p.x, p.y, s.bx, s.by); if (d < bd) { bd = d; tgt = p; } }
      const look = tgt ? U.norm(tgt.x - s.bx, tgt.y - s.by) : { x: 0, y: 0 };
      c.fillStyle = '#fff'; c.beginPath(); c.arc(s.bx, s.by, 34, 0, TAU); c.fill();
      c.fillStyle = col; c.beginPath(); c.arc(s.bx + look.x * 12, s.by + look.y * 12, 17, 0, TAU); c.fill();
      c.fillStyle = '#12002b'; c.beginPath(); c.arc(s.bx + look.x * 15, s.by + look.y * 15, 9, 0, TAU); c.fill();
      c.fillStyle = '#fff'; c.beginPath(); c.arc(s.bx + look.x * 12 - 5, s.by + look.y * 12 - 6, 4, 0, TAU); c.fill();
      // players
      for (const p of byY(g)) {
        if (p.inv > 0 && Math.sin(g.t * 36) > 0.2) c.globalAlpha = 0.4;
        drawP(g, c, p, 22, { mood: p.hitT > 0 ? 'dizzy' : p.dashT > 0 ? 'angry' : 'wow' });
        if (p.dashT > 0) { c.strokeStyle = '#b388ff'; c.lineWidth = 3; c.beginPath(); c.arc(p.x, p.y, 32, 0, TAU); c.stroke(); }
        c.globalAlpha = 1;
        hearts(c, p.x, p.y - 38, p.lives, 3, 5);
      }
      // bullets: batched by colour, glow + core
      for (let k = 0; k < BS_COLS.length; k++) {
        c.fillStyle = BS_COLS[k]; c.globalAlpha = 0.28; c.beginPath();
        for (const b of s.bullets) if (b.col === k) { c.moveTo(b.x + b.r * 1.8, b.y); c.arc(b.x, b.y, b.r * 1.8, 0, TAU); }
        c.fill(); c.globalAlpha = 1; c.beginPath();
        for (const b of s.bullets) if (b.col === k) { c.moveTo(b.x + b.r, b.y); c.arc(b.x, b.y, b.r, 0, TAU); }
        c.fill();
      }
      c.fillStyle = '#fff'; c.beginPath();
      for (const b of s.bullets) { c.moveTo(b.x + b.r * 0.45, b.y); c.arc(b.x, b.y, b.r * 0.45, 0, TAU); }
      c.fill();
      g.vignette(c, 0.45);
    },
  });
})();
