// HOOP HEAT — 1-on-1 streetball. Everything is drawn in code: procedural skeletons with IK,
// spring-blended poses, verlet net, synthesized sound. Made for Marshall.
(() => {
'use strict';

// ---------------------------------------------------------------- constants
const W = 1600, H = 900;
const FLOOR_Y = 770;
const G = 2400;            // player gravity
const BG = 2000;           // ball gravity
const HOOP_X = 1437, RIM_Y = 460, RIM_RX = 40, RIM_RY = 9;
const RIM_FRONT = HOOP_X - RIM_RX, RIM_BACK = HOOP_X + RIM_RX;
const BOARD_X = 1500, BOARD_TOP = 300, BOARD_BOT = 486;
const THREE_X = HOOP_X - 640;
const BALL_R = 17;
const WIN_SCORE = 15;
const STEP = 1 / 120;
const JUMP_V = 900, DUNK_V = 1020;
const APEX = JUMP_V / G, DUNK_APEX = DUNK_V / G;
const SEG = { thigh: 50, shin: 50, torso: 68, upper: 42, fore: 40 };
const TAU = Math.PI * 2;

const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
const lerp = (a, b, t) => a + (b - a) * t;
const rand = (a = 0, b = 1) => a + Math.random() * (b - a);
const normal = () => { let u = 0; while (!u) u = Math.random(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(TAU * Math.random()); };
const gauss = () => (Math.random() + Math.random() + Math.random() - 1.5) / 0.5;
const approach = (v, t, d) => (v < t ? Math.min(v + d, t) : Math.max(v - d, t));
const easeOutBack = (t) => { const c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2); };
const easeInOut = (t) => t * t * (3 - 2 * t);
const FONT = '"Arial Black", "Helvetica Neue", Impact, sans-serif';

const DIFFS = [
  { name: 'ROOKIE', react: [0.3, 0.45], bite: 0.5, relSd: 0.12, track: 3.5, steal: 0.12, stealChance: 0.25, spread: 1.4, speed: 0.86 },
  { name: 'PRO', react: [0.19, 0.3], bite: 0.72, relSd: 0.08, track: 6, steal: 0.28, stealChance: 0.33, spread: 1.12, speed: 0.96 },
  { name: 'LEGEND', react: [0.11, 0.2], bite: 0.88, relSd: 0.05, track: 9, steal: 0.45, stealChance: 0.4, spread: 0.95, speed: 1.04 },
];
let diffIdx = 1;
const diff = () => DIFFS[diffIdx];

// ---------------------------------------------------------------- canvas
const canvas = document.getElementById('c');
const ctx = canvas.getContext('2d');
let dpr = 1, scale = 1, cssW = 0, cssH = 0;
function resize() {
  dpr = Math.min(window.devicePixelRatio || 1, 2);
  cssW = window.innerWidth; cssH = window.innerHeight;
  canvas.width = Math.round(cssW * dpr); canvas.height = Math.round(cssH * dpr);
  scale = Math.min(canvas.width / W, canvas.height / H);
}
window.addEventListener('resize', resize);
resize();
const mk = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };

// ---------------------------------------------------------------- input
const keys = {}, pressedAt = {};
let realTime = 0;
function normKey(e) {
  if (e.code === 'Space') return ' ';
  if (e.code === 'KeyA') return 'a';
  if (e.code === 'KeyD') return 'd';
  if (e.code === 'KeyJ') return 'j';
  if (e.code === 'KeyK') return 'k';
  if (e.code === 'KeyP') return 'p';
  return (e.key || '').toLowerCase();
}
window.addEventListener('keydown', (e) => {
  const k = normKey(e);
  if (!keys[k]) pressedAt[k] = realTime;
  keys[k] = true;
  if ([' ', 'arrowleft', 'arrowright', 'arrowup', 'arrowdown'].includes(k)) e.preventDefault();
  initAudio();
});
window.addEventListener('keyup', (e) => { keys[normKey(e)] = false; });
window.addEventListener('blur', () => { for (const k in keys) keys[k] = false; });
function took(k) {
  if (pressedAt[k] !== undefined && realTime - pressedAt[k] < 0.2) { delete pressedAt[k]; return true; }
  return false;
}

// touch controls
let touchMode = false;
const touchBtns = [
  { id: 'left', key: 'arrowleft', label: '◀' },
  { id: 'right', key: 'arrowright', label: '▶' },
  { id: 'steal', key: 'k', label: 'STEAL' },
  { id: 'swat', key: 'j', label: 'SWAT' },
  { id: 'shoot', key: ' ', label: 'SHOOT' },
];
function layoutTouch() {
  const s = Math.min(cssW, cssH) / 5.2;
  const pad = s * 0.35;
  const r = s * 0.5;
  const bottom = cssH - pad - r;
  touchBtns[0].x = pad + r; touchBtns[0].y = bottom; touchBtns[0].r = r;
  touchBtns[1].x = pad + r * 3.4; touchBtns[1].y = bottom; touchBtns[1].r = r;
  touchBtns[4].x = cssW - pad - r * 1.1; touchBtns[4].y = bottom - r * 0.2; touchBtns[4].r = r * 1.15;
  touchBtns[3].x = cssW - pad - r * 3.6; touchBtns[3].y = bottom + r * 0.15; touchBtns[3].r = r * 0.85;
  touchBtns[2].x = cssW - pad - r * 5.8; touchBtns[2].y = bottom + r * 0.3; touchBtns[2].r = r * 0.75;
}
function handleTouches(e) {
  e.preventDefault();
  touchMode = true;
  initAudio();
  layoutTouch();
  const down = new Set();
  for (const t of e.touches) {
    for (const b of touchBtns) {
      if (Math.hypot(t.clientX - b.x, t.clientY - b.y) < b.r * 1.25) down.add(b.key);
    }
  }
  if (scene !== 'game' && e.type === 'touchstart') {
    // tap on title: arrows pick difficulty, anything else starts
    const t = e.changedTouches[0];
    if (t.clientY > cssH * 0.55 && t.clientY < cssH * 0.75 && Math.abs(t.clientX - cssW / 2) > cssW * 0.08 && Math.abs(t.clientX - cssW / 2) < cssW * 0.3) {
      pressedAt[t.clientX < cssW / 2 ? 'arrowleft' : 'arrowright'] = realTime;
    } else pressedAt[' '] = realTime;
    return;
  }
  for (const b of touchBtns) {
    const isDown = down.has(b.key);
    if (isDown && !keys[b.key]) pressedAt[b.key] = realTime;
    keys[b.key] = isDown;
  }
}
canvas.addEventListener('touchstart', handleTouches, { passive: false });
canvas.addEventListener('touchmove', handleTouches, { passive: false });
canvas.addEventListener('touchend', handleTouches, { passive: false });
canvas.addEventListener('touchcancel', handleTouches, { passive: false });
canvas.addEventListener('mousedown', () => { initAudio(); if (scene !== 'game') pressedAt[' '] = realTime; });

// ---------------------------------------------------------------- audio (all synthesized)
let AC = null, master = null, noiseBuf = null, ambGain = null;
function initAudio() {
  if (AC) { if (AC.state === 'suspended') AC.resume(); return; }
  try {
    AC = new (window.AudioContext || window.webkitAudioContext)();
    master = AC.createGain(); master.gain.value = 0.55; master.connect(AC.destination);
    noiseBuf = AC.createBuffer(1, AC.sampleRate * 2, AC.sampleRate);
    const d = noiseBuf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    const src = AC.createBufferSource(); src.buffer = noiseBuf; src.loop = true;
    const f = AC.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 850; f.Q.value = 0.5;
    ambGain = AC.createGain(); ambGain.gain.value = 0.0;
    src.connect(f); f.connect(ambGain); ambGain.connect(master); src.start();
  } catch (e) { AC = null; }
}
function tone(freq, dur, type = 'sine', vol = 0.3, freqEnd = null, delay = 0) {
  if (!AC) return;
  const t = AC.currentTime + delay;
  const o = AC.createOscillator(), g = AC.createGain();
  o.type = type; o.frequency.setValueAtTime(freq, t);
  if (freqEnd) o.frequency.exponentialRampToValueAtTime(freqEnd, t + dur);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(vol, t + 0.006);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g); g.connect(master); o.start(t); o.stop(t + dur + 0.05);
}
function noise(dur, vol, type, freq, q = 1, freqEnd = null, delay = 0, attack = 0.005) {
  if (!AC) return;
  const t = AC.currentTime + delay;
  const s = AC.createBufferSource(); s.buffer = noiseBuf; s.loop = true;
  const f = AC.createBiquadFilter(); f.type = type; f.frequency.setValueAtTime(freq, t); f.Q.value = q;
  if (freqEnd) f.frequency.exponentialRampToValueAtTime(freqEnd, t + dur);
  const g = AC.createGain();
  g.gain.setValueAtTime(0.0001, t);
  g.gain.linearRampToValueAtTime(vol, t + attack);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  s.connect(f); f.connect(g); g.connect(master);
  s.start(t, Math.random()); s.stop(t + dur + 0.05);
}
const sfx = {
  dribble(v = 1) { tone(150, 0.13, 'sine', 0.32 * v, 50); noise(0.05, 0.1 * v, 'lowpass', 900); },
  swish() { noise(0.4, 0.28, 'highpass', 2500, 0.7, 8000); noise(0.3, 0.14, 'bandpass', 5000, 2, 2000, 0.06); },
  clang(v = 1) { [523, 787, 1187, 1663].forEach((f, i) => tone(f * rand(0.98, 1.02), 0.55 - i * 0.09, 'triangle', 0.08 * v)); noise(0.07, 0.15 * v, 'bandpass', 2600, 3); },
  board() { tone(190, 0.16, 'square', 0.1, 90); noise(0.09, 0.2, 'lowpass', 1300); },
  cheer(l = 1) { noise(2.4, 0.16 * l, 'bandpass', 1100, 0.6, null, 0, 0.25); noise(1.8, 0.09 * l, 'bandpass', 2500, 1, null, 0.1, 0.2); },
  groan() { noise(1.2, 0.1, 'bandpass', 500, 0.8, 300, 0, 0.15); },
  buzzer() { tone(205, 1.0, 'sawtooth', 0.1); tone(208, 1.0, 'square', 0.05); },
  squeak() { tone(rand(1700, 2300), 0.07, 'sine', 0.05, rand(2700, 3300)); },
  block() { tone(95, 0.3, 'sine', 0.5, 40); noise(0.18, 0.3, 'lowpass', 800); },
  whoosh() { noise(0.28, 0.16, 'bandpass', 500, 1.2, 3000); },
  slam() { tone(70, 0.5, 'sine', 0.55, 32); noise(0.35, 0.3, 'lowpass', 600); [392, 588, 931].forEach((f) => tone(f, 0.7, 'triangle', 0.07)); },
  perfect() { tone(988, 0.12, 'sine', 0.12); tone(1319, 0.25, 'sine', 0.12, null, 0.07); },
  ui() { tone(660, 0.08, 'square', 0.05, 990); },
  steal() { noise(0.1, 0.2, 'highpass', 2000); tone(520, 0.12, 'square', 0.05, 900); },
  start() { noise(0.6, 0.25, 'bandpass', 400, 1, 4000); tone(220, 0.5, 'sawtooth', 0.06, 880); },
};

// ---------------------------------------------------------------- basketball renderer (rotating 3D seams)
const SEAMS = (() => {
  const tilt = 0.55, rotY = 0.62;
  const pt = (x, y, z) => {
    const y1 = y * Math.cos(tilt) - z * Math.sin(tilt), z1 = y * Math.sin(tilt) + z * Math.cos(tilt);
    const x2 = x * Math.cos(rotY) + z1 * Math.sin(rotY), z2 = -x * Math.sin(rotY) + z1 * Math.cos(rotY);
    return [x2, y1, z2];
  };
  const N = 72, curves = [[], [], [], []];
  const rr = 0.7, rad = Math.sqrt(1 - rr * rr);
  for (let i = 0; i <= N; i++) {
    const a = (i / N) * TAU;
    curves[0].push(pt(Math.cos(a), 0, Math.sin(a)));
    curves[1].push(pt(0, Math.cos(a), Math.sin(a)));
    curves[2].push(pt(rr, rad * Math.cos(a), rad * Math.sin(a)));
    curves[3].push(pt(-rr, rad * Math.cos(a), rad * Math.sin(a)));
  }
  return curves;
})();
function drawBall(c, x, y, r, spin, sx = 1, sy = 1) {
  c.save();
  c.translate(x, y); c.scale(sx, sy);
  const g = c.createRadialGradient(-r * 0.35, -r * 0.42, r * 0.08, 0, 0, r * 1.02);
  g.addColorStop(0, '#ffc27a'); g.addColorStop(0.35, '#f5852b'); g.addColorStop(0.8, '#c0510f'); g.addColorStop(1, '#6a2604');
  c.fillStyle = g; c.beginPath(); c.arc(0, 0, r, 0, TAU); c.fill();
  c.strokeStyle = 'rgba(35,12,2,0.9)'; c.lineWidth = Math.max(1, r * 0.075); c.lineCap = 'round';
  const cs = Math.cos(spin), sn = Math.sin(spin);
  c.beginPath();
  for (const curve of SEAMS) {
    let on = false;
    for (const p of curve) {
      if (p[2] < -0.02) { on = false; continue; }
      const px = (p[0] * cs - p[1] * sn) * r, py = (p[0] * sn + p[1] * cs) * r;
      if (!on) { c.moveTo(px, py); on = true; } else c.lineTo(px, py);
    }
  }
  c.stroke();
  // rim shade + spec
  const s = c.createRadialGradient(0, 0, r * 0.6, 0, 0, r);
  s.addColorStop(0, 'rgba(0,0,0,0)'); s.addColorStop(1, 'rgba(40,10,0,0.45)');
  c.fillStyle = s; c.beginPath(); c.arc(0, 0, r, 0, TAU); c.fill();
  c.fillStyle = 'rgba(255,255,255,0.35)';
  c.beginPath(); c.ellipse(-r * 0.38, -r * 0.45, r * 0.28, r * 0.16, -0.6, 0, TAU); c.fill();
  c.restore();
}

// ---------------------------------------------------------------- arena assets (built while the loading screen runs)
const AX0 = -220, AW = 2040;               // arena spans world x -220..1820
let arenaCv = null, floorCv = null, crowd = [], assetsReady = false, loadProgress = 0;
const FLOOR_TOP = 640;
const zToY = (z) => FLOOR_TOP + 260 * (0.55 * z + 0.45 * z * z);
const ZP = (() => { // depth of the players' line
  let lo = 0, hi = 1;
  for (let i = 0; i < 40; i++) { const m = (lo + hi) / 2; if (zToY(m) < FLOOR_Y) lo = m; else hi = m; }
  return (lo + hi) / 2;
})();
const sxz = (z) => 0.84 + 0.3 * z;
const floorPt = (wx, z) => [800 + ((wx - 800) * sxz(z)) / sxz(ZP), zToY(z)];

function* buildAssets() {
  // --- arena backdrop
  arenaCv = mk(AW, FLOOR_TOP + 10);
  const a = arenaCv.getContext('2d');
  a.translate(-AX0, 0);
  let g = a.createLinearGradient(0, 0, 0, FLOOR_TOP);
  g.addColorStop(0, '#040309'); g.addColorStop(0.22, '#0b0918'); g.addColorStop(0.6, '#191030'); g.addColorStop(1, '#25163a');
  a.fillStyle = g; a.fillRect(AX0, 0, AW, FLOOR_TOP + 10);
  yield 0.04;
  // ceiling trusses
  a.strokeStyle = 'rgba(120,110,160,0.18)'; a.lineWidth = 2;
  for (let k = 0; k < 2; k++) {
    const y0 = 18 + k * 46, y1 = y0 + 26;
    a.beginPath(); a.moveTo(AX0, y0); a.lineTo(AX0 + AW, y0); a.moveTo(AX0, y1); a.lineTo(AX0 + AW, y1);
    for (let x = AX0; x < AX0 + AW; x += 34) { a.moveTo(x, y0); a.lineTo(x + 17, y1); a.lineTo(x + 34, y0); }
    a.stroke();
  }
  // ceiling light fixtures
  for (let x = AX0 + 60; x < AX0 + AW; x += 150) {
    const lg = a.createRadialGradient(x, 52, 0, x, 52, 70);
    lg.addColorStop(0, 'rgba(255,240,210,0.5)'); lg.addColorStop(1, 'rgba(255,240,210,0)');
    a.fillStyle = lg; a.fillRect(x - 70, -20, 140, 150);
    a.fillStyle = '#fff6e0'; a.fillRect(x - 14, 48, 28, 7);
  }
  yield 0.1;
  // stands
  crowd = [];
  const SHIRTS = ['#1f6feb', '#1f6feb', '#ffd23f', '#ffd23f', '#e63946', '#f1f1f1', '#2b2b2b', '#2ec4b6', '#9b5de5', '#ff8c42', '#1550b8', '#ffffff'];
  const SKINS = ['#f1c6a0', '#d9a37c', '#b97a52', '#8d5a3b', '#5e3a26', '#e8b896'];
  const HAIRS = ['#1a120c', '#3b2414', '#6b4423', '#c9a15a', '#111', '#8a3b12'];
  let y = 150, row = 0;
  while (y < 596) {
    const t = (y - 150) / 446;
    const rh = lerp(13, 25, t);
    const bright = lerp(0.3, 0.78, t);
    // tier step
    a.fillStyle = shadeHex('#2a1d44', bright * 0.8); a.fillRect(AX0, y, AW, rh + 2);
    a.fillStyle = shadeHex('#3a2a5c', bright * 0.7); a.fillRect(AX0, y + rh - 2, AW, 3);
    for (let x = AX0 + rand(0, 6); x < AX0 + AW; x += rh * rand(0.86, 1.05)) {
      const sec = (x - AX0) % 340;
      if (sec < 26) continue; // aisle
      if (Math.random() < 0.05) continue; // empty seat
      crowd.push({
        x, y: y + rh, s: rh,
        shirt: shadeHex(SHIRTS[(Math.random() * SHIRTS.length) | 0], bright),
        skin: shadeHex(SKINS[(Math.random() * SKINS.length) | 0], bright),
        hair: shadeHex(HAIRS[(Math.random() * HAIRS.length) | 0], bright),
        ph: rand(TAU), hype: rand(0.4, 1.3), arms: Math.random() < 0.25,
      });
    }
    y += rh + 3; row++;
    if (row % 3 === 0) yield 0.1 + 0.45 * t;
  }
  // aisle stairs
  for (let x = AX0; x < AX0 + AW; x += 340) {
    for (let yy = 150; yy < 596; yy += 10) { a.fillStyle = `rgba(255,255,255,${0.02 + 0.03 * ((yy / 10) % 2)})`; a.fillRect(x + 2, yy, 22, 5); }
  }
  // front railing glow
  a.fillStyle = '#0c0816'; a.fillRect(AX0, 596, AW, 14);
  yield 0.58;

  // --- floor
  floorCv = mk(AW, 360);
  const f = floorCv.getContext('2d');
  f.translate(-AX0, -FLOOR_TOP);
  f.fillStyle = '#1b1230'; f.fillRect(AX0, FLOOR_TOP, AW, 360);
  const ROWS = 46;
  const WOODS = ['#d39a5c', '#c98d50', '#dca569', '#c4874c', '#d79f60', '#cf9557'];
  for (let r = 0; r < ROWS; r++) {
    const z0 = r / ROWS, z1 = (r + 1) / ROWS;
    let wx = AX0 - 300 - rand(0, 200);
    while (wx < AX0 + AW + 300) {
      const len = rand(110, 260);
      const p0 = floorPt(wx, z0), p1 = floorPt(wx + len, z0), p2 = floorPt(wx + len, z1), p3 = floorPt(wx, z1);
      const base = WOODS[(Math.random() * WOODS.length) | 0];
      f.fillStyle = shadeHex(base, rand(0.92, 1.06));
      f.beginPath(); f.moveTo(p0[0], p0[1]); f.lineTo(p1[0], p1[1]); f.lineTo(p2[0], p2[1]); f.lineTo(p3[0], p3[1]); f.closePath(); f.fill();
      // grain
      f.strokeStyle = 'rgba(110,60,20,0.12)'; f.lineWidth = 1;
      for (let k = 0; k < 2; k++) {
        const zz = lerp(z0, z1, rand(0.2, 0.8)); const q0 = floorPt(wx + rand(0, len * 0.3), zz), q1 = floorPt(wx + len - rand(0, len * 0.3), zz);
        f.beginPath(); f.moveTo(q0[0], q0[1]); f.lineTo(q1[0], q1[1]); f.stroke();
      }
      f.strokeStyle = 'rgba(60,30,10,0.35)'; f.beginPath(); f.moveTo(p1[0], p1[1]); f.lineTo(p2[0], p2[1]); f.stroke();
      wx += len;
    }
    f.strokeStyle = 'rgba(70,35,10,0.28)'; f.lineWidth = 1;
    const l0 = floorPt(AX0 - 300, z1), l1 = floorPt(AX0 + AW + 300, z1);
    f.beginPath(); f.moveTo(l0[0], l0[1]); f.lineTo(l1[0], l1[1]); f.stroke();
    if (r % 6 === 0) yield 0.6 + 0.25 * (r / ROWS);
  }
  const poly = (pts, fill) => { f.fillStyle = fill; f.beginPath(); pts.forEach((p, i) => (i ? f.lineTo(p[0], p[1]) : f.moveTo(p[0], p[1]))); f.closePath(); f.fill(); };
  const BASE = 1565, FT = 1105, LANE = 0.2;
  // apron beyond the baseline and far sideline
  const far = 0.07;
  poly([floorPt(BASE, 0), floorPt(AX0 + AW + 600, 0), floorPt(AX0 + AW + 600, 1), floorPt(BASE, 1)], 'rgba(20,40,110,0.92)');
  poly([floorPt(AX0 - 600, 0), floorPt(BASE, 0), floorPt(BASE, far), floorPt(AX0 - 600, far)], 'rgba(20,40,110,0.92)');
  // painted key
  poly([floorPt(FT, ZP - LANE), floorPt(BASE, ZP - LANE), floorPt(BASE, ZP + LANE), floorPt(FT, ZP + LANE)], 'rgba(31,90,200,0.82)');
  // centre logo circle at half court
  const HALF = 285;
  const ell = (cx, rx, rz, a0, a1, wdt, col, fill) => {
    f.beginPath();
    for (let i = 0; i <= 80; i++) {
      const a = lerp(a0, a1, i / 80);
      const z = ZP + Math.sin(a) * rz; if (z < far || z > 1.02) { continue; }
      const p = floorPt(cx + Math.cos(a) * rx, z);
      i ? f.lineTo(p[0], p[1]) : f.moveTo(p[0], p[1]);
    }
    if (fill) { f.fillStyle = fill; f.fill(); }
    if (wdt) { f.strokeStyle = col; f.lineWidth = wdt; f.stroke(); }
  };
  ell(HALF, 170, 0.24, 0, TAU, 0, null, 'rgba(255,210,63,0.25)');
  ell(HALF, 60, 0.085, 0, TAU, 0, null, 'rgba(31,90,200,0.7)');
  // lines
  f.lineCap = 'round';
  const line = (a2, b2, w = 3) => { f.strokeStyle = 'rgba(255,255,255,0.9)'; f.lineWidth = w; f.beginPath(); f.moveTo(a2[0], a2[1]); f.lineTo(b2[0], b2[1]); f.stroke(); };
  line(floorPt(BASE, far), floorPt(BASE, 1.05), 3.5);
  line(floorPt(AX0 - 400, far), floorPt(BASE, far), 2.5);
  line(floorPt(FT, ZP - LANE), floorPt(BASE, ZP - LANE));
  line(floorPt(FT, ZP + LANE), floorPt(BASE, ZP + LANE), 4);
  line(floorPt(FT, ZP - LANE), floorPt(FT, ZP + LANE), 3.5);
  ell(FT, 120, LANE, Math.PI / 2, Math.PI * 1.5, 3, 'rgba(255,255,255,0.9)');
  // three point arc + corner lines
  const R3 = HOOP_X - THREE_X, CZ = 0.62;
  const aEdge = Math.asin(Math.min(1, CZ / 0.82));
  ell(HOOP_X, R3, 0.82, Math.PI - aEdge, Math.PI + aEdge, 3.5, 'rgba(255,255,255,0.9)');
  const cx3 = HOOP_X - Math.cos(aEdge) * R3;
  line(floorPt(cx3, ZP - Math.sin(aEdge) * 0.82), floorPt(BASE, ZP - Math.sin(aEdge) * 0.82));
  line(floorPt(cx3, ZP + Math.sin(aEdge) * 0.82), floorPt(BASE, ZP + Math.sin(aEdge) * 0.82), 4.5);
  line(floorPt(HALF, far), floorPt(HALF, 1.05), 3.5);
  ell(HALF, 170, 0.24, 0, TAU, 3, 'rgba(255,255,255,0.9)');
  // apron lettering (painted in perspective)
  f.save();
  const lp = floorPt(600, far * 0.5);
  f.translate(lp[0], lp[1]); f.scale(1, 0.32);
  f.font = `900 40px ${FONT}`; f.textAlign = 'center'; f.textBaseline = 'middle';
  f.fillStyle = 'rgba(255,210,63,0.75)'; f.fillText('MARSHELLIS  ARENA', 0, 0);
  f.restore();
  f.save();
  const cp = floorPt(HALF, ZP);
  f.translate(cp[0], cp[1]); f.scale(1, 0.3);
  f.font = `italic 900 74px ${FONT}`; f.textAlign = 'center'; f.textBaseline = 'middle';
  f.fillStyle = 'rgba(255,255,255,0.85)'; f.fillText('HH', 0, 0);
  f.restore();
  yield 0.9;
  // varnish: light streak reflections + depth shading
  f.globalCompositeOperation = 'lighter';
  for (let x = AX0 + 60; x < AX0 + AW; x += 150) {
    const sg = f.createLinearGradient(0, FLOOR_TOP, 0, FLOOR_TOP + 300);
    sg.addColorStop(0, 'rgba(255,235,200,0.0)'); sg.addColorStop(0.15, 'rgba(255,235,200,0.10)'); sg.addColorStop(1, 'rgba(255,235,200,0)');
    f.fillStyle = sg;
    f.beginPath(); f.moveTo(x - 10, FLOOR_TOP); f.lineTo(x + 10, FLOOR_TOP); f.lineTo(x + 34 + (x - 800) * 0.05, FLOOR_TOP + 300); f.lineTo(x - 34 + (x - 800) * 0.05, FLOOR_TOP + 300); f.fill();
  }
  const sheen = f.createRadialGradient(800, 760, 30, 800, 760, 900);
  sheen.addColorStop(0, 'rgba(255,220,170,0.10)'); sheen.addColorStop(1, 'rgba(255,220,170,0)');
  f.fillStyle = sheen; f.fillRect(AX0, FLOOR_TOP, AW, 360);
  f.globalCompositeOperation = 'source-over';
  const dg = f.createLinearGradient(0, FLOOR_TOP, 0, FLOOR_TOP + 360);
  dg.addColorStop(0, 'rgba(10,5,25,0.55)'); dg.addColorStop(0.25, 'rgba(10,5,25,0.1)'); dg.addColorStop(0.7, 'rgba(10,5,25,0.05)'); dg.addColorStop(1, 'rgba(10,5,25,0.5)');
  f.fillStyle = dg; f.fillRect(AX0, FLOOR_TOP, AW, 360);
  yield 1;
}
function shadeHex(hex, m) {
  const n = parseInt(hex.slice(1), 16);
  const r = clamp(Math.round(((n >> 16) & 255) * m), 0, 255), g = clamp(Math.round(((n >> 8) & 255) * m), 0, 255), b = clamp(Math.round((n & 255) * m), 0, 255);
  return `rgb(${r},${g},${b})`;
}

// ---------------------------------------------------------------- springs
function spr(p, key, target, k, dt, zeta = 0.78) {
  const A = p.a;
  if (A.v[key] === undefined) { A.v[key] = target; A.vel[key] = 0; return target; }
  const c = 2 * Math.sqrt(k) * zeta;
  let vel = A.vel[key];
  vel += (k * (target - A.v[key]) - c * vel) * dt;
  A.v[key] += vel * dt; A.vel[key] = vel;
  return A.v[key];
}

// 2-bone IK. sign=+1 elbows, -1 knees (local space, y down)
function ik(ax, ay, bx, by, l1, l2, sign) {
  let dx = bx - ax, dy = by - ay;
  let d = Math.hypot(dx, dy);
  const max = l1 + l2 - 0.01;
  if (d > max) { bx = ax + (dx / d) * max; by = ay + (dy / d) * max; dx = bx - ax; dy = by - ay; d = max; }
  if (d < 0.001) d = 0.001;
  const ang = Math.atan2(dy, dx) + sign * Math.acos(clamp((l1 * l1 + d * d - l2 * l2) / (2 * l1 * d), -1, 1));
  return [ax + Math.cos(ang) * l1, ay + Math.sin(ang) * l1, bx, by];
}

// ---------------------------------------------------------------- players
class Player {
  constructor(o) {
    Object.assign(this, o);
    this.reset(o.x, o.facing);
    this.score = 0;
  }
  reset(x, facing) {
    this.x = x; this.h = 0; this.vx = 0; this.vh = 0; this.facing = facing; this.turn = facing;
    this.grounded = true; this.state = 'move'; this.st = 0; this.air = 0;
    this.hasBall = false; this.a = { v: {}, vel: {} }; this.phase = 0; this.drib = 0;
    this.cool = 0; this.sq = 0; this.sqV = 0; this.in = {}; this.ghosts = []; this.ghostT = 0;
    this.L = null; this.W = null; this.ballLocal = null; this.flick = false; this.relAt = APEX;
    this.swatHit = false; this.stealChecked = false; this.stealFail = false; this.whooshed = false;
    this.lastDir = 0; this.squeakT = 0; this.protect = 0; this.dribTri = 0; this.takeoffVx = 0; this.stealDone = false; this.stunLen = 0.42;
    this.ai = { planT: 0, plan: 'mid', tx: 900, juke: 0, trackX: x, swatAt: -1, reactedTo: null, jumpT: 0 };
  }
  get rootY() { return FLOOR_Y - this.h; }
  set(s) { this.state = s; this.st = 0; }
  toWorld(l) { return [this.x + this.turn * l[0], this.rootY + l[1]]; }
}

const TEAM_YOU = { jersey: '#1f6feb', jerseyDark: '#1550b8', trim: '#ffd23f', shorts: '#1550b8', shoe: '#ffd23f', band: '#ffd23f' };
const TEAM_CPU = { jersey: '#e63946', jerseyDark: '#a8202d', trim: '#1b1b1b', shorts: '#b91d2c', shoe: '#f4f4f4', band: null };

let game = null;
let human = null, cpu = null;
const other = (p) => (p === human ? cpu : human);

function strideOf(p) { const run = clamp(Math.abs(p.vx) / 360, 0, 1); return p.defending ? 15 : 22 + 16 * run; }

// pose targets — local space facing +x, origin on the floor under the body, y down
function bodyTargets(p) {
  const t = game.t, s = p.state, st = p.st;
  const T = { hipX: 0, hipY: -90, lean: 0.2, head: 0, ffX: 16, ffY: 0, fbX: -16, fbY: 0 };
  const spd = Math.abs(p.vx);
  const run = clamp(spd / 360, 0, 1);
  if (s === 'move') {
    if (p.defending) {
      T.hipY = -72 + Math.sin(t * 7) * 1.5; T.lean = 0.42; T.head = -0.25;
      const f = p.phase, moving = spd > 25;
      T.ffX = 28 + (moving ? Math.cos(f) * 12 : 0); T.fbX = -30 + (moving ? Math.cos(f + Math.PI) * 12 : 0);
      T.ffY = moving ? -Math.max(0, Math.sin(f)) * 7 : 0; T.fbY = moving ? -Math.max(0, -Math.sin(f)) * 7 : 0;
    } else if (spd > 25) {
      const f = p.phase, stride = strideOf(p);
      const lift = 18 + 14 * run;
      const fA = f, fB = f + Math.PI;
      T.ffX = Math.cos(fA) * stride + 4; T.ffY = Math.sin(fA) < 0 ? Math.sin(fA) * lift : 0;
      T.fbX = Math.cos(fB) * stride + 4; T.fbY = Math.sin(fB) < 0 ? Math.sin(fB) * lift : 0;
      T.hipY = -86 - 3.5 * Math.cos(2 * f) + (p.hasBall ? 2 : 0);
      T.lean = (p.hasBall ? 0.36 : 0.26) + 0.14 * run * Math.sign(p.vx * p.facing || 1);
      T.head = -T.lean * 0.5;
    } else {
      T.hipY = (p.hasBall ? -82 : -86) + Math.sin(t * 2.6 + (p.cpu ? 1 : 0)) * 1.6;
      T.lean = p.hasBall ? 0.32 : 0.24; T.ffX = 20; T.fbX = -22; T.head = -0.12;
    }
  } else if (s === 'gather' || s === 'dgather') {
    T.hipY = -66; T.lean = 0.2; T.ffX = 14; T.fbX = -16;
  } else if (s === 'shoot') {
    const tuck = Math.sin(clamp(p.air / (APEX * 2), 0, 1) * Math.PI);
    T.hipY = -97; T.lean = 0.02; T.head = -0.05; T.ffX = 9; T.ffY = -4 - 14 * tuck; T.fbX = -7; T.fbY = -2 - 6 * tuck;
  } else if (s === 'release') {
    T.hipY = -97; T.lean = -0.04; T.head = -0.15; T.ffX = 10; T.ffY = -10; T.fbX = -8; T.fbY = -3;
  } else if (s === 'jump') {
    T.hipY = -94; T.lean = 0.06; T.head = -0.2; T.ffX = 14; T.ffY = -24; T.fbX = -10; T.fbY = -8;
  } else if (s === 'swat') {
    T.hipY = -96; T.lean = st < 0.12 ? -0.14 : 0.3; T.head = -0.25; T.ffX = 26; T.ffY = -40; T.fbX = -14; T.fbY = -6;
  } else if (s === 'land') {
    T.hipY = st < 0.09 ? -62 : -84; T.lean = 0.28; T.ffX = 17; T.fbX = -18;
  } else if (s === 'steal') {
    T.hipY = -64; T.lean = 0.78; T.ffX = 50; T.fbX = -30; T.head = -0.5;
  } else if (s === 'stun') {
    T.hipY = -90; T.lean = -0.22 + Math.sin(st * 22) * 0.1; T.ffX = 8; T.fbX = -26; T.head = 0.2;
  } else if (s === 'dunk') {
    const slam = p.air > DUNK_APEX - 0.08;
    T.hipY = -96; T.lean = slam ? 0.42 : 0.1; T.head = -0.3; T.ffX = 30; T.ffY = -46; T.fbX = -32; T.fbY = -10;
  } else if (s === 'hang') {
    const sw = Math.sin(st * 7.5) * Math.max(0, 1 - st * 1.6);
    T.hipY = -99; T.lean = 0.04 + sw * 0.18; T.head = -0.3; T.ffX = sw * 22 + 4; T.ffY = 2; T.fbX = sw * 14 - 8; T.fbY = 4;
  } else if (s === 'celebrate') {
    T.hipY = -92 - Math.abs(Math.sin(st * 8)) * 7; T.lean = -0.06; T.ffX = 14; T.fbX = -14; T.head = -0.25;
  } else if (s === 'dejected') {
    T.hipY = -80; T.lean = 0.68; T.ffX = 16; T.fbX = -18; T.head = 0.3;
  }
  return T;
}

// hands (absolute local) + ball local, given the current shoulder
function handTargets(p, sh) {
  const t = game.t, s = p.state, st = p.st;
  const S = (x, y) => [sh[0] + x, sh[1] + y];
  const on = (b, x, y) => [b[0] + x, b[1] + y];
  let hf, hb, ball = null;
  p.flick = false;
  const spd = Math.abs(p.vx), run = clamp(spd / 360, 0, 1);
  if (s === 'move') {
    if (p.hasBall) {
      const d = p.drib % 1;
      const tri = d < 0.5 ? d * 2 : (1 - d) * 2;
      p.dribTri = tri;
      const top = lerp(-84 + run * 4, -64, p.protect);
      const by = lerp(top, -BALL_R, Math.pow(tri, 1.5));
      const bx = lerp(42 + run * 18, 12, p.protect) + Math.sin(d * TAU) * 2;
      ball = [bx, by];
      p.ballSq = tri > 0.93 ? (tri - 0.93) / 0.07 : 0;
      hf = [bx - 1, Math.max(by - BALL_R + 3, sh[1] + 30)];
      if (spd > 25) { const a = 0.9 * Math.cos(p.phase); hb = S(Math.sin(a) * 34 + 10, 44 - Math.abs(Math.sin(a)) * 8); }
      else hb = S(34, 30 + Math.sin(t * 3) * 3);
      if (p.protect > 0.3) hb = [lerp(hb[0], sh[0] + 46, p.protect), lerp(hb[1], sh[1] + 8, p.protect)]; // arm bar
    } else if (p.defending) {
      hf = S(32, -26 + Math.sin(t * 5.3) * 7); hb = S(38, 30 + Math.sin(t * 4.1 + 1) * 6);
    } else if (spd > 25) {
      const a = 0.95 * Math.cos(p.phase) * (0.5 + run * 0.5);
      hf = S(Math.sin(a) * 44 + 6, Math.cos(a) * 40 + 4);
      hb = S(Math.sin(-a) * 44 + 6, Math.cos(a) * 40 + 4);
    } else { hf = S(22, 46); hb = S(16, 48); }
  } else if (s === 'gather' || s === 'dgather') {
    ball = S(18, 32); hf = on(ball, 4, 12); hb = on(ball, -12, 6);
  } else if (s === 'shoot') {
    const u = easeInOut(clamp(p.air / 0.26, 0, 1));
    ball = [lerp(sh[0] + 18, sh[0] + 10, u), lerp(sh[1] + 32, sh[1] - 60, u)];
    hf = on(ball, 2, 15); hb = on(ball, -13, 4);
  } else if (s === 'release') {
    hf = S(26, -74); p.flick = true;
    const u = clamp((st - 0.22) / 0.3, 0, 1);
    hb = [lerp(sh[0] + 6, sh[0] + 20, u), lerp(sh[1] - 56, sh[1] + 40, u)];
  } else if (s === 'jump') {
    if (p.hasBall) { ball = S(16, -58); hf = on(ball, 4, 12); hb = on(ball, -12, 6); }
    else { hf = S(14, -72); hb = S(2, -70); }
  } else if (s === 'swat') {
    if (st < 0.1) { hf = S(-10, -74); }
    else {
      const u = easeInOut(clamp((st - 0.1) / 0.15, 0, 1));
      const ang = lerp(-0.25, 1.95, u);
      hf = S(Math.sin(ang) * 80, -Math.cos(ang) * 80);
    }
    hb = S(-34, -18);
  } else if (s === 'land') {
    if (p.hasBall) { ball = S(20, 38); hf = on(ball, 4, 10); hb = on(ball, -12, 6); }
    else { hf = S(26, 44); hb = S(16, 46); }
  } else if (s === 'steal') {
    const o = other(p);
    let tgt = S(72, 42);
    if (theBall.owner === o) tgt = [(theBall.x - p.x) / (Math.abs(p.turn) > 0.3 ? p.turn : p.facing), theBall.y - p.rootY];
    const u = easeInOut(clamp(st / 0.13, 0, 1)), back = clamp((st - 0.24) / 0.1, 0, 1);
    const reach = [lerp(sh[0] + 44, tgt[0], u), lerp(sh[1] - 4, tgt[1], u)];
    hf = [lerp(reach[0], sh[0] + 30, back), lerp(reach[1], sh[1] + 40, back)]; hb = S(-30, 30);
  } else if (s === 'stun') {
    hf = S(Math.sin(st * 18) * 30, -34); hb = S(-30, -20 + Math.cos(st * 16) * 20);
  } else if (s === 'dunk') {
    const cock = S(-28, -48), slamPt = S(58, -34);
    const u = easeInOut(clamp((p.air - (DUNK_APEX - 0.1)) / 0.1, 0, 1));
    ball = [lerp(cock[0], slamPt[0], u), lerp(cock[1], slamPt[1], u)];
    hf = on(ball, 6, -6); hb = on(ball, -6, -10);
  } else if (s === 'hang') {
    hf = S(14, -76); hb = S(4, -74);
  } else if (s === 'celebrate') {
    hf = S(12, -78 + Math.sin(st * 16) * 6); hb = S(30, 26);
  } else if (s === 'dejected') {
    hf = S(22, 64); hb = S(12, 66);
  } else { hf = S(20, 46); hb = S(14, 48); }
  return { hf, hb, ball };
}

function animate(p, dt) {
  const T = bodyTargets(p);
  const kb = p.state === 'move' && Math.abs(p.vx) > 25 ? 2200 : 900;
  for (const k of ['hipX', 'hipY', 'lean']) spr(p, k, T[k], 700, dt, 0.7);
  spr(p, 'head', T.head, 260, dt, 0.55);
  for (const k of ['ffX', 'ffY', 'fbX', 'fbY']) spr(p, k, T[k], kb, dt, 0.85);
  const A = p.a.v;
  const sl = Math.sin(A.lean), cl = Math.cos(A.lean);
  const sh = [A.hipX + sl * SEG.torso, A.hipY - cl * SEG.torso];
  const H = handTargets(p, sh);
  if (H.ball) {
    // holding: hands lock exactly onto the ball, spring state follows so release blends
    for (const [k, v] of [['hfX', H.hf[0]], ['hfY', H.hf[1]], ['hbX', H.hb[0]], ['hbY', H.hb[1]]]) {
      const isFront = k[1] === 'f';
      if (isFront || p.state !== 'move') { p.a.v[k] = v; p.a.vel[k] = 0; } else spr(p, k, v, 1800, dt, 0.8);
    }
  } else {
    const kh = p.state === 'swat' ? 4000 : 1500;
    spr(p, 'hfX', H.hf[0], kh, dt, 0.72); spr(p, 'hfY', H.hf[1], kh, dt, 0.72);
    spr(p, 'hbX', H.hb[0], 1300, dt, 0.72); spr(p, 'hbY', H.hb[1], 1300, dt, 0.72);
  }
  p.ballLocal = H.ball;
  // squash spring
  p.sqV += (-260 * p.sq - 2 * Math.sqrt(260) * 0.32 * p.sqV) * dt;
  p.sq = clamp(p.sq + p.sqV * dt, -0.12, 0.16);
  // facing turn
  p.turn = spr(p, 'turn', p.facing, 1000, dt, 1.0);
  computeJoints(p);
}

function computeJoints(p) {
  const A = p.a.v, L = {};
  L.hip = [A.hipX, A.hipY];
  const sl = Math.sin(A.lean), cl = Math.cos(A.lean);
  L.sh = [A.hipX + sl * SEG.torso, A.hipY - cl * SEG.torso];
  const ht = A.lean * 0.55 + A.head;
  L.neck = [L.sh[0] + sl * 6, L.sh[1] - cl * 6];
  L.head = [L.sh[0] + Math.sin(ht) * 22, L.sh[1] - Math.cos(ht) * 22];
  L.headAng = ht;
  L.ff = [A.ffX, p.grounded ? Math.min(A.ffY, 0) : A.ffY];
  L.fb = [A.fbX, p.grounded ? Math.min(A.fbY, 0) : A.fbY];
  const kf = ik(L.hip[0], L.hip[1], L.ff[0], L.ff[1], SEG.thigh, SEG.shin, -1);
  const kbk = ik(L.hip[0], L.hip[1], L.fb[0], L.fb[1], SEG.thigh, SEG.shin, -1);
  L.kf = [kf[0], kf[1]]; L.ff = [kf[2], kf[3]];
  L.kb = [kbk[0], kbk[1]]; L.fb = [kbk[2], kbk[3]];
  const ef = ik(L.sh[0], L.sh[1], A.hfX, A.hfY, SEG.upper, SEG.fore, 1);
  const eb = ik(L.sh[0], L.sh[1], A.hbX, A.hbY, SEG.upper, SEG.fore, 1);
  L.ef = [ef[0], ef[1]]; L.hf = [ef[2], ef[3]];
  L.eb = [eb[0], eb[1]]; L.hb = [eb[2], eb[3]];
  p.L = L;
  p.W = { hf: p.toWorld(L.hf), hb: p.toWorld(L.hb), head: p.toWorld(L.head), sh: p.toWorld(L.sh) };
}

// ---------------------------------------------------------------- player drawing
function limb(c, a, b, w, col) { c.strokeStyle = col; c.lineWidth = w; c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); c.stroke(); }
function along(a, b, t) { return [lerp(a[0], b[0], t), lerp(a[1], b[1], t)]; }

function drawPlayer(c, p, part, L = p.L, x = p.x, rootY = p.rootY, turn = p.turn, alpha = 1) {
  if (!L) return;
  const C = p.colors;
  c.save();
  c.globalAlpha *= alpha;
  c.translate(x, rootY);
  c.scale(turn * (1 + p.sq * 0.55), 1 - p.sq);
  c.lineCap = 'round'; c.lineJoin = 'round';
  const skin = p.skin, skinD = shadeHex(p.skin, 0.72);
  if (part !== 'arm') {
    // back arm
    drawArm(c, L.sh, L.eb, L.hb, skinD, shadeHex(C.trim === '#1b1b1b' ? '#444444' : C.trim, 0.75), false);
    // legs
    drawLeg(c, p, L.hip, L.kb, L.fb, skinD, true);
    drawLeg(c, p, L.hip, L.kf, L.ff, skin, false);
    // shorts
    const sb = along(L.hip, L.kb, 0.62), sf = along(L.hip, L.kf, 0.62);
    limb(c, L.hip, sb, 30, shadeHex(C.shorts, 0.8));
    limb(c, L.hip, sf, 31, C.shorts);
    c.fillStyle = C.shorts; c.beginPath(); c.arc(L.hip[0], L.hip[1] - 2, 17, 0, TAU); c.fill();
    limb(c, along(L.hip, L.kf, 0.1), along(L.hip, L.kf, 0.6), 3, C.trim);
    // torso / jersey
    const A = p.a.v, n = [Math.cos(A.lean), Math.sin(A.lean)];
    const h0 = [L.hip[0] + n[0] * 15, L.hip[1] + n[1] * 15 - 6], h1 = [L.hip[0] - n[0] * 15, L.hip[1] - n[1] * 15 - 6];
    const s0 = [L.sh[0] + n[0] * 14, L.sh[1] + n[1] * 14], s1 = [L.sh[0] - n[0] * 13, L.sh[1] - n[1] * 13];
    const jg = c.createLinearGradient(h1[0], h1[1], h0[0], h0[1]);
    jg.addColorStop(0, C.jerseyDark); jg.addColorStop(0.55, C.jersey); jg.addColorStop(1, shadeHex(C.jersey, 1.15));
    c.fillStyle = jg; c.strokeStyle = jg; c.lineWidth = 8;
    c.beginPath(); c.moveTo(h0[0], h0[1]); c.lineTo(s0[0], s0[1]); c.lineTo(s1[0], s1[1]); c.lineTo(h1[0], h1[1]); c.closePath(); c.fill(); c.stroke();
    // trim: neck + arm hole
    c.strokeStyle = C.trim; c.lineWidth = 3;
    c.beginPath(); c.arc(L.sh[0] + n[0] * 3, L.sh[1] + n[1] * 3 - 2, 9, Math.PI + A.lean - 0.2, TAU + A.lean + 0.2); c.stroke();
    c.beginPath(); c.arc(L.sh[0] - n[0] * 2, L.sh[1] + 10, 10, -0.6, 1.9); c.stroke();
    // number
    const mid = along(L.hip, L.sh, 0.55);
    c.save(); c.translate(mid[0], mid[1]); c.rotate(A.lean); c.scale(Math.sign(turn) || 1, 1);
    c.font = `900 22px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.lineWidth = 3; c.strokeStyle = C.trim === '#1b1b1b' ? '#ffffff' : C.jerseyDark; c.strokeText(p.num, 0, 0);
    c.fillStyle = C.trim === '#1b1b1b' ? '#1b1b1b' : C.trim; c.fillText(p.num, 0, 0);
    c.restore();
    // neck + head
    limb(c, L.sh, L.neck, 11, skinD);
    const hd = L.head, ha = L.headAng;
    c.fillStyle = skin; c.beginPath(); c.arc(hd[0], hd[1], 16, 0, TAU); c.fill();
    // jaw shading
    c.fillStyle = 'rgba(0,0,0,0.12)'; c.beginPath(); c.arc(hd[0] - 2, hd[1] + 2, 15, 0.3, 2.2); c.fill();
    c.save(); c.translate(hd[0], hd[1]); c.rotate(ha);
    // hair
    c.fillStyle = p.hair;
    c.beginPath(); c.arc(0, 0, 16.8, Math.PI * 0.93, Math.PI * 2.08); c.quadraticCurveTo(4, -6, -15, 2); c.fill();
    if (p.cpu) { c.beginPath(); c.arc(-11, -6, 8, 0, TAU); c.fill(); }
    // ear, eye, nose
    c.fillStyle = skinD; c.beginPath(); c.ellipse(-3, 1, 3.5, 4.5, 0, 0, TAU); c.fill();
    c.fillStyle = '#1a1a1a'; c.beginPath(); c.ellipse(9, -2, 2, 2.6, 0, 0, TAU); c.fill();
    c.strokeStyle = '#1a1a1a'; c.lineWidth = 1.6; c.beginPath(); c.moveTo(6, -7); c.lineTo(12, -6.5); c.stroke();
    c.fillStyle = skin; c.beginPath(); c.arc(15.5, 1, 3, 0, TAU); c.fill();
    if (C.band) { c.strokeStyle = C.band; c.lineWidth = 4.5; c.beginPath(); c.moveTo(-15, -7); c.quadraticCurveTo(2, -13, 16, -8); c.stroke(); }
    c.restore();
  }
  if (part !== 'body') drawArm(c, L.sh, L.ef, L.hf, skin, C.trim === '#1b1b1b' ? '#222' : C.trim, p.flick);
  c.restore();
}
function drawArm(c, sh, el, hand, skin, band, flick) {
  limb(c, sh, el, 13.5, skin);
  limb(c, el, hand, 11.5, skin);
  limb(c, along(el, hand, 0.72), along(el, hand, 0.88), 13, band);
  c.fillStyle = skin; c.beginPath(); c.arc(hand[0], hand[1], 7, 0, TAU); c.fill();
  if (flick) {
    const a = Math.atan2(hand[1] - el[1], hand[0] - el[0]) + 1.35;
    limb(c, hand, [hand[0] + Math.cos(a) * 11, hand[1] + Math.sin(a) * 11], 6, skin);
  }
}
function drawLeg(c, p, hip, knee, foot, skin, back) {
  limb(c, hip, knee, 21, skin);
  limb(c, knee, foot, 16, skin);
  const C = p.colors;
  // sock
  limb(c, along(knee, foot, 0.62), foot, 16.5, back ? '#cfcfcf' : '#f4f4f4');
  limb(c, along(knee, foot, 0.64), along(knee, foot, 0.7), 17, C.trim === '#1b1b1b' ? '#222' : C.trim);
  // shoe
  const ang = p.grounded && foot[1] > -6 ? 0 : clamp(Math.atan2(foot[1] - knee[1], foot[0] - knee[0]) - Math.PI / 2, -0.4, 1.2);
  c.save(); c.translate(foot[0], foot[1]); c.rotate(ang);
  c.fillStyle = back ? shadeHex(C.shoe, 0.7) : C.shoe;
  c.beginPath(); c.roundRect(-10, -9, 31, 12, 6); c.fill();
  c.fillStyle = back ? '#999' : '#ffffff'; c.fillRect(-10, 0, 30, 3);
  c.fillStyle = 'rgba(0,0,0,0.25)'; c.beginPath(); c.arc(4, -5, 2.2, 0, TAU); c.fill();
  c.restore();
}

// ---------------------------------------------------------------- ball / net / rim
const ball = { x: 0, y: 0, vx: 0, vy: 0, spin: 0, spinV: 0, state: 'held', owner: null, shooter: null, value: 2, touched: false, dunk: false, noGrabP: null, noGrabT: 0, trail: [], restT: 0, prevY: 0, blocked: false, sq: 0 };
const theBall = ball;
let rimDip = 0, rimV = 0;
const NET_COLS = 12, NET_ROWS = 6;
const net = [];
for (let i = 0; i < NET_COLS; i++) {
  const th = (i / NET_COLS) * TAU, col = [];
  for (let j = 0; j < NET_ROWS; j++) {
    const taper = 1 - (j / (NET_ROWS - 1)) * 0.45;
    const rx = Math.cos(th) * RIM_RX * taper, ry = Math.sin(th) * RIM_RY * taper + j * 12;
    col.push({ x: HOOP_X + rx, y: RIM_Y + ry, px: HOOP_X + rx, py: RIM_Y + ry, rx, ry });
  }
  net.push({ th, front: Math.sin(th) > 0, pts: col });
}
function updateNet(dt) {
  for (const col of net) {
    for (let j = 0; j < NET_ROWS; j++) {
      const q = col.pts[j];
      const tx = HOOP_X + q.rx, ty = RIM_Y + rimDip + q.ry;
      if (j === 0) { q.x = q.px = tx; q.y = q.py = ty; continue; }
      const vx = (q.x - q.px) * 0.94, vy = (q.y - q.py) * 0.94;
      q.px = q.x; q.py = q.y;
      q.x += vx + (tx - q.x) * 160 * dt * dt * 60;
      q.y += vy + (ty - q.y) * 160 * dt * dt * 60 + 200 * dt * dt;
      const dx = q.x - ball.x, dy = q.y - ball.y, d = Math.hypot(dx, dy);
      if (d < BALL_R + 2 && d > 0.01 && !ball.owner) {
        q.x = ball.x + (dx / d) * (BALL_R + 2); q.y = ball.y + (dy / d) * (BALL_R + 2);
        ball.vx *= 0.997; ball.vy *= 0.996;
      }
    }
    for (let j = 1; j < NET_ROWS; j++) {
      const a = col.pts[j - 1], b = col.pts[j];
      const dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy);
      if (d > 15) { b.x = a.x + (dx / d) * 15; b.y = a.y + (dy / d) * 15; }
    }
  }
}
function drawNet(c, front) {
  c.lineWidth = front ? 1.8 : 1.4;
  c.strokeStyle = front ? 'rgba(255,255,255,0.92)' : 'rgba(220,220,235,0.45)';
  c.beginPath();
  for (let i = 0; i < NET_COLS; i++) {
    const A = net[i], B = net[(i + 1) % NET_COLS];
    const isFront = Math.sin(A.th + Math.PI / NET_COLS) > 0;
    if (isFront !== front) continue;
    for (let j = 0; j < NET_ROWS - 1; j++) {
      c.moveTo(A.pts[j].x, A.pts[j].y); c.lineTo(B.pts[j + 1].x, B.pts[j + 1].y);
      c.moveTo(B.pts[j].x, B.pts[j].y); c.lineTo(A.pts[j + 1].x, A.pts[j + 1].y);
    }
  }
  c.stroke();
}
function rimContact(px, py, r, impact) {
  const dx = ball.x - px, dy = ball.y - py, d = Math.hypot(dx, dy), min = BALL_R + r;
  if (d >= min || d < 0.001) return false;
  const nx = dx / d, ny = dy / d;
  ball.x = px + nx * min; ball.y = py + ny * min;
  const vn = ball.vx * nx + ball.vy * ny;
  if (vn < 0) {
    const tx = -ny, ty = nx, vt = ball.vx * tx + ball.vy * ty;
    const e = 0.55;
    ball.vx = (-vn * e) * nx + vt * 0.84 * tx;
    ball.vy = (-vn * e) * ny + vt * 0.84 * ty;
    ball.spinV = ball.spinV * 0.6 + vt / BALL_R * 0.4;
    if (impact && -vn > 90) { impact(-vn); }
  }
  return true;
}

// ---------------------------------------------------------------- fx
const parts = [], popups = [], flashes = [];
function dust(x, n = 8, power = 1) {
  for (let i = 0; i < n; i++) parts.push({ x: x + rand(-18, 18), y: FLOOR_Y - 2, vx: rand(-140, 140) * power, vy: -rand(20, 120) * power, life: rand(0.35, 0.7), max: 0.7, size: rand(4, 9), color: '200,170,140', g: -60, type: 'puff' });
}
function sparks(x, y, n = 20, col = '255,210,80', power = 1) {
  for (let i = 0; i < n; i++) { const a = rand(TAU), s = rand(150, 520) * power; parts.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s - 120, life: rand(0.35, 0.8), max: 0.8, size: rand(2, 4.5), color: col, g: 900, type: 'spark' }); }
}
function confetti(n = 140) {
  const cols = ['255,210,63', '31,111,235', '255,255,255', '46,196,182', '255,90,95'];
  for (let i = 0; i < n; i++) parts.push({ x: rand(0, 1600), y: rand(-200, -10), vx: rand(-60, 60), vy: rand(60, 220), life: rand(3, 5), max: 5, size: rand(5, 10), color: cols[(Math.random() * cols.length) | 0], g: 40, type: 'confetti', rot: rand(TAU), vr: rand(-8, 8) });
}
function popup(text, x, y, o = {}) {
  popups.push({ text, x, y, t: 0, life: o.life || 1.1, color: o.color || '#ffffff', size: o.size || 40, glow: o.glow || null, screen: !!o.screen, sub: o.sub || null });
}
function shake(a) { game.shake = Math.max(game.shake, a); }
function slowmo(sc, dur) { game.slowScale = sc; game.slowT = dur; }

// ---------------------------------------------------------------- game setup / flow
function newGame() {
  human = new Player({ name: 'YOU', cpu: false, x: 460, facing: 1, colors: TEAM_YOU, num: '23', skin: '#c98e63', hair: '#1f140c', speedMul: 1 });
  cpu = new Player({ name: 'CPU', cpu: true, x: 620, facing: -1, colors: TEAM_CPU, num: '7', skin: '#8a5636', hair: '#120c08', speedMul: diff().speed });
  game = { t: 0, state: 'intro', stateT: 0, offense: human, shake: 0, slowScale: 1, slowT: 0, timeScale: 1, excite: 0.3, cam: { x: HOOP_X - 120, y: 430, zoom: 1.55 }, lastScorer: null, winner: null, hintT: 9, paused: false, shotClock: 24, jumboMsg: null, jumboT: 0, roundReported: false };
  parts.length = 0; popups.length = 0;
  setupCheck(Math.random() < 0.5 ? human : cpu, true);
  game.state = 'intro'; game.stateT = 0;
}
function setupCheck(off, first = false) {
  const def = other(off);
  off.reset(450, 1); def.reset(640, -1);
  off.hasBall = true; ball.owner = off; ball.state = 'held'; ball.trail.length = 0; ball.dunk = false; ball.blocked = false;
  game.offense = off; game.shotClock = 24;
  def.ai.trackX = def.x;
  game.state = 'check'; game.stateT = 0;
  popup(off === human ? 'YOUR BALL' : 'CPU BALL', 800, 330, { size: 54, color: off === human ? '#7fb2ff' : '#ff7b84', life: 1.2, screen: true });
  for (const p of [human, cpu]) { animate(p, STEP); }
  if (!first) sfx.ui();
}
function grab(p) {
  ball.owner = p; ball.state = 'held'; p.hasBall = true; p.drib = 0.05;
  ball.trail.length = 0;
  if (p.state === 'swat' || p.state === 'release') p.set('jump');
  if (game.offense !== p) {
    game.offense = p; game.shotClock = 24;
    if (game.state === 'play') popup(p === human ? 'YOUR BALL!' : 'CPU BALL', p.x, p.rootY - 250, { size: 30, color: p === human ? '#7fb2ff' : '#ff7b84', life: 0.9 });
  }
}
function scored(p, pts) {
  p.score += pts;
  game.state = 'scored'; game.stateT = 0; game.lastScorer = p;
  game.excite = 1;
  const clean = !ball.touched && !ball.dunk;
  const label = ball.dunk ? 'SLAM!' : clean ? 'SWISH!' : pts === 3 ? 'FROM DOWNTOWN!' : 'BUCKET!';
  popup(`+${pts}`, HOOP_X - 10, RIM_Y - 70, { size: 58, color: '#ffd23f', glow: '#ff8a00', life: 1.3 });
  if (!ball.dunk) popup(label, HOOP_X - 160, RIM_Y - 140, { size: 44, color: clean ? '#9dffb0' : '#ffffff', life: 1.3 });
  game.jumboMsg = label; game.jumboT = 2.2;
  sparks(HOOP_X, RIM_Y + 30, clean ? 36 : 22, clean ? '170,255,190' : '255,210,80');
  if (clean) sfx.swish(); else sfx.swish();
  if (p === human) sfx.cheer(1); else sfx.groan();
  for (let i = 0; i < 12; i++) flashes.push({ x: rand(-200, 1800), y: rand(160, 590), t: rand(0, 0.6), life: 0.12 });
  shake(ball.dunk ? 18 : 6);
}
function finishGame() {
  game.state = 'over'; game.stateT = 0;
  game.winner = human.score >= WIN_SCORE ? human : cpu;
  sfx.buzzer();
  if (game.winner === human) { confetti(180); sfx.cheer(1.4); }
  if (!game.roundReported) { game.roundReported = true; window.MGRounds && MGRounds.end(); }
}

// ---------------------------------------------------------------- intents
function humanIntent(p) {
  const L = keys['arrowleft'] || keys['a'], R = keys['arrowright'] || keys['d'];
  const I = { dir: (R ? 1 : 0) - (L ? 1 : 0), sprint: !!keys['shift'], shoot: took(' '), shootHeld: !!keys[' '], swat: took('j'), steal: took('k') };
  return I;
}
function cpuIntent(c, dt) {
  const h = human, ai = c.ai, D = diff();
  const I = { dir: 0, shoot: false, shootHeld: true, swat: false, steal: false };
  if (game.state !== 'play' || window.__hoopFreezeCpu) return I;
  if (c.hasBall) {
    ai.planT -= dt;
    if (ai.planT <= 0) {
      const r = Math.random();
      ai.plan = r < 0.42 ? 'drive' : r < 0.78 ? 'mid' : 'three';
      ai.tx = ai.plan === 'drive' ? 1240 : ai.plan === 'mid' ? rand(930, 1170) : rand(560, 760);
      ai.planT = rand(1.3, 2.4);
    }
    if (ai.juke > 0) ai.juke -= dt; else if (Math.random() < dt * 0.55) ai.juke = rand(0.14, 0.28);
    let dir = Math.abs(ai.tx - c.x) < 18 ? 0 : Math.sign(ai.tx - c.x);
    if (ai.juke > 0) dir = -(dir || 1);
    I.dir = dir;
    const gap = h.x - c.x;
    const dHoop = HOOP_X - c.x;
    const open = gap < -40 || gap > 170 || h.state === 'stun' || (!h.grounded && h.vh < 0 && gap > 40);
    if (c.state === 'move') {
      if (dHoop < 290 && dHoop > 90 && (open || Math.random() < dt * 2.2)) I.shoot = true;
      else if (dHoop >= 290 && dHoop < 900 && ((dir === 0 && Math.random() < dt * 2.4) || (open && Math.random() < dt * 3.5))) I.shoot = true;
      if (I.shoot) c.relAt = APEX + gauss() * D.relSd;
    }
  } else if (ball.owner === h) {
    const tx = clamp(h.x + 80, 60, 1390);
    ai.trackX = lerp(ai.trackX, tx, 1 - Math.exp(-dt * D.track));
    I.dir = Math.abs(ai.trackX - c.x) > 12 ? Math.sign(ai.trackX - c.x) : 0;
    const threat = h.state === 'gather' || h.state === 'dgather' || h.state === 'shoot' || h.state === 'dunk';
    if (threat && ai.reactedTo !== h.takeoffId && Math.abs(h.x - c.x) < 190) {
      ai.reactedTo = h.takeoffId;
      if (Math.random() < D.bite) ai.swatAt = game.t + rand(D.react[0], D.react[1]) - (h.state === 'dunk' ? 0.08 : 0);
    }
    if (ai.swatAt > 0 && game.t >= ai.swatAt) { ai.swatAt = -1; I.swat = true; }
    if (Math.abs(h.x - c.x) < 105 && h.grounded && h.state === 'move' && h.dribTri > 0.3 && Math.random() < dt * D.steal * (h.protect > 0.5 ? 1.2 : 3)) I.steal = true;
  } else {
    // loose ball: chase and rebound
    let px = ball.x;
    if (ball.y < FLOOR_Y - 60) px = ball.x + ball.vx * 0.25;
    px = clamp(px, 40, 1540);
    I.dir = Math.abs(px - c.x) > 10 ? Math.sign(px - c.x) : 0;
    const above = c.rootY - ball.y;
    if (Math.abs(ball.x - c.x) < 80 && above > 190 && above < 420 && ball.vy > -150 && c.grounded) I.shoot = true;
  }
  return I;
}

// ---------------------------------------------------------------- player update
let takeoffCounter = 0;
function startAction(p) {
  const I = p.in;
  if (p.state !== 'move' || !p.grounded) return;
  if (I.shoot) {
    if (p.hasBall) {
      const d = HOOP_X - p.x;
      if (d > 80 && d < 300) { p.set('dgather'); sfx.squeak(); }
      else p.set('gather');
      p.takeoffVx = p.vx;
      p.takeoffId = ++takeoffCounter;
    } else jumpUp(p, 0.95, 'jump');
  } else if (I.swat && !p.hasBall) {
    jumpUp(p, 0.92, 'swat');
    p.vx = p.vx * 0.6 + p.facing * 70; p.swatHit = false; p.whooshed = false;
  } else if (I.steal && !p.hasBall && p.cool <= 0) {
    p.set('steal'); p.vx = p.facing * 200; p.stealDone = false; p.cool = 0.8;
  }
}
function jumpUp(p, mult, state) {
  p.vh = JUMP_V * mult; p.grounded = false; p.air = 0; p.set(state); p.sqV -= 1.6; dust(p.x, 5, 0.6);
}
function updatePlayer(p, dt) {
  p.st += dt; p.cool -= dt;
  const I = p.in;
  p.defending = !p.hasBall && ball.owner && ball.owner !== p && (game.state === 'play' || game.state === 'check');
  if (p.grounded) {
    if (p.state === 'move') {
      let sp = p.hasBall ? 320 : p.defending ? 335 : I.sprint ? 440 : 360;
      sp *= p.speedMul;
      const dir = game.state === 'play' ? I.dir : 0;
      const target = dir * sp;
      const accel = Math.sign(target) === Math.sign(p.vx) && Math.abs(target) > Math.abs(p.vx) ? 2600 : 3600;
      if (Math.sign(dir) && Math.sign(dir) !== Math.sign(p.vx) && Math.abs(p.vx) > 220 && p.squeakT <= 0) { sfx.squeak(); p.squeakT = 0.25; dust(p.x, 3, 0.5); }
      p.vx = approach(p.vx, target, accel * dt);
      if (game.state === 'play') startAction(p);
    } else {
      p.vx = approach(p.vx, 0, (p.state === 'steal' ? 900 : 2400) * dt);
      if (p.state === 'gather' && p.st >= 0.1) {
        p.vh = JUMP_V; p.grounded = false; p.air = 0; p.vx *= 0.3; p.takeoffX = p.x; p.set('shoot'); p.sqV -= 2; dust(p.x, 6, 0.7);
      } else if (p.state === 'dgather' && p.st >= 0.11) {
        p.vh = DUNK_V; p.grounded = false; p.air = 0; p.takeoffX = p.x;
        const tx = RIM_FRONT - 58;
        p.vx = clamp((tx - p.x) / DUNK_APEX, -120, 900); p.facing = 1;
        p.set('dunk'); p.sqV -= 2.4; dust(p.x, 10, 1); sfx.whoosh();
      } else if (p.state === 'land' && p.st >= 0.17) p.set('move');
      else if (p.state === 'steal') {
        if (p.st >= 0.34) { if (!p.stealDone) { p.stunLen = 0.3; p.set('stun'); } else p.set('move'); }
      } else if (p.state === 'stun' && p.st >= p.stunLen) { p.stunLen = 0.42; p.set('move'); }
    }
    p.squeakT -= dt;
  } else {
    p.air += dt;
    if (p.state === 'hang') {
      const hand = [RIM_FRONT + 4, RIM_Y + rimDip - 4];
      const A = p.a.v;
      const shx = A.hipX + Math.sin(A.lean) * SEG.torso, shy = A.hipY - Math.cos(A.lean) * SEG.torso;
      const tx = hand[0] - p.facing * (shx + 14), ty = hand[1] - (shy - 76);
      p.x = lerp(p.x, tx, 0.3); p.h = lerp(p.h, FLOOR_Y - ty, 0.3);
      p.vx = 0; p.vh = 0;
      if (p.st > 0.55) { p.set('jump'); p.vh = 0; p.vx = -90 * p.facing; }
    } else {
      p.vh -= G * dt; p.h += p.vh * dt;
      if (p.state === 'shoot' && p.hasBall) {
        const want = p.cpu ? p.air >= p.relAt : !I.shootHeld;
        if (want || p.vh < -JUMP_V * 0.8) releaseShot(p);
      }
      if (p.state === 'dunk' && p.hasBall && p.air >= DUNK_APEX) doSlam(p);
      if (p.state === 'swat' && !p.whooshed && p.st > 0.1) { p.whooshed = true; sfx.whoosh(); }
    }
    if (p.h <= 0 && p.vh <= 0) land(p);
  }
  if (p.state !== 'hang') p.x += p.vx * dt;
  if (p.x < 34) { p.x = 34; p.vx = Math.max(0, p.vx); }
  if (p.x > 1545) { p.x = 1545; p.vx = Math.min(0, p.vx); }
  // protect the dribble when the defender is in front
  { const o = other(p); let want = 0;
    if (p.hasBall && p.state === 'move') { const dx = (o.x - p.x) * p.facing; if (o.grounded && dx > -20 && dx < 140) want = 1; }
    p.protect = approach(p.protect, want, dt * 5); }
  // facing
  if (p.grounded && p.state === 'move') {
    if (p.hasBall) { if (Math.abs(p.vx) > 90) p.facing = Math.sign(p.vx); else if (Math.abs(HOOP_X - p.x) > 24) p.facing = HOOP_X > p.x ? 1 : -1; }
    else if (p.defending) { const dx = ball.owner.x - p.x; if (Math.abs(dx) > 24) p.facing = Math.sign(dx); }
    else if (Math.abs(p.vx) > 60) p.facing = Math.sign(p.vx);
    else { const dx = ball.x - p.x; if (Math.abs(dx) > 24) p.facing = Math.sign(dx); }
  }
  if (p.state === 'gather' || p.state === 'dgather') p.facing = HOOP_X >= p.x ? 1 : -1;
  // cycles
  const stride = strideOf(p);
  p.phase += (dt * (p.vx * p.facing)) / (stride * 0.64);
  if (p.hasBall && p.grounded && p.state === 'move') {
    const before = p.drib;
    p.drib += dt * ((Math.abs(p.vx) > 60 ? 2.9 : 2.2) + p.protect * 0.8);
    if (Math.floor(before + 0.5) !== Math.floor(p.drib + 0.5)) { sfx.dribble(0.8); }
  }
  // dunk / swat afterimages
  p.ghostT -= dt;
  if ((p.state === 'dunk' || p.state === 'swat') && p.ghostT <= 0 && p.L) {
    p.ghostT = 0.035;
    p.ghosts.push({ L: JSON.parse(JSON.stringify(p.L)), x: p.x, y: p.rootY, turn: p.turn, life: 0.22 });
  }
  for (const g of p.ghosts) g.life -= dt;
  while (p.ghosts.length && p.ghosts[0].life <= 0) p.ghosts.shift();
}
function land(p) {
  p.h = 0; p.vh = 0; p.grounded = true; p.air = 0;
  p.sqV += 2.4; dust(p.x, 9, 0.9);
  if (p.hasBall && p.state === 'shoot') releaseShot(p);
  if (game.state === 'scored' || game.state === 'over') p.set(celebrationFor(p)); else p.set('land');
}
function celebrationFor(p) {
  const win = game.state === 'over' ? game.winner === p : game.lastScorer === p;
  return win ? 'celebrate' : 'dejected';
}

function releaseShot(p) {
  const opp = other(p);
  p.hasBall = false;
  p.set('release');
  const bx = ball.x, by = ball.y;
  // timing
  const v = Math.abs(p.vh);
  let grade, tSpread, col;
  if (v < 130) { grade = 'PERFECT'; tSpread = 0; col = '#7dffa0'; }
  else if (v < 300) { grade = 'GOOD'; tSpread = 7; col = '#d7ff7d'; }
  else if (v < 520) { grade = p.vh > 0 ? 'EARLY' : 'LATE'; tSpread = 17; col = '#ffd27d'; }
  else { grade = p.vh > 0 ? 'WAY EARLY' : 'WAY LATE'; tSpread = 30; col = '#ff8a7d'; }
  const dist = Math.abs(HOOP_X - bx);
  let contest = 0;
  const dx = Math.abs(opp.x - p.x);
  if (dx < 150 && (Math.sign(opp.x - p.x) === Math.sign(HOOP_X - p.x) || dx < 45)) {
    const close = 1 - dx / 150;
    const up = opp.state === 'swat' || opp.state === 'jump' ? 1 : opp.grounded ? (opp.defending ? 0.5 : 0.25) : 0.7;
    contest = close * up;
  }
  // realistic miss model: the release is slightly off in power and angle, so misses are short / long (front rim, back iron)
  let sd = { PERFECT: 0.016, GOOD: 0.042 }[grade] || (grade.startsWith('WAY') ? 0.1 : 0.075);
  let powBias = 0, angMul = 1;
  if (grade === 'LATE' || grade === 'WAY LATE') powBias = grade === 'LATE' ? -0.012 : -0.025; // falling: short
  if (grade === 'EARLY' || grade === 'WAY EARLY') angMul = grade === 'EARLY' ? 0.95 : 0.9;     // rushed: flat
  sd += dist * 0.00003 + contest * 0.045 + clamp(Math.abs(p.takeoffVx || 0) / 320, 0, 1) * 0.02;
  if (p.cpu) sd *= diff().spread;
  const tx = HOOP_X + 2;
  const peakY = Math.min(by, RIM_Y) - (140 + dist * 0.2);
  const vy0 = -Math.sqrt(2 * BG * (by - peakY));
  const t1 = -vy0 / BG, t2 = Math.sqrt((2 * (RIM_Y - 6 - peakY)) / BG);
  const ivx = (tx - bx) / (t1 + t2);
  const sp = Math.hypot(ivx, vy0) * (1 + powBias + normal() * sd);
  const ang = Math.atan2(vy0 * angMul, ivx) + normal() * sd * 0.6;
  ball.vx = Math.cos(ang) * sp; ball.vy = Math.sin(ang) * sp;
  ball.spinV = -Math.sign(ball.vx) * 14; // backspin
  ball.owner = null; ball.state = 'shot'; ball.shooter = p; ball.touched = false; ball.dunk = false; ball.blocked = false;
  ball.value = (p.takeoffX ?? p.x) < THREE_X ? 3 : 2;
  ball.noGrabP = p; ball.noGrabT = 9;
  if (!p.cpu || grade === 'PERFECT') popup(grade, p.x, p.rootY - 290, { size: grade === 'PERFECT' ? 34 : 26, color: col, life: 0.9, glow: grade === 'PERFECT' ? '#2bff6a' : null });
  if (contest > 0.5 && !p.cpu) popup('CONTESTED', p.x, p.rootY - 255, { size: 18, color: '#ffb3b3', life: 0.8 });
  if (grade === 'PERFECT') { sfx.perfect(); sparks(bx, by, 14, '140,255,170', 0.6); slowmo(0.45, 0.22); }
  sfx.whoosh();
}
function doSlam(p) {
  p.hasBall = false;
  ball.owner = null; ball.state = 'shot'; ball.shooter = p; ball.dunk = true; ball.touched = true; ball.value = 2; ball.blocked = false;
  ball.x = HOOP_X - 8; ball.y = RIM_Y - 24; ball.vx = 30; ball.vy = 950; ball.noGrabP = p; ball.noGrabT = 9;
  p.set('hang'); p.vx = 0; p.vh = 0;
  rimV += 260; shake(20); slowmo(0.3, 0.35);
  sfx.slam(); sparks(HOOP_X, RIM_Y, 30, '255,190,80', 1.2);
  popup('SLAM!', HOOP_X - 150, RIM_Y - 150, { size: 72, color: '#ffd23f', glow: '#ff5a00', life: 1.4 });
}
function segDist(px, py, ax, ay, bx, by) {
  const dx = bx - ax, dy = by - ay, l = dx * dx + dy * dy;
  const u = l ? clamp(((px - ax) * dx + (py - ay) * dy) / l, 0, 1) : 0;
  return Math.hypot(px - ax - dx * u, py - ay - dy * u);
}
// a steal only happens if the reaching hand actually touches the ball while it is away from the dribbler's hand
function stealContact(p) {
  const o = other(p);
  if (ball.owner !== o || !p.W) return;
  const hand = p.W.hf;
  const secured = o.state !== 'move' || o.dribTri < 0.25;
  if (Math.hypot(hand[0] - ball.x, hand[1] - ball.y) < BALL_R + 9) {
    p.stealDone = true;
    if (secured && Math.random() > 0.15) { sfx.dribble(0.3); return; } // slapped a ball that was in their hand: nothing
    o.hasBall = false; ball.owner = null; ball.state = 'loose';
    ball.vx = Math.sign(p.x - o.x || p.facing * -1) * rand(110, 280); ball.vy = -rand(240, 420); ball.spinV = rand(-20, 20);
    ball.noGrabP = o; ball.noGrabT = 0.35; ball.touched = true;
    o.stunLen = 0.3; o.set('stun');
    popup('POKED LOOSE!', p.x, p.rootY - 250, { size: 36, color: '#7dffe0', glow: '#00c8a0', life: 1 });
    sfx.steal(); game.excite = Math.max(game.excite, 0.6); slowmo(0.5, 0.15);
    return;
  }
  // hand on the body instead of the ball: reach-in foul
  const hip = o.toWorld(o.L.hip), sh = o.toWorld(o.L.sh);
  if (p.st > 0.1 && (segDist(hand[0], hand[1], hip[0], hip[1], sh[0], sh[1]) < 24 || Math.hypot(hand[0] - o.W.hf[0], hand[1] - o.W.hf[1]) < 14)) {
    p.stealDone = true;
    if (Math.random() > 0.35) { p.stunLen = 0.35; p.set('stun'); return; } // reach went into the arm bar: no call
    p.stunLen = 0.75; p.set('stun');
    game.shotClock = Math.max(game.shotClock, 14);
    popup('REACH-IN FOUL!', p.x, p.rootY - 250, { size: 32, color: '#ffd27d', glow: '#ff9a00', life: 1.1 });
    tone(2800, 0.18, 'square', 0.06); tone(2800, 0.3, 'square', 0.06, null, 0.22);
  }
}
function block(swatter, fromHands) {
  const victim = other(swatter);
  if (fromHands) { victim.hasBall = false; if (victim.state === 'dunk' || victim.state === 'shoot') victim.set('jump'); }
  ball.owner = null; ball.state = 'loose'; ball.blocked = true; ball.touched = true;
  ball.vx = swatter.facing * rand(380, 620); ball.vy = -rand(180, 420); ball.spinV = swatter.facing * 25;
  ball.noGrabP = victim; ball.noGrabT = 0.5;
  swatter.swatHit = true;
  popup(Math.random() < 0.5 ? 'REJECTED!' : 'GET THAT OUTTA HERE!', ball.x, ball.y - 70, { size: 46, color: '#ff6b6b', glow: '#ff0040', life: 1.3 });
  sparks(ball.x, ball.y, 26, '255,120,120', 1);
  sfx.block(); shake(16); slowmo(0.22, 0.45);
  game.excite = 1; game.jumboMsg = 'BLOCKED!'; game.jumboT = 1.8;
  if (swatter === human) sfx.cheer(0.9);
}

// ---------------------------------------------------------------- ball update
function updateBall(dt) {
  ball.noGrabT -= dt;
  if (ball.owner) {
    const p = ball.owner;
    if (p.ballLocal) {
      const w = p.toWorld(p.ballLocal);
      ball.vx = (w[0] - ball.x) / dt; ball.vy = (w[1] - ball.y) / dt;
      ball.x = w[0]; ball.y = w[1];
    }
    ball.spin += (p.vx / BALL_R) * dt * 0.5;
    ball.sq = p.ballSq || 0;
    return;
  }
  ball.sq = 0;
  ball.prevY = ball.y;
  ball.vy += BG * dt;
  ball.x += ball.vx * dt; ball.y += ball.vy * dt;
  if (ball.y > FLOOR_Y - BALL_R - 2) { ball.spinV = lerp(ball.spinV, ball.vx / BALL_R, 0.1); }
  ball.spin += ball.spinV * dt;
  const touch = (strength, kind) => {
    if (!ball.touched) ball.touched = true;
    if (ball.state === 'shot') game.shotClock = 24;
    if (ball.noGrabP && ball.state === 'shot') ball.noGrabT = Math.min(ball.noGrabT, 0);
    if (kind === 'rim') { sfx.clang(clamp(strength / 500, 0.3, 1)); rimV += strength * 0.08; sparks(ball.x, ball.y, 4, '255,170,90', 0.4); }
    else sfx.board();
  };
  rimContact(RIM_FRONT, RIM_Y + rimDip, 3.5, (s) => touch(s, 'rim'));
  rimContact(RIM_BACK, RIM_Y + rimDip, 3.5, (s) => touch(s, 'rim'));
  rimContact(RIM_BACK + 12, RIM_Y + 2, 3, (s) => touch(s, 'rim'));
  // backboard
  if (ball.x + BALL_R > BOARD_X && ball.x < BOARD_X + 14 && ball.y > BOARD_TOP && ball.y < BOARD_BOT) {
    if (ball.vx > 0) { ball.x = BOARD_X - BALL_R; ball.vx = -ball.vx * 0.62; touch(Math.abs(ball.vx), 'board'); shake(2); }
  }
  rimContact(BOARD_X + 4, BOARD_TOP, 4, (s) => touch(s, 'board'));
  rimContact(BOARD_X + 4, BOARD_BOT, 4, (s) => touch(s, 'board'));
  // score
  if (ball.prevY < RIM_Y + rimDip && ball.y >= RIM_Y + rimDip && ball.vy > 0 && ball.x > RIM_FRONT + 5 && ball.x < RIM_BACK - 5 && ball.state === 'shot' && !ball.blocked && game.state === 'play') {
    const sh = ball.shooter;
    scored(sh, ball.value);
    ball.state = 'loose';
    if (sh.score >= WIN_SCORE) { game.pendingOver = true; }
  }
  // floor
  if (ball.y > FLOOR_Y - BALL_R) {
    ball.y = FLOOR_Y - BALL_R;
    if (ball.vy > 60) {
      if (ball.state === 'shot' && !ball.touched && game.state === 'play') popup('AIR BALL', ball.x, ball.y - 90, { size: 30, color: '#cccccc', life: 1 });
      sfx.dribble(clamp(ball.vy / 900, 0.15, 1));
      if (ball.vy > 300) dust(ball.x, 3, 0.4);
      ball.vy = -ball.vy * 0.7; ball.vx = ball.vx * 0.88 + ball.spinV * BALL_R * 0.18; ball.spinV *= 0.4;
    } else { ball.vy = 0; ball.vx *= 0.985; }
    if (ball.state === 'shot') { ball.state = 'loose'; ball.noGrabT = Math.min(ball.noGrabT, 0); }
  }
  if (ball.x < BALL_R + 8) { ball.x = BALL_R + 8; ball.vx = Math.abs(ball.vx) * 0.6; }
  if (ball.x > 1590) { ball.x = 1590; ball.vx = -Math.abs(ball.vx) * 0.5; }
  if (ball.y < -300) ball.vy = Math.abs(ball.vy);
  // ball parked on the rim? give it a nudge
  if (Math.hypot(ball.vx, ball.vy) < 40 && ball.y < RIM_Y + 5 && ball.y > RIM_Y - 40) { ball.restT += dt; if (ball.restT > 0.6) { ball.vx = rand(-120, 120); ball.restT = 0; } } else ball.restT = 0;
}

function canGrab(p) {
  if (ball.owner || p.hasBall) return false;
  if (['stun', 'hang', 'dunk', 'gather', 'dgather', 'shoot'].includes(p.state)) return false;
  if (ball.noGrabP === p && ball.noGrabT > 0) return false;
  if (ball.state === 'shot' && !ball.touched && ball.y < RIM_Y + 40) return false;
  if (game.state !== 'play') return false;
  return true;
}
function interactions() {
  // swats
  for (const p of [human, cpu]) {
    if (p.state !== 'swat' || p.swatHit || p.st < 0.06 || p.st > 0.45) continue;
    const hand = p.W.hf, o = other(p);
    const d = Math.hypot(hand[0] - ball.x, hand[1] - ball.y);
    if (ball.owner === o && (o.state === 'shoot' || o.state === 'dunk') && d < BALL_R + 26) block(p, true);
    else if (!ball.owner && ball.state === 'shot' && ball.shooter === o && !ball.touched && ball.vy < 160 && ball.x < RIM_FRONT - 15 && d < BALL_R + 22) block(p, false);
  }
  // steals
  for (const p of [human, cpu]) if (p.state === 'steal' && !p.stealDone && p.st > 0.05 && p.st < 0.27) stealContact(p);
  // pickups
  for (const p of [human, cpu]) {
    if (!canGrab(p)) continue;
    const top = p.grounded ? 200 : 255;
    const by = clamp(ball.y, p.rootY - top, p.rootY - 20);
    const d = Math.hypot(ball.x - p.x - p.facing * 10, ball.y - by);
    if (d < BALL_R + 26) { grab(p); break; }
  }
}

// ---------------------------------------------------------------- step
function step(dt) {
  const g = game;
  g.t += dt; g.stateT += dt;
  g.excite = Math.max(0.15, g.excite - dt * 0.25);
  if (g.jumboT > 0) g.jumboT -= dt;
  if (g.state === 'intro' && g.stateT > 1.5) { g.state = 'check'; g.stateT = 0; }
  else if (g.state === 'check' && g.stateT > 1.2) { g.state = 'play'; g.stateT = 0; popup('GO!', 800, 360, { size: 80, color: '#ffd23f', glow: '#ff8a00', life: 0.8, screen: true }); sfx.ui(); }
  else if (g.state === 'violation' && g.stateT > 1.3) setupCheck(other(g.offense));
  else if (g.state === 'play') {
    g.shotClock -= dt;
    if (g.shotClock <= 0 && ball.state !== 'shot') {
      g.state = 'violation'; g.stateT = 0; sfx.buzzer();
      popup('SHOT CLOCK!', 800, 330, { size: 64, color: '#ff6b6b', glow: '#ff0030', life: 1.3, screen: true });
      if (ball.owner) { const o = ball.owner; o.hasBall = false; ball.owner = null; ball.state = 'loose'; ball.vx = o.facing * 60; ball.vy = -200; ball.noGrabP = o; ball.noGrabT = 9; }
    }
  }
  else if (g.state === 'scored') {
    if (g.pendingOver && g.stateT > 1.2) { g.pendingOver = false; finishGame(); }
    else if (g.stateT > 1.9) setupCheck(other(g.lastScorer));
  }
  human.in = humanIntent(human);
  cpu.in = cpuIntent(cpu, dt);
  if (g.state === 'scored' || g.state === 'over') {
    for (const p of [human, cpu]) if (p.grounded && (p.state === 'move' || p.state === 'land')) p.set(celebrationFor(p));
  }
  for (const p of [human, cpu]) { updatePlayer(p, dt); animate(p, dt); }
  updateBall(dt);
  if (g.state === 'play') interactions();
  // rim spring
  rimV += (-900 * rimDip - 18 * rimV) * dt; rimDip += rimV * dt;
  updateNet(dt);
  // trail
  if (!ball.owner) { ball.trail.push([ball.x, ball.y]); if (ball.trail.length > 10) ball.trail.shift(); } else if (ball.trail.length) ball.trail.shift();
  // camera
  const cam = g.cam;
  let fx = lerp(880, ball.x, 0.22), fy = 450, zt = 1.0;
  if (g.state === 'intro') { fx = lerp(HOOP_X - 120, 880, easeInOut(clamp(g.stateT / 1.5, 0, 1))); zt = lerp(1.55, 1.0, easeInOut(clamp(g.stateT / 1.5, 0, 1))); }
  if (human.state === 'dunk' || human.state === 'hang' || cpu.state === 'dunk' || cpu.state === 'hang' || (g.state === 'scored' && g.stateT < 1.0)) { fx = lerp(fx, HOOP_X - 100, 0.6); fy = 430; zt = 1.2; }
  if (g.state === 'over') { zt = 1.0; fx = 800; }
  const k = 1 - Math.exp(-dt * (g.state === 'intro' ? 30 : 3.2));
  cam.x += (fx - cam.x) * k; cam.y += (fy - cam.y) * k; cam.zoom += (zt - cam.zoom) * (1 - Math.exp(-dt * 2.6));
  g.shake *= Math.exp(-dt * 7);
  if (g.slowT > 0) { g.slowT -= dt / Math.max(g.slowScale, 0.05); if (g.slowT <= 0) g.slowScale = 1; }
  // fx
  for (const q of parts) { q.life -= dt; q.vy += q.g * dt; q.x += q.vx * dt; q.y += q.vy * dt; if (q.rot !== undefined) q.rot += q.vr * dt; if (q.type === 'puff') { q.vx *= 0.96; q.size += dt * 14; } }
  for (let i = parts.length - 1; i >= 0; i--) if (parts[i].life <= 0) parts.splice(i, 1);
  for (const pp of popups) pp.t += dt;
  for (let i = popups.length - 1; i >= 0; i--) if (popups[i].t > popups[i].life) popups.splice(i, 1);
  if (Math.random() < dt * (0.6 + g.excite * 18)) flashes.push({ x: rand(-200, 1800), y: rand(160, 590), t: 0, life: 0.1 });
  for (const f of flashes) f.t += dt;
  for (let i = flashes.length - 1; i >= 0; i--) if (flashes[i].t > flashes[i].life) flashes.splice(i, 1);
  if (ambGain && AC) ambGain.gain.setTargetAtTime(0.015 + 0.05 * g.excite, AC.currentTime, 0.3);
}

// ---------------------------------------------------------------- rendering: world
function drawCrowd(c, t, ex, viewL, viewR) {
  for (const q of crowd) {
    if (q.x < viewL - 30 || q.x > viewR + 30) continue;
    const bounce = Math.max(0, Math.sin(t * 9 + q.ph)) * ex * q.hype * q.s * 0.35;
    const idle = Math.sin(t * 1.3 + q.ph) * 0.6;
    const y = q.y - bounce + idle, s = q.s;
    c.fillStyle = q.shirt;
    c.fillRect(q.x - s * 0.36, y - s * 0.62, s * 0.72, s * 0.62);
    if (q.arms && ex > 0.45) {
      c.fillRect(q.x - s * 0.42, y - s * 1.25, s * 0.13, s * 0.62);
      c.fillRect(q.x + s * 0.29, y - s * 1.25, s * 0.13, s * 0.62);
    }
    c.fillStyle = q.skin; c.beginPath(); c.arc(q.x, y - s * 0.82, s * 0.24, 0, TAU); c.fill();
    c.fillStyle = q.hair; c.fillRect(q.x - s * 0.24, y - s * 1.06, s * 0.48, s * 0.13);
  }
}
function drawJumbotron(c, t) {
  const cx = 800, y0 = 20, w = 400, h = 140;
  c.strokeStyle = '#22202c'; c.lineWidth = 4;
  c.beginPath(); c.moveTo(cx - 150, -10); c.lineTo(cx - 120, y0); c.moveTo(cx + 150, -10); c.lineTo(cx + 120, y0); c.stroke();
  const mg = c.createLinearGradient(0, y0, 0, y0 + h);
  mg.addColorStop(0, '#3a3848'); mg.addColorStop(1, '#14131c');
  c.fillStyle = mg; c.beginPath(); c.roundRect(cx - w / 2 - 10, y0 - 6, w + 20, h + 22, 10); c.fill();
  c.fillStyle = '#050509'; c.fillRect(cx - w / 2, y0, w, h);
  // screen glow
  const msg = game && game.jumboT > 0 ? game.jumboMsg : null;
  c.save();
  c.beginPath(); c.rect(cx - w / 2, y0, w, h); c.clip();
  if (msg) {
    const f = Math.floor(t * 8) % 2;
    const bg = c.createLinearGradient(cx - w / 2, 0, cx + w / 2, 0);
    bg.addColorStop(0, f ? '#ff5a00' : '#ffb000'); bg.addColorStop(1, f ? '#ffb000' : '#ff3d00');
    c.fillStyle = bg; c.fillRect(cx - w / 2, y0, w, h);
    c.font = `italic 900 52px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillStyle = '#fff'; c.shadowColor = '#fff'; c.shadowBlur = 20;
    fitText(c, msg, cx, y0 + h / 2, w - 30);
  } else if (game) {
    c.fillStyle = '#0b1c4a'; c.fillRect(cx - w / 2, y0, w / 2, h);
    c.fillStyle = '#4a0b14'; c.fillRect(cx, y0, w / 2, h);
    c.textAlign = 'center'; c.textBaseline = 'middle';
    c.font = `900 22px ${FONT}`; c.fillStyle = '#9cc3ff'; c.fillText('YOU', cx - w / 4, y0 + 24);
    c.fillStyle = '#ffa3ab'; c.fillText('CPU', cx + w / 4, y0 + 24);
    c.font = `900 70px ${FONT}`; c.shadowBlur = 18;
    c.shadowColor = '#ffd23f'; c.fillStyle = '#ffe680';
    c.fillText(String(human.score), cx - w / 4, y0 + 84); c.fillText(String(cpu.score), cx + w / 4, y0 + 84);
    c.shadowBlur = 0;
    c.font = `900 13px ${FONT}`; c.fillStyle = 'rgba(255,255,255,0.7)'; c.fillText(`FIRST TO ${WIN_SCORE}`, cx, y0 + h - 12);
  }
  // LED dots
  c.shadowBlur = 0;
  c.fillStyle = 'rgba(0,0,0,0.28)';
  for (let yy = y0; yy < y0 + h; yy += 4) c.fillRect(cx - w / 2, yy, w, 1.4);
  c.restore();
  // ring
  c.fillStyle = `rgba(255,140,0,${0.6 + 0.4 * Math.sin(t * 3)})`;
  c.fillRect(cx - w / 2 - 10, y0 + h + 10, w + 20, 5);
}
function fitText(c, s, x, y, maxW) {
  const m = c.measureText(s).width;
  if (m > maxW) { c.save(); c.translate(x, y); c.scale(maxW / m, maxW / m); c.fillText(s, 0, 0); c.restore(); } else c.fillText(s, x, y);
}
function drawBanners(c, t) {
  for (const [x, txt] of [[460, '2025'], [1180, '2026']]) {
    const sw = Math.sin(t * 0.8 + x) * 0.02;
    c.save(); c.translate(x, 70); c.rotate(sw);
    const bg = c.createLinearGradient(-38, 0, 38, 0);
    bg.addColorStop(0, '#0f3a8a'); bg.addColorStop(0.5, '#1f6feb'); bg.addColorStop(1, '#0f3a8a');
    c.fillStyle = bg;
    c.beginPath(); c.moveTo(-38, 0); c.lineTo(38, 0); c.lineTo(38, 110); c.lineTo(0, 130); c.lineTo(-38, 110); c.closePath(); c.fill();
    c.strokeStyle = '#ffd23f'; c.lineWidth = 3; c.stroke();
    c.fillStyle = '#ffd23f'; c.textAlign = 'center'; c.font = `900 15px ${FONT}`;
    c.fillText('HOOP', 0, 28); c.fillText('HEAT', 0, 46); c.font = `900 22px ${FONT}`; c.fillText(txt, 0, 78);
    c.font = `900 10px ${FONT}`; c.fillText('CHAMPS', 0, 96);
    c.restore();
  }
}
function drawBeams(c, t, ex) {
  c.save(); c.globalCompositeOperation = 'lighter';
  const beams = [[180, 0.0], [620, 1.7], [1020, 3.1], [1420, 4.4]];
  for (const [x, ph] of beams) {
    const ang = Math.sin(t * 0.35 + ph) * 0.28;
    const len = 900, wTop = 14, wBot = 150;
    c.save(); c.translate(x, 30); c.rotate(ang);
    const g = c.createLinearGradient(0, 0, 0, len);
    const a = 0.07 + ex * 0.06;
    g.addColorStop(0, `rgba(255,235,200,${a * 2})`); g.addColorStop(1, 'rgba(255,235,200,0)');
    c.fillStyle = g; c.beginPath(); c.moveTo(-wTop, 0); c.lineTo(wTop, 0); c.lineTo(wBot, len); c.lineTo(-wBot, len); c.fill();
    c.restore();
    const fg = c.createRadialGradient(x, 32, 0, x, 32, 46);
    fg.addColorStop(0, 'rgba(255,250,235,0.9)'); fg.addColorStop(1, 'rgba(255,250,235,0)');
    c.fillStyle = fg; c.fillRect(x - 46, -14, 92, 92);
  }
  for (const f of flashes) {
    const a = 1 - f.t / f.life;
    const fg = c.createRadialGradient(f.x, f.y, 0, f.x, f.y, 22);
    fg.addColorStop(0, `rgba(255,255,255,${a})`); fg.addColorStop(1, 'rgba(255,255,255,0)');
    c.fillStyle = fg; c.fillRect(f.x - 22, f.y - 22, 44, 44);
  }
  c.restore();
}
function drawAdBoard(c, t) {
  const y = 604, h = 34;
  c.fillStyle = '#050308'; c.fillRect(AX0, y - 4, AW, h + 8);
  c.save(); c.beginPath(); c.rect(AX0, y, AW, h); c.clip();
  const seg = 520, off = (t * 90) % seg;
  c.font = `italic 900 22px ${FONT}`; c.textBaseline = 'middle'; c.textAlign = 'left';
  const msgs = ['HOOP HEAT', 'MARSHELLIS ARENA', 'DEFENSE!', 'LET\'S GO!'];
  for (let i = -1; i < AW / seg + 2; i++) {
    const x = AX0 + i * seg - off;
    const m = msgs[((i % msgs.length) + msgs.length) % msgs.length];
    c.fillStyle = i % 2 ? '#ffd23f' : '#4da3ff'; c.shadowColor = c.fillStyle; c.shadowBlur = 12;
    c.fillText(m + '  •', x + 20, y + h / 2 + 1);
  }
  c.shadowBlur = 0;
  c.fillStyle = 'rgba(0,0,0,0.3)';
  for (let xx = AX0; xx < AX0 + AW; xx += 3) c.fillRect(xx, y, 1, h);
  c.restore();
  const gl = c.createLinearGradient(0, y + h, 0, y + h + 22);
  gl.addColorStop(0, 'rgba(255,190,80,0.25)'); gl.addColorStop(1, 'rgba(255,190,80,0)');
  c.fillStyle = gl; c.fillRect(AX0, y + h + 4, AW, 22);
}
function drawStanchion(c) {
  // pole & arm
  const pg = c.createLinearGradient(1590, 0, 1630, 0);
  pg.addColorStop(0, '#5d6170'); pg.addColorStop(0.5, '#a9adbb'); pg.addColorStop(1, '#4b4e5b');
  c.fillStyle = pg; c.fillRect(1592, 350, 34, 380);
  c.strokeStyle = '#7d8190'; c.lineWidth = 14; c.lineCap = 'round';
  c.beginPath(); c.moveTo(1608, 362); c.lineTo(1528, 392); c.stroke();
  c.lineWidth = 8; c.beginPath(); c.moveTo(1608, 430); c.lineTo(1528, 410); c.stroke();
  // padded base
  const bg = c.createLinearGradient(0, 640, 0, 780);
  bg.addColorStop(0, '#2a6ff0'); bg.addColorStop(1, '#0d3b9a');
  c.fillStyle = bg; c.beginPath(); c.roundRect(1572, 650, 260, 128, 12); c.fill();
  c.fillStyle = '#ffd23f'; c.font = `italic 900 24px ${FONT}`; c.textAlign = 'left'; c.fillText('HH', 1590, 722);
}
function drawBackboard(c) {
  const x0 = BOARD_X - 4, x1 = BOARD_X + 30;
  c.fillStyle = 'rgba(190,225,255,0.18)';
  c.strokeStyle = 'rgba(240,250,255,0.85)'; c.lineWidth = 3;
  c.beginPath(); c.moveTo(x0, BOARD_TOP); c.lineTo(x1, BOARD_TOP - 18); c.lineTo(x1, BOARD_BOT - 14); c.lineTo(x0, BOARD_BOT); c.closePath(); c.fill(); c.stroke();
  // target square
  c.strokeStyle = 'rgba(255,255,255,0.9)'; c.lineWidth = 2.5;
  c.beginPath(); c.moveTo(x0 + 6, RIM_Y - 70); c.lineTo(x0 + 22, RIM_Y - 80); c.lineTo(x0 + 22, RIM_Y - 12); c.lineTo(x0 + 6, RIM_Y - 2); c.stroke();
  // glass glint
  c.strokeStyle = 'rgba(255,255,255,0.35)'; c.lineWidth = 2;
  c.beginPath(); c.moveTo(x0 + 10, BOARD_TOP + 20); c.lineTo(x0 + 24, BOARD_TOP + 2); c.stroke();
  // shot clock box on top
  c.fillStyle = '#111'; c.fillRect(x0 + 2, BOARD_TOP - 44, 30, 26);
  c.fillStyle = '#ff3b30'; c.font = `900 16px ${FONT}`; c.textAlign = 'center';
  c.fillText(game ? String(Math.max(0, Math.ceil(game.shotClock))).padStart(2, '0') : '24', x0 + 17, BOARD_TOP - 25);
  // bracket
  c.strokeStyle = '#c0c4cf'; c.lineWidth = 5; c.beginPath(); c.moveTo(RIM_BACK, RIM_Y + rimDip + 2); c.lineTo(BOARD_X, RIM_Y + 6); c.stroke();
}
function drawRim(c, front) {
  c.lineWidth = 5; c.strokeStyle = front ? '#ff5a1f' : '#b93a0c';
  c.beginPath(); c.ellipse(HOOP_X, RIM_Y + rimDip, RIM_RX, RIM_RY, 0, front ? 0 : Math.PI, front ? Math.PI : TAU); c.stroke();
  if (front) { c.lineWidth = 1.5; c.strokeStyle = 'rgba(255,220,180,0.7)'; c.beginPath(); c.ellipse(HOOP_X, RIM_Y + rimDip - 1, RIM_RX, RIM_RY, 0, 0.3, 2.8); c.stroke(); }
}
function drawShadow(c, x, h, w) {
  const s = clamp(1 - h / 450, 0.3, 1);
  const g = c.createRadialGradient(x, FLOOR_Y + 2, 0, x, FLOOR_Y + 2, w * s);
  g.addColorStop(0, `rgba(10,5,20,${0.5 * s})`); g.addColorStop(1, 'rgba(10,5,20,0)');
  c.fillStyle = g; c.save(); c.translate(x, FLOOR_Y + 2); c.scale(1, 0.22); c.translate(-x, -(FLOOR_Y + 2));
  c.beginPath(); c.arc(x, FLOOR_Y + 2, w * s, 0, TAU); c.fill(); c.restore();
}
function drawSwatArc(c, p) {
  if (p.state !== 'swat' || p.st < 0.1 || p.st > 0.32 || !p.L) return;
  const a = 1 - (p.st - 0.1) / 0.22;
  const sh = p.W.sh;
  const u = easeInOut(clamp((p.st - 0.1) / 0.15, 0, 1));
  const a1 = lerp(-0.25, 1.95, u), a0 = Math.max(-0.25, a1 - 1.2);
  c.save(); c.translate(sh[0], sh[1]); c.scale(p.turn, 1);
  c.strokeStyle = `rgba(255,255,255,${0.5 * a})`; c.lineWidth = 16; c.lineCap = 'round';
  c.beginPath(); c.arc(0, 0, 80, a0 - Math.PI / 2, a1 - Math.PI / 2); c.stroke();
  c.strokeStyle = `rgba(255,230,120,${0.7 * a})`; c.lineWidth = 5;
  c.beginPath(); c.arc(0, 0, 82, a0 - Math.PI / 2 + 0.3, a1 - Math.PI / 2); c.stroke();
  c.restore();
}
function drawBallWorld(c) {
  // trail
  if (ball.trail.length > 2) {
    const sp = Math.hypot(ball.vx, ball.vy);
    if (sp > 500) {
      for (let i = 0; i < ball.trail.length - 1; i++) {
        const q = ball.trail[i], a = (i / ball.trail.length) * 0.35;
        c.fillStyle = `rgba(255,150,60,${a})`; c.beginPath(); c.arc(q[0], q[1], BALL_R * (0.5 + i / ball.trail.length * 0.5), 0, TAU); c.fill();
      }
    }
  }
  const sq = ball.sq || 0;
  drawBall(c, ball.x, ball.y + sq * 3, BALL_R, ball.spin, 1 + sq * 0.18, 1 - sq * 0.18);
}
function drawPlayersAndBall(c, reflection) {
  const order = [human, cpu].sort((a, b) => (a.hasBall ? 1 : 0) - (b.hasBall ? 1 : 0));
  for (const p of order) {
    if (!reflection) for (const gh of p.ghosts) drawPlayer(c, p, 'all', gh.L, gh.x, gh.y, gh.turn, gh.life * 1.4);
    if (!reflection) drawSwatArc(c, p);
    drawPlayer(c, p, p.hasBall ? 'body' : 'all');
  }
  drawBallWorld(c);
  for (const p of order) if (p.hasBall) drawPlayer(c, p, 'arm');
}
function drawLabels(c) {
  for (const p of [human, cpu]) {
    if (!p.L) continue;
    const y = p.rootY + p.L.head[1] - 40;
    c.font = `900 15px ${FONT}`; c.textAlign = 'center';
    c.fillStyle = p === human ? 'rgba(130,180,255,0.95)' : 'rgba(255,130,140,0.9)';
    c.fillText(p.name, p.x, y);
    c.beginPath(); c.moveTo(p.x - 6, y + 5); c.lineTo(p.x + 6, y + 5); c.lineTo(p.x, y + 11); c.fill();
  }
}
function drawShotMeter(c, p) {
  if (p !== human || p.state !== 'shoot' || !p.hasBall) return;
  const x = p.x + p.facing * -60, y0 = p.rootY - 230, hgt = 90, w = 12;
  const full = APEX * 1.35;
  const v = clamp(p.air / full, 0, 1);
  c.fillStyle = 'rgba(0,0,0,0.55)'; c.beginPath(); c.roundRect(x - w / 2 - 3, y0 - 3, w + 6, hgt + 6, 6); c.fill();
  const gz0 = (APEX - 0.054) / full, gz1 = (APEX + 0.054) / full;
  c.fillStyle = 'rgba(60,255,120,0.35)'; c.fillRect(x - w / 2, y0 + hgt * (1 - gz1), w, hgt * (gz1 - gz0));
  const inGreen = v >= gz0 && v <= gz1;
  c.fillStyle = inGreen ? '#4dff88' : v > gz1 ? '#ff5a5a' : '#ffd23f';
  c.fillRect(x - w / 2, y0 + hgt * (1 - v), w, hgt * v);
  if (inGreen) { c.shadowColor = '#4dff88'; c.shadowBlur = 16; c.strokeStyle = '#bfffd2'; c.lineWidth = 2; c.strokeRect(x - w / 2, y0, w, hgt); c.shadowBlur = 0; }
}
function drawParticles(c) {
  for (const q of parts) {
    const a = clamp(q.life / q.max, 0, 1);
    if (q.type === 'puff') { c.fillStyle = `rgba(${q.color},${a * 0.35})`; c.beginPath(); c.arc(q.x, q.y, q.size, 0, TAU); c.fill(); }
    else if (q.type === 'spark') { c.strokeStyle = `rgba(${q.color},${a})`; c.lineWidth = q.size; c.lineCap = 'round'; c.beginPath(); c.moveTo(q.x, q.y); c.lineTo(q.x - q.vx * 0.025, q.y - q.vy * 0.025); c.stroke(); }
    else if (q.type === 'confetti') { c.save(); c.translate(q.x, q.y); c.rotate(q.rot); c.fillStyle = `rgba(${q.color},${Math.min(1, a * 2)})`; c.fillRect(-q.size / 2, -q.size / 4, q.size, q.size / 2 * Math.abs(Math.cos(q.rot * 2)) + 1); c.restore(); }
  }
}
function drawPopup(c, pp) {
  const u = pp.t / pp.life;
  const s = easeOutBack(clamp(pp.t / 0.22, 0, 1));
  const a = u > 0.7 ? 1 - (u - 0.7) / 0.3 : 1;
  c.save(); c.globalAlpha = clamp(a, 0, 1);
  c.translate(pp.x, pp.y - pp.t * 30); c.scale(s, s); c.rotate(-0.04);
  c.font = `italic 900 ${pp.size}px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle';
  c.lineWidth = pp.size * 0.16; c.strokeStyle = 'rgba(10,5,20,0.9)'; c.lineJoin = 'round';
  c.strokeText(pp.text, 0, 0);
  if (pp.glow) { c.shadowColor = pp.glow; c.shadowBlur = 24; }
  c.fillStyle = pp.color; c.fillText(pp.text, 0, 0);
  c.restore();
}

function applyCam(c, cam, shakeAmt) {
  const z = scale * cam.zoom;
  const vw = canvas.width / z, vh = canvas.height / z;
  let cx = cam.x, cy = cam.y;
  cx = vw >= AW ? 800 : clamp(cx, AX0 + vw / 2, AX0 + AW - vw / 2);
  cy = vh >= 900 ? 450 : clamp(cy, vh / 2, 900 - vh / 2 + 60);
  const sx = (Math.random() - 0.5) * shakeAmt, sy = (Math.random() - 0.5) * shakeAmt;
  c.setTransform(z, 0, 0, z, canvas.width / 2 - (cx + sx) * z, canvas.height / 2 - (cy + sy) * z);
  return { l: cx - vw / 2, r: cx + vw / 2, t: cy - vh / 2, b: cy + vh / 2 };
}
function drawWorld(c) {
  const g = game, t = g.t;
  const view = applyCam(c, g.cam, g.shake);
  // above the arena / below the floor fill
  c.fillStyle = '#040309'; c.fillRect(view.l - 10, view.t - 10, view.r - view.l + 20, 30 - view.t);
  c.drawImage(arenaCv, AX0, 0);
  drawBanners(c, t);
  drawCrowd(c, t, g.excite, view.l, view.r);
  const cg = c.createLinearGradient(0, 140, 0, 600);
  cg.addColorStop(0, 'rgba(8,5,18,0.62)'); cg.addColorStop(1, 'rgba(8,5,18,0.28)');
  c.fillStyle = cg; c.fillRect(view.l - 10, 140, view.r - view.l + 20, 460);
  drawJumbotron(c, t);
  drawBeams(c, t, g.excite);
  drawAdBoard(c, t);
  c.drawImage(floorCv, AX0, FLOOR_TOP);
  if (view.b > FLOOR_TOP + 360) { c.fillStyle = '#1b1230'; c.fillRect(view.l - 10, FLOOR_TOP + 359, view.r - view.l + 20, view.b - FLOOR_TOP - 350); }
  // reflections
  c.save();
  c.beginPath(); c.rect(AX0, FLOOR_Y, AW, 400); c.clip();
  c.translate(0, FLOOR_Y * 2); c.scale(1, -1);
  c.globalAlpha = 0.17;
  drawPlayersAndBall(c, true);
  c.restore();
  drawShadow(c, human.x, human.h, 46); drawShadow(c, cpu.x, cpu.h, 46);
  if (!ball.owner || true) drawShadow(c, ball.x, FLOOR_Y - ball.y - BALL_R, 22);
  drawStanchion(c);
  drawBackboard(c);
  drawRim(c, false);
  drawNet(c, false);
  drawPlayersAndBall(c, false);
  drawNet(c, true);
  drawRim(c, true);
  drawParticles(c);
  drawLabels(c);
  drawShotMeter(c, human);
  for (const pp of popups) if (!pp.screen) drawPopup(c, pp);
}

// ---------------------------------------------------------------- HUD (screen space, in 1600x900 virtual units)
function uiTransform(c) {
  const ox = (canvas.width - W * scale) / 2, oy = (canvas.height - H * scale) / 2;
  c.setTransform(scale, 0, 0, scale, ox, oy);
}
function drawVignette(c) {
  c.setTransform(1, 0, 0, 1, 0, 0);
  const g = c.createRadialGradient(canvas.width / 2, canvas.height * 0.5, Math.min(canvas.width, canvas.height) * 0.35, canvas.width / 2, canvas.height / 2, Math.max(canvas.width, canvas.height) * 0.75);
  g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,0.55)');
  c.fillStyle = g; c.fillRect(0, 0, canvas.width, canvas.height);
}
function drawHUD(c) {
  const g = game;
  uiTransform(c);
  // score bug
  c.save();
  c.translate(28, 24);
  c.fillStyle = 'rgba(8,6,18,0.72)'; c.beginPath(); c.roundRect(0, 0, 300, 92, 14); c.fill();
  c.strokeStyle = 'rgba(255,255,255,0.12)'; c.lineWidth = 2; c.stroke();
  const row = (y, p, col) => {
    c.fillStyle = col; c.beginPath(); c.roundRect(12, y - 14, 8, 28, 3); c.fill();
    c.font = `900 22px ${FONT}`; c.textAlign = 'left'; c.textBaseline = 'middle'; c.fillStyle = '#fff';
    c.fillText(p.name, 30, y);
    if (g.offense === p && (g.state === 'play' || g.state === 'check')) { c.fillStyle = '#ff9a2e'; c.beginPath(); c.arc(105, y, 6, 0, TAU); c.fill(); }
    c.textAlign = 'right'; c.font = `900 30px ${FONT}`; c.fillStyle = '#ffe680'; c.fillText(String(p.score), 205, y + 1);
    // progress pips
    c.fillStyle = 'rgba(255,255,255,0.12)'; c.fillRect(220, y - 4, 66, 8);
    c.fillStyle = col; c.fillRect(220, y - 4, 66 * Math.min(1, p.score / WIN_SCORE), 8);
  };
  row(28, human, '#1f6feb'); row(66, cpu, '#e63946');
  c.restore();
  c.font = `900 13px ${FONT}`; c.textAlign = 'left'; c.fillStyle = 'rgba(255,255,255,0.55)';
  c.fillText(`FIRST TO ${WIN_SCORE}  ·  ${diff().name}`, 34, 134);
  if (g.state === 'play' && g.shotClock < 6) {
    c.font = `900 26px ${FONT}`; c.fillStyle = Math.floor(g.t * 4) % 2 ? '#ff5a5a' : '#ffd0d0';
    c.fillText(`SHOT CLOCK ${Math.ceil(g.shotClock)}`, 34, 170);
  }
  // controls hint
  if (g.hintT > 0 && !touchMode) {
    g.hintT -= 1 / 60;
    const a = clamp(g.hintT, 0, 1);
    c.globalAlpha = a;
    drawKeysRow(c, 800, 860, [['A D', 'MOVE'], ['SPACE', 'HOLD · LET GO AT THE TOP'], ['J', 'SWAT'], ['K', 'STEAL'], ['SHIFT', 'SPRINT']], 0.85);
    c.globalAlpha = 1;
  }
  for (const pp of popups) if (pp.screen) drawPopup(c, pp);
  if (g.state === 'over') drawGameOver(c);
  if (g.paused) {
    c.fillStyle = 'rgba(5,3,12,0.7)'; c.fillRect(-2000, -2000, 6000, 6000);
    c.font = `italic 900 90px ${FONT}`; c.textAlign = 'center'; c.fillStyle = '#fff'; c.fillText('PAUSED', 800, 380);
    drawKeysRow(c, 800, 520, [['A D', 'MOVE'], ['SPACE', 'SHOOT'], ['J', 'SWAT'], ['K', 'STEAL'], ['SHIFT', 'SPRINT']], 1);
    c.font = `900 20px ${FONT}`; c.fillStyle = 'rgba(255,255,255,0.7)'; c.fillText('P TO RESUME  ·  ESC FOR MENU', 800, 620);
  }
  if (touchMode) drawTouch(c);
}
function drawKeysRow(c, cx, y, items, s) {
  c.save(); c.translate(cx, y); c.scale(s, s);
  c.font = `900 16px ${FONT}`;
  const widths = items.map(([k, l]) => Math.max(44, c.measureText(k).width + 24) + 10 + c.measureText(l).width + 34);
  let x = -widths.reduce((a, b) => a + b, 0) / 2;
  items.forEach(([k, l], i) => {
    const kw = Math.max(44, c.measureText(k).width + 24);
    c.fillStyle = 'rgba(255,255,255,0.92)'; c.beginPath(); c.roundRect(x, -18, kw, 36, 8); c.fill();
    c.fillStyle = 'rgba(0,0,0,0.25)'; c.fillRect(x + 3, 12, kw - 6, 4);
    c.fillStyle = '#16121f'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(k, x + kw / 2, 0);
    c.fillStyle = '#fff'; c.textAlign = 'left'; c.fillText(l, x + kw + 10, 1);
    x += widths[i];
  });
  c.restore();
}
function drawGameOver(c) {
  const g = game, u = clamp(g.stateT / 0.6, 0, 1);
  c.fillStyle = `rgba(5,3,12,${0.6 * u})`; c.fillRect(-2000, -2000, 6000, 6000);
  const win = g.winner === human;
  c.save(); c.translate(800, 340); const s = easeOutBack(u); c.scale(s, s);
  c.font = `italic 900 120px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle';
  c.lineWidth = 14; c.strokeStyle = '#0a0612'; c.strokeText(win ? 'YOU WIN!' : 'CPU WINS', 0, 0);
  const gr = c.createLinearGradient(0, -60, 0, 60);
  if (win) { gr.addColorStop(0, '#fff3a0'); gr.addColorStop(0.5, '#ffc21a'); gr.addColorStop(1, '#ff7a00'); } else { gr.addColorStop(0, '#ffb3b8'); gr.addColorStop(1, '#e63946'); }
  c.shadowColor = win ? '#ff9a00' : '#ff0030'; c.shadowBlur = 40; c.fillStyle = gr; c.fillText(win ? 'YOU WIN!' : 'CPU WINS', 0, 0);
  c.restore();
  c.font = `900 54px ${FONT}`; c.textAlign = 'center'; c.fillStyle = '#fff';
  c.fillText(`${human.score}  –  ${cpu.score}`, 800, 470);
  if (g.stateT > 1.2) {
    c.globalAlpha = 0.6 + 0.4 * Math.sin(g.t * 5);
    c.font = `900 26px ${FONT}`; c.fillStyle = '#ffd23f';
    c.fillText(touchMode ? 'TAP TO PLAY AGAIN' : 'SPACE TO PLAY AGAIN  ·  ESC FOR MENU', 800, 560);
    c.globalAlpha = 1;
  }
}
function drawTouch(c) {
  c.setTransform(dpr, 0, 0, dpr, 0, 0);
  layoutTouch();
  for (const b of touchBtns) {
    const on = keys[b.key];
    c.fillStyle = on ? 'rgba(255,170,60,0.55)' : 'rgba(255,255,255,0.10)';
    c.strokeStyle = 'rgba(255,255,255,0.45)'; c.lineWidth = 2;
    c.beginPath(); c.arc(b.x, b.y, b.r, 0, TAU); c.fill(); c.stroke();
    c.fillStyle = '#fff'; c.font = `900 ${Math.round(b.r * (b.label.length > 2 ? 0.34 : 0.7))}px ${FONT}`;
    c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(b.label, b.x, b.y + 1);
  }
}

// ---------------------------------------------------------------- title / loading screen
let scene = 'loading';
const title = { t: 0, ballY: 0, spin: 0, embers: [], ripples: [], lastBounce: 0, trans: 0, transing: false, minTime: 2.8, ready: false };
const loader = buildAssets();
function updateTitle(dt) {
  const T = title;
  T.t += dt;
  if (scene === 'loading') {
    const t0 = performance.now();
    while (!assetsReady && performance.now() - t0 < 12) {
      const r = loader.next();
      if (r.done) { assetsReady = true; loadProgress = 1; } else loadProgress = r.value;
    }
    if (assetsReady && T.t > T.minTime) { scene = 'menu'; }
  }
  if (scene === 'menu' && !T.transing) {
    if (took('arrowleft') || took('a')) { diffIdx = (diffIdx + 2) % 3; sfx.ui(); }
    if (took('arrowright') || took('d')) { diffIdx = (diffIdx + 1) % 3; sfx.ui(); }
    if (took(' ') || took('enter')) { T.transing = true; T.trans = 0; sfx.start(); }
  }
  if (T.transing) {
    T.trans += dt / 0.7;
    if (T.trans >= 0.5 && scene !== 'game') { newGame(); scene = 'game'; }
    if (T.trans >= 1) T.transing = false;
  }
  // embers
  if (Math.random() < dt * 40) T.embers.push({ x: rand(0, 1600), y: 920, vx: rand(-20, 20), vy: -rand(40, 140), life: rand(3, 6), max: 6, s: rand(1.5, 3.5) });
  for (const e of T.embers) { e.life -= dt; e.x += (e.vx + Math.sin(T.t * 2 + e.y * 0.01) * 20) * dt; e.y += e.vy * dt; }
  T.embers = T.embers.filter((e) => e.life > 0);
  for (const r of T.ripples) r.t += dt;
  T.ripples = T.ripples.filter((r) => r.t < 1);
  T.spin += dt * 4;
}
function drawTitle(c) {
  const T = title, t = T.t;
  c.setTransform(1, 0, 0, 1, 0, 0);
  c.fillStyle = '#030208'; c.fillRect(0, 0, canvas.width, canvas.height);
  uiTransform(c);
  // backdrop
  const bg = c.createRadialGradient(800, 420, 50, 800, 420, 1100);
  bg.addColorStop(0, '#3a1760'); bg.addColorStop(0.45, '#160a2c'); bg.addColorStop(1, '#030208');
  c.fillStyle = bg; c.fillRect(-1200, -600, 4000, 2100);
  // distant crowd silhouette dots
  c.fillStyle = 'rgba(120,90,180,0.10)';
  for (let i = 0; i < 260; i++) { const x = ((i * 97.3) % 2200) - 300, y = 380 + ((i * 53.7) % 220); c.beginPath(); c.arc(x, y + Math.sin(t * 2 + i) * 1.5, 5 + (y - 380) / 60, 0, TAU); c.fill(); }
  // light beams
  c.save(); c.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 4; i++) {
    const x = 160 + i * 430, ang = Math.sin(t * 0.7 + i * 1.7) * 0.42;
    c.save(); c.translate(x, -40); c.rotate(ang);
    const g = c.createLinearGradient(0, 0, 0, 1000);
    const col = i % 2 ? '255,150,60' : '120,170,255';
    g.addColorStop(0, `rgba(${col},0.32)`); g.addColorStop(1, `rgba(${col},0)`);
    c.fillStyle = g; c.beginPath(); c.moveTo(-18, 0); c.lineTo(18, 0); c.lineTo(190, 1000); c.lineTo(-190, 1000); c.fill();
    c.restore();
  }
  c.restore();
  // floor
  const fy = 650;
  const fg = c.createLinearGradient(0, fy, 0, 900);
  fg.addColorStop(0, '#2a1608'); fg.addColorStop(1, '#0a0503');
  c.fillStyle = fg; c.fillRect(-1200, fy, 4000, 800);
  c.strokeStyle = 'rgba(255,170,80,0.10)'; c.lineWidth = 1;
  for (let i = 1; i < 14; i++) { const y = fy + Math.pow(i / 14, 1.7) * 260; c.beginPath(); c.moveTo(-1200, y); c.lineTo(2800, y); c.stroke(); }
  for (let i = -20; i <= 20; i++) { c.beginPath(); c.moveTo(800 + i * 40, fy); c.lineTo(800 + i * 160, 900); c.stroke(); }
  const hz = c.createLinearGradient(0, fy - 4, 0, fy + 6);
  hz.addColorStop(0, 'rgba(255,160,60,0)'); hz.addColorStop(0.5, 'rgba(255,160,60,0.6)'); hz.addColorStop(1, 'rgba(255,160,60,0)');
  c.fillStyle = hz; c.fillRect(-1200, fy - 4, 4000, 10);
  // bouncing ball w/ squash & stretch
  const R = 62, period = 0.95;
  const ph = (t % period) / period;
  const hgt = 4 * ph * (1 - ph);
  const by = fy - R - 250 * hgt;
  const contact = Math.max(0, 1 - Math.min(ph, 1 - ph) / 0.06);
  const vel = Math.abs(1 - 2 * ph);
  const sx = 1 + contact * 0.22 - (1 - contact) * vel * 0.08, sy = 1 - contact * 0.22 + (1 - contact) * vel * 0.1;
  const bounceIdx = Math.floor(t / period);
  if (bounceIdx !== T.lastBounce) { T.lastBounce = bounceIdx; T.ripples.push({ t: 0 }); if (scene !== 'loading') sfx.dribble(0.5); }
  for (const r of T.ripples) {
    c.strokeStyle = `rgba(255,180,90,${(1 - r.t) * 0.6})`; c.lineWidth = 3;
    c.beginPath(); c.ellipse(800, fy + 2, 60 + r.t * 260, (60 + r.t * 260) * 0.14, 0, 0, TAU); c.stroke();
  }
  // shadow + reflection
  const ss = 1 - hgt * 0.5;
  c.fillStyle = `rgba(0,0,0,${0.55 * ss})`; c.beginPath(); c.ellipse(800, fy + 4, R * 1.1 * ss, R * 0.2 * ss, 0, 0, TAU); c.fill();
  c.save(); c.globalAlpha = 0.25 * Math.max(0, 1 - hgt * 1.6); c.translate(0, fy * 2 + 8); c.scale(1, -1);
  drawBall(c, 800, by + R * (1 - sy), R, T.spin, sx, sy); c.restore();
  // glow behind ball
  const bgl = c.createRadialGradient(800, by, R * 0.6, 800, by, R * 2.6);
  bgl.addColorStop(0, 'rgba(255,120,30,0.35)'); bgl.addColorStop(1, 'rgba(255,120,30,0)');
  c.fillStyle = bgl; c.fillRect(800 - R * 3, by - R * 3, R * 6, R * 6);
  drawBall(c, 800, by + R * (1 - sy), R, T.spin, sx, sy);
  // embers
  c.save(); c.globalCompositeOperation = 'lighter';
  for (const e of T.embers) { const a = e.life / e.max; c.fillStyle = `rgba(255,${120 + 80 * a | 0},40,${a})`; c.beginPath(); c.arc(e.x, e.y, e.s, 0, TAU); c.fill(); }
  c.restore();
  // title
  c.save();
  c.translate(800, 180);
  c.font = `900 30px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle';
  c.fillStyle = 'rgba(255,255,255,0.85)';
  spaced(c, "MARSHALL'S", 0, -105, 14);
  const pulse = 1 + Math.sin(t * 2.2) * 0.012;
  c.scale(pulse, pulse); c.rotate(-0.035);
  c.font = `italic 900 156px ${FONT}`;
  c.lineJoin = 'round';
  c.lineWidth = 22; c.strokeStyle = '#12051f'; c.strokeText('HOOP HEAT', 0, 0);
  const tg = c.createLinearGradient(0, -70, 0, 70);
  tg.addColorStop(0, '#fff6b0'); tg.addColorStop(0.35, '#ffcf1a'); tg.addColorStop(0.7, '#ff6a00'); tg.addColorStop(1, '#d61f00');
  c.shadowColor = '#ff5a00'; c.shadowBlur = 50 + Math.sin(t * 6) * 10;
  c.fillStyle = tg; c.fillText('HOOP HEAT', 0, 0);
  c.shadowBlur = 0;
  // shine sweep, masked to the letters
  if (!title.shineCv) title.shineCv = mk(1400, 200);
  const sc = title.shineCv.getContext('2d');
  sc.setTransform(1, 0, 0, 1, 0, 0); sc.globalCompositeOperation = 'source-over'; sc.clearRect(0, 0, 1400, 200);
  sc.font = c.font; sc.textAlign = 'center'; sc.textBaseline = 'middle'; sc.fillStyle = '#fff'; sc.fillText('HOOP HEAT', 700, 100);
  sc.globalCompositeOperation = 'source-in';
  const sxp = ((t * 500) % 2400) - 500;
  const sg = sc.createLinearGradient(sxp - 80, 0, sxp + 80, 0);
  sg.addColorStop(0, 'rgba(255,255,255,0)'); sg.addColorStop(0.5, 'rgba(255,255,255,0.7)'); sg.addColorStop(1, 'rgba(255,255,255,0)');
  sc.fillStyle = sg; sc.fillRect(0, 0, 1400, 200);
  c.drawImage(title.shineCv, -700, -100);
  c.restore();
  c.font = `900 22px ${FONT}`; c.textAlign = 'center'; c.fillStyle = 'rgba(255,200,140,0.8)';
  spaced(c, '1 - ON - 1  STREETBALL', 800, 285, 8);
  // loading bar / menu
  if (scene === 'loading' || (scene === 'menu' && T.t < T.minTime + 0.4)) {
    const shown = Math.min(loadProgress, T.t / T.minTime);
    const bw = 560, bh = 16, bx = 800 - bw / 2, byy = 790;
    c.fillStyle = 'rgba(255,255,255,0.07)'; c.beginPath(); c.roundRect(bx, byy, bw, bh, 8); c.fill();
    c.strokeStyle = 'rgba(255,255,255,0.18)'; c.lineWidth = 1.5; c.stroke();
    c.save(); c.beginPath(); c.roundRect(bx, byy, Math.max(bh, bw * shown), bh, 8); c.clip();
    const lg = c.createLinearGradient(bx, 0, bx + bw, 0);
    lg.addColorStop(0, '#ff5a00'); lg.addColorStop(1, '#ffd23f');
    c.fillStyle = lg; c.shadowColor = '#ff8a00'; c.shadowBlur = 20; c.fillRect(bx, byy, bw, bh);
    const shx = bx + ((t * 300) % (bw + 200)) - 100;
    const shg = c.createLinearGradient(shx - 50, 0, shx + 50, 0);
    shg.addColorStop(0, 'rgba(255,255,255,0)'); shg.addColorStop(0.5, 'rgba(255,255,255,0.6)'); shg.addColorStop(1, 'rgba(255,255,255,0)');
    c.fillStyle = shg; c.fillRect(bx, byy, bw, bh);
    c.restore();
    c.font = `900 16px ${FONT}`; c.fillStyle = 'rgba(255,255,255,0.8)'; c.textAlign = 'left';
    const steps = ['BUILDING THE STANDS', 'FILLING THE CROWD', 'WAXING THE FLOOR', 'HANGING THE NET', 'TIP-OFF'];
    c.fillText(steps[Math.min(steps.length - 1, Math.floor(shown * steps.length))] + '…', bx, byy - 16);
    c.textAlign = 'right'; c.fillText(`${Math.round(shown * 100)}%`, bx + bw, byy - 16);
    const tips = ['Let go of SPACE at the very top of your jump for a PERFECT shot.', 'Time your J swat while the shot is still going up.', 'Drive close to the rim and press SPACE to throw it down.', 'Shots from behind the arc are worth 3.'];
    c.textAlign = 'center'; c.fillStyle = 'rgba(255,255,255,0.5)'; c.font = `900 15px ${FONT}`;
    c.fillText('TIP: ' + tips[Math.floor(t / 2.2) % tips.length].toUpperCase(), 800, byy + 50);
  } else {
    const a = clamp((T.t - T.minTime - 0.2) / 0.5, 0, 1);
    c.globalAlpha = a;
    // difficulty picker
    c.font = `900 18px ${FONT}`; c.textAlign = 'center'; c.fillStyle = 'rgba(255,255,255,0.6)';
    spaced(c, 'DIFFICULTY', 800, 722, 5);
    c.font = `italic 900 40px ${FONT}`; c.fillStyle = '#fff';
    c.fillText(DIFFS[diffIdx].name, 800, 765);
    c.fillStyle = '#ffd23f';
    const bob = Math.sin(t * 6) * 4;
    c.beginPath(); c.moveTo(640 - bob, 765); c.lineTo(662 - bob, 750); c.lineTo(662 - bob, 780); c.fill();
    c.beginPath(); c.moveTo(960 + bob, 765); c.lineTo(938 + bob, 750); c.lineTo(938 + bob, 780); c.fill();
    c.globalAlpha = a * (0.6 + 0.4 * Math.sin(t * 4));
    c.font = `900 28px ${FONT}`; c.fillStyle = '#ffd23f'; c.shadowColor = '#ff8a00'; c.shadowBlur = 20;
    c.fillText(touchMode ? 'TAP TO TIP OFF' : 'PRESS SPACE TO TIP OFF', 800, 828);
    c.shadowBlur = 0; c.globalAlpha = a;
    if (!touchMode) drawKeysRow(c, 800, 875, [['A D', 'MOVE'], ['SPACE', 'JUMP + SHOOT'], ['J', 'SWAT'], ['K', 'STEAL'], ['SHIFT', 'SPRINT']], 0.75);
    c.globalAlpha = 1;
  }
}
function spaced(c, s, x, y, sp) {
  const ws = [...s].map((ch) => c.measureText(ch).width);
  const total = ws.reduce((a, b) => a + b, 0) + sp * (s.length - 1);
  let cx = x - total / 2;
  const al = c.textAlign; c.textAlign = 'left';
  [...s].forEach((ch, i) => { c.fillText(ch, cx, y); cx += ws[i] + sp; });
  c.textAlign = al;
}

// ---------------------------------------------------------------- main loop
let last = performance.now(), acc = 0;
function frame(now) {
  const rdt = clamp((now - last) / 1000, 0, 0.05); last = now;
  realTime += rdt;
  if (scene !== 'game' || title.transing) updateTitle(rdt);
  if (scene === 'game') {
    if (took('p') || (took('escape') && game.state !== 'over')) { game.paused = !game.paused; }
    if (game.paused && took('escape')) { scene = 'menu'; title.t = title.minTime + 1; }
    if (game.state === 'over' && game.stateT > 1.2) {
      if (took(' ')) { newGame(); sfx.start(); }
      else if (took('escape')) { scene = 'menu'; title.t = title.minTime + 1; }
    }
    if (!game.paused) {
      const target = game.slowScale;
      game.timeScale += (target - game.timeScale) * (1 - Math.exp(-rdt * (target < game.timeScale ? 30 : 6)));
      acc += rdt * game.timeScale;
      let n = 0;
      while (acc >= STEP && n < 12) { step(STEP); acc -= STEP; n++; }
      if (n >= 12) acc = 0;
    }
  }
  render();
  requestAnimationFrame(frame);
}
function render() {
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  if (scene === 'game' && assetsReady) {
    ctx.fillStyle = '#05040a'; ctx.fillRect(0, 0, canvas.width, canvas.height);
    drawWorld(ctx);
    drawVignette(ctx);
    drawHUD(ctx);
  } else drawTitle(ctx);
  if (title.transing) {
    const u = title.trans, a = u < 0.5 ? u * 2 : (1 - u) * 2;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.fillStyle = `rgba(255,240,220,${clamp(a, 0, 1)})`; ctx.fillRect(0, 0, canvas.width, canvas.height);
  }
}
// test hook: lets an automated check drive and inspect the game
window.__hoop = { popups, parts, get load() { return { loadProgress, assetsReady, t: title.t }; }, get game() { return game; }, get human() { return human; }, get cpu() { return cpu; }, ball, get scene() { return scene; }, step: (n = 1) => { for (let i = 0; i < n; i++) step(STEP); } };
requestAnimationFrame(frame);
})();
