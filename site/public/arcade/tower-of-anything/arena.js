/* Tower of Anything - the arena: a round floor with two carved pedestals, high on a huge spiral tower of floating
 * floors. Every floor is its own place: its own floor pattern, edge, pedestals, landmarks in the distance, ambient
 * life (GPU point layers), sky (sun/moon/cirrus/aurora), cloud sea and light. The tower core has a spiral stair and
 * lit balconies, and the floors you beat (and the ones still above) hang around it. Also the climb between floors
 * (the tower turns and drops away so the next floor comes into place).
 * Public API (used by game.js): new Arena(scene, renderer, fx, camera, q), Arena.THEMES / PED_X / PED_H, setFloor(n),
 * startClimb(n, dur), climbProgress(), finishClimb(), pedestal(side, out, which), update(dt, cam), strike(),
 * .sky .key .dark .darkTarget .floor .theme
 */
(function () {
  'use strict';
  const TOA = window.TOA;
  const U = TOA.U, G = TOA.G;

  const SINK = 80, CORE_Z = -34, FLOOR_DY = 18, THETA = (Math.PI * 2) / 10, PED_X = 4.75, PED_H = 1.0, PLAT_R = 8.4, CORE_R = 4.6;

  const THEMES = [
    null,
    { key: 'sunrise', name: 'Sunrise Cliffs', sky: { top: '#3f6fc6', mid: '#ffae7a', bot: '#ffdcb4', sun: '#fff0c8', dir: [-0.55, 0.1, -0.83], size: 0.035, stars: 0, neb: 0, cirrus: 0.7, cirrusCol: '#ffd6bc' },
      fog: ['#f2bd96', 40, 340], hemi: ['#ffd9b5', '#6b4f6e', 0.95], key: ['#ffd2a2', 2.1], rim: ['#ff8fc0', 1.3],
      stone: '#c9a983', dark: '#7a5f48', trim: '#e7b96a', rune: '#ffb347', cloud: '#fff1e2', shade: '#d98d8a', ambient: 'dust', props: ['banners', 'torches'], scenery: 'cliffs', opp: 1,
      floor: 'flag', ped: 'classic', edge: 'merlons', rays: ['#ffd9a0', 0.2] },
    { key: 'garden', name: 'Cloud Garden', sky: { top: '#2a78de', mid: '#9fd3ff', bot: '#e8f6ff', sun: '#ffffff', dir: [0.45, 0.55, -0.7], size: 0.02, stars: 0, neb: 0, cirrus: 0.45, cirrusCol: '#ffffff' },
      fog: ['#c4e4ff', 40, 340], hemi: ['#e2f3ff', '#5f8a4a', 1.05], key: ['#fff7e6', 2.2], rim: ['#c4f2ff', 0.9],
      stone: '#e2dccb', dark: '#8f8a7a', trim: '#7fd06a', rune: '#5dff86', cloud: '#ffffff', shade: '#a9c8e8', ambient: 'petal', props: ['trees', 'flowers'], scenery: 'islands',
      floor: 'garden', ped: 'marble', edge: 'grass', rays: ['#fffbe8', 0.12] },
    { key: 'crystal', name: 'Crystal Sky', sky: { top: '#130b38', mid: '#6b3fc9', bot: '#f08ad8', sun: '#ffe0ff', dir: [0.5, 0.32, -0.8], size: 0.05, stars: 0.6, neb: 0.35, nebCol: '#ff6ad5', moon: [-0.62, 0.16, -0.77], moonSize: 0.05, moonCol: '#ffe6ff' },
      fog: ['#8656cc', 40, 320], hemi: ['#cbb2ff', '#2a1a4a', 0.95], key: ['#e8d8ff', 1.8], rim: ['#6af0ff', 1.6],
      stone: '#8d84b8', dark: '#463e6a', trim: '#bfa6ff', rune: '#7af4ff', cloud: '#e4ccff', shade: '#7a5ab8', ambient: 'sparkle', props: ['crystals'], scenery: 'spires',
      floor: 'hex', ped: 'crystal', edge: 'shards', seaGlow: ['#ff7ae6', 0.25] },
    { key: 'lava', name: 'Lava Forge', sky: { top: '#160604', mid: '#8a1e0a', bot: '#ff6a1a', sun: '#ff9a3a', dir: [-0.2, 0.04, -0.98], size: 0.08, stars: 0, neb: 0.3, nebCol: '#3a0a04', cirrus: 0.5, cirrusCol: '#2a0c08' },
      fog: ['#5e1a0c', 36, 300], hemi: ['#ff9a6a', '#200806', 0.8], key: ['#ffb27a', 1.7], rim: ['#ff4a12', 2.2],
      stone: '#4d3c37', dark: '#221816', trim: '#ff7a1a', rune: '#ff4a00', cloud: '#7a3626', shade: '#240a06', ambient: 'ember', props: ['lavafalls', 'braziers', 'anvils'], scenery: 'volcanoes',
      floor: 'basalt', ped: 'basalt', edge: 'teeth', seaGlow: ['#ff4a10', 1.0] },
    { key: 'frozen', name: 'Frozen Peak', sky: { top: '#1f4f9a', mid: '#9fcbf0', bot: '#dff0ff', sun: '#fff6e0', dir: [0.6, 0.22, -0.76], size: 0.025, stars: 0.15, neb: 0.5, nebCol: '#5dffb0', aurora: 1, cirrus: 0.3, cirrusCol: '#ffffff' },
      fog: ['#a9cdee', 40, 300], hemi: ['#cfe4ff', '#3a5070', 0.72], key: ['#fff1de', 1.65], rim: ['#7fd8ff', 1.6],
      stone: '#bccddb', dark: '#6a7f94', trim: '#9fe8ff', rune: '#4fd2ff', cloud: '#ffffff', shade: '#9fb8d8', ambient: 'snow', props: ['icespikes', 'torches'], scenery: 'peaks',
      floor: 'ice', ped: 'ice', edge: 'icicles', rays: ['#e8f8ff', 0.1] },
    { key: 'storm', name: 'Storm Spire', sky: { top: '#0c1222', mid: '#36465f', bot: '#5f6f86', sun: '#bcd0ff', dir: [0.2, 0.5, -0.8], size: 0.0, stars: 0, neb: 0.25, nebCol: '#7fd4ff', cirrus: 0.8, cirrusCol: '#1c2434' },
      fog: ['#2c384d', 32, 260], hemi: ['#8a9ab8', '#1a1a24', 0.75], key: ['#c8d4ff', 1.5], rim: ['#7fd4ff', 2.0],
      stone: '#5a6270', dark: '#2a2e36', trim: '#ffe94a', rune: '#7fd4ff', cloud: '#4c566b', shade: '#161c2a', ambient: 'rain', props: ['rods', 'torches'], scenery: 'stormspires', lightning: true,
      floor: 'plates', ped: 'tech', edge: 'rail', seaGlow: ['#5a8aff', 0.15] },
    { key: 'neon', name: 'Neon Sky City', sky: { top: '#05030f', mid: '#2a0a4a', bot: '#ff2f9a', sun: '#ff6ad0', dir: [0, 0.09, -1], size: 0.11, stars: 0.5, neb: 0, stripes: 1 },
      fog: ['#3a0c4a', 40, 320], hemi: ['#a04aff', '#0a0418', 0.8], key: ['#d8b8ff', 1.4], rim: ['#41f0ff', 2.4],
      stone: '#2e2e40', dark: '#141420', trim: '#ff2fd6', rune: '#41f0ff', cloud: '#5a1a6a', shade: '#1a0628', ambient: 'pixel', props: ['neon', 'signs'], scenery: 'city',
      floor: 'grid', ped: 'neon', edge: 'neon', seaGlow: ['#ff2fa0', 0.55] },
    { key: 'temple', name: 'Sunset Temple', sky: { top: '#3a2a6a', mid: '#ff7a3a', bot: '#ffcf6a', sun: '#ffe7a0', dir: [0.25, 0.06, -0.97], size: 0.07, stars: 0, neb: 0, cirrus: 0.8, cirrusCol: '#ff9a7a' },
      fog: ['#e8915a', 40, 340], hemi: ['#ffcf9a', '#5a2a3a', 1.0], key: ['#ffd09a', 2.1], rim: ['#ff6a3a', 1.5],
      stone: '#d9b48a', dark: '#8a5a3a', trim: '#ffd36a', rune: '#ffb000', cloud: '#ffd9b0', shade: '#c8607a', ambient: 'petal', props: ['columns', 'statues', 'lanterns'], scenery: 'pagodas',
      floor: 'mandala', ped: 'lotus', edge: 'lotus', rays: ['#ffcf80', 0.2] },
    { key: 'space', name: 'Edge of Space', sky: { top: '#000004', mid: '#050c30', bot: '#2a6aff', sun: '#ffffff', dir: [-0.7, 0.3, -0.65], size: 0.02, stars: 1, neb: 0.4, nebCol: '#6a5cff' },
      fog: ['#0a1030', 70, 320], hemi: ['#9ab8ff', '#0a0a1a', 0.6], key: ['#ffffff', 2.1], rim: ['#4ab0ff', 1.7],
      stone: '#767b88', dark: '#353946', trim: '#4ab0ff', rune: '#9fd8ff', cloud: '#000000', shade: '#000000', ambient: 'stars', props: ['satellites', 'rocks'], scenery: 'earth', noClouds: true,
      floor: 'hull', ped: 'hull', edge: 'lights' },
    { key: 'void', name: 'The Void Crown', sky: { top: '#020005', mid: '#1a0630', bot: '#4a0a6a', sun: '#ff4df2', dir: [0, 0.3, -1], size: 0.0, stars: 0.4, neb: 1, nebCol: '#b04dff', swirl: 1 },
      fog: ['#16061f', 32, 280], hemi: ['#8a4aff', '#050008', 0.7], key: ['#d8b0ff', 1.5], rim: ['#ff4df2', 2.4],
      stone: '#2c2234', dark: '#120c18', trim: '#b04dff', rune: '#ff4df2', cloud: '#2a0a3a', shade: '#05000a', ambient: 'void', props: ['crown', 'obsidian', 'voidfire'], scenery: 'eye', boss: true,
      floor: 'obsidian', ped: 'obsidian', edge: 'void', seaGlow: ['#8a2aff', 0.6] },
  ];

  // ------------------------------------------------------------------ shaders
  const NOISE = `
    float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
    float noise(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f); return mix(mix(hash(i), hash(i+vec2(1,0)), f.x), mix(hash(i+vec2(0,1)), hash(i+vec2(1,1)), f.x), f.y); }`;
  const SKY_V = `varying vec3 vDir; void main(){ vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`;
  const SKY_F = `
    uniform vec3 uTop, uMid, uBot, uSun, uNebCol, uMoonCol, uCirrusCol; uniform vec3 uSunDir, uMoonDir;
    uniform float uSunSize, uStars, uTime, uDark, uFlash, uNeb, uSwirl, uAurora, uStripes, uMoonSize, uCirrus;
    varying vec3 vDir;
    ${NOISE}
    float fbm(vec2 p){ float v = 0.0, a = 0.5; for (int i = 0; i < 5; i++){ v += a * noise(p); p *= 2.03; a *= 0.5; } return v; }
    float fbm3(vec2 p){ float v = 0.0, a = 0.5; for (int i = 0; i < 3; i++){ v += a * noise(p); p *= 2.11; a *= 0.5; } return v; }
    void main(){
      vec3 d = normalize(vDir); float h = d.y;
      vec3 col = h > 0.0 ? mix(uMid, uTop, pow(smoothstep(0.0, 0.65, h), 0.75)) : mix(uMid, uBot, smoothstep(0.0, -0.3, h));
      col += uMid * 0.25 * exp(-abs(h) * 18.0);
      float sd = max(dot(d, normalize(uSunDir)), 0.0);
      // warm horizon glow under the sun
      vec2 hd = normalize(d.xz + vec2(1e-4)), hs = normalize(uSunDir.xz + vec2(1e-4));
      col += uSun * pow(max(dot(hd, hs), 0.0), 5.0) * exp(-abs(h) * 6.0) * 0.22;
      vec2 sp = vec2(atan(d.z, d.x), asin(clamp(d.y, -1.0, 1.0)));
      if (uCirrus > 0.0) {
        float cn = fbm3(vec2(sp.x * 2.6 + uTime * 0.004, sp.y * 20.0 - sp.x * 1.5));
        float band = smoothstep(-0.02, 0.05, h) * smoothstep(0.5, 0.12, h);
        float cc = smoothstep(0.48, 0.78, cn) * band;
        col = mix(col, uCirrusCol * (0.8 + 0.6 * pow(sd, 3.0)), cc * uCirrus * 0.7);
      }
      if (uSunSize > 0.0) {
        float disk = smoothstep(1.0 - uSunSize * 0.12, 1.0 - uSunSize * 0.1, sd);
        if (uStripes > 0.0) { float yy = (d.y - uSunDir.y) * 90.0; disk *= step(0.0, sin(yy * 1.0 + uTime * 0.6) + 0.55 + (d.y - uSunDir.y) * 25.0); }
        col += uSun * (pow(sd, 9.0) * 0.45 + pow(sd, 60.0) * 0.6) + uSun * disk * 1.6;
      }
      if (uMoonSize > 0.0) {
        vec3 md = normalize(uMoonDir); float mm = dot(d, md);
        float disk = smoothstep(1.0 - uMoonSize * 0.1, 1.0 - uMoonSize * 0.092, mm);
        float cr = noise(d.xy * 260.0) * 0.5 + noise(d.yz * 120.0) * 0.5;
        col = mix(col, uMoonCol * (0.78 + 0.3 * cr), disk) + uMoonCol * pow(max(mm, 0.0), 300.0) * 0.35;
      }
      if (uNeb > 0.0) {
        vec2 q = sp * vec2(2.0, 3.0);
        if (uSwirl > 0.0) { float r = length(d.xy - vec2(0.0, 0.25)); q += vec2(sin(r * 6.0 - uTime * 0.15), cos(r * 5.0 + uTime * 0.12)) * 1.2; }
        float n = fbm(q + vec2(uTime * 0.01, 0.0));
        float m = smoothstep(0.45, 0.85, n) * smoothstep(-0.1, 0.3, h);
        if (uAurora > 0.0) { float band = sin(sp.x * 5.0 + fbm(sp * 3.0 + uTime * 0.05) * 4.0 + uTime * 0.2); m = smoothstep(0.2, 1.0, band) * smoothstep(0.03, 0.22, h) * smoothstep(0.75, 0.35, h) * (0.6 + 0.4 * n); }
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
    uniform vec3 uCol, uShade, uFog, uSun, uGlow; uniform float uTime, uOpacity, uDark, uGlowAmt, uFlash; uniform vec3 uCam;
    varying vec3 vW;
    ${NOISE}
    float fbm(vec2 p){ float v = 0.0, a = 0.5; for (int i = 0; i < 5; i++){ v += a * noise(p); p = p * 2.07 + vec2(1.7, 9.2); a *= 0.5; } return v; }
    void main(){
      vec2 p = vW.xz * 0.018 + vec2(uTime * 0.012, uTime * 0.004);
      float n = fbm(p); float n2 = fbm(p * 2.3 - vec2(uTime * 0.01, 0.0));
      float c = smoothstep(0.32, 0.75, n * 0.7 + n2 * 0.4);
      vec3 col = mix(uShade, uCol, c) + uSun * pow(c, 3.0) * 0.25;
      float dist = length(vW.xz - uCam.xz);
      float f = smoothstep(80.0, 520.0, dist);
      col += uGlow * uGlowAmt * pow(1.0 - c, 2.2) * (0.6 + 0.4 * sin(uTime * 0.7 + n2 * 14.0)) * (1.0 - f * 0.7);
      col += vec3(0.6, 0.7, 1.0) * uFlash * c * 0.5;
      col = mix(col, uFog, f * (1.0 - uGlowAmt * 0.3));
      col = mix(col, col * 0.15, uDark);
      gl_FragColor = vec4(col * 0.85, uOpacity * mix(0.55 + 0.45 * c, 1.0, f));
    }`;
  const UV_V = `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`;
  const LAVA_F = `
    uniform float uTime; varying vec2 vUv;
    ${NOISE}
    void main(){
      vec2 p = vec2(vUv.x * 6.0, vUv.y * 4.0 + uTime * 1.6);
      float n = noise(p) * 0.6 + noise(p * 2.7) * 0.4;
      vec3 col = mix(vec3(0.9, 0.12, 0.0), vec3(1.6, 0.9, 0.2), smoothstep(0.35, 0.8, n));
      col += vec3(1.6, 1.2, 0.5) * smoothstep(0.82, 0.95, n);
      float edge = smoothstep(0.0, 0.18, vUv.x) * smoothstep(1.0, 0.82, vUv.x) * smoothstep(0.0, 0.1, vUv.y);
      gl_FragColor = vec4(col * 0.8, edge);
    }`;
  // waterfall: scrolling streaks, foamy edges, fades at the bottom into the clouds
  const FALL_F = `
    uniform float uTime, uDark; uniform vec3 uCol; varying vec2 vUv;
    ${NOISE}
    void main(){
      vec2 p = vec2(vUv.x * 9.0, vUv.y * 3.0 + uTime * 1.4);
      float n = noise(p) * 0.6 + noise(p * vec2(2.0, 3.1) + 7.0) * 0.4;
      float streak = smoothstep(0.35, 0.9, n);
      vec3 col = mix(uCol * 0.75, vec3(1.0), streak * 0.85);
      float edge = smoothstep(0.0, 0.22, vUv.x) * smoothstep(1.0, 0.78, vUv.x);
      float fade = smoothstep(0.0, 0.35, vUv.y);
      gl_FragColor = vec4(col * (1.0 - uDark * 0.8), edge * fade * (0.55 + 0.45 * streak));
    }`;
  const ATMO_F = `
    uniform vec3 uColor; varying vec3 vN; varying vec3 vV;
    void main(){ float f = 1.0 - abs(dot(normalize(vN), normalize(vV))); gl_FragColor = vec4(uColor * pow(f, 3.0) * 1.6, pow(f, 2.0)); }`;
  const FRES_V = `varying vec3 vN; varying vec3 vV; void main(){ vec4 wp = modelMatrix * vec4(position,1.0); vN = normalize(mat3(modelMatrix) * normal); vV = normalize(cameraPosition - wp.xyz); gl_Position = projectionMatrix * viewMatrix * wp; }`;
  // a swirling accretion disc (void floor)
  const SWIRL_F = `
    uniform float uTime; uniform vec3 uA, uB; varying vec2 vUv;
    ${NOISE}
    void main(){
      vec2 q = vUv - 0.5; float r = length(q) * 2.0; float a = atan(q.y, q.x);
      float s = noise(vec2(a * 3.0 + r * 9.0 - uTime * 0.9, r * 6.0)) * 0.6 + noise(vec2(a * 7.0 + r * 16.0 - uTime * 1.6, r * 10.0)) * 0.4;
      float ring = smoothstep(0.22, 0.42, r) * smoothstep(1.0, 0.55, r);
      vec3 col = mix(uA, uB, smoothstep(0.3, 0.9, s)) * (0.4 + 1.4 * s);
      float hole = smoothstep(0.2, 0.28, r);
      gl_FragColor = vec4(col * ring * hole, ring * (0.35 + 0.65 * s));
    }`;
  // ambient life: GPU point layers. MODE 0 = drift in a wrapping box, 1 = orbit (swirl around the arena), 2 = flock (birds)
  const LIFE_V = `
    attribute vec4 aSeed;
    uniform float uTime, uSize, uScale, uSway, uTwinkle, uSpin, uFlap, uDark, uSpeedVar, uFade;
    uniform vec3 uBox, uVel, uCenter, uColA, uColB;
    varying vec4 vC; varying float vRot, vFrame;
    void main(){
      vec3 p; float edge = 1.0; float t = uTime * (1.0 - uSpeedVar + uSpeedVar * 2.0 * aSeed.w);
      #if MODE == 0
        vec3 f = fract(aSeed.xyz + uVel * t / uBox);
        p = uCenter + (f - 0.5) * uBox;
        p.x += sin(uTime * 1.3 + aSeed.w * 40.0) * uSway; p.z += cos(uTime * 1.1 + aSeed.x * 30.0) * uSway; p.y += sin(uTime * 0.9 + aSeed.z * 20.0) * uSway * 0.4;
        edge = smoothstep(0.0, 0.08, f.y) * smoothstep(1.0, 0.9, f.y) * smoothstep(0.0, 0.05, f.x) * smoothstep(1.0, 0.95, f.x) * smoothstep(0.0, 0.05, f.z) * smoothstep(1.0, 0.95, f.z);
      #elif MODE == 1
        float r = mix(uBox.x * 0.35, uBox.x, aSeed.x);
        float a = aSeed.y * 6.2831 + t * uVel.x / (0.4 + r * 0.08);
        float fy = fract(aSeed.z + t * uVel.y / uBox.y);
        p = uCenter + vec3(cos(a) * r, (fy - 0.5) * uBox.y, sin(a) * r * uBox.z);
        edge = smoothstep(0.0, 0.15, fy) * smoothstep(1.0, 0.8, fy);
      #else
        float fl = floor(aSeed.w * 3.0);
        float a = uTime * uVel.x * (0.8 + fl * 0.15) + fl * 2.2 + aSeed.x * 0.22;
        p = uCenter + vec3(sin(a) * uBox.x, sin(a * 1.7 + fl) * uBox.y * 0.3 + (aSeed.y - 0.5) * 2.5, -cos(a) * uBox.z) + vec3((aSeed.z - 0.5) * 4.0, 0.0, (aSeed.x - 0.5) * 4.0);
      #endif
      vec4 mv = modelViewMatrix * vec4(p, 1.0);
      gl_PointSize = min(uSize * (0.6 + 0.8 * aSeed.w) * uScale / max(0.5, -mv.z), uScale * 0.07);
      edge *= smoothstep(3.0, 7.0, -mv.z);
      float tw = 1.0 - uTwinkle * (0.5 + 0.5 * sin(uTime * (2.0 + aSeed.x * 5.0) + aSeed.z * 50.0));
      vC = vec4(mix(uColA, uColB, aSeed.z) * (1.0 - uDark * 0.7), edge * tw * uFade);
      vRot = uSpin * (uTime * (aSeed.x - 0.5) * 2.0) + aSeed.y * 6.2831 * step(0.001, uSpin);
      vFrame = step(0.0, sin(uTime * uFlap + aSeed.x * 30.0));
      gl_Position = projectionMatrix * mv;
    }`;
  const LIFE_F = `
    uniform sampler2D uTex; uniform float uFrames, uAlpha;
    varying vec4 vC; varying float vRot, vFrame;
    void main(){
      vec2 uv = gl_PointCoord - 0.5; float c = cos(vRot), s = sin(vRot);
      uv = vec2(c * uv.x - s * uv.y, s * uv.x + c * uv.y) + 0.5;
      if (uv.x < 0.0 || uv.x > 1.0 || uv.y < 0.0 || uv.y > 1.0) discard;
      uv.y = 1.0 - uv.y;
      if (uFrames > 1.5) uv.x = uv.x * 0.5 + vFrame * 0.5;
      vec4 t = texture2D(uTex, uv);
      float a = t.a * vC.a * uAlpha; if (a < 0.01) discard;
      gl_FragColor = vec4(vC.rgb * t.rgb, a);
    }`;

  // ------------------------------------------------------------------ procedural textures
  let GRAIN = null;
  // a soft grain canvas, CPU only (no GPU memory), made once and drawn over floors with multiply
  function grain() {
    if (GRAIN) return GRAIN;
    const n = U.noise2(991), S = 256;
    GRAIN = U.canvas(S, S, (g) => {
      const img = g.createImageData(S, S), d = img.data;
      for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
        const v = 200 + (n(x * 0.05, y * 0.05) * 0.6 + n(x * 0.21 + 9, y * 0.21) * 0.4) * 55;
        const i = (y * S + x) * 4; d[i] = d[i + 1] = d[i + 2] = v; d[i + 3] = 255;
      }
      g.putImageData(img, 0, 0);
    });
    return GRAIN;
  }
  function applyGrain(g, amount) {
    g.save(); g.globalCompositeOperation = 'multiply'; g.globalAlpha = amount;
    const gr = grain();
    for (let y = 0; y < 1024; y += 256) for (let x = 0; x < 1024; x += 256) g.drawImage(gr, x, y, 256, 256);
    g.globalAlpha = amount * 0.6; g.drawImage(gr, 0, 0, 1024, 1024);
    g.restore();
  }
  const css = (c) => U.css(c);
  const C = (h) => new THREE.Color(h);
  // radial flagstones (rings of cut stones) in 1024 space
  function ringStones(g, P, base, gap, rings, gapW, vary) {
    g.fillStyle = css(gap); g.fillRect(0, 0, 1024, 1024);
    for (let k = 0; k < rings.length - 1; k++) {
      const r0 = rings[k] + gapW, r1 = rings[k + 1] - gapW;
      const n = k === 0 ? 1 : Math.round((Math.PI * 2 * (r0 + r1) / 2) / 110);
      for (let s = 0; s < n; s++) {
        const gw = gapW / Math.max(30, r1) * 1.2;
        const a0 = (s / n) * Math.PI * 2 + gw + k * 0.3, a1 = ((s + 1) / n) * Math.PI * 2 - gw + k * 0.3;
        const col = base.clone().multiplyScalar(1 - vary / 2 + P.r() * vary).lerp(gap, P.r() * 0.12);
        g.fillStyle = css(col);
        g.beginPath();
        if (k === 0) g.arc(512, 512, r1, 0, Math.PI * 2); else { g.arc(512, 512, r1, a0, a1); g.arc(512, 512, r0, a1, a0, true); }
        g.closePath(); g.fill();
      }
    }
  }
  function cracks(g, P, n, col, len) { g.strokeStyle = col; g.lineWidth = 1.5; for (let k = 0; k < n; k++) { let x = P.r() * 1024, y = P.r() * 1024; g.beginPath(); g.moveTo(x, y); for (let s = 0; s < 6; s++) { x += (P.r() - 0.5) * len; y += (P.r() - 0.5) * len; g.lineTo(x, y); } g.stroke(); } }
  function circle(g, r, w) { g.lineWidth = w; g.beginPath(); g.arc(512, 512, r, 0, Math.PI * 2); g.stroke(); }
  function runeRing(e, r, size, chars) {
    e.font = 'bold ' + size + 'px serif'; e.textAlign = 'center'; e.textBaseline = 'middle';
    const runes = chars || 'ᚠᚢᚦᚨᚱᚲᚷᚹᚺᚾᛁᛃᛇᛈᛉᛊᛏᛒᛖᛗ';
    for (let k = 0; k < 20; k++) { const a = (k / 20) * Math.PI * 2; e.save(); e.translate(512 + Math.cos(a) * r, 512 + Math.sin(a) * r); e.rotate(a + Math.PI / 2); e.fillText(runes[k % runes.length], 0, 0); e.restore(); }
  }
  function towerGlyph(e, w) {
    const c = 512; e.lineWidth = w; e.beginPath(); e.moveTo(c - 40, c + 60); e.lineTo(c - 22, c - 50); e.lineTo(c, c - 80); e.lineTo(c + 22, c - 50); e.lineTo(c + 40, c + 60); e.closePath(); e.stroke();
    for (let k = 0; k < 3; k++) { e.beginPath(); e.moveTo(c - 34 + k * 4, c + 30 - k * 30); e.lineTo(c + 34 - k * 4, c + 30 - k * 30); e.stroke(); }
  }
  // per-pixel pass (in 1024 space) that REPLACES map (and emissive): computed at <= 512 px into fresh ImageData
  // (no getImageData readback, which is very slow on GPU canvases) and drawn up-scaled into the target
  function pixels(P, gm, ge, fn) {
    const S = Math.min(P.S, 512), k = 1024 / S;
    const mk = () => { const c = document.createElement('canvas'); c.width = c.height = S; const x = c.getContext('2d'); return { c, x, im: x.createImageData(S, S) }; };
    const A = mk(), B = ge ? mk() : null;
    const dm = A.im.data, de = B ? B.im.data : null;
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) fn(x * k, y * k, (y * S + x) * 4, dm, de);
    A.x.putImageData(A.im, 0, 0); gm.drawImage(A.c, 0, 0, 1024, 1024);
    if (B) { B.x.putImageData(B.im, 0, 0); ge.drawImage(B.c, 0, 0, 1024, 1024); }
  }
  const sstep = (a, b, x) => { const t = U.clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };

  // floor painters: (g = map ctx, e = emissive ctx, both scaled to 1024 units; P = helpers). Return emissive tint.
  const FLOORS = {
    flag(g, e, P) {
      ringStones(g, P, P.base, P.dark, [0, 70, 150, 235, 320, 410, 512], 3, 0.3);
      applyGrain(g, 0.9); cracks(g, P, 40, 'rgba(0,0,0,0.25)', 40);
      // gold compass rose inlay
      g.strokeStyle = 'rgba(231,185,106,0.9)'; circle(g, 152, 5); circle(g, 470, 6); circle(g, 62, 3);
      g.fillStyle = 'rgba(231,185,106,0.55)';
      for (let k = 0; k < 16; k++) { const a = (k / 16) * Math.PI * 2, l = k % 4 === 0 ? 140 : k % 2 ? 90 : 115; g.beginPath(); g.moveTo(512 + Math.cos(a) * l, 512 + Math.sin(a) * l); g.lineTo(512 + Math.cos(a + 0.09) * 60, 512 + Math.sin(a + 0.09) * 60); g.lineTo(512 + Math.cos(a - 0.09) * 60, 512 + Math.sin(a - 0.09) * 60); g.closePath(); g.fill(); }
      e.strokeStyle = '#fff'; e.fillStyle = '#fff'; e.shadowColor = '#fff'; e.shadowBlur = 12;
      circle(e, 150, 6); circle(e, 128, 3); circle(e, 470, 4); runeRing(e, 139, 22);
      towerGlyph(e, 5);
      e.lineWidth = 5; for (let k = 0; k < 48; k++) { const a = (k / 48) * Math.PI * 2; e.beginPath(); e.arc(512, 512, 452, a, a + 0.07); e.stroke(); }
      return null;
    },
    garden(g, e, P) {
      ringStones(g, P, C('#efe9da'), C('#5c9a3e'), [0, 70, 150, 235, 320, 410, 512], 6, 0.18);
      applyGrain(g, 0.6);
      // moss creeping out of the gaps, tiny flowers in it
      for (let k = 0; k < 260; k++) { const a = P.r() * Math.PI * 2, rr = [150, 235, 320, 410][k % 4] + (P.r() - 0.5) * 16; g.fillStyle = 'rgba(' + (60 + P.r() * 40 | 0) + ',' + (130 + P.r() * 50 | 0) + ',50,' + (0.35 + P.r() * 0.4) + ')'; g.beginPath(); g.ellipse(512 + Math.cos(a) * rr, 512 + Math.sin(a) * rr, 4 + P.r() * 10, 3 + P.r() * 6, a, 0, Math.PI * 2); g.fill(); }
      const fc = ['#ffffff', '#ff8ac8', '#ffe14a', '#c9a0ff'];
      for (let k = 0; k < 160; k++) { const a = P.r() * Math.PI * 2, rr = [150, 235, 320, 410, 500][k % 5] + (P.r() - 0.5) * 8; g.fillStyle = fc[k % 4]; g.beginPath(); g.arc(512 + Math.cos(a) * rr, 512 + Math.sin(a) * rr, 2.5 + P.r() * 2, 0, Math.PI * 2); g.fill(); }
      // flower mosaic in the middle
      const pc = ['#ff9ac8', '#ffffff', '#ffd84a', '#ff9ac8', '#b48aff', '#ffffff', '#ffd84a', '#7fd06a'];
      for (let k = 0; k < 16; k++) { const a = (k / 16) * Math.PI * 2; g.save(); g.translate(512 + Math.cos(a) * 95, 512 + Math.sin(a) * 95); g.rotate(a); g.fillStyle = pc[k % 8]; g.globalAlpha = 0.75; g.beginPath(); g.ellipse(0, 0, 40, 15, 0, 0, Math.PI * 2); g.fill(); g.restore(); }
      g.globalAlpha = 1; g.fillStyle = '#ffd84a'; g.beginPath(); g.arc(512, 512, 34, 0, Math.PI * 2); g.fill();
      g.strokeStyle = 'rgba(127,208,106,0.9)'; circle(g, 150, 5); circle(g, 472, 5);
      e.strokeStyle = '#fff'; e.fillStyle = '#fff'; e.shadowColor = '#fff'; e.shadowBlur = 10;
      circle(e, 150, 4); circle(e, 472, 3);
      for (let k = 0; k < 36; k++) { const a = (k / 36) * Math.PI * 2; e.save(); e.translate(512 + Math.cos(a) * 452, 512 + Math.sin(a) * 452); e.rotate(a + 0.6); e.beginPath(); e.ellipse(0, 0, 10, 4, 0, 0, Math.PI * 2); e.fill(); e.restore(); }
      return null;
    },
    hex(g, e, P) {
      g.fillStyle = '#251c48'; g.fillRect(0, 0, 1024, 1024);
      e.fillStyle = '#000'; e.fillRect(0, 0, 1024, 1024);
      const s = 46, w = Math.sqrt(3) * s, base = P.base, teal = C('#6fd2ff'), pink = C('#e08aff');
      const hexPath = (ctx, x, y, r) => { ctx.beginPath(); for (let i = 0; i < 6; i++) { const a = Math.PI / 6 + (i / 6) * Math.PI * 2; ctx.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r); } ctx.closePath(); };
      for (let row = -1; row < 1024 / (s * 1.5) + 1; row++) for (let col = -1; col < 1024 / w + 1; col++) {
        const x = col * w + (row % 2 ? w / 2 : 0), y = row * s * 1.5;
        const d = Math.hypot(x - 512, y - 512); if (d > 540) continue;
        const pick = P.r(); const c = base.clone().lerp(pick < 0.25 ? teal : pick < 0.4 ? pink : base, 0.45).multiplyScalar(0.75 + P.r() * 0.4);
        const gr = g.createLinearGradient(x - s, y - s, x + s, y + s); gr.addColorStop(0, css(c.clone().multiplyScalar(1.25))); gr.addColorStop(1, css(c.clone().multiplyScalar(0.6)));
        g.fillStyle = gr; hexPath(g, x, y, s - 4); g.fill();
        g.fillStyle = 'rgba(255,255,255,0.13)'; g.beginPath(); g.moveTo(x, y); for (let i = 3; i < 6; i++) { const a = Math.PI / 6 + (i / 6) * Math.PI * 2; g.lineTo(x + Math.cos(a) * (s - 4), y + Math.sin(a) * (s - 4)); } g.closePath(); g.fill();
        e.strokeStyle = pick < 0.5 ? '#7af4ff' : '#c48aff'; e.lineWidth = 2.5; e.shadowColor = e.strokeStyle; e.shadowBlur = 6; hexPath(e, x, y, s - 2); e.stroke();
        if (P.r() < 0.1 && d > 180) { e.shadowBlur = 0; e.fillStyle = pick < 0.5 ? 'rgba(122,244,255,0.22)' : 'rgba(196,138,255,0.22)'; hexPath(e, x, y, s - 5); e.fill(); }
      }
      applyGrain(g, 0.35);
      e.shadowBlur = 14; e.strokeStyle = '#bff8ff'; circle(e, 150, 5); circle(e, 472, 6); e.strokeStyle = '#e0b8ff'; circle(e, 130, 2);
      e.fillStyle = '#bff8ff'; for (let k = 0; k < 6; k++) { const a = (k / 6) * Math.PI * 2; e.save(); e.translate(512 + Math.cos(a) * 92, 512 + Math.sin(a) * 92); e.rotate(a); e.beginPath(); e.moveTo(-30, 0); e.lineTo(0, -9); e.lineTo(30, 0); e.lineTo(0, 9); e.closePath(); e.fill(); e.restore(); }
      return '#ffffff';
    },
    basalt(g, e, P) {
      // jittered-grid voronoi plates with glowing seams
      const cell = 78, N = Math.ceil(1024 / cell) + 2, pts = [];
      for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) pts.push([(i - 1 + 0.15 + P.r() * 0.7) * cell, (j - 1 + 0.15 + P.r() * 0.7) * cell, P.r()]);
      e.fillStyle = '#000'; e.fillRect(0, 0, 1024, 1024); g.fillStyle = '#000'; g.fillRect(0, 0, 1024, 1024);
      const b = P.base, n = P.noise;
      pixels(P, g, e, (X, Y, i, dm, de) => {
        const ci = Math.floor(X / cell) + 1, cj = Math.floor(Y / cell) + 1;
        let f1 = 1e9, f2 = 1e9, id = 0;
        for (let dj = -1; dj <= 1; dj++) for (let di = -1; di <= 1; di++) {
          const p = pts[(cj + dj) * N + (ci + di)]; if (!p) continue;
          const dx = X - p[0], dy = Y - p[1], dd = dx * dx + dy * dy;
          if (dd < f1) { f2 = f1; f1 = dd; id = p[2]; } else if (dd < f2) f2 = dd;
        }
        const seam = Math.sqrt(f2) - Math.sqrt(f1);
        const nn = n(X * 0.03, Y * 0.03) * 0.6 + n(X * 0.12, Y * 0.12) * 0.4;
        const R = Math.hypot(X - 512, Y - 512);
        const tone = (0.55 + id * 0.35 + nn * 0.35) * (1 - sstep(4, 0, seam) * 0.6);
        const hot = sstep(9 + nn * 6, 0.5, seam) * (0.55 + 0.45 * n(X * 0.01 + 40, Y * 0.01));
        dm[i] = Math.min(255, b.r * 255 * tone + hot * 90); dm[i + 1] = Math.min(255, b.g * 255 * tone + hot * 25); dm[i + 2] = Math.min(255, b.b * 255 * tone); dm[i + 3] = 255;
        const ring = sstep(14, 0, Math.abs(R - 470)) * 0.9;
        const h2 = Math.max(hot, ring * 0.8);
        de[i] = 255 * Math.min(1, h2 * 1.1); de[i + 1] = 255 * Math.min(1, h2 * h2 * 0.65 + 0.05 * h2); de[i + 2] = 255 * h2 * h2 * 0.12; de[i + 3] = 255;
      });
      e.strokeStyle = '#ff9a3a'; e.shadowColor = '#ff6a1a'; e.shadowBlur = 16; circle(e, 150, 6); runeRing(e, 128, 20); e.lineWidth = 4; e.fillStyle = '#ff9a3a';
      // a forge-hammer sigil
      e.save(); e.translate(512, 512); e.rotate(-0.6); e.fillRect(-8, -60, 16, 110); e.fillRect(-42, -78, 84, 34); e.restore();
      return '#ffffff';
    },
    ice(g, e, P) {
      const n = P.noise;
      e.fillStyle = '#000'; e.fillRect(0, 0, 1024, 1024);
      pixels(P, g, null, (X, Y, i, dm) => {
        const R = Math.hypot(X - 512, Y - 512) / 512;
        const nn = n(X * 0.006, Y * 0.006) * 0.5 + n(X * 0.02, Y * 0.02) * 0.3 + n(X * 0.08, Y * 0.08) * 0.2;
        const st = n(X * 0.004 + Y * 0.012, Y * 0.004 - X * 0.002);
        const t = U.clamp(nn * 0.9 + st * 0.3, 0, 1);
        let r = 62 + t * 90, gg = 128 + t * 72, b = 190 + t * 50;
        const sn = sstep(0.9, 0.99, R + (nn - 0.5) * 0.16);
        r += (250 - r) * sn; gg += (252 - gg) * sn; b += (255 - b) * sn;
        dm[i] = r; dm[i + 1] = gg; dm[i + 2] = b; dm[i + 3] = 255;
      });
      // cracks (white with a blue shadow) and frost ferns
      const crack = (x, y, a, len, depth) => {
        for (let s = 0; s < 6; s++) {
          const nx = x + Math.cos(a) * len / 6, ny = y + Math.sin(a) * len / 6;
          g.strokeStyle = 'rgba(70,130,190,0.5)'; g.lineWidth = 3; g.beginPath(); g.moveTo(x + 1.5, y + 1.5); g.lineTo(nx + 1.5, ny + 1.5); g.stroke();
          g.strokeStyle = 'rgba(255,255,255,0.85)'; g.lineWidth = 1.6; g.beginPath(); g.moveTo(x, y); g.lineTo(nx, ny); g.stroke();
          e.strokeStyle = 'rgba(120,220,255,0.55)'; e.lineWidth = 2; e.beginPath(); e.moveTo(x, y); e.lineTo(nx, ny); e.stroke();
          if (depth > 0 && P.r() < 0.3) crack(nx, ny, a + (P.r() - 0.5) * 1.6, len * 0.45, depth - 1);
          x = nx; y = ny; a += (P.r() - 0.5) * 0.7;
        }
      };
      for (let k = 0; k < 9; k++) { const a = P.r() * Math.PI * 2, r0 = 160 + P.r() * 120; crack(512 + Math.cos(a) * r0, 512 + Math.sin(a) * r0, a + (P.r() - 0.5), 180 + P.r() * 160, 2); }
      const fern = (x, y, a, len, depth) => {
        const nx = x + Math.cos(a) * len, ny = y + Math.sin(a) * len;
        g.strokeStyle = 'rgba(235,248,255,' + (0.1 + depth * 0.06) + ')'; g.lineWidth = 0.5 + depth * 0.4; g.beginPath(); g.moveTo(x, y); g.lineTo(nx, ny); g.stroke();
        if (depth > 0) for (let s = 1; s <= 3; s++) { const t = s / 4, bx = x + (nx - x) * t, by = y + (ny - y) * t; fern(bx, by, a + 0.9, len * 0.38, depth - 1); fern(bx, by, a - 0.9, len * 0.38, depth - 1); }
      };
      for (let k = 0; k < 16; k++) { const a = P.r() * Math.PI * 2, r0 = 200 + P.r() * 260; fern(512 + Math.cos(a) * r0, 512 + Math.sin(a) * r0, P.r() * Math.PI * 2, 26 + P.r() * 30, 2); }
      // snowflake emblem
      g.strokeStyle = 'rgba(255,255,255,0.8)'; circle(g, 150, 4); e.strokeStyle = '#bff0ff'; e.shadowColor = '#7fe0ff'; e.shadowBlur = 12; circle(e, 150, 4); circle(e, 470, 3);
      for (let k = 0; k < 6; k++) {
        const a = (k / 6) * Math.PI * 2;
        for (const ctx of [g, e]) {
          ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(512, 512); ctx.lineTo(512 + Math.cos(a) * 110, 512 + Math.sin(a) * 110); ctx.stroke();
          for (const t of [0.5, 0.78]) { const bx = 512 + Math.cos(a) * 110 * t, by = 512 + Math.sin(a) * 110 * t; for (const s of [-1, 1]) { ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(bx + Math.cos(a + s * 0.8) * 30, by + Math.sin(a + s * 0.8) * 30); ctx.stroke(); } }
        }
      }
      return '#ffffff';
    },
    plates(g, e, P) {
      g.fillStyle = '#2a2f38'; g.fillRect(0, 0, 1024, 1024);
      e.fillStyle = '#000'; e.fillRect(0, 0, 1024, 1024);
      const sz = 128;
      for (let y = 0; y < 1024; y += sz) for (let x = 0; x < 1024; x += sz) {
        const c = P.base.clone().multiplyScalar(0.72 + P.r() * 0.3);
        g.fillStyle = css(c); g.fillRect(x + 3, y + 3, sz - 6, sz - 6);
        g.fillStyle = 'rgba(255,255,255,0.12)'; g.fillRect(x + 3, y + 3, sz - 6, 4); g.fillRect(x + 3, y + 3, 4, sz - 6);
        g.fillStyle = 'rgba(0,0,0,0.3)'; g.fillRect(x + 3, y + sz - 7, sz - 6, 4); g.fillRect(x + sz - 7, y + 3, 4, sz - 6);
        for (const [rx, ry] of [[12, 12], [sz - 12, 12], [12, sz - 12], [sz - 12, sz - 12]]) { g.fillStyle = 'rgba(0,0,0,0.45)'; g.beginPath(); g.arc(x + rx + 1, y + ry + 1, 4.5, 0, Math.PI * 2); g.fill(); g.fillStyle = 'rgba(220,225,235,0.6)'; g.beginPath(); g.arc(x + rx, y + ry, 3.5, 0, Math.PI * 2); g.fill(); }
        if (P.r() < 0.25) { const gr = g.createLinearGradient(0, y, 0, y + sz); gr.addColorStop(0, 'rgba(30,20,10,0.25)'); gr.addColorStop(1, 'rgba(30,20,10,0)'); g.fillStyle = gr; g.fillRect(x + 20 + P.r() * 60, y + 6, 10 + P.r() * 20, sz - 12); }
      }
      applyGrain(g, 0.8); cracks(g, P, 20, 'rgba(0,0,0,0.3)', 30);
      // hazard ring
      g.save(); g.beginPath(); g.arc(512, 512, 505, 0, Math.PI * 2); g.arc(512, 512, 456, 0, Math.PI * 2, true); g.clip();
      g.fillStyle = '#e8c23a'; g.fillRect(0, 0, 1024, 1024); g.strokeStyle = '#15171c'; g.lineWidth = 16;
      for (let k = 0; k < 72; k++) { const a = (k / 72) * Math.PI * 2; g.beginPath(); g.moveTo(512 + Math.cos(a) * 450, 512 + Math.sin(a) * 450); g.lineTo(512 + Math.cos(a + 0.05) * 512, 512 + Math.sin(a + 0.05) * 512); g.stroke(); }
      g.restore(); applyGrain(g, 0.3);
      // circuit traces in the emissive, branching out from the centre ring
      e.strokeStyle = '#7fd4ff'; e.fillStyle = '#bfeaff'; e.shadowColor = '#7fd4ff'; e.shadowBlur = 8; e.lineWidth = 3;
      for (let k = 0; k < 22; k++) {
        const a = (k / 22) * Math.PI * 2 + P.r() * 0.1; let x = 512 + Math.cos(a) * 160, y = 512 + Math.sin(a) * 160;
        e.beginPath(); e.moveTo(x, y);
        for (let s = 0; s < 4; s++) { const L = 40 + P.r() * 60; if (s % 2 === 0) { x += Math.cos(a) * L; y += Math.sin(a) * L; } else { const b = a + (P.r() < 0.5 ? 0.6 : -0.6); x += Math.cos(b) * L * 0.6; y += Math.sin(b) * L * 0.6; } if (Math.hypot(x - 512, y - 512) > 440) break; e.lineTo(x, y); }
        e.stroke(); e.beginPath(); e.arc(x, y, 6, 0, Math.PI * 2); e.fill();
      }
      circle(e, 150, 6); circle(e, 128, 2);
      // lightning bolt emblem (yellow in the map, glowing in the emissive)
      const bolt = (ctx) => { ctx.beginPath(); ctx.moveTo(530, 410); ctx.lineTo(470, 525); ctx.lineTo(510, 525); ctx.lineTo(490, 615); ctx.lineTo(560, 490); ctx.lineTo(520, 490); ctx.closePath(); ctx.fill(); };
      g.fillStyle = '#f2d03a'; bolt(g); e.fillStyle = '#ffe94a'; e.shadowColor = '#ffe94a'; bolt(e);
      return '#ffffff';
    },
    grid(g, e, P) {
      g.fillStyle = '#100e22'; g.fillRect(0, 0, 1024, 1024);
      for (let y = 0; y < 1024; y += 128) for (let x = 0; x < 1024; x += 128) { g.fillStyle = 'rgba(' + (30 + P.r() * 20 | 0) + ',' + (24 + P.r() * 14 | 0) + ',' + (60 + P.r() * 30 | 0) + ',0.9)'; g.fillRect(x + 2, y + 2, 124, 124); }
      applyGrain(g, 0.5);
      g.strokeStyle = 'rgba(90,60,160,0.7)'; g.lineWidth = 2; for (let k = 0; k <= 1024; k += 64) { g.beginPath(); g.moveTo(k, 0); g.lineTo(k, 1024); g.moveTo(0, k); g.lineTo(1024, k); g.stroke(); }
      e.fillStyle = '#000'; e.fillRect(0, 0, 1024, 1024);
      e.shadowBlur = 6;
      for (let k = 0; k <= 1024; k += 64) {
        const major = k % 256 === 0;
        e.strokeStyle = major ? '#ff2fd6' : 'rgba(65,240,255,0.55)'; e.shadowColor = e.strokeStyle; e.lineWidth = major ? 4 : 2;
        e.beginPath(); e.moveTo(k, 0); e.lineTo(k, 1024); e.moveTo(0, k); e.lineTo(1024, k); e.stroke();
      }
      e.globalCompositeOperation = 'destination-out'; e.fillStyle = '#000'; e.beginPath(); e.arc(512, 512, 175, 0, Math.PI * 2); e.fill(); e.globalCompositeOperation = 'source-over';
      e.shadowBlur = 6; e.strokeStyle = 'rgba(65,240,255,0.8)'; e.shadowColor = '#41f0ff'; circle(e, 150, 3); circle(e, 472, 4); e.strokeStyle = 'rgba(255,47,214,0.7)'; e.shadowColor = '#ff2fd6'; circle(e, 172, 2); circle(e, 100, 2); circle(e, 490, 2);
      e.fillStyle = 'rgba(255,47,214,0.7)'; for (let k = 0; k < 4; k++) { const a = (k / 4) * Math.PI * 2 + Math.PI / 4; e.save(); e.translate(512 + Math.cos(a) * 125, 512 + Math.sin(a) * 125); e.rotate(a); e.fillRect(-14, -3, 28, 6); e.restore(); }
      return '#ffffff';
    },
    mandala(g, e, P) {
      ringStones(g, P, C('#c98a58'), C('#6a3a22'), [0, 150, 300, 330, 440, 512], 3, 0.25);
      applyGrain(g, 0.8); cracks(g, P, 25, 'rgba(60,20,0,0.25)', 30);
      const gold = (ctx, a) => { ctx.strokeStyle = ctx === g ? 'rgba(255,224,120,' + a + ')' : '#fff'; ctx.fillStyle = ctx.strokeStyle; };
      for (const ctx of [g, e]) {
        gold(ctx, 0.95); if (ctx === e) { ctx.shadowColor = '#fff'; ctx.shadowBlur = 8; }
        circle(ctx, 120, 4); circle(ctx, 152, 6); circle(ctx, 300, 4); circle(ctx, 332, 4); circle(ctx, 440, 5); circle(ctx, 472, 5);
        // sun rays
        for (let k = 0; k < 24; k++) { const a = (k / 24) * Math.PI * 2; ctx.beginPath(); ctx.moveTo(512 + Math.cos(a - 0.03) * 160, 512 + Math.sin(a - 0.03) * 160); ctx.lineTo(512 + Math.cos(a) * (k % 2 ? 250 : 290), 512 + Math.sin(a) * (k % 2 ? 250 : 290)); ctx.lineTo(512 + Math.cos(a + 0.03) * 160, 512 + Math.sin(a + 0.03) * 160); ctx.closePath(); ctx === g ? ctx.fill() : ctx.stroke(); }
        // lotus petals
        ctx.lineWidth = 3;
        for (let k = 0; k < 32; k++) { const a = (k / 32) * Math.PI * 2; ctx.save(); ctx.translate(512 + Math.cos(a) * 336, 512 + Math.sin(a) * 336); ctx.rotate(a); ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(50, -26, 98, 0); ctx.quadraticCurveTo(50, 26, 0, 0); ctx.stroke(); ctx.restore(); }
        // meander band
        ctx.lineWidth = 3; ctx.beginPath();
        for (let k = 0; k <= 96; k++) { const a = (k / 96) * Math.PI * 2, r1 = k % 2 ? 446 : 466; ctx.lineTo(512 + Math.cos(a) * r1, 512 + Math.sin(a) * r1); ctx.lineTo(512 + Math.cos(a + 0.033) * r1, 512 + Math.sin(a + 0.033) * r1); }
        ctx.stroke();
        // the sun in the middle
        ctx.beginPath(); ctx.arc(512, 512, 40, 0, Math.PI * 2); ctx === g ? ctx.fill() : ctx.stroke();
      }
      return null;
    },
    hull(g, e, P) {
      g.fillStyle = '#4a4e58'; g.fillRect(0, 0, 1024, 1024);
      const rect = (x, y, w, h, d) => {
        if (d > 0 && (w > 120 || h > 120) && P.r() < 0.85) { if (w > h) { const s = Math.round(w * (0.3 + P.r() * 0.4)); rect(x, y, s, h, d - 1); rect(x + s, y, w - s, h, d - 1); } else { const s = Math.round(h * (0.3 + P.r() * 0.4)); rect(x, y, w, s, d - 1); rect(x, y + s, w, h - s, d - 1); } return; }
        const c = P.base.clone().multiplyScalar(1.05 + P.r() * 0.35); g.fillStyle = css(c); g.fillRect(x + 2, y + 2, w - 4, h - 4);
        g.fillStyle = 'rgba(255,255,255,0.15)'; g.fillRect(x + 2, y + 2, w - 4, 3);
        if (P.r() < 0.2 && w > 50 && h > 40) { g.fillStyle = 'rgba(20,24,30,0.7)'; for (let k = 0; k < 5; k++) g.fillRect(x + 12, y + 12 + k * 7, w - 24, 3); }
        g.fillStyle = 'rgba(30,32,40,0.6)'; for (const [bx, by] of [[8, 8], [w - 8, 8], [8, h - 8], [w - 8, h - 8]]) { g.beginPath(); g.arc(x + bx, y + by, 2.5, 0, Math.PI * 2); g.fill(); }
      };
      rect(0, 0, 1024, 1024, 6);
      applyGrain(g, 0.5);
      g.save(); g.beginPath(); g.arc(512, 512, 470, 0, Math.PI * 2); g.arc(512, 512, 446, 0, Math.PI * 2, true); g.clip(); g.fillStyle = '#20232a'; g.fillRect(0, 0, 1024, 1024); g.fillStyle = '#e8c23a';
      for (let k = 0; k < 60; k += 2) { const a = (k / 60) * Math.PI * 2; g.beginPath(); g.moveTo(512, 512); g.arc(512, 512, 480, a, a + 0.06); g.fill(); }
      g.restore();
      e.fillStyle = '#000'; e.fillRect(0, 0, 1024, 1024); e.shadowColor = '#4ab0ff'; e.shadowBlur = 12; e.strokeStyle = '#7ac8ff'; e.fillStyle = '#bfe4ff';
      circle(e, 150, 6); circle(e, 482, 5);
      for (let k = 0; k < 8; k++) { const a = (k / 8) * Math.PI * 2 + Math.PI / 8; e.lineWidth = 4; e.beginPath(); e.moveTo(512 + Math.cos(a) * 175, 512 + Math.sin(a) * 175); e.lineTo(512 + Math.cos(a) * 425, 512 + Math.sin(a) * 425); e.stroke(); for (let s = 0; s < 4; s++) { const rr = 200 + s * 60; e.beginPath(); e.arc(512 + Math.cos(a) * rr, 512 + Math.sin(a) * rr, 7, 0, Math.PI * 2); e.fill(); } }
      g.strokeStyle = 'rgba(150,200,255,0.8)'; circle(g, 150, 3);
      // a planet-and-orbit emblem
      for (const ctx of [g, e]) { ctx.lineWidth = 5; ctx.strokeStyle = ctx === g ? '#cfd8ea' : '#9fd8ff'; ctx.beginPath(); ctx.arc(512, 512, 46, 0, Math.PI * 2); ctx.stroke(); ctx.beginPath(); ctx.ellipse(512, 512, 105, 34, -0.4, 0, Math.PI * 2); ctx.stroke(); }
      return '#ffffff';
    },
    obsidian(g, e, P) {
      const n = P.noise;
      pixels(P, g, e, (X, Y, i, dm, de) => {
        const q = n(X * 0.004, Y * 0.004) * 0.6 + n(X * 0.013, Y * 0.013) * 0.3 + n(X * 0.05, Y * 0.05) * 0.1;
        const v = Math.abs(Math.sin((q * 7 + X * 0.0015) * Math.PI));
        const vein = Math.pow(sstep(0.09, 0.0, v), 1.5);
        const vein2 = sstep(0.03, 0.0, Math.abs(Math.sin((q * 13 + Y * 0.002) * Math.PI))) * 0.5;
        const t = 0.6 + q * 0.6;
        dm[i] = 26 * t + vein * 70; dm[i + 1] = 16 * t + vein * 20; dm[i + 2] = 38 * t + vein * 110; dm[i + 3] = 255;
        const R = Math.hypot(X - 512, Y - 512), ring = sstep(8, 0, Math.abs(R - 472)) + sstep(6, 0, Math.abs(R - 150));
        const ve = Math.min(1, vein * (0.5 + 0.5 * n(X * 0.02 + 5, Y * 0.02)) + vein2 * 0.6 + ring);
        de[i] = 255 * ve; de[i + 1] = 255 * ve * 0.35; de[i + 2] = 255 * ve * 0.95; de[i + 3] = 255;
      });
      e.strokeStyle = '#ff6af5'; e.shadowColor = '#ff4df2'; e.shadowBlur = 14; e.lineWidth = 4; runeRing(e, 128, 20, 'ᛟᛞᛜᛚᛗᛖᛒᛏᛊᛉᛈᛇ');
      // a seven-pointed star sigil
      e.beginPath(); for (let k = 0; k <= 7; k++) { const a = -Math.PI / 2 + (k * 3 / 7) * Math.PI * 2; e.lineTo(512 + Math.cos(a) * 100, 512 + Math.sin(a) * 100); } e.stroke();
      return '#ffffff';
    },
  };
  // side wall textures (512 x 128, repeats around the rim)
  const SIDES = {
    flag(g, e, P) { g.fillStyle = css(P.dark); g.fillRect(0, 0, 512, 128); for (let row = 0; row < 3; row++) for (let k = 0; k < 9; k++) { const x = k * 64 + (row % 2) * 32 - 32, y = row * 42 + 2; g.fillStyle = css(P.base.clone().multiplyScalar(0.7 + P.r() * 0.25)); g.fillRect(x + 2, y, 60, 38); } g.fillStyle = 'rgba(231,185,106,0.9)'; g.fillRect(0, 0, 512, 5); },
    garden(g, e, P) {
      g.fillStyle = '#9a9484'; g.fillRect(0, 0, 512, 128); for (let k = 0; k < 8; k++) { g.fillStyle = css(C('#e8e2d2').multiplyScalar(0.8 + P.r() * 0.2)); g.fillRect(k * 64 + 2, 2, 60, 124); }
      g.strokeStyle = '#3f8a34'; g.lineWidth = 3; for (let k = 0; k < 22; k++) { let x = P.r() * 512, y = 0; g.beginPath(); g.moveTo(x, y); while (y < 40 + P.r() * 90) { y += 8; x += (P.r() - 0.5) * 8; g.lineTo(x, y); } g.stroke(); g.fillStyle = '#5fbf4a'; g.beginPath(); g.arc(x, y, 4, 0, Math.PI * 2); g.fill(); }
      g.fillStyle = '#4f9a3a'; g.fillRect(0, 0, 512, 10);
    },
    hex(g, e, P) { for (let k = 0; k < 16; k++) { const x = k * 32; const c = P.base.clone().lerp(C(k % 3 ? '#7ad8ff' : '#e08aff'), 0.4).multiplyScalar(0.6 + P.r() * 0.5); g.fillStyle = css(c); g.beginPath(); g.moveTo(x, 0); g.lineTo(x + 32, 0); g.lineTo(x + 16 + (P.r() - 0.5) * 20, 128); g.closePath(); g.fill(); g.fillStyle = css(c.multiplyScalar(0.6)); g.beginPath(); g.moveTo(x + 32, 0); g.lineTo(x + 16 + (P.r() - 0.5) * 20, 128); g.lineTo(x + 48, 128); g.closePath(); g.fill(); } if (e) { e.fillStyle = '#000'; e.fillRect(0, 0, 512, 128); e.fillStyle = '#7af4ff'; e.fillRect(0, 0, 512, 4); e.fillRect(0, 118, 512, 3); } },
    basalt(g, e, P) {
      g.fillStyle = '#120c0a'; g.fillRect(0, 0, 512, 128); e.fillStyle = '#000'; e.fillRect(0, 0, 512, 128);
      for (let k = 0; k < 20; k++) { const x = k * 26; g.fillStyle = css(P.base.clone().multiplyScalar(0.5 + P.r() * 0.4)); g.fillRect(x + 1, 0, 24, 128); }
      e.strokeStyle = '#ff7a1a'; e.shadowColor = '#ff5a00'; e.shadowBlur = 8; e.lineWidth = 3;
      for (let k = 0; k < 10; k++) { let x = P.r() * 512, y = 0; e.beginPath(); e.moveTo(x, y); while (y < 128) { y += 10 + P.r() * 10; x += (P.r() - 0.5) * 14; e.lineTo(x, y); } e.stroke(); }
      e.fillStyle = '#ff8a2a'; e.fillRect(0, 0, 512, 4);
    },
    ice(g, e, P) { const gr = g.createLinearGradient(0, 0, 0, 128); gr.addColorStop(0, '#f4fbff'); gr.addColorStop(0.25, '#bfe2f8'); gr.addColorStop(1, '#6fa8d8'); g.fillStyle = gr; g.fillRect(0, 0, 512, 128); g.strokeStyle = 'rgba(255,255,255,0.6)'; g.lineWidth = 2; for (let k = 0; k < 8; k++) { g.strokeRect(k * 64 + 2, 30, 60, 96); } g.fillStyle = '#ffffff'; g.fillRect(0, 0, 512, 26); for (let k = 0; k < 40; k++) { g.beginPath(); g.arc(P.r() * 512, 24, 6 + P.r() * 10, 0, Math.PI); g.fill(); } },
    plates(g, e, P) { g.fillStyle = '#2a2f38'; g.fillRect(0, 0, 512, 128); for (let k = 0; k < 4; k++) { g.fillStyle = css(P.base.clone().multiplyScalar(0.6 + P.r() * 0.2)); g.fillRect(k * 128 + 3, 22, 122, 104); g.fillStyle = 'rgba(220,225,235,0.6)'; for (const [x, y] of [[10, 32], [118, 32], [10, 116], [118, 116]]) { g.beginPath(); g.arc(k * 128 + x, y, 3, 0, Math.PI * 2); g.fill(); } } g.fillStyle = '#e8c23a'; g.fillRect(0, 0, 512, 20); g.fillStyle = '#15171c'; for (let k = -1; k < 26; k++) { g.beginPath(); g.moveTo(k * 22, 20); g.lineTo(k * 22 + 11, 20); g.lineTo(k * 22 + 21, 0); g.lineTo(k * 22 + 10, 0); g.closePath(); g.fill(); } },
    grid(g, e, P) { g.fillStyle = '#0e0c1c'; g.fillRect(0, 0, 512, 128); g.fillStyle = '#1c1830'; for (let k = 0; k < 8; k++) g.fillRect(k * 64 + 3, 30, 58, 90); if (e) { e.fillStyle = '#000'; e.fillRect(0, 0, 512, 128); e.fillStyle = '#ff2fd6'; e.fillRect(0, 8, 512, 6); e.fillStyle = '#41f0ff'; for (let k = 0; k < 8; k++) e.fillRect(k * 64 + 28, 40, 8, 70); } },
    mandala(g, e, P) { g.fillStyle = '#8a5a3a'; g.fillRect(0, 0, 512, 128); for (let k = 0; k < 8; k++) { g.fillStyle = css(C('#d9a26e').multiplyScalar(0.75 + P.r() * 0.2)); g.fillRect(k * 64 + 2, 34, 60, 92); } g.fillStyle = '#e8b84a'; g.fillRect(0, 0, 512, 30); g.strokeStyle = '#8a4a20'; g.lineWidth = 4; g.beginPath(); for (let k = 0; k < 16; k++) { const x = k * 32; g.moveTo(x + 4, 24); g.lineTo(x + 4, 6); g.lineTo(x + 26, 6); g.lineTo(x + 26, 18); g.lineTo(x + 14, 18); } g.stroke(); },
    hull(g, e, P) { g.fillStyle = '#3a3e48'; g.fillRect(0, 0, 512, 128); for (let k = 0; k < 8; k++) { g.fillStyle = css(P.base.clone().multiplyScalar(1 + P.r() * 0.3)); g.fillRect(k * 64 + 2, 4, 60, 120); } if (e) { e.fillStyle = '#000'; e.fillRect(0, 0, 512, 128); e.fillStyle = '#7ac8ff'; for (let k = 0; k < 8; k++) { e.fillRect(k * 64 + 10, 60, 44, 5); e.beginPath(); e.arc(k * 64 + 32, 96, 5, 0, Math.PI * 2); e.fill(); } } },
    obsidian(g, e, P) { g.fillStyle = '#120a18'; g.fillRect(0, 0, 512, 128); for (let k = 0; k < 10; k++) { g.fillStyle = css(C('#2c2234').multiplyScalar(0.6 + P.r() * 0.6)); g.beginPath(); g.moveTo(k * 52, 0); g.lineTo(k * 52 + 52, 0); g.lineTo(k * 52 + 26 + (P.r() - 0.5) * 30, 128); g.closePath(); g.fill(); } if (e) { e.fillStyle = '#000'; e.fillRect(0, 0, 512, 128); e.strokeStyle = '#ff4df2'; e.shadowColor = '#ff4df2'; e.shadowBlur = 8; e.lineWidth = 2; for (let k = 0; k < 8; k++) { let x = P.r() * 512, y = 0; e.beginPath(); e.moveTo(x, y); while (y < 128) { y += 12; x += (P.r() - 0.5) * 20; e.lineTo(x, y); } e.stroke(); } e.fillStyle = '#b04dff'; e.fillRect(0, 0, 512, 3); } },
  };
  const SIDE_EMI = { hex: 1, basalt: 1, grid: 1, hull: 1, obsidian: 1 };

  function floorTextures(th, seed, S) {
    const P = { th, r: U.rng(seed), noise: U.noise2(seed), base: new THREE.Color(th.stone), dark: new THREE.Color(th.dark), S };
    const k = S / 1024;
    const mapC = document.createElement('canvas'); mapC.width = mapC.height = S;
    const emiC = document.createElement('canvas'); emiC.width = emiC.height = S;
    const g = mapC.getContext('2d'), e = emiC.getContext('2d');
    g.scale(k, k); e.scale(k, k);
    e.fillStyle = '#000'; e.fillRect(0, 0, 1024, 1024);
    const tint = FLOORS[th.floor](g, e, P);
    const sideC = document.createElement('canvas'); sideC.width = 512; sideC.height = 128;
    let sideE = null;
    if (SIDE_EMI[th.floor]) { sideE = document.createElement('canvas'); sideE.width = 512; sideE.height = 128; }
    SIDES[th.floor](sideC.getContext('2d'), sideE ? sideE.getContext('2d') : null, P);
    const t1 = new THREE.CanvasTexture(mapC), t2 = new THREE.CanvasTexture(emiC), t3 = new THREE.CanvasTexture(sideC), t4 = sideE ? new THREE.CanvasTexture(sideE) : null;
    t1.anisotropy = t2.anisotropy = 8; t3.wrapS = THREE.RepeatWrapping; t3.repeat.set(10, 1);
    if (t4) { t4.wrapS = THREE.RepeatWrapping; t4.repeat.set(10, 1); }
    return { map: t1, emi: t2, side: t3, sideEmi: t4, tint };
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
      g.fillStyle = '#222'; for (const x of [30, 202]) { g.beginPath(); g.moveTo(x, 90); g.lineTo(x, 60); g.arc(x + 12, 60, 12, Math.PI, 0); g.lineTo(x + 24, 90); g.fill(); }
      for (let k = 0; k < 30; k++) { g.fillStyle = 'rgba(0,0,0,' + (r() * 0.15) + ')'; g.fillRect(r() * 256, r() * 256, 30, 6); }
    });
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    return t;
  }
  function windowGlowTex() {
    const t = U.canvasTex(256, 256, (g) => {
      g.fillStyle = '#000'; g.fillRect(0, 0, 256, 256); g.fillStyle = '#fff'; g.beginPath(); g.moveTo(112, 206); g.lineTo(112, 152); g.arc(128, 152, 16, Math.PI, 0); g.lineTo(144, 206); g.fill();
      g.fillStyle = 'rgba(255,255,255,0.7)'; for (const x of [33, 205]) { g.beginPath(); g.moveTo(x, 88); g.lineTo(x, 62); g.arc(x + 9, 62, 9, Math.PI, 0); g.lineTo(x + 18, 88); g.fill(); }
    });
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
  function earthTex(S) {
    const noise = U.noise2(77), w = S, h = S / 2, k = 1024 / S;
    return U.canvasTex(w, h, (g) => {
      const img = g.createImageData(w, h), d = img.data;
      for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
        const X = x * k, Y = y * k;
        const n = noise(X * 0.012, Y * 0.02) * 0.6 + noise(X * 0.05, Y * 0.07) * 0.3 + noise(X * 0.2, Y * 0.2) * 0.1;
        const cl = noise(X * 0.03 + 50, Y * 0.06) * 0.7 + noise(X * 0.11, Y * 0.15) * 0.3;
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
  function moonTex() {
    return U.canvasTex(256, 128, (g) => {
      g.fillStyle = '#c9c9d2'; g.fillRect(0, 0, 256, 128); const r = U.rng(19);
      for (let k = 0; k < 70; k++) { const x = r() * 256, y = r() * 128, rr = 2 + r() * r() * 16; g.fillStyle = 'rgba(80,80,95,' + (0.25 + r() * 0.3) + ')'; g.beginPath(); g.arc(x, y, rr, 0, Math.PI * 2); g.fill(); g.strokeStyle = 'rgba(240,240,250,0.35)'; g.lineWidth = 1; g.beginPath(); g.arc(x - 0.6, y - 0.6, rr, Math.PI, Math.PI * 1.8); g.stroke(); }
      for (let k = 0; k < 6; k++) { g.fillStyle = 'rgba(90,90,110,0.25)'; g.beginPath(); g.ellipse(r() * 256, r() * 128, 20 + r() * 30, 10 + r() * 16, r() * 3, 0, Math.PI * 2); g.fill(); }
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
  // stratified rock (cliffs, mesas): horizontal bands
  function strataTex(a, b, seed) {
    const t = U.canvasTex(64, 256, (g) => {
      const r = U.rng(seed), ca = C(a), cb = C(b);
      for (let y = 0; y < 256; y += 4 + (r() * 10 | 0)) { g.fillStyle = css(ca.clone().lerp(cb, r())); g.fillRect(0, y, 64, 14); }
      for (let k = 0; k < 40; k++) { g.fillStyle = 'rgba(0,0,0,' + r() * 0.15 + ')'; g.fillRect(r() * 64, r() * 256, 2, 10 + r() * 30); }
    });
    t.wrapS = t.wrapT = THREE.RepeatWrapping; return t;
  }
  // a vertical gradient beam (god rays, searchlights): bright at the top, gone at the bottom, soft sides
  function beamTex() {
    return U.canvasTex(64, 256, (g) => {
      const img = g.createImageData(64, 256), d = img.data;
      for (let y = 0; y < 256; y++) for (let x = 0; x < 64; x++) { const s = Math.sin((x / 63) * Math.PI); const v = Math.pow(s, 2.2) * Math.pow(1 - y / 255, 1.4); const i = (y * 64 + x) * 4; d[i] = d[i + 1] = d[i + 2] = 255; d[i + 3] = 255 * v; }
      g.putImageData(img, 0, 0);
    });
  }
  // point-sprite shapes for the life layers (white, tinted in the shader); two-frame atlases are 128 x 64
  const SPRITES = {
    dot: [64, 64, (g) => { const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.3, 'rgba(255,255,255,0.6)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, 64, 64); }],
    spark: [64, 64, (g) => { const gr = g.createRadialGradient(32, 32, 0, 32, 32, 14); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, 64, 64); g.fillStyle = '#fff'; for (const r of [0, Math.PI / 2]) { g.save(); g.translate(32, 32); g.rotate(r); g.beginPath(); g.moveTo(-30, 0); g.lineTo(0, -2.5); g.lineTo(30, 0); g.lineTo(0, 2.5); g.closePath(); g.fill(); g.restore(); } }],
    petal: [64, 64, (g) => { g.fillStyle = '#fff'; g.beginPath(); g.moveTo(32, 6); g.quadraticCurveTo(58, 30, 32, 58); g.quadraticCurveTo(6, 30, 32, 6); g.fill(); g.fillStyle = 'rgba(0,0,0,0.12)'; g.beginPath(); g.moveTo(32, 8); g.quadraticCurveTo(44, 30, 32, 56); g.lineTo(32, 8); g.fill(); }],
    flake: [64, 64, (g) => { const gr = g.createRadialGradient(32, 32, 0, 32, 32, 30); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.35, 'rgba(255,255,255,0.8)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.beginPath(); g.arc(32, 32, 30, 0, Math.PI * 2); g.fill(); }],
    streak: [16, 64, (g) => { const gr = g.createLinearGradient(0, 0, 0, 64); gr.addColorStop(0, 'rgba(255,255,255,0)'); gr.addColorStop(1, 'rgba(255,255,255,1)'); g.fillStyle = gr; g.fillRect(6, 0, 4, 64); }],
    hstreak: [64, 16, (g) => { const gr = g.createLinearGradient(0, 0, 64, 0); gr.addColorStop(0, 'rgba(255,255,255,0)'); gr.addColorStop(0.85, 'rgba(255,255,255,0.8)'); gr.addColorStop(1, 'rgba(255,255,255,1)'); g.fillStyle = gr; g.fillRect(0, 6, 64, 4); }],
    lantern: [64, 64, (g) => { const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, 'rgba(255,255,255,0.7)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, 64, 64); g.fillStyle = '#fff'; g.beginPath(); g.moveTo(24, 22); g.lineTo(40, 22); g.lineTo(42, 44); g.lineTo(22, 44); g.closePath(); g.fill(); }],
    bird: [128, 64, (g) => { g.strokeStyle = '#fff'; g.lineWidth = 5; g.lineCap = 'round'; g.beginPath(); g.moveTo(6, 22); g.quadraticCurveTo(20, 10, 32, 34); g.quadraticCurveTo(44, 10, 58, 22); g.stroke(); g.beginPath(); g.moveTo(70, 40); g.quadraticCurveTo(84, 30, 96, 32); g.quadraticCurveTo(108, 30, 122, 40); g.stroke(); }],
    fly: [128, 64, (g) => {
      const wing = (cx, w) => { g.fillStyle = '#fff'; g.beginPath(); g.ellipse(cx - w * 0.55, 26, w * 0.55, 15, -0.4, 0, Math.PI * 2); g.ellipse(cx + w * 0.55, 26, w * 0.55, 15, 0.4, 0, Math.PI * 2); g.fill(); g.beginPath(); g.ellipse(cx - w * 0.4, 42, w * 0.4, 10, 0.4, 0, Math.PI * 2); g.ellipse(cx + w * 0.4, 42, w * 0.4, 10, -0.4, 0, Math.PI * 2); g.fill(); g.fillStyle = 'rgba(40,20,40,0.9)'; g.fillRect(cx - 2, 18, 4, 30); };
      wing(32, 26); wing(96, 9);
    }],
  };
  function spriteTex(kind) { const s = SPRITES[kind]; const t = U.canvasTex(s[0], s[1], s[2]); t.anisotropy = 1; return t; }

  // ------------------------------------------------------------------ geometry helpers
  const PED_PROFILES = {
    classic: [[0, 0], [1.12, 0], [1.12, 0.12], [1.02, 0.18], [0.98, 0.22], [0.78, 0.3], [0.7, 0.36], [0.66, 0.62], [0.7, 0.66], [0.82, 0.74], [0.95, 0.8], [1.02, 0.86], [1.02, 0.96], [0.98, 1.0], [0, 1.0]],
    basalt: [[0, 0], [1.2, 0], [1.2, 0.1], [1.05, 0.16], [0.86, 0.22], [0.82, 0.78], [1.06, 0.84], [1.08, 0.97], [1.02, 1.0], [0, 1.0]],
    ice: [[0, 0], [1.22, 0], [1.05, 0.22], [0.78, 0.38], [0.74, 0.68], [0.96, 0.84], [1.06, 0.97], [1.0, 1.0], [0, 1.0]],
    crystal: [[0, 0], [1.14, 0], [0.96, 0.2], [0.68, 0.45], [0.7, 0.62], [1.0, 0.88], [1.04, 0.97], [1.0, 1.0], [0, 1.0]],
    tech: [[0, 0], [1.22, 0], [1.22, 0.14], [1.06, 0.14], [1.06, 0.3], [0.8, 0.3], [0.8, 0.74], [1.06, 0.74], [1.06, 0.96], [1.02, 1.0], [0, 1.0]],
    neon: [[0, 0], [1.12, 0], [1.12, 0.07], [0.78, 0.24], [0.66, 0.5], [0.7, 0.66], [0.94, 0.84], [1.04, 0.94], [1.02, 1.0], [0, 1.0]],
    lotus: [[0, 0], [1.16, 0], [1.12, 0.1], [0.82, 0.22], [0.62, 0.42], [0.6, 0.6], [0.74, 0.7], [0.98, 0.84], [1.06, 0.94], [1.03, 1.0], [0, 1.0]],
    obsidian: [[0, 0], [1.24, 0], [0.92, 0.3], [0.7, 0.55], [0.94, 0.86], [1.06, 0.97], [1.0, 1.0], [0, 1.0]],
  };
  const PED_SEG = { classic: 40, basalt: 6, ice: 8, crystal: 6, tech: 28, neon: 40, lotus: 32, obsidian: 5 };
  function pedestalGeo(style) {
    const key = PED_PROFILES[style] ? style : style === 'marble' ? 'classic' : style === 'hull' ? 'tech' : 'classic';
    const g = new THREE.LatheGeometry(PED_PROFILES[key].map((p) => new THREE.Vector2(p[0], p[1] * PED_H)), PED_SEG[key]);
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
  // a jagged mountain: cone with noisy, ridged sides (made once per floor, scaled per instance)
  function mountainGeo(seed, seg) {
    const g = new THREE.ConeGeometry(1, 1, seg || 9, 6, false); g.translate(0, 0.5, 0);
    const pos = g.attributes.position, n = U.noise2(seed);
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i);
      if (y > 0.99) continue;
      const a = Math.atan2(z, x), k = 1 + (n(a * 2.5 + 3, y * 3) - 0.5) * 0.7;
      pos.setXYZ(i, x * k, y + (n(a * 4, 7) - 0.5) * 0.08 * (1 - y), z * k);
    }
    const ng = g.toNonIndexed(); g.dispose(); ng.computeVertexNormals(); return ng;
  }
  const _m4 = new THREE.Matrix4(), _q = new THREE.Quaternion(), _e = new THREE.Euler(), _p = new THREE.Vector3(), _s = new THREE.Vector3(), _col = new THREE.Color();
  // instanced mesh from [{p:[x,y,z], r:[x,y,z], s:[x,y,z]|number, c?}] items
  function instanced(bag, geo, mat, items, opts) {
    const m = new THREE.InstancedMesh(geo, mat, items.length);
    items.forEach((it, i) => {
      _p.set(it.p[0], it.p[1], it.p[2]); _e.set(it.r ? it.r[0] : 0, it.r ? it.r[1] : 0, it.r ? it.r[2] : 0); _q.setFromEuler(_e);
      if (typeof it.s === 'number') _s.setScalar(it.s); else if (it.s) _s.set(it.s[0], it.s[1], it.s[2]); else _s.setScalar(1);
      m.setMatrixAt(i, _m4.compose(_p, _q, _s));
      if (it.c) m.setColorAt(i, _col.set(it.c));
    });
    m.instanceMatrix.needsUpdate = true; if (m.instanceColor) m.instanceColor.needsUpdate = true;
    if (opts && opts.shadow) m.castShadow = true;
    if (opts && opts.receive) m.receiveShadow = true;
    bag.add({ dispose() { m.dispatchEvent({ type: 'dispose' }); } });
    return m;
  }
  const glowMat = (bag, col, k, extra) => bag.add(new THREE.MeshBasicMaterial(Object.assign({ color: new THREE.Color(col).multiplyScalar(k || 1.6), toneMapped: false }, extra || {})));
  const stdMat = (bag, o) => bag.add(new THREE.MeshStandardMaterial(o));
  // polar position at platform-ish radius: angle a (0 = +x, -PI/2 = back), radius d
  const polar = (a, d, y) => [Math.cos(a) * d, y || 0, Math.sin(a) * d];
  // far placement: angle a from straight ahead (0 = behind the tower, + = right), distance d from the arena
  const far = (a, d, y) => [Math.sin(a) * d, y || 0, -Math.cos(a) * d];

  // ------------------------------------------------------------------ the arena
  function Arena(scene, renderer, fx, camera, quality) {
    G.init();
    this.scene = scene; this.renderer = renderer; this.fx = fx; this.camera = camera; this.q = quality == null ? 2 : quality;
    this.time = 0; this.floor = 1; this.theme = THEMES[1];
    this.darkU = { value: 0 }; this.timeU = { value: 0 }; this.ptScale = { value: 600 };
    // sky
    this.skyU = {
      uTop: { value: new THREE.Color() }, uMid: { value: new THREE.Color() }, uBot: { value: new THREE.Color() }, uSun: { value: new THREE.Color() }, uNebCol: { value: new THREE.Color() },
      uMoonCol: { value: new THREE.Color() }, uCirrusCol: { value: new THREE.Color() }, uMoonDir: { value: new THREE.Vector3(0, 0.3, -1) }, uMoonSize: { value: 0 }, uCirrus: { value: 0 },
      uSunDir: { value: new THREE.Vector3(0, 0.2, -1) }, uSunSize: { value: 0 }, uStars: { value: 0 }, uTime: { value: 0 }, uDark: { value: 0 }, uFlash: { value: 0 }, uNeb: { value: 0 }, uSwirl: { value: 0 }, uAurora: { value: 0 }, uStripes: { value: 0 },
    };
    this.sky = new THREE.Mesh(new THREE.SphereGeometry(900, 48, 24), new THREE.ShaderMaterial({ uniforms: this.skyU, vertexShader: SKY_V, fragmentShader: SKY_F, side: THREE.BackSide, depthWrite: false, fog: false }));
    this.sky.frustumCulled = false; this.sky.renderOrder = -10; scene.add(this.sky);
    // cloud sea
    this.seaU = { uCol: { value: new THREE.Color() }, uShade: { value: new THREE.Color() }, uFog: { value: new THREE.Color() }, uSun: { value: new THREE.Color() }, uGlow: { value: new THREE.Color() }, uGlowAmt: { value: 0 }, uFlash: { value: 0 }, uTime: { value: 0 }, uOpacity: { value: 1 }, uDark: { value: 0 }, uCam: { value: new THREE.Vector3() } };
    this.sea = new THREE.Mesh(new THREE.PlaneGeometry(2400, 2400, 1, 1), new THREE.ShaderMaterial({ uniforms: this.seaU, vertexShader: SEA_V, fragmentShader: SEA_F, transparent: true, depthWrite: false, fog: false }));
    this.sea.rotation.x = -Math.PI / 2; this.sea.position.y = -46; this.sea.renderOrder = -5; scene.add(this.sea);
    this.seaBase = -46; this.seaOff = 0;
    // cloud puffs
    this.cloudTex = cloudTex();
    this.puffs = [];
    const nPuffs = this.q >= 2 ? 26 : this.q === 1 ? 18 : 12;
    for (let i = 0; i < nPuffs; i++) {
      const m = new THREE.SpriteMaterial({ map: this.cloudTex, transparent: true, depthWrite: false, color: 0xffffff, opacity: 0.9 });
      const s = new THREE.Sprite(m);
      const farP = i < nPuffs * 0.6;
      const a = U.rr(-1.2, 1.2), d = farP ? U.rr(90, 220) : U.rr(30, 70);
      s.position.set(Math.sin(a) * d, farP ? U.rr(-40, 25) : U.rr(-30, -8), -Math.cos(a) * d + (farP ? 0 : U.rr(-10, 20)));
      const sc = farP ? U.rr(40, 90) : U.rr(14, 30); s.scale.set(sc, sc * 0.5, 1);
      s.userData = { v: U.rr(0.5, 1.6) * (farP ? 1 : 1.5), baseY: s.position.y };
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
    // the tower
    this.pivot = new THREE.Group(); this.pivot.position.set(0, 0, CORE_Z); scene.add(this.pivot);
    this.buildTower();
    this.slots = {}; this.lower = []; this.current = null; this.next = null; this.climb = null;
    this.flashT = 0; this.lightningT = 3; this.dark = 0; this.darkTarget = 0;
    this.pedMarkers = [];
    this.setFloor(1);
  }
  Arena.THEMES = THEMES; Arena.PED_X = PED_X; Arena.PED_H = PED_H;

  // the quality the game runs at right now (game.js changes fx.budget when it adapts quality)
  Arena.prototype.qNow = function () { const b = this.fx && this.fx.budget; return b == null ? this.q : b >= 0.95 ? 2 : b >= 0.6 ? 1 : 0; };

  // ---- the tower core: windows, ribs, a spiral stair that reaches every floor's bridge, lit balcony rings (made once)
  Arena.prototype.buildTower = function () {
    const bag = this.towerBag = new U.Bag(), pv = this.pivot;
    this.winTex = bag.add(windowTex()); this.winGlow = bag.add(windowGlowTex());
    this.winTex.repeat.set(10, 66); this.winGlow.repeat.set(10, 66);
    this.coreMat = bag.add(new THREE.MeshStandardMaterial({ map: this.winTex, emissiveMap: this.winGlow, emissive: 0xffaa55, emissiveIntensity: 0.9, roughness: 0.9, color: 0xffffff }));
    const core = new THREE.Mesh(bag.add(new THREE.CylinderGeometry(CORE_R, CORE_R, 594, 40, 1, true)), this.coreMat);
    core.position.y = -150; pv.add(core); this.core = core;
    this.ringMat = bag.add(new THREE.MeshStandardMaterial({ color: 0x888888, emissive: 0xffaa55, emissiveIntensity: 1.2, roughness: 0.4, metalness: 0.6 }));
    this.stairMat = bag.add(new THREE.MeshStandardMaterial({ color: 0xbbbbbb, roughness: 0.85 }));
    this.lampMat = bag.add(new THREE.MeshBasicMaterial({ color: 0xffcc88, toneMapped: false }));
    const ringGeo = bag.add(new THREE.TorusGeometry(CORE_R + 0.25, 0.32, 6, 40));
    const ribGeo = bag.add(new THREE.BoxGeometry(1, 1, 1));
    // balcony rings (one under every floor) and their lamps (20 per ring: the pattern repeats every 36 degrees so the climb's reset is seamless)
    const rings = [], lamps = [], ribs = [], steps = [], stairLamps = [];
    for (let k = -7; k <= 6; k++) {
      rings.push({ p: [0, k * FLOOR_DY - 1.5, 0], r: [Math.PI / 2, 0, 0] });
      rings.push({ p: [0, k * FLOOR_DY + 7.5, 0], r: [Math.PI / 2, 0, 0], s: [1, 1, 0.55] });
      for (let j = 0; j < 20; j++) { const a = (j / 20) * Math.PI * 2; lamps.push({ p: [Math.sin(a) * (CORE_R + 0.62), k * FLOOR_DY - 1.1, Math.cos(a) * (CORE_R + 0.62)], s: 0.09 }); }
    }
    for (let j = 0; j < 10; j++) { const a = (j / 10) * Math.PI * 2 + THETA / 2; ribs.push({ p: [Math.sin(a) * (CORE_R + 0.15), -150, Math.cos(a) * (CORE_R + 0.15)], r: [0, a, 0], s: [0.55, 594, 0.5] }); }
    // the spiral stair: one full turn plus a tenth per floor, so it lands beside each floor's bridge
    const PER = 60, turn = Math.PI * 2 + THETA, q = this.q;
    const kLo = q >= 1 ? -6 : -3, kHi = q >= 1 ? 4 : 2;
    for (let k = kLo; k < kHi; k++) for (let i = 0; i < PER; i++) {
      const u = i / PER, y = (k + u) * FLOOR_DY - 0.35, a = k * THETA + u * turn + 0.42;
      steps.push({ p: [Math.sin(a) * (CORE_R + 1.0), y, Math.cos(a) * (CORE_R + 1.0)], r: [0, a, 0], s: [0.62, 0.22, 1.9] });
      if (i % 10 === 5) stairLamps.push({ p: [Math.sin(a) * (CORE_R + 1.95), y + 0.75, Math.cos(a) * (CORE_R + 1.95)], s: 0.09 });
    }
    pv.add(instanced(bag, ringGeo, this.ringMat, rings));
    pv.add(instanced(bag, G.octa, this.lampMat, lamps.concat(stairLamps)));
    pv.add(instanced(bag, ribGeo, this.stairMat, ribs));
    pv.add(instanced(bag, ribGeo, this.stairMat, steps));
    // shared, never-disposed-per-floor geometry for the simple (distant) floors
    this.simpleRock = bag.add(rockUnderGeo(PLAT_R - 0.1, 11, 777, 14));
    this.simpleRim = bag.add(new THREE.TorusGeometry(PLAT_R, 0.09, 6, 64));
  };

  Arena.prototype.slot = function (k) {
    const s = new THREE.Group(); s.rotation.y = THETA * k; s.position.y = FLOOR_DY * k; this.pivot.add(s); return s;
  };

  // ---- the full, detailed floor
  Arena.prototype.buildFloor = function (n, k) {
    const th = THEMES[n];
    const q = this.qNow();
    const bag = new U.Bag();
    const slot = this.slot(k);
    const root = new THREE.Group(); root.position.z = -CORE_Z; slot.add(root);
    const parts = []; const anim = [];
    const add = (obj, delay) => { root.add(obj); parts.push({ obj, s: obj.scale.clone(), d: delay || 0 }); return obj; };
    const tex = floorTextures(th, 100 + n * 17, q >= 2 ? 1024 : 512);
    bag.add(tex.map); bag.add(tex.emi); bag.add(tex.side); if (tex.sideEmi) bag.add(tex.sideEmi);
    const runeCol = new THREE.Color(th.rune);
    const FL = FLOOR_LOOK[th.floor] || {};
    const topMat = bag.add(new THREE.MeshStandardMaterial({ map: tex.map, emissiveMap: tex.emi, emissive: tex.tint ? new THREE.Color(tex.tint) : runeCol, emissiveIntensity: FL.emi || 1.1, roughness: FL.rough || 0.88, metalness: FL.metal || 0.05 }));
    const sideMat = bag.add(new THREE.MeshStandardMaterial({ map: tex.side, roughness: 0.9, color: 0xdddddd, emissiveMap: tex.sideEmi || null, emissive: tex.sideEmi ? 0xffffff : 0x000000, emissiveIntensity: tex.sideEmi ? 1.2 : 0 }));
    const rockMat = bag.add(new THREE.MeshStandardMaterial({ color: new THREE.Color(FL.under || th.dark).multiplyScalar(0.9), roughness: 0.95, flatShading: true, emissive: FL.underGlow || 0x000000, emissiveIntensity: FL.underGlow ? 0.35 : 0 }));
    const trimMat = bag.add(new THREE.MeshStandardMaterial({ color: th.trim, roughness: 0.3, metalness: 0.85, emissive: th.trim, emissiveIntensity: 0.15 }));
    const runeMat = bag.add(new THREE.MeshBasicMaterial({ color: runeCol.clone().multiplyScalar(1.6), toneMapped: false }));
    const plat = new THREE.Group();
    const top = new THREE.Mesh(bag.add(new THREE.CircleGeometry(PLAT_R, 72)), topMat); top.rotation.x = -Math.PI / 2; top.receiveShadow = true; plat.add(top);
    const side = new THREE.Mesh(bag.add(new THREE.CylinderGeometry(PLAT_R, PLAT_R - 0.15, 1.3, 72, 1, true)), sideMat); side.position.y = -0.65; side.receiveShadow = true; plat.add(side);
    const rimGeo = bag.add(new THREE.TorusGeometry(PLAT_R + 0.02, 0.16, 8, 120));
    const rim = new THREE.Mesh(rimGeo, trimMat); rim.rotation.x = Math.PI / 2; rim.position.y = 0.0; plat.add(rim);
    const glowRing = new THREE.Mesh(bag.add(new THREE.TorusGeometry(PLAT_R + 0.04, 0.05, 6, 120)), runeMat); glowRing.rotation.x = Math.PI / 2; glowRing.position.y = -0.75; plat.add(glowRing);
    const under = new THREE.Mesh(bag.add(rockUnderGeo(PLAT_R - 0.1, 11, n * 13 + 3)), rockMat); under.position.y = -1.3; plat.add(under);
    // hanging glow crystals under the rock
    const hang = [];
    for (let i = 0; i < 8; i++) { const a = (i / 8) * Math.PI * 2 + 0.3; hang.push({ p: [Math.cos(a) * 5.4, -3.5 - (i % 3), Math.sin(a) * 5.4], s: [0.35, 1.2, 0.35] }); }
    plat.add(instanced(bag, G.octa, runeMat, hang));
    // bridge to the core
    const bridge = new THREE.Mesh(G.box, sideMat); bridge.position.set(0, -0.9, -18.5); bridge.scale.set(3.4, 1.4, 22); bridge.receiveShadow = true; plat.add(bridge);
    const bridgeUnder = new THREE.Mesh(G.cone6, rockMat); bridgeUnder.position.set(0, -2.4, -18.5); bridgeUnder.rotation.set(Math.PI / 2, 0, 0); bridgeUnder.scale.set(1.6, 22, 1.0); plat.add(bridgeUnder);
    // bridge lamps
    const bl = [];
    for (let i = 0; i < 5; i++) for (const sx of [-1, 1]) bl.push({ p: [sx * 1.75, 0.1, -9.5 - i * 4.4], s: 0.1 });
    plat.add(instanced(bag, G.sphereLo, glowMat(bag, runeCol.clone().lerp(new THREE.Color('#ffffff'), 0.45), 1.15), bl));
    add(plat, 0);
    // landmarks and far life live in a world-fixed group (they must not swing round with the tower during a climb)
    const farRoot = new THREE.Group(); this.scene.add(farRoot);
    const fade = { value: 1 };
    const addFar = (obj) => { farRoot.add(obj); return obj; };
    const ctx = { th, n, q, bag, root, plat, add, anim, trimMat, runeMat, rockMat, sideMat, topMat, lights: [], ambient: th.ambient, bolts: [], timeRef: this.timeU, darkRef: this.darkU, arena: this, farRoot, fade };
    const sctx = Object.assign({}, ctx, { add: addFar, root: farRoot });
    if (EDGES[th.edge]) EDGES[th.edge](ctx, this);
    // pedestals
    const markers = [];
    const ped = PEDS[th.ped] || PEDS.classic;
    const pg = bag.add(pedestalGeo(th.ped));
    ctx.pedMat = ped.mat(ctx);
    [0, 1].forEach((sd) => {
      const pd = new THREE.Group(); pd.position.set(sd === 0 ? -PED_X : PED_X, 0, 0);
      const m = new THREE.Mesh(pg, ctx.pedMat); m.castShadow = true; m.receiveShadow = true; pd.add(m);
      ped.deco && ped.deco(ctx, pd, sd, this);
      const pc = new THREE.Color(sd === 0 ? '#36d6ff' : '#ff5a3a').multiplyScalar(1.6);
      const ringM = bag.add(new THREE.MeshBasicMaterial({ color: pc, transparent: true, opacity: 0.95, toneMapped: false }));
      const ring = new THREE.Mesh(G.ringFlat, ringM); ring.scale.set(0.98, 1, 0.98); ring.position.y = PED_H + 0.012; pd.add(ring);
      const ring2 = new THREE.Mesh(G.ringFlat, ringM); ring2.scale.set(0.7, 1, 0.7); ring2.position.y = PED_H + 0.012; pd.add(ring2);
      const gems = [];
      for (let i = 0; i < 4; i++) { const a = (i / 4) * Math.PI * 2 + Math.PI / 4; const rr = ped.gemR || 0.72; gems.push({ p: [Math.cos(a) * rr, ped.gemY || 0.5, Math.sin(a) * rr], s: [0.08, 0.14, 0.08] }); }
      pd.add(instanced(bag, G.octa, ringM, gems));
      const mk = new THREE.Object3D(); mk.position.set(0, PED_H, 0); pd.add(mk); markers[sd] = mk;
      anim.push((t) => { ring.rotation.y = t * 0.4 * (sd ? -1 : 1); ring2.rotation.y = -t * 0.6; ringM.opacity = 0.75 + Math.sin(t * 3 + sd) * 0.2; });
      add(pd, 0.15);
    });
    for (const p of th.props) if (PROPS[p]) PROPS[p](ctx, this);
    if (SCENERY[th.scenery]) SCENERY[th.scenery](sctx, this);
    if (LIFE[th.ambient]) LIFE[th.ambient](ctx, this);
    if (th.rays && q >= 1) godRays(sctx, th);
    if (FL.pulse) { const base = topMat.emissiveIntensity; anim.push((t) => { topMat.emissiveIntensity = base * (0.82 + 0.18 * Math.sin(t * 1.3) + 0.06 * Math.sin(t * 4.1)); }); }
    return { n, th, slot, root, farRoot, fade, parts, anim, bag, markers, lights: ctx.lights, topMat, bolts: ctx.bolts };
  };
  // per-pattern surface look
  const FLOOR_LOOK = {
    flag: { rough: 0.88, emi: 1.1 },
    garden: { rough: 0.85, emi: 0.5, under: '#6a6458' },
    hex: { rough: 0.62, metal: 0.05, emi: 0.9, under: '#3a2a6a', underGlow: '#4a2aa0' },
    basalt: { rough: 0.9, emi: 1.25, pulse: 1, under: '#1a100c', underGlow: '#5a1000' },
    ice: { rough: 0.6, metal: 0.0, emi: 0.7, under: '#5a7a9a' },
    plates: { rough: 0.68, metal: 0.15, emi: 1.0 },
    grid: { rough: 0.62, metal: 0.05, emi: 0.95, under: '#1a1428' },
    mandala: { rough: 0.75, emi: 0.5 },
    hull: { rough: 0.66, metal: 0.15, emi: 1.0, under: '#4a4e58' },
    obsidian: { rough: 0.6, metal: 0.1, emi: 1.0, pulse: 1, under: '#120a18', underGlow: '#2a0a3a' },
  };

  // decorative lower/upper floors (cheap): themed colours, a glowing rim and a ring of lamps; beaten floors keep a victory beacon
  Arena.prototype.buildSimple = function (n, k) {
    n = Math.max(1, Math.min(10, n));
    const th = THEMES[n];
    const bag = new U.Bag(); const slot = this.slot(k);
    const root = new THREE.Group(); root.position.z = -CORE_Z; slot.add(root);
    const beaten = k < 0;
    const top = bag.add(new THREE.MeshStandardMaterial({ color: th.stone, roughness: 0.9, emissive: th.rune, emissiveIntensity: beaten ? 0.12 : 0.04 }));
    const rock = bag.add(new THREE.MeshStandardMaterial({ color: (FLOOR_LOOK[th.floor] || {}).under || th.dark, roughness: 1, flatShading: true }));
    const glow = bag.add(new THREE.MeshBasicMaterial({ color: new THREE.Color(th.rune).multiplyScalar(beaten ? 1.5 : 0.9), toneMapped: false }));
    const p = new THREE.Mesh(G.cyl, top); p.scale.set(PLAT_R, 1.3, PLAT_R); p.position.y = -0.65; root.add(p);
    const u = new THREE.Mesh(this.simpleRock, rock); u.position.y = -1.3; u.rotation.y = n * 1.7; root.add(u);
    const r = new THREE.Mesh(this.simpleRim, glow); r.rotation.x = Math.PI / 2; r.position.y = -0.4; root.add(r);
    const b = new THREE.Mesh(G.box, top); b.position.set(0, -0.9, -18.5); b.scale.set(3.4, 1.4, 22); root.add(b);
    for (const sd of [-1, 1]) { const pd = new THREE.Mesh(G.cyl, top); pd.scale.set(0.9, 1, 0.9); pd.position.set(sd * PED_X, 0.5, 0); root.add(pd); }
    const lamps = [];
    for (let i = 0; i < 14; i++) { const a = (i / 14) * Math.PI * 2; lamps.push({ p: [Math.cos(a) * (PLAT_R - 0.4), 0.35, Math.sin(a) * (PLAT_R - 0.4)], s: 0.2 }); }
    root.add(instanced(bag, G.sphereLo, glow, lamps));
    // a few theme silhouettes so each passed floor still reads as "that place"
    const sil = [];
    const rr = U.rng(n * 31);
    for (let i = 0; i < 6; i++) { const a = Math.PI + 0.3 + (i / 5) * (Math.PI - 0.6); const h = 1.2 + rr() * 2.6; sil.push({ p: [Math.cos(a) * 7.4, 0, Math.sin(a) * 7.4], s: [0.5, h, 0.5], r: [0, rr() * 3, 0] }); }
    root.add(instanced(bag, th.floor === 'garden' || th.floor === 'mandala' ? G.cylUp : G.cone6Up, rock, sil));
    if (beaten) {
      const bm = bag.add(new THREE.SpriteMaterial({ map: U.glowTex(), color: new THREE.Color(th.rune).lerp(new THREE.Color('#ffe08a'), 0.5), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }));
      const s = new THREE.Sprite(bm); s.position.set(0, 2.2, -6.5); s.scale.set(5, 5, 1); root.add(s);
      const pole = new THREE.Mesh(G.cylUp, rock); pole.position.set(0, 0, -6.5); pole.scale.set(0.12, 2.2, 0.12); root.add(pole);
    }
    return { n, slot, root, bag };
  };

  Arena.prototype.disposeBuild = function (b) {
    if (!b) return;
    if (b.cleanup) b.cleanup.forEach((f) => f());
    b.slot.parent && b.slot.parent.remove(b.slot);
    if (b.farRoot && b.farRoot.parent) b.farRoot.parent.remove(b.farRoot);
    b.bag.dispose();
  };
  Arena.prototype.buildStack = function (n) {
    const q = this.qNow(), below = q >= 2 ? 5 : q === 1 ? 4 : 2, above = q >= 1 ? 2 : 1;
    for (let k = 1; k <= below; k++) if (n - k >= 1) this.lower.push(this.buildSimple(n - k, -k));
    for (let k = 1; k <= above; k++) if (n + k <= 10) this.lower.push(this.buildSimple(n + k, k));
  };

  Arena.prototype.setFloor = function (n) {
    n = Math.max(1, Math.min(10, n | 0));
    this.climb = null;
    this.disposeBuild(this.current); this.disposeBuild(this.next); this.next = null;
    for (const l of this.lower) this.disposeBuild(l); this.lower = [];
    this.pivot.position.set(0, 0, CORE_Z); this.pivot.rotation.set(0, 0, 0);
    this.floor = n; this.theme = THEMES[n];
    this.current = this.buildFloor(n, 0);
    this.buildStack(n);
    this.applyTheme(this.theme, this.theme, 1);
    this.applyLights(this.current);
    this.fx.add.clear(); this.fx.norm.clear();
  };

  const _ca = new THREE.Color(), _cb = new THREE.Color();
  function lerpHex(target, a, b, t) { _ca.set(a); _cb.set(b); target.copy(_ca).lerp(_cb, t); }
  const v3 = (o, a, b, t) => o.set(U.lerp(a[0], b[0], t), U.lerp(a[1], b[1], t), U.lerp(a[2], b[2], t));
  Arena.prototype.applyTheme = function (A, B, t) {
    const U2 = this.skyU;
    lerpHex(U2.uTop.value, A.sky.top, B.sky.top, t); lerpHex(U2.uMid.value, A.sky.mid, B.sky.mid, t); lerpHex(U2.uBot.value, A.sky.bot, B.sky.bot, t); lerpHex(U2.uSun.value, A.sky.sun, B.sky.sun, t);
    lerpHex(U2.uNebCol.value, A.sky.nebCol || '#000000', B.sky.nebCol || '#000000', t);
    v3(U2.uSunDir.value, A.sky.dir, B.sky.dir, t);
    U2.uSunSize.value = U.lerp(A.sky.size, B.sky.size, t); U2.uStars.value = U.lerp(A.sky.stars, B.sky.stars, t); U2.uNeb.value = U.lerp(A.sky.neb, B.sky.neb, t);
    U2.uSwirl.value = U.lerp(A.sky.swirl || 0, B.sky.swirl || 0, t); U2.uAurora.value = t < 0.5 ? (A.sky.aurora || 0) : (B.sky.aurora || 0); U2.uStripes.value = t < 0.5 ? (A.sky.stripes || 0) : (B.sky.stripes || 0);
    U2.uCirrus.value = U.lerp(A.sky.cirrus || 0, B.sky.cirrus || 0, t); lerpHex(U2.uCirrusCol.value, A.sky.cirrusCol || '#ffffff', B.sky.cirrusCol || '#ffffff', t);
    const ma = A.sky.moonSize || 0, mb = B.sky.moonSize || 0;
    U2.uMoonSize.value = U.lerp(ma, mb, t); v3(U2.uMoonDir.value, A.sky.moon || B.sky.moon || [0, 0.3, -1], B.sky.moon || A.sky.moon || [0, 0.3, -1], t); lerpHex(U2.uMoonCol.value, A.sky.moonCol || B.sky.moonCol || '#ffffff', B.sky.moonCol || A.sky.moonCol || '#ffffff', t);
    lerpHex(this.scene.fog.color, A.fog[0], B.fog[0], t);
    this.scene.fog.near = U.lerp(A.fog[1], B.fog[1], t); this.scene.fog.far = U.lerp(A.fog[2], B.fog[2], t);
    lerpHex(this.hemi.color, A.hemi[0], B.hemi[0], t); lerpHex(this.hemi.groundColor, A.hemi[1], B.hemi[1], t); this.hemi.intensity = U.lerp(A.hemi[2], B.hemi[2], t);
    lerpHex(this.key.color, A.key[0], B.key[0], t); this.key.intensity = this.keyBase = U.lerp(A.key[1], B.key[1], t);
    lerpHex(this.rim.color, A.rim[0], B.rim[0], t); this.rim.intensity = U.lerp(A.rim[1], B.rim[1], t);
    lerpHex(this.seaU.uCol.value, A.cloud, B.cloud, t); lerpHex(this.seaU.uShade.value, A.shade, B.shade, t); this.seaU.uFog.value.copy(this.scene.fog.color); this.seaU.uSun.value.copy(U2.uSun.value);
    const ga = A.seaGlow || ['#000000', 0], gb = B.seaGlow || ['#000000', 0];
    lerpHex(this.seaU.uGlow.value, ga[1] ? ga[0] : gb[0], gb[1] ? gb[0] : ga[0], t); this.seaU.uGlowAmt.value = U.lerp(ga[1], gb[1], t);
    this.seaU.uOpacity.value = U.lerp(A.noClouds ? 0 : 1, B.noClouds ? 0 : 1, t);
    this.hemiBase = this.hemi.intensity;
    lerpHex(this.coreMat.color, A.stone, B.stone, t); lerpHex(this.coreMat.emissive, A.rune, B.rune, t); lerpHex(this.ringMat.color, A.trim, B.trim, t); lerpHex(this.ringMat.emissive, A.rune, B.rune, t);
    lerpHex(this.stairMat.color, A.stone, B.stone, t); this.stairMat.color.multiplyScalar(0.85);
    lerpHex(this.lampMat.color, A.rune, B.rune, t); this.lampMat.color.lerp(_ca.set('#ffe8c8'), 0.4).multiplyScalar(1.1);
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

  // ---- the climb: the tower turns and drops so the next floor arrives
  Arena.prototype.startClimb = function (n, dur) {
    n = Math.max(1, Math.min(10, n));
    // replace the simple placeholder above with the real floor
    const idx = this.lower.findIndex((l) => Math.abs(l.slot.position.y - FLOOR_DY) < 0.01);
    if (idx >= 0) { this.disposeBuild(this.lower[idx]); this.lower.splice(idx, 1); }
    this.next = this.buildFloor(n, 1);
    for (const p of this.next.parts) p.obj.scale.set(0.001, 0.001, 0.001);
    this.next.farRoot.position.y = -SINK; this.next.fade.value = 0;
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
    nf.farRoot.position.y = 0; nf.fade.value = 1;
    this.current = nf; this.next = null; this.floor = c.n; this.theme = c.to; this.climb = null;
    this.buildStack(c.n);
    this.applyTheme(this.theme, this.theme, 1); this.applyLights(this.current);
    this.seaOff -= FLOOR_DY;
  };

  const _w = new THREE.Vector3(), _db = new THREE.Vector2();
  Arena.prototype.update = function (dt, cam) {
    this.time += dt; const t = this.time;
    this.skyU.uTime.value = t; this.seaU.uTime.value = t; this.seaU.uCam.value.copy(cam.position); this.timeU.value = t;
    this.renderer.getDrawingBufferSize(_db);
    this.ptScale.value = _db.y / (2 * Math.tan(((cam.fov || 38) * Math.PI) / 360));
    // climb motion
    let drop = 0;
    if (this.climb) {
      const c = this.climb; c.t += dt; const u = Math.min(1, c.t / c.dur);
      const e = U.easeInOut(U.clamp((u - 0.18) / 0.72, 0, 1));
      this.pivot.position.y = -FLOOR_DY * e; this.pivot.rotation.y = -THETA * e; drop = FLOOR_DY * e;
      this.applyTheme(c.from, c.to, U.smooth((u - 0.25) / 0.55));
      // the old landscape sinks into the clouds, the new one rises out of them
      this.current.farRoot.position.y = -SINK * U.easeInCubic((u - 0.12) / 0.5); this.current.fade.value = 1 - U.smooth((u - 0.15) / 0.35);
      this.next.farRoot.position.y = -SINK * (1 - U.easeOutCubic((u - 0.5) / 0.45)); this.next.fade.value = U.smooth((u - 0.55) / 0.35);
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
    this.skyU.uDark.value = this.dark * 0.85; this.seaU.uDark.value = this.dark * 0.7; this.darkU.value = this.dark;
    this.hemi.intensity = (this.hemiBase || 1) * (1 - this.dark * 0.55) + this.flashT * 2.5;
    this.key.intensity = (this.keyBase || 2) * (1 - this.dark * 0.3) + this.flashT * 2.0;
    // lightning flash decay
    this.flashT = Math.max(0, this.flashT - dt * 3.5);
    this.skyU.uFlash.value = this.flashT * 0.6; this.seaU.uFlash.value = this.flashT;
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
  };
  // a lightning bolt: hits one of the floor's lightning rods (or the storm spire) half the time, lights up the scene
  Arena.prototype.strike = function () {
    this.flashT = 1;
    const fx = this.fx; const b = this.current;
    let x = U.rr(-60, 60), z = U.rr(-140, -70), end = -30;
    if (b && b.bolts && b.bolts.length && Math.random() < 0.6) { const tgt = U.pick(b.bolts); _w.copy(tgt); if (tgt.far) _w.add(b.farRoot.position); else b.root.localToWorld(_w); x = _w.x; z = _w.z; end = _w.y; }
    const top = Math.max(end + 40, 70);
    let px = x + U.rr(-10, 10), py = top, pz = z;
    const c = new THREE.Color(0.8, 0.9, 1.0);
    const segs = [], N = 8;
    for (let i = 0; i < N; i++) {
      const last = i === N - 1;
      const nx = last ? x : px + U.rr(-6, 6), ny = py - (top - end) / N, nz = last ? z : pz + U.rr(-3, 3);
      const m = fx.glowMesh(G.link, c, 1); if (!m) break;
      m.position.set(px, py, pz); _w.set(nx - px, ny - py, nz - pz); const len = _w.length(); _w.normalize();
      m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), _w); m.scale.set(0.5, len, 0.5); segs.push(m);
      px = nx; py = ny; pz = nz;
    }
    let life = 0.35;
    fx.addActor({ update(dt) { life -= dt; for (const s of segs) s.material.opacity = Math.max(0, life / 0.35) * (Math.random() < 0.3 ? 0.4 : 1); return life > 0; }, dispose() { for (const s of segs) fx.free(s); } });
  };

  // ------------------------------------------------------------------ ambient life (GPU point layers)
  // o: { n, box:[w,h,d], center:[x,y,z], vel:[x,y,z], sway, size, a, b (colours), sprite, add (additive), mode, twinkle, spin, flap, alpha, speedVar }
  function life(ctx, arena, o) {
    const q = ctx.q, mult = q >= 2 ? 1 : q === 1 ? 0.6 : 0.35;
    const n = Math.max(4, Math.round(o.n * mult));
    const geo = ctx.bag.add(new THREE.BufferGeometry());
    const pos = new Float32Array(n * 3), seed = new Float32Array(n * 4), r = U.rng(o.seed || (o.n * 7 + ctx.n));
    for (let i = 0; i < n * 4; i++) seed[i] = r();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3)); geo.setAttribute('aSeed', new THREE.BufferAttribute(seed, 4));
    const tex = ctx.bag.add(spriteTex(o.sprite || 'dot'));
    const mat = ctx.bag.add(new THREE.ShaderMaterial({
      defines: { MODE: o.mode || 0 },
      uniforms: {
        uTime: arena.timeU, uScale: arena.ptScale, uDark: arena.darkU, uFade: ctx.fade, uTex: { value: tex },
        uSize: { value: o.size || 0.15 }, uSway: { value: o.sway || 0 }, uTwinkle: { value: o.twinkle || 0 }, uSpin: { value: o.spin || 0 }, uFlap: { value: o.flap || 0 }, uSpeedVar: { value: o.speedVar == null ? 0.3 : o.speedVar },
        uBox: { value: new THREE.Vector3().fromArray(o.box) }, uVel: { value: new THREE.Vector3().fromArray(o.vel || [0, 0, 0]) }, uCenter: { value: new THREE.Vector3().fromArray(o.center || [0, 0, 0]) },
        uColA: { value: new THREE.Color(o.a || '#ffffff') }, uColB: { value: new THREE.Color(o.b || o.a || '#ffffff') }, uFrames: { value: SPRITES[o.sprite || 'dot'][0] === 128 ? 2 : 1 }, uAlpha: { value: o.alpha == null ? 1 : o.alpha },
      },
      vertexShader: LIFE_V, fragmentShader: LIFE_F, transparent: true, depthWrite: false, blending: o.add ? THREE.AdditiveBlending : THREE.NormalBlending, fog: false,
    }));
    const pts = new THREE.Points(geo, mat); pts.frustumCulled = false; pts.renderOrder = o.order || 2;
    (o.far ? ctx.farRoot : ctx.root).add(pts);
    return pts;
  }
  const LIFE = {
    dust(ctx, A) {
      life(ctx, A, { n: 140, box: [40, 14, 30], center: [0, 4, -4], vel: [0.5, 0.12, 0], sway: 0.5, size: 0.09, a: '#fff0c0', b: '#ffc080', add: 1, twinkle: 0.6 });
      life(ctx, A, { far: 1, n: 46, mode: 2, box: [70, 8, 26], center: [0, 6, -70], vel: [0.06, 0, 0], size: 1.5, a: '#3a2238', sprite: 'bird', flap: 9, seed: 5 });
    },
    petal(ctx, A) {
      const temple = ctx.th.floor === 'mandala';
      life(ctx, A, { n: 110, box: [36, 14, 28], center: [0, 5, -3], vel: [1.0, -0.55, 0.15], sway: 0.9, size: 0.26, a: temple ? '#ffb0c0' : '#ffd0e8', b: temple ? '#ffe0a0' : '#ffffff', sprite: 'petal', spin: 2.5 });
      if (!temple) {
        life(ctx, A, { n: 22, box: [24, 5, 8], center: [0, 3.4, -6], vel: [0.2, 0.05, 0.1], sway: 1.6, size: 0.34, a: '#ff9ad8', b: '#ffe14a', sprite: 'fly', flap: 22, speedVar: 0.6 });
        life(ctx, A, { far: 1, n: 40, mode: 2, box: [60, 8, 24], center: [0, 7, -66], vel: [0.07, 0, 0], size: 1.2, a: '#4a5a7a', sprite: 'bird', flap: 10, seed: 11 });
      } else {
        // sky lanterns drifting up through the sunset
        life(ctx, A, { far: 1, n: 70, box: [150, 40, 90], center: [0, -4, -85], vel: [0.4, 1.1, 0], sway: 1.2, size: 1.6, a: '#ffb44a', b: '#ff7a3a', sprite: 'lantern', add: 1, twinkle: 0.25, speedVar: 0.5, seed: 77 });
        life(ctx, A, { far: 1, n: 30, mode: 2, box: [70, 8, 24], center: [0, 6, -70], vel: [0.05, 0, 0], size: 1.4, a: '#3a1a2a', sprite: 'bird', flap: 8, seed: 12 });
      }
    },
    sparkle(ctx, A) {
      life(ctx, A, { n: 160, box: [40, 16, 32], center: [0, 5, -6], vel: [0, 0.3, 0], sway: 0.6, size: 0.32, a: '#9ff8ff', b: '#e8a8ff', sprite: 'spark', add: 1, twinkle: 1, spin: 0.5 });
      life(ctx, A, { far: 1, n: 110, box: [260, 70, 140], center: [0, 0, -130], vel: [0, 0.6, 0], size: 2.0, a: '#ffd8ff', b: '#9ff8ff', sprite: 'spark', add: 1, twinkle: 1, seed: 9 });
    },
    ember(ctx, A) {
      life(ctx, A, { n: 170, box: [40, 18, 30], center: [0, 4, -5], vel: [0.25, 1.6, 0], sway: 0.6, size: 0.14, a: '#ffd27a', b: '#ff4a10', add: 1, twinkle: 0.5, speedVar: 0.6 });
      life(ctx, A, { far: 1, n: 90, box: [200, 60, 120], center: [0, -10, -120], vel: [0.5, 3.5, 0], sway: 2, size: 1.0, a: '#ffb050', b: '#ff3a00', add: 1, twinkle: 0.4, seed: 3 });
      // ash drifting down
      life(ctx, A, { n: 50, box: [40, 16, 30], center: [0, 5, -5], vel: [0.4, -0.4, 0], sway: 0.8, size: 0.12, a: '#3a2a26', b: '#5a4a44', seed: 4 });
    },
    snow(ctx, A) {
      life(ctx, A, { n: 260, box: [44, 18, 34], center: [0, 5, -4], vel: [0.5, -1.2, 0.1], sway: 0.8, size: 0.16, a: '#ffffff', b: '#dff4ff', sprite: 'flake', speedVar: 0.5 });
      life(ctx, A, { far: 1, n: 140, box: [220, 70, 120], center: [0, -5, -110], vel: [1, -3, 0], sway: 2, size: 0.9, a: '#ffffff', b: '#e8f6ff', sprite: 'flake', alpha: 0.6, seed: 8 });
    },
    rain(ctx, A) {
      life(ctx, A, { n: 340, box: [46, 22, 34], center: [0, 6, -3], vel: [-2.0, -18, 0], size: 0.55, a: '#aac4ff', b: '#d0e0ff', sprite: 'streak', alpha: 0.45, speedVar: 0.2 });
      life(ctx, A, { far: 1, n: 160, box: [220, 80, 120], center: [0, -5, -110], vel: [-4, -30, 0], size: 4.5, a: '#8aa0d0', sprite: 'streak', alpha: 0.25, speedVar: 0.2, seed: 6 });
    },
    pixel(ctx, A) {
      life(ctx, A, { n: 110, box: [40, 14, 30], center: [0, 4, -4], vel: [0, 0.5, 0], sway: 0.3, size: 0.12, a: '#41f0ff', b: '#ff2fd6', add: 1, twinkle: 0.8 });
    },
    stars(ctx, A) {
      life(ctx, A, { n: 180, box: [60, 26, 40], center: [0, 6, -8], vel: [0.05, 0.02, 0], size: 0.12, a: '#cfe0ff', b: '#ffffff', sprite: 'spark', add: 1, twinkle: 1 });
      life(ctx, A, { far: 1, n: 160, box: [400, 120, 200], center: [0, 10, -220], vel: [0, 0, 0], size: 1.6, a: '#ffffff', b: '#9fc8ff', sprite: 'spark', add: 1, twinkle: 1, seed: 2 });
    },
    void(ctx, A) {
      life(ctx, A, { n: 220, mode: 1, box: [26, 18, 0.7], center: [0, 4, -6], vel: [0.5, 0.5, 0], size: 0.2, a: '#ff4df2', b: '#8a4aff', add: 1, twinkle: 0.5 });
      life(ctx, A, { far: 1, n: 140, mode: 1, box: [150, 50, 0.6], center: [0, 0, -60], vel: [0.25, 1.0, 0], size: 1.1, a: '#b04dff', b: '#ff8af8', add: 1, twinkle: 0.6, seed: 13 });
    },
  };

  // god rays: a fan of soft additive beams falling from the sun direction
  function godRays(ctx, th) {
    const { bag, add, anim } = ctx;
    const tex = bag.add(beamTex());
    const d = new THREE.Vector3().fromArray(th.sky.dir).normalize();
    const sun = d.clone().multiplyScalar(260); sun.y = Math.max(sun.y, 26) + 10;
    const mats = [];
    const n = ctx.q >= 2 ? 7 : 4;
    for (let i = 0; i < n; i++) {
      const m = bag.add(new THREE.MeshBasicMaterial({ map: tex, color: th.rays[0], transparent: true, opacity: th.rays[1], blending: THREE.AdditiveBlending, depthWrite: false, fog: false, side: THREE.DoubleSide }));
      mats.push(m);
      const beam = new THREE.Mesh(G.plane, m);
      const w = U.rr(14, 34), len = U.rr(170, 240);
      beam.geometry = G.plane; beam.scale.set(w, len, 1);
      // anchor the top of the beam at the sun, fan it out downwards towards the arena
      const grp = new THREE.Group(); grp.position.copy(sun);
      beam.position.y = -len / 2; grp.add(beam);
      const toward = new THREE.Vector3(-sun.x, -sun.y, -sun.z).normalize();
      grp.rotation.set(0, Math.atan2(-sun.x, -sun.z) + Math.PI, 0);
      grp.rotateZ((i - (n - 1) / 2) * 0.09 + (toward.x > 0 ? -0.35 : 0.35));
      grp.rotateX(-0.42);
      grp.renderOrder = -3; beam.renderOrder = -3;
      add(grp, 0.9);
      const ph = Math.random() * 10, base = th.rays[1] * U.rr(0.6, 1.1);
      anim.push((t) => { m.opacity = base * (0.65 + 0.35 * Math.sin(t * 0.3 + ph)) * (1 - ctx.darkRef.value) * ctx.fade.value; });
    }
  }

  // ------------------------------------------------------------------ platform edges
  const EDGES = {
    merlons(ctx) {
      const { bag, plat } = ctx; const m = stdMat(bag, { color: new THREE.Color(ctx.th.stone).multiplyScalar(0.95), roughness: 0.85 });
      const it = [];
      for (let k = 0; k < 40; k++) { const a = (k / 40) * Math.PI * 2; if (Math.abs(a - Math.PI * 1.5) < 0.3 || (Math.sin(a) > 0.35)) continue; it.push({ p: polar(a, PLAT_R - 0.18, 0.25), r: [0, -a, 0], s: [0.38, 0.5, 0.62] }); }
      plat.add(instanced(bag, G.box, m, it, { shadow: true, receive: true }));
    },
    grass(ctx) {
      const { bag, plat } = ctx;
      const g = stdMat(bag, { color: '#5fb84a', roughness: 0.9, flatShading: true });
      const lip = new THREE.Mesh(G.torusFat, g); lip.rotation.x = Math.PI / 2; lip.scale.set(PLAT_R + 0.05, PLAT_R + 0.05, 1.1); lip.position.y = -0.05; plat.add(lip);
      const vines = [], r = U.rng(3);
      for (let k = 0; k < 70; k++) { const a = r() * Math.PI * 2, l = 0.8 + r() * 2.8; vines.push({ p: polar(a, PLAT_R + 0.12, -0.2 - l / 2), r: [0, -a, (r() - 0.5) * 0.2], s: [0.06, l, 0.14] }); }
      plat.add(instanced(bag, G.box, g, vines));
      const fl = [], fc = ['#ff7ac0', '#ffe14a', '#ffffff', '#b48aff'];
      for (let k = 0; k < 40; k++) { const a = r() * Math.PI * 2; fl.push({ p: polar(a, PLAT_R + 0.1, 0.12 - r() * 1.6), s: 0.09, c: fc[k % 4] }); }
      plat.add(instanced(bag, G.sphereLo, stdMat(bag, { color: '#ffffff', emissive: '#ffffff', emissiveIntensity: 0.15 }), fl));
    },
    shards(ctx) {
      const { bag, plat } = ctx;
      const m = stdMat(bag, { color: '#c8a2ff', emissive: '#8a4aff', emissiveIntensity: 0.7, roughness: 0.15, metalness: 0.2, flatShading: true });
      const it = [], r = U.rng(4);
      for (let k = 0; k < 46; k++) { const a = r() * Math.PI * 2; const back = Math.sin(a) < 0.2; const h = back ? 0.4 + r() * 0.9 : 0.25 + r() * 0.3; it.push({ p: polar(a, PLAT_R - 0.05, h * 0.5), r: [(r() - 0.5) * 0.6, r() * 3, (r() - 0.5) * 0.6], s: [0.16, h, 0.16] }); }
      for (let k = 0; k < 30; k++) { const a = r() * Math.PI * 2; const h = 0.6 + r() * 1.8; it.push({ p: polar(a, PLAT_R - 0.6 - r() * 2, -1.5 - h * 0.6), s: [0.2, h, 0.2] }); }
      plat.add(instanced(bag, G.octa, m, it));
    },
    teeth(ctx) {
      const { bag, plat, rockMat, anim } = ctx;
      const it = [], r = U.rng(5);
      for (let k = 0; k < 54; k++) { const a = (k / 54) * Math.PI * 2 + r() * 0.05; if (Math.abs(a - Math.PI * 1.5) < 0.22) continue; const front = Math.sin(a) > 0.3; const h = front ? 0.25 + r() * 0.25 : 0.4 + r() * 1.1; it.push({ p: polar(a, PLAT_R - 0.1, -0.05), r: [(r() - 0.5) * 0.3, r() * 3, (r() - 0.5) * 0.3], s: [0.32 + r() * 0.2, h, 0.32 + r() * 0.2] }); }
      plat.add(instanced(bag, G.cone6Up, rockMat, it, { shadow: true }));
      // glowing lava drips down the rock
      const lm = glowMat(bag, '#ff6a1a', 1.8);
      const dr = [];
      for (let k = 0; k < 16; k++) { const a = r() * Math.PI * 2; const l = 1.5 + r() * 4; dr.push({ p: polar(a, PLAT_R - 0.15 - l * 0.12, -1.3 - l / 2), r: [0, 0, 0], s: [0.07, l, 0.07] }); }
      plat.add(instanced(bag, G.cyl, lm, dr));
      anim.push((t) => { lm.color.setRGB(1.8, 0.65 + Math.sin(t * 2) * 0.12, 0.15); });
    },
    icicles(ctx) {
      const { bag, plat } = ctx;
      const snow = stdMat(bag, { color: '#ffffff', roughness: 0.9 });
      const lip = new THREE.Mesh(G.torusFat, snow); lip.rotation.x = Math.PI / 2; lip.scale.set(PLAT_R, PLAT_R, 0.9); lip.position.y = 0.0; plat.add(lip);
      const ice = stdMat(bag, { color: '#cff4ff', emissive: '#4fc3ff', emissiveIntensity: 0.3, roughness: 0.05, metalness: 0.1, transparent: true, opacity: 0.88, flatShading: true });
      const it = [], r = U.rng(6);
      for (let k = 0; k < 90; k++) { const a = (k / 90) * Math.PI * 2 + r() * 0.04; const l = 0.4 + r() * r() * 2.6; it.push({ p: polar(a, PLAT_R + 0.05, -0.15), r: [Math.PI, 0, 0], s: [0.09 + r() * 0.07, l, 0.09 + r() * 0.07] }); }
      plat.add(instanced(bag, G.coneUp, ice, it));
    },
    rail(ctx) {
      const { bag, plat } = ctx;
      const m = stdMat(bag, { color: '#7a8496', roughness: 0.35, metalness: 0.85 });
      const it = [];
      for (let k = 0; k < 44; k++) { const a = (k / 44) * Math.PI * 2; if (Math.sin(a) > 0.4 || Math.abs(a - Math.PI * 1.5) < 0.25) continue; it.push({ p: polar(a, PLAT_R - 0.15, 0), s: [0.06, 0.95, 0.06] }); }
      plat.add(instanced(bag, G.cylUp, m, it, { shadow: true }));
      const railG = bag.add(new THREE.TorusGeometry(PLAT_R - 0.15, 0.05, 6, 96, Math.PI * 1.25));
      for (const y of [0.55, 0.95]) { const rl = new THREE.Mesh(railG, m); rl.rotation.x = Math.PI / 2; rl.rotation.z = Math.PI * 0.875; rl.position.y = y; plat.add(rl); }
      const lamp = glowMat(bag, '#ffe94a', 1.6);
      const ls = [];
      for (let k = 0; k < 10; k++) { const a = Math.PI + 0.15 + (k / 9) * (Math.PI - 0.3); if (Math.abs(a - Math.PI * 1.5) < 0.25) continue; ls.push({ p: polar(a, PLAT_R - 0.15, 1.0), s: 0.08 }); }
      plat.add(instanced(bag, G.sphereLo, lamp, ls));
    },
    neon(ctx) {
      const { bag, plat } = ctx;
      const strip = glowMat(bag, '#41f0ff', 1.4);
      const it = [];
      for (let k = 0; k < 36; k++) { const a = (k / 36) * Math.PI * 2; it.push({ p: polar(a, PLAT_R + 0.03, -0.75), r: [0, -a, 0], s: [0.04, 0.9, 0.25] }); }
      plat.add(instanced(bag, G.box, strip, it));
    },
    lotus(ctx) {
      const { bag, plat } = ctx;
      const gold = stdMat(bag, { color: '#ffcf5a', roughness: 0.35, metalness: 0.55, emissive: '#7a4a00', emissiveIntensity: 0.35 });
      const pink = stdMat(bag, { color: '#ff9ab0', roughness: 0.6, emissive: '#ff5a7a', emissiveIntensity: 0.15 });
      const a1 = [], a2 = [];
      for (let k = 0; k < 48; k++) { const a = (k / 48) * Math.PI * 2; (k % 2 ? a1 : a2).push({ p: polar(a, PLAT_R + 0.25, -0.35), r: [0, -a, 0.9], s: [0.55, 0.12, 0.3] }); }
      plat.add(instanced(bag, G.sphereLo, gold, a1)); plat.add(instanced(bag, G.sphereLo, pink, a2));
    },
    lights(ctx) {
      const { bag, plat, anim } = ctx;
      const a = glowMat(bag, '#4ab0ff', 1.8), b = glowMat(bag, '#ff5a3a', 1.6);
      const l1 = [], l2 = [];
      for (let k = 0; k < 48; k++) { const an = (k / 48) * Math.PI * 2; (k % 6 === 0 ? l2 : l1).push({ p: polar(an, PLAT_R + 0.06, -0.3), s: 0.1 }); }
      plat.add(instanced(bag, G.sphereLo, a, l1)); plat.add(instanced(bag, G.sphereLo, b, l2));
      anim.push((t) => { const k = Math.sin(t * 3) > 0.3 ? 1.6 : 0.25; b.color.setRGB(k, k * 0.35, k * 0.22); });
    },
    void(ctx) {
      const { bag, plat, anim } = ctx;
      const m = glowMat(bag, '#b04dff', 1.5);
      const r1 = new THREE.Mesh(bag.add(new THREE.TorusGeometry(PLAT_R + 0.5, 0.035, 6, 120)), m); r1.rotation.x = Math.PI / 2; r1.position.y = -0.2; plat.add(r1);
      anim.push((t) => { r1.position.y = -0.2 + Math.sin(t * 1.2) * 0.15; r1.rotation.z = t * 0.1; });
    },
  };

  // ------------------------------------------------------------------ pedestals: material + decoration per style
  const PEDS = {
    classic: {
      mat: (ctx) => stdMat(ctx.bag, { color: new THREE.Color(ctx.th.stone).multiplyScalar(1.05), roughness: 0.7, metalness: 0.08 }),
      deco(ctx, pd) { const band = new THREE.Mesh(G.torus, ctx.trimMat); band.rotation.x = Math.PI / 2; band.scale.set(0.69, 0.69, 1.4); band.position.y = 0.49; pd.add(band); const b2 = new THREE.Mesh(G.torus, ctx.trimMat); b2.rotation.x = Math.PI / 2; b2.scale.set(1.0, 1.0, 1.4); b2.position.y = 0.86; pd.add(b2); },
    },
    marble: {
      mat: (ctx) => stdMat(ctx.bag, { color: '#f2eee4', roughness: 0.45, metalness: 0.02 }),
      deco(ctx, pd, sd) {
        const band = new THREE.Mesh(G.torus, ctx.trimMat); band.rotation.x = Math.PI / 2; band.scale.set(0.69, 0.69, 1.4); band.position.y = 0.49; pd.add(band);
        const moss = stdMat(ctx.bag, { color: '#5fb84a', roughness: 0.9, flatShading: true });
        const m = new THREE.Mesh(G.torusFat, moss); m.rotation.x = Math.PI / 2; m.scale.set(1.12, 1.12, 0.9); m.position.y = 0.05; pd.add(m);
        const fl = [], fc = ['#ff7ac0', '#ffe14a', '#ffffff', '#b48aff'];
        for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2 + sd; fl.push({ p: [Math.cos(a) * 1.2, 0.2, Math.sin(a) * 1.2], s: 0.08, c: fc[i % 4] }); }
        pd.add(instanced(ctx.bag, G.sphereLo, stdMat(ctx.bag, { color: '#ffffff', emissive: '#ffffff', emissiveIntensity: 0.1 }), fl));
      },
    },
    basalt: {
      mat: (ctx) => stdMat(ctx.bag, { color: '#3a2e2a', roughness: 0.85, flatShading: true }),
      gemY: 0.5, gemR: 0.86,
      deco(ctx, pd) {
        const hot = glowMat(ctx.bag, '#ff5a10', 1.8);
        for (const y of [0.19, 0.81]) { const b = new THREE.Mesh(G.torus, hot); b.rotation.x = Math.PI / 2; b.scale.set(y < 0.5 ? 0.9 : 0.95, y < 0.5 ? 0.9 : 0.95, 1.2); b.position.y = y; pd.add(b); }
        const cr = [];
        for (let i = 0; i < 6; i++) { const a = (i / 6) * Math.PI * 2 + Math.PI / 6; cr.push({ p: [Math.cos(a) * 0.82, 0.5, Math.sin(a) * 0.82], r: [0, -a, 0.2], s: [0.03, 0.5, 0.03] }); }
        pd.add(instanced(ctx.bag, G.box, hot, cr));
      },
    },
    ice: {
      mat: (ctx) => stdMat(ctx.bag, { color: '#bfe6ff', roughness: 0.08, metalness: 0.1, emissive: '#3aa8ff', emissiveIntensity: 0.2, flatShading: true }),
      gemR: 0.8,
      deco(ctx, pd) {
        const snow = stdMat(ctx.bag, { color: '#ffffff', roughness: 0.9 });
        const cap = new THREE.Mesh(G.torusFat, snow); cap.rotation.x = Math.PI / 2; cap.scale.set(1.0, 1.0, 0.7); cap.position.y = 0.97; pd.add(cap);
        const base = new THREE.Mesh(G.sphereLo, snow); base.scale.set(1.35, 0.18, 1.35); pd.add(base);
        const ice = stdMat(ctx.bag, { color: '#dff6ff', emissive: '#4fc3ff', emissiveIntensity: 0.3, roughness: 0.05, transparent: true, opacity: 0.85, flatShading: true });
        const it = [];
        for (let i = 0; i < 14; i++) { const a = (i / 14) * Math.PI * 2; it.push({ p: [Math.cos(a) * 0.98, 0.86, Math.sin(a) * 0.98], r: [Math.PI, 0, 0], s: [0.06, 0.15 + (i % 3) * 0.1, 0.06] }); }
        pd.add(instanced(ctx.bag, G.coneUp, ice, it));
      },
    },
    crystal: {
      mat: (ctx) => stdMat(ctx.bag, { color: '#9a84d8', roughness: 0.2, metalness: 0.25, emissive: '#5a2ab0', emissiveIntensity: 0.4, flatShading: true }),
      deco(ctx, pd, sd) {
        const m = stdMat(ctx.bag, { color: '#9ff4ff', emissive: '#3ad8ff', emissiveIntensity: 0.9, roughness: 0.1, flatShading: true });
        const it = [];
        for (let i = 0; i < 7; i++) { const a = (i / 7) * Math.PI * 2 + sd; const h = 0.35 + (i % 3) * 0.2; it.push({ p: [Math.cos(a) * 1.15, h * 0.5, Math.sin(a) * 1.15], r: [Math.sin(a) * 0.35, 0, -Math.cos(a) * 0.35], s: [0.12, h, 0.12] }); }
        pd.add(instanced(ctx.bag, G.octa, m, it));
        const band = new THREE.Mesh(G.torus, ctx.runeMat); band.rotation.x = Math.PI / 2; band.scale.set(0.98, 0.98, 1); band.position.y = 0.9; pd.add(band);
      },
    },
    tech: {
      mat: (ctx) => stdMat(ctx.bag, { color: '#6a7282', roughness: 0.35, metalness: 0.8 }),
      gemY: 0.22, gemR: 1.08,
      deco(ctx, pd, sd) {
        const cu = stdMat(ctx.bag, { color: '#d08a4a', roughness: 0.3, metalness: 0.9 });
        for (let i = 0; i < 4; i++) { const c = new THREE.Mesh(G.torusFat, cu); c.rotation.x = Math.PI / 2; c.scale.set(0.84, 0.84, 0.3); c.position.y = 0.38 + i * 0.1; pd.add(c); }
        const glow = glowMat(ctx.bag, '#9fe0ff', 1.8);
        const ring = new THREE.Mesh(G.torus, glow); ring.rotation.x = Math.PI / 2; ring.scale.set(1.07, 1.07, 1); ring.position.y = 0.85; pd.add(ring);
        ctx.anim.push((t) => { glow.color.setRGB(1.0, 1.3, 1.8).multiplyScalar(Math.random() < 0.04 ? 1.6 : 0.8 + Math.sin(t * 7 + sd) * 0.1); });
      },
    },
    neon: {
      mat: (ctx) => stdMat(ctx.bag, { color: '#1c1a2c', roughness: 0.25, metalness: 0.6 }),
      deco(ctx, pd, sd) {
        const c1 = glowMat(ctx.bag, '#41f0ff', 1.8), c2 = glowMat(ctx.bag, '#ff2fd6', 1.8);
        const a = new THREE.Mesh(G.torus, c1); a.rotation.x = Math.PI / 2; a.scale.set(1.04, 1.04, 1); a.position.y = 0.95; pd.add(a);
        const b = new THREE.Mesh(G.torus, c2); b.rotation.x = Math.PI / 2; b.scale.set(1.12, 1.12, 1); b.position.y = 0.04; pd.add(b);
        const c = new THREE.Mesh(G.torus, c2); c.rotation.x = Math.PI / 2; c.scale.set(0.68, 0.68, 1); c.position.y = 0.5; pd.add(c);
        ctx.anim.push((t) => { const f = Math.sin(t * 23 + sd * 3) > -0.95 ? 1 : 0.3; c2.color.setRGB(1.8 * f, 0.33 * f, 1.5 * f); });
      },
    },
    lotus: {
      mat: (ctx) => stdMat(ctx.bag, { color: '#e8c39a', roughness: 0.6, metalness: 0.05 }),
      gemR: 0.64,
      deco(ctx, pd, sd) {
        const gold = stdMat(ctx.bag, { color: '#ffcf5a', roughness: 0.35, metalness: 0.55, emissive: '#5a3000', emissiveIntensity: 0.35 });
        const pink = stdMat(ctx.bag, { color: '#ff9ab0', roughness: 0.5, emissive: '#ff5a7a', emissiveIntensity: 0.15 });
        const p1 = [], p2 = [];
        for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2; (i % 2 ? p1 : p2).push({ p: [Math.cos(a) * 0.95, 0.2, Math.sin(a) * 0.95], r: [0, -a, 0.75], s: [0.42, 0.1, 0.24] }); }
        pd.add(instanced(ctx.bag, G.sphereLo, pink, p1)); pd.add(instanced(ctx.bag, G.sphereLo, gold, p2));
        for (const y of [0.88, 0.62]) { const b = new THREE.Mesh(G.torus, gold); b.rotation.x = Math.PI / 2; b.scale.set(y > 0.8 ? 1.0 : 0.66, y > 0.8 ? 1.0 : 0.66, 1.6); b.position.y = y; pd.add(b); }
      },
    },
    hull: {
      mat: (ctx) => stdMat(ctx.bag, { color: '#d8dde8', roughness: 0.4, metalness: 0.6 }),
      gemY: 0.22, gemR: 1.08,
      deco(ctx, pd) {
        const glow = glowMat(ctx.bag, '#4ab0ff', 1.8);
        const ring = new THREE.Mesh(G.torus, glow); ring.rotation.x = Math.PI / 2; ring.scale.set(0.81, 0.81, 1); ring.position.y = 0.55; pd.add(ring);
        const dark = stdMat(ctx.bag, { color: '#3a3e48', roughness: 0.5, metalness: 0.7 });
        const st = [];
        for (let i = 0; i < 4; i++) { const a = (i / 4) * Math.PI * 2; st.push({ p: [Math.cos(a) * 1.15, 0.25, Math.sin(a) * 1.15], r: [0, -a, 0.5], s: [0.5, 0.1, 0.16] }); }
        pd.add(instanced(ctx.bag, G.box, dark, st));
      },
    },
    obsidian: {
      mat: (ctx) => stdMat(ctx.bag, { color: '#1a1022', roughness: 0.15, metalness: 0.7, emissive: '#3a0a5a', emissiveIntensity: 0.4, flatShading: true }),
      gemR: 0.8,
      deco(ctx, pd, sd) {
        const glow = glowMat(ctx.bag, '#ff4df2', 1.5);
        const band = new THREE.Mesh(G.torus, glow); band.rotation.x = Math.PI / 2; band.scale.set(1.0, 1.0, 1); band.position.y = 0.97; pd.add(band);
        const orb = new THREE.Group(); orb.position.y = 0.55; pd.add(orb);
        const sh = [];
        for (let i = 0; i < 3; i++) { const a = (i / 3) * Math.PI * 2; sh.push({ p: [Math.cos(a) * 1.45, Math.sin(a * 2) * 0.2, Math.sin(a) * 1.45], s: [0.1, 0.26, 0.1] }); }
        orb.add(instanced(ctx.bag, G.octa, glow, sh));
        ctx.anim.push((t) => { orb.rotation.y = t * 0.8 * (sd ? -1 : 1); orb.position.y = 0.55 + Math.sin(t * 1.4 + sd) * 0.08; });
      },
    },
  };

  // ------------------------------------------------------------------ props (on and around the platform)
  const PROPS = {
    banners(ctx) {
      const { th, bag, add, anim, trimMat } = ctx;
      const poleMat = bag.add(new THREE.MeshStandardMaterial({ color: '#3a2a20', roughness: 0.6, metalness: 0.5 }));
      const bt = bag.add(bannerTex(th.floor === 'flag' ? '#9b2335' : '#2a3a8a', th.trim));
      const bm = bag.add(new THREE.MeshStandardMaterial({ map: bt, side: THREE.DoubleSide, transparent: true, alphaTest: 0.5, roughness: 0.85 }));
      const angles = [-2.62, -2.2, -0.94, -0.52];
      angles.forEach((a, i) => {
        const g = new THREE.Group(); g.position.set(Math.cos(a) * (PLAT_R - 0.6), 0, Math.sin(a) * (PLAT_R - 0.6));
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
    torches(ctx, arena) { addBraziers(ctx, arena, ctx.th.floor === 'ice' ? '#7fe0ff' : ctx.th.floor === 'plates' ? '#9fd8ff' : '#ff9a3a', [[-6.6, 3.9], [6.6, 3.9], [-6.2, -4.6], [6.2, -4.6]], ctx.th.floor === 'ice' || ctx.th.floor === 'plates' ? 'cold' : 'flame'); },
    braziers(ctx, arena) { addBraziers(ctx, arena, '#ff5a1a', [[-6.6, 3.9], [6.6, 3.9], [-6.2, -4.6], [6.2, -4.6]], 'flame'); },
    voidfire(ctx, arena) { addBraziers(ctx, arena, '#c04dff', [[-6.6, 3.9], [6.6, 3.9], [-6.2, -4.6], [6.2, -4.6]], 'void'); },
    trees(ctx) {
      const { bag, add, anim } = ctx;
      const trunk = bag.add(new THREE.MeshStandardMaterial({ color: '#7a5236', roughness: 0.9 }));
      const leafM = bag.add(new THREE.MeshStandardMaterial({ color: '#4fbf4a', roughness: 0.8, flatShading: true }));
      const leafM2 = bag.add(new THREE.MeshStandardMaterial({ color: '#7fdc5a', roughness: 0.8, flatShading: true }));
      const pinkM = bag.add(new THREE.MeshStandardMaterial({ color: '#ffb0d8', roughness: 0.8, flatShading: true }));
      [[-2.08, -1], [-3.05, 1], [-1.06, -1], [-0.09, 1]].forEach((d, i) => {
        const a = d[0]; const g = new THREE.Group(); g.position.set(Math.cos(a) * 7.1, 0, Math.sin(a) * 7.1);
        const tr = new THREE.Mesh(G.cylUp, trunk); tr.scale.set(0.22, 2.6, 0.22); tr.castShadow = true; g.add(tr);
        const mats = [leafM, leafM2, i % 2 ? pinkM : leafM];
        for (let k = 0; k < 4; k++) { const l = new THREE.Mesh(G.ico1, mats[k % 3]); l.position.set(U.rr(-0.6, 0.6), 2.8 + k * 0.35, U.rr(-0.6, 0.6)); l.scale.setScalar(U.rr(0.8, 1.3)); l.castShadow = true; g.add(l); }
        add(g, 0.3 + i * 0.05);
        anim.push((t) => { g.rotation.z = Math.sin(t * 0.9 + i) * 0.03; });
      });
      // hedges along the back rim
      const hd = [];
      for (let k = 0; k < 14; k++) { const a = Math.PI + (k / 13) * Math.PI; if (Math.abs(a - Math.PI * 1.5) < 0.25) continue; hd.push({ p: polar(a, 7.8, 0.3), r: [0, -a, 0], s: [0.9, 0.55, 0.6] }); }
      add(instanced(bag, G.sphereLo, leafM, hd), 0.4);
    },
    flowers(ctx) {
      const { bag, add } = ctx;
      const stem = bag.add(new THREE.MeshStandardMaterial({ color: '#3a8a3a' }));
      const head = bag.add(new THREE.MeshStandardMaterial({ color: '#ffffff', emissive: '#ffffff', emissiveIntensity: 0.12, roughness: 0.6 }));
      const cols = ['#ff6ab0', '#ffe14a', '#ffffff', '#b07aff', '#ff8a3a'];
      const r = U.rng(9), st = [], hs = [];
      for (let k = 0; k < 60; k++) {
        const a = r() * Math.PI * 2, d = 6.4 + r() * 1.6; if (Math.abs(Math.sin(a)) < 0.35 && Math.cos(a) * d > -1 && d < 7) continue;
        const x = Math.cos(a) * d, z = Math.sin(a) * d;
        st.push({ p: [x, 0, z], s: [0.02, 0.35, 0.02] }); hs.push({ p: [x, 0.38, z], s: [0.12, 0.07, 0.12], c: cols[k % cols.length] });
      }
      add(instanced(bag, G.cylUp, stem, st), 0.5); add(instanced(bag, G.sphereLo, head, hs), 0.5);
    },
    crystals(ctx) {
      const { bag, add, anim } = ctx;
      const m1 = bag.add(new THREE.MeshStandardMaterial({ color: '#c8a2ff', emissive: '#8a4aff', emissiveIntensity: 0.9, roughness: 0.1, metalness: 0.3, flatShading: true, transparent: true, opacity: 0.92 }));
      const m2 = bag.add(new THREE.MeshStandardMaterial({ color: '#9ff4ff', emissive: '#3ad8ff', emissiveIntensity: 1.0, roughness: 0.1, metalness: 0.3, flatShading: true, transparent: true, opacity: 0.92 }));
      const c1 = [], c2 = [];
      [[-2.05, 1.4], [-1.85, 1.0], [-1.3, 1.1], [-1.08, 1.4], [2.55, 0.9], [0.6, 0.8], [-2.95, 0.6], [-0.2, 0.6]].forEach((d, i) => {
        const x = Math.cos(d[0]) * 7.3, z = Math.sin(d[0]) * 7.3, s = d[1];
        for (let k = 0; k < 5; k++) (k % 2 ? c1 : c2).push({ p: [x + U.rr(-0.4, 0.4) * s, 0.6 * s, z + U.rr(-0.4, 0.4) * s], r: [U.rr(-0.4, 0.4), U.rr(0, 3), U.rr(-0.4, 0.4)], s: [0.3 * s, U.rr(1.2, 2.4) * s, 0.3 * s] });
      });
      add(instanced(bag, G.octa, m1, c1, { shadow: true }), 0.35); add(instanced(bag, G.octa, m2, c2, { shadow: true }), 0.35);
      // floating crystals
      for (let k = 0; k < 8; k++) {
        const c = new THREE.Mesh(G.octa, k % 2 ? m1 : m2); const a = Math.PI + (k / 7) * Math.PI, d = U.rr(10, 13);
        c.scale.set(0.4, 1.1, 0.4); const y0 = U.rr(2, 7); c.position.set(Math.cos(a) * d, y0, Math.sin(a) * d);
        add(c, 0.6);
        anim.push((t) => { c.position.y = y0 + Math.sin(t * 0.8 + k) * 0.5; c.rotation.y = t * 0.5 + k; });
      }
    },
    lavafalls(ctx) {
      const { bag, add, anim } = ctx;
      const mat = bag.add(new THREE.ShaderMaterial({ uniforms: { uTime: ctx.timeRef }, vertexShader: UV_V, fragmentShader: LAVA_F, transparent: true, side: THREE.DoubleSide, fog: false, depthWrite: false }));
      [[-60, -70, 9, 80], [58, -80, 7, 70], [-34, -130, 12, 100]].forEach((d) => {
        const p = new THREE.Mesh(G.plane, mat); p.position.set(d[0], 14 - d[3] / 2, d[1]); p.scale.set(d[2], d[3], 1); add(p, 0.6);
        const cliff = new THREE.Mesh(G.dodeca, ctx.rockMat); cliff.position.set(d[0], 18, d[1] - 5); cliff.scale.set(d[2] * 1.1, 9, 9); add(cliff, 0.6);
      });
    },
    anvils(ctx) {
      const { bag, add } = ctx;
      const m = bag.add(new THREE.MeshStandardMaterial({ color: '#2a2a2e', roughness: 0.4, metalness: 0.9 }));
      const hot = bag.add(new THREE.MeshStandardMaterial({ color: '#ff6a1a', emissive: '#ff4a00', emissiveIntensity: 2 }));
      [[-2.05, 7.2], [-1.1, 7.3]].forEach((d) => {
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
      const it = [];
      for (let k = 0; k < 16; k++) {
        const a = Math.PI * 0.95 + (k / 15) * Math.PI * 1.1; if (Math.abs(a - Math.PI * 1.5) < 0.22) continue; const d = 7.6 + U.rr(-0.3, 0.3);
        it.push({ p: [Math.cos(a) * d, -0.1, Math.sin(a) * d], r: [U.rr(-0.25, 0.25), 0, U.rr(-0.25, 0.25)], s: [0.35, U.rr(1.2, 3.6), 0.35] });
      }
      add(instanced(bag, G.cone6Up, ice, it, { shadow: true }), 0.3);
    },
    rods(ctx) {
      const { bag, add, anim, bolts } = ctx;
      const metal = bag.add(new THREE.MeshStandardMaterial({ color: '#8a96b8', roughness: 0.3, metalness: 0.9 }));
      const orbM = bag.add(new THREE.MeshBasicMaterial({ color: new THREE.Color('#bfe8ff').multiplyScalar(1.8), toneMapped: false }));
      [-2.4, -1.75, -1.4, -0.75].forEach((a, i) => {
        const g = new THREE.Group(); g.position.set(Math.cos(a) * 7.6, 0, Math.sin(a) * 7.6);
        const h = 7 + (i % 2) * 2;
        const r = new THREE.Mesh(G.cylUp, metal); r.scale.set(0.12, h, 0.12); r.castShadow = true; g.add(r);
        for (let k = 0; k < 3; k++) { const ring = new THREE.Mesh(G.torus, metal); ring.rotation.x = Math.PI / 2; ring.scale.setScalar(0.35 - k * 0.07); ring.position.y = 4 + k * 1.2; g.add(ring); }
        const orb = new THREE.Mesh(G.sphere, orbM); orb.position.y = h + 0.2; orb.scale.setScalar(0.28); g.add(orb);
        add(g, 0.3 + i * 0.05);
        bolts.push(new THREE.Vector3(g.position.x, h + 0.2, g.position.z));
        anim.push((t) => { orb.scale.setScalar(0.26 + Math.abs(Math.sin(t * 9 + i * 3)) * 0.06 * (Math.random() < 0.1 ? 3 : 1)); });
      });
    },
    neon(ctx) {
      const { bag, add, anim } = ctx;
      const pink = bag.add(new THREE.MeshBasicMaterial({ color: new THREE.Color('#ff2fd6').multiplyScalar(1.8), toneMapped: false }));
      const cyan = bag.add(new THREE.MeshBasicMaterial({ color: new THREE.Color('#41f0ff').multiplyScalar(1.8), toneMapped: false }));
      const r1 = new THREE.Mesh(bag.add(new THREE.TorusGeometry(PLAT_R - 0.3, 0.05, 6, 120)), pink); r1.rotation.x = Math.PI / 2; r1.position.y = 0.03; add(r1, 0.2);
      const r2 = new THREE.Mesh(bag.add(new THREE.TorusGeometry(PLAT_R + 0.06, 0.07, 6, 120)), cyan); r2.rotation.x = Math.PI / 2; r2.position.y = -0.4; add(r2, 0.2);
      // floating holo rings high over the back of the arena
      const hg = bag.add(new THREE.TorusGeometry(1, 0.025, 6, 64));
      for (let k = 0; k < 3; k++) { const h = new THREE.Mesh(hg, k % 2 ? pink : cyan); h.position.set(0, 8 + k * 1.3, -7); h.scale.setScalar(2.5 + k); add(h, 0.6); anim.push((t) => { h.rotation.x = t * 0.3 + k; h.rotation.y = t * 0.4 * (k % 2 ? 1 : -1); }); }
    },
    signs(ctx) {
      const { bag, add, anim } = ctx;
      const pole = bag.add(new THREE.MeshStandardMaterial({ color: '#1a1a24', roughness: 0.5, metalness: 0.8 }));
      [['TOWER', '#ff2fd6', -2.22], ['FIGHT!', '#41f0ff', -0.92]].forEach((d, i) => {
        const tx = bag.add(signTex(d[0], d[1]));
        const m = bag.add(new THREE.MeshBasicMaterial({ map: tx, transparent: true, color: new THREE.Color(d[1]).lerp(new THREE.Color('#ffffff'), 0.3).multiplyScalar(1.6), side: THREE.DoubleSide, depthWrite: false, toneMapped: false }));
        const g = new THREE.Group(); const a = d[2]; g.position.set(Math.cos(a) * 7.6, 0, Math.sin(a) * 7.6);
        const hy = 4.7;
        const p = new THREE.Mesh(G.cylUp, pole); p.scale.set(0.1, hy - 0.4, 0.1); g.add(p);
        const s = new THREE.Mesh(G.plane, m); s.position.y = hy; s.scale.set(3.2, 1.0, 1); g.add(s);
        g.lookAt(0, g.position.y, 14); add(g, 0.4 + i * 0.05);
        anim.push((t) => { m.opacity = Math.sin(t * 17 + i * 5) > -0.92 ? 1 : 0.3; });
      });
    },
    columns(ctx) {
      const { bag, add, trimMat } = ctx;
      const m = bag.add(new THREE.MeshStandardMaterial({ color: '#e8cfa8', roughness: 0.7 }));
      const colGeo = bag.add(new THREE.CylinderGeometry(0.42, 0.5, 6, 16)); colGeo.translate(0, 3, 0);
      [-2.5, -2.0, -1.55, -1.0, -0.6].forEach((a, i) => {
        if (i === 2) return;
        const g = new THREE.Group(); g.position.set(Math.cos(a) * 7.5, 0, Math.sin(a) * 7.5);
        const c = new THREE.Mesh(colGeo, m); c.castShadow = true; g.add(c);
        const base = new THREE.Mesh(G.box, m); base.scale.set(1.2, 0.3, 1.2); base.position.y = 0.15; g.add(base);
        const cap = new THREE.Mesh(G.box, m); cap.scale.set(1.3, 0.35, 1.3); cap.position.y = 6.15; g.add(cap);
        const band = new THREE.Mesh(G.torus, trimMat); band.rotation.x = Math.PI / 2; band.scale.setScalar(0.47); band.position.y = 5.6; g.add(band);
        add(g, 0.3 + i * 0.05);
      });
      // a torii-style gate frames the bridge
      const red = bag.add(new THREE.MeshStandardMaterial({ color: '#c8301c', roughness: 0.55, emissive: '#5a0a00', emissiveIntensity: 0.3 }));
      const gate = new THREE.Group(); gate.position.set(0, 0, -8.6);
      for (const sx of [-2.1, 2.1]) { const p = new THREE.Mesh(G.cylUp, red); p.position.x = sx; p.scale.set(0.24, 6.4, 0.24); p.castShadow = true; gate.add(p); }
      const lin = new THREE.Mesh(G.box, red); lin.position.y = 6.5; lin.scale.set(6.4, 0.42, 0.5); gate.add(lin);
      const lin2 = new THREE.Mesh(G.box, ctx.trimMat); lin2.position.y = 5.6; lin2.scale.set(5, 0.22, 0.3); gate.add(lin2);
      add(gate, 0.6);
    },
    statues(ctx) {
      const { bag, add } = ctx;
      const gold = bag.add(new THREE.MeshStandardMaterial({ color: '#ffcf5a', roughness: 0.35, metalness: 0.55, emissive: '#5a3000', emissiveIntensity: 0.35 }));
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
        if (k === 3) continue;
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
      [[-20, 10, -26], [24, 12, -42]].forEach((p, i) => {
        const g = new THREE.Group(); g.position.set(p[0], p[1], p[2]);
        const b = new THREE.Mesh(G.cyl, body); b.scale.set(0.7, 1.6, 0.7); g.add(b);
        for (const sx of [-1, 1]) { const pa = new THREE.Mesh(G.box, panel); pa.position.x = sx * 2.4; pa.scale.set(3.2, 0.06, 1.2); g.add(pa); }
        add(g, 0.7);
        anim.push((t) => { g.rotation.set(t * 0.1 + i, t * 0.2, 0.3); });
      });
    },
    rocks(ctx) {
      const { add, anim, rockMat } = ctx;
      for (let k = 0; k < 12; k++) {
        const r = new THREE.Mesh(G.dodeca, rockMat); const a = U.rr(Math.PI * 1.02, Math.PI * 1.98); if (Math.abs(a - Math.PI * 1.5) < 0.2) continue; const d = U.rr(11, 20), y0 = U.rr(-4, 9);
        r.position.set(Math.cos(a) * d, y0, Math.sin(a) * d - 4); r.scale.set(U.rr(0.3, 1.1), U.rr(0.3, 0.9), U.rr(0.3, 1.0)); add(r, 0.6);
        const sp = U.rr(0.1, 0.4); anim.push((t) => { r.rotation.set(t * sp, t * sp * 0.7 + k, 0); r.position.y = y0 + Math.sin(t * 0.4 + k) * 0.4; });
      }
    },
    crown(ctx) {
      const { bag, add, anim } = ctx;
      const obs = bag.add(new THREE.MeshStandardMaterial({ color: '#120a1a', roughness: 0.15, metalness: 0.7, emissive: '#5a1a9a', emissiveIntensity: 0.35, flatShading: true }));
      const glow = bag.add(new THREE.MeshBasicMaterial({ color: new THREE.Color('#ff4df2').multiplyScalar(1.5), toneMapped: false }));
      const sp = [], gm = [];
      for (let k = 0; k < 11; k++) {
        const a = Math.PI * 0.92 + (k / 10) * Math.PI * 1.16; if (Math.abs(a - Math.PI * 1.5) < 0.2) continue; const d = 7.9; const h = 3 + Math.sin((k / 10) * Math.PI) * 4;
        sp.push({ p: [Math.cos(a) * d, -0.2, Math.sin(a) * d], r: [Math.sin(a) * 0.15, 0, -Math.cos(a) * 0.15], s: [0.55, h, 0.55] });
        gm.push({ p: [Math.cos(a) * d, h * 0.55, Math.sin(a) * d], s: [0.14, 0.3, 0.14] });
      }
      add(instanced(bag, G.cone6Up, obs, sp, { shadow: true }), 0.3);
      const gems = add(instanced(bag, G.octa, glow, gm), 0.4);
      anim.push((t) => { glow.color.setRGB(1.5, 0.45, 1.36).multiplyScalar(0.8 + Math.sin(t * 2) * 0.2); });
      return gems;
    },
    obsidian(ctx) {
      const { bag, add, anim } = ctx;
      const obs = bag.add(new THREE.MeshStandardMaterial({ color: '#1a1022', roughness: 0.1, metalness: 0.8, emissive: '#7a2aff', emissiveIntensity: 0.25, flatShading: true }));
      for (let k = 0; k < 12; k++) {
        const s = new THREE.Mesh(G.octa, obs); const r0 = U.rr(10, 13), y0 = U.rr(1, 8), a0 = Math.PI + (k / 11) * Math.PI;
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
    const c0 = new THREE.Color(color), c1 = kind === 'void' ? new THREE.Color('#2a0040') : kind === 'cold' ? new THREE.Color('#1a5aff') : new THREE.Color('#ff2a00');
    const cHot = kind === 'void' ? new THREE.Color('#ffb0ff') : kind === 'cold' ? new THREE.Color('#e8fbff') : new THREE.Color('#ffe28a');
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
        if (acc < 0.035) return; acc = 0;
        wp.set(sp[0], 1.7, sp[1]); build.root.localToWorld(wp);
        for (let k = 0; k < 2; k++) {
          const p = arena.fx.P(); p.at(wp.x + U.rr(-0.2, 0.2), wp.y, wp.z + U.rr(-0.2, 0.2)); p.vel(U.rr(-0.1, 0.1), U.rr(1.2, 2.2), 0); p.life = U.rr(0.35, 0.7);
          p.s0 = U.rr(0.45, 0.65); p.s1 = 0.05; p.col(cHot); p.col1(k ? c1 : c0); p.type = TOA.PT.flame; p.rot = 0; p.a = 0.9; arena.fx.spawn(p);
        }
        if (Math.random() < 0.3) { const p = arena.fx.P(); p.at(wp.x, wp.y + 0.5, wp.z); p.vel(U.rr(-0.3, 0.3), U.rr(1.5, 3), 0); p.life = 1.2; p.s0 = 0.06; p.col(c0); p.type = TOA.PT.ember; arena.fx.spawn(p); }
      });
    });
  }

  // ------------------------------------------------------------------ landmarks (mid and far distance; the middle of the view stays clear for the tower)
  function waterfall(ctx, x, y, z, w, h, col, ry) {
    const { bag, add } = ctx;
    if (!ctx.fallMat) ctx.fallMat = bag.add(new THREE.ShaderMaterial({ uniforms: { uTime: ctx.timeRef, uDark: ctx.darkRef, uCol: { value: new THREE.Color(col || '#bfe8ff') } }, vertexShader: UV_V, fragmentShader: FALL_F, transparent: true, depthWrite: false, side: THREE.DoubleSide, fog: false }));
    const p = new THREE.Mesh(G.plane, ctx.fallMat); p.position.set(x, y - h / 2, z); p.scale.set(w, h, 1); p.rotation.y = ry || 0; add(p, 0.85);
    // mist where it meets the clouds
    if (!ctx.mistMat) ctx.mistMat = bag.add(new THREE.SpriteMaterial({ map: ctx.arena.cloudTex, color: 0xffffff, transparent: true, opacity: 0.7, depthWrite: false, fog: false }));
    const s = new THREE.Sprite(ctx.mistMat); s.position.set(x, y - h + 2, z + 1); s.scale.set(w * 3.2, w * 1.4, 1); add(s, 0.85);
    return p;
  }
  function farIsland(ctx, mats, x, y, z, s, opts) {
    const g = new THREE.Group(); g.position.set(x, y, z);
    const u = new THREE.Mesh(ctx.islandGeo, mats.rock); u.scale.set(s, s * 1.9, s); u.position.y = -0.05 * s; g.add(u);
    const top = new THREE.Mesh(G.cyl, mats.top); top.scale.set(s * 1.02, 0.5 + s * 0.05, s * 1.02); g.add(top);
    if (opts && opts.trees) { const it = [], r = U.rng((x * 13 + z) | 0); for (let j = 0; j < opts.trees; j++) { const a = r() * 6.28, d = r() * s * 0.75; it.push({ p: [Math.cos(a) * d, s * 0.25, Math.sin(a) * d], s: s * (0.18 + r() * 0.16) }); } g.add(instanced(ctx.bag, G.ico1, mats.tree, it)); }
    return g;
  }
  const SCENERY = {
    cliffs(ctx, A) {
      const { bag, add, q } = ctx;
      const st = bag.add(strataTex('#d89a6a', '#9a5a48', 3)); st.repeat.set(2, 3);
      const m = stdMat(bag, { map: st, roughness: 1, flatShading: true });
      const mg = bag.add(mountainGeo(31, 7));
      const mesas = [];
      // two great massifs left and right with a stone arch, and a far range of buttes
      for (const [a, d, h, w] of [[-0.36, 125, 50, 24], [-0.52, 150, 66, 34], [-0.7, 120, 44, 22], [0.42, 145, 52, 24], [0.56, 165, 62, 30], [0.72, 125, 40, 24]]) { const p = far(a, d, -78); mesas.push({ p, s: [w, h + 30, w * 0.8], r: [0, a * 3, 0] }); mesas.push({ p: [p[0], -78 + h + 30 - 2, p[2]], s: [w * 0.55, 4, w * 0.45], r: [0, a, 0] }); }
      const r = U.rng(3);
      for (let k = 0; k < (q >= 1 ? 12 : 6); k++) { const a = (r() < 0.5 ? -1 : 1) * (0.32 + r() * 1.1), d = 200 + r() * 90; mesas.push({ p: far(a, d, -80), s: [14 + r() * 18, 70 + r() * 40, 14 + r() * 14], r: [0, r() * 3, 0] }); }
      add(instanced(bag, mg, m, mesas), 0.8);
      // the arch on the right massif
      const archG = bag.add(new THREE.TorusGeometry(14, 4.2, 6, 14, Math.PI));
      const arch = new THREE.Mesh(archG, m); const ap = far(0.27, 130, -8); arch.position.set(ap[0], ap[1], ap[2]); arch.rotation.y = -0.27; add(arch, 0.8);
      const pl = []; for (const s of [-1, 1]) { const off = new THREE.Vector3(s * 14, 0, 0).applyAxisAngle(new THREE.Vector3(0, 1, 0), -0.27); pl.push({ p: [ap[0] + off.x, -60, ap[2] + off.z], s: [4.5, 54, 4.5] }); }
      add(instanced(bag, G.cylUp, m, pl), 0.8);
      // a waterfall pours off the left massif into the clouds
      const wp = far(-0.36, 118);
      waterfall(ctx, wp[0] + 10, 2, wp[2] + 14, 5, 52, '#ffe0c0', 0.36);
    },
    islands(ctx, A) {
      const { bag, add, anim, q } = ctx;
      ctx.islandGeo = bag.add(mountainGeo(8, 8));
      const mats = { rock: stdMat(bag, { color: '#9a8a76', roughness: 1, flatShading: true }), top: stdMat(bag, { color: '#6fd05a', roughness: 0.9, flatShading: true }), tree: stdMat(bag, { color: '#3fae4a', roughness: 0.9, flatShading: true }) };
      mats.rock.side = THREE.DoubleSide;
      const r = U.rng(8);
      const spots = [[-0.3, 80, 0, 8], [0.34, 90, -2, 9], [-0.5, 115, -4, 12], [0.55, 125, 4, 13], [-0.2, 175, 8, 10], [0.22, 180, -8, 14], [-0.78, 120, 10, 9], [0.82, 130, -2, 10]];
      spots.slice(0, q >= 1 ? 8 : 5).forEach((d, k) => {
        const p = far(d[0], d[1], d[2]);
        const g = farIsland(ctx, mats, p[0], p[1], p[2], d[3], { trees: 3 + (k % 3) });
        add(g, 0.8);
        if (k < (q >= 1 ? 5 : 3)) waterfall(ctx, p[0] + (d[0] < 0 ? d[3] * 0.6 : -d[3] * 0.6), p[1] - 0.2, p[2] + d[3] * 0.5, d[3] * 0.32, 60 + p[1], '#cfefff', -d[0]);
        const y0 = p[1], ph = r() * 6; anim.push((t) => { g.position.y = y0 + Math.sin(t * 0.3 + ph) * 1.0; });
      });
      // the great tree island on the left
      const tp = far(-0.45, 66, -3);
      const gt = farIsland(ctx, mats, tp[0], tp[1], tp[2], 12, {});
      const trunk = new THREE.Mesh(G.cylUp, stdMat(bag, { color: '#7a5236', roughness: 0.9 })); trunk.scale.set(1.6, 18, 1.6); gt.add(trunk);
      const crown = [], rc = U.rng(21);
      for (let j = 0; j < 9; j++) crown.push({ p: [(rc() - 0.5) * 16, 18 + rc() * 8, (rc() - 0.5) * 14], s: 5 + rc() * 4, c: j % 3 ? '#4fbf4a' : '#ffb0d8' });
      gt.add(instanced(bag, G.ico1, stdMat(bag, { color: '#ffffff', roughness: 0.85, flatShading: true }), crown));
      add(gt, 0.8);
      // a rainbow
      const rbT = bag.add(U.canvasTex(256, 4, (g) => { const gr = g.createLinearGradient(0, 0, 256, 0); ['#9a4aff', '#4a7aff', '#4affb0', '#ffee4a', '#ff9a3a', '#ff3a5a'].forEach((c, i) => gr.addColorStop(0.2 + i * 0.12, c)); gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(0, 0, 256, 4); }));
      const rbG = bag.add(new THREE.RingGeometry(70, 82, 64, 1, 0, Math.PI));
      // ring UVs map u along x; we want the gradient across the radius: rebuild uvs from radius
      const pos = rbG.attributes.position, uv = rbG.attributes.uv; for (let i = 0; i < pos.count; i++) { const rr = Math.hypot(pos.getX(i), pos.getY(i)); uv.setXY(i, (rr - 70) / 12, 0.5); }
      const rb = new THREE.Mesh(rbG, bag.add(new THREE.MeshBasicMaterial({ map: rbT, transparent: true, opacity: 0.28, blending: THREE.AdditiveBlending, depthWrite: false, fog: false, side: THREE.DoubleSide })));
      const rp = far(0.32, 240, -62); rb.position.set(rp[0], rp[1], rp[2]); rb.rotation.y = -0.32; add(rb, 0.9);
    },
    spires(ctx, A) {
      const { bag, add, anim, q } = ctx;
      const m = stdMat(bag, { color: '#b48aff', emissive: '#6a2aff', emissiveIntensity: 0.6, roughness: 0.2, flatShading: true });
      const m2 = stdMat(bag, { color: '#7af4ff', emissive: '#1a8aff', emissiveIntensity: 0.7, roughness: 0.2, flatShading: true });
      // the giant crystal spire, right of the tower, with a ring of orbiting shards
      const sp = new THREE.Group(); const p = far(0.33, 135, -62); sp.position.set(p[0], p[1], p[2]);
      const big = [[0, 0, 0, 9, 80], [8, 0, 5, 6, 58], [-7, 0, -4, 6, 52], [3, 0, -9, 5, 44], [-4, 0, 8, 4, 38], [11, 0, -6, 3.5, 30]];
      const bi = big.map((b, i) => ({ p: [b[0], b[4] * 0.5, b[2]], s: [b[3], b[4] * 0.5, b[3]], r: [((i % 3) - 1) * 0.12, i, ((i % 2) - 0.5) * 0.16] }));
      sp.add(instanced(bag, G.octa, m2, bi));
      const orbit = new THREE.Group(); orbit.position.y = 64; sp.add(orbit);
      const sh = [], r = U.rng(4);
      for (let k = 0; k < 18; k++) { const a = (k / 18) * Math.PI * 2; sh.push({ p: [Math.cos(a) * 22, (r() - 0.5) * 6, Math.sin(a) * 22], s: [1.2, 3 + r() * 2, 1.2], r: [r(), r(), r()] }); }
      orbit.add(instanced(bag, G.octa, m, sh));
      add(sp, 0.8);
      anim.push((t) => { orbit.rotation.y = t * 0.12; orbit.rotation.z = Math.sin(t * 0.2) * 0.1; });
      // floating crystal shards in the far sky
      const fl = [];
      for (let k = 0; k < (q >= 1 ? 16 : 8); k++) { const a = (r() < 0.5 ? -1 : 1) * (0.35 + r() * 1.15), d = 90 + r() * 110; fl.push({ p: far(a, d, -30 + r() * 36), s: [3 + r() * 5, 14 + r() * 22, 3 + r() * 5], r: [0, r() * 3, (r() - 0.5) * 0.3] }); }
      const flm = instanced(bag, G.octa, m, fl); const flg = new THREE.Group(); flg.add(flm); add(flg, 0.8);
      anim.push((t) => { flg.position.y = Math.sin(t * 0.25) * 1.5; });
      // crystal islands
      const isl = [];
      for (const [a, d] of [[-0.4, 140], [-0.7, 165], [0.62, 150]]) { const pp = far(a, d, -12); isl.push({ p: [pp[0], pp[1] - 6, pp[2]], s: [10, 14, 10], r: [Math.PI, a, 0] }); }
      add(instanced(bag, G.cone6, stdMat(bag, { color: '#6a5aa0', roughness: 0.6, flatShading: true, emissive: '#3a1a8a', emissiveIntensity: 0.5 }), isl), 0.8);
    },
    volcanoes(ctx, A) {
      const { bag, add, anim, q } = ctx;
      // volcano cones with glowing lava rivers running down
      const lt = bag.add(U.canvasTex(256, 256, (g) => { g.fillStyle = '#000'; g.fillRect(0, 0, 256, 256); const r = U.rng(17); g.strokeStyle = '#fff'; g.shadowColor = '#fff'; g.shadowBlur = 6; for (let k = 0; k < 9; k++) { let x = r() * 256, y = 0; g.lineWidth = 2 + r() * 4; g.beginPath(); g.moveTo(x, y); while (y < 256) { y += 10; x += (r() - 0.5) * 12; g.lineTo(x, y); } g.stroke(); } }));
      const vm = stdMat(bag, { color: '#2a1612', roughness: 1, flatShading: true, emissive: '#ff5a10', emissiveMap: lt, emissiveIntensity: 1.6 });
      const vg = bag.add(mountainGeo(14, 10));
      const vol = [[-0.36, 170, 62, 72], [0.32, 190, 70, 84], [-0.62, 130, 40, 52], [0.6, 145, 44, 50]];
      const vi = vol.map((d) => { const p = far(d[0], d[1], -80); return { p, s: [d[2], d[3] + 28, d[2]], r: [0, d[0] * 5, 0] }; });
      add(instanced(bag, vg, vm, vi), 0.8);
      const glow = glowMat(bag, '#ff6a1a', 2.2, { fog: false });
      const cr = vol.map((d) => { const p = far(d[0], d[1], -80 + d[3] + 28 - 3); return { p, s: [d[2] * 0.14, 3, d[2] * 0.14] }; });
      add(instanced(bag, G.sphereLo, glow, cr), 0.8);
      // eruptions: embers fountain out of each crater; a dark smoke plume leans away
      vol.slice(0, q >= 1 ? 4 : 2).forEach((d, i) => {
        const p = far(d[0], d[1], -80 + d[3] + 28);
        life(ctx, A, { n: 70, box: [d[2] * 0.4, 50, d[2] * 0.4], center: [p[0], p[1] + 22, p[2]], vel: [0, 14, 0], sway: 3, size: 1.6, a: '#ffe08a', b: '#ff4a10', add: 1, twinkle: 0.4, speedVar: 0.6, seed: 40 + i });
        life(ctx, A, { n: 26, box: [d[2] * 0.8, 70, d[2] * 0.6], center: [p[0] + 18, p[1] + 34, p[2]], vel: [3, 6, 0], sway: 4, size: 18, a: '#1a0a08', b: '#3a1a12', alpha: 0.5, seed: 60 + i, order: 1 });
      });
      anim.push((t) => { glow.color.setRGB(2.2, 0.75 + Math.sin(t * 2.2) * 0.2, 0.2); vm.emissiveIntensity = 1.4 + Math.sin(t * 1.1) * 0.3; });
    },
    peaks(ctx, A) {
      const { bag, add, q } = ctx;
      const rock = stdMat(bag, { color: '#6f8098', roughness: 1, flatShading: true });
      const snow = stdMat(bag, { color: '#ffffff', roughness: 0.75, flatShading: true, emissive: '#bfe4ff', emissiveIntensity: 0.12 });
      const mg = bag.add(mountainGeo(6, 9)), sg = bag.add(mountainGeo(7, 9));
      const r = U.rng(6), rk = [], sn = [];
      const peak = (a, d, h, w) => { const p = far(a, d, -80); const ry = r() * 3; rk.push({ p, s: [w, h, w * 0.9], r: [0, ry, 0] }); sn.push({ p: [p[0], -80 + h * 0.5, p[2]], s: [w * 0.53, h * 0.505, w * 0.48], r: [0, ry, 0] }); };
      // the great peak on the left, a jagged range all around
      peak(-0.34, 150, 104, 46); peak(-0.56, 125, 86, 36); peak(0.36, 160, 98, 44); peak(0.6, 130, 82, 34);
      for (let k = 0; k < (q >= 1 ? 16 : 9); k++) { const a = (r() < 0.5 ? -1 : 1) * (0.3 + r() * 1.25), d = 170 + r() * 110; peak(a, d, 80 + r() * 50, 30 + r() * 26); }
      add(instanced(bag, mg, rock, rk), 0.8); add(instanced(bag, sg, snow, sn), 0.8);
      // an ice arch (frozen waterfall) between two near peaks
      const ice = stdMat(bag, { color: '#bfefff', emissive: '#4fc3ff', emissiveIntensity: 0.35, roughness: 0.1, transparent: true, opacity: 0.85 });
      const archG = bag.add(new THREE.TorusGeometry(12, 2.4, 6, 16, Math.PI));
      const arch = new THREE.Mesh(archG, ice); const ap = far(-0.45, 105, -12); arch.position.set(ap[0], ap[1], ap[2]); arch.rotation.y = 0.45; add(arch, 0.8);
      // drifting mist low over the clouds
      const mm = bag.add(new THREE.SpriteMaterial({ map: A.cloudTex, color: 0xffffff, transparent: true, opacity: 0.55, depthWrite: false }));
      for (let k = 0; k < (q >= 1 ? 8 : 4); k++) { const s = new THREE.Sprite(mm); const p = far((r() - 0.5) * 2.4, 40 + r() * 50, -14 - r() * 10); s.position.set(p[0], p[1], p[2]); s.scale.set(50, 14, 1); add(s, 0.9); const x0 = p[0], sp = 0.6 + r(); ctx.anim.push((t) => { s.position.x = x0 + Math.sin(t * 0.05 * sp + k) * 25; }); }
    },
    stormspires(ctx, A) {
      const { bag, add, anim, bolts, q } = ctx;
      const m = stdMat(bag, { color: '#232a38', roughness: 0.8, flatShading: true });
      const win = glowMat(bag, '#ffe94a', 1.3);
      // the Storm Spire: a huge dark tower right of ours, lightning rods at the top
      const sp = new THREE.Group(); const p = far(0.3, 160, 0); sp.position.set(p[0], 0, p[2]);
      const segs = [[0, -90, 16, 60], [0, -30, 12, 22], [0, -8, 9, 14], [0, 6, 6, 8], [0, 14, 3.5, 10]];
      const si = segs.map((s) => ({ p: [s[0], s[1], 0], s: [s[2], s[3], s[2]] }));
      sp.add(instanced(bag, bag.add(new THREE.CylinderGeometry(0.8, 1, 1, 8, 1)).translate(0, 0.5, 0), m, si));
      const rods = [], ws = [];
      for (let k = 0; k < 5; k++) { const a = (k / 5) * Math.PI * 2; rods.push({ p: [Math.cos(a) * 2.4, 22, Math.sin(a) * 2.4], s: [0.35, 14 + (k % 2) * 5, 0.35] }); const bv = new THREE.Vector3(p[0] + Math.cos(a) * 2.4, 36 + (k % 2) * 5, p[2] + Math.sin(a) * 2.4); bv.far = true; bolts.push(bv); }
      sp.add(instanced(bag, G.cylUp, stdMat(bag, { color: '#8a96b8', roughness: 0.3, metalness: 0.9 }), rods));
      for (let k = 0; k < 40; k++) { const a = (k / 40) * Math.PI * 2 * 3, y = -40 + k * 1.4; ws.push({ p: [Math.cos(a) * (y < -8 ? 12.2 : 9.2), y, Math.sin(a) * (y < -8 ? 12.2 : 9.2)], s: [0.8, 1.4, 0.8] }); }
      sp.add(instanced(bag, G.box, win, ws));
      // electricity arcs crawl between the rods
      const arcM = glowMat(bag, '#bfe8ff', 2.2, { transparent: true });
      const arcs = []; for (let k = 0; k < 3; k++) { const a = new THREE.Mesh(G.box, arcM); a.scale.set(4.5, 0.12, 0.12); a.position.y = 32 + k * 3; sp.add(a); arcs.push(a); }
      anim.push((t) => { for (let k = 0; k < arcs.length; k++) { const a = arcs[k]; a.visible = Math.random() < 0.35; a.rotation.y = Math.random() * 6; a.rotation.z = (Math.random() - 0.5) * 0.6; } });
      add(sp, 0.8);
      // the swirling storm cloud crown over it
      const cm = bag.add(new THREE.SpriteMaterial({ map: A.cloudTex, color: '#3a4458', transparent: true, opacity: 0.85, depthWrite: false }));
      const swirl = new THREE.Group(); swirl.position.set(p[0], 44, p[2]);
      for (let k = 0; k < (q >= 1 ? 10 : 5); k++) { const s = new THREE.Sprite(cm); const a = (k / 10) * Math.PI * 2; s.position.set(Math.cos(a) * 30, (k % 3) * 3, Math.sin(a) * 30); s.scale.set(48, 18, 1); swirl.add(s); }
      add(swirl, 0.8); anim.push((t) => { swirl.rotation.y = t * 0.08; });
      // other, smaller spires
      const r = U.rng(12), sm = [];
      for (let k = 0; k < (q >= 1 ? 10 : 5); k++) { const a = (r() < 0.5 ? -1 : 1) * (0.3 + r() * 1.1), d = 100 + r() * 100; if (Math.abs(a - 0.3) < 0.12) continue; const h = 60 + r() * 50; sm.push({ p: far(a, d, -70), s: [4 + r() * 4, h, 4 + r() * 4] }); }
      add(instanced(bag, G.cone6Up, m, sm), 0.8);
    },
    city(ctx, A) {
      const { bag, add, anim, q } = ctx;
      const winT = bag.add(U.canvasTex(128, 256, (g) => {
        g.fillStyle = '#07060f'; g.fillRect(0, 0, 128, 256); const r = U.rng(31);
        for (let y = 4; y < 256; y += 12) for (let x = 4; x < 128; x += 10) { if (r() < 0.45) { g.fillStyle = r() < 0.5 ? '#ff3cd8' : r() < 0.5 ? '#41f0ff' : '#ffe07a'; g.fillRect(x, y, 6, 7); } }
      }));
      winT.wrapS = winT.wrapT = THREE.RepeatWrapping; winT.repeat.set(1, 2);
      const bm = stdMat(bag, { color: '#0d0b18', emissive: '#ffffff', emissiveMap: winT, emissiveIntensity: 1.2, roughness: 0.6 });
      const r = U.rng(21), bl = [], tops = [], ant = [];
      const N = q >= 1 ? 46 : 26;
      for (let k = 0; k < N; k++) {
        const a = (r() < 0.5 ? -1 : 1) * (0.25 + r() * 1.3), d = 60 + r() * 150, h = 40 + r() * 100, w = 6 + r() * 10;
        const p = far(a, d, -70 + h / 2); bl.push({ p, s: [w, h, w], r: [0, r(), 0] });
        tops.push({ p: [p[0], -70 + h + 0.2, p[2]], s: [w * 0.7, 0.4, w * 0.7], r: [0, r(), 0] });
        if (r() < 0.5) ant.push({ p: [p[0], -70 + h + 4, p[2]], s: 0.5 });
      }
      add(instanced(bag, G.box, bm, bl), 0.8);
      const neonTop = glowMat(bag, '#ff2fd6', 1.4); add(instanced(bag, G.box, neonTop, tops), 0.85);
      const red = glowMat(bag, '#ff3a3a', 2); add(instanced(bag, G.sphereLo, red, ant), 0.85);
      anim.push((t) => { const k = Math.sin(t * 2.5) > 0 ? 2 : 0.3; red.color.setRGB(k, k * 0.15, k * 0.15); });
      // flying traffic in lanes, both ways
      life(ctx, A, { n: 90, box: [320, 6, 40], center: [0, 4, -95], vel: [40, 0, 0], size: 3.2, a: '#ff3cd8', b: '#ffe07a', sprite: 'hstreak', add: 1, speedVar: 0.3, seed: 31 });
      const back = life(ctx, A, { n: 70, box: [320, 6, 30], center: [0, -6, -120], vel: [40, 0, 0], size: 3.2, a: '#41f0ff', b: '#ffffff', sprite: 'hstreak', add: 1, speedVar: 0.3, seed: 32 });
      back.rotation.y = Math.PI; back.position.z = -240;
      // searchlights sweeping the sky
      const bt = bag.add(beamTex());
      for (let k = 0; k < (q >= 1 ? 4 : 2); k++) {
        const m = bag.add(new THREE.MeshBasicMaterial({ map: bt, color: k % 2 ? '#41f0ff' : '#ff6ad0', transparent: true, opacity: 0.22, blending: THREE.AdditiveBlending, depthWrite: false, fog: false, side: THREE.DoubleSide }));
        const g = new THREE.Group(); const p = far([-0.7, 0.75, -1.1, 1.15][k], 150 + k * 20, -40); g.position.set(p[0], p[1], p[2]);
        const b = new THREE.Mesh(G.plane, m); b.scale.set(10, 160, 1); b.position.y = 80; b.rotation.x = Math.PI; g.add(b); add(g, 0.9);
        anim.push((t) => { g.rotation.z = Math.sin(t * 0.3 + k * 1.7) * 0.5; g.rotation.y = t * 0.2 + k; });
      }
    },
    pagodas(ctx, A) {
      const { bag, add, q } = ctx;
      const stone = stdMat(bag, { color: '#d9a878', roughness: 0.85 });
      const gold = stdMat(bag, { color: '#ffcf5a', roughness: 0.35, metalness: 0.55, emissive: '#5a3000', emissiveIntensity: 0.4 });
      const red = stdMat(bag, { color: '#a8301c', roughness: 0.7, flatShading: true });
      const roof = stdMat(bag, { color: '#3a1a2a', roughness: 0.9, flatShading: true });
      // two giant seated guardians facing the arena
      for (const s of [-1, 1]) {
        const g = new THREE.Group(); const p = far(s * 0.5, 150, -44); g.position.set(p[0], p[1], p[2]); g.rotation.y = -s * 0.5;
        const parts = [
          [G.box, stone, [0, 6, 0], [30, 12, 22]], [G.sphere, gold, [0, 22, 0], [11, 14, 8]], [G.sphere, gold, [0, 13, 4], [12, 5, 9]],
          [G.sphere, gold, [0, 38, 0], [6, 7, 6]], [G.cone, gold, [0, 47, 0], [3.5, 6, 3.5]], [G.torusFat, gold, [0, 38, -3], [10, 10, 10]],
          [G.sphere, gold, [-9, 22, 2], [3, 9, 3]], [G.sphere, gold, [9, 22, 2], [3, 9, 3]], [G.box, stone, [0, -10, 0], [36, 22, 28]],
        ];
        for (const [geo, mat, pp, ss] of parts) { const mm = new THREE.Mesh(geo, mat); mm.position.set(pp[0], pp[1], pp[2]); mm.scale.set(ss[0], ss[1], ss[2]); g.add(mm); }
        add(g, 0.8);
      }
      // a grand stair climbs out of the clouds to a far temple gate
      const st = [], gp = far(-0.16, 215, 0);
      for (let k = 0; k < 26; k++) st.push({ p: [gp[0] - k * 0.6, -48 + k * 2.0, gp[2] + k * 3.2], s: [22, 2, 3.4] });
      add(instanced(bag, G.box, stone, st), 0.8);
      const gate = new THREE.Group(); gate.position.set(gp[0], 4, gp[2]);
      for (const sx of [-9, 9]) { const pl = new THREE.Mesh(G.cylUp, red); pl.position.x = sx; pl.scale.set(1.3, 22, 1.3); gate.add(pl); }
      const l1 = new THREE.Mesh(G.box, red); l1.position.y = 23; l1.scale.set(28, 2, 2.4); gate.add(l1);
      const l2 = new THREE.Mesh(G.box, gold); l2.position.y = 18.5; l2.scale.set(22, 1, 1.4); gate.add(l2);
      add(gate, 0.8);
      // pagodas on floating rocks
      const r = U.rng(14), pr = [], pb = [], pf = [];
      for (let k = 0; k < (q >= 1 ? 7 : 4); k++) {
        const a = (r() < 0.5 ? -1 : 1) * (0.35 + r() * 1.0), d = 120 + r() * 90, s = 4 + r() * 4; if (Math.abs(Math.abs(a) - 0.5) < 0.12) continue;
        const p = far(a, d, -38 + r() * 10);
        pr.push({ p: [p[0], p[1] - s * 2, p[2]], s: [s * 2, s * 4, s * 2], r: [Math.PI, 0, 0] });
        for (let j = 0; j < 4; j++) { pb.push({ p: [p[0], p[1] + j * s * 1.1 + s * 0.5, p[2]], s: [s * (1.6 - j * 0.3), s * 0.8, s * (1.6 - j * 0.3)] }); pf.push({ p: [p[0], p[1] + j * s * 1.1 + s, p[2]], s: [s * (2.2 - j * 0.35), s * 0.5, s * (2.2 - j * 0.35)] }); }
      }
      add(instanced(bag, G.cone6, stdMat(bag, { color: '#6a3a3a', roughness: 1, flatShading: true }), pr), 0.8);
      add(instanced(bag, G.box, red, pb), 0.8); add(instanced(bag, G.cone6, roof, pf), 0.8);
    },
    earth(ctx, A) {
      const { bag, add, anim, q } = ctx;
      const tex = bag.add(earthTex(q >= 2 ? 1024 : 512));
      const em = stdMat(bag, { map: tex, roughness: 0.8, fog: false });
      const earth = new THREE.Mesh(bag.add(new THREE.SphereGeometry(420, q >= 1 ? 64 : 40, q >= 1 ? 32 : 20)), em);
      earth.position.set(0, -448, -300); add(earth, 0);
      const atm = new THREE.Mesh(earth.geometry, bag.add(new THREE.ShaderMaterial({ uniforms: { uColor: { value: new THREE.Color('#4aa0ff') } }, vertexShader: FRES_V, fragmentShader: ATMO_F, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.FrontSide, fog: false })));
      atm.position.copy(earth.position); atm.scale.setScalar(1.035); add(atm, 0);
      anim.push((t) => { earth.rotation.y = t * 0.004; });
      // the moon, with craters
      const moon = new THREE.Mesh(G.sphere, stdMat(bag, { map: bag.add(moonTex()), roughness: 1, fog: false }));
      const mp = far(-0.3, 340, 36); moon.position.set(mp[0], mp[1], mp[2]); moon.scale.setScalar(30); add(moon, 0.8);
      // a space station ring turning off to the right
      const stn = new THREE.Group(); const sp = far(0.36, 130, 6); stn.position.set(sp[0], sp[1], sp[2]); stn.rotation.set(0.5, -0.6, 0.25);
      const hull = stdMat(bag, { color: '#d8dde8', roughness: 0.35, metalness: 0.7 });
      const ringG = bag.add(new THREE.TorusGeometry(16, 1.6, 8, 48));
      const ring = new THREE.Mesh(ringG, hull); stn.add(ring);
      const hub = new THREE.Mesh(G.cyl, hull); hub.scale.set(3, 8, 3); hub.rotation.x = Math.PI / 2; stn.add(hub);
      const spk = []; for (let k = 0; k < 4; k++) { const a = (k / 4) * Math.PI * 2; spk.push({ p: [Math.cos(a) * 8, Math.sin(a) * 8, 0], r: [0, 0, a], s: [16, 0.6, 0.6] }); }
      stn.add(instanced(bag, G.box, hull, spk));
      const lights = glowMat(bag, '#9fd8ff', 2), li = [];
      for (let k = 0; k < 24; k++) { const a = (k / 24) * Math.PI * 2; li.push({ p: [Math.cos(a) * 16, Math.sin(a) * 16, 1.6], s: 0.35 }); }
      stn.add(instanced(bag, G.sphereLo, lights, li));
      const panel = stdMat(bag, { color: '#1a3a9a', emissive: '#1a3aff', emissiveIntensity: 0.35, roughness: 0.2, metalness: 0.6 });
      stn.add(instanced(bag, G.box, panel, [{ p: [0, 0, 10], s: [22, 0.3, 5] }, { p: [0, 0, -10], s: [22, 0.3, 5] }]));
      add(stn, 0.8);
      anim.push((t) => { ring.rotation.z = t * 0.15; });
      // shooting stars
      const ssT = bag.add(spriteTex('hstreak'));
      const ssM = bag.add(new THREE.MeshBasicMaterial({ map: ssT, color: '#ffffff', transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, fog: false }));
      const stars = [];
      for (let k = 0; k < (q >= 1 ? 3 : 1); k++) { const s = new THREE.Mesh(G.plane, ssM.clone()); bag.add(s.material); s.scale.set(26, 1.2, 1); add(s, 1); stars.push({ s, t: -k * 2.3 - 1, dir: 0 }); }
      anim.push((t, dt) => {
        for (const st of stars) {
          st.t -= dt || 0;
          if (st.t <= 0) { st.t = 3 + Math.random() * 4; st.x = (Math.random() - 0.5) * 300; st.y = 30 + Math.random() * 40; st.z = -200 - Math.random() * 60; st.dx = (Math.random() < 0.5 ? -1 : 1) * 120; st.dy = -35; st.age = 0; }
          st.age = (st.age || 0) + (dt || 0);
          const k = st.age / 0.9; st.s.visible = k < 1;
          st.s.position.set(st.x + st.dx * st.age, st.y + st.dy * st.age, st.z); st.s.rotation.z = Math.atan2(st.dy, st.dx);
          st.s.material.opacity = Math.sin(Math.min(1, k) * Math.PI) * 0.9;
        }
      });
    },
    eye(ctx, A) {
      const { bag, add, anim, q } = ctx;
      const tx = bag.add(eyeTex());
      const m = bag.add(new THREE.MeshBasicMaterial({ map: tx, color: new THREE.Color('#ff4df2').multiplyScalar(1.3), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, fog: false }));
      const e = new THREE.Mesh(G.plane, m); e.position.set(0, 55, -180); e.scale.set(140, 70, 1); add(e, 0.8);
      anim.push((t) => { const blink = Math.max(0, Math.sin(t * 0.7)) > 0.995 ? 0.1 : 1; e.scale.y = U.damp(e.scale.y, 70 * blink, 12, 0.016); m.opacity = 0.55 + Math.sin(t * 0.9) * 0.15; });
      // the Void Crown itself: a huge ring of obsidian spikes floating left of the tower, gems burning, shards in orbit
      const obs = stdMat(bag, { color: '#140a1c', roughness: 0.15, metalness: 0.8, emissive: '#4a1a8a', emissiveIntensity: 0.45, flatShading: true });
      const glow = glowMat(bag, '#ff4df2', 2);
      const crown = new THREE.Group(); const cp = far(-0.34, 120, -4); crown.position.set(cp[0], cp[1], cp[2]); crown.rotation.set(0.35, 0, 0.12);
      const band = new THREE.Mesh(bag.add(new THREE.TorusGeometry(20, 2.6, 6, 40)), obs); band.rotation.x = Math.PI / 2; crown.add(band);
      const spikes = [], gems = [];
      for (let k = 0; k < 14; k++) { const a = (k / 14) * Math.PI * 2, h = k % 2 ? 14 : 24; spikes.push({ p: [Math.cos(a) * 20, 0, Math.sin(a) * 20], s: [3, h, 3], r: [Math.sin(a) * -0.15, 0, Math.cos(a) * 0.15] }); gems.push({ p: [Math.cos(a) * 22.6, 1, Math.sin(a) * 22.6], s: [1.2, 2.2, 1.2] }); }
      crown.add(instanced(bag, G.cone6Up, obs, spikes)); crown.add(instanced(bag, G.octa, glow, gems));
      const orbit = new THREE.Group(); crown.add(orbit); const sh = [], r = U.rng(10);
      for (let k = 0; k < (q >= 1 ? 22 : 10); k++) { const a = (k / 22) * Math.PI * 2; const rr = 32 + r() * 10; sh.push({ p: [Math.cos(a) * rr, (r() - 0.5) * 14, Math.sin(a) * rr], s: [1.2, 2.6 + r() * 2, 1.2], r: [r() * 3, r() * 3, 0] }); }
      orbit.add(instanced(bag, G.octa, obs, sh));
      add(crown, 0.8);
      anim.push((t) => { crown.rotation.y = t * 0.1; orbit.rotation.y = -t * 0.25; crown.position.y = cp[1] + Math.sin(t * 0.4) * 2; glow.color.setRGB(2, 0.6, 1.8).multiplyScalar(0.8 + Math.sin(t * 1.5) * 0.2); });
      // a black hole with a swirling accretion disc on the right
      const bh = new THREE.Group(); const bp = far(0.36, 180, 4); bh.position.set(bp[0], bp[1], bp[2]); bh.lookAt(0, 6, 0); bh.rotateX(-0.9);
      const disc = new THREE.Mesh(bag.add(new THREE.PlaneGeometry(1, 1)), bag.add(new THREE.ShaderMaterial({ uniforms: { uTime: ctx.timeRef, uA: { value: new THREE.Color('#8a2aff') }, uB: { value: new THREE.Color('#ffb0ff') } }, vertexShader: UV_V, fragmentShader: SWIRL_F, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false })));
      disc.scale.set(110, 110, 1); bh.add(disc);
      const hole = new THREE.Mesh(G.sphere, bag.add(new THREE.MeshBasicMaterial({ color: '#000000', fog: false }))); hole.scale.setScalar(14); bh.add(hole);
      add(bh, 0.8);
      // floating ruin rings
      const rm = stdMat(bag, { color: '#1a1022', emissive: '#7a2aff', emissiveIntensity: 0.4, roughness: 0.4, metalness: 0.6 });
      const rg = bag.add(new THREE.TorusGeometry(1, 0.03, 8, 96));
      for (let k = 0; k < 3; k++) { const rr = new THREE.Mesh(rg, rm); rr.position.set(0, 20, -60); rr.scale.setScalar(26 + k * 9); add(rr, 0.8); anim.push((t) => { rr.rotation.set(Math.PI / 2 + Math.sin(t * 0.1 + k) * 0.3, t * 0.05 * (k % 2 ? 1 : -1), 0); }); }
    },
  };

  TOA.Arena = Arena;
})();
