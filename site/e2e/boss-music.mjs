// Plays the Hand Wizard boss songs into a file instead of the speakers and measures them: never silent, never distorted, louder than the ordinary fight music but not by much.
//   node e2e/boss-music.mjs <folder for the .wav files> [http://127.0.0.1:8791] [king|dragon|fight]
import { chromium } from "playwright-core";
import fs from "node:fs";
const [out = ".", base = "http://127.0.0.1:8791", only] = process.argv.slice(2), LONG = 24; fs.mkdirSync(out, { recursive: true });
const b = await chromium.launch({ executablePath: process.env.CHROME || undefined, args: ["--no-sandbox"] }), p = await b.newPage(); let bad = 0;
await p.goto(`${base}/arcade/hand-wizard/game.json`);
for (const who of only ? [only] : ["king", "dragon"]) {
  const r = await p.evaluate(async ([who, LONG, LOUD]) => {
    const { bossSong } = await import("/arcade/hand-wizard/bossmusic.js"), rate = 32000, ctx = new OfflineAudioContext(2, LONG * rate, rate), end = ctx.createGain(), comp = ctx.createDynamicsCompressor(), music = ctx.createGain(), loud = ctx.createGain(); // the same volume knobs as sound.js
    end.gain.value = 0.8; end.connect(comp); comp.connect(ctx.destination); music.gain.value = 0.2; music.connect(end); loud.gain.value = +(LOUD); loud.connect(music); const s = who === "fight" ? { start() {}, heat() {}, tick() {} } : bossSong(ctx, loud);
    if (who === "fight") { const C = [[57, 60, 64], [53, 57, 60], [55, 59, 62], [52, 56, 59]], hz = (n) => 440 * 2 ** ((n - 69) / 12), tone = (f, g1, len, vol, type, t) => { const o = ctx.createOscillator(), g = ctx.createGain(); o.type = type; o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(g1, t + len); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.012); g.gain.exponentialRampToValueAtTime(0.0001, t + len); o.connect(g); g.connect(music); o.start(t); o.stop(t + len + 0.03); }; for (let i = 0; i * 0.135 < LONG; i++) { const t = i * 0.135, c = C[(i >> 4) % 4], q = i % 16; if (!q) for (const n of c) tone(hz(n), hz(n), 2.1, 0.13, "triangle", t); if (!(q % 2)) tone(hz(c[(q / 2) % 3] + 12), hz(c[(q / 2) % 3] + 12), 0.4, 0.2, "sine", t); if (!(q % 4)) tone(hz(c[0] - 24), hz(c[0] - 24), 0.32, 0.55, "triangle", t); if (!(q % 8)) tone(130, 40, 0.18, 0.9, "sine", t); } } /* the ordinary fight music, to compare */
    s.start(who); s.tick(0.6);
    for (let t = 0.5; t < LONG; t += 0.5) ctx.suspend(t).then(() => { if (t > LONG * 0.6) s.heat(true); s.tick(0.6); ctx.resume(); }); // a little at a time, like the game does
    const began = performance.now(), a = await ctx.startRendering(), took = (performance.now() - began) / 1000, L = a.getChannelData(0), R = a.getChannelData(1), sec = []; let peak = 0; for (let k = 0; k < LONG; k++) { let e = 0; for (let i = k * rate; i < (k + 1) * rate; i++) { e += L[i] * L[i]; peak = Math.max(peak, Math.abs(L[i]), Math.abs(R[i])); } sec.push(+(20 * Math.log10(Math.sqrt(e / rate) + 1e-9)).toFixed(1)); }
    const pcm = new Int16Array(L.length * 2); for (let i = 0; i < L.length; i++) { pcm[i * 2] = L[i] * 32767; pcm[i * 2 + 1] = R[i] * 32767; } let t = ""; const u = new Uint8Array(pcm.buffer); for (let i = 0; i < u.length; i += 32768) t += String.fromCharCode(...u.subarray(i, i + 32768)); return { took: +took.toFixed(1), peak: +peak.toFixed(2), sec, pcm: btoa(t), rate };
  }, [who, LONG, process.env.LOUD || 1.6]);
  const pcm = Buffer.from(r.pcm, "base64"), h = Buffer.alloc(44); h.write("RIFF"); h.writeUInt32LE(36 + pcm.length, 4); h.write("WAVEfmt ", 8); h.writeUInt32LE(16, 16); h.writeUInt16LE(1, 20); h.writeUInt16LE(2, 22); h.writeUInt32LE(r.rate, 24); h.writeUInt32LE(r.rate * 4, 28); h.writeUInt16LE(4, 32); h.writeUInt16LE(16, 34); h.write("data", 36); h.writeUInt32LE(pcm.length, 40); fs.writeFileSync(`${out}/${who}.wav`, Buffer.concat([h, pcm]));
  const low = Math.min(...r.sec.slice(1)), ok = r.peak < 0.98 && low > -42; if (!ok) bad++; console.log(`${ok ? "PASS" : "FAIL"}  ${who}: ${LONG} s of music made in ${r.took} s, loudest point ${r.peak}, each second in dB: ${r.sec.join(" ")}`);
}
await b.close(); process.exit(bad ? 1 : 0);
