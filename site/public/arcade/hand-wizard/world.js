// The enchanted forest: sky, path, trees, portal, lights and all the sparkles.
import * as T from "./vendor/three.mjs";
import { Shine } from "./shine.js";
const rnd = (a, b) => a + Math.random() * (b - a);
let seed = 7; const sr = (a, b) => { seed = (seed * 16807) % 2147483647; return a + (seed / 2147483647) * (b - a); };

function canvasTex(w, h, draw, color = true) {
  const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d"), w, h);
  const t = new T.CanvasTexture(c); if (color) t.colorSpace = T.SRGBColorSpace; return t;
}
export const glowTex = canvasTex(128, 128, (g) => {
  const r = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  r.addColorStop(0, "rgba(255,255,255,1)"); r.addColorStop(0.18, "rgba(255,255,255,.75)"); r.addColorStop(0.45, "rgba(255,255,255,.22)"); r.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = r; g.fillRect(0, 0, 128, 128);
});
/** An evolved weapon repaints everything it makes: while dye.on, colours become its own light and main colour (greys and white stay). wide = how much bigger its effects are. soft = how much light, sparks and smoke a weapon may make (1 = all of it): less, so you can still see the monsters. */
export const dye = { on: false, hi: null, lo: null, wide: 1, soft: 1, key: "" }, dyes = new Map(), HSL = {}, DC = new T.Color(), DH = new T.Color(), DL = new T.Color();
export function dyed(color) {
  if (!dye.on) return color; const rainbow = dye.lo === "rainbow", key = rainbow ? "" : dye.key + color; if (!rainbow && dyes.has(key)) return dyes.get(key); DC.set(color).getHSL(HSL, T.SRGBColorSpace); if (HSL.s < 0.3 || HSL.l > 0.93) return color;
  if (rainbow) DL.setHSL((Math.round((performance.now() / 1400) * 18) % 18) / 18, 1, 0.55, T.SRGBColorSpace); else DL.set(dye.lo); DH.set(dye.hi); const l = HSL.l; if (l < 0.42) DL.multiplyScalar(Math.max(0.12, (l / 0.5) ** 1.6)); else DL.lerp(DH, Math.max(0, Math.min(0.85, (l - 0.56) * 2.1))); const v = DL.getHex(); if (!rainbow) { if (dyes.size > 3000) dyes.clear(); dyes.set(key, v); } return v;
}
export function glow(color, size, opacity = 1) {
  color = dyed(color); size *= dye.wide; opacity *= 0.3 + 0.7 * dye.soft;
  const s = new T.Sprite(new T.SpriteMaterial({ map: glowTex, color, blending: T.AdditiveBlending, transparent: true, depthWrite: false, opacity, fog: false }));
  s.scale.setScalar(size); return s;
}
const paint = (geo, color) => { // give a geometry one flat vertex colour so many parts can merge into one draw call
  const c = new T.Color(color), n = geo.attributes.position.count, a = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { a[i * 3] = c.r; a[i * 3 + 1] = c.g; a[i * 3 + 2] = c.b; }
  geo.setAttribute("color", new T.BufferAttribute(a, 3)); return geo.index ? geo.toNonIndexed() : geo;
};
const merge = (list) => T.mergeGeometries(list.map((g) => { g.deleteAttribute("uv"); return g; }));

const SKIES = [
  { top: 0x070b2e, mid: 0x27306e, low: 0x6a5aa8, fog: 0x2b2f66, sun: 0xaebcff, amb: 0x5a66b8, portal: 0x8b5cff },
  { top: 0x1c0620, mid: 0x6a1d44, low: 0xe0703a, fog: 0x5a2440, sun: 0xffb089, amb: 0x90506e, portal: 0xff4a3a },
];

export class World {
  constructor(canvas) {
    this.r = new T.WebGLRenderer({ canvas, antialias: true, powerPreference: "high-performance" });
    this.scene = new T.Scene(); this.cam = new T.PerspectiveCamera(60, 1, 0.1, 260);
    this.home = new T.Vector3(0, 2.7, 9); this.cam.position.copy(this.home); this.look = new T.Vector3(0, 2.3, -16);
    this.shake = 0; this.kick = 0; this.zoom = 0; this.gust = 0; this.portal = 0; this.bright = 0; this.calm = false; this.time = 0; this.sky = 0; this.skyTo = 0; this.quality = 1; this.bends = [];
    this.scene.fog = new T.Fog(SKIES[0].fog, 16, 74);
    this.hemi = new T.HemisphereLight(0x9fb0ff, 0x4a4a6a, 1.9); this.sun = new T.DirectionalLight(0xaebcff, 2.5); this.sun.position.set(-9, 18, 16);
    this.scene.add(this.hemi, this.sun);
    this.spell = [0, 1].map(() => { const l = new T.PointLight(0xff8a30, 0, 22, 1.6); this.scene.add(l); return l; });
    this.build(); this.particles = new Particles(this.scene); this.resize();
  }
  build() {
    const S = this.scene;
    this.skyMat = new T.ShaderMaterial({ side: T.BackSide, depthWrite: false, fog: false, uniforms: { top: { value: new T.Color() }, mid: { value: new T.Color() }, low: { value: new T.Color() }, t: { value: 0 } },
      vertexShader: "varying vec3 d; void main(){ d=normalize(position); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",
      fragmentShader: `varying vec3 d; uniform vec3 top,mid,low; uniform float t;
        float h(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
        float n(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); }
        void main(){ float y=max(d.y,0.); vec3 c=mix(low,mid,smoothstep(0.,.22,y)); c=mix(c,top,smoothstep(.15,.7,y));
          vec2 q=vec2(atan(d.x,-d.z)*42.,d.y*52.); vec2 id=floor(q); float s=h(id); vec2 o=fract(q)-.5-(vec2(h(id+3.),h(id+7.))-.5)*.6;
          c+=step(.93,s)*smoothstep(.13,.0,length(o))*(.55+.45*sin(t*2.+s*90.))*smoothstep(.06,.3,y);
          float cl=n(vec2(atan(d.x,-d.z)*3.+t*.012,d.y*9.))*.6+n(vec2(atan(d.x,-d.z)*7.+t*.02,d.y*20.))*.4; c+=low*.35*smoothstep(.5,.85,cl)*smoothstep(.0,.12,y)*(1.-smoothstep(.2,.5,y));
          gl_FragColor=vec4(c,1.);
        #include <colorspace_fragment>
        }` });
    S.add(new T.Mesh(new T.SphereGeometry(200, 32, 20), this.skyMat));
    const moon = glow(0xfff3d0, 46, 0.55); moon.position.set(-49, 55, -139); S.add(moon);
    const disc = new T.Mesh(new T.CircleGeometry(7.5, 40), new T.MeshBasicMaterial({ fog: false, map: canvasTex(256, 256, (g) => {
      g.fillStyle = "#fff4d8"; g.fillRect(0, 0, 256, 256); for (let i = 0; i < 26; i++) { g.fillStyle = `rgba(190,170,150,${sr(0.12, 0.35)})`; g.beginPath(); g.arc(sr(0, 256), sr(0, 256), sr(6, 30), 0, 7); g.fill(); } }) }));
    disc.position.set(-46, 52, -130); disc.lookAt(this.home); S.add(disc);

    // mountains, then the ground with a cobbled path
    for (const [z, col, hgt] of [[-125, 0x2a2f63, 34], [-98, 0x1f2550, 20]]) {
      const v = [], N = 40; for (let i = 0; i < N; i++) { const x0 = -150 + i * 7.5; v.push(x0, -2, z, x0 + 13, -2, z, x0 + 6.5, sr(0.45, 1) * hgt * (0.5 + Math.min(1, Math.abs(x0 + 6) / 80)), z); }
      const g = new T.BufferGeometry(); g.setAttribute("position", new T.Float32BufferAttribute(v, 3)); S.add(new T.Mesh(g, new T.MeshBasicMaterial({ color: col, fog: false, side: T.DoubleSide })));
    }
    const ground = new T.PlaneGeometry(170, 130, 70, 60); ground.rotateX(-Math.PI / 2);
    const p = ground.attributes.position, cols = [], c1 = new T.Color(0x2f6b45), c2 = new T.Color(0x1d4a3c), cc = new T.Color();
    for (let i = 0; i < p.count; i++) { const x = p.getX(i), e = Math.max(0, Math.abs(x) - 8); p.setY(i, Math.min(5, e * 0.09) + (e > 0 ? sr(0, 0.7) : 0)); cc.copy(c1).lerp(c2, sr(0, 1)); cols.push(cc.r, cc.g, cc.b); }
    ground.setAttribute("color", new T.Float32BufferAttribute(cols, 3)); ground.computeVertexNormals();
    const gm = new T.Mesh(ground, new T.MeshLambertMaterial({ vertexColors: true, flatShading: true })); gm.position.z = -42; S.add(gm);
    const stone = canvasTex(256, 512, (g, w, h) => {
      g.fillStyle = "#4b4766"; g.fillRect(0, 0, w, h);
      for (let y = 0; y < 16; y++) for (let x = -1; x < 7; x++) { const l = sr(52, 72); g.fillStyle = `hsl(${sr(235, 262)},${sr(10, 20)}%,${l}%)`; g.beginPath(); g.roundRect(x * 42 + (y % 2) * 21 + 3 + sr(-2, 2), y * 32 + 3, 36 + sr(-3, 1), 26 + sr(-3, 1), 9); g.fill(); g.fillStyle = "rgba(255,255,255,.12)"; g.fillRect(x * 42 + (y % 2) * 21 + 9, y * 32 + 5, 22, 3); }
      for (const s of [0, 1]) { const q = g.createLinearGradient(s ? w : 0, 0, s ? w - 40 : 40, 0); q.addColorStop(0, "rgba(34,84,60,1)"); q.addColorStop(1, "rgba(34,84,60,0)"); g.fillStyle = q; g.fillRect(s ? w - 40 : 0, 0, 40, h); }
    });
    stone.wrapT = T.RepeatWrapping; stone.repeat.set(1, 6); stone.anisotropy = 8;
    const path = new T.Mesh(new T.PlaneGeometry(13, 74), new T.MeshLambertMaterial({ map: stone })); path.rotation.x = -Math.PI / 2; path.position.set(0, 0.03, -24); S.add(path);

    // trees: one merged shape, drawn many times
    const trunk = paint(new T.CylinderGeometry(0.28, 0.5, 2.6, 6).translate(0, 1.3, 0), 0x5b3d4f);
    const cone = (r, h, y, c) => paint(new T.ConeGeometry(r, h, 7).translate(0, y, 0), c);
    const tree = merge([trunk, cone(2.5, 3.4, 3.6, 0x1f6a55), cone(2, 3, 5.4, 0x2a8062), cone(1.35, 2.6, 7.1, 0x3b9a70)]);
    const leafy = new T.MeshLambertMaterial({ vertexColors: true, flatShading: true }); this.sway = { value: 0 }; this.blow = { value: 1 }; // the trees bend in the wind, more at the top
    leafy.onBeforeCompile = (s) => { s.uniforms.uT = this.sway; s.uniforms.uB = this.blow; s.vertexShader = "uniform float uT; uniform float uB;\n" + s.vertexShader.replace("#include <begin_vertex>", "#include <begin_vertex>\n float bend = position.y * position.y * 0.0055 * uB; transformed.x += sin(uT * 1.4 + instanceMatrix[3].x * 0.35 + instanceMatrix[3].z * 0.22) * bend; transformed.z += cos(uT * 1.1 + instanceMatrix[3].z * 0.3) * bend * 0.6;"); };
    const trees = new T.InstancedMesh(tree, leafy, 150), m = new T.Matrix4(), q = new T.Quaternion(), up = new T.Vector3(0, 1, 0);
    for (let i = 0; i < 150; i++) { const side = i % 2 ? 1 : -1, d = 9.5 + sr(0, 1) ** 1.6 * 42, s = sr(0.75, 1.7); trees.setMatrixAt(i, m.compose(new T.Vector3(side * d, Math.min(4, (d - 8) * 0.09) - 0.1, sr(-76, 3)), q.setFromAxisAngle(up, sr(0, 7)), new T.Vector3(s, s * sr(0.85, 1.25), s))); trees.setColorAt(i, new T.Color().setHSL(sr(0.38, 0.6), 0.25, sr(0.75, 0.95))); }
    S.add(trees);
    // glowing mushrooms
    const mush = merge([paint(new T.CylinderGeometry(0.1, 0.15, 0.6, 6).translate(0, 0.3, 0), 0xe8dcc8), paint(new T.SphereGeometry(0.42, 9, 5, 0, 7, 0, 1.6).translate(0, 0.5, 0), 0x66f0ff)]);
    const mushes = new T.InstancedMesh(mush, new T.MeshBasicMaterial({ vertexColors: true }), 46);
    for (let i = 0; i < 46; i++) { const s = sr(0.5, 1.5), x = (i % 2 ? 1 : -1) * sr(7.3, 11), z = sr(-52, 4); mushes.setMatrixAt(i, m.compose(new T.Vector3(x, 0.02, z), q.setFromAxisAngle(up, sr(0, 7)), new T.Vector3(s, s, s))); if (i % 3 === 0) { const g = glow(0x40d8ff, 2.6 * s, 0.4); g.position.set(x, 0.6, z); S.add(g); (this.shrooms ??= []).push(g); } }
    S.add(mushes);
    // lanterns along the path
    this.lamps = []; const lampG = merge([paint(new T.CylinderGeometry(0.1, 0.16, 3, 6).translate(0, 1.5, 0), 0x3a3350), paint(new T.BoxGeometry(0.9, 0.12, 0.12).translate(0.3, 3, 0), 0x3a3350), paint(new T.ConeGeometry(0.36, 0.3, 6).translate(0.65, 2.9, 0), 0x51476e)]);
    const lampM = new T.MeshLambertMaterial({ vertexColors: true, flatShading: true });
    for (let i = 0; i < 10; i++) { const side = i % 2 ? 1 : -1, z = 1 - Math.floor(i / 2) * 10; const l = new T.Mesh(lampG, lampM); l.position.set(side * 7.1, 0, z); l.rotation.y = side > 0 ? Math.PI : 0; S.add(l); const g = glow(0xffb84d, 2.7, 0.95); g.position.set(side * 6.45, 2.55, z); S.add(g); this.lamps.push(g); }
    // the dark portal the monsters come out of, inside a stone arch
    this.portalMat = new T.ShaderMaterial({ transparent: true, depthWrite: false, fog: false, uniforms: { t: { value: 0 }, c: { value: new T.Color(SKIES[0].portal) } },
      vertexShader: "varying vec2 u; void main(){ u=uv*2.-1.; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",
      fragmentShader: `varying vec2 u; uniform float t; uniform vec3 c; void main(){ float r=length(u),a=atan(u.y,u.x); float s=.5+.5*sin(a*3.+r*13.-t*3.2); float s2=.5+.5*sin(a*5.-r*9.+t*2.1);
        vec3 k=mix(c*.18,c*1.5,s*s2)+vec3(1.)*pow(1.-min(r,1.),5.)*.9; gl_FragColor=vec4(k,smoothstep(1.,.82,r));
        #include <colorspace_fragment>
        }` });
    const por = new T.Mesh(new T.CircleGeometry(5.6, 48), this.portalMat); por.position.set(0, 5.4, -49); S.add(por);
    this.portalGlow = glow(SKIES[0].portal, 27, 0.55); this.portalGlow.position.set(0, 5.4, -48.6); S.add(this.portalGlow);
    const blocks = []; for (let i = 0; i < 17; i++) { const a = -0.35 + (i / 16) * (Math.PI + 0.7); blocks.push(paint(new T.BoxGeometry(1.9, 1.35, 2.2).rotateZ(a).translate(Math.cos(a) * 6.5, 5.4 + Math.sin(a) * 6.5, -49.3), new T.Color().setHSL(0.7, 0.16, sr(0.24, 0.36)))); }
    S.add(new T.Mesh(merge(blocks), new T.MeshLambertMaterial({ vertexColors: true, flatShading: true })));
    // our castle gate, framing the view
    const wall = []; for (const s of [-1, 1]) { wall.push(paint(new T.CylinderGeometry(1.15, 1.35, 7.5, 8).translate(s * 8.6, 3.7, 1.5), 0x6c6590), paint(new T.CylinderGeometry(1.6, 1.3, 0.8, 8).translate(s * 8.6, 7.6, 1.5), 0x7d75a5), paint(new T.ConeGeometry(1.8, 3.2, 8).translate(s * 8.6, 9.6, 1.5), 0x8a3a6e)); }
    S.add(new T.Mesh(merge(wall), lampM));
    this.mist = Array.from({ length: 9 }, (_, i) => { const m = glow(0x8f8fff, 15, 0.09); m.scale.y = 4.5; m.position.set(sr(-15, 15), 1, -4 - i * 5); S.add(m); return m; });
    // fireflies
    const f = new Float32Array(110 * 3); for (let i = 0; i < 110; i++) { f[i * 3] = rnd(-17, 17); f[i * 3 + 1] = rnd(0.4, 6); f[i * 3 + 2] = rnd(-46, 5); }
    const fg = new T.BufferGeometry(); fg.setAttribute("position", new T.BufferAttribute(f, 3)); this.flies = new T.Points(fg, new T.PointsMaterial({ map: glowTex, color: 0xd8ff8a, size: 0.42, transparent: true, depthWrite: false, blending: T.AdditiveBlending })); S.add(this.flies);
    this.paintSky(0);
  }
  paintSky(k) {
    const a = SKIES[0], b = SKIES[1], mix = (n) => new T.Color(a[n]).lerp(new T.Color(b[n]), k), u = this.skyMat.uniforms;
    u.top.value.copy(mix("top")); u.mid.value.copy(mix("mid")); u.low.value.copy(mix("low")); this.scene.fog.color.copy(mix("fog")); this.sun.color.copy(mix("sun")); this.hemi.color.copy(mix("amb")).multiplyScalar(2); this.portalMat.uniforms.c.value.copy(mix("portal")); this.portalGlow.material.color.copy(mix("portal"));
  }
  resize() {
    const w = innerWidth, h = innerHeight; this.r.setPixelRatio(Math.min(devicePixelRatio || 1, 1.75) * this.quality); this.r.setSize(w, h, false);
    this.cam.aspect = w / h; this.cam.fov = this.fov = w / h < 0.8 ? 78 : w / h < 1.2 ? 68 : 60; this.cam.updateProjectionMatrix();
  }
  /** a 3D point -> screen pixels */
  toScreen(v) { const p = v.clone().project(this.cam); return { x: (p.x + 1) / 2 * innerWidth, y: (1 - p.y) / 2 * innerHeight, front: p.z < 1 }; }
  ray(x, y) { const v = new T.Vector3(x * 2 - 1, 1 - y * 2, 0.5).unproject(this.cam); return v.sub(this.cam.position).normalize(); }
  frame(dt) {
    this.time += dt; const t = this.time;
    if (Math.abs(this.sky - this.skyTo) > 0.004) { this.sky += (this.skyTo - this.sky) * Math.min(1, dt * 0.8); this.paintSky(this.sky); }
    this.skyMat.uniforms.t.value = t; this.portal = Math.max(0, this.portal - dt * 1.6); this.portalMat.uniforms.t.value += dt * (1 + this.portal * 5); this.portalGlow.material.opacity = Math.min(1, 0.45 + Math.sin(t * 2) * 0.1 + this.portal * 0.4); this.portalGlow.scale.setScalar(27 + this.portal * 9);
    this.gust = Math.max(0, this.gust - dt * 0.7); this.sway.value += dt * (1 + this.gust * 2); this.blow.value = 1 + this.gust * 2.4; this.bright = Math.max(0, this.bright - dt * 3.5); this.hemi.intensity = 1.9 + this.bright * 1.6;
    this.shrooms.forEach((m, i) => { m.material.opacity = 0.32 + Math.sin(t * 1.6 + i * 1.3) * 0.16; }); this.mist.forEach((m, i) => { m.position.x += dt * (0.35 + i * 0.05 + this.gust * 4); if (m.position.x > 20) m.position.x = -20; m.material.opacity = 0.09 * Math.min(1, (20 - Math.abs(m.position.x)) / 7); });
    this.lamps.forEach((l, i) => l.scale.setScalar(2.6 + Math.sin(t * 9 + i * 4) * 0.13 + Math.sin(t * 23 + i) * 0.08));
    this.flies.position.set(Math.sin(t * 0.3) * 1.2, Math.sin(t * 0.7) * 0.4, Math.cos(t * 0.24) * 1.2);
    this.spell.forEach((l) => { l.intensity *= Math.max(0, 1 - dt * 7); });
    this.shake = Math.max(0, this.shake - dt * 1.7); const s = this.shake * this.shake * (this.calm ? 0.1 : 0.24), j = (a, b) => (Math.sin(t * a) + Math.sin(t * b)) * 0.6 * s; this.kick *= Math.max(0, 1 - dt * 9);
    if (this.zoom > 0.01) { this.zoom *= Math.max(0, 1 - dt * 1.6); this.cam.fov = this.fov - this.zoom * 9; this.cam.updateProjectionMatrix(); }
    this.cam.position.set(this.home.x + Math.sin(t * 0.5) * 0.12 + j(47, 71), this.home.y + Math.sin(t * 0.8) * 0.06 + j(53, 83), this.home.z + (this.calm ? 0 : this.kick * 0.35)); this.cam.lookAt(this.look); this.cam.rotateZ(j(39, 61) * 0.035);
    this.particles.update(dt); this.fx?.update(dt); this.bends = this.bends.filter((b) => (b.t += dt) < b.life); this.draw();
  }
  /** A blast at p bends the view as it spreads. */
  bend(p, size = 0.5, k = 0.05, life = 0.55) { if (this.calm) return; k *= dye.soft; const s = p.clone().project(this.cam); if (s.z > 1 || this.bends.length > 3) return; this.bends.push({ x: s.x / 2 + 0.5, y: s.y / 2 + 0.5, size, k, life, t: 0 }); }
  draw() {
    if (this.quality < 0.8) return this.r.render(this.scene, this.cam); // a slow computer: plain and quick
    this.shine ??= new Shine(this.r); if (!this.shine.ok) return this.r.render(this.scene, this.cam); this.shine.render(this.scene, this.cam, this.bends.map((b) => { const k = b.t / b.life; return { x: b.x, y: b.y, r: b.size * (1 - (1 - k) ** 2), k: b.k * (1 - k) }; }));
  }
  flash(i, pos, color, power = 60) { const l = this.spell[i % 2]; l.position.copy(pos); l.color.set(dyed(color)); l.intensity = power * dye.soft; }
}

export class Particles {
  constructor(scene, n = 1400, smoke = false) {
    this.smoke = smoke; this.floor = 0.05; // where falling bits bounce
    this.n = n; this.i = 0; this.pos = new Float32Array(n * 3); this.vel = new Float32Array(n * 3); this.col = new Float32Array(n * 3); this.inf = new Float32Array(n * 2); this.life = new Float32Array(n); this.max = new Float32Array(n).fill(1); this.size = new Float32Array(n); this.grav = new Float32Array(n);
    const g = this.g = new T.BufferGeometry(); g.setAttribute("position", new T.BufferAttribute(this.pos, 3)); g.setAttribute("color", new T.BufferAttribute(this.col, 3)); g.setAttribute("inf", new T.BufferAttribute(this.inf, 2)); g.setAttribute("fly", new T.BufferAttribute(this.vel, 3));
    this.mat = new T.ShaderMaterial({ transparent: true, depthWrite: false, blending: smoke ? T.NormalBlending : T.AdditiveBlending, uniforms: { m: { value: glowTex }, h: { value: 700 } },
      vertexShader: `attribute vec3 color; attribute vec2 inf; attribute vec3 fly; uniform float h; varying vec4 c; varying vec3 k; void main(){ c=vec4(color,inf.y); vec4 p=modelViewMatrix*vec4(position,1.); gl_Position=projectionMatrix*p; vec3 v=(modelViewMatrix*vec4(fly,0.)).xyz; vec2 s=v.xy-p.xy*v.z/min(p.z,-.4); float q=length(s);
        ${smoke ? "k=vec3(fract(color.r*7.+float(gl_VertexID)*.618),0.,0.); gl_PointSize=min(300.,inf.x*h/max(.4,-p.z));" : "float w=1.+min(2.6,q*.16)*smoothstep(1.4,.5,inf.x); k=vec3(q>.01?s/q:vec2(1.,0.),w); gl_PointSize=min(260.,inf.x*h/max(.4,-p.z)*w);"} }`,
      fragmentShader: smoke ? `uniform sampler2D m; varying vec4 c; varying vec3 k; float h1(vec2 p){ return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5); } float n1(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y); }
        void main(){ if(c.a<=0.) discard; vec2 q=gl_PointCoord-.5; float a=k.x*6.28+c.a*1.6; q=mat2(cos(a),-sin(a),sin(a),cos(a))*q; float n=n1(q*5.+k.x*40.)*.6+n1(q*11.+k.x*70.)*.4, d=smoothstep(.5,.08,length(q)+(.5-n)*.34); vec3 o=c.rgb*(.62+n*.75-gl_PointCoord.y*.35); gl_FragColor=vec4(o,d*c.a*1.25); \n#include <colorspace_fragment>\n }`
        : "uniform sampler2D m; varying vec4 c; varying vec3 k; void main(){ if(c.a<=0.) discard; vec2 q=(gl_PointCoord-.5)*vec2(1.,-1.)*k.z; vec2 e=vec2(dot(q,k.xy)/k.z,dot(q,vec2(-k.y,k.x))); if(max(abs(e.x),abs(e.y))>.5) discard; float a=texture2D(m,e+.5).a; vec3 o=mix(c.rgb,vec3(1.,.98,.92),smoothstep(.55,1.,a)*smoothstep(.25,.95,c.a)*.8); gl_FragColor=vec4(o*(1.+a*.7),a*min(1.,c.a*1.25)); \n#include <colorspace_fragment>\n }" });
    const pts = new T.Points(g, this.mat); pts.frustumCulled = false; scene.add(pts); this.tmp = new T.Color();
  }
  add(x, y, z, vx, vy, vz, color, size, life, grav = 0) {
    if (dye.soft < 1 && Math.random() > dye.soft) return;
    const i = this.i = (this.i + 1) % this.n, j = i * 3; this.pos[j] = x; this.pos[j + 1] = y; this.pos[j + 2] = z; this.vel[j] = vx; this.vel[j + 1] = vy; this.vel[j + 2] = vz;
    this.tmp.set(dyed(color)); this.col[j] = this.tmp.r; this.col[j + 1] = this.tmp.g; this.col[j + 2] = this.tmp.b; this.size[i] = size; this.life[i] = this.max[i] = life; this.grav[i] = grav;
  }
  burst(p, colors, n, speed, size = 0.6, life = 0.7, grav = 6) {
    for (let k = 0; k < n; k++) { const a = rnd(0, 6.283), u = rnd(-1, 1), s = speed * rnd(0.25, 1), q = Math.sqrt(1 - u * u); this.add(p.x, p.y, p.z, Math.cos(a) * q * s, u * s + speed * 0.25, Math.sin(a) * q * s, colors[k % colors.length], size * rnd(0.5, 1.3), life * rnd(0.5, 1.2), grav); }
  }
  ring(p, color, n, speed, size = 0.7, life = 0.7) { for (let k = 0; k < n; k++) { const a = (k / n) * 6.283; this.add(p.x, p.y, p.z, Math.cos(a) * speed, rnd(0, 1.2), Math.sin(a) * speed, color, size, life, 0); } }
  update(dt) {
    this.mat.uniforms.h.value = innerHeight * 0.9 * (window.devicePixelRatio > 1 ? 1.4 : 1);
    for (let i = 0; i < this.n; i++) { if (this.life[i] <= 0) { this.inf[i * 2 + 1] = 0; continue; } const j = i * 3; this.life[i] -= dt; const k = Math.max(0, this.life[i] / this.max[i]); this.vel[j + 1] -= this.grav[i] * dt; for (let a = 0; a < 3; a++) this.pos[j + a] += this.vel[j + a] * dt; if (this.pos[j + 1] < this.floor && this.grav[i] > 0) { this.pos[j + 1] = this.floor; this.vel[j + 1] *= -0.4; } this.inf[i * 2] = this.size[i] * (this.smoke ? 2 - 1.3 * k : 0.35 + 0.65 * k); this.inf[i * 2 + 1] = this.smoke ? Math.sin(k * 3.14) * 0.5 : k; }
    this.g.attributes.position.needsUpdate = this.g.attributes.color.needsUpdate = this.g.attributes.inf.needsUpdate = this.g.attributes.fly.needsUpdate = true;
  }
}
