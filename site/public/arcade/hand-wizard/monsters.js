// The monsters: built from simple shapes, each with its own way of moving. No model files.
import * as T from "./vendor/three.mjs";
import { glow } from "./world.js";
import { drawRune } from "./symbols.js";
import { TYPES } from "./waves.js";

const G = { ball: new T.SphereGeometry(1, 20, 14), low: new T.IcosahedronGeometry(1, 1), rock: new T.DodecahedronGeometry(1, 0), box: new T.BoxGeometry(1, 1, 1), cone: new T.ConeGeometry(1, 1, 8), spike: new T.ConeGeometry(1, 1, 5), cyl: new T.CylinderGeometry(1, 1, 1, 10), torus: new T.TorusGeometry(1, 0.16, 8, 24) };
const wing = (pts) => { const g = new T.BufferGeometry(), v = []; for (let i = 1; i < pts.length - 1; i++) v.push(...pts[0], ...pts[i], ...pts[i + 1]); g.setAttribute("position", new T.Float32BufferAttribute(v, 3)); g.computeVertexNormals(); return g; };
const BATWING = wing([[0, 0, 0], [0.7, 0.55, 0], [1.75, 0.35, 0], [1.5, -0.25, 0], [1.05, -0.05, 0], [0.75, -0.5, 0], [0.35, -0.15, 0]]);
const DRAGWING = wing([[0, 0, 0], [1.6, 2, 0], [4.8, 1.7, 0], [4.3, -0.5, 0], [3.1, 0, 0], [2.5, -1.2, 0], [1.5, -0.4, 0], [0.7, -1, 0]]);

class Kit { // builds one monster and remembers its materials, so it can flash white or freeze blue
  constructor() { this.root = new T.Group(); this.mats = []; this.lids = []; }
  mat(color, emissive = 0, o = {}) { const m = new T.MeshStandardMaterial({ color, emissive: emissive || color, emissiveIntensity: emissive ? 1 : 0.34, roughness: 0.62, flatShading: o.flat ?? false, transparent: !!o.alpha, opacity: o.alpha || 1, side: o.two ? T.DoubleSide : T.FrontSide }); m.userData = { e: m.emissive.clone(), i: m.emissiveIntensity }; this.mats.push(m); return m; }
  add(geo, mat, x, y, z, sx = 1, sy = sx, sz = sx, rx = 0, ry = 0, rz = 0, to = this.root) { const m = new T.Mesh(geo, mat); m.position.set(x, y, z); m.scale.set(sx, sy, sz); m.rotation.set(rx, ry, rz); to.add(m); return m; }
  group(x = 0, y = 0, z = 0, to = this.root) { const g = new T.Group(); g.position.set(x, y, z); to.add(g); return g; }
  eyes(x, y, z, s, to = this.root, white = 0xffffff, dark = 0x1a1030) { const w = this.mat(white, 0, {}), b = new T.MeshBasicMaterial({ color: dark }); for (const k of [-1, 1]) this.lids.push([this.add(G.ball, w, k * x, y, z, s, s * 1.15, s * 0.6, 0, 0, 0, to), s * 1.15], [this.add(G.ball, b, k * x * 0.92, y - s * 0.05, z + s * 0.5, s * 0.48, s * 0.6, s * 0.3, 0, 0, 0, to), s * 0.6]); }
  glowEyes(x, y, z, s, color, to = this.root) { const m = new T.MeshBasicMaterial({ color }); for (const k of [-1, 1]) { this.add(G.ball, m, k * x, y, z, s, s * 0.7, s * 0.5, 0, 0, k * 0.35, to); const g = glow(color, s * 6, 0.7); g.position.set(k * x, y, z + s * 0.6); to.add(g); } }
}

const BUILD = {
  blob(k) {
    const c = [[0x57e06a, 0x1b7a3c], [0xff7ab8, 0x8a2460], [0x5ac8ff, 0x1c5c96], [0xffc94a, 0x96601a]][Math.floor(Math.random() * 4)], b = k.group();
    k.add(G.ball, k.mat(c[0], 0, { alpha: 0.96 }), 0, 0.85, 0, 1.05, 0.88, 1, 0, 0, 0, b); k.add(G.ball, k.mat(c[1]), 0, 0.7, -0.1, 0.55, 0.5, 0.5, 0, 0, 0, b); k.eyes(0.36, 1.12, 0.8, 0.27, b);
    k.add(G.ball, new T.MeshBasicMaterial({ color: 0x30102a }), 0, 0.68, 0.92, 0.3, 0.15, 0.12, 0, 0, 0, b);
    for (const s of [-1, 1]) k.add(G.cone, k.mat(c[1]), s * 0.5, 1.72, 0, 0.17, 0.5, 0.17, 0, 0, -s * 0.35, b);
    k.add(G.ball, new T.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.6 }), -0.5, 1.4, 0.55, 0.16, 0.1, 0.08, 0, 0, 0.6, b);
    return (t, e) => { const h = Math.abs(Math.sin(t * 5)), near = Math.max(0, 0.22 - h) / 0.22, q = 1 - h * 0.14 + near * 0.34; b.position.y = h * 1.05; b.scale.set(q, 2.02 - q, q); b.rotation.z = Math.sin(t * 5) * 0.1; b.rotation.x = Math.cos(t * 10) * 0.12; };
  },
  bat(k) {
    const m = k.mat(0x7a4bd0), w = k.mat(0xa06af0, 0, { two: true, flat: true });
    k.add(G.ball, m, 0, 0, 0, 0.6, 0.55, 0.55); for (const s of [-1, 1]) k.add(G.cone, m, s * 0.32, 0.62, 0, 0.18, 0.55, 0.12, 0, 0, -s * 0.25); k.eyes(0.22, 0.1, 0.45, 0.19, k.root, 0xffe95a);
    const fang = new T.MeshBasicMaterial({ color: 0xffffff }); for (const s of [-1, 1]) k.add(G.cone, fang, s * 0.13, -0.24, 0.5, 0.05, 0.18, 0.05, Math.PI);
    const L = k.group(-0.4, 0.1, 0), R = k.group(0.4, 0.1, 0); k.add(BATWING, w, 0, 0, 0, 1.15, 1.15, 1, 0, 0, 0, R); k.add(BATWING, w, 0, 0, 0, -1.15, 1.15, 1, 0, 0, 0, L);
    return (t, e) => { const dive = e.swing || 0, f = Math.sin(t * 15 + Math.sin(t * 15) * 0.5) * 0.85 * (1 - dive) + dive * 0.9; R.rotation.z = f; L.rotation.z = -f; R.rotation.y = -Math.cos(t * 15) * 0.35; L.rotation.y = -R.rotation.y; k.root.rotation.z = -Math.cos(t * 1.9) * 0.35; k.root.position.y = -Math.sin(t * 15) * 0.12; };
  },
  mage(k) {
    const cloak = k.mat(0x35276a, 0, { flat: true }), b = k.group(); k.add(G.cone, cloak, 0, 1.2, 0, 1, 2.6, 0.9, 0, 0, 0, b); k.add(G.ball, cloak, 0, 2.35, -0.05, 0.62, 0.66, 0.6, 0, 0, 0, b); k.add(G.cone, k.mat(0x4a3690, 0, { flat: true }), 0, 3.2, -0.15, 0.62, 1.3, 0.62, -0.25, 0, 0, b); k.add(G.torus, k.mat(0xffc84a), 0, 2.72, 0, 0.6, 0.6, 0.8, Math.PI / 2, 0, 0, b);
    k.add(G.ball, k.mat(0xf0e8d8), 0, 2.3, 0.25, 0.44, 0.48, 0.42, 0, 0, 0, b); k.glowEyes(0.17, 2.36, 0.62, 0.11, 0xff4df0, b);
    const arm = k.group(0.8, 1.7, 0.3, b); k.add(G.cyl, k.mat(0x7a5230), 0, 0, 0, 0.06, 2.6, 0.06, 0, 0, 0, arm); const orb = glow(0xff4df0, 1.5, 0.9); orb.position.y = 1.45; arm.add(orb); k.add(G.low, new T.MeshBasicMaterial({ color: 0xffb0fa }), 0, 1.45, 0, 0.24, 0.24, 0.24, 0, 0, 0, arm);
    return (t, e) => { b.position.y = 0.25 + Math.sin(t * 2.5) * 0.18; b.rotation.z = Math.sin(t * 1.8) * 0.05; const c = e.charge || 0; orb.scale.setScalar(1.3 + c * 2.4 + Math.sin(t * (10 + c * 30)) * (0.1 + c * 0.2)); arm.rotation.x = -c * 0.7; arm.rotation.z = Math.sin(t * 2.5) * 0.08 + c * 0.25; b.rotation.x = -c * 0.22; b.position.y += c * 0.5; };
  },
  wizard(k, hue) { // another player
    const robe = k.mat(new T.Color(hue || "#7a5ce0").multiplyScalar(0.75), 0, { flat: true }), b = k.group(), gold = k.mat(0xffc84a, 0x5a3a00), skin = k.mat(0xf0c8a0), glove = k.mat(0x7a5ce0);
    k.add(G.cone, robe, 0, 1.5, 0, 1.35, 3.2, 1.1, 0, 0, 0, b); k.add(G.ball, robe, 0, 2.7, 0, 0.85, 0.5, 0.6, 0, 0, 0, b); k.add(G.torus, gold, 0, 1.6, 0, 0.78, 0.65, 0.8, Math.PI / 2, 0, 0, b); k.add(G.ball, skin, 0, 3.45, 0.1, 0.56, 0.58, 0.54, 0, 0, 0, b); k.eyes(0.2, 3.52, 0.56, 0.13, b); k.add(G.cone, k.mat(0xffffff), 0, 2.92, 0.42, 0.36, 0.95, 0.22, Math.PI, 0, 0, b);
    k.add(G.cyl, robe, 0, 3.85, 0, 0.98, 0.1, 0.98, 0, 0, 0, b); k.add(G.cone, robe, 0, 4.65, -0.1, 0.62, 1.7, 0.62, -0.18, 0, 0.12, b); k.add(G.low, gold, 0.1, 5.5, -0.22, 0.15, 0.15, 0.15, 0, 0, 0, b);
    const hands = [-1, 1].map((s) => { const a = k.group(s * 1.4, 2.3, 0.7, b); k.add(G.ball, glove, 0, 0, 0, 0.32, 0.36, 0.26, 0, 0, 0, a); const g = glow(0xffa040, 1.8, 0.7); g.position.z = 0.4; a.add(g); a.userData.g = g; return a; }), bubble = glow(0x5cc8ff, 0.1, 0.6); bubble.position.set(0, 2.5, 1.2); b.add(bubble); const col = { open: 0xff8a30, fist: 0x5cc8ff, peace: 0xc4f4ff, point: 0xd98bff, horns: 0xc9d3ff, gun: 0xff4326, pinky: 0xffe14a };
    return (t, e) => { const go = Math.max(0, (e.runeT || 0) - 0.9) / 0.4; b.position.y = 0.15 + Math.sin(t * 2.2) * 0.1 + go * 0.5; b.rotation.x = go * 0.3; b.rotation.z = Math.sin(t * 1.7) * 0.05; const h = e.hands || []; hands.forEach((a, i) => { const q = h[i], s = i ? 1 : -1, x = q ? (0.5 - q.x) * 4.4 : s * 1.4, y = q ? 3.9 - q.y * 3 : 1.7; a.position.x += (x - a.position.x) * 0.2; a.position.y += (y - a.position.y) * 0.2; const c = q && col[q.gesture]; a.userData.g.visible = !!c; if (c) a.userData.g.material.color.setHex(c); }); const w = bubble.scale.x; bubble.scale.setScalar(w + ((e.sh ? 8 + Math.sin(t * 6) * 0.3 : 0.1) - w) * 0.25); };
  },
  golem(k) {
    const s = k.mat(0x77819c, 0, { flat: true }), d = k.mat(0x565e7a, 0, { flat: true }), c = k.mat(0xff9a30, 0xff7a10), b = k.group(); k.add(G.rock, s, 0, 2.3, 0, 1.55, 1.35, 1.1, 0.2, 0.3, 0, b); k.add(G.rock, c, 0, 2.35, 0.78, 0.5, 0.5, 0.4, 0, 0, 0, b); const g = glow(0xff8a20, 3, 0.7); g.position.set(0, 2.35, 1.3); b.add(g);
    k.add(G.rock, d, 0, 3.85, 0.2, 0.72, 0.62, 0.65, 0, 0.4, 0, b); k.glowEyes(0.25, 3.92, 0.85, 0.12, 0xffb030, b); k.add(G.rock, k.mat(0x3f9a5c, 0, { flat: true }), -0.7, 3.3, -0.1, 0.8, 0.3, 0.7, 0, 0, 0.3, b);
    const arms = [-1, 1].map((q) => { const a = k.group(q * 1.65, 3, 0, b); k.add(G.rock, d, 0, -0.5, 0, 0.55, 0.8, 0.55, 0, 0, 0, a); k.add(G.rock, s, q * 0.1, -1.7, 0.15, 0.75, 0.8, 0.75, 0, 1, 0, a); return a; }); const legs = [-1, 1].map((q) => { const a = k.group(q * 0.7, 1.3, 0); k.add(G.rock, d, 0, -0.7, 0, 0.6, 0.85, 0.6, 0, 0, 0, a); return a; });
    return (t, e) => { const w = Math.sin(t * 3); legs[0].rotation.x = w * 0.5; legs[1].rotation.x = -w * 0.5; arms[0].rotation.x = -w * 0.5 - (e.swing || 0) * 2.2; arms[1].rotation.x = w * 0.5 - (e.swing || 0) * 2.2; const s = e.swing || 0; b.position.y = Math.abs(w) * 0.2; b.rotation.z = w * 0.09; b.rotation.y = w * 0.14; b.rotation.x = s * 0.35; g.material.opacity = 0.55 + Math.sin(t * 4) * 0.2; legs[0].position.y = 1.3 + Math.max(0, w) * 0.3; legs[1].position.y = 1.3 + Math.max(0, -w) * 0.3; };
  },
  king(k) {
    const cl = k.mat(0x2b1a52, 0x1a0c38, { flat: true }), bone = k.mat(0xf3ead6), gold = k.mat(0xffc84a, 0x5a3a00), b = k.group(); k.add(G.cone, cl, 0, 2.5, 0, 2.7, 5.6, 2, 0, 0, 0, b); k.add(G.ball, cl, 0, 4.05, -0.1, 1.9, 1.1, 1.2, 0, 0, 0, b);
    const h = k.group(0, 5.7, 0.3, b); k.add(G.ball, bone, 0, 0.1, 0, 1.12, 1.1, 1, 0, 0, 0, h); const jaw = k.add(G.box, bone, 0, -0.95, 0.3, 1.15, 0.45, 0.9, 0, 0, 0, h); const ink = new T.MeshBasicMaterial({ color: 0x140a24 }); for (const s of [-1, 1]) k.add(G.ball, ink, s * 0.42, 0.1, 0.8, 0.33, 0.36, 0.24, 0, 0, 0, h); k.add(G.cone, ink, 0, -0.35, 0.95, 0.13, 0.26, 0.1, 0, 0, 0, h); k.glowEyes(0.42, 0.1, 1.02, 0.15, 0xff3a5c, h); for (let i = -2; i <= 2; i++) k.add(G.box, ink, i * 0.2, -0.76, 0.78, 0.035, 0.22, 0.05, 0, 0, 0, h);
    k.add(G.cyl, gold, 0, 1.02, 0, 0.98, 0.34, 0.92, 0, 0, 0, h); for (let i = 0; i < 7; i++) { const a = (i / 7) * 6.283; k.add(G.spike, gold, Math.sin(a) * 0.9, 1.45, Math.cos(a) * 0.85, 0.2, 0.75, 0.2, 0, 0, 0, h); }
    const hands = [-1, 1].map((s) => { const a = k.group(s * 3.1, 3.6, 1.2, b); k.add(G.ball, bone, 0, 0, 0, 0.5, 0.42, 0.42, 0, 0, 0, a); for (let i = 0; i < 4; i++) k.add(G.cone, bone, (i - 1.5) * 0.26, 0.6, 0.12, 0.12, 0.85, 0.12, 0.2, 0, -(i - 1.5) * 0.2, a); const g = glow(0xb050ff, 2.6, 0.7); g.position.z = 0.5; a.add(g); a.userData.g = g; return a; });
    return (t, e) => { const c = e.charge || 0; b.position.y = 0.5 + Math.sin(t * 1.6) * 0.35; b.rotation.z = Math.cos(t * 0.45) * 0.09; b.rotation.x = -c * 0.16; h.rotation.z = Math.sin(t * 1.3) * 0.07; h.rotation.y = Math.sin(t * 0.9) * 0.18; jaw.position.y = -0.95 - c * 0.35; hands.forEach((a, i) => { const s = i ? 1 : -1; a.position.set(s * (3.1 - c * 1.2), 3.6 + Math.sin(t * 2 + i * 2) * 0.35 + c * 1.5, 1.2 + c); a.userData.g.scale.setScalar(2.4 + c * 3.5); }); };
  },
  dragon(k) {
    const r = k.mat(0xd8402f, 0, { flat: true }), y = k.mat(0xffc266, 0, { flat: true }), w = k.mat(0xff7a3c, 0x5a1808, { two: true, flat: true }), horn = k.mat(0xf4e4c4), b = k.group(0, 4, 0); k.add(G.low, r, 0, 0, -0.6, 1.7, 1.55, 2.2, 0, 0, 0, b); k.add(G.low, y, 0, -0.35, 0.1, 1.25, 1.2, 1.7, 0, 0, 0, b);
    const tail = []; for (let i = 0; i < 6; i++) tail.push(k.add(G.low, r, 0, -0.2 - i * 0.22, -2.4 - i * 0.8, 0.95 - i * 0.14, 0.9 - i * 0.13, 0.9, 0, 0, 0, b)); const neck = k.group(0, 0.9, 0.9, b); for (let i = 0; i < 3; i++) k.add(G.low, r, 0, i * 0.55, i * 0.32, 0.85 - i * 0.1, 0.75, 0.75, 0, 0, 0, neck);
    const h = k.group(0, 2, 1.2, neck); k.add(G.low, r, 0, 0, 0, 1, 0.85, 1, 0, 0, 0, h); k.add(G.box, r, 0, -0.1, 1, 0.95, 0.5, 1.2, 0, 0, 0, h); const jaw = k.group(0, -0.4, 0.4, h); k.add(G.box, y, 0, -0.1, 0.6, 0.85, 0.24, 1.15, 0, 0, 0, jaw);
    k.glowEyes(0.55, 0.32, 0.75, 0.17, 0xffee55, h); for (const s of [-1, 1]) { k.add(G.cone, horn, s * 0.55, 0.95, -0.4, 0.2, 1.3, 0.2, -0.6, 0, -s * 0.3, h); k.add(G.ball, new T.MeshBasicMaterial({ color: 0x30080a }), s * 0.25, 0.1, 1.6, 0.09, 0.09, 0.05, 0, 0, 0, h); for (let i = 0; i < 3; i++) k.add(G.cone, horn, s * 0.38, -0.42, 0.75 + i * 0.32, 0.07, 0.26, 0.07, Math.PI, 0, 0, h); }
    for (let i = 0; i < 5; i++) k.add(G.spike, y, 0, 1.6 - i * 0.1, 0.5 - i * 0.7, 0.18, 0.8, 0.3, -0.3, 0, 0, b); const mouth = glow(0xff8a20, 0.1, 0.95); mouth.position.set(0, -0.2, 1.7); h.add(mouth);
    const L = k.group(-1.1, 0.8, -0.4, b), R = k.group(1.1, 0.8, -0.4, b); k.add(DRAGWING, w, 0, 0, 0, 1.15, 1.15, 1, 0, 0.25, 0, R); k.add(DRAGWING, w, 0, 0, 0, -1.15, 1.15, 1, 0, -0.25, 0, L);
    return (t, e) => { const f = Math.sin(t * 4), c = e.charge || 0; R.rotation.z = f * 0.5; L.rotation.z = -f * 0.5; tail.forEach((m, i) => { m.position.x = Math.sin(t * 2.4 - i * 0.6) * 0.16 * (i + 1); m.position.y = -0.2 - i * 0.22 + Math.cos(t * 2 - i * 0.5) * 0.06 * i; }); neck.rotation.x = c * -0.3 + Math.sin(t * 1.3) * 0.06; neck.rotation.y = Math.sin(t * 0.8) * 0.15; b.rotation.z = -Math.cos(t * 0.45) * 0.16; b.position.y = 4 - f * 0.55; h.rotation.x = c * -0.25 + 0.12; h.rotation.y = Math.sin(t * 1.1) * 0.2; jaw.rotation.x = 0.12 + c * 0.6; mouth.scale.setScalar(0.1 + c * 4.2); };
  },
};

const ICEBALL = new T.IcosahedronGeometry(1, 1), clamp01 = (v) => Math.max(0, Math.min(1, v)), back = (k) => 1 + 2.7 * (k - 1) ** 3 + 1.7 * (k - 1) ** 2;
let WEB = null; // the sticky web drawn over a webbed monster
export function webTex() { if (WEB) return WEB; const c = document.createElement("canvas"); c.width = c.height = 256; drawRune(c.getContext("2d"), "web", 128, 128, 280, false); WEB = new T.CanvasTexture(c); WEB.colorSpace = T.SRGBColorSpace; return WEB; }
const WHITE = new T.Color(0xffffff), ICE = new T.Color(0x3aa8ff);
export class Monster {
  constructor(type, hpMul, x = 0, z = -47, hue = null) {
    const d = TYPES[type]; Object.assign(this, { type, d, hp: d.hp * hpMul, maxHp: d.hp * hpMul, frozen: 0, slow: 0, hurt: 0, age: Math.random() * 6, dead: false, dying: 0, cool: 1.6 + Math.random() * 1.2, attack: 0, charge: 0, swing: 0, born: 0, phase: 0, boss: !!d.boss });
    const k = new Kit(); this.anim = BUILD[type](k, hue); this.k = k; this.body = k.root; this.root = new T.Group(); this.root.add(k.root); Object.assign(this, { jolt: 0, joltV: 0, wasHurt: 0, step: 0, ice: null }); this.root.position.set(x, type === "bat" ? 3 + Math.random() * 2 : 0, z); this.lane = x; this.web = null; this.knock = 0; this.root.scale.setScalar(0.01);
    const sh = new T.Mesh(new T.CircleGeometry(d.r * 1.05, 18), new T.MeshBasicMaterial({ color: 0x05030f, transparent: true, opacity: 0.38, depthWrite: false })); sh.rotation.x = -Math.PI / 2; this.shadow = sh;
  }
  get pos() { return this.root.position; }
  center(out = new T.Vector3()) { return out.copy(this.pos).setY(this.pos.y + this.d.cy); }
  look(dt) {
    if (this.frozen <= 0) this.age += dt * (this.slow > 0 ? 0.4 : 1);
    if (this.slow > 0 && !this.web) { this.web = new T.Sprite(new T.SpriteMaterial({ map: webTex(), transparent: true, depthWrite: false, depthTest: false })); this.web.scale.setScalar(this.d.r * 2.5); this.web.position.set(0, this.d.cy, 0); (this.type === "blob" ? this.body.children[0] : this.body).add(this.web); }
    if (this.web) { this.web.visible = this.slow > 0 && this.dying <= 0; this.web.material.opacity = Math.min(1, this.slow); } this.born = Math.min(1, this.born + dt * 2.2); this.hurt = Math.max(0, this.hurt - dt * 6);
    const fx = Monster.fx, B = this.body, D = this.dying > 0; if (!this.seen) { this.seen = true; fx?.spawn(this); }
    if (D && !this.dyingMax) this.dyingMax = this.dying; if (this.hurt > this.wasHurt) this.joltV += (this.boss ? 2.5 : 7) * (this.hurt - this.wasHurt); this.wasHurt = this.hurt; // a hit knocks it back, then it springs upright
    for (let n = 0; n < 2; n++) { this.joltV += (-160 * this.jolt - 11 * this.joltV) * Math.min(0.025, dt / 2); this.jolt += this.joltV * Math.min(0.025, dt / 2); }
    B.position.set(0, 0, 0); B.rotation.set(0, 0, 0); this.anim(this.age, this);
    for (const [m, h] of this.k.lids) m.scale.y = this.age % 3.4 < 0.12 || (D && this.type !== "wizard") ? h * 0.12 : h * (1 + this.hurt * 0.3); // blink
    const st = this.type === "blob" ? 5 : this.type === "golem" ? 3 : 0; if (st) { const n = Math.floor((this.age * st) / Math.PI); if (n !== this.step && this.born >= 1 && !D && !this.dummy) fx?.step(this); this.step = n; }
    this.root.rotation.y = this.dummy ? 0 : Math.atan2(-this.pos.x, 11 - this.pos.z) * 0.8; // look at the player
    let s = Math.max(0.01, back(this.born)) * (this.boss ? 1.35 : 1), sx = 1 + this.jolt * 0.35, sy = 1 - this.jolt * 0.35; B.rotation.x -= this.jolt * 0.55; B.rotation.y += (1 - this.born) * 5; B.position.z -= this.jolt * 0.9;
    const reach = this.pos.z >= 3.1 && this.attack > 0 && this.attack < 0.35 && this.frozen <= 0 && !D ? 1 - this.attack / 0.35 : 0, sw = this.swing; B.rotation.x += -reach * 0.35 + sw * 0.55; B.position.z += Math.sin(clamp01(sw) * Math.PI) * 1.7 - reach * 0.6; B.position.y += Math.sin(clamp01(sw) * Math.PI) * 0.6; // rears back, then pounces
    if (this.frozen > 0 && this.frozen < 0.7 && !D) B.position.x += Math.sin(performance.now() / 14) * 0.09; // about to break free
    if (D) { const p = 1 - clamp01(this.dying / this.dyingMax), e = 1 - p ** 3; if (this.boss) { const q = 0.25 * (0.4 + p); B.position.x += Math.sin(p * 190) * q; B.position.y += p * 1.2; s *= p > 0.9 ? (1 - p) * 10 : 1 + p * 0.12; this.hurt = 0.5 + 0.5 * Math.sin(p * 40); } else if (this.type === "blob") { sx = 1 + p * 1.1; sy = Math.max(0.05, 1 - p * 1.05); s *= p > 0.7 ? (1 - p) / 0.3 : 1; } else if (this.type === "bat") { B.rotation.z += p * 13; B.position.y -= p * p * this.pos.y; s *= e; } else if (this.type === "golem") { B.rotation.x += p * p * 1.3; B.position.y -= p * p * 2; s *= e; } else { B.rotation.y += p * p * 17; B.position.y += p * 2.6; sx = 1 - p * 0.95; sy = 1 + p * 0.5; } fx?.dying(this, dt); }
    if (this.frozen > 0 && !D && !this.pid) { if (!this.ice) { this.ice = new T.Mesh(ICEBALL, new T.MeshStandardMaterial({ color: 0xaee9ff, emissive: 0x2a8ad8, emissiveIntensity: 0.35, transparent: true, opacity: 0.42, flatShading: true, roughness: 0.15, depthWrite: false })); this.ice.position.y = this.d.cy; this.root.add(this.ice); this.iceT = 0; } if (!this.ice.visible) { this.ice.visible = true; this.iceT = 0; } this.iceT = Math.min(1, this.iceT + dt * 5); this.ice.scale.setScalar(this.d.r * 1.3 * Math.max(0.01, back(this.iceT))); this.ice.scale.y *= 1.12; }
    else if (this.ice?.visible) { this.ice.visible = false; fx?.shatter(this); }
    this.root.scale.setScalar(Math.max(0.01, s)); B.scale.set(Math.max(0.02, sx), Math.max(0.02, sy), Math.max(0.02, sx));
    for (const m of this.k.mats) { const u = m.userData; if (this.frozen > 0) { m.emissive.copy(ICE); m.emissiveIntensity = 0.75; } else { m.emissive.copy(u.e).lerp(WHITE, this.hurt); m.emissiveIntensity = u.i + this.hurt * 0.8; } }
    this.shadow.position.set(this.pos.x, 0.07, this.pos.z); this.shadow.scale.setScalar(Math.max(0.01, s));
  }
  dispose(scene) { this.web?.material.dispose(); this.ice?.material.dispose(); scene.remove(this.root, this.shadow); this.k.mats.forEach((m) => m.dispose()); this.shadow.geometry.dispose(); this.shadow.material.dispose(); }
}
