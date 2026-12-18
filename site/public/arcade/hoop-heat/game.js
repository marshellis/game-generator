// HOOP HEAT 3D — 1-on-1 streetball. Three.js arena, procedural 3D skeletons with IK and spring-blended
// poses, verlet net, synthesized sound, bots that read the floor. Made for Marshall.
(() => {
'use strict';
const V3 = THREE.Vector3;

// ---------------------------------------------------------------- constants (metres, seconds)
const W = 1600, H = 900;                       // virtual UI resolution
const RIM_Y = 3.05, RIM_R = 0.245, RIM_TUBE = 0.016, BALL_R = 0.122;
const HOOP = new V3(0, RIM_Y, 0);
const BOARD_Z = -0.4, BOARD_W = 1.83, BOARD_BOT = 2.9, BOARD_TOP = 3.95;
const BASE_Z = -1.575, HALF_Z = 12.43, SIDE_X = 7.5;
const THREE_R = 6.75, CORNER_X = 6.6, CORNER_Z = Math.sqrt(THREE_R * THREE_R - CORNER_X * CORNER_X);
const G = 18, BG = 12.5;
const JUMP_V = 5.6, DUNK_V = 6.9;
const APEX = JUMP_V / G, DUNK_APEX = DUNK_V / G;
const STEP = 1 / 120;
const WIN_SCORE = 15;
const SEG = { thigh: 0.47, shin: 0.47, torso: 0.56, upper: 0.34, fore: 0.32, hipW: 0.11, shW: 0.21, ankle: 0.08 };
const TAU = Math.PI * 2;
const FONT = '"Arial Black", "Helvetica Neue", Impact, sans-serif';

const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
const lerp = (a, b, t) => a + (b - a) * t;
const rand = (a = 0, b = 1) => a + Math.random() * (b - a);
const normal = () => { let u = 0; while (!u) u = Math.random(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(TAU * Math.random()); };
const approach = (v, t, d) => (v < t ? Math.min(v + d, t) : Math.max(v - d, t));
const easeOutBack = (t) => { const c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2); };
const easeInOut = (t) => t * t * (3 - 2 * t);
const angDiff = (a, b) => { let d = (b - a) % TAU; if (d > Math.PI) d -= TAU; if (d < -Math.PI) d += TAU; return d; };
const hoopDist = (x, z) => Math.hypot(x - HOOP.x, z - HOOP.z);
const isThree = (x, z) => (Math.abs(x) >= CORNER_X && z <= CORNER_Z) || hoopDist(x, z) > THREE_R;
function shadeHex(hex, m) {
  const n = parseInt(hex.slice(1), 16);
  const r = clamp(Math.round(((n >> 16) & 255) * m), 0, 255), g = clamp(Math.round(((n >> 8) & 255) * m), 0, 255), b = clamp(Math.round((n & 255) * m), 0, 255);
  return `rgb(${r},${g},${b})`;
}

const DIFFS = [
  { name: 'ROOKIE', react: 0.34, bite: 0.75, relSd: 0.12, steal: 0.25, spread: 1.35, speed: 0.86, cushion: 1.25, iq: 0.7, track: 4 },
  { name: 'PRO', react: 0.24, bite: 0.55, relSd: 0.08, steal: 0.45, spread: 1.1, speed: 0.95, cushion: 1.08, iq: 1, track: 6 },
  { name: 'LEGEND', react: 0.15, bite: 0.35, relSd: 0.05, steal: 0.7, spread: 0.95, speed: 1.03, cushion: 1.0, iq: 1.35, track: 9 },
];
let diffIdx = 1;
const diff = () => DIFFS[diffIdx];

// ---------------------------------------------------------------- canvases
const glCanvas = document.getElementById('gl');
const canvas = document.getElementById('ui');
const ctx = canvas.getContext('2d');
let dpr = 1, scale = 1, cssW = 0, cssH = 0;
function resize() {
  dpr = Math.min(window.devicePixelRatio || 1, 2);
  cssW = window.innerWidth; cssH = window.innerHeight;
  canvas.width = Math.round(cssW * dpr); canvas.height = Math.round(cssH * dpr);
  scale = Math.min(canvas.width / W, canvas.height / H);
  if (typeof onResize3D === 'function') onResize3D();
}
window.addEventListener('resize', resize);
const mk = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };

// ---------------------------------------------------------------- input
const keys = {}, pressedAt = {};
let realTime = 0;
function normKey(e) {
  if (e.code === 'Space') return ' ';
  if (/^Key[A-Z]$/.test(e.code || '')) return e.code.slice(3).toLowerCase();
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

// touch: left half = joystick, right side = buttons
let touchMode = false;
const stick = { id: null, ox: 0, oy: 0, x: 0, y: 0, active: false };
const touchBtns = [
  { key: ' ', label: 'SHOOT' },
  { key: 'j', label: 'SWAT', alt: 'CROSS' },
  { key: 'k', label: 'STEAL', alt: 'FAKE' },
  { key: 'l', label: '', alt: 'SPIN', ballOnly: true },
];
function layoutTouch() {
  const s = Math.min(cssW, cssH) / 5.2, pad = s * 0.35, r = s * 0.5, bottom = cssH - pad - r;
  touchBtns[0].x = cssW - pad - r * 1.15; touchBtns[0].y = bottom - r * 0.2; touchBtns[0].r = r * 1.15;
  touchBtns[1].x = cssW - pad - r * 3.6; touchBtns[1].y = bottom + r * 0.15; touchBtns[1].r = r * 0.85;
  touchBtns[2].x = cssW - pad - r * 2.6; touchBtns[2].y = bottom - r * 2.1; touchBtns[2].r = r * 0.75;
  touchBtns[3].x = cssW - pad - r * 4.9; touchBtns[3].y = bottom - r * 0.9; touchBtns[3].r = r * 0.7;
  stick.r = r * 1.1;
}
function handleTouches(e) {
  e.preventDefault();
  touchMode = true; initAudio(); layoutTouch();
  if (scene !== 'game' && e.type === 'touchstart') {
    const t = e.changedTouches[0];
    const vy = (t.clientY * dpr - (canvas.height - H * scale) / 2) / scale; // virtual y
    if (vy > 630 && vy < 790 && Math.abs(t.clientX - cssW / 2) > cssW * 0.06 && Math.abs(t.clientX - cssW / 2) < cssW * 0.35) {
      title.row = vy < 710 ? 0 : 1;
      pressedAt[t.clientX < cssW / 2 ? 'arrowleft' : 'arrowright'] = realTime;
    } else pressedAt[' '] = realTime;
    return;
  }
  const down = new Set();
  let stickTouch = null;
  for (const t of e.touches) {
    let onBtn = false;
    for (const b of touchBtns) if (Math.hypot(t.clientX - b.x, t.clientY - b.y) < b.r * 1.2) { down.add(b.key); onBtn = true; }
    if (!onBtn && t.clientX < cssW * 0.5) { if (stick.id === t.identifier || stickTouch === null) stickTouch = t; }
  }
  if (stickTouch) {
    if (stick.id !== stickTouch.identifier) { stick.id = stickTouch.identifier; stick.ox = stickTouch.clientX; stick.oy = stickTouch.clientY; }
    stick.x = stickTouch.clientX; stick.y = stickTouch.clientY; stick.active = true;
  } else { stick.id = null; stick.active = false; }
  for (const b of touchBtns) {
    const isDown = down.has(b.key);
    if (isDown && !keys[b.key]) pressedAt[b.key] = realTime;
    keys[b.key] = isDown;
  }
}
for (const ev of ['touchstart', 'touchmove', 'touchend', 'touchcancel']) canvas.addEventListener(ev, handleTouches, { passive: false });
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


const sfxWhistle = () => { tone(2800, 0.18, 'square', 0.06); tone(2800, 0.3, 'square', 0.06, null, 0.22); };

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



function fitText(c, s, x, y, maxW) {
  const m = c.measureText(s).width;
  if (m > maxW) { c.save(); c.translate(x, y); c.scale(maxW / m, maxW / m); c.fillText(s, 0, 0); c.restore(); } else c.fillText(s, x, y);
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
function spaced(c, s, x, y, sp) {
  const ws = [...s].map((ch) => c.measureText(ch).width);
  const total = ws.reduce((a, b) => a + b, 0) + sp * (s.length - 1);
  let cx = x - total / 2;
  const al = c.textAlign; c.textAlign = 'left';
  [...s].forEach((ch, i) => { c.fillText(ch, cx, y); cx += ws[i] + sp; });
  c.textAlign = al;
}


// ---------------------------------------------------------------- 3D world
let renderer = null, scene3 = null, camera = null, composer = null, bloomPass = null, useComposer = true;
let mirrorRoot = null;
const world = {};               // handles to animated scene things
const TEAM_YOU = { jersey: '#1f6feb', jerseyDark: '#1550b8', trim: '#ffd23f', shorts: '#1550b8', shoe: '#ffd23f', band: '#ffd23f', num: '23', numColor: '#ffd23f', word: 'HEAT' };
const TEAM_CPU = { jersey: '#e63946', jerseyDark: '#a8202d', trim: '#1b1b1b', shorts: '#b91d2c', shoe: '#f4f4f4', band: null, num: '7', numColor: '#ffffff', word: 'BOTS' };

function canvasTex(cv, rep) {
  const t = new THREE.CanvasTexture(cv);
  t.encoding = THREE.sRGBEncoding;
  t.anisotropy = renderer ? Math.min(8, renderer.capabilities.getMaxAnisotropy()) : 1;
  if (rep) { t.wrapS = t.wrapT = THREE.RepeatWrapping; }
  return t;
}
const std = (o) => { const m = new THREE.MeshStandardMaterial(o); if (o && o.color !== undefined) m.color.convertSRGBToLinear(); return m; };

function onResize3D() {
  if (!renderer) return;
  const pr = Math.min(window.devicePixelRatio || 1, lowPower ? 1 : 1.5);
  renderer.setPixelRatio(pr);
  renderer.setSize(cssW, cssH, false);
  camera.aspect = cssW / cssH;
  camera.fov = cssW / cssH < 1.2 ? 62 : 48;
  camera.updateProjectionMatrix();
  if (composer) { composer.setPixelRatio(pr); composer.setSize(cssW, cssH); }
}
let lowPower = false;

// court texture: 17m x 17m, x -8.5..8.5, z -3.6..13.4
const FX0 = -8.5, FZ0 = -3.6, FSIZE = 17;
function makeFloorTexture(id = 'arena') {
  const ST = COURT_STYLE[id];
  const N = 2048, S = N / FSIZE;
  const cv = mk(N, N), f = cv.getContext('2d');
  const P = (x, z) => [(x - FX0) * S, (z - FZ0) * S];
  if (id !== 'arena') paintCourtSurface(f, N, S, P, ST, id);
  else { f.fillStyle = '#c98d50'; f.fillRect(0, 0, N, N); }
  const WOODS = ['#d39a5c', '#c98d50', '#dca569', '#c4874c', '#d79f60', '#cf9557', '#d6a066'];
  const pw = 0.075 * S;
  for (let x = 0; x < (id === 'arena' ? N : 0); x += pw) {
    let y = -rand(0, 300);
    while (y < N) {
      const len = rand(1.2, 3.2) * S;
      f.fillStyle = shadeHex(WOODS[(Math.random() * WOODS.length) | 0], rand(0.93, 1.06));
      f.fillRect(x, y, pw, len);
      f.fillStyle = 'rgba(110,60,20,0.10)';
      for (let k = 0; k < 3; k++) f.fillRect(x + rand(1, pw - 2), y + rand(0, len * 0.2), 1, len * rand(0.5, 0.8));
      f.fillStyle = 'rgba(60,30,10,0.4)'; f.fillRect(x, y, pw, 1.5);
      y += len;
    }
    f.fillStyle = 'rgba(70,35,10,0.35)'; f.fillRect(x, 0, 1, N);
  }
  const fillPoly = (pts, col) => { f.fillStyle = col; f.beginPath(); pts.forEach((p, i) => { const q = P(p[0], p[1]); i ? f.lineTo(q[0], q[1]) : f.moveTo(q[0], q[1]); }); f.closePath(); f.fill(); };
  // apron outside the lines
  const apron = ST.apron;
  fillPoly([[FX0, FZ0], [FX0 + FSIZE, FZ0], [FX0 + FSIZE, BASE_Z], [FX0, BASE_Z]], apron);
  fillPoly([[FX0, BASE_Z], [-SIDE_X, BASE_Z], [-SIDE_X, FZ0 + FSIZE], [FX0, FZ0 + FSIZE]], apron);
  fillPoly([[SIDE_X, BASE_Z], [FX0 + FSIZE, BASE_Z], [FX0 + FSIZE, FZ0 + FSIZE], [SIDE_X, FZ0 + FSIZE]], apron);
  // paint
  const FT = BASE_Z + 5.8;
  fillPoly([[-2.45, BASE_Z], [2.45, BASE_Z], [2.45, FT], [-2.45, FT]], ST.paint);
  // half-court circle fill + logo
  const [cx, cy] = P(0, HALF_Z);
  f.fillStyle = ST.center; f.beginPath(); f.arc(cx, cy, 1.8 * S, 0, TAU); f.fill();
  f.fillStyle = ST.logo; f.beginPath(); f.arc(cx, cy, 0.6 * S, 0, TAU); f.fill();
  // lines
  f.strokeStyle = ST.line; f.lineWidth = 0.05 * S; f.lineCap = 'butt';
  const L = (a, b) => { const p = P(a[0], a[1]), q = P(b[0], b[1]); f.beginPath(); f.moveTo(p[0], p[1]); f.lineTo(q[0], q[1]); f.stroke(); };
  const arc = (x, z, r, a0, a1) => { const p = P(x, z); f.beginPath(); f.arc(p[0], p[1], r * S, a0, a1); f.stroke(); };
  L([-SIDE_X, BASE_Z], [SIDE_X, BASE_Z]);
  L([-SIDE_X, BASE_Z], [-SIDE_X, FZ0 + FSIZE]); L([SIDE_X, BASE_Z], [SIDE_X, FZ0 + FSIZE]);
  L([-SIDE_X, HALF_Z], [SIDE_X, HALF_Z]);
  arc(0, HALF_Z, 1.8, 0, TAU);
  L([-2.45, BASE_Z], [-2.45, FT]); L([2.45, BASE_Z], [2.45, FT]); L([-2.45, FT], [2.45, FT]);
  arc(0, FT, 1.8, 0, Math.PI);
  f.setLineDash([0.3 * S, 0.25 * S]); arc(0, FT, 1.8, Math.PI, TAU); f.setLineDash([]);
  arc(0, 0, 1.25, 0, Math.PI);
  L([-CORNER_X, BASE_Z], [-CORNER_X, CORNER_Z]); L([CORNER_X, BASE_Z], [CORNER_X, CORNER_Z]);
  const a0 = Math.atan2(CORNER_Z, CORNER_X);
  arc(0, 0, THREE_R, a0, Math.PI - a0);
  // hash marks on the lane
  for (const z of [1.75, 2.6, 3.45]) { L([-2.45, z], [-2.65, z]); L([2.45, z], [2.65, z]); }
  // lettering
  f.save(); const bp = P(0, (FZ0 + BASE_Z) / 2); f.translate(bp[0], bp[1]);
  f.font = `italic 900 ${0.85 * S}px ${FONT}`; f.textAlign = 'center'; f.textBaseline = 'middle';
  f.fillStyle = ST.word; f.fillText(ST.text, 0, 0); f.restore();
  for (const sx of [-1, 1]) {
    f.save(); const sp = P(sx * 8.0, 5); f.translate(sp[0], sp[1]); f.rotate(sx * Math.PI / 2);
    f.font = `italic 900 ${0.6 * S}px ${FONT}`; f.textAlign = 'center'; f.textBaseline = 'middle';
    f.fillStyle = ST.side; f.fillText('HOOP HEAT', 0, 0); f.restore();
  }
  f.save(); f.translate(cx, cy); f.font = `italic 900 ${0.75 * S}px ${FONT}`; f.textAlign = 'center'; f.textBaseline = 'middle';
  f.fillStyle = 'rgba(255,255,255,0.92)'; f.fillText('HH', 0, 0); f.restore();
  // varnish wear: subtle darker sheen in the paint and at the top of the key
  const wear = f.createRadialGradient(...P(0, 3), 0, ...P(0, 3), 5 * S);
  wear.addColorStop(0, 'rgba(255,240,210,0.08)'); wear.addColorStop(1, 'rgba(255,240,210,0)');
  f.fillStyle = wear; f.fillRect(0, 0, N, N);
  return cv;
}
function makeBallTexture() {
  const Wd = 1024, Hd = 512, cv = mk(Wd, Hd), c = cv.getContext('2d');
  const g = c.createLinearGradient(0, 0, 0, Hd);
  g.addColorStop(0, '#e2712a'); g.addColorStop(0.5, '#f07f2d'); g.addColorStop(1, '#d9661f');
  c.fillStyle = g; c.fillRect(0, 0, Wd, Hd);
  // pebbles
  for (let i = 0; i < 26000; i++) { c.fillStyle = Math.random() < 0.5 ? 'rgba(120,40,0,0.18)' : 'rgba(255,190,140,0.12)'; c.fillRect(Math.random() * Wd, Math.random() * Hd, 2, 2); }
  c.strokeStyle = '#1e0d04'; c.lineWidth = 7; c.lineCap = 'round';
  const seam = (fn) => {
    let prev = null;
    for (let i = 0; i <= 400; i++) {
      const p = fn((i / 400) * TAU);
      const lon = Math.atan2(p[0], p[2]), lat = Math.asin(clamp(p[1], -1, 1));
      const u = ((lon / TAU) + 0.5) * Wd, v = (0.5 - lat / Math.PI) * Hd;
      if (prev && Math.abs(u - prev[0]) < Wd / 2) { c.beginPath(); c.moveTo(prev[0], prev[1]); c.lineTo(u, v); c.stroke(); }
      prev = [u, v];
    }
  };
  const rr = 0.68, rad = Math.sqrt(1 - rr * rr);
  seam((a) => [Math.cos(a), 0, Math.sin(a)]);
  seam((a) => [0, Math.cos(a), Math.sin(a)]);
  seam((a) => [rr, rad * Math.cos(a), rad * Math.sin(a)]);
  seam((a) => [-rr, rad * Math.cos(a), rad * Math.sin(a)]);
  return cv;
}

function makeTextCanvas(w, h, draw) { const cv = mk(w, h); draw(cv.getContext('2d'), w, h); return cv; }


// ---------------------------------------------------------------- maps
const MAPS = [
  { id: 'arena', name: 'ARENA' },
  { id: 'street', name: 'STREET COURT' },
  { id: 'rooftop', name: 'ROOFTOP' },
  { id: 'beach', name: 'BEACH' },
];
let mapIdx = 0, curEnv = null;
const ENVS = {};
const COURT_STYLE = {
  arena: { apron: 'rgba(16,36,104,0.96)', paint: 'rgba(31,90,200,0.85)', center: 'rgba(255,210,63,0.28)', logo: 'rgba(31,90,200,0.8)', line: 'rgba(255,255,255,0.95)', word: 'rgba(255,210,63,0.9)', side: 'rgba(255,255,255,0.75)', text: 'MARSHELLIS' },
  street: { apron: 'rgba(52,52,56,0.0)', paint: 'rgba(150,52,40,0.9)', center: 'rgba(240,200,60,0.35)', logo: 'rgba(150,52,40,0.9)', line: 'rgba(245,245,235,0.82)', word: 'rgba(255,90,140,0.85)', side: 'rgba(120,230,255,0.7)', text: 'HOOP HEAT', court: '#2f6b55' },
  rooftop: { apron: 'rgba(22,22,34,0.0)', paint: 'rgba(20,170,170,0.88)', center: 'rgba(255,60,200,0.35)', logo: 'rgba(255,60,200,0.85)', line: 'rgba(255,255,255,0.95)', word: 'rgba(255,80,210,0.95)', side: 'rgba(80,240,255,0.85)', text: 'SKYLINE', court: '#3a2a70' },
  beach: { apron: 'rgba(0,0,0,0)', paint: 'rgba(235,118,60,0.92)', center: 'rgba(255,255,255,0.3)', logo: 'rgba(235,118,60,0.9)', line: 'rgba(255,255,255,0.95)', word: 'rgba(255,255,255,0.9)', side: 'rgba(255,255,255,0.8)', text: 'SUNSET BEACH', court: '#3b8fd0' },
};
function surfaceNoise(f, N, base, amt, n = 60000, sz = 3) {
  f.fillStyle = base; f.fillRect(0, 0, N, N);
  for (let i = 0; i < n; i++) { const v = Math.random(); f.fillStyle = v < 0.5 ? `rgba(0,0,0,${amt * Math.random()})` : `rgba(255,255,255,${amt * 0.7 * Math.random()})`; f.fillRect(Math.random() * N, Math.random() * N, sz, sz); }
}
// court surface outside the wooden arena: the court area is painted, the apron is the ground material
function paintCourtSurface(f, N, S, P, style, id) {
  if (id === 'street') {
    surfaceNoise(f, N, '#3c3c40', 0.22);
    f.strokeStyle = 'rgba(15,15,15,0.55)'; f.lineWidth = 2;
    for (let i = 0; i < 26; i++) { let x = Math.random() * N, y = Math.random() * N; f.beginPath(); f.moveTo(x, y); for (let k = 0; k < 8; k++) { x += rand(-40, 40); y += rand(-40, 40); f.lineTo(x, y); } f.stroke(); }
  } else if (id === 'rooftop') {
    surfaceNoise(f, N, '#1c1c28', 0.15);
    f.strokeStyle = 'rgba(0,0,0,0.5)'; f.lineWidth = 2;
    for (let x = 0; x < N; x += 0.6 * S) { f.beginPath(); f.moveTo(x, 0); f.lineTo(x, N); f.stroke(); }
    for (let y = 0; y < N; y += 0.6 * S) { f.beginPath(); f.moveTo(0, y); f.lineTo(N, y); f.stroke(); }
  } else if (id === 'beach') {
    surfaceNoise(f, N, '#e3c58f', 0.18, 90000, 2);
  }
  // the painted court itself
  const [x0, y0] = P(-SIDE_X, BASE_Z), [x1, y1] = P(SIDE_X, FZ0 + FSIZE);
  f.fillStyle = style.court; f.fillRect(x0, y0, x1 - x0, y1 - y0);
  f.globalAlpha = 0.5; surfaceSpeckle(f, x0, y0, x1 - x0, y1 - y0, id === 'street' ? 0.3 : 0.12); f.globalAlpha = 1;
}
function surfaceSpeckle(f, x, y, w, h, amt) {
  for (let i = 0; i < 30000; i++) { f.fillStyle = Math.random() < 0.5 ? `rgba(0,0,0,${amt * Math.random()})` : `rgba(255,255,255,${amt * 0.6 * Math.random()})`; f.fillRect(x + Math.random() * w, y + Math.random() * h, 2, 2); }
}

function canvasSky(top, mid, bottom, stars = 0, sun = null) {
  const cv = mk(512, 512), c = cv.getContext('2d');
  const g = c.createLinearGradient(0, 0, 0, 512);
  g.addColorStop(0, top); g.addColorStop(0.55, mid); g.addColorStop(1, bottom);
  c.fillStyle = g; c.fillRect(0, 0, 512, 512);
  for (let i = 0; i < stars; i++) { c.fillStyle = `rgba(255,255,255,${rand(0.3, 1)})`; c.fillRect(Math.random() * 512, Math.random() * 300, rand(1, 2.2), rand(1, 2.2)); }
  if (sun) { const s = c.createRadialGradient(sun[0], sun[1], 0, sun[0], sun[1], sun[2]); s.addColorStop(0, sun[3]); s.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = s; c.fillRect(0, 0, 512, 512); }
  return canvasTex(cv);
}
function windowsTex(lit = 0.45, warm = true) {
  const cv = mk(128, 256), c = cv.getContext('2d');
  c.fillStyle = '#000'; c.fillRect(0, 0, 128, 256);
  for (let y = 6; y < 256; y += 12) for (let x = 6; x < 128; x += 12) {
    if (Math.random() < lit) { c.fillStyle = warm ? (Math.random() < 0.7 ? '#ffd890' : '#9fd8ff') : (Math.random() < 0.5 ? '#ff6bd6' : '#7ff6ff'); c.fillRect(x, y, 6, 7); }
  }
  const t = canvasTex(cv, true); return t;
}
function skyline(G, opts) {
  const { count, rMin, rMax, hMin, hMax, yBase, lit, warm, color, around } = opts;
  const geo = new THREE.BoxGeometry(1, 1, 1); geo.translate(0, 0.5, 0);
  const texes = [windowsTex(lit, warm), windowsTex(lit * 0.8, warm), windowsTex(lit * 1.2, warm)];
  const mats = texes.map((t) => new THREE.MeshStandardMaterial({ color, roughness: 0.9, emissive: 0xffffff, emissiveMap: t, emissiveIntensity: 0.9, fog: true }));
  for (let i = 0; i < count; i++) {
    const a = around ? rand(-Math.PI, Math.PI) : rand(Math.PI * 0.62, Math.PI * 1.38);
    const r = rand(rMin, rMax), w = rand(4, 10), d = rand(4, 10), h = rand(hMin, hMax);
    const m = new THREE.Mesh(geo, mats[i % 3]);
    m.position.set(Math.sin(a) * r, yBase, 5 + Math.cos(a) * r); m.scale.set(w, h, d); m.rotation.y = rand(TAU);
    const t = m.material.emissiveMap; // per-building window scale
    m.material = m.material.clone(); m.material.emissiveMap = t.clone(); m.material.emissiveMap.needsUpdate = true; m.material.emissiveMap.repeat.set(Math.max(1, w / 4), Math.max(1, h / 8));
    G.add(m);
  }
}
function fence(G, x0, x1, z0, z1, h) {
  const cv = mk(64, 64), c = cv.getContext('2d');
  c.strokeStyle = 'rgba(200,205,210,1)'; c.lineWidth = 3;
  c.beginPath(); c.moveTo(0, 0); c.lineTo(64, 64); c.moveTo(64, 0); c.lineTo(0, 64); c.stroke();
  const tex = new THREE.CanvasTexture(cv); tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  const mat = new THREE.MeshStandardMaterial({ map: tex, transparent: true, alphaTest: 0.3, side: THREE.DoubleSide, metalness: 0.6, roughness: 0.4 });
  const post = new THREE.MeshStandardMaterial({ color: 0x8a8f99, metalness: 0.7, roughness: 0.35 });
  const side = (ax, az, bx, bz) => {
    const L = Math.hypot(bx - ax, bz - az), m = new THREE.Mesh(new THREE.PlaneGeometry(L, h), mat.clone());
    m.material.map = tex.clone(); m.material.map.needsUpdate = true; m.material.map.repeat.set(L / 0.12, h / 0.12);
    m.position.set((ax + bx) / 2, h / 2, (az + bz) / 2); m.rotation.y = Math.atan2(bx - ax, bz - az) - Math.PI / 2; G.add(m);
    for (let k = 0; k <= Math.ceil(L / 3); k++) { const u = k / Math.ceil(L / 3); const p = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, h + 0.1, 8), post); p.position.set(lerp(ax, bx, u), h / 2, lerp(az, bz, u)); p.castShadow = true; G.add(p); }
    const rail = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, L, 6), post); rail.position.set((ax + bx) / 2, h, (az + bz) / 2); rail.rotation.z = Math.PI / 2; rail.rotation.y = Math.atan2(bx - ax, bz - az) - Math.PI / 2; G.add(rail);
  };
  side(x0, z0, x1, z0); side(x0, z0, x0, z1); side(x1, z0, x1, z1);
}
function standingCrowd(G, spots, colors) {
  const n = spots.length;
  const bodyGeo = new THREE.BoxGeometry(0.42, 0.75, 0.26); bodyGeo.translate(0, 0.95, 0);
  const legGeo = new THREE.BoxGeometry(0.32, 0.6, 0.2); legGeo.translate(0, 0.3, 0);
  const headGeo = new THREE.SphereGeometry(0.12, 10, 8); headGeo.translate(0, 1.48, 0);
  const body = new THREE.InstancedMesh(bodyGeo, std({ roughness: 0.85 }), n), legs = new THREE.InstancedMesh(legGeo, std({ roughness: 0.85 }), n), head = new THREE.InstancedMesh(headGeo, std({ roughness: 0.7 }), n);
  const SK = [0xf1c6a0, 0xd9a37c, 0xb97a52, 0x8d5a3b, 0x5e3a26], m4 = new THREE.Matrix4(), col = new THREE.Color();
  spots.forEach((s, i) => {
    m4.makeRotationY(s[3]); m4.setPosition(s[0], s[1], s[2]);
    body.setMatrixAt(i, m4); legs.setMatrixAt(i, m4); head.setMatrixAt(i, m4);
    col.setHex(colors[(Math.random() * colors.length) | 0]); body.setColorAt(i, col.convertSRGBToLinear());
    col.setHex([0x2b3a55, 0x222222, 0x5a4632, 0x7a8aa0][i % 4]); legs.setColorAt(i, col.convertSRGBToLinear());
    col.setHex(SK[(Math.random() * SK.length) | 0]); head.setColorAt(i, col.convertSRGBToLinear());
  });
  for (const m of [body, legs, head]) { m.castShadow = true; m.instanceMatrix.setUsage(THREE.DynamicDrawUsage); G.add(m); }
  return { body, head, legs, base: spots.map((s) => s[1]), ph: spots.map(() => rand(TAU)), hype: spots.map(() => rand(0.4, 1.3)), n };
}
function crowdRing(count, x0, x1, z0, z1, y = 0) {
  const out = [];
  for (let i = 0; i < count; i++) {
    const r = Math.random();
    if (r < 0.45) { const x = rand(x0, x1), z = z0 - rand(0.3, 1.6); out.push([x, y, z, 0]); }
    else { const sx = r < 0.72 ? -1 : 1; const z = rand(z0, z1); out.push([sx > 0 ? x1 + rand(0.3, 1.6) : x0 - rand(0.3, 1.6), y, z, sx > 0 ? -Math.PI / 2 : Math.PI / 2]); }
  }
  return out;
}
function outdoorPole(G, color = 0x30343c) {
  const m = std({ color, metalness: 0.7, roughness: 0.35 });
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.13, 3.75, 16), m); pole.position.set(0, 1.87, -2.75); pole.castShadow = true; G.add(pole);
  const arm = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.12, 2.4), m); arm.position.set(0, 3.68, -1.6); arm.castShadow = true; G.add(arm);
  const brace = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.08, 1.9), m); brace.position.set(0, 3.1, -1.75); brace.rotation.x = -0.45; G.add(brace);
  const pad = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 1.6, 16), std({ color: 0x1f5ad8, roughness: 0.8 })); pad.position.set(0, 0.8, -2.75); G.add(pad);
}
function palm(G, x, z, s = 1) {
  const trunkMat = std({ color: 0x8a6a45, roughness: 0.95 }), leafCv = mk(64, 256), c = leafCv.getContext('2d');
  c.fillStyle = '#2f8a3a'; c.beginPath(); c.moveTo(32, 0); for (let y = 0; y <= 256; y += 16) { const w = Math.sin((y / 256) * Math.PI) * 30; c.lineTo(32 + w, y); c.lineTo(32 + w * 0.6, y + 8); } c.lineTo(32, 256);
  for (let y = 256; y >= 0; y -= 16) { const w = Math.sin((y / 256) * Math.PI) * 30; c.lineTo(32 - w * 0.6, y + 8); c.lineTo(32 - w, y); } c.fill();
  c.strokeStyle = '#1d5a25'; c.lineWidth = 3; c.beginPath(); c.moveTo(32, 0); c.lineTo(32, 256); c.stroke();
  const leafMat = new THREE.MeshStandardMaterial({ map: canvasTex(leafCv), transparent: true, alphaTest: 0.4, side: THREE.DoubleSide, roughness: 0.8 });
  const lean = rand(-0.25, 0.25), dir = rand(TAU);
  let px = x, py = 0, pz = z;
  for (let i = 0; i < 9; i++) {
    const seg = new THREE.Mesh(new THREE.CylinderGeometry(0.16 * s - i * 0.008, 0.19 * s - i * 0.008, 0.85 * s, 10), trunkMat);
    const bend = lean * i * 0.12;
    seg.position.set(px, py + 0.42 * s, pz); seg.rotation.set(Math.cos(dir) * bend, 0, Math.sin(dir) * bend); seg.castShadow = true; G.add(seg);
    px += Math.sin(dir) * bend * 0.8 * s; pz += Math.cos(dir) * bend * 0.8 * s; py += 0.8 * s;
  }
  for (let k = 0; k < 8; k++) {
    const leaf = new THREE.Mesh(new THREE.PlaneGeometry(0.9 * s, 3.2 * s), leafMat);
    leaf.geometry.translate(0, -1.6 * s, 0);
    const a = (k / 8) * TAU;
    leaf.position.set(px, py, pz); leaf.rotation.order = 'YXZ'; leaf.rotation.set(-1.0 - rand(0, 0.4), a, 0); leaf.castShadow = true;
    G.add(leaf);
  }
}
function neonSign(G, text, x, y, z, ry, color, w = 8) {
  const cv = mk(1024, 192), c = cv.getContext('2d');
  c.font = `italic 900 140px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle';
  c.shadowColor = color; c.shadowBlur = 30; c.fillStyle = color; c.fillText(text, 512, 100); c.shadowBlur = 10; c.fillStyle = '#ffffff'; c.globalAlpha = 0.65; c.fillText(text, 512, 100);
  const m = new THREE.MeshBasicMaterial({ map: canvasTex(cv), transparent: true, toneMapped: false, depthWrite: false }); m.color.setScalar(1.6);
  const p = new THREE.Mesh(new THREE.PlaneGeometry(w, w * 0.1875), m); p.position.set(x, y, z); p.rotation.y = ry; G.add(p);
  return p;
}

// each environment builds into its own group the first time it is picked
function buildEnv(id) {
  if (ENVS[id]) return ENVS[id];
  const G = new THREE.Group(); G.visible = false; scene3.add(G);
  const E = { id, group: G, crowd: null, update: null };
  if (id === 'arena') { buildArenaEnv(G, E); E.bg = new THREE.Color(0x05040a); E.fog = [0x07050f, 26, 62]; E.outer = 0x120c22; E.exposure = 0.92; E.floor = { roughness: 0.34, clearcoat: 0.7, opacity: 0.86 }; }
  else if (id === 'street') {
    E.bg = canvasSky('#2a1d4e', '#c6507a', '#ffb060', 0, [256, 470, 200, 'rgba(255,220,140,0.9)']); E.fog = [0x6a3c58, 28, 95]; E.outer = 0x3a3a3e; E.exposure = 1.0;
    E.floor = { roughness: 0.85, clearcoat: 0, opacity: 0.97 };
    G.add(new THREE.HemisphereLight(0xffb38a, 0x3a2a40, 0.6));
    const sun = new THREE.DirectionalLight(0xffa868, 1.7); sun.position.set(-14, 11, -18); sun.target.position.set(0, 0, 4);
    sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); Object.assign(sun.shadow.camera, { left: -14, right: 14, top: 14, bottom: -14, near: 1, far: 60 }); sun.shadow.bias = -0.0005;
    G.add(sun, sun.target);
    const fill = new THREE.DirectionalLight(0x8a7cff, 0.35); fill.position.set(10, 8, 15); G.add(fill);
    skyline(G, { count: 46, rMin: 34, rMax: 60, hMin: 10, hMax: 38, yBase: 0, lit: 0.35, warm: true, color: 0x2a2035 });
    fence(G, -10, 10, -5.2, 16, 3.6);
    // graffiti wall behind the hoop
    const wcv = mk(1024, 256), w = wcv.getContext('2d');
    w.fillStyle = '#7a3b2c'; w.fillRect(0, 0, 1024, 256);
    for (let y = 0; y < 256; y += 16) for (let x = (y / 16) % 2 ? 0 : 16; x < 1024; x += 32) { w.fillStyle = shadeHex('#8a4532', rand(0.8, 1.1)); w.fillRect(x + 1, y + 1, 30, 14); }
    w.font = `italic 900 150px ${FONT}`; w.textAlign = 'center'; w.textBaseline = 'middle'; w.lineWidth = 16; w.strokeStyle = '#111'; w.strokeText('HOOP HEAT', 512, 132);
    const gg = w.createLinearGradient(0, 60, 0, 200); gg.addColorStop(0, '#ffe14a'); gg.addColorStop(0.5, '#ff4fa0'); gg.addColorStop(1, '#4fd6ff'); w.fillStyle = gg; w.fillText('HOOP HEAT', 512, 132);
    w.font = `900 40px ${FONT}`; w.fillStyle = '#7dffb0'; w.fillText('★ MARSHALL ★', 170, 40); w.fillStyle = '#ffffff'; w.fillText('#23', 900, 220);
    const wall = new THREE.Mesh(new THREE.PlaneGeometry(26, 6.5), std({ map: canvasTex(wcv), roughness: 0.9 })); wall.position.set(0, 3.25, -7.5); wall.receiveShadow = true; G.add(wall);
    // street lamps
    for (const sx of [-1, 1]) {
      const pm = std({ color: 0x25272c, metalness: 0.6, roughness: 0.4 });
      const pl = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.1, 7, 8), pm); pl.position.set(sx * 11.5, 3.5, 2); G.add(pl);
      const head = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.18, 0.4), new THREE.MeshBasicMaterial({ color: 0xffd9a0, toneMapped: false })); head.material.color.multiplyScalar(2.2); head.position.set(sx * 11.0, 7, 2); G.add(head);
      const pt = new THREE.PointLight(0xffc27a, 0.8, 18, 2); pt.position.set(sx * 10.8, 6.6, 2); G.add(pt);
    }
    // benches
    for (const z of [3, 9]) for (const sx of [-1, 1]) { const b = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.45, 2.2), std({ color: 0x6b4a2b, roughness: 0.9 })); b.position.set(sx * 9.3, 0.22, z); b.castShadow = true; G.add(b); }
    E.crowd = standingCrowd(G, crowdRing(46, -10, 10, -5.5, 15, 0).map((s) => [s[0] < -9.9 ? s[0] - 0.6 : s[0] > 9.9 ? s[0] + 0.6 : s[0], 0, s[2] < -5.4 ? s[2] - 0.3 : s[2], s[3]]), [0xff4f8a, 0x2ec4b6, 0xffd23f, 0xffffff, 0x222222, 0x9b5de5, 0xff8c42]);
    outdoorPole(G);
  } else if (id === 'rooftop') {
    E.bg = canvasSky('#020210', '#0b0f3a', '#3a1450', 260); E.fog = [0x120a2a, 30, 110]; E.outer = 0x15151f; E.exposure = 1.05;
    E.floor = { roughness: 0.25, clearcoat: 0.9, opacity: 0.8 };
    G.add(new THREE.HemisphereLight(0x5060ff, 0x101018, 0.35));
    const flood = new THREE.SpotLight(0xdfe8ff, 2.2, 60, 0.7, 0.5, 1.2); flood.position.set(-9, 13, 12); flood.target.position.set(0, 0, 3);
    flood.castShadow = true; flood.shadow.mapSize.set(2048, 2048); flood.shadow.camera.near = 5; flood.shadow.camera.far = 40; flood.shadow.bias = -0.0004; G.add(flood, flood.target);
    const flood2 = new THREE.SpotLight(0xdfe8ff, 1.4, 60, 0.7, 0.5, 1.2); flood2.position.set(9, 13, -3); flood2.target.position.set(0, 0, 4); G.add(flood2, flood2.target);
    const pink = new THREE.PointLight(0xff3cc8, 1.4, 22, 2); pink.position.set(-6, 4, -5); G.add(pink);
    const cyan = new THREE.PointLight(0x3cf0ff, 1.2, 22, 2); cyan.position.set(7, 4, 10); G.add(cyan);
    // city far below and towers around
    skyline(G, { count: 70, rMin: 25, rMax: 80, hMin: 6, hMax: 30, yBase: -34, lit: 0.55, warm: true, color: 0x151526, around: true });
    skyline(G, { count: 14, rMin: 45, rMax: 80, hMin: 40, hMax: 70, yBase: -34, lit: 0.6, warm: false, color: 0x1a1a30, around: true });
    // roof slab edge + glass railing
    const slab = new THREE.Mesh(new THREE.BoxGeometry(24, 1, 26), std({ color: 0x1a1a22, roughness: 0.9 })); slab.position.set(0, -0.51, 5.5); G.add(slab);
    const glassM = new THREE.MeshPhysicalMaterial({ color: 0x9fdcff, transparent: true, opacity: 0.18, roughness: 0.05, depthWrite: false });
    const railM = std({ color: 0xb0b6c2, metalness: 0.8, roughness: 0.3 });
    for (const [w, d, x, z] of [[24, 0.05, 0, -7.5], [0.05, 26, -12, 5.5], [0.05, 26, 12, 5.5]]) {
      const g = new THREE.Mesh(new THREE.BoxGeometry(w, 1.1, d), glassM); g.position.set(x, 0.55, z); G.add(g);
      const r = new THREE.Mesh(new THREE.BoxGeometry(w + 0.05, 0.06, d + 0.05), railM); r.position.set(x, 1.12, z); G.add(r);
    }
    // string lights along the railing
    const bulbs = [];
    for (let i = 0; i <= 40; i++) { const u = i / 40; bulbs.push([lerp(-12, 12, u), 1.6 + Math.sin(u * Math.PI * 6) * 0.15, -7.4]); }
    for (let i = 0; i <= 40; i++) { const u = i / 40; bulbs.push([-11.9, 1.6 + Math.sin(u * Math.PI * 6) * 0.15, lerp(-7.5, 18.5, u)]); bulbs.push([11.9, 1.6 + Math.sin(u * Math.PI * 6) * 0.15, lerp(-7.5, 18.5, u)]); }
    const bulbM = new THREE.MeshBasicMaterial({ color: 0xffd38a, toneMapped: false }); bulbM.color.multiplyScalar(2.4);
    const bulbI = new THREE.InstancedMesh(new THREE.SphereGeometry(0.05, 6, 5), bulbM, bulbs.length); const m4 = new THREE.Matrix4();
    bulbs.forEach((b, i) => { m4.makeTranslation(b[0], b[1], b[2]); bulbI.setMatrixAt(i, m4); }); G.add(bulbI);
    E.neon = [neonSign(G, 'HOOP HEAT', 0, 5.6, -7.3, 0, '#ff3cc8', 9), neonSign(G, 'SKYLINE', -11.8, 3.2, 4, Math.PI / 2, '#3cf0ff', 7)];
    // water tower + AC units
    const wt = new THREE.Mesh(new THREE.CylinderGeometry(1.2, 1.2, 2.6, 16), std({ color: 0x6b4a33, roughness: 0.9 })); wt.position.set(10.3, 5.0, -8.2); G.add(wt);
    const wc = new THREE.Mesh(new THREE.ConeGeometry(1.35, 1.0, 16), std({ color: 0x3a3a40 })); wc.position.set(10.3, 7.1, -8.2); G.add(wc);
    for (const [lx, lz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) { const l = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 4, 6), railM); l.position.set(10.3 + lx, 1.8, -8.2 + lz); G.add(l); }
    for (const [x, z] of [[-10, -6], [-10, 13], [10.5, 14]]) { const ac = new THREE.Mesh(new THREE.BoxGeometry(1.4, 1, 1.4), std({ color: 0x9aa0aa, metalness: 0.4, roughness: 0.5 })); ac.position.set(x, 0.5, z); ac.castShadow = true; G.add(ac); }
    // floodlight poles
    for (const [x, z] of [[-9, 12], [9, -3]]) {
      const pl = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.12, 13, 8), railM); pl.position.set(x * 1.12, 6.5, z); G.add(pl);
      const lamp = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.5, 0.3), new THREE.MeshBasicMaterial({ color: 0xffffff, toneMapped: false })); lamp.material.color.multiplyScalar(3); lamp.position.set(x, 13, z); lamp.lookAt(0, 0, 4); G.add(lamp);
    }
    E.crowd = standingCrowd(G, crowdRing(36, -10.5, 10.5, -6.5, 15, 0), [0xff3cc8, 0x3cf0ff, 0xffffff, 0x222222, 0x9b5de5, 0xffd23f]);
    outdoorPole(G, 0x1c1c22);
    E.update = (t) => { E.neon[0].material.opacity = 0.85 + Math.sin(t * 13) * 0.04 + (Math.random() < 0.01 ? -0.5 : 0); };
  } else if (id === 'beach') {
    E.bg = canvasSky('#2f86d8', '#7cc4f0', '#dff3ff', 0, [380, 90, 120, 'rgba(255,255,230,0.95)']); E.fog = [0xcfe9ff, 40, 150]; E.outer = 0xe3c58f; E.exposure = 0.82;
    E.floor = { roughness: 0.7, clearcoat: 0.1, opacity: 0.95 };
    G.add(new THREE.HemisphereLight(0xcfe8ff, 0xe8d3a0, 0.75));
    const sun = new THREE.DirectionalLight(0xfff2dc, 2.0); sun.position.set(12, 22, 10); sun.target.position.set(0, 0, 4);
    sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); Object.assign(sun.shadow.camera, { left: -16, right: 16, top: 16, bottom: -16, near: 1, far: 70 }); sun.shadow.bias = -0.0005;
    G.add(sun, sun.target);
    // ocean
    const ocv = mk(256, 256), o = ocv.getContext('2d');
    o.fillStyle = '#1f78b8'; o.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 260; i++) { o.strokeStyle = `rgba(255,255,255,${rand(0.05, 0.35)})`; o.lineWidth = rand(1, 2.5); const y = Math.random() * 256, x = Math.random() * 256; o.beginPath(); o.moveTo(x, y); o.quadraticCurveTo(x + 10, y - 3, x + rand(14, 30), y); o.stroke(); }
    const otex = canvasTex(ocv, true); otex.repeat.set(30, 8);
    const ocean = new THREE.Mesh(new THREE.PlaneGeometry(400, 100), std({ map: otex, roughness: 0.15, metalness: 0.2 })); ocean.rotation.x = -Math.PI / 2; ocean.position.set(0, -0.25, -62); G.add(ocean);
    const foam = new THREE.Mesh(new THREE.PlaneGeometry(400, 1.2), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.7 })); foam.rotation.x = -Math.PI / 2; foam.position.set(0, -0.05, -12.5); G.add(foam);
    E.ocean = otex; E.foam = foam;
    for (const [x, z, s] of [[-12, -4, 1.1], [12.5, -3, 1], [-13, 6, 0.9], [13, 9, 1.2], [-12, 15, 1], [14, 17, 0.9], [-4, -11, 1.15], [6, -10, 1]]) palm(G, x, z, s);
    // umbrellas, lifeguard tower
    const cols = [0xff4f6d, 0xffd23f, 0x2ec4b6, 0x7b6cff];
    for (const [x, z] of [[-10, 2], [10, 5], [-9.5, 11], [10.5, 13]]) {
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 2.4, 6), std({ color: 0xffffff })); pole.position.set(x, 1.2, z); G.add(pole);
      const top = new THREE.Mesh(new THREE.ConeGeometry(1.3, 0.5, 12), std({ color: cols[(Math.random() * 4) | 0], roughness: 0.8, side: THREE.DoubleSide })); top.position.set(x, 2.45, z); top.castShadow = true; G.add(top);
    }
    const tw = std({ color: 0xffffff, roughness: 0.7 }), red = std({ color: 0xe03a3a, roughness: 0.7 });
    for (const [lx, lz] of [[-0.8, -0.8], [0.8, -0.8], [-0.8, 0.8], [0.8, 0.8]]) { const l = new THREE.Mesh(new THREE.BoxGeometry(0.12, 2.6, 0.12), tw); l.position.set(-8 + lx, 1.3, -9 + lz); G.add(l); }
    const cab = new THREE.Mesh(new THREE.BoxGeometry(2, 1.4, 2), red); cab.position.set(-8, 3.3, -9); cab.castShadow = true; G.add(cab);
    const roof = new THREE.Mesh(new THREE.ConeGeometry(1.7, 0.8, 4), tw); roof.position.set(-8, 4.4, -9); roof.rotation.y = Math.PI / 4; G.add(roof);
    E.crowd = standingCrowd(G, crowdRing(50, -10, 10, -5, 16, 0).map((s) => [s[0], 0, s[2], s[3]]), [0xff4f6d, 0xffd23f, 0x2ec4b6, 0xffffff, 0xff8c42, 0x7b6cff, 0x3bd16f]);
    outdoorPole(G, 0xe8e8e8);
    E.update = (t, dt) => { E.ocean.offset.x = (E.ocean.offset.x + dt * 0.01) % 1; E.ocean.offset.y = (E.ocean.offset.y + dt * 0.004) % 1; E.foam.position.z = -12.5 + Math.sin(t * 0.6) * 0.5; E.foam.material.opacity = 0.5 + Math.sin(t * 0.6) * 0.2; };
  }
  E.floorTex = canvasTex(makeFloorTexture(id));
  ENVS[id] = E;
  return E;
}
function setMap(idx) {
  mapIdx = idx;
  const E = buildEnv(MAPS[idx].id);
  for (const k in ENVS) ENVS[k].group.visible = ENVS[k] === E;
  curEnv = E;
  world.floorMat.map = E.floorTex; world.floorMat.roughness = E.floor.roughness; world.floorMat.clearcoat = E.floor.clearcoat; world.floorMat.opacity = E.floor.opacity; world.floorMat.needsUpdate = true;
  world.outerMat.color.setHex(E.outer);
  if (E.id === 'beach' && !world.sandTex) { const cv = mk(256, 256); surfaceNoise(cv.getContext('2d'), 256, '#e3c58f', 0.2, 6000, 2); world.sandTex = canvasTex(cv, true); world.sandTex.repeat.set(20, 20); }
  world.outerMat.map = E.id === 'beach' ? world.sandTex : null; world.outerMat.needsUpdate = true;
  scene3.background = E.bg; scene3.fog = new THREE.Fog(E.fog[0], E.fog[1], E.fog[2]);
  renderer.toneMappingExposure = E.exposure;
  world.net.material.color.setHex(E.id === 'street' ? 0xb8bcc4 : 0xffffff);
}

function buildArenaEnv(G, E) {
  const metal = std({ color: 0x9aa0ad, roughness: 0.35, metalness: 0.8 });
  // --- lights
  G.add(new THREE.HemisphereLight(0x8a90ff, 0x2a1a10, 0.22));
  const key = new THREE.SpotLight(0xfff1dc, 2.3, 60, 0.62, 0.55, 1.2);
  key.position.set(0, 17, 6); key.target.position.set(0, 0, 3.5);
  key.castShadow = true; key.shadow.mapSize.set(2048, 2048); key.shadow.camera.near = 6; key.shadow.camera.far = 30; key.shadow.bias = -0.0004;
  G.add(key, key.target);
  for (const sx of [-1, 1]) {
    const s = new THREE.SpotLight(0xffd9b0, 1.1, 50, 0.7, 0.6, 1.4);
    s.position.set(sx * 11, 13, 3); s.target.position.set(sx * 1.5, 0, 3); G.add(s, s.target);
  }
  const rimLight = new THREE.PointLight(0xffb070, 0.6, 8, 2); rimLight.position.set(0, 4.6, 1.2); G.add(rimLight);
  const crowdLight = new THREE.PointLight(0x6b5cff, 0.45, 45, 1.5); crowdLight.position.set(0, 9, 14); G.add(crowdLight);

  // --- stands and crowd
  const standMat = std({ color: 0x241a3e, roughness: 0.85 });
  const rows = [];
  const ROWS = 15;
  for (let r = 0; r < ROWS; r++) {
    const y = 0.35 + r * 0.42, d = r * 0.82;
    // baseline stand
    const bl = new THREE.Mesh(new THREE.BoxGeometry(36, 0.42, 0.82), standMat); bl.position.set(0, y - 0.21, -5.4 - d); G.add(bl);
    rows.push({ side: 'base', y, z: -5.4 - d, x0: -17, x1: 17 });
    for (const sx of [-1, 1]) {
      const sm = new THREE.Mesh(new THREE.BoxGeometry(0.82, 0.42, 24), standMat); sm.position.set(sx * (10.2 + d), y - 0.21, 6.5); G.add(sm);
      rows.push({ side: sx < 0 ? 'left' : 'right', y, x: sx * (10.2 + d), z0: -4.8, z1: 17.5 });
    }
  }
  // back walls
  const wallMat = std({ color: 0x0d0918, roughness: 1 });
  const bw = new THREE.Mesh(new THREE.BoxGeometry(60, 20, 1), wallMat); bw.position.set(0, 9, -5.4 - ROWS * 0.82 - 0.6); G.add(bw);
  for (const sx of [-1, 1]) { const w = new THREE.Mesh(new THREE.BoxGeometry(1, 20, 60), wallMat); w.position.set(sx * (10.2 + ROWS * 0.82 + 0.6), 9, 6); G.add(w); }
  const SHIRTS = [0x1f6feb, 0x1f6feb, 0xffd23f, 0xffd23f, 0xe63946, 0xf1f1f1, 0x2b2b2b, 0x2ec4b6, 0x9b5de5, 0xff8c42, 0x1550b8, 0xffffff];
  const SKINS = [0xf1c6a0, 0xd9a37c, 0xb97a52, 0x8d5a3b, 0x5e3a26, 0xe8b896];
  const people = [];
  for (const row of rows) {
    if (row.side === 'base') for (let x = row.x0; x < row.x1; x += rand(0.5, 0.62)) { if (Math.abs(((x + 40) % 8) - 4) < 0.35 || Math.random() < 0.05) continue; people.push([x, row.y, row.z, 0]); }
    else for (let z = row.z0; z < row.z1; z += rand(0.5, 0.62)) { if (Math.abs(((z + 40) % 8) - 4) < 0.35 || Math.random() < 0.05) continue; people.push([row.x, row.y, z, row.side === 'left' ? Math.PI / 2 : -Math.PI / 2]); }
  }
  const NP = people.length;
  const bodyGeo = new THREE.BoxGeometry(0.4, 0.55, 0.26); bodyGeo.translate(0, 0.28, 0);
  const headGeo = new THREE.SphereGeometry(0.115, 8, 6); headGeo.translate(0, 0.7, 0);
  const crowdBody = new THREE.InstancedMesh(bodyGeo, std({ roughness: 0.9, color: 0x9a96aa }), NP);
  const crowdHead = new THREE.InstancedMesh(headGeo, std({ roughness: 0.8 }), NP);
  const m4 = new THREE.Matrix4(), col = new THREE.Color();
  people.forEach((p, i) => {
    m4.makeRotationY(p[3]); m4.setPosition(p[0], p[1], p[2]);
    crowdBody.setMatrixAt(i, m4); crowdHead.setMatrixAt(i, m4);
    col.setHex(SHIRTS[(Math.random() * SHIRTS.length) | 0]); crowdBody.setColorAt(i, col.convertSRGBToLinear());
    col.setHex(SKINS[(Math.random() * SKINS.length) | 0]); crowdHead.setColorAt(i, col.convertSRGBToLinear());
  });
  crowdBody.instanceMatrix.setUsage(THREE.DynamicDrawUsage); crowdHead.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  G.add(crowdBody, crowdHead);
  E.crowd = world.crowd = { body: crowdBody, head: crowdHead, base: people.map((p) => p[1]), ph: people.map(() => rand(TAU)), hype: people.map(() => rand(0.4, 1.3)), n: NP };

  // --- LED ribbon boards
  const ledCv = makeTextCanvas(2048, 64, (c, w, h) => {
    c.fillStyle = '#050308'; c.fillRect(0, 0, w, h);
    c.font = `italic 900 40px ${FONT}`; c.textBaseline = 'middle';
    const msgs = ['HOOP HEAT', 'MARSHELLIS ARENA', 'DEFENSE!', "LET'S GO!"];
    for (let i = 0; i < 4; i++) { c.fillStyle = i % 2 ? '#ffd23f' : '#4da3ff'; c.fillText(msgs[i] + '  •', 20 + i * 512, h / 2 + 2); }
  });
  const ledTex = canvasTex(ledCv, true); ledTex.repeat.set(3, 1);
  const ledMat = new THREE.MeshBasicMaterial({ map: ledTex, toneMapped: false }); ledMat.color.setScalar(1.5);
  const ledB = new THREE.Mesh(new THREE.PlaneGeometry(30, 0.8), ledMat); ledB.position.set(0, 0.55, -4.9); G.add(ledB);
  for (const sx of [-1, 1]) { const l = new THREE.Mesh(new THREE.PlaneGeometry(22, 0.8), ledMat); l.position.set(sx * 9.7, 0.55, 6.5); l.rotation.y = -sx * Math.PI / 2; G.add(l); }
  world.ledTex = ledTex;
  // ceiling rig + light beams
  const fixtureMat = new THREE.MeshBasicMaterial({ color: 0xfff4e0, toneMapped: false }); fixtureMat.color.multiplyScalar(3);
  for (let x = -12; x <= 12; x += 4) for (const z of [-2, 5, 12]) { const f = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.12, 0.5), fixtureMat); f.position.set(x, 16, z); G.add(f); }
  world.beams = [];
  // banners
  for (const [x, txt] of [[-6, '2025'], [6, '2026']]) {
    const cv = makeTextCanvas(128, 256, (c, w, h) => {
      const g = c.createLinearGradient(0, 0, w, 0); g.addColorStop(0, '#0f3a8a'); g.addColorStop(0.5, '#1f6feb'); g.addColorStop(1, '#0f3a8a');
      c.fillStyle = g; c.beginPath(); c.moveTo(0, 0); c.lineTo(w, 0); c.lineTo(w, h * 0.85); c.lineTo(w / 2, h); c.lineTo(0, h * 0.85); c.closePath(); c.fill();
      c.strokeStyle = '#ffd23f'; c.lineWidth = 6; c.stroke();
      c.fillStyle = '#ffd23f'; c.textAlign = 'center'; c.font = `900 26px ${FONT}`; c.fillText('HOOP', w / 2, 50); c.fillText('HEAT', w / 2, 80);
      c.font = `900 40px ${FONT}`; c.fillText(txt, w / 2, 140); c.font = `900 18px ${FONT}`; c.fillText('CHAMPS', w / 2, 175);
    });
    const m = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 3.2), new THREE.MeshStandardMaterial({ map: canvasTex(cv), transparent: true, side: THREE.DoubleSide, roughness: 0.8 }));
    m.position.set(x, 10.5, -9); G.add(m); (world.banners = world.banners || []).push(m);
  }

  // --- jumbotron
  world.jumboCv = mk(512, 288);
  world.jumboTex = canvasTex(world.jumboCv);
  const jumbo = new THREE.Group();
  const jmat = std({ color: 0x1b1a24, roughness: 0.5, metalness: 0.6 });
  jumbo.add(new THREE.Mesh(new THREE.BoxGeometry(4.4, 2.6, 4.4), jmat));
  const scrMat = new THREE.MeshBasicMaterial({ map: world.jumboTex, toneMapped: false }); scrMat.color.setScalar(1.35);
  for (let i = 0; i < 4; i++) {
    const s = new THREE.Mesh(new THREE.PlaneGeometry(4.0, 2.25), scrMat);
    const a = (i * Math.PI) / 2; s.position.set(Math.sin(a) * 2.21, 0, Math.cos(a) * 2.21); s.rotation.y = a; jumbo.add(s);
  }
  const ringMat = new THREE.MeshBasicMaterial({ color: 0xff8c1a, toneMapped: false }); ringMat.color.multiplyScalar(2); const ring = new THREE.Mesh(new THREE.BoxGeometry(4.5, 0.12, 4.5), ringMat); ring.position.y = -1.36; jumbo.add(ring);
  jumbo.position.set(0, 10.8, 5); G.add(jumbo); world.jumbo = jumbo;
  for (const [x, z] of [[-1.6, -1.6], [1.6, 1.6], [-1.6, 1.6], [1.6, -1.6]]) { const c = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 6), jmat); c.position.set(x, 15, 5 + z); G.add(c); }

  const padMat = std({ color: 0x0b2160, roughness: 0.8 });
  const base = new THREE.Mesh(new THREE.BoxGeometry(1.3, 1.1, 1.7), padMat); base.position.set(0, 0.55, -3.6); base.castShadow = true; G.add(base);
  const post = new THREE.Mesh(new THREE.BoxGeometry(0.22, 3.2, 0.22), metal); post.position.set(0, 2.6, -3.3); post.castShadow = true; G.add(post);
  const arm = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.14, 3.0), metal); arm.position.set(0, 3.95, -1.95); arm.rotation.x = 0.22; arm.castShadow = true; G.add(arm);
  const arm2 = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.1, 2.9), metal); arm2.position.set(0, 3.3, -1.9); arm2.rotation.x = -0.2; G.add(arm2);
}


// ---------------------------------------------------------------- player meshes (v2: shaped limbs, faces, hair, kit)
function latheGeo(profile, seg = 16) {
  const pts = profile.map(([r, y]) => new THREE.Vector2(r, y));
  const g = new THREE.LatheGeometry(pts, seg); g.translate(0, -0.5, 0); return g;
}
function makeFaceTex(skin, expr, look) {
  const W = 512, Hh = 256, cv = mk(W, Hh), c = cv.getContext('2d');
  c.fillStyle = skin; c.fillRect(0, 0, W, Hh);
  // soft shading: darker at the back of the head and under the jaw
  const sh = c.createLinearGradient(0, 0, W, 0);
  sh.addColorStop(0, 'rgba(0,0,0,0.12)'); sh.addColorStop(0.25, 'rgba(0,0,0,0.18)'); sh.addColorStop(0.6, 'rgba(0,0,0,0)'); sh.addColorStop(0.75, 'rgba(255,255,255,0.05)'); sh.addColorStop(0.9, 'rgba(0,0,0,0)'); sh.addColorStop(1, 'rgba(0,0,0,0.12)');
  c.fillStyle = sh; c.fillRect(0, 0, W, Hh);
  const jaw = c.createLinearGradient(0, 160, 0, 256); jaw.addColorStop(0, 'rgba(0,0,0,0)'); jaw.addColorStop(1, 'rgba(0,0,0,0.1)'); c.fillStyle = jaw; c.fillRect(0, 160, W, 96);
  const cx = 384;
  if (look.stubble) { for (let i = 0; i < 2600; i++) { const a = Math.random() * TAU, r = Math.sqrt(Math.random()); const x = cx + Math.cos(a) * 62 * r, y = 186 + Math.sin(a) * 34 * r; if (y > 160) { c.fillStyle = 'rgba(20,12,8,0.35)'; c.fillRect(x, y, 1.6, 1.6); } } }
  // cheeks
  for (const s of [-1, 1]) { const g = c.createRadialGradient(cx + s * 50, 150, 0, cx + s * 50, 150, 24); g.addColorStop(0, 'rgba(200,80,60,0.13)'); g.addColorStop(1, 'rgba(200,80,60,0)'); c.fillStyle = g; c.fillRect(cx + s * 50 - 24, 126, 48, 48); }
  // eyes
  const eyeY = 118, eyeDX = 33;
  const open = { idle: 1, focus: 0.62, shout: 1.25, sad: 0.7, blink: 0 }[expr];
  for (const s of [-1, 1]) {
    const ex = cx + s * eyeDX;
    // socket shadow
    const so = c.createRadialGradient(ex, eyeY - 2, 2, ex, eyeY - 2, 20); so.addColorStop(0, 'rgba(60,30,20,0.18)'); so.addColorStop(1, 'rgba(60,30,20,0)'); c.fillStyle = so; c.fillRect(ex - 20, eyeY - 22, 40, 40);
    if (open > 0.05) {
      c.save(); c.beginPath(); c.ellipse(ex, eyeY, 13, 7.5 * open, 0, 0, TAU); c.clip();
      c.fillStyle = '#f6f1ea'; c.fillRect(ex - 14, eyeY - 10, 28, 20);
      c.fillStyle = look.eye; c.beginPath(); c.arc(ex + s * -1, eyeY + 0.5, 6.2, 0, TAU); c.fill();
      c.fillStyle = '#0b0705'; c.beginPath(); c.arc(ex + s * -1, eyeY + 0.5, 3, 0, TAU); c.fill();
      c.fillStyle = 'rgba(255,255,255,0.9)'; c.beginPath(); c.arc(ex + 1.5, eyeY - 2, 1.6, 0, TAU); c.fill();
      c.restore();
      c.strokeStyle = 'rgba(25,14,8,0.95)'; c.lineWidth = 2.6; c.beginPath(); c.ellipse(ex, eyeY, 13.5, 7.8 * open, 0, Math.PI * 1.05, Math.PI * 1.95); c.stroke();
      c.strokeStyle = 'rgba(25,14,8,0.35)'; c.lineWidth = 1.2; c.beginPath(); c.ellipse(ex, eyeY, 12.5, 7 * open, 0, Math.PI * 0.15, Math.PI * 0.85); c.stroke();
    } else {
      c.strokeStyle = 'rgba(25,14,8,0.95)'; c.lineWidth = 2.6; c.beginPath(); c.arc(ex, eyeY - 6, 12, Math.PI * 0.2, Math.PI * 0.8); c.stroke();
    }
    // brows
    const by = { idle: -15, focus: -11, shout: -20, sad: -16, blink: -15 }[expr];
    const tilt = { idle: 0.08, focus: -0.3, shout: 0.15, sad: 0.35, blink: 0.08 }[expr];
    c.save(); c.translate(ex, eyeY + by); c.rotate(s * tilt);
    c.fillStyle = look.brow; c.beginPath(); c.ellipse(0, 0, 15, 3.6, 0, 0, TAU); c.fill(); c.restore();
  }
  // nose
  const ns = c.createRadialGradient(cx, 146, 0, cx, 146, 14); ns.addColorStop(0, 'rgba(70,35,20,0.35)'); ns.addColorStop(1, 'rgba(70,35,20,0)'); c.fillStyle = ns; c.fillRect(cx - 14, 132, 28, 28);
  c.fillStyle = 'rgba(40,20,12,0.6)'; for (const s of [-1, 1]) { c.beginPath(); c.ellipse(cx + s * 5, 148, 2.6, 1.6, 0, 0, TAU); c.fill(); }
  // mouth
  const my = 170;
  c.lineCap = 'round';
  if (expr === 'shout') {
    c.fillStyle = '#3a0d0d'; c.beginPath(); c.ellipse(cx, my + 4, 15, 12, 0, 0, TAU); c.fill();
    c.fillStyle = '#f4f0ea'; c.fillRect(cx - 11, my - 6, 22, 4.5);
    c.fillStyle = '#c4505a'; c.beginPath(); c.ellipse(cx, my + 11, 8, 3.5, 0, 0, TAU); c.fill();
    c.strokeStyle = look.lip; c.lineWidth = 3; c.beginPath(); c.ellipse(cx, my + 4, 15.5, 12.5, 0, 0, TAU); c.stroke();
  } else {
    const curve = { idle: 3, focus: 0, sad: -4, blink: 3 }[expr];
    c.strokeStyle = 'rgba(70,25,20,0.85)'; c.lineWidth = 2.8;
    c.beginPath(); c.moveTo(cx - 14, my - curve * 0.3); c.quadraticCurveTo(cx, my + curve, cx + 14, my - curve * 0.3); c.stroke();
    c.fillStyle = look.lip; c.beginPath(); c.ellipse(cx, my + 5, 9, 3.4, 0, 0, TAU); c.fill();
  }
  if (look.goatee) { c.fillStyle = 'rgba(18,10,6,0.85)'; c.beginPath(); c.ellipse(cx, 196, 11, 9, 0, 0, TAU); c.fill(); c.fillRect(cx - 17, 160, 6, 2); }
  return canvasTex(cv);
}
function makeJerseyTexture(C, backName) {
  const cv = mk(512, 256), c = cv.getContext('2d');
  const g = c.createLinearGradient(0, 0, 512, 0);
  g.addColorStop(0, C.jerseyDark); g.addColorStop(0.25, C.jersey); g.addColorStop(0.5, shadeHex(C.jersey, 1.08)); g.addColorStop(0.75, C.jersey); g.addColorStop(1, C.jerseyDark);
  c.fillStyle = g; c.fillRect(0, 0, 512, 256);
  // mesh fabric dots
  c.fillStyle = 'rgba(0,0,0,0.07)'; for (let y = 0; y < 256; y += 4) for (let x = (y / 4) % 2 ? 0 : 2; x < 512; x += 4) c.fillRect(x, y, 1.3, 1.3);
  const trim = C.trim === '#1b1b1b' ? '#151515' : C.trim;
  // side panels
  for (const x of [128, 384]) { c.fillStyle = trim; c.fillRect(x - 10, 30, 20, 226); c.fillStyle = 'rgba(255,255,255,0.6)'; c.fillRect(x - 3, 30, 6, 226); }
  // neckline (front V at u=.5, back scoop at u=0/1) and arm holes
  c.fillStyle = trim;
  c.beginPath(); c.moveTo(206, 0); c.lineTo(256, 58); c.lineTo(306, 0); c.lineTo(292, 0); c.lineTo(256, 42); c.lineTo(220, 0); c.fill();
  for (const x0 of [0, 512]) { c.beginPath(); c.ellipse(x0, 0, 46, 22, 0, 0, TAU); c.fill(); }
  c.fillStyle = C.jersey; for (const x0 of [0, 512]) { c.beginPath(); c.ellipse(x0, 0, 38, 15, 0, 0, TAU); c.fill(); }
  for (const x of [128, 384]) { c.fillStyle = trim; c.beginPath(); c.ellipse(x, 0, 40, 34, 0, 0, Math.PI); c.fill(); }
  // front: wordmark + number; back: name + number
  c.textAlign = 'center'; c.textBaseline = 'middle';
  const num = (x, y, s) => { c.font = `900 ${s}px ${FONT}`; c.lineWidth = s * 0.12; c.strokeStyle = C.trim === '#1b1b1b' ? '#fff' : C.jerseyDark; c.strokeText(C.num, x, y); c.fillStyle = C.numColor; c.fillText(C.num, x, y); };
  c.font = `italic 900 34px ${FONT}`; c.fillStyle = C.numColor; c.fillText(C.word || 'HEAT', 256, 84);
  num(256, 160, 96);
  c.font = `900 26px ${FONT}`; c.fillStyle = C.numColor; for (const x of [0, 512]) c.fillText(backName, x, 64);
  for (const x of [0, 512]) num(x, 150, 104);
  return cv;
}
function makeShortsTex(C) {
  const cv = mk(256, 128), c = cv.getContext('2d');
  c.fillStyle = C.shorts; c.fillRect(0, 0, 256, 128);
  c.fillStyle = 'rgba(0,0,0,0.08)'; for (let y = 0; y < 128; y += 3) c.fillRect(0, y, 256, 1);
  c.fillStyle = C.trim === '#1b1b1b' ? '#151515' : C.trim; c.fillRect(0, 0, 256, 14); c.fillRect(0, 116, 256, 12);
  for (const x of [64, 192]) { c.fillRect(x - 8, 0, 16, 128); }
  c.fillStyle = 'rgba(255,255,255,0.7)'; for (const x of [64, 192]) c.fillRect(x - 2, 0, 4, 128);
  return cv;
}
const LOOKS = {
  YOU: { eye: '#4a2a14', brow: '#1d120a', lip: '#a8604e', hair: 'curly', back: 'MARSHALL' },
  CPU: { eye: '#2a1a0e', brow: '#120a06', lip: '#6e3a2c', hair: 'buzz', back: 'BOT', stubble: true, goatee: true },
};
function buildPlayerMeshes(p) {
  const C = p.colors, look = LOOKS[p.name] || LOOKS.CPU;
  const skin = std({ color: p.skin, roughness: 0.52, metalness: 0.0 });
  skin.emissive = new THREE.Color(p.skin).convertSRGBToLinear().multiplyScalar(0.05);
  const jersey = std({ map: canvasTex(makeJerseyTexture(C, look.back)), roughness: 0.78 });
  const shortsT = std({ map: canvasTex(makeShortsTex(C)), roughness: 0.75 });
  const shorts = std({ color: C.shorts, roughness: 0.75 });
  const trim = std({ color: C.trim === '#1b1b1b' ? '#151515' : C.trim, roughness: 0.6 });
  const sock = std({ color: 0xf4f4f4, roughness: 0.85 });
  const shoe = std({ color: C.shoe, roughness: 0.4 });
  const shoeAcc = std({ color: C.shoeAcc || (C.trim === '#1b1b1b' ? '#e63946' : '#1f6feb'), roughness: 0.45 });
  const sole = std({ color: 0xf8f8f8, roughness: 0.6 });
  const hair = std({ color: p.hair, roughness: 0.95 });
  const sleeve = std({ color: 0x111111, roughness: 0.6 });
  const dark = std({ color: shadeHex(p.skin, 0.8).replace(/^rgb/, 'rgb'), roughness: 0.6 });
  p.faceMats = {};
  for (const e of ['idle', 'blink', 'focus', 'shout', 'sad']) p.faceMats[e] = std({ map: makeFaceTex(p.skin, e, look), roughness: 0.55 });
  const P = {};
  const add = (name, geo, mat, cast = true) => { const m = new THREE.Mesh(geo, mat); m.castShadow = cast; scene3.add(m); P[name] = m; const mm = new THREE.Mesh(geo, mat); mirrorRoot.add(mm); m.userData.mirror = mm; return m; };
  const sph = (r, a = 1, b = 1, c2 = 1) => { const g = new THREE.SphereGeometry(r, 18, 14); g.scale(a, b, c2); return g; };
  for (const s of ['L', 'R']) {
    const sleeveArm = p.name === 'CPU' && s === 'R';
    add('thigh' + s, latheGeo([[0.094, 0], [0.1, 0.25], [0.092, 0.55], [0.074, 0.88], [0.068, 1]]), skin);
    add('short' + s, latheGeo([[0.118, 0], [0.13, 0.4], [0.138, 1]]), shortsT);
    add('knee' + s, sph(0.066, 1, 1, 1.05), skin);
    add('calf' + s, latheGeo([[0.044, 0], [0.05, 0.2], [0.066, 0.6], [0.072, 0.78], [0.062, 1]]), skin);
    add('sock' + s, latheGeo([[0.05, 0], [0.052, 0.8], [0.056, 1]]), sock);
    add('shoe' + s, new THREE.BoxGeometry(0.116, 0.09, 0.22), shoe);
    add('toe' + s, sph(0.06, 0.98, 0.72, 1.15), shoe);
    add('heel' + s, sph(0.057, 1, 0.85, 0.9), shoe);
    add('collar' + s, new THREE.CylinderGeometry(0.062, 0.066, 0.09, 16), shoeAcc);
    add('stripe' + s, new THREE.BoxGeometry(0.122, 0.03, 0.15), shoeAcc);
    add('sole' + s, new THREE.BoxGeometry(0.125, 0.032, 0.33), sole);
    add('delt' + s, sph(0.063, 1, 1.05, 1.0), skin);
    add('upper' + s, latheGeo([[0.06, 0], [0.058, 0.2], [0.062, 0.45], [0.056, 0.7], [0.046, 1]]), sleeveArm ? sleeve : skin);
    add('elbow' + s, sph(0.046), sleeveArm ? sleeve : skin);
    add('fore' + s, latheGeo([[0.034, 0], [0.038, 0.25], [0.048, 0.7], [0.047, 1]]), sleeveArm ? sleeve : skin);
    add('hand' + s, sph(1, 0.048, 0.5, 0.032), skin);
    add('thumb' + s, sph(0.018, 1, 1.6, 1), skin);
    add('wrist' + s, new THREE.CylinderGeometry(0.044, 0.044, 1, 14), trim);
  }
  add('torso', (() => { const g = latheGeo([[0.152, 0], [0.156, 0.1], [0.16, 0.3], [0.182, 0.55], [0.2, 0.78], [0.198, 0.9], [0.15, 0.98], [0.09, 1]], 24); g.scale(1, 1, 0.64); return g; })(), jersey);
  add('hips', (() => { const g = new THREE.CylinderGeometry(0.17, 0.188, 1, 20, 1); g.scale(1, 1, 0.7); return g; })(), shortsT);
  add('neck', latheGeo([[0.056, 0], [0.05, 0.5], [0.052, 1]]), dark);
  add('head', sph(0.108, 0.94, 1.1, 1.02), p.faceMats.idle);
  add('earL', sph(0.03, 0.45, 1, 0.75), skin); add('earR', sph(0.03, 0.45, 1, 0.75), skin);
  add('nose', sph(0.015, 0.95, 1.15, 1.0), skin);
  if (look.hair === 'curly') {
    add('hair', (() => { const g = new THREE.SphereGeometry(0.114, 20, 12, 0, TAU, 0, Math.PI * 0.4); g.rotateX(0.38); g.scale(0.97, 1.1, 1.04); return g; })(), hair);
    // tight curls on top
    const curls = new THREE.Group(), cg = new THREE.SphereGeometry(0.03, 8, 6);
    for (let i = 0; i < 26; i++) { const a = rand(TAU), r = Math.sqrt(Math.random()) * 0.085; const m = new THREE.Mesh(cg, hair); m.position.set(Math.cos(a) * r, 0.095 + (0.085 - r) * 0.45 + rand(0, 0.015), Math.sin(a) * r * 1.05 + 0.025); m.castShadow = true; curls.add(m); }
    scene3.add(curls); P.curls = curls; const cm = curls.clone(); mirrorRoot.add(cm); curls.userData.mirror = cm;
  } else {
    add('hair', (() => { const g = new THREE.SphereGeometry(0.111, 20, 12, 0, TAU, 0, Math.PI * 0.42); g.rotateX(0.4); g.scale(0.96, 1.08, 1.03); return g; })(), hair);
  }
  if (C.band) add('band', new THREE.TorusGeometry(0.106, 0.016, 8, 28), std({ color: C.band, roughness: 0.6 }));
  else add('band', new THREE.TorusGeometry(0.106, 0.015, 8, 28), std({ color: 0xffffff, roughness: 0.6 }));
  p.parts = P;
  p.expr = 'idle'; p.blinkT = rand(1, 4);
}
const _hx = new V3(), _hy = new V3(), _hz = new V3(), _ho = new V3();
function placeAt(mesh, origin, X, Y, Z, ox, oy, oz, sy = 1) {
  _ho.copy(origin).addScaledVector(X, ox).addScaledVector(Y, oy).addScaledVector(Z, oz);
  placeBasis(mesh, _ho, X, Y, Z, sy);
}
function poseMeshes(p) {
  const P = p.parts, J = p.Ij || p.Wj, fx = p.ifx ?? p.fx, fz = p.ifz ?? p.fz;
  for (const s of ['L', 'R']) {
    const hip = J['hip' + s], knee = J['knee' + s], foot = J['foot' + s], sh = J['sh' + s], el = J['elbow' + s], hd = J['hand' + s];
    placeLimb(P['thigh' + s], hip, knee);
    _p1.lerpVectors(hip, knee, 0.8); placeLimb(P['short' + s], _vc.lerpVectors(hip, knee, -0.08), _p1);
    P['knee' + s].position.copy(knee);
    placeLimb(P['calf' + s], foot, knee);
    _p1.lerpVectors(knee, foot, 0.6); placeLimb(P['sock' + s], foot, _p1);
    // shoe frame
    _f.set(fx, 0, fz); _r.set(-fz, 0, fx);
    const toe = p.grounded && foot.y < p.pos.y + AN + 0.04 ? 0 : 0.55;
    _f.multiplyScalar(Math.cos(toe)).y = -Math.sin(toe);
    _u.crossVectors(_r, _f).negate(); _b.copy(_f).negate();
    placeAt(P['shoe' + s], foot, _r, _u, _b, 0, -0.025, -0.03);
    placeAt(P['toe' + s], foot, _r, _u, _b, 0, -0.035, -0.13);
    placeAt(P['heel' + s], foot, _r, _u, _b, 0, -0.03, 0.07);
    placeAt(P['collar' + s], foot, _r, _u, _b, 0, 0.035, 0.015);
    placeAt(P['stripe' + s], foot, _r, _u, _b, 0, -0.03, -0.02);
    placeAt(P['sole' + s], foot, _r, _u, _b, 0, -0.072, -0.04);
    // arms
    placeLimb(P['upper' + s], sh, el);
    placeLimb(P['fore' + s], hd, el);
    P['elbow' + s].position.copy(el);
    P['delt' + s].position.copy(sh); P['delt' + s].quaternion.setFromUnitVectors(_up, _va.subVectors(sh, el).normalize());
    _va.subVectors(hd, el).normalize();
    _p1.copy(hd).addScaledVector(_va, -0.01); _p2.copy(hd).addScaledVector(_va, 0.115); placeLimb(P['hand' + s], _p1, _p2);
    _p1.copy(hd).addScaledVector(_va, 0.03).addScaledVector(_r.set(-fz, 0, fx), s === 'L' ? 0.035 : -0.035); P['thumb' + s].position.copy(_p1); P['thumb' + s].quaternion.copy(P['hand' + s].quaternion);
    _p1.lerpVectors(el, hd, 0.78); _p2.lerpVectors(el, hd, 0.93); placeLimb(P['wrist' + s], _p1, _p2);
  }
  // torso basis
  _r.subVectors(J.shR, J.shL).normalize();
  _u.subVectors(J.sh, J.hip).normalize();
  _b.crossVectors(_r, _u).normalize();
  _r.crossVectors(_u, _b).normalize();
  _p1.copy(J.hip).addScaledVector(_u, 0.02); _p2.copy(J.sh).addScaledVector(_u, 0.06);
  const tl = _p1.distanceTo(_p2);
  _p1.lerp(_p2, 0.5);
  placeBasis(P.torso, _p1, _r, _u, _b, tl);
  _vc.subVectors(J.hipR, J.hipL).normalize(); _vd.crossVectors(_vc, _u).normalize(); _vc.crossVectors(_u, _vd);
  _p1.copy(J.hip).addScaledVector(_u, -0.03);
  placeBasis(P.hips, _p1, _vc, _u, _vd, 0.22);
  _p1.copy(J.sh).addScaledVector(_u, 0.14); placeLimb(P.neck, J.sh, _p1);
  // head frame (pitched by the head spring)
  const hp = p.A.v.head || 0;
  _f.copy(_b).negate();
  _u.applyAxisAngle(_r, -hp * 0.6); _f.applyAxisAngle(_r, -hp * 0.6); _b.copy(_f).negate();
  const H0 = J.head;
  placeBasis(P.head, H0, _r, _u, _b);
  placeAt(P.hair, H0, _r, _u, _b, 0, 0.012, 0.008);
  if (P.curls) placeAt(P.curls, H0, _r, _u, _b, 0, 0.0, 0.005);
  placeAt(P.earL, H0, _r, _u, _b, -0.102, -0.005, 0.01); placeAt(P.earR, H0, _r, _u, _b, 0.102, -0.005, 0.01);
  placeAt(P.nose, H0, _r, _u, _b, 0, -0.016, -0.106);
  placeAt(P.band, H0, _r, _f, _u, 0, -0.01, 0.05); // torus axis = up
  // expression
  let ex = 'idle';
  const st = p.state;
  if (['dunk', 'hang', 'celebrate'].includes(st) || (st === 'swat' && p.st < 0.35) || (st === 'stun' && p.stunLen > 0.6)) ex = 'shout';
  else if (st === 'dejected') ex = 'sad';
  else if (['gather', 'dgather', 'shoot', 'steal', 'cross', 'spin', 'stepback'].includes(st) || p.defending) ex = 'focus';
  if (ex !== 'shout' && p.blinkT < 0.12) ex = 'blink';
  if (ex !== p.expr) { p.expr = ex; P.head.material = p.faceMats[ex]; P.head.userData.mirror.material = p.faceMats[ex]; }
  for (const k in P) { const m = P[k], mm = m.userData.mirror; mm.position.copy(m.position); mm.quaternion.copy(m.quaternion); mm.scale.copy(m.scale); }
}

function* buildWorld() {
  renderer = new THREE.WebGLRenderer({ canvas: glCanvas, antialias: true, powerPreference: 'high-performance' });
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.92;
  scene3 = new THREE.Scene();
  scene3.background = new THREE.Color(0x05040a);
  scene3.fog = new THREE.Fog(0x07050f, 26, 62);
  camera = new THREE.PerspectiveCamera(48, cssW / cssH, 0.1, 200);
  camera.position.set(0, 5, 16); camera.lookAt(0, 1.5, 3);
  yield 0.06;

  // --- floor
  const floorMat = world.floorMat = new THREE.MeshPhysicalMaterial({ roughness: 0.34, metalness: 0, clearcoat: 0.7, clearcoatRoughness: 0.12, transparent: true, opacity: 0.86 });
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(FSIZE, FSIZE), floorMat);
  floor.rotation.x = -Math.PI / 2; floor.position.set(FX0 + FSIZE / 2, 0, FZ0 + FSIZE / 2);
  floor.receiveShadow = true; floor.renderOrder = 2;
  scene3.add(floor);
  // outer floor in strips (leaves a hole under the court so reflections show through)
  const outerMat = world.outerMat = std({ color: 0x120c22, roughness: 0.6 });
  const strip = (x0, x1, z0, z1) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(x1 - x0, z1 - z0), outerMat); m.rotation.x = -Math.PI / 2; m.position.set((x0 + x1) / 2, -0.002, (z0 + z1) / 2); m.receiveShadow = true; scene3.add(m); };
  strip(-40, 40, -40, FZ0); strip(-40, 40, FZ0 + FSIZE, 40); strip(-40, FX0, FZ0, FZ0 + FSIZE); strip(FX0 + FSIZE, 40, FZ0, FZ0 + FSIZE);
  mirrorRoot = new THREE.Group(); mirrorRoot.scale.y = -1; scene3.add(mirrorRoot);
  yield 0.1;
  buildEnv('arena');
  yield 0.55;

  // --- hoop: stanchion, backboard, rim, net
  const metal = std({ color: 0x9aa0ad, roughness: 0.35, metalness: 0.8 });
  const glass = new THREE.Mesh(new THREE.BoxGeometry(BOARD_W, BOARD_TOP - BOARD_BOT, 0.03), new THREE.MeshPhysicalMaterial({ color: 0xdff2ff, roughness: 0.05, metalness: 0, transparent: true, opacity: 0.22, depthWrite: false }));
  glass.position.set(0, (BOARD_TOP + BOARD_BOT) / 2, BOARD_Z - 0.015); glass.renderOrder = 5; scene3.add(glass);
  const white = new THREE.MeshBasicMaterial({ color: 0xffffff });
  const bar = (w, h, x, y) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, 0.035), white); m.position.set(x, y, BOARD_Z - 0.01); scene3.add(m); };
  bar(BOARD_W, 0.04, 0, BOARD_TOP); bar(BOARD_W, 0.04, 0, BOARD_BOT); bar(0.04, BOARD_TOP - BOARD_BOT, -BOARD_W / 2, (BOARD_TOP + BOARD_BOT) / 2); bar(0.04, BOARD_TOP - BOARD_BOT, BOARD_W / 2, (BOARD_TOP + BOARD_BOT) / 2);
  bar(0.59, 0.035, 0, RIM_Y + 0.15 + 0.45); bar(0.59, 0.035, 0, RIM_Y + 0.15); bar(0.035, 0.45, -0.295, RIM_Y + 0.375); bar(0.035, 0.45, 0.295, RIM_Y + 0.375);
  const pad = new THREE.Mesh(new THREE.BoxGeometry(BOARD_W + 0.04, 0.08, 0.1), std({ color: 0x0b2160, roughness: 0.8 })); pad.position.set(0, BOARD_BOT - 0.04, BOARD_Z - 0.02); scene3.add(pad);
  // shot clock
  world.clockCv = mk(128, 64); world.clockTex = canvasTex(world.clockCv);
  const clockBox = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.3, 0.2), std({ color: 0x111111 })); clockBox.position.set(0, BOARD_TOP + 0.2, BOARD_Z - 0.1); scene3.add(clockBox);
  const clockFace = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.25), new THREE.MeshBasicMaterial({ map: world.clockTex, toneMapped: false })); clockFace.position.set(0, BOARD_TOP + 0.2, BOARD_Z + 0.002); scene3.add(clockFace);
  // rim
  const rimMat = std({ color: 0xff5a1f, roughness: 0.4, metalness: 0.5, emissive: 0x3a1000 });
  const rim = new THREE.Mesh(new THREE.TorusGeometry(RIM_R, RIM_TUBE, 10, 48), rimMat);
  rim.rotation.x = Math.PI / 2; rim.position.copy(HOOP); rim.castShadow = true; scene3.add(rim); world.rim = rim;
  const bracket = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.03, BOARD_Z * -1 - RIM_R + 0.02), rimMat);
  bracket.position.set(0, RIM_Y - 0.01, (BOARD_Z - RIM_R) / 2); scene3.add(bracket); world.bracket = bracket;
  // net (verlet, drawn as lines)
  buildNet();
  yield 0.74;

  // --- ball
  const ballTex = canvasTex(makeBallTexture());
  const ballMat = std({ map: ballTex, roughness: 0.62, metalness: 0 });
  world.ball = new THREE.Mesh(new THREE.SphereGeometry(BALL_R, 32, 24), ballMat); world.ball.castShadow = true; scene3.add(world.ball);
  world.ballMirror = new THREE.Mesh(world.ball.geometry, ballMat); mirrorRoot.add(world.ballMirror);
  // ball glow trail
  const trailMat = new THREE.MeshBasicMaterial({ color: 0xffa040, transparent: true, opacity: 0.25, depthWrite: false, blending: THREE.AdditiveBlending });
  world.trail = [];
  for (let i = 0; i < 8; i++) { const t = new THREE.Mesh(new THREE.SphereGeometry(BALL_R * (0.5 + i * 0.06), 10, 8), trailMat.clone()); t.visible = false; scene3.add(t); world.trail.push(t); }
  // flashes in the crowd
  const flashCv = makeTextCanvas(64, 64, (c) => { const g = c.createRadialGradient(32, 32, 0, 32, 32, 32); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = g; c.fillRect(0, 0, 64, 64); });
  const flashTex = new THREE.CanvasTexture(flashCv);
  world.flashes = [];
  for (let i = 0; i < 24; i++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: flashTex, color: 0xffffff, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false })); s.scale.set(0.6, 0.6, 1); s.visible = false; s.life = 0; scene3.add(s); world.flashes.push(s); }
  world.flashTex = flashTex;
  // particle pool (sparks / dust)
  world.parts = [];
  for (let i = 0; i < 90; i++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: flashTex, color: 0xffd060, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false })); s.visible = false; s.life = 0; scene3.add(s); world.parts.push(s); }
  yield 0.82;

  // --- players
  human = new Player({ name: 'YOU', cpu: false, colors: TEAM_YOU, skin: '#c98e63', hair: '#1f140c' });
  cpu = new Player({ name: 'CPU', cpu: true, colors: TEAM_CPU, skin: '#8a5636', hair: '#120c08' });
  yield 0.9;

  // --- post-processing
  try {
    composer = new THREE.EffectComposer(renderer);
    composer.addPass(new THREE.RenderPass(scene3, camera));
    bloomPass = new THREE.UnrealBloomPass(new THREE.Vector2(cssW, cssH), 0.6, 0.45, 0.97);
    composer.addPass(bloomPass);
    const gamma = new THREE.ShaderPass({
      uniforms: { tDiffuse: { value: null } },
      vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
      fragmentShader: 'uniform sampler2D tDiffuse; varying vec2 vUv; void main(){ vec4 c = texture2D(tDiffuse, vUv); gl_FragColor = vec4(pow(max(c.rgb, 0.0), vec3(1.0/2.2)), c.a); }',
    });
    composer.addPass(gamma);
  } catch (e) { composer = null; }
  setMap(0);
  setOutputMode();
  onResize3D();
  renderer.compile(scene3, camera);
  yield 1;
}
function setOutputMode() {
  useComposer = !!composer && !lowPower;
  renderer.outputEncoding = useComposer ? THREE.LinearEncoding : THREE.sRGBEncoding;
  scene3.traverse((o) => { if (o.material) { const ms = Array.isArray(o.material) ? o.material : [o.material]; ms.forEach((m) => (m.needsUpdate = true)); } });
}

// net
const NET_COLS = 12, NET_ROWS = 6;
const net = [];
function buildNet() {
  for (let i = 0; i < NET_COLS; i++) {
    const th = (i / NET_COLS) * TAU, col = [];
    for (let j = 0; j < NET_ROWS; j++) {
      const taper = 1 - (j / (NET_ROWS - 1)) * 0.45;
      const rx = Math.cos(th) * (RIM_R - 0.01) * taper, rz = Math.sin(th) * (RIM_R - 0.01) * taper, ry = -j * 0.075;
      const p = new V3(HOOP.x + rx, RIM_Y + ry, HOOP.z + rz);
      col.push({ p, pp: p.clone(), rest: new V3(rx, ry, rz) });
    }
    net.push(col);
  }
  const segs = NET_COLS * (NET_ROWS - 1) * 2;
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(segs * 2 * 3), 3));
  world.net = new THREE.LineSegments(geo, new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.9 }));
  world.net.frustumCulled = false;
  scene3.add(world.net);
}
function updateNetGeo() {
  const a = world.net.geometry.attributes.position.array; let k = 0;
  const put = (v) => { a[k++] = v.x; a[k++] = v.y; a[k++] = v.z; };
  for (let i = 0; i < NET_COLS; i++) {
    const A = net[i], B = net[(i + 1) % NET_COLS];
    for (let j = 0; j < NET_ROWS - 1; j++) { put(A[j].p); put(B[j + 1].p); put(B[j].p); put(A[j + 1].p); }
  }
  world.net.geometry.attributes.position.needsUpdate = true;
}

// ---------------------------------------------------------------- player meshes

const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _up = new V3(0, 1, 0);
const _va = new V3(), _vb = new V3(), _vc = new V3(), _vd = new V3();
function placeLimb(mesh, a, b, shrink = 0) {
  _va.subVectors(b, a); const len = _va.length();
  if (len < 1e-5) return;
  _va.multiplyScalar(1 / len);
  mesh.position.copy(a).addScaledVector(_va, len * 0.5);
  mesh.quaternion.setFromUnitVectors(_up, _va);
  mesh.scale.set(1, Math.max(0.001, len - shrink), 1);
}
function placeBasis(mesh, pos, xAxis, yAxis, zAxis, sy = 1) {
  _m.makeBasis(xAxis, yAxis, zAxis); mesh.quaternion.setFromRotationMatrix(_m);
  mesh.position.copy(pos); mesh.scale.set(1, sy, 1);
}

// ---------------------------------------------------------------- springs + IK
function spr(p, key, target, k, dt, zeta = 0.78) {
  const A = p.A;
  if (A.v[key] === undefined) { A.v[key] = target; A.vel[key] = 0; return target; }
  const c = 2 * Math.sqrt(k) * zeta;
  let vel = A.vel[key];
  vel += (k * (target - A.v[key]) - c * vel) * dt;
  A.v[key] += vel * dt; A.vel[key] = vel;
  return A.v[key];
}
const _ik1 = new V3(), _ik2 = new V3();
function ik3(A, T, l1, l2, pole, outE, outT) {
  _ik1.subVectors(T, A); let len = _ik1.length();
  const max = l1 + l2 - 0.001;
  outT.copy(T);
  if (len > max) { _ik1.multiplyScalar(max / len); outT.copy(A).add(_ik1); len = max; }
  if (len < 1e-4) len = 1e-4;
  _ik1.normalize();
  const a = Math.acos(clamp((l1 * l1 + len * len - l2 * l2) / (2 * l1 * len), -1, 1));
  _ik2.copy(pole).addScaledVector(_ik1, -pole.dot(_ik1));
  if (_ik2.lengthSq() < 1e-8) _ik2.set(0, 0, 1);
  _ik2.normalize();
  outE.copy(A).addScaledVector(_ik1, l1 * Math.cos(a)).addScaledVector(_ik2, l1 * Math.sin(a));
}

// ---------------------------------------------------------------- players
const JOINTS = ['hip', 'hipL', 'hipR', 'sh', 'shL', 'shR', 'head', 'kneeL', 'kneeR', 'footL', 'footR', 'elbowL', 'elbowR', 'handL', 'handR', 'up'];
class Player {
  constructor(o) {
    Object.assign(this, o);
    this.score = 0; this.speedMul = 1;
    this.pos = new V3(); this.vel = new V3();
    this.L = {}; this.Wj = {};
    for (const j of JOINTS) { this.L[j] = new V3(); this.Wj[j] = new V3(); }
    this.ballLocal = new V3(); this.hasBallLocal = false;
    buildPlayerMeshes(this);
    this.reset(0, 8, Math.PI);
  }
  reset(x, z, yaw) {
    this.pos.set(x, 0, z); this.vel.set(0, 0, 0); this.yaw = yaw; this.fx = Math.sin(yaw); this.fz = Math.cos(yaw);
    this.grounded = true; this.state = 'move'; this.st = 0; this.air = 0; this.hasBall = false;
    this.A = { v: {}, vel: {} }; this.phase = 0; this.drib = 0; this.dribSide = 1; this.dribFrom = 1; this.dribTo = 1; this.crossing = false; this.dribTri = 0;
    this.protect = 0; this.sq = 0; this.sqV = 0; this.stunLen = 0.42; this.stealDone = false; this.swatHit = false; this.whooshed = false;
    this.takeoffPos = new V3(x, 0, z); this.takeoffSpeed = 0; this.relAt = APEX; this.actionId = 0; this.hasBallLocal = false; this.flick = false;
    this.handsUp = 0; this.cool = 0; this.squeakT = 0; this.lastMoveX = 0; this.lastMoveZ = 0; this.forceSide = 0;
    this.in = {};
    this.ai = { think: 0, act: null, actT: 0, next: null, reactedTo: -1, swatAt: -1, closeT: 0, boxT: 0, side: 1, spot: null };
  }
  set(s) { this.state = s; this.st = 0; }
  toWorld(l, out) {
    const s = 1 + this.sq * 0.4, sy = 1 - this.sq, rx = -this.fz, rz = this.fx;
    return out.set(this.pos.x + (rx * l.x + this.fx * l.z) * s, this.pos.y + l.y * sy, this.pos.z + (rz * l.x + this.fz * l.z) * s);
  }
  toLocal(w, out) {
    const dx = w.x - this.pos.x, dz = w.z - this.pos.z, rx = -this.fz, rz = this.fx;
    return out.set(dx * rx + dz * rz, w.y - this.pos.y, dx * this.fx + dz * this.fz);
  }
}
let human = null, cpu = null, game = null;
const other = (p) => (p === human ? cpu : human);
let actionCounter = 0;

// ball
const ball = { pos: new V3(0, 1, 8), vel: new V3(), w: new V3(), prevY: 1, owner: null, state: 'held', shooter: null, value: 2, touched: false, dunk: false, noGrabP: null, noGrabT: 0, blocked: false, restT: 0, hist: [] };
let rimDip = 0, rimV = 0;

function strideOf(p) { const run = clamp(Math.hypot(p.vel.x, p.vel.z) / 6.5, 0, 1); return p.defending ? 0.16 : 0.3 + 0.25 * run; }

// ---------------------------------------------------------------- poses (local: x right, y up, z forward; feet at ankle height)
const AN = SEG.ankle;
function bodyTargets(p) {
  const t = game.t, s = p.state, st = p.st;
  const T = { hx: 0, hy: 0.9, hz: 0, pitch: 0.2, roll: 0, twist: 0, head: 0, lfx: -0.15, lfy: AN, lfz: 0, rfx: 0.15, rfy: AN, rfz: 0 };
  const lvx = p.vel.x * -p.fz + p.vel.z * p.fx, lvz = p.vel.x * p.fx + p.vel.z * p.fz;
  const spd = Math.hypot(lvx, lvz), run = clamp(spd / 6.5, 0, 1);
  const dx = spd > 0.01 ? lvx / spd : 0, dz = spd > 0.01 ? lvz / spd : 1;
  const feet = (bx, stride, lift) => {
    for (const [k, sgn, off] of [['l', -1, 0], ['r', 1, Math.PI]]) {
      const f = p.phase + off, c = Math.cos(f), sn = Math.sin(f);
      T[k + 'fx'] = sgn * bx + dx * stride * c; T[k + 'fz'] = dz * stride * c; T[k + 'fy'] = AN + (sn < 0 ? -sn * lift : 0);
    }
  };
  if (s === 'move') {
    if (p.defending) {
      T.hy = 0.78 + Math.sin(t * 7 + (p.cpu ? 1 : 0)) * 0.012; T.pitch = 0.3; T.head = -0.2;
      T.lfx = -0.31; T.rfx = 0.31; T.lfz = 0.04; T.rfz = -0.04;
      if (spd > 0.3) feet(0.3, 0.15, 0.07);
      T.roll = -0.08 * dx * run;
    } else if (spd > 0.3) {
      const stride = strideOf(p);
      feet(0.115, stride, 0.15 + 0.14 * run);
      T.hy = 0.88 - 0.035 * Math.cos(2 * p.phase) - 0.04 * run;
      T.pitch = (p.hasBall ? 0.3 : 0.2) + 0.2 * run * dz;
      T.roll = -0.12 * run * dx; T.twist = 0.22 * Math.cos(p.phase) * run; T.head = -T.pitch * 0.5;
    } else if (p.hasBall) {
      const sd = p.dribSide;
      T.hy = 0.83 + Math.sin(t * 2.6) * 0.008; T.pitch = 0.27 + p.protect * 0.08;
      T.lfx = -0.18; T.rfx = 0.18; T.lfz = sd < 0 ? -0.1 : 0.12; T.rfz = sd > 0 ? -0.1 : 0.12; T.head = -0.1;
      T.twist = -sd * 0.25 * p.protect;
    } else {
      T.hy = 0.88 + Math.sin(t * 2.6 + 1) * 0.008; T.pitch = 0.2; T.lfx = -0.17; T.rfx = 0.17;
    }
  } else if (s === 'gather' || s === 'dgather') {
    T.hy = 0.7; T.pitch = 0.2; T.lfx = -0.15; T.rfx = 0.15;
  } else if (s === 'shoot') {
    const tuck = Math.sin(clamp(p.air / (APEX * 2), 0, 1) * Math.PI);
    T.hy = 0.97; T.pitch = 0.03; T.lfx = -0.1; T.rfx = 0.1; T.lfy = AN + 0.17 * tuck; T.rfy = AN + 0.08 * tuck; T.lfz = -0.05; T.rfz = 0.04;
  } else if (s === 'release') {
    T.hy = 0.97; T.pitch = -0.05; T.head = -0.15; T.lfx = -0.1; T.rfx = 0.1; T.lfy = AN + 0.14; T.rfy = AN + 0.06; T.lfz = -0.06;
  } else if (s === 'jump') {
    T.hy = 0.95; T.pitch = 0.05; T.head = -0.3; T.lfx = -0.13; T.rfx = 0.13; T.lfy = AN + 0.25; T.rfy = AN + 0.1; T.lfz = 0.06; T.rfz = -0.05;
  } else if (s === 'swat') {
    T.hy = 0.95; T.pitch = st < 0.1 ? -0.14 : 0.26; T.head = -0.3; T.lfx = -0.12; T.lfy = AN + 0.36; T.lfz = 0.22; T.rfx = 0.12; T.rfy = AN + 0.06; T.rfz = -0.08;
  } else if (s === 'land') {
    T.hy = st < 0.09 ? 0.66 : 0.85; T.pitch = 0.28; T.lfx = -0.18; T.rfx = 0.18;
  } else if (s === 'steal') {
    T.hy = 0.6; T.pitch = 0.82; T.head = -0.5; T.rfx = 0.22; T.rfz = 0.5; T.lfx = -0.22; T.lfz = -0.36;
  } else if (s === 'stun') {
    T.hy = 0.9; T.pitch = -0.2 + Math.sin(st * 22) * 0.1; T.roll = Math.sin(st * 17) * 0.12; T.lfx = -0.22; T.lfz = -0.12; T.rfx = 0.12; T.rfz = 0.12;
  } else if (s === 'pumpfake') {
    T.hy = 0.86 + Math.sin(clamp(st / 0.4, 0, 1) * Math.PI) * 0.05; T.pitch = 0.1; T.head = -0.25; T.lfx = -0.16; T.rfx = 0.16;
  } else if (s === 'cross') {
    const lx = p.moveX * -p.fz + p.moveZ * p.fx;
    T.hy = 0.74; T.pitch = 0.38; T.roll = -0.22 * Math.sign(lx); T.head = -0.2;
    T.lfx = -0.32; T.rfx = 0.32; T.lfz = 0.05; T.rfz = -0.05;
    if (lx > 0) { T.lfy = AN + Math.sin(clamp(st / 0.3, 0, 1) * Math.PI) * 0.12; } else { T.rfy = AN + Math.sin(clamp(st / 0.3, 0, 1) * Math.PI) * 0.12; }
  } else if (s === 'spin') {
    T.hy = 0.8; T.pitch = 0.28; T.head = -0.15; T.lfx = -0.16; T.rfx = 0.16;
    const ph = clamp(st / 0.44, 0, 1);
    T.lfy = AN + Math.max(0, Math.sin(ph * Math.PI * 2)) * 0.14; T.rfy = AN + Math.max(0, -Math.sin(ph * Math.PI * 2)) * 0.14;
  } else if (s === 'stepback') {
    T.hy = 0.8; T.pitch = -0.04; T.lfx = -0.17; T.rfx = 0.17; T.lfz = -0.15; T.rfz = 0.1; T.lfy = AN + Math.sin(clamp(st / 0.24, 0, 1) * Math.PI) * 0.1;
  } else if (s === 'dunk') {
    const slam = p.air > DUNK_APEX - 0.09;
    T.hy = 0.97; T.pitch = slam ? 0.42 : 0.08; T.head = -0.35; T.lfx = -0.12; T.lfy = AN + 0.42; T.lfz = 0.26; T.rfx = 0.12; T.rfy = AN + 0.04; T.rfz = -0.18;
  } else if (s === 'hang') {
    const sw = Math.sin(st * 7.5) * Math.max(0, 1 - st * 1.6);
    T.hy = 0.99; T.pitch = 0.05 + sw * 0.2; T.head = -0.35; T.lfx = -0.1; T.rfx = 0.1; T.lfz = sw * 0.22; T.rfz = sw * 0.16 - 0.04;
  } else if (s === 'celebrate') {
    T.hy = 0.92 + Math.abs(Math.sin(st * 8)) * 0.06; T.pitch = -0.06; T.head = -0.25; T.lfx = -0.15; T.rfx = 0.15;
  } else if (s === 'dejected') {
    T.hy = 0.8; T.pitch = 0.68; T.head = 0.25; T.lfx = -0.17; T.rfx = 0.17;
  }
  return T;
}

const _h = { l: new V3(), r: new V3(), b: new V3(), tmp: new V3() };
// returns true if the player holds the ball (ball local in p.ballLocal); writes hand targets to _h.l / _h.r
function handTargets(p, shL, shR) {
  const t = game.t, s = p.state, st = p.st, B = _h.b, Lh = _h.l, Rh = _h.r;
  const spd = Math.hypot(p.vel.x, p.vel.z), run = clamp(spd / 6.5, 0, 1);
  let hold = false; p.flick = false;
  const both = (x, y, z) => { B.set(x, y, z); Rh.set(x + 0.03, y - 0.08, z - 0.07); Lh.set(x - 0.11, y + 0.0, z - 0.02); hold = true; };
  const relS = (out, sh, x, y, z) => out.set(sh.x + x, sh.y + y, sh.z + z);
  if (s === 'move') {
    if (p.hasBall) {
      const d = p.drib % 1, tri = d < 0.5 ? d * 2 : (1 - d) * 2;
      p.dribTri = tri;
      const top = lerp(0.95, 0.62, p.protect);
      let side = p.dribSide, bx;
      if (p.crossing && d >= 0.5) bx = lerp(p.dribFrom, p.dribTo, easeInOut((d - 0.5) * 2)) * 0.3;
      else bx = side * lerp(0.3, 0.4, p.protect);
      const bz = p.crossing ? 0.36 : lerp(0.34 + run * 0.2, -0.14, p.protect);
      const by = lerp(top, BALL_R, Math.pow(tri, 1.45));
      B.set(bx, by, bz); hold = true;
      const handSide = p.crossing && d >= 0.75 ? p.dribTo : side;
      const dh = handSide > 0 ? Rh : Lh, oh = handSide > 0 ? Lh : Rh;
      dh.set(bx, Math.max(by + BALL_R - 0.01, 0.6), bz - 0.02);
      if (p.protect > 0.3) oh.set(-handSide * 0.18, 1.18, 0.44); // arm bar toward the defender
      else if (spd > 0.3) { const sh = handSide > 0 ? shL : shR; relS(oh, sh, -handSide * 0.04, -0.45, 0.25 * Math.cos(p.phase)); }
      else oh.set(-handSide * 0.26, 0.98, 0.24);
    } else if (p.defending) {
      if (p.handsUp > 0) { Lh.set(-0.22, 2.3, 0.22); Rh.set(0.22, 2.3, 0.22); }
      else { Lh.set(-0.42, 1.42 + Math.sin(t * 5.3) * 0.05, 0.26); Rh.set(0.44, 0.92 + Math.sin(t * 4.1) * 0.04, 0.32); }
    } else if (spd > 0.3) {
      relS(Lh, shL, -0.05, -0.42, -0.3 * Math.cos(p.phase) * (0.4 + run)); relS(Rh, shR, 0.05, -0.42, 0.3 * Math.cos(p.phase) * (0.4 + run));
    } else { relS(Lh, shL, -0.06, -0.5, 0.1); relS(Rh, shR, 0.06, -0.5, 0.1); }
  } else if (s === 'gather' || s === 'dgather') {
    both(0.04, 1.15, 0.3);
  } else if (s === 'shoot') {
    const u = easeInOut(clamp(p.air / 0.24, 0, 1));
    both(lerp(0.04, 0.1, u), lerp(1.15, 2.03, u), lerp(0.3, 0.2, u));
  } else if (s === 'release') {
    Rh.set(0.12, 2.3, 0.34); p.flick = true;
    const u = clamp((st - 0.22) / 0.3, 0, 1);
    Lh.set(lerp(-0.1, -0.3, u), lerp(2.05, 1.05, u), lerp(0.16, 0.12, u));
  } else if (s === 'pumpfake') {
    const u = Math.sin(clamp(st / 0.38, 0, 1) * Math.PI);
    both(lerp(0.04, 0.08, u), lerp(1.15, 1.85, u), lerp(0.3, 0.24, u));
  } else if (s === 'cross') {
    // one hard low bounce across the body, from the old hand to the new one
    const u = easeInOut(clamp(st / 0.3, 0, 1)), tri = 1 - Math.abs(2 * clamp(st / 0.3, 0, 1) - 1);
    B.set(lerp(p.dribFrom, p.dribTo, u) * 0.32, lerp(0.7, BALL_R, Math.pow(tri, 0.8)), 0.3); hold = true;
    const fromH = p.dribFrom > 0 ? Rh : Lh, toH = p.dribFrom > 0 ? Lh : Rh;
    if (u < 0.45) { fromH.set(B.x, Math.max(B.y + BALL_R, 0.6), B.z - 0.02); toH.set(p.dribTo * 0.38, 0.85, 0.25); }
    else { toH.set(B.x, Math.max(B.y + BALL_R, 0.6), B.z - 0.02); fromH.set(p.dribFrom * 0.3, 1.0, 0.15); }
    p.dribTri = tri;
  } else if (s === 'spin') {
    // ball pulled tight to the hip on the spin side
    const sd = p.spinSide;
    B.set(sd * 0.3, 0.95, -0.02); hold = true;
    (sd > 0 ? Rh : Lh).set(sd * 0.3, 1.04, -0.04); (sd > 0 ? Lh : Rh).set(-sd * 0.3, 1.2, 0.25);
    p.dribTri = 0;
  } else if (s === 'stepback') {
    both(0.04, 1.1, 0.28);
  } else if (s === 'jump') {
    if (p.hasBall) both(0, 2.2, 0.18); else { Lh.set(-0.16, 2.42, 0.18); Rh.set(0.16, 2.42, 0.18); }
  } else if (s === 'swat') {
    // reach for the ball, then chop down through it
    const tgt = _h.tmp; p.toLocal(ball.pos, tgt);
    const u = easeInOut(clamp(st / 0.12, 0, 1)), chop = easeInOut(clamp((st - 0.16) / 0.14, 0, 1));
    const reachY = Math.max(tgt.y, 2.2), reachZ = clamp(tgt.z, 0.05, 1.0), reachX = clamp(tgt.x, -0.2, 0.45);
    Rh.set(lerp(0.18, reachX, u), lerp(2.45, reachY, u) - chop * 0.6, lerp(-0.05, reachZ, u) + chop * 0.25);
    Lh.set(-0.32, 1.75, -0.1);
  } else if (s === 'land') {
    if (p.hasBall) both(0.04, 1.1, 0.3); else { Lh.set(-0.2, 0.95, 0.3); Rh.set(0.2, 0.95, 0.3); }
  } else if (s === 'steal') {
    const o = other(p);
    const tgt = _h.tmp;
    if (ball.owner === o) p.toLocal(ball.pos, tgt); else tgt.set(0.15, 0.7, 0.8);
    const u = easeInOut(clamp(st / 0.13, 0, 1)), back = clamp((st - 0.24) / 0.1, 0, 1);
    const reachR = tgt.x >= -0.05;
    const rh = reachR ? Rh : Lh, oh = reachR ? Lh : Rh, sh = reachR ? shR : shL;
    rh.set(lerp(lerp(sh.x, tgt.x, u), sh.x, back), lerp(lerp(sh.y - 0.1, tgt.y, u), sh.y - 0.45, back), lerp(lerp(sh.z + 0.3, tgt.z, u), sh.z + 0.2, back));
    oh.set(reachR ? -0.3 : 0.3, 0.95, -0.2);
    p.stealHand = reachR ? 'handR' : 'handL';
  } else if (s === 'stun') {
    Lh.set(-0.4, 1.4 + Math.sin(st * 18) * 0.25, 0); Rh.set(0.4, 1.4 + Math.cos(st * 16) * 0.25, -0.1);
  } else if (s === 'dunk') {
    const u = easeInOut(clamp((p.air - (DUNK_APEX - 0.1)) / 0.1, 0, 1));
    both(0, lerp(2.3, 2.15, u), lerp(-0.14, 0.62, u));
    Rh.set(B.x + 0.09, B.y + 0.05, B.z - 0.03); Lh.set(B.x - 0.09, B.y + 0.05, B.z - 0.03);
  } else if (s === 'hang') {
    const rimL = _h.tmp;
    _vd.set(p.pos.x - HOOP.x, 0, p.pos.z - HOOP.z).normalize();
    _vc.set(HOOP.x + _vd.x * RIM_R, RIM_Y + rimDip, HOOP.z + _vd.z * RIM_R);
    p.toLocal(_vc, rimL);
    Lh.set(rimL.x - 0.13, rimL.y, rimL.z); Rh.set(rimL.x + 0.13, rimL.y, rimL.z);
  } else if (s === 'celebrate') {
    Rh.set(0.15, 2.28 + Math.sin(st * 16) * 0.06, 0.1); Lh.set(-0.32, 1.1, 0.1);
  } else if (s === 'dejected') {
    Lh.set(-0.16, 0.62, 0.3); Rh.set(0.16, 0.62, 0.3);
  } else { relS(Lh, shL, -0.06, -0.5, 0.1); relS(Rh, shR, 0.06, -0.5, 0.1); }
  if (hold) p.ballLocal.copy(B);
  return hold;
}

const _poleK = [new V3(-0.15, 0, 1), new V3(0.15, 0, 1)];
const _pole = new V3(), _tmpT = new V3();
function animate(p, dt) {
  const T = bodyTargets(p);
  const moving = p.state === 'move' && Math.hypot(p.vel.x, p.vel.z) > 0.3;
  const kb = moving ? 2200 : 900;
  spr(p, 'hx', T.hx, 650, dt, 0.82); spr(p, 'hy', T.hy, 650, dt, 0.8); spr(p, 'hz', T.hz, 650, dt, 0.82);
  spr(p, 'pitch', T.pitch, 520, dt, 0.82); spr(p, 'roll', T.roll, 420, dt, 0.85); spr(p, 'twist', T.twist, 420, dt, 0.85);
  spr(p, 'head', T.head, 260, dt, 0.55);
  for (const k of ['lfx', 'lfy', 'lfz', 'rfx', 'rfy', 'rfz']) spr(p, k, T[k], kb, dt, 0.85);
  const A = p.A.v, L = p.L;
  L.hip.set(A.hx, A.hy, A.hz);
  const sp = Math.sin(A.pitch), cp = Math.cos(A.pitch), sr = Math.sin(A.roll);
  L.up.set(sr, cp, sp).normalize();
  L.sh.copy(L.hip).addScaledVector(L.up, SEG.torso);
  const tw = A.twist; _va.set(Math.cos(tw), 0, -Math.sin(tw)); _va.addScaledVector(L.up, -_va.dot(L.up)).normalize();
  L.hipL.set(A.hx - SEG.hipW, A.hy, A.hz); L.hipR.set(A.hx + SEG.hipW, A.hy, A.hz);
  L.shL.copy(L.sh).addScaledVector(_va, -SEG.shW); L.shR.copy(L.sh).addScaledVector(_va, SEG.shW);
  L.head.copy(L.sh).addScaledVector(L.up, 0.23); L.head.z += Math.sin(A.head) * 0.05 + 0.02;
  // legs
  _tmpT.set(A.lfx, p.grounded ? Math.max(A.lfy, AN) : A.lfy, A.lfz);
  ik3(L.hipL, _tmpT, SEG.thigh, SEG.shin, _poleK[0], L.kneeL, L.footL);
  _tmpT.set(A.rfx, p.grounded ? Math.max(A.rfy, AN) : A.rfy, A.rfz);
  ik3(L.hipR, _tmpT, SEG.thigh, SEG.shin, _poleK[1], L.kneeR, L.footR);
  // hands
  const hold = handTargets(p, L.shL, L.shR);
  p.hasBallLocal = hold && p.hasBall;
  const kh = p.state === 'swat' || p.state === 'steal' ? 4000 : 1500;
  for (const [nm, v] of [['l', _h.l], ['r', _h.r]]) {
    if (hold && p.state !== 'move') { for (const ax of ['x', 'y', 'z']) { p.A.v[nm + 'h' + ax] = v[ax]; p.A.vel[nm + 'h' + ax] = 0; } }
    else { const k = hold ? 3500 : kh; spr(p, nm + 'hx', v.x, k, dt, 0.75); spr(p, nm + 'hy', v.y, k, dt, 0.75); spr(p, nm + 'hz', v.z, k, dt, 0.75); }
  }
  for (const [side, sh, el, hd, key] of [[-1, L.shL, L.elbowL, L.handL, 'l'], [1, L.shR, L.elbowR, L.handR, 'r']]) {
    _tmpT.set(A[key + 'hx'], A[key + 'hy'], A[key + 'hz']);
    const hi = clamp((_tmpT.y - sh.y + 0.15) / 0.45, 0, 1);
    _pole.set(side * lerp(0.4, 0.6, hi), lerp(-0.1, -0.35, hi), lerp(-1, 0.8, hi));
    ik3(sh, _tmpT, SEG.upper, SEG.fore, _pole, el, hd);
  }
  // squash + yaw
  p.sqV += (-260 * p.sq - 2 * Math.sqrt(260) * 0.32 * p.sqV) * dt;
  p.sq = clamp(p.sq + p.sqV * dt, -0.1, 0.14);
  for (const j of JOINTS) if (j !== 'up') p.toWorld(L[j], p.Wj[j]);
}

// place meshes from world joints (once per frame)
const _r = new V3(), _u = new V3(), _b = new V3(), _f = new V3(), _p1 = new V3(), _p2 = new V3();


// ---------------------------------------------------------------- fx + popups
const popups = [];
function popup(text, wpos, o = {}) {
  popups.push({ text, w: wpos ? wpos.clone() : null, t: 0, life: o.life || 1.1, color: o.color || '#ffffff', size: o.size || 40, glow: o.glow || null });
}
let partIdx = 0;
function emit(pos, n, color, speed = 3, g = 9, size = 0.12, life = 0.6, up = 1.5) {
  for (let i = 0; i < n; i++) {
    const s = world.parts[partIdx++ % world.parts.length];
    s.visible = true; s.position.copy(pos);
    s.vel = new V3(normal() * speed * 0.6, Math.random() * speed * 0.6 + up, normal() * speed * 0.6);
    s.g = g; s.life = s.max = life * rand(0.6, 1.1); s.size = size; s.material.color.set(color);
  }
}
const dust = (p) => emit(_va.set(p.pos.x, 0.05, p.pos.z), 6, 0xc8a080, 1.2, -0.5, 0.25, 0.5, 0.2);
function shake(a) { game.shake = Math.max(game.shake, a); }
function slowmo(sc, dur) { game.slowScale = sc; game.slowT = dur; }

// ---------------------------------------------------------------- game setup / flow
function newGame() {
  human.score = 0; cpu.score = 0; cpu.speedMul = diff().speed;
  game = { t: 0, state: 'intro', stateT: 0, offense: human, shake: 0, slowScale: 1, slowT: 0, timeScale: 1, excite: 0.3, lastScorer: null, winner: null, hintT: 10, paused: false, jumboMsg: null, jumboT: 0, roundReported: false, log: [], shotClock: 24, mustClear: false, clearNagT: 0, pendingOver: false };
  popups.length = 0;
  camState.init = false;
  setupCheck(Math.random() < 0.5 ? human : cpu, true);
  game.state = 'intro'; game.stateT = 0;
}
function setupCheck(off, first = false) {
  const def = other(off);
  off.reset(rand(-0.6, 0.6), 8.4, Math.PI); def.reset(off.pos.x * 0.5, 6.9, 0);
  off.hasBall = true; ball.owner = off; ball.state = 'held'; ball.dunk = false; ball.blocked = false;
  game.offense = off; game.shotClock = 24; game.mustClear = false;
  game.state = 'check'; game.stateT = 0;
  popup(off === human ? 'YOUR BALL' : 'CPU BALL', null, { size: 54, color: off === human ? '#7fb2ff' : '#ff7b84', life: 1.2 });
  for (const p of [human, cpu]) animate(p, STEP);
  if (!first) sfx.ui();
}
function grab(p) {
  ball.owner = p; ball.state = 'held'; p.hasBall = true; p.drib = 0.05;
  if (game.offense !== p && game.state === 'play') game.log.push({ e: 'change', who: p.name, t: game.t });
  if (p.state === 'swat' || p.state === 'release') p.set('jump');
  if (game.offense !== p) {
    game.offense = p; game.shotClock = 24;
    if (game.state === 'play') {
      game.mustClear = true;
      popup(p === human ? 'YOUR BALL — TAKE IT BACK' : 'CPU BALL', headPos(p), { size: 26, color: p === human ? '#7fb2ff' : '#ff7b84', life: 1.1 });
    }
  }
}
function headPos(p, extra = 0.5) { return _vc.copy(p.Wj.head).setY(p.Wj.head.y + extra); }
function scored(p, pts) {
  p.score += pts;
  game.log.push({ e: 'make', who: p.name, pts, dunk: ball.dunk, t: game.t });
  game.state = 'scored'; game.stateT = 0; game.lastScorer = p;
  game.excite = 1;
  const clean = !ball.touched && !ball.dunk;
  const label = ball.dunk ? 'SLAM!' : clean ? 'SWISH!' : pts === 3 ? 'FROM DOWNTOWN!' : 'BUCKET!';
  popup(`+${pts}`, _va.set(HOOP.x, RIM_Y + 0.9, HOOP.z), { size: 58, color: '#ffd23f', glow: '#ff8a00', life: 1.3 });
  if (!ball.dunk) popup(label, _va.set(HOOP.x, RIM_Y + 1.5, HOOP.z), { size: 44, color: clean ? '#9dffb0' : '#ffffff', life: 1.3 });
  game.jumboMsg = label; game.jumboT = 2.2;
  emit(_va.set(HOOP.x, RIM_Y - 0.3, HOOP.z), clean ? 30 : 18, clean ? 0xa0ffbc : 0xffd060, 4, 9, 0.09, 0.8, 1.5);
  sfx.swish();
  if (p === human) sfx.cheer(1); else sfx.groan();
  shake(ball.dunk ? 1 : 0.3);
  if (p.score >= WIN_SCORE) game.pendingOver = true;
}
function finishGame() {
  game.state = 'over'; game.stateT = 0;
  game.winner = human.score >= WIN_SCORE ? human : cpu;
  sfx.buzzer();
  if (game.winner === human) sfx.cheer(1.4);
  if (!game.roundReported) { game.roundReported = true; window.MGRounds && MGRounds.end(); }
}

// ---------------------------------------------------------------- intents
const blankIntent = () => ({ mx: 0, mz: 0, sprint: false, shoot: false, shootHeld: true, swat: false, steal: false, fake: false, stepback: false, cross: false, spin: false });
function humanIntent() {
  const I = blankIntent();
  let mx = (keys['arrowright'] || keys['d'] ? 1 : 0) - (keys['arrowleft'] || keys['a'] ? 1 : 0);
  let mz = (keys['arrowdown'] || keys['s'] ? 1 : 0) - (keys['arrowup'] || keys['w'] ? 1 : 0);
  if (stick.active) { mx = (stick.x - stick.ox) / stick.r; mz = (stick.y - stick.oy) / stick.r; }
  const l = Math.hypot(mx, mz); if (l > 1) { mx /= l; mz /= l; }
  if (l < 0.15) { mx = 0; mz = 0; }
  I.mx = mx; I.mz = mz; I.sprint = !!keys['shift'];
  I.shoot = took(' '); I.shootHeld = !!keys[' '];
  // J/K are defence (swat/steal) without the ball and attack moves (crossover/pump fake) with it
  const j = took('j'), k = took('k'), kl = took('l'), ki = took('i');
  if (j) { if (human.hasBall) I.cross = true; else I.swat = true; }
  if (k) { if (human.hasBall) I.fake = true; else I.steal = true; }
  if (kl && human.hasBall) I.spin = true;
  if (ki && human.hasBall) I.stepback = true;
  return I;
}
// what the bot "sees" of the human lags by its reaction time
function recordHistory() { for (const p of [human, cpu]) { (p.hist = p.hist || []).push([p.pos.x, p.pos.z, p.vel.x, p.vel.z]); if (p.hist.length > 90) p.hist.shift(); } }
function seen(p, sec) { const h = p.hist || []; const i = Math.max(0, h.length - 1 - Math.round(sec / STEP)); return h[i] || [p.pos.x, p.pos.z, 0, 0]; }
const autoPlays = (p) => p.cpu || !!window.__hoopHumanBot;

function cpuIntent(c, dt) {
  const I = blankIntent();
  if (game.state !== 'play' || window.__hoopFreezeCpu) return I;
  const moveTo = (x, z, frac = 1, stopR = 0.12) => {
    x = clamp(x, -SIDE_X + 0.4, SIDE_X - 0.4); z = clamp(z, BASE_Z + 0.4, 12.5);
    const dx = x - c.pos.x, dz = z - c.pos.z, d = Math.hypot(dx, dz);
    if (d > stopR) { const s = Math.min(1, d / 0.6) * frac; I.mx = (dx / d) * s; I.mz = (dz / d) * s; }
  };
  if (c.hasBall) cpuOffense(c, I, dt, moveTo);
  else if (ball.owner === other(c)) cpuDefense(c, I, dt, moveTo);
  else cpuLoose(c, I, dt, moveTo);
  return I;
}
function cpuDefense(c, I, dt, moveTo) {
  const D = diff(), ai = c.ai, h = other(c);
  const [hx, hz, hvx, hvz] = seen(h, hoopDist(h.pos.x, h.pos.z) < 4.5 ? D.react * 0.75 : D.react);
  const dH = Math.max(0.3, hoopDist(hx, hz)), nx = (HOOP.x - hx) / dH, nz = (HOOP.z - hz) / dH;
  let cushion = dH > 9 ? 2.3 : dH > THREE_R + 0.5 ? 1.5 : dH > 4.5 ? 1.15 : 0.75;
  if (game.mustClear) cushion = 2.4;
  cushion *= D.cushion;
  let tx = hx + nx * cushion + hvx * 0.12, tz = hz + nz * cushion + hvz * 0.12;
  const myH = hoopDist(c.pos.x, c.pos.z), dist = Math.hypot(h.pos.x - c.pos.x, h.pos.z - c.pos.z);
  const beaten = myH > dH + 0.25 && dist < 3;
  if (beaten) { tx = hx + nx * 0.9; tz = hz + nz * 0.9; I.sprint = true; }
  // contest the shot or fake
  const st = h.state;
  if ((st === 'gather' || st === 'dgather' || st === 'pumpfake') && ai.reactedTo !== h.actionId) {
    ai.reactedTo = h.actionId;
    const fake = st === 'pumpfake';
    if (dist < 2.1) {
      const jumps = fake ? Math.random() < D.bite : Math.random() < 0.72;
      if (jumps) ai.swatAt = game.t + D.react * (st === 'dgather' ? rand(0.3, 0.5) : rand(0.55, 0.8));
      else ai.closeT = 0.8;
    } else if (dist < 4.8 && !fake) ai.closeT = 0.9;
    else if (dist < 4.8 && Math.random() < D.bite) ai.closeT = 0.6;
  }
  if (ai.closeT > 0) {
    ai.closeT -= dt; c.handsUp = 0.25;
    tx = h.pos.x + nx * 0.85; tz = h.pos.z + nz * 0.85; I.sprint = true;
  }
  if (ai.readT > 0) { ai.readT -= dt; tx = ai.readX; tz = ai.readZ; I.sprint = true; }
  moveTo(tx, tz, 1, 0.1);
  if (ai.swatAt > 0 && game.t >= ai.swatAt) { ai.swatAt = -1; I.swat = true; }
  // steal only when the ball is on our side and away from his hand
  if (dist < 1.25 && h.state === 'move' && h.dribTri > 0.35) {
    const bx = ball.pos.x - h.pos.x, bz = ball.pos.z - h.pos.z, exposed = bx * (c.pos.x - h.pos.x) + bz * (c.pos.z - h.pos.z) > 0;
    if (Math.random() < dt * D.steal * (exposed ? 2.2 : 0.35)) I.steal = true;
  }
}
function estMake(dist, open) {
  const base = dist < 2.4 ? 0.8 : dist < 4.5 ? 0.64 : dist < THREE_R ? 0.55 : dist < 8 ? 0.36 : 0.2;
  return base * clamp(0.42 + open * 0.2, 0.42, 1);
}
function cpuOffense(c, I, dt, moveTo) {
  const D = diff(), ai = c.ai, o = other(c);
  const dH = Math.max(0.3, hoopDist(c.pos.x, c.pos.z)), nx = (HOOP.x - c.pos.x) / dH, nz = (HOOP.z - c.pos.z) / dH;
  const dxo = o.pos.x - c.pos.x, dzo = o.pos.z - c.pos.z, dd = Math.hypot(dxo, dzo) || 0.01;
  const inFront = dd < 2.6 && (dxo * nx + dzo * nz) / dd > 0.55;
  const open = (inFront ? dd : 3.3) + (o.grounded ? 0 : 0.8) + (o.state === 'stun' ? 1.5 : 0);
  const px = -nz, pz = nx; // lateral
  const defSide = Math.sign(dxo * px + dzo * pz) || 1;
  if (game.mustClear) {
    ai.act = null;
    const ax = c.pos.x - HOOP.x, az = Math.max(c.pos.z - HOOP.z, 2.5), al = Math.hypot(ax, az);
    moveTo(HOOP.x + (ax / al) * 7.7, HOOP.z + (az / al) * 7.7, 1); I.sprint = true;
    return;
  }
  const start = (act, dur) => { ai.act = act; ai.actT = dur; ai.t0 = game.t; };
  if (!ai.act) {
    ai.think -= dt;
    if (ai.think <= 0) {
      ai.think = rand(0.14, 0.32) / D.iq;
      const urgency = 1 - game.shotClock / 24;
      const three = isThree(c.pos.x, c.pos.z);
      const ev = estMake(dH, open) * (three ? 3 : 2);
      if (dH < 2.4) start(open > 1.0 || Math.random() < 0.45 ? 'shoot' : 'cross', 0.35);
      else if (ev > lerp(1.12, 0.55, urgency) && dH < 9) {
        if (inFront && dd < 1.5 && Math.random() < 0.3 * D.iq) start(Math.random() < 0.5 ? 'fake' : 'stepback', 0.5);
        else start('shoot', 0.3);
      } else if (inFront && dd < 1.8) {
        const r = Math.random();
        start(r < 0.3 ? 'cross' : r < 0.42 && dH < 6.5 ? 'spin' : r < 0.55 ? 'hesi' : r < 0.67 ? 'stepback' : r < 0.82 && dH < 8.5 ? 'fake' : 'reset', 0.6);
      } else if (!inFront || dd > 2.2) start('drive', rand(0.8, 1.6));
      else start('reset', 0.8);
      if (ai.act === 'reset') ai.spot = [rand(-5.5, 5.5), rand(5.5, 8.5)];

    }
  }
  if (ai.act) {
    ai.actT -= dt;
    const el = game.t - ai.t0;
    switch (ai.act) {
      case 'shoot': I.shoot = true; c.relAt = APEX + normal() * D.relSd; ai.act = null; break;
      case 'drive': {
        const side = -defSide;
        const tx = HOOP.x + (c.pos.x - HOOP.x) * 0.15 + px * side * 0.9, tz = HOOP.z + 1.2;
        moveTo(tx, tz, 1); I.sprint = true;
        if (dH < 2.3 || (dH < 4.2 && inFront && dd < 1.2)) { I.shoot = true; c.relAt = APEX + normal() * D.relSd; ai.act = null; }
        break;
      }
      case 'cross': if (el < 0.02) I.cross = true; else if (el > 0.36) start('drive', 0.9); break;
      case 'spin': if (el < 0.02) I.spin = true; else if (el > 0.48) start('drive', 0.9); break;
      case 'hesi': if (el > 0.28) { start('drive', 0.9); } break;
      case 'stepback': if (el < 0.02) I.stepback = true; else if (el > 0.32) { ai.act = null; if (estMake(dH, open) > 0.3) start('shoot', 0.3); } break;
      case 'fake': if (el < 0.02) I.fake = true; else if (el > 0.5) { ai.act = null; if (!o.grounded || o.state === 'land') start('drive', 1.0); else if (open > 1.4) start('shoot', 0.3); } break;
      case 'reset': moveTo(ai.spot[0], ai.spot[1], 0.8); break;
    }
    if (ai.act && ai.actT <= 0 && ai.act !== 'shoot') ai.act = null;
  }
  if (game.shotClock < 2.2 && c.state === 'move' && !ai.act) { I.shoot = true; c.relAt = APEX + normal() * D.relSd; }
}
function predictLanding(out) {
  if (hoopDist(ball.pos.x, ball.pos.z) < 0.7 && ball.pos.y > 2.6) return out.set(HOOP.x, 0, HOOP.z + 0.9);
  const y = ball.pos.y, vy = ball.vel.y;
  const t = y > 2.1 ? (vy + Math.sqrt(vy * vy + 2 * BG * (y - 2.1))) / BG : 0.15;
  return out.set(ball.pos.x + ball.vel.x * t, 0, ball.pos.z + ball.vel.z * t);
}
const _pl = new V3();
function cpuLoose(c, I, dt, moveTo) {
  const ai = c.ai, h = other(c);
  if (ball.state === 'shot' && ball.shooter === h && !ball.touched && ai.boxT < 0.8) {
    ai.boxT += dt;
    const dH = Math.max(0.3, hoopDist(h.pos.x, h.pos.z));
    moveTo(h.pos.x + ((HOOP.x - h.pos.x) / dH) * 0.75, h.pos.z + ((HOOP.z - h.pos.z) / dH) * 0.75, 1);
    return;
  }
  predictLanding(_pl);
  moveTo(_pl.x, _pl.z, 1, 0.05); I.sprint = true;
  const hd = Math.hypot(ball.pos.x - c.pos.x, ball.pos.z - c.pos.z);
  if (hd < 0.8 && ball.pos.y > 2.2 && ball.pos.y < 3.4 && ball.vel.y < 1.5 && c.grounded) I.shoot = true;
}

// ---------------------------------------------------------------- player update
function startAction(p) {
  const I = p.in;
  if (p.state !== 'move' || !p.grounded) return;
  if (I.shoot) {
    if (p.hasBall) {
      if (game.mustClear) { if (!autoPlays(p) && game.clearNagT <= 0) { popup('TAKE IT BACK!', headPos(p), { size: 30, color: '#ffd27d', life: 0.9 }); game.clearNagT = 1; } return; }
      const dH = hoopDist(p.pos.x, p.pos.z);
      p.set(dH < 2.35 && dH > 0.5 ? 'dgather' : 'gather');
      if (p.state === 'dgather') sfx.squeak();
      p.takeoffSpeed = Math.hypot(p.vel.x, p.vel.z);
      p.actionId = ++actionCounter;
    } else jumpUp(p, 0.97, 'jump');
  } else if (I.swat && !p.hasBall) {
    jumpUp(p, 0.93, 'swat'); p.swatHit = false; p.whooshed = false;
    { const o = other(p), dx = o.pos.x - p.pos.x, dz = o.pos.z - p.pos.z, d = Math.hypot(dx, dz) || 1;
      const lunge = ball.owner === o || (ball.state === 'shot' && !ball.owner) ? clamp(d * 1.7, 0.9, 2.5) : 0.9;
      if (d < 3) { p.vel.x = (dx / d) * lunge; p.vel.z = (dz / d) * lunge; p.yaw = Math.atan2(dx, dz); } else { p.vel.x += p.fx * 0.9; p.vel.z += p.fz * 0.9; } }
  } else if (I.cross && p.hasBall) {
    startCross(p);
  } else if (I.spin && p.hasBall) {
    startSpin(p);
  } else if (I.fake && p.hasBall) {
    p.set('pumpfake'); p.actionId = ++actionCounter;
  } else if (I.steal && !p.hasBall && p.cool <= 0) {
    p.set('steal'); p.vel.x = p.fx * 2.2; p.vel.z = p.fz * 2.2; p.stealDone = false; p.cool = 0.8;
  } else if (I.stepback && p.hasBall) {
    const dH = Math.max(0.3, hoopDist(p.pos.x, p.pos.z));
    p.set('stepback'); p.vel.x = -((HOOP.x - p.pos.x) / dH) * 4.6; p.vel.z = -((HOOP.z - p.pos.z) / dH) * 4.6; sfx.squeak();
  }
}
// burst direction: the stick/keys if pushed, else sideways toward the new ball hand, a little toward the hoop
function moveDir(p, side, fwd) {
  const I = p.in, l = Math.hypot(I.mx || 0, I.mz || 0);
  if (l > 0.3) return [I.mx / l, I.mz / l];
  const dH = Math.max(0.3, hoopDist(p.pos.x, p.pos.z)), hx = (HOOP.x - p.pos.x) / dH, hz = (HOOP.z - p.pos.z) / dH;
  // R (viewer-right of someone facing the hoop) = (-hz, hx)
  const x = -hz * side + hx * fwd, z = hx * side + hz * fwd, n = Math.hypot(x, z);
  return [x / n, z / n];
}
function ankleCheck(p, dirx, dirz, base) {
  const o = other(p);
  if (!autoPlays(o) || !o.grounded || o.state !== 'move' || !o.defending) return;
  const d = Math.hypot(o.pos.x - p.pos.x, o.pos.z - p.pos.z);
  if (d > 2.2) return;
  const lean = (o.vel.x * dirx + o.vel.z * dirz) < -1.0; // he was sliding the other way
  const chance = base * [1.5, 1, 0.55][diffIdx] * (lean ? 2.2 : 1) * (1.4 - d / 2);
  if (Math.random() < chance) {
    o.stunLen = 0.65; o.set('stun'); o.vel.x = -dirx * 1.5; o.vel.z = -dirz * 1.5;
    popup('ANKLES!', headPos(o, 0.6), { size: 44, color: '#ff9bf0', glow: '#d600ff', life: 1.2 });
    game.excite = 1; sfx.cheer(0.7); slowmo(0.4, 0.3);
    game.log.push({ e: 'ankles', who: p.name, t: game.t });
  }
}
function startCross(p) {
  p.set('cross'); p.dribFrom = p.dribSide; p.dribTo = -p.dribSide; p.crossing = false;
  const [x, z] = moveDir(p, p.dribTo, 0.45);
  p.moveX = x; p.moveZ = z; p.forceSide = p.dribTo; p.forceT = 1.3;
  p.actionId = ++actionCounter;
  sfx.squeak(); sfx.dribble(0.7);
  ankleCheck(p, x, z, 0.2);
}
function startSpin(p) {
  const o = other(p), dH = Math.max(0.3, hoopDist(p.pos.x, p.pos.z));
  const lx = (o.pos.x - p.pos.x) * (-(HOOP.z - p.pos.z) / dH) + (o.pos.z - p.pos.z) * ((HOOP.x - p.pos.x) / dH);
  const side = lx > 0 ? -1 : 1; // spin away from the defender's side
  p.set('spin'); p.spinSide = side; p.spinYaw0 = p.yaw;
  const [x, z] = moveDir(p, side * 0.8, 1);
  p.moveX = x; p.moveZ = z; p.dribSide = side; p.forceSide = side; p.forceT = 1.0;
  p.actionId = ++actionCounter;
  sfx.whoosh(); sfx.squeak();
  p.spinRead = false;
  const od = Math.hypot(o.pos.x - p.pos.x, o.pos.z - p.pos.z);
  if (autoPlays(o) && o.defending && o.grounded && od < 2.1 && Math.random() < [0.2, 0.4, 0.6][diffIdx]) {
    p.spinRead = true; o.ai.readT = 0.5; o.ai.readX = p.pos.x + x * 1.6; o.ai.readZ = p.pos.z + z * 1.6; // he reads it and cuts off the lane
  } else ankleCheck(p, x, z, 0.15);
}
function jumpUp(p, mult, state) { p.vel.y = JUMP_V * mult; p.grounded = false; p.air = 0; p.set(state); p.sqV -= 1.6; dust(p); }
function yawTo(p, x, z) { return Math.atan2(x - p.pos.x, z - p.pos.z); }
function updatePlayer(p, dt) {
  p.st += dt; p.cool -= dt; if (p.handsUp > 0) p.handsUp -= dt;
  const I = p.in;
  p.defending = !p.hasBall && ball.owner && ball.owner !== p && (game.state === 'play' || game.state === 'check');
  const spd = Math.hypot(p.vel.x, p.vel.z);
  if (p.grounded) {
    if (p.state === 'move') {
      let sp = p.hasBall ? 5.0 : p.defending ? 4.95 : I.sprint ? 7.0 : 6.0;
      if (p.defending && I.sprint) sp = 6.2;
      if (p.hasBall && p.protect > 0.5) sp *= 0.86;
      sp *= p.speedMul;
      const active = game.state === 'play';
      const tx = active ? I.mx * sp : 0, tz = active ? I.mz * sp : 0;
      const dvx = tx - p.vel.x, dvz = tz - p.vel.z, dl = Math.hypot(dvx, dvz);
      const acc = (tx * p.vel.x + tz * p.vel.z > 0 && Math.hypot(tx, tz) > spd ? 20 : 28) * dt;
      if (dl > acc) { p.vel.x += (dvx / dl) * acc; p.vel.z += (dvz / dl) * acc; } else { p.vel.x = tx; p.vel.z = tz; }
      if (spd > 3.5 && (tx * p.lastMoveX + tz * p.lastMoveZ) < -0.3 * spd * Math.hypot(tx, tz) && p.squeakT <= 0) { sfx.squeak(); p.squeakT = 0.3; dust(p); }
      p.lastMoveX = p.vel.x; p.lastMoveZ = p.vel.z;
      if (active) startAction(p);
    } else {
      const dec = (p.state === 'steal' ? 6 : p.state === 'stepback' ? 4 : p.state === 'cross' || p.state === 'spin' ? 0 : 18) * dt;
      const l = Math.hypot(p.vel.x, p.vel.z);
      if (l > dec) { p.vel.x -= (p.vel.x / l) * dec; p.vel.z -= (p.vel.z / l) * dec; } else { p.vel.x = 0; p.vel.z = 0; }
      if (p.state === 'gather' && p.st >= 0.1) {
        p.vel.y = JUMP_V; p.grounded = false; p.air = 0; p.vel.x *= 0.25; p.vel.z *= 0.25; p.takeoffPos.copy(p.pos); p.set('shoot'); p.sqV -= 2; dust(p);
      } else if (p.state === 'dgather' && p.st >= 0.11) {
        p.vel.y = DUNK_V; p.grounded = false; p.air = 0; p.takeoffPos.copy(p.pos);
        const dH = Math.max(0.3, hoopDist(p.pos.x, p.pos.z));
        const tx = HOOP.x + ((p.pos.x - HOOP.x) / dH) * 0.55, tz = HOOP.z + ((p.pos.z - HOOP.z) / dH) * 0.55;
        p.vel.x = (tx - p.pos.x) / DUNK_APEX; p.vel.z = (tz - p.pos.z) / DUNK_APEX;
        p.set('dunk'); p.sqV -= 2.4; dust(p); sfx.whoosh();
        { const o = other(p), ox = o.pos.x - p.pos.x, oz = o.pos.z - p.pos.z, od = Math.hypot(ox, oz) || 0.01;
          const toward = (ox * (HOOP.x - p.pos.x) + oz * (HOOP.z - p.pos.z)) / (od * dH);
          p.dunkContest = od < 1.5 && (toward > 0.3 || od < 0.75) ? (1 - od / 1.5) * (o.grounded ? 0.85 : 1.15) : od < 1.1 ? (1 - od / 1.5) * 0.6 : 0; }
      } else if (p.state === 'land' && p.st >= 0.17) p.set('move');
      else if (p.state === 'steal' && p.st >= 0.34) { if (!p.stealDone) { p.stunLen = 0.3; p.set('stun'); } else if (p.state === 'steal') p.set('move'); }
      else if (p.state === 'stun' && p.st >= p.stunLen) { p.stunLen = 0.42; p.set('move'); }
      else if (p.state === 'pumpfake' && p.st >= 0.42) p.set('move');
      else if (p.state === 'stepback' && p.st >= 0.26) p.set('move');
      else if (p.state === 'cross') {
        const u = p.st / 0.34, sp = 6.2 * p.speedMul * (u < 0.15 ? 0.6 + u * 2.6 : 1 - (u - 0.15) * 0.35);
        p.vel.x = p.moveX * sp; p.vel.z = p.moveZ * sp;
        if (p.st >= 0.34) { p.dribSide = p.dribTo; p.drib = Math.floor(p.drib) + 0.7; p.set('move'); }
      } else if (p.state === 'spin') {
        const sp = 5.4 * p.speedMul * (p.st < 0.08 ? 0.6 : 1);
        p.vel.x = p.moveX * sp; p.vel.z = p.moveZ * sp;
        if (p.st >= 0.46) { p.drib = Math.floor(p.drib) + 0.7; p.set('move'); }
      }
    }
    p.squeakT -= dt;
  } else {
    p.air += dt;
    if (p.state === 'hang') {
      _vd.set(p.pos.x - HOOP.x, 0, p.pos.z - HOOP.z); if (_vd.lengthSq() < 1e-4) _vd.set(0, 0, 1); _vd.normalize();
      const tx = HOOP.x + _vd.x * (RIM_R + 0.36), tz = HOOP.z + _vd.z * (RIM_R + 0.36);
      p.pos.x = lerp(p.pos.x, tx, 0.25); p.pos.z = lerp(p.pos.z, tz, 0.25); p.pos.y = lerp(p.pos.y, RIM_Y + rimDip - 2.33, 0.25);
      p.vel.set(0, 0, 0);
      if (p.st > 0.55) { p.set('jump'); p.vel.set(_vd.x * 1.2, 0, _vd.z * 1.2); }
    } else {
      p.vel.y -= G * dt; p.pos.y += p.vel.y * dt;
      if (p.state === 'shoot' && p.hasBall) {
        const want = autoPlays(p) ? p.air >= p.relAt : !I.shootHeld;
        if (want || p.vel.y < -JUMP_V * 0.8) releaseShot(p);
      }
      if (p.state === 'dunk' && p.hasBall && p.air >= DUNK_APEX) doSlam(p);
      if (p.state === 'swat' && !p.whooshed && p.st > 0.1) { p.whooshed = true; sfx.whoosh(); }
    }
    if (p.pos.y <= 0 && p.vel.y <= 0) land(p);
  }
  if (p.state !== 'hang') { p.pos.x += p.vel.x * dt; p.pos.z += p.vel.z * dt; }
  p.pos.x = clamp(p.pos.x, -SIDE_X + 0.2, SIDE_X - 0.2); p.pos.z = clamp(p.pos.z, BASE_Z + 0.25, 13);
  // protect the dribble when the defender is in front, and keep the ball on the far side
  if (p.forceT > 0) { p.forceT -= dt; if (p.forceT <= 0) p.forceSide = 0; }
  { const o = other(p); let want = 0;
    if (p.hasBall && p.state === 'move') {
      const dx = o.pos.x - p.pos.x, dz = o.pos.z - p.pos.z, d = Math.hypot(dx, dz);
      if (o.grounded && d < 1.7 && (dx * p.fx + dz * p.fz) > -0.2 * d) want = 1;
      const lx = dx * -p.fz + dz * p.fx;
      p.wantSide = p.forceSide || (d < 3 ? (lx > 0 ? -1 : 1) : p.dribSide);
    }
    p.protect = approach(p.protect, want, dt * 5); }
  // facing
  let ty = p.yaw;
  if (p.grounded && p.state === 'move') {
    if (p.hasBall) {
      ty = spd > 1.5 ? Math.atan2(p.vel.x, p.vel.z) : yawTo(p, HOOP.x, HOOP.z);
      if (p.protect > 0.5 && spd < 2.5 && !p.crossing) { const o = other(p); ty = yawTo(p, o.pos.x, o.pos.z) - p.dribSide * 1.1; } // shoulder into the defender
    }
    else if (p.defending) ty = yawTo(p, ball.owner.pos.x, ball.owner.pos.z);
    else if (spd > 1.5) ty = Math.atan2(p.vel.x, p.vel.z);
    else ty = yawTo(p, ball.pos.x, ball.pos.z);
    if (p.hasBall && spd > 1.5) { const toH = yawTo(p, HOOP.x, HOOP.z); if (Math.abs(angDiff(toH, ty)) > 2.2) ty = toH; } // backpedal facing the hoop
  } else if (['gather', 'dgather', 'pumpfake', 'stepback'].includes(p.state) || (p.state === 'shoot' && p.air < 0.1) || p.state === 'dunk') ty = yawTo(p, HOOP.x, HOOP.z);
  else if (p.state === 'steal' && p.st < 0.1) ty = yawTo(p, other(p).pos.x, other(p).pos.z);
  else if (p.state === 'hang') ty = yawTo(p, HOOP.x, HOOP.z);
  else if (p.state === 'cross') ty = yawTo(p, HOOP.x, HOOP.z) + angDiff(yawTo(p, HOOP.x, HOOP.z), Math.atan2(p.moveX, p.moveZ)) * 0.45;
  if (p.state === 'spin') ty = p.spinYaw0 - p.spinSide * TAU * easeInOut(clamp(p.st / 0.44, 0, 1));
  if (p.state === 'spin') { p.yaw += angDiff(p.yaw, ty); p.yawV = 0; }
  else { const k = p.grounded ? 190 : 50, c = 2 * Math.sqrt(k) * 0.95; p.yawV = (p.yawV || 0) + (k * angDiff(p.yaw, ty) - c * (p.yawV || 0)) * dt; p.yaw += p.yawV * dt; }
  p.fx = Math.sin(p.yaw); p.fz = Math.cos(p.yaw);
  // cycles
  const stride = strideOf(p);
  p.phase += (dt * spd) / (stride * 0.637);
  if (p.hasBall && p.grounded && p.state === 'move') {
    const before = p.drib;
    p.drib += dt * ((spd > 0.5 ? 2.9 : 2.2) + p.protect * 0.8 + (p.crossing ? 0.6 : 0));
    const fb = before % 1, fa = p.drib % 1;
    if (fb < 0.5 && fa >= 0.5) {
      sfx.dribble(0.8);
      if (!p.crossing && p.wantSide && p.wantSide !== p.dribSide) { p.crossing = true; p.dribFrom = p.dribSide; p.dribTo = p.wantSide; }
    }
    if (fa < fb) { if (p.crossing) { p.dribSide = p.dribTo; p.crossing = false; p.forceSide = 0; } }
  } else if (!p.hasBall) { p.crossing = false; }
}
function land(p) {
  p.pos.y = 0; p.vel.y = 0; p.grounded = true; p.air = 0;
  p.sqV += 2.4; dust(p);
  if (p.hasBall && p.state === 'shoot') releaseShot(p);
  if (game.state === 'scored' || game.state === 'over') p.set(celebrationFor(p)); else p.set('land');
}
function celebrationFor(p) { const win = game.state === 'over' ? game.winner === p : game.lastScorer === p; return win ? 'celebrate' : 'dejected'; }
function collidePlayers() {
  const a = human, b = cpu;
  if (Math.abs(a.pos.y - b.pos.y) > 0.9 || a.state === 'hang' || b.state === 'hang') return;
  const dx = b.pos.x - a.pos.x, dz = b.pos.z - a.pos.z, d = Math.hypot(dx, dz), minD = (a.state === 'spin' && !a.spinRead) || (b.state === 'spin' && !b.spinRead) ? 0.42 : 0.62;
  if (d >= minD || d < 1e-4) return;
  const nx = dx / d, nz = dz / d, over = minD - d;
  // a defender who is set in his stance holds his ground: the ball handler takes most of the bump
  const setA = a.defending && a.grounded && a.state === 'move', setB = b.defending && b.grounded && b.state === 'move';
  const wa = setA ? 0.25 : setB ? 0.75 : 0.5, wb = 1 - wa;
  a.pos.x -= nx * over * wa; a.pos.z -= nz * over * wa; b.pos.x += nx * over * wb; b.pos.z += nz * over * wb;
  const rv = (b.vel.x - a.vel.x) * nx + (b.vel.z - a.vel.z) * nz;
  if (rv < 0) { a.vel.x += nx * rv * wa; a.vel.z += nz * rv * wa; b.vel.x -= nx * rv * wb; b.vel.z -= nz * rv * wb; }
}

// ---------------------------------------------------------------- shooting
function releaseShot(p) {
  const opp = other(p);
  p.hasBall = false; p.set('release');
  const v = Math.abs(p.vel.y);
  let grade, col;
  if (v < 0.8) { grade = 'PERFECT'; col = '#7dffa0'; }
  else if (v < 1.9) { grade = 'GOOD'; col = '#d7ff7d'; }
  else if (v < 3.2) { grade = p.vel.y > 0 ? 'EARLY' : 'LATE'; col = '#ffd27d'; }
  else { grade = p.vel.y > 0 ? 'WAY EARLY' : 'WAY LATE'; col = '#ff8a7d'; }
  const from = ball.pos.clone();
  const dist = Math.hypot(HOOP.x - from.x, HOOP.z - from.z);
  // contest: defender between shooter and hoop and close
  let contest = 0;
  const ox = opp.pos.x - p.pos.x, oz = opp.pos.z - p.pos.z, od = Math.hypot(ox, oz) || 0.01;
  const cosA = (ox * (HOOP.x - p.pos.x) + oz * (HOOP.z - p.pos.z)) / (od * Math.max(dist, 0.01));
  if (p.bothered) { contest = Math.max(contest, p.bothered); p.bothered = 0; }
  if (od < 1.9 && (cosA > 0.6 || od < 0.8)) {
    const up = opp.state === 'swat' || opp.state === 'jump' ? 1 : opp.handsUp > 0 ? 0.75 : opp.defending ? 0.45 : 0.2;
    contest = Math.max(contest, (1 - od / 1.9) * up);
  }
  // miss model in metres at the rim: depth (short/long) and side-to-side
  let sd = { PERFECT: 0.02, GOOD: 0.05 }[grade] || (grade.startsWith('WAY') ? 0.13 : 0.07);
  let shortBias = 0, angMul = 1;
  if (grade === 'LATE') shortBias = -0.08; if (grade === 'WAY LATE') shortBias = -0.18;
  if (grade === 'EARLY') angMul = 0.95; if (grade === 'WAY EARLY') angMul = 0.9;
  sd += dist * 0.012 + contest * 0.07 + clamp(p.takeoffSpeed / 4.5, 0, 1) * 0.04;
  if (autoPlays(p)) sd *= diff().spread;
  const rx = (HOOP.x - from.x) / Math.max(dist, 0.01), rz = (HOOP.z - from.z) / Math.max(dist, 0.01);
  const eD = normal() * sd + shortBias, eL = normal() * sd * 0.8;
  const tx = HOOP.x + rx * eD - rz * eL, tz = HOOP.z + rz * eD + rx * eL;
  const td = Math.hypot(tx - from.x, tz - from.z);
  const peakY = Math.max(from.y, RIM_Y) + 0.7 + dist * 0.12;
  const vy0 = Math.sqrt(2 * BG * (peakY - from.y)) * angMul;
  const tUp = vy0 / BG, top = from.y + (vy0 * vy0) / (2 * BG);
  const tDown = Math.sqrt((2 * Math.max(0.05, top - (RIM_Y + 0.02))) / BG);
  const vh = td / (tUp + tDown), dir = Math.atan2(tx - from.x, tz - from.z);
  ball.vel.set(Math.sin(dir) * vh, vy0, Math.cos(dir) * vh);
  _va.set(Math.sin(dir), 0, Math.cos(dir)); ball.w.crossVectors(_up, _va).multiplyScalar(-14);
  ball.owner = null; ball.state = 'shot'; ball.shooter = p; ball.touched = false; ball.dunk = false; ball.blocked = false;
  ball.value = isThree(p.takeoffPos.x, p.takeoffPos.z) ? 3 : 2;
  ball.noGrabP = p; ball.noGrabT = 9;
  human.ai.boxT = 0; cpu.ai.boxT = 0;
  game.lastShot = { grade, contest, dist, sd };
  game.log.push({ e: 'shot', who: p.name, grade, contest: +contest.toFixed(2), dist: +dist.toFixed(1), value: ball.value, t: game.t });
  if (!p.cpu || grade === 'PERFECT') popup(grade, headPos(p, 0.75), { size: grade === 'PERFECT' ? 34 : 26, color: col, life: 0.9, glow: grade === 'PERFECT' ? '#2bff6a' : null });
  if (contest > 0.5 && !p.cpu) popup('CONTESTED', headPos(p, 0.45), { size: 18, color: '#ffb3b3', life: 0.8 });
  if (grade === 'PERFECT') { sfx.perfect(); emit(from, 12, 0x8cffaa, 2.5, 4, 0.07, 0.5, 0.5); slowmo(0.45, 0.22); }
  sfx.whoosh();
}
function doSlam(p) {
  p.hasBall = false;
  if (Math.random() < (p.dunkContest || 0) * 0.7) {
    // forced off the rim
    _vd.set(p.pos.x - HOOP.x, 0, p.pos.z - HOOP.z).normalize();
    ball.owner = null; ball.state = 'loose'; ball.touched = true; ball.dunk = false; ball.blocked = false;
    ball.pos.set(HOOP.x + _vd.x * (RIM_R + 0.05), RIM_Y + 0.16, HOOP.z + _vd.z * (RIM_R + 0.05));
    ball.vel.set(_vd.x * rand(1.5, 3) + normal() * 0.8, rand(2, 3.5), _vd.z * rand(1.5, 3) + normal() * 0.8);
    ball.noGrabP = p; ball.noGrabT = 0.3;
    rimV -= 1.2; sfx.clang(1); shake(0.5);
    p.set('jump'); p.vel.set(_vd.x * 1.5, 0, _vd.z * 1.5);
    popup('OFF THE RIM!', _va.set(HOOP.x, RIM_Y + 1.1, HOOP.z), { size: 40, color: '#ffb36b', life: 1.1 });
    game.log.push({ e: 'dunkmiss', who: p.name, t: game.t });
    return;
  }
  ball.owner = null; ball.state = 'shot'; ball.shooter = p; ball.dunk = true; ball.touched = true; ball.value = 2; ball.blocked = false;
  _vd.set(p.pos.x - HOOP.x, 0, p.pos.z - HOOP.z).normalize();
  ball.pos.set(HOOP.x + _vd.x * 0.05, RIM_Y + 0.2, HOOP.z + _vd.z * 0.05); ball.vel.set(-_vd.x * 0.2, -6, -_vd.z * 0.2);
  ball.noGrabP = p; ball.noGrabT = 9;
  game.log.push({ e: 'dunk', who: p.name, t: game.t });
  p.set('hang'); p.vel.set(0, 0, 0);
  rimV -= 1.6; shake(1.2); slowmo(0.3, 0.35);
  sfx.slam(); emit(_va.set(HOOP.x, RIM_Y, HOOP.z), 30, 0xffc050, 4.5, 9, 0.09, 0.8, 1);
  popup('SLAM!', _va.set(HOOP.x, RIM_Y + 1.3, HOOP.z), { size: 72, color: '#ffd23f', glow: '#ff5a00', life: 1.4 });
}

// ---------------------------------------------------------------- steals + blocks
function segDist(P, A, B) {
  _va.subVectors(B, A); const l = _va.lengthSq();
  const u = l ? clamp(_vb.subVectors(P, A).dot(_va) / l, 0, 1) : 0;
  return _vb.copy(A).addScaledVector(_va, u).distanceTo(P);
}
function stealContact(p) {
  const o = other(p);
  if (ball.owner !== o) return;
  const hand = p.Wj[p.stealHand || 'handR'];
  const secured = o.state === 'cross' ? o.dribTri < 0.35 : o.state !== 'move' || o.dribTri < 0.25;
  // is his body between my shoulder and the ball?
  const myShoulder = p.Wj[p.stealHand === 'handL' ? 'shL' : 'shR'];
  _vc.lerpVectors(o.Wj.hip, o.Wj.sh, 0.3);
  const shielded = segDist(_vc, myShoulder, ball.pos) < 0.13;
  const touch = hand.distanceTo(ball.pos) < BALL_R + (shielded ? 0.12 : 0.09);
  if (touch && (!shielded || Math.random() < 0.15)) {
    p.stealDone = true;
    if (secured && Math.random() > 0.15) { sfx.dribble(0.3); return; }
    if (!shielded && Math.random() > 0.45) {
      sfx.dribble(0.3);
      if (Math.random() < 0.3) { reachFoul(p); return; }
      popup('ALMOST!', headPos(p), { size: 22, color: '#cfe', life: 0.6 }); return;
    }
    o.hasBall = false; ball.owner = null; ball.state = 'loose';
    _va.subVectors(p.pos, o.pos).setY(0).normalize();
    ball.vel.set(_va.x * rand(1.2, 2.8) + normal() * 0.8, rand(2.5, 4), _va.z * rand(1.2, 2.8) + normal() * 0.8);
    ball.w.set(normal() * 10, normal() * 10, normal() * 10);
    ball.noGrabP = o; ball.noGrabT = 0.35; ball.touched = true;
    o.stunLen = 0.3; o.set('stun');
    game.log.push({ e: 'steal', who: p.name, t: game.t });
    popup('POKED LOOSE!', headPos(p), { size: 36, color: '#7dffe0', glow: '#00c8a0', life: 1 });
    sfx.steal(); game.excite = Math.max(game.excite, 0.6); slowmo(0.5, 0.15);
    return;
  }
  if (p.st > 0.1) {
    const dHand = o.hasBallLocal ? Math.min(hand.distanceTo(o.Wj.handL), hand.distanceTo(o.Wj.handR)) : 9;
    if (segDist(hand, o.Wj.hip, o.Wj.sh) < 0.24 || dHand < 0.1) {
      p.stealDone = true;
      if (Math.random() > 0.25) { p.stunLen = 0.35; p.set('stun'); return; }
      reachFoul(p);
    }
  }
}
function reachFoul(p) {
  p.stealDone = true; p.stunLen = 0.75; p.set('stun');
  game.shotClock = Math.max(game.shotClock, 14);
  game.log.push({ e: 'foul', who: p.name, t: game.t });
  popup('REACH-IN FOUL!', headPos(p), { size: 32, color: '#ffd27d', glow: '#ff9a00', life: 1.1 });
  sfxWhistle();
}
function block(swatter, fromHands) {
  const victim = other(swatter);
  if (fromHands) { victim.hasBall = false; if (['dunk', 'shoot', 'pumpfake', 'gather', 'dgather'].includes(victim.state)) { if (victim.grounded) victim.set('stun'); else victim.set('jump'); } }
  ball.owner = null; ball.state = 'loose'; ball.blocked = true; ball.touched = true;
  ball.vel.set(swatter.fx * rand(3.5, 5.5) + normal() * 1.2, rand(1.5, 3.5), swatter.fz * rand(3.5, 5.5) + normal() * 1.2);
  ball.w.set(normal() * 20, normal() * 20, normal() * 20);
  ball.noGrabP = victim; ball.noGrabT = 0.5;
  swatter.swatHit = true;
  game.log.push({ e: 'block', who: swatter.name, held: fromHands, t: game.t });
  popup(Math.random() < 0.5 ? 'REJECTED!' : 'GET THAT OUTTA HERE!', _va.copy(ball.pos).setY(ball.pos.y + 0.6), { size: 46, color: '#ff6b6b', glow: '#ff0040', life: 1.3 });
  emit(ball.pos, 24, 0xff7878, 4, 9, 0.08, 0.7, 1);
  sfx.block(); shake(0.9); slowmo(0.22, 0.45);
  game.excite = 1; game.jumboMsg = 'BLOCKED!'; game.jumboT = 1.8;
  if (swatter === human) sfx.cheer(0.9);
}

// ---------------------------------------------------------------- ball update
const _n = new V3();
function rimHit(strength) {
  if (!ball.touched) ball.touched = true;
  if (ball.state === 'shot') { game.shotClock = 24; ball.noGrabT = Math.min(ball.noGrabT, 0); }
  if (strength > 0.6) { sfx.clang(clamp(strength / 4, 0.3, 1)); emit(ball.pos, 3, 0xffaa60, 1.5, 9, 0.05, 0.3, 0.5); }
  rimV -= strength * 0.05;
}
function collideSphere(px, py, pz, r, onHit) {
  _n.set(ball.pos.x - px, ball.pos.y - py, ball.pos.z - pz);
  const d = _n.length(), min = BALL_R + r;
  if (d >= min || d < 1e-5) return;
  _n.multiplyScalar(1 / d);
  ball.pos.set(px, py, pz).addScaledVector(_n, min);
  const vn = ball.vel.dot(_n);
  if (vn < 0) {
    ball.vel.addScaledVector(_n, -vn); ball.vel.multiplyScalar(0.84); ball.vel.addScaledVector(_n, -vn * 0.55);
    ball.w.multiplyScalar(0.6);
    onHit(-vn);
  }
}
function updateBall(dt) {
  ball.noGrabT -= dt;
  if (ball.owner) {
    const p = ball.owner;
    if (p.hasBallLocal) {
      p.toWorld(p.ballLocal, _va);
      ball.vel.subVectors(_va, ball.pos).multiplyScalar(1 / dt);
      ball.pos.copy(_va);
    }
    ball.w.set(p.vel.z, 0, -p.vel.x).multiplyScalar(1 / BALL_R * 0.5);
    return;
  }
  ball.prevY = ball.pos.y;
  ball.vel.y -= BG * dt;
  ball.pos.addScaledVector(ball.vel, dt);
  // rim: nearest point on the ring
  const dx = ball.pos.x - HOOP.x, dz = ball.pos.z - HOOP.z, hd = Math.hypot(dx, dz);
  if (hd > 1e-4 && Math.abs(ball.pos.y - RIM_Y) < 0.3 && hd < RIM_R + 0.3) collideSphere(HOOP.x + (dx / hd) * RIM_R, RIM_Y + rimDip, HOOP.z + (dz / hd) * RIM_R, RIM_TUBE, rimHit);
  // bracket (rim to board)
  if (Math.abs(ball.pos.x) < 0.25 && ball.pos.z < -RIM_R + 0.1) collideSphere(0, RIM_Y, clamp(ball.pos.z, BOARD_Z, -RIM_R), 0.02, rimHit);
  // backboard
  if (ball.pos.z - BALL_R < BOARD_Z && ball.pos.z > BOARD_Z - 0.25 && Math.abs(ball.pos.x) < BOARD_W / 2 + 0.05 && ball.pos.y > BOARD_BOT - 0.05 && ball.pos.y < BOARD_TOP + 0.05 && ball.vel.z < 0) {
    ball.pos.z = BOARD_Z + BALL_R; ball.vel.z = -ball.vel.z * 0.62; ball.vel.x *= 0.88; ball.vel.y *= 0.92;
    if (!ball.touched) ball.touched = true;
    if (ball.state === 'shot') { game.shotClock = 24; ball.noGrabT = Math.min(ball.noGrabT, 0); }
    sfx.board(); shake(0.08);
  }
  // score
  if (ball.prevY > RIM_Y && ball.pos.y <= RIM_Y && ball.vel.y < 0 && hd < RIM_R - BALL_R * 0.3 && ball.state === 'shot' && !ball.blocked && game.state === 'play') {
    scored(ball.shooter, ball.value);
    ball.state = 'loose';
  }
  // floor
  if (ball.pos.y < BALL_R) {
    ball.pos.y = BALL_R;
    if (ball.vel.y < -0.6) {
      if (ball.state === 'shot' && !ball.touched && game.state === 'play') popup('AIR BALL', _va.copy(ball.pos).setY(1.2), { size: 30, color: '#cccccc', life: 1 });
      sfx.dribble(clamp(-ball.vel.y / 7, 0.15, 1));
      ball.vel.y = -ball.vel.y * 0.72;
      // spin grips the floor: backspin kicks the ball back
      const cx = ball.vel.x + (ball.w.z * BALL_R), cz = ball.vel.z - (ball.w.x * BALL_R);
      ball.vel.x -= cx * 0.3; ball.vel.z -= cz * 0.3;
      ball.w.multiplyScalar(0.35);
    } else { ball.vel.y = 0; ball.vel.x *= 0.985; ball.vel.z *= 0.985; ball.w.set(ball.vel.z, 0, -ball.vel.x).multiplyScalar(1 / BALL_R); }
    if (ball.state === 'shot') { ball.state = 'loose'; ball.noGrabT = Math.min(ball.noGrabT, 0); }
  }
  // walls of the play area
  if (Math.abs(ball.pos.x) > SIDE_X + 1.2) { ball.pos.x = Math.sign(ball.pos.x) * (SIDE_X + 1.2); ball.vel.x *= -0.5; }
  if (ball.pos.z > 13.5) { ball.pos.z = 13.5; ball.vel.z *= -0.5; }
  if (ball.pos.z < -2.5) { ball.pos.z = -2.5; ball.vel.z = Math.abs(ball.vel.z) * 0.5; }
  if (ball.vel.length() < 0.4 && ball.pos.y > RIM_Y - 0.1 && hd < RIM_R + 0.2) { ball.restT += dt; if (ball.restT > 0.6) { ball.vel.set(normal(), 0.2, normal()); ball.restT = 0; } } else ball.restT = 0;
}
function canGrab(p) {
  if (ball.owner || p.hasBall) return false;
  if (['stun', 'hang', 'dunk', 'gather', 'dgather', 'shoot'].includes(p.state)) return false;
  if (ball.noGrabP === p && ball.noGrabT > 0) return false;
  if (ball.state === 'shot' && !ball.touched && !(ball.vel.y < 0 && ball.pos.y < 2.0)) return false; // a shot in flight can only be swatted, not caught
  if (game.state !== 'play') return false;
  return true;
}
function interactions() {
  for (const p of [human, cpu]) {
    if (p.state !== 'swat' || p.swatHit || p.st < 0.06 || p.st > 0.45) continue;
    const hand = p.Wj.handR, o = other(p), d = hand.distanceTo(ball.pos);
    const held = ball.owner === o && ['shoot', 'dunk', 'pumpfake'].includes(o.state) && d < BALL_R + 0.3;
    const flight = !held && !ball.owner && ball.state === 'shot' && ball.shooter === o && !ball.touched && ball.vel.y > -1.2 && hoopDist(ball.pos.x, ball.pos.z) > 0.9 && d < BALL_R + 0.26;
    if (!held && !flight) continue;
    p.swatHit = true; // one touch per swat
    let chance = held ? (o.state === 'dunk' ? 0.5 : 0.3) : 0.42;
    if (autoPlays(p)) chance += (diffIdx - 1) * 0.1;
    if (Math.random() < chance) block(p, held);
    else if (held) { o.bothered = 0.6; popup('BOTHERED', headPos(o, 0.6), { size: 20, color: '#ffb3b3', life: 0.7 }); if (o.state === 'dunk') o.dunkContest = Math.max(o.dunkContest || 0, 0.7); }
    else { ball.vel.x += normal() * 0.45; ball.vel.z += normal() * 0.45; ball.vel.y *= 0.9; ball.w.multiplyScalar(0.3); popup('TIPPED!', _va.copy(ball.pos).setY(ball.pos.y + 0.4), { size: 26, color: '#ffd27d', life: 0.8 }); sfx.board(); game.log.push({ e: 'tip', who: p.name, t: game.t }); }
  }
  for (const p of [human, cpu]) if (p.state === 'steal' && !p.stealDone && p.st > 0.05 && p.st < 0.27) stealContact(p);
  for (const p of [human, cpu]) {
    if (!canGrab(p)) continue;
    const hd = Math.hypot(ball.pos.x - p.pos.x, ball.pos.z - p.pos.z);
    const top = p.pos.y + (p.grounded ? 2.45 : 2.75);
    const nearHand = Math.min(ball.pos.distanceTo(p.Wj.handL), ball.pos.distanceTo(p.Wj.handR)) < 0.24;
    if ((hd < 0.5 && ball.pos.y > p.pos.y + 0.1 && ball.pos.y < top) || nearHand) { grab(p); break; }
  }
}

// ---------------------------------------------------------------- step
function step(dt) {
  const g = game;
  for (const p of [human, cpu]) { if (!p.Pj) { p.Pj = {}; for (const j of JOINTS) p.Pj[j] = new V3(); } for (const j of JOINTS) p.Pj[j].copy(p.Wj[j]); p.pfx = p.fx; p.pfz = p.fz; }
  (ball.ppos = ball.ppos || new V3()).copy(ball.pos);
  g.t += dt; g.stateT += dt; g.clearNagT -= dt;
  g.excite = Math.max(0.15, g.excite - dt * 0.25);
  if (g.jumboT > 0) g.jumboT -= dt;
  if (g.state === 'intro' && g.stateT > 1.8) { g.state = 'check'; g.stateT = 0; }
  else if (g.state === 'check' && g.stateT > 1.2) { g.state = 'play'; g.stateT = 0; popup('GO!', null, { size: 80, color: '#ffd23f', glow: '#ff8a00', life: 0.8 }); sfx.ui(); }
  else if (g.state === 'violation' && g.stateT > 1.3) setupCheck(other(g.offense));
  else if (g.state === 'play') {
    g.shotClock -= dt;
    if (g.shotClock <= 0 && ball.state !== 'shot') {
      g.state = 'violation'; g.stateT = 0; sfx.buzzer(); g.log.push({ e: 'clock', who: g.offense.name, t: g.t });
      popup('SHOT CLOCK!', null, { size: 64, color: '#ff6b6b', glow: '#ff0030', life: 1.3 });
      if (ball.owner) { const o = ball.owner; o.hasBall = false; ball.owner = null; ball.state = 'loose'; ball.vel.set(o.fx, 2, o.fz); ball.noGrabP = o; ball.noGrabT = 9; }
    }
    if (g.mustClear && g.offense.hasBall && isThree(g.offense.pos.x, g.offense.pos.z)) { g.mustClear = false; if (g.offense === human) popup('CLEARED', headPos(human), { size: 22, color: '#bfffd2', life: 0.7 }); }
  } else if (g.state === 'scored') {
    if (g.pendingOver && g.stateT > 1.2) { g.pendingOver = false; finishGame(); }
    else if (!g.pendingOver && g.stateT > 1.9) setupCheck(other(g.lastScorer));
  }
  recordHistory();
  human.in = window.__hoopHumanBot ? cpuIntent(human, dt) : humanIntent();
  cpu.in = cpuIntent(cpu, dt);
  if (g.state === 'scored' || g.state === 'over') for (const p of [human, cpu]) if (p.grounded && (p.state === 'move' || p.state === 'land')) p.set(celebrationFor(p));
  for (const p of [human, cpu]) updatePlayer(p, dt);
  collidePlayers();
  for (const p of [human, cpu]) animate(p, dt);
  updateBall(dt);
  if (g.state === 'play') interactions();
  rimV += (-160 * rimDip - 9 * rimV) * dt; rimDip = clamp(rimDip + rimV * dt, -0.08, 0.04);
  updateNet(dt);
  if (g.slowT > 0) { g.slowT -= dt / Math.max(g.slowScale, 0.05); if (g.slowT <= 0) g.slowScale = 1; }
  for (const pp of popups) pp.t += dt;
  for (let i = popups.length - 1; i >= 0; i--) if (popups[i].t > popups[i].life) popups.splice(i, 1);
  g.shake *= Math.exp(-dt * 7);
}
function updateNet(dt) {
  for (const col of net) {
    for (let j = 0; j < NET_ROWS; j++) {
      const q = col[j];
      const tx = HOOP.x + q.rest.x, ty = RIM_Y + rimDip + q.rest.y, tz = HOOP.z + q.rest.z;
      if (j === 0) { q.p.set(tx, ty, tz); q.pp.copy(q.p); continue; }
      const vx = (q.p.x - q.pp.x) * 0.94, vy = (q.p.y - q.pp.y) * 0.94, vz = (q.p.z - q.pp.z) * 0.94;
      q.pp.copy(q.p);
      const k = 160 * dt * dt * 60;
      q.p.x += vx + (tx - q.p.x) * k; q.p.y += vy + (ty - q.p.y) * k - 1.5 * dt * dt; q.p.z += vz + (tz - q.p.z) * k;
      if (!ball.owner) {
        _n.subVectors(q.p, ball.pos); const d = _n.length();
        if (d < BALL_R + 0.012 && d > 1e-5) { q.p.copy(ball.pos).addScaledVector(_n, (BALL_R + 0.012) / d); ball.vel.multiplyScalar(0.997); }
      }
    }
    for (let j = 1; j < NET_ROWS; j++) {
      const a = col[j - 1].p, b = col[j].p; _n.subVectors(b, a); const d = _n.length();
      if (d > 0.09) b.copy(a).addScaledVector(_n, 0.09 / d);
    }
  }
}

// ---------------------------------------------------------------- per-frame visuals
const camState = { init: false, pos: new V3(), look: new V3() };
const _cp = new V3(), _cl = new V3();
function updateCamera(rdt) {
  const g = game;
  if (window.__hoopCamFreeze) return;
  let focus = _va.copy(ball.owner ? ball.owner.pos : ball.pos);
  focus.y = 0;
  const F = _vb.copy(focus).lerp(_vc.set(HOOP.x, 0, HOOP.z), 0.28);
  _cp.set(F.x * 0.55, 4.1, clamp(F.z + 7.0, 6.6, 18));
  _cl.set(F.x * 0.8, 1.75, Math.max(0.2, F.z - 1.6));
  const dunking = [human, cpu].some((p) => p.state === 'dunk' || p.state === 'hang') || (g.state === 'scored' && g.stateT < 0.9 && ball.dunk);
  if (dunking) {
    const p = [human, cpu].find((q) => q.state === 'dunk' || q.state === 'hang') || g.lastScorer;
    const ang = Math.atan2(p.pos.x - HOOP.x, p.pos.z - HOOP.z) + 0.75;
    _cp.set(HOOP.x + Math.sin(ang) * 4.6, 2.9, HOOP.z + Math.max(1.2, Math.cos(ang) * 4.6)); _cl.set(HOOP.x, 2.4, HOOP.z);
  }
  if (g.state === 'intro') {
    const u = easeInOut(clamp(g.stateT / 1.8, 0, 1)), a = lerp(-1.2, 0, u);
    _cp.lerpVectors(_vd.set(Math.sin(a) * 15, 9, 4 + Math.cos(a) * 15), _cp, u); _cl.lerp(_vd.set(0, 2, 2), 1 - u);
  }
  if (g.state === 'over') { const a = g.t * 0.15; _cp.set(Math.sin(a) * 11, 6, 6 + Math.cos(a) * 11); _cl.set(0, 1.5, 4); }
  if (!camState.init) { camState.pos.copy(_cp); camState.look.copy(_cl); camState.init = true; }
  const k = 1 - Math.exp(-rdt * (g.state === 'intro' ? 20 : dunking ? 5 : 3));
  camState.pos.lerp(_cp, k); camState.look.lerp(_cl, k);
  camera.position.copy(camState.pos);
  if (g.shake > 0.01) camera.position.add(_vd.set(normal(), normal(), normal()).multiplyScalar(g.shake * 0.04));
  camera.lookAt(camState.look);
}
let jumboKey = '', clockKey = '';
function drawJumbo() {
  const msg = game.jumboT > 0 ? game.jumboMsg : null;
  const key = msg ? msg + (Math.floor(game.t * 8) % 2) : `${human.score}-${cpu.score}`;
  if (key === jumboKey) return; jumboKey = key;
  const c = world.jumboCv.getContext('2d'), w = 512, h = 288;
  c.fillStyle = '#050509'; c.fillRect(0, 0, w, h);
  if (msg) {
    const f = Math.floor(game.t * 8) % 2, bg = c.createLinearGradient(0, 0, w, 0);
    bg.addColorStop(0, f ? '#ff5a00' : '#ffb000'); bg.addColorStop(1, f ? '#ffb000' : '#ff3d00');
    c.fillStyle = bg; c.fillRect(0, 0, w, h);
    c.font = `italic 900 70px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#fff';
    fitText(c, msg, w / 2, h / 2, w - 40);
  } else {
    c.fillStyle = '#0b1c4a'; c.fillRect(0, 0, w / 2, h); c.fillStyle = '#4a0b14'; c.fillRect(w / 2, 0, w / 2, h);
    c.textAlign = 'center'; c.textBaseline = 'middle';
    c.font = `900 34px ${FONT}`; c.fillStyle = '#9cc3ff'; c.fillText('YOU', w / 4, 42); c.fillStyle = '#ffa3ab'; c.fillText('CPU', (3 * w) / 4, 42);
    c.font = `900 120px ${FONT}`; c.fillStyle = '#ffe680'; c.fillText(String(human.score), w / 4, 160); c.fillText(String(cpu.score), (3 * w) / 4, 160);
    c.font = `900 20px ${FONT}`; c.fillStyle = 'rgba(255,255,255,0.7)'; c.fillText(`FIRST TO ${WIN_SCORE}`, w / 2, h - 24);
  }
  c.fillStyle = 'rgba(0,0,0,0.25)'; for (let y = 0; y < h; y += 4) c.fillRect(0, y, w, 1.5);
  world.jumboTex.needsUpdate = true;
}
function drawClock() {
  const v = String(Math.max(0, Math.ceil(game.shotClock))).padStart(2, '0');
  if (v === clockKey) return; clockKey = v;
  const c = world.clockCv.getContext('2d');
  c.fillStyle = '#0a0a0a'; c.fillRect(0, 0, 128, 64);
  c.font = `900 52px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#ff3b30'; c.fillText(v, 64, 34);
  world.clockTex.needsUpdate = true;
}
const _q2 = new THREE.Quaternion();
function syncVisuals(rdt, alpha = 1) {
  const g = game, t = g.t;
  for (const p of [human, cpu]) {
    if (!p.Ij) { p.Ij = {}; for (const j of JOINTS) p.Ij[j] = new V3(); }
    const A = p.Pj ? alpha : 1;
    for (const j of JOINTS) p.Ij[j].lerpVectors(p.Pj ? p.Pj[j] : p.Wj[j], p.Wj[j], A);
    p.ifx = p.Pj ? lerp(p.pfx, p.fx, A) : p.fx; p.ifz = p.Pj ? lerp(p.pfz, p.fz, A) : p.fz;
    p.blinkT -= rdt; if (p.blinkT < 0) p.blinkT = rand(2, 5);
  }
  poseMeshes(human); poseMeshes(cpu);
  // ball
  const bm = world.ball;
  if (ball.ppos) bm.position.lerpVectors(ball.ppos, ball.pos, alpha); else bm.position.copy(ball.pos);
  const wl = ball.w.length();
  if (wl > 1e-3) { _q2.setFromAxisAngle(_va.copy(ball.w).multiplyScalar(1 / wl), wl * rdt * g.timeScale); bm.quaternion.premultiply(_q2); }
  world.ballMirror.position.copy(bm.position); world.ballMirror.quaternion.copy(bm.quaternion);
  // trail
  ball.hist.unshift(ball.pos.clone()); if (ball.hist.length > 9) ball.hist.pop();
  const fast = !ball.owner && ball.vel.length() > 7;
  world.trail.forEach((s, i) => { const h = ball.hist[i + 1]; s.visible = fast && !!h; if (h) { s.position.copy(h); s.material.opacity = 0.22 * (1 - i / 8); } });
  // rim + net
  world.rim.position.y = RIM_Y + rimDip; world.bracket.position.y = RIM_Y - 0.01 + rimDip * 0.5;
  updateNetGeo();
  // crowd
  const C = curEnv.crowd, ab = C.body.instanceMatrix.array, ah = C.head.instanceMatrix.array, al = C.legs ? C.legs.instanceMatrix.array : null;
  for (let i = 0; i < C.n; i++) {
    const y = C.base[i] + Math.max(0, Math.sin(t * 9 + C.ph[i])) * g.excite * C.hype[i] * 0.22 + Math.sin(t * 1.3 + C.ph[i]) * 0.01;
    ab[i * 16 + 13] = y; ah[i * 16 + 13] = y; if (al) al[i * 16 + 13] = y;
  }
  C.body.instanceMatrix.needsUpdate = true; C.head.instanceMatrix.needsUpdate = true; if (C.legs) C.legs.instanceMatrix.needsUpdate = true;
  if (curEnv.update) curEnv.update(t, rdt);
  const arena = curEnv.id === 'arena';
  // flashes
  if (arena && Math.random() < rdt * (1 + g.excite * 25)) {
    const s = world.flashes.find((f) => !f.visible);
    if (s) { const i = (Math.random() * C.n) | 0; s.position.set(ab[i * 16 + 12], ab[i * 16 + 13] + 0.6, ab[i * 16 + 14]); s.visible = true; s.life = 0.09; }
  }
  for (const s of world.flashes) if (s.visible) { s.life -= rdt; if (s.life <= 0) s.visible = false; }
  // particles
  for (const s of world.parts) {
    if (!s.visible) continue;
    s.life -= rdt * g.timeScale; if (s.life <= 0) { s.visible = false; continue; }
    const dt = rdt * g.timeScale;
    s.vel.y -= s.g * dt; s.position.addScaledVector(s.vel, dt);
    const a = s.life / s.max; s.material.opacity = a; s.scale.setScalar(s.size * (0.5 + a * 0.5));
  }
  if (arena) {
    world.ledTex.offset.x = (world.ledTex.offset.x + rdt * 0.04) % 1;
    world.banners.forEach((b, i) => { b.rotation.z = Math.sin(t * 0.8 + i) * 0.02; });
    drawJumbo();
  }
  drawClock();
  if (ambGain && AC) ambGain.gain.setTargetAtTime(0.015 + 0.05 * g.excite, AC.currentTime, 0.3);
  updateCamera(rdt);
}

// ---------------------------------------------------------------- HUD
const _pj = new V3();
function project(v) { _pj.copy(v).project(camera); return [(_pj.x + 1) / 2 * cssW, (1 - _pj.y) / 2 * cssH, _pj.z < 1]; }
function uiTransform(c) { c.setTransform(scale, 0, 0, scale, (canvas.width - W * scale) / 2, (canvas.height - H * scale) / 2); }
function drawPopupAt(c, pp, x, y, s0) {
  const u = pp.t / pp.life, s = easeOutBack(clamp(pp.t / 0.22, 0, 1)) * s0, a = u > 0.7 ? 1 - (u - 0.7) / 0.3 : 1;
  c.save(); c.globalAlpha = clamp(a, 0, 1);
  c.translate(x, y - pp.t * 30 * s0); c.scale(s, s); c.rotate(-0.04);
  c.font = `italic 900 ${pp.size}px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle';
  c.lineWidth = pp.size * 0.16; c.strokeStyle = 'rgba(10,5,20,0.9)'; c.lineJoin = 'round'; c.strokeText(pp.text, 0, 0);
  if (pp.glow) { c.shadowColor = pp.glow; c.shadowBlur = 24; }
  c.fillStyle = pp.color; c.fillText(pp.text, 0, 0);
  c.restore();
}
function drawHUD() {
  const c = ctx, g = game;
  c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, canvas.width, canvas.height);
  const vg = c.createRadialGradient(canvas.width / 2, canvas.height / 2, Math.min(canvas.width, canvas.height) * 0.4, canvas.width / 2, canvas.height / 2, Math.max(canvas.width, canvas.height) * 0.75);
  vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,0.45)'); c.fillStyle = vg; c.fillRect(0, 0, canvas.width, canvas.height);
  // world-anchored things (css px)
  c.setTransform(dpr, 0, 0, dpr, 0, 0);
  const uS = scale / dpr;
  if (g.state !== 'over') for (const p of [human, cpu]) {
    const [x, y, ok] = project(_va.copy(p.Wj.head).setY(p.Wj.head.y + 0.42));
    if (!ok) continue;
    c.font = `900 ${Math.round(15 * uS)}px ${FONT}`; c.textAlign = 'center';
    c.fillStyle = p === human ? 'rgba(130,180,255,0.95)' : 'rgba(255,130,140,0.9)';
    c.fillText(p.name, x, y);
    c.beginPath(); c.moveTo(x - 6 * uS, y + 5 * uS); c.lineTo(x + 6 * uS, y + 5 * uS); c.lineTo(x, y + 11 * uS); c.fill();
  }
  if (human.state === 'shoot' && human.hasBall) {
    const [x, y] = project(_va.set(human.pos.x - human.fz * 0.55, human.pos.y + 1.7, human.pos.z + human.fx * 0.55));
    const hgt = 90 * uS, w = 12 * uS, full = APEX * 1.35, v = clamp(human.air / full, 0, 1);
    const gz0 = (APEX - 0.044) / full, gz1 = (APEX + 0.044) / full, y0 = y - hgt / 2;
    c.fillStyle = 'rgba(0,0,0,0.55)'; c.beginPath(); c.roundRect(x - w / 2 - 3, y0 - 3, w + 6, hgt + 6, 6); c.fill();
    c.fillStyle = 'rgba(60,255,120,0.35)'; c.fillRect(x - w / 2, y0 + hgt * (1 - gz1), w, hgt * (gz1 - gz0));
    const green = v >= gz0 && v <= gz1;
    c.fillStyle = green ? '#4dff88' : v > gz1 ? '#ff5a5a' : '#ffd23f'; c.fillRect(x - w / 2, y0 + hgt * (1 - v), w, hgt * v);
  }
  if (g.mustClear && human.hasBall && g.state === 'play') {
    const [x, y] = project(_va.set(human.pos.x, 2.6, human.pos.z));
    c.font = `900 ${Math.round(16 * uS)}px ${FONT}`; c.textAlign = 'center'; c.fillStyle = Math.floor(g.t * 3) % 2 ? '#ffd27d' : '#fff';
    c.fillText('TAKE IT BACK ↩', x, y);
  }
  for (const pp of popups) if (pp.w) { const [x, y, ok] = project(pp.w); if (ok) drawPopupAt(c, pp, x, y, uS); }
  // virtual-res HUD
  uiTransform(c);
  c.save(); c.translate(28, 24);
  c.fillStyle = 'rgba(8,6,18,0.72)'; c.beginPath(); c.roundRect(0, 0, 300, 92, 14); c.fill();
  c.strokeStyle = 'rgba(255,255,255,0.12)'; c.lineWidth = 2; c.stroke();
  const row = (y, p, col) => {
    c.fillStyle = col; c.beginPath(); c.roundRect(12, y - 14, 8, 28, 3); c.fill();
    c.font = `900 22px ${FONT}`; c.textAlign = 'left'; c.textBaseline = 'middle'; c.fillStyle = '#fff'; c.fillText(p.name, 30, y);
    if (g.offense === p && (g.state === 'play' || g.state === 'check')) { c.fillStyle = '#ff9a2e'; c.beginPath(); c.arc(105, y, 6, 0, TAU); c.fill(); }
    c.textAlign = 'right'; c.font = `900 30px ${FONT}`; c.fillStyle = '#ffe680'; c.fillText(String(p.score), 205, y + 1);
    c.fillStyle = 'rgba(255,255,255,0.12)'; c.fillRect(220, y - 4, 66, 8);
    c.fillStyle = col; c.fillRect(220, y - 4, 66 * Math.min(1, p.score / WIN_SCORE), 8);
  };
  row(28, human, '#1f6feb'); row(66, cpu, '#e63946');
  c.restore();
  c.font = `900 13px ${FONT}`; c.textAlign = 'left'; c.textBaseline = 'alphabetic'; c.fillStyle = 'rgba(255,255,255,0.55)';
  c.fillText(`FIRST TO ${WIN_SCORE}  ·  ${diff().name}  ·  SHOT CLOCK ${Math.max(0, Math.ceil(g.shotClock))}`, 34, 134);
  if (g.state === 'play' && g.shotClock < 6) { c.font = `900 26px ${FONT}`; c.fillStyle = Math.floor(g.t * 4) % 2 ? '#ff5a5a' : '#ffd0d0'; c.fillText(`SHOT CLOCK ${Math.ceil(g.shotClock)}`, 34, 170); }
  if (g.hintT > 0 && !touchMode) {
    g.hintT -= 1 / 60; c.globalAlpha = clamp(g.hintT, 0, 1);
    drawKeysRow(c, 800, 860, human.hasBall ? [['WASD', 'MOVE'], ['SPACE', 'SHOOT · LET GO AT THE TOP'], ['J', 'CROSSOVER'], ['K', 'PUMP FAKE'], ['L', 'SPIN'], ['I', 'STEP-BACK']] : [['WASD', 'MOVE'], ['SPACE', 'JUMP'], ['J', 'SWAT'], ['K', 'STEAL'], ['SHIFT', 'SPRINT']], 0.8);
    c.globalAlpha = 1;
  }
  for (const pp of popups) if (!pp.w) drawPopupAt(c, pp, 800, 330, 1);
  if (g.state === 'over') drawGameOver(c);
  if (g.paused) {
    c.fillStyle = 'rgba(5,3,12,0.7)'; c.fillRect(-2000, -2000, 6000, 6000);
    c.font = `italic 900 90px ${FONT}`; c.textAlign = 'center'; c.fillStyle = '#fff'; c.fillText('PAUSED', 800, 380);
    c.font = `900 18px ${FONT}`; c.fillStyle = 'rgba(255,255,255,0.6)'; c.fillText('WITH THE BALL', 800, 470); c.fillText('ON DEFENSE', 800, 560);
    drawKeysRow(c, 800, 505, [['WASD', 'MOVE'], ['SPACE', 'SHOOT'], ['J', 'CROSSOVER'], ['K', 'PUMP FAKE'], ['L', 'SPIN'], ['I', 'STEP-BACK']], 0.9);
    drawKeysRow(c, 800, 595, [['SPACE', 'JUMP'], ['J', 'SWAT'], ['K', 'STEAL'], ['SHIFT', 'SPRINT']], 0.9);
    c.font = `900 20px ${FONT}`; c.fillStyle = 'rgba(255,255,255,0.7)'; c.fillText('P TO RESUME  ·  ESC FOR MENU', 800, 670);
  }
  if (touchMode) drawTouch(c);
}
function drawGameOver(c) {
  const g = game, u = clamp(g.stateT / 0.6, 0, 1), win = g.winner === human;
  c.fillStyle = `rgba(5,3,12,${0.5 * u})`; c.fillRect(-2000, -2000, 6000, 6000);
  c.save(); c.translate(800, 340); const s = easeOutBack(u); c.scale(s, s);
  c.font = `italic 900 120px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle';
  c.lineWidth = 14; c.strokeStyle = '#0a0612'; c.strokeText(win ? 'YOU WIN!' : 'CPU WINS', 0, 0);
  const gr = c.createLinearGradient(0, -60, 0, 60);
  if (win) { gr.addColorStop(0, '#fff3a0'); gr.addColorStop(0.5, '#ffc21a'); gr.addColorStop(1, '#ff7a00'); } else { gr.addColorStop(0, '#ffb3b8'); gr.addColorStop(1, '#e63946'); }
  c.shadowColor = win ? '#ff9a00' : '#ff0030'; c.shadowBlur = 40; c.fillStyle = gr; c.fillText(win ? 'YOU WIN!' : 'CPU WINS', 0, 0);
  c.restore();
  c.font = `900 54px ${FONT}`; c.textAlign = 'center'; c.fillStyle = '#fff'; c.fillText(`${human.score}  –  ${cpu.score}`, 800, 470);
  if (g.stateT > 1.2) {
    c.globalAlpha = 0.6 + 0.4 * Math.sin(g.t * 5); c.font = `900 26px ${FONT}`; c.fillStyle = '#ffd23f';
    c.fillText(touchMode ? 'TAP TO PLAY AGAIN' : 'SPACE TO PLAY AGAIN  ·  ESC FOR MENU', 800, 560); c.globalAlpha = 1;
  }
}
function drawTouch(c) {
  c.setTransform(dpr, 0, 0, dpr, 0, 0); layoutTouch();
  const withBall = human && human.hasBall;
  for (const b of touchBtns) {
    if (b.ballOnly && !withBall) continue;
    const label = withBall && b.alt ? b.alt : b.label;
    c.fillStyle = keys[b.key] ? 'rgba(255,170,60,0.55)' : 'rgba(255,255,255,0.10)'; c.strokeStyle = 'rgba(255,255,255,0.45)'; c.lineWidth = 2;
    c.beginPath(); c.arc(b.x, b.y, b.r, 0, TAU); c.fill(); c.stroke();
    c.fillStyle = '#fff'; c.font = `900 ${Math.round(b.r * 0.34)}px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(label, b.x, b.y + 1);
  }
  if (stick.active) {
    c.strokeStyle = 'rgba(255,255,255,0.4)'; c.lineWidth = 2; c.beginPath(); c.arc(stick.ox, stick.oy, stick.r, 0, TAU); c.stroke();
    const dx = stick.x - stick.ox, dy = stick.y - stick.oy, l = Math.hypot(dx, dy), m = Math.min(l, stick.r) / (l || 1);
    c.fillStyle = 'rgba(255,255,255,0.35)'; c.beginPath(); c.arc(stick.ox + dx * m, stick.oy + dy * m, stick.r * 0.4, 0, TAU); c.fill();
  } else { c.font = `900 ${Math.round(cssH * 0.025)}px ${FONT}`; c.fillStyle = 'rgba(255,255,255,0.35)'; c.textAlign = 'left'; c.fillText('DRAG HERE TO MOVE', 24, cssH - 30); }
}

// ---------------------------------------------------------------- title / loading
let scene = 'loading', assetsReady = false, loadProgress = 0;
const title = { t: 0, spin: 0, embers: [], ripples: [], lastBounce: 0, trans: 0, transing: false, minTime: 2.8 };
let loader = null;
function updateTitle(dt) {
  const T = title;
  T.t += dt;
  if (scene === 'loading') {
    if (!loader) { resize(); loader = buildWorld(); }
    const t0 = performance.now();
    while (!assetsReady && performance.now() - t0 < 14) {
      const r = loader.next();
      if (r.done) { assetsReady = true; loadProgress = 1; } else loadProgress = r.value;
    }
    if (assetsReady && T.t > T.minTime) scene = 'menu';
  }
  if (scene === 'menu' && !T.transing) {
    if (took('arrowup') || took('w')) { title.row = 0; sfx.ui(); }
    if (took('arrowdown') || took('s')) { title.row = 1; sfx.ui(); }
    const dl = took('arrowleft') || took('a') ? -1 : took('arrowright') || took('d') ? 1 : 0;
    if (dl) { if ((title.row || 0) === 0) mapIdx = (mapIdx + MAPS.length + dl) % MAPS.length; else diffIdx = (diffIdx + 3 + dl) % 3; sfx.ui(); }
    if (took(' ') || took('enter')) { T.transing = true; T.trans = 0; sfx.start(); }
  }
  if (T.transing) {
    T.trans += dt / 0.7;
    if (T.trans >= 0.5 && scene !== 'game') { setMap(mapIdx); newGame(); scene = 'game'; glCanvas.style.visibility = 'visible'; }
    if (T.trans >= 1) T.transing = false;
  }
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
  spaced(c, '1 - ON - 1  STREETBALL  ·  3D', 800, 285, 8);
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
    const steps = ['WAXING THE FLOOR', 'HANGING THE LIGHTS', 'FILLING THE CROWD', 'HANGING THE NET', 'LACING UP', 'TIP-OFF'];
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
    const bob = Math.sin(t * 6) * 4;
    [['MAP', MAPS[mapIdx].name, 668], ['DIFFICULTY', DIFFS[diffIdx].name, 748]].forEach(([lab, val, y], r) => {
      const on = (title.row || 0) === r;
      c.globalAlpha = a * (on ? 1 : 0.5);
      c.font = `900 16px ${FONT}`; c.fillStyle = 'rgba(255,255,255,0.65)'; spaced(c, lab, 800, y - 22, 5);
      c.font = `italic 900 36px ${FONT}`; c.fillStyle = '#fff'; c.fillText(val, 800, y + 14);
      if (on) {
        c.fillStyle = '#ffd23f';
        c.beginPath(); c.moveTo(600 - bob, y + 2); c.lineTo(622 - bob, y - 13); c.lineTo(622 - bob, y + 17); c.fill();
        c.beginPath(); c.moveTo(1000 + bob, y + 2); c.lineTo(978 + bob, y - 13); c.lineTo(978 + bob, y + 17); c.fill();
      }
    });
    c.globalAlpha = a;
    c.globalAlpha = a * (0.6 + 0.4 * Math.sin(t * 4));
    c.font = `900 28px ${FONT}`; c.fillStyle = '#ffd23f'; c.shadowColor = '#ff8a00'; c.shadowBlur = 20;
    c.fillText(touchMode ? 'TAP TO TIP OFF' : 'PRESS SPACE TO TIP OFF', 800, 828);
    c.shadowBlur = 0; c.globalAlpha = a;
    if (!touchMode) drawKeysRow(c, 800, 875, [['WASD', 'MOVE'], ['SPACE', 'SHOOT'], ['J', 'CROSS / SWAT'], ['K', 'FAKE / STEAL'], ['L', 'SPIN'], ['I', 'STEP-BACK']], 0.72);
    c.globalAlpha = 1;
  }
}


// ---------------------------------------------------------------- main loop
let last = performance.now(), acc = 0, perfT = 0, perfN = 0;
function frame(now) {
  const rdt = clamp((now - last) / 1000, 0, 0.05); last = now;
  realTime += rdt;
  if (scene !== 'game' || title.transing) updateTitle(rdt);
  if (scene === 'game') {
    if (took('p') || (took('escape') && game.state !== 'over')) game.paused = !game.paused;
    if (game.paused && took('escape')) { scene = 'menu'; title.t = title.minTime + 1; glCanvas.style.visibility = 'hidden'; }
    if (game.state === 'over' && game.stateT > 1.2) {
      if (took(' ')) { newGame(); sfx.start(); }
      else if (took('escape')) { scene = 'menu'; title.t = title.minTime + 1; glCanvas.style.visibility = 'hidden'; }
    }
    if (!game.paused) {
      const target = game.slowScale;
      game.timeScale += (target - game.timeScale) * (1 - Math.exp(-rdt * (target < game.timeScale ? 30 : 6)));
      acc += rdt * game.timeScale;
      let n = 0;
      while (acc >= STEP && n < 10) { step(STEP); acc -= STEP; n++; }
      if (n >= 10) acc = 0;
    }
    // drop to a cheaper look on slow devices
    if (!lowPower && game.t > 2 && perfN < 240) { perfT += rdt; perfN++; if (perfN === 240 && perfT / perfN > 1 / 38) { lowPower = true; setOutputMode(); onResize3D(); } }
    syncVisuals(game.paused ? 0 : rdt, clamp(acc / STEP, 0, 1));
    if (useComposer) composer.render(); else renderer.render(scene3, camera);
    drawHUD();
  } else {
    drawTitle(ctx);
  }
  if (title.transing) {
    const u = title.trans, a = u < 0.5 ? u * 2 : (1 - u) * 2;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.fillStyle = `rgba(255,240,220,${clamp(a, 0, 1)})`; ctx.fillRect(0, 0, canvas.width, canvas.height);
  }
  requestAnimationFrame(frame);
}
glCanvas.style.visibility = 'hidden';
window.__hoop = {
  popups, ball, world, setMap: (i) => setMap(i), get bloom() { return bloomPass; }, get cam() { return camera; }, get game() { return game; }, get human() { return human; }, get cpu() { return cpu; }, get scene() { return scene; },
  get load() { return { loadProgress, assetsReady }; }, step: (n = 1) => { for (let i = 0; i < n; i++) step(STEP); }, get lowPower() { return lowPower; },
};
resize();
requestAnimationFrame(frame);
})();
