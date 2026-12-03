/* Minigame Mayhem — 3D world runtime (three.js r128, global THREE).
 * One WebGL renderer, many short-lived worlds (the hub, each minigame round).
 * Units: 1 = one character width-ish (a player body has radius 0.5). The ground is the XZ plane, +Y is up.
 * Screen mapping for input: stick right = +X, stick down = +Z (toward the camera).
 */
'use strict';
(function () {
  const T = window.THREE;
  const MM = window.MM;
  const U = MM.U, TAU = U.TAU;
  const W3 = (MM.W3 = {});

  // ------------------------------------------------------------ renderer
  let renderer = null, glCanvas = null, failed = false;
  W3.init = function (canvas) {
    glCanvas = canvas;
    try {
      renderer = new T.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
    } catch (e) { failed = true; console.error('WebGL unavailable', e); return false; }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = T.PCFSoftShadowMap;
    // colours are authored as plain hex: keep them as-is (no sRGB/tone-mapping wash-out)
    renderer.outputEncoding = T.LinearEncoding;
    renderer.toneMapping = T.NoToneMapping;
    setTimeout(setupPost, 0);
    return true;
  };
  W3.ok = () => !!renderer && !failed;
  // automatic quality: 0 = full (pixel ratio up to 1.5, 2048 shadows), 1 = lighter, 2 = lightest (no shadows)
  let quality = 0, slow = 0, fast = 0;
  W3.quality = () => quality;
  W3.setQuality = function (q) {
    if (!renderer) return;
    quality = q;
    renderer.setPixelRatio(q === 0 ? Math.min(window.devicePixelRatio || 1, 1.5) : q === 1 ? 1 : 0.75);
    renderer.shadowMap.enabled = q < 2;
    W3._shadowSize = q === 0 ? 2048 : 1024;
    renderer.setSize(renderer.getSize(new T.Vector2()).x || 1280, renderer.getSize(new T.Vector2()).y || 720, false);
  };
  W3.adapt = function (dt) {
    if (!renderer || dt <= 0) return;
    if (dt > 1 / 32) { slow += dt; fast = 0; } else { fast += dt; slow = Math.max(0, slow - dt * 0.5); }
    if (slow > 2.5 && quality < 2) { W3.setQuality(quality + 1); slow = 0; console.info('Minigame Mayhem: lowering 3D quality to', quality); }
  };
  function resize() {
    if (!renderer) return;
    const w = glCanvas.clientWidth || 1280, h = glCanvas.clientHeight || 720;
    const cw = Math.min(w, h * 16 / 9), ch = cw * 9 / 16;
    const s = renderer.getSize(new T.Vector2());
    if (Math.abs(s.x - cw) > 1 || Math.abs(s.y - ch) > 1) renderer.setSize(cw, ch, false);
  }

  // ------------------------------------------------------------ post-processing (bloom, grading, FXAA) + environment light
  const GradeShader = {
    uniforms: { tDiffuse: { value: null }, sat: { value: 1.14 }, contrast: { value: 1.07 }, vig: { value: 0.32 }, warm: { value: 0.02 } },
    vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: [
      'uniform sampler2D tDiffuse; uniform float sat; uniform float contrast; uniform float vig; uniform float warm; varying vec2 vUv;',
      'void main(){ vec4 c = texture2D(tDiffuse, vUv); vec3 col = c.rgb;',
      ' float l = dot(col, vec3(0.299, 0.587, 0.114)); col = mix(vec3(l), col, sat);',
      ' col = (col - 0.45) * contrast + 0.45; col += vec3(warm, warm * 0.4, -warm * 0.6);',
      ' col = col - max(col - 0.78, 0.0) * 0.55;',
      ' vec2 d = vUv - 0.5; col *= 1.0 - vig * smoothstep(0.25, 0.85, dot(d, d) * 2.2);',
      ' gl_FragColor = vec4(clamp(col, 0.0, 1.0), c.a); }',
    ].join('\n'),
  };
  let composer = null, renderPass = null, bloomPass = null, fxaaPass = null, gradePass = null, envTex = null, postSize = '', postTried = false;
  function setupPost() {
    if (composer || postTried || !T.EffectComposer || !renderer) return;
    postTried = true;
    try {
      composer = new T.EffectComposer(renderer);
      renderPass = new T.RenderPass(new T.Scene(), new T.PerspectiveCamera());
      composer.addPass(renderPass);
      bloomPass = new T.UnrealBloomPass(new T.Vector2(1280, 720), 0.4, 0.4, 0.96);
      composer.addPass(bloomPass);
      gradePass = new T.ShaderPass(GradeShader); composer.addPass(gradePass);
      fxaaPass = new T.ShaderPass(T.FXAAShader); composer.addPass(fxaaPass);
      if (T.RoomEnvironment && T.PMREMGenerator) {
        const pm = new T.PMREMGenerator(renderer);
        envTex = pm.fromScene(new T.RoomEnvironment(), 0.04).texture; envTex.userData = Object.assign(envTex.userData || {}, { shared: true });
        pm.dispose();
      }
    } catch (e) { console.warn('post-processing unavailable', e); composer = null; }
  }
  const BLOOM = { day: 0, sunset: 0.14, snow: 0, storm: 0.12, indoor: 0.45, underwater: 0.3, night: 0.7, space: 0.75, lava: 0.55 };
  function renderWorld(w) {
    setupPost();
    const usePost = composer && quality < 2;
    if (!usePost) { renderer.render(w.scene, w.camera); return; }
    const s = renderer.getSize(new T.Vector2()), pr = renderer.getPixelRatio();
    const key = s.x + 'x' + s.y + '@' + pr;
    if (key !== postSize) {
      postSize = key; composer.setPixelRatio(pr); composer.setSize(s.x, s.y);
      fxaaPass.material.uniforms.resolution.value.set(1 / (s.x * pr), 1 / (s.y * pr));
    }
    renderPass.scene = w.scene; renderPass.camera = w.camera;
    if (envTex && !w._envDone) { w._envDone = true; w.scene.traverse((o) => { const ms = o.material ? (Array.isArray(o.material) ? o.material : [o.material]) : []; for (const m of ms) if (m.isMeshStandardMaterial && !m.envMap && (m.userData.wantsEnv || m.metalness >= 0.4 || m.userData.water)) { m.envMap = envTex; m.envMapIntensity = m.userData.water ? 0.9 : 0.7; m.needsUpdate = true; } }); }
    bloomPass.strength = w.bloom ?? (BLOOM[w.sky] ?? 0.3);
    bloomPass.enabled = quality === 0 && bloomPass.strength > 0;
    composer.render();
  }
  W3.envTex = () => envTex;

  // ------------------------------------------------------------ textures
  const texCache = {};
  function canvasTex(key, size, paint, repeat) {
    const k = key + ':' + size;
    if (!texCache[k]) {
      const cv = document.createElement('canvas'); cv.width = cv.height = size;
      paint(cv.getContext('2d'), size);
      const t = new T.CanvasTexture(cv);
      t.wrapS = t.wrapT = T.RepeatWrapping; t.anisotropy = 4;
      texCache[k] = t;
    }
    const t = texCache[k].clone(); t.needsUpdate = true;
    if (repeat) t.repeat.set(repeat, repeat);
    return t;
  }
  function speckle(c, s, base, cols, n, rmin, rmax) {
    c.fillStyle = base; c.fillRect(0, 0, s, s);
    for (let i = 0; i < n; i++) { c.fillStyle = U.choice(cols); c.globalAlpha = U.rand(0.15, 0.55); c.beginPath(); c.arc(U.rand(0, s), U.rand(0, s), U.rand(rmin, rmax), 0, TAU); c.fill(); }
    c.globalAlpha = 1;
  }
  const SURF = {
    grass: (c, s) => { speckle(c, s, '#5dbb4c', ['#4aa63c', '#6fd05a', '#3f9433', '#83dd6b'], 900, 1, 5); for (let i = 0; i < 260; i++) { c.strokeStyle = U.choice(['#3a8a2e', '#7fd96a']); c.globalAlpha = 0.5; c.beginPath(); const x = U.rand(0, s), y = U.rand(0, s); c.moveTo(x, y); c.lineTo(x + U.rand(-2, 2), y - U.rand(4, 9)); c.stroke(); } c.globalAlpha = 1; },
    sand: (c, s) => speckle(c, s, '#ecd49a', ['#dcbf7e', '#f6e3b3', '#cfae6a', '#fff2cc'], 1400, 0.5, 2.5),
    snow: (c, s) => speckle(c, s, '#eef6ff', ['#dbe9fb', '#ffffff', '#cfe0f5'], 700, 1, 4),
    dirt: (c, s) => speckle(c, s, '#8a5a36', ['#7a4c2c', '#9c6a42', '#6b4125', '#a87a50'], 1100, 1, 4),
    stone: (c, s) => { c.fillStyle = '#8d8f9e'; c.fillRect(0, 0, s, s); const n = 4, w = s / n; for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { c.fillStyle = U.choice(['#9a9cab', '#83869a', '#a5a7b5', '#8e90a2']); c.fillRect(x * w + 2 + (y % 2) * w / 2, y * w + 2, w - 4, w - 4); } speckle_over(c, s, ['#6f7182', '#b8bac6'], 400); c.strokeStyle = '#6b6d7c'; c.lineWidth = 3; for (let y = 0; y <= n; y++) { c.beginPath(); c.moveTo(0, y * w); c.lineTo(s, y * w); c.stroke(); } },
    tiles: (c, s) => { const n = 4, w = s / n; for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { c.fillStyle = (x + y) % 2 ? '#ead8b8' : '#d6bd94'; c.fillRect(x * w, y * w, w, w); } c.strokeStyle = 'rgba(120,90,60,0.35)'; c.lineWidth = 2; for (let i = 0; i <= n; i++) { c.beginPath(); c.moveTo(i * w, 0); c.lineTo(i * w, s); c.moveTo(0, i * w); c.lineTo(s, i * w); c.stroke(); } speckle_over(c, s, ['#c9b48f', '#fff8ea'], 300); },
    wood: (c, s) => { const n = 6, h = s / n; for (let i = 0; i < n; i++) { c.fillStyle = U.choice(['#b57b45', '#a86f3c', '#c08850', '#9c6533']); c.fillRect(0, i * h, s, h); c.strokeStyle = 'rgba(70,40,15,0.5)'; c.lineWidth = 2; c.beginPath(); c.moveTo(0, i * h); c.lineTo(s, i * h); c.stroke(); for (let k = 0; k < 6; k++) { c.strokeStyle = 'rgba(90,50,20,0.25)'; c.beginPath(); const y = i * h + U.rand(4, h - 4); c.moveTo(0, y); c.bezierCurveTo(s * 0.3, y + U.rand(-4, 4), s * 0.6, y + U.rand(-4, 4), s, y); c.stroke(); } c.fillStyle = 'rgba(60,30,10,0.6)'; c.fillRect(U.rand(0, s), i * h + 1, 3, h - 2); } },
    ice: (c, s) => { const g = c.createLinearGradient(0, 0, s, s); g.addColorStop(0, '#d9f3ff'); g.addColorStop(1, '#a9dcf5'); c.fillStyle = g; c.fillRect(0, 0, s, s); c.strokeStyle = 'rgba(255,255,255,0.7)'; c.lineWidth = 1.5; for (let i = 0; i < 30; i++) { c.beginPath(); let x = U.rand(0, s), y = U.rand(0, s); c.moveTo(x, y); for (let k = 0; k < 4; k++) { x += U.rand(-30, 30); y += U.rand(-30, 30); c.lineTo(x, y); } c.stroke(); } },
    lava: (c, s) => { const g = c.createRadialGradient(s / 2, s / 2, 10, s / 2, s / 2, s * 0.7); g.addColorStop(0, '#ffd24a'); g.addColorStop(0.5, '#ff6a00'); g.addColorStop(1, '#b81d00'); c.fillStyle = g; c.fillRect(0, 0, s, s); for (let i = 0; i < 70; i++) { c.fillStyle = U.choice(['#ffe27a', '#ff3d00', '#8a1300', '#ffb000']); c.globalAlpha = U.rand(0.3, 0.8); c.beginPath(); c.ellipse(U.rand(0, s), U.rand(0, s), U.rand(8, 40), U.rand(4, 18), U.rand(0, 3), 0, TAU); c.fill(); } c.globalAlpha = 1; },
    water: (c, s) => { const g = c.createLinearGradient(0, 0, 0, s); g.addColorStop(0, '#2aa3d8'); g.addColorStop(1, '#1673b8'); c.fillStyle = g; c.fillRect(0, 0, s, s); c.strokeStyle = 'rgba(255,255,255,0.45)'; c.lineWidth = 2; for (let i = 0; i < 40; i++) { c.beginPath(); const x = U.rand(0, s), y = U.rand(0, s); c.moveTo(x, y); c.quadraticCurveTo(x + 10, y - 6, x + 22, y); c.stroke(); } },
    metal: (c, s) => { c.fillStyle = '#7d8899'; c.fillRect(0, 0, s, s); const n = 4, w = s / n; c.strokeStyle = '#5d6676'; c.lineWidth = 4; for (let i = 0; i <= n; i++) { c.beginPath(); c.moveTo(i * w, 0); c.lineTo(i * w, s); c.moveTo(0, i * w); c.lineTo(s, i * w); c.stroke(); } c.fillStyle = '#a9b3c2'; for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) for (const [dx, dy] of [[8, 8], [w - 8, 8], [8, w - 8], [w - 8, w - 8]]) { c.beginPath(); c.arc(x * w + dx, y * w + dy, 3, 0, TAU); c.fill(); } },
    space: (c, s) => { c.fillStyle = '#1b1640'; c.fillRect(0, 0, s, s); const n = 4, w = s / n; c.strokeStyle = 'rgba(120,200,255,0.55)'; c.lineWidth = 2; for (let i = 0; i <= n; i++) { c.beginPath(); c.moveTo(i * w, 0); c.lineTo(i * w, s); c.moveTo(0, i * w); c.lineTo(s, i * w); c.stroke(); } },
    neon: (c, s) => { c.fillStyle = '#0c0a24'; c.fillRect(0, 0, s, s); const n = 8, w = s / n; c.strokeStyle = 'rgba(255,60,200,0.8)'; c.lineWidth = 2; for (let i = 0; i <= n; i++) { c.beginPath(); c.moveTo(i * w, 0); c.lineTo(i * w, s); c.moveTo(0, i * w); c.lineTo(s, i * w); c.stroke(); } },
    checker: (c, s) => { const n = 2, w = s / n; for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { c.fillStyle = (x + y) % 2 ? '#ffffff' : '#ff5d73'; c.fillRect(x * w, y * w, w, w); } },
    carpet: (c, s) => { speckle(c, s, '#a3243b', ['#8a1d31', '#b8324a'], 600, 1, 3); c.strokeStyle = '#ffd166'; c.lineWidth = 6; c.strokeRect(12, 12, s - 24, s - 24); },
    road: (c, s) => { speckle(c, s, '#4a4d57', ['#3e4049', '#565a66', '#5e6270'], 1600, 0.5, 2); },
  };
  function speckle_over(c, s, cols, n) { for (let i = 0; i < n; i++) { c.fillStyle = U.choice(cols); c.globalAlpha = U.rand(0.1, 0.4); c.fillRect(U.rand(0, s), U.rand(0, s), U.rand(1, 4), U.rand(1, 4)); } c.globalAlpha = 1; }
  W3.surfaceTexture = (kind, repeat = 4) => canvasTex('surf-' + kind, 256, SURF[kind] || SURF.grass, repeat);
  W3.SURFACES = Object.keys(SURF);

  function gradientTex(top, mid, bottom) {
    return canvasTex('sky-' + top + mid + bottom, 256, (c, s) => {
      const g = c.createLinearGradient(0, 0, 0, s); g.addColorStop(0, top); g.addColorStop(0.55, mid); g.addColorStop(1, bottom);
      c.fillStyle = g; c.fillRect(0, 0, s, s);
    });
  }
  const SKIES = {
    day: { top: '#3a8ee6', mid: '#8fd0ff', bottom: '#e3f5ff', fog: '#cfeaff', sun: '#fff4dc', sunI: 0.95, hemiTop: '#bfe3ff', hemiBot: '#6a8a4a', hemiI: 0.68, exposure: 1.0 },
    sunset: { top: '#2b1d63', mid: '#e2557a', bottom: '#ffb36b', fog: '#f3a07a', sun: '#ffb27a', sunI: 1.01, hemiTop: '#ffb38a', hemiBot: '#5a2d55', hemiI: 0.60, exposure: 1.05 },
    night: { top: '#05061a', mid: '#141a4a', bottom: '#2a2f6b', fog: '#141a40', sun: '#9fb4ff', sunI: 0.38, hemiTop: '#4a5fb0', hemiBot: '#10122a', hemiI: 0.41, exposure: 1.15 },
    space: { top: '#03020c', mid: '#120a35', bottom: '#2c0f4f', fog: '#100830', sun: '#d9d4ff', sunI: 0.80, hemiTop: '#8a7dff', hemiBot: '#200c40', hemiI: 0.52, exposure: 1.1 },
    storm: { top: '#2a3140', mid: '#56627a', bottom: '#8e9bb0', fog: '#6f7b90', sun: '#dfe8ff', sunI: 0.59, hemiTop: '#9fb0c9', hemiBot: '#3b4250', hemiI: 0.60, exposure: 1.0 },
    snow: { top: '#7fb2e5', mid: '#c9e2f7', bottom: '#f4f9ff', fog: '#e2eef9', sun: '#fffaf0', sunI: 0.97, hemiTop: '#e6f2ff', hemiBot: '#9fb6cc', hemiI: 0.75, exposure: 1.0 },
    lava: { top: '#1a0402', mid: '#5a1204', bottom: '#c1440e', fog: '#5a1a08', sun: '#ffb070', sunI: 0.76, hemiTop: '#ff8a50', hemiBot: '#300800', hemiI: 0.60, exposure: 1.1 },
    underwater: { top: '#04324f', mid: '#0a6c94', bottom: '#33b4c9', fog: '#0f6f8f', sun: '#c9f6ff', sunI: 0.67, hemiTop: '#8fe9ff', hemiBot: '#06304a', hemiI: 0.68, exposure: 1.05 },
    indoor: { top: '#3a2a22', mid: '#5c4436', bottom: '#7a5c48', fog: '#3a2a22', sun: '#fff0d8', sunI: 0.67, hemiTop: '#ffe6c8', hemiBot: '#40281a', hemiI: 0.68, exposure: 1.05 },
  };
  W3.SKIES = Object.keys(SKIES);

  // ------------------------------------------------------------ shared materials
  const matCache = {};
  W3.mat = function (color, o = {}) {
    const k = color + JSON.stringify(o);
    if (!matCache[k]) {
      const m = new T.MeshStandardMaterial({ color, roughness: o.rough ?? 0.7, metalness: o.metal ?? 0, flatShading: o.flat ?? true, emissive: o.emissive || '#000000', emissiveIntensity: o.ei ?? 1, transparent: !!o.opacity, opacity: o.opacity ?? 1 });
      m.userData.shared = true;
      if ((o.metal ?? 0) >= 0.4) { m.userData.wantsEnv = true; m.envMapIntensity = 0.7; }
      matCache[k] = m;
    }
    return matCache[k];
  };
  const geoCache = {};
  function geo(key, make) { if (!geoCache[key]) { geoCache[key] = make(); geoCache[key].userData.shared = true; } return geoCache[key]; }
  W3.geo = geo;

  function mergeGeos(list) {
    const ng = list.map((g) => (g.index ? g.toNonIndexed() : g));
    let n = 0; ng.forEach((g) => (n += g.attributes.position.count));
    const pos = new Float32Array(n * 3), nor = new Float32Array(n * 3);
    let o = 0; ng.forEach((g) => { pos.set(g.attributes.position.array, o * 3); nor.set(g.attributes.normal.array, o * 3); o += g.attributes.position.count; });
    const out = new T.BufferGeometry(); out.setAttribute('position', new T.BufferAttribute(pos, 3)); out.setAttribute('normal', new T.BufferAttribute(nor, 3));
    return out;
  }
  function mesh(g, m, shadow = true) { const x = new T.Mesh(g, m); x.castShadow = shadow; x.receiveShadow = true; return x; }
  W3.mesh = mesh;

  // ------------------------------------------------------------ characters (cartoon people)
  // Rig: root (position + facing) > rig (squash, tumble) > hips: legs, and torso ("body", where games attach held items)
  // > shoulders/arms + neck/head. Skin, hair style and hair colour vary per seat; bots wear an antenna + visor.
  const toonGrad = (() => { const d = new Uint8Array([90, 90, 90, 170, 170, 170, 255, 255, 255]); const t = new T.DataTexture(d, 3, 1, T.RGBFormat); t.minFilter = t.magFilter = T.NearestFilter; t.generateMipmaps = false; t.needsUpdate = true; return t; })();
  const toonCache = {};
  function toon(color, o = {}) {
    const k = color + (o.emissive || '') + (o.shiny ? 's' : '');
    if (!toonCache[k]) { const m = new T.MeshToonMaterial({ color, gradientMap: toonGrad, emissive: o.emissive || '#000000', emissiveIntensity: o.ei ?? 1 }); m.userData.shared = true; toonCache[k] = m; }
    return toonCache[k];
  }
  W3.toon = toon;
  const SKINS = ['#f2c7a5', '#c68e62', '#ffdcc2', '#8d5a3b'];
  const HAIRS = ['#4a2c1a', '#1d1a22', '#f3c55a', '#c0461f'];
  const outlineMat = new T.MeshBasicMaterial({ color: 0x1a1430, side: T.BackSide }); outlineMat.userData.shared = true;
  function part(g, m, parent, x, y, z, sx, sy, sz, outline) {
    const me = new T.Mesh(g, m); me.position.set(x, y, z); me.scale.set(sx, sy, sz); me.castShadow = true; me.receiveShadow = true; parent.add(me);
    if (outline) { const ol = new T.Mesh(g, outlineMat); ol.position.copy(me.position); ol.scale.set(sx * outline, sy * outline, sz * outline); ol.rotation.copy(me.rotation); parent.add(ol); }
    return me;
  }
  function makeCharacter(col, opts = {}) {
    const idx = Math.max(0, MM.COLORS.indexOf(col));
    const sph = geo('sph24', () => new T.SphereGeometry(1, 24, 18));
    const cyl = geo('limb', () => { const gg = new T.CylinderGeometry(1, 0.85, 1, 10); gg.translate(0, -0.5, 0); return gg; });
    const skinM = toon(SKINS[idx % 4]), hairM = toon(HAIRS[idx % 4]);
    const shirtM = toon(col.main), pantsM = toon(col.dark), lightM = toon(col.light);
    const shoeM = toon('#f4f4f8'), soleM = toon('#2a2433'), eyeW = toon('#ffffff'), pupM = W3.mat('#16122a', { rough: 0.2, flat: false });
    const root = new T.Group();
    const rig = new T.Group(); root.add(rig);
    const hips = new T.Group(); hips.position.y = 0.56; rig.add(hips);
    // legs (2-bone)
    const legs = [-1, 1].map((sx) => {
      const hip = new T.Group(); hip.position.set(sx * 0.12, 0, 0); hips.add(hip);
      const thigh = new T.Mesh(cyl, pantsM); thigh.scale.set(0.085, 0.27, 0.085); thigh.castShadow = true; hip.add(thigh);
      const knee = new T.Group(); knee.position.y = -0.27; hip.add(knee);
      const shin = new T.Mesh(cyl, pantsM); shin.scale.set(0.075, 0.24, 0.075); shin.castShadow = true; knee.add(shin);
      const ankle = new T.Group(); ankle.position.y = -0.25; knee.add(ankle);
      const shoe = part(sph, shoeM, ankle, 0, -0.02, 0.05, 0.1, 0.075, 0.16); part(sph, soleM, ankle, 0, -0.06, 0.05, 0.102, 0.03, 0.162);
      return { hip, knee, ankle, shoe };
    });
    // torso = "body" (games attach held items here, around x ±0.5, y ~0.5)
    const body = new T.Group(); hips.add(body);
    const torso = part(sph, shirtM, body, 0, 0.24, 0, 0.26, 0.3, 0.2, 1.06);
    part(sph, lightM, body, 0, 0.3, 0.155, 0.13, 0.12, 0.06); // chest badge
    part(sph, pantsM, body, 0, 0.0, 0, 0.24, 0.1, 0.19); // belt/shorts top
    const badge = new T.Mesh(geo('badgestar', () => { const s = new T.Shape(); for (let i = 0; i < 10; i++) { const r = i % 2 ? 0.035 : 0.08, a = i / 10 * TAU - Math.PI / 2; i ? s.lineTo(Math.cos(a) * r, -Math.sin(a) * r) : s.moveTo(Math.cos(a) * r, -Math.sin(a) * r); } return new T.ShapeGeometry(s); }), toon('#ffffff'));
    badge.position.set(0, 0.3, 0.218); body.add(badge);
    // arms (2-bone): shoulder > upper (sleeve) > elbow > forearm (skin) > hand
    const arms = [-1, 1].map((sx) => {
      const sh = new T.Group(); sh.position.set(sx * 0.27, 0.42, 0); body.add(sh);
      part(sph, shirtM, sh, 0, 0, 0, 0.09, 0.09, 0.09);
      const up = new T.Mesh(cyl, shirtM); up.scale.set(0.068, 0.2, 0.068); up.castShadow = true; sh.add(up);
      const el = new T.Group(); el.position.y = -0.2; sh.add(el);
      const fo = new T.Mesh(cyl, skinM); fo.scale.set(0.055, 0.18, 0.055); fo.castShadow = true; el.add(fo);
      const hand = part(sph, skinM, el, 0, -0.21, 0, 0.075, 0.075, 0.075);
      return { sh, el, hand };
    });
    // head
    const neck = new T.Group(); neck.position.y = 0.52; body.add(neck);
    const head = new T.Group(); neck.add(head);
    part(sph, skinM, head, 0, 0.22, 0, 0.25, 0.24, 0.23, 1.05);
    for (const sx of [-1, 1]) part(sph, skinM, head, sx * 0.245, 0.2, 0, 0.05, 0.07, 0.04);
    part(sph, toon(MM.shade(SKINS[idx % 4], -0.12)), head, 0, 0.17, 0.225, 0.04, 0.035, 0.035); // nose
    const eyes = [-1, 1].map((sx) => {
      const e = new T.Group(); e.position.set(sx * 0.09, 0.24, 0.19); head.add(e);
      part(sph, eyeW, e, 0, 0, 0, 0.065, 0.08, 0.04);
      const pupil = part(sph, pupM, e, 0, -0.005, 0.03, 0.035, 0.045, 0.02);
      part(sph, eyeW, pupil, -0.4, 0.45, 0.8, 0.35, 0.35, 0.35);
      const lid = part(sph, skinM, e, 0, 0.012, 0.004, 0.072, 0.088, 0.046); lid.scale.y = 0.001; lid.visible = false;
      return { g: e, pupil, lid };
    });
    const brows = [-1, 1].map((sx) => { const b = part(geo('brow2', () => new T.BoxGeometry(1, 1, 1)), hairM, head, sx * 0.09, 0.345, 0.2, 0.09, 0.022, 0.02); return b; });
    const smile = new T.Mesh(geo('smile2', () => new T.TorusGeometry(0.06, 0.016, 8, 16, Math.PI)), pupM); smile.position.set(0, 0.11, 0.215); smile.rotation.z = Math.PI; head.add(smile);
    const oMouth = part(sph, pupM, head, 0, 0.1, 0.21, 0.035, 0.045, 0.02); oMouth.visible = false;
    const cheekM = new T.MeshBasicMaterial({ color: 0xff7a9a, transparent: true, opacity: 0.35 }); cheekM.userData.shared = true;
    for (const sx of [-1, 1]) { const ck = part(sph, cheekM, head, sx * 0.16, 0.15, 0.17, 0.04, 0.025, 0.015); ck.castShadow = false; ck.rotation.y = sx * 0.6; }
    // hair: one style per seat
    const hair = new T.Group(); head.add(hair);
    if (idx === 0) { part(sph, hairM, hair, 0, 0.3, -0.03, 0.255, 0.17, 0.235); for (let i = 0; i < 7; i++) { const sp = new T.Mesh(geo('spike', () => new T.ConeGeometry(0.07, 0.2, 6)), hairM); const a = -1.2 + i * 0.4; sp.position.set(Math.sin(a) * 0.15, 0.44, -0.04 + Math.cos(a) * 0.05); sp.rotation.set(-0.3, 0, -a * 0.6); sp.castShadow = true; hair.add(sp); } }
    else if (idx === 1) { part(sph, hairM, hair, 0, 0.28, -0.03, 0.255, 0.16, 0.24); const cap = part(sph, toon(col.light), hair, 0, 0.33, 0, 0.26, 0.15, 0.25); const brim = part(geo('brim', () => new T.CylinderGeometry(1, 1, 1, 20, 1, false, -Math.PI / 2, Math.PI)), toon(col.main), hair, 0, 0.31, 0.13, 0.2, 0.02, 0.22); brim.rotation.y = 0; cap.scale.y = 0.14; part(sph, toon(col.main), hair, 0, 0.47, 0, 0.04, 0.03, 0.04); }
    else if (idx === 2) { part(sph, hairM, hair, 0, 0.29, -0.04, 0.27, 0.19, 0.25); part(sph, hairM, hair, 0, 0.2, -0.17, 0.2, 0.2, 0.12); const tail = part(sph, hairM, hair, 0, 0.18, -0.32, 0.09, 0.16, 0.09); tail.rotation.x = 0.5; part(sph, toon(col.light), hair, 0, 0.28, -0.26, 0.06, 0.06, 0.06); for (const sx of [-1, 1]) part(sph, hairM, hair, sx * 0.2, 0.18, -0.02, 0.08, 0.16, 0.12); }
    else { for (let i = 0; i < 14; i++) { const a = i / 14 * TAU; part(sph, hairM, hair, Math.cos(a) * 0.17, 0.33 + Math.sin(i * 1.7) * 0.03, -0.03 + Math.sin(a) * 0.15, 0.1, 0.1, 0.1); } part(sph, hairM, hair, 0, 0.37, -0.02, 0.18, 0.12, 0.17); }
    // bot gear (shown when p.bot)
    const botGear = new T.Group(); head.add(botGear); botGear.visible = false;
    const metal = W3.mat('#c9d1dc', { metal: 0.8, rough: 0.3, flat: false });
    const ant = part(geo('antenna', () => new T.CylinderGeometry(0.012, 0.012, 0.22, 6)), metal, botGear, 0.12, 0.55, -0.05, 1, 1, 1);
    const antBall = new T.Mesh(geo('antball', () => new T.SphereGeometry(0.04, 10, 8)), W3.mat('#ff3b3b', { emissive: '#ff2020', ei: 1.5, flat: false })); antBall.position.set(0.12, 0.67, -0.05); botGear.add(antBall);
    const visor = new T.Mesh(geo('visor', () => new T.TorusGeometry(0.235, 0.045, 8, 24, Math.PI * 0.9)), new T.MeshStandardMaterial({ color: '#59e3ff', emissive: '#1aa8d6', emissiveIntensity: 0.6, transparent: true, opacity: 0.55, roughness: 0.1, metalness: 0.3 }));
    visor.position.set(0, 0.25, 0.0); visor.rotation.set(Math.PI / 2, 0, Math.PI * 0.05 + Math.PI); visor.scale.set(1, 1.05, 1); botGear.add(visor);
    for (const sx of [-1, 1]) part(geo('earbolt', () => new T.CylinderGeometry(0.06, 0.06, 0.05, 12)), metal, botGear, sx * 0.25, 0.2, 0, 1, 1, 1).rotation.z = Math.PI / 2;
    // crown, dizzy stars, ground ring
    const crown = new T.Group();
    const gold = W3.mat('#ffcc22', { rough: 0.25, metal: 0.8, emissive: '#6a4a00', ei: 0.4 });
    crown.add(mesh(geo('crownband2', () => new T.CylinderGeometry(0.16, 0.16, 0.08, 16, 1, true)), gold));
    for (let i = 0; i < 5; i++) { const sp = mesh(geo('crownspike2', () => new T.ConeGeometry(0.05, 0.12, 6)), gold); const a = i / 5 * TAU; sp.position.set(Math.cos(a) * 0.15, 0.09, Math.sin(a) * 0.15); crown.add(sp); }
    crown.position.y = 0.5; crown.visible = false; head.add(crown);
    const stars = new T.Group(); stars.position.y = 0.6; stars.visible = false; head.add(stars);
    for (let i = 0; i < 3; i++) { const s = new T.Mesh(geo('star', () => new T.OctahedronGeometry(0.08)), W3.mat('#ffe27a', { emissive: '#ffb000', ei: 0.8 })); s.userData.a = i * TAU / 3; stars.add(s); }
    const ring = new T.Mesh(geo('pring', () => new T.RingGeometry(0.5, 0.62, 32)), new T.MeshBasicMaterial({ color: col.main, transparent: true, opacity: 0.75, depthWrite: false }));
    ring.rotation.x = -Math.PI / 2; ring.position.y = 0.02; root.add(ring);
    root.userData = {
      rig, hips, body, torso, legs, arms, neck, head, eyes, brows, smile, oMouth, hair, botGear, antBall, crown, stars, ring,
      hands: arms.map((a) => a.hand), feet: legs.map((l) => l.shoe), bodyMat: shirtM,
      walk: 0, face: 0, squash: 0, spd: 0, air: 0, landT: 0, actT: 0, hitT: 0, cheerT: 0, lean: 0, lastScore: null, lookYaw: 0, lookT: 0, prevY: 0, vyEst: 0, tumble: 0, wasStun: false,
    };
    return root;
  }
  W3.makeCharacter = makeCharacter;

  const lerpA = (a, b, k) => a + (b - a) * k;
  // drive a character from a player-like state each frame: locomotion, air, gestures, reactions, face
  function poseCharacter(obj, p, dt, t) {
    const u = obj.userData;
    if (!u.legs) return;
    const k = Math.min(1, dt * 14), ks = Math.min(1, dt * 8);
    obj.position.set(p.x, (p.y || 0), p.z);
    const vx = p.vx || 0, vz = p.vz || 0;
    const rawSp = Math.hypot(vx, vz);
    u.spd = lerpA(u.spd, rawSp, Math.min(1, dt * 10));
    // facing + lean into turns
    let turn = 0;
    if (p.face !== undefined) { let d = p.face - u.face; while (d > Math.PI) d -= TAU; while (d < -Math.PI) d += TAU; u.face += d * Math.min(1, dt * 14); }
    else if (rawSp > 0.4) { const target = Math.atan2(vx, vz); let d = target - u.face; while (d > Math.PI) d -= TAU; while (d < -Math.PI) d += TAU; turn = U.clamp(d, -1, 1); u.face += d * Math.min(1, dt * 11); }
    obj.rotation.y = u.face;
    // vertical velocity estimate (games that don't use physics still get air poses)
    const y = p.y || 0;
    u.vyEst = p.vy !== undefined ? p.vy : lerpA(u.vyEst, (y - u.prevY) / Math.max(dt, 1e-3), 0.5);
    u.prevY = y;
    const airborne = p._phys ? p.grounded === false : y > 0.15;
    if (airborne) u.air += dt; else { if (u.air > 0.12) { u.landT = 0.22; } u.air = 0; }
    u.landT = Math.max(0, u.landT - dt);
    // triggers: action press, getting hit, scoring
    if (p.in && p.in.ap) u.actT = 0.32;
    u.actT = Math.max(0, u.actT - dt);
    const stunned = (p.stun || 0) > 0 || p.mood === 'dizzy';
    if (((p.stun || 0) > 0 && !u.wasStun) || (p.squash || 0) > 0.28 && u.hitT <= 0 && !airborne && u.landT <= 0) u.hitT = 0.35;
    u.wasStun = (p.stun || 0) > 0;
    u.hitT = Math.max(0, u.hitT - dt);
    if (u.lastScore !== null && p.score > u.lastScore + 0.5 && !p.out) u.cheerT = 0.8;
    u.lastScore = p.score;
    u.cheerT = Math.max(0, u.cheerT - dt);
    const win = p.celebrate === 'win', lose = p.celebrate === 'lose';
    // ---- locomotion
    const run = U.clamp(u.spd / 6.5, 0, 1.25);
    u.walk += dt * (u.spd > 0.15 ? 5.5 + u.spd * 1.15 : 0);
    const ph = u.walk;
    const L = u.legs, A = u.arms;
    let hipL = 0, hipR = 0, kneeL = 0.05, kneeR = 0.05, shL = 0, shR = 0, elL = -0.25, elR = -0.25, armOutL = 0.12, armOutR = -0.12;
    let torsoX = 0, torsoY = 0, torsoZ = 0, bob = 0, headX = 0, headY = 0, headZ = 0;
    // idle: breathing, weight shift, glance around
    const idle = 1 - U.clamp(run * 2, 0, 1);
    const breathe = Math.sin(t * 2.2 + (p.slot || 0)) * 0.012;
    u.lookT -= dt;
    if (u.lookT <= 0) { u.lookT = U.rand(1.2, 3.2); u.lookTarget = U.rand(-0.7, 0.7); }
    u.lookYaw = lerpA(u.lookYaw, (u.lookTarget || 0) * idle, Math.min(1, dt * 3));
    headY += u.lookYaw; torsoZ += Math.sin(t * 0.9 + (p.slot || 0)) * 0.03 * idle;
    armOutL += 0.06 * idle + breathe; armOutR -= 0.06 * idle + breathe;
    // walk/run cycle
    if (run > 0.01) {
      const s = Math.sin(ph), c = Math.cos(ph);
      hipL = s * 0.85 * Math.min(run, 1); hipR = -hipL;
      kneeL = 0.1 + Math.max(0, -c) * 1.25 * run; kneeR = 0.1 + Math.max(0, c) * 1.25 * run;
      shL = -s * 0.9 * Math.min(run, 1); shR = -shL;
      elL = elR = -0.35 - 0.9 * Math.min(run, 1);
      torsoX = 0.12 + 0.22 * Math.min(run, 1.2); torsoY = s * 0.18 * run;
      bob = Math.abs(Math.sin(ph)) * 0.06 * Math.min(run, 1);
      headY -= torsoY * 0.7; headX = -torsoX * 0.5;
    }
    torsoZ += -turn * 0.25 * Math.min(run, 1);
    // dash
    if ((p.dashT || 0) > 0) { torsoX = 0.55; shL = shR = 1.0; elL = elR = -0.2; armOutL = 0.4; armOutR = -0.4; headX = -0.3; }
    // air: rising tuck, falling flail
    if (airborne && u.air > 0.04) {
      if (u.vyEst > 0) { hipL = -0.9; hipR = -0.3; kneeL = 1.5; kneeR = 0.9; shL = -2.6; shR = -2.4; elL = elR = -0.3; armOutL = 0.5; armOutR = -0.5; torsoX = 0.1; }
      else if (u.vyEst < -6 || y < -0.5) { const f = Math.sin(t * 22); hipL = f * 0.5; hipR = -f * 0.5; kneeL = kneeR = 0.6; shL = -2.4 + f * 0.6; shR = -2.4 - f * 0.6; armOutL = 1.0; armOutR = -1.0; headX = -0.3; }
      else { hipL = -0.3; hipR = 0.2; kneeL = 0.7; kneeR = 0.4; shL = shR = -1.4; armOutL = 0.9; armOutR = -0.9; }
    }
    // landing crouch
    if (u.landT > 0) { const l = u.landT / 0.22; hipL = hipR = -0.6 * l; kneeL = kneeR = 1.2 * l; torsoX += 0.35 * l; bob -= 0.12 * l; }
    // action gesture: right arm swings overhead and through (throw / swing / whack / grab)
    if (u.actT > 0) { const a = 1 - u.actT / 0.32; const sw = a < 0.35 ? -2.8 * (a / 0.35) : -2.8 + 3.6 * U.easeOutCubic((a - 0.35) / 0.65); shR = sw; elR = -0.2; armOutR = -0.15; torsoY += (a < 0.35 ? 0.3 : -0.35); torsoX += 0.15; }
    // hit flinch
    if (u.hitT > 0) { const h = u.hitT / 0.35; torsoX -= 0.6 * h; headX -= 0.4 * h; shL = shR = -1.2 * h; armOutL = 1.1 * h; armOutR = -1.1 * h; }
    // dizzy wobble
    if (stunned) { headZ = Math.sin(t * 9) * 0.3; torsoZ += Math.sin(t * 9 + 1) * 0.15; armOutL = 0.6 + Math.sin(t * 7) * 0.3; armOutR = -0.6 - Math.sin(t * 7) * 0.3; }
    // scoring fist pump
    if (u.cheerT > 0 && !airborne) { const c2 = Math.sin((0.8 - u.cheerT) / 0.8 * Math.PI * 3); shL = -2.9; elL = -0.6 + c2 * 0.4; armOutL = 0.25; headX -= 0.2; }
    // end of round: winners dance, the rest slump
    if (win) { const d = t * 9; shL = -2.8 + Math.sin(d) * 0.3; shR = -2.8 - Math.sin(d) * 0.3; elL = elR = -0.4; armOutL = 0.5; armOutR = -0.5; bob = Math.abs(Math.sin(d * 0.5)) * 0.35; hipL = hipR = -0.3 * Math.abs(Math.sin(d * 0.5)); kneeL = kneeR = 0.6 * Math.abs(Math.sin(d * 0.5)); torsoY = Math.sin(d * 0.25) * 0.3; headZ = Math.sin(d * 0.5) * 0.15; }
    else if (lose) { torsoX = 0.4; headX = 0.5; shL = shR = 0.1; armOutL = 0.05; armOutR = -0.05; elL = elR = -0.05; }
    // apply (smoothed)
    L[0].hip.rotation.x = lerpA(L[0].hip.rotation.x, -hipL, k); L[1].hip.rotation.x = lerpA(L[1].hip.rotation.x, -hipR, k);
    L[0].knee.rotation.x = lerpA(L[0].knee.rotation.x, kneeL, k); L[1].knee.rotation.x = lerpA(L[1].knee.rotation.x, kneeR, k);
    L[0].ankle.rotation.x = -L[0].knee.rotation.x * 0.4 - L[0].hip.rotation.x * 0.5; L[1].ankle.rotation.x = -L[1].knee.rotation.x * 0.4 - L[1].hip.rotation.x * 0.5;
    A[0].sh.rotation.x = lerpA(A[0].sh.rotation.x, shL, k); A[1].sh.rotation.x = lerpA(A[1].sh.rotation.x, shR, k);
    A[0].sh.rotation.z = lerpA(A[0].sh.rotation.z, -armOutL, k); A[1].sh.rotation.z = lerpA(A[1].sh.rotation.z, -armOutR, k);
    A[0].el.rotation.x = lerpA(A[0].el.rotation.x, elL, k); A[1].el.rotation.x = lerpA(A[1].el.rotation.x, elR, k);
    u.body.rotation.x = lerpA(u.body.rotation.x, torsoX, ks); u.body.rotation.y = lerpA(u.body.rotation.y, torsoY, k); u.body.rotation.z = lerpA(u.body.rotation.z, torsoZ, ks);
    u.head.rotation.x = lerpA(u.head.rotation.x, headX, ks); u.head.rotation.y = lerpA(u.head.rotation.y, headY, ks); u.head.rotation.z = lerpA(u.head.rotation.z, headZ, ks);
    u.hips.position.y = 0.56 + bob - (Math.max(L[0].knee.rotation.x, L[1].knee.rotation.x) > 0.9 && !airborne ? 0.08 : 0);
    u.torso.scale.y = 0.3 * (1 + breathe);
    // squash & stretch on the whole rig
    u.squash = lerpA(u.squash, (p.squash || 0) - U.clamp(u.vyEst * 0.012, -0.12, 0.15) * (airborne ? 1 : 0), Math.min(1, dt * 16));
    u.rig.scale.set(1 + u.squash * 0.5, 1 - u.squash, 1 + u.squash * 0.5);
    // knocked out: tumble
    if (p.out) { u.tumble += dt * 9; u.rig.rotation.x = u.tumble; } else if (u.tumble) { u.tumble = 0; u.rig.rotation.x = 0; }
    // face
    const mood = p.out ? 'out' : stunned ? 'dizzy' : win ? 'grin' : lose ? 'sad' : (p.mood || (u.hitT > 0 ? 'wow' : u.cheerT > 0 ? 'grin' : 'happy'));
    const blink = ((t + (p.slot || 0) * 1.37) % 3.4) < 0.12 || mood === 'out';
    for (const e of u.eyes) { e.lid.visible = true; e.lid.scale.y = lerpA(e.lid.scale.y, blink ? 0.09 : (mood === 'angry' ? 0.04 : 0.001), Math.min(1, dt * 30)); e.pupil.position.x = U.clamp(u.lookYaw * 0.03 + (p.lookX || 0) * 0.012, -0.025, 0.025); }
    u.brows.forEach((b, i) => { const sx = i ? 1 : -1; b.rotation.z = mood === 'angry' ? sx * 0.45 : mood === 'sad' ? -sx * 0.35 : mood === 'wow' ? 0 : -sx * 0.08; b.position.y = mood === 'wow' ? 0.37 : 0.345; });
    u.smile.visible = mood === 'happy' || mood === 'angry' || mood === 'grin' || mood === 'sad';
    u.smile.rotation.z = mood === 'sad' ? 0 : Math.PI; u.smile.position.y = mood === 'sad' ? 0.08 : 0.11;
    u.smile.scale.setScalar(mood === 'grin' ? 1.35 : 1);
    u.oMouth.visible = mood === 'wow' || mood === 'dizzy' || mood === 'out';
    u.crown.visible = !!p.crown;
    u.botGear.visible = !!p.bot;
    if (p.bot) u.antBall.material.emissiveIntensity = 0.8 + Math.sin(t * 6) * 0.7;
    u.stars.visible = mood === 'dizzy';
    if (u.stars.visible) u.stars.children.forEach((s) => { s.userData.a += dt * 6; s.position.set(Math.cos(s.userData.a) * 0.3, 0, Math.sin(s.userData.a) * 0.3); s.rotation.y += dt * 8; });
    u.ring.visible = !p.out && p.ring !== false;
    u.ring.material.opacity = 0.55 + Math.sin(t * 4) * 0.2;
    obj.visible = !p.hidden;
    obj.scale.setScalar((p.scale ?? 1) * 1.05);
  }
  W3.poseCharacter = poseCharacter;

  // ------------------------------------------------------------ props
  const P = {};
  W3.props = P;
  P.tree = (o = {}) => {
    const g = new T.Group(); const s = o.scale || U.rand(0.8, 1.3);
    const trunk = mesh(geo('trunk', () => new T.CylinderGeometry(0.12, 0.18, 1, 7)), W3.mat('#8b5a2b')); trunk.position.y = 0.5; g.add(trunk);
    const leaf = W3.mat(o.color || U.choice(['#3fa34d', '#4cb85c', '#2f8f3e', '#5cc46a']));
    for (let i = 0; i < 3; i++) { const f = mesh(geo('foliage', () => new T.IcosahedronGeometry(0.6, 0)), leaf); f.position.set(U.rand(-0.25, 0.25), 1.2 + i * 0.35, U.rand(-0.25, 0.25)); f.scale.setScalar(1 - i * 0.22); f.rotation.set(U.rand(0, 3), U.rand(0, 3), 0); g.add(f); }
    g.scale.setScalar(s); return g;
  };
  P.pine = (o = {}) => {
    const g = new T.Group(); const s = o.scale || U.rand(0.8, 1.4);
    const trunk = mesh(geo('trunk', () => new T.CylinderGeometry(0.12, 0.18, 1, 7)), W3.mat('#7a4a22')); trunk.position.y = 0.35; trunk.scale.y = 0.7; g.add(trunk);
    const leaf = W3.mat(o.snow ? '#e8f4ff' : U.choice(['#2e7d4f', '#256b43', '#348f5a']));
    for (let i = 0; i < 3; i++) { const c = mesh(geo('pinecone' + i, () => new T.ConeGeometry(0.75 - i * 0.18, 0.9, 8)), leaf); c.position.y = 0.95 + i * 0.5; g.add(c); }
    g.scale.setScalar(s); return g;
  };
  P.palm = (o = {}) => {
    const g = new T.Group(); const s = o.scale || U.rand(0.9, 1.3);
    for (let i = 0; i < 6; i++) { const seg = mesh(geo('palmseg', () => new T.CylinderGeometry(0.1, 0.13, 0.45, 7)), W3.mat('#a0703c')); seg.position.set(i * 0.06, 0.22 + i * 0.42, 0); seg.rotation.z = -0.08; g.add(seg); }
    const leafM = W3.mat('#3fb25a');
    for (let i = 0; i < 7; i++) { const l = mesh(geo('palmleaf', () => new T.BoxGeometry(1.3, 0.04, 0.3)), leafM); const a = i / 7 * TAU; l.position.set(0.36 + Math.cos(a) * 0.55, 2.55, Math.sin(a) * 0.55); l.rotation.set(0, -a, -0.45); g.add(l); }
    g.scale.setScalar(s); return g;
  };
  P.rock = (o = {}) => { const m = mesh(geo('rock', () => { const gg = new T.DodecahedronGeometry(0.5, 0); const pos = gg.attributes.position; for (let i = 0; i < pos.count; i++) pos.setXYZ(i, pos.getX(i) * U.rand(0.8, 1.2), pos.getY(i) * U.rand(0.6, 1.0), pos.getZ(i) * U.rand(0.8, 1.2)); gg.computeVertexNormals(); return gg; }), W3.mat(o.color || U.choice(['#8d8f9e', '#7b7d8c', '#9a9cab']))); m.scale.setScalar(o.scale || U.rand(0.6, 1.4)); m.rotation.y = U.rand(0, TAU); m.position.y = 0.2 * m.scale.y; return m; };
  P.crate = (o = {}) => { const m = mesh(geo('crate', () => new T.BoxGeometry(1, 1, 1)), new T.MeshStandardMaterial({ map: W3.surfaceTexture('wood', 1), roughness: 0.8 })); m.scale.setScalar(o.size || 1); m.position.y = (o.size || 1) / 2; return m; };
  P.barrel = () => { const g = new T.Group(); const b = mesh(geo('barrel', () => new T.CylinderGeometry(0.4, 0.4, 1, 14)), W3.mat('#a0612e')); b.position.y = 0.5; g.add(b); for (const y of [0.2, 0.8]) { const r = mesh(geo('barrelring', () => new T.TorusGeometry(0.41, 0.03, 6, 20)), W3.mat('#444a55', { metal: 0.6, rough: 0.4 })); r.rotation.x = Math.PI / 2; r.position.y = y; g.add(r); } return g; };
  P.fence = (len = 2, o = {}) => { const g = new T.Group(); const m = W3.mat(o.color || '#c58d55'); const n = Math.max(2, Math.round(len / 0.8) + 1); for (let i = 0; i < n; i++) { const post = mesh(geo('fpost', () => new T.BoxGeometry(0.12, 0.8, 0.12)), m); post.position.set(-len / 2 + i * len / (n - 1), 0.4, 0); g.add(post); } for (const y of [0.3, 0.6]) { const rail = mesh(geo('frail' + len, () => new T.BoxGeometry(len, 0.08, 0.06)), m); rail.position.y = y; g.add(rail); } return g; };
  P.lamp = (o = {}) => { const g = new T.Group(); const pole = mesh(geo('lpole', () => new T.CylinderGeometry(0.05, 0.07, 2.2, 8)), W3.mat('#2f3340', { metal: 0.6, rough: 0.4 })); pole.position.y = 1.1; g.add(pole); const bulb = new T.Mesh(geo('lbulb', () => new T.SphereGeometry(0.18, 12, 10)), W3.mat(o.color || '#fff1b8', { emissive: o.color || '#ffd56b', ei: 1.4, flat: false })); bulb.position.y = 2.25; g.add(bulb); return g; };
  P.mushroom = () => { const g = new T.Group(); const st = mesh(geo('mstem', () => new T.CylinderGeometry(0.12, 0.15, 0.4, 8)), W3.mat('#f6ead2')); st.position.y = 0.2; g.add(st); const cap = mesh(geo('mcap', () => new T.SphereGeometry(0.32, 12, 8, 0, TAU, 0, Math.PI / 2)), W3.mat(U.choice(['#e63946', '#ff7a00', '#9b5de5']))); cap.position.y = 0.38; g.add(cap); g.scale.setScalar(U.rand(0.7, 1.4)); return g; };
  P.cactus = () => { const g = new T.Group(); const m = W3.mat('#3f9d4b'); const b = mesh(geo('cact', () => new T.CylinderGeometry(0.22, 0.25, 1.6, 8)), m); b.position.y = 0.8; g.add(b); for (const sx of [-1, 1]) { const a = mesh(geo('cactarm', () => new T.CylinderGeometry(0.13, 0.13, 0.6, 8)), m); a.position.set(sx * 0.35, 0.9 + (sx > 0 ? 0.2 : 0), 0); g.add(a); const j = mesh(geo('cactj', () => new T.CylinderGeometry(0.13, 0.13, 0.25, 8)), m); j.rotation.z = Math.PI / 2; j.position.set(sx * 0.22, 0.65 + (sx > 0 ? 0.2 : 0), 0); g.add(j); } return g; };
  P.flowers = (n = 12, spread = 2) => { const g = new T.Group(); for (let i = 0; i < n; i++) { const f = new T.Mesh(geo('flower', () => new T.SphereGeometry(0.07, 6, 5)), W3.mat(U.choice(['#ff6b9a', '#ffd23f', '#ffffff', '#c77dff', '#ff8c42']))); f.position.set(U.rand(-spread, spread), 0.08, U.rand(-spread, spread)); g.add(f); } return g; };
  P.coin = () => { const g = new T.Group(); const c = mesh(geo('coin', () => new T.CylinderGeometry(0.3, 0.3, 0.07, 20)), W3.mat('#ffcc22', { metal: 0.85, rough: 0.25, emissive: '#7a5200', ei: 0.35, flat: false })); c.rotation.x = Math.PI / 2; c.position.y = 0.5; g.add(c); return g; };
  P.gem = (color = '#4cc9f0') => { const g = new T.Group(); const m = mesh(geo('gem', () => new T.OctahedronGeometry(0.32)), W3.mat(color, { rough: 0.1, metal: 0.3, emissive: color, ei: 0.45 })); m.scale.y = 1.4; m.position.y = 0.6; g.add(m); return g; };
  P.bomb = () => { const g = new T.Group(); const b = mesh(geo('bomb', () => new T.SphereGeometry(0.35, 16, 12)), W3.mat('#22222e', { rough: 0.35, metal: 0.3, flat: false })); b.position.y = 0.35; g.add(b); const f = mesh(geo('fuse', () => new T.CylinderGeometry(0.04, 0.04, 0.25, 6)), W3.mat('#c8a060')); f.position.y = 0.75; g.add(f); const spark = new T.Mesh(geo('spark', () => new T.SphereGeometry(0.08, 8, 6)), W3.mat('#ffdd55', { emissive: '#ff8800', ei: 2 })); spark.position.y = 0.9; spark.name = 'spark'; g.add(spark); return g; };
  P.cloud = (o = {}) => { const g = new T.Group(); const m = W3.mat('#ffffff', { rough: 1, flat: false, emissive: '#8a8fa8', ei: 0.6 }); for (let i = 0; i < 5; i++) { const s = new T.Mesh(geo('cloudpuff', () => new T.SphereGeometry(1, 14, 10)), m); s.position.set(i * 0.9 - 1.8, U.rand(-0.2, 0.3), U.rand(-0.3, 0.3)); s.scale.setScalar(U.rand(0.7, 1.2)); g.add(s); } g.scale.setScalar(o.scale || 1); return g; };
  P.pillar = (h = 3, color = '#e9e1d0') => { const g = new T.Group(); const m = mesh(geo('pillar' + h, () => new T.CylinderGeometry(0.35, 0.4, h, 10)), W3.mat(color)); m.position.y = h / 2; g.add(m); const cap = mesh(geo('pcap', () => new T.BoxGeometry(1, 0.2, 1)), W3.mat(color)); cap.position.y = h + 0.1; g.add(cap); return g; };
  P.platform = (w, d, h = 0.4, color = '#a5a7b5', tex) => { const m = mesh(new T.BoxGeometry(w, h, d), tex ? new T.MeshStandardMaterial({ map: W3.surfaceTexture(tex, Math.max(1, Math.round(Math.max(w, d) / 4))), roughness: 0.8 }) : W3.mat(color)); m.position.y = -h / 2; return m; };
  P.flag = (color = '#ff4d6d') => { const g = new T.Group(); const pole = mesh(geo('fpole', () => new T.CylinderGeometry(0.03, 0.03, 2, 6)), W3.mat('#dddddd', { metal: 0.6 })); pole.position.y = 1; g.add(pole); const cloth = mesh(geo('fcloth', () => new T.BoxGeometry(0.6, 0.38, 0.02)), W3.mat(color)); cloth.position.set(0.3, 1.75, 0); cloth.name = 'cloth'; g.add(cloth); return g; };
  P.bunting = (len, colors) => { const g = new T.Group(); const n = Math.floor(len / 0.5); for (let i = 0; i < n; i++) { const tri = mesh(geo('bunt', () => new T.ConeGeometry(0.16, 0.32, 3)), W3.mat(colors ? colors[i % colors.length] : ['#ff4d6d', '#3fa7ff', '#4ee07a', '#ffcf33'][i % 4]), false); tri.rotation.x = Math.PI; const x = -len / 2 + i * 0.5 + 0.25; tri.position.set(x, -Math.sin((i + 0.5) / n * Math.PI) * 0.4, 0); g.add(tri); } return g; };
  P.crowd = (n = 10, len = 10) => { const g = new T.Group(); const cols = ['#ff4d6d', '#3fa7ff', '#4ee07a', '#ffcf33', '#c77dff', '#ff9f1c']; for (let i = 0; i < n; i++) { const b = mesh(geo('crowdb', () => new T.SphereGeometry(0.3, 10, 8)), W3.mat(U.choice(cols), { flat: false, rough: 0.5 }), false); b.position.set(-len / 2 + (i + 0.5) * len / n + U.rand(-0.1, 0.1), 0.3, U.rand(-0.15, 0.15)); b.userData.ph = U.rand(0, TAU); g.add(b); } g.userData.crowd = true; return g; };
  P.bleachers = (len = 12, rows = 3) => { const g = new T.Group(); for (let r = 0; r < rows; r++) { const step = mesh(new T.BoxGeometry(len, 0.4, 0.8), W3.mat(r % 2 ? '#6c6f80' : '#7c7f90')); step.position.set(0, 0.2 + r * 0.4, -r * 0.8); g.add(step); const cr = P.crowd(Math.floor(len * 1.2), len - 0.5); cr.position.set(0, 0.4 + r * 0.4, -r * 0.8); g.add(cr); } return g; };
  P.torch = () => { const g = new T.Group(); const s = mesh(geo('tstick', () => new T.CylinderGeometry(0.05, 0.07, 1.2, 6)), W3.mat('#6b4423')); s.position.y = 0.6; g.add(s); const fl = new T.Mesh(geo('flame', () => new T.ConeGeometry(0.14, 0.35, 8)), W3.mat('#ffb000', { emissive: '#ff6a00', ei: 2 })); fl.position.y = 1.35; fl.name = 'flame'; g.add(fl); return g; };
  P.house = (o = {}) => { const g = new T.Group(); const w = o.w || 2.4, d = o.d || 2, h = o.h || 1.8; const b = mesh(new T.BoxGeometry(w, h, d), W3.mat(o.color || U.choice(['#f6e7c8', '#ffd6d6', '#d6ecff', '#e6ffd6']))); b.position.y = h / 2; g.add(b); const roof = mesh(new T.ConeGeometry(Math.max(w, d) * 0.78, 1.1, 4), W3.mat(o.roof || U.choice(['#c0392b', '#2e86de', '#8e44ad', '#d35400']))); roof.position.y = h + 0.55; roof.rotation.y = Math.PI / 4; g.add(roof); const door = mesh(new T.BoxGeometry(0.5, 0.9, 0.05), W3.mat('#7a4a22')); door.position.set(0, 0.45, d / 2 + 0.02); g.add(door); for (const sx of [-1, 1]) { const win = new T.Mesh(new T.BoxGeometry(0.45, 0.45, 0.05), W3.mat('#bfe8ff', { emissive: '#4a7a9a', ei: 0.4 })); win.position.set(sx * w * 0.3, h * 0.6, d / 2 + 0.02); g.add(win); } return g; };
  P.balloon = (color) => { const g = new T.Group(); const b = mesh(geo('balloon', () => new T.SphereGeometry(0.35, 14, 12)), W3.mat(color || U.choice(['#ff4d6d', '#3fa7ff', '#4ee07a', '#ffcf33', '#c77dff']), { flat: false, rough: 0.25 })); b.scale.y = 1.2; b.position.y = 2.2; g.add(b); const str = new T.Mesh(geo('bstring', () => new T.CylinderGeometry(0.008, 0.008, 1.8, 4)), W3.mat('#eeeeee')); str.position.y = 1.15; g.add(str); g.userData.ph = U.rand(0, TAU); g.userData.balloon = true; return g; };
  P.star = (color = '#ffe27a') => { const m = new T.Mesh(geo('bigstar', () => { const s = new T.Shape(); for (let i = 0; i < 10; i++) { const r = i % 2 ? 0.2 : 0.5, a = i / 10 * TAU - Math.PI / 2; i ? s.lineTo(Math.cos(a) * r, Math.sin(a) * r) : s.moveTo(Math.cos(a) * r, Math.sin(a) * r); } return new T.ExtrudeGeometry(s, { depth: 0.12, bevelEnabled: false }); }), W3.mat(color, { emissive: color, ei: 0.5 })); return m; };

  // ------------------------------------------------------------ particles (instanced, pooled)
  function makeParticles(scene, max = 700) {
    const geoP = geo('pbox', () => new T.BoxGeometry(1, 1, 1));
    const m = new T.MeshBasicMaterial({ color: 0xffffff, toneMapped: false });
    const im = new T.InstancedMesh(geoP, m, max);
    im.instanceMatrix.setUsage(T.DynamicDrawUsage);
    im.frustumCulled = false;
    const col = new T.Color();
    for (let i = 0; i < max; i++) im.setColorAt(i, col.set('#ffffff'));
    scene.add(im);
    const ps = [];
    const dummy = new T.Object3D();
    return {
      burst(x, y, z, color, n = 20, o = {}) {
        for (let i = 0; i < n && ps.length < max; i++) {
          const a = U.rand(0, TAU), up = o.up !== undefined ? o.up : U.rand(0.3, 1);
          const sp = (o.speed || 6) * U.rand(0.35, 1);
          ps.push({ x, y, z, vx: Math.cos(a) * sp * (o.flat ? 1 : Math.sqrt(1 - up * up * 0.5)), vy: sp * up + (o.lift || 0), vz: Math.sin(a) * sp, life: (o.life || 0.9) * U.rand(0.6, 1.2), max: o.life || 0.9, size: (o.size || 0.15) * U.rand(0.6, 1.3), g: o.gravity ?? 12, drag: o.drag ?? 1.5, c: Array.isArray(color) ? U.choice(color) : color, spin: U.rand(-8, 8), r: U.rand(0, TAU), shrink: o.shrink !== false });
        }
      },
      confetti(x, y, z, n = 60) { this.burst(x, y, z, ['#ff4d6d', '#3fa7ff', '#4ee07a', '#ffcf33', '#c77dff', '#ff9f1c', '#ffffff'], n, { speed: 7, life: 2.2, size: 0.13, gravity: 7, drag: 1.2, up: 1, lift: 4 }); },
      dust(x, z, n = 6, color = '#d9c9a8') { this.burst(x, 0.1, z, color, n, { speed: 1.8, life: 0.5, size: 0.14, gravity: -1, up: 0.5 }); },
      update(dt) {
        for (let i = ps.length - 1; i >= 0; i--) {
          const p = ps[i]; p.life -= dt; if (p.life <= 0) { ps.splice(i, 1); continue; }
          p.vy -= p.g * dt; const d = Math.exp(-p.drag * dt); p.vx *= d; p.vy *= d; p.vz *= d;
          p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt; p.r += p.spin * dt;
          if (p.y < 0.03) { p.y = 0.03; p.vy *= -0.3; p.vx *= 0.7; p.vz *= 0.7; }
        }
        const n = Math.max(1, ps.length);
        for (let i = 0; i < n; i++) {
          const p = ps[i];
          if (!p) { dummy.position.set(0, -999, 0); dummy.scale.setScalar(0.0001); }
          else { const k = p.shrink ? Math.min(1, p.life / p.max * 1.6) : 1; dummy.position.set(p.x, p.y, p.z); dummy.rotation.set(p.r, p.r * 0.7, 0); dummy.scale.setScalar(p.size * k); im.setColorAt(i, col.set(p.c)); }
          dummy.updateMatrix(); im.setMatrixAt(i, dummy.matrix);
        }
        im.count = n; // draw only live ones (pool is front-packed)
        im.instanceMatrix.needsUpdate = true; if (im.instanceColor) im.instanceColor.needsUpdate = true;
      },
      clear() { ps.length = 0; },
      get count() { return ps.length; },
    };
  }

  // ------------------------------------------------------------ minigame context (3D) — see games/README.md
  W3.extendCtx = function (g, opts = {}) {
    const def = g.def;
    const w = W3.createWorld({ sky: 'day' });
    g.w = w; g.T = T; g.scene = w.scene; g.props = P; g.mat = W3.mat;
    const maps = def.maps || [];
    g.mapIndex = opts.map != null && maps[opts.map] ? opts.map : (maps.length ? U.randi(0, maps.length - 1) : -1);
    g.map = maps[g.mapIndex] || null;
    for (const p of g.players) {
      Object.assign(p, { x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, squash: 0, grounded: true, outT: 0, face: undefined });
      p.obj = makeCharacter(p.color); w.scene.add(p.obj);
    }
    // floor model: function (x, z) -> floor height, or null for a hole. Maps/minigames may replace it.
    g.floorAt = () => 0;
    g.gravity = 32;
    Object.assign(g, CTX3);
    if (g.map && g.map.build) g.map.build(g, w);
    // place everyone on a ring by default; init() usually overrides
    g.spawnCircle(0, 0, 3);
    return g;
  };
  const CTX3 = {
    shake(a) { this.w.cam.shake = Math.max(this.w.cam.shake, a * 0.3); },
    eliminate(p, o = {}) {
      if (p.out || this.finished) return;
      p.out = true; p.outAt = this.t + (this.outOrder++) * 1e-6; p.outT = 0;
      if (o.fx !== false) {
        const y = Math.max(0.5, (p.y || 0) + 0.6);
        this.w.fx.burst(p.x, y, p.z, [p.color.main, p.color.light, '#ffffff'], 36, { speed: 7, life: 1, size: 0.18 });
        this.w.fx.burst(p.x, y, p.z, ['#ffe27a', '#ffffff'], 12, { speed: 4, life: 0.6, size: 0.1, gravity: 2 });
        this.pop(p.x, y + 1.2, p.z, 'OUT!', p.color.light, 40);
        this.shake(10);
      }
      this.sfx('boom');
    },
    addScore(p, n = 1, o = {}) {
      if (this.finished) return;
      p.score += n;
      if (o.fx !== false) this.pop(o.x ?? p.x, o.y ?? (p.y || 0) + 1.6, o.z ?? p.z, (n > 0 ? '+' : '') + n, p.color.light, 30);
    },
    // bot helper: steer toward (tx, tz) with skill wobble; returns {x, y} input (y = +Z)
    steer(p, tx, tz, wobble = 1) {
      const dx = tx - p.x, dz = tz - p.z, d = Math.hypot(dx, dz);
      if (d < 0.15) return { x: 0, y: 0 };
      const noise = (1 - (p.bot ? p.skill : this.botSkill)) * 0.9 * wobble;
      const a = Math.atan2(dz, dx) + Math.sin(this.t * 2 + p.i * 7.3) * noise;
      const m = Math.min(1, d / 0.6);
      return { x: Math.cos(a) * m, y: Math.sin(a) * m };
    },
    // bot helper: run away from (tx, tz)
    flee(p, tx, tz) { const s = this.steer(p, tx, tz, 0.5); return { x: -s.x, y: -s.y }; },
    // free-roam movement on XZ from p.in; o: speed, accel (higher = snappier), ice (0..1 slipperiness)
    move(p, dt, o = {}) {
      const sp = (o.speed ?? 7) * (p.speedMul ?? 1);
      const k = p.stun > 0 ? 3.2 : o.ice ? U.lerp(10, 0.8, o.ice) : (o.accel ?? 14);
      const ix = p.stun > 0 ? 0 : p.in.x, iz = p.stun > 0 ? 0 : p.in.y;
      const f = 1 - Math.exp(-k * dt);
      p.vx += (ix * sp - p.vx) * f; p.vz += (iz * sp - p.vz) * f;
      p.x += p.vx * dt; p.z += p.vz * dt;
      if (Math.abs(ix) + Math.abs(iz) > 0.2) p.lookX = ix;
      if (p.grounded && Math.hypot(p.vx, p.vz) > 4 && Math.random() < dt * 8) this.w.fx.dust(p.x, p.z, 1, o.dust || '#d8c8a4');
    },
    // gravity + floor + falling. Returns 'land' on landing, 'fall' when the player drops below -6.
    physics(p, dt) {
      p._phys = true;
      const floor = this.floorAt(p.x, p.z);
      p.vy -= this.gravity * dt; p.y += p.vy * dt;
      if (floor !== null && floor !== undefined && p.y <= floor && p.y > floor - 0.8) {
        const was = !p.grounded;
        p.y = floor; p.vy = 0; p.grounded = true;
        if (was) { p.squash = 0.35; this.w.fx.dust(p.x, p.z, 6); return 'land'; }
      } else p.grounded = false;
      if (p.y < -6 && !p.fell) { p.fell = true; return 'fall'; }
      return null;
    },
    jump(p, v = 11) { if (!p.grounded) return false; p.vy = v; p.grounded = false; p.squash = -0.25; this.sfx('jump'); return true; },
    // short burst in the stick (or facing) direction with a cooldown; sets p.dashT while active
    dash(p, power = 15, cd = 1) {
      if ((p.dashCd || 0) > 0 || p.stun > 0) return false;
      let dx = p.in.x, dz = p.in.y; if (Math.hypot(dx, dz) < 0.2) { const f = p.obj.userData.face; dx = Math.sin(f); dz = Math.cos(f); }
      const n = U.norm(dx, dz); p.vx += n.x * power; p.vz += n.y * power; p.dashCd = cd; p.dashT = 0.25;
      this.sfx('whoosh'); this.w.fx.burst(p.x, 0.4, p.z, [p.color.light, '#ffffff'], 8, { speed: 3, life: 0.35, size: 0.12, gravity: 0 });
      return true;
    },
    tickTimers(p, dt) { p.dashCd = (p.dashCd || 0) - dt; p.dashT = (p.dashT || 0) - dt; p.stun = (p.stun || 0) - dt; },
    knock(p, dx, dz, power) { const n = U.norm(dx, dz); p.vx += n.x * power; p.vz += n.y * power; p.squash = 0.3; },
    // keep inside a circle {cx,cz,r} or rect {x0,x1,z0,z1}; returns true when it pushed
    bound(p, b, bounce = 0) {
      if (b.r !== undefined) {
        const dx = p.x - (b.cx || 0), dz = p.z - (b.cz || 0), d = Math.hypot(dx, dz);
        if (d > b.r) { p.x = (b.cx || 0) + dx / d * b.r; p.z = (b.cz || 0) + dz / d * b.r; const vn = (p.vx * dx + p.vz * dz) / d; if (vn > 0) { p.vx -= (1 + bounce) * vn * dx / d; p.vz -= (1 + bounce) * vn * dz / d; } return true; }
        return false;
      }
      let hit = false;
      if (p.x < b.x0) { p.x = b.x0; p.vx = Math.abs(p.vx) * bounce; hit = true; } if (p.x > b.x1) { p.x = b.x1; p.vx = -Math.abs(p.vx) * bounce; hit = true; }
      if (p.z < b.z0) { p.z = b.z0; p.vz = Math.abs(p.vz) * bounce; hit = true; } if (p.z > b.z1) { p.z = b.z1; p.vz = -Math.abs(p.vz) * bounce; hit = true; }
      return hit;
    },
    // push players out of circular obstacles [{x,z,r}]
    solid(p, list, pr = 0.5) {
      for (const o of list) { const dx = p.x - o.x, dz = p.z - o.z, d = Math.hypot(dx, dz), m = o.r + pr; if (d < m && d > 1e-4) { p.x = o.x + dx / d * m; p.z = o.z + dz / d * m; const vn = (p.vx * dx + p.vz * dz) / d; if (vn < 0) { p.vx -= vn * dx / d; p.vz -= vn * dz / d; } } }
    },
    // player vs player bumping; strength 0 = soft shove, 1 = bouncy; dashing players hit much harder
    collide(r = 0.5, strength = 0.3, onHit) {
      const ps = this.players.filter((p) => !p.out && !p.fell && Math.abs(p.y) < 1.5);
      for (let a = 0; a < ps.length; a++) for (let b = a + 1; b < ps.length; b++) {
        const p = ps[a], q = ps[b];
        const dx = q.x - p.x, dz = q.z - p.z, d = Math.hypot(dx, dz);
        if (d > 0 && d < r * 2) {
          const nx = dx / d, nz = dz / d, ov = r * 2 - d;
          p.x -= nx * ov / 2; p.z -= nz * ov / 2; q.x += nx * ov / 2; q.z += nz * ov / 2;
          const rel = (q.vx - p.vx) * nx + (q.vz - p.vz) * nz;
          if (rel < 0) {
            const j = -rel * (1 + strength) * 0.5;
            const pd = p.dashT > 0 ? 2.2 : 1, qd = q.dashT > 0 ? 2.2 : 1;
            p.vx -= nx * j * qd / pd; p.vz -= nz * j * qd / pd; q.vx += nx * j * pd / qd; q.vz += nz * j * pd / qd;
            if (-rel > 5) {
              this.w.fx.burst((p.x + q.x) / 2, 0.6, (p.z + q.z) / 2, ['#ffffff', '#ffe27a'], 8, { speed: 4, life: 0.35, size: 0.12, gravity: 4 });
              this.sfx('hit'); this.shake(Math.min(6, -rel * 0.4)); p.squash = q.squash = 0.3;
              if (onHit) onHit(p, q, -rel);
            }
          }
        }
      }
    },
    spawnCircle(cx = 0, cz = 0, r = 4, a0 = -Math.PI / 2) {
      const n = this.players.length;
      this.players.forEach((p, k) => { const a = a0 + k * TAU / n + Math.PI / 4; p.x = cx + Math.cos(a) * r; p.z = cz + Math.sin(a) * r; if (p.obj) p.obj.userData.face = 0; });
    },
    spawnLine(z = 0, x0 = -5, x1 = 5) { const n = this.players.length; this.players.forEach((p, k) => { p.x = n === 1 ? 0 : x0 + (x1 - x0) * k / (n - 1); p.z = z; }); },
    dist(a, b) { return Math.hypot(a.x - b.x, a.z - b.z); },
    nearest(p, list) { let best = null, bd = 1e9; for (const q of list) { if (q === p) continue; const d = Math.hypot(q.x - p.x, q.z - p.z); if (d < bd) { bd = d; best = q; } } return best; },
    // 3D effects
    burst(x, y, z, color, n, o) { this.w.fx.burst(x, y, z, color, n, o); },
    confetti(x, y, z, n) { this.w.fx.confetti(x, y, z, n); },
    pop(x, y, z, str, color = '#ffffff', size = 30) { const s = this.w.toScreen(x, y, z); if (!s.behind) MM.fx.text(s.x, s.y, str, color, size); },
    // add an object to the scene; returns it
    add(obj, x = 0, y = 0, z = 0) { obj.position.x = x; obj.position.y += y; obj.position.z = z; this.scene.add(obj); return obj; },
    remove(obj) { if (obj && obj.parent) obj.parent.remove(obj); },
  };

  // animate characters + world + camera every frame (also during countdown / FINISH)
  W3.animCtx = function (g, dt) {
    const w = g.w; if (!w) return;
    const pts = [];
    // end of round: winners dance, everyone else slumps
    if (g.finished && !g._celeb && MM.ranking) {
      g._celeb = true;
      const groups = MM.ranking(g);
      groups.forEach((grp, i) => grp.forEach((p) => { p.celebrate = i === 0 ? 'win' : 'lose'; if (i === 0) { p.crown = true; p.stun = 0; } }));
    }
    for (const p of g.players) {
      if (p.out && !p.keepVisible) { p.outT += dt; p.scale = Math.max(0.001, 1 - p.outT / 0.5); p.hidden = p.outT > 0.5; }
      p.squash = (p.squash || 0) * Math.exp(-12 * dt);
      if (g.finished && g.winners3 && g.winners3.includes(p)) p.crown = true;
      poseCharacter(p.obj, p, dt, w.t);
      if (!p.out && !p.fell && !p.hidden && p.y > -3) pts.push(p);
    }
    if (g.def.camera) g.def.camera(g, w.cam, dt);
    w.update(dt);
    w.frame(g.camPoints ? g.camPoints(g) : pts, dt);
  };

  // ------------------------------------------------------------ world
  W3.createWorld = function (o = {}) {
    const scene = new T.Scene();
    const camera = new T.PerspectiveCamera(o.fov || 42, 16 / 9, 0.1, 400);
    const w = {
      T, scene, camera, t: 0, updaters: [], disposables: [],
      cam: { target: new T.Vector3(0, 0, 0), dist: 16, minDist: 10, maxDist: 26, tilt: 0.78, yaw: 0, shake: 0, mode: 'follow', fixed: null, extra: [], smooth: 4, lookAhead: 0 },
    };
    // sky + lights
    w.setSky = function (kind = 'day') {
      const S = SKIES[kind] || SKIES.day;
      w.sky = kind;
      scene.background = new T.Color(S.bottom);
      if (!w.dome) {
        w.domeMat = new T.ShaderMaterial({
          side: T.BackSide, depthWrite: false, fog: false,
          uniforms: { top: { value: new T.Color() }, mid: { value: new T.Color() }, bottom: { value: new T.Color() }, sunCol: { value: new T.Color() }, sunDir: { value: new T.Vector3(-0.45, 0.35, -0.8).normalize() }, sunAmt: { value: 1 } },
          vertexShader: 'varying vec3 vDir; void main(){ vDir = normalize(position); vec4 p = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * p; }',
          fragmentShader: 'uniform vec3 top; uniform vec3 mid; uniform vec3 bottom; uniform vec3 sunCol; uniform vec3 sunDir; uniform float sunAmt; varying vec3 vDir;' +
            'void main(){ float h = vDir.y; vec3 c = h > 0.08 ? mix(mid, top, smoothstep(0.08, 0.6, h)) : mix(bottom, mid, smoothstep(-0.1, 0.08, h));' +
            ' float s = max(dot(normalize(vDir), sunDir), 0.0); c += sunCol * (pow(s, 600.0) * 2.5 + pow(s, 12.0) * 0.35) * sunAmt; gl_FragColor = vec4(c, 1.0); }',
        });
        w.dome = new T.Mesh(new T.SphereGeometry(320, 32, 16), w.domeMat); w.dome.renderOrder = -10; w.dome.frustumCulled = false; scene.add(w.dome); w.disposables.push(w.dome.geometry, w.domeMat);
        w.rim = new T.DirectionalLight('#ffffff', 0.5); w.rim.position.set(10, 8, -18); scene.add(w.rim);
      }
      const U2 = w.domeMat.uniforms; U2.top.value.set(S.top); U2.mid.value.set(S.mid); U2.bottom.value.set(S.bottom); U2.sunCol.value.set(S.sun);
      U2.sunAmt.value = kind === 'indoor' || kind === 'underwater' ? 0 : kind === 'night' ? 0.25 : 1;
      w.rim.color.set(S.hemiTop); w.rim.intensity = kind === 'night' || kind === 'space' ? 0.5 : 0.25;

      scene.fog = new T.Fog(S.bottom, o.fogNear || 35, o.fogFar || 95);
      if (!w.hemi) { w.hemi = new T.HemisphereLight(S.hemiTop, S.hemiBot, S.hemiI); scene.add(w.hemi); }
      w.hemi.color.set(S.hemiTop); w.hemi.groundColor.set(S.hemiBot); w.hemi.intensity = S.hemiI;
      if (!w.sun) {
        w.sun = new T.DirectionalLight(S.sun, S.sunI);
        w.sun.position.set(-12, 22, 10); w.sun.castShadow = true;
        w.sun.shadow.mapSize.set(W3._shadowSize || 2048, W3._shadowSize || 2048);
        const sc = w.sun.shadow.camera; sc.left = -26; sc.right = 26; sc.top = 26; sc.bottom = -26; sc.near = 1; sc.far = 80;
        w.sun.shadow.bias = -0.0005; w.sun.shadow.normalBias = 0.03;
        scene.add(w.sun); scene.add(w.sun.target);
      }
      w.sun.color.set(S.sun); w.sun.intensity = S.sunI;
      w.exposure = S.exposure;
      if (kind === 'night' || kind === 'space') w.addStars();
    };
    w.addStars = function (n = 500) {
      if (w._stars) return;
      const g = new T.BufferGeometry(); const pos = new Float32Array(n * 3);
      for (let i = 0; i < n; i++) { const a = U.rand(0, TAU), b = U.rand(0.05, 1.2), r = 150; pos[i * 3] = Math.cos(a) * Math.cos(b) * r; pos[i * 3 + 1] = Math.sin(b) * r; pos[i * 3 + 2] = Math.sin(a) * Math.cos(b) * r - 40; }
      g.setAttribute('position', new T.BufferAttribute(pos, 3));
      w._stars = new T.Points(g, new T.PointsMaterial({ color: 0xffffff, size: 0.8, fog: false }));
      scene.add(w._stars); w.disposables.push(g);
    };
    w.setSky(o.sky || 'day');
    w.fx = makeParticles(scene);
    w.add = (obj, x = 0, y = 0, z = 0) => { obj.position.set(x, obj.position.y + y, z); scene.add(obj); return obj; };
    w.onUpdate = (fn) => w.updaters.push(fn);
    // ground: big plane with a surface texture; or an island (cylinder) with sides
    w.ground = function (kind = 'grass', size = 80, gopt = {}) {
      const m = new T.MeshStandardMaterial({ map: W3.surfaceTexture(kind, Math.round(size / (gopt.tile || 4))), roughness: kind === 'ice' ? 0.15 : 0.9, metalness: kind === 'metal' ? 0.4 : 0 });
      if (kind === 'lava') { m.emissive = new T.Color('#ff5a00'); m.emissiveMap = m.map; m.emissiveIntensity = 0.9; }
      const g = new T.Mesh(new T.PlaneGeometry(size, size), m); g.rotation.x = -Math.PI / 2; g.receiveShadow = true;
      g.position.y = gopt.y || 0; scene.add(g); w.disposables.push(g.geometry, m);
      if (gopt.scroll) w.onUpdate((dt) => { m.map.offset.x += gopt.scroll[0] * dt; m.map.offset.y += gopt.scroll[1] * dt; });
      // grass is planted on the first frame, after the map is built, so it can skip anything standing on the ground
      if (kind === 'grass' && quality < 2 && gopt.grass !== false) w._grassReq = { radius: Math.min(size / 2, 48), y: gopt.y || 0, rMin: gopt.grassFrom ?? 9, ground: g };
      return g;
    };
    // swaying grass tufts (one instanced mesh; wind in the vertex shader)
    w.grass = function (radius = 40, y = 0, n, rMin = 16) {
      n = n || (quality === 0 ? 5000 : 2200);
      const blade = new T.ConeGeometry(0.05, 0.42, 3, 1); blade.translate(0, 0.21, 0);
      const parts = [];
      for (let k = 0; k < 3; k++) { const b = blade.clone(); b.rotateZ((k - 1) * 0.35); b.translate((k - 1) * 0.06, 0, (k % 2) * 0.05); parts.push(b); }
      const geoG = mergeGeos(parts);
      const mat = new T.MeshLambertMaterial({ color: '#ffffff' });
      const time = { value: 0 };
      mat.onBeforeCompile = (sh) => {
        sh.uniforms.uTime = time;
        sh.vertexShader = 'uniform float uTime;\n' + sh.vertexShader.replace('#include <begin_vertex>',
          '#include <begin_vertex>\n vec4 wp = instanceMatrix * vec4(transformed, 1.0); float sway = sin(uTime * 2.2 + wp.x * 0.35 + wp.z * 0.27) * 0.12 * position.y * 2.4; transformed.x += sway; transformed.z += sway * 0.5;');
      };
      mat.userData.time = time;
      const im = new T.InstancedMesh(geoG, mat, n);
      const d = new T.Object3D(), c = new T.Color();
      // skip spots covered by anything else (tracks, platforms, floors, props): ray down onto the scene
      const blockers = [];
      scene.updateMatrixWorld(true);
      scene.traverse((o) => { if (o.isMesh && o !== w._grassGround && o !== w.dome && !o.isInstancedMesh && o.visible && !(o.material && o.material.transparent && o.material.opacity < 0.5)) blockers.push(o); });
      const ray = new T.Raycaster(), down = new T.Vector3(0, -1, 0), from = new T.Vector3();
      let placed = 0;
      for (let tries = 0; tries < n * 3 && placed < n; tries++) {
        const a = Math.random() * TAU, r = Math.sqrt(U.rand((rMin / radius) ** 2, 1)) * radius;
        const x = Math.cos(a) * r, z = Math.sin(a) * r;
        from.set(x, y + 30, z); ray.set(from, down); ray.far = 31;
        const hit = ray.intersectObjects(blockers, false)[0];
        if (hit && hit.point.y > y - 0.3) continue;
        d.position.set(x, y, z); d.rotation.y = Math.random() * TAU; d.scale.setScalar(U.rand(0.6, 1.4)); d.updateMatrix();
        im.setMatrixAt(placed, d.matrix); im.setColorAt(placed, c.setHSL(U.rand(0.24, 0.31), U.rand(0.45, 0.65), U.rand(0.32, 0.5)));
        placed++;
      }
      im.count = placed;
      im.receiveShadow = true; scene.add(im);
      w.grassMat = mat; w.disposables.push(geoG, mat);
      return im;
    };
    w.island = function (kind = 'grass', r = 10, depth = 3, side = '#8a5a36', shape = 'circle', h2) {
      const top = new T.MeshStandardMaterial({ map: W3.surfaceTexture(kind, Math.round(r / 2)), roughness: kind === 'ice' ? 0.15 : 0.85 });
      const sideM = new T.MeshStandardMaterial({ color: side, roughness: 0.95, flatShading: true });
      const geoI = shape === 'box' ? new T.BoxGeometry(r * 2, depth, (h2 || r) * 2) : new T.CylinderGeometry(r, r * 0.82, depth, 48, 1);
      const isl = new T.Mesh(geoI, shape === 'box' ? [sideM, sideM, top, sideM, sideM, sideM] : [sideM, top, sideM]);
      isl.position.y = -depth / 2; isl.receiveShadow = true; isl.castShadow = true;
      scene.add(isl); w.disposables.push(isl.geometry, top, sideM);
      return isl;
    };
    w.liquid = function (kind = 'water', size = 120, y = -1.2) {
      const m = new T.MeshStandardMaterial({ map: W3.surfaceTexture(kind, Math.round(size / 6)), roughness: kind === 'water' ? 0.15 : 0.6, metalness: kind === 'water' ? 0.1 : 0, transparent: kind === 'water', opacity: kind === 'water' ? 0.92 : 1 });
      if (kind === 'lava') { m.emissive = new T.Color('#ff4a00'); m.emissiveMap = m.map; m.emissiveIntensity = 1.0; }
      if (kind === 'water') { m.roughness = 0.12; m.metalness = 0.2; m.userData.water = true; }
      const seg = quality === 0 ? 72 : 36;
      const g = new T.Mesh(new T.PlaneGeometry(size, size, seg, seg), m); g.rotation.x = -Math.PI / 2; g.position.y = y; g.receiveShadow = true;
      scene.add(g); w.disposables.push(g.geometry, m);
      const pos = g.geometry.attributes.position, base = Float32Array.from(pos.array);
      let acc = 0;
      w.onUpdate((dt, t) => {
        m.map.offset.x = t * 0.02; m.map.offset.y = Math.sin(t * 0.5) * 0.03;
        acc += dt; if (acc < 1 / 30) return; acc = 0;
        const amp = kind === 'lava' ? 0.18 : 0.12;
        for (let i = 0; i < pos.count; i++) {
          const x = base[i * 3], z = base[i * 3 + 1];
          pos.array[i * 3 + 2] = Math.sin(x * 0.35 + t * 1.4) * amp + Math.cos(z * 0.28 + t * 1.1) * amp * 0.8;
        }
        pos.needsUpdate = true; g.geometry.computeVertexNormals();
      });
      return g;
    };
    // scatter props in a ring band or a box, away from the play area
    w.scatter = function (make, n, rMin, rMax, cx = 0, cz = 0) {
      for (let i = 0; i < n; i++) { const a = U.rand(0, TAU), r = U.rand(rMin, rMax); const o2 = make(); o2.position.x = cx + Math.cos(a) * r; o2.position.z = cz + Math.sin(a) * r; o2.rotation.y = U.rand(0, TAU); scene.add(o2); }
    };
    w.clouds = function (n = 6, y = 14) {
      for (let i = 0; i < n; i++) { const cl = P.cloud({ scale: U.rand(1, 2) }); cl.position.set(U.rand(-60, 60), y + 6 + U.rand(-2, 5), U.rand(-80, -45)); cl.traverse((m2) => { m2.castShadow = false; }); scene.add(cl); const sp = U.rand(0.3, 0.9); w.onUpdate((dt) => { cl.position.x += sp * dt; if (cl.position.x > 70) cl.position.x = -70; }); }
    };
    w.point = function (color, intensity, dist, x, y, z) { const l = new T.PointLight(color, intensity, dist, 2); l.position.set(x, y, z); scene.add(l); return l; };
    // camera control
    w.frame = function (points, dt) {
      const c = w.cam;
      if (c.fixed) {
        camera.position.lerp(new T.Vector3(...c.fixed.pos), Math.min(1, dt * c.smooth));
        const look = new T.Vector3(...c.fixed.look);
        c.target.lerp(look, Math.min(1, dt * c.smooth));
      } else {
        let minX = 1e9, maxX = -1e9, minZ = 1e9, maxZ = -1e9, n = 0, sy = 0;
        for (const p of points.concat(c.extra)) { if (!p) continue; n++; minX = Math.min(minX, p.x); maxX = Math.max(maxX, p.x); minZ = Math.min(minZ, p.z); maxZ = Math.max(maxZ, p.z); sy += p.y || 0; }
        if (!n) { minX = maxX = c.target.x; minZ = maxZ = c.target.z; n = 1; }
        const cx = (minX + maxX) / 2, cz = (minZ + maxZ) / 2 + c.lookAhead;
        const spread = Math.max((maxX - minX) * 0.62, (maxZ - minZ) * 1.05);
        const want = U.clamp(spread + c.minDist, c.minDist, c.maxDist);
        c.dist += (want - c.dist) * Math.min(1, dt * c.smooth * 0.6);
        c.target.lerp(new T.Vector3(cx, (sy / n) * 0.5, cz), Math.min(1, dt * c.smooth));
        const pos = new T.Vector3(c.target.x + Math.sin(c.yaw) * Math.cos(c.tilt) * c.dist, c.target.y + Math.sin(c.tilt) * c.dist, c.target.z + Math.cos(c.yaw) * Math.cos(c.tilt) * c.dist);
        camera.position.lerp(pos, Math.min(1, dt * c.smooth * 1.5));
      }
      const sh = c.shake; c.shake *= Math.exp(-7 * dt); if (c.shake < 0.01) c.shake = 0;
      camera.lookAt(c.target.x + U.rand(-1, 1) * sh * 0.05, c.target.y + U.rand(-1, 1) * sh * 0.05, c.target.z);
      // keep the shadow camera centred on the action
      w.sun.position.set(c.target.x - 12, 22, c.target.z + 10); w.sun.target.position.copy(c.target);
    };
    w.snapCamera = function () { const c = w.cam; c.dist = (c.minDist + c.maxDist) * 0.5; const pos = c.fixed ? new T.Vector3(...c.fixed.pos) : new T.Vector3(c.target.x + Math.sin(c.yaw) * Math.cos(c.tilt) * c.dist, Math.sin(c.tilt) * c.dist, c.target.z + Math.cos(c.yaw) * Math.cos(c.tilt) * c.dist); camera.position.copy(pos); if (c.fixed) c.target.set(...c.fixed.look); camera.lookAt(c.target); };
    w.update = function (dt) {
      w.t += dt;
      for (const f of w.updaters) f(dt, w.t);
      w.fx.update(dt);
      scene.traverse((ob) => {
        if (ob.userData.crowd) ob.children.forEach((b) => { b.position.y = 0.3 + Math.abs(Math.sin(w.t * 5 + b.userData.ph)) * 0.18; });
        else if (ob.userData.balloon) { ob.position.y = Math.sin(w.t * 1.5 + ob.userData.ph) * 0.15; ob.rotation.z = Math.sin(w.t + ob.userData.ph) * 0.05; }
        else if (ob.name === 'flame') { ob.scale.set(1 + Math.sin(w.t * 25 + ob.id) * 0.12, 1 + Math.sin(w.t * 19 + ob.id) * 0.2, 1); }
        else if (ob.name === 'spark') { ob.scale.setScalar(0.8 + Math.random() * 0.6); }
        else if (ob.name === 'cloth') { ob.rotation.y = Math.sin(w.t * 4 + ob.id) * 0.3; }
      });
    };
    w.render = function () {
      if (!renderer) return;
      resize();
      if (w.dome) w.dome.position.copy(camera.position);
      if (w._grassReq) { const q = w._grassReq; w._grassReq = null; w._grassGround = q.ground; try { w.grass(q.radius, q.y, undefined, q.rMin); } catch (e) { console.warn(e); } }
      if (w.grassMat) w.grassMat.userData.time.value = w.t;
      renderWorld(w);
    };
    // project a world point to the 1280x720 overlay
    w.toScreen = function (x, y, z) { const v = new T.Vector3(x, y, z).project(camera); return { x: (v.x + 1) / 2 * MM.W, y: (1 - v.y) / 2 * MM.H, behind: v.z > 1 }; };
    w.dispose = function () {
      scene.traverse((ob) => {
        if (ob.geometry && !ob.geometry.userData.shared) ob.geometry.dispose();
        if (ob.material) (Array.isArray(ob.material) ? ob.material : [ob.material]).forEach((m) => { if (!m.userData.shared) { if (m.map && !m.map.userData?.shared) m.map.dispose(); m.dispose(); } });
      });
      w.disposables.forEach((d) => d && d.dispose && !d.userData?.shared && d.dispose());
      if (renderer) renderer.renderLists.dispose();
    };
    w.snapCamera();
    return w;
  };
})();
