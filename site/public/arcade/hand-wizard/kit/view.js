// 3D helpers shared by the body games.
import * as T from "../vendor/three.mjs";
import { glow, Particles } from "../world.js";
export { T, glow, Particles };
const C = new T.Color();
/** Glue coloured shapes into one mesh, so a tree or a stand costs one draw call. */
export function bake(parts) { return T.mergeGeometries(parts.map(([geo, color]) => { const g = geo.index ? geo.toNonIndexed() : geo; g.deleteAttribute("uv"); C.set(color); const n = g.attributes.position.count, a = new Float32Array(n * 3); for (let i = 0; i < n; i++) { a[i * 3] = C.r; a[i * 3 + 1] = C.g; a[i * 3 + 2] = C.b; } g.setAttribute("color", new T.BufferAttribute(a, 3)); return g; })); }
export const box = (w, h, d, x = 0, y = 0, z = 0) => new T.BoxGeometry(w, h, d).translate(x, y, z), ball = (r, x = 0, y = 0, z = 0, sy = 1) => new T.IcosahedronGeometry(r, 1).scale(1, sy, 1).translate(x, y, z), tube = (a, b, h, x = 0, y = 0, z = 0, n = 10) => new T.CylinderGeometry(a, b, h, n).translate(x, y, z), cone = (r, h, x = 0, y = 0, z = 0, n = 8) => new T.ConeGeometry(r, h, n).translate(x, y, z);
export const mat = (color, o = {}) => new T.MeshStandardMaterial({ color, roughness: 0.55, ...o });
export class View {
  constructor(canvas, fov = 55) {
    this.r = new T.WebGLRenderer({ canvas, antialias: true, powerPreference: "high-performance" }); this.s = new T.Scene(); this.cam = new T.PerspectiveCamera(fov, 1, 0.1, 900); this.quality = 1; this.shake = 0; this.t = 0; this.calm = matchMedia("(prefers-reduced-motion: reduce)").matches; this.fov = () => fov; this.hemi = new T.HemisphereLight(0xffffff, 0x8a8070, 1.7); this.sun = new T.DirectionalLight(0xffffff, 2.4); this.sun.position.set(-40, 90, 60); this.s.add(this.hemi, this.sun); this.solid = new T.MeshLambertMaterial({ vertexColors: true, flatShading: true });
    this.sky = new T.Mesh(new T.SphereGeometry(800, 20, 14), new T.ShaderMaterial({ side: T.BackSide, depthWrite: false, fog: false, uniforms: { top: { value: new T.Color() }, low: { value: new T.Color() } }, vertexShader: "varying float h; void main(){ h=normalize(position).y; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }", fragmentShader: "varying float h; uniform vec3 top,low; void main(){ gl_FragColor=vec4(mix(low,top,smoothstep(-.02,.55,h)),1.); \n#include <colorspace_fragment>\n }" })); this.s.add(this.sky);
  }
  resize() { const w = innerWidth, h = innerHeight; this.r.setPixelRatio(Math.min(devicePixelRatio || 1, 1.75) * this.quality); this.r.setSize(w, h, false); this.cam.aspect = w / h; this.cam.fov = this.fov(w / h); this.cam.updateProjectionMatrix(); this.after?.(); }
  render(dt) { this.t += dt; this.shake = Math.max(0, this.shake - dt * 2.2); const k = this.shake * this.shake * (this.calm ? 0.04 : 0.35), j = (a, b) => (Math.sin(this.t * a) + Math.sin(this.t * b)) * 0.5 * k; this.cam.position.x += j(47, 71); this.cam.position.y += j(53, 83); this.sky.position.copy(this.cam.position); this.r.render(this.s, this.cam); this.cam.position.x -= j(47, 71); this.cam.position.y -= j(53, 83); }
  /** Where a point in the world is on the screen, 0 to 1. */
  spot(x, y, z) { const v = (this.v ??= new T.Vector3()).set(x, y, z).project(this.cam); return [(v.x + 1) / 2, (1 - v.y) / 2]; }
}
