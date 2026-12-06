/* Tower of Anything - the arena: a round stone floor with two carved pedestals, high on a huge tower of floating
 * floors. Sky dome shader, cloud sea, fog, lights, 10 themed floors with props and distant scenery, ambient life,
 * and the climb between floors (the tower turns and drops away so the next floor comes into place).
 */
(function () {
  'use strict';
  const TOA = window.TOA;
  const U = TOA.U, G = TOA.G;

  const CORE_Z = -34, FLOOR_DY = 18, THETA = (Math.PI * 2) / 10, PED_X = 4.75, PED_H = 1.0, PLAT_R = 8.4;

  const THEMES = [
    null,
    { key: 'sunrise', name: 'Sunrise Cliffs', sky: { top: '#3f6fc6', mid: '#ffae7a', bot: '#ffdcb4', sun: '#fff0c8', dir: [-0.55, 0.1, -0.83], size: 0.035, stars: 0, neb: 0 },
      fog: ['#f2bd96', 38, 190], hemi: ['#ffd9b5', '#6b4f6e', 0.95], key: ['#ffd2a2', 2.1], rim: ['#ff8fc0', 1.3],
      stone: '#c9a983', dark: '#7a5f48', trim: '#e7b96a', rune: '#ffb347', cloud: '#fff1e2', shade: '#d98d8a', ambient: 'dust', props: ['banners', 'torches'], scenery: 'cliffs', opp: 1 },
    { key: 'garden', name: 'Cloud Garden', sky: { top: '#2a78de', mid: '#9fd3ff', bot: '#e8f6ff', sun: '#ffffff', dir: [0.45, 0.55, -0.7], size: 0.02, stars: 0, neb: 0 },
      fog: ['#c4e4ff', 40, 210], hemi: ['#e2f3ff', '#5f8a4a', 1.05], key: ['#fff7e6', 2.2], rim: ['#c4f2ff', 0.9],
      stone: '#e2dccb', dark: '#8f8a7a', trim: '#7fd06a', rune: '#5dff86', cloud: '#ffffff', shade: '#a9c8e8', ambient: 'petal', props: ['trees', 'flowers'], scenery: 'islands' },
    { key: 'crystal', name: 'Crystal Sky', sky: { top: '#130b38', mid: '#6b3fc9', bot: '#f08ad8', sun: '#ffe0ff', dir: [0.5, 0.32, -0.8], size: 0.05, stars: 0.6, neb: 0.35, nebCol: '#ff6ad5' },
      fog: ['#8656cc', 36, 175], hemi: ['#cbb2ff', '#2a1a4a', 0.95], key: ['#e8d8ff', 1.8], rim: ['#6af0ff', 1.6],
      stone: '#8d84b8', dark: '#463e6a', trim: '#bfa6ff', rune: '#7af4ff', cloud: '#e4ccff', shade: '#7a5ab8', ambient: 'sparkle', props: ['crystals'], scenery: 'spires' },
    { key: 'lava', name: 'Lava Forge', sky: { top: '#160604', mid: '#8a1e0a', bot: '#ff6a1a', sun: '#ff9a3a', dir: [-0.2, 0.04, -0.98], size: 0.08, stars: 0, neb: 0 },
      fog: ['#5e1a0c', 28, 150], hemi: ['#ff9a6a', '#200806', 0.8], key: ['#ffb27a', 1.7], rim: ['#ff4a12', 2.2],
      stone: '#4d3c37', dark: '#221816', trim: '#ff7a1a', rune: '#ff4a00', cloud: '#7a3626', shade: '#240a06', ambient: 'ember', props: ['lavafalls', 'braziers', 'anvils'], scenery: 'volcanoes' },
    { key: 'frozen', name: 'Frozen Peak', sky: { top: '#2f6fb8', mid: '#bfe4ff', bot: '#f2fbff', sun: '#ffffff', dir: [0.6, 0.22, -0.76], size: 0.025, stars: 0.15, neb: 0.5, nebCol: '#5dffb0', aurora: 1 },
      fog: ['#d2eaff', 36, 185], hemi: ['#eaf7ff', '#5a7090', 1.05], key: ['#f6fbff', 2.0], rim: ['#9fe8ff', 1.3],
      stone: '#bccddb', dark: '#6a7f94', trim: '#9fe8ff', rune: '#4fd2ff', cloud: '#ffffff', shade: '#9fb8d8', ambient: 'snow', props: ['icespikes', 'torches'], scenery: 'peaks' },
    { key: 'storm', name: 'Storm Spire', sky: { top: '#0c1222', mid: '#36465f', bot: '#5f6f86', sun: '#bcd0ff', dir: [0.2, 0.5, -0.8], size: 0.0, stars: 0, neb: 0.25, nebCol: '#7fd4ff' },
      fog: ['#2c384d', 26, 140], hemi: ['#8a9ab8', '#1a1a24', 0.75], key: ['#c8d4ff', 1.5], rim: ['#7fd4ff', 2.0],
      stone: '#5a6270', dark: '#2a2e36', trim: '#ffe94a', rune: '#7fd4ff', cloud: '#4c566b', shade: '#161c2a', ambient: 'rain', props: ['rods', 'torches'], scenery: 'stormspires', lightning: true },
    { key: 'neon', name: 'Neon Sky City', sky: { top: '#05030f', mid: '#2a0a4a', bot: '#ff2f9a', sun: '#ff6ad0', dir: [0, 0.09, -1], size: 0.11, stars: 0.5, neb: 0, stripes: 1 },
      fog: ['#3a0c4a', 32, 175], hemi: ['#a04aff', '#0a0418', 0.8], key: ['#d8b8ff', 1.4], rim: ['#41f0ff', 2.4],
      stone: '#2e2e40', dark: '#141420', trim: '#ff2fd6', rune: '#41f0ff', cloud: '#5a1a6a', shade: '#1a0628', ambient: 'pixel', props: ['neon', 'signs'], scenery: 'city' },
    { key: 'temple', name: 'Sunset Temple', sky: { top: '#3a2a6a', mid: '#ff7a3a', bot: '#ffcf6a', sun: '#ffe7a0', dir: [0.25, 0.06, -0.97], size: 0.07, stars: 0, neb: 0 },
      fog: ['#e8915a', 36, 185], hemi: ['#ffcf9a', '#5a2a3a', 1.0], key: ['#ffd09a', 2.1], rim: ['#ff6a3a', 1.5],
      stone: '#d9b48a', dark: '#8a5a3a', trim: '#ffd36a', rune: '#ffb000', cloud: '#ffd9b0', shade: '#c8607a', ambient: 'petal', props: ['columns', 'statues', 'lanterns'], scenery: 'pagodas' },
    { key: 'space', name: 'Edge of Space', sky: { top: '#000004', mid: '#050c30', bot: '#2a6aff', sun: '#ffffff', dir: [-0.7, 0.3, -0.65], size: 0.02, stars: 1, neb: 0.4, nebCol: '#6a5cff' },
      fog: ['#0a1030', 70, 320], hemi: ['#9ab8ff', '#0a0a1a', 0.6], key: ['#ffffff', 2.1], rim: ['#4ab0ff', 1.7],
      stone: '#767b88', dark: '#353946', trim: '#4ab0ff', rune: '#9fd8ff', cloud: '#000000', shade: '#000000', ambient: 'stars', props: ['satellites', 'rocks'], scenery: 'earth', noClouds: true },
    { key: 'void', name: 'The Void Crown', sky: { top: '#020005', mid: '#1a0630', bot: '#4a0a6a', sun: '#ff4df2', dir: [0, 0.3, -1], size: 0.0, stars: 0.4, neb: 1, nebCol: '#b04dff', swirl: 1 },
      fog: ['#16061f', 26, 150], hemi: ['#8a4aff', '#050008', 0.7], key: ['#d8b0ff', 1.5], rim: ['#ff4df2', 2.4],
      stone: '#2c2234', dark: '#120c18', trim: '#b04dff', rune: '#ff4df2', cloud: '#2a0a3a', shade: '#05000a', ambient: 'void', props: ['crown', 'obsidian', 'voidfire'], scenery: 'eye', boss: true },
  ];

  // ------------------------------------------------------------------ shaders
  const SKY_V = `varying vec3 vDir; void main(){ vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`;
  const SKY_F = `
    uniform vec3 uTop, uMid, uBot, uSun, uNebCol; uniform vec3 uSunDir; uniform float uSunSize, uStars, uTime, uDark, uFlash, uNeb, uSwirl, uAurora, uStripes;
    varying vec3 vDir;
    float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
    float noise(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f); return mix(mix(hash(i), hash(i+vec2(1,0)), f.x), mix(hash(i+vec2(0,1)), hash(i+vec2(1,1)), f.x), f.y); }
    float fbm(vec2 p){ float v = 0.0, a = 0.5; for (int i = 0; i < 5; i++){ v += a * noise(p); p *= 2.03; a *= 0.5; } return v; }
    void main(){
      vec3 d = normalize(vDir); float h = d.y;
      vec3 col = h > 0.0 ? mix(uMid, uTop, pow(smoothstep(0.0, 0.65, h), 0.75)) : mix(uMid, uBot, smoothstep(0.0, -0.3, h));
      col += uMid * 0.25 * exp(-abs(h) * 18.0);
      float sd = max(dot(d, normalize(uSunDir)), 0.0);
      if (uSunSize > 0.0) {
        float disk = smoothstep(1.0 - uSunSize * 0.12, 1.0 - uSunSize * 0.1, sd);
        if (uStripes > 0.0) { float yy = (d.y - uSunDir.y) * 90.0; disk *= step(0.0, sin(yy * 1.0 + uTime * 0.6) + 0.55 + (d.y - uSunDir.y) * 25.0); }
        col += uSun * (pow(sd, 9.0) * 0.45 + pow(sd, 60.0) * 0.6) + uSun * disk * 1.6;
      }
      vec2 sp = vec2(atan(d.z, d.x), asin(clamp(d.y, -1.0, 1.0)));
      if (uNeb > 0.0) {
        vec2 q = sp * vec2(2.0, 3.0);
        if (uSwirl > 0.0) { float r = length(d.xy - vec2(0.0, 0.25)); q += vec2(sin(r * 6.0 - uTime * 0.15), cos(r * 5.0 + uTime * 0.12)) * 1.2; }
        float n = fbm(q + vec2(uTime * 0.01, 0.0));
        float m = smoothstep(0.45, 0.85, n) * smoothstep(-0.1, 0.3, h);
        if (uAurora > 0.0) { float band = sin(sp.x * 5.0 + fbm(sp * 3.0 + uTime * 0.05) * 4.0 + uTime * 0.2); m = smoothstep(0.2, 1.0, band) * smoothstep(0.08, 0.3, h) * smoothstep(0.75, 0.35, h) * (0.6 + 0.4 * n); }
        col += uNebCol * m * uNeb * 0.9;
      }
      if (uStars > 0.0) {
        vec2 g = sp * 160.0; vec2 id = floor(g); vec2 f = fract(g) - 0.5; float r = hash(id);
        float st = step(0.985, r) * smoothstep(0.18, 0.0, length(f - (vec2(hash(id + 3.1), hash(id + 7.7)) - 0.5) * 0.6));
        st *= 0.6 + 0.4 * sin(uTime * 2.0 + r * 50.0);
        col += vec3(st) * uStars * smoothstep(-0.05, 0.25, h) * (1.0 + r);
      }
      col = mix(col, col * 0.12 + vec3(0.03, 0.0, 0.06), uDark);
      col *= 0.86;
      col += vec3(0.75, 0.82, 1.0) * uFlash;
      gl_FragColor = vec4(col, 1.0);
    }`;
  const SEA_V = `varying vec3 vW; void main(){ vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`;
  const SEA_F = `
    uniform vec3 uCol, uShade, uFog, uSun; uniform float uTime, uOpacity, uDark; uniform vec3 uCam;
    varying vec3 vW;
    float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
    float noise(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f); return mix(mix(hash(i), hash(i+vec2(1,0)), f.x), mix(hash(i+vec2(0,1)), hash(i+vec2(1,1)), f.x), f.y); }
    float fbm(vec2 p){ float v = 0.0, a = 0.5; for (int i = 0; i < 5; i++){ v += a * noise(p); p = p * 2.07 + vec2(1.7, 9.2); a *= 0.5; } return v; }
    void main(){
      vec2 p = vW.xz * 0.018 + vec2(uTime * 0.012, uTime * 0.004);
      float n = fbm(p); float n2 = fbm(p * 2.3 - vec2(uTime * 0.01, 0.0));
      float c = smoothstep(0.32, 0.75, n * 0.7 + n2 * 0.4);
      vec3 col = mix(uShade, uCol, c) + uSun * pow(c, 3.0) * 0.25;
      float dist = length(vW.xz - uCam.xz);
      float f = smoothstep(80.0, 520.0, dist);
      col = mix(col, uFog, f);
      col = mix(col, col * 0.15, uDark);
      gl_FragColor = vec4(col * 0.85, uOpacity * mix(0.55 + 0.45 * c, 1.0, f));
    }`;
  const LAVA_F = `
    uniform float uTime; varying vec2 vUv;
    float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
    float noise(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f); return mix(mix(hash(i), hash(i+vec2(1,0)), f.x), mix(hash(i+vec2(0,1)), hash(i+vec2(1,1)), f.x), f.y); }
    void main(){
      vec2 p = vec2(vUv.x * 6.0, vUv.y * 4.0 + uTime * 1.6);
      float n = noise(p) * 0.6 + noise(p * 2.7) * 0.4;
      vec3 col = mix(vec3(0.9, 0.12, 0.0), vec3(1.6, 0.9, 0.2), smoothstep(0.35, 0.8, n));
      col += vec3(1.6, 1.2, 0.5) * smoothstep(0.82, 0.95, n);
      float edge = smoothstep(0.0, 0.18, vUv.x) * smoothstep(1.0, 0.82, vUv.x);
      gl_FragColor = vec4(col, edge);
    }`;
  const ATMO_F = `
    uniform vec3 uColor; varying vec3 vN; varying vec3 vV;
    void main(){ float f = 1.0 - abs(dot(normalize(vN), normalize(vV))); gl_FragColor = vec4(uColor * pow(f, 3.0) * 1.6, pow(f, 2.0)); }`;
  const FRES_V = `varying vec3 vN; varying vec3 vV; void main(){ vec4 wp = modelMatrix * vec4(position,1.0); vN = normalize(mat3(modelMatrix) * normal); vV = normalize(cameraPosition - wp.xyz); gl_Position = projectionMatrix * viewMatrix * wp; }`;
  const UV_V = `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`;

  // ------------------------------------------------------------------ procedural textures
  function stoneTextures(th, seed) {
    const S = 1024, c = S / 2, r = U.rng(seed), noise = U.noise2(seed);
    const base = new THREE.Color(th.stone), dark = new THREE.Color(th.dark);
    const map = U.canvas(S, S, (g) => {
      g.fillStyle = U.css(dark); g.fillRect(0, 0, S, S);
      const rings = [0, 70, 150, 235, 320, 410, 512];
      for (let k = 0; k < rings.length - 1; k++) {
        const r0 = rings[k] + 3, r1 = rings[k + 1] - 3;
        const n = k === 0 ? 1 : Math.round((Math.PI * 2 * (r0 + r1) / 2) / 110);
        for (let s = 0; s < n; s++) {
          const a0 = (s / n) * Math.PI * 2 + 0.012 + k * 0.3, a1 = ((s + 1) / n) * Math.PI * 2 - 0.012 + k * 0.3;
          const l = 0.82 + r() * 0.3;
          const col = base.clone().multiplyScalar(l).lerp(dark, r() * 0.15);
          g.fillStyle = U.css(col);
          g.beginPath();
          if (k === 0) g.arc(c, c, r1, 0, Math.PI * 2); else { g.arc(c, c, r1, a0, a1); g.arc(c, c, r0, a1, a0, true); }
          g.closePath(); g.fill();
        }
      }
      // grain and wear
      const img = g.getImageData(0, 0, S, S), d = img.data;
      for (let y = 0; y < S; y += 1) for (let x = 0; x < S; x += 1) {
        const i = (y * S + x) * 4; const n = noise(x * 0.04, y * 0.04) * 0.6 + noise(x * 0.17, y * 0.17) * 0.4; const k = 0.82 + n * 0.32;
        d[i] = Math.min(255, d[i] * k); d[i + 1] = Math.min(255, d[i + 1] * k); d[i + 2] = Math.min(255, d[i + 2] * k);
      }
      g.putImageData(img, 0, 0);
      // cracks
      g.strokeStyle = 'rgba(0,0,0,0.25)'; g.lineWidth = 1.5;
      for (let k = 0; k < 40; k++) { let x = r() * S, y = r() * S; g.beginPath(); g.moveTo(x, y); for (let s = 0; s < 6; s++) { x += (r() - 0.5) * 40; y += (r() - 0.5) * 40; g.lineTo(x, y); } g.stroke(); }
    });
    const emi = U.canvas(S, S, (g) => {
      g.fillStyle = '#000'; g.fillRect(0, 0, S, S);
      g.strokeStyle = '#fff'; g.fillStyle = '#fff'; g.shadowColor = '#fff'; g.shadowBlur = 12;
      g.lineWidth = 6; g.beginPath(); g.arc(c, c, 150, 0, Math.PI * 2); g.stroke();
      g.lineWidth = 3; g.beginPath(); g.arc(c, c, 128, 0, Math.PI * 2); g.stroke();
      g.lineWidth = 4; g.beginPath(); g.arc(c, c, 470, 0, Math.PI * 2); g.stroke();
      g.font = 'bold 22px serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
      const runes = 'ᚠᚢᚦᚨᚱᚲᚷᚹᚺᚾᛁᛃᛇᛈᛉᛊᛏᛒᛖᛗ';
      for (let k = 0; k < 20; k++) { const a = (k / 20) * Math.PI * 2; g.save(); g.translate(c + Math.cos(a) * 139, c + Math.sin(a) * 139); g.rotate(a + Math.PI / 2); g.fillText(runes[k], 0, 0); g.restore(); }
      // a tower glyph in the middle
      g.lineWidth = 5; g.beginPath(); g.moveTo(c - 40, c + 60); g.lineTo(c - 22, c - 50); g.lineTo(c, c - 80); g.lineTo(c + 22, c - 50); g.lineTo(c + 40, c + 60); g.closePath(); g.stroke();
      for (let k = 0; k < 3; k++) { g.beginPath(); g.moveTo(c - 34 + k * 4, c + 30 - k * 30); g.lineTo(c + 34 - k * 4, c + 30 - k * 30); g.stroke(); }
      // dashed inner rim
      g.lineWidth = 5; for (let k = 0; k < 48; k++) { const a = (k / 48) * Math.PI * 2; g.beginPath(); g.arc(c, c, 452, a, a + 0.07); g.stroke(); }
    });
    const side = U.canvas(512, 128, (g) => {
      g.fillStyle = U.css(dark); g.fillRect(0, 0, 512, 128);
      for (let row = 0; row < 3; row++) for (let k = 0; k < 8; k++) { const x = k * 64 + (row % 2) * 32, y = row * 42 + 2; g.fillStyle = U.css(base.clone().multiplyScalar(0.7 + r() * 0.25)); g.fillRect(x + 2, y, 60, 38); }
    });
    const t1 = new THREE.CanvasTexture(map), t2 = new THREE.CanvasTexture(emi), t3 = new THREE.CanvasTexture(side);
    t1.anisotropy = t2.anisotropy = 8; t3.wrapS = THREE.RepeatWrapping; t3.repeat.set(10, 1);
    return { map: t1, emi: t2, side: t3 };
  }
  function windowTex() {
    const t = U.canvasTex(256, 256, (g) => {
      g.fillStyle = '#777'; g.fillRect(0, 0, 256, 256);
      const r = U.rng(5);
      for (let y = 0; y < 2; y++) for (let x = 0; x < 2; x++) {
        g.fillStyle = 'rgba(0,0,0,0.25)'; g.fillRect(x * 128 + 2, y * 128 + 2, 124, 124);
        g.fillStyle = '#8a8a8a'; g.fillRect(x * 128 + 6, y * 128 + 6, 116, 116);
      }
      g.fillStyle = '#222'; g.beginPath(); g.moveTo(108, 210); g.lineTo(108, 150); g.arc(128, 150, 20, Math.PI, 0); g.lineTo(148, 210); g.fill();
      for (let k = 0; k < 30; k++) { g.fillStyle = 'rgba(0,0,0,' + (r() * 0.15) + ')'; g.fillRect(r() * 256, r() * 256, 30, 6); }
    });
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    return t;
  }
  function windowGlowTex() {
    const t = U.canvasTex(256, 256, (g) => { g.fillStyle = '#000'; g.fillRect(0, 0, 256, 256); g.fillStyle = '#fff'; g.beginPath(); g.moveTo(112, 206); g.lineTo(112, 152); g.arc(128, 152, 16, Math.PI, 0); g.lineTo(144, 206); g.fill(); });
    t.wrapS = t.wrapT = THREE.RepeatWrapping; return t;
  }
  function cloudTex() {
    return U.canvasTex(256, 128, (g) => {
      const r = U.rng(42);
      for (let k = 0; k < 26; k++) {
        const x = 40 + r() * 176, y = 70 + (r() - 0.5) * 30 - Math.sin(((x - 40) / 176) * Math.PI) * 22, rr = 18 + r() * 26;
        const gr = g.createRadialGradient(x, y - rr * 0.3, 0, x, y, rr); gr.addColorStop(0, 'rgba(255,255,255,0.9)'); gr.addColorStop(0.6, 'rgba(245,245,250,0.5)'); gr.addColorStop(1, 'rgba(230,230,240,0)');
        g.fillStyle = gr; g.fillRect(0, 0, 256, 128);
      }
    });
  }
  function earthTex() {
    const noise = U.noise2(77);
    return U.canvasTex(1024, 512, (g, w, h) => {
      const img = g.createImageData(w, h), d = img.data;
      for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
        const n = noise(x * 0.012, y * 0.02) * 0.6 + noise(x * 0.05, y * 0.07) * 0.3 + noise(x * 0.2, y * 0.2) * 0.1;
        const cl = noise(x * 0.03 + 50, y * 0.06) * 0.7 + noise(x * 0.11, y * 0.15) * 0.3;
        let r, gg, b;
        if (n > 0.55) { const t = (n - 0.55) * 3; r = 60 + t * 90; gg = 120 + t * 40; b = 50 + t * 20; if (n > 0.72) { r = 150; gg = 125; b = 85; } }
        else { const t = n / 0.55; r = 10 + t * 20; gg = 50 + t * 70; b = 120 + t * 90; }
        const lat = Math.abs(y / h - 0.5) * 2; if (lat > 0.82) { r = gg = b = 235; }
        const c = Math.max(0, (cl - 0.55) * 3); r = r + (255 - r) * Math.min(1, c); gg = gg + (255 - gg) * Math.min(1, c); b = b + (255 - b) * Math.min(1, c);
        const i = (y * w + x) * 4; d[i] = r; d[i + 1] = gg; d[i + 2] = b; d[i + 3] = 255;
      }
      g.putImageData(img, 0, 0);
    });
  }
  function bannerTex(col, trim) {
    return U.canvasTex(128, 320, (g) => {
      g.fillStyle = col; g.beginPath(); g.moveTo(0, 0); g.lineTo(128, 0); g.lineTo(128, 300); g.lineTo(64, 260); g.lineTo(0, 300); g.closePath(); g.fill();
      g.strokeStyle = trim; g.lineWidth = 8; g.stroke();
      g.fillStyle = trim; g.beginPath(); g.moveTo(44, 190); g.lineTo(54, 90); g.lineTo(64, 70); g.lineTo(74, 90); g.lineTo(84, 190); g.closePath(); g.fill();
      g.fillStyle = col; for (let k = 0; k < 3; k++) g.fillRect(50 + k * 2, 110 + k * 26, 28 - k * 4, 6);
    });
  }
  function signTex(text, col) { return U.textTex(text, { w: 512, h: 160, size: 96, color: '#fff', glow: col, blur: 30, font: '"Trebuchet MS", system-ui, sans-serif' }); }
  function eyeTex() {
    return U.canvasTex(512, 256, (g) => {
      g.strokeStyle = '#fff'; g.fillStyle = '#fff'; g.shadowColor = '#fff'; g.shadowBlur = 24; g.lineWidth = 10;
      g.beginPath(); g.moveTo(20, 128); g.quadraticCurveTo(256, -40, 492, 128); g.quadraticCurveTo(256, 296, 20, 128); g.stroke();
      const gr = g.createRadialGradient(256, 128, 10, 256, 128, 80); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.5, 'rgba(255,255,255,0.5)'); gr.addColorStop(1, 'rgba(255,255,255,0.05)');
      g.fillStyle = gr; g.beginPath(); g.arc(256, 128, 78, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#000'; g.beginPath(); g.ellipse(256, 128, 14, 60, 0, 0, Math.PI * 2); g.fill();
    });
  }

  // ------------------------------------------------------------------ geometry helpers
  function pedestalGeo() {
    const pts = [[0, 0], [1.12, 0], [1.12, 0.12], [1.02, 0.18], [0.98, 0.22], [0.78, 0.3], [0.7, 0.36], [0.66, 0.62], [0.7, 0.66], [0.82, 0.74], [0.95, 0.8], [1.02, 0.86], [1.02, 0.96], [0.98, 1.0], [0, 1.0]];
    const g = new THREE.LatheGeometry(pts.map((p) => new THREE.Vector2(p[0], p[1] * PED_H)), 40);
    g.computeVertexNormals(); return g;
  }
  function rockUnderGeo(r, h, seed, seg) {
    const g = new THREE.ConeGeometry(r, h, seg || 28, 7, true);
    g.rotateX(Math.PI); g.translate(0, -h / 2, 0);
    const pos = g.attributes.position, rnd = U.rng(seed), n = U.noise2(seed);
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i);
      const a = Math.atan2(z, x), k = 1 + (n(a * 3 + 10, y * 0.6 + 10) - 0.5) * 0.55 + (rnd() - 0.5) * 0.08;
      const top = y > -0.01 ? 1 : k;
      pos.setXYZ(i, x * top, y * (1 + (n(a * 5, 3) - 0.5) * 0.25 * (y < -0.01 ? 1 : 0)), z * top);
    }
    const ng = g.toNonIndexed(); g.dispose(); ng.computeVertexNormals(); return ng;
  }

  // ------------------------------------------------------------------ the arena
  function Arena(scene, renderer, fx, camera, quality) {
    G.init();
    this.scene = scene; this.renderer = renderer; this.fx = fx; this.camera = camera; this.q = quality || 2;
    this.time = 0; this.floor = 1; this.theme = THEMES[1];
    // sky
    this.skyU = {
      uTop: { value: new THREE.Color() }, uMid: { value: new THREE.Color() }, uBot: { value: new THREE.Color() }, uSun: { value: new THREE.Color() }, uNebCol: { value: new THREE.Color() },
      uSunDir: { value: new THREE.Vector3(0, 0.2, -1) }, uSunSize: { value: 0 }, uStars: { value: 0 }, uTime: { value: 0 }, uDark: { value: 0 }, uFlash: { value: 0 }, uNeb: { value: 0 }, uSwirl: { value: 0 }, uAurora: { value: 0 }, uStripes: { value: 0 },
    };
    this.sky = new THREE.Mesh(new THREE.SphereGeometry(900, 48, 24), new THREE.ShaderMaterial({ uniforms: this.skyU, vertexShader: SKY_V, fragmentShader: SKY_F, side: THREE.BackSide, depthWrite: false, fog: false }));
    this.sky.frustumCulled = false; this.sky.renderOrder = -10; scene.add(this.sky);
    // cloud sea
    this.seaU = { uCol: { value: new THREE.Color() }, uShade: { value: new THREE.Color() }, uFog: { value: new THREE.Color() }, uSun: { value: new THREE.Color() }, uTime: { value: 0 }, uOpacity: { value: 1 }, uDark: { value: 0 }, uCam: { value: new THREE.Vector3() } };
    this.sea = new THREE.Mesh(new THREE.PlaneGeometry(2400, 2400, 1, 1), new THREE.ShaderMaterial({ uniforms: this.seaU, vertexShader: SEA_V, fragmentShader: SEA_F, transparent: true, depthWrite: false, fog: false }));
    this.sea.rotation.x = -Math.PI / 2; this.sea.position.y = -46; this.sea.renderOrder = -5; scene.add(this.sea);
    this.seaBase = -46; this.seaOff = 0;
    // cloud puffs
    this.cloudTex = cloudTex();
    this.puffs = [];
    for (let i = 0; i < 26; i++) {
      const m = new THREE.SpriteMaterial({ map: this.cloudTex, transparent: true, depthWrite: false, color: 0xffffff, opacity: 0.9 });
      const s = new THREE.Sprite(m);
      const far = i < 16;
      const a = U.rr(-1.2, 1.2), d = far ? U.rr(90, 220) : U.rr(30, 70);
      s.position.set(Math.sin(a) * d, far ? U.rr(-40, 25) : U.rr(-30, -8), -Math.cos(a) * d + (far ? 0 : U.rr(-10, 20)));
      const sc = far ? U.rr(40, 90) : U.rr(14, 30); s.scale.set(sc, sc * 0.5, 1);
      s.userData = { v: U.rr(0.5, 1.6) * (far ? 1 : 1.5), baseY: s.position.y };
      s.renderOrder = -4; scene.add(s); this.puffs.push(s);
    }
    // lights
    this.hemi = new THREE.HemisphereLight(0xffffff, 0x444444, 1); scene.add(this.hemi);
    this.key = new THREE.DirectionalLight(0xffffff, 2);
    this.key.position.set(-7, 14, 11); this.key.target.position.set(0, 0, 0);
    this.key.castShadow = this.q > 0;
    const sm = this.q >= 2 ? 2048 : 1024;
    this.key.shadow.mapSize.set(sm, sm);
    const sc = this.key.shadow.camera; sc.left = -11; sc.right = 11; sc.top = 9; sc.bottom = -6; sc.near = 1; sc.far = 50;
    this.key.shadow.bias = -0.0005; this.key.shadow.normalBias = 0.02;
    scene.add(this.key); scene.add(this.key.target);
    this.rim = new THREE.DirectionalLight(0xffffff, 1); this.rim.position.set(6, 6, -12); scene.add(this.rim);
    this.torchLights = [];
    for (let i = 0; i < 4; i++) { const l = new THREE.PointLight(0xffaa55, 0, 14, 2); scene.add(l); this.torchLights.push({ light: l, base: 0, phase: Math.random() * 10 }); }
    scene.fog = new THREE.Fog(0xffffff, 30, 180);
    // tower
    this.pivot = new THREE.Group(); this.pivot.position.set(0, 0, CORE_Z); scene.add(this.pivot);
    this.towerBag = new U.Bag();
    this.winTex = this.towerBag.add(windowTex()); this.winGlow = this.towerBag.add(windowGlowTex());
    this.winTex.repeat.set(10, 66); this.winGlow.repeat.set(10, 66);
    this.coreMat = this.towerBag.add(new THREE.MeshStandardMaterial({ map: this.winTex, emissiveMap: this.winGlow, emissive: 0xffaa55, emissiveIntensity: 0.9, roughness: 0.9, color: 0xffffff }));
    const core = new THREE.Mesh(this.towerBag.add(new THREE.CylinderGeometry(4.6, 4.6, 594, 40, 1, true)), this.coreMat);
    core.position.y = -150; this.pivot.add(core); this.core = core;
    this.ringMat = this.towerBag.add(new THREE.MeshStandardMaterial({ color: 0x888888, emissive: 0xffaa55, emissiveIntensity: 1.2, roughness: 0.4, metalness: 0.6 }));
    this.rings = [];
    const ringGeo = this.towerBag.add(new THREE.TorusGeometry(4.85, 0.32, 10, 64));
    for (let k = -8; k <= 6; k++) { const r = new THREE.Mesh(ringGeo, this.ringMat); r.rotation.x = Math.PI / 2; r.position.y = k * FLOOR_DY - 1.5; this.pivot.add(r); this.rings.push(r); }
    this.slots = {}; this.lower = []; this.current = null; this.next = null; this.climb = null;
    this.ambientT = 0; this.flashT = 0; this.lightningT = 3; this.dark = 0; this.darkTarget = 0;
    this.pedMarkers = [];
    this.setFloor(1);
  }
  Arena.THEMES = THEMES; Arena.PED_X = PED_X; Arena.PED_H = PED_H;

  Arena.prototype.slot = function (k) {
    const s = new THREE.Group(); s.rotation.y = THETA * k; s.position.y = FLOOR_DY * k; this.pivot.add(s); return s;
  };

  // ---- the full, detailed floor
  Arena.prototype.buildFloor = function (n, k) {
    const th = THEMES[n];
    const bag = new U.Bag();
    const slot = this.slot(k);
    const root = new THREE.Group(); root.position.z = -CORE_Z; slot.add(root);
    const parts = []; const anim = [];
    const add = (obj, delay) => { root.add(obj); parts.push({ obj, s: obj.scale.clone(), d: delay || 0 }); return obj; };
    const tex = stoneTextures(th, 100 + n * 17);
    bag.add(tex.map); bag.add(tex.emi); bag.add(tex.side);
    const runeCol = new THREE.Color(th.rune);
    const topMat = bag.add(new THREE.MeshStandardMaterial({ map: tex.map, emissiveMap: tex.emi, emissive: runeCol, emissiveIntensity: 1.1, roughness: 0.88, metalness: 0.05 }));
    const sideMat = bag.add(new THREE.MeshStandardMaterial({ map: tex.side, roughness: 0.9, color: 0xdddddd }));
    const rockMat = bag.add(new THREE.MeshStandardMaterial({ color: new THREE.Color(th.dark).multiplyScalar(0.9), roughness: 0.95, flatShading: true }));
    const trimMat = bag.add(new THREE.MeshStandardMaterial({ color: th.trim, roughness: 0.3, metalness: 0.85, emissive: th.trim, emissiveIntensity: 0.15 }));
    const runeMat = bag.add(new THREE.MeshBasicMaterial({ color: runeCol.clone().multiplyScalar(1.6), toneMapped: false }));
    const plat = new THREE.Group();
    const top = new THREE.Mesh(bag.add(new THREE.CircleGeometry(PLAT_R, 72)), topMat); top.rotation.x = -Math.PI / 2; top.receiveShadow = true; plat.add(top);
    const side = new THREE.Mesh(bag.add(new THREE.CylinderGeometry(PLAT_R, PLAT_R - 0.15, 1.3, 72, 1, true)), sideMat); side.position.y = -0.65; side.receiveShadow = true; plat.add(side);
    const rim = new THREE.Mesh(bag.add(new THREE.TorusGeometry(PLAT_R + 0.02, 0.16, 8, 120)), trimMat); rim.rotation.x = Math.PI / 2; rim.position.y = 0.0; plat.add(rim);
    const glowRing = new THREE.Mesh(bag.add(new THREE.TorusGeometry(PLAT_R + 0.04, 0.05, 6, 120)), runeMat); glowRing.rotation.x = Math.PI / 2; glowRing.position.y = -0.75; plat.add(glowRing);
    const under = new THREE.Mesh(bag.add(rockUnderGeo(PLAT_R - 0.1, 11, n * 13 + 3)), rockMat); under.position.y = -1.3; under.castShadow = false; plat.add(under);
    // hanging glow crystals under the rock
    for (let i = 0; i < 6; i++) { const a = (i / 6) * Math.PI * 2 + 0.3; const c = new THREE.Mesh(G.octa, runeMat); c.position.set(Math.cos(a) * 5.5, -3.5 - (i % 3), Math.sin(a) * 5.5); c.scale.set(0.35, 1.2, 0.35); plat.add(c); }
    // bridge to the core
    const bridge = new THREE.Mesh(G.box, sideMat); bridge.position.set(0, -0.9, -18.5); bridge.scale.set(3.4, 1.4, 22); bridge.receiveShadow = true; plat.add(bridge);
    const bridgeUnder = new THREE.Mesh(G.cone6, rockMat); bridgeUnder.position.set(0, -2.4, -18.5); bridgeUnder.rotation.set(Math.PI / 2, 0, 0); bridgeUnder.scale.set(1.6, 22, 1.0); plat.add(bridgeUnder);
    add(plat, 0);
    // pedestals
    const pg = bag.add(pedestalGeo());
    const pedMat = bag.add(new THREE.MeshStandardMaterial({ color: new THREE.Color(th.stone).multiplyScalar(1.05), roughness: 0.7, metalness: 0.08 }));
    const markers = [];
    [0, 1].forEach((sd) => {
      const pd = new THREE.Group(); pd.position.set(sd === 0 ? -PED_X : PED_X, 0, 0);
      const m = new THREE.Mesh(pg, pedMat); m.castShadow = true; m.receiveShadow = true; pd.add(m);
      const band = new THREE.Mesh(G.torus, trimMat); band.rotation.x = Math.PI / 2; band.scale.set(0.69, 0.69, 1.4); band.position.y = 0.49; pd.add(band);
      const pc = new THREE.Color(sd === 0 ? '#36d6ff' : '#ff5a3a').multiplyScalar(1.6);
      const ringM = bag.add(new THREE.MeshBasicMaterial({ color: pc, transparent: true, opacity: 0.95, toneMapped: false }));
      const ring = new THREE.Mesh(G.ringFlat, ringM); ring.scale.set(0.98, 1, 0.98); ring.position.y = PED_H + 0.012; pd.add(ring);
      const ring2 = new THREE.Mesh(G.ringFlat, ringM); ring2.scale.set(0.7, 1, 0.7); ring2.position.y = PED_H + 0.012; pd.add(ring2);
      for (let i = 0; i < 4; i++) { const a = (i / 4) * Math.PI * 2 + Math.PI / 4; const gem = new THREE.Mesh(G.octa, ringM); gem.position.set(Math.cos(a) * 0.72, 0.5, Math.sin(a) * 0.72); gem.scale.set(0.08, 0.14, 0.08); pd.add(gem); }
      const mk = new THREE.Object3D(); mk.position.set(0, PED_H, 0); pd.add(mk); markers[sd] = mk;
      anim.push((t) => { ring.rotation.y = t * 0.4 * (sd ? -1 : 1); ring2.rotation.y = -t * 0.6; ringM.opacity = 0.75 + Math.sin(t * 3 + sd) * 0.2; });
      add(pd, 0.15);
    });
    const ctx = { th, n, bag, root, add, anim, trimMat, runeMat, rockMat, sideMat, pedMat, topMat, lights: [], ambient: th.ambient };
    for (const p of th.props) if (PROPS[p]) PROPS[p](ctx, this);
    if (SCENERY[th.scenery]) SCENERY[th.scenery](ctx, this);
    root.traverse((o) => { if (o.isMesh) o.frustumCulled = o.frustumCulled !== false; });
    return { n, th, slot, root, parts, anim, bag, markers, lights: ctx.lights, topMat, tick: ctx.tick || null };
  };

  // decorative lower/upper floors (cheap)
  Arena.prototype.buildSimple = function (n, k) {
    const th = THEMES[Math.max(1, Math.min(10, n))];
    const bag = new U.Bag(); const slot = this.slot(k);
    const root = new THREE.Group(); root.position.z = -CORE_Z; slot.add(root);
    const top = bag.add(new THREE.MeshStandardMaterial({ color: th.stone, roughness: 0.9, emissive: th.rune, emissiveIntensity: 0.05 }));
    const rock = bag.add(new THREE.MeshStandardMaterial({ color: th.dark, roughness: 1, flatShading: true }));
    const glow = bag.add(new THREE.MeshBasicMaterial({ color: new THREE.Color(th.rune).multiplyScalar(1.4), toneMapped: false }));
    const p = new THREE.Mesh(G.cyl, top); p.scale.set(PLAT_R, 1.3, PLAT_R); p.position.y = -0.65; root.add(p);
    const u = new THREE.Mesh(bag.add(rockUnderGeo(PLAT_R - 0.1, 11, n * 13 + 3, 16)), rock); u.position.y = -1.3; root.add(u);
    const r = new THREE.Mesh(bag.add(new THREE.TorusGeometry(PLAT_R, 0.07, 6, 80)), glow); r.rotation.x = Math.PI / 2; r.position.y = -0.4; root.add(r);
    const b = new THREE.Mesh(G.box, rock); b.position.set(0, -0.9, -18.5); b.scale.set(3.4, 1.4, 22); root.add(b);
    for (const sd of [-1, 1]) { const pd = new THREE.Mesh(G.cyl, top); pd.scale.set(0.9, 1, 0.9); pd.position.set(sd * PED_X, 0.5, 0); root.add(pd); }
    return { n, slot, root, bag };
  };

  Arena.prototype.disposeBuild = function (b) {
    if (!b) return;
    if (b.cleanup) b.cleanup.forEach((f) => f());
    b.slot.parent && b.slot.parent.remove(b.slot);
    b.bag.dispose();
  };

  Arena.prototype.setFloor = function (n) {
    n = Math.max(1, Math.min(10, n | 0));
    this.climb = null;
    this.disposeBuild(this.current); this.disposeBuild(this.next); this.next = null;
    for (const l of this.lower) this.disposeBuild(l); this.lower = [];
    this.pivot.position.set(0, 0, CORE_Z); this.pivot.rotation.set(0, 0, 0);
    this.floor = n; this.theme = THEMES[n];
    this.current = this.buildFloor(n, 0);
    for (let k = 1; k <= 3; k++) if (n - k >= 1) this.lower.push(this.buildSimple(n - k, -k));
    if (n < 10) this.lower.push(this.buildSimple(n + 1, 1));
    this.applyTheme(this.theme, this.theme, 1);
    this.applyLights(this.current);
    this.fx.add.clear(); this.fx.norm.clear();
  };

  const _ca = new THREE.Color(), _cb = new THREE.Color();
  function lerpHex(target, a, b, t) { _ca.set(a); _cb.set(b); target.copy(_ca).lerp(_cb, t); }
  Arena.prototype.applyTheme = function (A, B, t) {
    const U2 = this.skyU;
    lerpHex(U2.uTop.value, A.sky.top, B.sky.top, t); lerpHex(U2.uMid.value, A.sky.mid, B.sky.mid, t); lerpHex(U2.uBot.value, A.sky.bot, B.sky.bot, t); lerpHex(U2.uSun.value, A.sky.sun, B.sky.sun, t);
    lerpHex(U2.uNebCol.value, A.sky.nebCol || '#000000', B.sky.nebCol || '#000000', t);
    U2.uSunDir.value.set(U.lerp(A.sky.dir[0], B.sky.dir[0], t), U.lerp(A.sky.dir[1], B.sky.dir[1], t), U.lerp(A.sky.dir[2], B.sky.dir[2], t));
    U2.uSunSize.value = U.lerp(A.sky.size, B.sky.size, t); U2.uStars.value = U.lerp(A.sky.stars, B.sky.stars, t); U2.uNeb.value = U.lerp(A.sky.neb, B.sky.neb, t);
    U2.uSwirl.value = U.lerp(A.sky.swirl || 0, B.sky.swirl || 0, t); U2.uAurora.value = t < 0.5 ? (A.sky.aurora || 0) : (B.sky.aurora || 0); U2.uStripes.value = t < 0.5 ? (A.sky.stripes || 0) : (B.sky.stripes || 0);
    lerpHex(this.scene.fog.color, A.fog[0], B.fog[0], t);
    this.scene.fog.near = U.lerp(A.fog[1], B.fog[1], t); this.scene.fog.far = U.lerp(A.fog[2], B.fog[2], t);
    lerpHex(this.hemi.color, A.hemi[0], B.hemi[0], t); lerpHex(this.hemi.groundColor, A.hemi[1], B.hemi[1], t); this.hemi.intensity = U.lerp(A.hemi[2], B.hemi[2], t);
    lerpHex(this.key.color, A.key[0], B.key[0], t); this.key.intensity = this.keyBase = U.lerp(A.key[1], B.key[1], t);
    lerpHex(this.rim.color, A.rim[0], B.rim[0], t); this.rim.intensity = U.lerp(A.rim[1], B.rim[1], t);
    lerpHex(this.seaU.uCol.value, A.cloud, B.cloud, t); lerpHex(this.seaU.uShade.value, A.shade, B.shade, t); this.seaU.uFog.value.copy(this.scene.fog.color); this.seaU.uSun.value.copy(U2.uSun.value);
    this.seaU.uOpacity.value = U.lerp(A.noClouds ? 0 : 1, B.noClouds ? 0 : 1, t);
    this.hemiBase = this.hemi.intensity;
    lerpHex(this.coreMat.color, A.stone, B.stone, t); lerpHex(this.coreMat.emissive, A.rune, B.rune, t); lerpHex(this.ringMat.color, A.trim, B.trim, t); lerpHex(this.ringMat.emissive, A.rune, B.rune, t);
    for (const p of this.puffs) { lerpHex(p.material.color, A.cloud, B.cloud, t); p.material.opacity = U.lerp(A.noClouds ? 0 : 0.85, B.noClouds ? 0 : 0.85, t); p.visible = p.material.opacity > 0.01; }
    const bright = (c) => (c.r + c.g + c.b) / 3;
    this.skyBright = bright(U2.uMid.value);
  };
  Arena.prototype.applyLights = function (b) {
    for (let i = 0; i < 4; i++) { const tl = this.torchLights[i], L = b && b.lights[i]; if (L) { tl.light.color.set(L.color); tl.base = L.intensity; tl.light.distance = L.dist || 12; tl.local = L.pos; tl.build = b; } else { tl.base = 0; tl.light.intensity = 0; tl.build = null; } }
  };

  // world position of a pedestal top on the current floor (or on the next floor during a climb)
  Arena.prototype.pedestal = function (side, out, which) {
    const b = which === 'next' ? this.next : this.current;
    if (!b) return out.set(side === 0 ? -PED_X : PED_X, PED_H, 0);
    this.pivot.updateMatrixWorld(true);
    out.set(0, 0, 0); return b.markers[side].localToWorld(out);
  };

  // ---- the climb: the tower turns and drops so the next floor arrives; returns false if already at the top
  Arena.prototype.startClimb = function (n, dur) {
    n = Math.max(1, Math.min(10, n));
    // replace the simple placeholder above with the real floor
    const idx = this.lower.findIndex((l) => l.slot.position.y > 0);
    if (idx >= 0) { this.disposeBuild(this.lower[idx]); this.lower.splice(idx, 1); }
    this.next = this.buildFloor(n, 1);
    for (const p of this.next.parts) p.obj.scale.set(0.001, 0.001, 0.001);
    this.climb = { n, t: 0, dur: dur || 5, from: this.theme, to: THEMES[n] };
  };
  Arena.prototype.climbProgress = function () { return this.climb ? Math.min(1, this.climb.t / this.climb.dur) : 1; };
  Arena.prototype.finishClimb = function () {
    const c = this.climb; if (!c) return;
    // move the new floor into slot 0, drop the old one into the simple stack
    const old = this.current; const nf = this.next;
    this.disposeBuild(old);
    for (const l of this.lower) this.disposeBuild(l); this.lower = [];
    this.pivot.position.set(0, 0, CORE_Z); this.pivot.rotation.set(0, 0, 0);
    nf.slot.rotation.y = 0; nf.slot.position.y = 0;
    for (const p of nf.parts) p.obj.scale.copy(p.s);
    this.current = nf; this.next = null; this.floor = c.n; this.theme = c.to; this.climb = null;
    for (let k = 1; k <= 3; k++) if (c.n - k >= 1) this.lower.push(this.buildSimple(c.n - k, -k));
    if (c.n < 10) this.lower.push(this.buildSimple(c.n + 1, 1));
    this.applyTheme(this.theme, this.theme, 1); this.applyLights(this.current);
    this.seaOff -= FLOOR_DY;
  };

  const _w = new THREE.Vector3();
  Arena.prototype.update = function (dt, cam) {
    this.time += dt; const t = this.time;
    this.skyU.uTime.value = t; this.seaU.uTime.value = t; this.seaU.uCam.value.copy(cam.position);
    // climb motion
    let drop = 0;
    if (this.climb) {
      const c = this.climb; c.t += dt; const u = Math.min(1, c.t / c.dur);
      const e = U.easeInOut(U.clamp((u - 0.18) / 0.72, 0, 1));
      this.pivot.position.y = -FLOOR_DY * e; this.pivot.rotation.y = -THETA * e; drop = FLOOR_DY * e;
      this.applyTheme(c.from, c.to, U.smooth((u - 0.25) / 0.55));
      // the next floor builds itself in
      const bu = U.clamp((u - 0.2) / 0.65, 0, 1);
      for (let i = 0; i < this.next.parts.length; i++) {
        const p = this.next.parts[i]; const d = Math.min(0.55, p.d + (i / this.next.parts.length) * 0.4);
        const k = U.easeOutBack(U.clamp((bu - d) / 0.35, 0, 1));
        p.obj.scale.set(Math.max(0.001, p.s.x * k), Math.max(0.001, p.s.y * k), Math.max(0.001, p.s.z * k));
      }
    }
    // the far clouds and the cloud sea scroll with the climb (camera rising), then drift back
    this.seaOff = U.damp(this.seaOff, 0, 0.08, dt);
    this.sea.position.y = this.seaBase - drop + this.seaOff;
    for (const p of this.puffs) { p.position.x += p.userData.v * dt; if (p.position.x > 240) p.position.x = -240; p.position.y = p.userData.baseY - drop * 0.6 + this.seaOff * 0.6; }
    // cosmic darkening
    this.dark = U.damp(this.dark, this.darkTarget, 3, dt);
    this.skyU.uDark.value = this.dark * 0.85; this.seaU.uDark.value = this.dark * 0.7;
    this.hemi.intensity = (this.hemiBase || 1) * (1 - this.dark * 0.55) + this.flashT * 2.5;
    // lightning flash decay
    this.flashT = Math.max(0, this.flashT - dt * 3.5);
    this.skyU.uFlash.value = this.flashT * 0.6;
    if (this.theme.lightning && !this.climb) {
      this.lightningT -= dt;
      if (this.lightningT <= 0) { this.lightningT = U.rr(2.5, 6); this.strike(); }
    }
    // torch flicker
    for (const tl of this.torchLights) {
      if (!tl.base || !tl.build) { tl.light.intensity = 0; continue; }
      _w.copy(tl.local); tl.build.root.localToWorld(_w); tl.light.position.copy(_w);
      tl.light.intensity = tl.base * (0.8 + Math.sin(t * 13 + tl.phase) * 0.1 + Math.sin(t * 7.3 + tl.phase * 2) * 0.1);
    }
    const builds = [this.current, this.next];
    for (const b of builds) if (b) { for (const f of b.anim) f(t, dt, b); }
    this.emitAmbient(dt);
  };
  Arena.prototype.strike = function () {
    this.flashT = 1;
    const fx = this.fx; const x = U.rr(-60, 60), z = U.rr(-140, -70), top = 70;
    // a distant bolt from glow cylinders
    let px = x, py = top, pz = z;
    const c = new THREE.Color(0.8, 0.9, 1.0);
    const segs = [];
    for (let i = 0; i < 7; i++) {
      const nx = px + U.rr(-6, 6), ny = py - 14, nz = pz + U.rr(-3, 3);
      const m = fx.glowMesh(G.link, c, 1); if (!m) break;
      m.position.set(px, py, pz); _w.set(nx - px, ny - py, nz - pz); const len = _w.length(); _w.normalize();
      m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), _w); m.scale.set(0.5, len, 0.5); segs.push(m);
      px = nx; py = ny; pz = nz;
    }
    let life = 0.35;
    fx.addActor({ update(dt) { life -= dt; for (const s of segs) s.material.opacity = Math.max(0, life / 0.35) * (Math.random() < 0.3 ? 0.4 : 1); return life > 0; }, dispose() { for (const s of segs) fx.free(s); } });
  };

  // ambient particles per theme
  Arena.prototype.emitAmbient = function (dt) {
    const fx = this.fx, T = TOA.PT, kind = this.theme.ambient;
    this.ambientT += dt * (fx.budget || 1);
    const rate = kind === 'rain' ? 90 : kind === 'snow' ? 45 : 22;
    let n = Math.floor(this.ambientT * rate); this.ambientT -= n / rate;
    const th = this.theme;
    const rc = _ca.set(th.rune), tc = _cb.set(th.trim);
    while (n-- > 0) {
      const p = fx.P();
      const x = U.rr(-16, 16), y = U.rr(-3, 9), z = U.rr(-10, 7);
      p.at(x, y, z); p.life = U.rr(3, 6); p.fadeIn = 0.2;
      switch (kind) {
        case 'dust': p.vel(U.rr(0.1, 0.4), U.rr(-0.05, 0.12), 0); p.s0 = U.rr(0.05, 0.12); p.rgb(1, 0.85, 0.6); p.type = T.ember; p.a = 0.55; break;
        case 'petal': p.vel(U.rr(0.4, 1.0), U.rr(-0.5, -0.2), U.rr(-0.2, 0.2)); p.s0 = U.rr(0.12, 0.2); p.col(this.floor === 8 ? tc.set('#ffb0c8') : tc.set('#ffd0e8')); p.type = Math.random() < 0.6 ? T.petal : T.leaf; if (p.type === T.leaf) p.rgb(0.5, 0.85, 0.35); p.rotv = U.rr(-2, 2); p.blend = 1; break;
        case 'sparkle': p.vel(0, U.rr(0.05, 0.25), 0); p.s0 = U.rr(0.1, 0.25); p.s1 = 0; p.col(Math.random() < 0.5 ? rc : tc); p.type = T.spark; p.life = U.rr(1, 2.5); break;
        case 'ember': p.y = U.rr(-5, 4); p.vel(U.rr(-0.3, 0.3), U.rr(0.8, 1.8), 0); p.s0 = U.rr(0.06, 0.14); p.s1 = 0.02; p.rgb(1, U.rr(0.35, 0.7), 0.1); p.type = T.ember; p.swirl = 0.3; p.cx = x + 1; p.cz = z; break;
        case 'snow': p.y = U.rr(4, 12); p.vel(U.rr(0.2, 0.6), U.rr(-1.3, -0.6), U.rr(-0.1, 0.1)); p.s0 = U.rr(0.06, 0.14); p.rgb(1, 1, 1); p.type = T.snow; p.rotv = U.rr(-1, 1); p.life = 9; p.a = 0.9; break;
        case 'rain': p.y = U.rr(6, 12); p.vel(-2, -16, 0); p.s0 = U.rr(0.22, 0.35); p.rgb(0.6, 0.7, 0.9); p.type = T.streak; p.rot = Math.PI / 2 - 0.12; p.life = 1.2; p.a = 0.45; p.fadeIn = 0; break;
        case 'pixel': p.vel(0, U.rr(0.2, 0.6), 0); p.s0 = U.rr(0.06, 0.12); p.col(Math.random() < 0.5 ? rc : tc); p.type = T.pixel; p.rot = 0; p.a = 0.8; break;
        case 'stars': p.vel(U.rr(-0.05, 0.05), U.rr(-0.05, 0.05), 0); p.s0 = U.rr(0.05, 0.12); p.rgb(0.8, 0.9, 1); p.type = T.spark; p.life = U.rr(2, 4); break;
        case 'void': p.y = U.rr(-4, 5); p.vel(0, U.rr(0.3, 0.8), 0); p.s0 = U.rr(0.1, 0.22); p.col(Math.random() < 0.5 ? rc : tc); p.type = Math.random() < 0.5 ? T.void : T.ember; p.blend = p.type === T.void ? 1 : 0; break;
        default: p.s0 = 0.1; p.type = T.glow;
      }
      fx.spawn(p);
    }
  };

  // ------------------------------------------------------------------ props
  const PROPS = {
    banners(ctx) {
      const { th, bag, add, anim, trimMat } = ctx;
      const poleMat = bag.add(new THREE.MeshStandardMaterial({ color: '#3a2a20', roughness: 0.6, metalness: 0.5 }));
      const bt = bag.add(bannerTex(th.key === 'sunrise' ? '#9b2335' : '#2a3a8a', th.trim));
      const bm = bag.add(new THREE.MeshStandardMaterial({ map: bt, side: THREE.DoubleSide, transparent: true, alphaTest: 0.5, roughness: 0.85 }));
      const angles = [-2.3, -1.85, -1.29, -0.84];
      angles.forEach((a, i) => {
        const g = new THREE.Group(); g.position.set(Math.cos(a) * (PLAT_R - 0.5), 0, Math.sin(a) * (PLAT_R - 0.5));
        const pole = new THREE.Mesh(G.cylUp, poleMat); pole.scale.set(0.08, 6.2, 0.08); pole.castShadow = true; g.add(pole);
        const cap = new THREE.Mesh(G.octa, trimMat); cap.position.y = 6.35; cap.scale.set(0.18, 0.3, 0.18); g.add(cap);
        const arm = new THREE.Mesh(G.box, poleMat); arm.position.set(0, 6.0, 0); arm.scale.set(1.5, 0.08, 0.08); g.add(arm);
        const geo = bag.add(new THREE.PlaneGeometry(1.4, 3.4, 4, 12));
        const ban = new THREE.Mesh(geo, bm); ban.position.set(0, 4.3, 0.02); ban.castShadow = true; g.add(ban);
        g.rotation.y = -a + Math.PI / 2 + Math.PI;
        const base = geo.attributes.position.array.slice();
        anim.push((t) => {
          const arr = geo.attributes.position.array;
          for (let v = 0; v < arr.length; v += 3) { const y = base[v + 1], x = base[v]; const k = (1.7 - y) / 3.4; arr[v + 2] = Math.sin(t * 2.4 + x * 1.5 + y * 1.3 + i) * 0.22 * k; }
          geo.attributes.position.needsUpdate = true; geo.computeVertexNormals();
        });
        add(g, 0.3 + i * 0.05);
      });
    },
    torches(ctx, arena) { addBraziers(ctx, arena, '#ff9a3a', [[-6.6, 3.9], [6.6, 3.9], [-6.2, -4.6], [6.2, -4.6]], 'flame'); },
    braziers(ctx, arena) { addBraziers(ctx, arena, '#ff5a1a', [[-6.6, 3.9], [6.6, 3.9], [-6.2, -4.6], [6.2, -4.6]], 'flame'); },
    voidfire(ctx, arena) { addBraziers(ctx, arena, '#c04dff', [[-6.6, 3.9], [6.6, 3.9], [-6.2, -4.6], [6.2, -4.6]], 'void'); },
    trees(ctx) {
      const { bag, add, anim } = ctx;
      const trunk = bag.add(new THREE.MeshStandardMaterial({ color: '#7a5236', roughness: 0.9 }));
      const leafM = bag.add(new THREE.MeshStandardMaterial({ color: '#4fbf4a', roughness: 0.8, flatShading: true }));
      const leafM2 = bag.add(new THREE.MeshStandardMaterial({ color: '#7fdc5a', roughness: 0.8, flatShading: true }));
      const pinkM = bag.add(new THREE.MeshStandardMaterial({ color: '#ffb0d8', roughness: 0.8, flatShading: true }));
      [[-2.2, -1], [-1.3, 1], [-0.7, -1], [2.25, 1], [-2.6, -1]].forEach((d, i) => {
        const a = d[0]; const g = new THREE.Group(); g.position.set(Math.cos(a) * 7.1, 0, Math.sin(a) * 7.1);
        const tr = new THREE.Mesh(G.cylUp, trunk); tr.scale.set(0.22, 2.6, 0.22); tr.castShadow = true; g.add(tr);
        const mats = [leafM, leafM2, i % 2 ? pinkM : leafM];
        for (let k = 0; k < 4; k++) { const l = new THREE.Mesh(G.ico1, mats[k % 3]); l.position.set(U.rr(-0.6, 0.6), 2.8 + k * 0.35, U.rr(-0.6, 0.6)); l.scale.setScalar(U.rr(0.8, 1.3)); l.castShadow = true; g.add(l); }
        add(g, 0.3 + i * 0.05);
        anim.push((t) => { g.rotation.z = Math.sin(t * 0.9 + i) * 0.03; });
      });
      // hedges along the rim
      for (let k = 0; k < 14; k++) { const a = Math.PI + (k / 13) * Math.PI; const h = new THREE.Mesh(G.sphereLo, leafM); h.position.set(Math.cos(a) * 7.8, 0.3, Math.sin(a) * 7.8); h.scale.set(0.9, 0.55, 0.6); h.rotation.y = -a; add(h, 0.4); }
    },
    flowers(ctx) {
      const { bag, add } = ctx;
      const cols = ['#ff6ab0', '#ffe14a', '#ffffff', '#b07aff', '#ff8a3a'].map((c) => bag.add(new THREE.MeshStandardMaterial({ color: c, emissive: c, emissiveIntensity: 0.15, roughness: 0.6 })));
      const stem = bag.add(new THREE.MeshStandardMaterial({ color: '#3a8a3a' }));
      const r = U.rng(9);
      for (let k = 0; k < 40; k++) {
        const a = r() * Math.PI * 2, d = 6.4 + r() * 1.6; if (Math.abs(Math.sin(a)) < 0.35 && Math.cos(a) * d > -1 && d < 7) continue;
        const g = new THREE.Group(); g.position.set(Math.cos(a) * d, 0, Math.sin(a) * d);
        const s = new THREE.Mesh(G.cylUp, stem); s.scale.set(0.02, 0.35, 0.02); g.add(s);
        const f = new THREE.Mesh(G.sphereLo, cols[k % cols.length]); f.position.y = 0.38; f.scale.set(0.12, 0.07, 0.12); g.add(f);
        add(g, 0.5);
      }
    },
    crystals(ctx) {
      const { th, bag, add, anim } = ctx;
      const m1 = bag.add(new THREE.MeshStandardMaterial({ color: '#c8a2ff', emissive: '#8a4aff', emissiveIntensity: 0.9, roughness: 0.1, metalness: 0.3, flatShading: true, transparent: true, opacity: 0.92 }));
      const m2 = bag.add(new THREE.MeshStandardMaterial({ color: '#9ff4ff', emissive: '#3ad8ff', emissiveIntensity: 1.0, roughness: 0.1, metalness: 0.3, flatShading: true, transparent: true, opacity: 0.92 }));
      const cluster = (x, z, s, mat, i) => {
        const g = new THREE.Group(); g.position.set(x, 0, z);
        for (let k = 0; k < 5; k++) { const c = new THREE.Mesh(G.octa, k % 2 ? m1 : mat); c.position.set(U.rr(-0.4, 0.4) * s, 0.6 * s, U.rr(-0.4, 0.4) * s); c.scale.set(0.3 * s, U.rr(1.2, 2.4) * s, 0.3 * s); c.rotation.set(U.rr(-0.4, 0.4), U.rr(0, 3), U.rr(-0.4, 0.4)); c.castShadow = true; g.add(c); }
        add(g, 0.3 + i * 0.03);
      };
      [[-2.4, 1.2, m2], [-1.9, 1.5, m1], [-1.2, 1.0, m2], [-0.7, 1.4, m1], [2.5, 1.0, m1], [0.6, 0.8, m2]].forEach((d, i) => cluster(Math.cos(d[0]) * 7.3, Math.sin(d[0]) * 7.3, d[1], d[2], i));
      // floating crystals
      for (let k = 0; k < 8; k++) {
        const c = new THREE.Mesh(G.octa, k % 2 ? m1 : m2); const a = Math.PI + (k / 7) * Math.PI, d = U.rr(9, 13);
        c.scale.set(0.4, 1.1, 0.4); const y0 = U.rr(2, 7); c.position.set(Math.cos(a) * d, y0, Math.sin(a) * d);
        add(c, 0.6);
        anim.push((t) => { c.position.y = y0 + Math.sin(t * 0.8 + k) * 0.5; c.rotation.y = t * 0.5 + k; });
      }
    },
    lavafalls(ctx) {
      const { bag, add, anim } = ctx;
      const mat = bag.add(new THREE.ShaderMaterial({ uniforms: { uTime: { value: 0 } }, vertexShader: UV_V, fragmentShader: LAVA_F, transparent: true, side: THREE.DoubleSide, fog: false }));
      [[-30, -40, 14, 70], [26, -48, 10, 60], [-8, -70, 18, 90]].forEach((d, i) => {
        const p = new THREE.Mesh(G.plane, mat); p.position.set(d[0], 6 - d[3] / 2 + 20, d[1]); p.scale.set(d[2], d[3], 1); add(p, 0.6);
        const cliff = new THREE.Mesh(G.dodeca, ctx.rockMat); cliff.position.set(d[0], 22, d[1] - 4); cliff.scale.set(d[2] * 0.9, 10, 8); add(cliff, 0.6);
      });
      anim.push((t) => { mat.uniforms.uTime.value = t; });
      // lava cracks glow on the floor edge
    },
    anvils(ctx) {
      const { bag, add } = ctx;
      const m = bag.add(new THREE.MeshStandardMaterial({ color: '#2a2a2e', roughness: 0.4, metalness: 0.9 }));
      const hot = bag.add(new THREE.MeshStandardMaterial({ color: '#ff6a1a', emissive: '#ff4a00', emissiveIntensity: 2 }));
      [[-2.0, 7.2], [-1.15, 7.3]].forEach((d, i) => {
        const g = new THREE.Group(); g.position.set(Math.cos(d[0]) * d[1], 0, Math.sin(d[0]) * d[1]); g.rotation.y = d[0];
        const b = new THREE.Mesh(G.box, m); b.position.y = 0.3; b.scale.set(0.5, 0.6, 0.5); b.castShadow = true; g.add(b);
        const tp = new THREE.Mesh(G.box, m); tp.position.y = 0.7; tp.scale.set(1.3, 0.25, 0.5); tp.castShadow = true; g.add(tp);
        const ing = new THREE.Mesh(G.box, hot); ing.position.set(0.1, 0.88, 0); ing.scale.set(0.5, 0.1, 0.18); g.add(ing);
        add(g, 0.4);
      });
    },
    icespikes(ctx) {
      const { bag, add } = ctx;
      const ice = bag.add(new THREE.MeshStandardMaterial({ color: '#cff4ff', emissive: '#4fc3ff', emissiveIntensity: 0.35, roughness: 0.05, metalness: 0.2, transparent: true, opacity: 0.85, flatShading: true }));
      const snow = bag.add(new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.9 }));
      for (let k = 0; k < 16; k++) {
        const a = Math.PI * 0.95 + (k / 15) * Math.PI * 1.1; const d = 7.6 + U.rr(-0.3, 0.3);
        const s = new THREE.Mesh(G.cone6Up, ice); s.position.set(Math.cos(a) * d, -0.1, Math.sin(a) * d); const h = U.rr(1.2, 3.6); s.scale.set(0.35, h, 0.35); s.rotation.set(U.rr(-0.25, 0.25), 0, U.rr(-0.25, 0.25)); s.castShadow = true; add(s, 0.3 + k * 0.01);
      }
      for (let k = 0; k < 10; k++) { const a = (k / 10) * Math.PI * 2; const m = new THREE.Mesh(G.sphereLo, snow); m.position.set(Math.cos(a) * 7.9, 0.02, Math.sin(a) * 7.9); m.scale.set(1.2, 0.25, 0.8); m.rotation.y = -a; add(m, 0.4); }
    },
    rods(ctx) {
      const { bag, add, anim } = ctx;
      const metal = bag.add(new THREE.MeshStandardMaterial({ color: '#8a96b8', roughness: 0.3, metalness: 0.9 }));
      const orbM = bag.add(new THREE.MeshBasicMaterial({ color: new THREE.Color('#bfe8ff').multiplyScalar(1.8), toneMapped: false }));
      [-2.4, -1.75, -1.4, -0.75].forEach((a, i) => {
        const g = new THREE.Group(); g.position.set(Math.cos(a) * 7.6, 0, Math.sin(a) * 7.6);
        const r = new THREE.Mesh(G.cylUp, metal); r.scale.set(0.12, 7 + (i % 2) * 2, 0.12); r.castShadow = true; g.add(r);
        for (let k = 0; k < 3; k++) { const ring = new THREE.Mesh(G.torus, metal); ring.rotation.x = Math.PI / 2; ring.scale.setScalar(0.35 - k * 0.07); ring.position.y = 4 + k * 1.2; g.add(ring); }
        const orb = new THREE.Mesh(G.sphere, orbM); orb.position.y = 7.2 + (i % 2) * 2; orb.scale.setScalar(0.28); g.add(orb);
        add(g, 0.3 + i * 0.05);
        anim.push((t) => { orb.scale.setScalar(0.26 + Math.abs(Math.sin(t * 9 + i * 3)) * 0.06 * (Math.random() < 0.1 ? 3 : 1)); });
      });
    },
    neon(ctx) {
      const { bag, add, anim } = ctx;
      const pink = bag.add(new THREE.MeshBasicMaterial({ color: new THREE.Color('#ff2fd6').multiplyScalar(1.8), toneMapped: false }));
      const cyan = bag.add(new THREE.MeshBasicMaterial({ color: new THREE.Color('#41f0ff').multiplyScalar(1.8), toneMapped: false }));
      const r1 = new THREE.Mesh(bag.add(new THREE.TorusGeometry(PLAT_R - 0.3, 0.05, 6, 120)), pink); r1.rotation.x = Math.PI / 2; r1.position.y = 0.03; add(r1, 0.2);
      const r2 = new THREE.Mesh(bag.add(new THREE.TorusGeometry(PLAT_R + 0.06, 0.07, 6, 120)), cyan); r2.rotation.x = Math.PI / 2; r2.position.y = -0.4; add(r2, 0.2);
      // floating holo rings
      const hg = bag.add(new THREE.TorusGeometry(1, 0.025, 6, 64));
      for (let k = 0; k < 3; k++) { const h = new THREE.Mesh(hg, k % 2 ? pink : cyan); h.position.set(0, 7 + k * 1.3, -6); h.scale.setScalar(2.5 + k); add(h, 0.6); anim.push((t) => { h.rotation.x = t * 0.3 + k; h.rotation.y = t * 0.4 * (k % 2 ? 1 : -1); }); }
    },
    signs(ctx) {
      const { bag, add, anim } = ctx;
      const pole = bag.add(new THREE.MeshStandardMaterial({ color: '#1a1a24', roughness: 0.5, metalness: 0.8 }));
      [['TOWER', '#ff2fd6', -2.0], ['FIGHT!', '#41f0ff', -1.15], ['⚡ZAP⚡', '#ffe94a', -0.55]].forEach((d, i) => {
        const tx = bag.add(signTex(d[0], d[1]));
        const m = bag.add(new THREE.MeshBasicMaterial({ map: tx, transparent: true, color: new THREE.Color(d[1]).lerp(new THREE.Color('#ffffff'), 0.3).multiplyScalar(1.6), side: THREE.DoubleSide, depthWrite: false, toneMapped: false }));
        const g = new THREE.Group(); const a = d[2]; g.position.set(Math.cos(a) * 7.6, 0, Math.sin(a) * 7.6);
        const p = new THREE.Mesh(G.cylUp, pole); p.scale.set(0.1, 4.4 + i * 0.6, 0.1); g.add(p);
        const s = new THREE.Mesh(G.plane, m); s.position.y = 4.8 + i * 0.6; s.scale.set(3.2, 1.0, 1); g.add(s);
        g.lookAt(0, g.position.y, 14); add(g, 0.4 + i * 0.05);
        anim.push((t) => { m.opacity = Math.sin(t * 17 + i * 5) > -0.92 ? 1 : 0.3; });
      });
    },
    columns(ctx) {
      const { bag, add, trimMat } = ctx;
      const m = bag.add(new THREE.MeshStandardMaterial({ color: '#e8cfa8', roughness: 0.7 }));
      const colGeo = bag.add(new THREE.CylinderGeometry(0.42, 0.5, 6, 16)); colGeo.translate(0, 3, 0);
      [-2.5, -2.0, -1.55, -1.0, -0.6].forEach((a, i) => {
        const g = new THREE.Group(); g.position.set(Math.cos(a) * 7.5, 0, Math.sin(a) * 7.5);
        const c = new THREE.Mesh(colGeo, m); c.castShadow = true; g.add(c);
        const base = new THREE.Mesh(G.box, m); base.scale.set(1.2, 0.3, 1.2); base.position.y = 0.15; g.add(base);
        const cap = new THREE.Mesh(G.box, m); cap.scale.set(1.3, 0.35, 1.3); cap.position.y = 6.15; g.add(cap);
        const band = new THREE.Mesh(G.torus, trimMat); band.rotation.x = Math.PI / 2; band.scale.setScalar(0.47); band.position.y = 5.6; g.add(band);
        add(g, 0.3 + i * 0.05);
      });
      // lintel arch behind
      const lin = new THREE.Mesh(G.box, m); lin.position.set(0, 6.6, -7.3); lin.scale.set(6.5, 0.5, 1.2); add(lin, 0.6);
    },
    statues(ctx) {
      const { bag, add } = ctx;
      const gold = bag.add(new THREE.MeshStandardMaterial({ color: '#ffcf5a', roughness: 0.25, metalness: 1 }));
      const stone = bag.add(new THREE.MeshStandardMaterial({ color: '#d9b48a', roughness: 0.8 }));
      [[-7.0, -3.6], [7.0, -3.6]].forEach((d, i) => {
        const g = new THREE.Group(); g.position.set(d[0], 0, d[1]); g.rotation.y = i ? -0.5 : 0.5;
        const plinth = new THREE.Mesh(G.box, stone); plinth.scale.set(1.4, 1.2, 1.4); plinth.position.y = 0.6; g.add(plinth);
        const body = new THREE.Mesh(G.capsule(0.35, 0.8), gold); body.position.y = 2.2; g.add(body);
        const head = new THREE.Mesh(G.sphere, gold); head.scale.setScalar(0.3); head.position.y = 3.25; g.add(head);
        const arm = new THREE.Mesh(G.capsule(0.12, 0.8), gold); arm.position.set(0.45, 2.9, 0); arm.rotation.z = -2.6; g.add(arm);
        const arm2 = new THREE.Mesh(G.capsule(0.12, 0.7), gold); arm2.position.set(-0.45, 2.3, 0.1); arm2.rotation.z = 0.3; g.add(arm2);
        const legs = new THREE.Mesh(G.capsule(0.3, 0.5), gold); legs.position.y = 1.55; g.add(legs);
        const halo = new THREE.Mesh(G.torus, gold); halo.position.y = 3.3; halo.position.z = -0.2; halo.scale.setScalar(0.42); g.add(halo);
        g.traverse((o) => { if (o.isMesh) o.castShadow = true; });
        add(g, 0.5);
      });
    },
    lanterns(ctx) {
      const { bag, add, anim, lights } = ctx;
      const m = bag.add(new THREE.MeshBasicMaterial({ color: new THREE.Color('#ffb04a').multiplyScalar(1.6), toneMapped: false }));
      const red = bag.add(new THREE.MeshStandardMaterial({ color: '#c8301c', emissive: '#ff5a1a', emissiveIntensity: 0.8, roughness: 0.6 }));
      for (let k = 0; k < 7; k++) {
        const x = -6 + k * 2, z = -6.5 - Math.abs(k - 3) * 0.3, y0 = 5.2 - Math.abs(k - 3) * 0.25;
        const g = new THREE.Group(); g.position.set(x, y0, z);
        const body = new THREE.Mesh(G.sphereLo, red); body.scale.set(0.32, 0.42, 0.32); g.add(body);
        const core = new THREE.Mesh(G.sphereLo, m); core.scale.setScalar(0.16); g.add(core);
        add(g, 0.6);
        anim.push((t) => { g.position.y = y0 + Math.sin(t * 1.3 + k) * 0.08; g.rotation.z = Math.sin(t + k) * 0.08; });
      }
      lights.push({ color: '#ffb04a', intensity: 1.2, pos: new THREE.Vector3(-4, 5, -6.5), dist: 14 }, { color: '#ffb04a', intensity: 1.2, pos: new THREE.Vector3(4, 5, -6.5), dist: 14 });
    },
    satellites(ctx) {
      const { bag, add, anim } = ctx;
      const body = bag.add(new THREE.MeshStandardMaterial({ color: '#d8d8e0', roughness: 0.3, metalness: 0.8 }));
      const panel = bag.add(new THREE.MeshStandardMaterial({ color: '#1a3a9a', emissive: '#1a3aff', emissiveIntensity: 0.3, roughness: 0.2, metalness: 0.6 }));
      [[-18, 9, -24], [22, 13, -40]].forEach((p, i) => {
        const g = new THREE.Group(); g.position.set(p[0], p[1], p[2]);
        const b = new THREE.Mesh(G.cyl, body); b.scale.set(0.7, 1.6, 0.7); g.add(b);
        for (const sx of [-1, 1]) { const pa = new THREE.Mesh(G.box, panel); pa.position.x = sx * 2.4; pa.scale.set(3.2, 0.06, 1.2); g.add(pa); }
        add(g, 0.7);
        anim.push((t) => { g.rotation.set(t * 0.1 + i, t * 0.2, 0.3); });
      });
    },
    rocks(ctx) {
      const { add, anim, rockMat } = ctx;
      for (let k = 0; k < 14; k++) {
        const r = new THREE.Mesh(G.dodeca, rockMat); const a = U.rr(Math.PI * 1.02, Math.PI * 1.98), d = U.rr(10, 20), y0 = U.rr(-4, 9);
        r.position.set(Math.cos(a) * d, y0, Math.sin(a) * d - 4); r.scale.set(U.rr(0.3, 1.2), U.rr(0.3, 1), U.rr(0.3, 1.1)); add(r, 0.6);
        const sp = U.rr(0.1, 0.4); anim.push((t) => { r.rotation.set(t * sp, t * sp * 0.7 + k, 0); r.position.y = y0 + Math.sin(t * 0.4 + k) * 0.4; });
      }
    },
    crown(ctx) {
      const { bag, add, anim } = ctx;
      const obs = bag.add(new THREE.MeshStandardMaterial({ color: '#120a1a', roughness: 0.15, metalness: 0.7, emissive: '#5a1a9a', emissiveIntensity: 0.35, flatShading: true }));
      const glow = bag.add(new THREE.MeshBasicMaterial({ color: new THREE.Color('#ff4df2').multiplyScalar(1.5), toneMapped: false }));
      for (let k = 0; k < 11; k++) {
        const a = Math.PI * 0.92 + (k / 10) * Math.PI * 1.16; const d = 7.9; const h = 3 + Math.sin((k / 10) * Math.PI) * 5;
        const s = new THREE.Mesh(G.cone6Up, obs); s.position.set(Math.cos(a) * d, -0.2, Math.sin(a) * d); s.scale.set(0.55, h, 0.55); s.rotation.set(Math.sin(a) * 0.15, 0, -Math.cos(a) * 0.15); s.castShadow = true; add(s, 0.3 + k * 0.02);
        const gem = new THREE.Mesh(G.octa, glow); gem.position.set(Math.cos(a) * d, h * 0.55, Math.sin(a) * d); gem.scale.set(0.14, 0.3, 0.14); add(gem, 0.4);
        anim.push((t) => { gem.scale.y = 0.3 + Math.sin(t * 2 + k) * 0.06; });
      }
    },
    obsidian(ctx) {
      const { bag, add, anim } = ctx;
      const obs = bag.add(new THREE.MeshStandardMaterial({ color: '#1a1022', roughness: 0.1, metalness: 0.8, emissive: '#7a2aff', emissiveIntensity: 0.25, flatShading: true }));
      for (let k = 0; k < 12; k++) {
        const s = new THREE.Mesh(G.octa, obs); const r0 = U.rr(9.5, 13), y0 = U.rr(1, 8), a0 = Math.PI + (k / 11) * Math.PI;
        s.scale.set(U.rr(0.3, 0.6), U.rr(0.9, 1.8), U.rr(0.3, 0.6)); add(s, 0.6);
        anim.push((t) => { const a = a0 + t * 0.05; s.position.set(Math.cos(a) * r0, y0 + Math.sin(t * 0.7 + k) * 0.6, Math.sin(a) * r0); s.rotation.set(t * 0.3, t * 0.5 + k, 0); });
      }
    },
  };
  function addBraziers(ctx, arena, color, spots, kind) {
    const { bag, add, anim, lights } = ctx;
    const stoneM = ctx.pedMat;
    const bowlM = bag.add(new THREE.MeshStandardMaterial({ color: '#2a2a30', roughness: 0.4, metalness: 0.85 }));
    const coal = bag.add(new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(2), toneMapped: false }));
    const c0 = new THREE.Color(color), c1 = kind === 'void' ? new THREE.Color('#2a0040') : new THREE.Color('#ff2a00');
    const cHot = kind === 'void' ? new THREE.Color('#ffb0ff') : new THREE.Color('#ffe28a');
    spots.forEach((sp, i) => {
      const g = new THREE.Group(); g.position.set(sp[0], 0, sp[1]);
      const col = new THREE.Mesh(G.cylUp, stoneM); col.scale.set(0.25, 1.4, 0.25); col.castShadow = true; g.add(col);
      const bowl = new THREE.Mesh(G.hemi, bowlM); bowl.rotation.x = Math.PI; bowl.position.y = 1.62; bowl.scale.set(0.5, 0.3, 0.5); bowl.castShadow = true; g.add(bowl);
      const cl = new THREE.Mesh(G.discFlat, coal); cl.position.y = 1.6; cl.scale.setScalar(0.42); g.add(cl);
      add(g, 0.35 + i * 0.05);
      if (lights.length < 4) lights.push({ color, intensity: 1.6, pos: new THREE.Vector3(sp[0], 2.4, sp[1]), dist: 11 });
      let acc = 0;
      const wp = new THREE.Vector3();
      anim.push((t, dt, build) => {
        if (!dt) return;
        acc += dt * (arena.fx.budget || 1);
        if (acc < 0.03) return; acc = 0;
        wp.set(sp[0], 1.7, sp[1]); build.root.localToWorld(wp);
        for (let k = 0; k < 2; k++) {
          const p = arena.fx.P(); p.at(wp.x + U.rr(-0.2, 0.2), wp.y, wp.z + U.rr(-0.2, 0.2)); p.vel(U.rr(-0.1, 0.1), U.rr(1.2, 2.2), 0); p.life = U.rr(0.35, 0.7);
          p.s0 = U.rr(0.45, 0.65); p.s1 = 0.05; p.col(cHot); p.col1(k ? c1 : c0); p.type = TOA.PT.flame; p.rot = 0; p.a = 0.9; arena.fx.spawn(p);
        }
        if (Math.random() < 0.3) { const p = arena.fx.P(); p.at(wp.x, wp.y + 0.5, wp.z); p.vel(U.rr(-0.3, 0.3), U.rr(1.5, 3), 0); p.life = 1.2; p.s0 = 0.06; p.col(c0); p.type = TOA.PT.ember; arena.fx.spawn(p); }
      });
    });
  }

  // ------------------------------------------------------------------ distant scenery
  const SCENERY = {
    cliffs(ctx) {
      const { th, bag, add } = ctx;
      const m = bag.add(new THREE.MeshStandardMaterial({ color: '#b8785a', roughness: 1, flatShading: true }));
      const m2 = bag.add(new THREE.MeshStandardMaterial({ color: '#8a5a50', roughness: 1, flatShading: true }));
      const r = U.rng(3);
      for (let k = 0; k < 14; k++) {
        const a = -1.4 + (k / 13) * 2.8 + (r() - 0.5) * 0.15, d = 110 + r() * 80;
        const s = new THREE.Mesh(G.cone6Up, k % 2 ? m : m2); s.position.set(Math.sin(a) * d, -70, -Math.cos(a) * d); const h = 60 + r() * 70; s.scale.set(10 + r() * 14, h, 10 + r() * 12); s.rotation.y = r() * 3; add(s, 0.8);
        const t = new THREE.Mesh(G.dodeca, m); t.position.set(s.position.x, -70 + h * 0.9, s.position.z); t.scale.set(s.scale.x * 0.5, 6, s.scale.z * 0.5); add(t, 0.8);
      }
      birds(ctx);
    },
    islands(ctx) {
      const { bag, add, anim } = ctx;
      const rock = bag.add(new THREE.MeshStandardMaterial({ color: '#8a7a6a', roughness: 1, flatShading: true }));
      const grass = bag.add(new THREE.MeshStandardMaterial({ color: '#6fd05a', roughness: 0.9, flatShading: true }));
      const tree = bag.add(new THREE.MeshStandardMaterial({ color: '#3fae4a', roughness: 0.9, flatShading: true }));
      const r = U.rng(8);
      for (let k = 0; k < 9; k++) {
        const a = -1.3 + (k / 8) * 2.6, d = 60 + r() * 90, s = 4 + r() * 9;
        const g = new THREE.Group(); const y0 = -10 + r() * 30; g.position.set(Math.sin(a) * d, y0, -Math.cos(a) * d);
        const u = new THREE.Mesh(G.cone6, rock); u.rotation.x = Math.PI; u.position.y = -s * 0.9; u.scale.set(s, s * 1.8, s); g.add(u);
        const top = new THREE.Mesh(G.cyl, grass); top.scale.set(s, 0.6, s); g.add(top);
        for (let j = 0; j < 3; j++) { const tr = new THREE.Mesh(G.ico1, tree); tr.position.set((r() - 0.5) * s, s * 0.35, (r() - 0.5) * s); tr.scale.setScalar(s * 0.3); g.add(tr); }
        add(g, 0.8);
        anim.push((t) => { g.position.y = y0 + Math.sin(t * 0.3 + k) * 1.2; });
      }
      butterflies(ctx);
    },
    spires(ctx) {
      const { bag, add, anim } = ctx;
      const m = bag.add(new THREE.MeshStandardMaterial({ color: '#b48aff', emissive: '#6a2aff', emissiveIntensity: 0.6, roughness: 0.2, flatShading: true }));
      const m2 = bag.add(new THREE.MeshStandardMaterial({ color: '#7af4ff', emissive: '#1a8aff', emissiveIntensity: 0.6, roughness: 0.2, flatShading: true }));
      const r = U.rng(4);
      for (let k = 0; k < 16; k++) {
        const a = -1.5 + (k / 15) * 3, d = 80 + r() * 100;
        const s = new THREE.Mesh(G.octa, k % 3 ? m : m2); const y0 = -30 + r() * 40; s.position.set(Math.sin(a) * d, y0, -Math.cos(a) * d); s.scale.set(4 + r() * 6, 18 + r() * 30, 4 + r() * 6); s.rotation.y = r() * 3; add(s, 0.8);
        anim.push((t) => { s.position.y = y0 + Math.sin(t * 0.25 + k) * 2; });
      }
    },
    volcanoes(ctx) {
      const { bag, add, anim } = ctx;
      const m = bag.add(new THREE.MeshStandardMaterial({ color: '#2a1410', roughness: 1, flatShading: true }));
      const glow = bag.add(new THREE.MeshBasicMaterial({ color: new THREE.Color('#ff5a1a').multiplyScalar(1.8), fog: false, toneMapped: false }));
      [[-80, -150, 50, 70], [90, -180, 60, 90], [10, -230, 80, 110]].forEach((d, i) => {
        const v = new THREE.Mesh(G.cone6Up, m); v.position.set(d[0], -60, d[1]); v.scale.set(d[2], d[3], d[2]); add(v, 0.8);
        const cr = new THREE.Mesh(G.sphereLo, glow); cr.position.set(d[0], -60 + d[3] * 0.97, d[1]); cr.scale.set(d[2] * 0.12, 2.5, d[2] * 0.12); add(cr, 0.8);
        anim.push((t) => { cr.scale.y = 2.5 + Math.sin(t * 2 + i) * 0.8; });
      });
    },
    peaks(ctx) {
      const { bag, add } = ctx;
      const rock = bag.add(new THREE.MeshStandardMaterial({ color: '#7a8ca4', roughness: 1, flatShading: true }));
      const snow = bag.add(new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.8, flatShading: true }));
      const r = U.rng(6);
      for (let k = 0; k < 13; k++) {
        const a = -1.45 + (k / 12) * 2.9, d = 120 + r() * 90, h = 70 + r() * 80, w = 25 + r() * 25;
        const p = new THREE.Mesh(G.cone6Up, rock); p.position.set(Math.sin(a) * d, -80, -Math.cos(a) * d); p.scale.set(w, h, w); p.rotation.y = r() * 2; add(p, 0.8);
        const cap = new THREE.Mesh(G.cone6Up, snow); cap.position.set(p.position.x, -80 + h * 0.55, p.position.z); cap.scale.set(w * 0.47, h * 0.46, w * 0.47); cap.rotation.y = p.rotation.y; add(cap, 0.8);
      }
    },
    stormspires(ctx) {
      const { bag, add } = ctx;
      const m = bag.add(new THREE.MeshStandardMaterial({ color: '#232a38', roughness: 0.8, flatShading: true }));
      const win = bag.add(new THREE.MeshBasicMaterial({ color: new THREE.Color('#ffe94a').multiplyScalar(1.3), toneMapped: false }));
      const r = U.rng(12);
      for (let k = 0; k < 10; k++) {
        const a = -1.3 + (k / 9) * 2.6, d = 80 + r() * 90, h = 60 + r() * 60;
        const s = new THREE.Mesh(G.cone6Up, m); s.position.set(Math.sin(a) * d, -60, -Math.cos(a) * d); s.scale.set(5 + r() * 4, h, 5 + r() * 4); add(s, 0.8);
        const w = new THREE.Mesh(G.sphereLo, win); w.position.set(s.position.x, -60 + h * 0.7, s.position.z + 3); w.scale.setScalar(0.8); add(w, 0.8);
      }
    },
    city(ctx) {
      const { bag, add, anim } = ctx;
      const winT = bag.add(U.canvasTex(128, 256, (g) => {
        g.fillStyle = '#07060f'; g.fillRect(0, 0, 128, 256); const r = U.rng(31);
        for (let y = 4; y < 256; y += 12) for (let x = 4; x < 128; x += 10) { if (r() < 0.45) { g.fillStyle = r() < 0.5 ? '#ff3cd8' : r() < 0.5 ? '#41f0ff' : '#ffe07a'; g.fillRect(x, y, 6, 7); } }
      }));
      winT.wrapS = winT.wrapT = THREE.RepeatWrapping;
      const bm = bag.add(new THREE.MeshStandardMaterial({ color: '#0d0b18', emissive: '#ffffff', emissiveMap: winT, emissiveIntensity: 1.2, roughness: 0.6 }));
      const r = U.rng(21);
      for (let k = 0; k < 34; k++) {
        const a = -1.5 + r() * 3, d = 70 + r() * 120, h = 30 + r() * 110, w = 6 + r() * 10;
        const b = new THREE.Mesh(G.box, bm); b.position.set(Math.sin(a) * d, -70 + h / 2, -Math.cos(a) * d); b.scale.set(w, h, w); b.rotation.y = r(); add(b, 0.8);
      }
      // flying cars
      const carM = [bag.add(new THREE.MeshBasicMaterial({ color: new THREE.Color('#ff3cd8').multiplyScalar(2), toneMapped: false })), bag.add(new THREE.MeshBasicMaterial({ color: new THREE.Color('#41f0ff').multiplyScalar(2), toneMapped: false }))];
      for (let k = 0; k < 10; k++) {
        const c = new THREE.Mesh(G.box, carM[k % 2]); c.scale.set(1.6, 0.3, 0.5); const y = U.rr(-10, 20), z = U.rr(-90, -40), sp = U.rr(10, 25) * (k % 2 ? 1 : -1), off = U.rr(0, 200);
        add(c, 0.9);
        anim.push((t) => { c.position.set(((t * sp + off) % 200) - 100, y, z); });
      }
    },
    pagodas(ctx) {
      const { bag, add } = ctx;
      const m = bag.add(new THREE.MeshStandardMaterial({ color: '#6a2a3a', roughness: 0.9, flatShading: true }));
      const roof = bag.add(new THREE.MeshStandardMaterial({ color: '#3a1a2a', roughness: 0.9, flatShading: true }));
      const r = U.rng(14);
      for (let k = 0; k < 8; k++) {
        const a = -1.3 + (k / 7) * 2.6, d = 90 + r() * 90, s = 4 + r() * 4;
        const g = new THREE.Group(); g.position.set(Math.sin(a) * d, -40 + r() * 10, -Math.cos(a) * d);
        const rk = new THREE.Mesh(G.cone6, m); rk.rotation.x = Math.PI; rk.scale.set(s * 2, s * 4, s * 2); rk.position.y = -s * 2; g.add(rk);
        for (let j = 0; j < 4; j++) { const b = new THREE.Mesh(G.box, m); b.position.y = j * s * 1.1 + s * 0.5; b.scale.set(s * (1.6 - j * 0.3), s * 0.8, s * (1.6 - j * 0.3)); g.add(b); const rf = new THREE.Mesh(G.cone6, roof); rf.position.y = j * s * 1.1 + s; rf.scale.set(s * (2.2 - j * 0.35), s * 0.5, s * (2.2 - j * 0.35)); g.add(rf); }
        add(g, 0.8);
      }
      birds(ctx);
    },
    earth(ctx, arena) {
      const { bag, add, anim } = ctx;
      const tex = bag.add(earthTex());
      const em = bag.add(new THREE.MeshStandardMaterial({ map: tex, roughness: 0.8, fog: false }));
      const earth = new THREE.Mesh(bag.add(new THREE.SphereGeometry(420, 64, 32)), em);
      earth.position.set(0, -448, -300); add(earth, 0);
      const atm = new THREE.Mesh(earth.geometry, bag.add(new THREE.ShaderMaterial({ uniforms: { uColor: { value: new THREE.Color('#4aa0ff') } }, vertexShader: FRES_V, fragmentShader: ATMO_F, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.FrontSide, fog: false })));
      atm.position.copy(earth.position); atm.scale.setScalar(1.035); add(atm, 0);
      anim.push((t) => { earth.rotation.y = t * 0.004; });
      const moonM = bag.add(new THREE.MeshStandardMaterial({ color: '#cfcfd8', roughness: 1, fog: false }));
      const moon = new THREE.Mesh(G.sphere, moonM); moon.position.set(120, 90, -380); moon.scale.setScalar(22); add(moon, 0.8);
    },
    eye(ctx) {
      const { bag, add, anim } = ctx;
      const tx = bag.add(eyeTex());
      const m = bag.add(new THREE.MeshBasicMaterial({ map: tx, color: new THREE.Color('#ff4df2').multiplyScalar(1.3), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, fog: false }));
      const e = new THREE.Mesh(G.plane, m); e.position.set(0, 55, -180); e.scale.set(140, 70, 1); add(e, 0.8);
      anim.push((t) => { const blink = Math.max(0, Math.sin(t * 0.7)) > 0.995 ? 0.1 : 1; e.scale.y = U.damp(e.scale.y, 70 * blink, 12, 0.016); m.opacity = 0.55 + Math.sin(t * 0.9) * 0.15; });
      // floating ruin rings
      const rm = bag.add(new THREE.MeshStandardMaterial({ color: '#1a1022', emissive: '#7a2aff', emissiveIntensity: 0.4, roughness: 0.4, metalness: 0.6 }));
      const rg = bag.add(new THREE.TorusGeometry(1, 0.03, 8, 96));
      for (let k = 0; k < 3; k++) { const r = new THREE.Mesh(rg, rm); r.position.set(0, 20, -60); r.scale.setScalar(26 + k * 9); add(r, 0.8); anim.push((t) => { r.rotation.set(Math.PI / 2 + Math.sin(t * 0.1 + k) * 0.3, t * 0.05 * (k % 2 ? 1 : -1), 0); }); }
    },
  };
  function birds(ctx) {
    const { bag, add, anim } = ctx;
    const tex = bag.add(U.canvasTex(64, 32, (g) => { g.strokeStyle = '#3a2a3a'; g.lineWidth = 4; g.lineCap = 'round'; g.beginPath(); g.moveTo(4, 10); g.quadraticCurveTo(18, 2, 32, 18); g.quadraticCurveTo(46, 2, 60, 10); g.stroke(); }));
    const m = bag.add(new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false }));
    for (let k = 0; k < 7; k++) {
      const s = new THREE.Sprite(m); const y = U.rr(8, 22), z = U.rr(-70, -40), off = U.rr(0, 160), sp = U.rr(3, 6);
      s.scale.set(2, 1, 1); add(s, 0.9);
      anim.push((t) => { s.position.set(((t * sp + off) % 160) - 80, y + Math.sin(t * 2 + k) * 0.6, z); s.scale.y = 0.6 + Math.abs(Math.sin(t * 6 + k)) * 0.5; });
    }
  }
  function butterflies(ctx) {
    const { add, anim } = ctx;
    const tex = U.emojiTex('\u{1F98B}'); ctx.bag.add({ dispose() { U.emojiRelease('\u{1F98B}'); } });
    const m = ctx.bag.add(new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false }));
    for (let k = 0; k < 6; k++) {
      const s = new THREE.Sprite(m); s.scale.set(0.45, 0.45, 1); const cx = U.rr(-9, 9), cz = U.rr(-7, 2), cy = U.rr(2, 5);
      add(s, 0.9);
      anim.push((t) => { s.position.set(cx + Math.sin(t * 0.6 + k) * 2, cy + Math.sin(t * 1.7 + k) * 0.6, cz + Math.cos(t * 0.5 + k) * 1.5); s.scale.x = 0.45 * (0.6 + Math.abs(Math.sin(t * 12 + k)) * 0.4); });
    }
  }

  TOA.Arena = Arena;
})();
