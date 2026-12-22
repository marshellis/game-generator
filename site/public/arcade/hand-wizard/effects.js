// The big moving effects: shockwaves, starbursts, flying rocks, smoke, ice crystals, scorch marks and living flames.
// Nothing in here changes the game's rules: it only draws. World.frame() moves everything.
import * as T from "./vendor/three.mjs";
import { glow, Particles } from "./world.js";
import { drawCircle } from "./symbols.js";
import { webTex } from "./monsters.js";
const rnd = (a, b) => a + Math.random() * (b - a), out = (k) => 1 - (1 - k) ** 3;
export const back = (k) => 1 + 2.7 * (k - 1) ** 3 + 1.7 * (k - 1) ** 2; // grows a little too far, then settles
const tex = (n, draw) => { const c = document.createElement("canvas"); c.width = c.height = n; draw(c.getContext("2d"), n); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; return t; };
const RING = new T.RingGeometry(0.8, 1, 48), DOME = new T.SphereGeometry(1, 24, 14), ORB = new T.IcosahedronGeometry(1, 3), CRYSTAL = new T.ConeGeometry(0.5, 2.6, 5).translate(0, 1.3, 0), FLAT = new T.PlaneGeometry(2, 2).rotateX(-Math.PI / 2), MAX = 90, ROCKS = 140;
const clock = { value: 0 }, flames = new Map();
/** A ball of living fire in any colour. Materials are shared, so never dispose them. */
export function flame(color) {
  if (!flames.has(color)) flames.set(color, new T.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { t: clock, c: { value: new T.Color(color) } },
    vertexShader: "uniform float t; varying float r; varying vec3 q; void main(){ q=position; float w=sin(q.x*5.+t*13.)*sin(q.y*6.-t*11.)*sin(q.z*5.+t*9.); vec3 p=q*(1.+w*.38); p.z+=max(0.,-q.z)*-1.1; vec4 m=modelViewMatrix*vec4(p,1.); r=abs(dot(normalize(normalMatrix*normal),normalize(-m.xyz))); gl_Position=projectionMatrix*m; }",
    fragmentShader: "uniform float t; uniform vec3 c; varying float r; varying vec3 q; void main(){ float n=.5+.5*sin(q.x*7.-t*15.+sin(q.y*8.+t*8.)*2.); float k=r*(.7+.45*n); vec3 o=mix(c*.75,c*1.25+.12,smoothstep(.15,.55,k)); o=mix(o,vec3(1.,.97,.85),smoothstep(.62,1.,k)); gl_FragColor=vec4(o,smoothstep(.05,.4,r)); \n#include <colorspace_fragment>\n }" }));
  return flames.get(color);
}
export function orb(color, size) { const m = new T.Mesh(ORB, flame(color)); m.scale.setScalar(size); return m; }

export class Effects {
  constructor(world) {
    this.w = world; this.list = []; this.i = 0; this.smoke = new Particles(world.scene, 260, true); this.calm = matchMedia("(prefers-reduced-motion: reduce)").matches; world.calm = this.calm;
    this.star = tex(128, (g) => { g.translate(64, 64); for (let i = 0; i < 12; i++) { g.rotate(0.5236); const L = i % 2 ? 60 : 38, k = g.createLinearGradient(0, 0, L, 0); k.addColorStop(0, "#fff"); k.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = k; g.beginPath(); g.moveTo(0, -7); g.lineTo(L, 0); g.lineTo(0, 7); g.fill(); } });
    this.burnt = tex(128, (g) => { const k = g.createRadialGradient(64, 64, 4, 64, 64, 62); k.addColorStop(0, "rgba(255,130,40,.9)"); k.addColorStop(0.25, "rgba(60,16,18,.85)"); k.addColorStop(0.7, "rgba(18,8,24,.6)"); k.addColorStop(1, "rgba(18,8,24,0)"); g.fillStyle = k; g.fillRect(0, 0, 128, 128); });
    this.circles = {}; this.rocks = new T.InstancedMesh(new T.DodecahedronGeometry(1, 0), new T.MeshStandardMaterial({ roughness: 0.7, flatShading: true, emissive: 0x333344 }), ROCKS); this.rocks.frustumCulled = false; this.bits = Array.from({ length: ROCKS }, () => ({ p: new T.Vector3(), v: new T.Vector3(), r: new T.Euler(), s: 0, life: 0 })); this.d = new T.Object3D();
    this.d.scale.setScalar(0); this.d.updateMatrix(); for (let i = 0; i < ROCKS; i++) { this.rocks.setMatrixAt(i, this.d.matrix); this.rocks.setColorAt(i, new T.Color(1, 1, 1)); } world.scene.add(this.rocks); world.fx = this;
  }
  add(o, life, tick, wait = 0) { if (this.list.length >= MAX) this.drop(this.list.shift()); o.visible = !wait; this.w.scene.add(o); this.list.push({ o, life, max: life, tick, wait }); tick(0, o); return o; }
  drop(f) { this.w.scene.remove(f.o); f.o.traverse((c) => c.material?.dispose()); }
  basic(color, opacity, o = {}) { return new T.MeshBasicMaterial({ color, opacity, transparent: true, depthWrite: false, blending: T.AdditiveBlending, side: T.DoubleSide, fog: false, ...o }); }
  /** A ring that races outwards: flat on the ground, or standing up and facing you. */
  wave(p, color, size, life = 0.5, flat = true, wait = 0) { const m = new T.Mesh(RING, this.basic(color, 0.8)); m.position.copy(p); if (flat) { m.rotation.x = -Math.PI / 2; m.position.y = Math.max(0.12, p.y); } else m.lookAt(this.w.cam.position); this.add(m, life, (k) => { m.scale.setScalar(0.1 + size * out(k)); m.material.opacity = 0.8 * (1 - k) ** 1.5; }, wait); }
  dome(p, color, size, life = 0.6) { const m = new T.Mesh(DOME, this.basic(color, 0.4)); m.position.copy(p); this.add(m, life, (k) => { m.scale.setScalar(0.2 + size * out(k)); m.material.opacity = 0.4 * (1 - k) ** 2; }); }
  pop(p, color, size, life = 0.28) { const a = rnd(0, 6), s = new T.Sprite(new T.SpriteMaterial({ map: this.star, color, blending: T.AdditiveBlending, transparent: true, depthWrite: false, fog: false, rotation: a })), g = glow(color, 1, 0.8), o = new T.Group(); o.position.copy(p); o.add(s, g); this.add(o, life, (k) => { s.scale.setScalar(size * (0.35 + 0.65 * out(k))); s.material.opacity = (1 - k) ** 1.3; g.scale.setScalar(size * 0.8 * (1 - k * 0.6)); g.material.opacity = 0.8 * (1 - k); }); }
  hit(p, color, size = 2) { this.pop(p, color, size * 1.5); this.wave(p, color, size, 0.32, false); }
  /** Solid bits that tumble, bounce and shrink away. */
  chunks(p, colors, n, speed, size = 0.3, up = 1) { const c = new T.Color(); for (let k = 0; k < n; k++) { this.i = (this.i + 1) % ROCKS; const b = this.bits[this.i], a = rnd(0, 6.283), s = speed * rnd(0.3, 1); b.p.copy(p); b.v.set(Math.cos(a) * s, speed * rnd(0.35, 1) * up, Math.sin(a) * s); b.r.set(rnd(0, 6), rnd(0, 6), 0); b.w = rnd(-11, 11); b.s = size * rnd(0.5, 1.4); b.life = rnd(0.7, 1.5); this.rocks.setColorAt(this.i, c.set(colors[k % colors.length])); } this.rocks.instanceColor.needsUpdate = true; }
  puff(p, n = 6, size = 1.6, color = 0x5a5578, spread = 1, life = 0.9) { for (let i = 0; i < n; i++) this.smoke.add(p.x + rnd(-spread, spread), p.y + rnd(0, spread * 0.5), p.z + rnd(-spread, spread), rnd(-1, 1) * spread, rnd(0.4, 1.8), rnd(-1, 1) * spread, color, size * rnd(0.7, 1.3), life * rnd(0.7, 1.2)); }
  crystals(p, n = 15, size = 1) { const o = new T.Group(), mat = new T.MeshStandardMaterial({ color: 0xbdf0ff, emissive: 0x3aa8ff, emissiveIntensity: 0.55, transparent: true, opacity: 0.86, flatShading: true, roughness: 0.25 }); o.position.set(p.x, 0, p.z); for (let i = 0; i < n; i++) { const m = new T.Mesh(CRYSTAL, mat), a = i * 2.4, r = Math.sqrt(i / n) * 5.6 * size; m.position.set(Math.cos(a) * r, 0, Math.sin(a) * r); m.rotation.set(Math.sin(a) * r * 0.09, rnd(0, 6), -Math.cos(a) * r * 0.09); m.userData = { at: r * 0.018, s: rnd(0.6, 1.25) * size * (1.2 - r * 0.09) }; o.add(m); }
    this.add(o, 1.5, (k) => { const t = k * 1.5; for (const m of o.children) m.scale.setScalar(Math.max(0.001, m.userData.s * back(Math.min(1, Math.max(0, (t - m.userData.at) * 6))) * Math.min(1, (1 - k) * 7))); mat.opacity = 0.86 * Math.min(1, (1 - k) * 4); }); }
  mark(p, map, size, life, spin = 0, blending = T.AdditiveBlending, alpha = 1) { const m = new T.Mesh(FLAT, this.basic(0xffffff, alpha, { map, blending })); m.position.set(p.x, 0.1 + (blending === T.AdditiveBlending ? 0.03 : 0), p.z); this.add(m, life, (k) => { m.scale.setScalar(size * back(Math.min(1, k * life * 4))); m.rotation.y = k * life * spin; m.material.opacity = alpha * Math.min(1, (1 - k) * 3); }); }
  scorch(p, size) { this.mark(p, this.burnt, size, 5, 0, T.NormalBlending, 0.9); }
  circle(p, id, size, life) { this.circles[id] ??= tex(512, (g) => drawCircle(g, id, 256, 256, 236, 700, 1)); this.mark(p, this.circles[id], size, life, 2.2); }
  web(p, size) { const s = new T.Sprite(new T.SpriteMaterial({ map: webTex(), transparent: true, depthWrite: false, depthTest: false })); s.position.copy(p); this.add(s, 0.75, (k) => { s.scale.setScalar(size * back(Math.min(1, k * 4))); s.material.rotation = k * 0.3; s.material.opacity = Math.min(1, (1 - k) * 2.5); }); }
  firework() { const p = new T.Vector3(rnd(-13, 13), rnd(8, 15), rnd(-28, -14)), c = [0xffe27a, 0xff5ad0, 0x5cc8ff, 0x7dff9a, 0xff8a30][Math.floor(rnd(0, 5))]; this.w.particles.burst(p, [c, c, 0xffffff], 70, 10, 1, 1.5, 5); this.pop(p, c, 8, 0.4); this.wave(p, c, 6, 0.6, false); }
  clear() { this.list.forEach((f) => this.drop(f)); this.list = []; this.bits.forEach((b) => { b.life = 0; }); }
  update(dt) {
    clock.value += dt; this.smoke.update(dt);
    this.list = this.list.filter((f) => { if (f.wait > 0) { f.wait -= dt; return true; } f.o.visible = true; f.life -= dt; if (f.life <= 0) { this.drop(f); return false; } f.tick(1 - f.life / f.max, f.o); return true; });
    let any = false; this.bits.forEach((b, i) => { if (b.life <= 0 && !b.s) return; any = true; b.life -= dt; b.v.y -= 22 * dt; b.p.addScaledVector(b.v, dt); if (b.p.y < 0.15) { b.p.y = 0.15; b.v.y *= -0.45; b.v.x *= 0.7; b.v.z *= 0.7; b.w *= 0.6; } b.r.x += b.w * dt; b.r.y += b.w * 0.7 * dt; if (b.life <= 0) b.s = 0; this.d.position.copy(b.p); this.d.rotation.copy(b.r); this.d.scale.setScalar(b.s * Math.min(1, Math.max(0, b.life * 3))); this.d.updateMatrix(); this.rocks.setMatrixAt(i, this.d.matrix); }); if (any) this.rocks.instanceMatrix.needsUpdate = true;
  }
}
