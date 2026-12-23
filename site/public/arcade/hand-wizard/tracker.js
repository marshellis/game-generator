// The camera part shared by the body and eye games: ask for the camera, load a tracker, look at each new picture.
// PRIVACY: pictures are read by the model on this device and thrown away. Nothing is recorded, saved or sent.
const here = (f) => new URL("./vendor/" + f, import.meta.url).href;
export class Tracker {
  constructor(kind, file, about, options) { Object.assign(this, { kind: "camera", modelKind: kind, file, about, options, lastSeen: 0, lastFrame: -1, lastRun: 0 }); }
  async start(say) {
    if (!navigator.mediaDevices?.getUserMedia) throw Object.assign(new Error("no camera support"), { name: "NotFoundError" });
    this.stop(); say("Asking to use your camera… press Allow!"); this.stream = await navigator.mediaDevices.getUserMedia({ audio: false, video: { facingMode: "user", width: { ideal: 640 }, height: { ideal: 480 }, frameRate: { ideal: this.fps || 30 } } });
    try { const v = this.video = document.createElement("video"); v.muted = true; v.playsInline = true; v.srcObject = this.stream; await v.play(); say(`Teaching your camera about ${this.about}…`); if (!this.model) await this.load(); } catch (e) { this.stop(); throw e; }
    this.lastSeen = performance.now(); this.ready?.();
  }
  async load() {
    const [vision, wasm] = await Promise.all([import("./vendor/vision.mjs"), fetch(here("vision_wasm.bin")).then((r) => { if (!r.ok) throw new Error("wasm " + r.status); return r.arrayBuffer(); })]);
    const raw = await new Response(new Blob([wasm]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(), bin = URL.createObjectURL(new Blob([raw], { type: "application/wasm" }));
    const make = (delegate) => vision[this.modelKind].createFromOptions({ wasmLoaderPath: here("vision_wasm.js"), wasmBinaryPath: bin }, { baseOptions: { modelAssetPath: here(this.file), delegate }, runningMode: "VIDEO", ...this.options });
    try { this.model = await make("GPU"); this.look(performance.now()); } catch { this.model = await make("CPU"); this.look(performance.now()); }
    URL.revokeObjectURL(bin);
  }
  look(t) { this.clock = Math.max((this.clock || 0) + 1, t); return this.model.detectForVideo(this.video, this.clock); } // the model insists that time only moves forward
  /** The tracker's answer for a new camera picture, or null when there is no new picture yet. */
  next(t) { const v = this.video; if (!v || !this.model || v.readyState < 2 || v.currentTime === this.lastFrame || t - this.lastRun < (this.fps > 30 && this.cost < 9 ? 12 : 28)) return null; this.lastFrame = v.currentTime; this.lastRun = t; this.ar = v.videoWidth / v.videoHeight; const was = performance.now(), r = this.look(t); this.cost = (this.cost ?? 20) * 0.9 + (performance.now() - was) * 0.1; return r; } // a game may ask for 60 pictures a second (fps); slow computers stay near 30
  stop() { this.stream?.getTracks().forEach((k) => k.stop()); this.stream = null; this.pts = null; if (this.video) this.video.srcObject = null; }
}
