/* Minigame Mayhem — reflex minigames (reaction, timing and brain games). Contract: games/README.md. */
'use strict';
(function () {
  const { U, W, H } = MM;
  const TAU = U.TAU;

  // ------------------------------------------------------------------ shared helpers
  const DIRS = ['L', 'D', 'U', 'R'];
  const DV = { L: { x: -1, y: 0 }, R: { x: 1, y: 0 }, U: { x: 0, y: -1 }, D: { x: 0, y: 1 } };
  const ANG = { R: 0, D: Math.PI / 2, L: Math.PI, U: -Math.PI / 2 };
  const DCOL = { L: '#c77dff', D: '#3fa7ff', U: '#4ee07a', R: '#ff4d6d' };
  const DLIGHT = { L: '#ecd4ff', D: '#cfe9ff', U: '#d2ffe0', R: '#ffd0da' };

  function gauss() { let u = 0; while (!u) u = Math.random(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(TAU * Math.random()); }
  // the stick/keys as one of four directions (or null when centred)
  function dirOf(p) {
    const x = p.in.x, y = p.in.y;
    if (Math.abs(x) < 0.5 && Math.abs(y) < 0.5) return null;
    return Math.abs(x) > Math.abs(y) ? (x > 0 ? 'R' : 'L') : (y > 0 ? 'D' : 'U');
  }
  // edge-detected direction press: call exactly once per frame per player
  function dirPress(p) { const d = dirOf(p), prev = p._dirPrev; p._dirPrev = d; return d && d !== prev ? d : null; }
  // press + hold-to-repeat (menus / cursors); call once per frame
  function dirRepeat(p, dt, first = 0.3, rep = 0.09) {
    const d = dirOf(p);
    if (!d) { p._rd = null; return null; }
    if (d !== p._rd) { p._rd = d; p._rt = first; return d; }
    p._rt -= dt; if (p._rt <= 0) { p._rt = rep; return d; }
    return null;
  }
  // bots: hold an input for a few frames, then release (so edge detection sees a fresh press)
  function botHeld(p, dt) { if (p.bHold > 0) { p.bHold -= dt; return p.bOut; } return null; }
  function botPush(p, out, hold = 0.05) { p.bHold = hold; p.bOut = out; return out; }
  const PRESS = { x: 0, y: 0, a: true }, IDLE = { x: 0, y: 0, a: false };
  function botDir(p, d) { return botPush(p, { x: DV[d].x, y: DV[d].y, a: false }); }
  // per-player columns across the play area
  function cols(g, x0 = 40, w0 = W - 80) { const n = g.players.length, w = w0 / n; return g.players.map((p, k) => ({ x: x0 + k * w, w, cx: x0 + k * w + w / 2 })); }
  function arrow(c, x, y, s, dir, fill, stroke, lw = 3) {
    c.save(); c.translate(x, y); c.rotate(ANG[dir]);
    c.beginPath();
    c.moveTo(s, 0); c.lineTo(0, -s); c.lineTo(0, -s * 0.42); c.lineTo(-s * 0.9, -s * 0.42);
    c.lineTo(-s * 0.9, s * 0.42); c.lineTo(0, s * 0.42); c.lineTo(0, s); c.closePath();
    if (fill) { c.fillStyle = fill; c.fill(); }
    if (stroke) { c.strokeStyle = stroke; c.lineWidth = lw; c.lineJoin = 'round'; c.stroke(); }
    c.restore();
  }
  function starPath(c, x, y, r, n = 5, inner = 0.5, rot = -Math.PI / 2) {
    c.beginPath();
    for (let i = 0; i < n * 2; i++) { const rr = i % 2 ? r * inner : r, a = rot + i * Math.PI / n; c.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); }
    c.closePath();
  }
  function panel(c, x, y, w, h, p, o = {}) {
    c.fillStyle = 'rgba(0,0,0,0.3)'; U.roundRect(c, x + 4, y + 6, w, h, o.r || 18); c.fill();
    const gr = c.createLinearGradient(0, y, 0, y + h);
    gr.addColorStop(0, o.top || 'rgba(20,12,40,0.82)'); gr.addColorStop(1, o.bottom || 'rgba(8,4,20,0.9)');
    c.fillStyle = gr; U.roundRect(c, x, y, w, h, o.r || 18); c.fill();
    c.strokeStyle = p ? p.color.main : 'rgba(255,255,255,0.3)'; c.lineWidth = o.lw || 4; c.stroke();
  }
  function emo(c, ch, x, y, size) { c.font = `${size}px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#000'; c.fillText(ch, x, y); }
  function leader(g) { let b = null; for (const p of g.players) if (!b || p.score > b.score) b = p; return b && b.score > 0 && g.players.filter((q) => q.score === b.score).length === 1 ? b : null; }

  // ===================================================================== 1. QUICK DRAW
  const FAKES = ['DRAB!', 'DRAMA!', 'DREAM!', 'CLAW!', 'DRAWER!', 'DRIP!', 'DRUM!'];
  function qdReset(p) { p.fired = false; p.early = false; p.rt = null; p.place = -1; p.gunT = 0; p.bandit = 0; p.bFireAt = null; }
  function drawBandit(c, x, y, k, fall, t) {
    c.save(); c.translate(x, y);
    // post
    c.fillStyle = '#5a3a1e'; c.fillRect(-5, -10, 10, 22);
    c.scale(1, Math.max(0.06, Math.cos(fall * Math.PI / 2)));
    c.rotate(Math.sin(t * 2 + k) * 0.02 * (1 - fall));
    // board silhouette
    c.fillStyle = '#c98b4a'; c.strokeStyle = '#5a3a1e'; c.lineWidth = 4;
    c.beginPath(); c.moveTo(-34, -10); c.lineTo(-40, -70); c.quadraticCurveTo(0, -84, 40, -70); c.lineTo(34, -10); c.closePath(); c.fill(); c.stroke();
    c.beginPath(); c.arc(0, -98, 24, 0, TAU); c.fill(); c.stroke();
    // hat
    c.fillStyle = '#3b2412'; c.beginPath(); c.ellipse(0, -118, 40, 8, 0, 0, TAU); c.fill();
    U.roundRect(c, -20, -146, 40, 30, 8); c.fill();
    // bandana + eyes
    c.fillStyle = ['#d62828', '#1d3557', '#2a9d8f', '#6a4c93'][k % 4];
    c.beginPath(); c.moveTo(-24, -96); c.lineTo(24, -96); c.lineTo(0, -72); c.closePath(); c.fill();
    c.fillStyle = '#1a1a2e'; c.fillRect(-12, -108, 7, 4); c.fillRect(5, -108, 7, 4);
    // target rings on the chest
    c.strokeStyle = '#fff3d6'; c.lineWidth = 3; c.beginPath(); c.arc(0, -42, 14, 0, TAU); c.stroke();
    c.fillStyle = '#d62828'; c.beginPath(); c.arc(0, -42, 6, 0, TAU); c.fill();
    c.restore();
  }
  function cowboyHat(c, x, y, r, col, tilt) {
    c.save(); c.translate(x, y); c.rotate(tilt || 0);
    c.fillStyle = col; c.beginPath(); c.ellipse(0, 0, r * 1.1, r * 0.22, 0, 0, TAU); c.fill();
    c.beginPath(); c.moveTo(-r * 0.55, 0); c.quadraticCurveTo(-r * 0.6, -r * 0.75, 0, -r * 0.62); c.quadraticCurveTo(r * 0.6, -r * 0.75, r * 0.55, 0); c.closePath(); c.fill();
    c.fillStyle = 'rgba(0,0,0,0.35)'; c.fillRect(-r * 0.55, -r * 0.16, r * 1.1, r * 0.12);
    c.restore();
  }
  MM.register({
    id: 'quick-draw', name: 'Quick Draw', emoji: '🤠', hue: 28,
    tag: 'Fastest finger in the West!',
    desc: 'High noon on Main Street. Wait for the sheriff to yell DRAW!, then fire before anyone else. Shoot early and you lose a point. Watch out for fake calls!',
    controls: 'Action = FIRE (only after DRAW!)',
    goal: 'Most points after all the duels wins!',
    duration: 40, rankBy: 'score',
    init(g) {
      const s = g.state;
      Object.assign(s, { phase: 'ready', el: 0, len: 1.6, duel: 1, cue: 0, word: 'DUEL 1', wordT: 0, fake: false, fakeAt: -1, order: 0, dust: [], weed: { x: -80, v: 150, rot: 0, y: 470 }, winner: null });
      const C = cols(g, 100, W - 200);
      g.players.forEach((p, k) => { p.cx = C[k].cx; p.x = p.cx; p.y = 600; p.squish = 0; qdReset(p); });
      for (let i = 0; i < 40; i++) s.dust.push({ x: U.rand(0, W), y: U.rand(380, H), v: U.rand(10, 40), r: U.rand(1, 3) });
    },
    update(g, dt) {
      const s = g.state;
      s.el += dt; s.wordT += dt;
      for (const p of g.players) {
        p.squish = Math.max(0, p.squish - dt * 1.4); p.gunT -= dt;
        if (p.bandit > 0 && p.bandit < 1) p.bandit = Math.min(1, p.bandit + dt * 5);
      }
      for (const d of s.dust) { d.x += d.v * dt; if (d.x > W + 5) d.x = -5; }
      const wd = s.weed; wd.x += wd.v * dt; wd.rot += wd.v * dt / 22; if (wd.x > W + 300) { wd.x = -200; wd.v = U.rand(110, 220); wd.y = U.rand(440, 500); }
      if (s.phase === 'ready') {
        if (s.el >= s.len) {
          s.phase = 'wait'; s.el = 0; s.len = U.rand(1.6, 4.0); s.cue++; s.fake = false;
          s.fakeAt = s.duel > 1 && Math.random() < 0.55 ? U.rand(0.5, s.len - 0.6) : -1;
          s.word = 'Steady...'; s.wordT = 0;
        }
      } else if (s.phase === 'wait') {
        if (s.fakeAt >= 0 && s.el >= s.fakeAt) { s.fakeAt = -1; s.fake = true; s.word = U.choice(FAKES); s.wordT = 0; s.cue++; g.sfx('blip'); }
        for (const p of g.players) if (p.in.ap && !p.early) {
          p.early = true; p.squish = 0.35; g.addScore(p, -1, { x: p.cx, y: p.y - 120 });
          g.fx.text(p.cx, p.y - 80, 'TOO SOON!', '#ff8fa3', 30); g.sfx('bad'); g.shake(4);
          g.fx.burst(p.cx + 30, p.y + 40, ['#d9a066', '#f2d0a4'], 14, { speed: 160, life: 0.5, gravity: 300, angle: -Math.PI / 2, spread: 1.2 });
        }
        if (s.el >= s.len) {
          s.phase = 'draw'; s.el = 0; s.word = 'DRAW!'; s.wordT = 0; s.cue++; s.fake = false; s.order = 0;
          g.sfx('go'); g.flash('#fff3c4', 0.35); g.shake(5);
        }
      } else if (s.phase === 'draw') {
        for (const p of g.players) if (p.in.ap && !p.fired && !p.early) {
          p.fired = true; p.rt = s.el; p.place = s.order++; p.gunT = 0.25; p.bandit = 0.01; p.squish = 0.25;
          const pts = [3, 1, 0, 0][p.place];
          if (pts) g.addScore(p, pts, { x: p.cx, y: 330 });
          g.sfx('shoot'); g.shake(p.place === 0 ? 8 : 3);
          g.fx.burst(p.cx, 330, ['#c98b4a', '#8a5a2b', '#fff3d6'], 18, { speed: 320, life: 0.6, gravity: 600, shape: 'square', size: 7 });
          g.fx.burst(p.cx + 38, p.y - 12, ['#fff', '#ffe27a', '#ff9f1c'], 10, { speed: 220, life: 0.25, gravity: 0, shape: 'star' });
          if (p.place === 0) { s.winner = p; g.fx.text(p.cx, 280, 'FASTEST!', p.color.light, 36); g.sfx('coin'); }
        }
        const live = g.players.filter((p) => !p.early);
        if (s.el > 1.8 || live.every((p) => p.fired)) {
          s.phase = 'result'; s.el = 0; s.len = 1.7;
          s.word = s.winner && s.order ? s.winner.name + ' wins the duel!' : 'Nobody fired!'; s.wordT = 0;
        }
      } else if (s.phase === 'result') {
        if (s.el >= s.len) {
          s.duel++; s.phase = 'ready'; s.el = 0; s.len = 1.1; s.word = 'DUEL ' + s.duel; s.wordT = 0; s.winner = null;
          g.players.forEach(qdReset);
        }
      }
    },
    bot(g, p, dt) {
      const s = g.state;
      const h = botHeld(p, dt); if (h) return h;
      if (p.bCue !== s.cue) {
        p.bCue = s.cue; p.bFireAt = null;
        if (s.phase === 'draw') p.bFireAt = g.t + g.reaction() + 0.04;
        else if (s.phase === 'wait' && s.fake && Math.random() < U.lerp(0.45, 0.06, g.botSkill)) p.bFireAt = g.t + g.reaction() * 0.8;
      }
      if (s.phase === 'wait' && !p.early && g.chance(U.lerp(0.06, 0.004, g.botSkill), dt)) return botPush(p, PRESS);
      if (p.bFireAt !== null && g.t >= p.bFireAt) { p.bFireAt = null; return botPush(p, PRESS); }
      return IDLE;
    },
    hudText(g, p) { return p.score + ' pts'; },
    draw(g, c) {
      const s = g.state, t = g.t;
      // sunset sky
      const sk = c.createLinearGradient(0, 0, 0, 400);
      sk.addColorStop(0, '#2b1055'); sk.addColorStop(0.45, '#c2397a'); sk.addColorStop(0.8, '#ff8c42'); sk.addColorStop(1, '#ffd07a');
      c.fillStyle = sk; c.fillRect(0, 0, W, 400);
      const sy = 360 + Math.sin(t * 0.3) * 6;
      const sg = c.createRadialGradient(W / 2, sy, 20, W / 2, sy, 260);
      sg.addColorStop(0, 'rgba(255,240,180,0.95)'); sg.addColorStop(0.35, 'rgba(255,190,90,0.5)'); sg.addColorStop(1, 'rgba(255,120,60,0)');
      c.fillStyle = sg; c.fillRect(0, 100, W, 300);
      c.fillStyle = '#fff1c1'; c.beginPath(); c.arc(W / 2, sy, 80, 0, TAU); c.fill();
      // mesas, two parallax layers
      for (let L = 0; L < 2; L++) {
        c.fillStyle = L ? '#6b2d5c' : '#8c3b5a';
        c.beginPath(); c.moveTo(0, 400);
        const off = (t * (4 + L * 6)) % 400;
        for (let x = -400; x <= W + 400; x += 200) {
          const bx = x - off, hgt = 40 + ((x / 200 + L * 3) % 3) * 22 + L * 20;
          c.lineTo(bx, 400 - (L ? 20 : 0)); c.lineTo(bx + 30, 400 - hgt); c.lineTo(bx + 140, 400 - hgt); c.lineTo(bx + 170, 400 - (L ? 20 : 0));
        }
        c.lineTo(W, 400); c.closePath(); c.fill();
      }
      // street
      const gr = c.createLinearGradient(0, 380, 0, H);
      gr.addColorStop(0, '#e0a458'); gr.addColorStop(1, '#8c4f22');
      c.fillStyle = gr; c.fillRect(0, 380, W, H - 380);
      c.strokeStyle = 'rgba(90,50,20,0.25)'; c.lineWidth = 3;
      for (let i = -6; i <= 6; i++) { c.beginPath(); c.moveTo(W / 2 + i * 40, 390); c.lineTo(W / 2 + i * 260, H); c.stroke(); }
      for (const d of s.dust) { c.fillStyle = 'rgba(255,230,190,0.45)'; c.fillRect(d.x, d.y, d.r * 2, d.r); }
      // tumbleweed
      c.save(); c.translate(s.weed.x, s.weed.y - Math.abs(Math.sin(s.weed.rot)) * 18); c.rotate(s.weed.rot);
      c.strokeStyle = '#9c6b30'; c.lineWidth = 3;
      for (let i = 0; i < 6; i++) { c.beginPath(); c.ellipse(0, 0, 24, 12, i * Math.PI / 6, 0, TAU); c.stroke(); }
      c.restore();
      // bandit cutouts
      g.players.forEach((p, k) => drawBandit(c, p.cx, 380, k, p.bandit, t));
      // tracers
      for (const p of g.players) if (p.gunT > 0.08) {
        c.strokeStyle = `rgba(255,240,170,${p.gunT * 3})`; c.lineWidth = 5;
        c.beginPath(); c.moveTo(p.cx + 38, p.y - 14); c.lineTo(p.cx, 338); c.stroke();
      }
      // cowboys
      const tense = s.phase === 'wait' ? 1 : 0;
      for (const p of g.players) {
        const bob = Math.sin(t * 3 + p.i) * 2 + (tense ? Math.sin(t * 30 + p.i) * 1.2 : 0);
        const mood = p.early ? 'sad' : p.place === 0 ? 'grin' : p.fired ? 'happy' : s.phase === 'draw' ? 'wow' : 'angry';
        g.blob(c, p, p.cx, p.y + bob, 44, { look: { x: 0, y: -1 }, mood, squash: p.squish * Math.sin(t * 40) * 0.5, crown: leader(g) === p });
        cowboyHat(c, p.cx, p.y + bob - 38, 44, MM.shade(p.color.dark, -0.2), p.early ? -0.4 : Math.sin(t * 2 + p.i) * 0.05);
        // revolver
        const up = p.gunT > 0 ? -0.9 : p.fired ? -0.5 : 0.6;
        c.save(); c.translate(p.cx + 36, p.y + bob + 6); c.rotate(up);
        c.fillStyle = '#4a4e69'; c.fillRect(0, -5, 30, 10); c.fillStyle = '#22223b'; c.fillRect(-4, -2, 12, 18);
        c.restore();
        if (p.gunT > 0.1) { c.fillStyle = '#fff7b0'; starPath(c, p.cx + 52, p.y - 24, 20, 6, 0.45, t * 9); c.fill(); }
        // reaction readout
        const ly = p.y + 76;
        if (p.early) g.text(c, 'TOO SOON', p.cx, ly, { size: 22, color: '#ff8fa3' });
        else if (p.rt !== null) g.text(c, p.rt.toFixed(3) + 's', p.cx, ly, { size: 24, color: p.place === 0 ? '#ffe27a' : '#fff' });
        else g.text(c, p.name, p.cx, ly, { size: 20, color: p.color.light });
      }
      // banner
      const k = Math.min(1, s.wordT / 0.18), pop = U.easeOutBack(k);
      if (s.phase === 'draw') {
        c.save(); c.translate(W / 2 + U.rand(-3, 3), 190); c.scale(pop * (1 + Math.sin(t * 30) * 0.03), pop);
        g.text(c, 'DRAW!', 0, 0, { size: 150, color: '#ff3d3d', strokeWidth: 20 }); c.restore();
      } else if (s.phase === 'wait') {
        if (s.word === 'Steady...') g.text(c, 'Steady...', W / 2, 190, { size: 56 + Math.sin(t * 6) * 3, color: '#fff3d6' });
        else { c.save(); c.translate(W / 2, 190); c.scale(pop, pop); g.text(c, s.word, 0, 0, { size: 120, color: '#ffe9a8', strokeWidth: 16 }); c.restore(); }
        g.text(c, 'wait for it...', W / 2, 262, { size: 22, color: 'rgba(255,255,255,0.75)', stroke: false });
      } else {
        c.save(); c.translate(W / 2, 190); c.scale(pop, pop);
        g.text(c, s.word, 0, 0, { size: s.phase === 'ready' ? 72 : 52, color: s.phase === 'ready' ? '#ffcf33' : '#fff' }); c.restore();
        if (s.phase === 'ready') g.text(c, 'hands on holsters', W / 2, 256, { size: 22, color: '#fff3d6', stroke: false });
      }
      g.vignette(c, 0.4);
    },
  });

  // ===================================================================== 2. STOP THE CLOCK
  const SC_FADE = [3.5, 2.5, 1.5];
  function gear(c, x, y, r, teeth, rot, col) {
    c.save(); c.translate(x, y); c.rotate(rot); c.fillStyle = col;
    c.beginPath();
    for (let i = 0; i < teeth * 2; i++) { const a = i * Math.PI / teeth, rr = i % 2 ? r : r * 1.14; c.lineTo(Math.cos(a - 0.12) * rr, Math.sin(a - 0.12) * rr); c.lineTo(Math.cos(a + 0.12) * rr, Math.sin(a + 0.12) * rr); }
    c.closePath(); c.arc(0, 0, r * 0.35, 0, TAU, true); c.fill('evenodd');
    c.restore();
  }
  MM.register({
    id: 'stop-the-clock', name: 'Stop the Clock', emoji: '⏱️', hue: 40,
    tag: 'Stop at exactly 10.00!',
    desc: 'The giant stopwatch counts up, then vanishes into fog! Press to stop your clock as close to 10.00 seconds as you can. It vanishes sooner every round.',
    controls: 'Action = STOP your clock',
    goal: 'Closest to 10.00 s scores the most!',
    duration: 48, rankBy: 'score',
    init(g) {
      const s = g.state;
      Object.assign(s, { round: 1, phase: 'intro', el: 0, clock: 0, lastSec: 0, steam: [] });
      const C = cols(g);
      g.players.forEach((p, k) => { p.cx = C[k].cx; p.cw = C[k].w; p.x = p.cx; p.y = 540; scReset(g, p); });
    },
    update(g, dt) {
      const s = g.state;
      s.el += dt;
      for (const p of g.players) { p.squish = Math.max(0, p.squish - dt * 1.5); p.btn = Math.max(0, p.btn - dt * 3); }
      if (Math.random() < dt * 6) s.steam.push({ x: U.choice([70, W - 70]) + U.rand(-10, 10), y: 420, r: U.rand(10, 20), life: 2 });
      for (let i = s.steam.length - 1; i >= 0; i--) { const st = s.steam[i]; st.y -= 40 * dt; st.r += 12 * dt; st.life -= dt; if (st.life <= 0) s.steam.splice(i, 1); }
      if (s.phase === 'intro') {
        if (s.el >= 1.4) { s.phase = 'run'; s.el = 0; s.clock = 0; s.lastSec = 0; g.sfx('go'); }
      } else if (s.phase === 'run') {
        s.clock += dt;
        const sec = Math.floor(s.clock);
        if (sec !== s.lastSec) { s.lastSec = sec; if (s.clock < SC_FADE[s.round - 1]) g.sfx('tick'); }
        if (Math.abs(s.clock - SC_FADE[s.round - 1]) < dt) { g.sfx('whoosh'); }
        for (const p of g.players) if (p.in.ap && !p.stopped) {
          p.stopped = true; p.st = s.clock; p.squish = 0.4; p.btn = 1;
          g.sfx('ding'); g.fx.ring(p.cx, 600, p.color.light, 60);
          g.fx.burst(p.cx, 600, [p.color.main, '#ffe27a'], 10, { speed: 200, life: 0.4, gravity: 0, shape: 'star' });
        }
        if (s.clock >= 12.5 || g.players.every((p) => p.stopped)) scReveal(g);
      } else if (s.phase === 'reveal') {
        if (s.el >= 3.0) {
          if (s.round >= 3) { g.finish(); return; }
          s.round++; s.phase = 'intro'; s.el = 0;
          for (const p of g.players) scReset(g, p);
        }
      }
    },
    bot(g, p, dt) {
      const s = g.state;
      const h = botHeld(p, dt); if (h) return h;
      if (s.phase === 'run' && !p.stopped && s.clock >= p.bTarget) return botPush(p, PRESS);
      return IDLE;
    },
    hudText(g, p) { return p.score + ' pts'; },
    draw(g, c) {
      const s = g.state, t = g.t;
      g.bg(c, '#14262b', '#3a2416');
      // gears in the background
      gear(c, 160, 240, 120, 14, t * 0.3, 'rgba(201,150,60,0.18)');
      gear(c, 330, 120, 70, 10, -t * 0.52, 'rgba(201,150,60,0.14)');
      gear(c, W - 170, 230, 130, 16, -t * 0.25, 'rgba(201,150,60,0.18)');
      gear(c, W - 360, 110, 60, 9, t * 0.55, 'rgba(201,150,60,0.13)');
      gear(c, W / 2, 260, 230, 24, t * 0.1, 'rgba(255,200,90,0.06)');
      // pipes + steam
      c.fillStyle = '#7a5a2e';
      c.fillRect(60, 420, 22, 300); c.fillRect(W - 82, 420, 22, 300);
      for (const st of s.steam) { c.fillStyle = `rgba(230,230,230,${st.life * 0.12})`; c.beginPath(); c.arc(st.x, st.y, st.r, 0, TAU); c.fill(); }
      // big stopwatch
      const cx = W / 2, cy = 262, R = 140;
      const fade = SC_FADE[s.round - 1];
      let vis = 1;
      if (s.phase === 'run') vis = U.clamp(1 - (s.clock - fade) / 0.5, 0, 1);
      if (s.phase === 'intro') vis = 1;
      c.fillStyle = '#c9963c'; U.roundRect(c, cx - 22, cy - R - 40, 44, 34, 8); c.fill();
      c.fillStyle = '#8a6420'; c.beginPath(); c.arc(cx, cy - R - 46, 16, 0, TAU); c.fill();
      const rim = c.createLinearGradient(cx - R, cy - R, cx + R, cy + R);
      rim.addColorStop(0, '#fff0b8'); rim.addColorStop(0.5, '#d4a53c'); rim.addColorStop(1, '#7a5216');
      c.fillStyle = rim; c.beginPath(); c.arc(cx, cy, R + 14, 0, TAU); c.fill();
      const face = c.createRadialGradient(cx - 40, cy - 50, 10, cx, cy, R);
      face.addColorStop(0, '#fffdf5'); face.addColorStop(1, '#e8dcc0');
      c.fillStyle = face; c.beginPath(); c.arc(cx, cy, R, 0, TAU); c.fill();
      // target wedge at 10
      const a10 = -Math.PI / 2 + 10 / 12 * TAU;
      c.fillStyle = 'rgba(255,190,40,0.45)'; c.beginPath(); c.moveTo(cx, cy); c.arc(cx, cy, R - 6, a10 - 0.08, a10 + 0.08); c.closePath(); c.fill();
      c.strokeStyle = '#3a2a16';
      for (let i = 0; i < 60; i++) {
        const a = -Math.PI / 2 + i / 60 * TAU, big = i % 5 === 0;
        c.lineWidth = big ? 4 : 1.5;
        c.beginPath(); c.moveTo(cx + Math.cos(a) * (R - (big ? 20 : 10)), cy + Math.sin(a) * (R - (big ? 20 : 10))); c.lineTo(cx + Math.cos(a) * (R - 4), cy + Math.sin(a) * (R - 4)); c.stroke();
      }
      for (let i = 0; i < 12; i++) {
        const a = -Math.PI / 2 + i / 12 * TAU;
        g.text(c, String(i), cx + Math.cos(a) * (R - 38), cy + Math.sin(a) * (R - 38), { size: i === 10 ? 26 : 18, color: i === 10 ? '#c77700' : '#3a2a16', stroke: false });
      }
      const shown = s.phase === 'reveal' ? s.clock : s.phase === 'intro' ? 0 : s.clock;
      c.globalAlpha = s.phase === 'reveal' ? 1 : vis;
      const ha = -Math.PI / 2 + shown / 12 * TAU;
      c.strokeStyle = '#d62828'; c.lineWidth = 5; c.lineCap = 'round';
      c.beginPath(); c.moveTo(cx - Math.cos(ha) * 20, cy - Math.sin(ha) * 20); c.lineTo(cx + Math.cos(ha) * (R - 16), cy + Math.sin(ha) * (R - 16)); c.stroke();
      c.fillStyle = '#3a2a16'; U.roundRect(c, cx - 62, cy + 34, 124, 40, 10); c.fill();
      g.text(c, shown.toFixed(2), cx, cy + 55, { size: 30, color: '#7dffb0', stroke: false, font: 'monospace', weight: 800 });
      c.globalAlpha = 1;
      c.fillStyle = '#3a2a16'; c.beginPath(); c.arc(cx, cy, 9, 0, TAU); c.fill();
      // fog over the face once it vanishes
      if (s.phase === 'run' && vis < 1) {
        c.save(); c.beginPath(); c.arc(cx, cy, R, 0, TAU); c.clip();
        c.globalAlpha = 1 - vis;
        c.fillStyle = '#5b4b6b'; c.fillRect(cx - R, cy - R, R * 2, R * 2);
        for (let i = 0; i < 9; i++) {
          const a = t * (0.4 + i * 0.07) + i * 1.3, rr = 40 + (i % 3) * 30;
          c.fillStyle = `rgba(${200 + i * 6},${190 + i * 5},230,0.35)`;
          c.beginPath(); c.arc(cx + Math.cos(a) * rr, cy + Math.sin(a * 1.3) * rr * 0.7, 50 + (i % 4) * 12, 0, TAU); c.fill();
        }
        c.restore();
        g.text(c, '?', cx, cy + Math.sin(t * 3) * 6, { size: 120 * (1 + Math.sin(t * 4) * 0.05), color: '#fff', strokeWidth: 12 });
      }
      // round banner
      if (s.phase === 'intro') {
        const k = U.easeOutBack(Math.min(1, s.el / 0.3));
        c.save(); c.translate(cx, cy); c.scale(k, k);
        c.fillStyle = 'rgba(20,10,30,0.8)'; U.roundRect(c, -260, -60, 520, 120, 24); c.fill();
        g.text(c, 'ROUND ' + s.round + ' / 3', 0, -20, { size: 46, color: '#ffcf33' });
        g.text(c, 'clock vanishes at ' + fade.toFixed(1) + ' s', 0, 30, { size: 26, color: '#fff' });
        c.restore();
      }
      // player stations
      const n = g.players.length;
      g.players.forEach((p) => {
        const x = p.cx - p.cw / 2 + 8, w = p.cw - 16, y = 440, h = 246;
        panel(c, x, y, w, h, p, { top: 'rgba(70,45,20,0.92)', bottom: 'rgba(30,18,8,0.95)' });
        // brass plunger button
        const bx = p.cx, by = 612, press = p.btn * 10 + (p.stopped ? 8 : 0);
        c.fillStyle = '#5c4320'; U.roundRect(c, bx - 54, by + 6, 108, 30, 10); c.fill();
        const bg = c.createRadialGradient(bx - 14, by - 14 + press, 4, bx, by + press, 46);
        bg.addColorStop(0, p.stopped ? '#9aa0a6' : p.color.light); bg.addColorStop(1, p.stopped ? '#4a4e55' : p.color.dark);
        c.fillStyle = bg; c.beginPath(); c.ellipse(bx, by + press, 44, 26, 0, Math.PI, 0); c.lineTo(bx + 44, by + 10); c.lineTo(bx - 44, by + 10); c.closePath(); c.fill();
        // blob leaning on the button
        const lean = p.stopped ? 10 : 0;
        g.blob(c, p, bx, 530 + lean + Math.sin(t * 4 + p.i) * 3, 38, { look: { x: 0, y: s.phase === 'run' ? -1 : 0.4 }, mood: p.result ? (p.result.rank === 0 ? 'grin' : p.result.d > 1 ? 'sad' : 'happy') : p.stopped ? 'wow' : 'happy', squash: p.squish * Math.sin(t * 40) * 0.5, crown: leader(g) === p });
        // readout
        let str = '--.--', col = 'rgba(255,255,255,0.5)';
        if (s.phase === 'reveal' && p.result) {
          const k = Math.min(1, s.el / 0.8);
          if (p.stopped) { str = (p.st * k).toFixed(2); col = k < 1 ? '#fff' : p.result.d < 0.05 ? '#ffe27a' : p.result.rank === 0 ? '#7dffb0' : '#fff'; }
          else { str = 'NO STOP'; col = '#ff8fa3'; }
        } else if (p.stopped) { str = 'STOPPED'; col = p.color.light; }
        g.text(c, str, p.cx, 470, { size: n > 3 ? 30 : 36, color: col });
        if (s.phase === 'reveal' && p.result && p.stopped && s.el > 0.8) {
          const dd = p.st - 10;
          g.text(c, (dd >= 0 ? '+' : '') + dd.toFixed(2), p.cx, 670, { size: 22, color: Math.abs(dd) < 0.05 ? '#ffe27a' : '#ffd6a5' });
        }
      });
      g.vignette(c, 0.45);
    },
  });
  function scReset(g, p) {
    p.stopped = false; p.st = 0; p.result = null; p.squish = 0; p.btn = 0;
    // per-bot timing: counting blind after the clock fades, a weak bot drifts a lot (and often
    // jumps the gun), an Expert counts almost perfectly; later rounds fade sooner = harder
    const sk = p.skill ?? g.botSkill, blind = 10 - (SC_FADE[(g.state.round || 1) - 1] || 2.5);
    const sd = U.lerp(0.95, 0.025, Math.pow(sk, 0.8)) * (0.6 + blind * 0.06);
    p.bTarget = 10 + gauss() * sd - (Math.random() < U.lerp(0.3, 0, sk) ? U.rand(0.3, 1.2) : 0);
  }
  function scReveal(g) {
    const s = g.state;
    s.phase = 'reveal'; s.el = 0;
    const ps = g.players.map((p) => ({ p, d: p.stopped ? Math.abs(p.st - 10) : 99 })).sort((a, b) => a.d - b.d);
    const PTS = [5, 3, 2, 1];
    let rank = 0;
    ps.forEach((e, k) => {
      if (k > 0 && e.d > ps[k - 1].d) rank = k;
      e.p.result = { rank, d: e.d };
      let pts = e.d < 50 ? PTS[rank] || 0 : 0;
      if (e.d < 0.05) { pts += 3; g.fx.text(e.p.cx, 400, 'PERFECT!', '#ffe27a', 40); g.fx.confetti(e.p.cx, 450, 50); g.sfx('fanfare'); }
      if (pts) g.addScore(e.p, pts, { x: e.p.cx, y: 430 });
    });
    g.sfx('win'); g.shake(4);
  }

  // ===================================================================== 3. SIMON SEQUENCE
  function simonPad(c, x, y, R, lit, size, opts = {}) {
    // base
    c.fillStyle = 'rgba(0,0,0,0.55)'; c.beginPath(); c.arc(x, y + R * 0.06, R, 0, TAU); c.fill();
    const bg = c.createRadialGradient(x, y - R * 0.3, R * 0.1, x, y, R);
    bg.addColorStop(0, '#3a2466'); bg.addColorStop(1, '#130828');
    c.fillStyle = bg; c.beginPath(); c.arc(x, y, R, 0, TAU); c.fill();
    c.strokeStyle = opts.ring || '#ff4fd8'; c.lineWidth = Math.max(3, R * 0.04); c.stroke();
    for (const d of DIRS) {
      const on = lit && lit[d] > 0, k = on ? 1.18 : 1;
      const ax = x + DV[d].x * R * 0.6, ay = y + DV[d].y * R * 0.6;
      if (on) { c.fillStyle = DCOL[d]; c.globalAlpha = 0.35; c.beginPath(); c.arc(ax, ay, size * 1.9, 0, TAU); c.fill(); c.globalAlpha = 1; }
      arrow(c, ax, ay, size * k, d, on ? DLIGHT[d] : MM.shade(DCOL[d], -0.45), on ? '#fff' : DCOL[d], Math.max(2, size * 0.14));
    }
  }
  MM.register({
    id: 'simon-sequence', name: 'Simon Sequence', emoji: '🧠', hue: 300,
    tag: 'Watch it, then repeat it!',
    desc: 'The neon pad flashes a sequence of arrows. Repeat it with your stick or arrow keys before time runs out. Every round it gets one longer. One slip and you are out!',
    controls: 'Stick / arrows = repeat the sequence',
    goal: 'Last brain standing wins!',
    duration: 45, rankBy: 'survival',
    init(g) {
      const s = g.state;
      Object.assign(s, { seq: [U.choice(DIRS), U.choice(DIRS), U.choice(DIRS)], phase: 'show', el: -0.6, pid: 0, lit: {}, msg: '', limit: 0, stars: [] });
      for (let i = 0; i < 60; i++) s.stars.push({ x: U.rand(0, W), y: U.rand(0, 340), r: U.rand(0.5, 2), ph: U.rand(0, TAU) });
      const C = cols(g);
      g.players.forEach((p, k) => { p.cx = C[k].cx; p.cw = C[k].w; p.x = p.cx; p.y = 540; simonReset(p); p.squish = 0; });
    },
    update(g, dt) {
      const s = g.state, L = s.seq.length;
      s.el += dt;
      for (const d of DIRS) s.lit[d] = Math.max(0, (s.lit[d] || 0) - dt);
      for (const p of g.players) {
        p.squish = Math.max(0, p.squish - dt * 1.5);
        for (const d of DIRS) p.lit[d] = Math.max(0, p.lit[d] - dt);
        const d = dirPress(p);
        if (!d || p.out || s.phase !== 'input' || p.done || p.fail) continue;
        p.lit[d] = 0.22; p.squish = 0.2;
        if (d === s.seq[p.pos]) {
          p.pos++; g.sfx('blip');
          g.fx.burst(p.cx + DV[d].x * 40, 560 + DV[d].y * 40, DCOL[d], 6, { speed: 140, life: 0.35, gravity: 0, shape: 'star' });
          if (p.pos >= L) { p.done = true; p.score += 1 + Math.max(0, s.limit - s.el) * 0.1; g.sfx('good'); g.fx.text(p.cx, 470, 'NICE!', '#7dffb0', 30); g.fx.sparkle(p.cx, 560, p.color.light, 14); }
        } else {
          p.fail = true; g.sfx('bad'); g.shake(6); g.fx.text(p.cx, 470, 'OOPS!', '#ff8fa3', 34);
          g.fx.burst(p.cx, 560, ['#ff4d6d', '#fff'], 20, { speed: 260, life: 0.5, gravity: 200 });
        }
      }
      const step = Math.max(0.3, 0.62 - L * 0.03);
      if (s.phase === 'show') {
        if (s.el >= 0) {
          const idx = Math.floor(s.el / step);
          if (idx !== s.lastIdx && idx < L) { s.lastIdx = idx; s.lit[s.seq[idx]] = step * 0.7; g.sfx('blip'); g.fx.ring(W / 2 + DV[s.seq[idx]].x * 78, 232 + DV[s.seq[idx]].y * 78, DCOL[s.seq[idx]], 50, 0.3); }
          if (s.el >= L * step + 0.25) { s.phase = 'input'; s.el = 0; s.pid++; s.limit = 2.2 + L * 0.6; g.sfx('go'); }
        }
      } else if (s.phase === 'input') {
        const alive = g.alive();
        if (s.el >= s.limit) for (const p of alive) if (!p.done && !p.fail) { p.fail = true; g.fx.text(p.cx, 470, 'TOO SLOW!', '#ff8fa3', 30); g.sfx('bad'); }
        if (alive.every((p) => p.done || p.fail)) {
          s.phase = 'judge'; s.el = 0; s.pid++;
          const fails = alive.filter((p) => p.fail);
          if (fails.length === alive.length) { s.msg = 'Everyone slipped! Again!'; s.again = true; }
          else if (s.seq.length <= 3) { s.again = false; s.msg = 'Warm-up done! Now it counts'; }
          else { s.again = false; s.msg = fails.length ? fails.length + ' out!' : 'Perfect! +1 arrow'; fails.forEach((p) => g.eliminate(p, { x: p.cx, y: 560 })); }
        }
      } else if (s.phase === 'judge') {
        if (s.el >= 1.3) {
          if (!s.again) s.seq.push(U.choice(DIRS));
          s.phase = 'show'; s.el = -0.35; s.lastIdx = -1; s.pid++;
          for (const p of g.players) if (!p.out) simonReset(p);
        }
      }
    },
    bot(g, p, dt) {
      const s = g.state;
      const h = botHeld(p, dt); if (h) return h;
      if (s.phase !== 'input' || p.done || p.fail) { p.bNext = null; return IDLE; }
      if (p.bNext == null) p.bNext = g.t + (p.pos === 0 ? U.lerp(0.75, 0.35, g.botSkill) : U.lerp(0.5, 0.2, g.botSkill)) * U.rand(0.7, 1.3);
      if (g.t >= p.bNext) {
        p.bNext = null;
        const L = s.seq.length;
        let d = s.seq[p.pos];
        if (Math.random() < U.lerp(0.06, 0.009, g.botSkill) * Math.max(0.3, (L - 2) * 0.2)) d = U.choice(DIRS.filter((q) => q !== d));
        return botDir(p, d);
      }
      return IDLE;
    },
    hudText(g, p) { return p.out ? 'OUT' : 'ALIVE · ' + g.state.seq.length; },
    draw(g, c) {
      const s = g.state, t = g.t, L = s.seq.length;
      // synthwave sky
      const sk = c.createLinearGradient(0, 0, 0, 380);
      sk.addColorStop(0, '#0b0221'); sk.addColorStop(0.6, '#3a0ca3'); sk.addColorStop(1, '#f72585');
      c.fillStyle = sk; c.fillRect(0, 0, W, 380);
      for (const st of s.stars) { c.fillStyle = `rgba(255,255,255,${0.4 + 0.4 * Math.sin(t * 3 + st.ph)})`; c.fillRect(st.x, st.y, st.r * 2, st.r * 2); }
      // striped sun
      const sun = c.createLinearGradient(0, 160, 0, 380);
      sun.addColorStop(0, '#ffe066'); sun.addColorStop(1, '#ff4f9a');
      c.save(); c.beginPath(); c.arc(W / 2, 330, 190, Math.PI, 0); c.clip();
      c.fillStyle = sun; c.fillRect(W / 2 - 200, 130, 400, 260);
      c.fillStyle = '#3a0ca3';
      for (let i = 0; i < 7; i++) { const yy = 250 + i * 18 + ((t * 20) % 18); c.fillRect(W / 2 - 200, yy, 400, 3 + i * 1.2); }
      c.restore();
      // grid floor
      c.fillStyle = '#120327'; c.fillRect(0, 380, W, H - 380);
      c.strokeStyle = 'rgba(255,79,216,0.55)'; c.lineWidth = 2;
      for (let i = -12; i <= 12; i++) { c.beginPath(); c.moveTo(W / 2 + i * 30, 380); c.lineTo(W / 2 + i * 180, H); c.stroke(); }
      for (let i = 0; i < 10; i++) { const k = ((i + (t * 0.8) % 1) / 10), yy = 380 + k * k * (H - 380); c.globalAlpha = k; c.beginPath(); c.moveTo(0, yy); c.lineTo(W, yy); c.stroke(); }
      c.globalAlpha = 1;
      // the master pad
      simonPad(c, W / 2, 232, 128, s.lit, 34, { ring: s.phase === 'input' ? '#4ee07a' : '#ff4fd8' });
      c.fillStyle = '#0b0221'; c.beginPath(); c.arc(W / 2, 232, 34, 0, TAU); c.fill();
      g.text(c, String(L), W / 2, 234, { size: 34, color: '#ffe066', stroke: false });
      // status line
      let msg = '', col = '#fff';
      if (s.phase === 'show') { msg = L <= 3 ? 'WARM-UP: WATCH...' : 'WATCH...'; col = '#ffb3f0'; }
      else if (s.phase === 'input') { msg = 'YOUR TURN!  ' + Math.max(0, s.limit - s.el).toFixed(1) + 's'; col = '#7dffb0'; }
      else { msg = s.msg; col = '#ffe066'; }
      g.text(c, msg, W / 2, 392, { size: 34, color: col });
      if (s.phase === 'input') {
        const k = Math.max(0, 1 - s.el / s.limit);
        c.fillStyle = 'rgba(0,0,0,0.5)'; U.roundRect(c, W / 2 - 160, 414, 320, 10, 5); c.fill();
        c.fillStyle = k < 0.3 ? '#ff4d6d' : '#4ee07a'; U.roundRect(c, W / 2 - 160, 414, 320 * k, 10, 5); c.fill();
      }
      // player stations
      g.players.forEach((p) => {
        const x = p.cx - p.cw / 2 + 8, w = p.cw - 16, y = 436, h = 250;
        c.globalAlpha = p.out ? 0.4 : 1;
        panel(c, x, y, w, h, p, { top: 'rgba(40,10,70,0.85)', bottom: 'rgba(10,2,25,0.92)' });
        g.blob(c, p, x + 36, y + 38, 26, { mood: p.out ? 'out' : p.fail ? 'sad' : p.done ? 'grin' : s.phase === 'show' ? 'wow' : 'happy', squash: p.squish * Math.sin(t * 40) * 0.5, look: { x: 0.5, y: s.phase === 'show' ? -1 : 0.5 }, feet: false });
        g.text(c, p.name, x + 70, y + 38, { size: 20, align: 'left', color: p.color.light });
        simonPad(c, p.cx, 570, 70, p.lit, 20, { ring: p.color.main });
        // progress dots
        const dw = Math.min(18, (w - 30) / L);
        for (let i = 0; i < L; i++) {
          const dx = p.cx + (i - (L - 1) / 2) * dw;
          c.fillStyle = i < p.pos ? '#7dffb0' : 'rgba(255,255,255,0.2)';
          c.beginPath(); c.arc(dx, 662, dw * 0.32, 0, TAU); c.fill();
        }
        if (p.fail && !p.out) { c.strokeStyle = '#ff4d6d'; c.lineWidth = 12; c.lineCap = 'round'; c.beginPath(); c.moveTo(p.cx - 40, 530); c.lineTo(p.cx + 40, 610); c.moveTo(p.cx + 40, 530); c.lineTo(p.cx - 40, 610); c.stroke(); }
        if (p.done) { c.strokeStyle = '#4ee07a'; c.lineWidth = 12; c.lineCap = 'round'; c.beginPath(); c.moveTo(p.cx - 34, 570); c.lineTo(p.cx - 8, 596); c.lineTo(p.cx + 40, 540); c.stroke(); }
        if (p.out) g.text(c, 'OUT', p.cx, 570, { size: 56, color: '#ff8fa3' });
        c.globalAlpha = 1;
      });
    },
  });
  function simonReset(p) { p.pos = 0; p.done = false; p.fail = false; p.lit = p.lit || { L: 0, R: 0, U: 0, D: 0 }; p.bNext = null; }

  // ===================================================================== 4. RHYTHM ARROWS
  const RA = { bpm: 128, start: 2.2, travel: 1.45, ry: 540, top: 96 };
  MM.register({
    id: 'rhythm-arrows', name: 'Rhythm Arrows', emoji: '🎵', hue: 280,
    tag: 'Hit the arrows on the beat!',
    desc: 'Arrows rain down your lane to the beat. Press the matching direction just as each one reaches the glowing targets. PERFECT hits and combos score big!',
    controls: 'Stick / arrows = hit the matching arrow',
    goal: 'Highest score when the song ends wins!',
    duration: 36, rankBy: 'score',
    init(g) {
      const s = g.state;
      const beat = 60 / RA.bpm; s.beat = beat; s.notes = [];
      let prev = null;
      for (let b = 0; ; b++) {
        const tb = RA.start + b * beat;
        if (tb > g.duration - 1.6) break;
        const sec = tb < 11 ? 0 : tb < 23 ? 1 : 2;
        const add = (tt) => { let d = U.choice(DIRS); if (d === prev && Math.random() < 0.6) d = U.choice(DIRS); prev = d; s.notes.push({ t: tt, d }); };
        if (Math.random() < (sec === 0 ? 0.8 : 0.92)) add(tb);
        if (sec > 0 && Math.random() < (sec === 1 ? 0.3 : 0.5)) add(tb + beat / 2);
      }
      s.beams = [0, 1, 2, 3].map((k) => ({ x: k < 2 ? -40 : W + 40, ph: k * 1.7, col: ['#ff4fd8', '#3fa7ff', '#4ee07a', '#ffcf33'][k] }));
      const C = cols(g);
      g.players.forEach((p, k) => {
        Object.assign(p, { cx: C[k].cx, cw: C[k].w, ni: 0, res: new Int8Array(s.notes.length), combo: 0, best: 0, jt: '', jT: 0, jc: '#fff', fl: { L: 0, R: 0, U: 0, D: 0 }, lean: 0, squish: 0 });
        p.x = p.cx; p.y = 640; p.sp = Math.min(84, p.cw / 4.4); p.as = Math.min(30, p.sp * 0.38);
      });
    },
    update(g, dt) {
      const s = g.state, t = g.t, N = s.notes;
      for (const p of g.players) {
        for (const d of DIRS) p.fl[d] = Math.max(0, p.fl[d] - dt * 4);
        p.jT -= dt; p.lean *= Math.exp(-6 * dt); p.squish = Math.max(0, p.squish - dt * 2);
        // auto-miss notes that slipped past
        while (p.ni < N.length && N[p.ni].t < t - 0.15) { p.res[p.ni] = 2; p.ni++; raJudge(g, p, 'MISS', '#ff8fa3', 0); }
        const d = dirPress(p);
        if (!d) continue;
        p.fl[d] = Math.max(p.fl[d], 0.4); p.lean = DV[d].x * 0.25;
        if (p.ni >= N.length) continue;
        const n = N[p.ni], e = Math.abs(t - n.t);
        if (e > 0.15) continue;
        if (n.d !== d) { p.res[p.ni] = 2; p.ni++; raJudge(g, p, 'WRONG', '#ff8fa3', 0); g.sfx('bad'); continue; }
        p.res[p.ni] = 1; p.ni++;
        const perfect = e < 0.055;
        p.fl[d] = 1;
        raJudge(g, p, perfect ? 'PERFECT' : 'GOOD', perfect ? '#ffe066' : '#7dffb0', perfect ? 3 : 1);
        const ax = p.cx + (DIRS.indexOf(d) - 1.5) * p.sp;
        g.fx.burst(ax, RA.ry, [DCOL[d], '#fff'], perfect ? 12 : 6, { speed: perfect ? 260 : 160, life: 0.35, gravity: 0, shape: 'star' });
        g.sfx(perfect ? 'blip' : 'tick');
      }
    },
    bot(g, p, dt) {
      const s = g.state, N = s.notes;
      const h = botHeld(p, dt); if (h) return h;
      if (p.ni >= N.length) return IDLE;
      if (p.bIdx !== p.ni) {
        p.bIdx = p.ni;
        const n = N[p.ni];
        const r = Math.random();
        p.bAt = n.t + gauss() * U.lerp(0.085, 0.03, g.botSkill) + 0.01;
        p.bDir = r < U.lerp(0.08, 0.01, g.botSkill) ? U.choice(DIRS) : r < U.lerp(0.2, 0.035, g.botSkill) ? null : n.d;
      }
      if (p.bDir && g.t >= p.bAt) { const d = p.bDir; p.bDir = null; return botDir(p, d); }
      return IDLE;
    },
    hudText(g, p) { return p.score + (p.combo >= 5 ? '  x' + p.combo : ''); },
    draw(g, c) {
      const s = g.state, t = g.t, N = s.notes, beat = s.beat;
      const ph = ((t - RA.start) / beat) % 1, pulse = t > RA.start ? Math.exp(-((ph + 1) % 1) * 5) : 0;
      g.bg(c, '#12002b', '#36005e');
      // sweeping spotlights
      c.globalCompositeOperation = 'lighter';
      for (const b of s.beams) {
        const a = Math.PI / 2 + Math.sin(t * 0.8 + b.ph) * 0.6 * (b.x < 0 ? -1 : 1) + (b.x < 0 ? -0.5 : 0.5);
        c.fillStyle = b.col; c.globalAlpha = 0.08 + pulse * 0.06;
        c.beginPath(); c.moveTo(b.x, 80); c.lineTo(b.x + Math.cos(a - 0.12) * 1400, 80 + Math.sin(a - 0.12) * 1400); c.lineTo(b.x + Math.cos(a + 0.12) * 1400, 80 + Math.sin(a + 0.12) * 1400); c.closePath(); c.fill();
      }
      c.globalAlpha = 1; c.globalCompositeOperation = 'source-over';
      // equalizer bars + stage
      for (let i = 0; i < 32; i++) {
        const hh = 30 + Math.abs(Math.sin(t * 3 + i * 0.7)) * 50 * (0.5 + pulse) + (i % 5) * 6;
        c.fillStyle = `hsla(${280 + i * 4},90%,60%,0.35)`; c.fillRect(i * 40 + 4, 612 - hh, 30, hh);
      }
      const st = c.createLinearGradient(0, 612, 0, H); st.addColorStop(0, '#3d1466'); st.addColorStop(1, '#14002a');
      c.fillStyle = st; c.fillRect(0, 612, W, H - 612);
      c.fillStyle = `rgba(255,79,216,${0.4 + pulse * 0.5})`; c.fillRect(0, 610, W, 4);
      // lanes
      for (const p of g.players) {
        const lx = p.cx - p.cw / 2 + 10, lw = p.cw - 20;
        c.fillStyle = 'rgba(5,0,15,0.55)'; U.roundRect(c, lx, RA.top, lw, RA.ry - RA.top + 50, 18); c.fill();
        c.strokeStyle = p.color.main; c.lineWidth = 3; c.globalAlpha = 0.6 + pulse * 0.4; c.stroke(); c.globalAlpha = 1;
        // beat lines
        for (let k = 0; k < 6; k++) {
          const bt = RA.start + Math.ceil((t - RA.start) / beat + k) * beat, yy = RA.ry - (bt - t) / RA.travel * (RA.ry - RA.top);
          if (yy > RA.top && yy < RA.ry) { c.fillStyle = 'rgba(255,255,255,0.07)'; c.fillRect(lx + 6, yy - 1, lw - 12, 2); }
        }
        // receptors
        DIRS.forEach((d, j) => {
          const ax = p.cx + (j - 1.5) * p.sp, f = p.fl[d];
          if (f > 0) { c.fillStyle = DCOL[d]; c.globalAlpha = f * 0.5; c.beginPath(); c.arc(ax, RA.ry, p.as * 1.9, 0, TAU); c.fill(); c.globalAlpha = 1; }
          arrow(c, ax, RA.ry, p.as * (1 + pulse * 0.08 + f * 0.15), d, f > 0.5 ? DLIGHT[d] : 'rgba(255,255,255,0.08)', f > 0 ? '#fff' : 'rgba(255,255,255,0.55)', 3);
        });
        // notes
        for (let i = Math.max(0, p.ni - 4); i < N.length; i++) {
          const n = N[i];
          if (n.t - t > RA.travel + 0.05) break;
          if (p.res[i] === 1) continue;
          const yy = RA.ry - (n.t - t) / RA.travel * (RA.ry - RA.top);
          if (yy > RA.ry + 60 || yy < RA.top + p.as * 0.6) continue;
          c.globalAlpha = U.clamp((yy - RA.top - p.as * 0.6) / 50, 0, 1);
          const ax = p.cx + (DIRS.indexOf(n.d) - 1.5) * p.sp;
          if (p.res[i] === 2) { c.globalAlpha = 0.35; arrow(c, ax, yy, p.as, n.d, '#666', '#999', 2); c.globalAlpha = 1; continue; }
          arrow(c, ax, yy, p.as, n.d, DCOL[n.d], '#fff', 3);
          c.fillStyle = 'rgba(255,255,255,0.35)'; c.beginPath(); c.arc(ax - p.as * 0.25, yy - p.as * 0.2, p.as * 0.18, 0, TAU); c.fill();
          c.globalAlpha = 1;
        }
        // judgement + combo
        if (p.jT > 0) {
          const k = U.easeOutBack(Math.min(1, (0.7 - p.jT) / 0.12));
          c.save(); c.translate(p.cx, RA.ry - 70); c.scale(k, k);
          g.text(c, p.jt, 0, 0, { size: p.cw > 400 ? 34 : 26, color: p.jc }); c.restore();
        }
        if (p.combo >= 5) g.text(c, p.combo + ' COMBO', p.cx, RA.top + 26, { size: 20, color: '#ffe066' });
        // dancer
        const bounce = Math.abs(Math.sin(((t - RA.start) / beat) * Math.PI)) * 12;
        g.blob(c, p, p.cx, 662 - bounce, 30, { rot: p.lean, squash: -0.1 * Math.cos(((t - RA.start) / beat) * TAU) + p.squish * 0.3, mood: p.jc === '#ff8fa3' && p.jT > 0 ? 'sad' : p.combo >= 10 ? 'grin' : 'happy', look: { x: p.lean * 4, y: -0.5 }, walk: t * 8, crown: leader(g) === p });
      }
      // speakers
      for (const sx of [18, W - 18]) {
        const k = 1 + pulse * 0.12;
        c.fillStyle = '#1b0b2e'; c.fillRect(sx - 18, 300, 36, 200);
        c.fillStyle = '#4b2a7a'; c.beginPath(); c.arc(sx, 360, 14 * k, 0, TAU); c.fill(); c.beginPath(); c.arc(sx, 440, 14 * k, 0, TAU); c.fill();
      }
    },
  });
  function raJudge(g, p, txt, col, pts) {
    p.jt = txt; p.jc = col; p.jT = 0.7;
    if (pts) {
      p.combo++; p.best = Math.max(p.best, p.combo);
      g.addScore(p, pts, { fx: false });
      if (p.combo % 10 === 0) { g.addScore(p, 5, { x: p.cx, y: 200 }); g.fx.text(p.cx, 240, p.combo + ' COMBO!', '#ffe066', 32); g.sfx('coin'); g.fx.sparkle(p.cx, 260, '#ffe066', 16); }
    } else { if (p.combo >= 5) g.shake(3); p.combo = 0; p.squish = 0.5; }
  }

  // ===================================================================== 5. BALLOON PUMP
  MM.register({
    id: 'balloon-pump', name: 'Balloon Pump', emoji: '🎈', hue: 195,
    tag: 'Pump it up... but not too much!',
    desc: 'Mash to pump up your balloon. Bigger balloons score more, but each one has a secret popping point! Tie it off with UP before it bursts to bank the points.',
    controls: 'Action = PUMP · Up = tie it off & bank it',
    goal: 'Most air banked when time runs out wins!',
    duration: 35, rankBy: 'score',
    init(g) {
      const s = g.state;
      s.lims = []; for (let i = 0; i < 80; i++) s.lims.push(U.randi(6, 40));
      s.floats = []; s.clouds = [];
      for (let i = 0; i < 6; i++) s.clouds.push({ x: U.rand(0, W), y: U.rand(110, 300), k: U.rand(0.6, 1.3), v: U.rand(8, 22) });
      const C = cols(g);
      g.players.forEach((p, k) => {
        Object.assign(p, { cx: C[k].cx, cw: C[k].w, size: 0, bi: 0, ph: 'pump', cd: 0, pumpT: 0, squish: 0, bLast: false, bTarget: 0 });
        p.x = p.cx; p.y = 500; p.limit = s.lims[0]; bpTarget(g, p);
      });
    },
    update(g, dt) {
      const s = g.state;
      for (const cl of s.clouds) { cl.x += cl.v * dt; if (cl.x > W + 150) cl.x = -150; }
      for (let i = s.floats.length - 1; i >= 0; i--) { const f = s.floats[i]; f.y -= f.vy * dt; f.vy += 30 * dt; f.x += Math.sin(g.t * 2 + f.ph) * 30 * dt; if (f.y < -200) s.floats.splice(i, 1); }
      for (const p of g.players) {
        p.pumpT = Math.max(0, p.pumpT - dt * 5); p.squish = Math.max(0, p.squish - dt * 2);
        const up = dirPress(p) === 'U';
        if (p.cd > 0) { p.cd -= dt; if (p.cd <= 0) { p.ph = 'pump'; p.size = 0; p.bi++; p.limit = s.lims[p.bi % s.lims.length]; bpTarget(g, p); } continue; }
        const bx = p.cx + p.cw * 0.1, r = bpR(p), by = 590 - r * 1.12;
        if (up && p.size > 0) {
          g.addScore(p, p.size, { x: bx, y: by - r - 10 });
          s.floats.push({ x: bx, y: by, r, col: p.color, vy: 60, ph: Math.random() * 6, pts: p.size });
          g.sfx('coin'); g.fx.sparkle(bx, by, '#fff', 12);
          p.ph = 'tie'; p.cd = 0.45; p.size = 0;
          continue;
        }
        if (p.in.ap) {
          p.size++; p.pumpT = 1; p.squish = 0.3;
          g.sfx('tick');
          g.fx.burst(p.cx - p.cw * 0.3, 650, 'rgba(255,255,255,0.8)', 2, { speed: 80, life: 0.3, gravity: -50 });
          if (p.size > p.limit) {
            const rr = bpR(p);
            g.fx.burst(bx, by, [p.color.main, p.color.light, p.color.dark], 36, { speed: 520, life: 0.7, gravity: 500, shape: 'confetti', size: 10 });
            g.fx.ring(bx, by, '#fff', rr + 40);
            g.fx.text(bx, by, 'POP!', '#fff', 48);
            g.sfx('boom'); g.shake(9);
            p.ph = 'pop'; p.cd = 1.0; p.size = 0;
          }
        }
      }
    },
    bot(g, p, dt) {
      const h = botHeld(p, dt); if (h) return h;
      if (p.ph !== 'pump' || p.cd > 0) return IDLE;
      if (p.size >= p.bTarget) return botDir(p, 'U');
      p.bT = (p.bT || 0) - dt;
      if (p.bT <= 0) { p.bT = 1 / (U.lerp(6.5, 10, g.botSkill) * U.rand(0.85, 1.15)); p.bLast = !p.bLast; }
      return { x: 0, y: 0, a: p.bLast };
    },
    hudText(g, p) { return p.score + ' pts' + (p.size ? ' · +' + p.size : ''); },
    draw(g, c) {
      const s = g.state, t = g.t;
      g.bg(c, '#3fb6f2', '#d6f1ff');
      c.fillStyle = 'rgba(255,250,210,0.9)'; c.beginPath(); c.arc(1130, 170, 50, 0, TAU); c.fill();
      c.fillStyle = 'rgba(255,250,210,0.25)'; c.beginPath(); c.arc(1130, 170, 80 + Math.sin(t * 2) * 6, 0, TAU); c.fill();
      c.fillStyle = 'rgba(255,255,255,0.9)';
      for (const cl of s.clouds) { c.beginPath(); c.arc(cl.x, cl.y, 30 * cl.k, 0, TAU); c.arc(cl.x + 34 * cl.k, cl.y - 12 * cl.k, 38 * cl.k, 0, TAU); c.arc(cl.x + 70 * cl.k, cl.y, 28 * cl.k, 0, TAU); c.fill(); }
      // bunting
      c.strokeStyle = '#7a4f2a'; c.lineWidth = 2; c.beginPath();
      for (let x = 0; x <= W; x += 20) c.lineTo(x, 96 + Math.sin(x / W * Math.PI) * 30 + Math.sin(t * 2 + x * 0.01) * 3);
      c.stroke();
      for (let i = 0; i < 26; i++) {
        const x = i * 50 + 10, y = 96 + Math.sin(x / W * Math.PI) * 30 + Math.sin(t * 2 + x * 0.01) * 3;
        c.fillStyle = ['#ff4d6d', '#ffcf33', '#4ee07a', '#3fa7ff', '#c77dff'][i % 5];
        c.beginPath(); c.moveTo(x, y); c.lineTo(x + 30, y + 1); c.lineTo(x + 15 + Math.sin(t * 4 + i) * 3, y + 30); c.closePath(); c.fill();
      }
      // floating banked balloons
      for (const f of s.floats) { bpBalloon(c, f.x, f.y, f.r * 0.9, f.col, Math.sin(t * 2 + f.ph) * 0.1, 1); g.text(c, '+' + f.pts, f.x, f.y, { size: 24, color: '#fff' }); }
      // hills + grass
      c.fillStyle = '#7cc66c'; c.beginPath(); c.moveTo(0, 640);
      for (let x = 0; x <= W; x += 40) c.lineTo(x, 620 + Math.sin(x * 0.008) * 18); c.lineTo(W, H); c.lineTo(0, H); c.fill();
      c.fillStyle = '#5aa84e'; c.fillRect(0, 670, W, 50);
      for (const p of g.players) {
        const bx = p.cx + p.cw * 0.1, r = bpR(p), by = 590 - r * 1.12;
        const px = p.cx - p.cw * 0.3;
        // hose
        c.strokeStyle = '#333'; c.lineWidth = 5; c.beginPath(); c.moveTo(px + 14, 662); c.quadraticCurveTo(bx - 10, 680, bx, 600); c.stroke();
        // balloon
        if (p.ph === 'pump' && p.size > 0) {
          const strain = Math.max(0, p.size - 18) / 22;
          const jit = strain * 2.2;
          bpBalloon(c, bx + U.rand(-jit, jit), by + U.rand(-jit, jit), r, p.color, Math.sin(t * 3 + p.i) * 0.04, 1 + p.pumpT * 0.04);
          g.text(c, String(p.size), bx, by, { size: 26 + Math.min(30, p.size), color: '#fff' });
        } else if (p.ph === 'pump') {
          c.fillStyle = p.color.main; c.beginPath(); c.ellipse(bx, 586, 10, 14, 0, 0, TAU); c.fill();
        }
        if (p.ph === 'pop') g.text(c, 'POP!', bx, 470, { size: 40, color: '#ff8fa3' });
        // pump
        const push = p.pumpT * 22;
        c.fillStyle = '#9aa5b1'; U.roundRect(c, px - 16, 600, 32, 70, 8); c.fill();
        c.fillStyle = '#5c6670'; c.fillRect(px - 20, 664, 40, 10);
        c.fillStyle = '#ccd3da'; c.fillRect(px - 3, 560 + push, 6, 44 - push);
        c.fillStyle = '#d62828'; U.roundRect(c, px - 30, 552 + push, 60, 12, 6); c.fill();
        g.blob(c, p, px, 518 + push, 30, { squash: p.squish * 0.6, mood: p.ph === 'pop' ? 'dizzy' : p.size > 25 ? 'wow' : 'happy', look: { x: 1, y: -0.6 }, feet: true, crown: leader(g) === p, shadow: false });
      }
    },
  });
  function bpR(p) { return Math.min(p.cw * 0.42, 22 + p.size * 2.9); }
  function bpTarget(g, p) { p.bTarget = U.clamp(Math.round(20 + gauss() * U.lerp(8, 3.5, g.botSkill)), 4, 40); }
  function bpBalloon(c, x, y, r, col, rot, k) {
    c.save(); c.translate(x, y); c.rotate(rot); c.scale(k, k);
    const gr = c.createRadialGradient(-r * 0.35, -r * 0.45, r * 0.1, 0, 0, r * 1.2);
    gr.addColorStop(0, col.light); gr.addColorStop(0.5, col.main); gr.addColorStop(1, col.dark);
    c.fillStyle = gr; c.beginPath(); c.ellipse(0, 0, r, r * 1.12, 0, 0, TAU); c.fill();
    c.fillStyle = col.dark; c.beginPath(); c.moveTo(-6, r * 1.1); c.lineTo(6, r * 1.1); c.lineTo(0, r * 1.1 - 8); c.closePath(); c.fill();
    c.fillStyle = 'rgba(255,255,255,0.55)'; c.beginPath(); c.ellipse(-r * 0.38, -r * 0.45, r * 0.18, r * 0.3, -0.5, 0, TAU); c.fill();
    c.restore();
  }

  // ===================================================================== 6. FISHING FRENZY
  const FISH = [
    { n: 'Minnow', v: 1, w: 34, col: '#9fb8c8', len: 26 },
    { n: 'Perch', v: 2, w: 28, col: '#8fc36b', len: 34 },
    { n: 'Trout', v: 3, w: 18, col: '#e98a6b', len: 42 },
    { n: 'Salmon', v: 5, w: 10, col: '#ff6f61', len: 52 },
    { n: 'GOLDFISH', v: 10, w: 3.5, col: '#ffd23f', len: 48, gold: true },
    { n: 'Old Boot', v: 0, w: 8, boot: true, len: 40 },
  ];
  function pickFish(bonus) {
    const tot = FISH.reduce((a, f) => a + f.w, 0);
    let best = null;
    for (let k = 0; k < (bonus ? 2 : 1); k++) {
      let r = Math.random() * tot, f = FISH[0];
      for (const q of FISH) { r -= q.w; if (r <= 0) { f = q; break; } }
      if (!best || f.v > best.v) best = f;
    }
    return best;
  }
  function drawFish(c, x, y, f, rot, k = 1) {
    c.save(); c.translate(x, y); c.rotate(rot); c.scale(k, k);
    if (f.boot) {
      c.fillStyle = '#6b4226'; c.strokeStyle = '#3b2414'; c.lineWidth = 3;
      c.beginPath(); c.moveTo(-14, -24); c.lineTo(6, -24); c.lineTo(6, 4); c.lineTo(22, 8); c.quadraticCurveTo(26, 18, 18, 18); c.lineTo(-14, 18); c.closePath(); c.fill(); c.stroke();
      c.fillStyle = '#3b2414'; c.fillRect(-14, 14, 36, 5);
    } else {
      const L = f.len;
      c.fillStyle = f.col;
      c.beginPath(); c.moveTo(-L * 0.45, 0); c.lineTo(-L * 0.8, -L * 0.28); c.lineTo(-L * 0.8, L * 0.28); c.closePath(); c.fill();
      const gr = c.createLinearGradient(0, -L * 0.3, 0, L * 0.3); gr.addColorStop(0, MM.shade(f.col, 0.25)); gr.addColorStop(1, MM.shade(f.col, -0.3));
      c.fillStyle = gr; c.beginPath(); c.ellipse(0, 0, L * 0.5, L * 0.26, 0, 0, TAU); c.fill();
      c.fillStyle = '#fff'; c.beginPath(); c.arc(L * 0.28, -L * 0.05, L * 0.08, 0, TAU); c.fill();
      c.fillStyle = '#111'; c.beginPath(); c.arc(L * 0.3, -L * 0.05, L * 0.04, 0, TAU); c.fill();
      if (f.gold) { c.strokeStyle = '#fff6c2'; c.lineWidth = 2; c.stroke(); }
    }
    c.restore();
  }
  MM.register({
    id: 'fishing-frenzy', name: 'Fishing Frenzy', emoji: '🎣', hue: 200,
    tag: 'Hook it when it bites!',
    desc: 'Cast your line off the dock, wait for the bite and hook it FAST when the ! appears. Big fish are worth more, goldfish are rare treasure... and watch out for old boots!',
    controls: 'Action = CAST, then Action = HOOK on the !',
    goal: 'Most fish points when time runs out wins!',
    duration: 40, rankBy: 'score',
    init(g) {
      const s = g.state;
      s.swim = []; for (let i = 0; i < 10; i++) s.swim.push({ x: U.rand(0, W), y: U.rand(420, 700), v: U.rand(20, 60) * (Math.random() < 0.5 ? -1 : 1), len: U.rand(30, 60) });
      s.pads = []; for (let i = 0; i < 7; i++) s.pads.push({ x: U.rand(60, W - 60), y: U.rand(400, 700), r: U.rand(18, 30), ph: U.rand(0, 6) });
      const C = cols(g);
      g.players.forEach((p, k) => {
        Object.assign(p, { cx: C[k].cx, cw: C[k].w, st: 'idle', el: 0, wait: 0, nib: [], bob: { x: 0, y: 0 }, fish: null, msg: '', squish: 0, catches: 0 });
        p.x = p.cx; p.y = 280;
      });
    },
    update(g, dt) {
      const s = g.state;
      for (const f of s.swim) { f.x += f.v * dt; if (f.x < -80) f.x = W + 80; if (f.x > W + 80) f.x = -80; }
      for (const p of g.players) {
        p.el += dt; p.squish = Math.max(0, p.squish - dt * 2);
        const press = p.in.ap;
        if (p.st === 'idle') {
          if (press) {
            p.st = 'cast'; p.el = 0; p.squish = 0.3;
            p.bob = { x: p.cx + U.rand(-0.3, 0.3) * p.cw, y: U.rand(470, 640) };
            p.wait = U.rand(1.3, 4.2);
            p.nib = []; for (let k = 0; k < 3; k++) if (Math.random() < 0.55) p.nib.push(U.rand(0.4, p.wait - 0.35));
            p.nib.sort((a, b) => a - b);
            g.sfx('whoosh');
          }
        } else if (p.st === 'cast') {
          if (p.el >= 0.45) { p.st = 'wait'; p.el = 0; g.sfx('splash'); g.fx.ring(p.bob.x, p.bob.y, 'rgba(255,255,255,0.8)', 40); g.fx.burst(p.bob.x, p.bob.y, '#bde0fe', 8, { speed: 120, life: 0.4, gravity: 300, angle: -Math.PI / 2, spread: 0.8 }); }
        } else if (p.st === 'wait') {
          if (p.nib.length && p.el >= p.nib[0]) { p.nib.shift(); p.nibT = 0.25; p.nibId = (p.nibId || 0) + 1; g.fx.ring(p.bob.x, p.bob.y, 'rgba(255,255,255,0.5)', 24, 0.3); }
          p.nibT = Math.max(0, (p.nibT || 0) - dt);
          if (press) { p.st = 'oops'; p.el = 0; p.msg = 'Too early!'; g.sfx('bad'); g.fx.burst(p.bob.x, p.bob.y, '#bde0fe', 10, { speed: 160, life: 0.4, gravity: 300 }); }
          else if (p.el >= p.wait) { p.st = 'bite'; p.el = 0; g.sfx('ding'); g.fx.ring(p.bob.x, p.bob.y, '#fff', 50, 0.4); }
        } else if (p.st === 'bite') {
          if (press) {
            const rt = p.el;
            p.fish = pickFish(rt < 0.3); p.rt = rt;
            p.st = 'reel'; p.el = 0; p.squish = 0.4;
            g.sfx('splash'); g.shake(3);
            g.fx.burst(p.bob.x, p.bob.y, ['#bde0fe', '#fff'], 18, { speed: 260, life: 0.6, gravity: 500, angle: -Math.PI / 2, spread: 0.9 });
            if (rt < 0.3) g.fx.text(p.bob.x, p.bob.y - 40, 'QUICK!', '#ffe066', 26);
          } else if (p.el >= 0.6) { p.st = 'oops'; p.el = 0; p.msg = 'It got away!'; g.sfx('lose'); }
        } else if (p.st === 'reel') {
          if (p.el >= 0.8) {
            p.st = 'show'; p.el = 0; const f = p.fish;
            if (f.v > 0) { g.addScore(p, f.v, { x: p.cx, y: 120 }); p.catches++; }
            g.sfx(f.boot ? 'bad' : f.gold ? 'win' : 'coin');
            if (f.gold) { g.fx.confetti(p.cx, 170, 50); g.flash('#ffe066', 0.25); }
            g.fx.sparkle(p.cx, 180, f.boot ? '#c9a27a' : '#fff', f.v + 6);
          }
        } else if (p.st === 'show' || p.st === 'oops') {
          if (p.el >= (p.st === 'show' ? 0.9 : 0.8)) { p.st = 'idle'; p.el = 0; }
        }
      }
    },
    bot(g, p, dt) {
      const h = botHeld(p, dt); if (h) return h;
      if (p.bSt !== p.st || p.bNib !== p.nibId) {
        const nib = p.bNib !== p.nibId && p.st === 'wait' && p.bSt === p.st;
        p.bSt = p.st; p.bNib = p.nibId; p.bAt = null;
        if (p.st === 'idle') p.bAt = g.t + g.reaction() + U.rand(0.05, 0.3);
        else if (p.st === 'bite') p.bAt = g.t + g.reaction() + U.rand(0, 0.06);
        else if (nib && Math.random() < U.lerp(0.3, 0.03, g.botSkill)) p.bAt = g.t + g.reaction() * 0.7;
      }
      if (p.bAt !== null && g.t >= p.bAt) { p.bAt = null; return botPush(p, PRESS); }
      return IDLE;
    },
    hudText(g, p) { return p.score + ' pts · ' + p.catches + ' 🐟'; },
    draw(g, c) {
      const s = g.state, t = g.t;
      // golden-hour sky
      const sk = c.createLinearGradient(0, 0, 0, 260);
      sk.addColorStop(0, '#5b3a8c'); sk.addColorStop(0.55, '#f07b8a'); sk.addColorStop(1, '#ffcf8a');
      c.fillStyle = sk; c.fillRect(0, 0, W, 380);
      c.fillStyle = 'rgba(255,240,200,0.25)'; c.beginPath(); c.arc(980, 236, 80 + Math.sin(t * 2) * 5, 0, TAU); c.fill();
      c.fillStyle = 'rgba(255,240,200,0.95)'; c.beginPath(); c.arc(980, 236, 48, 0, TAU); c.fill();
      // pine silhouettes
      c.fillStyle = '#3d2c5e';
      for (let i = 0; i < 26; i++) { const x = i * 52 - 10, h = 34 + (i * 37 % 30); c.beginPath(); c.moveTo(x - 20, 258); c.lineTo(x, 258 - h); c.lineTo(x + 20, 258); c.fill(); }
      // water
      const wg = c.createLinearGradient(0, 255, 0, H);
      wg.addColorStop(0, '#f2a07b'); wg.addColorStop(0.15, '#3c6e9e'); wg.addColorStop(1, '#122c4a');
      c.fillStyle = wg; c.fillRect(0, 255, W, H - 255);
      c.fillStyle = 'rgba(255,230,180,0.35)';
      for (let i = 0; i < 18; i++) { const y = 262 + i * 22, w = 110 - i * 5; c.fillRect(980 - w / 2 + Math.sin(t * 2 + i) * 10, y, w, 3); }
      c.strokeStyle = 'rgba(255,255,255,0.12)'; c.lineWidth = 2;
      for (let i = 0; i < 12; i++) { const y = 400 + i * 28; c.beginPath(); for (let x = 0; x <= W; x += 40) c.lineTo(x, y + Math.sin(x * 0.02 + t * 1.5 + i) * 3); c.stroke(); }
      for (const f of s.swim) { c.globalAlpha = 0.25; drawFish(c, f.x, f.y + Math.sin(t * 2 + f.len) * 4, { col: '#0a1a2c', len: f.len }, 0, 1); c.globalAlpha = 1; }
      for (const pd of s.pads) { c.fillStyle = '#3f8f4f'; c.beginPath(); c.ellipse(pd.x, pd.y + Math.sin(t + pd.ph) * 2, pd.r, pd.r * 0.45, 0, 0.3, TAU); c.lineTo(pd.x, pd.y); c.fill(); }
      // dock
      c.fillStyle = '#2b1a10'; for (let x = 60; x < W; x += 160) c.fillRect(x, 330, 14, 80);
      const dg = c.createLinearGradient(0, 300, 0, 345); dg.addColorStop(0, '#b07a48'); dg.addColorStop(1, '#6b4226');
      c.fillStyle = dg; c.fillRect(0, 300, W, 42);
      c.strokeStyle = 'rgba(40,20,10,0.4)'; c.lineWidth = 2; for (let x = 0; x < W; x += 64) { c.beginPath(); c.moveTo(x, 300); c.lineTo(x, 342); c.stroke(); }
      for (const p of g.players) {
        const tipBend = p.st === 'bite' ? 30 + Math.sin(t * 40) * 6 : p.st === 'reel' ? 40 : (p.nibT || 0) * 40;
        const castK = p.st === 'cast' ? p.el / 0.45 : 1;
        const tip = { x: p.cx + 70, y: 170 + tipBend };
        // line
        if (p.st === 'cast' || p.st === 'wait' || p.st === 'bite') {
          const k = U.easeOutCubic(Math.min(1, castK));
          const bx = U.lerp(tip.x, p.bob.x, k), by = U.lerp(tip.y, p.bob.y, k) - Math.sin(k * Math.PI) * 120;
          c.strokeStyle = 'rgba(255,255,255,0.7)'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(tip.x, tip.y); c.quadraticCurveTo((tip.x + bx) / 2, Math.max(tip.y, by) + 40, bx, by); c.stroke();
          const bobY = by + (p.st === 'wait' ? Math.sin(t * 3 + p.i) * 2 + (p.nibT || 0) * 30 : 0) + (p.st === 'bite' ? 10 : 0);
          c.fillStyle = '#fff'; c.beginPath(); c.arc(bx, bobY - 4, 8, Math.PI, 0); c.fill();
          c.fillStyle = '#e63946'; c.beginPath(); c.arc(bx, bobY, 8, 0, Math.PI); c.fill();
          if (p.st === 'bite') {
            const k2 = U.easeOutBack(Math.min(1, p.el / 0.12));
            c.save(); c.translate(bx, bobY - 50); c.scale(k2, k2);
            c.fillStyle = '#ffe066'; c.beginPath(); c.arc(0, 0, 26, 0, TAU); c.fill(); c.strokeStyle = '#7a4f00'; c.lineWidth = 3; c.stroke();
            g.text(c, '!', 0, 2, { size: 40, color: '#d62828', stroke: false });
            c.restore();
          }
        }
        if (p.st === 'reel') {
          const k = p.el / 0.8;
          const fx = U.lerp(p.bob.x, p.cx, k), fy = U.lerp(p.bob.y, 160, k) - Math.sin(k * Math.PI) * 140;
          c.strokeStyle = 'rgba(255,255,255,0.7)'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(tip.x, tip.y); c.lineTo(fx, fy - 10); c.stroke();
          drawFish(c, fx, fy, p.fish, Math.sin(t * 30) * 0.5 - 1.2, 1.2);
        }
        // fisher + rod
        const bob = Math.sin(t * 2 + p.i) * 2;
        g.blob(c, p, p.cx, 268 + bob, 32, { look: { x: 0.6, y: 0.8 }, mood: p.st === 'bite' ? 'wow' : p.st === 'show' ? (p.fish.boot ? 'sad' : 'grin') : p.st === 'oops' ? 'sad' : 'happy', squash: p.squish * Math.sin(t * 30) * 0.4, crown: leader(g) === p });
        const ang = p.st === 'cast' ? U.lerp(-2.2, -0.9, castK) : -0.9 + tipBend * 0.006;
        c.strokeStyle = '#5a3a1e'; c.lineWidth = 5; c.lineCap = 'round';
        c.beginPath(); c.moveTo(p.cx + 20, 282); c.lineTo(p.cx + 20 + Math.cos(ang) * 120, 282 + Math.sin(ang) * 120); c.stroke();
        if (p.st === 'show') {
          const k = U.easeOutBack(Math.min(1, p.el / 0.2));
          drawFish(c, p.cx, 180, p.fish, Math.sin(t * 8) * 0.15, 1.4 * k);
          g.text(c, p.fish.n + (p.fish.v ? ' +' + p.fish.v : ''), p.cx, 138, { size: 22, color: p.fish.gold ? '#ffe066' : p.fish.boot ? '#d9b38c' : '#fff' });
        }
        if (p.st === 'oops') g.text(c, p.msg, p.cx, 180, { size: 24, color: '#ffb3c1' });
        if (p.st === 'idle') g.text(c, 'CAST!', p.cx, 190 + Math.sin(t * 5) * 4, { size: 22, color: p.color.light });
      }
    },
  });
  // ===================================================================== 7. TARGET RANGE
  const TR_RAILS = [235, 365, 495];
  const TR_T = { board: { r: 44, v: 1, life: 2.8 }, duck: { r: 34, v: 2, life: 99 }, star: { r: 26, v: 5, life: 2.4 }, bomb: { r: 34, v: -3, life: 2.6 } };
  function trSpawn(s) {
    const r = Math.random();
    const type = r < 0.38 ? 'board' : r < 0.72 ? 'duck' : r < 0.86 ? 'bomb' : 'star';
    const T = TR_T[type];
    const t = { type, r: T.r, v: T.v, age: 0, life: T.life, hit: 0, x: 0, y: 0, vx: 0, ph: U.rand(0, 6) };
    const dir = Math.random() < 0.5 ? 1 : -1;
    if (type === 'duck') { t.x = dir > 0 ? -40 : W + 40; t.vx = dir * U.rand(200, 320); t.y = TR_RAILS[U.randi(0, 2)] - 36; }
    else if (type === 'star') { t.x = dir > 0 ? 60 : W - 60; t.vx = dir * U.rand(260, 380); t.y0 = U.rand(180, 460); t.y = t.y0; }
    else {
      for (let k = 0; k < 8; k++) {
        t.x = U.rand(130, W - 130); t.y = TR_RAILS[U.randi(0, 2)] - 46;
        if (!s.targets.some((o) => !o.hit && Math.abs(o.x - t.x) < 110 && Math.abs(o.y - t.y) < 60)) break;
      }
    }
    s.targets.push(t);
  }
  function trUp(t) { return t.type === 'duck' ? 1 : Math.min(1, t.age / 0.18, Math.max(0, (t.life - t.age) / 0.18)); }
  MM.register({
    id: 'target-range', name: 'Target Range', emoji: '🎯', hue: 0,
    tag: 'Sharpshooters at the fair!',
    desc: 'Targets pop up all over the carnival shooting gallery. Aim your crosshair and blast them before anyone else. Ducks are worth 2, golden stars 5... but hit a bomb and lose 3!',
    controls: 'Move = aim · Action = SHOOT',
    goal: 'Most points when time runs out wins!',
    duration: 35, rankBy: 'score',
    init(g) {
      const s = g.state; s.targets = []; s.spawn = 0.3;
      const C = cols(g);
      g.players.forEach((p, k) => { Object.assign(p, { cx: C[k].cx, x: C[k].cx, y: 420, cd: 0, recoil: 0, bTgt: null, bAim: 0, hits: 0 }); });
      for (let i = 0; i < 3; i++) trSpawn(s);
    },
    update(g, dt) {
      const s = g.state;
      s.spawn -= dt;
      if (s.spawn <= 0 && s.targets.filter((t) => !t.hit).length < 8) { s.spawn = U.rand(0.3, 0.55); trSpawn(s); }
      for (let i = s.targets.length - 1; i >= 0; i--) {
        const t = s.targets[i];
        t.age += dt;
        if (t.hit) { t.hit += dt; if (t.hit > 0.4) s.targets.splice(i, 1); continue; }
        if (t.type === 'duck') t.x += t.vx * dt;
        if (t.type === 'star') { t.x += t.vx * dt; t.y = t.y0 + Math.sin(t.age * 5) * 60; }
        if (t.age > t.life || t.x < -70 || t.x > W + 70) s.targets.splice(i, 1);
      }
      for (const p of g.players) {
        p.cd -= dt; p.recoil = Math.max(0, p.recoil - dt * 6);
        p.x = U.clamp(p.x + p.in.x * 760 * dt, 50, W - 50); p.y = U.clamp(p.y + p.in.y * 760 * dt, 110, 600);
        if (!p.in.ap || p.cd > 0) continue;
        p.cd = 0.22; p.recoil = 1; g.sfx('shoot');
        let hit = null;
        for (let i = s.targets.length - 1; i >= 0; i--) { const t = s.targets[i]; if (!t.hit && trUp(t) > 0.6 && U.dist(p.x, p.y, t.x, t.y) < t.r + 6) { hit = t; break; } }
        if (!hit) { g.fx.burst(p.x, p.y, 'rgba(255,255,255,0.7)', 4, { speed: 80, life: 0.25, gravity: 0 }); continue; }
        hit.hit = 0.001; hit.by = p;
        g.addScore(p, hit.v, { x: hit.x, y: hit.y - hit.r - 10 });
        if (hit.type === 'bomb') {
          g.sfx('boom'); g.shake(12); g.flash('#ff7b00', 0.25);
          g.fx.burst(hit.x, hit.y, ['#ff7b00', '#ffd000', '#333'], 36, { speed: 420, life: 0.7, gravity: 200 });
          g.fx.ring(hit.x, hit.y, '#ff7b00', 110);
        } else {
          p.hits++;
          g.sfx(hit.type === 'star' ? 'win' : hit.type === 'duck' ? 'coin' : 'hit'); g.shake(hit.type === 'star' ? 6 : 3);
          g.fx.burst(hit.x, hit.y, hit.type === 'star' ? ['#fff6c2', '#ffd23f'] : hit.type === 'duck' ? ['#ffd23f', '#fff'] : ['#d62828', '#fff', '#c98b4a'], 16, { speed: 300, life: 0.5, gravity: 500, shape: hit.type === 'star' ? 'star' : 'square', size: 7 });
          g.fx.ring(hit.x, hit.y, p.color.light, hit.r + 30);
        }
      }
    },
    bot(g, p, dt) {
      const s = g.state, sk = g.botSkill;
      let t = p.bTgt;
      if (!t || t.hit || s.targets.indexOf(t) < 0 || trUp(t) < 0.3) {
        let best = null, bv = 0;
        for (const q of s.targets) {
          if (q.hit || q.type === 'bomb' || q.x < 70 || q.x > W - 70) continue;
          const v = q.v / (U.dist(p.x, p.y, q.x, q.y) + 220 + Math.abs(q.x - p.cx) * 0.6) * U.rand(0.7, 1.3);
          if (v > bv) { bv = v; best = q; }
        }
        p.bTgt = t = best; p.bAim = 0;
      }
      if (!t) return { x: 0, y: 0, a: false };
      // track the target: match its velocity, close the gap, wobble a little
      const tvx = t.type === 'duck' || t.type === 'star' ? t.vx : 0, tvy = t.type === 'star' ? 300 * Math.cos(t.age * 5) : 0;
      const gain = U.lerp(3, 7, sk), track = U.lerp(0.55, 1, sk), wob = (1 - sk) * 140;
      let vx = tvx * track + (t.x - p.x) * gain + Math.sin(g.t * 3.1 + p.i * 2) * wob;
      let vy = tvy * track + (t.y - p.y) * gain + Math.cos(g.t * 2.7 + p.i) * wob;
      const maxV = 760 * U.lerp(0.6, 0.95, sk), m = Math.hypot(vx, vy);
      if (m > maxV) { vx *= maxV / m; vy *= maxV / m; }
      const d = U.dist(p.x, p.y, t.x, t.y);
      if (d < t.r * 0.6) p.bAim += dt; else p.bAim = 0;
      const fire = p.cd <= 0 && p.bAim > U.lerp(0.28, 0.06, sk);
      return { x: vx / 760, y: vy / 760, a: fire };
    },
    hudText(g, p) { return p.score + ' pts'; },
    draw(g, c) {
      const s = g.state, t = g.t;
      // gallery back wall
      g.bg(c, '#5a0f22', '#2a0610');
      for (let x = 0; x < W; x += 60) { c.fillStyle = x % 120 ? 'rgba(255,220,180,0.05)' : 'rgba(0,0,0,0.12)'; c.fillRect(x, 0, 60, H); }
      // marquee bulbs
      for (let i = 0; i < 40; i++) {
        const x = 20 + i * 32, on = (Math.floor(t * 6) + i) % 3 === 0;
        c.fillStyle = on ? '#fff3b0' : '#7a5a20'; c.beginPath(); c.arc(x, 92, 6, 0, TAU); c.fill();
        if (on) { c.fillStyle = 'rgba(255,230,120,0.25)'; c.beginPath(); c.arc(x, 92, 14, 0, TAU); c.fill(); }
      }
      // rails + wave cutouts
      TR_RAILS.forEach((ry, k) => {
        c.fillStyle = k % 2 ? '#2b6cb0' : '#2c7a9b';
        c.beginPath(); c.moveTo(0, ry + 60);
        const off = (t * (k % 2 ? 40 : -40)) % 80;
        for (let x = -80; x <= W + 80; x += 20) c.lineTo(x + off, ry + 22 + Math.sin((x) / 80 * TAU) * 10);
        c.lineTo(W, ry + 60); c.closePath(); c.fill();
        const rg = c.createLinearGradient(0, ry - 4, 0, ry + 14); rg.addColorStop(0, '#e0a96d'); rg.addColorStop(1, '#7a4a20');
        c.fillStyle = rg; c.fillRect(0, ry - 4, W, 16);
        c.fillStyle = 'rgba(0,0,0,0.25)'; for (let x = ((t * 80 * (k % 2 ? 1 : -1)) % 40 + 40) % 40; x < W; x += 40) c.fillRect(x, ry, 3, 8);
      });
      // targets
      for (const tg of s.targets) {
        const up = tg.hit ? Math.max(0, 1 - tg.hit / 0.3) : trUp(tg);
        c.save(); c.translate(tg.x, tg.y + (tg.type === 'star' ? 0 : tg.r)); c.scale(1, Math.max(0.02, up)); c.translate(0, tg.type === 'star' ? 0 : -tg.r);
        if (tg.hit) c.rotate(tg.hit * 4 * (tg.vx >= 0 ? 1 : -1));
        if (tg.type === 'board') {
          c.fillStyle = '#5a3a1e'; c.fillRect(-4, 0, 8, tg.r + 10);
          const cols2 = ['#fff', '#d62828', '#fff', '#d62828'];
          for (let i = 0; i < 4; i++) { c.fillStyle = cols2[i]; c.beginPath(); c.arc(0, 0, tg.r * (1 - i * 0.24), 0, TAU); c.fill(); }
          c.strokeStyle = '#5a3a1e'; c.lineWidth = 3; c.beginPath(); c.arc(0, 0, tg.r, 0, TAU); c.stroke();
        } else if (tg.type === 'duck') {
          const f = tg.vx > 0 ? 1 : -1;
          c.fillStyle = '#5a3a1e'; c.fillRect(-3, 10, 6, 30);
          c.scale(f, 1);
          c.fillStyle = '#ffd23f'; c.beginPath(); c.ellipse(-4, 6, 30, 18, 0, 0, TAU); c.fill();
          c.beginPath(); c.arc(16, -14 + Math.sin(t * 10 + tg.ph) * 2, 14, 0, TAU); c.fill();
          c.fillStyle = '#ff8c1a'; c.beginPath(); c.moveTo(28, -16); c.lineTo(42, -12); c.lineTo(28, -8); c.closePath(); c.fill();
          c.fillStyle = '#111'; c.beginPath(); c.arc(20, -17, 3, 0, TAU); c.fill();
          c.fillStyle = '#e6b800'; c.beginPath(); c.ellipse(-8, 4, 14, 8, -0.3, 0, TAU); c.fill();
        } else if (tg.type === 'star') {
          c.rotate(t * 3);
          c.fillStyle = 'rgba(255,230,120,0.3)'; c.beginPath(); c.arc(0, 0, tg.r * 1.7, 0, TAU); c.fill();
          c.fillStyle = '#ffd23f'; starPath(c, 0, 0, tg.r, 5, 0.48); c.fill(); c.strokeStyle = '#fff6c2'; c.lineWidth = 3; c.stroke();
        } else {
          c.fillStyle = '#5a3a1e'; c.fillRect(-3, 10, 6, 30);
          const bg = c.createRadialGradient(-10, -10, 2, 0, 0, tg.r); bg.addColorStop(0, '#666'); bg.addColorStop(1, '#111');
          c.fillStyle = bg; c.beginPath(); c.arc(0, 0, tg.r - 4, 0, TAU); c.fill();
          c.strokeStyle = '#8a5a2b'; c.lineWidth = 4; c.beginPath(); c.moveTo(8, -tg.r + 6); c.quadraticCurveTo(18, -tg.r - 6, 24, -tg.r - 2); c.stroke();
          c.fillStyle = Math.sin(t * 30) > 0 ? '#ffd000' : '#ff5e00'; starPath(c, 25, -tg.r - 3, 7, 6, 0.4, t * 10); c.fill();
          g.text(c, '-3', 0, 2, { size: 18, color: '#ff8fa3', stroke: false });
        }
        c.restore();
      }
      // counter with shooters behind it
      for (const p of g.players) {
        const lk = U.norm(p.x - p.cx, p.y - 640);
        g.blob(c, p, p.cx, 640 + p.recoil * 4, 40, { look: lk, mood: p.recoil > 0.5 ? 'angry' : 'happy', shadow: false, crown: leader(g) === p });
      }
      const cg = c.createLinearGradient(0, 640, 0, H); cg.addColorStop(0, '#a0522d'); cg.addColorStop(1, '#4a2410');
      c.fillStyle = cg; c.fillRect(0, 650, W, H - 650);
      c.fillStyle = '#d9a066'; c.fillRect(0, 644, W, 10);
      for (let x = 0; x < W; x += 80) { c.fillStyle = (x / 80) % 2 ? '#c1121f' : '#fdf0d5'; c.fillRect(x, 662, 80, 58); }
      c.fillStyle = 'rgba(0,0,0,0.25)'; c.fillRect(0, 662, W, 6);
      // curtains
      for (const side of [0, 1]) {
        c.save(); if (side) { c.translate(W, 0); c.scale(-1, 1); }
        for (let i = 0; i < 4; i++) {
          c.fillStyle = i % 2 ? '#9d0208' : '#c1121f';
          c.beginPath(); c.moveTo(i * 18, 80); c.lineTo(i * 18 + 22, 80);
          c.quadraticCurveTo(i * 18 + 30 + Math.sin(t * 1.5 + i) * 6, 400, i * 18 + 10, H); c.lineTo(i * 18 - 10, H); c.closePath(); c.fill();
        }
        c.restore();
      }
      // crosshairs (on top)
      for (const p of g.players) {
        const r = 26 * (1 + p.recoil * 0.3);
        c.strokeStyle = 'rgba(0,0,0,0.6)'; c.lineWidth = 8; c.beginPath(); c.arc(p.x, p.y, r, 0, TAU); c.stroke();
        c.strokeStyle = p.color.main; c.lineWidth = 4; c.beginPath(); c.arc(p.x, p.y, r, 0, TAU); c.stroke();
        c.beginPath();
        c.moveTo(p.x - r - 10, p.y); c.lineTo(p.x - r * 0.4, p.y); c.moveTo(p.x + r * 0.4, p.y); c.lineTo(p.x + r + 10, p.y);
        c.moveTo(p.x, p.y - r - 10); c.lineTo(p.x, p.y - r * 0.4); c.moveTo(p.x, p.y + r * 0.4); c.lineTo(p.x, p.y + r + 10); c.stroke();
        c.fillStyle = p.color.light; c.beginPath(); c.arc(p.x, p.y, 3, 0, TAU); c.fill();
        g.text(c, 'P' + (p.slot + 1), p.x + r + 6, p.y - r - 4, { size: 16, color: p.color.light, align: 'left' });
      }
    },
  });

  // ===================================================================== 8. HAMMER STRENGTH
  const HS_SWINGS = 4, HS_TOP = 190, HS_BASE = 600;
  const HS_GRADES = [[0.3, 'WIMPY'], [0.55, 'NOT BAD'], [0.8, 'STRONG!'], [0.95, 'MIGHTY!'], [2, 'LEGEND!']];
  MM.register({
    id: 'hammer-strength', name: 'Hammer Strength', emoji: '🔨', hue: 10,
    tag: 'Ring the bell!',
    desc: 'The carnival strongman test! The power needle swings back and forth: smash the button when it hits MAX to send the puck flying. Three swings plus a golden swing worth double.',
    controls: 'Action = SWING when the needle is at MAX',
    goal: 'Biggest total power wins!',
    duration: 40, rankBy: 'score',
    init(g) {
      const s = g.state; s.endT = 0; s.stars = []; s.wheel = 0;
      for (let i = 0; i < 50; i++) s.stars.push({ x: U.rand(0, W), y: U.rand(80, 400), ph: U.rand(0, 6) });
      const C = cols(g);
      g.players.forEach((p, k) => {
        Object.assign(p, { cx: C[k].cx, cw: C[k].w, swing: 0, ph: 'ready', el: 0, mph: 0, power: 0, puck: 0, hits: [], bellT: 0, squish: 0, bPlan: null });
        p.x = p.cx; p.y = 560;
      });
    },
    update(g, dt) {
      const s = g.state;
      s.wheel += dt * 0.25;
      for (const p of g.players) {
        p.el += dt; p.bellT = Math.max(0, p.bellT - dt); p.squish = Math.max(0, p.squish - dt * 2);
        const gold = p.swing === HS_SWINGS - 1;
        if (p.ph === 'ready') { if (p.el >= 1.1) { p.ph = 'aim'; p.el = 0; p.mph = 0; p.bPlan = null; } }
        else if (p.ph === 'aim') {
          p.mph += TAU * (0.5 + 0.17 * p.swing) * dt;
          if (p.in.ap || p.el > 7) {
            const v = (1 - Math.cos(p.mph)) / 2;
            p.power = Math.pow(v, 6); p.ph = 'hit'; p.el = 0; g.sfx('whoosh');
          }
        } else if (p.ph === 'hit') {
          if (p.el >= 0.22) {
            p.ph = 'fly'; p.el = 0; p.squish = 0.45; p.dinged = false;
            g.sfx('hit'); g.shake(2 + p.power * 10);
            g.fx.burst(p.cx, HS_BASE + 10, ['#e9d8a6', '#fff'], 10 + Math.round(p.power * 20), { speed: 200 + p.power * 300, life: 0.5, gravity: 600, angle: -Math.PI / 2, spread: 1.3 });
          }
        } else if (p.ph === 'fly') {
          const k = p.el / 1.8;
          p.puck = k < 0.5 ? p.power * U.easeOutCubic(k / 0.5) : p.power * (1 - U.easeInOut(Math.min(1, (k - 0.5) / 0.5)));
          if (k >= 0.5 && !p.dinged) {
            p.dinged = true;
            const pts = Math.round(p.power * 100) * (gold ? 2 : 1);
            p.hits.push(Math.round(p.power * 100));
            const ty = HS_BASE - p.power * (HS_BASE - HS_TOP);
            g.addScore(p, pts, { x: p.cx, y: ty - 40 });
            const grade = HS_GRADES.find((q) => p.power < q[0])[1];
            g.fx.text(p.cx, ty - 80, grade, p.power >= 0.95 ? '#ffe066' : '#fff', 28);
            if (p.power >= 0.95) { p.bellT = 1; g.sfx('ding'); g.fx.confetti(p.cx, HS_TOP - 30, 50); g.flash('#fff3b0', 0.2); g.shake(6); }
          }
          if (k >= 1) { p.swing++; p.puck = 0; p.el = 0; p.ph = p.swing >= HS_SWINGS ? 'done' : 'ready'; }
        }
      }
      if (g.players.every((p) => p.ph === 'done')) { s.endT += dt; if (s.endT > 1.4) g.finish(); }
    },
    bot(g, p, dt) {
      const h = botHeld(p, dt); if (h) return h;
      if (p.ph !== 'aim') return IDLE;
      const w = TAU * (0.5 + 0.17 * p.swing);
      if (!p.bPlan) p.bPlan = { at: Math.max(0.6, Math.PI + (Math.random() < 0.5 ? 0 : TAU) + gauss() * U.lerp(0.13, 0.04, g.botSkill) * w) };
      if (p.mph >= p.bPlan.at) return botPush(p, PRESS);
      return IDLE;
    },
    hudText(g, p) { return p.score + ' · ' + (p.ph === 'done' ? 'DONE' : 'swing ' + Math.min(HS_SWINGS, p.swing + 1)); },
    draw(g, c) {
      const s = g.state, t = g.t;
      g.bg(c, '#0b1026', '#3a1c52');
      for (const st of s.stars) { c.fillStyle = `rgba(255,255,255,${0.3 + 0.3 * Math.sin(t * 2 + st.ph)})`; c.fillRect(st.x, st.y, 2, 2); }
      // ferris wheel
      const wx = W / 2, wy = 360, wr = 250;
      c.strokeStyle = 'rgba(160,120,220,0.35)'; c.lineWidth = 6; c.beginPath(); c.arc(wx, wy, wr, 0, TAU); c.stroke();
      c.lineWidth = 3;
      for (let i = 0; i < 12; i++) {
        const a = s.wheel + i * TAU / 12;
        c.beginPath(); c.moveTo(wx, wy); c.lineTo(wx + Math.cos(a) * wr, wy + Math.sin(a) * wr); c.stroke();
        c.fillStyle = `hsla(${i * 30},90%,65%,${0.35 + 0.25 * Math.sin(t * 4 + i)})`; c.beginPath(); c.arc(wx + Math.cos(a) * wr, wy + Math.sin(a) * wr, 9, 0, TAU); c.fill();
      }
      c.beginPath(); c.moveTo(wx - 120, H); c.lineTo(wx, wy); c.lineTo(wx + 120, H); c.stroke();
      // string lights
      for (let i = 0; i < 30; i++) {
        const x = i * 44 + 10, y = 104 + Math.abs(Math.sin(i * 0.5)) * 18;
        c.fillStyle = `hsla(${(i * 47) % 360},95%,${Math.sin(t * 5 + i) > 0 ? 70 : 45}%,0.9)`; c.beginPath(); c.arc(x, y, 5, 0, TAU); c.fill();
      }
      // ground
      const gg = c.createLinearGradient(0, 600, 0, H); gg.addColorStop(0, '#3b2a1a'); gg.addColorStop(1, '#1d140c');
      c.fillStyle = gg; c.fillRect(0, 606, W, H - 606);
      for (const p of g.players) {
        const cx = p.cx, gold = p.swing === HS_SWINGS - 1 && p.ph !== 'done';
        // tower
        const tg = c.createLinearGradient(cx - 16, 0, cx + 16, 0); tg.addColorStop(0, '#d9d9d9'); tg.addColorStop(0.5, '#ffffff'); tg.addColorStop(1, '#a8a8a8');
        c.fillStyle = tg; c.fillRect(cx - 14, HS_TOP, 28, HS_BASE - HS_TOP);
        for (let i = 1; i < 10; i++) { const y = HS_BASE - i / 10 * (HS_BASE - HS_TOP); c.fillStyle = i >= 9 ? '#d62828' : i >= 7 ? '#ff8c1a' : '#3a86ff'; c.fillRect(cx - 14, y - 2, 28, 4); }
        const lbl = [[0.3, 'WIMPY'], [0.55, 'OK'], [0.8, 'STRONG'], [0.95, 'MIGHTY']];
        if (p.cw > 250) for (const [v, l] of lbl) g.text(c, l, cx + 22, HS_BASE - v * (HS_BASE - HS_TOP), { size: 13, align: 'left', color: '#ffe8b0', stroke: 'rgba(0,0,0,0.7)', strokeWidth: 3 });
        // bell
        const sw = Math.sin(t * 30) * p.bellT * 0.4;
        c.save(); c.translate(cx, HS_TOP - 8); c.rotate(sw);
        const bg = c.createLinearGradient(-26, -40, 26, 0); bg.addColorStop(0, '#fff4b0'); bg.addColorStop(0.5, '#ffd000'); bg.addColorStop(1, '#a87400');
        c.fillStyle = bg; c.beginPath(); c.moveTo(-28, 0); c.quadraticCurveTo(-26, -40, 0, -42); c.quadraticCurveTo(26, -40, 28, 0); c.closePath(); c.fill();
        c.fillStyle = '#7a4f00'; c.beginPath(); c.arc(0, 2, 6, 0, TAU); c.fill();
        c.restore();
        if (p.bellT > 0) { c.fillStyle = `rgba(255,240,150,${p.bellT * 0.4})`; c.beginPath(); c.arc(cx, HS_TOP - 24, 70, 0, TAU); c.fill(); }
        // puck
        const py = HS_BASE - 20 - p.puck * (HS_BASE - HS_TOP - 20);
        c.fillStyle = gold ? '#ffd23f' : '#d62828'; U.roundRect(c, cx - 22, py - 12, 44, 24, 6); c.fill();
        c.strokeStyle = '#fff'; c.lineWidth = 2; c.stroke();
        if (p.ph === 'fly' && p.el < 0.9) { c.fillStyle = 'rgba(255,255,255,0.25)'; c.fillRect(cx - 10, py + 12, 20, 40); }
        // striker pad
        c.fillStyle = '#555'; c.fillRect(cx - 30, HS_BASE, 60, 12);
        c.fillStyle = '#d62828'; U.roundRect(c, cx - 22, HS_BASE - 6 + (p.ph === 'fly' && p.el < 0.15 ? 5 : 0), 44, 10, 4); c.fill();
        // strongman + hammer
        const bx = cx - Math.min(70, p.cw * 0.25), by = 572;
        let ha = -2.3 + Math.sin(t * 3 + p.i) * 0.1;
        if (p.ph === 'hit') ha = U.lerp(-2.6, 0.35, U.easeInOut(Math.min(1, p.el / 0.22)));
        else if (p.ph === 'fly' || p.ph === 'done') ha = 0.35;
        else if (p.ph === 'aim') ha = -2.5 - Math.sin(p.mph) * 0.15;
        c.save(); c.translate(bx, by - 6); c.rotate(ha + Math.PI / 2);
        c.fillStyle = '#8a5a2b'; c.fillRect(-4, -78, 8, 78);
        c.fillStyle = gold ? '#ffd23f' : '#6c757d'; U.roundRect(c, -22, -100, 44, 28, 6); c.fill(); c.strokeStyle = '#222'; c.lineWidth = 2; c.stroke();
        c.restore();
        g.blob(c, p, bx, by, 32, { squash: p.squish * Math.sin(t * 30) * 0.4 + (p.ph === 'hit' ? 0.12 : 0), mood: p.ph === 'aim' ? 'angry' : p.bellT > 0 ? 'grin' : p.ph === 'done' ? 'happy' : 'wow', look: { x: 1, y: -0.3 }, crown: leader(g) === p });
        // power gauge
        const gr = Math.min(58, p.cw * 0.22), gx = cx, gy = 700;
        c.fillStyle = 'rgba(10,5,25,0.85)'; c.beginPath(); c.arc(gx, gy, gr + 8, Math.PI, 0); c.fill();
        const zones = [['#3a86ff', 0, 0.5], ['#ffbe0b', 0.5, 0.8], ['#ff7b00', 0.8, 0.93], ['#ff006e', 0.93, 1]];
        c.lineWidth = 12;
        for (const [col, a0, a1] of zones) { c.strokeStyle = col; c.beginPath(); c.arc(gx, gy, gr - 6, Math.PI + a0 * Math.PI, Math.PI + a1 * Math.PI); c.stroke(); }
        const v = p.ph === 'aim' ? (1 - Math.cos(p.mph)) / 2 : p.ph === 'ready' ? 0 : Math.pow(p.power, 1 / 6);
        const na = Math.PI + v * Math.PI;
        c.strokeStyle = '#fff'; c.lineWidth = 4; c.lineCap = 'round';
        c.beginPath(); c.moveTo(gx, gy); c.lineTo(gx + Math.cos(na) * (gr - 2), gy + Math.sin(na) * (gr - 2)); c.stroke();
        c.fillStyle = '#fff'; c.beginPath(); c.arc(gx, gy, 6, 0, TAU); c.fill();
        g.text(c, 'MAX', gx + gr + 12, gy - 10, { size: 12, color: '#ff8fc8', stroke: false, align: 'left' });
        // swing record
        const rec = [];
        for (let i = 0; i < HS_SWINGS; i++) rec.push(p.hits[i] !== undefined ? String(p.hits[i]) + (i === HS_SWINGS - 1 ? 'x2' : '') : i === HS_SWINGS - 1 ? '★x2' : '--');
        g.text(c, rec.join('  '), cx, 136, { size: p.cw > 250 ? 18 : 15, color: gold ? '#ffe066' : '#fff' });
        if (gold && p.ph === 'aim') g.text(c, 'GOLDEN SWING!', cx, 560 - 90, { size: 18, color: '#ffe066' });
      }
    },
  });

  // ===================================================================== 9. COUNT THE CRITTERS
  const CC_KINDS = ['🐑', '🐔', '🐸', '🐷', '🐰', '🦆', '🐢', '🐭'];
  function ccWave(g) {
    const s = g.state, w = s.wave;
    const pool = CC_KINDS.filter((k) => !s.used.includes(k));
    s.target = U.choice(pool); s.used.push(s.target);
    const decoys = U.shuffle(CC_KINDS.filter((k) => k !== s.target)).slice(0, 2);
    s.N = U.randi([6, 9, 12][w], [10, 14, 18][w]);
    const D = [3, 6, 9][w];
    s.queue = [];
    const add = (kind, tt, y, side) => s.queue.push({ kind, t: tt, y: y ?? U.rand(200, 620), side: side ?? (Math.random() < 0.5 ? 1 : -1), v: U.rand(330, 520) + w * 30, ph: U.rand(0, 6) });
    let left = s.N;
    while (left > 0) {
      const grp = w > 0 && left >= 2 && Math.random() < 0.35 ? U.randi(2, Math.min(3, left)) : 1;
      const tt = U.rand(0, 3.4), y = U.rand(200, 600), side = Math.random() < 0.5 ? 1 : -1;
      for (let k = 0; k < grp; k++) add(s.target, tt + k * 0.12, y + U.rand(-30, 30), side);
      left -= grp;
    }
    for (let k = 0; k < D; k++) add(U.choice(decoys), U.rand(0, 3.6));
    s.queue.sort((a, b) => a.t - b.t);
    s.crit = [];
    for (const p of g.players) { p.guess = 10; p.locked = false; p.res = null; p.bGuess = null; }
  }
  MM.register({
    id: 'count-critters', name: 'Count Critters', emoji: '🐑', hue: 100,
    tag: 'How many did you see?',
    desc: 'A stampede of critters dashes across the meadow! Count only the kind you are told, then pick your number with up and down and lock it in. Three waves.',
    controls: 'Watch & count · Up/Down = change · Action = LOCK IN',
    goal: 'Closest counts score the most!',
    duration: 47, rankBy: 'score',
    init(g) {
      const s = g.state;
      Object.assign(s, { wave: 0, phase: 'intro', el: 0, used: [], clouds: [] });
      for (let i = 0; i < 5; i++) s.clouds.push({ x: U.rand(0, W), y: U.rand(100, 170), k: U.rand(0.6, 1.2), v: U.rand(10, 25) });
      s.bushes = [[200, 420], [640, 330], [1050, 470], [420, 610], [900, 250]].map(([x, y]) => ({ x, y }));
      const C = cols(g);
      g.players.forEach((p, k) => { Object.assign(p, { cx: C[k].cx, cw: C[k].w, squish: 0 }); p.x = p.cx; p.y = 560; });
      ccWave(g);
    },
    update(g, dt) {
      const s = g.state;
      s.el += dt;
      for (const cl of s.clouds) { cl.x += cl.v * dt; if (cl.x > W + 120) cl.x = -120; }
      for (const p of g.players) p.squish = Math.max(0, p.squish - dt * 2);
      const presses = g.players.map((p) => dirRepeat(p, dt, 0.3, 0.07));
      if (s.phase === 'intro') { if (s.el >= 1.6) { s.phase = 'run'; s.el = 0; g.sfx('go'); } }
      else if (s.phase === 'run') {
        while (s.queue.length && s.queue[0].t <= s.el) { const q = s.queue.shift(); q.x = q.side > 0 ? -50 : W + 50; s.crit.push(q); }
        for (let i = s.crit.length - 1; i >= 0; i--) { const q = s.crit[i]; q.x += q.side * q.v * dt; q.ph += dt * 14; if (q.x < -80 || q.x > W + 80) s.crit.splice(i, 1); }
        if ((!s.queue.length && !s.crit.length && s.el > 1) || s.el > 9) { s.phase = 'guess'; s.el = 0; g.sfx('select'); }
      } else if (s.phase === 'guess') {
        g.players.forEach((p, k) => {
          if (p.locked) return;
          const d = presses[k];
          if (d) { const dv = d === 'U' || d === 'R' ? 1 : -1; p.guess = U.clamp(p.guess + dv, 0, 40); g.sfx('tick'); p.squish = 0.15; }
          if (p.in.ap) { p.locked = true; p.squish = 0.4; g.sfx('select'); g.fx.ring(p.cx, 590, p.color.light, 60); }
        });
        if (s.el >= 5 || g.players.every((p) => p.locked)) {
          s.phase = 'reveal'; s.el = 0;
          let any = false;
          for (const p of g.players) {
            const d = Math.abs(p.guess - s.N), pts = [5, 3, 2, 1][d] || 0;
            p.res = { d, pts };
            if (pts) { g.addScore(p, pts, { x: p.cx, y: 470 }); any = true; }
            if (d === 0) { g.fx.confetti(p.cx, 500, 40); g.fx.text(p.cx, 430, 'EXACT!', '#ffe066', 34); }
          }
          g.sfx(any ? 'win' : 'lose'); g.shake(4);
        }
      } else if (s.phase === 'reveal') {
        if (s.el >= 2.8) {
          s.wave++;
          if (s.wave >= 3) { g.finish(); return; }
          s.phase = 'intro'; s.el = 0; ccWave(g);
        }
      }
    },
    bot(g, p, dt) {
      const s = g.state;
      const h = botHeld(p, dt); if (h) return h;
      if (s.phase !== 'guess' || p.locked) return IDLE;
      if (p.bGuess == null) { p.bGuess = Math.max(0, s.N + Math.round(gauss() * U.lerp(3, 0.8, g.botSkill))); p.bNext = g.t + U.rand(0.3, 0.8); }
      if (g.t < p.bNext) return IDLE;
      p.bNext = g.t + U.lerp(0.25, 0.12, g.botSkill) * U.rand(0.8, 1.2);
      if (p.guess < p.bGuess) return botDir(p, 'U');
      if (p.guess > p.bGuess) return botDir(p, 'D');
      return botPush(p, PRESS);
    },
    hudText(g, p) { return p.score + ' pts'; },
    draw(g, c) {
      const s = g.state, t = g.t;
      // sky + hills
      g.bg(c, '#7ed0ff', '#e6f7ff');
      c.fillStyle = 'rgba(255,255,255,0.95)';
      for (const cl of s.clouds) { c.beginPath(); c.arc(cl.x, cl.y, 26 * cl.k, 0, TAU); c.arc(cl.x + 30 * cl.k, cl.y - 10 * cl.k, 32 * cl.k, 0, TAU); c.arc(cl.x + 60 * cl.k, cl.y, 24 * cl.k, 0, TAU); c.fill(); }
      c.fillStyle = '#9bd37a'; c.beginPath(); c.moveTo(0, 230);
      for (let x = 0; x <= W; x += 40) c.lineTo(x, 200 + Math.sin(x * 0.006 + 1) * 30); c.lineTo(W, H); c.lineTo(0, H); c.fill();
      const mg = c.createLinearGradient(0, 220, 0, H); mg.addColorStop(0, '#79c35a'); mg.addColorStop(1, '#4e9a36');
      c.fillStyle = mg; c.beginPath(); c.moveTo(0, 260);
      for (let x = 0; x <= W; x += 40) c.lineTo(x, 245 + Math.sin(x * 0.01) * 14); c.lineTo(W, H); c.lineTo(0, H); c.fill();
      // flowers
      for (let i = 0; i < 40; i++) {
        const x = (i * 157) % W, y = 290 + (i * 89) % 400;
        c.fillStyle = ['#fff', '#ffd6e8', '#ffe066'][i % 3]; c.beginPath(); c.arc(x, y + Math.sin(t * 2 + i) * 1.5, 4, 0, TAU); c.fill();
      }
      // critters (y-sorted) with bushes in front
      const items = s.crit.map((q) => ({ y: q.y, q })).concat(s.bushes.map((b) => ({ y: b.y + 30, b })));
      items.sort((a, b) => a.y - b.y);
      for (const it of items) {
        if (it.b) {
          const b = it.b;
          c.fillStyle = '#2f7a2a';
          for (let k = 0; k < 4; k++) { c.beginPath(); c.arc(b.x - 45 + k * 30, b.y + Math.sin(t * 1.5 + k) * 2, 34 - Math.abs(k - 1.5) * 4, 0, TAU); c.fill(); }
          c.fillStyle = '#3f9a37'; for (let k = 0; k < 3; k++) { c.beginPath(); c.arc(b.x - 30 + k * 30, b.y - 14, 24, 0, TAU); c.fill(); }
          continue;
        }
        const q = it.q, hop = Math.abs(Math.sin(q.ph)) * 16;
        c.fillStyle = 'rgba(0,0,0,0.2)'; c.beginPath(); c.ellipse(q.x, q.y + 22, 20 - hop * 0.4, 6, 0, 0, TAU); c.fill();
        c.save(); c.translate(q.x, q.y - hop); c.scale(q.side > 0 ? -1 : 1, 1 + (hop < 3 ? -0.12 : 0.05));
        emo(c, q.kind, 0, 0, 54); c.restore();
      }
      if (s.phase === 'run' || s.phase === 'intro') {
        c.fillStyle = 'rgba(20,40,10,0.85)'; U.roundRect(c, 20, 92, 250, 56, 18); c.fill();
        g.text(c, 'Count:', 40, 121, { size: 26, align: 'left', color: '#fff' }); emo(c, s.target, 190, 121, 40);
      }
      if (s.phase === 'intro') {
        const k = U.easeOutBack(Math.min(1, s.el / 0.35));
        c.save(); c.translate(W / 2, 330); c.scale(k, k);
        c.fillStyle = 'rgba(20,40,10,0.8)'; U.roundRect(c, -300, -120, 600, 240, 30); c.fill();
        g.text(c, 'WAVE ' + (s.wave + 1) + ' / 3', 0, -78, { size: 40, color: '#ffe066' });
        g.text(c, 'Count the', 0, -24, { size: 32, color: '#fff' });
        emo(c, s.target, 0, 50 + Math.sin(t * 8) * 6, 90);
        c.restore();
      }
      if (s.phase === 'guess' || s.phase === 'reveal') {
        c.fillStyle = 'rgba(10,30,10,0.35)'; c.fillRect(0, 0, W, H);
        if (s.phase === 'guess') {
          g.text(c, 'How many', W / 2 - 50, 210, { size: 50, color: '#fff' }); emo(c, s.target, W / 2 + 150, 210, 70);
          g.text(c, '?', W / 2 + 210, 210, { size: 50, color: '#fff' });
          const k = Math.max(0, 1 - s.el / 5);
          c.fillStyle = 'rgba(0,0,0,0.4)'; U.roundRect(c, W / 2 - 200, 268, 400, 14, 7); c.fill();
          c.fillStyle = k < 0.3 ? '#ff4d6d' : '#ffe066'; U.roundRect(c, W / 2 - 200, 268, 400 * k, 14, 7); c.fill();
        } else {
          const k = U.easeOutBack(Math.min(1, s.el / 0.4));
          c.save(); c.translate(W / 2, 230); c.scale(k, k);
          g.text(c, 'There were', -70, -50, { size: 32, color: '#fff' });
          g.text(c, String(s.N), -40, 30, { size: 110, color: '#ffe066', strokeWidth: 14 }); emo(c, s.target, 90, 30, 90);
          c.restore();
        }
        for (const p of g.players) {
          const x = p.cx - p.cw / 2 + 10, w = p.cw - 20, y = 360, h = 320;
          panel(c, x, y, w, h, p, { top: 'rgba(30,60,20,0.9)', bottom: 'rgba(10,25,8,0.95)' });
          g.blob(c, p, p.cx, y + 52, 34, { mood: p.res ? (p.res.d === 0 ? 'grin' : p.res.pts ? 'happy' : 'sad') : p.locked ? 'happy' : 'wow', squash: p.squish * Math.sin(t * 30) * 0.5, look: { x: 0, y: -0.5 }, crown: leader(g) === p });
          if (!p.locked && s.phase === 'guess') { arrow(c, p.cx, y + 124, 16, 'U', '#fff', null); arrow(c, p.cx, y + 250, 16, 'D', '#fff', null); }
          g.text(c, String(p.guess), p.cx, y + 188, { size: 72, color: p.locked ? p.color.light : '#fff', strokeWidth: 10 });
          if (s.phase === 'guess') g.text(c, p.locked ? 'LOCKED' : 'pick...', p.cx, y + 292, { size: 20, color: p.locked ? '#7dffb0' : 'rgba(255,255,255,0.7)' });
          else if (p.res) g.text(c, p.res.d === 0 ? 'EXACT! +5' : 'off by ' + p.res.d + (p.res.pts ? '  +' + p.res.pts : ''), p.cx, y + 292, { size: 22, color: p.res.pts ? '#ffe066' : '#ffb3c1' });
        }
      }
    },
  });

  // ===================================================================== 10. ODD ONE OUT
  const OO_PAIRS = [['😀', '😃'], ['🍎', '🍅'], ['🐟', '🐠'], ['⭐', '🌟'], ['🍪', '🍩'], ['🐶', '🐱'], ['🌲', '🌳'], ['🚗', '🚕'], ['🍋', '🍌'], ['👻', '💀'], ['🐸', '🐢'], ['🍓', '🍒'], ['⚽', '🏀'], ['🐝', '🐞'], ['🎃', '🍊'], ['🦊', '🐯'], ['🐵', '🙈'], ['🌻', '🌼'], ['🐻', '🐼'], ['🍇', '🫐']];
  function ooGrid(g) {
    const s = g.state, k = s.gid;
    const cols2 = Math.min(10, 5 + k), rows = Math.min(6, 4 + Math.floor(k / 2));
    const cell = Math.min(1060 / cols2, 560 / rows);
    const pair = U.shuffle(U.choice(OO_PAIRS));
    const corners = [0, cols2 - 1, (rows - 1) * cols2, rows * cols2 - 1];
    let odd; do { odd = U.randi(0, cols2 * rows - 1); } while (corners.includes(odd));
    s.grid = { cols: cols2, rows, cell, x0: W / 2 - cols2 * cell / 2, y0: 112 + (560 - rows * cell) / 2, odd, common: pair[0], oddCh: pair[1], born: g.t };
    s.phase = 'play'; s.el = 0; s.finder = null; s.wrong = {};
    g.players.forEach((p) => {
      const ci = corners[p.i];
      p.gx = ci % cols2; p.gy = Math.floor(ci / cols2);
      const c = ooCell(s, p.gx, p.gy); p.sx = c.x; p.sy = c.y; p.x = c.x; p.y = c.y;
    });
  }
  function ooCell(s, gx, gy) { const G = s.grid; return { x: G.x0 + (gx + 0.5) * G.cell, y: G.y0 + (gy + 0.5) * G.cell }; }
  MM.register({
    id: 'odd-one-out', name: 'Odd One Out', emoji: '🔍', hue: 180,
    tag: 'Spot the different one!',
    desc: 'A big board of pictures, and one of them is different. Move your cursor onto it and press action first to score. Pick wrong and you freeze for a second!',
    controls: 'Stick / arrows = move cursor · Action = PICK',
    goal: 'Most finds when time runs out wins!',
    duration: 42, rankBy: 'score',
    init(g) {
      const s = g.state; s.gid = 0; s.bubbles = [];
      for (let i = 0; i < 18; i++) s.bubbles.push({ x: U.rand(0, W), y: U.rand(0, H), r: U.rand(6, 22), v: U.rand(15, 40) });
      g.players.forEach((p) => { p.freeze = 0; p.squish = 0; p.finds = 0; });
      ooGrid(g);
    },
    update(g, dt) {
      const s = g.state, G = s.grid;
      s.el += dt;
      for (const b of s.bubbles) { b.y -= b.v * dt; if (b.y < -30) { b.y = H + 30; b.x = U.rand(0, W); } }
      for (const p of g.players) {
        p.freeze = Math.max(0, p.freeze - dt); p.squish = Math.max(0, p.squish - dt * 2);
        const d = dirRepeat(p, dt, 0.22, 0.075);
        const cc = ooCell(s, p.gx, p.gy);
        p.sx = U.lerp(p.sx, cc.x, 1 - Math.exp(-22 * dt)); p.sy = U.lerp(p.sy, cc.y, 1 - Math.exp(-22 * dt));
        p.x = p.sx; p.y = p.sy;
        if (s.phase !== 'play' || p.freeze > 0) continue;
        if (d) { p.gx = U.clamp(p.gx + DV[d].x, 0, G.cols - 1); p.gy = U.clamp(p.gy + DV[d].y, 0, G.rows - 1); }
        if (p.in.ap) {
          const idx = p.gy * G.cols + p.gx;
          if (idx === G.odd) {
            s.phase = 'found'; s.el = 0; s.finder = p; p.finds++; p.squish = 0.5;
            g.addScore(p, 3, { x: cc.x, y: cc.y - G.cell * 0.6 });
            g.sfx('win'); g.shake(5); g.fx.confetti(cc.x, cc.y, 50); g.fx.ring(cc.x, cc.y, p.color.light, G.cell * 1.2);
          } else {
            p.freeze = 1.2; s.wrong[idx] = g.t;
            g.sfx('bad'); g.shake(3); g.fx.text(cc.x, cc.y - 30, 'NOPE!', '#9ad7ff', 28);
            g.fx.burst(cc.x, cc.y, ['#cfefff', '#ffffff', '#7cc8ff'], 14, { speed: 200, life: 0.5, gravity: 200, shape: 'square', size: 6 });
          }
        }
      }
      if (s.phase === 'play' && s.el > 14) { s.phase = 'found'; s.el = 0; s.finder = null; g.sfx('lose'); }
      else if (s.phase === 'found' && s.el > 1.6) { s.gid++; ooGrid(g); g.sfx('whoosh'); }
    },
    bot(g, p, dt) {
      const s = g.state, G = s.grid, sk = g.botSkill;
      const h = botHeld(p, dt); if (h) return h;
      if (p.bGid !== s.gid) {
        p.bGid = s.gid; p.bGoal = null; p.bNext = 0;
        p.bSeeAt = g.t + 0.4 + U.lerp(5.0, 1.9, sk) * U.rand(0.6, 1.4) * Math.sqrt(G.cols * G.rows / 24);
      }
      if (s.phase !== 'play' || p.freeze > 0) { if (p.freeze > 0) { p.bGoal = null; p.bSeeAt = Math.max(p.bSeeAt, g.t + p.freeze + U.lerp(1.5, 0.5, sk)); } return IDLE; }
      if (p.bGoal == null && g.t >= p.bSeeAt) {
        let goal = G.odd;
        if (Math.random() < U.lerp(0.25, 0.04, sk)) { const ox = G.odd % G.cols, oy = Math.floor(G.odd / G.cols); goal = U.clamp(oy + U.randi(-1, 1), 0, G.rows - 1) * G.cols + U.clamp(ox + U.choice([-1, 1]), 0, G.cols - 1); }
        p.bGoal = goal;
      }
      if (p.bGoal == null || g.t < p.bNext) return IDLE;
      p.bNext = g.t + U.lerp(0.2, 0.1, sk) * U.rand(0.85, 1.2);
      const tx = p.bGoal % G.cols, ty = Math.floor(p.bGoal / G.cols);
      if (tx === p.gx && ty === p.gy) return botPush(p, PRESS);
      const dx = tx - p.gx, dy = ty - p.gy;
      return botDir(p, Math.abs(dx) >= Math.abs(dy) ? (dx > 0 ? 'R' : 'L') : (dy > 0 ? 'D' : 'U'));
    },
    hudText(g, p) { return p.finds + ' found' + (p.freeze > 0 ? ' ❄' : ''); },
    draw(g, c) {
      const s = g.state, G = s.grid, t = g.t;
      g.bg(c, '#0f4c5c', '#1b1b4b');
      // slow light rays
      c.save(); c.translate(W / 2, H / 2); c.rotate(t * 0.08);
      for (let i = 0; i < 12; i++) { c.fillStyle = i % 2 ? 'rgba(255,255,255,0.035)' : 'rgba(120,255,230,0.03)'; c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, 900, i * TAU / 12, (i + 0.5) * TAU / 12); c.closePath(); c.fill(); }
      c.restore();
      for (const b of s.bubbles) { c.strokeStyle = 'rgba(180,255,240,0.25)'; c.lineWidth = 2; c.beginPath(); c.arc(b.x + Math.sin(t + b.r) * 8, b.y, b.r, 0, TAU); c.stroke(); }
      // board
      const bw = G.cols * G.cell, bh = G.rows * G.cell;
      c.fillStyle = 'rgba(0,0,0,0.35)'; U.roundRect(c, G.x0 - 14, G.y0 - 8, bw + 28, bh + 28, 24); c.fill();
      const fr = c.createLinearGradient(0, G.y0, 0, G.y0 + bh); fr.addColorStop(0, '#c98b4a'); fr.addColorStop(1, '#7a4a20');
      c.fillStyle = fr; U.roundRect(c, G.x0 - 14, G.y0 - 14, bw + 28, bh + 28, 24); c.fill();
      c.fillStyle = '#20635a'; U.roundRect(c, G.x0 - 4, G.y0 - 4, bw + 8, bh + 8, 16); c.fill();
      const fs = G.cell * 0.6, pad = G.cell * 0.07;
      for (let gy = 0; gy < G.rows; gy++) for (let gx = 0; gx < G.cols; gx++) {
        const idx = gy * G.cols + gx, cx = G.x0 + (gx + 0.5) * G.cell, cy = G.y0 + (gy + 0.5) * G.cell;
        let k = U.clamp((t - G.born - (gx + gy) * 0.025) / 0.3, 0, 1); k = U.easeOutBack(k);
        if (k <= 0) continue;
        const isOdd = idx === G.odd, found = s.phase === 'found';
        let a = 1, sc = k;
        if (found && !isOdd) a = 0.3;
        if (found && isOdd) sc = 1.15 + Math.sin(t * 10) * 0.08;
        const wt = s.wrong[idx], shake = wt && t - wt < 0.4 ? Math.sin((t - wt) * 60) * 5 * (1 - (t - wt) / 0.4) : 0;
        c.globalAlpha = a;
        c.save(); c.translate(cx + shake, cy); c.scale(sc, sc);
        c.fillStyle = found && isOdd ? '#fff3b0' : (gx + gy) % 2 ? '#f6f1e3' : '#ece4cf';
        U.roundRect(c, -G.cell / 2 + pad, -G.cell / 2 + pad, G.cell - pad * 2, G.cell - pad * 2, G.cell * 0.18); c.fill();
        emo(c, isOdd ? G.oddCh : G.common, 0, Math.sin(t * 3 + idx * 0.7) * 2 + fs * 0.04, fs);
        c.restore();
      }
      c.globalAlpha = 1;
      if (s.phase === 'found') {
        const oc = ooCell(s, G.odd % G.cols, Math.floor(G.odd / G.cols));
        c.strokeStyle = s.finder ? s.finder.color.light : '#fff'; c.lineWidth = 6;
        c.beginPath(); c.arc(oc.x, oc.y, G.cell * (0.7 + Math.sin(t * 8) * 0.05), 0, TAU); c.stroke();
        g.text(c, s.finder ? s.finder.name + ' found it!' : 'Too slow! It was here', W / 2, 690, { size: 28, color: s.finder ? s.finder.color.light : '#fff' });
      }
      // cursors
      const corner = [[-1, -1], [1, -1], [-1, 1], [1, 1]];
      for (const p of g.players) {
        const half = G.cell / 2 - 2 + Math.sin(t * 6 + p.i) * 1.5;
        const off = p.i * 2;
        c.strokeStyle = 'rgba(0,0,0,0.5)'; c.lineWidth = 9; U.roundRect(c, p.sx - half - off, p.sy - half - off, (half + off) * 2, (half + off) * 2, 14); c.stroke();
        c.strokeStyle = p.freeze > 0 ? '#bfe9ff' : p.color.main; c.lineWidth = 5; c.stroke();
        if (p.freeze > 0) { c.fillStyle = 'rgba(170,225,255,0.45)'; U.roundRect(c, p.sx - half, p.sy - half, half * 2, half * 2, 14); c.fill(); }
        const cr = corner[p.i], br = Math.min(16, G.cell * 0.17);
        g.blob(c, p, p.sx + cr[0] * half, p.sy + cr[1] * half, br, { shadow: false, feet: false, mood: p.freeze > 0 ? 'dizzy' : s.finder === p ? 'grin' : 'happy', squash: p.squish * Math.sin(t * 30) * 0.5 });
      }
    },
  });

  // ===================================================================== 11. TUG OF WAR
  const TW = { cx: W / 2, cy: 420, py: 0.55, L: 300, pit: 120 };
  function twScreen(wx, wy) { return { x: TW.cx + wx, y: TW.cy + wy * TW.py }; }
  function twLayout(g, keep) {
    const al = g.players.filter((p) => !p.out && !p.falling);
    al.sort((a, b) => a.a - b.a);
    const base = keep && al.length ? al[0].a : Math.PI;
    al.forEach((p, k) => { p.ta = base + k * TAU / al.length; if (!keep) p.a = p.ta; });
  }
  MM.register({
    id: 'tug-of-war', name: 'Tug of War', emoji: '🪢', hue: 30,
    tag: 'Mash to pull them in the mud!',
    desc: 'Everyone grabs a rope tied to one knot over a gooey mud pit. Mash action to pull the knot your way. Whoever gets dragged into the mud is out!',
    controls: 'Mash ACTION to pull!',
    goal: 'Last one out of the mud wins!',
    duration: 45, rankBy: 'survival',
    init(g) {
      const s = g.state;
      Object.assign(s, { K: { x: 0, y: 0 }, phase: 'pull', el: 0, msg: '', bubbles: [], clouds: [] });
      for (let i = 0; i < 4; i++) s.clouds.push({ x: U.rand(0, W), y: U.rand(90, 130), v: U.rand(8, 18) });
      g.players.forEach((p) => { Object.assign(p, { rate: 0, squish: 0, falling: false, fall: 0, bStr: U.rand(0.9, 1.1), bT: 0, bTap: false, a: 0 }); });
      twLayout(g, false);
      for (const p of g.players) { const sp = twScreen(Math.cos(p.a) * TW.L, Math.sin(p.a) * TW.L); p.x = sp.x; p.y = sp.y; }
    },
    update(g, dt) {
      const s = g.state, K = s.K;
      s.el += dt;
      for (const cl of s.clouds) { cl.x += cl.v * dt; if (cl.x > W + 100) cl.x = -100; }
      if (Math.random() < dt * 5) s.bubbles.push({ x: U.rand(-1, 1) * TW.pit * 0.8, y: U.rand(-1, 1) * TW.pit * 0.8, r: 0, max: U.rand(6, 14) });
      for (let i = s.bubbles.length - 1; i >= 0; i--) { const b = s.bubbles[i]; b.r += dt * 12; if (b.r > b.max) s.bubbles.splice(i, 1); }
      let fx = 0, fy = 0;
      for (const p of g.players) {
        p.squish = Math.max(0, p.squish - dt * 3);
        p.rate *= Math.exp(-2.5 * dt);
        if (p.out) continue;
        let da = p.ta - p.a; p.a += da * Math.min(1, dt * 4);
        if (p.falling) {
          p.fall += dt;
          if (p.fall >= 0.7) { const sp = twScreen(0, 0); g.eliminate(p, { x: sp.x, y: sp.y }); s.phase = 'regroup'; s.el = 0; twLayout(g, true); s.msg = g.alive().length + ' LEFT!'; g.players.forEach((q) => { q.bStr = U.rand(0.88, 1.12); q.margin = undefined; }); }
          continue;
        }
        if (p.in.ap && s.phase === 'pull') {
          p.rate += 2.5; p.squish = 0.25;
          if (Math.random() < 0.5) g.fx.burst(p.x, p.y + 30, ['#a47148', '#e9d8a6'], 2, { speed: 90, life: 0.3, gravity: 200 });
        }
        const slip = p.margin !== undefined && p.margin < 80 ? 0.7 + 0.3 * Math.max(0, p.margin) / 80 : 1;
        fx += Math.cos(p.a) * p.rate * slip; fy += Math.sin(p.a) * p.rate * slip;
      }
      if (s.phase === 'pull') {
        const gain = 18 * (1 + g.t / 10);
        K.x += fx * gain * dt; K.y += fy * gain * dt;
        const kl = Math.hypot(K.x, K.y); if (kl > TW.L) { K.x *= TW.L / kl; K.y *= TW.L / kl; }
        // who is closest to falling in?
        let worst = null, wd = 1e9;
        for (const p of g.alive()) {
          if (p.falling) continue;
          const d = Math.hypot(K.x + Math.cos(p.a) * TW.L, K.y + Math.sin(p.a) * TW.L);
          p.margin = d - TW.pit; p.score = Math.round(p.margin);
          if (d < wd) { wd = d; worst = p; }
        }
        if (worst && wd < TW.pit && g.alive().length > 1) {
          worst.falling = true; worst.fall = 0; s.phase = 'falling';
          const sp = twScreen(K.x + Math.cos(worst.a) * TW.L, K.y + Math.sin(worst.a) * TW.L);
          g.sfx('splash'); g.shake(10); g.fx.text(sp.x, sp.y - 60, 'SPLAT!', '#c08552', 40);
          g.fx.burst(sp.x, sp.y, ['#5e3b1f', '#8b5a2b', '#3d2410'], 40, { speed: 380, life: 0.8, gravity: 600 });
        }
      } else if (s.phase === 'regroup') {
        K.x *= Math.exp(-4 * dt); K.y *= Math.exp(-4 * dt);
        if (s.el > 1.5) { s.phase = 'pull'; s.el = 0; g.sfx('go'); }
      }
      for (const p of g.players) {
        if (p.out) continue;
        let wx = K.x + Math.cos(p.a) * TW.L, wy = K.y + Math.sin(p.a) * TW.L;
        if (p.falling) { const k = U.easeInOut(Math.min(1, p.fall / 0.7)); wx *= 1 - k * 0.8; wy *= 1 - k * 0.8; }
        const sp = twScreen(wx, wy); p.x = sp.x; p.y = sp.y;
      }
    },
    bot(g, p, dt) {
      const s = g.state;
      if (s.phase !== 'pull') return IDLE;
      const panic = 1;
      const rate = U.lerp(5.5, 8.8, g.botSkill) * p.bStr * panic * (0.9 + 0.12 * Math.sin(g.t * 0.9 + p.i * 2.1));
      p.bT -= dt; p.bStr = U.clamp(p.bStr + gauss() * 0.03 * Math.sqrt(dt), 0.84, 1.16);
      if (p.bT <= 0) { p.bT = 1 / (2 * rate); p.bTap = !p.bTap; }
      return { x: 0, y: 0, a: p.bTap };
    },
    hudText(g, p) { return p.out ? 'IN THE MUD' : p.margin !== undefined && p.margin < 50 ? 'SLIPPING!' : 'PULLING'; },
    draw(g, c) {
      const s = g.state, t = g.t, K = s.K;
      // sky strip + barn
      g.bg(c, '#8fd3ff', '#cdeeff');
      c.fillStyle = 'rgba(255,255,255,0.9)';
      for (const cl of s.clouds) { c.beginPath(); c.arc(cl.x, cl.y, 22, 0, TAU); c.arc(cl.x + 26, cl.y - 8, 28, 0, TAU); c.arc(cl.x + 52, cl.y, 20, 0, TAU); c.fill(); }
      c.fillStyle = '#b5362c'; c.fillRect(70, 100, 110, 70); c.beginPath(); c.moveTo(60, 104); c.lineTo(125, 70); c.lineTo(190, 104); c.fill();
      c.fillStyle = '#fff'; c.fillRect(110, 130, 30, 40);
      // field
      const fg = c.createLinearGradient(0, 160, 0, H); fg.addColorStop(0, '#8bd450'); fg.addColorStop(1, '#4f9a2f');
      c.fillStyle = fg; c.fillRect(0, 165, W, H - 165);
      for (let i = 0; i < 10; i++) { c.fillStyle = i % 2 ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.04)'; c.fillRect(0, 165 + i * 56, W, 56); }
      c.fillStyle = '#8a5a2b'; for (let x = 10; x < W; x += 60) c.fillRect(x, 150, 8, 30); c.fillRect(0, 158, W, 6);
      // mud pit
      const pr = TW.pit + 24;
      c.fillStyle = '#4a2f17'; c.beginPath(); c.ellipse(TW.cx, TW.cy + 8, pr + 12, (pr + 12) * TW.py, 0, 0, TAU); c.fill();
      const mg = c.createRadialGradient(TW.cx - 30, TW.cy - 20, 10, TW.cx, TW.cy, pr);
      mg.addColorStop(0, '#9c6b3c'); mg.addColorStop(0.6, '#6e4523'); mg.addColorStop(1, '#3d2410');
      c.fillStyle = mg; c.beginPath(); c.ellipse(TW.cx, TW.cy, pr, pr * TW.py, 0, 0, TAU); c.fill();
      for (let i = 0; i < 3; i++) { c.strokeStyle = 'rgba(255,220,170,0.12)'; c.lineWidth = 3; c.beginPath(); c.ellipse(TW.cx, TW.cy, pr * (0.3 + i * 0.25 + Math.sin(t + i) * 0.03), pr * TW.py * (0.3 + i * 0.25), 0, 0, TAU); c.stroke(); }
      for (const b of s.bubbles) { const sp = twScreen(b.x, b.y); c.strokeStyle = 'rgba(200,150,100,0.7)'; c.lineWidth = 2; c.beginPath(); c.arc(sp.x, sp.y, b.r, Math.PI, 0); c.stroke(); }
      c.setLineDash([14, 10]); c.lineDashOffset = -t * 30; c.strokeStyle = 'rgba(255,80,60,0.6)'; c.lineWidth = 4;
      c.beginPath(); c.ellipse(TW.cx, TW.cy, TW.pit + 2, (TW.pit + 2) * TW.py, 0, 0, TAU); c.stroke(); c.setLineDash([]);
      // ropes + knot
      const ks = twScreen(K.x, K.y);
      for (const p of g.players) {
        if (p.out) continue;
        const sag = 8 + (p.falling ? 30 : 0);
        c.strokeStyle = '#7a5a2e'; c.lineWidth = 11; c.lineCap = 'round';
        c.beginPath(); c.moveTo(ks.x, ks.y); c.quadraticCurveTo((ks.x + p.x) / 2, (ks.y + p.y) / 2 + sag, p.x, p.y); c.stroke();
        c.strokeStyle = '#d9b26f'; c.lineWidth = 7; c.setLineDash([8, 6]); c.lineDashOffset = p.rate * t;
        c.beginPath(); c.moveTo(ks.x, ks.y); c.quadraticCurveTo((ks.x + p.x) / 2, (ks.y + p.y) / 2 + sag, p.x, p.y); c.stroke(); c.setLineDash([]);
      }
      c.save(); c.translate(ks.x, ks.y); c.rotate(Math.sin(t * 8) * 0.15);
      c.fillStyle = '#d62828'; c.beginPath(); c.moveTo(0, 0); c.lineTo(-18, -14); c.lineTo(-18, 14); c.closePath(); c.fill();
      c.beginPath(); c.moveTo(0, 0); c.lineTo(18, -14); c.lineTo(18, 14); c.closePath(); c.fill();
      c.fillStyle = '#8a5a2b'; c.beginPath(); c.arc(0, 0, 10, 0, TAU); c.fill();
      c.restore();
      // pullers
      const ps = g.players.filter((p) => !p.out).sort((a, b) => a.y - b.y);
      for (const p of ps) {
        if (p.falling) {
          const k = Math.min(1, p.fall / 0.7);
          g.blob(c, p, p.x, p.y + k * 20, 38 * (1 - k * 0.6), { mood: 'wow', alpha: 1 - k * 0.7, shadow: false, rot: Math.sin(t * 20) * 0.3 });
          continue;
        }
        const lean = U.clamp((p.x - ks.x) / TW.L, -1, 1) * 0.45;
        const danger = p.margin !== undefined && p.margin < 50;
        g.blob(c, p, p.x, p.y, 38, { rot: lean, squash: p.squish * 0.5, mood: danger ? 'wow' : p.rate > 6 ? 'angry' : 'happy', look: U.norm(ks.x - p.x, ks.y - p.y), walk: t * p.rate });
        if (danger && s.phase === 'pull') g.text(c, '!', p.x, p.y - 62 + Math.sin(t * 20) * 3, { size: 34, color: '#ff4d6d' });
        // pull meter
        const m = Math.min(1, p.rate / 11);
        c.fillStyle = 'rgba(0,0,0,0.4)'; U.roundRect(c, p.x - 30, p.y + 46, 60, 8, 4); c.fill();
        c.fillStyle = p.color.main; U.roundRect(c, p.x - 30, p.y + 46, 60 * m, 8, 4); c.fill();
      }
      if (s.phase === 'regroup') {
        const k = U.easeOutBack(Math.min(1, s.el / 0.3));
        c.save(); c.translate(W / 2, 250); c.scale(k, k); g.text(c, s.msg, 0, 0, { size: 70, color: '#ffe066', strokeWidth: 12 }); c.restore();
      }
    },
  });

  // ===================================================================== 12. CAKE TOWER
  const CK = { lh: 26, base: 652 };
  const FLAV = [
    { a: '#fff1c1', b: '#e9b872', f: '#fffaf0' }, { a: '#a0674b', b: '#5a3522', f: '#3b2014' },
    { a: '#ffc2d4', b: '#ff6f91', f: '#fff0f5' }, { a: '#d7efb5', b: '#8fbf5a', f: '#ffffff' },
    { a: '#d4c8ff', b: '#8a75e6', f: '#f3efff' },
  ];
  function ckNew(p) {
    const top = p.stack[p.stack.length - 1];
    p.sw = Math.random() < 0.5 ? -Math.PI / 2 : Math.PI / 2; p.swT = 0;
    p.cur = { x: Math.sin(p.sw) * p.A, y: ckTopY(p, p.stack.length) - 120, w: top.w, f: FLAV[p.stack.length % FLAV.length] };
    p.ph = 'swing'; p.bErr = null; p.bPrev = null; p.bAt = null;
  }
  function ckOmega(p) { return Math.min(4.6, 1.8 + (p.stack.length - 1) * 0.1); }
  function ckTopY(p, i) { return CK.base - i * CK.lh; } // world y of top edge of layer i (0 = plate)
  MM.register({
    id: 'cake-tower', name: 'Cake Tower', emoji: '🎂', hue: 330,
    tag: 'Stack the tallest cake!',
    desc: 'A cake layer swings back and forth above your tower. Drop it right on top! Any overhang gets sliced off, so the cake gets thinner. Miss completely and your tower is done.',
    controls: 'Action = DROP the layer',
    goal: 'Tallest cake wins! (PERFECT drops = bonus)',
    duration: 40, rankBy: 'score',
    init(g) {
      const s = g.state; s.endT = 0; s.dots = [];
      for (let i = 0; i < 26; i++) s.dots.push({ x: U.rand(0, W), y: U.rand(0, H), r: U.rand(4, 10), v: U.rand(10, 30), c: ['#ff8fab', '#ffd6e8', '#fff', '#ffc8dd', '#bde0fe'][i % 5] });
      const C = cols(g);
      g.players.forEach((p, k) => {
        Object.assign(p, { cx: C[k].cx, cw: C[k].w, cam: 0, camT: 0, pieces: [], squish: 0, done: false, perf: 0 });
        p.bw = Math.min(p.cw * 0.62, 210); p.A = p.cw * 0.34;
        p.stack = [{ x: 0, w: p.bw, f: null }];
        p.x = p.cx; p.y = 400;
        ckNew(p);
      });
    },
    update(g, dt) {
      const s = g.state;
      for (const d of s.dots) { d.y += d.v * dt; d.x += d.v * 0.3 * dt; if (d.y > H + 10) { d.y = -10; d.x = U.rand(0, W); } }
      for (const p of g.players) {
        p.squish = Math.max(0, p.squish - dt * 3);
        p.cam = U.lerp(p.cam, p.camT, 1 - Math.exp(-5 * dt));
        for (let i = p.pieces.length - 1; i >= 0; i--) { const q = p.pieces[i]; q.vy += 1800 * dt; q.x += q.vx * dt; q.y += q.vy * dt; q.r += q.vr * dt; if (q.y > H + 300) p.pieces.splice(i, 1); }
        if (p.done) continue;
        const n = p.stack.length, top = p.stack[n - 1];
        const hangY = ckTopY(p, n) - 120;
        if (p.ph === 'swing') {
          p.sw += ckOmega(p) * dt; p.swT += dt;
          p.cur.x = Math.sin(p.sw) * p.A;
          p.cur.y = hangY;
          if (p.in.ap) { p.ph = 'drop'; p.vy = 0; g.sfx('whoosh'); }
        } else if (p.ph === 'drop') {
          p.vy += 2600 * dt; p.cur.y += p.vy * dt;
          const land = ckTopY(p, n);
          if (p.cur.y >= land) {
            p.cur.y = land;
            const l = Math.max(p.cur.x - p.cur.w / 2, top.x - top.w / 2), r = Math.min(p.cur.x + p.cur.w / 2, top.x + top.w / 2);
            const ov = r - l, sy = land + p.cam;
            if (ov <= 3) {
              p.done = true; p.pieces.push({ x: p.cur.x, y: p.cur.y, w: p.cur.w, f: p.cur.f, vx: (p.cur.x > top.x ? 1 : -1) * 160, vy: -200, r: 0, vr: (p.cur.x > top.x ? 1 : -1) * 4 });
              g.sfx('lose'); g.shake(6); g.fx.text(p.cx, sy - 40, 'SPLAT!', '#ff8fab', 36);
              g.fx.burst(p.cx + p.cur.x, sy + 20, [p.cur.f.a, p.cur.f.b], 20, { speed: 260, life: 0.6, gravity: 700 });
              continue;
            }
            const perfect = Math.abs(p.cur.x - top.x) < 6;
            let nx = (l + r) / 2, nw = ov;
            if (perfect) { nx = top.x; nw = Math.min(p.bw, top.w + 8); }
            else {
              const cutW = p.cur.w - ov, right = p.cur.x > top.x;
              p.pieces.push({ x: right ? r + cutW / 2 : l - cutW / 2, y: p.cur.y, w: cutW, f: p.cur.f, vx: (right ? 1 : -1) * 120, vy: -60, r: 0, vr: (right ? 1 : -1) * 5 });
              g.fx.burst(p.cx + (right ? r : l), sy + 12, [p.cur.f.a, '#fff'], 8, { speed: 160, life: 0.4, gravity: 600, shape: 'square', size: 5 });
            }
            p.stack.push({ x: nx, w: nw, f: p.cur.f });
            p.squish = 0.5;
            g.addScore(p, perfect ? 2 : 1, { x: p.cx + nx, y: sy - 24 });
            if (perfect) { p.perf++; g.sfx('ding'); g.fx.sparkle(p.cx + nx, sy + 12, '#fff', 16); g.fx.text(p.cx + nx, sy - 60, 'PERFECT!', '#ffe066', 28); }
            else g.sfx('pop');
            g.shake(2);
            const hgt = (p.stack.length - 1) * CK.lh;
            if (hgt > 300) p.camT = hgt - 300;
            ckNew(p);
          }
        }
      }
      if (g.players.every((p) => p.done)) { s.endT += dt; if (s.endT > 1.2) g.finish(); }
    },
    bot(g, p, dt) {
      const h = botHeld(p, dt); if (h) return h;
      if (p.done || p.ph !== 'swing') return IDLE;
      const top = p.stack[p.stack.length - 1], w = ckOmega(p), sk = g.botSkill;
      if (p.bAt != null) { if (g.t >= p.bAt) { p.bAt = null; return botPush(p, PRESS); } return IDLE; }
      if (p.swT < U.lerp(0.45, 0.12, sk)) return IDLE; // still reading the new swing
      // plan: find the frame (within one swing) where the layer lines up best with the top of the
      // tower, then press then plus a human timing error. An Expert's error is a few ms (frame
      // perfect at slow swings); an Easy bot is off by a tenth of a second and sometimes panics.
      let bestK = 1, bd = 1e9;
      const per = Math.ceil(TAU / w / dt);
      for (let k = 1; k <= per; k++) {
        const x = Math.sin(p.sw + w * dt * k) * p.A, d = Math.abs(x - top.x);
        if (d < bd) { bd = d; bestK = k; }
        if (d > bd + 40 && bd < 6) break;
      }
      const jit = gauss() * U.lerp(0.085, 0.007, Math.pow(sk, 0.7)) * Math.pow(w / 1.8, 0.6);
      const panic = Math.random() < U.lerp(0.12, 0, sk) ? U.rand(-0.2, 0.2) : 0;
      p.bAt = g.t + (bestK - 1.5) * dt + jit + panic;
      return IDLE;
    },
    hudText(g, p) { return (p.stack.length - 1) + ' layers' + (p.done ? ' · DONE' : ''); },
    draw(g, c) {
      const s = g.state, t = g.t;
      g.bg(c, '#ffc8dd', '#fff0f6');
      for (let x = 0; x < W; x += 80) { c.fillStyle = 'rgba(255,255,255,0.25)'; c.fillRect(x, 0, 40, H); }
      for (const d of s.dots) { c.fillStyle = d.c; c.globalAlpha = 0.6; c.beginPath(); c.arc(d.x, d.y, d.r, 0, TAU); c.fill(); }
      c.globalAlpha = 1;
      // counter
      const cg = c.createLinearGradient(0, 660, 0, H); cg.addColorStop(0, '#fdfdfd'); cg.addColorStop(1, '#d8d0e0');
      c.fillStyle = cg; c.fillRect(0, 668, W, H - 668);
      for (const p of g.players) {
        c.save(); c.beginPath(); c.rect(p.cx - p.cw / 2, 80, p.cw, H - 80); c.clip();
        c.translate(p.cx, p.cam);
        // cake stand
        const by = CK.base;
        c.fillStyle = '#c0c6d0'; c.fillRect(-10, by, 20, 30); c.beginPath(); c.ellipse(0, by + 30, 50, 10, 0, 0, TAU); c.fill();
        c.fillStyle = '#e8ecf2'; c.beginPath(); c.ellipse(0, by, p.bw / 2 + 18, 10, 0, 0, TAU); c.fill(); c.strokeStyle = '#aab2bd'; c.lineWidth = 2; c.stroke();
        // stacked layers (only the visible ones)
        const sq = p.squish;
        for (let i = 1; i < p.stack.length; i++) {
          const L = p.stack[i], y = ckTopY(p, i);
          if (y + p.cam > H + 30 || y + p.cam < 40) continue;
          const isTop = i === p.stack.length - 1;
          ckLayer(c, L.x, y, L.w * (isTop ? 1 + sq * 0.08 : 1), CK.lh * (isTop ? 1 - sq * 0.15 : 1), L.f, i);
        }
        if (p.done && p.stack.length > 1) { const L = p.stack[p.stack.length - 1], y = ckTopY(p, p.stack.length - 1); c.fillStyle = '#d00000'; c.beginPath(); c.arc(L.x, y - 8, 9, 0, TAU); c.fill(); c.strokeStyle = '#2d6a4f'; c.lineWidth = 2; c.beginPath(); c.moveTo(L.x, y - 16); c.quadraticCurveTo(L.x + 6, y - 26, L.x + 10, y - 26); c.stroke(); }
        // falling slices
        for (const q of p.pieces) { c.save(); c.translate(q.x, q.y + CK.lh / 2); c.rotate(q.r); ckLayer(c, 0, -CK.lh / 2, q.w, CK.lh, q.f, 3); c.restore(); }
        // swinging layer + operator
        if (!p.done) {
          const cur = p.cur, hy = ckTopY(p, p.stack.length) - 120;
          const bx = cur.x, byy = hy - 46;
          c.strokeStyle = '#8d99ae'; c.lineWidth = 3; c.beginPath(); c.moveTo(bx, byy - 140); c.lineTo(bx, byy - 20); c.stroke();
          if (p.ph === 'swing') { c.beginPath(); c.moveTo(bx - 12, byy + 14); c.lineTo(bx - cur.w / 2 + 6, cur.y); c.moveTo(bx + 12, byy + 14); c.lineTo(bx + cur.w / 2 - 6, cur.y); c.stroke(); }
          ckLayer(c, cur.x, cur.y, cur.w, CK.lh, cur.f, p.stack.length);
          c.restore(); c.save(); c.beginPath(); c.rect(p.cx - p.cw / 2, 80, p.cw, H - 80); c.clip();
          g.blob(c, p, p.cx + bx, byy + p.cam, 24, { mood: p.ph === 'drop' ? 'wow' : 'happy', look: { x: 0, y: 1 }, feet: false, shadow: false, rot: Math.cos(p.sw) * 0.15, crown: leader(g) === p });
        } else {
          c.restore(); c.save();
          g.blob(c, p, p.cx, 620, 26, { mood: 'happy', look: { x: 0, y: -1 }, crown: leader(g) === p });
        }
        c.restore();
        // column label
        if (p.done) g.text(c, (p.stack.length - 1) + ' layers!', p.cx, 120, { size: 26, color: p.color.dark, stroke: '#fff' });
      }
      for (let k = 1; k < g.players.length; k++) { const x = g.players[k].cx - g.players[k].cw / 2; c.fillStyle = 'rgba(255,255,255,0.6)'; c.fillRect(x - 2, 90, 4, 570); }
    },
  });
  function ckLayer(c, x, y, w, h, f, i) {
    if (!f) return;
    const gr = c.createLinearGradient(0, y, 0, y + h); gr.addColorStop(0, f.a); gr.addColorStop(1, f.b);
    c.fillStyle = gr; U.roundRect(c, x - w / 2, y, w, h, 6); c.fill();
    c.fillStyle = f.f; U.roundRect(c, x - w / 2, y - 2, w, 8, 4); c.fill();
    for (let k = 0; k < Math.floor(w / 22); k++) { c.beginPath(); c.arc(x - w / 2 + 11 + k * 22, y + 6, 4, 0, Math.PI); c.fill(); }
    const sc = ['#ff4d6d', '#3fa7ff', '#ffe066', '#4ee07a'];
    for (let k = 0; k < Math.floor(w / 18); k++) { c.fillStyle = sc[(k + i) % 4]; c.fillRect(x - w / 2 + 6 + k * 18 + (i * 7 % 9), y + 1 + (k % 2) * 2, 5, 2); }
  }
})();
