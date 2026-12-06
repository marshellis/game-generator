/* Tower of Anything - the VFX engine: pooled GPU particles, mesh/sprite/light pools, trails and shader rigs.
 * moves.js builds the recipe-driven effects on top of this. Nothing here allocates per frame.
 */
(function () {
  'use strict';
  const TOA = window.TOA;
  const U = TOA.U, G = TOA.G;

  // ------------------------------------------------------------------ particle atlas
  const TYPES = ['glow', 'flame', 'spark', 'shard', 'droplet', 'smoke', 'leaf', 'star', 'bubble', 'dust', 'ember', 'void', 'note', 'heart', 'pixel',
    'petal', 'snow', 'goo', 'streak', 'ring', 'rock', 'flare', 'puff', 'cross', 'qmark'];
  const T = {}; TYPES.forEach((n, i) => { T[n] = i; });
  const NORMAL_TYPES = { smoke: 1, dust: 1, rock: 1, leaf: 1, petal: 1, goo: 1, void: 1, puff: 1, snow: 1 };
  const CELL = 128, GRID = 5;

  function drawAtlas() {
    return U.canvas(CELL * GRID, CELL * GRID, (g) => {
      const C = CELL / 2;
      const cell = (i, fn) => { g.save(); g.translate((i % GRID) * CELL, Math.floor(i / GRID) * CELL); g.beginPath(); g.rect(0, 0, CELL, CELL); g.clip(); fn(); g.restore(); };
      const rad = (r, stops) => { const gr = g.createRadialGradient(C, C, 0, C, C, r); stops.forEach((s) => gr.addColorStop(s[0], s[1])); return gr; };
      const W = (a) => 'rgba(255,255,255,' + a + ')';
      // glow
      cell(T.glow, () => { g.fillStyle = rad(C, [[0, W(1)], [0.2, W(0.7)], [0.5, W(0.2)], [1, W(0)]]); g.fillRect(0, 0, CELL, CELL); });
      // flame: teardrop
      cell(T.flame, () => {
        g.fillStyle = rad(C * 0.9, [[0, W(1)], [0.35, W(0.85)], [0.7, W(0.25)], [1, W(0)]]);
        g.beginPath(); g.moveTo(C, 6); g.bezierCurveTo(C + 50, 50, C + 46, 112, C, 116); g.bezierCurveTo(C - 46, 112, C - 50, 50, C, 6); g.fill();
      });
      // spark: 4-point star
      cell(T.spark, () => {
        g.fillStyle = rad(C * 0.5, [[0, W(1)], [1, W(0)]]); g.fillRect(0, 0, CELL, CELL);
        g.fillStyle = W(1);
        g.beginPath(); g.moveTo(C, 4); g.quadraticCurveTo(C + 6, C - 6, CELL - 4, C); g.quadraticCurveTo(C + 6, C + 6, C, CELL - 4); g.quadraticCurveTo(C - 6, C + 6, 4, C); g.quadraticCurveTo(C - 6, C - 6, C, 4); g.fill();
      });
      // shard
      cell(T.shard, () => {
        const gr = g.createLinearGradient(C - 20, 0, C + 20, 0); gr.addColorStop(0, W(0.55)); gr.addColorStop(0.5, W(1)); gr.addColorStop(1, W(0.35));
        g.fillStyle = gr; g.beginPath(); g.moveTo(C, 4); g.lineTo(C + 22, C + 10); g.lineTo(C, CELL - 6); g.lineTo(C - 18, C - 6); g.closePath(); g.fill();
        g.strokeStyle = W(1); g.lineWidth = 2; g.stroke();
      });
      // droplet
      cell(T.droplet, () => {
        g.fillStyle = rad(C * 0.8, [[0, W(1)], [0.6, W(0.75)], [1, W(0.2)]]);
        g.beginPath(); g.moveTo(C, 10); g.bezierCurveTo(C + 10, 40, C + 36, 64, C + 34, 86); g.arc(C, 86, 34, 0, Math.PI); g.bezierCurveTo(C - 36, 64, C - 10, 40, C, 10); g.fill();
        g.fillStyle = W(1); g.beginPath(); g.arc(C - 12, 82, 8, 0, Math.PI * 2); g.fill();
      });
      // smoke: soft lumpy blob
      cell(T.smoke, () => {
        const r = U.rng(7);
        for (let k = 0; k < 7; k++) { const x = C + (r() - 0.5) * 50, y = C + (r() - 0.5) * 50, rr = 26 + r() * 22; const gr = g.createRadialGradient(x, y, 0, x, y, rr); gr.addColorStop(0, W(0.42)); gr.addColorStop(1, W(0)); g.fillStyle = gr; g.fillRect(0, 0, CELL, CELL); }
      });
      // leaf
      cell(T.leaf, () => {
        g.fillStyle = W(1); g.beginPath(); g.moveTo(C, 8); g.quadraticCurveTo(C + 48, C, C, CELL - 8); g.quadraticCurveTo(C - 48, C, C, 8); g.fill();
        g.strokeStyle = 'rgba(120,120,120,0.8)'; g.lineWidth = 3; g.beginPath(); g.moveTo(C, 14); g.lineTo(C, CELL - 14); g.stroke();
        g.lineWidth = 2; for (let k = 0; k < 4; k++) { const y = 36 + k * 18; g.beginPath(); g.moveTo(C, y); g.lineTo(C + 18, y - 10); g.moveTo(C, y); g.lineTo(C - 18, y - 10); g.stroke(); }
      });
      // star (5 point)
      cell(T.star, () => {
        g.fillStyle = rad(C * 0.7, [[0, W(0.7)], [1, W(0)]]); g.fillRect(0, 0, CELL, CELL);
        g.fillStyle = W(1); g.beginPath();
        for (let k = 0; k < 10; k++) { const a = -Math.PI / 2 + (k * Math.PI) / 5, r = k % 2 ? 18 : 46; g.lineTo(C + Math.cos(a) * r, C + Math.sin(a) * r); }
        g.closePath(); g.fill();
      });
      // bubble
      cell(T.bubble, () => {
        g.fillStyle = rad(46, [[0, W(0.05)], [0.8, W(0.25)], [1, W(0.9)]]); g.beginPath(); g.arc(C, C, 46, 0, Math.PI * 2); g.fill();
        g.strokeStyle = W(0.95); g.lineWidth = 4; g.stroke();
        g.fillStyle = W(1); g.beginPath(); g.ellipse(C - 16, C - 18, 10, 6, -0.6, 0, Math.PI * 2); g.fill();
      });
      // dust
      cell(T.dust, () => {
        const r = U.rng(3);
        for (let k = 0; k < 5; k++) { const x = C + (r() - 0.5) * 34, y = C + (r() - 0.5) * 34, rr = 20 + r() * 20; const gr = g.createRadialGradient(x, y, 0, x, y, rr); gr.addColorStop(0, W(0.55)); gr.addColorStop(1, W(0)); g.fillStyle = gr; g.fillRect(0, 0, CELL, CELL); }
      });
      // ember
      cell(T.ember, () => { g.fillStyle = rad(C * 0.6, [[0, W(1)], [0.25, W(1)], [0.45, W(0.35)], [1, W(0)]]); g.fillRect(0, 0, CELL, CELL); });
      // void: dark core, bright rim
      cell(T.void, () => {
        g.fillStyle = rad(50, [[0, 'rgba(0,0,0,1)'], [0.62, 'rgba(0,0,0,1)'], [0.8, W(1)], [1, W(0)]]); g.beginPath(); g.arc(C, C, 50, 0, Math.PI * 2); g.fill();
      });
      // note
      cell(T.note, () => { g.fillStyle = W(1); g.font = 'bold 96px serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.shadowColor = W(1); g.shadowBlur = 10; g.fillText('♫', C, C + 4); });
      // heart
      cell(T.heart, () => {
        g.fillStyle = W(1); g.shadowColor = W(1); g.shadowBlur = 10; g.beginPath(); g.moveTo(C, 104);
        g.bezierCurveTo(10, 66, 18, 22, C, 40); g.bezierCurveTo(110, 22, 118, 66, C, 104); g.fill();
      });
      // pixel
      cell(T.pixel, () => { g.fillStyle = rad(C, [[0, W(0.4)], [1, W(0)]]); g.fillRect(0, 0, CELL, CELL); g.fillStyle = W(1); g.fillRect(C - 26, C - 26, 52, 52); });
      // petal
      cell(T.petal, () => {
        g.fillStyle = W(1); g.beginPath(); g.moveTo(C, 112); g.bezierCurveTo(C - 50, 70, C - 30, 14, C - 8, 22); g.lineTo(C, 32); g.lineTo(C + 8, 22); g.bezierCurveTo(C + 30, 14, C + 50, 70, C, 112); g.fill();
      });
      // snow flake
      cell(T.snow, () => {
        g.strokeStyle = W(1); g.lineWidth = 7; g.lineCap = 'round'; g.shadowColor = W(1); g.shadowBlur = 6;
        for (let k = 0; k < 6; k++) { const a = (k * Math.PI) / 3; const x = Math.cos(a), y = Math.sin(a); g.beginPath(); g.moveTo(C, C); g.lineTo(C + x * 50, C + y * 50); g.stroke();
          const bx = C + x * 30, by = C + y * 30; g.beginPath(); g.moveTo(bx, by); g.lineTo(bx + Math.cos(a + 0.8) * 14, by + Math.sin(a + 0.8) * 14); g.moveTo(bx, by); g.lineTo(bx + Math.cos(a - 0.8) * 14, by + Math.sin(a - 0.8) * 14); g.stroke(); }
      });
      // goo
      cell(T.goo, () => {
        g.fillStyle = rad(48, [[0, W(1)], [0.85, W(0.85)], [1, W(0)]]);
        g.beginPath(); g.ellipse(C, C + 6, 46, 40, 0, 0, Math.PI * 2); g.fill(); g.beginPath(); g.ellipse(C + 22, C - 30, 16, 14, 0, 0, Math.PI * 2); g.fill();
        g.fillStyle = 'rgba(255,255,255,1)'; g.beginPath(); g.ellipse(C - 16, C - 8, 10, 7, -0.5, 0, Math.PI * 2); g.fill();
      });
      // streak (horizontal)
      cell(T.streak, () => { const gr = g.createLinearGradient(0, 0, CELL, 0); gr.addColorStop(0, W(0)); gr.addColorStop(0.7, W(1)); gr.addColorStop(1, W(0)); g.fillStyle = gr; g.fillRect(0, C - 5, CELL, 10); g.fillStyle = W(0.35); g.fillRect(8, C - 10, CELL - 16, 20); });
      // ring
      cell(T.ring, () => { g.strokeStyle = W(1); g.lineWidth = 9; g.shadowColor = W(1); g.shadowBlur = 12; g.beginPath(); g.arc(C, C, 44, 0, Math.PI * 2); g.stroke(); });
      // rock
      cell(T.rock, () => {
        g.fillStyle = 'rgb(200,200,200)'; g.beginPath(); const r = U.rng(11);
        for (let k = 0; k < 8; k++) { const a = (k / 8) * Math.PI * 2, rr = 30 + r() * 20; g.lineTo(C + Math.cos(a) * rr, C + Math.sin(a) * rr); }
        g.closePath(); g.fill(); g.fillStyle = 'rgba(90,90,90,0.8)'; g.beginPath(); g.moveTo(C, C); for (let k = 4; k < 8; k++) { const a = (k / 8) * Math.PI * 2; g.lineTo(C + Math.cos(a) * 40, C + Math.sin(a) * 40); } g.fill();
      });
      // flare: long thin rays
      cell(T.flare, () => {
        g.fillStyle = rad(C * 0.45, [[0, W(1)], [1, W(0)]]); g.fillRect(0, 0, CELL, CELL);
        const lg = g.createLinearGradient(0, 0, CELL, 0); lg.addColorStop(0, W(0)); lg.addColorStop(0.5, W(1)); lg.addColorStop(1, W(0));
        g.fillStyle = lg; g.fillRect(0, C - 2, CELL, 4);
        const lg2 = g.createLinearGradient(0, 0, 0, CELL); lg2.addColorStop(0, W(0)); lg2.addColorStop(0.5, W(1)); lg2.addColorStop(1, W(0));
        g.fillStyle = lg2; g.fillRect(C - 2, 0, 4, CELL);
      });
      // puff: big soft cloud
      cell(T.puff, () => {
        const r = U.rng(21);
        for (let k = 0; k < 10; k++) { const x = C + (r() - 0.5) * 60, y = C + (r() - 0.3) * 40, rr = 22 + r() * 22; const gr = g.createRadialGradient(x, y - 4, 0, x, y, rr); gr.addColorStop(0, W(0.55)); gr.addColorStop(1, W(0)); g.fillStyle = gr; g.fillRect(0, 0, CELL, CELL); }
      });
      // cross / plus sparkle
      cell(T.cross, () => { g.fillStyle = rad(C * 0.7, [[0, W(0.6)], [1, W(0)]]); g.fillRect(0, 0, CELL, CELL); g.fillStyle = W(1); g.fillRect(C - 9, C - 36, 18, 72); g.fillRect(C - 36, C - 9, 72, 18); });
      // question mark
      cell(T.qmark, () => { g.fillStyle = W(1); g.font = '900 100px system-ui,sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.shadowColor = W(1); g.shadowBlur = 8; g.fillText('?', C, C + 6); });
    });
  }

  const PVERT = `
    attribute float size; attribute float alpha; attribute float rot; attribute float tex;
    uniform float uScale;
    varying vec3 vColor; varying float vAlpha; varying float vRot; varying float vTex;
    void main(){
      vec4 mv = modelViewMatrix * vec4(position, 1.0);
      gl_Position = projectionMatrix * mv;
      float ps = size * uScale / max(0.1, -mv.z);
      gl_PointSize = alpha > 0.002 ? min(ps, 480.0) : 0.0;
      vColor = color; vAlpha = alpha; vRot = rot; vTex = tex;
    }`;
  const PFRAG = `
    uniform sampler2D uAtlas; uniform float uGain;
    varying vec3 vColor; varying float vAlpha; varying float vRot; varying float vTex;
    void main(){
      vec2 c = gl_PointCoord - 0.5;
      float s = sin(vRot), co = cos(vRot);
      c = vec2(c.x * co - c.y * s, c.x * s + c.y * co) + 0.5;
      if (c.x < 0.0 || c.x > 1.0 || c.y < 0.0 || c.y > 1.0) discard;
      float col = mod(vTex, 5.0), row = floor(vTex / 5.0 + 0.01);
      vec2 uv = vec2((col + c.x) / 5.0, 1.0 - (row + c.y) / 5.0);
      vec4 t = texture2D(uAtlas, uv);
      float a = t.a * vAlpha * uGain;
      if (a < 0.004) discard;
      gl_FragColor = vec4(vColor * t.rgb, a);
    }`;

  // A pooled particle buffer (one draw call).
  function ParticleSystem(scene, max, blending, atlas, renderOrder) {
    this.max = max;
    const g = new THREE.BufferGeometry();
    this.pos = new Float32Array(max * 3); this.col = new Float32Array(max * 3);
    this.size = new Float32Array(max); this.alpha = new Float32Array(max); this.rotA = new Float32Array(max); this.tex = new Float32Array(max);
    g.setAttribute('position', new THREE.BufferAttribute(this.pos, 3).setUsage(THREE.DynamicDrawUsage));
    g.setAttribute('color', new THREE.BufferAttribute(this.col, 3).setUsage(THREE.DynamicDrawUsage));
    g.setAttribute('size', new THREE.BufferAttribute(this.size, 1).setUsage(THREE.DynamicDrawUsage));
    g.setAttribute('alpha', new THREE.BufferAttribute(this.alpha, 1).setUsage(THREE.DynamicDrawUsage));
    g.setAttribute('rot', new THREE.BufferAttribute(this.rotA, 1).setUsage(THREE.DynamicDrawUsage));
    g.setAttribute('tex', new THREE.BufferAttribute(this.tex, 1).setUsage(THREE.DynamicDrawUsage));
    this.geo = g;
    this.mat = new THREE.ShaderMaterial({
      uniforms: { uAtlas: { value: atlas }, uScale: { value: 500 }, uGain: { value: blending === THREE.AdditiveBlending ? 0.78 : 1 } }, vertexShader: PVERT, fragmentShader: PFRAG,
      vertexColors: true, transparent: true, depthWrite: false, blending,
    });
    this.points = new THREE.Points(g, this.mat);
    this.points.frustumCulled = false;
    this.points.renderOrder = renderOrder || 0;
    scene.add(this.points);
    // simulation state
    this.vel = new Float32Array(max * 3); this.age = new Float32Array(max); this.life = new Float32Array(max);
    this.s0 = new Float32Array(max); this.s1 = new Float32Array(max); this.c0 = new Float32Array(max * 3); this.c1 = new Float32Array(max * 3);
    this.a = new Float32Array(max); this.grav = new Float32Array(max); this.drag = new Float32Array(max); this.rotv = new Float32Array(max);
    this.swirl = new Float32Array(max); this.ctr = new Float32Array(max * 3); this.attract = new Float32Array(max); this.fadeIn = new Float32Array(max);
    this.alive = new Uint8Array(max); this.cursor = 0; this.count = 0; this.limit = max;
  }
  ParticleSystem.prototype.spawn = function (p) {
    const max = this.limit;
    if (this.count >= max) return -1;
    let i = this.cursor, n = 0;
    while (this.alive[i] && n < max) { i = (i + 1) % max; n++; }
    if (this.alive[i]) return -1;
    this.cursor = (i + 1) % max;
    this.alive[i] = 1; this.count++;
    const i3 = i * 3;
    this.pos[i3] = p.x; this.pos[i3 + 1] = p.y; this.pos[i3 + 2] = p.z;
    this.vel[i3] = p.vx; this.vel[i3 + 1] = p.vy; this.vel[i3 + 2] = p.vz;
    this.age[i] = 0; this.life[i] = Math.max(0.02, p.life);
    this.s0[i] = p.s0; this.s1[i] = p.s1 < 0 ? p.s0 : p.s1;
    this.c0[i3] = p.r0; this.c0[i3 + 1] = p.g0; this.c0[i3 + 2] = p.b0;
    if (p.r1 < 0) { this.c1[i3] = p.r0; this.c1[i3 + 1] = p.g0; this.c1[i3 + 2] = p.b0; } else { this.c1[i3] = p.r1; this.c1[i3 + 1] = p.g1; this.c1[i3 + 2] = p.b1; }
    this.a[i] = p.a; this.grav[i] = p.grav; this.drag[i] = p.drag; this.rotA[i] = p.rot; this.rotv[i] = p.rotv; this.tex[i] = p.type;
    this.swirl[i] = p.swirl; this.ctr[i3] = p.cx; this.ctr[i3 + 1] = p.cy; this.ctr[i3 + 2] = p.cz; this.attract[i] = p.attract; this.fadeIn[i] = p.fadeIn;
    this.size[i] = p.s0; this.alpha[i] = 0;
    return i;
  };
  ParticleSystem.prototype.update = function (dt) {
    const max = this.max;
    for (let i = 0; i < max; i++) {
      if (!this.alive[i]) continue;
      const age = (this.age[i] += dt), life = this.life[i];
      if (age >= life) { this.alive[i] = 0; this.count--; this.alpha[i] = 0; this.size[i] = 0; continue; }
      const i3 = i * 3;
      let vx = this.vel[i3], vy = this.vel[i3 + 1], vz = this.vel[i3 + 2];
      vy -= this.grav[i] * dt;
      const att = this.attract[i];
      if (att !== 0) {
        const dx = this.ctr[i3] - this.pos[i3], dy = this.ctr[i3 + 1] - this.pos[i3 + 1], dz = this.ctr[i3 + 2] - this.pos[i3 + 2];
        const d = Math.sqrt(dx * dx + dy * dy + dz * dz) + 0.15;
        const k = (att * dt) / d;
        vx += dx * k; vy += dy * k; vz += dz * k;
      }
      const dr = this.drag[i];
      if (dr > 0) { const f = Math.max(0, 1 - dr * dt); vx *= f; vy *= f; vz *= f; }
      const sw = this.swirl[i];
      let px = this.pos[i3] + vx * dt, py = this.pos[i3 + 1] + vy * dt, pz = this.pos[i3 + 2] + vz * dt;
      if (sw !== 0) {
        const cx = this.ctr[i3], cz = this.ctr[i3 + 2], a = sw * dt, ca = Math.cos(a), sa = Math.sin(a);
        const rx = px - cx, rz = pz - cz;
        px = cx + rx * ca - rz * sa; pz = cz + rx * sa + rz * ca;
      }
      this.vel[i3] = vx; this.vel[i3 + 1] = vy; this.vel[i3 + 2] = vz;
      this.pos[i3] = px; this.pos[i3 + 1] = py; this.pos[i3 + 2] = pz;
      const u = age / life;
      this.size[i] = this.s0[i] + (this.s1[i] - this.s0[i]) * u;
      this.col[i3] = this.c0[i3] + (this.c1[i3] - this.c0[i3]) * u;
      this.col[i3 + 1] = this.c0[i3 + 1] + (this.c1[i3 + 1] - this.c0[i3 + 1]) * u;
      this.col[i3 + 2] = this.c0[i3 + 2] + (this.c1[i3 + 2] - this.c0[i3 + 2]) * u;
      const fi = this.fadeIn[i];
      const ain = fi > 0 ? Math.min(1, u / fi) : 1;
      this.alpha[i] = this.a[i] * ain * (1 - u * u);
      this.rotA[i] += this.rotv[i] * dt;
    }
    const at = this.geo.attributes;
    at.position.needsUpdate = true; at.color.needsUpdate = true; at.size.needsUpdate = true; at.alpha.needsUpdate = true; at.rot.needsUpdate = true; at.tex.needsUpdate = true;
  };
  ParticleSystem.prototype.clear = function () { for (let i = 0; i < this.max; i++) { this.alive[i] = 0; this.alpha[i] = 0; this.size[i] = 0; } this.count = 0; };

  // Reusable particle template (call P() to get it reset). Never stored.
  const tpl = {
    reset() {
      this.x = this.y = this.z = 0; this.vx = this.vy = this.vz = 0; this.life = 1; this.s0 = 0.5; this.s1 = -1;
      this.r0 = this.g0 = this.b0 = 1; this.r1 = -1; this.g1 = this.b1 = 1; this.a = 1; this.grav = 0; this.drag = 0;
      this.rot = Math.random() * 6.283; this.rotv = 0; this.type = 0; this.swirl = 0; this.cx = this.cy = this.cz = 0; this.attract = 0; this.fadeIn = 0.06; this.blend = -1;
      return this;
    },
    at(x, y, z) { this.x = x; this.y = y; this.z = z; return this; },
    vel(x, y, z) { this.vx = x; this.vy = y; this.vz = z; return this; },
    col(c) { this.r0 = c.r; this.g0 = c.g; this.b0 = c.b; return this; },
    col1(c) { this.r1 = c.r; this.g1 = c.g; this.b1 = c.b; return this; },
    rgb(r, g, b) { this.r0 = r; this.g0 = g; this.b0 = b; return this; },
  };

  // ------------------------------------------------------------------ trails (ribbons)
  const TRAIL_SEG = 24;
  const TVERT = `
    attribute float along; varying float vA;
    void main(){ vA = along; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`;
  const TFRAG = `
    uniform vec3 uColor; uniform vec3 uCore; uniform float uOpacity; varying float vA;
    void main(){ float a = vA * vA * uOpacity * 0.85; gl_FragColor = vec4(mix(uColor * 1.3, uCore, pow(vA, 8.0) * 0.6), a); }`;
  function Trail(scene) {
    this.pts = new Float32Array(TRAIL_SEG * 3); this.n = 0;
    const g = new THREE.BufferGeometry();
    this.posArr = new Float32Array(TRAIL_SEG * 2 * 3);
    const along = new Float32Array(TRAIL_SEG * 2), idx = [];
    for (let i = 0; i < TRAIL_SEG; i++) { along[i * 2] = along[i * 2 + 1] = i / (TRAIL_SEG - 1); }
    for (let i = 0; i < TRAIL_SEG - 1; i++) { const a = i * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
    g.setAttribute('position', new THREE.BufferAttribute(this.posArr, 3).setUsage(THREE.DynamicDrawUsage));
    g.setAttribute('along', new THREE.BufferAttribute(along, 1));
    g.setIndex(idx);
    this.mat = new THREE.ShaderMaterial({ uniforms: { uColor: { value: new THREE.Color() }, uCore: { value: new THREE.Color(1, 1, 1) }, uOpacity: { value: 1 } },
      vertexShader: TVERT, fragmentShader: TFRAG, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide });
    this.mesh = new THREE.Mesh(g, this.mat); this.mesh.frustumCulled = false; this.mesh.visible = false; this.mesh.renderOrder = 3;
    scene.add(this.mesh);
    this.busy = false; this.width = 0.3; this.fade = 0; this.fading = false;
  }
  const _tv = new THREE.Vector3(), _td = new THREE.Vector3(), _tc = new THREE.Vector3(), _tn = new THREE.Vector3();
  Trail.prototype.start = function (x, y, z, color, width) {
    this.busy = true; this.n = 0; this.width = width; this.mat.uniforms.uColor.value.copy(color); this.mat.uniforms.uOpacity.value = 1; this.fading = false;
    for (let i = 0; i < TRAIL_SEG; i++) { this.pts[i * 3] = x; this.pts[i * 3 + 1] = y; this.pts[i * 3 + 2] = z; }
    this.mesh.visible = true;
  };
  Trail.prototype.push = function (x, y, z) {
    this.pts.copyWithin(0, 3);
    const k = (TRAIL_SEG - 1) * 3; this.pts[k] = x; this.pts[k + 1] = y; this.pts[k + 2] = z;
  };
  Trail.prototype.build = function (cam) {
    const P = this.pts, A = this.posArr;
    for (let i = 0; i < TRAIL_SEG; i++) {
      const i3 = i * 3, j = Math.min(TRAIL_SEG - 1, i + 1), h = Math.max(0, i - 1);
      _td.set(P[j * 3] - P[h * 3], P[j * 3 + 1] - P[h * 3 + 1], P[j * 3 + 2] - P[h * 3 + 2]);
      _tc.set(cam.position.x - P[i3], cam.position.y - P[i3 + 1], cam.position.z - P[i3 + 2]);
      _tn.crossVectors(_td, _tc);
      const l = _tn.length();
      if (l < 1e-5) _tn.set(0, 1, 0); else _tn.multiplyScalar(1 / l);
      const w = this.width * (i / (TRAIL_SEG - 1));
      A[i * 6] = P[i3] + _tn.x * w; A[i * 6 + 1] = P[i3 + 1] + _tn.y * w; A[i * 6 + 2] = P[i3 + 2] + _tn.z * w;
      A[i * 6 + 3] = P[i3] - _tn.x * w; A[i * 6 + 4] = P[i3 + 1] - _tn.y * w; A[i * 6 + 5] = P[i3 + 2] - _tn.z * w;
    }
    this.mesh.geometry.attributes.position.needsUpdate = true;
  };

  // ------------------------------------------------------------------ shader rigs
  const FRESNEL_V = `
    varying vec3 vN; varying vec3 vV; varying vec3 vP;
    void main(){ vec4 wp = modelMatrix * vec4(position,1.0); vP = position; vN = normalize(mat3(modelMatrix) * normal); vV = normalize(cameraPosition - wp.xyz); gl_Position = projectionMatrix * viewMatrix * wp; }`;
  const SHIELD_F = `
    uniform vec3 uColor; uniform float uOpacity; uniform float uTime; uniform float uFlash; uniform float uCrack; uniform float uHex; uniform float uMirror;
    varying vec3 vN; varying vec3 vV; varying vec3 vP;
    float h3(vec3 p){ return fract(sin(dot(p, vec3(127.1,311.7,74.7))) * 43758.5453); }
    void main(){
      float f = 1.0 - abs(dot(normalize(vN), normalize(vV)));
      float fr = pow(f, 2.2);
      // hex grid on the sphere
      vec2 uv = vec2(atan(vP.z, vP.x) * 2.6, vP.y * 4.5);
      vec2 r = vec2(1.0, 1.732); vec2 h = r * 0.5;
      vec2 a = mod(uv, r) - h; vec2 b = mod(uv - h, r) - h;
      vec2 gv = dot(a,a) < dot(b,b) ? a : b;
      float hx = smoothstep(0.42, 0.5, max(abs(gv.x), dot(abs(gv), normalize(vec2(1.0,1.732))))) * uHex;
      float wave = 0.5 + 0.5 * sin(vP.y * 8.0 - uTime * 4.0);
      // cracks: voronoi edges
      vec3 q = vP * 3.5; vec3 ip = floor(q); float d1 = 9.0, d2 = 9.0; float id = 0.0;
      for (int x=-1;x<=1;x++) for (int y=-1;y<=1;y++) for (int z=-1;z<=1;z++){ vec3 c = ip + vec3(x,y,z); vec3 o = c + vec3(h3(c), h3(c+3.1), h3(c+7.7)); float d = length(q - o); if (d < d1){ d2 = d1; d1 = d; id = h3(c+1.3);} else if (d < d2) d2 = d; }
      float edge = 1.0 - smoothstep(0.0, 0.08, d2 - d1);
      float crack = edge * step(id, uCrack) * step(0.01, uCrack);
      vec3 col = uColor * (0.1 + fr * 1.4 + hx * 0.7 + wave * 0.1) + vec3(1.0) * (uFlash * (0.5 + fr) + crack * 1.6);
      col += vec3(0.9,0.95,1.0) * uMirror * pow(1.0 - f, 6.0) * 0.6;
      float al = (0.06 + fr * 0.8 + hx * 0.25 + uFlash * 0.5 + crack) * uOpacity;
      gl_FragColor = vec4(col, al);
    }`;
  const BEAM_F = `
    uniform vec3 uColor; uniform float uOpacity; uniform float uTime;
    varying vec3 vN; varying vec3 vV; varying vec3 vP;
    void main(){
      float e = abs(dot(normalize(vN), normalize(vV)));
      float core = pow(e, 3.0);
      float stripes = 0.6 + 0.4 * sin(vP.y * 60.0 - uTime * 50.0 + atan(vP.z, vP.x) * 3.0);
      float ends = smoothstep(0.5, 0.42, abs(vP.y));
      vec3 col = mix(uColor * 1.4, vec3(1.0), core * 0.85) * (0.6 + 0.4 * stripes);
      gl_FragColor = vec4(col, (pow(e, 1.2) * 0.9 + 0.1) * uOpacity * ends);
    }`;
  const DISK_F = `
    uniform vec3 uColor; uniform vec3 uColor2; uniform float uOpacity; uniform float uTime;
    varying vec2 vUv;
    float n(vec2 p){ return fract(sin(dot(p, vec2(12.9898,78.233))) * 43758.5453); }
    void main(){
      vec2 p = vUv * 2.0 - 1.0; float r = length(p); float a = atan(p.y, p.x);
      if (r > 1.0 || r < 0.3) discard;
      float sw = a * 3.0 + uTime * 3.0 - r * 9.0;
      float bands = 0.55 + 0.45 * sin(sw * 2.0) * sin(sw * 0.5 + r * 20.0);
      float inner = smoothstep(1.0, 0.35, r);
      float edgeIn = smoothstep(0.3, 0.42, r);
      float dop = 0.65 + 0.35 * cos(a - 0.6);
      vec3 col = mix(uColor2, mix(uColor, vec3(1.0), pow(inner, 3.0)), inner) * bands * dop * 1.6;
      gl_FragColor = vec4(col, inner * edgeIn * uOpacity);
    }`;
  const UV_V = `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`;
  // the moving wave wall: plane 1x1 (x = width, y = height) curled forward
  // the wave: a camera-facing profile sheet (x = back..front, y = height) with a crest, a curling lip and foam
  const WAVE_V = `
    uniform float uTime; varying vec2 vUv;
    void main(){ vUv = uv; vec3 p = position; p.y += sin(uv.x * 7.0 - uTime * 4.0) * 0.015 * uv.y; gl_Position = projectionMatrix * modelViewMatrix * vec4(p,1.0); }`;
  const WAVE_F = `
    uniform vec3 uColor; uniform vec3 uColor2; uniform vec3 uFoam; uniform float uOpacity; uniform float uTime; uniform float uDir; varying vec2 vUv;
    float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
    float noise(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f); return mix(mix(hash(i), hash(i+vec2(1,0)), f.x), mix(hash(i+vec2(0,1)), hash(i+vec2(1,1)), f.x), f.y); }
    void main(){
      float x = uDir > 0.0 ? vUv.x : 1.0 - vUv.x; float y = vUv.y;
      float n = (noise(vec2(x * 9.0 - uTime * 3.0, uTime * 0.8)) - 0.5) * 0.08;
      float back = 0.2 + 0.74 * smoothstep(0.0, 0.82, x) + n;
      float face = 0.1 + (1.0 - x) / 0.13;
      float top = min(back, face);
      float inside = 1.0 - smoothstep(top - 0.025, top + 0.01, y);
      float lip = smoothstep(0.8, 0.95, x);
      float pocket = lip * smoothstep(0.42, 0.5, y) * (1.0 - smoothstep(0.7, 0.78, y)) * smoothstep(0.88, 0.93, x);
      vec3 col = mix(uColor2, uColor, smoothstep(0.0, 0.95, y));
      float streak = 0.5 + 0.5 * sin(x * 50.0 + y * 14.0 - uTime * 9.0);
      col += uColor * 0.18 * streak * smoothstep(0.5, 1.0, x);
      float foam = smoothstep(top - 0.12, top - 0.01, y) * (0.7 + 0.3 * noise(vec2(x * 30.0, y * 30.0 - uTime * 4.0)));
      foam = max(foam, lip * smoothstep(0.62, 0.9, y));
      col = mix(col, uFoam, clamp(foam, 0.0, 1.0));
      float a = inside * (1.0 - pocket * 0.9) * smoothstep(0.0, 0.06, x) * smoothstep(0.0, 0.04, y);
      gl_FragColor = vec4(col, a * uOpacity * (0.88 + foam * 0.12));
    }`;
  const FUNNEL_F = `
    uniform vec3 uColor; uniform vec3 uColor2; uniform float uOpacity; uniform float uTime; varying vec2 vUv;
    void main(){
      float s = sin(vUv.x * 6.2832 * 3.0 + vUv.y * 14.0 - uTime * 14.0);
      float s2 = sin(vUv.x * 6.2832 * 7.0 - vUv.y * 9.0 - uTime * 21.0);
      float band = smoothstep(0.1, 0.9, 0.5 + 0.35 * s + 0.25 * s2);
      float fade = smoothstep(0.0, 0.15, vUv.y) * smoothstep(1.0, 0.75, vUv.y);
      vec3 col = mix(uColor2, uColor, band);
      gl_FragColor = vec4(col, band * fade * uOpacity * 0.8);
    }`;

  function Rig(scene, geo, mat, renderOrder) {
    this.mesh = new THREE.Mesh(geo, mat); this.mat = mat; this.mesh.visible = false; this.mesh.frustumCulled = false;
    if (renderOrder) this.mesh.renderOrder = renderOrder;
    scene.add(this.mesh); this.busy = false;
  }

  // ------------------------------------------------------------------ the engine
  function VFX(scene, camera, opts) {
    G.init();
    this.scene = scene; this.camera = camera;
    this.atlas = new THREE.CanvasTexture(drawAtlas());
    this.atlas.minFilter = THREE.LinearMipmapLinearFilter;
    const big = (opts && opts.particles) || 6000;
    this.add = new ParticleSystem(scene, big, THREE.AdditiveBlending, this.atlas, 5);
    this.norm = new ParticleSystem(scene, Math.round(big * 0.35), THREE.NormalBlending, this.atlas, 4);
    this.T = T; this.TYPES = TYPES;
    this.budget = 1; // quality multiplier for emission counts
    // pools
    this.glow = []; this.solid = []; this.sprites = []; this.glowSprites = []; this.trails = []; this.lights = [];
    for (let i = 0; i < 140; i++) {
      const m = new THREE.Mesh(G.sphere, new THREE.MeshBasicMaterial({ transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false, toneMapped: false }));
      m.visible = false; m.renderOrder = 2; m.frustumCulled = false; scene.add(m); this.glow.push({ mesh: m, busy: false });
    }
    for (let i = 0; i < 120; i++) {
      const m = new THREE.Mesh(G.ico, new THREE.MeshStandardMaterial({ roughness: 0.6, metalness: 0.1, transparent: true }));
      m.visible = false; m.castShadow = true; m.frustumCulled = false; scene.add(m); this.solid.push({ mesh: m, busy: false });
    }
    for (let i = 0; i < 72; i++) {
      const s = new THREE.Sprite(new THREE.SpriteMaterial({ transparent: true, depthWrite: false, toneMapped: false }));
      s.visible = false; s.renderOrder = 6; scene.add(s); this.sprites.push({ mesh: s, busy: false });
    }
    for (let i = 0; i < 72; i++) {
      const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: U.glowTex(), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false, toneMapped: false }));
      s.visible = false; s.renderOrder = 5; scene.add(s); this.glowSprites.push({ mesh: s, busy: false });
    }
    for (let i = 0; i < 28; i++) this.trails.push(new Trail(scene));
    for (let i = 0; i < 4; i++) {
      const l = new THREE.PointLight(0xffffff, 0, 18, 2); l.visible = true; scene.add(l);
      this.lights.push({ light: l, t: 0, dur: 1, peak: 0, busy: false });
    }
    // rigs
    const mk = (n, fn) => { const a = []; for (let i = 0; i < n; i++) a.push(fn()); return a; };
    const shieldMat = () => new THREE.ShaderMaterial({ uniforms: { uColor: { value: new THREE.Color() }, uOpacity: { value: 1 }, uTime: { value: 0 }, uFlash: { value: 0 }, uCrack: { value: 0 }, uHex: { value: 1 }, uMirror: { value: 0 } },
      vertexShader: FRESNEL_V, fragmentShader: SHIELD_F, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide });
    this.shields = mk(4, () => new Rig(scene, G.ico1Hi || (G.ico1Hi = new THREE.SphereGeometry(1, 40, 28)), shieldMat(), 7));
    const beamMat = () => new THREE.ShaderMaterial({ uniforms: { uColor: { value: new THREE.Color() }, uOpacity: { value: 1 }, uTime: { value: 0 } },
      vertexShader: FRESNEL_V, fragmentShader: BEAM_F, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending });
    G.beamGeo = G.beamGeo || new THREE.CylinderGeometry(1, 1, 1, 24, 24, true);
    this.beams = mk(6, () => new Rig(scene, G.beamGeo, beamMat(), 6));
    const diskMat = () => new THREE.ShaderMaterial({ uniforms: { uColor: { value: new THREE.Color() }, uColor2: { value: new THREE.Color() }, uOpacity: { value: 1 }, uTime: { value: 0 } },
      vertexShader: UV_V, fragmentShader: DISK_F, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide });
    this.disks = mk(6, () => new Rig(scene, G.plane, diskMat(), 6));
    G.waveGeo = G.waveGeo || new THREE.PlaneGeometry(1, 1, 32, 16);
    const waveMat = () => new THREE.ShaderMaterial({ uniforms: { uColor: { value: new THREE.Color() }, uColor2: { value: new THREE.Color() }, uFoam: { value: new THREE.Color() }, uOpacity: { value: 1 }, uTime: { value: 0 }, uDir: { value: 1 } },
      vertexShader: WAVE_V, fragmentShader: WAVE_F, transparent: true, depthWrite: false, side: THREE.DoubleSide });
    this.waves = mk(6, () => new Rig(scene, G.waveGeo, waveMat(), 4));
    if (!G.funnelGeo) { G.funnelGeo = new THREE.CylinderGeometry(1, 0.18, 1, 32, 16, true); G.funnelGeo.translate(0, 0.5, 0); }
    const funnelMat = () => new THREE.ShaderMaterial({ uniforms: { uColor: { value: new THREE.Color() }, uColor2: { value: new THREE.Color() }, uOpacity: { value: 1 }, uTime: { value: 0 } },
      vertexShader: UV_V, fragmentShader: FUNNEL_F, transparent: true, depthWrite: false, side: THREE.DoubleSide });
    this.funnels = mk(3, () => new Rig(scene, G.funnelGeo, funnelMat(), 4));
    this.blackSpheres = mk(3, () => new Rig(scene, G.sphere, new THREE.MeshBasicMaterial({ color: 0x000000, fog: false }), 5));
    this.darkSprites = [];
    for (let i = 0; i < 4; i++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: U.glowTex(), color: 0x000000, transparent: true, depthWrite: false, fog: false })); s.visible = false; s.renderOrder = 1; scene.add(s); this.darkSprites.push({ mesh: s, busy: false }); }
    // sigil textures
    this.tex = {
      circle: sigilCircle(), clock: sigilClock(), crack: crackTex(), curse: sigilCurse(), spiral: sigilSpiral(), portal: portalTex(),
    };
    this.actors = [];
    this.time = 0;
  }
  const _p = Object.create(tpl);
  VFX.prototype.P = function () { return _p.reset(); };
  VFX.prototype.spawn = function (p) {
    const norm = p.blend === 1 || (p.blend === -1 && NORMAL_TYPES[TYPES[p.type]]);
    if (norm && p.type === T.dust) p.a *= 0.6;
    return (norm ? this.norm : this.add).spawn(p);
  };
  VFX.prototype.setBudget = function (b) { this.budget = b; this.add.limit = Math.round(this.add.max * Math.min(1, b)); this.norm.limit = Math.round(this.norm.max * Math.min(1, b)); };
  VFX.prototype.n = function (count) { return Math.max(1, Math.round(count * this.budget)); };

  function acquire(pool) { for (let i = 0; i < pool.length; i++) if (!pool[i].busy) { pool[i].busy = true; return pool[i]; } return null; }
  VFX.prototype.glowMesh = function (geo, color, opacity) {
    const it = acquire(this.glow); if (!it) return null;
    const m = it.mesh; m.geometry = geo || G.sphere; m.visible = true; m.position.set(0, 0, 0); m.rotation.set(0, 0, 0); m.scale.set(1, 1, 1); m.quaternion.identity();
    m.material.color.copy(color); m.material.opacity = opacity == null ? 1 : opacity; m.material.map = null; m.material.needsUpdate = false;
    if (m.material._hadMap) { m.material.needsUpdate = true; m.material._hadMap = false; }
    m._item = it; return m;
  };
  VFX.prototype.glowMap = function (m, tex) { if (!m) return; m.material.map = tex; m.material.needsUpdate = true; m.material._hadMap = true; };
  VFX.prototype.solidMesh = function (geo, color, opts) {
    const it = acquire(this.solid); if (!it) return null;
    const m = it.mesh, mat = m.material; m.geometry = geo || G.ico; m.visible = true; m.position.set(0, 0, 0); m.rotation.set(0, 0, 0); m.scale.set(1, 1, 1);
    mat.color.copy(color); mat.emissive.setRGB(0, 0, 0); mat.emissiveIntensity = 1; mat.roughness = 0.6; mat.metalness = 0.1; mat.opacity = 1; mat.flatShading = false;
    if (opts) { if (opts.emissive) mat.emissive.copy(opts.emissive); if (opts.ei != null) mat.emissiveIntensity = opts.ei; if (opts.rough != null) mat.roughness = opts.rough; if (opts.metal != null) mat.metalness = opts.metal; if (opts.opacity != null) mat.opacity = opts.opacity; }
    m._item = it; return m;
  };
  VFX.prototype.sprite = function (tex, size, opacity) {
    const it = acquire(this.sprites); if (!it) return null;
    const s = it.mesh; s.visible = true; s.material.map = tex; s.material.opacity = opacity == null ? 1 : opacity; s.material.rotation = 0; s.material.color.setRGB(1, 1, 1);
    s.material.needsUpdate = true; s.scale.set(size, size, 1); s.position.set(0, 0, 0); s._item = it; return s;
  };
  VFX.prototype.glowSprite = function (color, size, opacity) {
    const it = acquire(this.glowSprites); if (!it) return null;
    const s = it.mesh; s.visible = true; s.material.color.copy(color); s.material.opacity = opacity == null ? 1 : opacity; s.scale.set(size, size, 1); s.position.set(0, 0, 0); s._item = it; return s;
  };
  VFX.prototype.darkSprite = function (size) {
    const it = acquire(this.darkSprites); if (!it) return null;
    const s = it.mesh; s.visible = true; s.scale.set(size, size, 1); s.material.opacity = 0.7; s._item = it; return s;
  };
  VFX.prototype.free = function (m) { if (!m || !m._item) return; m.visible = false; if (m.parent !== this.scene) this.scene.add(m); m._item.busy = false; m._item = null; };
  VFX.prototype.trail = function (x, y, z, color, width) { const t = acquire(this.trails); if (!t) return null; t.start(x, y, z, color, width); return t; };
  VFX.prototype.freeTrail = function (t) { if (!t) return; t.busy = false; t.mesh.visible = false; };
  VFX.prototype.rig = function (pool) { const r = acquire(pool); if (!r) return null; r.mesh.visible = true; r.mesh.position.set(0, 0, 0); r.mesh.rotation.set(0, 0, 0); r.mesh.scale.set(1, 1, 1); return r; };
  VFX.prototype.freeRig = function (r) { if (!r) return; r.busy = false; r.mesh.visible = false; };
  VFX.prototype.flash = function (x, y, z, color, intensity, dur) {
    let best = this.lights[0];
    for (const l of this.lights) { if (!l.busy) { best = l; break; } if (l.t / l.dur > best.t / best.dur) best = l; }
    best.busy = true; best.light.position.set(x, y, z); best.light.color.copy(color); intensity = Math.min(3.2, intensity * 0.6); best.peak = intensity; best.t = 0; best.dur = dur || 0.4; best.light.intensity = intensity;
  };
  VFX.prototype.addActor = function (a) { this.actors.push(a); return a; };

  VFX.prototype.update = function (dt, time) {
    this.time = time;
    for (let i = this.actors.length - 1; i >= 0; i--) {
      const a = this.actors[i];
      let alive = false;
      try { alive = a.update(dt); } catch (e) { console.error('[tower] effect error', e); alive = false; }
      if (!alive) { try { a.dispose && a.dispose(); } catch (e) { console.error(e); } this.actors.splice(i, 1); }
    }
    this.add.update(dt); this.norm.update(dt);
    for (const l of this.lights) {
      if (!l.busy) continue;
      l.t += dt; const u = l.t / l.dur;
      if (u >= 1) { l.busy = false; l.light.intensity = 0; } else l.light.intensity = l.peak * (1 - u) * (1 - u);
    }
    for (const t of this.trails) if (t.busy) t.build(this.camera);
    for (const s of this.shields) if (s.busy) s.mat.uniforms.uTime.value = time;
    for (const s of this.beams) if (s.busy) s.mat.uniforms.uTime.value = time;
    for (const s of this.disks) if (s.busy) s.mat.uniforms.uTime.value = time;
    for (const s of this.waves) if (s.busy) s.mat.uniforms.uTime.value = time;
    for (const s of this.funnels) if (s.busy) s.mat.uniforms.uTime.value = time;
  };
  VFX.prototype.clear = function () {
    for (const a of this.actors) { try { a.dispose && a.dispose(); } catch (e) { /* ignore */ } }
    this.actors.length = 0;
    this.add.clear(); this.norm.clear();
  };
  VFX.prototype.setScale = function (heightPx, fovDeg) { const s = heightPx / (2 * Math.tan((fovDeg * Math.PI) / 360)); this.add.mat.uniforms.uScale.value = s; this.norm.mat.uniforms.uScale.value = s; };
  VFX.prototype.stats = function () {
    const busy = (p) => p.filter((x) => x.busy).length;
    return { particles: this.add.count + this.norm.count, actors: this.actors.length, glow: busy(this.glow), solid: busy(this.solid), sprites: busy(this.sprites), glowSprites: busy(this.glowSprites), trails: busy(this.trails),
      shields: busy(this.shields), beams: busy(this.beams), disks: busy(this.disks), waves: busy(this.waves), funnels: busy(this.funnels), emoji: U.emojiCount() };
  };

  // ------------------------------------------------------------------ sigil textures
  function sigilCircle() {
    return U.canvasTex(512, 512, (g, w) => {
      const c = w / 2; g.strokeStyle = '#fff'; g.fillStyle = '#fff'; g.shadowColor = '#fff'; g.shadowBlur = 10;
      g.lineWidth = 8; g.beginPath(); g.arc(c, c, 240, 0, Math.PI * 2); g.stroke();
      g.lineWidth = 4; g.beginPath(); g.arc(c, c, 214, 0, Math.PI * 2); g.stroke();
      g.beginPath(); g.arc(c, c, 120, 0, Math.PI * 2); g.stroke();
      g.lineWidth = 5; g.beginPath();
      for (let k = 0; k <= 6; k++) { const a = -Math.PI / 2 + (k * 2 * Math.PI * 2) / 6; g.lineTo(c + Math.cos(a) * 212, c + Math.sin(a) * 212); }
      g.stroke(); g.beginPath();
      for (let k = 0; k <= 6; k++) { const a = Math.PI / 2 + (k * 2 * Math.PI * 2) / 6; g.lineTo(c + Math.cos(a) * 212, c + Math.sin(a) * 212); } g.stroke();
      g.font = 'bold 26px serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
      const runes = 'ᚠᚢᚦᚨᚱᚲᚷᚹᚺᚾᛁᛃᛇᛈᛉᛊᛏᛒᛖᛗᛚᛜᛞᛟ';
      for (let k = 0; k < 24; k++) { const a = (k / 24) * Math.PI * 2; g.save(); g.translate(c + Math.cos(a) * 227, c + Math.sin(a) * 227); g.rotate(a + Math.PI / 2); g.fillText(runes[k], 0, 0); g.restore(); }
      for (let k = 0; k < 6; k++) { const a = (k / 6) * Math.PI * 2; g.beginPath(); g.arc(c + Math.cos(a) * 120, c + Math.sin(a) * 120, 18, 0, Math.PI * 2); g.stroke(); }
    });
  }
  function sigilClock() {
    return U.canvasTex(512, 512, (g, w) => {
      const c = w / 2; g.strokeStyle = '#fff'; g.fillStyle = '#fff'; g.shadowColor = '#fff'; g.shadowBlur = 12;
      g.lineWidth = 10; g.beginPath(); g.arc(c, c, 236, 0, Math.PI * 2); g.stroke();
      g.lineWidth = 3; g.beginPath(); g.arc(c, c, 200, 0, Math.PI * 2); g.stroke();
      g.font = 'bold 46px serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
      const nums = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];
      for (let k = 0; k < 12; k++) { const a = -Math.PI / 2 + (k / 12) * Math.PI * 2; g.fillText(nums[k], c + Math.cos(a) * 160, c + Math.sin(a) * 160); }
      for (let k = 0; k < 60; k++) { const a = (k / 60) * Math.PI * 2, l = k % 5 ? 8 : 20; g.lineWidth = k % 5 ? 3 : 6; g.beginPath(); g.moveTo(c + Math.cos(a) * 220, c + Math.sin(a) * 220); g.lineTo(c + Math.cos(a) * (220 - l), c + Math.sin(a) * (220 - l)); g.stroke(); }
    });
  }
  function crackTex() {
    return U.canvasTex(512, 512, (g, w) => {
      const c = w / 2, r = U.rng(99); g.strokeStyle = '#fff'; g.shadowColor = '#fff'; g.shadowBlur = 14; g.lineCap = 'round';
      const branch = (x, y, a, len, wdt, depth) => {
        if (depth > 4 || len < 8) return;
        let px = x, py = y; g.lineWidth = wdt; g.beginPath(); g.moveTo(x, y);
        const steps = 5;
        for (let s = 0; s < steps; s++) { a += (r() - 0.5) * 0.7; px += Math.cos(a) * (len / steps); py += Math.sin(a) * (len / steps); g.lineTo(px, py); }
        g.stroke();
        branch(px, py, a + (r() - 0.5) * 1.2, len * 0.7, wdt * 0.65, depth + 1);
        if (r() < 0.6) branch(px, py, a + (r() - 0.5) * 2, len * 0.55, wdt * 0.55, depth + 1);
      };
      for (let k = 0; k < 9; k++) branch(c, c, (k / 9) * Math.PI * 2 + r() * 0.4, 90 + r() * 40, 9, 0);
      const gr = g.createRadialGradient(c, c, 0, c, c, 60); gr.addColorStop(0, 'rgba(255,255,255,0.9)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, w, w);
    });
  }
  function sigilCurse() {
    return U.canvasTex(512, 512, (g, w) => {
      const c = w / 2; g.strokeStyle = '#fff'; g.fillStyle = '#fff'; g.shadowColor = '#fff'; g.shadowBlur = 14;
      g.lineWidth = 7; g.beginPath(); g.arc(c, c, 236, 0, Math.PI * 2); g.stroke();
      // an eye in a triangle with spikes
      g.lineWidth = 6; g.beginPath(); for (let k = 0; k <= 3; k++) { const a = -Math.PI / 2 + (k / 3) * Math.PI * 2; g.lineTo(c + Math.cos(a) * 200, c + Math.sin(a) * 200); } g.stroke();
      g.beginPath(); g.ellipse(c, c + 20, 80, 42, 0, 0, Math.PI * 2); g.stroke();
      g.beginPath(); g.arc(c, c + 20, 24, 0, Math.PI * 2); g.fill();
      for (let k = 0; k < 16; k++) { const a = (k / 16) * Math.PI * 2; g.beginPath(); g.moveTo(c + Math.cos(a) * 236, c + Math.sin(a) * 236); g.lineTo(c + Math.cos(a + 0.1) * 210, c + Math.sin(a + 0.1) * 210); g.lineTo(c + Math.cos(a + 0.2) * 236, c + Math.sin(a + 0.2) * 236); g.stroke(); }
    });
  }
  function sigilSpiral() {
    return U.canvasTex(512, 512, (g, w) => {
      const c = w / 2; g.strokeStyle = '#fff'; g.shadowColor = '#fff'; g.shadowBlur = 10; g.lineWidth = 10; g.lineCap = 'round';
      for (let arm = 0; arm < 3; arm++) { g.beginPath(); for (let k = 0; k < 120; k++) { const t = k / 120, a = arm * 2.094 + t * 9, r = 20 + t * 220; g.lineTo(c + Math.cos(a) * r, c + Math.sin(a) * r); } g.stroke(); }
    });
  }
  function portalTex() {
    return U.canvasTex(256, 256, (g, w) => {
      const c = w / 2; const gr = g.createRadialGradient(c, c, 20, c, c, 126);
      gr.addColorStop(0, 'rgba(255,255,255,0)'); gr.addColorStop(0.6, 'rgba(255,255,255,0.25)'); gr.addColorStop(0.88, 'rgba(255,255,255,1)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
      g.fillStyle = gr; g.fillRect(0, 0, w, w);
    });
  }

  TOA.VFX = VFX;
  TOA.PT = T;
})();
