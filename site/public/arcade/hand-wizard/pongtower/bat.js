// Draws a paddle from its look (looks.js): in 3D, and as a small picture for buttons.
import { T, bake, mat } from "../kit/view.js";
import { COLORS, PARTS, START, tidy, outline } from "./looks.js";
const PI = Math.PI, css = (c) => "#" + c.toString(16).padStart(6, "0");
const HALF = 0.26; // the face picture covers this far from the middle
function face(x, n, look) { // draws the rubber's colours on a square of n by n
  const a = css(COLORS[look.color].c), b = css(COLORS[look.second].c), p = look.pattern, m = n / 2; x.fillStyle = a; x.fillRect(0, 0, n, n); x.fillStyle = x.strokeStyle = b; let seed = 7; const r = () => (seed = (seed * 16807) % 2147483647) / 2147483647, dot = (cx, cy, q) => { x.beginPath(); x.arc(cx, cy, q, 0, PI * 2); x.fill(); };
  if (p === 1) { x.save(); x.translate(m, m); x.rotate(-0.6); for (let i = -5; i < 6; i++) x.fillRect(-n, i * n * 0.16, n * 2, n * 0.08); x.restore(); }
  if (p === 2) for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) if ((i + j) & 1) x.fillRect((i * n) / 8, (j * n) / 8, n / 8, n / 8);
  if (p === 3) for (let i = 0; i < 8; i++) for (let j = 0; j < 7; j++) dot((i + (j & 1) * 0.5) * n * 0.145, (j + 0.5) * n * 0.145, n * 0.042);
  if (p === 4) for (const [q, c] of [[0.4, b], [0.31, a], [0.22, b], [0.12, a]]) { x.fillStyle = c; dot(m, m, n * q); }
  if (p === 5) { x.lineWidth = n * 0.055; x.lineJoin = "miter"; for (let j = 0; j < 7; j++) { x.beginPath(); for (let i = 0; i <= 12; i++) x.lineTo((i * n) / 12, n * (0.08 + j * 0.15) + (i & 1 ? n * 0.06 : 0)); x.stroke(); } }
  if (p === 6) for (const [h, c, k] of [[0.62, b, 1], [0.42, "#ffffff55", 0.8]]) { x.fillStyle = c; x.beginPath(); x.moveTo(0, n); for (let i = 0; i < 7; i++) { const w = n / 7, l = i * w, top = n * (1 - h * (i & 1 ? 0.72 : 1) * (0.85 + r() * 0.25)); x.quadraticCurveTo(l + w * 0.1, n * 0.62, l + w * (0.4 + r() * 0.3), top); x.quadraticCurveTo(l + w * 0.75, n * (0.7 + (1 - k) * 0.3), l + w, n * 0.82); } x.lineTo(n, n); x.fill(); }
  if (p === 7) for (let i = 0; i < 9; i++) { const cx = n * (0.15 + r() * 0.7), cy = n * (0.15 + r() * 0.7), q = n * (0.03 + r() * 0.07); dot(cx, cy, q); for (let j = 0; j < 7; j++) { const t = r() * 7, l = q * (1.3 + r() * 1.3); dot(cx + Math.cos(t) * l, cy + Math.sin(t) * l, q * (0.12 + r() * 0.25)); } }
  if (p === 8) ["#ff3b3b", "#ff9a20", "#ffe838", "#38d458", "#30a0ff", "#9a4cff"].forEach((c, i) => { x.fillStyle = c; x.beginPath(); x.arc(m, n * 0.86, n * (0.76 - i * 0.115), 0, PI * 2); x.fill(); if (i === 5) { x.fillStyle = a; x.beginPath(); x.arc(m, n * 0.86, n * 0.07, 0, PI * 2); x.fill(); } });
  if (p === 9) { x.fillStyle = "#120a34"; x.fillRect(0, 0, n, n); for (const [cx, cy, q, c] of [[0.3, 0.35, 0.42, a], [0.7, 0.62, 0.45, b], [0.55, 0.3, 0.25, "#40c8ff"]]) { const G = x.createRadialGradient(cx * n, cy * n, 0, cx * n, cy * n, q * n); G.addColorStop(0, c + "dd"); G.addColorStop(1, c + "00"); x.fillStyle = G; x.fillRect(0, 0, n, n); } x.fillStyle = "#fff"; for (let i = 0; i < 70; i++) dot(r() * n, r() * n, n * (0.002 + r() ** 4 * 0.012)); }
  const e = PARTS.pic.list[look.pic].e; if (e) { x.font = `${Math.round(n * 0.4)}px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif`; x.textAlign = "center"; x.textBaseline = "middle"; x.fillStyle = "#fff"; x.shadowColor = "rgba(0,0,0,.45)"; x.shadowBlur = n * 0.03; x.fillText(e, m, m * 1.04); x.shadowBlur = 0; }
}
/** A small flat picture of a paddle, for buttons. */
export function thumb(look, n = 88) {
  const c = document.createElement("canvas"); c.width = c.height = n; const x = c.getContext("2d"), k = n / 0.6, y0 = n * 0.4, h = PARTS.handle.list[look.handle], path = (s) => { x.beginPath(); for (const [px, py] of outline(look.shape)) x.lineTo(n / 2 + px * k * s, y0 - py * k * s); x.closePath(); };
  x.fillStyle = css(h.c); x.beginPath(); x.roundRect(n / 2 - 0.034 * k, y0 + 0.15 * k, 0.068 * k, 0.2 * k, 0.02 * k); x.fill(); path(1); x.fill(); x.save(); path(0.92); x.clip(); const f = document.createElement("canvas"); f.width = f.height = 128; face(f.getContext("2d"), 128, look); x.drawImage(f, n / 2 - HALF * k, y0 - HALF * k, HALF * 2 * k, HALF * 2 * k); x.restore(); return c;
}

const cap = new T.LatheGeometry([[0, -0.36], [0.034, -0.358], [0.04, -0.345], [0.033, -0.3], [0.029, -0.25], [0.032, -0.2], [0.036, -0.17], [0, -0.165]].map(([x, y]) => new T.Vector2(x, y)), 18).scale(1, 1, 0.8);
/** A paddle, its picture toward +z, handle down. dress(look) changes it. */
export class Bat extends T.Group {
  constructor(look = START) { super(); this.dress(look); }
  strip() { for (const m of [...this.children]) if (m.userData.bat) { this.remove(m); if (m.geometry !== cap) m.geometry.dispose(); m.material.map?.dispose(); m.material.dispose(); } }
  dress(q) {
    this.strip(); const look = (this.look = tidy(q)), pts = outline(look.shape), shape = (s) => new T.Shape(pts.map(([x, y]) => new T.Vector2(x * s, y * s))), h = PARTS.handle.list[look.handle], gold = h.name === "Gold", add = (geo, m, z = 0) => { const o = new T.Mesh(geo, m); o.position.z = z; o.userData.bat = true; o.castShadow = true; this.add(o); return o; };
    const slab = (s, d, color, z, more) => add(new T.ExtrudeGeometry(shape(s), { depth: d, bevelEnabled: true, bevelThickness: 0.004, bevelSize: 0.004, bevelSegments: 2, steps: 1 }), mat(color, more), z), wood = { roughness: gold ? 0.25 : 0.5, metalness: gold ? 0.6 : 0 }; slab(0.99, 0.012, h.c, -0.006, wood); slab(0.93, 0.008, COLORS[look.color].c, 0.012, { roughness: 0.7 }); slab(0.93, 0.008, 0x1e1e28, -0.02, { roughness: 0.7 });
    const c = document.createElement("canvas"); c.width = c.height = 256; face(c.getContext("2d"), 256, look); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4; const f = new T.ShapeGeometry(shape(0.935)), P = f.attributes.position, U = f.attributes.uv; for (let i = 0; i < P.count; i++) U.setXY(i, P.getX(i) / HALF / 2 + 0.5, P.getY(i) / HALF / 2 + 0.5); add(f, new T.MeshStandardMaterial({ map: t, roughness: 0.62 }), 0.0245);
    add(cap, mat(h.c, wood)); const band = add(bake([-0.215, -0.265, -0.315].map((y) => [new T.TorusGeometry(0.031, 0.006, 6, 18).rotateX(PI / 2).scale(1, 1, 0.8).translate(0, y, 0), h.d])), new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.5 })); band.castShadow = false; return this;
  }
}
