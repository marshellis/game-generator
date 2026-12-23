// How the moves look: glove trails, swooshes, impacts, your face shield, and the marker that shows where a punch is going. Only draws: rules.js decides.
import { T, glow } from "../kit/view.js";
import { Effects, flame } from "../effects.js";
const rnd = (a, b) => a + Math.random() * (b - a), clamp = (v, a, b) => Math.max(a, Math.min(b, v)), V = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z);
/** The look of each speed: slow, good, fast, lightning. */
export const HEAT = [{ c: 0xb8c4d8, two: 0xffffff }, { c: 0xffd040, two: 0xffffff }, { c: 0xff6a18, two: 0xffe060 }, { c: 0x38b0ff, two: 0xffffff }];
const FOE = { jab: 0x40a0ff, hook: 0xff3a30, slam: 0xffc020 };

/** A streak of light that follows a point. Fast = long and bright, still = nothing. */
class Ribbon {
  constructor(parent, n = 16) { this.n = n; this.p = Array.from({ length: n }, () => V()); this.a = new Float32Array(n); this.pos = new Float32Array(n * 6); this.col = new Float32Array(n * 6); const g = this.g = new T.BufferGeometry(), idx = []; for (let i = 0; i < n - 1; i++) idx.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2); g.setIndex(idx); g.setAttribute("position", new T.BufferAttribute(this.pos, 3)); g.setAttribute("color", new T.BufferAttribute(this.col, 3)); this.m = new T.Mesh(g, new T.MeshBasicMaterial({ vertexColors: true, transparent: true, depthWrite: false, blending: T.AdditiveBlending, side: T.DoubleSide, fog: false })); this.m.frustumCulled = false; parent.add(this.m); this.c = new T.Color(); this.d = V(); this.s = V(); this.age = 0; }
  /** at = where it is now, k = how bright (0 to 1), eye = where the camera is, in the same space. */
  move(dt, at, k, color, width, eye) {
    this.age += dt; const step = this.age > 0.014; if (step) { this.age = 0; const last = this.p.pop(); this.p.unshift(last); for (let i = this.n - 1; i > 0; i--) this.a[i] = this.a[i - 1] * 0.94; } this.p[0].copy(at); this.a[0] = k; this.c.set(color); let any = false;
    for (let i = 0; i < this.n; i++) { const p = this.p[i], q = this.p[Math.min(this.n - 1, i + 1)], b = this.p[Math.max(0, i - 1)], f = 1 - i / (this.n - 1), w = width * f ** 0.7, j = i * 6, a = this.a[i] * f * f; if (a > 0.01) any = true; this.d.subVectors(b, q); this.s.subVectors(p, eye).cross(this.d); const l = this.s.length(); this.s.multiplyScalar(l > 1e-6 ? w / l : 0); this.pos[j] = p.x + this.s.x; this.pos[j + 1] = p.y + this.s.y; this.pos[j + 2] = p.z + this.s.z; this.pos[j + 3] = p.x - this.s.x; this.pos[j + 4] = p.y - this.s.y; this.pos[j + 5] = p.z - this.s.z; for (const o of [0, 3]) { this.col[j + o] = this.c.r * a; this.col[j + o + 1] = this.c.g * a; this.col[j + o + 2] = this.c.b * a; } }
    this.m.visible = any; this.g.attributes.position.needsUpdate = this.g.attributes.color.needsUpdate = true;
  }
}

const HEX = "float hex(vec2 p){ vec2 a=vec2(1.,1.732),h=a*.5,u=mod(p,a)-h,v=mod(p-h,a)-h,g=abs(dot(u,u)<dot(v,v)?u:v); return .5-max(dot(g,a*.5),g.x); }";
const NOFOG = { transparent: true, depthWrite: false, depthTest: false, fog: false, blending: T.AdditiveBlending, side: T.DoubleSide };
const canvas = (n, draw) => { const c = document.createElement("canvas"); c.width = c.height = n; const g = c.getContext("2d"); g.translate(n / 2, n / 2); draw(g, n / 2); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; return t; };

export class Moves {
  constructor(scene, cam) {
    this.s = scene; this.c = cam; this.fx = new Effects({ scene, cam }); this.trails = [0, 1].map(() => new Ribbon(cam)); this.foeTrails = [0, 1].map(() => new Ribbon(scene)); this.ZERO = V(); this.t = 0; this.v = V();
    // your shield: a curved wall of light in front of your gloves
    this.shield = new T.Mesh(new T.PlaneGeometry(2.4, 2, 24, 16), new T.ShaderMaterial({ ...NOFOG, blending: T.NormalBlending, uniforms: { t: { value: 0 }, k: { value: 0 }, o: { value: new T.Vector2() }, s: { value: 1 }, c: { value: new T.Color(0x1f8cff) }, h: { value: new T.Vector3(0, 0, 1) } },
      vertexShader: "varying vec2 q; void main(){ q=position.xy; vec3 p=position; p.z+=dot(q,q)*.34; gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.); }",
      fragmentShader: `uniform float t,k,s; uniform vec2 o; uniform vec3 c,h; varying vec2 q; ${HEX}
        void main(){ vec2 p=(q-o)/s; float r=length(p*vec2(1.,1.12)); float e=smoothstep(.1,.015,hex(q*8.5)), rim=smoothstep(.74,.95,r)*(1.-smoothstep(.95,1.,r)), in1=1.-smoothstep(.93,1.,r);
          float sh=.5+.5*sin(r*13.-t*6.), d=length(q-h.xy), age=h.z, ring=exp(-pow((d-age*1.9)*8.,2.))*(1.-age), flash=exp(-d*d*9.)*(1.-age)*(1.-age);
          float a=k*(rim*.62+in1*(.05+.1*r*r+e*(.13+.22*sh*r)))+in1*k*(ring*(.35+.5*e)+flash*.55); vec3 col=mix(c,vec3(.85,.97,1.),clamp(e*.45+ring*.6+flash*.7+smoothstep(.95,1.,r)*.5,0.,1.)); gl_FragColor=vec4(col,clamp(a,0.,1.)); 
          #include <colorspace_fragment>
        }` })); this.shield.position.z = -1.02; this.shield.renderOrder = 5; cam.add(this.shield); this.up = [0, 0]; this.hitAge = 1;
    // the marker: red = it will hit you, blue = your shield has it, green = you are out of the way
    this.mark = new T.Mesh(new T.PlaneGeometry(2.6, 2.6), new T.ShaderMaterial({ ...NOFOG, blending: T.NormalBlending, uniforms: { t: { value: 0 }, k: { value: 0 }, near: { value: 0 }, kind: { value: 0 }, c: { value: new T.Color() } }, vertexShader: "varying vec2 q; void main(){ q=position.xy; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",
      fragmentShader: `uniform float t,k,near,kind; uniform vec3 c; varying vec2 q;
        void main(){ float a=0.; if(kind<.5){ float r=length(q),w=mix(.5,.17,near); a=smoothstep(.022,.006,abs(r-w))+smoothstep(.016,.004,abs(r-.17))*.7+step(r,.17)*.12; float n=atan(q.y,q.x)+t*1.4; a+=smoothstep(.05,.02,abs(r-w-.05))*step(.82,cos(n*4.)); }
          else if(kind<1.5){ float w=mix(.5,.17,near); a=(smoothstep(.02,.005,abs(abs(q.y)-w))+step(abs(q.y),w)*(.07+.1*step(.6,sin(q.x*16.-t*16.))))*smoothstep(1.25,.5,abs(q.x)); }
          else { float w=mix(.5,.2,near); a=(smoothstep(.02,.005,abs(abs(q.x)-w))+step(abs(q.x),w)*(.07+.12*step(.6,sin(q.y*16.+t*16.))))*smoothstep(1.25,.5,abs(q.y)); } gl_FragColor=vec4(c,a*k);
          #include <colorspace_fragment>
        }` })); this.mark.renderOrder = 4; scene.add(this.mark);
    this.boom = canvas(256, (g, R) => { for (const [k, col] of [[1, "#fff"], [0.72, "rgba(255,255,255,.55)"]]) { g.fillStyle = col; g.globalCompositeOperation = k === 1 ? "source-over" : "destination-out"; g.beginPath(); for (let i = 0; i < 28; i++) { const a = (i / 28) * 6.2832, r = R * k * (i % 2 ? 0.52 : [1, 0.8, 0.92, 0.74][(i / 2) % 4]); g.lineTo(Math.cos(a) * r, Math.sin(a) * r); } g.fill(); } });
    this.lines = canvas(256, (g, R) => { g.fillStyle = "#fff"; for (let i = 0; i < 26; i++) { g.save(); g.rotate(i * 0.2417 + (i % 3) * 0.05); g.beginPath(); g.moveTo(R * (0.45 + (i % 4) * 0.09), 0); g.lineTo(R * 0.98, -R * 0.014); g.lineTo(R * 0.98, R * 0.014); g.fill(); g.restore(); } });
  }
  sprite(map, color, p, size, life, grow = 0.5, { k: bright = 0.75, solid = false } = {}) { const m = new T.Sprite(new T.SpriteMaterial({ map, color, transparent: true, depthWrite: false, depthTest: false, blending: solid ? T.NormalBlending : T.AdditiveBlending, fog: false, rotation: rnd(0, 6) })); m.position.copy(p); m.renderOrder = 6; this.fx.add(m, life, (k) => { m.scale.setScalar(size * (1 - grow + grow * (1 - (1 - k) ** 3))); m.material.opacity = bright * (this.fx.calm ? 0.4 : 1) * (1 - k) ** 1.2; }); return m; }
  /** A thin ring that races outwards and never hides who you are fighting. */
  ring(p, color, size, life = 0.3, wait = 0) { const m = new T.Mesh((Moves.thin ??= new T.RingGeometry(0.94, 1, 56)), this.fx.basic(color, 0.8, { blending: T.NormalBlending, depthTest: false })); m.position.copy(p); m.lookAt(this.c.position); m.renderOrder = 6; this.fx.add(m, life, (k) => { m.scale.setScalar(size * (0.15 + 0.85 * (1 - (1 - k) ** 3))); m.material.opacity = 0.8 * (1 - k); }, wait); }
  /** A curved blade of light: across for a hook, rising for an uppercut. */
  swoosh(p, kind, side, color, size, life = 0.3) {
    const m = new T.Mesh((Moves.arc ??= new T.RingGeometry(0.55, 1, 48, 3, 0, 2.7)), new T.ShaderMaterial({ ...NOFOG, uniforms: { k: { value: 0 }, c: { value: new T.Color(color) } }, vertexShader: "varying vec2 q; void main(){ q=position.xy; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }", fragmentShader: "uniform float k; uniform vec3 c; varying vec2 q; void main(){ float a=atan(q.y,q.x)/2.7,r=(length(q)-.55)/.45,head=k*1.7,b=head-a; float w=sin(clamp(a,0.,1.)*3.1416); float f=step(0.,b)*exp(-b*3.4)*smoothstep(1.-w*.95,1.,r)*(1.-smoothstep(.75,1.,k)); gl_FragColor=vec4(mix(c,vec3(1.),smoothstep(.72,1.,r)*exp(-b*5.)),f*1.4); \n#include <colorspace_fragment>\n }" }));
    m.position.copy(p); m.scale.set(size, size, 1); if (kind === "uppercut") { m.rotation.z = -1.35; m.scale.x *= -side; if (side < 0) m.rotation.z = -1.35; else m.rotation.z = 1.35; } else { m.rotation.x = -1.0; m.scale.x *= side; m.rotation.z = side * 0.2; } m.renderOrder = 6; this.fx.add(m, life, (k) => { m.material.uniforms.k.value = k; });
  }
  /** Your punch lands. power as in rules.js, grade 0 to 3. */
  impact(p, kind, side, g, { blocked, gold }) {
    const h = HEAT[g], q = this.v.copy(p), F = this.fx; if (blocked) { this.ring(q, 0xa0c8ff, 0.3, 0.2); this.sprite(this.lines, 0xc0d8ff, q, 0.7, 0.2); F.chunks(q, [0xc0d8f0], 4, 3, 0.02); return; }
    const c = gold ? 0xffc020 : h.c, size = gold ? 1.6 : 0.5 + g * 0.24; this.sprite(this.boom, c, q, size, 0.15 + g * 0.045, 0.4, { solid: true, k: 0.92 }); this.sprite(this.lines, h.two, q, size * 1.9, 0.2 + g * 0.05, 0.7); F.pop(q, c, size * 0.45, 0.16); this.ring(q, c, size * 0.75, 0.3); if (g > 1 || gold) this.ring(q, 0xffffff, size * 1.05, 0.4, 0.05); if (g > 2 || gold) { F.wave(V(p.x, 0.02, p.z), c, 3.2, 0.55); for (let i = 0; i < 5; i++) this.bolt(q, c, 0.5 + g * 0.12); }
    F.chunks(q, g > 1 ? [h.c, h.two, 0xffffff] : [0xbfe6ff, 0xffffff], 5 + g * 5, 2.4 + g * 1.2, 0.022 + g * 0.004); // sweat and sparks
    if (kind !== "straight") this.swoosh(q, kind, side, c, kind === "uppercut" ? 0.62 + g * 0.13 : 0.66 + g * 0.13, 0.34); else for (let i = 0; i < 1 + g; i++) this.ring(V(p.x, p.y, p.z + 0.25 + i * 0.22), c, 0.2 + i * 0.05, 0.26, i * 0.03);
  }
  /** A jagged spark. */
  bolt(p, color, len) { const a = rnd(0, 6.28), n = 7, v = []; let x = 0, y = 0; const pts = [[0, 0]]; for (let i = 1; i <= n; i++) { x = (Math.cos(a) * len * i) / n + rnd(-0.09, 0.09); y = (Math.sin(a) * len * i) / n + rnd(-0.09, 0.09); pts.push([x, y]); } for (let i = 0; i < n; i++) { const [ax, ay] = pts[i], [bx, by] = pts[i + 1], d = Math.hypot(bx - ax, by - ay) || 1, w = 0.02 * (1 - i / n) + 0.004, nx = (-(by - ay) / d) * w, ny = ((bx - ax) / d) * w; v.push(ax + nx, ay + ny, 0, ax - nx, ay - ny, 0, bx + nx, by + ny, 0, ax - nx, ay - ny, 0, bx - nx, by - ny, 0, bx + nx, by + ny, 0); } const g = new T.BufferGeometry(); g.setAttribute("position", new T.Float32BufferAttribute(v, 3)); const m = new T.Mesh(g, this.fx.basic(0xffffff, 1)); m.material.color.set(color).lerp(new T.Color(0xffffff), 0.5); m.position.copy(p); m.renderOrder = 7; this.fx.add(m, 0.2, (k) => { m.material.opacity = 1 - k; m.visible = Math.random() > k * 0.6; if (k > 0.99) g.dispose(); }); }
  /** Their punch meets your shield, at a spot on the screen side it came from. */
  block(x, y, heavy) { this.shield.material.uniforms.h.value.set(x, y, 0); this.hitAge = 0; const p = this.c.localToWorld(V(x, y, -1.05)); this.fx.pop(p, 0x50a8ff, heavy ? 0.7 : 0.4, 0.2); this.fx.chunks(p, [0xbfe8ff, 0x5cc8ff, 0xffffff], heavy ? 16 : 9, 2.6, 0.02); this.sprite(this.lines, 0x9fdcff, p, heavy ? 1.3 : 0.9, 0.2, 0.7); }
  slam(x) { const p = V(x, 0.05, 1); this.fx.wave(p, 0xffc020, 3.4, 0.5); this.fx.wave(p, 0xffffff, 2.2, 0.5, true, 0.08); this.fx.puff(p, 7, 0.7, 0xb8a890, 0.6, 0.9); this.fx.chunks(p, [0xb09070, 0x806040, 0xffc040], 14, 4, 0.05); this.fx.scorch(p, 0.8); }
  /** It missed! Air rushes past you on the other side. */
  whoosh(kind, x) { for (let i = 0; i < 9; i++) { const m = new T.Mesh((Moves.streak ??= new T.BoxGeometry(0.008, 0.008, 1)), this.fx.basic(0x9dffd0, 0.8)), px = kind === "hook" ? rnd(-0.7, 0.7) : x + rnd(-0.2, 0.2), py = kind === "hook" ? 1.78 + rnd(-0.1, 0.14) : 1.6 + rnd(-0.25, 0.25); m.position.set(px, py, rnd(-0.4, 0.6)); if (kind === "hook") m.rotation.y = 1.57; this.fx.add(m, 0.32, (k) => { if (kind === "hook") m.position.x = px + (k - 0.5) * 2.4; else m.position.z = k * 3 - 0.6; m.scale.z = 0.3 + k; m.material.opacity = 0.8 * (1 - k); }, i * 0.012); } }

  /** Every frame. o = { fists, speed: [..], heat: [..], covers: [l, r], at: marker or null, foe, strike: move name or null } */
  frame(dt, o) {
    this.t += dt; this.fx.update(dt); const e = (v, to, r) => v + (to - v) * (1 - Math.exp(-dt * r));
    o.fists.forEach((f, i) => { const g = o.heat[i], k = f.visible ? clamp((o.speed[i] - 1.1) / 3, 0, 1) : 0; this.trails[i].move(dt, f.position, k * (0.5 + g * 0.18), HEAT[g].c, 0.07 + g * 0.022, this.ZERO); });
    const u = this.shield.material.uniforms, on = o.covers.map((c, i) => (this.up[i] = e(this.up[i], c, c > this.up[i] ? 26 : 12))), sum = on[0] + on[1]; this.hitAge = Math.min(1, this.hitAge + dt * 2.6); u.t.value = this.t; u.k.value = clamp(sum * 0.75, 0, 1) * (o.dim ?? 1); u.h.value.z = this.hitAge; u.s.value = (0.4 + 0.42 * clamp(sum / 1.7, 0, 1)) * (1 + Math.sin(this.t * 4) * 0.008 + (1 - this.hitAge) * 0.05); u.o.value.set(clamp((on[1] - on[0]) * 0.34, -0.34, 0.34), 0.02); this.shield.visible = u.k.value > 0.02;
    const m = this.mark, a = o.at; m.material.uniforms.k.value = e(m.material.uniforms.k.value, a ? 0.9 : 0, a ? 14 : 20); m.visible = m.material.uniforms.k.value > 0.02; if (a) { m.position.set(a.x, a.y, 1.0); m.material.uniforms.kind.value = { jab: 0, hook: 1, slam: 2 }[a.kind]; m.material.uniforms.near.value = a.near; m.material.uniforms.t.value = this.t; m.material.uniforms.c.value.set(a.safe === "dodge" ? 0x40ff90 : a.safe === "block" ? 0x40b0ff : 0xff3040); }
    if (o.foe) o.foe.arms.forEach((q, i) => { q.g.getWorldPosition(this.v); this.foeTrails[i].move(dt, this.v, o.strike && (o.strike === "slam" || q.s === o.foe.hand) ? 0.4 : 0, FOE[o.strike] || 0xffffff, 0.06, this.c.position); }); else for (const r of this.foeTrails) r.move(dt, this.ZERO, 0, 0xffffff, 0.1, this.c.position);
  }
  /** A shell of fire around a glove, for fast and gold punches. */
  fire(glove) { const m = new T.Mesh((Moves.ball ??= new T.IcosahedronGeometry(0.235, 3)), flame(HEAT[2].c)); m.visible = false; glove.add(m); return m; }
  clear() { this.fx.clear(); for (const r of [...this.trails, ...this.foeTrails]) r.a.fill(0); }
}
export { flame };
