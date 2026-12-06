/* Tower of Anything - shared helpers: math, easing, shared geometries, canvas textures, emoji textures.
 * Everything hangs off window.TOA. Plain classic script (needs THREE).
 */
(function () {
  'use strict';
  const TOA = (window.TOA = window.TOA || {});
  const U = (TOA.U = {});

  U.clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
  U.lerp = (a, b, t) => a + (b - a) * t;
  U.smooth = (t) => { t = U.clamp(t, 0, 1); return t * t * (3 - 2 * t); };
  U.easeOutCubic = (t) => 1 - Math.pow(1 - U.clamp(t, 0, 1), 3);
  U.easeInCubic = (t) => { t = U.clamp(t, 0, 1); return t * t * t; };
  U.easeInQuad = (t) => { t = U.clamp(t, 0, 1); return t * t; };
  U.easeOutQuad = (t) => { t = U.clamp(t, 0, 1); return 1 - (1 - t) * (1 - t); };
  U.easeInOut = (t) => { t = U.clamp(t, 0, 1); return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; };
  U.easeOutBack = (t) => { t = U.clamp(t, 0, 1); const c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2); };
  U.easeOutElastic = (t) => { t = U.clamp(t, 0, 1); if (t === 0 || t === 1) return t; return Math.pow(2, -10 * t) * Math.sin((t * 10 - 0.75) * (2 * Math.PI / 3)) + 1; };
  U.damp = (a, b, k, dt) => a + (b - a) * (1 - Math.exp(-k * dt));
  U.rr = (a, b) => a + Math.random() * (b - a);
  U.pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
  U.sign = (v) => (v < 0 ? -1 : 1);
  // 0..1 bump that rises over [a,b] and falls over [c,d]
  U.bump = (t, a, b, c, d) => (t < a || t > d ? 0 : t < b ? U.smooth((t - a) / (b - a)) : t <= c ? 1 : 1 - U.smooth((t - c) / (d - c)));
  U.hashStr = (s) => { let h = 2166136261 >>> 0; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; };
  U.rng = (seed) => { let a = seed >>> 0; return function () { a |= 0; a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
  U.qs = (name) => { try { return new URLSearchParams(location.search).get(name); } catch (e) { return null; } };

  // ---------- shared geometries (created once, never disposed) ----------
  const G = (TOA.G = {});
  const capCache = {};
  G.init = function () {
    if (G.sphere) return;
    G.sphere = new THREE.SphereGeometry(1, 24, 16);
    G.sphereLo = new THREE.SphereGeometry(1, 12, 8);
    G.hemi = new THREE.SphereGeometry(1, 32, 12, 0, Math.PI * 2, 0, Math.PI / 2);
    G.box = new THREE.BoxGeometry(1, 1, 1);
    G.cyl = new THREE.CylinderGeometry(1, 1, 1, 16, 1, false);
    G.cylOpen = new THREE.CylinderGeometry(1, 1, 1, 24, 1, true);
    G.cone = new THREE.ConeGeometry(1, 1, 12);
    G.cone6 = new THREE.ConeGeometry(1, 1, 6);
    G.torus = new THREE.TorusGeometry(1, 0.06, 8, 48);
    G.torusFat = new THREE.TorusGeometry(1, 0.22, 10, 40);
    G.ring = new THREE.RingGeometry(0.82, 1, 64);
    G.ringThin = new THREE.RingGeometry(0.95, 1, 64);
    G.plane = new THREE.PlaneGeometry(1, 1);
    G.disc = new THREE.CircleGeometry(1, 48);
    G.ico = new THREE.IcosahedronGeometry(1, 0);
    G.ico1 = new THREE.IcosahedronGeometry(1, 1);
    G.octa = new THREE.OctahedronGeometry(1, 0);
    G.tetra = new THREE.TetrahedronGeometry(1, 0);
    G.dodeca = new THREE.DodecahedronGeometry(1, 0);
    // flat ground rings/discs lie in XZ
    G.ringFlat = G.ring.clone(); G.ringFlat.rotateX(-Math.PI / 2);
    G.ringMid = new THREE.RingGeometry(0.9, 1, 64); G.ringMidFlat = G.ringMid.clone(); G.ringMidFlat.rotateX(-Math.PI / 2);
    G.discFlat = G.disc.clone(); G.discFlat.rotateX(-Math.PI / 2);
    G.planeFlat = G.plane.clone(); G.planeFlat.rotateX(-Math.PI / 2);
    // a cylinder whose base sits at y=0 (grows upward when scaled)
    G.cylUp = G.cyl.clone(); G.cylUp.translate(0, 0.5, 0);
    G.coneUp = G.cone.clone(); G.coneUp.translate(0, 0.5, 0);
    G.cone6Up = G.cone6.clone(); G.cone6Up.translate(0, 0.5, 0);
    // a cylinder from y=0..1 along +Y used to connect two points (orient with quaternion)
    G.link = new THREE.CylinderGeometry(1, 1, 1, 8, 1, true); G.link.translate(0, 0.5, 0);
  };
  // capsule along Y, centered, total length len + 2r
  G.capsule = function (r, len) {
    const key = r.toFixed(3) + ':' + len.toFixed(3);
    if (capCache[key]) return capCache[key];
    const pts = [], seg = 6;
    for (let i = 0; i <= seg; i++) { const a = -Math.PI / 2 + (i / seg) * (Math.PI / 2); pts.push(new THREE.Vector2(Math.max(0.0001, r * Math.cos(a)), -len / 2 + r * Math.sin(a))); }
    for (let i = 0; i <= seg; i++) { const a = (i / seg) * (Math.PI / 2); pts.push(new THREE.Vector2(Math.max(0.0001, r * Math.cos(a)), len / 2 + r * Math.sin(a))); }
    const g = new THREE.LatheGeometry(pts, 18);
    g.computeVertexNormals();
    capCache[key] = g;
    return g;
  };

  // ---------- canvas textures ----------
  U.canvas = function (w, h, draw) {
    const c = document.createElement('canvas');
    c.width = w; c.height = h;
    const ctx = c.getContext('2d');
    draw(ctx, w, h);
    return c;
  };
  U.canvasTex = function (w, h, draw) {
    const t = new THREE.CanvasTexture(U.canvas(w, h, draw));
    t.anisotropy = 4;
    return t;
  };

  // soft round glow (shared)
  let glowTex = null;
  U.glowTex = function () {
    if (glowTex) return glowTex;
    glowTex = U.canvasTex(128, 128, (g, w) => {
      const gr = g.createRadialGradient(w / 2, w / 2, 0, w / 2, w / 2, w / 2);
      gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.25, 'rgba(255,255,255,0.55)');
      gr.addColorStop(0.6, 'rgba(255,255,255,0.12)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
      g.fillStyle = gr; g.fillRect(0, 0, w, w);
    });
    return glowTex;
  };

  // ---------- emoji textures (cached, ref-counted, LRU capped) ----------
  const emojiCache = new Map(); // key -> {tex, refs, used}
  const EMOJI_MAX = 72;
  U.emojiTex = function (emoji, flip) {
    const key = flip ? emoji + '\u0000f' : emoji;
    let e = emojiCache.get(key);
    if (!e) {
      const tex = U.canvasTex(256, 256, (g, w) => {
        if (flip) { g.translate(w, 0); g.scale(-1, 1); }
        g.textAlign = 'center'; g.textBaseline = 'middle';
        g.font = '190px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji","Twemoji Mozilla",sans-serif';
        g.shadowColor = 'rgba(0,0,0,0.35)'; g.shadowBlur = 10; g.shadowOffsetY = 6;
        g.fillText(emoji, w / 2, w / 2 + 12);
      });
      e = { tex, refs: 0, used: 0 };
      emojiCache.set(key, e);
      if (emojiCache.size > EMOJI_MAX) {
        let oldK = null, oldT = Infinity;
        emojiCache.forEach((v, k) => { if (v.refs <= 0 && v.used < oldT && k !== key) { oldT = v.used; oldK = k; } });
        if (oldK) { emojiCache.get(oldK).tex.dispose(); emojiCache.delete(oldK); }
      }
    }
    e.refs++; e.used = performance.now();
    return e.tex;
  };
  U.emojiRelease = function (emoji) { const e = emojiCache.get(emoji); if (e) e.refs = Math.max(0, e.refs - 1); };
  U.emojiCount = () => emojiCache.size;

  // text on a canvas texture (signs, sigils)
  U.textTex = function (text, opts) {
    opts = opts || {};
    const w = opts.w || 512, h = opts.h || 128;
    return U.canvasTex(w, h, (g) => {
      g.clearRect(0, 0, w, h);
      g.textAlign = 'center'; g.textBaseline = 'middle';
      g.font = (opts.weight || '900') + ' ' + (opts.size || 84) + 'px ' + (opts.font || 'system-ui, sans-serif');
      g.shadowColor = opts.glow || '#fff'; g.shadowBlur = opts.blur != null ? opts.blur : 18;
      g.fillStyle = opts.color || '#fff';
      g.fillText(text, w / 2, h / 2 + 4);
      g.fillText(text, w / 2, h / 2 + 4);
    });
  };

  // value noise for procedural textures (2D canvas only, not hot)
  U.noise2 = function (seed) {
    const r = U.rng(seed), N = 256, p = new Float32Array(N * N);
    for (let i = 0; i < p.length; i++) p[i] = r();
    const at = (x, y) => p[((y & 255) * N) + (x & 255)];
    return function (x, y) {
      const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi;
      const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
      const a = at(xi, yi), b = at(xi + 1, yi), c = at(xi, yi + 1), d = at(xi + 1, yi + 1);
      return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
    };
  };

  U.hexToRgb = (hex) => { const c = new THREE.Color(hex); return [c.r, c.g, c.b]; };
  U.css = (c) => '#' + c.getHexString();

  // Track created GPU resources for a group so it can be disposed in one call.
  U.Bag = function () { this.items = []; };
  U.Bag.prototype.add = function (x) { this.items.push(x); return x; };
  U.Bag.prototype.dispose = function () { for (const x of this.items) if (x && x.dispose) x.dispose(); this.items.length = 0; };
})();
