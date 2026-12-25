/* Trollfight: every sound is made here with Web Audio, so there are no sound files. */
(function () {
  "use strict";
  var ac = null, out = null, noise = null, muted = false;
  function wake() {
    if (!ac) {
      try { ac = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { return; }
      out = ac.createGain(); out.gain.value = muted ? 0 : 0.5; var lim = ac.createDynamicsCompressor(); out.connect(lim); lim.connect(ac.destination);
      noise = ac.createBuffer(1, ac.sampleRate, ac.sampleRate); var d = noise.getChannelData(0); for (var i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    }
    if (ac.state === "suspended") ac.resume().catch(function () {});
  }
  // a note: from pitch a to pitch b over `len` seconds, starting `at` seconds from now
  function tone(a, b, len, vol, type, at) {
    if (!ac) return;
    var t = ac.currentTime + (at || 0), o = ac.createOscillator(), g = ac.createGain();
    o.type = type || "square"; o.frequency.setValueAtTime(a, t); o.frequency.exponentialRampToValueAtTime(Math.max(20, b), t + len);
    g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(vol, t + 0.008); g.gain.exponentialRampToValueAtTime(0.0008, t + len);
    o.connect(g); g.connect(out); o.start(t); o.stop(t + len + 0.02);
  }
  function hiss(freq, len, vol, at, type, to) {
    if (!ac) return;
    var t = ac.currentTime + (at || 0), s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain();
    s.buffer = noise; s.loop = true; f.type = type || "lowpass"; f.frequency.setValueAtTime(freq, t); if (to) f.frequency.exponentialRampToValueAtTime(to, t + len);
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0008, t + len);
    s.connect(f); f.connect(g); g.connect(out); s.start(t, Math.random() * 0.5); s.stop(t + len + 0.02);
  }
  function tune(notes, gap, vol, type) { notes.forEach(function (n, i) { if (n) tone(n, n, gap * 0.95, vol, type, i * gap); }); }
  var S = {
    wake: wake,
    mute: function (m) { muted = m; if (out) out.gain.value = m ? 0 : 0.5; },
    shot: function (vol) { hiss(5200, 0.16, 0.8 * vol, 0, "lowpass", 500); tone(190, 45, 0.13, 0.7 * vol, "triangle"); },
    dry: function () { tone(900, 700, 0.03, 0.15); },
    reload: function () { tone(500, 300, 0.05, 0.16); tone(700, 420, 0.05, 0.16, "square", 0.75); hiss(3000, 0.05, 0.2, 0.78); },
    step: function () { hiss(420, 0.06, 0.09); },
    beep: function (go) { tone(go ? 880 : 440, go ? 880 : 440, go ? 0.3 : 0.12, 0.2); },
    hitmark: function () { tone(1500, 1500, 0.05, 0.3); tone(2000, 2000, 0.07, 0.3, "square", 0.06); },
    bonk: function () { tone(520, 120, 0.22, 0.8, "sine"); hiss(900, 0.1, 0.7); tone(1250, 1200, 0.3, 0.2, "triangle"); },
    boom: function () { hiss(700, 0.8, 1.1, 0, "lowpass", 60); tone(110, 28, 0.7, 0.9, "sine"); },
    whoosh: function (len) { hiss(400, len || 0.5, 0.5, 0, "bandpass", 3500); },
    boing: function () { [0, 1, 2, 3].forEach(function (i) { tone(190 + i * 40, 430 - i * 40, 0.13, 0.35 / (i + 1), "sine", i * 0.13); }); },
    laugh: function () { for (var i = 0; i < 7; i++) { tone(430 - i * 22, 290 - i * 18, 0.12, 0.28, "sawtooth", i * 0.15); hiss(1800, 0.08, 0.1, i * 0.15, "bandpass"); } },
    sad: function () { [[311, 294], [294, 277], [277, 262], [262, 196]].forEach(function (n, i) { tone(n[0], n[1], i === 3 ? 1 : 0.3, 0.35, "sawtooth", i * 0.34); }); },
    quack: function (at) { tone(620, 330, 0.16, 0.35, "sawtooth", at || 0); tone(310, 240, 0.16, 0.2, "square", at || 0); },
    honk: function () { tone(330, 320, 0.18, 0.3, "sawtooth"); tone(415, 400, 0.18, 0.25, "sawtooth"); tone(330, 320, 0.4, 0.3, "sawtooth", 0.24); tone(415, 400, 0.4, 0.25, "sawtooth", 0.24); },
    cluck: function () { [0, 0.16, 0.32, 0.62].forEach(function (t, i) { tone(i === 3 ? 500 : 700, i === 3 ? 1300 : 520, i === 3 ? 0.35 : 0.08, 0.3, "sawtooth", t); }); },
    error: function () { tone(392, 392, 0.18, 0.3, "triangle"); tone(262, 262, 0.4, 0.3, "triangle", 0.17); },
    flush: function () { hiss(900, 2.1, 0.7, 0, "bandpass", 220); tone(260, 60, 1.9, 0.2, "sine", 0.2); [2, 2.15, 2.3].forEach(function (t, i) { tone(150 + i * 50, 300, 0.1, 0.3, "sine", t); }); },
    ufo: function () { for (var i = 0; i < 16; i++) tone(i % 2 ? 640 : 480, i % 2 ? 480 : 640, 0.16, 0.13, "sine", i * 0.15); },
    pop: function () { hiss(6000, 0.12, 1); tone(700, 90, 0.12, 0.7, "square"); },
    squeak: function (i) { tone(300 + i * 90, 400 + i * 110, 0.16, 0.18, "triangle"); },
    cool: function () { tone(98, 98, 0.35, 0.5, "sawtooth"); tone(147, 147, 0.35, 0.4, "sawtooth", 0.02); tune([0, 0, 196, 233, 262, 0, 262, 294], 0.13, 0.25, "square"); },
    disco: function () { for (var i = 0; i < 12; i++) { tone(130, 40, 0.13, 0.8, "sine", i * 0.23); hiss(8000, 0.05, 0.25, i * 0.23 + 0.115, "highpass"); } tune([220, 220, 262, 220, 294, 262, 220, 196, 220, 220, 330, 294], 0.23, 0.16, "sawtooth"); },
    win: function () { tune([523, 659, 784, 1047, 0, 784, 1047], 0.13, 0.28, "square"); },
    twinkle: function () { tone(2100, 2900, 0.4, 0.2, "sine"); tone(3100, 2500, 0.4, 0.12, "sine", 0.08); },
  };
  window.TFSound = S;
})();
