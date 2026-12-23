// Where are the player's hands, and what shape are they? Two sources with the same output: the camera, or mouse/touch.
// PRIVACY: camera pictures are read by the model on this device and thrown away. Nothing is recorded, saved or sent.
import { classify, Steady, Smooth } from "./gestures.js";

const here = (f) => new URL("./vendor/" + f, import.meta.url).href;
const PALM = [0, 5, 9, 13, 17];
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

export class CameraHands {
  constructor() { this.kind = "camera"; this.hands = []; this.lastSeen = 0; this.lastRun = 0; this.lastFrame = -1; this.video = null; this.stream = null; this.model = null; }

  async start(say) {
    if (!navigator.mediaDevices?.getUserMedia) throw Object.assign(new Error("no camera support"), { name: "NotFoundError" });
    say("Asking to use your camera… press Allow!");
    this.stream = await navigator.mediaDevices.getUserMedia({ audio: false, video: { facingMode: "user", width: { ideal: 640 }, height: { ideal: 480 }, frameRate: { ideal: 30 } } });
    try {
      const v = this.video = document.createElement("video");
      v.muted = true; v.playsInline = true; v.srcObject = this.stream;
      await v.play();
      say("Teaching your camera about hands…");
      if (!this.model) await this.load();
    } catch (e) { this.stop(); throw e; }
    this.lastSeen = performance.now();
  }

  async load() {
    const [vision, wasm] = await Promise.all([import("./vendor/vision.mjs"), fetch(here("vision_wasm.bin")).then((r) => { if (!r.ok) throw new Error("wasm " + r.status); return r.arrayBuffer(); })]);
    const raw = await new Response(new Blob([wasm]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer();
    const bin = URL.createObjectURL(new Blob([raw], { type: "application/wasm" }));
    const make = (delegate) => vision.HandLandmarker.createFromOptions({ wasmLoaderPath: here("vision_wasm.js"), wasmBinaryPath: bin },
      { baseOptions: { modelAssetPath: here("hand_landmarker.task"), delegate }, runningMode: "VIDEO", numHands: 2, minHandDetectionConfidence: 0.55, minHandPresenceConfidence: 0.5, minTrackingConfidence: 0.5 });
    try { this.model = await make("GPU"); this.warm(); } catch { this.model = await make("CPU"); this.warm(); }
    URL.revokeObjectURL(bin);
  }
  // The first look is slow (shaders compile), so do it behind the loading screen.
  warm() { this.look(performance.now()); }
  // The model insists that time only moves forward, and frame clocks can lag behind performance.now().
  look(t) { this.clock = Math.max((this.clock || 0) + 1, t); return this.model.detectForVideo(this.video, this.clock); }

  update(t) {
    const v = this.video;
    if (!v || !this.model || v.readyState < 2 || v.currentTime === this.lastFrame || t - this.lastRun < 30) { this.expire(t); return; }
    this.lastFrame = v.currentTime; this.lastRun = t;
    const res = this.look(t);
    const ar = v.videoWidth / v.videoHeight, free = this.hands.slice(), next = [];
    res.landmarks.forEach((lm, k) => {
      const pts = lm.map((p) => ({ x: (1 - p.x) * ar, y: p.y })); // mirrored, in "picture heights"
      const px = PALM.reduce((s, i) => s + pts[i].x, 0) / 5, py = PALM.reduce((s, i) => s + pts[i].y, 0) / 5;
      let best = -1, bd = 0.45;
      free.forEach((h, i) => { const d = Math.hypot(h.px - px, h.py - py); if (d < bd) { bd = d; best = i; } });
      const h = best >= 0 ? free.splice(best, 1)[0] : { id: Math.random(), steady: new Steady(), sx: new Smooth(), sy: new Smooth(), tx: new Smooth(2.5, 9), ty: new Smooth(2.5, 9) };
      h.px = px; h.py = py; h.pts = pts; h.seen = t;
      h.gesture = h.steady.push(classify(res.worldLandmarks[k] || lm), t);
      // Stretch the middle of the picture over the whole screen: no need to reach the very edge of the camera.
      h.x = clamp(h.sx.push((px / ar - 0.5) * 1.55 + 0.5, t), 0.01, 0.99);
      h.y = clamp(h.sy.push((py - 0.53) * 1.65 + 0.5, t), 0.02, 0.97);
      h.tip = { x: clamp(h.tx.push((pts[8].x / ar - 0.5) * 1.55 + 0.5, t), 0, 1), y: clamp(h.ty.push((pts[8].y - 0.53) * 1.65 + 0.5, t), 0, 1) };
      next.push(h);
    });
    for (const h of free) if (t - h.seen < 260) next.push(h); // forgive a short drop-out
    this.hands = next.slice(0, 2);
    if (res.landmarks.length) this.lastSeen = t;
  }
  expire(t) { this.hands = this.hands.filter((h) => t - h.seen < 400); }
  stop() { this.stream?.getTracks().forEach((k) => k.stop()); this.stream = null; this.hands = []; if (this.video) this.video.srcObject = null; }
}

// Drawn hand shapes for mouse/touch (same 21 points the camera gives, palm at 0,0, y down).
const finger = (bx, by, a, l) => [0, 0.45, 0.75, 1].map((k) => ({ x: bx + Math.sin(a) * l * k, y: by - Math.cos(a) * l * k }));
const curled = (bx, by) => [{ x: bx, y: by }, { x: bx, y: by - 0.32 }, { x: bx, y: by - 0.05 }, { x: bx, y: by + 0.2 }];
function shape(up, thumbUp = false) {
  const base = [[-0.36, -0.42, -0.2, 0.95], [-0.11, -0.5, -0.05, 1.08], [0.14, -0.45, 0.09, 0.98], [0.37, -0.32, 0.26, 0.76]];
  const thumb = thumbUp || up.every(Boolean) ? finger(-0.42, 0.25, -0.95, 0.85) : [{ x: -0.42, y: 0.25 }, { x: -0.5, y: 0 }, { x: -0.28, y: -0.1 }, { x: -0.02, y: -0.08 }];
  return [{ x: 0, y: 0.72 }, ...thumb, ...base.flatMap(([x, y, a, l], i) => (up[i] ? finger(x, y, a, l) : curled(x, y)))];
}
const sideways = (pts) => pts.map((p) => ({ x: -p.y, y: p.x })); // a finger gun points across, thumb up
const okay = () => { const s = shape([0, 1, 1, 1]); s[2] = { x: -0.62, y: 0 }; s[3] = { x: -0.72, y: -0.4 }; s[4] = { x: -0.6, y: -0.72 }; s[6] = { x: -0.42, y: -0.86 }; s[7] = { x: -0.55, y: -0.92 }; s[8] = { x: -0.62, y: -0.74 }; return s; };
export const SHAPES = { ok: okay(), horns: shape([1, 0, 0, 1], true), pinky: shape([0, 0, 0, 1]), gun: sideways(shape([1, 0, 0, 0], true)), open: shape([1, 1, 1, 1]), fist: shape([0, 0, 0, 0]), peace: shape([1, 1, 0, 0]), point: shape([1, 0, 0, 0]), none: shape([1, 1, 1, 1]) };

export class PointerHands {
  constructor() {
    this.kind = "pointer"; this.lastSeen = Infinity; this.fire = false; this.shield = false; this.flash = null;
    this.hand = { id: 1, x: 0.5, y: 0.55, gesture: "none", px: 0, py: 0, pts: SHAPES.open, tip: { x: 0.5, y: 0.5 } };
    this.hands = [this.hand];
    const move = (e) => { this.hand.x = e.clientX / innerWidth; this.hand.y = e.clientY / innerHeight; };
    const ui = (e) => e.target.closest?.("button,input,a,#mg-account,#mg-board");
    addEventListener("pointermove", (e) => { if (!ui(e) || e.pointerType === "mouse") move(e); });
    addEventListener("pointerdown", (e) => { if (ui(e)) return; move(e); if (e.button === 2) this.shield = true; else this.fire = true; });
    addEventListener("pointerup", (e) => { if (e.button === 2) this.shield = false; else if (!ui(e) || e.pointerType === "mouse") this.fire = false; });
    addEventListener("pointercancel", () => { this.fire = this.shield = false; });
    addEventListener("blur", () => { this.fire = this.shield = false; });
    addEventListener("contextmenu", (e) => e.preventDefault());
    addEventListener("keydown", (e) => { if (e.key === "Shift") this.shield = true; });
    addEventListener("keyup", (e) => { if (e.key === "Shift") this.shield = false; });
  }
  show(g, ms, t) { this.flash = { g, until: t + ms }; }
  update(t) {
    const h = this.hand;
    if (this.flash && t > this.flash.until) this.flash = null;
    h.gesture = this.shield ? "fist" : this.flash ? this.flash.g : this.fire ? "open" : "none";
    h.pts = SHAPES[h.gesture]; h.tip = { x: h.x, y: h.y };
  }
  stop() { this.fire = this.shield = false; }
}
