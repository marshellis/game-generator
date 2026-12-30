// base.js: what every game needs, so that game.js holds only the game: the screen, keys, fingers, sound, pause, the best score and time.
// game.js calls Game({...}) once and gets G back. Change this file only when the game needs something it cannot do yet.
//
//   Game({ slug, title, how, wide, high,        the screen shows at least wide x high units, whatever the device (G.W x G.H is what it really shows)
//          keys: { left: ["ArrowLeft", "a"] },  names for keys; ask with G.held("left")
//          buttons: [["left", "◀"], ["jump", "Jump"]],   the same names as buttons for a finger; those called left, right, up, down sit on the left
//          stick: true,                         a stick for the thumb; G.stick is { x, y } from -1 to 1, from the stick or from left/right/up/down
//          start(), step(dt), sky(c), draw(c), over(c), tap(x, y),
//          at() })                              which part the player is in, 1 to 20 (the names are "stages" in game.json): you see where players lose
//   sky and over draw on the screen; draw is in the world, moved by G.cam. step runs 120 times a second. tap: a finger or mouse in the world.
//   G.win("text", score)  G.lose("text", score)  G.hud("text")  G.sound("good")  G.pop(x, y, "+1")  G.burst(x, y, color)  G.shake(6)
function Game(o) {
  const mg = Marshellis.init({ game: o.slug }), el = (tag, props, ...kids) => { const e = Object.assign(document.createElement(tag), props); e.append(...kids); return e; };
  document.head.append(el("style", { textContent: `
    html, body { margin: 0; height: 100%; overflow: hidden; background: #101a47; color: #fff; font: 600 18px system-ui, sans-serif; user-select: none; -webkit-user-select: none; }
    canvas { position: fixed; inset: 0; width: 100%; height: 100%; touch-action: none; } [hidden] { display: none !important; }
    button { font: inherit; font-weight: 700; min-width: 48px; min-height: 48px; border: 0; border-radius: 12px 12px 5px 5px; box-shadow: 0 4px 0 #0c1438; background: #ffd23f; color: #17245c; touch-action: manipulation; cursor: pointer; }
    button:hover { background: #ffe070; } button:active { transform: translateY(3px); box-shadow: 0 1px 0 #0c1438; } button:focus-visible { outline: 4px solid #fff; outline-offset: 2px; }
    #top { position: fixed; inset: max(10px, env(safe-area-inset-top)) 10px auto 14px; display: flex; gap: 8px; align-items: center; pointer-events: none; } #top button { pointer-events: auto; background: #17245ce6; color: #fff; }
    #hud { flex: 1; } #hud span { display: inline-block; white-space: pre-wrap; background: #17245ce6; border-radius: 10px 10px 4px 4px; padding: 8px 12px; }
    #panel { position: fixed; inset: 0; z-index: 3; display: grid; place-content: center; justify-items: center; gap: 14px; padding: 20px; text-align: center; background: #101a47d9; } #panel h1, #panel p { margin: 0; max-width: 24em; } #panel h1 { font-size: 34px; }
    #go { min-width: 260px; min-height: 68px; font-size: 24px; }
    #pads { position: fixed; inset: auto 14px max(16px, env(safe-area-inset-bottom)); display: none; gap: 10px; pointer-events: none; } #pads button { pointer-events: auto; min-width: 68px; min-height: 68px; font-size: 20px; opacity: .85; touch-action: none; } #pads .gap { flex: 1; }
    @media (pointer: coarse), (max-width: 700px) { #pads { display: flex; } }` }));
  const canvas = el("canvas", {}), c = canvas.getContext("2d"), hud = el("span", { hidden: true }), title = el("h1", { textContent: o.title }), words = el("p", { textContent: o.how }), go = el("button", { id: "go", textContent: "Play", disabled: true });
  const pauseB = el("button", { textContent: "II", ariaLabel: "Pause" }), muteB = el("button", { textContent: "♪", ariaLabel: "Sound on or off" }), pads = el("div", { id: "pads" }), panel = el("div", { id: "panel" }, title, words, go);
  document.body.append(canvas, el("div", { id: "top" }, el("div", { id: "hud" }, hud), pauseB, muteB), pads, panel);

  const down = new Set(), still = matchMedia("(prefers-reduced-motion: reduce)").matches, SIDE = ["left", "right", "up", "down"];
  let state = "title", scale = 1, best = 0, bits = [], shaking = 0, audio = null, muted = false, thumb = null, last = 0, left = 0;
  const G = {
    W: 0, H: 0, time: 0, cam: { x: 0, y: 0 }, pointer: { x: 0, y: 0, down: false }, mg, panel,
    get state() { return state; }, get best() { return best; }, get scale() { return scale; },
    held: (name) => down.has(name),
    get stick() {
      if (thumb) return thumb;
      const x = down.has("right") - down.has("left"), y = down.has("down") - down.has("up"), n = Math.hypot(x, y) || 1; return { x: x / n, y: y / n };
    },
    hud(text) { hud.textContent = text; hud.hidden = !text; },
    win: (text, score) => end("won", text, score), lose: (text, score) => end("lost", text, score),
    pop(x, y, text, color = "#fff") { bits.push({ x, y, vx: 0, vy: -70, text, color, age: 0, life: 0.7 }); },
    burst(x, y, color, n = 12) { for (let i = 0; i < n; i++) { const a = Math.random() * 7, v = 60 + Math.random() * 160; bits.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, r: 2 + Math.random() * 4, color, age: 0, life: 0.5 }); } },
    shake(n) { if (!still) shaking = Math.max(shaking, n); },
    tone(from, to = from, long = 0.1, type = "square", wait = 0, loud = 0.07) {
      if (muted || !audio) return;
      const s = audio.createOscillator(), g = audio.createGain(), t = audio.currentTime + wait;
      s.type = type; s.frequency.setValueAtTime(from, t); s.frequency.exponentialRampToValueAtTime(to, t + long); g.gain.setValueAtTime(loud, t); g.gain.exponentialRampToValueAtTime(0.001, t + long);
      s.connect(g).connect(audio.destination); s.start(t); s.stop(t + long);
    },
    sound(name) {
      ({ good: () => { G.tone(660); G.tone(990, 990, 0.12, "square", 0.07); }, jump: () => G.tone(260, 560, 0.14), hit: () => G.tone(220, 60, 0.2, "sawtooth"), shoot: () => G.tone(700, 300, 0.07, "square", 0, 0.03), tick: () => G.tone(440, 440, 0.04),
        win: () => [523, 659, 784, 1047].forEach((f, i) => G.tone(f, f, 0.18, "square", i * 0.12)), lose: () => [392, 330, 262].forEach((f, i) => G.tone(f, f, 0.22, "triangle", i * 0.16, 0.12)) }[name] || (() => {}))();
    },
    /** Tells the studio's robot how the game is played, so it can try it. On the site itself this does nothing. */
    robot(r) { if (window.MGPlay) MGPlay({ ...r, see: () => ({ screen: state === "loading" ? "title" : state, ...r.see() }) }); },
    /** For the robot: where a thumb goes to push the stick this way; and where a place in the world is on the screen. */
    thumb: (x, y) => ({ x: 84 + x * 44, y: innerHeight - 96 + y * 44 }), onScreen: (x, y) => ({ x: (x - G.cam.x) * scale, y: (y - G.cam.y) * scale }),
  };

  function show(head, text, button) { title.textContent = head; words.textContent = text; go.textContent = button; panel.hidden = false; pads.hidden = true; }
  function play() { state = "play"; panel.hidden = true; pads.hidden = false; go.blur(); }
  function end(how, text, score) {
    if (state !== "play") return;
    state = how; down.clear(); thumb = null; G.sound(how === "won" ? "win" : "lose");
    const record = score > best; if (record) { best = score; mg.save({ best }); }
    show(how === "won" ? "You did it!" : "So close!", text + (score === undefined ? "" : record ? " That is your best!" : ` Your best: ${best}.`), "Play again");
    window.MGRounds && MGRounds.end({ won: how === "won", at: o.at && o.at() });   // the round is over: the platform counts it, and you see where players lose
  }
  function pause() { if (state === "play") { state = "paused"; down.clear(); thumb = null; show("Paused", o.how, "Go on"); } }
  function begin() { bits = []; shaking = 0; G.time = 0; o.start(); }
  G.press = () => {
    if (go.disabled) return;
    audio = audio || new (window.AudioContext || window.webkitAudioContext)(); audio.resume();
    if (state === "paused") return play(); if (state !== "play") { begin(); play(); }
  };
  go.onclick = G.press; pauseB.onclick = pause; muteB.onclick = () => { muted = !muted; muteB.style.opacity = muted ? 0.4 : 1; muteB.blur(); };
  document.addEventListener("visibilitychange", () => { if (document.hidden) pause(); });

  // ---- keys and fingers
  const names = {}; for (const [name, keys] of Object.entries(o.keys || {})) for (const k of keys) names[k] = name;
  addEventListener("keydown", (e) => {
    const k = e.key.length === 1 ? e.key.toLowerCase() : e.key;
    if (state !== "play") { if ((k === " " || k === "Enter") && !e.repeat && document.activeElement?.tagName !== "BUTTON") { e.preventDefault(); G.press(); } return; }
    if (k === "p" || k === "Escape") return pause();
    if (names[k]) { e.preventDefault(); if (!down.has(names[k])) { down.add(names[k]); o.key?.(names[k]); } }
  });
  addEventListener("keyup", (e) => down.delete(names[e.key.length === 1 ? e.key.toLowerCase() : e.key]));
  addEventListener("blur", () => { down.clear(); thumb = null; });
  const sorted = [...(o.buttons || [])].sort((a, b) => SIDE.includes(b[0]) - SIDE.includes(a[0])); let gap = false;
  for (const [name, text] of sorted) {
    if (!SIDE.includes(name) && !gap) { gap = true; pads.append(el("span", { className: "gap" })); }
    const b = el("button", { id: "b-" + name, textContent: text, ariaLabel: name }); pads.append(b);
    b.addEventListener("pointerdown", (e) => { e.preventDefault(); if (e.isTrusted) b.setPointerCapture(e.pointerId); down.add(name); o.key?.(name); }); for (const up of ["pointerup", "pointercancel"]) b.addEventListener(up, () => down.delete(name));
  }
  if (gap && !sorted.some(([n]) => SIDE.includes(n)) || o.stick) pads.style.justifyContent = "flex-end";
  let stickId = null;
  const small = () => matchMedia("(pointer: coarse), (max-width: 700px)").matches, world = (e) => { G.pointer.x = e.clientX / scale + G.cam.x; G.pointer.y = e.clientY / scale + G.cam.y; };
  const push = (e) => { const x = (e.clientX - 84) / 44, y = (e.clientY - innerHeight + 96) / 44, n = Math.max(1, Math.hypot(x, y)); thumb = { x: x / n, y: y / n }; };
  canvas.addEventListener("pointerdown", (e) => { if (state !== "play") return; if (o.stick && small() && e.clientX < innerWidth / 2 && stickId === null) { stickId = e.pointerId; return push(e); } world(e); G.pointer.down = true; o.tap?.(G.pointer.x, G.pointer.y); });
  addEventListener("pointermove", (e) => { if (e.pointerId === stickId) push(e); else world(e); });
  for (const up of ["pointerup", "pointercancel"]) addEventListener(up, (e) => { if (e.pointerId === stickId) { stickId = null; thumb = null; } else G.pointer.down = false; });

  // ---- the screen and time: the same speed on every screen, and no jump after the tab was hidden
  let dpr = 1;
  function fit() { dpr = Math.min(devicePixelRatio || 1, 2); scale = Math.min(innerWidth / (o.wide || 400), innerHeight / (o.high || 400)); G.W = innerWidth / scale; G.H = innerHeight / scale; canvas.width = innerWidth * dpr; canvas.height = innerHeight * dpr; o.fit?.(); }
  addEventListener("resize", fit); fit();
  const STEP = 1 / 120;
  function frame(now) {
    const gone = Math.min((now - last) / 1000, 0.1); left += gone; last = now;
    for (; left >= STEP; left -= STEP) if (state === "play") { G.time += STEP; o.step(STEP); }
    if (state !== "paused") for (const b of bits) { b.age += gone; b.x += b.vx * gone; b.y += b.vy * gone; }
    bits = bits.filter((b) => b.age < b.life); shaking *= 0.9;
    const k = dpr * scale, jolt = () => (Math.random() - 0.5) * shaking;
    c.setTransform(k, 0, 0, k, 0, 0); c.clearRect(0, 0, G.W, G.H); o.sky?.(c);
    c.setTransform(k, 0, 0, k, (jolt() - G.cam.x) * k, (jolt() - G.cam.y) * k); o.draw?.(c);
    for (const b of bits) { c.globalAlpha = 1 - b.age / b.life; c.fillStyle = b.color; if (b.text) { c.font = "700 22px system-ui, sans-serif"; c.textAlign = "center"; c.lineJoin = "round"; c.lineWidth = 5; c.strokeStyle = "#101a47"; c.strokeText(b.text, b.x, b.y); c.fillText(b.text, b.x, b.y); } else c.fillRect(b.x - b.r, b.y - b.r, b.r * 2, b.r * 2); }
    c.globalAlpha = 1; c.setTransform(k, 0, 0, k, 0, 0); o.over?.(c);
    if (o.stick && state === "play" && small()) {
      const s = thumb || { x: 0, y: 0 }; c.setTransform(dpr, 0, 0, dpr, 0, 0); c.fillStyle = "#ffffff33"; c.beginPath(); c.arc(84, innerHeight - 96, 60, 0, 7); c.fill(); c.fillStyle = "#ffffffaa"; c.beginPath(); c.arc(84 + s.x * 40, innerHeight - 96 + s.y * 40, 26, 0, 7); c.fill();
    }
    requestAnimationFrame(frame);
  }
  // No round before the saved best score is here: an early one would be saved over it.
  setTimeout(() => { begin(); requestAnimationFrame(frame); mg.load().catch(() => null).then((s) => { best = s?.best || 0; go.disabled = false; }); });
  return G;
}
