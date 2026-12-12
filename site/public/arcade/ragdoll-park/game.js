// Ragdoll Park — Marshall's first-person ragdoll sandbox (built with Bailey).
// Verlet ragdolls with "active ragdoll" muscles: dummies stand, stare, stumble, fall, get back up.
(() => {
'use strict';
const T = THREE;
const rand = (a, b) => a + Math.random() * (b - a);
const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
const lerp = (a, b, t) => a + (b - a) * t;
function rng(seed) { return () => { seed |= 0; seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

// ---------------------------------------------------------------- renderer / scene
const renderer = new T.WebGLRenderer({ antialias: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
renderer.setSize(innerWidth, innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = T.PCFSoftShadowMap;
renderer.outputEncoding = T.sRGBEncoding;
renderer.toneMapping = T.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.05;
renderer.autoClear = false;
document.body.prepend(renderer.domElement);

const scene = new T.Scene();
scene.fog = new T.Fog(0xcfeaff, 80, 230); // always high noon
const camera = new T.PerspectiveCamera(75, innerWidth / innerHeight, 0.05, 500);
camera.rotation.order = 'YXZ';
scene.add(camera);

scene.add(new T.HemisphereLight(0xeaf6ff, 0x5a8a3c, 0.95));
const sun = new T.DirectionalLight(0xfffaf0, 2.0);
sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048);
Object.assign(sun.shadow.camera, { left: -45, right: 45, top: 45, bottom: -45, near: 1, far: 200 });
sun.shadow.bias = -0.0004;
sun.shadow.normalBias = 0.03;
scene.add(sun, sun.target);

// sky dome
{
  const g = new T.SphereGeometry(400, 32, 16);
  const m = new T.ShaderMaterial({
    side: T.BackSide, depthWrite: false, fog: false,
    uniforms: { top: { value: new T.Color(0x2f86ff) }, bot: { value: new T.Color(0xd6eeff) } },
    vertexShader: 'varying vec3 vp; void main(){ vp = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
    fragmentShader: 'uniform vec3 top; uniform vec3 bot; varying vec3 vp; void main(){ float h = clamp(normalize(vp).y*1.6, 0.0, 1.0); gl_FragColor = vec4(mix(bot, top, h), 1.0); }',
  });
  const sky = new T.Mesh(g, m); sky.renderOrder = -1; scene.add(sky);
  camera.userData.sky = sky;
}

// view-model (weapons in hand) rendered on top in its own pass
const vmScene = new T.Scene();
const vmCam = new T.PerspectiveCamera(65, innerWidth / innerHeight, 0.01, 10);
vmScene.add(new T.HemisphereLight(0xffffff, 0x556644, 0.35));
const vmSun = new T.DirectionalLight(0xfff4e0, 1.1); vmSun.position.set(1, 2, 1); vmScene.add(vmSun);
const vmRoot = new T.Group(); vmScene.add(vmRoot);

addEventListener('resize', () => {
  renderer.setSize(innerWidth, innerHeight);
  camera.aspect = vmCam.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix(); vmCam.updateProjectionMatrix();
});

// ---------------------------------------------------------------- materials / helpers
const M = (c, o = {}) => new T.MeshStandardMaterial(Object.assign({ color: c, roughness: 0.8 }, o));
const mats = {
  trunk: M(0x7a5232), leaf1: M(0x3f9b3a, { flatShading: true }), leaf2: M(0x56b947, { flatShading: true }), leaf3: M(0x2f7d33, { flatShading: true }),
  wood: M(0x9b6a3c), metal: M(0x8a8f99, { metalness: 0.6, roughness: 0.35 }), dark: M(0x2b2d33, { metalness: 0.4, roughness: 0.5 }),
  red: M(0xe63946, { roughness: 0.4 }), yellow: M(0xffc300, { roughness: 0.5 }), blue: M(0x1d4ed8), white: M(0xf1f1f1), rope: M(0xe63946, { roughness: 0.5 }),
  path: M(0xd9c59a, { roughness: 1 }), sand: M(0xe9d8a6, { roughness: 1 }), water: M(0x3fa7d6, { roughness: 0.1, metalness: 0.1, transparent: true, opacity: 0.85 }),
  stone: M(0x9aa0a6), hazard: null, slide: M(0xff4d6d, { roughness: 0.25 }), slide2: M(0xffb703, { roughness: 0.35 }),
  pit: M(0x1a1a1f, { roughness: 1 }), steel: M(0xb8c0cc, { metalness: 0.8, roughness: 0.25 }),
};
{ // hazard stripes
  const c = document.createElement('canvas'); c.width = 64; c.height = 64; const g = c.getContext('2d');
  g.fillStyle = '#ffc300'; g.fillRect(0, 0, 64, 64); g.fillStyle = '#111';
  for (let i = -64; i < 128; i += 32) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i + 16, 0); g.lineTo(i + 80, 64); g.lineTo(i + 64, 64); g.fill(); }
  const t = new T.CanvasTexture(c); t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(4, 1); t.encoding = T.sRGBEncoding;
  mats.hazard = M(0xffffff, { map: t });
}
// ---------------------------------------------------------------- procedural textures (all drawn in code)
const MAXANI = renderer.capabilities.getMaxAnisotropy();
function tex(w, h, draw, rx = 1, ry = 1, srgb = true) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); draw(g, w, h);
  const t = new T.CanvasTexture(c); t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(rx, ry); if (srgb) t.encoding = T.sRGBEncoding; t.anisotropy = MAXANI; return t;
}
function bumpOf(t) { const b = new T.CanvasTexture(t.image); b.wrapS = b.wrapT = T.RepeatWrapping; b.repeat.copy(t.repeat); return b; }
function retex(t, rx, ry) { const c = t.clone(); c.needsUpdate = true; c.repeat.set(rx, ry); return c; }
function noiseLayer(g, w, h, cell, colors, alpha) { // smooth value noise, tiles cleanly
  const n = Math.max(2, Math.round(w / cell)), m = Math.max(2, Math.round(h / cell));
  const c = document.createElement('canvas'); c.width = n; c.height = m; const x = c.getContext('2d');
  for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) { x.fillStyle = colors[(Math.random() * colors.length) | 0]; x.fillRect(i, j, 1, 1); }
  g.save(); g.globalAlpha = alpha; g.imageSmoothingEnabled = true;
  for (const ox of [-w, 0, w]) for (const oy of [-h, 0, h]) g.drawImage(c, ox - w / n / 2, oy - h / m / 2, w + w / n, h + h / m);
  g.restore();
}
const pick = a => a[(Math.random() * a.length) | 0];
const TXR = {};
TXR.grass = tex(1024, 1024, (g, w, h) => {
  g.fillStyle = '#4c9434'; g.fillRect(0, 0, w, h);
  noiseLayer(g, w, h, 170, ['#3b7f29', '#58a33c', '#67b046', '#4a9032', '#5f9a35'], 0.75);
  noiseLayer(g, w, h, 40, ['#3d8529', '#62ad43', '#77c254', '#56a03a'], 0.45);
  noiseLayer(g, w, h, 8, ['#3c8a2b', '#69b84a', '#5aa53e', '#478f30'], 0.3);
  for (let i = 0; i < 26000; i++) {
    const x = Math.random() * w, y = Math.random() * h, l = 4 + Math.random() * 11, a = -Math.PI / 2 + (Math.random() - 0.5) * 1.1, s = Math.random();
    g.strokeStyle = s < 0.3 ? '#2f6e20' : s < 0.65 ? '#57a33a' : s < 0.9 ? '#78c553' : '#a2dc72'; g.lineWidth = 0.8 + Math.random() * 1.3;
    g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + Math.cos(a) * l * 0.5 + (Math.random() - .5) * 3, y + Math.sin(a) * l * 0.5, x + Math.cos(a) * l, y + Math.sin(a) * l); g.stroke();
  }
  for (let i = 0; i < 90; i++) { g.fillStyle = `rgba(${pick(['40,80,25', '95,70,35', '120,170,60'])},.12)`; g.beginPath(); g.ellipse(Math.random() * w, Math.random() * h, 10 + Math.random() * 30, 8 + Math.random() * 20, Math.random() * 3, 0, 7); g.fill(); }
}, 1 / 7, 1 / 7);
TXR.tuft = tex(256, 256, (g, w, h) => {
  for (let i = 0; i < 46; i++) {
    const bx = w / 2 + (Math.random() - 0.5) * 150, tx = bx + (Math.random() - 0.5) * 110, ty = 10 + Math.random() * 130, bw = 4 + Math.random() * 5;
    const gr = g.createLinearGradient(0, h, 0, ty); gr.addColorStop(0, '#2b5e1c'); gr.addColorStop(0.6, pick(['#5aa33c', '#4d9533', '#67b347'])); gr.addColorStop(1, pick(['#8fd162', '#a5dc75', '#79c050']));
    g.fillStyle = gr; g.beginPath(); g.moveTo(bx - bw, h); g.quadraticCurveTo((bx + tx) / 2 - bw * 0.3, (h + ty) / 2, tx, ty); g.quadraticCurveTo((bx + tx) / 2 + bw * 0.3, (h + ty) / 2, bx + bw, h); g.fill();
  }
}, 1, 1);
TXR.flowers = tex(256, 256, (g, w, h) => {
  for (let i = 0; i < 18; i++) { const bx = w / 2 + (Math.random() - .5) * 140; g.strokeStyle = '#3f8a2a'; g.lineWidth = 3; g.beginPath(); g.moveTo(bx, h); g.quadraticCurveTo(bx + (Math.random() - .5) * 30, h * 0.7, bx + (Math.random() - .5) * 40, 60 + Math.random() * 120); g.stroke(); }
  for (let i = 0; i < 9; i++) {
    const x = 50 + Math.random() * 156, y = 50 + Math.random() * 120, col = pick(['#ffffff', '#ffe14d', '#c77dff', '#ff8fab', '#ffffff']), r = 9 + Math.random() * 6;
    g.fillStyle = col; for (let k = 0; k < 6; k++) { const a = k / 6 * 6.28; g.beginPath(); g.ellipse(x + Math.cos(a) * r * 0.7, y + Math.sin(a) * r * 0.7, r * 0.55, r * 0.3, a, 0, 7); g.fill(); }
    g.fillStyle = col === '#ffe14d' ? '#c26d00' : '#ffc300'; g.beginPath(); g.arc(x, y, r * 0.35, 0, 7); g.fill();
  }
}, 1, 1);
function drawLeaves(g, w, h, n, palette, round) {
  for (let i = 0; i < n; i++) {
    const a = Math.random() * 6.28, rr = round ? Math.sqrt(Math.random()) * w * 0.44 : 0;
    const x = round ? w / 2 + Math.cos(a) * rr : Math.random() * w, y = round ? h / 2 + Math.sin(a) * rr : Math.random() * h;
    const L = 16 + Math.random() * 20, W = L * 0.42;
    g.save(); g.translate(x, y); g.rotate(Math.random() * 6.28);
    const c = pick(palette), gr = g.createLinearGradient(-W, 0, W, 0); gr.addColorStop(0, c[0]); gr.addColorStop(1, c[1]);
    g.fillStyle = gr; g.beginPath(); g.moveTo(0, -L / 2); g.quadraticCurveTo(W, -L * 0.1, 0, L / 2); g.quadraticCurveTo(-W, -L * 0.1, 0, -L / 2); g.fill();
    g.strokeStyle = 'rgba(20,50,15,.45)'; g.lineWidth = 1.2; g.beginPath(); g.moveTo(0, -L / 2 + 2); g.lineTo(0, L / 2 + 3); g.stroke();
    g.restore();
  }
}
const LEAFPAL = [['#3f8f2f', '#2c6b22'], ['#5aa83c', '#3e8a2c'], ['#6fbf48', '#4b9a33'], ['#89cf5a', '#5ea93f'], ['#2f7426', '#1f5419']];
TXR.leaves = tex(512, 512, (g, w, h) => drawLeaves(g, w, h, 520, LEAFPAL, true), 1, 1);
TXR.leafCore = tex(512, 512, (g, w, h) => { g.fillStyle = '#244f1a'; g.fillRect(0, 0, w, h); drawLeaves(g, w, h, 1500, LEAFPAL, false); }, 2, 2);
TXR.needles = tex(256, 256, (g, w, h) => {
  g.fillStyle = '#1d4a2a'; g.fillRect(0, 0, w, h); noiseLayer(g, w, h, 32, ['#163d22', '#245a33', '#2d6b3c'], 0.6);
  for (let i = 0; i < 2600; i++) { const x = Math.random() * w, y = Math.random() * h; g.strokeStyle = pick(['#2f7343', '#3d8a52', '#1b4627', '#4f9c5f']); g.lineWidth = 1.2; g.beginPath(); g.moveTo(x, y); g.lineTo(x + (Math.random() - .5) * 8, y + 6 + Math.random() * 6); g.stroke(); }
}, 3, 2);
TXR.bark = tex(256, 512, (g, w, h) => {
  g.fillStyle = '#5b4028'; g.fillRect(0, 0, w, h);
  noiseLayer(g, w, h, 64, ['#4a321f', '#6e5034', '#5d4330', '#7a5a3a'], 0.8);
  for (let i = 0; i < 70; i++) { // deep vertical fissures
    let x = Math.random() * w; g.strokeStyle = pick(['#2a1b10', '#35231a', '#3d2a1a']); g.lineWidth = 2 + Math.random() * 4; g.beginPath(); g.moveTo(x, -10);
    for (let y = 0; y <= h + 20; y += 20) { x += (Math.random() - 0.5) * 8; g.lineTo(x, y); } g.stroke();
  }
  for (let i = 0; i < 220; i++) { g.fillStyle = 'rgba(160,125,85,.25)'; g.fillRect(Math.random() * w, Math.random() * h, 2 + Math.random() * 5, 8 + Math.random() * 22); }
  for (let i = 0; i < 40; i++) { g.fillStyle = 'rgba(90,130,50,.25)'; g.beginPath(); g.ellipse(Math.random() * w, h - Math.random() * 120, 6 + Math.random() * 14, 4 + Math.random() * 10, 0, 0, 7); g.fill(); } // moss near the ground
}, 2, 1);
TXR.wood = tex(512, 256, (g, w, h) => {
  const planks = 4;
  for (let p = 0; p < planks; p++) {
    const y0 = p * h / planks; g.fillStyle = pick(['#a0703f', '#946635', '#ab7a47', '#8c5f31']); g.fillRect(0, y0, w, h / planks);
    for (let i = 0; i < 26; i++) { const yy = y0 + Math.random() * h / planks; g.strokeStyle = `rgba(${pick(['70,40,15', '150,110,65', '90,55,25'])},.35)`; g.lineWidth = 1 + Math.random() * 1.5; g.beginPath(); g.moveTo(0, yy); for (let x = 0; x <= w; x += 32) g.lineTo(x, yy + Math.sin(x / 60 + i) * 2.5); g.stroke(); }
    if (Math.random() < 0.7) { const kx = Math.random() * w, ky = y0 + h / planks / 2; g.fillStyle = 'rgba(60,35,15,.55)'; g.beginPath(); g.ellipse(kx, ky, 7, 4, 0, 0, 7); g.fill(); }
    g.fillStyle = 'rgba(40,22,8,.7)'; g.fillRect(0, y0, w, 2); g.fillStyle = 'rgba(255,220,170,.15)'; g.fillRect(0, y0 + 2, w, 2);
  }
}, 1, 1);
TXR.deck = retex(TXR.wood, 1, 3);
TXR.pavers = tex(512, 512, (g, w, h) => {
  g.fillStyle = '#cfc2a6'; g.fillRect(0, 0, w, h);
  const n = 8, s = w / n;
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
    const off = (j % 2) * s / 2; g.fillStyle = pick(['#d8ccb2', '#cbbd9f', '#d2c5aa', '#c3b495', '#ddd2bb']); g.fillRect(i * s + off + 3, j * s + 3, s - 6, s - 6);
    g.fillStyle = 'rgba(0,0,0,.05)'; g.fillRect(i * s + off + 3, j * s + s - 8, s - 6, 5);
    if (off) { g.fillStyle = pick(['#d8ccb2', '#cbbd9f', '#d2c5aa']); g.fillRect(-s / 2 + 3, j * s + 3, s / 2 - 6 + 0, s - 6); }
  }
  noiseLayer(g, w, h, 6, ['#00000010', '#ffffff14', '#00000008'], 1);
  for (let i = 0; i < 400; i++) { g.fillStyle = `rgba(${pick(['90,80,60', '255,255,255'])},.2)`; g.fillRect(Math.random() * w, Math.random() * h, 2, 2); }
}, 1, 1);
TXR.stone = tex(512, 256, (g, w, h) => {
  g.fillStyle = '#8f949a'; g.fillRect(0, 0, w, h); noiseLayer(g, w, h, 24, ['#7f858c', '#a2a7ad', '#8b9096', '#989da3'], 0.8);
  const rows = 4; for (let r = 0; r < rows; r++) { const y = r * h / rows, off = (r % 2) * 48; g.fillStyle = 'rgba(40,40,45,.55)'; g.fillRect(0, y, w, 3); for (let x = off; x < w + 96; x += 96) g.fillRect(x, y, 3, h / rows); }
  for (let i = 0; i < 300; i++) { g.fillStyle = `rgba(${pick(['50,50,55', '220,220,225'])},.18)`; g.fillRect(Math.random() * w, Math.random() * h, 1 + Math.random() * 3, 1 + Math.random() * 3); }
}, 6, 1);
TXR.sand = tex(256, 256, (g, w, h) => { g.fillStyle = '#e4d3a0'; g.fillRect(0, 0, w, h); noiseLayer(g, w, h, 16, ['#d8c48e', '#efe0b2', '#e2cf9a'], 0.8); for (let i = 0; i < 5000; i++) { g.fillStyle = pick(['#bfa671', '#fff5d6', '#cdb581']); g.fillRect(Math.random() * w, Math.random() * h, 1, 1); } }, 6, 6);
TXR.water = tex(512, 512, (g, w, h) => {
  g.fillStyle = '#3d9fd0'; g.fillRect(0, 0, w, h); noiseLayer(g, w, h, 64, ['#2f8cc0', '#4db2e0', '#3a9bd0'], 0.8);
  for (let i = 0; i < 220; i++) { g.strokeStyle = `rgba(255,255,255,${0.1 + Math.random() * 0.25})`; g.lineWidth = 1.5 + Math.random() * 2; const x = Math.random() * w, y = Math.random() * h, l = 10 + Math.random() * 40; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + l / 2, y - 4, x + l, y); g.stroke(); }
}, 4, 4);
TXR.slideBed = tex(256, 512, (g, w, h) => {
  const gr = g.createLinearGradient(0, 0, w, 0);
  gr.addColorStop(0, '#9e1022'); gr.addColorStop(0.12, '#d6233a'); gr.addColorStop(0.5, '#ff5466'); gr.addColorStop(0.88, '#d6233a'); gr.addColorStop(1, '#9e1022');
  g.fillStyle = gr; g.fillRect(0, 0, w, h);
  noiseLayer(g, w, h, 4, ['#ffffff0a', '#0000000c', '#ffffff06'], 1);
  g.fillStyle = 'rgba(255,255,255,.22)'; g.fillRect(w * 0.44, 0, w * 0.05, h); g.fillStyle = 'rgba(255,255,255,.1)'; g.fillRect(w * 0.3, 0, w * 0.02, h); // shine streaks
  g.fillStyle = 'rgba(70,0,10,.6)'; g.fillRect(0, 0, w, 4); g.fillStyle = 'rgba(255,200,200,.35)'; g.fillRect(0, 4, w, 2); // panel seam
  for (const x of [14, w - 18]) for (const y of [16, h / 2]) { g.fillStyle = '#d9d9e0'; g.beginPath(); g.arc(x, y, 5, 0, 7); g.fill(); g.fillStyle = '#8a8a95'; g.beginPath(); g.arc(x, y, 2, 0, 7); g.fill(); }
  for (let i = 0; i < 40; i++) { g.strokeStyle = 'rgba(255,255,255,.08)'; g.lineWidth = 1; const x = Math.random() * w, y = Math.random() * h; g.beginPath(); g.moveTo(x, y); g.lineTo(x + (Math.random() - .5) * 10, y + 20 + Math.random() * 40); g.stroke(); }
}, 1, 1);
TXR.slideWall = tex(256, 256, (g, w, h) => {
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#ffe066'); gr.addColorStop(0.15, '#ffc300'); gr.addColorStop(0.85, '#f0a800'); gr.addColorStop(1, '#c98a00');
  g.fillStyle = gr; g.fillRect(0, 0, w, h);
  for (const y of [h * 0.35, h * 0.65]) { g.fillStyle = 'rgba(150,90,0,.35)'; g.fillRect(0, y, w, 6); g.fillStyle = 'rgba(255,255,220,.45)'; g.fillRect(0, y + 6, w, 3); }
  for (let x = 32; x < w; x += 64) { g.fillStyle = '#e8e8ee'; g.beginPath(); g.arc(x, h * 0.5, 6, 0, 7); g.fill(); g.fillStyle = '#9a9aa5'; g.beginPath(); g.arc(x, h * 0.5, 2.5, 0, 7); g.fill(); }
  noiseLayer(g, w, h, 4, ['#ffffff08', '#0000000a'], 1);
}, 8, 1);
TXR.roof = tex(256, 256, (g, w, h) => { for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? '#ffffff' : '#e63946'; g.fillRect(i * w / 8, 0, w / 8, h); } noiseLayer(g, w, h, 8, ['#00000008', '#ffffff10'], 1); }, 1, 1);
TXR.paint = tex(128, 128, (g, w, h) => { g.fillStyle = '#ffffff'; g.fillRect(0, 0, w, h); noiseLayer(g, w, h, 4, ['#00000010', '#ffffff00', '#00000006'], 1); for (let i = 0; i < 30; i++) { g.fillStyle = 'rgba(0,0,0,.08)'; g.fillRect(Math.random() * w, Math.random() * h, 1, 4 + Math.random() * 8); } }, 1, 4);
TXR.metal = tex(128, 256, (g, w, h) => { g.fillStyle = '#9aa0a8'; g.fillRect(0, 0, w, h); for (let i = 0; i < 300; i++) { g.strokeStyle = `rgba(${pick(['255,255,255', '40,40,50'])},.12)`; g.beginPath(); const x = Math.random() * w; g.moveTo(x, 0); g.lineTo(x + (Math.random() - .5) * 3, h); g.stroke(); } }, 1, 2);
TXR.hills = retex(TXR.grass, 18, 18);
TXR.concrete = tex(512, 512, (g, w, h) => {
  g.fillStyle = '#a7a7a2'; g.fillRect(0, 0, w, h);
  noiseLayer(g, w, h, 128, ['#9c9c97', '#b1b1ac', '#a3a39e', '#959590'], 0.7);
  noiseLayer(g, w, h, 24, ['#a0a09b', '#b4b4af', '#999994'], 0.45);
  noiseLayer(g, w, h, 4, ['#8f8f8a', '#bdbdb8', '#a6a6a1'], 0.35);
  for (let i = 0; i < 9000; i++) { g.fillStyle = pick(['rgba(70,70,68,.35)', 'rgba(230,230,225,.35)', 'rgba(120,115,105,.3)']); g.fillRect(Math.random() * w, Math.random() * h, 1 + Math.random() * 1.5, 1 + Math.random() * 1.5); }
  for (let i = 0; i < 14; i++) { g.fillStyle = `rgba(${pick(['80,78,70', '110,100,85', '60,60,62'])},.1)`; g.beginPath(); g.ellipse(Math.random() * w, Math.random() * h, 20 + Math.random() * 60, 14 + Math.random() * 40, Math.random() * 3, 0, 7); g.fill(); }
  for (let i = 0; i < 5; i++) { let x = Math.random() * w, y = Math.random() * h; g.strokeStyle = 'rgba(50,50,50,.45)'; g.lineWidth = 1; g.beginPath(); g.moveTo(x, y); for (let k = 0; k < 8; k++) { x += (Math.random() - .5) * 40; y += (Math.random() - .5) * 40; g.lineTo(x, y); } g.stroke(); }
  g.fillStyle = 'rgba(45,45,45,.55)'; g.fillRect(0, 0, w, 4); g.fillRect(0, 0, 4, h); g.fillStyle = 'rgba(255,255,255,.25)'; g.fillRect(0, 4, w, 2); g.fillRect(4, 0, 2, h);
}, 1, 1);

// wind for grass and leaves (vertex shader sway, top of each card moves most)
const windU = { value: 0 };
function windify(mat, amp) {
  mat.onBeforeCompile = sh => {
    sh.uniforms.uTime = windU;
    sh.vertexShader = 'uniform float uTime;\n' + sh.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
      #ifdef USE_INSTANCING
        vec3 ip = vec3(instanceMatrix[3][0], instanceMatrix[3][1], instanceMatrix[3][2]);
      #else
        vec3 ip = vec3(0.0);
      #endif
      float sw = sin(uTime * 1.7 + ip.x * 0.35 + ip.z * 0.27) + 0.45 * sin(uTime * 3.3 + ip.x * 0.9 + ip.z * 0.6);
      transformed.x += sw * ${amp.toFixed(3)} * uv.y; transformed.z += cos(uTime * 1.3 + ip.z * 0.4) * ${(amp * 0.6).toFixed(3)} * uv.y;`);
  };
  return mat;
}
function crossQuadGeo() { // two crossed upright quads, 1x1, bottom at y=0
  const a = new T.PlaneGeometry(1, 1).translate(0, 0.5, 0), b = a.clone().rotateY(Math.PI / 2);
  const g = new T.BufferGeometry(); const pa = a.attributes, pb = b.attributes;
  const cat = (x, y) => { const r = new Float32Array(x.array.length + y.array.length); r.set(x.array); r.set(y.array, x.array.length); return r; };
  g.setAttribute('position', new T.BufferAttribute(cat(pa.position, pb.position), 3)); g.setAttribute('normal', new T.BufferAttribute(cat(pa.normal, pb.normal), 3)); g.setAttribute('uv', new T.BufferAttribute(cat(pa.uv, pb.uv), 2));
  const ia = a.index.array, ib = b.index.array, idx = new Uint16Array(ia.length + ib.length); idx.set(ia); for (let i = 0; i < ib.length; i++) idx[ia.length + i] = ib[i] + pa.position.count; g.setIndex(new T.BufferAttribute(idx, 1));
  return g;
}
const PM = (o) => new T.MeshPhysicalMaterial(o);

Object.assign(mats, {
  trunk: M(0xffffff, { map: TXR.bark, bumpMap: bumpOf(TXR.bark), bumpScale: 0.04, roughness: 0.95 }),
  wood: M(0xffffff, { map: TXR.wood, bumpMap: bumpOf(TXR.wood), bumpScale: 0.01, roughness: 0.75 }),
  deck: M(0xffffff, { map: TXR.deck, bumpMap: bumpOf(TXR.deck), bumpScale: 0.01, roughness: 0.75 }),
  path: M(0xffffff, { map: TXR.pavers, bumpMap: bumpOf(TXR.pavers), bumpScale: 0.02, roughness: 0.92 }),
  stone: M(0xffffff, { map: TXR.stone, bumpMap: bumpOf(TXR.stone), bumpScale: 0.03, roughness: 0.9 }),
  sand: M(0xffffff, { map: TXR.sand, roughness: 1 }),
  water: PM({ color: 0xffffff, map: TXR.water, roughness: 0.06, metalness: 0.1, clearcoat: 1, transparent: true, opacity: 0.88 }),
  slide: PM({ color: 0xffffff, map: TXR.slideBed, bumpMap: bumpOf(TXR.slideBed), bumpScale: 0.004, roughness: 0.32, clearcoat: 1, clearcoatRoughness: 0.06 }),
  slide2: PM({ color: 0xffffff, map: TXR.slideWall, bumpMap: bumpOf(TXR.slideWall), bumpScale: 0.006, roughness: 0.38, clearcoat: 0.8, clearcoatRoughness: 0.1 }),
  post: PM({ color: 0x1d6fd8, map: TXR.paint, roughness: 0.35, clearcoat: 0.6, clearcoatRoughness: 0.2 }),
  metal: M(0xffffff, { map: TXR.metal, metalness: 0.75, roughness: 0.35 }),
  roof: PM({ color: 0xffffff, map: TXR.roof, roughness: 0.45, clearcoat: 0.5, side: T.DoubleSide }),
  concrete: M(0xffffff, { map: retex(TXR.concrete, 0.5, 0.5), bumpMap: bumpOf(retex(TXR.concrete, 0.5, 0.5)), bumpScale: 0.02, roughness: 0.92 }),
  lampPost: PM({ color: 0x24503a, map: TXR.paint, roughness: 0.4, clearcoat: 0.5 }),
});
const geo = {
  box: new T.BoxGeometry(1, 1, 1),
  cyl: new T.CylinderGeometry(1, 1, 1, 12).translate(0, 0.5, 0),
  cylC: new T.CylinderGeometry(1, 1, 1, 12),
  sph: new T.SphereGeometry(1, 16, 12),
  ico: new T.IcosahedronGeometry(1, 1),
};
const worldMeshes = []; // things bullets can hit
function mesh(g, m, x, y, z, sx = 1, sy = 1, sz = 1, parent = scene, shoot = true) {
  const o = new T.Mesh(g, m); o.position.set(x, y, z); o.scale.set(sx, sy, sz);
  o.castShadow = true; o.receiveShadow = true; parent.add(o); if (shoot) worldMeshes.push(o); return o;
}

// ---------------------------------------------------------------- colliders
const boxes = [], cyls = [], ramps = [], pits = [];
function addBox(x0, y0, z0, x1, y1, z1, fr = 0.8) { const b = { x0, y0, z0, x1, y1, z1, fr }; boxes.push(b); return b; }
function solidBox(m, x0, y0, z0, x1, y1, z1, fr) {
  addBox(x0, y0, z0, x1, y1, z1, fr);
  return mesh(geo.box, m, (x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2, x1 - x0, y1 - y0, z1 - z0);
}
function addCyl(x, z, r, h, y0 = 0) { cyls.push({ x, z, r, h, y0 }); }
// ramp: from start (sx,sz) along unit (dx,dz) for len, width w, height h0 -> h1
function addRamp(sx, sz, dx, dz, len, w, h0, h1, fr, rails, slide) {
  const s = (h1 - h0) / len; const nl = Math.hypot(s, 1);
  const r = { sx, sz, dx, dz, len, w, h0, h1, fr, rails, slide, s, nx: -s * dx / nl, ny: 1 / nl, nz: -s * dz / nl, thick: 0.9 };
  ramps.push(r); return r;
}
function rampAt(r, x, z) {
  const ox = x - r.sx, oz = z - r.sz; const u = ox * r.dx + oz * r.dz; const v = ox * -r.dz + oz * r.dx;
  return { u, v, h: r.h0 + r.s * u, inside: u >= 0 && u <= r.len && Math.abs(v) <= r.w / 2 };
}
const RING = { cx: -30, cz: -10, half: 7, floor: 1.0 };
function inRing(x, z, m = 0) { return Math.abs(x - RING.cx) < RING.half - m && Math.abs(z - RING.cz) < RING.half - m; }
function pitAt(x, z, m = 0) { for (const p of pits) if (x > p.x0 - m && x < p.x1 + m && z > p.z0 - m && z < p.z1 + m) return p; return null; }

// Highest walkable surface at (x,z) not above maxY.
function supportAt(x, z, maxY, pad = 0) {
  let h = pitAt(x, z) ? -4 : 0, what = null;
  for (const b of boxes) if (x > b.x0 - pad && x < b.x1 + pad && z > b.z0 - pad && z < b.z1 + pad && b.y1 <= maxY && b.y1 > h) { h = b.y1; what = b; }
  for (const r of ramps) { const q = rampAt(r, x, z); if (q.inside && q.h <= maxY + 0.05 && q.h > h - 0.0001 && q.h > maxY - 1.6) { h = q.h; what = r; } }
  return { h, what };
}

// Verlet particle contact: push out along n by depth, kill inward velocity, apply friction.
function contact(p, nx, ny, nz, depth, fr, bounce) {
  // velocity from BEFORE the push-out, so a deep correction never turns into a launch
  let vx = p.x - p.px, vy = p.y - p.py, vz = p.z - p.pz;
  p.x += nx * depth; p.y += ny * depth; p.z += nz * depth;
  let vn = vx * nx + vy * ny + vz * nz;
  if (vn < 0) { const k = vn * (1 + bounce); vx -= nx * k; vy -= ny * k; vz -= nz * k; vn = -vn * bounce; }
  const tx = vx - nx * vn, ty = vy - ny * vn, tz = vz - nz * vn;
  vx = nx * vn + tx * fr; vy = ny * vn + ty * fr; vz = nz * vn + tz * fr;
  p.px = p.x - vx; p.py = p.y - vy; p.pz = p.z - vz;
}
function collide(p, bounce = 0.15, ropes = true) {
  const r = p.r; let ground = false;
  // grinder pit walls
  if (p.y < 0.02) for (const q of pits) {
    if (p.x > q.x0 - r && p.x < q.x1 + r && p.z > q.z0 - r && p.z < q.z1 + r) {
      if (p.x < q.x0 + r) contact(p, 1, 0, 0, q.x0 + r - p.x, 0.9, 0.3); else if (p.x > q.x1 - r) contact(p, -1, 0, 0, p.x - (q.x1 - r), 0.9, 0.3);
      if (p.z < q.z0 + r) contact(p, 0, 0, 1, q.z0 + r - p.z, 0.9, 0.3); else if (p.z > q.z1 - r) contact(p, 0, 0, -1, p.z - (q.z1 - r), 0.9, 0.3);
    }
  }
  const gy = pitAt(p.x, p.z) ? -4 : 0;
  if (p.y < gy + r) { contact(p, 0, 1, 0, gy + r - p.y, 0.78, bounce); ground = true; }
  for (const b of boxes) {
    if (p.x < b.x0 - r || p.x > b.x1 + r || p.y < b.y0 - r || p.y > b.y1 + r || p.z < b.z0 - r || p.z > b.z1 + r) continue;
    const d = [p.x - (b.x0 - r), (b.x1 + r) - p.x, p.y - (b.y0 - r), (b.y1 + r) - p.y, p.z - (b.z0 - r), (b.z1 + r) - p.z];
    let k = 3, m = d[3] * 0.6; // prefer pushing up onto tops
    for (let i = 0; i < 6; i++) if (d[i] < m) { m = d[i]; k = i; }
    const n = [[-1, 0, 0], [1, 0, 0], [0, -1, 0], [0, 1, 0], [0, 0, -1], [0, 0, 1]][k];
    contact(p, n[0], n[1], n[2], d[k], b.fr, bounce); if (k === 3) ground = true;
  }
  for (const c of cyls) {
    if (p.y > c.h + r || p.y < c.y0) continue;
    const dx = p.x - c.x, dz = p.z - c.z, d2 = dx * dx + dz * dz, rr = c.r + r;
    if (d2 < rr * rr) { const d = Math.sqrt(d2) || 1e-4; contact(p, dx / d, 0, dz / d, rr - d, 0.9, 0.3); }
  }
  for (const q of ramps) {
    const a = rampAt(q, p.x, p.z);
    if (a.u < 0 || a.u > q.len || Math.abs(a.v) > q.w / 2 + 0.05) continue;
    const dist = (p.y - a.h) * q.ny;
    if (dist < r && dist > -q.thick) { contact(p, q.nx, q.ny, q.nz, r - dist, q.fr, 0.05); ground = true; }
    if (q.rails && p.y > a.h - 0.3 && p.y < a.h + 0.9) {
      const lim = q.w / 2 - r;
      if (a.v > lim) contact(p, q.dz, 0, -q.dx, a.v - lim, 0.97, 0.3); else if (a.v < -lim) contact(p, -q.dz, 0, q.dx, -lim - a.v, 0.97, 0.3);
    }
  }
  if (ropes) { // boxing ring ropes keep dummies in (bouncy)
    const px = p.px - RING.cx, pz = p.pz - RING.cz, H = RING.half - 0.3;
    if (Math.abs(px) < H + 0.05 && Math.abs(pz) < H + 0.05 && p.y > RING.floor && p.y < RING.floor + 1.7) {
      const x = p.x - RING.cx, z = p.z - RING.cz;
      if (x > H) contact(p, -1, 0, 0, x - H, 0.9, 0.7); else if (x < -H) contact(p, 1, 0, 0, -H - x, 0.9, 0.7);
      if (z > H) contact(p, 0, 0, -1, z - H, 0.9, 0.7); else if (z < -H) contact(p, 0, 0, 1, -H - z, 0.9, 0.7);
    }
  }
  const B = 74; // park fence
  if (p.x > B) contact(p, -1, 0, 0, p.x - B, 0.8, 0.3); if (p.x < -B) contact(p, 1, 0, 0, -B - p.x, 0.8, 0.3);
  if (p.z > B) contact(p, 0, 0, -1, p.z - B, 0.8, 0.3); if (p.z < -B) contact(p, 0, 0, 1, -B - p.z, 0.8, 0.3);
  return ground;
}

// ---------------------------------------------------------------- the park
const R = rng(7);
const blockers = []; // rects to keep trees/animals out of
function block(x0, z0, x1, z1) { blockers.push({ x0, z0, x1, z1 }); }
function blocked(x, z, m = 0) { for (const b of blockers) if (x > b.x0 - m && x < b.x1 + m && z > b.z0 - m && z < b.z1 + m) return true; return false; }

const grinders = [];
function makeGrinder(cx, cz, lx, lz) {
  const p = { x0: cx - lx / 2, x1: cx + lx / 2, z0: cz - lz / 2, z1: cz + lz / 2, cx, cz, alongX: lx >= lz };
  pits.push(p); block(p.x0 - 3, p.z0 - 3, p.x1 + 3, p.z1 + 3);
  // walls of the pit
  mesh(geo.box, mats.pit, cx, -2, p.z0 - 0.1, lx, 4, 0.2); mesh(geo.box, mats.pit, cx, -2, p.z1 + 0.1, lx, 4, 0.2);
  mesh(geo.box, mats.pit, p.x0 - 0.1, -2, cz, 0.2, 4, lz); mesh(geo.box, mats.pit, p.x1 + 0.1, -2, cz, 0.2, 4, lz);
  mesh(geo.box, mats.pit, cx, -4.05, cz, lx, 0.1, lz);
  // hazard rim (low so you can step over it)
  const t = 0.35, h = 0.32;
  solidBox(mats.hazard, p.x0 - t, 0, p.z0 - t, p.x1 + t, h, p.z0);
  solidBox(mats.hazard, p.x0 - t, 0, p.z1, p.x1 + t, h, p.z1 + t);
  solidBox(mats.hazard, p.x0 - t, 0, p.z0, p.x0, h, p.z1);
  solidBox(mats.hazard, p.x1, 0, p.z0, p.x1 + t, h, p.z1);
  // two spiked rollers
  const L = p.alongX ? lx : lz, W = p.alongX ? lz : lx;
  const rollers = [];
  for (const s of [-1, 1]) {
    const g = new T.Group();
    const core = new T.Mesh(geo.cylC, mats.steel); core.scale.set(0.55, L - 0.2, 0.55); core.castShadow = true; g.add(core);
    for (let i = 0; i < 26; i++) {
      const sp = new T.Mesh(geo.box, mats.dark); const a = i * 2.4, y = -L / 2 + 0.3 + (i / 26) * (L - 0.6);
      sp.position.set(Math.cos(a) * 0.62, y, Math.sin(a) * 0.62); sp.rotation.y = -a; sp.scale.set(0.3, 0.12, 0.12); g.add(sp);
    }
    if (p.alongX) { g.rotation.z = Math.PI / 2; g.position.set(cx, -1.3, cz + s * W * 0.24); } else { g.rotation.x = Math.PI / 2; g.position.set(cx + s * W * 0.24, -1.3, cz); }
    scene.add(g); rollers.push({ g, s });
  }
  // sign
  const post = mesh(geo.cylC, mats.metal, p.x1 + 1.2, 1.1, p.z0 - 1.2, 0.06, 2.2, 0.06);
  const sign = signTexture('⚠ GRINDER ⚠', '#ffc300', '#111');
  mesh(geo.box, new T.MeshStandardMaterial({ map: sign }), p.x1 + 1.2, 2.3, p.z0 - 1.2, 1.8, 0.6, 0.06, scene, false);
  addCyl(post.position.x, post.position.z, 0.08, 2.6);
  grinders.push({ p, rollers, hum: 0 });
}
function signTexture(text, bg, fg) {
  const c = document.createElement('canvas'); c.width = 512; c.height = 160; const g = c.getContext('2d');
  g.fillStyle = bg; g.fillRect(0, 0, 512, 160); g.fillStyle = fg; g.font = 'bold 74px Impact, Arial Black, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, 256, 84);
  const t = new T.CanvasTexture(c); t.encoding = T.sRGBEncoding; return t;
}

const TREE = { trunk: [], core: [], cards: [], cone: [] };
const _o3 = new T.Object3D(), _upv = new T.Vector3(0, 1, 0);
function treePart(list, x, y, z, sx, sy, sz, q, color) { _o3.position.set(x, y, z); if (q) _o3.quaternion.copy(q); else _o3.quaternion.identity(); _o3.scale.set(sx, sy, sz); _o3.updateMatrix(); list.push({ m: _o3.matrix.clone(), c: color }); }
function tree(x, z, s) {
  const tint = new T.Color().setHSL(0.27 + R() * 0.07, 0.35 + R() * 0.25, 0.75 + R() * 0.25);
  if (R() < 0.3) { // pine
    const H = 6.5 * s; treePart(TREE.trunk, x, 0, z, 0.24 * s, H * 0.55, 0.24 * s);
    for (let i = 0; i < 4; i++) { const r = (2.2 - i * 0.45) * s, y = (1.3 + i * 1.25) * s; treePart(TREE.cone, x, y, z, r, 2.3 * s, r, new T.Quaternion().setFromAxisAngle(_upv, R() * 6.28), tint); }
    addCyl(x, z, 0.28 * s, 3 * s); return;
  }
  const H = 2.7 * s; treePart(TREE.trunk, x, 0, z, 0.27 * s, H, 0.27 * s);
  const clusters = [[x, H + 0.9 * s, z, 1.35 * s]];
  const nb = 3 + (R() * 2 | 0);
  for (let i = 0; i < nb; i++) {
    const ph = i / nb * 6.28 + R(), th = 0.55 + R() * 0.35, len = (1.5 + R() * 0.7) * s, y0 = (1.7 + R() * 0.8) * s;
    const dir = new T.Vector3(Math.sin(th) * Math.cos(ph), Math.cos(th), Math.sin(th) * Math.sin(ph));
    treePart(TREE.trunk, x, y0, z, 0.11 * s, len, 0.11 * s, new T.Quaternion().setFromUnitVectors(_upv, dir));
    clusters.push([x + dir.x * len, y0 + dir.y * len + 0.3 * s, z + dir.z * len, (1.0 + R() * 0.35) * s]);
  }
  for (const [cx, cy, cz, r] of clusters) {
    treePart(TREE.core, cx, cy, cz, r * 0.68, r * 0.6, r * 0.68, null, tint);
    for (let k = 0; k < 24; k++) {
      const v = new T.Vector3(R() - .5, (R() - .3) * 0.9, R() - .5).normalize();
      const q = new T.Quaternion().setFromEuler(new T.Euler(R() * 6.28, R() * 6.28, R() * 6.28)); const cs = (1.2 + R() * 0.7) * s;
      treePart(TREE.cards, cx + v.x * r * (0.45 + R() * 0.45), cy + v.y * r * (0.4 + R() * 0.4), cz + v.z * r * (0.45 + R() * 0.45), cs, cs, cs, q, tint);
    }
  }
  addCyl(x, z, 0.3 * s, H);
}
function finishTrees() {
  const make = (geom, mat, list, shadow = true, shoot = false) => {
    if (!list.length) return null; const im = new T.InstancedMesh(geom, mat, list.length);
    list.forEach((e, i) => { im.setMatrixAt(i, e.m); if (e.c) im.setColorAt(i, e.c); });
    if (im.instanceColor) im.instanceColor.needsUpdate = true;
    im.castShadow = shadow; im.receiveShadow = true; scene.add(im); if (shoot) worldMeshes.push(im); return im;
  };
  make(new T.CylinderGeometry(0.62, 1, 1, 10, 1).translate(0, 0.5, 0), mats.trunk, TREE.trunk, true, true);
  make(new T.IcosahedronGeometry(1, 2), M(0x7f9f70, { map: TXR.leafCore, roughness: 0.95 }), TREE.core, true, true);
  make(new T.ConeGeometry(1, 1, 12, 3).translate(0, 0.5, 0), M(0xffffff, { map: TXR.needles, bumpMap: bumpOf(TXR.needles), bumpScale: 0.05, roughness: 0.95 }), TREE.cone, true, true);
  const leafMat = windify(M(0xffffff, { map: TXR.leaves, alphaTest: 0.5, side: T.DoubleSide, roughness: 0.75 }), 0.12);
  const cards = make(new T.PlaneGeometry(1, 1), leafMat, TREE.cards, true, false);
  if (cards) cards.customDepthMaterial = new T.MeshDepthMaterial({ depthPacking: T.RGBADepthPacking, map: TXR.leaves, alphaTest: 0.5 });
}
// ---------------------------------------------------------------- deadly park machines
const HZ = { press: null, ball: null, pads: [], mines: [], fence: null };
const noGrass = []; // circles/rects grass should skip
function hazardSign(text, x, z, rot = 0) {
  const g = new T.Group(); g.position.set(x, 0, z); g.rotation.y = rot; scene.add(g);
  mesh(geo.cyl, mats.metal, 0, 0, 0, 0.05, 2.2, 0.05, g, false);
  mesh(geo.box, new T.MeshStandardMaterial({ map: signTexture(text, '#ffc300', '#111') }), 0, 2.2, 0, 2, 0.62, 0.05, g, false);
}
function buildHazards() {
  // --- HYDRAULIC PRESS
  { const X = -44, Z = -30;
    const steel = PM({ color: 0x5b6270, metalness: 0.8, roughness: 0.35, clearcoat: 0.3 });
    solidBox(mats.hazard, X - 2.2, 0, Z - 2.2, X + 2.2, 0.3, Z + 2.2);
    for (const sx of [-1, 1]) { mesh(geo.box, steel, X + sx * 2.45, 3.6, Z, 0.4, 7.2, 0.6); addBox(X + sx * 2.45 - 0.2, 0, Z - 0.3, X + sx * 2.45 + 0.2, 7.2, Z + 0.3); }
    mesh(geo.box, steel, X, 7.4, Z, 5.4, 0.7, 1.4);
    const head = new T.Group(); scene.add(head);
    const hm = new T.Mesh(geo.box, steel); hm.scale.set(4, 0.8, 4); hm.position.y = 0.4; hm.castShadow = true; head.add(hm);
    const stripe = new T.Mesh(geo.box, mats.hazard); stripe.scale.set(4.02, 0.25, 4.02); stripe.position.y = 0.12; head.add(stripe);
    const rod = new T.Mesh(geo.cylC, mats.steel); rod.castShadow = true; scene.add(rod);
    hazardSign('⚠ CRUSHER ⚠', X + 3.6, Z + 2.8, -0.5);
    HZ.press = { X, Z, head, rod, y: 4.6, t: 0, slam: false };
    block(X - 4, Z - 4, X + 4, Z + 4); noGrass.push([X, Z, 3.4]);
  }
  // --- WRECKING BALL
  { const X = 20, Z = 31, PY = 11.5, L = 9.3;
    for (const sz of [-1, 1]) { mesh(geo.cyl, mats.post, X, 0, Z + sz * 3.2, 0.25, PY + 0.4, 0.25); addCyl(X, Z + sz * 3.2, 0.25, PY + 0.4); }
    mesh(geo.box, mats.post, X, PY + 0.3, Z, 0.5, 0.5, 7);
    const ball = new T.Mesh(new T.SphereGeometry(1.1, 32, 20), PM({ color: 0x2a2a2e, metalness: 0.9, roughness: 0.35, clearcoat: 0.5 })); ball.castShadow = true; scene.add(ball);
    const chain = []; for (let i = 0; i < 14; i++) { const c = new T.Mesh(new T.TorusGeometry(0.12, 0.035, 6, 12), mats.steel); c.castShadow = true; scene.add(c); chain.push(c); }
    hazardSign('⚠ WRECKING BALL ⚠', X - 5, Z + 5, 0.4);
    HZ.ball = { X, Z, PY, L, ball, chain, pos: new T.Vector3(), vel: new T.Vector3() };
    block(X - 11, Z - 4, X + 11, Z + 4);
  }
  // --- LAUNCH PADS
  const padTex = tex(256, 256, (g, w, h) => {
    const gr = g.createRadialGradient(128, 128, 10, 128, 128, 128); gr.addColorStop(0, '#fff3b0'); gr.addColorStop(0.6, '#ff8c1a'); gr.addColorStop(1, '#b3400a'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
    g.fillStyle = '#fff'; for (let i = 0; i < 3; i++) { const y = 170 - i * 50; g.beginPath(); g.moveTo(70, y + 30); g.lineTo(128, y - 15); g.lineTo(186, y + 30); g.lineTo(166, y + 30); g.lineTo(128, y + 5); g.lineTo(90, y + 30); g.fill(); }
  });
  for (const [x, z] of [[-12, 20], [16, -30], [44, 24], [-22, -36], [36, -50]]) {
    const pad = new T.Mesh(new T.CylinderGeometry(1.25, 1.35, 0.14, 32), [M(0x444444), M(0xffffff, { map: padTex, emissive: 0xff6a00, emissiveIntensity: 0.35, emissiveMap: padTex }), M(0x444444)]);
    pad.position.set(x, 0.07, z); pad.receiveShadow = true; scene.add(pad);
    HZ.pads.push({ x, z, mesh: pad, cd: 0 }); block(x - 2, z - 2, x + 2, z + 2); noGrass.push([x, z, 1.8]);
  }
  // --- MINEFIELD
  { const cx = -16, cz = 56;
    hazardSign('⚠ MINEFIELD ⚠', cx + 7.5, cz - 7, 0.6); hazardSign('⚠ MINEFIELD ⚠', cx - 7.5, cz + 7, 3.4);
    const body = PM({ color: 0x3d4a2a, metalness: 0.5, roughness: 0.5 });
    for (let i = 0, tries = 0; i < 9 && tries < 200; tries++) {
      const x = cx + rand(-6, 6), z = cz + rand(-6, 6); if (HZ.mines.some(m => Math.hypot(m.x - x, m.z - z) < 2.4)) continue;
      const g = new T.Group(); g.position.set(x, 0, z); scene.add(g);
      const b = new T.Mesh(new T.CylinderGeometry(0.28, 0.32, 0.09, 18), body); b.position.y = 0.045; b.castShadow = true; g.add(b);
      const led = new T.Mesh(new T.SphereGeometry(0.045, 8, 6), new T.MeshBasicMaterial({ color: 0xff2020 })); led.position.y = 0.1; g.add(led);
      HZ.mines.push({ x, z, g, led, armed: true, t: 0 }); i++;
    }
    block(cx - 8, cz - 8, cx + 8, cz + 8);
  }
  // --- ELECTRIC FENCE (south edge of the skate park)
  { const z = -17, x0 = 48, x1 = 70;
    for (let x = x0; x <= x1 + 0.01; x += 5.5) { mesh(geo.cyl, mats.metal, x, 0, z, 0.07, 1.8, 0.07); for (const y of [0.45, 0.95, 1.45]) mesh(geo.sph, M(0xffffff), x, y, z, 0.06, 0.06, 0.06, scene, false); mesh(geo.box, mats.hazard, x, 1.15, z + 0.08, 0.35, 0.25, 0.02, scene, false); }
    const wireMat = new T.MeshBasicMaterial({ color: 0x7df9ff });
    const wires = [0.45, 0.95, 1.45].map(y => { const w = new T.Mesh(geo.cylC, wireMat); w.rotation.z = Math.PI / 2; w.position.set((x0 + x1) / 2, y, z); w.scale.set(0.035, x1 - x0, 0.035); scene.add(w); return w; });
    addBox(x0, 0, z - 0.06, x1, 1.6, z + 0.06);
    hazardSign('⚡ DANGER: 10,000 VOLTS ⚡', x0 - 1.5, z + 1.5, 0.3);
    HZ.fence = { z, x0, x1, wires, hum: 0 }; block(x0 - 2, z - 2, x1 + 2, z + 2);
  }
}
function blockedHaz(x, z) { return (Math.abs(x + 44) < 4 && Math.abs(z + 30) < 4) || (Math.abs(x - 20) < 11 && Math.abs(z - 31) < 4) || (Math.abs(x + 16) < 8.5 && Math.abs(z - 56) < 8.5) || HZ.pads.some(p => Math.hypot(x - p.x, z - p.z) < 2); }
function nearestPart(d, k) { return d.parts.find(t => t.b === k) || d.parts.find(t => t.a === k) || d.parts[2]; }
function updateHazards(dt) {
  // press: wait, SLAM, hold, rise
  const pr = HZ.press;
  if (pr) {
    pr.t = (pr.t + dt) % 6; const t = pr.t; let y;
    if (t < 3) y = 4.6; else if (t < 3.25) y = 4.6 - (t - 3) / 0.25 * 4.3; else if (t < 4.2) y = 0.3; else y = 0.3 + (t - 4.2) / 1.8 * 4.3;
    if (t >= 3.25 && !pr.slam) { pr.slam = true; at(new T.Vector3(pr.X, 0.5, pr.Z), () => { sfx.clank(); sfx.thud(1.6); noise(0.4, 200, 0.8); }); if (camera.position.distanceTo(new T.Vector3(pr.X, 1, pr.Z)) < 20) shake(0.35); puff(new T.Vector3(pr.X + 2, 0.4, pr.Z), 0xcfcfcf, 6, 0.3); }
    if (t < 3) pr.slam = false;
    pr.y = y; pr.head.position.set(pr.X, y, pr.Z); pr.rod.position.set(pr.X, (y + 0.8 + 7.05) / 2, pr.Z); pr.rod.scale.set(0.3, Math.max(0.1, 7.05 - y - 0.8), 0.3);
    for (const d of dummies) {
      if (d.removed) continue; let squash = 0;
      for (const q of d.p) {
        if (Math.abs(q.x - pr.X) > 2 || Math.abs(q.z - pr.Z) > 2 || q.y > y + 0.8 || q.y < 0.1) continue;
        if (q.y + q.r > y) { q.y = Math.max(0.3 + q.r * 0.3, y - q.r); q.py = q.y; d.pressed = now; if (y < 0.3 + q.r * 2.2) squash++; }
      }
      if (squash > 3) {
        for (const q of d.p) { q.y = 0.33; q.py = q.y; q.x += (q.x - pr.X) * 0.12; q.z += (q.z - pr.Z) * 0.12; }
        if (!d.crushed) { d.crushed = true; for (let k = 0; k < 4; k++) d.breakBone(pick(d.parts)); for (const q of d.parts) q.hurt = Math.min(1, q.hurt + 0.6);
          for (let k = 0; k < 60; k++) spawnBlood(new T.Vector3(pr.X + rand(-1.5, 1.5), 0.4, pr.Z + rand(-1.5, 1.5)), new T.Vector3(rand(-1, 1), 0.3, rand(-1, 1)).normalize(), 1, 7);
          at(new T.Vector3(pr.X, 0.5, pr.Z), () => sfx.splat()); popText(new T.Vector3(pr.X, 1.4, pr.Z), 'CRUSHED!', 'ko');
          if (d.alive) { d.causeHint = CAUSE.crush; d.hp = 0; d.die('crush'); } }
      } else if (y > 2) d.crushed = false;
    }
    const pp = player.pos;
    if (Math.abs(pp.x - pr.X) < 2.3 && Math.abs(pp.z - pr.Z) < 2.3 && y < pp.y + 1.8 && pp.y < y) { const dx = pp.x - pr.X, dz = pp.z - pr.Z; if (Math.abs(dx) > Math.abs(dz)) pp.x = pr.X + Math.sign(dx || 1) * 2.6; else pp.z = pr.Z + Math.sign(dz || 1) * 2.6; player.vel.set(Math.sign(dx) * 4, 3, Math.sign(dz) * 4); shake(0.4); toast('NOPE!', 'the crusher is for dummies'); }
  }
  // wrecking ball: a real pendulum
  const wb = HZ.ball;
  if (wb) {
    const w = Math.sqrt(9.81 / wb.L), th = 1.05 * Math.sin(now * w), om = 1.05 * w * Math.cos(now * w);
    const px = wb.X + Math.sin(th) * wb.L, py = wb.PY - Math.cos(th) * wb.L;
    wb.vel.set(Math.cos(th) * wb.L * om, Math.sin(th) * wb.L * om, 0); wb.pos.set(px, py, wb.Z); wb.ball.position.copy(wb.pos); wb.ball.rotation.z = th;
    wb.chain.forEach((c, i) => { const k = (i + 0.5) / wb.chain.length * (wb.L - 1.1); c.position.set(wb.X + Math.sin(th) * k, wb.PY - Math.cos(th) * k, wb.Z); c.rotation.set(i % 2 ? Math.PI / 2 : 0, 0, th + Math.PI / 2); });
    const sp = wb.vel.length(), R = 1.1;
    for (const d of dummies) {
      if (d.removed) continue;
      for (let k = 0; k < 16; k++) {
        const q = d.p[k], dx = q.x - px, dy = q.y - py, dz = q.z - wb.Z, dd = Math.hypot(dx, dy, dz), rr = R + q.r;
        if (dd >= rr || dd < 1e-4) continue;
        const nx = dx / dd, ny = dy / dd, nz = dz / dd; q.x = px + nx * rr; q.y = py + ny * rr; q.z = wb.Z + nz * rr;
        const vx = wb.vel.x * 1.5 + nx * 3, vy = wb.vel.y * 1.2 + ny * 3 + 2, vz = nz * 3; q.px = q.x - vx * STEP; q.py = q.y - vy * STEP; q.pz = q.z - vz * STEP;
        if (sp > 3 && (d.ballCD || 0) < now) {
          d.ballCD = now + 0.6; d.causeHint = CAUSE.ball; const dir = new T.Vector3(wb.vel.x, 0.4 * sp, 0).normalize();
          d.velAll(wb.vel.x * 0.9, 3 + sp * 0.4, 0, 1); d.hit(nearestPart(d, k), new T.Vector3(q.x, q.y, q.z), dir, sp * 2.2, sp * 9, 'blunt');
          at(wb.pos, () => { sfx.clank(); sfx.thud(1.5); }); popText(new T.Vector3(q.x, q.y + 0.6, q.z), pick(['WRECKED', 'BONG!', 'DEMOLISHED']));
        }
      }
    }
    const pc = new T.Vector3(player.pos.x, player.pos.y + 1, player.pos.z), pd = pc.distanceTo(wb.pos);
    if (pd < R + 0.5 && sp > 2) { const n = pc.clone().sub(wb.pos).normalize(); player.vel.set(wb.vel.x * 1.2 + n.x * 4, 6, n.z * 4); player.pos.addScaledVector(n, R + 0.5 - pd); shake(0.6); sfx.clank(); }
  }
  // launch pads
  for (const pad of HZ.pads) {
    pad.cd -= dt; pad.mesh.material[1].emissiveIntensity = 0.35 + 0.25 * Math.sin(now * 6);
    for (const d of dummies) {
      if (d.removed || (d.padCD || 0) > now) continue;
      const q = d.p[PELV], f1 = d.p[LF], f2 = d.p[RF];
      const on = [q, f1, f2].some(o => Math.hypot(o.x - pad.x, o.z - pad.z) < 1.3 && o.y < 0.6);
      if (on) { d.padCD = now + 1.2; d.velAll(rand(-2, 2), 21, rand(-2, 2), 1); for (let i = 0; i < 16; i++) d.vel(i, rand(-1.5, 1.5), rand(0, 3), rand(-1.5, 1.5)); d.stun = Math.max(d.stun, 1); d.balance = 0;
        at(new T.Vector3(pad.x, 0.3, pad.z), () => { tone(180, 900, 0.35, 0.5, 'sine'); noise(0.2, 1500, 0.4, 'bandpass', 2, 4000); }); say(d, 'launched', true); puff(new T.Vector3(pad.x, 0.3, pad.z), 0xffd28a, 8, 0.25); }
    }
    if (player.pos.y < 0.4 && Math.hypot(player.pos.x - pad.x, player.pos.z - pad.z) < 1.3 && pad.cd <= 0) { pad.cd = 0.8; player.vel.y = 23; player.ground = false; player.on = null; tone(180, 900, 0.35, 0.5, 'sine'); shake(0.2); }
  }
  // mines
  for (const m of HZ.mines) {
    if (!m.armed) { m.t -= dt; if (m.t <= 0) { m.armed = true; m.g.visible = true; } continue; }
    m.led.visible = Math.sin(now * 8 + m.x) > 0;
    let boom = Math.hypot(player.pos.x - m.x, player.pos.z - m.z) < 0.7 && player.pos.y < 0.5;
    if (!boom) for (const d of dummies) { if (d.removed) continue; for (const q of d.p) if (q.y < 0.5 && Math.hypot(q.x - m.x, q.z - m.z) < 0.55) { boom = true; break; } if (boom) break; }
    if (boom) { m.armed = false; m.t = 8; m.g.visible = false; explosion(new T.Vector3(m.x, 0.3, m.z), 6, 110, 26, 0xff8c1a, CAUSE.mine); }
  }
  // electric fence
  const fe = HZ.fence;
  if (fe) {
    const fl = 0.6 + Math.random() * 0.4; fe.wires.forEach(w => w.material.color.setRGB(0.45 * fl, 0.95 * fl, 1));
    for (const d of dummies) {
      if (d.removed) continue; let touch = false;
      for (const q of d.p) if (q.x > fe.x0 && q.x < fe.x1 && Math.abs(q.z - fe.z) < q.r + 0.12 && q.y < 1.65) { touch = true; q.pz = q.z - Math.sign(q.z - fe.z || 1) * 0.04; }
      if (touch) { d.zap = Math.max(d.zap, 0.5); d.koT = 0; d.stun = Math.max(d.stun, 0.8); if (d.alive) { d.hp -= 70 * dt; d.flash = 1; d.faceT = 0.3; if (d.hp <= 0) { d.causeHint = CAUSE.fence; d.die('zap'); } } say(d, 'zap'); fe.hum -= dt; if (fe.hum < 0) { fe.hum = 0.1; at(d.pv(CHEST), () => sfx.zap()); } }
    }
    const pp = player.pos; if (pp.x > fe.x0 && pp.x < fe.x1 && Math.abs(pp.z - fe.z) < 0.5) { player.vel.z = Math.sign(pp.z - fe.z || 1) * 8; player.vel.y = 3; shake(0.3); sfx.zap(); sfx.zap(); }
  }
}
function scatterGrass() {
  const onPath = (x, z) => { const d = Math.hypot(x, z); return (d > 39.6 && d < 43.9) || (Math.abs(x) < 2.6 && Math.abs(z) < 44) || (Math.abs(z) < 2.6 && Math.abs(x) < 44); };
  const make = (texMap, n, smin, smax, tintFn) => {
    const mat = windify(new T.MeshLambertMaterial({ map: texMap, alphaTest: 0.45, side: T.DoubleSide }), 0.09);
    const im = new T.InstancedMesh(crossQuadGeo(), mat, n); const c = new T.Color(); let k = 0;
    for (let tries = 0; k < n && tries < n * 6; tries++) {
      const x = (Math.random() - .5) * 146, z = (Math.random() - .5) * 146;
      if (onPath(x, z) || noGrass.some(([nx, nz, nr]) => Math.hypot(x - nx, z - nz) < nr) || pitAt(x, z, 1) || inRing(x, z, -1.5) || Math.hypot(x + 45, z - 48) < 13.5 || Math.hypot(x, z) < 13.2 || (x > 46 && x < 72 && z > -13 && z < 15) || (Math.abs(x) < 7 && z > 18 && z < 37) || (x > 26 && x < 34 && z > -64 && z < 20)) continue;
      const sc = smin + Math.random() * (smax - smin);
      _o3.position.set(x, 0, z); _o3.quaternion.setFromAxisAngle(_upv, Math.random() * 3.14); _o3.scale.set(sc * 1.2, sc, sc * 1.2); _o3.updateMatrix(); im.setMatrixAt(k, _o3.matrix);
      im.setColorAt(k, tintFn(c)); k++;
    }
    im.count = k; im.instanceColor.needsUpdate = true; im.receiveShadow = true; scene.add(im);
  };
  make(TXR.tuft, 22000, 0.22, 0.46, c => c.setHSL(0.26 + Math.random() * 0.05, 0.4 + Math.random() * 0.3, 0.6 + Math.random() * 0.3));
  make(TXR.flowers, 900, 0.3, 0.5, c => c.setRGB(1, 1, 1));
}
function bench(x, z, rot) {
  const g = new T.Group(); g.position.set(x, 0, z); g.rotation.y = rot; scene.add(g);
  mesh(geo.box, mats.wood, 0, 0.5, 0, 2, 0.1, 0.6, g); mesh(geo.box, mats.wood, 0, 0.9, -0.28, 2, 0.4, 0.08, g);
  for (const sx of [-0.85, 0.85]) mesh(geo.box, mats.dark, sx, 0.25, 0, 0.08, 0.5, 0.55, g);
  const c = Math.abs(Math.cos(rot)) > 0.5; const hx = c ? 1 : 0.32, hz = c ? 0.32 : 1;
  addBox(x - hx, 0, z - hz, x + hx, 0.55, z + hz);
}
function lamp(x, z) {
  mesh(geo.cyl, mats.lampPost, x, 0, z, 0.08, 4, 0.08); mesh(geo.cyl, mats.lampPost, x, 0, z, 0.15, 0.35, 0.15); mesh(geo.sph, M(0xfff5c0, { emissive: 0xffe9a0, emissiveIntensity: 0.6 }), x, 4.1, z, 0.25, 0.25, 0.25, scene, false);
  addCyl(x, z, 0.1, 4);
}

function concreteMat(rx, ry) { const m = mats.concrete.clone(); m.map = retex(TXR.concrete, rx, ry); m.bumpMap = bumpOf(m.map); return m; }
function concreteSlab(x0, z0, x1, z1, y = 0.02) {
  const m = new T.Mesh(new T.PlaneGeometry(x1 - x0, z1 - z0), concreteMat((x1 - x0) / 2.5, (z1 - z0) / 2.5)); m.rotation.x = -Math.PI / 2; m.position.set((x0 + x1) / 2, y, (z0 + z1) / 2); m.receiveShadow = true; scene.add(m); return m;
}
function concreteBox(x0, y0, z0, x1, y1, z1) { return solidBox(concreteMat(Math.max(1, (x1 - x0 + z1 - z0) / 3), Math.max(1, (y1 - y0) / 1.5)), x0, y0, z0, x1, y1, z1, 0.85); }
function concreteRamp(sx, sz, dx, dz, len, w, h0, h1) { // a solid concrete wedge with a walkable/slidable slope
  addRamp(sx, sz, dx, dz, len, w, h0, h1, 0.88);
  const sh = new T.Shape(); sh.moveTo(0, 0); sh.lineTo(len, 0); sh.lineTo(len, h1); sh.lineTo(0, h0); sh.lineTo(0, 0);
  const g = new T.ExtrudeGeometry(sh, { depth: w, bevelEnabled: false }); g.translate(0, 0, -w / 2);
  const m = new T.Mesh(g, mats.concrete); m.rotation.y = Math.atan2(-dz, dx); m.position.set(sx, 0, sz); m.castShadow = m.receiveShadow = true; scene.add(m); worldMeshes.push(m);
  const wall = (ex, ez, hh) => { if (hh < 0.3) return; const hx = Math.abs(dz) * w / 2 + Math.abs(dx) * 0.12, hz = Math.abs(dx) * w / 2 + Math.abs(dz) * 0.12; addBox(ex - hx, 0, ez - hz, ex + hx, hh - 0.05, ez + hz); };
  wall(sx + dx * len, sz + dz * len, h1); wall(sx, sz, h0);
}
function railing(x0, z0, x1, z1, y, h = 1.05, collide = true) {
  const L = Math.hypot(x1 - x0, z1 - z0), n = Math.max(1, Math.round(L / 1.2));
  for (let i = 0; i <= n; i++) { const t = i / n; mesh(geo.cyl, mats.metal, lerp(x0, x1, t), y, lerp(z0, z1, t), 0.035, h, 0.035, scene, false); }
  const top = new T.Mesh(geo.box, mats.metal); top.position.set((x0 + x1) / 2, y + h, (z0 + z1) / 2); top.rotation.y = Math.atan2(-(z1 - z0), x1 - x0); top.scale.set(L, 0.06, 0.06); top.castShadow = true; scene.add(top);
  const mid = top.clone(); mid.position.y = y + h * 0.5; scene.add(mid);
  if (collide) addBox(Math.min(x0, x1) - 0.06, y, Math.min(z0, z1) - 0.06, Math.max(x0, x1) + 0.06, y + h, Math.max(z0, z1) + 0.06);
}
function concreteStairs(sx, sz, dx, dz, len, w, h) { // stairs going DOWN from (sx,sz) at height h along (dx,dz)
  addRamp(sx, sz, dx, dz, len, w, h, 0, 0.85);
  const n = Math.max(4, Math.round(h / 0.2)), m = concreteMat(2, 1);
  for (let i = 0; i < n; i++) {
    const top = h * (1 - i / n), u0 = i * len / n, u1 = (i + 1) * len / n; // step i: solid block from the ground up to its tread
    const cx = sx + dx * (u0 + u1) / 2, cz = sz + dz * (u0 + u1) / 2, L = u1 - u0 + 0.01;
    const o = mesh(geo.box, m, cx, top / 2, cz, Math.abs(dx) * L + Math.abs(dz) * w, top, Math.abs(dz) * L + Math.abs(dx) * w); o.receiveShadow = true;
  }
  for (const sg of [-1, 1]) { // handrails along the sides
    const px = -dz * sg * (w / 2 - 0.1), pz = dx * sg * (w / 2 - 0.1);
    const a = new T.Vector3(sx + px, h + 0.95, sz + pz), b = new T.Vector3(sx + dx * len + px, 0.95, sz + dz * len + pz);
    const r = new T.Mesh(geo.cyl, mats.metal); r.position.copy(a); r.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), b.clone().sub(a).normalize()); r.scale.set(0.04, a.distanceTo(b), 0.04); r.castShadow = true; scene.add(r);
    for (let i = 0; i <= 3; i++) { const t = i / 3; mesh(geo.cyl, mats.metal, sx + dx * len * t + px, h * (1 - t), sz + dz * len * t + pz, 0.035, 0.95, 0.035, scene, false); }
  }
}

function buildPark() {
  // ground with holes for the grinder pits (pits created first)
  makeGrinder(0, -46, 8, 4);
  makeGrinder(-58, 12, 4, 8);
  const shape = new T.Shape(); shape.moveTo(-110, -110); shape.lineTo(110, -110); shape.lineTo(110, 110); shape.lineTo(-110, 110); shape.lineTo(-110, -110);
  for (const p of pits) { const h = new T.Path(); h.moveTo(p.x0, -p.z0); h.lineTo(p.x0, -p.z1); h.lineTo(p.x1, -p.z1); h.lineTo(p.x1, -p.z0); h.lineTo(p.x0, -p.z0); shape.holes.push(h); }
  const gg = new T.ShapeGeometry(shape); gg.rotateX(-Math.PI / 2);
  const ground = new T.Mesh(gg, M(0xc4dcae, { map: TXR.grass, bumpMap: bumpOf(TXR.grass), bumpScale: 0.03, roughness: 1 })); ground.receiveShadow = true; scene.add(ground); worldMeshes.push(ground);

  // paths
  const ring = new T.Mesh(new T.RingGeometry(40, 43.5, 96), M(0xffffff, { map: retex(TXR.pavers, 22, 22), bumpMap: bumpOf(retex(TXR.pavers, 22, 22)), bumpScale: 0.02, roughness: 0.92 })); ring.rotation.x = -Math.PI / 2; ring.position.y = 0.015; ring.receiveShadow = true; scene.add(ring);
  for (const [x, z, w, d] of [[0, 20, 4.6, 40], [0, -20, 4.6, 36], [21, 0, 42, 4.6], [-21, 0, 42, 4.6]]) {
    const m = new T.Mesh(new T.PlaneGeometry(w, d), concreteMat(w / 2.3, d / 2.3)); m.rotation.x = -Math.PI / 2; m.position.set(x, 0.012, z); m.receiveShadow = true; scene.add(m);
  }
  // concrete plaza around the fountain, with planters
  { const pl = new T.Mesh(new T.CircleGeometry(12.5, 72), concreteMat(10, 10)); pl.rotation.x = -Math.PI / 2; pl.position.y = 0.02; pl.receiveShadow = true; scene.add(pl);
    const edge = new T.Mesh(new T.RingGeometry(12.5, 12.9, 72), mats.stone); edge.rotation.x = -Math.PI / 2; edge.position.y = 0.025; scene.add(edge);
    for (let i = 0; i < 4; i++) { const a = Math.PI / 4 + i * Math.PI / 2, x = Math.cos(a) * 9.5, z = Math.sin(a) * 9.5;
      concreteBox(x - 1.2, 0, z - 1.2, x + 1.2, 0.7, z + 1.2);
      for (let k = 0; k < 3; k++) mesh(geo.ico, M(0xffffff, { map: TXR.leafCore, color: 0x9fc08a, roughness: 0.95 }), x + (k - 1) * 0.6, 1.05, z + (Math.random() - .5) * 0.5, 0.55, 0.45, 0.55, scene, false); } }
  // fountain in the middle
  mesh(geo.cyl, mats.stone, 0, 0, 0, 3.2, 0.6, 3.2); mesh(geo.cyl, mats.water, 0, 0.6, 0, 2.9, 0.02, 2.9, scene, false);
  mesh(geo.cyl, mats.stone, 0, 0, 0, 0.5, 2.2, 0.5); mesh(geo.cyl, mats.stone, 0, 2.2, 0, 1.2, 0.25, 1.2);
  addCyl(0, 0, 3.2, 0.6); addCyl(0, 0, 0.5, 2.45); block(-5, -5, 5, 5);

  // ---- raised concrete SPAWN platform with stairs down to the plaza
  { const y = 3, x0 = -6, x1 = 6, z0 = 26, z1 = 36;
    concreteBox(x0, 0, z0, x1, y - 0.15, z1); solidBox(concreteMat(5, 4), x0 - 0.15, y - 0.15, z0 - 0.15, x1 + 0.15, y, z1 + 0.15);
    railing(x0, z1, x1, z1, y); railing(x0, z0, x0, z1, y); railing(x1, z0, x1, z1, y); railing(x0, z0, -2.7, z0, y); railing(2.7, z0, x1, z0, y);
    concreteStairs(0, z0, 0, -1, 6.5, 5.2, y);
    for (const sx of [x0 + 0.5, x1 - 0.5]) { mesh(geo.cyl, mats.lampPost, sx, y, z1 - 0.5, 0.07, 3.2, 0.07); mesh(geo.sph, M(0xfff5c0, { emissive: 0xffe9a0, emissiveIntensity: 0.6 }), sx, y + 3.3, z1 - 0.5, 0.22, 0.22, 0.22, scene, false); }
    mesh(geo.box, new T.MeshStandardMaterial({ map: signTexture('RAGDOLL PARK', '#7b2cbf', '#fff') }), 0, y + 2.4, z1 + 0.05, 5, 1.5, 0.12, scene, false);
    for (const sx of [-2.2, 2.2]) mesh(geo.cyl, mats.metal, sx, y, z1 + 0.05, 0.05, 1.65, 0.05, scene, false);
    block(x0 - 1.5, 17, x1 + 1.5, z1 + 1.5); }
  // ---- concrete SKATE PARK (east side)
  { concreteSlab(48, -12, 70, 14);
    concreteRamp(52, 1, 1, 0, 4, 4, 0, 1); concreteBox(56, 0, -1, 62, 1, 3); concreteRamp(66, 1, -1, 0, 4, 4, 0, 1); // funbox
    concreteRamp(51, -8, 1, 0, 3, 3, 0, 1.2);                                                                  // kicker
    concreteRamp(66.4, -2, 1, 0, 3.6, 9, 0, 2.3); concreteBox(70, 0, -6.5, 71.2, 2.3, 2.5);                       // big bank + deck
    concreteBox(60, 0, 9, 68, 0.55, 10); concreteBox(50, 0, 10.5, 56, 0.45, 11.4);                                // ledges
    { const r = new T.Mesh(geo.cylC, mats.metal); r.rotation.z = Math.PI / 2; r.position.set(63, 0.62, -8); r.scale.set(0.05, 10, 0.05); r.castShadow = true; scene.add(r);
      for (const x of [58.5, 63, 67.5]) mesh(geo.cyl, mats.metal, x, 0, -8, 0.04, 0.6, 0.04, scene, false); addBox(58, 0.55, -8.06, 68, 0.67, -7.94); } // grind rail
    concreteBox(48, 0, 4, 51, 1.5, 9); concreteStairs(51, 6.5, 1, 0, 3.2, 5, 1.5);                              // stair set
    block(46, -14, 72, 16); }
  buildHazards();
  // ---- boxing ring "MOG ARENA"
  const { cx, cz, half, floor } = RING;
  solidBox(mats.blue, cx - half, 0, cz - half, cx + half, floor - 0.1, cz + half);
  const matC = document.createElement('canvas'); matC.width = matC.height = 512; const mg = matC.getContext('2d');
  mg.fillStyle = '#e9e9ef'; mg.fillRect(0, 0, 512, 512); mg.strokeStyle = '#c9c9d4'; mg.lineWidth = 10; mg.strokeRect(20, 20, 472, 472);
  mg.fillStyle = '#7b2cbf'; mg.beginPath(); mg.arc(256, 256, 120, 0, 7); mg.fill(); mg.fillStyle = '#fff'; mg.font = 'bold 64px Impact, Arial Black'; mg.textAlign = 'center'; mg.fillText('MOG', 256, 248); mg.fillText('ARENA', 256, 310);
  const mt = new T.CanvasTexture(matC); mt.encoding = T.sRGBEncoding;
  solidBox(new T.MeshStandardMaterial({ map: mt, roughness: 0.9 }), cx - half, floor - 0.1, cz - half, cx + half, floor, cz + half);
  const postM = M(0xe63946);
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) { const px = cx + sx * (half - 0.2), pz = cz + sz * (half - 0.2); mesh(geo.cyl, postM, px, 0, pz, 0.16, floor + 1.8, 0.16); addCyl(px, pz, 0.16, floor + 1.8); }
  for (let i = 0; i < 3; i++) {
    const y = floor + 0.55 + i * 0.45, rm = [mats.rope, mats.white, M(0x1d4ed8)][i], L = (half - 0.2) * 2;
    for (const s of [-1, 1]) { mesh(geo.box, rm, cx, y, cz + s * (half - 0.2), L, 0.06, 0.06, scene, false); mesh(geo.box, rm, cx + s * (half - 0.2), y, cz, 0.06, 0.06, L, scene, false); }
  }
  addRamp(cx, cz + half + 2.6, 0, -1, 2.6, 2.2, 0, floor, 0.8);
  for (let i = 0; i < 3; i++) mesh(geo.box, mats.stone, cx, (i + 1) * floor / 3 / 2, cz + half + 2.6 - (i + .5) * 2.6 / 3, 2.2, (i + 1) * floor / 3, 2.6 / 3);
  // bleachers
  for (let i = 0; i < 3; i++) { solidBox(mats.wood, cx - half - 2 - i * 1.4, 0, cz - half, cx - half - 0.6 - i * 1.4, 0.5 + i * 0.5, cz + half); }
  const arenaSign = signTexture('MOG ARENA', '#7b2cbf', '#fff');
  mesh(geo.box, new T.MeshStandardMaterial({ map: arenaSign }), cx, 5.2, cz - half - 0.5, 6, 1.9, 0.15, scene, false);
  mesh(geo.cyl, mats.dark, cx - 2.6, 0, cz - half - 0.5, 0.08, 4.3, 0.08); mesh(geo.cyl, mats.dark, cx + 2.6, 0, cz - half - 0.5, 0.08, 4.3, 0.08);
  block(cx - half - 6, cz - half - 2, cx + half + 2, cz + half + 4);

  // ---- MEGA SLIDE: tower, stairs, long slide
  const TX = 30, TZ = -30, TH = 14;
  solidBox(mats.deck, TX - 3, TH - 0.4, TZ - 3, TX + 3, TH, TZ + 3, 0.8);
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    mesh(geo.cyl, mats.post, TX + sx * 2.7, 0, TZ + sz * 2.7, 0.22, TH - 0.4, 0.22); addCyl(TX + sx * 2.7, TZ + sz * 2.7, 0.22, TH - 0.4);
    mesh(geo.cyl, mats.post, TX + sx * 2.8, TH, TZ + sz * 2.8, 0.08, 3.1, 0.08, scene, false); // roof poles
  }
  { const roof = new T.Mesh(new T.ConeGeometry(4.9, 2.4, 4, 1, true), mats.roof); roof.position.set(TX, TH + 4.3, TZ); roof.rotation.y = Math.PI / 4; roof.castShadow = true; scene.add(roof);
    const ball = new T.Mesh(geo.sph, mats.slide2); ball.position.set(TX, TH + 5.6, TZ); ball.scale.setScalar(0.25); scene.add(ball);
    for (let i = 0; i < 8; i++) { const fl = new T.Mesh(geo.box, M(i % 2 ? 0xffc300 : 0x1d6fd8)); const a = i / 8 * Math.PI * 2; fl.position.set(TX + Math.cos(a) * 3.5, TH + 3.0, TZ + Math.sin(a) * 3.5); fl.scale.set(0.5, 0.35, 0.02); fl.rotation.y = -a; scene.add(fl); } }
  for (const sx of [-1, 1]) solidBox(mats.red, TX + sx * 3 - 0.08, TH, TZ - 3, TX + sx * 3 + 0.08, TH + 1.1, TZ + 3);
  mesh(geo.box, new T.MeshStandardMaterial({ map: signTexture('MEGA SLIDE', '#ff4d6d', '#fff') }), TX, TH + 2.4, TZ - 3, 5, 1.5, 0.15, scene, false);
  mesh(geo.cyl, mats.metal, TX - 2.2, TH, TZ - 3, 0.06, 1.7, 0.06, scene, false); mesh(geo.cyl, mats.metal, TX + 2.2, TH, TZ - 3, 0.06, 1.7, 0.06, scene, false);
  // stairs (ramp collider, stepped look)
  const SL = 28;
  addRamp(TX, TZ - 3, 0, -1, SL, 3, TH, 0, 0.85);
  const steps = 40;
  for (let i = 0; i < steps; i++) { const h = TH * (1 - (i + 1) / steps); const z = TZ - 3 - (i + 0.5) * SL / steps; mesh(geo.box, mats.deck, TX, h + TH / steps / 2 - 0.15, z, 3, 0.3, SL / steps + 0.02); }
  for (const sx of [-1.6, 1.6]) {
    const rail = new T.Mesh(geo.box, mats.metal); const len = Math.hypot(SL, TH);
    rail.position.set(TX + sx, TH / 2 + 1, TZ - 3 - SL / 2); rail.rotation.x = -Math.atan2(TH, SL); rail.scale.set(0.08, 0.08, len); rail.castShadow = true; scene.add(rail);
    for (let i = 0; i <= 7; i++) { const z = TZ - 3 - i * SL / 7, h = TH * (1 - i / 7); mesh(geo.cyl, mats.metal, TX + sx, h, z, 0.05, 1, 0.05, scene, false); }
    for (let i = 2; i < 7; i += 2) { const z = TZ - 3 - i * SL / 7, h = TH * (1 - i / 7); mesh(geo.cyl, mats.metal, TX + sx, 0, z, 0.12, h - 0.2, 0.12); addCyl(TX + sx, z, 0.12, h - 0.2); }
  }
  // the slide: steep section + run-out, chute with walls
  const slides = [[TZ + 3, 34, TH, 2.6], [TZ + 37, 13, 2.6, 0.15]];
  for (const [z0, len, h0, h1] of slides) {
    addRamp(TX, z0, 0, 1, len, 3.2, h0, h1, 0.997, true, true);
    const ang = Math.atan2(h0 - h1, len), L = Math.hypot(len, h0 - h1);
    const g = new T.Group(); g.position.set(TX, (h0 + h1) / 2, z0 + len / 2); g.rotation.x = ang; scene.add(g);
    const bm = mats.slide.clone(); bm.map = retex(TXR.slideBed, 1, L / 3.2); bm.bumpMap = bumpOf(bm.map);
    const bed = mesh(geo.box, bm, 0, -0.12, 0, 3.2, 0.24, L, g); worldMeshes.push(bed);
    const under = mesh(geo.box, mats.slide2, 0, -0.32, 0, 3.0, 0.16, L, g);
    const wm = mats.slide2.clone(); wm.map = retex(TXR.slideWall, L / 2, 1); wm.bumpMap = bumpOf(wm.map);
    for (const s of [-1, 1]) {
      mesh(geo.box, wm, s * 1.7, 0.3, 0, 0.2, 0.9, L, g);
      const lip = new T.Mesh(geo.cylC, mats.slide2); lip.rotation.x = Math.PI / 2; lip.position.set(s * 1.7, 0.76, 0); lip.scale.set(0.15, L, 0.15); lip.castShadow = true; g.add(lip);
    }
  }
  for (let z = TZ + 8; z < TZ + 37; z += 7) { const h = TH + (2.6 - TH) * (z - TZ - 3) / 34; for (const s of [-1.3, 1.3]) { mesh(geo.cyl, mats.post, TX + s, 0, z, 0.12, h - 0.3, 0.12); addCyl(TX + s, z, 0.12, h - 0.4); } }
  block(TX - 5, TZ - 3 - SL - 2, TX + 5, TZ + 52);

  // ---- pond with sand
  const sand = new T.Mesh(new T.CircleGeometry(13, 48), mats.sand); sand.rotation.x = -Math.PI / 2; sand.position.set(-45, 0.01, 48); sand.receiveShadow = true; scene.add(sand);
  const water = new T.Mesh(new T.CircleGeometry(11, 48), mats.water); water.rotation.x = -Math.PI / 2; water.position.set(-45, 0.03, 48); scene.add(water);
  for (let i = 0; i < 30; i++) { const a = R() * 6.28, d = 10.5 + R() * 1.5; mesh(geo.cyl, mats.leaf3, -45 + Math.cos(a) * d, 0, 48 + Math.sin(a) * d, 0.04, 0.8 + R() * 0.6, 0.04, scene, false); }
  block(-59, 34, -31, 62);

  // ---- playground-ish props
  for (const [x, z, r] of [[8, 26, 0], [-8, 26, 0], [26, 8, Math.PI / 2], [26, -8, Math.PI / 2], [-26, 8, Math.PI / 2], [-12, -24, 0], [12, -24, 0], [44, 30, 0.6], [-20, 40, 0]]) bench(x, z, r);
  for (const [x, z] of [[4, 18], [-4, 18], [4, -14], [-4, -14], [16, 4], [-16, 4], [16, -4], [-16, -4], [42, 0], [-42, 0], [0, 42], [0, -42 + 0], [30, 30], [-30, 30]]) if (!pitAt(x, z, 1)) lamp(x, z);
  // picnic tables
  for (const [x, z] of [[46, 46], [52, 40], [-60, -40]]) { solidBox(mats.wood, x - 1.2, 0.8, z - 0.6, x + 1.2, 0.9, z + 0.6); mesh(geo.box, mats.wood, x, 0.4, z, 0.2, 0.8, 0.2); block(x - 2, z - 2, x + 2, z + 2); }
  // fence
  for (let i = -74; i <= 74; i += 4) for (const [x, z] of [[i, -74.5], [i, 74.5], [-74.5, i], [74.5, i]]) mesh(geo.cyl, mats.wood, x, 0, z, 0.1, 1.3, 0.1, scene, false);
  for (const [x, z, w, d] of [[0, -74.5, 149, .1], [0, 74.5, 149, .1], [-74.5, 0, .1, 149], [74.5, 0, .1, 149]]) for (const y of [0.5, 1.1]) mesh(geo.box, mats.wood, x, y, z, w || .1, 0.1, d || .1, scene, false);
  // trees (outside everything else)
  block(-4, 4, 4, 46); block(-4, -46, 4, -4); block(4, -4, 46, 4); block(-46, -4, -4, 4);
  let placed = 0, tries = 0;
  while (placed < 58 && tries++ < 2000) {
    const x = (R() - .5) * 142, z = (R() - .5) * 142;
    const d = Math.hypot(x, z); if (d > 38 && d < 46) continue; if (Math.hypot(x, z - 25) < 12) continue;
    if (blocked(x, z, 2)) continue; tree(x, z, 0.8 + R() * 0.7); block(x - 1, z - 1, x + 1, z + 1); placed++;
  }
  // distant hills + clouds
  finishTrees(); scatterGrass();
  for (let i = 0; i < 18; i++) { const a = i / 18 * 6.28; mesh(geo.sph, M(0xffffff, { map: TXR.hills, roughness: 1 }), Math.cos(a) * 150, -8, Math.sin(a) * 150, 30 + R() * 20, 18 + R() * 14, 30 + R() * 20, scene, false).castShadow = false; }
  for (let i = 0; i < 16; i++) {
    const g = new T.Group(); g.position.set((R() - .5) * 300, 55 + R() * 25, (R() - .5) * 300); scene.add(g);
    for (let k = 0; k < 4; k++) { const c = new T.Mesh(geo.sph, M(0xffffff, { roughness: 1, emissive: 0xffffff, emissiveIntensity: 0.4 })); c.position.set(k * 4 - 6, R() * 2, R() * 3); c.scale.set(5 + R() * 3, 3 + R() * 2, 4 + R() * 2); g.add(c); }
  }
}
buildPark();

// ---------------------------------------------------------------- audio (all synthesized, with reverb + 3D panning)
let AC = null, master = null, dry = null, verb = null, noiseBuf = null, out = null;
const amb = {};
function impulse(sec, decay) {
  const n = AC.sampleRate * sec, b = AC.createBuffer(2, n, AC.sampleRate);
  for (let c = 0; c < 2; c++) { const d = b.getChannelData(c); for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, decay) * (i < 200 ? i / 200 : 1); }
  return b;
}
function initAudio() {
  if (AC) return; try { AC = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { return; }
  master = AC.createDynamicsCompressor(); master.threshold.value = -16; master.knee.value = 12; master.ratio.value = 5; master.attack.value = 0.003; master.release.value = 0.2;
  const mg = AC.createGain(); mg.gain.value = 0.9; master.connect(mg); mg.connect(AC.destination);
  dry = AC.createGain(); dry.gain.value = 1; dry.connect(master);
  verb = AC.createConvolver(); verb.buffer = impulse(2.2, 3); const vg = AC.createGain(); vg.gain.value = 0.5; verb.connect(vg); vg.connect(master);
  noiseBuf = AC.createBuffer(1, AC.sampleRate * 2, AC.sampleRate); const d = noiseBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  startAmbience();
}
// route a node to the current output (dry or 3D spot) plus a reverb send
function route(node, wet = 0.2) {
  node.connect(out || dry);
  if (wet > 0) { const s = AC.createGain(); s.gain.value = wet; node.connect(s); s.connect(verb); }
}
// play sounds as if they came from a point in the world (volume by distance, left/right by direction)
const _sv = new T.Vector3(), _sr = new T.Vector3();
function at(pos, fn) {
  if (!AC || !pos) { fn(); return; }
  _sv.copy(pos).sub(camera.position); const dist = _sv.length();
  _sr.set(1, 0, 0).applyQuaternion(camera.quaternion);
  const g = AC.createGain(); g.gain.value = Math.min(1.2, 7 / (dist + 5));
  let node = g;
  if (AC.createStereoPanner) { const p = AC.createStereoPanner(); p.pan.value = clamp(_sv.normalize().dot(_sr) * 0.85, -0.85, 0.85); g.connect(p); node = p; }
  node.connect(dry);
  const prev = out; out = g; try { fn(); } finally { out = prev; }
}
function noise(dur, freq, gain, type = 'lowpass', q = 1, f2, o = {}) {
  if (!AC) return; const t = AC.currentTime + (o.delay || 0); const s = AC.createBufferSource(); s.buffer = noiseBuf; s.playbackRate.value = o.rate || rand(0.85, 1.15);
  const f = AC.createBiquadFilter(); f.type = type; f.frequency.setValueAtTime(freq, t); if (f2) f.frequency.exponentialRampToValueAtTime(f2, t + dur); f.Q.value = q;
  const g = AC.createGain(); const a = o.attack || 0.002; g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(gain, t + a); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  s.connect(f); f.connect(g); route(g, o.wet != null ? o.wet : 0.15); s.start(t, Math.random()); s.stop(t + dur + 0.05);
}
function tone(f1, f2, dur, gain, type = 'sine', delay = 0, wet = 0.12) {
  if (!AC) return; const t = AC.currentTime + delay; const o = AC.createOscillator(); o.type = type;
  o.frequency.setValueAtTime(f1, t); o.frequency.exponentialRampToValueAtTime(Math.max(20, f2), t + dur);
  const g = AC.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(gain, t + 0.004); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g); route(g, wet); o.start(t); o.stop(t + dur + 0.05);
}
// a human-ish voice: buzzing vocal cords through vowel formant filters
const VOWEL = { a: [800, 1150, 2900], o: [450, 800, 2830], u: [325, 700, 2530], e: [400, 1700, 2600], uh: [620, 1050, 2500], i: [300, 2200, 3000] };
function voice(pitch, v1, v2, dur, gain = 0.5, f0curve = [1, 0.8], vib = 5) {
  if (!AC) return; const t = AC.currentTime, f0 = 125 * pitch;
  const src = AC.createOscillator(); src.type = 'sawtooth';
  src.frequency.setValueAtTime(f0 * f0curve[0], t); if (f0curve.length > 2) src.frequency.linearRampToValueAtTime(f0 * f0curve[1], t + dur * 0.3);
  src.frequency.exponentialRampToValueAtTime(f0 * f0curve[f0curve.length - 1], t + dur);
  const lfo = AC.createOscillator(), lg = AC.createGain(); lfo.frequency.value = vib; lg.gain.value = f0 * 0.03; lfo.connect(lg); lg.connect(src.frequency);
  const env = AC.createGain(); env.gain.setValueAtTime(0.0001, t); env.gain.exponentialRampToValueAtTime(gain, t + 0.02); env.gain.setValueAtTime(gain, t + dur * 0.6); env.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  const A = VOWEL[v1], B = VOWEL[v2 || v1];
  [1, 0.5, 0.25].forEach((amp, k) => {
    const f = AC.createBiquadFilter(); f.type = 'bandpass'; f.Q.value = 9 + k * 3; f.frequency.setValueAtTime(A[k] * (0.9 + pitch * 0.1), t); f.frequency.linearRampToValueAtTime(B[k] * (0.9 + pitch * 0.1), t + dur);
    const g = AC.createGain(); g.gain.value = amp * 3; src.connect(f); f.connect(g); g.connect(env);
  });
  const breath = AC.createBufferSource(); breath.buffer = noiseBuf; const bf = AC.createBiquadFilter(); bf.type = 'bandpass'; bf.frequency.value = A[1]; bf.Q.value = 2; const bg = AC.createGain(); bg.gain.value = 0.15;
  breath.connect(bf); bf.connect(bg); bg.connect(env);
  route(env, 0.18); src.start(t); lfo.start(t); breath.start(t, Math.random()); src.stop(t + dur + 0.05); lfo.stop(t + dur + 0.05); breath.stop(t + dur + 0.05);
}
const sfx = {
  punch: () => { tone(115, 42, 0.14, 0.9); noise(0.045, 1900, 0.9, 'bandpass', 0.8); noise(0.11, 520, 0.6); },
  thud: (v = 1) => { tone(75, 30, 0.28, 0.8 * v); noise(0.22, 320, 0.55 * v); noise(0.05, 1200, 0.25 * v, 'bandpass', 1); },
  swish: () => noise(0.2, 450, 0.22, 'bandpass', 2.5, 2600, { attack: 0.06, wet: 0.05 }),
  pistol: () => { noise(0.035, 3200, 1.0, 'highpass', 0.7, null, { wet: 0.5 }); noise(0.22, 1500, 0.85, 'lowpass', 1, 300, { wet: 0.6 }); tone(160, 45, 0.18, 0.7); tone(3600, 3400, 0.05, 0.05, 'triangle', 0.32); tone(4200, 4000, 0.04, 0.04, 'triangle', 0.4); },
  shotgun: () => { noise(0.05, 2600, 1.1, 'highpass', 0.7, null, { wet: 0.6 }); noise(0.5, 1100, 1.1, 'lowpass', 1, 120, { wet: 0.8 }); tone(110, 30, 0.35, 1.0);
    noise(0.04, 1600, 0.35, 'bandpass', 3, null, { delay: 0.42, wet: 0.1 }); noise(0.05, 1200, 0.35, 'bandpass', 3, null, { delay: 0.55, wet: 0.1 }); },
  rifle: () => { noise(0.03, 3400, 0.7, 'highpass', 0.7, null, { wet: 0.35 }); noise(0.12, 1700, 0.55, 'lowpass', 1, 400, { wet: 0.4 }); tone(150, 55, 0.09, 0.45); },
  sniper: () => { noise(0.06, 2800, 1.3, 'highpass', 0.6, null, { wet: 1 }); noise(0.9, 900, 1.2, 'lowpass', 1, 80, { wet: 1 }); tone(95, 25, 0.7, 1.1);
    noise(0.05, 1300, 0.3, 'bandpass', 4, null, { delay: 0.7 }); noise(0.05, 1800, 0.3, 'bandpass', 4, null, { delay: 0.85 }); },
  boom: () => { tone(58, 20, 1.8, 1.3, 'sine', 0, 0.6); noise(1.6, 1400, 1.3, 'lowpass', 0.8, 90, { wet: 0.9 }); noise(0.08, 4000, 0.7, 'highpass', 0.7);
    for (let i = 0; i < 14; i++) noise(0.03, rand(1500, 5000), rand(0.1, 0.3), 'bandpass', 2, null, { delay: rand(0.05, 0.9), wet: 0.4 }); },
  pop: () => { tone(380, 950, 0.09, 0.4); for (let i = 0; i < 4; i++) tone(rand(600, 1400), rand(1500, 2500), 0.05, 0.08, 'sine', i * 0.04); },
  zip: () => noise(0.28, 3200, 0.35, 'bandpass', 5, 700, { attack: 0.01 }),
  zap: () => { tone(rand(120, 400), rand(60, 200), 0.09, 0.18, 'square', 0, 0.05); noise(0.05, 5000, 0.25, 'highpass', 1); },
  freeze: () => { tone(rand(1800, 2600), rand(2800, 3600), 0.14, 0.05, 'sine', 0, 0.5); noise(0.02, 6000, 0.12, 'highpass', 1, null, { wet: 0.4 }); },
  clank: () => { tone(523, 515, 0.6, 0.28, 'triangle', 0, 0.4); tone(1390, 1380, 0.45, 0.16, 'triangle', 0, 0.4); tone(2210, 2200, 0.3, 0.1, 'sine', 0, 0.4); noise(0.03, 4000, 0.4, 'highpass'); },
  wood: () => { tone(720, 690, 0.12, 0.5, 'sine'); tone(1180, 1150, 0.08, 0.3, 'sine'); noise(0.03, 2500, 0.5, 'bandpass', 2); tone(100, 45, 0.15, 0.6); },
  grind: () => { tone(55, 48, 0.3, 0.45, 'sawtooth'); noise(0.3, 320, 0.6, 'bandpass', 2); for (let i = 0; i < 4; i++) noise(0.02, rand(800, 3000), 0.3, 'bandpass', 3, null, { delay: rand(0, 0.25) }); },
  splat: () => { noise(0.3, 2400, 0.7, 'lowpass', 4, 180); tone(220, 70, 0.12, 0.4); noise(0.08, 900, 0.3, 'bandpass', 6, null, { delay: 0.06 }); },
  slap: () => { noise(0.02, 5000, 1.3, 'highpass', 0.6, null, { wet: 0.7 }); noise(0.1, 2600, 1.0, 'bandpass', 1.2, null, { wet: 0.6 }); tone(300, 90, 0.15, 0.7); },
  oof: (p = 1) => voice(p, 'u', 'o', 0.2, 0.45, [1.1, 0.75]),
  hurt: (p = 1) => voice(p, 'a', 'u', 0.38, 0.5, [1.25, 1.45, 0.9]),
  ko: (p = 1) => voice(p, 'uh', 'o', 0.8, 0.45, [1.1, 0.5], 3),
  scream: (p = 1) => voice(p * 1.5, 'a', 'a', 1.1, 0.45, [1.2, 1.45, 1.0], 7),
  effort: (p = 1) => voice(p, 'uh', 'uh', 0.14, 0.35, [1, 0.9]),
  unlock: () => { [523, 659, 784, 1046, 1318].forEach((f, i) => { tone(f, f, 0.4, 0.2, 'triangle', i * 0.08, 0.4); tone(f * 2, f * 2, 0.3, 0.05, 'sine', i * 0.08 + 0.02, 0.5); }); },
  throw: () => noise(0.28, 600, 0.35, 'bandpass', 2, 2800, { attack: 0.05 }),
  bowl: () => { tone(70, 40, 0.5, 0.6); noise(0.4, 300, 0.4); },
  crack: () => { noise(0.03, 3000, 1.0, 'highpass', 0.8, null, { wet: 0.3 }); noise(0.06, 900, 0.7, 'bandpass', 3); tone(180, 60, 0.08, 0.5); },
  equip: () => { noise(0.08, 2200, 0.25, 'bandpass', 2); tone(900, 1300, 0.05, 0.06, 'triangle', 0.06); },
  heal: (big) => { [659, 784, 988].forEach((f, i) => tone(f, f, 0.35, big ? 0.2 : 0.12, 'triangle', i * 0.06, 0.5)); },
  step: (hard) => noise(0.06, hard ? 1900 : 750, hard ? 0.12 : 0.1, hard ? 'bandpass' : 'lowpass', hard ? 1.5 : 0.7, null, { wet: 0.03 }),
};
function startAmbience() {
  // wind
  const w = AC.createBufferSource(); w.buffer = noiseBuf; w.loop = true; const wf = AC.createBiquadFilter(); wf.type = 'lowpass'; wf.frequency.value = 420;
  const wg = AC.createGain(); wg.gain.value = 0.035; const lfo = AC.createOscillator(), lg = AC.createGain(); lfo.frequency.value = 0.07; lg.gain.value = 220; lfo.connect(lg); lg.connect(wf.frequency);
  w.connect(wf); wf.connect(wg); wg.connect(dry); w.start(); lfo.start();
  // fountain splash + grinder hum, volume follows distance (see updateAmbience)
  const f = AC.createBufferSource(); f.buffer = noiseBuf; f.loop = true; f.playbackRate.value = 0.7; const ff = AC.createBiquadFilter(); ff.type = 'bandpass'; ff.frequency.value = 1400; ff.Q.value = 0.6;
  amb.fountain = AC.createGain(); amb.fountain.gain.value = 0; f.connect(ff); ff.connect(amb.fountain); amb.fountain.connect(dry); f.start();
  const h = AC.createOscillator(); h.type = 'sawtooth'; h.frequency.value = 48; const hf = AC.createBiquadFilter(); hf.type = 'lowpass'; hf.frequency.value = 300;
  amb.grinder = AC.createGain(); amb.grinder.gain.value = 0; h.connect(hf); hf.connect(amb.grinder); amb.grinder.connect(dry); h.start();
  // birds
  const bird = () => {
    if (AC.state === 'running' && Math.random() < 0.8) {
      const p = new T.Vector3(camera.position.x + rand(-30, 30), 6, camera.position.z + rand(-30, 30)), base = rand(2600, 4600), n = 2 + (Math.random() * 5 | 0);
      at(p, () => { for (let i = 0; i < n; i++) { const d = i * rand(0.08, 0.14); tone(base, base * rand(1.2, 1.6), 0.07, 0.07, 'sine', d, 0.3); tone(base * 1.3, base * 0.9, 0.05, 0.04, 'sine', d + 0.06, 0.3); } });
    }
    setTimeout(bird, rand(1200, 4500));
  };
  setTimeout(bird, 1500);
}
function updateAmbience() {
  if (!AC || !amb.fountain) return;
  const p = camera.position, df = Math.hypot(p.x, p.z);
  amb.fountain.gain.setTargetAtTime(0.09 * clamp(1 - df / 25, 0, 1), AC.currentTime, 0.2);
  let dg = 1e9; for (const g of grinders) dg = Math.min(dg, Math.hypot(p.x - g.p.cx, p.z - g.p.cz));
  amb.grinder.gain.setTargetAtTime(0.12 * clamp(1 - dg / 18, 0, 1), AC.currentTime, 0.2);
}

// ---------------------------------------------------------------- faces (smooth painted, still mogging)
function faceTexture(kind) {
  const S = 512, c = document.createElement('canvas'); c.width = c.height = S; const g = c.getContext('2d');
  const blur = (px, fn) => { g.save(); g.filter = `blur(${px}px)`; fn(); g.restore(); };
  const Z = 1.18; g.translate(S / 2, S * 0.52); g.scale(Z, Z); g.translate(-S / 2, -S * 0.52);
  // skin: soft light from the top-left, shadowed sides and under the jaw
  const base = g.createRadialGradient(S * 0.44, S * 0.38, 20, S * 0.5, S * 0.5, S * 0.75); base.addColorStop(0, '#ffffff'); base.addColorStop(0.55, '#f2f0f0'); base.addColorStop(1, '#cfcbd0');
  g.fillStyle = base; g.fillRect(0, 0, S, S);
  blur(18, () => {
    g.fillStyle = 'rgba(120,110,130,.22)'; g.beginPath(); g.ellipse(S * 0.08, S * 0.62, 50, 150, 0, 0, 7); g.fill(); g.beginPath(); g.ellipse(S * 0.92, S * 0.62, 50, 150, 0, 0, 7); g.fill(); // sides
    g.fillStyle = 'rgba(110,100,120,.2)'; g.beginPath(); g.ellipse(S * 0.27, S * 0.66, 34, 55, 0.25, 0, 7); g.fill(); g.beginPath(); g.ellipse(S * 0.73, S * 0.66, 34, 55, -0.25, 0, 7); g.fill(); // hollow cheeks
    g.fillStyle = 'rgba(255,255,255,.55)'; g.beginPath(); g.ellipse(S * 0.3, S * 0.55, 46, 20, -0.3, 0, 7); g.fill(); g.beginPath(); g.ellipse(S * 0.7, S * 0.55, 46, 20, 0.3, 0, 7); g.fill(); // cheekbone highlights
    g.fillStyle = 'rgba(95,85,105,.28)'; g.beginPath(); g.moveTo(S * 0.12, S * 0.78); g.lineTo(S * 0.36, S * 0.97); g.lineTo(S * 0.64, S * 0.97); g.lineTo(S * 0.88, S * 0.78); g.lineTo(S * 0.88, S); g.lineTo(S * 0.12, S); g.fill(); // jaw shadow
    g.fillStyle = 'rgba(255,255,255,.6)'; g.beginPath(); g.ellipse(S * 0.5, S * 0.16, 110, 40, 0, 0, 7); g.fill(); // forehead shine
  });
  // stubble
  for (let i = 0; i < 2600; i++) { const a = Math.random() * 6.28, r = Math.sqrt(Math.random()); const x = S * 0.5 + Math.cos(a) * r * 165, y = S * 0.83 + Math.sin(a) * r * 70; if (y < S * 0.7) continue; g.fillStyle = `rgba(70,65,80,${0.05 + Math.random() * 0.1})`; g.fillRect(x, y, 1.6, 1.6); }
  const ex = [S * 0.315, S * 0.685], ey = S * 0.43;
  // brow ridge shadow over the eyes (the hunter-eye look)
  blur(10, () => { g.fillStyle = 'rgba(80,70,95,.35)'; for (const x of ex) { g.beginPath(); g.ellipse(x, ey - 10, 64, 24, 0, 0, 7); g.fill(); } });
  // nose: soft side shading, a highlight down the bridge, nostrils
  blur(7, () => {
    g.fillStyle = 'rgba(100,90,110,.32)'; g.beginPath(); g.moveTo(S * 0.47, S * 0.42); g.quadraticCurveTo(S * 0.44, S * 0.58, S * 0.43, S * 0.65); g.lineTo(S * 0.47, S * 0.66); g.fill();
    g.fillStyle = 'rgba(255,255,255,.7)'; g.beginPath(); g.ellipse(S * 0.51, S * 0.55, 7, 46, 0, 0, 7); g.fill();
    g.fillStyle = 'rgba(90,80,100,.35)'; g.beginPath(); g.ellipse(S * 0.5, S * 0.675, 34, 10, 0, 0, 7); g.fill();
  });
  g.fillStyle = 'rgba(60,45,60,.6)'; for (const s of [-1, 1]) { g.beginPath(); g.ellipse(S * 0.5 + s * 15, S * 0.665, 7, 4, s * 0.4, 0, 7); g.fill(); }
  const hair = (pts, w, col = '#1d1a22') => { // feathered brow made of short hair strokes
    blur(4, () => { g.strokeStyle = 'rgba(40,32,45,.55)'; g.lineWidth = w * 0.9; g.lineCap = 'round'; g.beginPath(); g.moveTo(pts[0], pts[1]); g.quadraticCurveTo((pts[0] + pts[2]) / 2, Math.min(pts[1], pts[3]) - 6, pts[2], pts[3]); g.stroke(); });
    for (let i = 0; i < 260; i++) { const t = Math.random(), x = lerp(pts[0], pts[2], t), y = lerp(pts[1], pts[3], t) - 3 * Math.sin(t * Math.PI) + (Math.random() - 0.5) * w * (1.1 - Math.abs(t - 0.5));
      g.strokeStyle = col; g.globalAlpha = 0.55 + Math.random() * 0.4; g.lineWidth = 2.2; g.beginPath(); g.moveTo(x, y); g.lineTo(x + (pts[2] > pts[0] ? 9 : -9), y - 3 + Math.random() * 2); g.stroke(); }
    g.globalAlpha = 1;
  };
  const eye = (x, y, open, look = 0, lidDrop = 0.45) => {
    const w = 44, h = 15 * open;
    // eye socket shading
    blur(6, () => { g.fillStyle = 'rgba(90,75,100,.3)'; g.beginPath(); g.ellipse(x, y, w + 8, h + 10, 0, 0, 7); g.fill(); });
    g.save(); g.beginPath(); g.moveTo(x - w, y); g.quadraticCurveTo(x - 6, y - h * 2.1, x + w, y - 2); g.quadraticCurveTo(x + 4, y + h * 1.5, x - w, y); g.closePath(); g.clip();
    const wh = g.createRadialGradient(x, y, 4, x, y, w); wh.addColorStop(0, '#ffffff'); wh.addColorStop(1, '#d9d4dc'); g.fillStyle = wh; g.fillRect(x - w, y - 40, w * 2, 80);
    const ix = x + look * 12, ir = 15;
    const iris = g.createRadialGradient(ix, y, 2, ix, y, ir); iris.addColorStop(0, '#2b3d4f'); iris.addColorStop(0.55, '#5b7f9e'); iris.addColorStop(1, '#253446'); g.fillStyle = iris; g.beginPath(); g.arc(ix, y, ir, 0, 7); g.fill();
    g.fillStyle = '#0b0b10'; g.beginPath(); g.arc(ix, y, 6.5, 0, 7); g.fill();
    g.fillStyle = 'rgba(255,255,255,.95)'; g.beginPath(); g.arc(ix - 5, y - 5, 3.6, 0, 7); g.fill();
    g.fillStyle = `rgba(70,55,80,${lidDrop})`; g.fillRect(x - w, y - 40, w * 2, 40 - h * 0.35); // heavy upper lid shadow
    g.restore();
    g.strokeStyle = '#2a2230'; g.lineWidth = 4; g.lineCap = 'round'; g.beginPath(); g.moveTo(x - w, y); g.quadraticCurveTo(x - 6, y - h * 2.1, x + w, y - 2); g.stroke(); // lash line
    g.strokeStyle = 'rgba(90,75,100,.45)'; g.lineWidth = 2; g.beginPath(); g.moveTo(x - w + 6, y - h - 9); g.quadraticCurveTo(x, y - h * 2.4 - 6, x + w - 4, y - h - 7); g.stroke(); // lid crease
  };
  const mouth = (shape) => {
    const mx = S * 0.5, my = S * 0.79;
    if (shape === 'smirk') {
      blur(3, () => { g.fillStyle = 'rgba(150,120,145,.55)'; g.beginPath(); g.moveTo(mx - 48, my); g.quadraticCurveTo(mx, my + 18, mx + 52, my - 9); g.quadraticCurveTo(mx, my + 4, mx - 48, my); g.fill(); });
      g.strokeStyle = '#3c2c3c'; g.lineWidth = 3.5; g.beginPath(); g.moveTo(mx - 46, my); g.quadraticCurveTo(mx - 5, my + 5, mx + 50, my - 9); g.stroke();
      blur(4, () => { g.fillStyle = 'rgba(100,85,110,.35)'; g.beginPath(); g.ellipse(mx, my + 26, 26, 8, 0, 0, 7); g.fill(); });
    } else if (shape === 'open') {
      const m = g.createLinearGradient(0, my - 25, 0, my + 30); m.addColorStop(0, '#2a0e30'); m.addColorStop(1, '#4a1a4f'); g.fillStyle = m; g.beginPath(); g.ellipse(mx, my + 2, 40, 27, 0, 0, 7); g.fill();
      g.fillStyle = '#f4f2f2'; g.beginPath(); g.rect(mx - 30, my - 24, 60, 11); g.fill(); g.fillStyle = '#c77dff'; g.beginPath(); g.ellipse(mx, my + 18, 22, 9, 0, 0, 7); g.fill();
      g.strokeStyle = '#8f6f8c'; g.lineWidth = 3; g.beginPath(); g.ellipse(mx, my + 2, 41, 28, 0, 0, 7); g.stroke();
    } else if (shape === 'o') {
      g.fillStyle = '#2a0e30'; g.beginPath(); g.ellipse(mx, my + 4, 17, 22, 0, 0, 7); g.fill(); g.strokeStyle = '#8f6f8c'; g.lineWidth = 3.5; g.stroke();
    } else if (shape === 'slack') {
      g.fillStyle = '#2a0e30'; g.beginPath(); g.ellipse(mx + 6, my + 2, 28, 9, 0.12, 0, 7); g.fill(); g.fillStyle = '#c77dff'; g.beginPath(); g.ellipse(mx + 16, my + 12, 12, 15, 0.2, 0, 7); g.fill();
    }
  };
  if (kind === 'mog' || kind === 'stare') {
    hair([S * 0.18, S * 0.33, S * 0.44, S * 0.375], 16); hair([S * 0.82, S * 0.33, S * 0.56, S * 0.375], 16);
    eye(ex[0], ey, 0.75, kind === 'stare' ? 0.6 : 0.15); eye(ex[1], ey, 0.75, kind === 'stare' ? -0.6 : 0.15);
    mouth('smirk');
  } else if (kind === 'hurt') {
    hair([S * 0.19, S * 0.33, S * 0.44, S * 0.29], 16); hair([S * 0.81, S * 0.33, S * 0.56, S * 0.29], 16);
    for (const x of ex) { g.strokeStyle = '#2a2230'; g.lineWidth = 5; g.lineCap = 'round'; g.beginPath(); g.moveTo(x - 40, ey - 6); g.quadraticCurveTo(x, ey + 10, x + 40, ey - 6); g.stroke(); blur(4, () => { g.fillStyle = 'rgba(80,60,90,.3)'; g.beginPath(); g.ellipse(x, ey + 4, 44, 14, 0, 0, 7); g.fill(); }); }
    mouth('open');
  } else if (kind === 'scared') {
    hair([S * 0.19, S * 0.3, S * 0.44, S * 0.27], 14); hair([S * 0.81, S * 0.3, S * 0.56, S * 0.27], 14);
    eye(ex[0], ey, 1.5, 0, 0.1); eye(ex[1], ey, 1.5, 0, 0.1); mouth('o');
  } else if (kind === 'ko') {
    hair([S * 0.18, S * 0.34, S * 0.44, S * 0.36], 16); hair([S * 0.82, S * 0.34, S * 0.56, S * 0.36], 16);
    for (const x of ex) { blur(4, () => { g.fillStyle = 'rgba(80,60,90,.35)'; g.beginPath(); g.ellipse(x, ey + 2, 42, 13, 0, 0, 7); g.fill(); }); g.strokeStyle = '#2a2230'; g.lineWidth = 4; g.beginPath(); g.moveTo(x - 40, ey); g.quadraticCurveTo(x, ey + 7, x + 40, ey); g.stroke(); }
    mouth('slack');
  }
  const t = new T.CanvasTexture(c); t.encoding = T.sRGBEncoding; t.anisotropy = 8; return t;
}
const FACES = { mog: faceTexture('mog'), stare: faceTexture('stare'), hurt: faceTexture('hurt'), scared: faceTexture('scared'), ko: faceTexture('ko') };

// ---------------------------------------------------------------- ragdoll dummies
const H = 0, NECK = 1, CHEST = 2, PELV = 3, LS = 4, LE = 5, LH = 6, RS = 7, RE = 8, RH = 9, LHIP = 10, LK = 11, LF = 12, RHIP = 13, RK = 14, RF = 15;
const REST = [[0, 1.74, 0], [0, 1.53, 0], [0, 1.32, 0], [0, 0.96, 0], [0.21, 1.44, 0], [0.25, 1.16, -0.02], [0.27, 0.9, 0.02], [-0.21, 1.44, 0], [-0.25, 1.16, -0.02], [-0.27, 0.9, 0.02],
  [0.1, 0.9, 0], [0.11, 0.5, 0.03], [0.12, 0.09, 0], [-0.1, 0.9, 0], [-0.11, 0.5, 0.03], [-0.12, 0.09, 0]];
const PRAD = [0.15, 0.07, 0.11, 0.11, 0.08, 0.06, 0.07, 0.08, 0.06, 0.07, 0.08, 0.07, 0.08, 0.08, 0.07, 0.08];
// [a, b, stiffness, type] type 0 = keep length, 1 = at least, 2 = at most
const LINKS = [[H, NECK, 1], [NECK, CHEST, 1], [CHEST, PELV, 1], [LS, LE, 1], [LE, LH, 1], [RS, RE, 1], [RE, RH, 1], [LHIP, LK, 1], [LK, LF, 1], [RHIP, RK, 1], [RK, RF, 1],
  [LS, NECK, 1], [RS, NECK, 1], [LS, CHEST, 1], [RS, CHEST, 1], [LS, RS, 1], [LS, PELV, 1], [RS, PELV, 1],
  [LHIP, PELV, 1], [RHIP, PELV, 1], [LHIP, RHIP, 1], [LHIP, CHEST, 1], [RHIP, CHEST, 1], [LHIP, LS, 0.6], [RHIP, RS, 0.6],
  [H, CHEST, 0.5], [H, LS, 0.3], [H, RS, 0.3],
  [LF, LHIP, 1, 1, 0.42], [RF, RHIP, 1, 1, 0.42], [LH, LS, 1, 1, 0.2], [RH, RS, 1, 1, 0.2], [H, PELV, 1, 1, 0.62], [LK, RK, 1, 1, 0.12], [LF, RF, 1, 1, 0.12],
  [LK, CHEST, 0.5, 1, 0.42], [RK, CHEST, 0.5, 1, 0.42]];
const LIMB_ROOT = { uarmL: LS, uarmR: RS, thighL: LHIP, thighR: RHIP };

const bodyGeo = {
  head: new T.BoxGeometry(0.27, 0.31, 0.27),
  limb: new T.BoxGeometry(2, 1, 2).translate(0, 0.5, 0), // scaled by (half width, length, half depth)
  chest: new T.BoxGeometry(0.46, 0.3, 0.25),
  belly: new T.BoxGeometry(0.36, 0.2, 0.21),
  hips: new T.BoxGeometry(0.36, 0.17, 0.22),
  foot: new T.BoxGeometry(0.12, 0.09, 0.26),
  hand: new T.BoxGeometry(0.09, 0.11, 0.06),
  jaw: new T.BoxGeometry(0.25, 0.07, 0.14),
  glove: new T.BoxGeometry(0.15, 0.15, 0.15),
};
const HURT1 = new T.Color(0x8a2fd0), HURT2 = new T.Color(0x34085a), WHITE = new T.Color(0xffffff);
const decalGeo = new T.SphereGeometry(1, 10, 8);
const bruiseMat = [M(0xb57edc, { roughness: 0.9 }), M(0x8e44ad, { roughness: 0.9 }), M(0x5b2a86, { roughness: 0.9 }), M(0x3c1361, { roughness: 0.9 })];
const woundMat = PM({ color: 0x1e0533, roughness: 0.25 });
const bloodMat = PM({ color: 0x6a1aa0, roughness: 0.06, clearcoat: 1, clearcoatRoughness: 0.04 });
const gloveMat = M(0xd90429, { roughness: 0.35 });
const iceColor = new T.Color(0xa8e6ff);

const dummies = [];
const NAMES = ['Chad', 'Brad', 'Kyle', 'Tyler', 'Derek', 'Blake', 'Trent', 'Brock', 'Lance', 'Rex', 'Thad', 'Chet', 'Dirk', 'Kent', 'Vance', 'Grant', 'Biff', 'Duke', 'Hunter', 'Bryce', 'Jaxon', 'Cody', 'Logan', 'Zane', 'Gunnar', 'Maverick'];
const BONE = { head: 'Skull fractured', neck: 'Neck broken', torso: 'Ribs broken', uarmL: 'Left arm broken (humerus)', uarmR: 'Right arm broken (humerus)', farmL: 'Left forearm broken', farmR: 'Right forearm broken',
  thighL: 'Left leg broken (femur)', thighR: 'Right leg broken (femur)', shinL: 'Left shin broken (tibia)', shinR: 'Right shin broken (tibia)' };
const PART_NAME = { head: 'head', neck: 'neck', torso: 'chest', uarmL: 'left arm', uarmR: 'right arm', farmL: 'left forearm', farmR: 'right forearm', thighL: 'left thigh', thighR: 'right thigh', shinL: 'left shin', shinR: 'right shin' };
const CAUSE = { blunt: 'Beaten up', bullet: 'Shot', blade: 'Sliced', blast: 'Blown up', grind: 'Ground up', zap: 'Electrocuted', crush: 'Crushed by the press', fall: 'Fell from too high', mine: 'Stepped on a mine', ball: 'Wrecking ball', head: 'Lost his head', fence: 'Electric fence' };
let hitMeshes = [];
function refreshHitMeshes() { hitMeshes = []; for (const d of dummies) if (!d.removed) for (const pt of d.parts) hitMeshes.push(...pt.meshes); }

class Dummy {
  constructor(x, z, opts = {}) {
    this.boxer = !!opts.boxer;
    const sup = supportAt(x, z, opts.y != null ? opts.y + 0.5 : 30);
    const y0 = sup.h + 0.02;
    this.face = opts.face != null ? opts.face : rand(0, Math.PI * 2);
    const c = Math.cos(this.face), s = Math.sin(this.face);
    this.p = REST.map((r, i) => { const wx = x + r[0] * c + r[2] * s, wz = z - r[0] * s + r[2] * c, wy = y0 + r[1]; return { x: wx, y: wy, z: wz, px: wx, py: wy, pz: wz, r: PRAD[i], det: false }; });
    this.links = LINKS.map(([a, b, st, t = 0, len]) => {
      const A = REST[a], B = REST[b];
      return { a, b, s: st, t, len: len != null ? len : Math.hypot(A[0] - B[0], A[1] - B[1], A[2] - B[2]) };
    });
    this.extra = [];
    this.hp = 100; this.alive = true; this.balance = 1; this.stun = 0; this.faceT = 0; this.faceKind = 'mog';
    this.base = { x, z }; this.groundH = y0; this.walk = 0; this.phase = 0; this.walkTo = null; this.think = rand(1, 4);
    this.name = pick(NAMES); this.koT = 0; this.limpF = new Uint8Array(16); this.cause = ''; this.causeHint = ''; this.shots = 0;
    this.pitch = rand(0.8, 1.3); this.lastOof = 0; this.frozen = 0; this.freezeAcc = 0; this.zap = 0; this.grind = 0; this.removed = false;
    this.clutch = null; this.punchT = 0; this.punchCD = rand(0.5, 1.5); this.punchHand = LH; this.flash = 0; this.held = false; this.slapT = 0;
    this.headMat = M(0xffffff, { roughness: 0.48, map: FACES.mog });
    this.group = new T.Group(); scene.add(this.group);
    this.parts = [];
    // every body part has its own material so the WHOLE part can go purple where it gets hit
    const HALF = { head: [0.135, 0.155, 0.135], neck: [0.06, 0, 0.06], torso: [0.23, 0, 0.125], uarm: [0.065, 0, 0.065], farm: [0.055, 0, 0.055], thigh: [0.085, 0, 0.085], shin: [0.07, 0, 0.07] };
    const part = (name, a, b, build) => { const g = new T.Group(); this.group.add(g); const key = name.replace(/[LR]$/, ''); const pt = { name, a, b, g, meshes: [], d: this, half: HALF[key], hurt: 0, mat: M(0xffffff, { roughness: 0.6 }) }; build(g, pt); this.parts.push(pt); return pt; };
    const add = (g, pt, geom, m, px, py, pz, sx = 1, sy = 1, sz = 1) => { const o = new T.Mesh(geom, m); o.position.set(px, py, pz); o.scale.set(sx, sy, sz); o.castShadow = true; o.receiveShadow = true; o.userData.part = pt; g.add(o); pt.meshes.push(o); return o; };
    const len = (a, b) => Math.hypot(REST[a][0] - REST[b][0], REST[a][1] - REST[b][1], REST[a][2] - REST[b][2]);
    part('head', NECK, H, (g, pt) => {
      const m = pt.mat; add(g, pt, bodyGeo.head, [m, m, m, m, this.headMat, m], 0, 0, 0);
      add(g, pt, bodyGeo.jaw, m, 0, -0.13, 0.01);                                    // big square jaw
      for (const s of [-1, 1]) add(g, pt, geo.box, m, s * 0.145, -0.01, 0, 0.03, 0.08, 0.06); // ears
    });
    part('neck', CHEST, NECK, (g, pt) => add(g, pt, bodyGeo.limb, pt.mat, 0, 0, 0, 0.06, len(CHEST, NECK) + 0.04, 0.06));
    part('torso', PELV, NECK, (g, pt) => {
      add(g, pt, bodyGeo.chest, pt.mat, 0, 0.42, 0); add(g, pt, bodyGeo.belly, pt.mat, 0, 0.18, 0); add(g, pt, bodyGeo.hips, pt.mat, 0, 0.0, 0);
      for (const s of [-1, 1]) add(g, pt, geo.box, pt.mat, s * 0.09, 0.44, 0.13, 0.17, 0.12, 0.03); // pecs
    });
    for (const [side, S, E, Hd, Hp, K, F] of [['L', LS, LE, LH, LHIP, LK, LF], ['R', RS, RE, RH, RHIP, RK, RF]]) {
      part('uarm' + side, S, E, (g, pt) => { add(g, pt, bodyGeo.limb, pt.mat, 0, -0.03, 0, 0.065, len(S, E) + 0.03, 0.065); add(g, pt, geo.box, pt.mat, 0, 0, 0, 0.16, 0.13, 0.15); });
      part('farm' + side, E, Hd, (g, pt) => {
        const L = len(E, Hd); add(g, pt, bodyGeo.limb, pt.mat, 0, 0, 0, 0.055, L, 0.055);
        if (this.boxer) add(g, pt, bodyGeo.glove, gloveMat, 0, L + 0.04, 0); else add(g, pt, bodyGeo.hand, pt.mat, 0, L + 0.03, 0);
      });
      part('thigh' + side, Hp, K, (g, pt) => add(g, pt, bodyGeo.limb, pt.mat, 0, -0.02, 0, 0.085, len(Hp, K) + 0.02, 0.085));
      part('shin' + side, K, F, (g, pt) => {
        const L = len(K, F); add(g, pt, bodyGeo.limb, pt.mat, 0, -0.02, 0, 0.07, L + 0.02, 0.07);
        add(g, pt, bodyGeo.foot, pt.mat, 0, L - 0.02, -0.06);
      });
    }
    if (this.boxer) { // boxing shorts
      const t = this.parts[2]; const o = new T.Mesh(geo.box, M(0x7b2cbf)); o.scale.set(0.38, 0.24, 0.235); o.position.y = 0.02; o.castShadow = true; t.g.add(o);
    }
    this.side = new T.Vector3(); this.fwd = new T.Vector3();
    this.updateMeshes();
    dummies.push(this); refreshHitMeshes();
  }
  pv(i, v = new T.Vector3()) { const p = this.p[i]; return v.set(p.x, p.y, p.z); }
  vel(i, vx, vy, vz) { const p = this.p[i]; p.px -= vx * STEP; p.py -= vy * STEP; p.pz -= vz * STEP; }
  velAll(vx, vy, vz, f = 1) { for (let i = 0; i < 16; i++) this.vel(i, vx * f, vy * f, vz * f); }
  // --- physics substep
  step(dt) {
    const P = this.p;
    const damp = this.frozen > 0 ? 0.998 : 0.9985;
    for (const p of P) {
      const vx = (p.x - p.px) * damp, vy = (p.y - p.py) * damp, vz = (p.z - p.pz) * damp;
      p.px = p.x; p.py = p.y; p.pz = p.z;
      p.x += vx; p.y += vy - 9.81 * dt * dt; p.z += vz;
    }
    this.muscles(dt);
    this.reflexes(dt);
    const all = this.extra.length ? this.links.concat(this.extra) : this.links;
    for (let it = 0; it < 8; it++) {
      for (const c of all) {
        const a = P[c.a], b = P[c.b];
        const dx = b.x - a.x, dy = b.y - a.y, dz = b.z - a.z; const dist = Math.sqrt(dx * dx + dy * dy + dz * dz) || 1e-6;
        if (c.t === 1 && dist >= c.len) continue; if (c.t === 2 && dist <= c.len) continue;
        const k = (dist - c.len) / dist * 0.5 * c.s;
        a.x += dx * k; a.y += dy * k; a.z += dz * k; b.x -= dx * k; b.y -= dy * k; b.z -= dz * k;
      }
      if (it === 3 || it === 7) for (const p of P) collide(p, this.frozen > 0 ? 0.05 : 0.12);
    }
  }
  muscles(dt) {
    const k = this.balance * (this.alive ? 0.55 + 0.45 * this.hp / 100 : 0);
    if (k < 0.01 || this.frozen > 0 || !this.alive) return;
    const P = this.p, c = Math.cos(this.face), s = Math.sin(this.face), gh = this.groundH;
    const fx = s, fz = c; // forward
    const pull = (i, tx, ty, tz, str, xzOnly) => {
      const p = P[i]; if (p.det || this.limpF[i]) return; const q = str * k;
      p.x += (tx - p.x) * q; p.z += (tz - p.z) * q; if (!xzOnly) { const dy = ty - p.y; p.y += dy > 0 ? dy * q : dy * q * 0.12; } // muscles hold you up; gravity pulls you down
      const d = 1 - q * 0.8; p.px = p.x - (p.x - p.px) * d; p.py = p.y - (p.y - p.py) * d; p.pz = p.z - (p.z - p.pz) * d;
    };
    const tgt = (i, ox = 0, oy = 0, oz = 0) => { const r = REST[i]; const lx = r[0] + ox, lz = r[2] + oz; return [this.base.x + lx * c + lz * s, gh + r[1] + oy, this.base.z - lx * s + lz * c]; };
    const bob = this.walk ? Math.abs(Math.sin(this.phase)) * 0.04 : Math.sin(now * 1.7 + this.pitch * 9) * 0.01;
    const lean = this.walk ? 0.06 : 0;
    // getting up: hands and knees -> kneel -> stand (cr = how crouched we still are)
    const rise = this.rising ? clamp(this.riseT / this.riseDur, 0, 1) : 1, cr = 1 - rise * rise * (3 - 2 * rise);
    const cr2 = clamp(cr * 1.6 - 0.6, 0, 1); // the "on all fours" part of it
    // hurt badly: knees buckle and the body sways
    const weak = this.hp < 40 ? (40 - this.hp) / 40 : 0, sway = Math.sin(now * 2.3 + this.pitch * 7) * 0.06 * weak;
    // recoil: upper body leans away from the last hit for a moment
    const rc = this.recoil && this.recoil.t > 0 ? this.recoil.t / 0.35 : 0, rx = rc ? this.recoil.x * rc * 0.22 : 0, rz = rc ? this.recoil.z * rc * 0.22 : 0;
    let t;
    t = tgt(PELV, sway * 0.5, bob - 0.01 - 0.6 * cr - 0.12 * weak, -0.12 * cr); pull(PELV, ...t, 0.09);
    t = tgt(CHEST, sway, bob - 0.55 * cr - 0.12 * cr2 - 0.1 * weak, lean + 0.38 * cr); t[0] += rx; t[2] += rz; pull(CHEST, ...t, 0.09);
    t = tgt(NECK, sway, bob - 0.62 * cr - 0.15 * cr2 - 0.1 * weak, lean + 0.48 * cr); t[0] += rx * 1.3; t[2] += rz * 1.3; pull(NECK, ...t, 0.06);
    // head: look at the player (the stare)
    let lx = 0, lz = 0.03 + lean;
    if (this.lookAtPlayer) { const dx = player.pos.x - P[H].x, dz = player.pos.z - P[H].z, dd = Math.hypot(dx, dz) || 1; const rx = dx / dd, rz = dz / dd; lx = rx * c - rz * s; lz = rx * s + rz * c; lx *= 0.06; lz = 0.02 + lz * 0.05; }
    t = tgt(H, lx + sway, bob - 0.66 * cr - 0.18 * cr2 - 0.1 * weak, lz + 0.55 * cr); t[0] += rx * 1.7; t[2] += rz * 1.7; pull(H, ...t, 0.07);
    for (const i of [LS, RS, LHIP, RHIP]) { const up = i === LS || i === RS; t = tgt(i, 0, bob - (up ? 0.6 : 0.6) * cr - (up ? 0.12 * cr2 : 0), up ? lean + 0.4 * cr : -0.1 * cr); pull(i, ...t, 0.03); }
    // legs: stepping
    const stride = this.walk ? 0.28 : 0;
    for (const [F, K, sg] of [[LF, LK, 1], [RF, RK, -1]]) {
      const sw = Math.sin(this.phase) * sg, lift = this.walk ? Math.max(0, Math.cos(this.phase) * sg) * 0.16 : 0;
      t = tgt(F, 0, lift, sw * stride - 0.22 * cr); pull(F, ...t, 0.14);
      t = tgt(K, 0, lift * 0.6 - 0.38 * cr - 0.08 * weak, 0.06 + sw * stride * 0.5 + 0.22 * cr + 0.06 * weak); pull(K, ...t, 0.03 + 0.04 * cr);
    }
    // arms
    if (cr > 0.25) { // pushing off the ground
      t = tgt(LH, 0.02, -0.84 * cr2, 0.42 * cr); pull(LH, ...t, 0.07); t = tgt(RH, -0.02, -0.84 * cr2, 0.42 * cr); pull(RH, ...t, 0.07);
      t = tgt(LE, 0.04, -0.5 * cr, 0.3 * cr); pull(LE, ...t, 0.03); t = tgt(RE, -0.04, -0.5 * cr, 0.3 * cr); pull(RE, ...t, 0.03);
    } else if (this.fighting) {
      for (const [Hd, E, sg] of [[LH, LE, 1], [RH, RE, -1]]) {
        const punching = this.punchT > 0 && this.punchHand === Hd;
        if (punching) { const ex = player.pos.x, ey = player.pos.y + 1.4, ez = player.pos.z; pull(Hd, ex, ey, ez, 0.22); }
        else { t = tgt(Hd, -sg * 0.13, 0.62, 0.3); pull(Hd, ...t, 0.08); t = tgt(E, 0.02 * sg, 0.25, 0.22); pull(E, ...t, 0.04); }
      }
    } else if (this.clutch && this.clutch.t > 0) {
      const w = this.clutch.part.g.localToWorld(this.clutch.local.clone());
      for (const Hd of [LH, RH]) pull(Hd, w.x + rand(-.04, .04), w.y, w.z, 0.05);
    } else {
      const sw = this.walk ? Math.sin(this.phase) * 0.18 : Math.sin(now * 1.3 + this.pitch * 4) * 0.02;
      t = tgt(LH, 0.03, 0, -sw); pull(LH, ...t, 0.025); t = tgt(RH, -0.03, 0, sw); pull(RH, ...t, 0.025);
      t = tgt(LE, 0.01, 0, -sw * 0.5); pull(LE, ...t, 0.012); t = tgt(RE, -0.01, 0, sw * 0.5); pull(RE, ...t, 0.012);
    }
  }
  reflexes(dt) {
    if (!this.alive || this.frozen > 0) return;
    const P = this.p, side = this.side, fw = this.fwd;
    const nudge = (i, x, y, z, q) => { const p = P[i]; if (p.det) return; p.x += (x - p.x) * q; p.y += (y - p.y) * q; p.z += (z - p.z) * q; };
    if (this.airborne || this.held) { // windmill arms, bicycle legs
      const w = now * 11 + this.pitch * 3;
      for (const [S, Hd, sg] of [[LS, LH, 1], [RS, RH, -1]]) {
        const s0 = P[S], c = Math.cos(w + (sg > 0 ? 0 : Math.PI)), sn = Math.sin(w + (sg > 0 ? 0 : Math.PI));
        nudge(Hd, s0.x + side.x * sg * 0.15 + (fw.x * c) * 0.55, s0.y + sn * 0.55, s0.z + side.z * sg * 0.15 + (fw.z * c) * 0.55, 0.05);
      }
      for (const [Hp, F, sg] of [[LHIP, LF, 1], [RHIP, RF, -1]]) {
        const h = P[Hp], c = Math.cos(w * 0.8 + sg * 1.57), sn = Math.sin(w * 0.8 + sg * 1.57);
        nudge(F, h.x + fw.x * c * 0.35, h.y - 0.6 + sn * 0.2, h.z + fw.z * c * 0.35, 0.03);
      }
    } else if (this.balance < 0.35 && !this.rising) { // falling over: throw the hands out to catch yourself
      const ch = P[CHEST], vx = (ch.x - ch.px) / STEP, vz = (ch.z - ch.pz) / STEP, sp = Math.hypot(vx, vz), g = this.groundH;
      if (sp > 0.8 && ch.y - g > 0.3) { const dx = vx / sp, dz = vz / sp; for (const [Hd, sg] of [[LH, 1], [RH, -1]]) nudge(Hd, ch.x + dx * 0.5 + side.x * sg * 0.25, g + 0.08, ch.z + dz * 0.5 + side.z * sg * 0.25, 0.045); }
    }
  }
  // --- once per frame: brain + reactions
  think_(dt) {
    const P = this.p;
    if (this.removed) return;
    this.faceT -= dt; this.force = (this.force || 0) * Math.exp(-dt * 4.5); this.flash = Math.max(0, this.flash - dt * 4); if (this.clutch) this.clutch.t -= dt;
    if (this.frozen > 0) { this.frozen -= dt; if (this.frozen <= 0) this.unfreeze(); }
    if (this.zap > 0) { this.zap -= dt; for (let i = 0; i < 16; i++) this.vel(i, rand(-2.5, 2.5), rand(-1, 3), rand(-2.5, 2.5)); }
    const pel = P[PELV];
    const vy = (pel.y - pel.py) / STEP;
    if (now - (this.pressed || -9) < 0.6) this.lastVy = 0;
    if (this.lastVy < -10 && vy > -3) {
      const imp = -this.lastVy - 8, pt = this.parts[(Math.random() * this.parts.length) | 0];
      this.causeHint = CAUSE.fall; if (imp > 4) { const lb = this.parts.filter(q => /shin|thigh|farm/.test(q.name)); this.breakBone(imp > 9 && Math.random() < 0.4 ? pt : pick(lb)); } if (imp > 7 && Math.random() < 0.6) this.knockOut(rand(4, 8));
      this.hit(pt, this.pv(pt.b), new T.Vector3(0, 1, 0), 0, imp * 7, 'blunt'); this.bruise(this.parts[2], this.pv(PELV), 1.5);
      this.stun = Math.max(this.stun, 1 + imp * 0.2); at(this.pv(PELV), () => sfx.thud(clamp(imp / 8, 0.4, 1.5))); spawnBlood(this.pv(PELV), new T.Vector3(0, 1, 0), (imp * 2) | 0, 2.5);
      if (imp > 6) popText(this.pv(H), 'SPLAT');
    }
    else if (this.lastVy < -4 && vy > -1.5) { // body slams the ground: dust + thump
      const g = supportAt(pel.x, pel.z, pel.y + 0.2).h; if (g > -1) puff(new T.Vector3(pel.x, g + 0.1, pel.z), 0xcdbb95, 6, 0.2);
      const v = clamp(-this.lastVy / 10, 0.3, 1); at(this.pv(PELV), () => sfx.thud(v * 0.7));
    }
    this.lastVy = vy;
    this.causeHint = '';
    this.groundH = supportAt(this.base.x, this.base.z, pel.y - 0.3).h;
    const airborne = this.airborne = pel.y - supportAt(pel.x, pel.z, pel.y).h > 1.5;
    this.dazed = Math.max(0, (this.dazed || 0) - dt); if (this.recoil) this.recoil.t -= dt;
    if (this.stun > 1.1 && this.alive) this.dazed = Math.max(this.dazed, 1.2);
    this.updateStars(dt);
    // broken bones: that limb hangs limp; two broken legs and you're not getting up
    this.limpF.fill(0); let legs = 0, arms = 0;
    for (const q of this.parts) if (q.broken) {
      if (/^uarm/.test(q.name)) { this.limpF[q.b] = 1; this.limpF[q.b + 1] = 1; arms++; } else if (/^farm/.test(q.name)) { this.limpF[q.b] = 1; arms++; }
      else if (/^thigh/.test(q.name)) { this.limpF[q.b] = 1; this.limpF[q.b + 1] = 1; legs++; } else if (/^shin/.test(q.name)) { this.limpF[q.b] = 1; legs++; }
    }
    this.speedMul = legs ? 0.4 : 1;
    if (legs >= 2 && this.alive) this.stun = Math.max(this.stun, 0.3);
    if (this.koT > 0 && this.alive) { // out cold: limp, eyes X'd, no brain
      this.koT -= dt; this.balance = 0; this.stun = Math.max(this.stun, 0.3); this.setFace('ko');
      if (this.koT <= 0) { this.koT = 0; this.dazed = 3; this.stun = 0.4; }
      return;
    }
    if (!this.alive) {
      this.balance = Math.max(0, this.balance - dt * 3); this.setFace('ko');
      if (this.twitch > 0) { this.twitch -= dt; if (Math.random() < dt * 9) { const i = [LH, RH, LF, RF, H][(Math.random() * 5) | 0]; this.vel(i, rand(-1.2, 1.2), rand(0, 1.6), rand(-1.2, 1.2)); } }
      return;
    }
    // stun & recovery
    this.stun -= dt;
    if (this.held || airborne || this.zap > 0 || this.frozen > 0) this.stun = Math.max(this.stun, 0.35);
    if (this.stun > 0) { this.balance = Math.max(0, this.balance - dt * 6); this.rising = false; }
    else {
      if (this.balance < 0.05) { // start getting up from where we lie
        this.base.x = pel.x; this.base.z = pel.z;
        const fx = P[NECK].x - pel.x, fz = P[NECK].z - pel.z; // stand up facing where the body points
        if (Math.hypot(fx, fz) > 0.2) this.face = Math.atan2(fx, fz);
        if (pel.y - this.groundH < 0.7) { this.rising = true; this.riseT = 0; this.riseDur = 1.1 + (1 - this.hp / 100) * 1.1; this.balance = 0.75; }
      }
      this.balance = Math.min(1, this.balance + dt * (0.6 + this.hp / 250));
      if (this.rising) { this.riseT += dt; if (this.riseT >= this.riseDur) this.rising = false; }
    }
    // stumble: if knocked off balance a bit, step to catch yourself
    const ox = pel.x - this.base.x, oz = pel.z - this.base.z, off = Math.hypot(ox, oz);
    if (this.balance > 0.3 && off > 0.12) { const f = Math.min(1, dt * 6); this.base.x += ox * f; this.base.z += oz * f; this.phase += dt * 14; this.stumbling = 0.3; }
    if (this.balance > 0.3 && off > 1.2) this.stun = 0.6; // too far: fall over
    this.stumbling = Math.max(0, (this.stumbling || 0) - dt);
    // brain
    const dxp = player.pos.x - pel.x, dzp = player.pos.z - pel.z, dp = Math.hypot(dxp, dzp);
    const legsOk = !P[LHIP].det && !P[RHIP].det;
    const hands = [LH, RH].filter(i => !P[i].det && !this.limpF[i]);
    const able = this.balance > 0.6 && !this.rising && hands.length > 0 && this.frozen <= 0 && !this.held && this.zap <= 0;
    this.angry = (this.angry || 0) - dt; this.fear = (this.fear || 0) - dt;
    if (this.angry > 0 && dp > 28) this.angry = 0; // lost you
    if (this.balance < 0.2) this.wasDown = true;
    if (this.wasDown && this.balance > 0.95) { this.wasDown = false; if (Math.random() < 0.5) say(this, this.angry > 0 ? 'angry' : 'getup'); }
    this.lookAtPlayer = dp < 16 && this.balance > 0.6;
    const ringFight = this.boxer && inRing(player.pos.x, player.pos.z, -0.5) && inRing(pel.x, pel.z);
    this.fleeing = this.fear > 0 && this.balance > 0.6 && !this.rising && legsOk && dp < 30;
    this.fighting = able && !this.fleeing && (ringFight || (this.angry > 0 && dp < 28));
    this.walk = 0;
    if (this.fleeing) {
      this.turnTo(Math.atan2(-dxp, -dzp) + Math.sin(now * 2 + this.pitch * 5) * 0.4, dt * 4); this.moveFwd(2.7, dt);
      if (Math.random() < dt * 0.35) say(this, 'flee');
    } else if (this.fighting) {
      this.turnTo(Math.atan2(dxp, dzp), dt * 5);
      if (dp > 1.15 && legsOk) this.moveFwd(dp > 3 ? (this.boxer ? 2.2 : 2.9) : 1.5, dt);
      this.punchCD -= dt; this.punchT -= dt;
      if (this.punchCD <= 0 && dp < 1.6) {
        this.punchT = 0.18; this.punchHand = hands[(Math.random() * hands.length) | 0]; this.punchCD = rand(0.45, 1.0); this.landed = false;
        const pp = this.pitch; at(this.pv(H), () => { sfx.swish(); if (Math.random() < 0.5) sfx.effort(pp); });
      }
      if (this.punchT > 0 && !this.landed) { const h = P[this.punchHand]; if (Math.hypot(h.x - player.pos.x, h.y - (player.pos.y + 1.45), h.z - player.pos.z) < 0.6) { this.landed = true; playerHit(dxp / dp, dzp / dp); if (Math.random() < 0.4) say(this, 'landed'); } }
      if (ringFight && !(this.angry > 0) && Math.random() < dt * 0.15) say(this, 'ring'); else if (Math.random() < dt * 0.18) say(this, 'taunt');
    } else if (this.balance > 0.8 && !this.rising) {
      this.think -= dt;
      if (this.walkTo) {
        const dx = this.walkTo.x - this.base.x, dz = this.walkTo.z - this.base.z, d = Math.hypot(dx, dz);
        if (d < 0.5 || this.think < -8) this.walkTo = null; else { this.turnTo(Math.atan2(dx, dz), dt * 2.5); this.moveFwd(1.1, dt); }
      } else if (this.lookAtPlayer) this.turnTo(Math.atan2(dxp, dzp), dt * 1.5);
      if (this.think < 0 && !this.walkTo) {
        this.think = rand(3, 8);
        if (Math.random() < 0.55) { const a = rand(0, 6.28), r = rand(2, 7); const tx = this.base.x + Math.cos(a) * r, tz = this.base.z + Math.sin(a) * r; if (!pitAt(tx, tz, 2.5) && Math.abs(supportAt(tx, tz, this.groundH + 0.4).h - this.groundH) < 0.3 && (!this.boxer || inRing(tx, tz, 1))) this.walkTo = { x: tx, z: tz }; }
      }
      if (dp < 20 && Math.random() < dt * 0.05) say(this, dp < 5 ? 'close' : 'idle');
    }
    if (airborne && this.alive && Math.random() < dt * 0.6) say(this, 'launched');
    if (this.staggerT > 0) { this.staggerT -= dt; this.walk = 1; this.phase += dt * 16; }
    // face
    let f = 'mog';
    if (this.faceT > 0) f = 'hurt'; else if (this.held || airborne || this.frozen > 0 || this.zap > 0) f = 'scared'; else if (this.lookAtPlayer && dp < 6) f = 'stare';
    this.setFace(f);
  }
  updateStars(dt) {
    const on = this.alive && this.dazed > 0 && !(this.koT > 0) && !this.p[H].det;
    if (!on) { if (this.stars) this.stars.visible = false; return; }
    if (!this.stars) { this.stars = new T.Group(); for (let i = 0; i < 4; i++) { const s = new T.Sprite(starMat); s.scale.setScalar(0.13); this.stars.add(s); } scene.add(this.stars); }
    const h = this.p[H]; this.stars.visible = true; this.stars.position.set(h.x, h.y + 0.28, h.z);
    this.stars.children.forEach((s, i) => { const a = now * 5 + i * Math.PI / 2; s.position.set(Math.cos(a) * 0.22, Math.sin(a * 2) * 0.03, Math.sin(a) * 0.22); s.material.rotation = a; });
  }
  turnTo(a, k) { let d = a - this.face; while (d > Math.PI) d -= 6.283; while (d < -Math.PI) d += 6.283; this.face += clamp(d, -k, k); }
  moveFwd(sp, dt) {
    const nx = this.base.x + Math.sin(this.face) * sp * dt, nz = this.base.z + Math.cos(this.face) * sp * dt;
    if (pitAt(nx, nz, 1.5)) { this.walkTo = null; return; }
    if (this.boxer && !inRing(nx, nz, 0.8)) return;
    this.base.x = nx - (nx - this.base.x) * (1 - (this.speedMul || 1)); this.base.z = nz - (nz - this.base.z) * (1 - (this.speedMul || 1)); this.walk = 1; this.phase += dt * sp * 5.5;
  }
  setFace(f) { if (this.faceKind !== f) { this.faceKind = f; this.headMat.map = FACES[f]; } }
  updateMeshes() {
    const P = this.p, A = new T.Vector3(), B = new T.Vector3();
    this.side.set(P[LS].x - P[RS].x, P[LS].y - P[RS].y, P[LS].z - P[RS].z).normalize();
    const up = new T.Vector3(P[NECK].x - P[PELV].x, P[NECK].y - P[PELV].y, P[NECK].z - P[PELV].z).normalize();
    this.fwd.crossVectors(this.side, up).normalize();
    for (const pt of this.parts) {
      this.pv(pt.a, A); this.pv(pt.b, B);
      let side = this.side;
      if (pt.name.endsWith('L') || pt.name.endsWith('R')) {
        const root = pt.name.startsWith('uarm') || pt.name.startsWith('farm') ? (pt.name.endsWith('L') ? LS : RS) : (pt.name.endsWith('L') ? LHIP : RHIP);
        if (P[root].det) side = this.limbSide(pt);
      }
      frameGroup(pt.g, A, B, side, this.fwd);
      if (pt.name === 'head') {
        pt.g.position.copy(B);
        if (pt.loose) {
          const h = P[H], sp = Math.hypot(h.x - h.px, h.y - h.py, h.z - h.pz) / STEP;
          pt.loose.w *= sp < 0.6 ? 0.85 : 0.995;
          pt.loose.q.premultiply(new T.Quaternion().setFromAxisAngle(pt.loose.axis, pt.loose.w * 0.016));
          pt.g.quaternion.copy(pt.loose.q);
        }
      }
    }
    const fl = this.flash;
    for (const pt of this.parts) {
      const h = pt.hurt, c = pt.mat.color, untouched = h <= 0;
      if (this.frozen > 0) c.copy(iceColor); else if (untouched) c.copy(WHITE);
      else { c.copy(WHITE).lerp(HURT1, Math.min(1, 0.35 + h * 1.6)); if (h > 0.6) c.lerp(HURT2, (h - 0.6) / 0.4 * 0.85); }
      pt.mat.emissive.setRGB(fl * 0.6, fl * 0.15, fl * 0.8);
      if (pt.name === 'head') { this.headMat.color.copy(c); this.headMat.emissive.copy(pt.mat.emissive); }
    }
  }
  limbSide(pt) { const v = new T.Vector3(1, 0, 0); return v; }
  // --- damage & reactions
  hit(pt, point, dir, imp, dmg, kind) {
    if (this.removed) return;
    const P = this.p, a = P[pt.a], b = P[pt.b];
    // where along the bone did we hit?
    const abx = b.x - a.x, aby = b.y - a.y, abz = b.z - a.z, L2 = abx * abx + aby * aby + abz * abz || 1;
    const t = clamp(((point.x - a.x) * abx + (point.y - a.y) * aby + (point.z - a.z) * abz) / L2, 0, 1);
    const ia = pt.name === 'head' ? 0 : 1 - t, ib = pt.name === 'head' ? 1 : t;
    const scale = this.frozen > 0 ? 0.6 : 1;
    this.vel(pt.a, dir.x * imp * ia * 1.6 * scale, dir.y * imp * ia * 1.6 * scale, dir.z * imp * ia * 1.6 * scale);
    this.vel(pt.b, dir.x * imp * ib * 1.6 * scale, dir.y * imp * ib * 1.6 * scale, dir.z * imp * ib * 1.6 * scale);
    this.velAll(dir.x, dir.y, dir.z, imp * 0.22 * scale);
    if (pt.name === 'head' || pt.name === 'neck') this.vel(H, dir.x * imp * 0.8, dir.y * imp * 0.8, dir.z * imp * 0.8); // whiplash
    // how hard was that? quick hits stack (shotgun pellets, combos, bullet sprays)
    const prevF = this.force || 0;
    const f = this.force = prevF + imp * (pt.name === 'head' ? 1.3 : 1);
    const tier = imp <= 0 ? 0 : f < 8 ? 1 : f < 18 ? 2 : 3;
    if (tier === 2 && prevF < 8) { // trip: top goes with the hit, feet get swept the other way
      const hx = dir.x, hz = dir.z, hl = Math.hypot(hx, hz) || 1;
      for (const i of [H, NECK, CHEST]) this.vel(i, hx / hl * 2.2, 0.3, hz / hl * 2.2);
      for (const i of [LF, RF, LK, RK]) this.vel(i, -hx / hl * 1.6, 0.8, -hz / hl * 1.6);
    } else if (tier === 3 && prevF < 18) { // LAUNCH
      const k = Math.min(1, (f - 10) / 40), hl = Math.hypot(dir.x, dir.z) || 1;
      this.velAll(dir.x / hl, 0, dir.z / hl, 5 + k * 16); this.velAll(0, 1, 0, 4 + k * 11);
      for (let i = 0; i < 16; i++) this.vel(i, rand(-1.5, 1.5), rand(-1, 1.5), rand(-1.5, 1.5)); // spin
      popText(this.pv(H).add(new T.Vector3(0, 0.4, 0)), f > 40 ? 'SENT TO ORBIT' : 'LAUNCHED!');
      if (this.alive) { const pp = this.pitch; at(this.pv(H), () => sfx.scream(pp)); }
    }
    // marks
    this.lastPart = pt.name; this.lastHitPart = pt.name; this.lastHitT = now; if (imp > 0 || dmg > 0) { scanD = this; scanShowT = 12; }
    if (kind === 'bullet') { pt.shots = (pt.shots || 0) + 1; this.shots++; }
    if (kind === 'blunt' || kind === 'blast') this.bruise(pt, point, kind === 'blast' ? 1.4 : clamp(imp / 10, 0.7, 2));
    else if (kind === 'bullet') { this.wound(pt, point, 1); spawnBlood(point, dir, 16 + (imp | 0) * 2, 2.5 + imp * 0.3); spawnBlood(point, new T.Vector3(-dir.x, -dir.y, -dir.z), 5, 1.2); }
    else if (kind === 'blade') { this.wound(pt, point, 1.4); spawnBlood(point, dir, 26, 4); }
    if (kind === 'blunt' && imp > 12) spawnBlood(point, dir, (imp / 2) | 0, 2);
    // damage
    let dm = dmg * (this.frozen > 0 ? 1.5 : 1);
    if (pt.name === 'head') dm *= kind === 'bullet' ? 2.2 : 1.4;
    this.flash = 1; this.faceT = 0.55 + imp * 0.02;
    if (imp > 0) { const hl = Math.hypot(dir.x, dir.z) || 1; this.recoil = { x: dir.x / hl * Math.min(1, imp / 8), z: dir.z / hl * Math.min(1, imp / 8), t: 0.35 }; impactFx(point, kind, imp); }
    if (imp >= 12 && this.alive) this.dazed = Math.max(this.dazed || 0, 2 + imp * 0.03);
    pt.hurt = Math.min(1, pt.hurt + 0.15 + dm / 70 + imp / 90);
    if (this.alive) {
      this.hp -= dm;
      if (tier === 1) { this.balance = Math.min(this.balance, 0.55); this.staggerT = 0.3 + imp * 0.02; const hl = Math.hypot(dir.x, dir.z) || 1; this.base.x += dir.x / hl * imp * 0.025; this.base.z += dir.z / hl * imp * 0.025; } // flinch: stagger back a step
      else if (tier === 2) { this.stun = Math.max(this.stun, 1.1 + (f - 8) * 0.12); this.balance = 0; } // knocked over
      else if (tier === 3) { this.stun = Math.max(this.stun, 2.4 + Math.min(2, (f - 18) * 0.05)); this.balance = 0; } // launched
      if (tier === 1) this.clutch = { part: pt, local: pt.g.worldToLocal(new T.Vector3().copy(point)), t: 1.0 };
      if (dmg > 0 && !this.held) {
        const wasAngry = this.angry > 0;
        if (this.hp < 30 && Math.random() < 0.75) { if (!(this.fear > 0)) say(this, 'flee', true); this.fear = 12; this.angry = 0; }
        else { this.angry = 18; if (tier === 3) say(this, 'launched', true); else if (!wasAngry && Math.random() < 0.7) say(this, Math.random() < 0.5 ? 'hit' : 'angry', true); else if (Math.random() < 0.3) say(this, 'hit'); }
        if (!wasAngry) for (const e of dummies) { if (e === this || e.removed || !e.alive || e.angry > 0) continue; const c = e.p[PELV]; if (Math.hypot(c.x - P[PELV].x, c.z - P[PELV].z) < 8 && Math.random() < 0.4) { e.angry = 15; say(e, 'join', true); } }
      }
      if (now - this.lastOof > 0.25) { this.lastOof = now; const pp = this.pitch; at(this.pv(H), () => (tier >= 2 ? sfx.hurt(pp) : sfx.oof(pp))); }
      if (this.hp <= 0) this.die(kind);
    }
    const isHead = pt.name === 'head' || pt.name === 'neck';
    pt.f = (pt.f || 0) * Math.exp(-(now - (pt.ft || 0)) * 4) + imp * (isHead ? 1.3 : 1); pt.ft = now;
    if (!pt.broken && kind !== 'blade' && pt.f >= (pt.name === 'torso' ? 17 : isHead ? 15 : 13)) this.breakBone(pt);
    if (this.alive && imp > 0 && ((isHead && pt.f >= 12) || (tier === 3 && Math.random() < 0.55))) this.knockOut(rand(4, 7.5));
    if (pt.name !== 'torso' && pt.f >= 26) this.cut(pt, dir);
    else if (kind === 'blade' && Math.random() < (this.alive ? 0.25 : 0.6)) this.cut(pt, dir);
  }
  toSurface(pt, point) { // project onto the part's block surface
    pt.g.updateMatrixWorld(true);
    const l = pt.g.worldToLocal(point.clone()), [hx, hy, hz] = pt.half;
    if (pt.name === 'head') { let m = Math.max(Math.abs(l.x) / hx, Math.abs(l.y) / hy, Math.abs(l.z) / hz); if (m < 1e-4) { l.set(0, 0, hz); m = 1; } return l.multiplyScalar(1 / m); }
    let m = Math.max(Math.abs(l.x) / hx, Math.abs(l.z) / hz); if (m < 1e-4) { l.x = hx; m = 1; }
    return l.set(l.x / m, l.y, l.z / m);
  }
  bruise(pt, point, size) { pt.hurt = Math.min(1, pt.hurt + 0.1 * size); }
  wound(pt, point, size) {
    if (pt.g.children.length > 40) return;
    const local = this.toSurface(pt, point);
    const ring = new T.Mesh(decalGeo, bloodMat); ring.position.copy(local); ring.scale.setScalar(0.034 * size); pt.g.add(ring);
    ring.scale.set(0.03 * size, 0.04 * size, 0.03 * size);
    const hole = new T.Mesh(decalGeo, woundMat); hole.position.copy(local); hole.scale.setScalar(0.014 * size); pt.g.add(hole);
    const run = new T.Mesh(decalGeo, bloodMat); run.position.copy(local); run.position.y -= 0.035 * size; run.scale.set(0.012 * size, 0.04 * size, 0.012 * size); pt.g.add(run);
    this.drips = (this.drips || []); if (this.drips.length < 6) this.drips.push({ pt, local, t: 4 });
  }
  cut(pt, dir) { // arms, legs and heads come off at the joint
    let keep, root, body, at_;
    if (pt.name === 'head' || pt.name === 'neck') {
      if (this.p[H].det) return; keep = new Set([H]); root = H; body = NECK;
      const hp = this.parts[0]; hp.loose = { q: hp.g.quaternion.clone(), axis: new T.Vector3(rand(-1, 1), rand(-1, 1), rand(-1, 1)).normalize(), w: rand(8, 16) };
    } else {
      const key = pt.name.replace(/^(farm)/, 'uarm').replace(/^(shin)/, 'thigh');
      root = LIMB_ROOT[key]; if (root == null || this.p[root].det) return;
      keep = new Set([root, root + 1, root + 2]); body = key.startsWith('uarm') ? NECK : PELV;
    }
    this.links = this.links.filter(c => keep.has(c.a) === keep.has(c.b));
    this.extra = this.extra.filter(c => keep.has(c.a) === keep.has(c.b));
    for (const i of keep) this.p[i].det = true;
    if (dir) for (const i of keep) this.vel(i, dir.x * 7 + rand(-1, 1), dir.y * 7 + 3.5, dir.z * 7 + rand(-1, 1)); // it goes flying
    const p = this.p[root], atp = new T.Vector3(p.x, p.y, p.z);
    spawnBlood(atp, new T.Vector3(0, 1, 0), 45, 3.5);
    this.spurt = { i: body, other: body === NECK ? CHEST : CHEST, t: 3 };
    at(at_ = new T.Vector3(this.p[root].x, this.p[root].y, this.p[root].z), () => { sfx.splat(); sfx.thud(1.2); }); shake(0.15);
    popText(atp.clone().add(new T.Vector3(0, 0.3, 0)), root === H ? ['HEAD POP!', 'HEADLESS', 'NO HEAD'][(Math.random() * 3) | 0] : ['RIPPED OFF', 'LIMB GONE', 'DETACHED'][(Math.random() * 3) | 0]);
    if (this.alive) { if (root === H) { this.causeHint = CAUSE.head; this.die('blade'); } else { this.hp -= 35; this.stun = Math.max(this.stun, 1.5); if (this.hp <= 0) this.die('blade'); } }
  }
  breakBone(pt) {
    if (pt.broken || this.p[pt.b].det) return;
    pt.broken = true; const p = this.pv(pt.b);
    popText(p.clone().add(new T.Vector3(0, 0.25, 0)), pick(['CRACK!', 'SNAP!', 'CRUNCH!']));
    at(p, () => sfx.crack()); shake(0.05);
    if (pt.name === 'neck' && this.alive) this.knockOut(12);
    if (pt.name === 'head' && this.alive) this.knockOut(rand(5, 9));
  }
  knockOut(sec) {
    if (!this.alive) return;
    if (!(this.koT > 0)) { const h = this.p[H]; popText(new T.Vector3(h.x, h.y + 0.5, h.z), 'OUT COLD', 'ko'); this.koTotal = sec; }
    this.koT = Math.max(this.koT || 0, sec); this.stun = Math.max(this.stun, 0.5); this.balance = 0; this.angry = 0; this.fear = 0; this.rising = false;
    if (this.bubble) { this.bubble.el.remove(); const k = bubbles.indexOf(this.bubble); if (k >= 0) bubbles.splice(k, 1); this.bubble = null; }
  }
  die(kind) {
    if (!this.alive) return;
    this.cause = this.causeHint || (kind === 'bullet' && this.lastPart === 'head' ? 'Headshot' : CAUSE[kind] || 'Knocked out for good'); this.koT = 0;
    this.alive = false; this.hp = 0; this.balance = 0; this.stun = 99; this.setFace('ko'); this.twitch = 1.8; this.rising = false;
    { const f = this.fwd; for (const i of [LK, RK]) this.vel(i, f.x * 1.6, -0.5, f.z * 1.6); for (const i of [H, NECK, CHEST]) this.vel(i, -f.x * 0.6 + rand(-.4, .4), -1.2, -f.z * 0.6 + rand(-.4, .4)); } // crumple
    if (this.pv(PELV).distanceTo(player.pos) < 25) killSlow = 0.45;
    { const pp = this.pitch; at(this.pv(H), () => sfx.ko(pp)); }
    const h = this.p[H]; popText(new T.Vector3(h.x, h.y + 0.4, h.z), ['K.O.!', 'MOGGED', 'DOWN!', 'BONK', 'FLATTENED'][(Math.random() * 5) | 0], 'ko');
    addKill();
  }
  freeze() {
    if (this.frozen > 0) { this.frozen = 9; return; }
    this.frozen = 9; this.stun = 1; say(this, 'frozen', true);
    const P = this.p; this.extra = [];
    for (let i = 0; i < 16; i++) for (let j = i + 1; j < 16; j++) { if (P[i].det !== P[j].det) continue; const d = Math.hypot(P[i].x - P[j].x, P[i].y - P[j].y, P[i].z - P[j].z); this.extra.push({ a: i, b: j, s: 1, t: 0, len: d }); }
    sfx.clank();
  }
  unfreeze() { this.extra = []; this.frozen = 0; this.stun = 0.8; }
  remove() { this.removed = true; scene.remove(this.group); if (this.stars) scene.remove(this.stars); this.group.traverse(o => { if (o.material && !Array.isArray(o.material) && o.material !== bloodMat && !bruiseMat.includes(o.material) && o.material !== woundMat && o.material !== gloveMat) o.material.dispose && o.material.dispose(); }); }
}
const _up = new T.Vector3(), _fw = new T.Vector3(), _rt = new T.Vector3(), _m4 = new T.Matrix4();
function frameGroup(g, a, b, side, fallback) {
  _up.subVectors(b, a); const len = _up.length(); if (len < 1e-6) _up.set(0, 1, 0); else _up.multiplyScalar(1 / len);
  _fw.crossVectors(side, _up); if (_fw.lengthSq() < 1e-5) _fw.copy(fallback); _fw.normalize();
  _rt.crossVectors(_up, _fw).normalize();
  _m4.makeBasis(_rt, _up, _fw); g.quaternion.setFromRotationMatrix(_m4); g.position.copy(a);
}

// dummy vs dummy (and bowling balls) collisions — spatial hash once per substep
function interDummy() {
  const cell = 0.5, map = new Map();
  for (const d of dummies) { if (d.removed) continue; for (const p of d.p) { const k = ((p.x / cell) | 0) * 73856093 ^ ((p.y / cell) | 0) * 19349663 ^ ((p.z / cell) | 0) * 83492791; let a = map.get(k); if (!a) map.set(k, a = []); a.push([p, d]); } }
  for (const d of dummies) {
    if (d.removed) continue;
    for (const p of d.p) {
      const cx = (p.x / cell) | 0, cy = (p.y / cell) | 0, cz = (p.z / cell) | 0;
      for (let x = -1; x <= 1; x++) for (let y = -1; y <= 1; y++) for (let z = -1; z <= 1; z++) {
        const a = map.get(((cx + x) * 73856093) ^ ((cy + y) * 19349663) ^ ((cz + z) * 83492791)); if (!a) continue;
        for (const [q, e] of a) {
          if (e === d || q === p) continue;
          const dx = q.x - p.x, dy = q.y - p.y, dz = q.z - p.z, rr = p.r + q.r, d2 = dx * dx + dy * dy + dz * dz;
          if (d2 < rr * rr && d2 > 1e-8) { const dd = Math.sqrt(d2), k = (rr - dd) / dd * 0.25; p.x -= dx * k; p.y -= dy * k; p.z -= dz * k; q.x += dx * k; q.y += dy * k; q.z += dz * k; }
        }
      }
    }
  }
}

// ---------------------------------------------------------------- blood, decals, effects
// ---------------------------------------------------------------- blood: flying drops, mist, directional splatter, pools
const MAXB = 1100;
const dropMat = PM({ color: 0x5a0f8a, roughness: 0.08, metalness: 0.0, clearcoat: 1, clearcoatRoughness: 0.05 });
const bloodIM = new T.InstancedMesh(new T.SphereGeometry(1, 10, 8), dropMat, MAXB); bloodIM.frustumCulled = false; scene.add(bloodIM);
const drops = []; let dropHead = 0;
function splatterTex(seed, kind) {
  return tex(256, 256, (g, w, h) => {
    const r = rng(seed), blob = (x, y, rad) => { g.beginPath(); for (let i = 0; i <= 18; i++) { const a = i / 18 * 6.283, rr = rad * (0.75 + r() * 0.4); g.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); } g.fill(); };
    const ink = (a) => `rgba(${70 + (r() * 20 | 0)},${10 + (r() * 10 | 0)},${110 + (r() * 30 | 0)},${a})`;
    g.save(); g.filter = 'blur(1.2px)';
    if (kind === 'pool') { g.fillStyle = ink(0.95); blob(128, 128, 92); for (let i = 0; i < 9; i++) { const a = r() * 6.28; blob(128 + Math.cos(a) * 80, 128 + Math.sin(a) * 80, 20 + r() * 22); } }
    else {
      g.fillStyle = ink(0.95); blob(96, 128, 34 + r() * 14);
      for (let i = 0; i < 7; i++) { const a = (r() - 0.5) * 0.9, d = 40 + r() * 60; g.fillStyle = ink(0.9); blob(96 + Math.cos(a) * d, 128 + Math.sin(a) * d, 4 + r() * 12); }
      for (let i = 0; i < 26; i++) { const a = (r() - 0.5) * 1.3, d = 50 + r() * 75, x = 96 + Math.cos(a) * d, y = 128 + Math.sin(a) * d, l = 6 + r() * 16; // droplets thrown forward, stretched
        g.fillStyle = ink(0.85); g.beginPath(); g.ellipse(x, y, l * 0.6, 2 + r() * 3, a, 0, 7); g.fill(); }
      for (let i = 0; i < 30; i++) { const a = r() * 6.28, d = 35 + r() * 60; g.fillStyle = ink(0.8); g.beginPath(); g.arc(96 + Math.cos(a) * d, 128 + Math.sin(a) * d, 1 + r() * 2.5, 0, 7); g.fill(); }
    }
    g.restore();
    // wet sheen: lighter thin rim + highlight
    g.globalCompositeOperation = 'source-atop';
    const sh = g.createRadialGradient(80, 108, 2, 96, 128, 70); sh.addColorStop(0, 'rgba(190,140,240,.45)'); sh.addColorStop(0.3, 'rgba(120,60,170,.0)'); sh.addColorStop(1, 'rgba(20,0,40,.35)'); g.fillStyle = sh; g.fillRect(0, 0, w, h);
  });
}
const SPLAT_KINDS = [1, 2, 3, 4].map(seed => {
  const t = splatterTex(seed * 77, 'splat');
  const m = new T.MeshPhysicalMaterial({ map: t, color: 0x9a86a8, transparent: true, depthWrite: false, roughness: 0.12, clearcoat: 1, clearcoatRoughness: 0.08, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
  const im = new T.InstancedMesh(new T.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), m, 380); im.receiveShadow = true; im.frustumCulled = false; im.renderOrder = 1; scene.add(im); return { im, n: 0 };
});
const poolTex = splatterTex(999, 'pool');
const poolMat = new T.MeshPhysicalMaterial({ map: poolTex, color: 0x8d78a0, transparent: true, depthWrite: false, roughness: 0.05, clearcoat: 1, clearcoatRoughness: 0.03, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3 });
const poolGeo = new T.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), pools = [];
const mistTex = tex(64, 64, g => { const gr = g.createRadialGradient(32, 32, 2, 32, 32, 30); gr.addColorStop(0, 'rgba(120,40,190,.8)'); gr.addColorStop(1, 'rgba(120,40,190,0)'); g.fillStyle = gr; g.fillRect(0, 0, 64, 64); });
const SPLATS = 1400;
let splatN = 0; const _o = new T.Object3D();
function clearSplats() {
  _o.scale.setScalar(0); _o.updateMatrix();
  for (const k of SPLAT_KINDS) { for (let i = 0; i < k.im.count; i++) k.im.setMatrixAt(i, _o.matrix); k.im.instanceMatrix.needsUpdate = true; k.n = 0; }
  for (const p of pools) scene.remove(p.m); pools.length = 0; splatN = 0;
}
clearSplats();
for (let i = 0; i < MAXB; i++) drops.push({ on: false, x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, s: 0 });
function splat(x, y, z, s, vx = 0, vz = 0) { // directional: stretched along the way the drop was flying
  const k = SPLAT_KINDS[(Math.random() * 4) | 0], sp = Math.hypot(vx, vz);
  _o.position.set(x, y + 0.012 + Math.random() * 0.003, z); _o.rotation.set(0, sp > 0.3 ? Math.atan2(-vz, vx) : Math.random() * 6.28, 0);
  const st = 1 + Math.min(1.6, sp * 0.22); _o.scale.set(s * st, 1, s); _o.updateMatrix(); k.im.setMatrixAt(k.n++ % k.im.count, _o.matrix); k.im.instanceMatrix.needsUpdate = true; splatN++;
}
function mist(pos, dir, n = 3, size = 0.3) {
  for (let i = 0; i < n; i++) {
    const m = new T.Sprite(new T.SpriteMaterial({ map: mistTex, transparent: true, depthWrite: false })); m.position.copy(pos); const v = new T.Vector3(dir.x, dir.y, dir.z).multiplyScalar(rand(0.5, 1.6)).add(new T.Vector3(rand(-.4, .4), rand(-.2, .5), rand(-.4, .4)));
    addFx(m, rand(0.25, 0.45), (o, k, dt) => { o.position.addScaledVector(v, dt); o.scale.setScalar(size * (0.4 + k * 1.4)); o.material.opacity = 0.7 * (1 - k); });
  }
}
function spawnBlood(pos, dir, n, sp) {
  for (let i = 0; i < n; i++) {
    const d = drops[dropHead]; dropHead = (dropHead + 1) % MAXB;
    d.on = true; d.x = pos.x + rand(-.02, .02); d.y = pos.y + rand(-.02, .02); d.z = pos.z + rand(-.02, .02);
    const k = Math.pow(Math.random(), 0.7); // most drops slow, a few fast ones
    d.vx = dir.x * sp * k + rand(-1.2, 1.2); d.vy = dir.y * sp * k + rand(-0.3, 2.2); d.vz = dir.z * sp * k + rand(-1.2, 1.2);
    d.s = Math.random() < 0.82 ? rand(0.006, 0.016) : rand(0.018, 0.034); // mostly tiny droplets, some big ones
  }
  if (n >= 6) mist(pos, dir, n > 20 ? 4 : 2, 0.25 + Math.min(0.5, n * 0.01));
}
const _q = new T.Quaternion(), _vy = new T.Vector3(0, 1, 0), _vv = new T.Vector3();
function updateBlood(dt) {
  for (let i = 0; i < MAXB; i++) {
    const d = drops[i];
    if (d.on) {
      d.vy -= 9.8 * dt; d.vx *= 1 - dt * 0.4; d.vz *= 1 - dt * 0.4; d.x += d.vx * dt; d.y += d.vy * dt; d.z += d.vz * dt;
      const g = supportAt(d.x, d.z, d.y + 0.1).h;
      if (d.y <= g) { d.on = false; if (g > -1) splat(d.x, g, d.z, d.s * rand(9, 15), d.vx, d.vz); }
      const sp = Math.hypot(d.vx, d.vy, d.vz); _vv.set(d.vx, d.vy, d.vz).divideScalar(sp || 1); _q.setFromUnitVectors(_vy, _vv);
      _o.position.set(d.x, d.y, d.z); _o.quaternion.copy(_q); _o.scale.set(d.s, d.on ? d.s * (1 + Math.min(3, sp * 0.25)) : 0, d.s); if (!d.on) _o.scale.setScalar(0);
    } else { _o.scale.setScalar(0); _o.quaternion.identity(); }
    _o.updateMatrix(); bloodIM.setMatrixAt(i, _o.matrix);
  }
  _o.quaternion.identity();
  bloodIM.instanceMatrix.needsUpdate = true;
  // pools grow under bodies that are down and bleeding
  for (const dm of dummies) {
    if (dm.removed) continue;
    const bleeding = !dm.alive || dm.hp < 45 || dm.shots > 0 || dm.p.some(q => q.det);
    if (!bleeding || dm.balance > 0.3 || (dm.frozen > 0)) continue;
    const c = dm.p[CHEST], pe = dm.p[PELV], x = (c.x + pe.x) / 2, z = (c.z + pe.z) / 2, gy = supportAt(x, z, Math.min(c.y, pe.y) + 0.2).h;
    if (Math.min(c.y, pe.y) - gy > 0.35 || gy < -1) continue;
    let pl = dm.pool; if (pl && (Math.hypot(pl.x - x, pl.z - z) > 0.9 || Math.abs(pl.y - gy) > 0.2)) pl = null;
    if (!pl) { if (pools.length > 40) scene.remove(pools.shift().m); const m = new T.Mesh(poolGeo, poolMat); m.position.set(x, gy + 0.016, z); m.rotation.y = Math.random() * 6.28; m.scale.setScalar(0.05); m.receiveShadow = true; m.renderOrder = 2; scene.add(m); pl = dm.pool = { m, x, z, y: gy, r: 0.05 }; pools.push(pl); }
    const max = (!dm.alive ? 1.5 : 0.8) + Math.min(0.6, (dm.shots || 0) * 0.1);
    if (pl.r < max) { pl.r += dt * (!dm.alive ? 0.09 : 0.05); pl.m.scale.setScalar(pl.r); }
  }
}

const starMat = new T.SpriteMaterial({ map: tex(64, 64, g => { g.fillStyle = '#ffe14d'; g.strokeStyle = '#b8860b'; g.lineWidth = 3; g.beginPath(); for (let i = 0; i < 10; i++) { const r = i % 2 ? 12 : 29, a = i / 10 * 6.283 - 1.57; g.lineTo(32 + Math.cos(a) * r, 32 + Math.sin(a) * r); } g.closePath(); g.fill(); g.stroke(); }), depthWrite: false });
const burstTex = tex(128, 128, g => { g.translate(64, 64); for (let i = 0; i < 12; i++) { g.rotate(6.283 / 12); g.fillStyle = i % 2 ? 'rgba(255,255,255,.95)' : 'rgba(255,240,170,.9)'; g.beginPath(); g.moveTo(-5, 10); g.lineTo(0, 60 - (i % 3) * 10); g.lineTo(5, 10); g.fill(); } g.fillStyle = 'rgba(255,255,255,.9)'; g.beginPath(); g.arc(0, 0, 13, 0, 7); g.fill(); });
let killSlow = 0;
function impactFx(point, kind, imp) {
  const m = new T.SpriteMaterial({ map: burstTex, transparent: true, depthWrite: false, depthTest: false, blending: T.AdditiveBlending, color: kind === 'bullet' ? 0xffd27a : kind === 'blade' ? 0xe0aaff : 0xffffff });
  const s = new T.Sprite(m); s.position.copy(point); const size = clamp(0.25 + imp * 0.025, 0.25, 1.2); s.material.rotation = Math.random() * 6;
  addFx(s, 0.16, (o, k) => { o.scale.setScalar(size * (0.5 + k * 0.9)); o.material.opacity = 1 - k; });
}
const fx = []; // {o, t, life, kind, ...}
function addFx(o, life, update) { scene.add(o); fx.push({ o, t: 0, life, update }); }
function updateFx(dt) {
  for (let i = fx.length - 1; i >= 0; i--) {
    const f = fx[i]; f.t += dt; const k = f.t / f.life;
    if (k >= 1) { scene.remove(f.o); if (f.o.material && f.o.material.dispose) f.o.material.dispose(); if (!f.o.isSprite && f.o.geometry && ![geo.sph, geo.box, geo.cylC, geo.cyl, geo.ico].includes(f.o.geometry)) f.o.geometry.dispose(); fx.splice(i, 1); continue; }
    f.update(f.o, k, dt);
  }
}
function puff(p, color = 0xd8cfb8, n = 5, size = 0.12) {
  for (let i = 0; i < n; i++) {
    const m = new T.Mesh(geo.sph, new T.MeshBasicMaterial({ color, transparent: true, opacity: 0.8 })); m.position.copy(p); const v = new T.Vector3(rand(-1, 1), rand(0.3, 1.5), rand(-1, 1));
    addFx(m, rand(0.3, 0.6), (o, k, dt) => { o.position.addScaledVector(v, dt); o.scale.setScalar(size * (1 + k * 2)); o.material.opacity = 0.8 * (1 - k); });
  }
}
function tracer(a, b, color = 0xfff3a0) { // glowing streak
  const m = new T.Mesh(geo.cyl, new T.MeshBasicMaterial({ color, transparent: true, blending: T.AdditiveBlending, depthWrite: false }));
  m.position.copy(a); m.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), b.clone().sub(a).normalize()); const L = a.distanceTo(b);
  addFx(m, 0.09, (o, k) => { o.scale.set(0.012 * (1 - k * 0.5), L, 0.012 * (1 - k * 0.5)); o.material.opacity = 1 - k; });
}
function explosion(pos, radius, dmg, imp, color = 0xff8c1a, cause) {
  at(pos, () => sfx.boom()); shake(0.6 * clamp(1 - pos.distanceTo(camera.position) / 50, 0.15, 1));
  const ball = new T.Mesh(geo.sph, new T.MeshBasicMaterial({ color, transparent: true }));
  const ring = new T.Mesh(new T.RingGeometry(0.8, 1, 48), new T.MeshBasicMaterial({ color: 0xffffff, transparent: true, side: T.DoubleSide, depthWrite: false })); ring.rotation.x = -Math.PI / 2; ring.position.set(pos.x, supportAt(pos.x, pos.z, pos.y + 0.5).h + 0.08, pos.z);
  addFx(ring, 0.5, (o, k) => { o.scale.setScalar(0.5 + k * radius * 1.3); o.material.opacity = 0.7 * (1 - k); });
  for (let i = 0; i < 9; i++) { const f = new T.Sprite(new T.SpriteMaterial({ map: burstTex, color: pick([0xffb347, 0xff7b00, 0xffe08a]), transparent: true, blending: T.AdditiveBlending, depthWrite: false })); f.position.copy(pos).add(new T.Vector3(rand(-1, 1), rand(0, 1.2), rand(-1, 1)).multiplyScalar(radius * 0.25)); f.material.rotation = Math.random() * 6; const sz = rand(1.5, 3) * radius / 7;
    addFx(f, rand(0.3, 0.55), (o, k) => { o.scale.setScalar(sz * (0.6 + k)); o.material.opacity = 1 - k; o.position.y += 0.02; }); }
  ball.position.copy(pos); addFx(ball, 0.45, (o, k) => { o.scale.setScalar(radius * 0.55 * Math.sqrt(k) + 0.3); o.material.opacity = 1 - k; o.material.color.setHex(k < 0.3 ? 0xfff2a8 : color); });
  for (let i = 0; i < 14; i++) {
    const s = new T.Mesh(geo.sph, new T.MeshStandardMaterial({ color: 0x555555, transparent: true, opacity: 0.7, roughness: 1 })); s.position.copy(pos);
    const v = new T.Vector3(rand(-1, 1), rand(0.4, 1.6), rand(-1, 1)).multiplyScalar(rand(2, 5));
    addFx(s, rand(1, 1.8), (o, k, dt) => { o.position.addScaledVector(v, dt); v.multiplyScalar(0.96); o.scale.setScalar(0.5 + k * 1.6); o.material.opacity = 0.7 * (1 - k); });
  }
  for (const d of dummies) {
    if (d.removed) continue; let maxF = 0;
    for (let i = 0; i < 16; i++) {
      const p = d.p[i]; const dx = p.x - pos.x, dy = p.y - pos.y, dz = p.z - pos.z, dist = Math.hypot(dx, dy, dz);
      if (dist > radius) continue; const f = 1 - dist / radius; maxF = Math.max(maxF, f);
      d.vel(i, dx / (dist + 0.1) * imp * f, (dy / (dist + 0.1) + 0.7) * imp * f, dz / (dist + 0.1) * imp * f);
    }
    if (maxF > 0.55) for (const q of d.parts) if (q.name !== 'torso' && Math.random() < (maxF - 0.45) * 0.7) d.cut(q, d.pv(q.b).sub(pos).normalize());
    if (maxF > 0) {
      const pt = d.parts[(Math.random() * d.parts.length) | 0]; const p = d.pv(pt.b);
      d.causeHint = cause || CAUSE.blast; d.hit(pt, p, p.clone().sub(pos).normalize(), 0, dmg * maxF, 'blast'); d.stun = Math.max(d.stun, 2.5 * maxF);
      if (maxF > 0.35) for (let k = 0; k < 1 + (maxF * 3 | 0); k++) d.breakBone(pick(d.parts)); if (d.alive && maxF > 0.45) d.knockOut(rand(4, 8));
      for (let k = 0; k < 3; k++) { const q = d.parts[(Math.random() * d.parts.length) | 0]; d.bruise(q, d.pv(q.b).add(new T.Vector3(rand(-.05, .05), rand(-.05, .05), rand(-.05, .05))), 1.3); }
      spawnBlood(d.pv(CHEST), new T.Vector3(0, 1, 0), (20 * maxF) | 0, 4);
    }
  }
  const pd = player.pos.clone().setY(player.pos.y + 1).sub(pos), pl = pd.length();
  if (pl < radius) { player.vel.addScaledVector(pd.normalize(), imp * 0.5 * (1 - pl / radius)); player.vel.y += 4 * (1 - pl / radius); }
  scareAnimals(pos, 45);
}

const popsEl = document.getElementById('pops'); const pops = [];
function popText(pos, text, cls = '') {
  const el = document.createElement('div'); el.className = 'pop ' + cls; el.textContent = text; popsEl.appendChild(el);
  pops.push({ el, pos: pos.clone(), t: 0, rot: rand(-15, 15) });
}
const LINES = {
  idle: ['Nice day for mewing.', 'My jawline has its own zip code.', "I've been mogging since birth.", 'Hunter eyes: activated.', 'The ducks respect me.', 'I only drink water. And protein.',
    'Who let this guy in the park?', "Don't stare. You'll get jealous.", 'Sigma grindset. Literally.', 'Is it hot out, or is it just my jawline?', 'Leg day. Every day.', "That slide is for kids. I'm going on it later."],
  close: ['What are you looking at?', 'Personal space, bro.', "Step back, you're in my light.", 'You want a picture?', 'Bro is NOT mogging me.', "Don't even think about it."],
  hit: ['OW!', 'Bro, what was that for?!', 'My face!', 'Not the jawline!', 'Hey!', 'That actually hurt!', 'Okay. Rude.', 'Ouch, my mewing!'],
  angry: ['Square up!', "You're done, buddy!", 'Come here!', "Now you've done it!", 'Catch these hands!', 'Big mistake!', "Oh, it's ON!"],
  join: ["Yo, you can't do that to my boy!", 'I got you, bro!', 'Hey! Leave him alone!', "Two on one, let's go!"],
  taunt: ['Stand still!', 'Is that all you got?', "Can't run forever!", 'Fight me!', 'Too slow!'],
  landed: ['Ha! Mogged!', 'Sit down!', 'Too easy.', 'Stay down!', 'BOOM!'],
  flee: ['Okay okay, I give up!', 'Not the face! Not the face!', "I'm too pretty for this!", 'MOM!', "I'm calling the park ranger!", 'I surrender!'],
  launched: ['AAAAAAAH!', 'WHY AM I FLYING?!', 'I CAN SEE MY HOUSE!', 'WHEEE- wait, no!', 'NOT AGAIN!'],
  roped: ['Put me down!', 'Hey! Let go!', 'This is NOT okay!', "I'm getting dizzy!", 'Where are we going?!'],
  frozen: ['S-s-so cold...', "C-can't feel my jaw...", 'B-brain freeze!'],
  zap: ['BZZZZT!', 'That tickles! OW!', "My hair! Wait... I'm bald."],
  grinder: ['NOT THE GRINDER!', 'NOOOOO!', 'Tell the ducks I loved them!'],
  getup: ["I'm good. I'm good.", 'I meant to do that.', 'Just resting!', 'Round two.', 'Ow, my back.'],
  ring: ['Welcome to the Mog Arena.', 'You want a title shot?', 'Gloves up, rookie.'],
  healed: ['Thanks, doc.', 'Oh that feels better.', 'Okay, we cool now.', 'My jawline is healing.', 'Wait, you hit me AND heal me?'],
  healedFull: ['I feel AMAZING.', "Good as new. Mogging resumes.", 'Full HP, baby!', "I've never felt so handsome."],
  revived: ['*GASP*', 'I saw a light... it was mogging me.', "I'M ALIVE!", 'Did I miss anything?', 'Where am I? Who are you?'],
  zapped: ['OW! I was already alive!', 'Bro, I have a pulse!'],
  icepack: ['Ahh, that is nice.', 'Cold! But good.', 'Okay... I forgive you.'],
};
const bubbles = [];
function say(d, kind, force) {
  if (!d || d.removed || (!d.alive && kind !== 'grinder')) return;
  if (!force && now - (d.saidAt || -99) < 4) return;
  const list = LINES[kind]; if (!list) return;
  const h = d.p[H], dist = Math.hypot(h.x - camera.position.x, h.y - camera.position.y, h.z - camera.position.z);
  if (dist > 34) return;
  let text = list[(Math.random() * list.length) | 0]; if (text === d.lastLine && list.length > 1) text = list[(list.indexOf(text) + 1) % list.length];
  d.lastLine = text; d.saidAt = now;
  if (d.bubble) { d.bubble.el.remove(); const k = bubbles.indexOf(d.bubble); if (k >= 0) bubbles.splice(k, 1); }
  const el = document.createElement('div'); el.className = 'bubble' + (/[A-Z]{3,}|!/.test(text) ? ' shout' : ''); el.textContent = text; popsEl.appendChild(el);
  const b = { el, d, t: 0, life: 1.8 + text.length * 0.05 }; bubbles.push(b); d.bubble = b;
}
// ---- look at a body: status + injury report
const inspectEl = document.getElementById('inspect'); let inspT = 0, inspD = null, inspHold = 0;
const LIMB_OF = { uarmL: LS, farmL: LS, uarmR: RS, farmR: RS, thighL: LHIP, shinL: LHIP, thighR: RHIP, shinR: RHIP };
function injuries(d) {
  const L = [], P = d.p;
  for (const q of d.parts) {
    if (q.name === 'head' && P[H].det) { L.push(['💀', 'Head: MISSING', 'bad']); continue; }
    const lr = LIMB_OF[q.name];
    if (lr != null && P[lr].det) { if (/^(uarm|thigh)/.test(q.name)) L.push(['🦴', (q.name.endsWith('L') ? 'Left ' : 'Right ') + (q.name.startsWith('uarm') ? 'arm' : 'leg') + ': MISSING', 'bad']); continue; }
    if (q.broken) L.push(['🦴', BONE[q.name], 'bad']);
    if (q.shots) L.push(['🔫', `Shot ${q.shots > 1 ? q.shots + ' times ' : ''}in the ${PART_NAME[q.name]}`, 'bad']);
    else if (q.hurt >= 0.65) L.push(['🟣', `Badly bruised ${PART_NAME[q.name]}`, 'mid']);
    else if (q.hurt >= 0.3) L.push(['🟣', `Bruised ${PART_NAME[q.name]}`, 'low']);
  }
  if (d.alive && (d.parts[0].broken || d.koTotal)) L.unshift(['🧠', 'Concussion', 'mid']);
  if (d.frozen > 0) L.unshift(['🧊', 'Frozen solid', 'mid']);
  if (d.zap > 0) L.unshift(['⚡', 'Being electrocuted', 'bad']);
  if (d.alive && d.held) L.unshift(['🪢', 'Hanging on your rope', 'low']);
  for (const q of d.parts) { if (q.bandaged) L.push(['🩹', `Bandaged ${PART_NAME[q.name]}`, 'heal']); if (q.splinted && !q.broken) L.push(['🦴', `${PART_NAME[q.name][0].toUpperCase() + PART_NAME[q.name].slice(1)} in a splint`, 'heal']); }
  if (d.regen) L.unshift(['💉', 'Healing dart working…', 'heal']);
  if (d.alive && !(d.koT > 0)) { if (d.fear > 0) L.push(['😱', 'Terrified of you', 'low']); else if (d.angry > 0) L.push(['😡', 'Wants to fight you', 'low']); else if (d.dazed > 0) L.push(['💫', 'Dazed', 'low']); }
  return L;
}
function updateInspect(dt) {
  inspT -= dt; inspHold -= dt;
  if (inspT <= 0 && started) {
    inspT = 0.12;
    const o = camera.position.clone(), dir = camDir(), h = castDummies(o, dir, 45), w = castWorld(o, dir, 45);
    if (h && (!w || h.dist < w.distance)) { inspD = h.pt.d; inspHold = 0.6; }
    if (inspD && (inspD.removed || inspHold <= 0)) inspD = null;
    if (!inspD) { inspectEl.classList.remove('show'); return; }
    const d = inspD;
    let st, cls;
    if (!d.alive) { st = '☠ DEAD'; cls = 'dead'; }
    else if (d.koT > 0) { st = `💤 OUT COLD · wakes in ${Math.ceil(d.koT)}s`; cls = 'cold'; }
    else if (d.frozen > 0) { st = '🧊 FROZEN'; cls = 'cold'; }
    else if (d.rising) { st = '❤ ALIVE · getting up'; cls = 'ok'; }
    else if (d.balance < 0.3) { st = '❤ ALIVE · knocked down'; cls = 'ok'; }
    else { st = '❤ ALIVE'; cls = 'ok'; }
    const L = injuries(d), hp = Math.max(0, d.hp);
    inspectEl.innerHTML = `<div class="ih"><b>${d.name}</b><span class="st ${cls}">${st}</span></div>` +
      `<div class="hpb"><i style="width:${hp}%;background:${hp > 60 ? '#4ade80' : hp > 30 ? '#facc15' : '#f87171'}"></i><em>${Math.ceil(hp)} HP</em></div>` +
      (!d.alive ? `<div class="cause">Cause of death: <b>${d.cause}</b></div>` : '') +
      `<ul>${L.length ? L.slice(0, 9).map(([i, t, c]) => `<li class="${c}">${i} ${t}</li>`).join('') : '<li class="low">✨ Not a scratch. Still mogging.</li>'}${L.length > 9 ? `<li class="low">…and ${L.length - 9} more</li>` : ''}</ul>`;
    inspectEl.classList.add('show');
  }
}
// ---------------------------------------------------------------- BODY SCAN (bottom right): the last dummy you hit
const scanWrap = document.createElement('div'); scanWrap.id = 'scan'; document.getElementById('hud').appendChild(scanWrap);
const SW = 220, SH = 360, DPR = Math.min(2, window.devicePixelRatio || 1);
const scanCv = document.createElement('canvas'); scanCv.width = SW * DPR; scanCv.height = SH * DPR; scanCv.style.width = SW + 'px'; scanCv.style.height = SH + 'px'; scanWrap.appendChild(scanCv);
const sg = scanCv.getContext('2d'); sg.scale(DPR, DPR);
let scanD = null, scanShowT = 0, scanTick = 0, ecgX = 0, ecgPhase = 0; const ecg = new Float32Array(SW - 24);
// front view: the dummy's LEFT side is drawn on the viewer's right
const BX = 110, BY = 66, BS = 0.75; // body drawn at 75% so it fits between the header and the heart monitor
const SHAPE = {
  head:   { x: -31, y: 0, w: 62, h: 62 },
  neck:   { x: -9, y: 62, w: 18, h: 12 },
  torso:  { x: -46, y: 74, w: 92, h: 104 },
  uarmL:  { x: 48, y: 78, w: 22, h: 56 },  farmL: { x: 50, y: 136, w: 19, h: 54 },
  uarmR:  { x: -70, y: 78, w: 22, h: 56 }, farmR: { x: -69, y: 136, w: 19, h: 54 },
  thighL: { x: 4, y: 180, w: 26, h: 58 },  shinL: { x: 6, y: 240, w: 22, h: 54 },
  thighR: { x: -30, y: 180, w: 26, h: 58 }, shinR: { x: -28, y: 240, w: 22, h: 54 },
};
function rr(x, y, w, h, r) { sg.beginPath(); sg.moveTo(x + r, y); sg.arcTo(x + w, y, x + w, y + h, r); sg.arcTo(x + w, y + h, x, y + h, r); sg.arcTo(x, y + h, x, y, r); sg.arcTo(x, y, x + w, y, r); sg.closePath(); }
const _c1 = new T.Color(), HURT_HEX = (h, frozen) => { if (frozen) return '#a8e6ff'; _c1.setRGB(1, 1, 1).lerp(HURT1, Math.min(1, h > 0 ? 0.35 + h * 1.6 : 0)); if (h > 0.6) _c1.lerp(HURT2, (h - 0.6) / 0.4 * 0.85); return '#' + _c1.getHexString(); };
function seeded(i, k) { const x = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return x - Math.floor(x); }
function partMissing(d, q) { const lr = LIMB_OF[q.name]; return (q.name === 'head' && d.p[H].det) || (lr != null && d.p[lr].det); }
function drawBone(x, y, w, h, broken, t) {
  const vert = h >= w, cx = x + w / 2, cy = y + h / 2, L = (vert ? h : w) * 0.78, th = Math.max(4, (vert ? w : h) * 0.26);
  sg.save(); sg.translate(cx, cy); if (!vert) sg.rotate(Math.PI / 2);
  sg.shadowColor = broken ? 'rgba(255,60,60,.9)' : 'rgba(180,230,255,.6)'; sg.shadowBlur = broken ? 8 + 4 * Math.sin(t * 8) : 4;
  sg.fillStyle = broken ? '#fff1ea' : '#e9f6ff';
  const knob = (yy) => { sg.beginPath(); sg.arc(-th * 0.55, yy, th * 0.62, 0, 7); sg.arc(th * 0.55, yy, th * 0.62, 0, 7); sg.fill(); };
  if (broken) { // two pieces, offset, with a jagged crack
    sg.save(); sg.translate(-1.5, -2); sg.fillRect(-th / 2, -L / 2, th, L / 2 - 2); knob(-L / 2); sg.restore();
    sg.save(); sg.translate(2, 2); sg.rotate(0.12); sg.fillRect(-th / 2, 2, th, L / 2 - 2); knob(L / 2); sg.restore();
    sg.shadowBlur = 0; sg.strokeStyle = '#ff3b3b'; sg.lineWidth = 2; sg.beginPath(); sg.moveTo(-th, -1); sg.lineTo(-th * 0.3, 3); sg.lineTo(0, -3); sg.lineTo(th * 0.4, 2); sg.lineTo(th, -1); sg.stroke();
  } else { sg.fillRect(-th / 2, -L / 2, th, L); knob(-L / 2); knob(L / 2); }
  sg.restore();
}
function drawScan(dt) {
  const d = scanD, t = now;
  sg.clearRect(0, 0, SW, SH);
  // panel
  const bg = sg.createLinearGradient(0, 0, 0, SH); bg.addColorStop(0, 'rgba(8,16,30,.94)'); bg.addColorStop(1, 'rgba(14,8,30,.94)'); sg.fillStyle = bg; rr(0, 0, SW, SH, 16); sg.fill();
  sg.save(); rr(0, 0, SW, SH, 16); sg.clip();
  sg.strokeStyle = 'rgba(80,200,255,.07)'; sg.lineWidth = 1; for (let x = 0; x < SW; x += 12) { sg.beginPath(); sg.moveTo(x, 60); sg.lineTo(x, SH - 64); sg.stroke(); } for (let y = 60; y < SH - 64; y += 12) { sg.beginPath(); sg.moveTo(0, y); sg.lineTo(SW, y); sg.stroke(); }
  // header
  sg.fillStyle = '#7df9ff'; sg.font = '800 10px Trebuchet MS, sans-serif'; sg.fillText('BODY SCAN', 14, 18);
  sg.fillStyle = '#fff'; sg.font = '800 18px Trebuchet MS, sans-serif'; sg.fillText(d.name, 14, 39);
  let st, sc; if (!d.alive) { st = 'DEAD'; sc = '#f87171'; } else if (d.koT > 0) { st = 'OUT COLD'; sc = '#93c5fd'; } else if (d.frozen > 0) { st = 'FROZEN'; sc = '#a8e6ff'; } else { st = 'ALIVE'; sc = '#4ade80'; }
  sg.font = '900 11px Trebuchet MS, sans-serif'; const sw = sg.measureText(st).width + 14; sg.fillStyle = sc + '33'; rr(SW - sw - 12, 26, sw, 18, 9); sg.fill(); sg.fillStyle = sc; sg.fillText(st, SW - sw - 5, 39);
  const hp = Math.max(0, d.hp); sg.fillStyle = 'rgba(255,255,255,.12)'; rr(14, 47, SW - 28, 7, 4); sg.fill();
  sg.fillStyle = hp > 60 ? '#4ade80' : hp > 30 ? '#facc15' : '#f87171'; if (hp > 0) { rr(14, 47, (SW - 28) * hp / 100, 7, 4); sg.fill(); }
  // body
  sg.save(); sg.translate(BX, BY); sg.scale(BS, BS); sg.translate(-BX, -BY);
  for (const q of d.parts) {
    const s = SHAPE[q.name]; if (!s) continue; const x = BX + s.x, y = BY + s.y;
    if (partMissing(d, q)) { sg.setLineDash([4, 3]); sg.strokeStyle = 'rgba(255,120,120,.75)'; sg.lineWidth = 1.5; rr(x, y, s.w, s.h, 5); sg.stroke(); sg.setLineDash([]); sg.fillStyle = 'rgba(255,120,120,.8)'; sg.font = '800 7px sans-serif'; sg.fillText('GONE', x + s.w / 2 - 10, y + s.h / 2 + 3); continue; }
    const recent = d.lastHitPart === q.name && t - d.lastHitT < 0.6;
    const g = sg.createLinearGradient(x, y, x + s.w, y + s.h); const c = HURT_HEX(q.hurt, d.frozen > 0); g.addColorStop(0, c); g.addColorStop(1, shade(c, -0.18));
    sg.fillStyle = g; rr(x, y, s.w, s.h, q.name === 'head' ? 10 : 6); sg.fill();
    sg.strokeStyle = recent ? `rgba(255,255,255,${0.6 + 0.4 * Math.sin(t * 30)})` : 'rgba(0,0,0,.35)'; sg.lineWidth = recent ? 2.5 : 1; sg.stroke();
    if (q.name === 'torso') { sg.strokeStyle = 'rgba(0,0,0,.12)'; sg.lineWidth = 1; sg.beginPath(); sg.moveTo(x + s.w / 2, y + 8); sg.lineTo(x + s.w / 2, y + s.h - 30); sg.moveTo(x + 10, y + 34); sg.quadraticCurveTo(x + s.w / 2, y + 44, x + s.w - 10, y + 34); sg.stroke(); }
    if (q.name === 'head') { // tiny face that matches his state
      const fx = x + s.w / 2, fy = y + s.h / 2; sg.fillStyle = '#1b1b22'; sg.strokeStyle = '#1b1b22'; sg.lineWidth = 2;
      if (!d.alive || d.koT > 0) for (const sx of [-12, 12]) { sg.beginPath(); sg.moveTo(fx + sx - 4, fy - 9); sg.lineTo(fx + sx + 4, fy - 1); sg.moveTo(fx + sx + 4, fy - 9); sg.lineTo(fx + sx - 4, fy - 1); sg.stroke(); }
      else { for (const sx of [-12, 12]) { sg.beginPath(); sg.ellipse(fx + sx, fy - 5, 4, 2.2, 0, 0, 7); sg.fill(); } sg.lineWidth = 3; sg.beginPath(); sg.moveTo(fx - 18, fy - 12); sg.lineTo(fx - 6, fy - 9); sg.moveTo(fx + 18, fy - 12); sg.lineTo(fx + 6, fy - 9); sg.stroke(); }
      sg.lineWidth = 2; sg.beginPath(); if (d.faceKind === 'hurt' || d.faceKind === 'scared') sg.ellipse(fx, fy + 14, 6, 5, 0, 0, 7); else { sg.moveTo(fx - 9, fy + 14); sg.quadraticCurveTo(fx + 2, fy + 17, fx + 10, fy + 11); } sg.stroke();
    }
    if (q.broken || q.splinted) drawBone(x, y, s.w, s.h, q.broken, t);
    if (q.splinted && !q.broken) { sg.fillStyle = '#b07a43'; sg.fillRect(x - 3, y + 3, 3, s.h - 6); sg.fillRect(x + s.w, y + 3, 3, s.h - 6); sg.fillStyle = '#2f6fd8'; for (const fy of [0.25, 0.75]) sg.fillRect(x - 3, y + s.h * fy - 2, s.w + 6, 4); }
    if (q.bandaged) { sg.fillStyle = 'rgba(250,248,240,.95)'; const by = q.name === 'head' ? y + 6 : q.name === 'torso' ? y + s.h * 0.45 : y + s.h * 0.35; const bh = q.name === 'torso' ? 24 : q.name === 'head' ? 10 : s.h * 0.3; sg.fillRect(x - 1, by, s.w + 2, bh); sg.strokeStyle = 'rgba(160,150,130,.6)'; sg.lineWidth = 1; for (let k = by + 3; k < by + bh; k += 4) { sg.beginPath(); sg.moveTo(x - 1, k); sg.lineTo(x + s.w + 1, k + 1.5); sg.stroke(); } }
    for (let k = 0; k < Math.min(q.shots || 0, 8); k++) { const hx = x + 4 + seeded(k, q.a * 7 + q.b) * (s.w - 8), hy = y + 6 + seeded(k + 3, q.b * 5 + q.a) * (s.h - 12); sg.fillStyle = 'rgba(157,47,240,.55)'; sg.beginPath(); sg.arc(hx, hy, 4, 0, 7); sg.fill(); sg.fillStyle = '#1e0533'; sg.beginPath(); sg.arc(hx, hy, 2, 0, 7); sg.fill(); }
  }
  // feet + hands nubs
  for (const [nm, i] of [['farmL', LH], ['farmR', RH], ['shinL', LF], ['shinR', RF]]) { const q = d.parts.find(p => p.name === nm), s = SHAPE[nm]; if (!q || partMissing(d, q) || d.p[i].det) continue; sg.fillStyle = HURT_HEX(q.hurt * 0.6, d.frozen > 0); rr(BX + s.x + (nm.startsWith('shin') ? -2 : 1), BY + s.y + s.h, s.w + (nm.startsWith('shin') ? 4 : -2), 9, 3); sg.fill(); }
  sg.restore();
  // scanner sweep
  const sy = 60 + ((t * 70) % (SH - 130)); const sw2 = sg.createLinearGradient(0, sy - 18, 0, sy + 2); sw2.addColorStop(0, 'rgba(125,249,255,0)'); sw2.addColorStop(1, 'rgba(125,249,255,.22)'); sg.fillStyle = sw2; sg.fillRect(0, sy - 18, SW, 20);
  // summary line
  const nb = d.parts.filter(q => q.broken).length, ns = d.parts.reduce((a, q) => a + (q.shots || 0), 0), nm = d.parts.filter(q => (q.name === 'uarmL' || q.name === 'uarmR' || q.name === 'thighL' || q.name === 'thighR' || q.name === 'head') && partMissing(d, q)).length;
  const bits = []; if (nb) bits.push(`🦴 ${nb} broken`); if (ns) bits.push(`🔫 ${ns} shot${ns > 1 ? 's' : ''}`); if (nm) bits.push(`✂ ${nm} missing`); if (!bits.length) bits.push(d.parts.some(q => q.hurt > 0.3) ? '🟣 just bruised' : '✨ no injuries');
  sg.fillStyle = '#e9d5ff'; let fs = 11; const line = bits.join('  ·  '); do { sg.font = `700 ${fs}px Trebuchet MS, sans-serif`; fs -= 0.5; } while (sg.measureText(line).width > SW - 28 && fs > 7); sg.fillText(line, 14, SH - 50);
  // heartbeat monitor
  const bpm = !d.alive ? 0 : d.koT > 0 ? 45 : 70 + (100 - d.hp) * 0.9 + (d.angry > 0 ? 25 : 0) + (d.fear > 0 ? 40 : 0);
  const speed = 60; ecgPhase += dt * bpm / 60;
  for (let n = 0; n < Math.max(1, Math.round(dt * speed)); n++) {
    const ph = ecgPhase % 1; let v = 0;
    if (bpm > 0) { if (ph < 0.05) v = Math.sin(ph / 0.05 * Math.PI) * 0.12; else if (ph > 0.1 && ph < 0.13) v = -0.15; else if (ph >= 0.13 && ph < 0.17) v = 1; else if (ph >= 0.17 && ph < 0.21) v = -0.35; else if (ph > 0.32 && ph < 0.45) v = Math.sin((ph - 0.32) / 0.13 * Math.PI) * 0.22; }
    ecg[ecgX] = v + (Math.random() - 0.5) * 0.03; ecgX = (ecgX + 1) % ecg.length;
  }
  const ey = SH - 22, col = !d.alive ? '#f87171' : '#4ade80';
  sg.strokeStyle = 'rgba(255,255,255,.08)'; sg.beginPath(); sg.moveTo(12, ey); sg.lineTo(SW - 12, ey); sg.stroke();
  sg.shadowColor = col; sg.shadowBlur = 6; sg.strokeStyle = col; sg.lineWidth = 2; sg.beginPath();
  for (let k = 0; k < ecg.length; k++) { const idx = (ecgX + k) % ecg.length, px = 12 + k, py = ey - ecg[idx] * 18; if (k === 0) sg.moveTo(px, py); else if (k === ecg.length - 1 || (idx + 1) % ecg.length !== ecgX) sg.lineTo(px, py); }
  sg.stroke(); sg.shadowBlur = 0;
  sg.fillStyle = col; sg.font = '900 12px Trebuchet MS, sans-serif'; const bt = bpm ? `♥ ${Math.round(bpm)} BPM` : 'FLATLINE'; sg.fillText(bt, SW - sg.measureText(bt).width - 14, SH - 36);
  sg.restore();
  sg.strokeStyle = 'rgba(125,249,255,.35)'; sg.lineWidth = 1.5; rr(0.75, 0.75, SW - 1.5, SH - 1.5, 16); sg.stroke();
}
function shade(hex, k) { const c = new T.Color(hex); c.lerp(new T.Color(k < 0 ? 0x000000 : 0xffffff), Math.abs(k)); return '#' + c.getHexString(); }
function updateScan(dt) {
  if (scanD && scanD.removed) scanD = null;
  scanShowT -= dt;
  const show = !!scanD && scanShowT > 0 && started;
  scanWrap.classList.toggle('show', show);
  if (!show) return;
  scanTick -= dt; if (scanTick > 0) return; scanTick = 1 / 30; drawScan(1 / 30);
}
function updateBubbles(dt) {
  const v = new T.Vector3();
  for (let i = bubbles.length - 1; i >= 0; i--) {
    const b = bubbles[i]; b.t += dt;
    if (b.t > b.life || b.d.removed) { b.el.remove(); bubbles.splice(i, 1); if (b.d.bubble === b) b.d.bubble = null; continue; }
    const h = b.d.p[H]; v.set(h.x, h.y + 0.42, h.z);
    const dist = v.distanceTo(camera.position); v.project(camera);
    if (v.z > 1 || dist > 40) { b.el.style.display = 'none'; continue; }
    b.el.style.display = '';
    const sc = clamp(9 / (dist + 3), 0.55, 1.15) * (b.t < 0.12 ? 0.6 + b.t / 0.3 : 1);
    b.el.style.left = (v.x * 0.5 + 0.5) * innerWidth + 'px'; b.el.style.top = (-v.y * 0.5 + 0.5) * innerHeight + 'px';
    b.el.style.transform = `translate(-50%, -100%) scale(${sc})`; b.el.style.opacity = b.t > b.life - 0.3 ? (b.life - b.t) / 0.3 : 1;
  }
}
function updatePops(dt) {
  const v = new T.Vector3();
  for (let i = pops.length - 1; i >= 0; i--) {
    const p = pops[i]; p.t += dt; p.pos.y += dt * 0.8;
    if (p.t > 1.1) { p.el.remove(); pops.splice(i, 1); continue; }
    v.copy(p.pos).project(camera);
    if (v.z > 1) { p.el.style.display = 'none'; continue; }
    p.el.style.display = '';
    const s = p.t < 0.12 ? p.t / 0.12 * 1.3 : 1.3 - Math.min(0.3, (p.t - 0.12) * 2);
    p.el.style.left = (v.x * 0.5 + 0.5) * innerWidth + 'px'; p.el.style.top = (-v.y * 0.5 + 0.5) * innerHeight + 'px';
    p.el.style.transform = `translate(-50%,-50%) rotate(${p.rot}deg) scale(${s})`; p.el.style.opacity = p.t > 0.8 ? (1.1 - p.t) / 0.3 : 1;
  }
}

// ---------------------------------------------------------------- animals (just visiting — they don't get hurt)
const animals = [];
function animal(kind, x, z) {
  const g = new T.Group(); g.position.set(x, 0, z); scene.add(g);
  const legs = [];
  const b = (m, px, py, pz, sx, sy, sz, parent = g) => { const o = new T.Mesh(geo.box, m); o.position.set(px, py, pz); o.scale.set(sx, sy, sz); o.castShadow = true; parent.add(o); return o; };
  const leg = (m, px, pz, h, w) => { const p = new T.Group(); p.position.set(px, h, pz); g.add(p); b(m, 0, -h / 2, 0, w, h, w, p); legs.push(p); };
  let speed = 1.2, run = 5;
  if (kind === 'dog') {
    const c = M([0xc68642, 0x3b2a1a, 0xf1e3c8][(Math.random() * 3) | 0]);
    b(c, 0, 0.5, 0, 0.32, 0.3, 0.75); b(c, 0, 0.72, 0.45, 0.28, 0.27, 0.3); b(c, 0, 0.66, 0.65, 0.14, 0.12, 0.16); b(mats.dark, 0, 0.69, 0.73, 0.06, 0.05, 0.04);
    b(c, 0.1, 0.9, 0.42, 0.06, 0.12, 0.08); b(c, -0.1, 0.9, 0.42, 0.06, 0.12, 0.08); const tail = b(c, 0, 0.68, -0.42, 0.05, 0.05, 0.25); tail.rotation.x = 0.6;
    for (const [px, pz] of [[0.1, 0.27], [-0.1, 0.27], [0.1, -0.27], [-0.1, -0.27]]) leg(c, px, pz, 0.38, 0.08);
    speed = 1.8; run = 7;
  } else if (kind === 'deer') {
    const c = M(0x9c6b3c);
    b(c, 0, 1.0, 0, 0.36, 0.4, 1.0); b(c, 0, 1.4, 0.55, 0.16, 0.45, 0.18).rotation.x = -0.4; b(c, 0, 1.68, 0.68, 0.2, 0.2, 0.32); b(M(0xffffff), 0, 1.05, -0.5, 0.12, 0.14, 0.06);
    for (const s of [-1, 1]) { b(mats.trunk, s * 0.12, 1.95, 0.62, 0.04, 0.3, 0.04).rotation.z = s * 0.4; b(mats.trunk, s * 0.2, 2.05, 0.6, 0.18, 0.04, 0.04); }
    for (const [px, pz] of [[0.12, 0.38], [-0.12, 0.38], [0.12, -0.38], [-0.12, -0.38]]) leg(c, px, pz, 0.82, 0.08);
    speed = 1.1; run = 9;
  } else if (kind === 'bunny') {
    const c = M(0xb9b2a8);
    b(c, 0, 0.2, 0, 0.24, 0.22, 0.34); b(c, 0, 0.32, 0.18, 0.18, 0.18, 0.18); b(c, 0.05, 0.5, 0.17, 0.05, 0.2, 0.04); b(c, -0.05, 0.5, 0.17, 0.05, 0.2, 0.04); b(mats.white, 0, 0.24, -0.2, 0.09, 0.09, 0.08);
    speed = 0.9; run = 6;
  } else if (kind === 'duck') {
    b(M(0xffffff), 0, 0.15, 0, 0.22, 0.18, 0.36); b(M(0x1f7a3a), 0, 0.32, 0.16, 0.14, 0.15, 0.15); b(M(0xff9f1c), 0, 0.3, 0.27, 0.08, 0.04, 0.1);
    speed = 0.6; run = 2.5;
  }
  animals.push({ kind, g, legs, speed, run, head: rand(0, 6.28), target: null, flee: 0, fx: 0, fz: 0, ph: rand(0, 6), hop: 0 });
}
function animalOk(a, x, z) {
  if (blockedHaz(x, z)) return false;
  if (a.kind === 'duck') return Math.hypot(x + 45, z - 48) < 9.5;
  if (Math.abs(x) > 71 || Math.abs(z) > 71) return false;
  if (pitAt(x, z, 3) || inRing(x, z, -2) || Math.hypot(x, z) < 4.5) return false;
  if (Math.hypot(x + 45, z - 48) < 12) return false;
  if (x > 25 && x < 35 && z > -63 && z < 18) return false;
  if ((x > 45 && x < 73 && z > -14 && z < 16) || (Math.abs(x) < 8 && z > 17 && z < 38) || Math.hypot(x, z) < 13) return false;
  for (const c of cyls) if (Math.hypot(x - c.x, z - c.z) < c.r + 0.5) return false;
  return true;
}
function scareAnimals(pos, r) { for (const a of animals) { const dx = a.g.position.x - pos.x, dz = a.g.position.z - pos.z, d = Math.hypot(dx, dz); if (d < r) { a.flee = rand(2.5, 4); a.fx = dx / (d || 1); a.fz = dz / (d || 1); } } }
function updateAnimals(dt) {
  for (const a of animals) {
    const p = a.g.position; let sp = 0, dir = a.head;
    if (a.flee > 0) { a.flee -= dt; dir = Math.atan2(a.fx, a.fz) + Math.sin(now * 3 + a.ph) * 0.4; sp = a.run; }
    else {
      if (!a.target || Math.random() < dt * 0.05) { for (let i = 0; i < 6; i++) { const tx = p.x + rand(-12, 12), tz = p.z + rand(-12, 12); if (animalOk(a, tx, tz)) { a.target = { x: tx, z: tz, wait: rand(0, 4) }; break; } } }
      if (a.target) { const dx = a.target.x - p.x, dz = a.target.z - p.z; if (Math.hypot(dx, dz) < 0.4) { a.target.wait -= dt; if (a.target.wait < 0) a.target = null; } else { dir = Math.atan2(dx, dz); sp = a.speed; } }
      // dogs come sniff the player
      if (a.kind === 'dog' && Math.random() < dt * 0.02 && Math.hypot(player.pos.x - p.x, player.pos.z - p.z) < 25) a.target = { x: player.pos.x + rand(-2, 2), z: player.pos.z + rand(-2, 2), wait: 2 };
    }
    let d = dir - a.head; while (d > Math.PI) d -= 6.283; while (d < -Math.PI) d += 6.283; a.head += clamp(d, -dt * 4, dt * 4);
    if (sp > 0) {
      const nx = p.x + Math.sin(a.head) * sp * dt, nz = p.z + Math.cos(a.head) * sp * dt;
      if (animalOk(a, nx, nz)) { p.x = nx; p.z = nz; } else { a.target = null; a.head += 1.5; a.fx = -a.fx; a.fz = -a.fz; }
      a.ph += dt * sp * 4;
    }
    a.g.rotation.y = a.head;
    a.legs.forEach((l, i) => { l.rotation.x = sp > 0 ? Math.sin(a.ph + (i % 2 ? Math.PI : 0) + (i > 1 ? Math.PI / 2 : 0)) * 0.6 : 0; });
    if (a.kind === 'bunny') a.g.position.y = sp > 0 ? Math.abs(Math.sin(a.ph * 1.2)) * 0.3 : 0;
    else if (a.kind === 'duck') a.g.position.y = 0.02 + Math.sin(now * 2 + a.ph) * 0.02;
  }
}

// ---------------------------------------------------------------- player
const player = { pos: new T.Vector3(0, 3, 33), vel: new T.Vector3(), yaw: 0, pitch: 0, ground: true, on: null, bob: 0, punchFlip: false, hitT: 0 };
const keys = {}; let mouseL = false, mouseR = false, locked = false, started = false;
let shakeAmt = 0; function shake(a) { shakeAmt = Math.min(1.2, shakeAmt + a); }
function playerHit(nx, nz) { player.vel.x += nx * 7; player.vel.z += nz * 7; player.vel.y += 2.5; shake(0.45); sfx.punch(); player.hitT = 0.35; document.getElementById('vignette').style.opacity = 1; setTimeout(() => document.getElementById('vignette').style.opacity = 0, 250); }
function updatePlayer(dt) {
  const P = player, fwd = new T.Vector3(-Math.sin(P.yaw), 0, -Math.cos(P.yaw)), right = new T.Vector3(-fwd.z, 0, fwd.x);
  const wish = new T.Vector3();
  if (keys.KeyW || keys.ArrowUp) wish.add(fwd); if (keys.KeyS || keys.ArrowDown) wish.sub(fwd);
  if (keys.KeyD || keys.ArrowRight) wish.add(right); if (keys.KeyA || keys.ArrowLeft) wish.sub(right);
  if (wish.lengthSq()) wish.normalize();
  const sliding = P.ground && P.on && P.on.slide;
  const speed = (keys.ShiftLeft || keys.ShiftRight) ? 10 : 6;
  if (sliding) {
    const r = P.on; const g = 9.8 * Math.sin(Math.atan(-r.s)); P.vel.x += r.dx * g * dt * 1.1; P.vel.z += r.dz * g * dt * 1.1;
    P.vel.addScaledVector(wish, dt * 4);
  } else if (P.ground) {
    const k = Math.min(1, dt * 12); P.vel.x = lerp(P.vel.x, wish.x * speed, k); P.vel.z = lerp(P.vel.z, wish.z * speed, k);
  } else { P.vel.x += wish.x * dt * 6; P.vel.z += wish.z * dt * 6; const hs = Math.hypot(P.vel.x, P.vel.z); const mx = Math.max(speed, 30); if (hs > mx) { P.vel.x *= mx / hs; P.vel.z *= mx / hs; } }
  if (keys.Space && P.ground) { P.vel.y = 6.5; P.ground = false; P.on = null; }
  P.vel.y -= 20 * dt;
  P.pos.addScaledVector(P.vel, dt);
  // walls
  const rad = 0.35;
  for (const c of cyls) {
    if (P.pos.y > c.h || P.pos.y + 1.7 < c.y0) continue;
    const dx = P.pos.x - c.x, dz = P.pos.z - c.z, d = Math.hypot(dx, dz), rr = c.r + rad;
    if (d < rr) { const n = (rr - d) / (d || 1); P.pos.x += dx * n; P.pos.z += dz * n; }
  }
  for (const b of boxes) {
    if (b.y1 <= P.pos.y + 0.45 || b.y0 >= P.pos.y + 1.75) continue;
    if (P.pos.x < b.x0 - rad || P.pos.x > b.x1 + rad || P.pos.z < b.z0 - rad || P.pos.z > b.z1 + rad) continue;
    const d = [P.pos.x - (b.x0 - rad), (b.x1 + rad) - P.pos.x, P.pos.z - (b.z0 - rad), (b.z1 + rad) - P.pos.z]; let k = 0; for (let i = 1; i < 4; i++) if (d[i] < d[k]) k = i;
    if (k === 0) P.pos.x = b.x0 - rad; else if (k === 1) P.pos.x = b.x1 + rad; else if (k === 2) P.pos.z = b.z0 - rad; else P.pos.z = b.z1 + rad;
  }
  for (const r of ramps) if (r.rails) { const q = rampAt(r, P.pos.x, P.pos.z); if (q.u > 0 && q.u < r.len && Math.abs(q.v) < r.w / 2 + 0.4 && P.pos.y > q.h - 0.5 && P.pos.y < q.h + 1) { const lim = r.w / 2 - 0.3; if (Math.abs(q.v) > lim) { const sgn = Math.sign(q.v), c = (Math.abs(q.v) - lim) * sgn; P.pos.x -= -r.dz * c; P.pos.z -= r.dx * c; } } }
  P.pos.x = clamp(P.pos.x, -73.5, 73.5); P.pos.z = clamp(P.pos.z, -73.5, 73.5);
  // floor
  const wasGround = P.ground;
  const sup = supportAt(P.pos.x, P.pos.z, P.pos.y + 0.55, 0.1);
  if (P.pos.y <= sup.h || (wasGround && P.vel.y <= 0.1 && P.pos.y - sup.h < 0.45)) {
    if (!wasGround && P.vel.y < -12) shake(0.25);
    P.pos.y = sup.h; P.vel.y = Math.max(0, P.vel.y); if (sup.what && sup.what.slide) P.vel.y = 0; P.ground = true; P.on = sup.what;
  } else { P.ground = false; P.on = null; }
  // fell into a grinder? the machine spits you out
  if (P.pos.y < -0.6 && pitAt(P.pos.x, P.pos.z)) { const g = pitAt(P.pos.x, P.pos.z); const dx = P.pos.x - g.cx, dz = P.pos.z - g.cz, d = Math.hypot(dx, dz) || 1; P.vel.set(dx / d * 9, 13, dz / d * 9); shake(0.8); sfx.clank(); toast('NOPE!', 'the grinder is for dummies'); }
  // push dummies out of the way when walking into them
  for (const d of dummies) { if (d.removed) continue; for (const p of d.p) { if (p.y < P.pos.y - 0.2 || p.y > P.pos.y + 1.9) continue; const dx = p.x - P.pos.x, dz = p.z - P.pos.z, dd = Math.hypot(dx, dz), rr = rad + p.r; if (dd < rr && dd > 1e-4) { const k = (rr - dd) / dd; p.x += dx * k * 0.6; p.z += dz * k * 0.6; } } }
  const hs = Math.hypot(P.vel.x, P.vel.z);
  if (P.ground && hs > 0.5 && !sliding) { const b0 = Math.floor(P.bob / Math.PI); P.bob += dt * hs * 1.6; if (Math.floor(P.bob / Math.PI) !== b0) { const q = Math.hypot(P.pos.x, P.pos.z); sfx.step(P.pos.y > 0.3 || (q > 40 && q < 43.5) || Math.abs(P.pos.x) < 1.8 || Math.abs(P.pos.z) < 1.8); } }
}

// ---------------------------------------------------------------- weapons
const WEAPONS = [
  { id: 'fists', name: 'Fists', icon: '👊', unlock: 0, type: 'melee', dmg: 11, imp: 6, range: 2.4, rate: 0.28, kind: 'blunt', word: ['POW', 'BAM', 'WHAP'] },
  { id: 'pistol', name: 'Pistol', icon: '🔫', unlock: 0, type: 'gun', dmg: 34, imp: 7, rate: 0.22, spread: 0.004, pellets: 1, snd: 'pistol' },
  { id: 'rope', name: 'Grab Rope', icon: '🪢', unlock: 0, type: 'rope' },
  { id: 'bat', name: 'Baseball Bat', icon: '🏏', unlock: 5, type: 'melee', dmg: 28, imp: 15, range: 2.9, rate: 0.55, kind: 'blunt', up: 0.35, word: ['BONK', 'HOME RUN', 'CRACK'] },
  { id: 'shotgun', name: 'Shotgun', icon: '💥', unlock: 10, type: 'gun', dmg: 13, imp: 4.5, rate: 0.85, spread: 0.065, pellets: 10, snd: 'shotgun' },
  { id: 'grenade', name: 'Grenade', icon: '💣', unlock: 18, type: 'throw', rate: 0.8, proj: 'grenade' },
  { id: 'katana', name: 'Katana', icon: '🗡️', unlock: 26, type: 'melee', dmg: 40, imp: 8, range: 3.0, rate: 0.38, kind: 'blade', word: ['SLICE', 'SHING'] },
  { id: 'rifle', name: 'Assault Rifle', icon: '🔫', unlock: 35, type: 'gun', dmg: 20, imp: 5, rate: 0.085, spread: 0.018, pellets: 1, auto: true, snd: 'rifle' },
  { id: 'hammer', name: 'Sledgehammer', icon: '🔨', unlock: 45, type: 'melee', dmg: 65, imp: 26, range: 3.1, rate: 0.95, kind: 'blunt', up: 0.5, word: ['SMASH', 'CRUNCH', 'KABONK'] },
  { id: 'rpg', name: 'Rocket Launcher', icon: '🚀', unlock: 58, type: 'throw', rate: 1.1, proj: 'rocket' },
  { id: 'freeze', name: 'Freeze Ray', icon: '❄️', unlock: 72, type: 'beam', effect: 'freeze' },
  { id: 'zapper', name: 'Zapper', icon: '⚡', unlock: 88, type: 'beam', effect: 'zap' },
  { id: 'sniper', name: 'Sniper', icon: '🎯', unlock: 105, type: 'gun', dmg: 180, imp: 38, rate: 1.2, spread: 0, pellets: 1, snd: 'sniper', zoom: true },
  { id: 'hole', name: 'Black Hole', icon: '🌀', unlock: 125, type: 'throw', rate: 1.5, proj: 'hole' },
  { id: 'minigun', name: 'Minigun', icon: '🌪️', unlock: 150, type: 'gun', dmg: 13, imp: 5, rate: 0.035, spread: 0.035, pellets: 1, auto: true, snd: 'rifle', spin: true },
  { id: 'bowling', name: 'Bowling Cannon', icon: '🎳', unlock: 180, type: 'throw', rate: 0.6, proj: 'ball' },
  { id: 'slap', name: 'Mega Slap', icon: '✋', unlock: 220, type: 'melee', dmg: 45, imp: 55, range: 3.2, rate: 0.9, kind: 'blunt', up: 0.9, word: ['SLAP!!', 'YEET', 'BYE'] },
  // ---- medic bag (G)
  { id: 'bandage', name: 'Bandage', icon: '🩹', unlock: 0, med: true, type: 'med', rate: 0.6, tip: 'wraps the part you aim at: stops bleeding, +15 HP' },
  { id: 'dart', name: 'Healing Dart', icon: '💉', unlock: 0, med: true, type: 'med', rate: 0.35, tip: 'shoot it: +45 HP over 3 seconds, wakes them up' },
  { id: 'splint', name: 'Splint', icon: '🦴', unlock: 0, med: true, type: 'med', rate: 0.7, tip: 'sets a broken bone' },
  { id: 'medkit', name: 'Medkit', icon: '🧰', unlock: 0, med: true, type: 'med', rate: 1.2, tip: 'fixes EVERYTHING: HP, bones, wounds' },
  { id: 'defib', name: 'Defibrillator', icon: '💓', unlock: 0, med: true, type: 'med', rate: 1.4, tip: 'brings the dead back to life, wakes the knocked out' },
  { id: 'healbeam', name: 'Heal Beam', icon: '✨', unlock: 0, med: true, type: 'beam', effect: 'heal', tip: 'hold to heal from far away' },
  { id: 'healnade', name: 'Healing Grenade', icon: '💚', unlock: 0, med: true, type: 'throw', rate: 0.9, proj: 'healnade', tip: 'heals everyone in the blast' },
  { id: 'rain', name: 'Healing Rain', icon: '🌧️', unlock: 0, med: true, type: 'throw', rate: 1.5, proj: 'rain', tip: 'a healing cloud for 10 seconds' },
  { id: 'surgery', name: 'Surgery Kit', icon: '🧵', unlock: 0, med: true, type: 'med', rate: 1.2, tip: 'sews missing arms, legs and heads back on' },
  { id: 'icepack', name: 'Ice Pack', icon: '🧊', unlock: 0, med: true, type: 'med', rate: 0.5, tip: 'takes the swelling (purple) down, calms them' },
];
const KILL_KEY = 'ragdoll-park:kills';
let kills = Number(localStorage.getItem(KILL_KEY) || 0) || 0, roundKills = 0;
let cur = 0, cool = 0, swingT = 0, kick = 0, spin = 0, equipT = 1, swayX = 0, swayY = 0, vswX = 0, vswY = 0;
const unlocked = w => kills >= w.unlock;
function addKill() {
  kills++; roundKills++; try { localStorage.setItem(KILL_KEY, kills); } catch (e) {}
  for (const w of WEAPONS) if (w.unlock === kills) { const i = WEAPONS.filter(x => !x.med).indexOf(w); toast(`${w.icon} ${w.name.toUpperCase()} UNLOCKED`, i < 10 ? `press ${(i + 1) % 10}` : 'scroll to it'); sfx.unlock(); }
  hud();
}

// view models — detailed weapons. Matcap materials: the shine/reflection is painted into the material, so they
// look metallic on every computer (no environment-map render targets needed).
function matcapTex(top, mid, bot, spec, band) {
  return tex(256, 256, (g) => {
    g.save(); g.beginPath(); g.arc(128, 128, 128, 0, 7); g.clip();
    const gr = g.createLinearGradient(0, 0, 0, 256); gr.addColorStop(0, top); gr.addColorStop(0.5, mid); gr.addColorStop(1, bot); g.fillStyle = gr; g.fillRect(0, 0, 256, 256);
    if (band) { const b = g.createLinearGradient(0, 120, 0, 160); b.addColorStop(0, 'rgba(255,255,255,0)'); b.addColorStop(0.5, band); b.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = b; g.fillRect(0, 120, 256, 40); }
    const rim = g.createRadialGradient(128, 128, 90, 128, 128, 128); rim.addColorStop(0, 'rgba(0,0,0,0)'); rim.addColorStop(1, 'rgba(0,0,0,.45)'); g.fillStyle = rim; g.fillRect(0, 0, 256, 256);
    if (spec) { const s = g.createRadialGradient(92, 78, 2, 92, 78, spec); s.addColorStop(0, 'rgba(255,255,255,.95)'); s.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = s; g.fillRect(0, 0, 256, 256); }
    g.restore();
  });
}
const MC = {
  chrome: matcapTex('#cfe4ff', '#ffffff', '#2f3530', 40, 'rgba(255,255,255,.9)'),
  metal: matcapTex('#a9b2c2', '#555b66', '#121317', 34, 'rgba(200,210,230,.5)'),
  gloss: matcapTex('#ffffff', '#d4d4da', '#5f5f69', 26, 'rgba(255,255,255,.35)'),
  matte: matcapTex('#f7f7f7', '#c6c6c6', '#6f6f6f', 0, null),
};
function PMV(o) { // pick a matcap from physical-style parameters
  const met = o.metalness || 0, r = o.roughness != null ? o.roughness : 0.5;
  const cap = met >= 0.9 && r < 0.2 ? MC.chrome : met >= 0.5 ? MC.metal : (o.clearcoat || r < 0.4) ? MC.gloss : MC.matte;
  const col = new T.Color(o.color != null ? o.color : 0xffffff), hsl = {}; col.getHSL(hsl);
  if (!o.map) col.setHSL(hsl.h, hsl.s, Math.max(hsl.l, cap === MC.chrome ? 0.72 : cap === MC.metal ? 0.42 : 0.3)); // the matcap supplies the darkness
  return new T.MeshMatcapMaterial({ matcap: cap, color: col, map: o.map || null, transparent: !!o.transparent, opacity: o.opacity != null ? o.opacity : 1, flatShading: !!o.flatShading, side: o.side || T.FrontSide });
}
const MV = (c, o = {}) => PMV(Object.assign({ color: c, roughness: 0.9 }, o));
const healTex = tex(64, 64, g => { g.fillStyle = '#6bff8a'; g.fillRect(24, 8, 16, 48); g.fillRect(8, 24, 48, 16); g.strokeStyle = '#1f8a3a'; g.lineWidth = 3; g.strokeRect(24, 8, 16, 48); g.strokeRect(8, 24, 48, 16); });
const gauzeTex = tex(128, 128, g => { g.fillStyle = '#f7f5ef'; g.fillRect(0, 0, 128, 128); g.strokeStyle = 'rgba(180,170,150,.45)'; g.lineWidth = 1; for (let i = 0; i < 128; i += 6) { g.beginPath(); g.moveTo(0, i); g.lineTo(128, i + 3); g.stroke(); g.beginPath(); g.moveTo(i, 0); g.lineTo(i + 2, 128); g.stroke(); } for (let y = 0; y < 128; y += 32) { g.fillStyle = 'rgba(150,140,120,.25)'; g.fillRect(0, y, 128, 3); } });
const gauzeMat = M(0xffffff, { map: gauzeTex, roughness: 0.95 }), splintMat = M(0xffffff, { map: retex(TXR.wood, 0.3, 1), roughness: 0.8 }), strapMat = M(0x2f6fd8, { roughness: 0.6 });
const gripTex = tex(128, 128, (g, w, h) => { g.fillStyle = '#1c1d21'; g.fillRect(0, 0, w, h); for (let i = 0; i < 1400; i++) { g.fillStyle = pick(['#2b2d33', '#101114', '#25272c']); g.fillRect(Math.random() * w, Math.random() * h, 2, 2); } });
const wrapTex = tex(128, 256, (g, w, h) => { g.fillStyle = '#16161a'; g.fillRect(0, 0, w, h); g.fillStyle = '#e8e2d0'; for (let y = -64; y < h + 64; y += 32) { g.beginPath(); g.moveTo(0, y); g.lineTo(w / 2, y + 16); g.lineTo(w, y); g.lineTo(w, y + 6); g.lineTo(w / 2, y + 22); g.lineTo(0, y + 6); g.fill(); } }, 1, 3);
const VMM = {
  gun: PMV({ color: 0x2c2f36, metalness: 0.85, roughness: 0.3, clearcoat: 0.4, clearcoatRoughness: 0.35 }),
  dark: PMV({ color: 0x141518, metalness: 0.6, roughness: 0.45 }),
  poly: PMV({ color: 0x1d1f23, metalness: 0.05, roughness: 0.55, clearcoat: 0.2 }),
  grip: MV(0xffffff, { map: gripTex, roughness: 0.9 }),
  steel: PMV({ color: 0xdfe3ea, metalness: 1, roughness: 0.14 }),
  blade: PMV({ color: 0xf2f5fa, metalness: 1, roughness: 0.06, clearcoat: 1, clearcoatRoughness: 0.03 }),
  brass: PMV({ color: 0xd8aa45, metalness: 1, roughness: 0.25 }),
  copper: PMV({ color: 0xc8733a, metalness: 1, roughness: 0.28 }),
  wood: PMV({ color: 0xffffff, map: retex(TXR.wood, 1, 1), roughness: 0.4, clearcoat: 0.7, clearcoatRoughness: 0.2 }),
  woodL: PMV({ color: 0xf2d2a0, map: retex(TXR.wood, 1, 1), roughness: 0.45, clearcoat: 0.6 }),
  olive: PMV({ color: 0x4d5a2c, metalness: 0.3, roughness: 0.5, clearcoat: 0.2 }),
  red: PMV({ color: 0xd90429, metalness: 0.2, roughness: 0.35, clearcoat: 0.6 }),
  white: PMV({ color: 0xf4f4f6, roughness: 0.3, clearcoat: 0.8 }),
  chrome: PMV({ color: 0xe8ecf2, metalness: 1, roughness: 0.08, clearcoat: 1 }),
  glass: PMV({ color: 0x9fd8ff, metalness: 0, roughness: 0, transparent: true, opacity: 0.35, clearcoat: 1 }),
  wrap: MV(0xffffff, { map: wrapTex, roughness: 0.8 }),
  ball: PMV({ color: 0x6a1fb8, metalness: 0.1, roughness: 0.08, clearcoat: 1 }),
  skin: MV(0xe0a46e, { roughness: 0.75 }), sleeve: MV(0x3a86ff, { roughness: 0.9 }),
  gCyan: new T.MeshBasicMaterial({ color: 0x7df9ff }), gYellow: new T.MeshBasicMaterial({ color: 0xffe44d }), gRed: new T.MeshBasicMaterial({ color: 0xff2a2a }),
  gPurple: new T.MeshBasicMaterial({ color: 0xc77dff }), gGreen: new T.MeshBasicMaterial({ color: 0x6bff8a }), black: new T.MeshBasicMaterial({ color: 0x000000 }),
};
const vmCyl = new T.CylinderGeometry(1, 1, 1, 24), vmSph = new T.SphereGeometry(1, 24, 16);
function vmBuild(w) {
  const g = new T.Group();
  const B = (m, x, y, z, sx, sy, sz, p = g, rx = 0, ry = 0, rz = 0) => { const o = new T.Mesh(geo.box, m); o.position.set(x, y, z); o.scale.set(sx, sy, sz); o.rotation.set(rx, ry, rz); p.add(o); return o; };
  const C = (m, x, y, z, r, len, p = g, axis = 'z', r2) => { const o = new T.Mesh(r2 != null ? new T.CylinderGeometry(r2, r, 1, 24) : vmCyl, m); o.position.set(x, y, z); if (r2 != null) o.scale.set(1, len, 1); else o.scale.set(r, len, r); if (axis === 'z') o.rotation.x = -Math.PI / 2; else if (axis === 'x') o.rotation.z = Math.PI / 2; p.add(o); return o; };
  const S = (m, x, y, z, r, p = g) => { const o = new T.Mesh(vmSph, m); o.position.set(x, y, z); o.scale.setScalar(r); p.add(o); return o; };
  const TO = (m, x, y, z, R, t, p = g, axis = 'z', arc = Math.PI * 2) => { const o = new T.Mesh(new T.TorusGeometry(R, t, 8, 24, arc), m); o.position.set(x, y, z); if (axis === 'x') o.rotation.y = Math.PI / 2; else if (axis === 'y') o.rotation.x = Math.PI / 2; p.add(o); return o; };
  const arm = (x = 0, y = -0.09, z = 0.06, p = g) => { B(VMM.sleeve, x + 0.02, y - 0.14, z + 0.3, 0.12, 0.12, 0.42, p, 0.45); B(VMM.skin, x, y, z, 0.075, 0.095, 0.11, p); B(VMM.skin, x - 0.035, y + 0.035, z - 0.045, 0.028, 0.03, 0.07, p); };
  const trigger = (z = -0.045, y = -0.02) => { const tg = TO(VMM.poly, 0, y - 0.012, z, 0.026, 0.005, g, 'x', Math.PI); tg.rotation.z = Math.PI; B(VMM.steel, 0, y, z, 0.006, 0.026, 0.006, g, 0.25); };
  g.userData.muzzle = new T.Vector3(0, 0.03, -0.6); g.userData.eject = null;
  switch (w.id) {
    case 'fists': {
      for (const s of [-1, 1]) { const f = new T.Group(); g.add(f); B(VMM.sleeve, s * 0.02, -0.12, 0.26, 0.12, 0.12, 0.4, f, 0.5); B(VMM.skin, 0, 0, 0, 0.1, 0.1, 0.11, f); for (let k = 0; k < 4; k++) B(VMM.skin, -0.036 + k * 0.024, 0.035, -0.055, 0.022, 0.03, 0.03, f); B(VMM.skin, -s * 0.05, -0.01, -0.03, 0.03, 0.05, 0.06, f); B(PMV({ color: 0x222222, roughness: 0.6 }), 0, -0.01, 0.06, 0.104, 0.104, 0.03, f); g.userData[s < 0 ? 'L' : 'R'] = f; }
      break;
    }
    case 'pistol': {
      B(VMM.gun, 0, 0.045, -0.06, 0.048, 0.05, 0.26); for (let i = 0; i < 7; i++) B(VMM.dark, 0, 0.045, 0.02 + i * 0.008, 0.05, 0.046, 0.003);
      B(VMM.steel, 0.025, 0.055, -0.04, 0.002, 0.02, 0.05); B(VMM.poly, 0, 0.006, -0.07, 0.044, 0.032, 0.24); B(VMM.dark, 0, -0.008, -0.16, 0.04, 0.012, 0.06);
      C(VMM.steel, 0, 0.045, -0.192, 0.011, 0.012); C(VMM.black, 0, 0.045, -0.197, 0.007, 0.004);
      B(VMM.dark, 0, 0.074, -0.175, 0.008, 0.012, 0.012); S(VMM.gGreen, 0, 0.078, -0.172, 0.0025); B(VMM.dark, 0, 0.074, 0.055, 0.032, 0.012, 0.012); S(VMM.gGreen, -0.009, 0.078, 0.05, 0.002); S(VMM.gGreen, 0.009, 0.078, 0.05, 0.002);
      trigger(-0.045, -0.018); B(VMM.grip, 0, -0.07, 0.045, 0.044, 0.13, 0.058, g, 0.22); B(VMM.poly, 0, -0.14, 0.062, 0.048, 0.015, 0.064, g, 0.22);
      arm(0, -0.085, 0.07); g.position.set(0.21, -0.2, -0.5); g.userData.muzzle.set(0, 0.045, -0.2); g.userData.eject = new T.Vector3(0.03, 0.06, -0.04); break;
    }
    case 'rope': {
      B(VMM.olive, 0, 0.02, -0.05, 0.07, 0.08, 0.26); C(VMM.dark, 0, 0.03, -0.22, 0.03, 0.08); C(VMM.steel, 0, 0.03, -0.27, 0.022, 0.03);
      for (let i = 0; i < 3; i++) TO(PMV({ color: 0xc8a96a, roughness: 0.9 }), 0.055, 0.05, -0.02 - i * 0.02, 0.05, 0.012, g, 'x');
      B(VMM.dark, 0, 0.065, -0.21, 0.012, 0.04, 0.012); S(VMM.steel, 0, 0.09, -0.21, 0.012); trigger(-0.02, -0.03); B(VMM.grip, 0, -0.07, 0.05, 0.045, 0.12, 0.055, g, 0.25);
      arm(0, -0.085, 0.07); g.position.set(0.22, -0.21, -0.52); g.userData.muzzle.set(0, 0.03, -0.29); break;
    }
    case 'bat': {
      const p = new T.Group(); g.add(p);
      const pts = [[0.026, 0], [0.024, 0.012], [0.015, 0.03], [0.014, 0.22], [0.019, 0.4], [0.03, 0.56], [0.036, 0.7], [0.036, 0.78], [0.03, 0.8], [0, 0.805]].map(([r, y]) => new T.Vector2(r, y));
      const bat = new T.Mesh(new T.LatheGeometry(pts, 28), VMM.woodL); p.add(bat);
      C(VMM.wrap, 0, 0.11, 0, 0.0165, 0.17, p, 'y'); C(PMV({ color: 0x111111, roughness: 0.6 }), 0, 0.62, 0.0, 0.0365, 0.03, p, 'y');
      arm(0, 0.05, 0.03, p); p.rotation.set(-0.3, 0, -0.5); g.position.set(0.27, -0.33, -0.5); g.userData.swing = p; break;
    }
    case 'shotgun': {
      B(VMM.gun, 0, 0.02, 0, 0.055, 0.075, 0.22); B(VMM.steel, 0.0285, 0.035, -0.02, 0.002, 0.03, 0.08);
      C(VMM.gun, 0, 0.042, -0.4, 0.017, 0.6); C(VMM.black, 0, 0.042, -0.701, 0.011, 0.004); C(VMM.gun, 0, 0.002, -0.34, 0.016, 0.46); C(VMM.steel, 0, 0.002, -0.575, 0.017, 0.012);
      B(VMM.wood, 0, 0.0, -0.3, 0.064, 0.058, 0.2); for (let i = 0; i < 6; i++) B(VMM.dark, 0, 0.0, -0.235 - i * 0.026, 0.066, 0.06, 0.004);
      B(VMM.wood, 0, -0.03, 0.18, 0.05, 0.09, 0.18, g, -0.18); B(VMM.wood, 0, -0.07, 0.31, 0.05, 0.12, 0.12, g, -0.18); B(VMM.poly, 0, -0.085, 0.375, 0.052, 0.13, 0.02, g, -0.18);
      for (let i = 0; i < 4; i++) { C(VMM.red, 0.036, 0.03, -0.075 + i * 0.03, 0.009, 0.05, g, 'y'); C(VMM.brass, 0.036, 0.0, -0.075 + i * 0.03, 0.0095, 0.012, g, 'y'); }
      S(VMM.brass, 0, 0.062, -0.69, 0.005); trigger(0.02, -0.03); arm(0, -0.08, 0.1);
      B(VMM.skin, 0, -0.045, -0.3, 0.075, 0.05, 0.1); B(VMM.sleeve, -0.07, -0.13, -0.18, 0.11, 0.11, 0.32, g, 0.45, 0.5);
      g.position.set(0.22, -0.22, -0.5); g.userData.muzzle.set(0, 0.042, -0.71); g.userData.eject = new T.Vector3(0.03, 0.04, -0.02); g.userData.pump = g.children.filter(o => Math.abs(o.position.z + 0.3) < 0.12 && o.position.y > -0.01 && o.position.y < 0.01); break;
    }
    case 'grenade': {
      const gr = new T.Mesh(new T.IcosahedronGeometry(0.062, 1), PMV({ color: 0x4b5a2a, roughness: 0.5, metalness: 0.3, flatShading: true })); gr.position.set(0, 0.03, -0.03); gr.scale.y = 1.15; g.add(gr);
      C(VMM.dark, 0, 0.105, -0.03, 0.022, 0.03, g, 'y'); B(VMM.steel, 0.02, 0.06, -0.03, 0.008, 0.09, 0.02, g, 0, 0, -0.25); TO(VMM.steel, -0.035, 0.12, -0.03, 0.018, 0.003, g, 'x');
      arm(0, -0.05, 0.02); g.position.set(0.22, -0.2, -0.45); break;
    }
    case 'katana': {
      const p = new T.Group(); g.add(p);
      const sh = new T.Shape(); sh.moveTo(-0.014, 0); sh.lineTo(0.014, 0); sh.quadraticCurveTo(0.03, 0.45, 0.004, 0.86); sh.lineTo(-0.008, 0.88); sh.quadraticCurveTo(0.012, 0.45, -0.014, 0);
      const bl = new T.Mesh(new T.ExtrudeGeometry(sh, { depth: 0.006, bevelEnabled: true, bevelThickness: 0.002, bevelSize: 0.002, bevelSegments: 1 }), VMM.blade); bl.position.set(0, 0.25, -0.003); p.add(bl);
      B(VMM.brass, 0, 0.245, 0, 0.032, 0.025, 0.014, p); C(PMV({ color: 0x1a1a1a, metalness: 0.7, roughness: 0.35 }), 0, 0.225, 0, 0.05, 0.01, p, 'y');
      C(VMM.wrap, 0, 0.11, 0, 0.017, 0.22, p, 'y'); C(VMM.brass, 0, -0.005, 0, 0.019, 0.02, p, 'y');
      arm(0, 0.07, 0.02, p); p.rotation.set(-0.2, 0, -0.35); g.position.set(0.27, -0.32, -0.5); g.userData.swing = p; break;
    }
    case 'rifle': {
      B(VMM.gun, 0, 0.035, -0.04, 0.05, 0.055, 0.26); B(VMM.gun, 0, -0.005, 0.0, 0.046, 0.05, 0.17); B(VMM.poly, 0, 0.035, -0.3, 0.062, 0.064, 0.26);
      for (const sx of [-1, 1]) for (let i = 0; i < 5; i++) B(VMM.black, sx * 0.0315, 0.035, -0.22 - i * 0.04, 0.002, 0.014, 0.024);
      B(VMM.dark, 0, 0.068, -0.13, 0.022, 0.008, 0.44); for (let i = 0; i < 15; i++) B(VMM.poly, 0, 0.074, 0.07 - i * 0.028, 0.024, 0.006, 0.012);
      C(VMM.gun, 0, 0.035, -0.47, 0.011, 0.12); C(VMM.dark, 0, 0.035, -0.55, 0.018, 0.06); for (let i = 0; i < 3; i++) B(VMM.black, 0, 0.05, -0.535 - i * 0.015, 0.03, 0.006, 0.006);
      for (let i = 0; i < 4; i++) B(VMM.poly, 0, -0.05 - i * 0.028, -0.03 - i * 0.01, 0.034, 0.031, 0.066, g, 0.12 * i);
      B(VMM.grip, 0, -0.06, 0.07, 0.035, 0.1, 0.045, g, 0.32); C(VMM.dark, 0, 0.02, 0.2, 0.014, 0.16); B(VMM.poly, 0, 0.0, 0.28, 0.045, 0.095, 0.075); B(VMM.poly, 0, -0.045, 0.31, 0.04, 0.02, 0.05);
      B(VMM.dark, 0, 0.06, 0.09, 0.04, 0.01, 0.02); B(VMM.dark, 0, 0.08, -0.06, 0.03, 0.02, 0.04); C(VMM.dark, 0, 0.1, -0.06, 0.024, 0.07); C(VMM.glass, 0, 0.1, -0.096, 0.02, 0.004); S(VMM.gRed, 0, 0.1, -0.05, 0.003);
      trigger(0.0, -0.035); arm(0, -0.08, 0.09); B(VMM.skin, 0, -0.005, -0.28, 0.075, 0.05, 0.1); B(VMM.sleeve, -0.07, -0.1, -0.16, 0.11, 0.11, 0.32, g, 0.45, 0.5);
      g.position.set(0.21, -0.22, -0.5); g.userData.muzzle.set(0, 0.035, -0.58); g.userData.eject = new T.Vector3(0.03, 0.045, -0.03); break;
    }
    case 'hammer': {
      const p = new T.Group(); g.add(p);
      C(VMM.woodL, 0, 0.38, 0, 0.018, 0.86, p, 'y'); C(VMM.wrap, 0, 0.1, 0, 0.0195, 0.2, p, 'y');
      B(PMV({ color: 0x3a3f48, metalness: 0.9, roughness: 0.35 }), 0, 0.8, 0, 0.11, 0.11, 0.26, p); for (const sz of [-1, 1]) C(VMM.steel, 0, 0.8, sz * 0.135, 0.06, 0.02, p, 'z');
      B(VMM.dark, 0, 0.8, 0, 0.115, 0.05, 0.05, p); arm(0, 0.06, 0.02, p); p.rotation.set(-0.3, 0, -0.5); g.position.set(0.27, -0.36, -0.5); g.userData.swing = p; break;
    }
    case 'rpg': {
      C(VMM.olive, 0, 0.02, -0.05, 0.048, 0.8); for (const z of [-0.33, 0.2]) C(VMM.dark, 0, 0.02, z, 0.052, 0.03); C(VMM.dark, 0, 0.02, 0.38, 0.065, 0.06, g, 'z', 0.05);
      const war = new T.Mesh(new T.ConeGeometry(0.06, 0.18, 20), VMM.olive); war.rotation.x = -Math.PI / 2; war.position.set(0, 0.02, -0.56); g.add(war); C(VMM.olive, 0, 0.02, -0.46, 0.06, 0.03);
      S(VMM.red, 0, 0.02, -0.65, 0.012); for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2; B(VMM.dark, Math.cos(a) * 0.05, 0.02 + Math.sin(a) * 0.05, -0.43, 0.004 + Math.abs(Math.sin(a)) * 0.03, 0.004 + Math.abs(Math.cos(a)) * 0.03, 0.05); }
      for (const z of [-0.12, 0.05]) B(VMM.grip, 0, -0.06, z, 0.03, 0.1, 0.04, g, 0.2); B(VMM.dark, 0.0, 0.085, -0.15, 0.012, 0.05, 0.04); B(VMM.dark, 0, 0.085, 0.05, 0.03, 0.03, 0.006);
      trigger(-0.12, -0.04); arm(0, -0.1, -0.1); g.position.set(0.24, -0.2, -0.45); g.userData.muzzle.set(0, 0.02, -0.66); break;
    }
    case 'freeze': {
      C(VMM.chrome, 0, 0.02, -0.08, 0.04, 0.32); C(VMM.white, 0, 0.02, 0.05, 0.048, 0.1);
      C(VMM.glass, 0, 0.1, -0.05, 0.03, 0.11, g, 'y'); C(VMM.gCyan, 0, 0.09, -0.05, 0.024, 0.08, g, 'y'); C(VMM.chrome, 0, 0.16, -0.05, 0.033, 0.012, g, 'y'); C(VMM.chrome, 0, 0.045, -0.05, 0.033, 0.012, g, 'y');
      const coils = new T.Group(); g.add(coils); for (let i = 0; i < 4; i++) TO(VMM.gCyan, 0, 0.02, -0.14 - i * 0.04, 0.046, 0.006, coils);
      const dish = new T.Mesh(new T.CylinderGeometry(0.075, 0.035, 0.06, 24, 1, true), VMM.chrome); dish.rotation.x = -Math.PI / 2; dish.position.set(0, 0.02, -0.29); dish.material.side = T.DoubleSide; g.add(dish); S(VMM.gCyan, 0, 0.02, -0.28, 0.022);
      for (const sx of [-1, 1]) B(VMM.white, sx * 0.045, 0.02, 0.0, 0.02, 0.06, 0.1); trigger(0.04, -0.04); B(VMM.white, 0, -0.06, 0.08, 0.04, 0.11, 0.05, g, 0.25);
      arm(0, -0.08, 0.1); g.position.set(0.22, -0.2, -0.48); g.userData.muzzle.set(0, 0.02, -0.3); g.userData.coils = coils; break;
    }
    case 'zapper': {
      C(VMM.dark, 0, 0.02, 0, 0.04, 0.22); B(mats.hazard, 0, 0.02, 0.06, 0.082, 0.02, 0.06);
      for (let i = 0; i < 6; i++) TO(VMM.copper, 0, 0.02, -0.12 - i * 0.022, 0.032 - i * 0.002, 0.008);
      C(VMM.dark, 0, 0.02, -0.21, 0.012, 0.08); S(PMV({ color: 0xffffff, emissive: 0xffe44d, emissiveIntensity: 1.2, metalness: 0.5, roughness: 0.2 }), 0, 0.02, -0.27, 0.03);
      const arcs = new T.Group(); g.add(arcs); for (let i = 0; i < 3; i++) { const l = new T.Line(new T.BufferGeometry().setFromPoints([new T.Vector3(), new T.Vector3()]), new T.LineBasicMaterial({ color: 0xfff27a })); arcs.add(l); }
      trigger(0.03, -0.035); B(VMM.grip, 0, -0.07, 0.07, 0.04, 0.12, 0.05, g, 0.25); arm(0, -0.085, 0.09);
      g.position.set(0.22, -0.2, -0.48); g.userData.muzzle.set(0, 0.02, -0.27); g.userData.arcs = arcs; break;
    }
    case 'sniper': {
      B(VMM.gun, 0, 0.02, -0.05, 0.05, 0.06, 0.32); C(VMM.gun, 0, 0.025, -0.5, 0.015, 0.62); C(VMM.dark, 0, 0.025, -0.83, 0.022, 0.06); for (let i = 0; i < 3; i++) B(VMM.black, 0, 0.04, -0.815 - i * 0.014, 0.034, 0.006, 0.006);
      B(VMM.olive, 0, -0.025, 0.2, 0.052, 0.11, 0.3); B(VMM.olive, 0, 0.04, 0.2, 0.04, 0.03, 0.16); B(VMM.poly, 0, -0.03, 0.36, 0.054, 0.13, 0.02); B(VMM.olive, 0, -0.015, -0.25, 0.055, 0.05, 0.32);
      C(VMM.dark, 0, 0.095, -0.06, 0.024, 0.3); C(VMM.dark, 0, 0.095, -0.24, 0.036, 0.07, g, 'z', 0.026); C(VMM.dark, 0, 0.095, 0.11, 0.03, 0.05); C(VMM.glass, 0, 0.095, -0.276, 0.033, 0.004); C(VMM.glass, 0, 0.095, 0.136, 0.026, 0.004);
      C(VMM.dark, 0, 0.125, -0.06, 0.013, 0.025, g, 'y'); C(VMM.dark, 0.03, 0.095, -0.06, 0.013, 0.025, g, 'x'); for (const z of [-0.12, 0.0]) B(VMM.dark, 0, 0.065, z, 0.035, 0.02, 0.03);
      C(VMM.steel, 0.04, 0.03, 0.06, 0.006, 0.05, g, 'x'); S(VMM.steel, 0.068, 0.03, 0.06, 0.012); B(VMM.dark, 0, -0.055, -0.02, 0.04, 0.05, 0.08);
      for (const sx of [-1, 1]) C(VMM.dark, sx * 0.02, -0.03, -0.45, 0.005, 0.2); trigger(0.04, -0.04); arm(0, -0.09, 0.12);
      g.position.set(0.21, -0.2, -0.46); g.userData.muzzle.set(0, 0.025, -0.86); g.userData.eject = new T.Vector3(0.03, 0.04, 0.0); break;
    }
    case 'hole': {
      S(VMM.black, 0, 0.03, -0.05, 0.045); const glow = S(new T.MeshBasicMaterial({ color: 0x9d4edd, transparent: true, opacity: 0.35 }), 0, 0.03, -0.05, 0.058);
      const rings = new T.Group(); rings.position.set(0, 0.03, -0.05); g.add(rings); TO(VMM.chrome, 0, 0, 0, 0.075, 0.006, rings); TO(VMM.chrome, 0, 0, 0, 0.085, 0.005, rings, 'x'); TO(VMM.gPurple, 0, 0, 0, 0.065, 0.003, rings, 'y');
      arm(0, -0.06, 0.02); g.position.set(0.22, -0.2, -0.45); g.userData.coils = rings; g.userData.glow = glow; break;
    }
    case 'minigun': {
      const p = new T.Group(); p.position.z = -0.32; g.add(p); for (let i = 0; i < 6; i++) { const a = i / 6 * 6.28; C(VMM.gun, Math.cos(a) * 0.04, Math.sin(a) * 0.04, 0, 0.012, 0.56, p); }
      for (const z of [-0.26, -0.05, 0.2]) C(VMM.dark, 0, 0, z, 0.06, 0.025, p); C(VMM.steel, 0, 0, 0, 0.015, 0.58, p);
      C(VMM.gun, 0, 0, 0.06, 0.075, 0.2); for (let i = 0; i < 6; i++) C(VMM.dark, 0, 0, -0.03 + i * 0.03, 0.08, 0.008);
      B(VMM.olive, 0.0, -0.12, 0.08, 0.12, 0.1, 0.14); for (let i = 0; i < 7; i++) S(VMM.brass, 0.04 - i * 0.004, -0.07 + i * 0.012, 0.02 - i * 0.004, 0.009);
      B(VMM.dark, 0, 0.1, 0.05, 0.03, 0.03, 0.16); for (const z of [0.0, 0.12]) B(VMM.dark, 0, 0.075, z, 0.02, 0.04, 0.02); arm(0, -0.06, 0.2);
      g.position.set(0.23, -0.26, -0.42); g.userData.spin = p; g.userData.muzzle.set(0, 0, -0.62); g.userData.eject = new T.Vector3(0.06, -0.05, 0.05); break;
    }
    case 'bowling': {
      C(PMV({ color: 0x1a1a1e, metalness: 0.6, roughness: 0.25, clearcoat: 1 }), 0, 0, -0.15, 0.105, 0.56); for (const z of [-0.4, -0.15, 0.1]) C(VMM.brass, 0, 0, z, 0.112, 0.025);
      const ball = S(VMM.ball, 0, 0, -0.42, 0.095); for (const [x, y] of [[-0.02, 0.03], [0.02, 0.03], [0, -0.01]]) S(VMM.black, x, y + 0, -0.51, 0.012);
      B(VMM.grip, 0, -0.13, 0.02, 0.05, 0.13, 0.07, g, 0.2); trigger(0.0, -0.11); arm(0, -0.14, 0.04); g.position.set(0.25, -0.2, -0.45); g.userData.muzzle.set(0, 0, -0.45); break;
    }
    case 'bandage': {
      const roll = C(MV(0xf7f5ef, { map: gauzeTex }), 0, 0.02, -0.06, 0.055, 0.06, g, 'x'); C(MV(0xd9d4c8), 0, 0.02, -0.06, 0.02, 0.062, g, 'x');
      B(MV(0xf7f5ef, { map: gauzeTex }), 0.0, -0.04, -0.12, 0.06, 0.004, 0.14, g, 0.4); arm(0, -0.06, 0.04); g.position.set(0.2, -0.2, -0.45); break;
    }
    case 'dart': {
      C(VMM.white, 0, 0.03, -0.08, 0.03, 0.22); C(VMM.glass, 0, 0.03, -0.2, 0.026, 0.12); C(VMM.gGreen, 0, 0.03, -0.2, 0.019, 0.1); C(VMM.steel, 0, 0.03, -0.31, 0.004, 0.1);
      B(VMM.red, 0, 0.03, 0.04, 0.06, 0.006, 0.04); B(VMM.red, 0, 0.06, 0.04, 0.006, 0.06, 0.04); trigger(-0.02, -0.02); B(VMM.white, 0, -0.06, 0.04, 0.04, 0.11, 0.05, g, 0.25);
      arm(0, -0.08, 0.07); g.position.set(0.21, -0.2, -0.48); g.userData.muzzle.set(0, 0.03, -0.36); break;
    }
    case 'splint': {
      for (const sx of [-1, 1]) B(VMM.woodL, sx * 0.03, 0.08, -0.08, 0.018, 0.3, 0.035, g, -0.5); for (const y of [0, 0.12]) B(MV(0x2f6fd8), 0, 0.05 + y * 0.6, -0.04 - y, 0.09, 0.02, 0.05, g, -0.5);
      arm(0, -0.06, 0.04); g.position.set(0.21, -0.22, -0.45); break;
    }
    case 'medkit': {
      B(VMM.red, 0, 0.02, -0.05, 0.22, 0.15, 0.09); B(VMM.white, 0, 0.02, -0.096, 0.1, 0.03, 0.004); B(VMM.white, 0, 0.02, -0.096, 0.03, 0.1, 0.004); B(VMM.dark, 0, 0.11, -0.05, 0.08, 0.02, 0.02); B(VMM.steel, 0.1, 0.02, -0.05, 0.01, 0.03, 0.06);
      arm(0, -0.08, 0.03); g.position.set(0.2, -0.25, -0.5); break;
    }
    case 'defib': {
      for (const sx of [-1, 1]) { const pd = new T.Group(); pd.position.set(sx * 0.18 - 0.16, 0, 0); g.add(pd); B(VMM.dark, 0, 0, -0.06, 0.09, 0.03, 0.12, pd); B(VMM.steel, 0, -0.018, -0.07, 0.085, 0.006, 0.11, pd); B(mats.hazard, 0, 0.018, -0.06, 0.06, 0.004, 0.05, pd); B(VMM.red, 0, 0.04, -0.02, 0.03, 0.05, 0.05, pd); arm(0, 0.03, 0.03, pd); }
      g.position.set(0.18, -0.26, -0.45); break;
    }
    case 'healbeam': {
      C(VMM.white, 0, 0.02, -0.08, 0.04, 0.3); for (let i = 0; i < 3; i++) TO(VMM.gGreen, 0, 0.02, -0.17 - i * 0.04, 0.045, 0.006); C(VMM.glass, 0, 0.1, -0.05, 0.028, 0.1, g, 'y'); C(VMM.gGreen, 0, 0.09, -0.05, 0.021, 0.08, g, 'y');
      S(VMM.gGreen, 0, 0.02, -0.25, 0.025); B(VMM.red, 0, 0.065, 0.02, 0.025, 0.025, 0.004); trigger(0.03, -0.035); B(VMM.white, 0, -0.06, 0.07, 0.04, 0.11, 0.05, g, 0.25);
      arm(0, -0.08, 0.1); g.position.set(0.22, -0.2, -0.48); g.userData.muzzle.set(0, 0.02, -0.26); break;
    }
    case 'healnade': { const gr = new T.Mesh(new T.IcosahedronGeometry(0.06, 1), PMV({ color: 0x2fbf5a, roughness: 0.2, clearcoat: 1 })); gr.position.set(0, 0.03, -0.03); gr.scale.y = 1.15; g.add(gr); B(VMM.white, 0, 0.03, -0.092, 0.05, 0.015, 0.004); B(VMM.white, 0, 0.03, -0.092, 0.015, 0.05, 0.004); C(VMM.dark, 0, 0.105, -0.03, 0.02, 0.03, g, 'y'); arm(0, -0.05, 0.02); g.position.set(0.22, -0.2, -0.45); break; }
    case 'rain': { C(VMM.gGreen, 0, 0.05, -0.03, 0.022, 0.18, g, 'y'); C(VMM.white, 0, -0.03, -0.03, 0.025, 0.06, g, 'y'); S(new T.MeshBasicMaterial({ color: 0xd9ffe0 }), 0, 0.15, -0.03, 0.02); arm(0, -0.06, 0.02); g.position.set(0.22, -0.2, -0.45); break; }
    case 'surgery': {
      B(VMM.steel, 0, 0.06, -0.1, 0.006, 0.006, 0.12, g, 0.4); B(VMM.blade, 0, 0.095, -0.17, 0.003, 0.02, 0.04, g, 0.4); C(MV(0x6b4cff), 0.05, 0.0, -0.05, 0.03, 0.04, g, 'x'); TO(MV(0x6b4cff), 0.05, 0.0, -0.05, 0.03, 0.006, g, 'x');
      arm(0, -0.06, 0.04); g.position.set(0.2, -0.21, -0.45); break;
    }
    case 'icepack': { B(MV(0x8fd3ff, { roughness: 0.2, clearcoat: 1 }), 0, 0.02, -0.06, 0.13, 0.05, 0.1); B(VMM.white, 0, 0.02, -0.11, 0.05, 0.02, 0.003); arm(0, -0.06, 0.03); g.position.set(0.2, -0.22, -0.45); break; }
    case 'slap': {
      const p = new T.Group(); g.add(p);
      B(VMM.white, 0, 0, 0, 0.32, 0.36, 0.1, p); for (let i = 0; i < 4; i++) { const fx = -0.12 + i * 0.08; C(VMM.white, fx, 0.27, 0, 0.034, 0.2, p, 'y'); S(VMM.white, fx, 0.37, 0, 0.034, p); }
      C(VMM.white, 0.2, 0.06, 0, 0.034, 0.16, p, 'x').rotation.y = 0; S(VMM.white, 0.28, 0.07, 0, 0.036, p); B(VMM.red, 0, -0.22, 0, 0.34, 0.1, 0.12, p); B(VMM.gYellow, 0, -0.22, 0.062, 0.2, 0.03, 0.002, p);
      for (let i = 0; i < 3; i++) B(VMM.dark, -0.07 + i * 0.07, 0.06, 0.051, 0.006, 0.16, 0.002, p); p.position.set(0, 0, -0.15); g.position.set(0.3, -0.25, -0.5); g.userData.swing = p; break;
    }
  }
  g.traverse(o => { if (o.isMesh) o.castShadow = false; });
  g.userData.home = g.position.clone();
  return g;
}
const vms = WEAPONS.map(vmBuild);
function selectWeapon(i) {
  if (i < 0 || i >= WEAPONS.length) return;
  if (!unlocked(WEAPONS[i])) { toast(`${WEAPONS[i].icon} LOCKED`, `knock out ${WEAPONS[i].unlock - kills} more dummies`); return; }
  if (rope) dropRope();
  bag = WEAPONS[i].med ? 'meds' : 'weapons'; cur = i; vmRoot.clear(); vmRoot.add(vms[i]); if (WEAPONS[i].tip) toast(WEAPONS[i].icon + ' ' + WEAPONS[i].name.toUpperCase(), WEAPONS[i].tip); swingT = 0; kick = 0; equipT = 0; sfx.equip && sfx.equip(); hud();
}
function camDir() { return new T.Vector3(0, 0, -1).applyQuaternion(camera.quaternion); }
const ray = new T.Raycaster();
function castDummies(origin, dir, far) {
  ray.set(origin, dir); ray.far = far; const h = ray.intersectObjects(hitMeshes, false)[0];
  return h ? { pt: h.object.userData.part, point: h.point, dist: h.distance } : null;
}
function castWorld(origin, dir, far) { ray.set(origin, dir); ray.far = far; const h = ray.intersectObjects(worldMeshes, false)[0]; return h || null; }
// ---------------------------------------------------------------- MEDIC BAG (G switches bags)
let bag = 'weapons';
const SAVE_KEY = 'ragdoll-park:saves';
let saves = Number(localStorage.getItem(SAVE_KEY) || 0) || 0;
const bagItems = () => WEAPONS.filter(w => !!w.med === (bag === 'meds'));
function sparkle(pos, n = 8, spread = 0.5) {
  for (let i = 0; i < n; i++) {
    const s = new T.Sprite(new T.SpriteMaterial({ map: healTex, transparent: true, depthWrite: false })); s.position.copy(pos).add(new T.Vector3(rand(-spread, spread), rand(-spread * 0.5, spread), rand(-spread, spread)));
    const v = rand(0.5, 1.2), sz = rand(0.07, 0.14);
    addFx(s, rand(0.6, 1.1), (o, k, dt) => { o.position.y += v * dt; o.scale.setScalar(sz * (k < 0.2 ? k / 0.2 : 1)); o.material.opacity = 1 - k * k; });
  }
}
function partLen(pt) { const A = REST[pt.a], B = REST[pt.b]; return Math.hypot(A[0] - B[0], A[1] - B[1], A[2] - B[2]); }
function heal(d, amt, opts = {}) {
  if (!d || d.removed || !d.alive) return 0;
  if (!opts.quiet || scanD === d) { scanD = d; scanShowT = Math.max(scanShowT, 8); }
  const before = d.hp; d.hp = Math.min(100, d.hp + amt);
  for (const q of d.parts) q.hurt = Math.max(0, q.hurt - amt / 160);
  if (opts.wake && d.koT > 0) { d.koT = 0; d.dazed = 1.5; }
  if (opts.calm) { d.angry = 0; d.fear = 0; }
  const got = d.hp - before;
  if (got > 0.5 && !opts.quiet) { popText(d.pv(H).add(new T.Vector3(0, 0.45, 0)), '+' + Math.round(got) + ' HP', 'heal'); sparkle(d.pv(CHEST), 6, 0.35); }
  if (got > 8 && !opts.quiet && Math.random() < 0.6) say(d, d.hp >= 100 ? 'healedFull' : 'healed', true);
  return got;
}
function addSave() { saves++; try { localStorage.setItem(SAVE_KEY, saves); } catch (e) {} hud(); }
function makeLinks() {
  return LINKS.map(([a, b, st, t = 0, len]) => { const A = REST[a], B = REST[b]; return { a, b, s: st, t, len: len != null ? len : Math.hypot(A[0] - B[0], A[1] - B[1], A[2] - B[2]) }; });
}
function reattach(d) { // put missing arms / legs / head back where they belong on the body
  const P = d.p, det = P.map((q, i) => q.det ? i : -1).filter(i => i >= 0);
  if (!det.length) return false;
  const o = d.pv(PELV), up = d.pv(NECK).sub(o).normalize(), side = d.side.clone().normalize(), fw = new T.Vector3().crossVectors(side, up).normalize(); side.crossVectors(up, fw).normalize();
  for (const i of det) { const r = REST[i], R0 = REST[PELV], lx = r[0] - R0[0], ly = r[1] - R0[1], lz = r[2] - R0[2]; const w = o.clone().addScaledVector(side, lx).addScaledVector(up, ly).addScaledVector(fw, lz); Object.assign(P[i], { x: w.x, y: w.y, z: w.z, px: w.x, py: w.y, pz: w.z, det: false }); }
  d.links = makeLinks(); d.extra = []; d.parts[0].loose = null; d.spurt = null;
  for (const q of d.parts) { q.f = 0; if (det.includes(q.b)) { q.broken = false; q.shots = 0; } }
  const n = det.length; popText(d.pv(H).add(new T.Vector3(0, 0.5, 0)), det.includes(H) ? 'HEAD REATTACHED' : n > 3 ? 'LIMBS REATTACHED' : 'LIMB REATTACHED', 'heal');
  sparkle(d.pv(CHEST), 14, 0.5); return true;
}
function revive(d) {
  if (!d || d.removed || d.alive) return false;
  scanD = d; scanShowT = 12;
  if (d.p[H].det) { toast('🧵 NEEDS A HEAD', 'use the Surgery Kit first'); return false; }
  d.alive = true; d.hp = 35; d.cause = ''; d.twitch = 0; d.koT = 0; d.stun = 1.2; d.balance = 0; d.dazed = 3; d.angry = 0; d.fear = 0; d.crushed = false;
  for (const q of d.parts) if (q.hurt > 0.5) q.hurt = 0.5;
  d.velAll(0, 2.5, 0, 1); d.vel(H, 0, 3, 0); d.setFace('scared');
  popText(d.pv(H).add(new T.Vector3(0, 0.5, 0)), 'REVIVED!', 'heal'); sparkle(d.pv(CHEST), 18, 0.6); addSave();
  setTimeout(() => say(d, 'revived', true), 900);
  return true;
}
function bandage(d, pt) {
  if (pt.bandaged) { heal(d, 8); return; }
  pt.bandaged = true; d.drips = (d.drips || []).filter(x => x.pt !== pt);
  if (pt.name === 'torso' || pt.name === 'neck' || pt.name === 'head') d.spurt = null;
  let w;
  if (pt.name === 'head') { w = new T.Mesh(geo.box, gauzeMat); w.position.set(0, 0.075, 0); w.scale.set(0.285, 0.065, 0.285); }
  else if (pt.name === 'torso') { w = new T.Mesh(geo.box, gauzeMat); w.position.set(0, 0.22, 0); w.scale.set(0.385, 0.16, 0.235); }
  else { const L = partLen(pt), [hx, , hz] = pt.half; w = new T.Mesh(geo.box, gauzeMat); w.position.set(0, L * 0.5, 0); w.scale.set(hx * 2 + 0.014, L * 0.5, hz * 2 + 0.014); }
  w.castShadow = true; pt.g.add(w);
  heal(d, 15); at(d.pv(pt.b), () => { noise(0.35, 2500, 0.35, 'bandpass', 1.5, 1200); noise(0.2, 3500, 0.2, 'highpass', 1, null, { delay: 0.35 }); });
  popText(d.pv(pt.b).add(new T.Vector3(0, 0.3, 0)), 'BANDAGED', 'heal');
}
function splint(d, pt) {
  let target = pt.broken ? pt : d.parts.filter(q => q.broken && !d.p[q.b].det).sort((a, b) => d.pv(a.b).distanceTo(d.pv(pt.b)) - d.pv(b.b).distanceTo(d.pv(pt.b)))[0];
  if (!target) { toast('🦴 NO BROKEN BONES', `${d.name} is fine`); return; }
  target.broken = false; target.f = 0; target.splinted = true;
  if (!/torso|head|neck/.test(target.name)) {
    const L = partLen(target), [hx, , hz] = target.half;
    for (const s of [-1, 1]) { const st = new T.Mesh(geo.box, splintMat); st.position.set(s * (hx + 0.012), L * 0.5, 0); st.scale.set(0.014, L * 0.95, hz * 1.4); st.castShadow = true; target.g.add(st); }
    for (const y of [0.22, 0.78]) { const sp = new T.Mesh(geo.box, strapMat); sp.position.set(0, L * y, 0); sp.scale.set(hx * 2 + 0.05, 0.03, hz * 2 + 0.03); target.g.add(sp); }
  } else if (target.name === 'neck' || target.name === 'head') { const br = new T.Mesh(geo.box, M(0xf2efe6, { roughness: 0.8 })); br.scale.set(0.2, 0.09, 0.2); br.position.y = 0.05; d.parts[1].g.add(br); }
  heal(d, 10); at(d.pv(target.b), () => { tone(300, 200, 0.06, 0.4, 'square'); noise(0.05, 1800, 0.4, 'bandpass', 3); });
  popText(d.pv(target.b).add(new T.Vector3(0, 0.3, 0)), 'BONE SET', 'heal');
}
function fullHeal(d) {
  if (!d.alive) { toast('🧰 TOO LATE FOR A MEDKIT', 'use the Defibrillator'); return; }
  d.hp = 100; d.koT = 0; d.dazed = 0; d.angry = 0; d.fear = 0; d.drips = []; d.spurt = null; d.regen = null;
  for (const q of d.parts) { q.hurt = 0; q.broken = false; q.shots = 0; q.f = 0; q.g.children.filter(c => !q.meshes.includes(c) && (c.material === bloodMat || c.material === woundMat)).forEach(c => q.g.remove(c)); }
  popText(d.pv(H).add(new T.Vector3(0, 0.5, 0)), 'FULLY HEALED', 'heal'); sparkle(d.pv(CHEST), 20, 0.6); say(d, 'healedFull', true); sfx.heal(true);
}
function medTarget(range) {
  const o = camera.position.clone(), dir = camDir(); let h = castDummies(o, dir, range);
  if (!h) { let best = null, bd = 1e9; for (const d of dummies) { if (d.removed) continue; for (const pt of d.parts) { const p = d.pv(pt.b), v = p.clone().sub(o), dist = v.length(); if (dist > range + 0.3) continue; if (v.normalize().dot(dir) > 0.82 && dist < bd) { bd = dist; best = { pt, point: d.pv(pt.b) }; } } } h = best; }
  return h;
}
function useMed(w) {
  if (w.type === 'throw') { throwProj(w); return; }
  if (w.id === 'dart') { // hitscan dart that sticks and heals over a few seconds
    const o = camera.position.clone(), dir = camDir(), hd = castDummies(o, dir, 80), hw = castWorld(o, dir, 80), tip = camera.localToWorld(new T.Vector3(0.24, -0.2, -0.9));
    noise(0.12, 2600, 0.45, 'bandpass', 2, 900); kick = 0.6;
    if (hd && (!hw || hd.dist < hw.distance)) {
      tracer(tip, hd.point, 0x6bff8a); const d = hd.pt.d, local = d.toSurface(hd.pt, hd.point);
      const dart = new T.Group(); dart.position.copy(local); dart.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), local.clone().setY(0).normalize().lengthSq() ? local.clone().setY(0).normalize() : new T.Vector3(0, 0, 1)); hd.pt.g.add(dart);
      const body = new T.Mesh(geo.cyl, M(0xe8f8ff, { transparent: true, opacity: 0.7 })); body.scale.set(0.012, 0.07, 0.012); dart.add(body);
      const fluid = new T.Mesh(geo.cyl, new T.MeshBasicMaterial({ color: 0x6bff8a })); fluid.scale.set(0.009, 0.05, 0.009); fluid.position.y = 0.012; dart.add(fluid);
      const fin = new T.Mesh(geo.box, M(0xff4d6d)); fin.scale.set(0.035, 0.02, 0.004); fin.position.y = 0.075; dart.add(fin);
      if (d.alive) { d.regen = { amt: 45, t: 3, fluid }; d.koT = Math.min(d.koT, 0.5); } else toast('💉 HE\'S DEAD', 'darts can\'t fix that: use the Defibrillator');
      at(hd.point, () => tone(900, 1400, 0.12, 0.15, 'sine')); hitmark();
    } else if (hw) tracer(tip, hw.point, 0x6bff8a);
    return;
  }
  swingT = 0.001;
  const h = medTarget(w.id === 'defib' ? 3.2 : 3.0);
  if (!h) { toast(w.icon + ' GET CLOSER', 'aim at a dummy'); return; }
  const d = h.pt.d;
  if (w.id === 'bandage') bandage(d, h.pt);
  else if (w.id === 'splint') splint(d, h.pt);
  else if (w.id === 'medkit') fullHeal(d);
  else if (w.id === 'icepack') { h.pt.hurt = Math.max(0, h.pt.hurt - 0.6); if (d.alive) { d.angry = 0; d.dazed = 0; heal(d, 5, { quiet: true }); say(d, 'icepack', true); } popText(d.pv(h.pt.b).add(new T.Vector3(0, 0.3, 0)), 'SWELLING DOWN', 'heal'); at(d.pv(h.pt.b), () => sfx.freeze()); }
  else if (w.id === 'surgery') { if (!reattach(d)) toast('🧵 NOTHING MISSING', `${d.name} has all his parts`); else at(d.pv(CHEST), () => { for (let i = 0; i < 5; i++) tone(rand(2000, 3000), rand(1500, 2500), 0.04, 0.08, 'triangle', i * 0.08); }); }
  else if (w.id === 'defib') {
    at(d.pv(CHEST), () => tone(400, 2400, 0.45, 0.2, 'sine')); toast('⚡ CHARGING…', 'CLEAR!');
    setTimeout(() => {
      at(d.pv(CHEST), () => { noise(0.08, 3000, 1, 'highpass'); tone(120, 40, 0.3, 0.8); sfx.zap(); }); shake(0.15); d.velAll(0, 3.5, 0, 1); d.flash = 1; popText(d.pv(CHEST), 'CLEAR!');
      if (!d.alive) { if (!revive(d)) {} } else if (d.koT > 0) { d.koT = 0; d.dazed = 2; heal(d, 10); say(d, 'revived', true); } else { heal(d, 10); say(d, 'zapped', true); }
    }, 450);
  }
}
function medicTick(dt) {
  for (const d of dummies) {
    if (d.removed || !d.regen) continue;
    if (!d.alive) { d.regen = null; continue; }
    const k = Math.min(dt, d.regen.t); d.regen.t -= dt; heal(d, d.regen.amt / 3 * k, { quiet: true, wake: true });
    if (d.regen.fluid) d.regen.fluid.scale.y = 0.05 * Math.max(0, d.regen.t / 3);
    if (Math.random() < dt * 6) sparkle(d.pv(CHEST), 1, 0.3);
    if (d.regen.t <= 0) { popText(d.pv(H).add(new T.Vector3(0, 0.45, 0)), '+' + d.regen.amt + ' HP', 'heal'); if (Math.random() < 0.6) say(d, 'healed', true); d.regen = null; }
  }
  for (let i = rains.length - 1; i >= 0; i--) {
    const r = rains[i]; r.t -= dt; r.cloud.position.y = 6 + Math.sin(now * 2) * 0.1; r.cloud.material.opacity = Math.min(0.85, r.t);
    if (Math.random() < dt * 40) { const s = new T.Mesh(geo.box, new T.MeshBasicMaterial({ color: 0x6bff8a, transparent: true, opacity: 0.8 })); s.scale.set(0.02, 0.25, 0.02); s.position.set(r.x + rand(-4.5, 4.5), 6, r.z + rand(-4.5, 4.5)); const gy = supportAt(s.position.x, s.position.z, 6).h; addFx(s, 0.5, (o, k) => { o.position.y = lerp(6, gy, k); }); }
    for (const d of dummies) { if (d.removed) continue; const c = d.p[CHEST]; if (Math.hypot(c.x - r.x, c.z - r.z) < 5) heal(d, 14 * dt, { quiet: true, wake: true }); }
    if (r.t <= 0) { scene.remove(r.cloud); rains.splice(i, 1); }
  }
}
const rains = [];
function healBurst(pos, radius) {
  at(pos, () => { [523, 659, 784, 1046].forEach((f, i) => tone(f, f, 0.6, 0.18, 'triangle', i * 0.05, 0.6)); noise(0.6, 1800, 0.3, 'bandpass', 1); });
  const ring = new T.Mesh(new T.RingGeometry(0.8, 1, 48), new T.MeshBasicMaterial({ color: 0x6bff8a, transparent: true, side: T.DoubleSide, depthWrite: false })); ring.rotation.x = -Math.PI / 2; ring.position.set(pos.x, supportAt(pos.x, pos.z, pos.y + 0.5).h + 0.08, pos.z);
  addFx(ring, 0.7, (o, k) => { o.scale.setScalar(0.5 + k * radius); o.material.opacity = 0.8 * (1 - k); });
  const ball = new T.Mesh(geo.sph, new T.MeshBasicMaterial({ color: 0x9dffb0, transparent: true, depthWrite: false })); ball.position.copy(pos); addFx(ball, 0.5, (o, k) => { o.scale.setScalar(radius * 0.5 * Math.sqrt(k) + 0.2); o.material.opacity = 0.5 * (1 - k); });
  sparkle(pos, 24, radius * 0.4);
  for (const d of dummies) {
    if (d.removed) continue; const c = d.p[CHEST]; if (Math.hypot(c.x - pos.x, c.y - pos.y, c.z - pos.z) > radius) continue;
    if (!d.alive) continue;
    heal(d, 50, { wake: true, calm: true }); const b = d.parts.find(q => q.broken); if (b) { b.broken = false; b.f = 0; }
  }
}
function hitmark() { const e = document.getElementById('hitmark'); e.style.opacity = 1; clearTimeout(hitmark.t); hitmark.t = setTimeout(() => e.style.opacity = 0, 120); }
let hitStop = 0;

function fire() {
  const w = WEAPONS[cur];
  if (w.type === 'gun') {
    const o = camera.position.clone(), base = camDir();
    sfx[w.snd](); kick = w.zoom ? 1.6 : w.pellets > 1 ? 1.3 : 0.7; player.pitch += w.zoom ? 0.03 : w.pellets > 1 ? 0.035 : 0.008; scareAnimals(o, 40);
    muzzle();
    for (let i = 0; i < w.pellets; i++) {
      const dir = base.clone().add(new T.Vector3(rand(-1, 1), rand(-1, 1), rand(-1, 1)).multiplyScalar(w.spread + (zoomed ? 0 : w.spin ? 0.01 : 0))).normalize();
      const hd = castDummies(o, dir, 250), hw = castWorld(o, dir, 250);
      const tip = camera.localToWorld(new T.Vector3(0.26, -0.22, -1.0));
      if (hd && (!hw || hd.dist < hw.distance)) { hd.pt.d.hit(hd.pt, hd.point, dir, w.imp, w.dmg, 'bullet'); tracer(tip, hd.point); hitmark(); if (w.imp > 30) { hitStop = 0.08; popText(hd.point, 'BOOM'); } }
      else if (hw) { tracer(tip, hw.point); puff(hw.point, 0xd8cfb8, 3, 0.06); }
      else tracer(tip, o.clone().addScaledVector(dir, 120));
    }
  } else if (w.type === 'melee') {
    swingT = 0.001; player.punchFlip = !player.punchFlip; sfx.swish();
    setTimeout(() => meleeHit(w), w.id === 'fists' ? 60 : 110);
  } else if (w.type === 'throw') throwProj(w);
  else if (w.type === 'med') useMed(w);
}
function meleeHit(w) {
  const o = camera.position.clone(), dir = camDir();
  if (w.id === 'kick') { dir.y -= 0.4; dir.normalize(); } // kicks land on the body, not the face
  let h = castDummies(o, dir, w.range);
  if (!h) { // forgiving cone
    let best = null, bd = 1e9;
    for (const d of dummies) { if (d.removed) continue; for (const pt of d.parts) { const p = d.pv(pt.b); const v = p.clone().sub(o); const dist = v.length(); if (dist > w.range + 0.3) continue; const ang = v.normalize().dot(dir); if (ang > 0.8 && dist < bd) { bd = dist; best = { pt, point: d.pv(pt.b) }; } } }
    h = best;
  }
  if (!h) return;
  const push = dir.clone(); push.y += w.up || 0.15; push.normalize();
  h.pt.d.hit(h.pt, h.point, push, w.imp, w.dmg, w.kind);
  hitmark(); shake(w.imp / 60); hitStop = Math.min(0.12, w.imp / 300);
  if (w.id === 'slap') { sfx.slap(); h.pt.d.velAll(push.x, push.y, push.z, 12); h.pt.d.stun = Math.max(h.pt.d.stun, 4); }
  else if (w.kind === 'blade') sfx.splat(); else if (w.id === 'bat') sfx.wood(); else if (w.id === 'hammer') { sfx.clank(); sfx.thud(1.4); } else if (w.imp > 12) sfx.thud(1.3); else sfx.punch();
  if (w.word && (w.imp > 10 || Math.random() < 0.35)) popText(h.point, w.word[(Math.random() * w.word.length) | 0]);
}
// KICK (F) — works with any weapon in your hands
const KICK = { id: 'kick', dmg: 16, imp: 15, range: 2.5, up: 0.4, kind: 'blunt', word: ['KICK', 'WHAM', 'BOOT', 'SPARTA'] };
let kickT = 0, kickCD = 0;
const kickLeg = new T.Group(); vmScene.add(kickLeg); kickLeg.visible = false;
{
  const jeans = MV(0x2f4f8f), shoe = PMV({ color: 0x2a2a2a, roughness: 0.3, clearcoat: 1 }), sole = MV(0xffffff);
  const b = (m, x, y, z, sx, sy, sz) => { const o = new T.Mesh(geo.box, m); o.position.set(x, y, z); o.scale.set(sx, sy, sz); kickLeg.add(o); };
  b(jeans, 0, 0, -0.32, 0.2, 0.2, 0.66); b(shoe, 0, 0.03, -0.72, 0.21, 0.17, 0.2); b(shoe, 0, -0.03, -0.86, 0.21, 0.11, 0.14); b(sole, 0, -0.1, -0.78, 0.22, 0.03, 0.34);
}
function doKick() {
  if (kickCD > 0) return; kickCD = 0.55; kickT = 0.001; sfx.swish();
  setTimeout(() => meleeHit(KICK), 110);
}
const shells = [], shellGeo = new T.CylinderGeometry(0.006, 0.006, 0.026, 10), shellMat = PMV({ color: 0xd8aa45, metalness: 1, roughness: 0.15 }), shellRed = PMV({ color: 0xd90429, roughness: 0.3, clearcoat: 1 });
function ejectShell() {
  const vm = vms[cur], e = vm.userData.eject; if (!e || shells.length > 30) return;
  const m = new T.Mesh(WEAPONS[cur].id === 'shotgun' ? new T.CylinderGeometry(0.01, 0.01, 0.05, 10) : shellGeo, WEAPONS[cur].id === 'shotgun' ? shellRed : shellMat);
  m.position.copy(vm.localToWorld(e.clone())); vmScene.add(m); shells.push({ m, v: new T.Vector3(rand(1.2, 2), rand(1.2, 2), rand(-0.2, 0.4)), t: 0 });
  setTimeout(() => tone(rand(3500, 4500), rand(3000, 3800), 0.05, 0.05, 'triangle'), 350 + Math.random() * 200);
}
let flash = null;
function muzzle() {
  ejectShell();
  const vm = vms[cur], mp = vm.localToWorld(vm.userData.muzzle.clone());
  if (!flash) { flash = new T.Sprite(new T.SpriteMaterial({ map: burstTex, color: 0xffd27a, transparent: true, blending: T.AdditiveBlending, depthWrite: false })); vmScene.add(flash); }
  flash.position.copy(mp); flash.scale.setScalar(rand(0.12, 0.2) * (WEAPONS[cur].pellets > 1 || WEAPONS[cur].zoom ? 1.6 : 1)); flash.material.rotation = Math.random() * 6; flash.visible = true; flash.userData.t = 0.045; return;
  if (!flash) { flash = new T.Mesh(new T.SphereGeometry(1, 8, 6), new T.MeshBasicMaterial({ color: 0xffe08a, transparent: true, opacity: 0.9 })); vmScene.add(flash); }
  flash.position.set(0.26, -0.24, -1.15); flash.scale.setScalar(rand(0.05, 0.09)); flash.visible = true; flash.userData.t = 0.04;
}

// projectiles
const projs = [];
function throwProj(w) {
  const o = camera.localToWorld(new T.Vector3(0.25, -0.15, -0.7)), dir = camDir();
  let m, p = { kind: w.proj, x: o.x, y: o.y, z: o.z, t: 0, r: 0.1 };
  const setV = (s, up = 0) => { p.px = o.x - (dir.x * s) * STEP; p.py = o.y - (dir.y * s + up) * STEP; p.pz = o.z - (dir.z * s) * STEP; };
  if (w.proj === 'healnade') { m = new T.Mesh(geo.sph, PM({ color: 0x2fbf5a, roughness: 0.3, clearcoat: 1 })); m.scale.setScalar(0.1); setV(17, 3); p.fuse = 1.5; sfx.throw(); }
  else if (w.proj === 'rain') { m = new T.Mesh(geo.cylC, new T.MeshBasicMaterial({ color: 0x6bff8a })); m.scale.set(0.04, 0.25, 0.04); setV(16, 3); p.fuse = 1.2; sfx.throw(); }
  else if (w.proj === 'grenade') { m = new T.Mesh(geo.sph, M(0x4b5320)); m.scale.setScalar(0.1); setV(19, 3); p.fuse = 2.2; sfx.throw(); }
  else if (w.proj === 'rocket') { m = new T.Group(); const b = new T.Mesh(geo.cylC, M(0x4b5320)); b.scale.set(0.06, 0.5, 0.06); b.rotation.x = Math.PI / 2; m.add(b); const f = new T.Mesh(geo.sph, new T.MeshBasicMaterial({ color: 0xffa500 })); f.scale.setScalar(0.08); f.position.z = 0.3; m.add(f); p.v = dir.clone().multiplyScalar(42); sfx.zip(); noise(0.6, 900, 0.4); kick = 1.5; }
  else if (w.proj === 'hole') { m = new T.Mesh(geo.sph, new T.MeshBasicMaterial({ color: 0x000000 })); m.scale.setScalar(0.12); setV(17, 3); p.fuse = 1.0; sfx.throw(); }
  else if (w.proj === 'ball') { m = new T.Mesh(new T.SphereGeometry(0.33, 20, 14), M(0x1b1b3a, { roughness: 0.15, metalness: 0.2 })); p.r = 0.33; setV(26, 1); p.fuse = 9; sfx.bowl(); kick = 1.4; }
  m.castShadow = true; m.position.set(p.x, p.y, p.z); scene.add(m); p.m = m;
  if (w.proj === 'rocket') m.lookAt(o.clone().sub(dir));
  projs.push(p);
}
function stepProjs(dt) {
  for (let i = projs.length - 1; i >= 0; i--) {
    const p = projs[i]; p.t += dt; let dead = false;
    if (p.kind === 'rocket') {
      p.x += p.v.x * dt; p.y += p.v.y * dt; p.z += p.v.z * dt;
      if (Math.random() < 0.5) puff(new T.Vector3(p.x, p.y, p.z), 0xbbbbbb, 1, 0.12);
      const q = { x: p.x, y: p.y, z: p.z, px: p.x, py: p.y, pz: p.z, r: 0.15 };
      let boom = collide(q, 0, false) || q.x !== p.x || q.y !== p.y || q.z !== p.z || p.t > 5;
      if (!boom) for (const d of dummies) { if (d.removed) continue; for (const pp of d.p) if (Math.hypot(pp.x - p.x, pp.y - p.y, pp.z - p.z) < pp.r + 0.2) { boom = true; break; } if (boom) break; }
      if (boom) { explosion(new T.Vector3(p.x, p.y, p.z), 8, 140, 30); dead = true; }
    } else {
      const vx = (p.x - p.px) * 0.999, vy = (p.y - p.py) * 0.999, vz = (p.z - p.pz) * 0.999;
      p.px = p.x; p.py = p.y; p.pz = p.z; p.x += vx; p.y += vy - 9.81 * dt * dt; p.z += vz;
      if (p.kind === 'hole' && p.active) { p.x = p.px; p.y = p.py; p.z = p.pz; }
      const hit = collide(p, p.kind === 'ball' ? 0.25 : 0.35, false);
      if (p.kind === 'ball') {
        const sp = Math.hypot(vx, vy, vz) / dt;
        for (const d of dummies) {
          if (d.removed) continue;
          for (let k = 0; k < 16; k++) {
            const q = d.p[k]; const dx = q.x - p.x, dy = q.y - p.y, dz = q.z - p.z, dd = Math.hypot(dx, dy, dz), rr = q.r + p.r;
            if (dd < rr && dd > 1e-4) {
              const n = (rr - dd) / dd; q.x += dx * n; q.y += dy * n; q.z += dz * n; q.px = q.x - vx * 1.1; q.py = q.y - vy * 1.1 - 0.01; q.pz = q.z - vz * 1.1;
              p.x -= dx * n * 0.05; p.z -= dz * n * 0.05;
              if (sp > 4 && (d.ballCD || 0) < now) { d.ballCD = now + 0.3; const pt = d.parts.find(t => t.b === k || t.a === k) || d.parts[2]; d.hit(pt, new T.Vector3(q.x, q.y, q.z), new T.Vector3(vx, vy + 0.2 * dt, vz).normalize(), 2, sp * 3, 'blunt'); sfx.thud(1.2); if (sp > 10) popText(new T.Vector3(q.x, q.y + .5, q.z), 'STRIKE!'); }
            }
          }
        }
        p.m.rotation.x += Math.hypot(vx, vz) / dt * dt / 0.33;
        if (p.t > p.fuse) dead = true;
      } else if (p.kind === 'healnade') {
        if (p.t > p.fuse) { healBurst(new T.Vector3(p.x, p.y, p.z), 7); dead = true; }
      } else if (p.kind === 'rain') {
        if (Math.random() < 0.5) sparkle(new T.Vector3(p.x, p.y, p.z), 1, 0.05);
        if ((hit && p.t > 0.3) || p.t > p.fuse + 2) { const cloud = new T.Mesh(new T.SphereGeometry(1, 16, 10), new T.MeshBasicMaterial({ color: 0x9dffb0, transparent: true, opacity: 0.8, depthWrite: false })); cloud.scale.set(5, 1.1, 5); cloud.position.set(p.x, 6, p.z); scene.add(cloud);
          rains.push({ x: p.x, z: p.z, t: 10, cloud }); at(new T.Vector3(p.x, 3, p.z), () => noise(1.2, 3000, 0.25, 'bandpass', 0.6)); dead = true; }
      } else if (p.kind === 'grenade') {
        if (hit && Math.hypot(vx, vy, vz) / dt > 2) sfx.clank && tone(1200, 1000, 0.05, 0.08, 'triangle');
        if (p.t > p.fuse) { explosion(new T.Vector3(p.x, p.y, p.z), 7.5, 120, 26); dead = true; }
      } else if (p.kind === 'hole') {
        if (!p.active && (p.t > p.fuse || hit)) { p.active = true; p.t = 0; p.y += 1.2; p.px = p.x; p.py = p.y; p.pz = p.z; tone(80, 40, 2.5, 0.5, 'sawtooth'); const ring = new T.Mesh(new T.TorusGeometry(1, 0.08, 8, 40), new T.MeshBasicMaterial({ color: 0xc77dff })); p.ring = ring; p.m.add(ring); }
        if (p.active) {
          const s = Math.min(1, p.t * 2) * 1.3; p.m.scale.setScalar(0.12 + s * 0.5); p.ring.rotation.x = now * 3; p.ring.rotation.y = now * 2;
          for (const d of dummies) {
            if (d.removed) continue; let close = false;
            for (let k = 0; k < 16; k++) {
              const q = d.p[k]; const dx = p.x - q.x, dy = p.y - q.y, dz = p.z - q.z, dd = Math.hypot(dx, dy, dz) || 1;
              if (dd > 16) continue; const f = Math.min(30, 160 / (dd * dd + 2));
              d.vel(k, (dx / dd * f + dz / dd * f * 0.5) * dt, (dy / dd * f) * dt, (dz / dd * f - dx / dd * f * 0.5) * dt); if (dd < 1.4) close = true;
            }
            if (close) { d.stun = Math.max(d.stun, 1); if (d.alive && Math.random() < dt * 6) { const pt = d.parts[(Math.random() * d.parts.length) | 0]; d.hit(pt, d.pv(pt.b), new T.Vector3(0, 1, 0), 0, 8, 'blunt'); } }
            else if (d.alive) d.stun = Math.max(d.stun, 0.5);
          }
          if (p.t > 4.5) { explosion(new T.Vector3(p.x, p.y, p.z), 10, 60, 32, 0x9d4edd); dead = true; }
        }
      }
    }
    if (dead) { scene.remove(p.m); projs.splice(i, 1); continue; }
    p.m.position.set(p.x, p.y, p.z);
  }
}

// rope
let rope = null; const ropeSegs = [];
for (let i = 0; i < 14; i++) { const m = new T.Mesh(geo.cyl, M(0xc2a878, { roughness: 0.9 })); m.visible = false; scene.add(m); ropeSegs.push(m); }
function grabRope() {
  const h = castDummies(camera.position.clone(), camDir(), 45);
  if (!h) { sfx.zip(); return; }
  const d = h.pt.d; const ia = d.pv(h.pt.a).distanceTo(h.point), ib = d.pv(h.pt.b).distanceTo(h.point);
  rope = { d, i: ia < ib ? h.pt.a : h.pt.b, dist: Math.max(2.5, h.dist) }; d.held = true; say(d, 'roped', true); sfx.zip(); sfx.oof(d.pitch * 1.3);
}
function dropRope(throwIt) {
  if (!rope) return;
  if (throwIt) { const v = camDir().multiplyScalar(28); v.y += 6; rope.d.velAll(v.x, v.y, v.z, 0.6); rope.d.vel(rope.i, v.x * 0.6, v.y * 0.6, v.z * 0.6); sfx.throw(); popText(rope.d.pv(CHEST), 'YEET'); }
  rope.d.held = false; rope = null; ropeSegs.forEach(s => s.visible = false);
}
function stepRope() {
  if (!rope) return; if (rope.d.removed) { dropRope(); return; }
  const tgt = camera.position.clone().addScaledVector(camDir(), rope.dist); const p = rope.d.p[rope.i];
  const k = 0.3; p.x += (tgt.x - p.x) * k; p.y += (tgt.y - p.y) * k; p.z += (tgt.z - p.z) * k;
  p.px = p.x - (p.x - p.px) * 0.9; p.py = p.y - (p.y - p.py) * 0.9; p.pz = p.z - (p.z - p.pz) * 0.9;
}
function drawRope() {
  if (!rope) return; const a = camera.localToWorld(new T.Vector3(0.24, -0.24, -1.05)), b = rope.d.pv(rope.i);
  const sag = Math.max(0, 0.6 - a.distanceTo(b) * 0.01); const pts = [];
  for (let i = 0; i <= ropeSegs.length; i++) { const t = i / ropeSegs.length; const p = a.clone().lerp(b, t); p.y -= Math.sin(t * Math.PI) * sag; pts.push(p); }
  ropeSegs.forEach((s, i) => { s.visible = true; frameGroup(s, pts[i], pts[i + 1], new T.Vector3(1, 0, 0), new T.Vector3(0, 0, 1)); s.scale.set(0.014, pts[i].distanceTo(pts[i + 1]), 0.014); });
}

// beams
const beam = new T.Mesh(geo.cyl, new T.MeshBasicMaterial({ color: 0x7df9ff, transparent: true, opacity: 0.7 })); beam.visible = false; scene.add(beam);
const bolt = new T.Line(new T.BufferGeometry(), new T.LineBasicMaterial({ color: 0xfff27a })); bolt.frustumCulled = false; scene.add(bolt); bolt.visible = false;
function updateBeam(dt, on) {
  const w = WEAPONS[cur]; beam.visible = bolt.visible = false;
  if (!on || w.type !== 'beam') return;
  const o = camera.position.clone(), dir = camDir(), tip = camera.localToWorld(new T.Vector3(0.26, -0.22, -0.95));
  const hd = castDummies(o, dir, 60), hw = castWorld(o, dir, 60);
  const end = hd && (!hw || hd.dist < hw.distance) ? hd.point : hw ? hw.point : o.clone().addScaledVector(dir, 60);
  if (w.effect === 'heal') {
    beam.visible = true; frameGroup(beam, tip, end, new T.Vector3(1, 0, 0), new T.Vector3(0, 0, 1)); beam.scale.set(0.025 + Math.random() * 0.015, tip.distanceTo(end), 0.025); beam.material.color.setHex(0x6bff8a);
    if (Math.random() < dt * 10) tone(rand(700, 900), rand(1000, 1300), 0.12, 0.04, 'sine', 0, 0.4);
    if (hd && end === hd.point) { const d = hd.pt.d; heal(d, 25 * dt, { quiet: true }); d.healBeamT = (d.healBeamT || 0) + dt; if (d.healBeamT > 1) { d.healBeamT = 0; if (d.alive) { d.koT = 0; popText(d.pv(H).add(new T.Vector3(0, 0.45, 0)), '+25 HP', 'heal'); } } if (Math.random() < dt * 12) sparkle(hd.point, 1, 0.2); }
    return;
  }
  beam.material.color.setHex(0x7df9ff);
  if (w.effect === 'freeze') {
    beam.visible = true; frameGroup(beam, tip, end, new T.Vector3(1, 0, 0), new T.Vector3(0, 0, 1)); beam.scale.set(0.03 + Math.random() * 0.02, tip.distanceTo(end), 0.03);
    if (Math.random() < dt * 20) sfx.freeze();
    if (hd && end === hd.point) { const d = hd.pt.d; d.freezeAcc += dt; if (d.freezeAcc > 0.5 && d.frozen <= 0) { d.freeze(); d.freezeAcc = 0; popText(hd.point, 'FROZEN'); } else if (d.frozen > 0) d.frozen = 9; }
    if (Math.random() < 0.5) puff(end, 0xd6f6ff, 1, 0.08);
  } else {
    const pts = []; const chain = [tip, end];
    if (hd && end === hd.point) {
      const d = hd.pt.d; d.zap = 0.25; say(d, 'zap'); if (d.alive) { d.hp -= 30 * dt; d.flash = 1; d.faceT = 0.3; if (d.hp <= 0) d.die('zap'); }
      if (Math.random() < dt * 8) d.bruise(hd.pt, hd.point, 1);
      for (const e of dummies) { if (e === d || e.removed) continue; const c = e.pv(CHEST); if (c.distanceTo(end) < 5) { chain.push(c); e.zap = 0.25; if (e.alive) { e.hp -= 15 * dt; if (e.hp <= 0) e.die('zap'); } break; } }
      hitmark();
    }
    for (let k = 0; k < chain.length - 1; k++) { const a = chain[k], b = chain[k + 1]; for (let i = 0; i <= 10; i++) { const p = a.clone().lerp(b, i / 10); if (i > 0 && i < 10) p.add(new T.Vector3(rand(-.2, .2), rand(-.2, .2), rand(-.2, .2))); pts.push(p); } }
    bolt.geometry.setFromPoints(pts); bolt.visible = true; if (Math.random() < dt * 25) sfx.zap();
  }
}

// ---------------------------------------------------------------- grinders
function updateGrinders(dt) {
  for (const g of grinders) {
    for (const r of g.rollers) { const a = r.s * now * 6; if (g.p.alongX) r.g.rotation.x = a; else r.g.rotation.z = a; }
    g.hum -= dt;
    for (const d of dummies) {
      if (d.removed) continue; let inside = 0;
      for (const p of d.p) if (p.y < -0.9 && p.x > g.p.x0 && p.x < g.p.x1 && p.z > g.p.z0 && p.z < g.p.z1) {
        inside++;
        p.px = p.x + rand(-0.06, 0.06); p.py = p.y + rand(-0.06, 0.02); p.pz = p.z + rand(-0.06, 0.06); // chew
      }
      if (inside) {
        if (!d.grindSaid) { d.grindSaid = true; say(d, 'grinder', true); }
        d.grind += dt * inside / 6; d.stun = 9; d.held = false;
        if (d.alive) { d.hp -= 160 * dt; d.flash = 1; d.koT = 0; if (d.hp <= 0) d.die('grind'); }
        if (Math.random() < dt * 6 && d.links.length > 12) d.links.splice((Math.random() * d.links.length) | 0, 1);
        if (Math.random() < dt * 30) spawnBlood(new T.Vector3(rand(g.p.x0, g.p.x1), -0.2, rand(g.p.z0, g.p.z1)), new T.Vector3(0, 1, 0), 3, 7);
        if (g.hum < 0) { g.hum = 0.18; at(new T.Vector3(g.p.cx, 0, g.p.cz), () => sfx.grind()); shake(0.03); }
        if (d.grind > 1.6) {
          for (let k = 0; k < 50; k++) spawnBlood(new T.Vector3(rand(g.p.x0, g.p.x1), 0, rand(g.p.z0, g.p.z1)), new T.Vector3(rand(-1, 1), 3, rand(-1, 1)).normalize(), 1, 8);
          sfx.splat(); popText(new T.Vector3(g.p.cx, 1.5, g.p.cz), 'GROUND UP'); d.remove(); refreshHitMeshes(); if (rope && rope.d === d) dropRope();
        }
      }
    }
  }
}

// ---------------------------------------------------------------- spawning & reset
const SPAWNS = [[-5, 18], [5, 18], [-9, 12], [9, 12], [0, 12], [-32.5, -10, 'boxer'], [-27.5, -10, 'boxer'], [29, -30, 'tower'], [31, -29, 'tower'], [-3, -38], [3, -38], [0, -36], [-52, 8], [18, 20], [-18, -18], [22, -12]];
function spawnAll() {
  for (const s of SPAWNS) new Dummy(s[0], s[1], { boxer: s[2] === 'boxer', face: s[2] === 'boxer' ? (s[0] < -30 ? Math.PI / 2 : -Math.PI / 2) : Math.atan2(player.pos.x - s[0], player.pos.z - s[1]) });
}
function resetAll() {
  if (rope) dropRope();
  for (const d of dummies) if (!d.removed) d.remove();
  for (const b of bubbles) b.el.remove(); bubbles.length = 0; scanD = null;
  for (const r of rains) scene.remove(r.cloud); rains.length = 0;
  dummies.length = 0; for (const p of projs) scene.remove(p.m); projs.length = 0;
  for (const d of drops) d.on = false; clearSplats();
  spawnAll(); refreshHitMeshes();
  if (roundKills > 0) { window.MGRounds && MGRounds.end(); roundKills = 0; }
  toast('RESET', 'all dummies are back');
}
function spawnInFront() {
  if (dummies.filter(d => !d.removed).length >= 40) { const old = dummies.find(d => !d.removed && !d.alive) || dummies.find(d => !d.removed); old.remove(); dummies.splice(dummies.indexOf(old), 1); }
  const f = camDir(); f.y = 0; f.normalize();
  const x = player.pos.x + f.x * 3.5, z = player.pos.z + f.z * 3.5;
  if (pitAt(x, z, 0.5)) return;
  const d = new Dummy(x, z, { face: Math.atan2(-f.x, -f.z), y: player.pos.y + 1 });
  d.p.forEach(p => { p.y += 1.2; p.py = p.y + 0.02; }); d.stun = 0.3; sfx.pop(); puff(new T.Vector3(x, player.pos.y + 1, z), 0xffffff, 8, 0.2);
}
let respawnT = 3;
function autoRespawn(dt) {
  respawnT -= dt; if (respawnT > 0) return; respawnT = 4;
  const alive = dummies.filter(d => !d.removed && d.alive).length;
  if (alive >= 8) return;
  for (let k = 0; k < 10; k++) { const s = SPAWNS[(Math.random() * SPAWNS.length) | 0]; if (s[2]) continue; if (Math.hypot(s[0] - player.pos.x, s[1] - player.pos.z) < 6) continue; const d = new Dummy(s[0] + rand(-1, 1), s[1] + rand(-1, 1)); puff(d.pv(CHEST), 0xffffff, 8, 0.2); break; }
  // tidy up: oldest corpses go once there are lots
  const dead = dummies.filter(d => !d.removed && !d.alive); if (dead.length > 14) { dead[0].remove(); refreshHitMeshes(); }
  for (let i = dummies.length - 1; i >= 0; i--) if (dummies[i].removed) dummies.splice(i, 1);
}

// ---------------------------------------------------------------- HUD
const $ = id => document.getElementById(id);
function hud() {
  $('killN').textContent = kills;
  const next = WEAPONS.find(w => w.unlock > kills);
  if (next) { const prev = Math.max(0, ...WEAPONS.filter(w => w.unlock <= kills).map(w => w.unlock)); $('nextLbl').textContent = `Next: ${next.icon} ${next.name} at ${next.unlock}`; $('fill').style.width = ((kills - prev) / (next.unlock - prev) * 100) + '%'; }
  else { $('nextLbl').textContent = 'Everything unlocked. Legend.'; $('fill').style.width = '100%'; }
  $('weapon').textContent = WEAPONS[cur].icon + ' ' + WEAPONS[cur].name;
  $('hotbar').className = bag === 'meds' ? 'meds' : '';
  $('hotbar').innerHTML = `<div class="bagbtn"><small>G</small>${bag === 'meds' ? '🧰' : '🔫'}<em>${bag === 'meds' ? 'MEDIC' : 'WEAPONS'}</em></div>` + bagItems().map((w, k) => { const i = WEAPONS.indexOf(w); return `<div class="${i === cur ? 'on' : ''} ${unlocked(w) ? '' : 'lock'}"><small>${k < 10 ? (k + 1) % 10 : ''}</small>${unlocked(w) ? w.icon : '🔒'}<em>${unlocked(w) ? '' : w.unlock}</em></div>`; }).join('');
  $('saveN').textContent = saves;
}
let toastT = null; const bagMemo = {};
function toast(a, b = '') { const e = $('toast'); e.innerHTML = a + (b ? `<small>${b}</small>` : ''); e.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(() => e.classList.remove('show'), 1800); }

// ---------------------------------------------------------------- input
let zoomed = false, slow = false;
const canvas = renderer.domElement;
function lock() { initAudio(); if (AC && AC.state === 'suspended') AC.resume(); try { const r = canvas.requestPointerLock && canvas.requestPointerLock(); if (r && r.catch) r.catch(() => {}); } catch (e) {} }
$('play').addEventListener('click', e => { e.stopPropagation(); started = true; $('start').style.display = 'none'; lock(); });
canvas.addEventListener('click', () => { if (started && !locked) lock(); });
document.addEventListener('pointerlockchange', () => { locked = document.pointerLockElement === canvas; if (locked) lockSkip = 2; if (!locked) { mouseL = mouseR = false; } });
let lockSkip = 0;
document.addEventListener('mousemove', e => {
  if (!locked) return;
  if (lockSkip > 0) { lockSkip--; return; }                                       // first events after locking can be garbage
  if (Math.abs(e.movementX) > 250 || Math.abs(e.movementY) > 250) return; // Chrome sometimes reports a huge jump
  const s = zoomed ? 0.0007 : 0.0022; swayX += e.movementX; swayY += e.movementY;
  player.yaw -= e.movementX * s; player.pitch = clamp(player.pitch - e.movementY * s, -1.5, 1.5);
});
document.addEventListener('mousedown', e => {
  if (!locked) return;
  if (e.button === 0) {
    mouseL = true; const w = WEAPONS[cur];
    if (w.type === 'rope') { if (rope) dropRope(); else grabRope(); }
    else if (!w.auto && w.type !== 'beam' && cool <= 0) { fire(); cool = w.rate; }
  } else if (e.button === 2) {
    mouseR = true; const w = WEAPONS[cur];
    if (w.type === 'rope' && rope) dropRope(true);
  }
});
document.addEventListener('mouseup', e => { if (e.button === 0) mouseL = false; if (e.button === 2) mouseR = false; });
document.addEventListener('contextmenu', e => e.preventDefault());
document.addEventListener('wheel', e => {
  if (!started) return;
  if (rope) { rope.dist = clamp(rope.dist - Math.sign(e.deltaY) * 1.2, 1.8, 40); return; }
  const dirn = Math.sign(e.deltaY), list = bagItems().filter(unlocked); let k = list.indexOf(WEAPONS[cur]); k = (k + dirn + list.length) % list.length; selectWeapon(WEAPONS.indexOf(list[k]));
}, { passive: true });
addEventListener('keydown', e => {
  keys[e.code] = true;
  if (e.code === 'Space' || e.code.startsWith('Arrow')) e.preventDefault();
  if (!started) return;
  if (/^Digit\d$/.test(e.code)) { const n = Number(e.code[5]), it = bagItems()[n === 0 ? 9 : n - 1]; if (it) selectWeapon(WEAPONS.indexOf(it)); }
  if (e.code === 'KeyG') { bag = bag === 'meds' ? 'weapons' : 'meds'; const it = bagItems().filter(unlocked); const keep = bag === 'meds' ? (bagMemo.meds != null ? bagMemo.meds : WEAPONS.indexOf(it[0])) : (bagMemo.weapons != null ? bagMemo.weapons : 0); bagMemo[WEAPONS[cur].med ? 'meds' : 'weapons'] = cur; selectWeapon(keep); toast(bag === 'meds' ? '🧰 MEDIC BAG' : '🔫 WEAPONS', 'press G to switch'); }
  if (e.code === 'KeyR') resetAll();
  if (e.code === 'KeyQ') spawnInFront();
  if (e.code === 'KeyF') doKick();
  if (e.code === 'KeyT') { slow = !slow; $('slowmo').style.display = slow ? 'block' : 'none'; }
  if (e.code === 'KeyH') { $('start').style.display = ''; $('play').textContent = 'BACK TO THE PARK'; document.exitPointerLock && document.exitPointerLock(); }
});
addEventListener('keyup', e => { keys[e.code] = false; });
addEventListener('blur', () => { for (const k in keys) keys[k] = false; mouseL = mouseR = false; });

// ---------------------------------------------------------------- main loop
const STEP = 1 / 120;
let now = 0, acc = 0, last = performance.now();
function frame(t) {
  requestAnimationFrame(frame);
  let dt = Math.min(0.05, (t - last) / 1000); last = t;
  if (hitStop > 0) { hitStop -= dt; dt *= 0.08; }
  if (killSlow > 0) { killSlow -= dt; dt *= 0.4; }
  if (slow) dt *= 0.3;
  now += dt;
  if (started) {
    updatePlayer(dt);
    cool -= dt;
    const w = WEAPONS[cur];
    if (locked && mouseL && w.auto && cool <= 0) {
      if (w.spin) { spin = Math.min(1, spin + dt * 3); if (spin >= 1) { fire(); cool = w.rate; } } else { fire(); cool = w.rate; }
    } else if (!mouseL) spin = Math.max(0, spin - dt * 1.5);
    if (locked && mouseL && w.type === 'melee' && cool <= 0 && w.id === 'fists') { fire(); cool = w.rate; }
    zoomed = !!(locked && mouseR && w.zoom);
    updateBeam(dt, locked && mouseL);
  }
  // physics
  acc += dt; let n = 0;
  while (acc >= STEP && n < 6) {
    acc -= STEP; n++;
    stepRope();
    for (const d of dummies) if (!d.removed) d.step(STEP);
    if (n % 2 === 1) interDummy();
    stepProjs(STEP);
  }
  if (acc > STEP) acc = 0;
  for (const d of dummies) if (!d.removed) {
    d.think_(dt); d.updateMeshes();
    if (d.drips) for (const dr of d.drips) { dr.t -= dt; if (dr.t > 0 && Math.random() < dt * 4) { const p = dr.pt.g.localToWorld(dr.local.clone()); spawnBlood(p, new T.Vector3(0, -1, 0), 1, 0.5); } }
    if (d.spurt && d.spurt.t > 0) { d.spurt.t -= dt; if (Math.random() < dt * 25) { const p = d.pv(d.spurt.i); spawnBlood(p, p.clone().sub(d.pv(d.spurt.other)).normalize(), 2, 3); } }
  }
  updateGrinders(dt); updateHazards(dt); medicTick(dt);
  if (started) autoRespawn(dt);
  updateBlood(dt); updateFx(dt); updateAnimals(dt); updatePops(dt); updateBubbles(dt); updateInspect(dt); updateScan(dt); updateAmbience();
  windU.value = now; TXR.water.offset.set(now * 0.01, now * 0.006);

  // camera
  const P = player; shakeAmt = Math.max(0, shakeAmt - dt * 2.5);
  const bobY = Math.sin(P.bob * 2) * 0.05, bobX = Math.cos(P.bob) * 0.03;
  camera.position.set(P.pos.x, P.pos.y + 1.65 + bobY, P.pos.z);
  camera.rotation.set(P.pitch + (Math.random() - .5) * shakeAmt * 0.05, P.yaw + (Math.random() - .5) * shakeAmt * 0.05, (P.on && P.on.slide ? Math.sin(now * 8) * 0.01 : 0));
  const sliding = P.ground && P.on && P.on.slide;
  const targetFov = zoomed ? 18 : sliding ? 90 : (keys.ShiftLeft && P.ground) ? 82 : 75;
  if (Math.abs(camera.fov - targetFov) > 0.1) { camera.fov = lerp(camera.fov, targetFov, Math.min(1, dt * 8)); camera.updateProjectionMatrix(); }
  camera.userData.sky.position.copy(camera.position);
  sun.position.set(P.pos.x + 8, 100, P.pos.z + 6); // sun straight overhead, short noon shadows sun.target.position.set(P.pos.x, 0, P.pos.z);
  drawRope();

  // view model animation: equip, sway, bob, sprint, recoil, swings
  const vm = vms[cur], w = WEAPONS[cur], home = vm.userData.home;
  kick = Math.max(0, kick - dt * 7); equipT = Math.min(1, equipT + dt / 0.28);
  vswX = lerp(vswX, clamp(swayX * 0.0009, -0.06, 0.06), Math.min(1, dt * 10)); vswY = lerp(vswY, clamp(swayY * 0.0009, -0.05, 0.05), Math.min(1, dt * 10)); swayX = 0; swayY = 0;
  const moving = P.ground && Math.hypot(P.vel.x, P.vel.z) > 0.5, sprint = moving && (keys.ShiftLeft || keys.ShiftRight) && w.type !== 'beam';
  const eq = 1 - equipT * equipT * (3 - 2 * equipT), breathe = Math.sin(now * 1.6) * 0.004;
  vmRoot.visible = !zoomed;
  vm.position.set(home.x + bobX * 0.6 - vswX * 0.5 + (sprint ? -0.04 : 0), home.y + bobY * 0.5 + breathe + vswY * 0.4 - eq * 0.35 - (sprint ? 0.05 : 0), home.z + kick * 0.085);
  vm.rotation.set(kick * 0.16 + eq * 0.6 + vswY * 0.6 + (sprint ? -0.25 : 0), -vswX * 0.9 + (sprint ? 0.5 : 0), -vswX * 0.5 + bobX * 0.3);
  if (vm.userData.coils) { vm.userData.coils.rotation.z += dt * (mouseL ? 14 : 2); vm.userData.coils.rotation.x += dt * 1.3; }
  if (vm.userData.arcs) vm.userData.arcs.children.forEach(l => { const on = mouseL || Math.random() < 0.15; l.visible = on; if (on) { const pts = []; for (let k = 0; k < 6; k++) pts.push(new T.Vector3(rand(-0.025, 0.025), 0.02 + rand(-0.025, 0.025), -0.12 - k * 0.028)); l.geometry.setFromPoints(pts); } });
  if (vm.userData.pump) vm.userData.pump.forEach(o => { o.position.z = (o.userData.z0 != null ? o.userData.z0 : (o.userData.z0 = o.position.z)) + Math.max(0, Math.sin(clamp((cool > 0 ? 1 - cool / w.rate : 1) * Math.PI * 2 - 1, 0, Math.PI))) * 0.06; });
  if (w.type === 'med' && swingT > 0) { swingT += dt / 0.4; if (swingT >= 1) swingT = 0; const s = Math.sin(swingT * Math.PI); vm.position.z -= s * 0.16; vm.position.y += s * 0.04; vm.rotation.x -= s * 0.3; }
  if (w.type === 'melee') {
    if (swingT > 0) { swingT += dt / Math.max(0.2, w.rate * 0.8); if (swingT >= 1) swingT = 0; }
    const tt = swingT, wind = tt > 0 && tt < 0.25 ? Math.sin(tt / 0.25 * Math.PI / 2) : 0, strike = tt >= 0.25 ? Math.sin((tt - 0.25) / 0.75 * Math.PI) : 0, s = tt > 0 ? (tt < 0.25 ? -0.35 * wind : strike) : 0;
    if (w.id === 'fists') {
      const L = vm.userData.L, Rr = vm.userData.R; L.position.set(-0.2, -0.21, -0.55); Rr.position.set(0.2, -0.21, -0.55); L.rotation.set(0, 0, 0); Rr.rotation.set(0, 0, 0);
      const f = player.punchFlip ? Rr : L, sm = Math.max(0, s); f.position.z -= sm * 0.38 - (s < 0 ? s * 0.08 : 0); f.position.x += (f === Rr ? -1 : 1) * sm * 0.13; f.position.y += sm * 0.09; f.rotation.z = (f === Rr ? 1 : -1) * sm * 0.6;
      if (P.hitT > 0) P.hitT -= dt;
    } else if (vm.userData.swing) { const p = vm.userData.swing; p.rotation.x = -0.3 - s * 1.7; p.rotation.z = (w.id === 'slap' ? 0 : -0.5) + s * 1.2; p.position.x = -s * 0.28; p.position.y = s * 0.05; }
  }
  // flying shell casings + muzzle flash in the view-model scene
  for (let i = shells.length - 1; i >= 0; i--) { const sh = shells[i]; sh.t += dt; sh.v.y -= 9 * dt; sh.m.position.addScaledVector(sh.v, dt); sh.m.rotation.x += dt * 18; sh.m.rotation.z += dt * 11; if (sh.t > 0.7) { vmScene.remove(sh.m); shells.splice(i, 1); } }
  if (vm.userData.spin) vm.userData.spin.rotation.z += dt * spin * 40;
  kickCD -= dt;
  if (kickT > 0) { kickT += dt / 0.42; if (kickT >= 1) kickT = 0; }
  kickLeg.visible = kickT > 0;
  if (kickT > 0) { const s = Math.sin(Math.min(1, kickT) * Math.PI); kickLeg.position.set(0.08, -0.95 + s * 0.8, -0.15); kickLeg.rotation.set(-1.1 + s * 1.05, 0, 0.12); }
  if (flash && flash.visible) { flash.userData.t -= dt; if (flash.userData.t <= 0) flash.visible = false; }

  renderer.clear();
  renderer.render(scene, camera);
  renderer.clearDepth();
  if (started) renderer.render(vmScene, vmCam);
}

// ---------------------------------------------------------------- go
for (let i = 0; i < 3; i++) animal('dog', rand(-30, 30), rand(15, 35));
for (let i = 0; i < 3; i++) animal('deer', rand(45, 66), rand(-55, 55));
for (let i = 0; i < 4; i++) animal('bunny', rand(-68, -48), rand(-60, -20));
for (let i = 0; i < 6; i++) { const a = rand(0, 6.28), r = rand(0, 8); animal('duck', -45 + Math.cos(a) * r, 48 + Math.sin(a) * r); }
for (const a of animals) if (!animalOk(a, a.g.position.x, a.g.position.z)) { for (let k = 0; k < 50; k++) { const x = rand(-68, 68), z = rand(-68, 68); if (animalOk(a, x, z)) { a.g.position.set(x, 0, z); break; } } }
spawnAll();
vmRoot.add(vms[cur]);
hud();
player.yaw = 0;
requestAnimationFrame(frame);
// debug/test hook
window.__park = { dummies, player, WEAPONS, resetAll, spawnInFront, selectWeapon: i => selectWeapon(i), fire: () => fire(), kick: () => doKick(), grab: () => grabRope(), drop: t => dropRope(t), get rope() { return rope; }, HZ, pools: () => pools.length, FACES, beamTick: dt => updateBeam(dt, true), healBurstAt: p => healBurst(p, 7), spawnBlood: (p, d, n, s) => spawnBlood(p, d, n, s), dbg: { camera, castDummies: (o, d, f) => castDummies(o, d, f), camDir: () => camDir() }, get kills() { return kills; } };
})();
