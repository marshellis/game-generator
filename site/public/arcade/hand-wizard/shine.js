// The last step of every picture in Hand Wizard: bright things glow into the air around them, and big blasts bend the view like hot air.
// The scene is drawn once with real light values, the bright part is shrunk and spread out, then added back on top. Slow computers skip all of it.
import * as T from "./vendor/three.mjs";
const VS = "varying vec2 u; void main(){ u=uv; gl_Position=vec4(position.xy,0.,1.); }", N = 5, MAX = 4;
const pass = (fs, uniforms, o = {}) => new T.ShaderMaterial({ vertexShader: VS, fragmentShader: fs, uniforms, depthTest: false, depthWrite: false, toneMapped: false, ...o });
export class Shine {
  constructor(r) {
    const gl = r.getContext(); this.ok = !!(gl.getExtension("EXT_color_buffer_float") || gl.getExtension("EXT_color_buffer_half_float")); if (!this.ok) return;
    this.r = r; const target = (o) => new T.WebGLRenderTarget(4, 4, { type: T.HalfFloatType, depthBuffer: false, ...o }); this.full = target({ depthBuffer: true, samples: 4, colorSpace: T.SRGBColorSpace }); this.full.isXRRenderTarget = true; /* three.js then writes screen colours here, so everything mixes exactly as it does without the glow */ this.steps = Array.from({ length: N }, () => target()); this.size = new T.Vector2();
    this.cam = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1); this.quad = new T.Mesh(new T.PlaneGeometry(2, 2)); this.quad.frustumCulled = false; this.stage = new T.Scene(); this.stage.add(this.quad); const px = () => ({ m: { value: null }, d: { value: new T.Vector2() } });
    this.bright = pass("varying vec2 u; uniform sampler2D m; uniform vec2 d; void main(){ vec3 s=vec3(0.); for(int i=0;i<4;i++){ vec3 c=min(texture2D(m,u+d*vec2(i<2?-.5:.5,(i==0||i==2)?-.5:.5)).rgb,vec3(6.)); s+=c*smoothstep(.92,1.7,max(c.r,max(c.g,c.b))); } gl_FragColor=vec4(s*.25,1.); }", px());
    this.down = pass("varying vec2 u; uniform sampler2D m; uniform vec2 d; void main(){ vec3 s=texture2D(m,u).rgb*4.; for(int i=0;i<4;i++) s+=texture2D(m,u+d*vec2(i<2?-1.:1.,(i==0||i==2)?-1.:1.)).rgb; gl_FragColor=vec4(s/8.,1.); }", px());
    this.up = pass("varying vec2 u; uniform sampler2D m; uniform vec2 d; void main(){ vec3 s=vec3(0.); for(int i=0;i<4;i++){ float a=float(i)*1.5708; vec2 q=vec2(cos(a),sin(a)); s+=texture2D(m,u+d*q*1.6).rgb+texture2D(m,u+d*(q+q.yx*vec2(-1.,1.))).rgb*2.; } gl_FragColor=vec4(s/12.,1.); }", px(), { blending: T.CustomBlending, blendSrc: T.OneFactor, blendDst: T.OneFactor });
    this.waves = Array.from({ length: MAX }, () => new T.Vector4(0, 0, 0, 0)); this.mix = pass(`varying vec2 u; uniform sampler2D m,b; uniform vec4 w[${MAX}]; uniform float a; void main(){ vec2 q=u; for(int i=0;i<${MAX};i++){ if(w[i].w<=0.) continue; vec2 o=(u-w[i].xy)*vec2(a,1.); float r=length(o)+1e-4, k=(r-w[i].z)/(.035+w[i].z*.22); q-=o/r*vec2(1./a,1.)*exp(-k*k)*w[i].w; }
      vec3 c=texture2D(m,q).rgb+texture2D(b,q).rgb*.34; float top=max(c.r,max(c.g,c.b)), lit=top<.78?top:.78+.22*(1.-exp((.78-top)*4.5)); c=mix(min(c,vec3(1.)),c/max(top,1e-4)*lit,smoothstep(.78,1.2,top)*.75); /* very bright fire stays orange, with only its middle near white */ gl_FragColor=vec4(c,1.); }`, { m: { value: this.full.texture }, b: { value: this.steps[0].texture }, w: { value: this.waves }, a: { value: 1 } });
  }
  fit() { this.r.getDrawingBufferSize(this.size); const { x, y } = this.size; if (x === this.full.width && y === this.full.height) return; this.full.setSize(x, y); this.steps.forEach((s, i) => s.setSize(Math.max(2, x >> (i + 1)), Math.max(2, y >> (i + 1)))); this.mix.uniforms.a.value = x / y; }
  go(mat, from, to) { this.quad.material = mat; if (from) { mat.uniforms.m.value = from.texture; mat.uniforms.d.value.set(1 / from.width, 1 / from.height); } this.r.setRenderTarget(to); this.r.render(this.stage, this.cam); }
  /** list = blasts that bend the view: [{ x, y (0 to 1, y up), r (size), k (how strongly) }] */
  render(scene, cam, list = []) {
    this.fit(); const r = this.r, S = this.steps; for (let i = 0; i < MAX; i++) { const q = list[i]; q ? this.waves[i].set(q.x, q.y, q.r, q.k) : this.waves[i].set(0, 0, 0, 0); }
    r.setRenderTarget(this.full); r.render(scene, cam); this.go(this.bright, this.full, S[0]); for (let i = 1; i < N; i++) this.go(this.down, S[i - 1], S[i]); const was = r.autoClear; r.autoClear = false; for (let i = N - 1; i > 0; i--) this.go(this.up, S[i], S[i - 1]); r.autoClear = was; this.go(this.mix, null, null);
  }
}
