// Temple Escape: the game itself. body.js reads your moves, course.js builds the path, scene.js draws it.
import { Scene, ZONES } from "./scene.js";
import { CameraBody, KeyBody } from "./body.js";
import { LEVELS, OUTFITS, LANE, BEND, CORNER, PIECE, ZONE, JUMP, HIGH, dice, speedAt, makeStretch, clears, along, stretchEnd, nextStart } from "./course.js";
import * as snd from "../sound.js";

const $ = (id) => document.getElementById(id), rnd = (a, b) => a + Math.random() * (b - a), clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const store = { get: (k, d) => { try { return localStorage.getItem("temple:" + k) ?? d; } catch { return d; } }, set: (k, v) => { try { localStorage.setItem("temple:" + k, v); } catch {} } };
const BOARD = "hand-wizard-temple", mg = window.Marshellis ? window.Marshellis.init({ game: "hand-wizard", chip: "#mg-chip", account: "#mg-account", board: "#mg-board" }) : null;
let scene; try { scene = new Scene($("world")); } catch (e) { $("menu").querySelector(".scroll").innerHTML = "<h2>This game needs 3D graphics</h2><p class='sub'>Your browser has WebGL turned off. Try Chrome, Edge or Safari on another device.</p>"; throw e; }
addEventListener("resize", () => scene.resize());
const g = { screen: "menu", level: LEVELS[store.get("level")] ? store.get("level") : "normal", bank: +store.get("bank", 0) || 0, outfit: +store.get("outfit", 0) || 0, trail: [], s: 0, d: 0, x: 0, y: 0, vy: 0, phase: 0, chase: 1, power: {} };
if (!OUTFITS[g.outfit] || OUTFITS[g.outfit].need > g.bank) g.outfit = 0; scene.runner.wear(OUTFITS[g.outfit]);
let input = null, camera = null, keys = new KeyBody($("world"));
const pip = $("pip"), pen = pip.getContext("2d");

// ---------- little stick figures that show the moves ----------
const FIG = { stand: [[0, -34], [0, -20], [0, 8], [-14, 4], [14, 4], [-8, 36], [8, 36]], left: [[-20, -30], [-14, -17], [2, 9], [-32, 2], [-2, 6], [-2, 37], [16, 35]], jump: [[0, -46], [0, -32], [0, -6], [-22, -46], [22, -46], [-14, 14], [14, 14]], duck: [[4, -6], [2, 6], [-8, 24], [18, 14], [20, 22], [8, 36], [-14, 37]], up: [[0, -30], [0, -17], [0, 10], [-15, -48], [15, -48], [-8, 37], [8, 37]] };
function figure(cv, kind, color = "#ffe27a") {
  const c = cv.getContext("2d"), w = cv.width, k = w / 110, flip = kind === "right" ? -1 : 1, F = FIG[kind === "right" ? "left" : kind === "side" ? "left" : kind]; c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, w, w); c.translate(w / 2, w / 2); c.lineCap = c.lineJoin = "round";
  for (const [lw, col] of [[14, "rgba(40,16,4,.85)"], [8, "#fff"]]) { c.strokeStyle = c.fillStyle = col; c.lineWidth = lw * k; const L = (...p) => { c.beginPath(); p.forEach(([x, y], i) => (i ? c.lineTo(x * flip * k, y * k) : c.moveTo(x * flip * k, y * k))); c.stroke(); }; const [h, n, hip, a, b, d, e] = F; L(n, hip); L(a, n, b); L(d, hip, e); c.beginPath(); c.arc(h[0] * flip * k, h[1] * k, (lw === 14 ? 11 : 8) * k, 0, 7); c.fill(); }
  c.strokeStyle = color; c.lineWidth = 6 * k; const arrow = (x, y, a) => { c.save(); c.translate(x * k, y * k); c.rotate(a); c.beginPath(); c.moveTo(-9 * k, 0); c.lineTo(9 * k, 0); c.moveTo(2 * k, -7 * k); c.lineTo(9 * k, 0); c.lineTo(2 * k, 7 * k); c.stroke(); c.restore(); }; if (kind === "left" || kind === "side") arrow(-43, -8, Math.PI); if (kind === "right" || kind === "side") arrow(43, -8, 0); if (kind === "jump") { arrow(-40, 22, -1.57); arrow(40, 22, -1.57); } if (kind === "duck") { arrow(-36, -18, 1.57); arrow(38, -18, 1.57); }
}
for (const d of document.querySelectorAll("[data-pose]")) { const c = document.createElement("canvas"); c.width = c.height = 220; c.style.width = innerHeight < 620 || innerWidth < 500 ? "74px" : "100px"; figure(c, d.dataset.pose); d.prepend(c); }

// ---------- screens ----------
const SCREENS = ["menu", "loading", "oops", "ready", "pause", "over"];
function show(name) { g.screen = name; g.since = performance.now(); for (const s of SCREENS) $(s).hidden = s !== name; const on = name === "play" || name === "pause"; $("top").hidden = !on; $("pauseBtn").hidden = name !== "play"; if (name !== "play") $("cue").hidden = true; pip.hidden = !(input === camera && camera && ["ready", "play", "pause", "over"].includes(name)); pip.classList.toggle("large", name === "ready"); keys.on = input === keys && name === "play"; snd.quiet(name === "pause"); snd.setMood(name === "play" ? 1 : 0); }
function banner(t) { const b = $("banner"); b.textContent = t; b.classList.remove("go"); void b.offsetWidth; b.classList.add("go"); }
const bump = (el) => { el.classList.remove("bump"); void el.offsetWidth; el.classList.add("bump"); };
let cueNow = ""; function cue(kind, text) { const id = kind + text; if (id === cueNow) return; cueNow = id; const c = $("cue"); c.hidden = !kind; if (!kind) return; figure($("cueArt"), kind); $("cueText").textContent = text; c.dataset.go = "0"; void c.offsetWidth; c.dataset.go = "1"; }
for (const [id, l] of Object.entries(LEVELS)) { const b = document.createElement("button"); b.textContent = l.label; b.className = id === g.level ? "on" : ""; b.onclick = () => { g.level = id; store.set("level", id); [...$("levels").children].forEach((c) => c.classList.toggle("on", c === b)); }; $("levels").append(b); }
function wardrobe() { $("outfits").replaceChildren(...OUTFITS.map((o, i) => { const b = document.createElement("button"), got = g.bank >= o.need, hex = (c) => "#" + c.toString(16).padStart(6, "0"); b.style.setProperty("--a", hex(o.hat)); b.style.setProperty("--b", hex(o.shirt)); b.style.setProperty("--c", hex(o.pants)); b.className = (got ? "" : "no ") + (i === g.outfit ? "on" : ""); b.setAttribute("aria-label", o.name + (got ? "" : ", locked")); b.onclick = () => { if (!got) { $("outText").textContent = `${o.name} outfit: collect ${o.need - g.bank} more coins`; return; } g.outfit = i; store.set("outfit", i); scene.runner.wear(o); wardrobe(); }; return b; })); const next = OUTFITS.find((o) => o.need > g.bank); $("outText").textContent = `${OUTFITS[g.outfit].name} outfit.` + (next ? ` ${next.need - g.bank} more coins for ${next.name}` : " You have them all!"); const best = +store.get("best", 0); $("best").textContent = best ? `Your best: ${best.toLocaleString()} points, ${store.get("bestM", 0)} m` : ""; }

// ---------- starting ----------
async function useCamera() {
  snd.wake(); show("loading"); const say = (t) => { $("loadText").textContent = t; }; say("Getting ready…");
  try { camera ??= new CameraBody(); await camera.start(say); input = camera; getReady(); }
  catch (e) {
    console.warn("camera:", e); const no = e.name === "NotAllowedError", none = e.name === "NotFoundError" || e.name === "OverconstrainedError", busy = e.name === "NotReadableError"; $("oopsTitle").textContent = no ? "The camera is blocked" : none ? "No camera found" : busy ? "The camera is busy" : "The body tracker didn't load";
    $("oopsText").textContent = no ? "Click the camera or lock icon next to the web address, choose Allow, then try again. A grown-up may need to allow it on a tablet." : none ? "Plug in a camera or try a laptop, tablet or phone. You can still play with keys or swipes." : busy ? "Another app is using it. Close video calls and other camera apps, then try again." : "Check your internet and try again, or play with keys or swipes."; show("oops");
  }
}
const gate = async () => !mg || (await mg.gate());
async function playKeys() { snd.wake(); if (!(await gate())) return; camera?.stop(); input = keys; begin(); }
function getReady() { camera.moves.reset(); clearRun(); $("readyTitle").textContent = "Get in the picture"; show("ready"); }
function begin() { snd.startMusic(); mg?.startPlaying?.(); store.get("taught-" + input.kind, "") ? startRun() : startPractice(); }
function goMenu() { camera?.stop(); input = null; clearRun(); wardrobe(); show("menu"); }

function clearRun() { for (const q of g.track || []) scene.drop(q); g.track = []; Object.assign(g, { s: 0, d: 0, x: 0, y: 0, vy: 0, lane: 0, slide: false, slideT: 0, hits: 0, calmT: 0, safe: 0, trip: 0, slow: 0, coins: 0, points: 0, turnOk: false, over: 0, zone: 0, power: {}, practice: null, count: 0, told: {}, chase: 1, jumps: input?.moves.jumps ?? 0, buffer: 0, air: 0, seed: (Math.random() * 1e9) | 0 }); g.r = dice(g.seed); scene.yaw = 0; scene.paint(0); const a = { ...makeStretch(g.r, 0, g.level, true), x: 0, z: 0, a: 0, start: true, d: 0 }; add(a); add(after(a)); $("vignette").classList.remove("danger"); shownScore = -1; }
function after(q) { const d = q.d + q.len; return { ...makeStretch(g.r, d, g.level), ...nextStart(q), d }; }
function add(q) { g.track.push(q); scene.lay(q, Math.floor(q.d / ZONE), (g.seed + q.d * 7) | 0); }
function startRun() { clearRun(); input.moves.lane !== undefined && input === keys && input.moves.reset(); g.count = 3.2; g.jumps = input.moves.jumps; show("play"); snd.play.roar(); scene.shake = 0.8; }
const STEPS = [["left", "Step or lean LEFT", (m) => m.lane === -1], ["right", "Now go RIGHT", (m) => m.lane === 1], ["jump", "JUMP!", (m) => m.jumps > g.practice.j], ["duck", "DUCK down low!", (m) => m.duck]];
const KEYTEXT = ["Press ← or swipe left", "Press → or swipe right (go all the way)", "Press ↑ or swipe up", "Press ↓ or swipe down"];
function startPractice() { for (const q of g.track || []) scene.drop(q); g.track = []; clearRun(); for (const q of g.track) scene.drop(q); g.track = []; add({ len: 100 * PIECE + CORNER * 2, pieces: 100, turn: 1, obs: [], coins: [], x: 0, z: 0, a: 0, start: true, d: 0 }); g.practice = { i: 0, wait: 0.8, j: input.moves.jumps }; if (input === keys) keys.moves.reset(); show("play"); banner("Try the moves!"); }
function practice(dt) {
  const p = g.practice; if (g.s > g.track[0].len - 60) g.s = 10; if ((p.wait -= dt) > 0) return cue(p.i >= STEPS.length ? "up" : p.good || "", p.i ? "Nice!" : ""); if (p.i >= STEPS.length) { store.set("taught-" + input.kind, 1); cue(""); startRun(); return; }
  const [k, t, ok] = STEPS[p.i]; if (!p.armed) { p.armed = true; p.j = input.moves.jumps; } cue(k, input === keys ? KEYTEXT[p.i] : t); if (ok(input.moves)) { p.good = k; p.i++; p.wait = 0.9; p.armed = false; snd.play.pick(); }
}
function pause(title = "Paused", text = "") { if (g.screen !== "play") return; $("pauseTitle").textContent = title; $("pauseText").textContent = text; g.lost = title !== "Paused"; show("pause"); }
function resume() { if (g.screen !== "pause") return; g.count = g.practice ? 0 : Math.max(g.count, 2.2); if (input === camera) camera.lastSeen = performance.now(); g.jumps = input.moves.jumps; show("play"); }

// ---------- running ----------
function hit(o) {
  if (g.safe > 0 || g.over) return; scene.shake = 1; g.safe = 1.5; if (g.power.shield) { delete g.power.shield; snd.play.crack(); banner("Shield saved you!"); return; }
  g.hits++; g.calmT = LEVELS[g.level].calm; g.trip = 1; g.slow = 1; snd.play.hurt(); $("vignette").classList.add("hurt"); setTimeout(() => $("vignette").classList.remove("hurt"), 140); const me = g.me; for (let i = 0; i < 24; i++) scene.p.add(me.mx, 1 + g.y, me.mz, rnd(-5, 5), rnd(1, 6), rnd(-5, 5), 0xffd9a0, rnd(0.3, 0.8), 0.7, 9);
  if (g.hits >= LEVELS[g.level].strikes) { g.over = 0.001; g.why = o; snd.play.roar(); cue(""); snd.setMood(0); } else { snd.play.roar(); banner(g.hits + 1 >= LEVELS[g.level].strikes ? "He's right behind you!" : "Ouch! Keep going!"); }
}
function tick(dt) {
  const m = input.moves, L = LEVELS[g.level]; g.t = (g.t || 0) + dt; for (const k of ["safe", "trip", "slow", "buffer"]) g[k] = Math.max(0, g[k] - dt * (k === "trip" ? 1.6 : k === "slow" ? 0.7 : 1));
  if (g.over) { g.over += dt; g.phase += dt * 2; if (g.over > 2.1) finish(); return; }
  if (g.count > 0) { const was = Math.ceil(g.count); g.count -= dt; const n = Math.ceil(g.count); if (n !== was && n > 0 && n < 4) { banner(String(n)); snd.play.block(); } if (g.count <= 0) { banner("RUN!"); snd.play.ready(); } g.phase += dt * 9; g.jumps = m.jumps; return; }
  const v = (g.practice ? 8 : speedAt(g.d, L)) * (1 - g.slow * 0.45); g.s += v * dt; g.d += v * dt; g.phase += dt * (6.5 + v * 0.42); g.v = v; if (!g.practice) g.points += v * dt * (g.power.double ? 2 : 1); let q = g.track[0]; const line = q.len - BEND;
  // your moves
  if (m.lane !== g.lane) { g.lane = m.lane; snd.play.web(); } const want = g.lane * LANE; g.side = clamp((want - g.x) / LANE, -1, 1); g.x += (want - g.x) * (1 - Math.exp(-dt * 13)); if (m.jumps !== g.jumps) { g.jumps = m.jumps; g.buffer = 0.22; }
  if (g.buffer > 0 && !g.air) { g.buffer = 0; g.air = 0.0001; g.slide = false; g.slideT = 0; snd.play.shieldUp(); dust(5); }
  if (g.air) { const was = g.y; g.air += dt * (m.duck && g.air > 0.3 ? 2 : 1); const u = g.air / JUMP; g.y = Math.max(0, 4 * HIGH * u * (1 - u)); g.vy = (g.y - was) / dt; if (u >= 1) { g.air = 0; g.y = g.vy = 0; dust(7); snd.play.hit(); } }
  if (m.duck && !g.air) { if (!g.slide) { g.slide = true; snd.play.wind(); } g.slideT = 0.45; } else if ((g.slideT -= dt) <= 0) g.slide = false; if (g.slide && Math.random() < 0.6) dust(1);
  const me = { x: g.x, y: g.y, slide: g.slide };
  for (const o of q.obs) { if (o.done || g.s < o.s - 1.4) continue; if (o.kind === "gap") { if (g.s > o.s + 1.4) o.done = true; else if (!clears(o, me)) { o.done = true; hit(o); g.air = 0.0001; } } else { if (g.s > o.s - 0.4 && clears(o, me)) o.ok = true; if (o.ok && g.s > o.s + 0.6) o.done = true; else if (!o.ok && g.s > o.s + 0.55) { o.done = true; hit(o); } } if (o.done && !g.over) g.told[o.kind] = (g.told[o.kind] || 0) + 1; }
  if (g.over) return;
  for (const c of q.coins) { if (c.got || c.s < g.s - 2 || c.s > g.s + 9) continue; if (g.power.magnet && c.s - g.s < 8) { c.x ??= c.lane * LANE; c.z ??= c.s; const k = 1 - Math.exp(-dt * 11); c.x += (g.x - c.x) * k; c.z += (g.s + 0.5 - c.z) * k; c.y += (1 + g.y - c.y) * k; } const cs = c.z ?? c.s, cx = c.x ?? c.lane * LANE; if (Math.abs(cs - g.s) < 0.9 && Math.abs(cx - g.x) < 1.1 && Math.abs(c.y - 0.9 - g.y * 0.85) < 1.3) take(c); }
  const pw = q.power; if (pw && !pw.got && Math.abs(pw.s - g.s) < 1 && Math.abs(pw.lane * LANE - g.x) < 1.25 && g.y < 1.8) { pw.got = true; pw.mesh.visible = false; g.power[pw.kind] = g.powerMax = pw.kind === "shield" ? 1e9 : 10; banner({ shield: "Shield!", magnet: "Coin magnet!", double: "Double points!" }[pw.kind]); snd.play.unlock(); }
  for (const k in g.power) if (k !== "shield" && (g.power[k] -= dt) <= 0) delete g.power[k];
  if (g.hits && (g.calmT -= dt) <= 0) { g.hits--; g.calmT = L.calm; if (!g.hits) banner("You lost him!"); }
  // the corner: lean the way the arrow points
  if (!g.practice) { if (g.s > line - 15 && !g.turnOk && g.lane === q.turn) { g.turnOk = true; snd.play.ready(); } if (g.s > line && !g.turnOk) { g.turnOk = true; hit({ kind: "turn" }); if (g.over) return; }
    if (g.s >= stretchEnd(q)) { g.s = g.s - stretchEnd(q) + BEND; g.turnOk = false; g.track.shift(); g.old && scene.drop(g.old); g.old = q; add(after(g.track[0])); q = g.track[0]; } if (g.old && g.s > BEND + 12) { scene.drop(g.old); g.old = null; }
    const z = Math.floor(g.d / ZONE); if (z > g.zone) { g.zone = z; banner(ZONES[z % 4].name); snd.play.wave(); } hint(q, v); } else practice(dt);
}
function take(c) { c.got = true; g.coins++; g.points += 5 * (g.power.double ? 2 : 1); g.chain = g.t - (g.chainAt || -9) < 0.6 ? Math.min(12, g.chain + 1) : 0; g.chainAt = g.t; const f = 700 * 2 ** (g.chain / 12); snd.tone(f, f * 1.5, 0.16, 0.14, "triangle"); $("coins").textContent = g.coins; bump($("coins")); const p = g.me; for (let i = 0; i < 5; i++) scene.p.add(p.mx, 1 + g.y, p.mz, rnd(-2, 2), rnd(1, 4), rnd(-2, 2), 0xffe27a, 0.35, 0.45, 5); }
function dust(n) { const p = g.me; if (p) for (let i = 0; i < n; i++) scene.p.add(p.mx + rnd(-0.4, 0.4), 0.12, p.mz + rnd(-0.4, 0.4), rnd(-1.5, 1.5), rnd(0.4, 1.8), rnd(-1.5, 1.5), 0xc8a078, rnd(0.3, 0.7), 0.45); }
/** Say what to do for the first few of each kind (always on Easy). Corners always get an arrow. */
function hint(q, v) {
  const line = q.len - BEND, left = (line - g.s) / v; if (left < 2 && left > 0) { cue(q.turn < 0 ? "left" : "right", g.turnOk ? "Hold it!" : q.turn < 0 ? "LEFT!" : "RIGHT!"); return; }
  const o = q.obs.find((k) => !k.done && k.s > g.s - 0.3); if (!o || (g.level !== "easy" && (g.told[o.kind] || 0) >= 3)) return cue(""); const t = (o.s - g.s) / v; if (t > 1.35 || t < 0.05) return cue(""); if (o.kind === "beam") return cue("duck", "DUCK!"); if (o.kind !== "block") return cue("jump", "JUMP!"); if (!o.lanes.includes(g.lane)) return cue(""); const free = [-1, 0, 1].filter((l) => !o.lanes.includes(l)).sort((a, b) => Math.abs(a - g.lane) - Math.abs(b - g.lane))[0]; cue(free < g.lane ? "left" : "right", free === 0 ? "MIDDLE!" : free < 0 ? "LEFT!" : "RIGHT!");
}
function finish() {
  const score = Math.round(g.points), best = +store.get("best", 0), rec = score > best, m = Math.round(g.d); if (rec) { store.set("best", score); store.set("bestM", m); } const had = OUTFITS.filter((o) => o.need <= g.bank).length; g.bank += g.coins; store.set("bank", g.bank); const got = OUTFITS.filter((o) => o.need <= g.bank).length > had;
  $("overTitle").textContent = rec ? "New best run!" : { log: "Tripped on a log!", beam: "Bonk! Duck lower!", gap: "Mind the gap!", block: "Statue in the face!", turn: "Missed the corner!" }[g.why?.kind] || "Caught!"; $("overScore").textContent = score.toLocaleString(); $("overText").textContent = `${m} m and ${g.coins} coin${g.coins === 1 ? "" : "s"}.` + (got ? " New outfit unlocked! Find it in the menu." : ""); $("overHint").textContent = input === camera ? "Hold both hands up to run again" : ""; $("vignette").classList.remove("danger"); rec ? snd.play.win() : snd.play.lose(); show("over");
  const p = mg?.submitScore?.(score, BOARD); Promise.resolve(p).then(() => mg?.refreshBoard?.(BOARD)).catch(() => {}); window.MGRounds && MGRounds.end();
}

// ---------- drawing ----------
let shownScore = -1, heartKey = "";
function hud() {
  const s = Math.round(g.points); if (s !== shownScore) { shownScore = s; $("score").textContent = s.toLocaleString(); } $("dist").textContent = g.practice ? "Practice" : Math.round(g.d) + " m"; if (!g.coins) $("coins").textContent = "0"; const n = LEVELS[g.level].strikes, key = n + ":" + g.hits; if (key !== heartKey) { heartKey = key; $("hearts").replaceChildren(...Array.from({ length: n }, (_, i) => { const e = document.createElement("i"); if (i >= n - g.hits) e.className = "off"; return e; })); $("hearts").setAttribute("aria-label", `${n - g.hits} of ${n} chances left`); }
  $("vignette").classList.toggle("danger", g.hits > 0 && !g.over && g.screen === "play"); const P = $("powers"), list = Object.entries(g.power); while (P.children.length > list.length) P.lastChild.remove(); while (P.children.length < list.length) { const d = document.createElement("div"); d.append(document.createElement("i"), document.createElement("span")); P.append(d); } list.forEach(([k, t], i) => { const d = P.children[i]; d.style.setProperty("--c", { shield: "#2f9dff", magnet: "#ff4a6a", double: "#e0a800" }[k]); d.firstChild.style.transform = `scaleX(${Math.min(1, t / 10)})`; d.lastChild.textContent = { shield: "Shield", magnet: "Magnet", double: "2x points" }[k]; });
}
function place(dt, now) {
  const q = g.track[0], idle = g.screen === "menu" || g.screen === "loading" || g.screen === "oops" || g.screen === "ready"; if (idle) { g.phase += dt * 2.4; g.spin = (g.spin || 0) + dt * 0.12; }
  const p = along(q, g.s), rx = Math.cos(p.a), rz = Math.sin(p.a), R = scene.runner, G = scene.guard, wx = p.x + rx * g.x, wz = p.z + rz * g.x; R.root.position.set(wx, g.y, wz); R.root.rotation.y = -p.a; const tilt = input && input === camera ? clamp(camera.moves.tilt || 0, -0.5, 0.5) : 0;
  R.pose({ phase: g.phase, air: !!g.air, vy: g.vy, slide: g.slide, tilt, side: g.side || 0, trip: g.trip, shield: g.power.shield, idle: idle || g.count > 0 && g.count > 2.4 }, dt); scene.blob.position.set(wx, 0.03, wz); scene.blob.scale.setScalar(1 - g.y * 0.2); R.root.visible = !(g.safe > 0 && g.trip <= 0 && !g.over && Math.sin(now / 45) > 0.4);
  // the guardian: close at the start and after a stumble, far behind when you run well
  const near = g.over ? 0 : g.count > 0 ? 0.35 : g.practice || idle ? 1 : g.hits ? 0.12 : 1; g.chase += (near - g.chase) * (1 - Math.exp(-dt * (g.hits || g.over ? 4 : 0.9))); const back = g.over ? Math.max(0.6, 2.4 - g.over * 1.6) : 2.5 + g.chase * 9, gx = (g.x > 0 ? -1 : 1) * (g.over ? 0.8 : 2.5), gs = g.s - back; G.root.visible = !idle && !g.practice && g.chase < 0.93; const b = gs < BEND && g.old ? along(g.old, stretchEnd(g.old) - (BEND - gs)) : along(q, gs); g.gx = (g.gx ?? gx) + (gx - (g.gx ?? gx)) * (1 - Math.exp(-dt * 3)); G.root.position.set(b.x + Math.cos(b.a) * g.gx, 0, b.z + Math.sin(b.a) * g.gx); G.root.rotation.y = -b.a; G.pose(g.over ? 1.2 : g.phase * 0.55, g.over ? Math.min(1, g.over * 1.4) : 0);
  if (g.over) { R.body.position.y -= Math.min(0.5, g.over * 0.6); R.body.rotation.x = -Math.min(1.35, g.over * 2.2); }
  const zone = g.d / ZONE, zi = Math.floor(zone), zk = clamp((zone - zi - 0.9) * 10, 0, 1); if (!idle) scene.paint((zi + zk) % 4); for (const s of [g.old, ...g.track]) if (s) { scene.coins(s, s === q ? g.s : 0); for (const f of s.fires) f.scale.setScalar(2.4 + Math.sin(now / 70 + f.position.z) * 0.3); if (s.power && !s.power.got) s.power.mesh.rotation.y = now / 500; }
  const cx = g.x * 0.62; g.me = { a: p.a, y: g.y, mx: wx, mz: wz }; const view = { a: p.a, y: g.y, mx: p.x + rx * cx, mz: p.z + rz * cx, roll: g.side || 0, fast: g.screen === "play" && g.v ? clamp((g.v - 9) / 12, 0, 1) : 0 }; if (idle) Object.assign(view, { spin: Math.sin(g.spin) * 0.7 + 2.7, far: 5.2, high: 2.1, up: 0.5 }); if (g.over) Object.assign(view, { far: 6.4 - Math.min(2, g.over), high: 3.9 - Math.min(1.2, g.over) }); $("speed").style.opacity = scene.calm ? 0 : view.fast * 0.55 * (g.screen === "play" ? 1 : 0); scene.frame(g.screen === "pause" ? 0 : dt, view);
}
const BONES = [[11, 12], [11, 13], [13, 15], [12, 14], [14, 16], [11, 23], [12, 24], [23, 24], [23, 25], [25, 27], [24, 26], [26, 28]];
let pipAt = 0;
function drawPip(now) {
  if (pip.hidden || now - pipAt < 40 || !camera?.video?.videoWidth) return; pipAt = now; const big = g.screen === "ready"; if (pip.width !== (big ? 640 : 240)) { pip.width = big ? 640 : 240; pip.height = big ? 480 : 180; } const v = camera.video, w = pip.width, h = pip.height, ar = v.videoWidth / v.videoHeight, dw = h * ar, ox = (w - dw) / 2, X = (x) => ox + x * h, m = camera.moves, U = h / 180; pen.save(); pen.translate(w, 0); pen.scale(-1, 1); pen.drawImage(v, ox, 0, dw, h); pen.restore();
  if (m.base) { const b = m.base; pen.lineWidth = 2 * U; for (const s of [-1, 1]) { const x = X(b.x + s * 0.5 * b.size); pen.strokeStyle = m.lane === s ? "#ffe27a" : "rgba(255,255,255,.5)"; pen.setLineDash([6 * U, 5 * U]); pen.beginPath(); pen.moveTo(x, 0); pen.lineTo(x, h); pen.stroke(); } const y = (b.y + 0.45 * b.size) * h; pen.strokeStyle = m.duck ? "#ffe27a" : "rgba(120,255,190,.55)"; pen.beginPath(); pen.moveTo(0, y); pen.lineTo(w, y); pen.stroke(); pen.setLineDash([]); }
  if (camera.pts) { const P = camera.pts, col = m.air ? "#7dffb0" : m.duck ? "#ff9ad0" : "#ffe27a"; pen.lineCap = "round"; for (const [lw, c] of [[7, "rgba(30,12,4,.7)"], [4, col]]) { pen.strokeStyle = c; pen.lineWidth = lw * U; for (const [a, b] of BONES) if (P[a].v > 0.4 && P[b].v > 0.4) { pen.beginPath(); pen.moveTo(X(P[a].x), P[a].y * h); pen.lineTo(X(P[b].x), P[b].y * h); pen.stroke(); } pen.beginPath(); pen.arc(X(P[0].x), P[0].y * h, 9 * U, 0, 7); pen.stroke(); } }
  else { pen.fillStyle = "rgba(30,12,8,.7)"; pen.fillRect(0, h - 26 * U, w, 26 * U); pen.fillStyle = "#ffe27a"; pen.font = `bold ${14 * U}px sans-serif`; pen.textAlign = "center"; pen.fillText("I can't see you!", w / 2, h - 8 * U); }
  if (m.handsUp > 80 && (big || g.screen === "over" || g.screen === "pause")) { pen.fillStyle = "#7dffb0"; pen.fillRect(0, h - 8 * U, w * Math.min(1, m.handsUp / 900), 8 * U); }
}
/** The camera screens need no buttons: just stand there, or hold both hands up. */
function handsFree(now) {
  const m = camera.moves, up = m.handsUp > 900 && now - g.since > 1400; if (g.screen === "ready") { if (!m.seen) { $("readyTitle").textContent = "Get in the picture"; $("readyText").textContent = "Step back until I can see your head, shoulders and hips."; g.got = 0; } else if (!m.base) { $("readyTitle").textContent = "Stand still"; $("readyText").textContent = "Stand in the middle, where you want to run."; g.got = 0; } else { $("readyTitle").textContent = "Got you!"; $("readyText").textContent = "Hold both hands up to start!"; if (up && !g.starting) { g.starting = true; gate().then((ok) => { g.starting = false; if (ok && g.screen === "ready") begin(); }); } } }
  if (g.screen === "over" && up && !g.starting) again(); if (g.screen === "pause") { if (g.lost ? m.seen && now - (g.back ||= now) > 700 : up) { g.back = 0; resume(); } else if (!m.seen) g.back = 0; }
  if (g.screen === "play" && !g.over && now - camera.lastSeen > 1500) pause("Where did you go?", "Step back into the picture and the run carries on.");
}
let last = performance.now(), slow = 0;
function loop(now) {
  requestAnimationFrame(loop); const real = Math.min(0.25, Math.max(0.001, (now - last) / 1000)); last = now; if (g.screen === "play" && !document.hidden) { slow = slow * 0.985 + (real > 0.03 ? 0.015 : 0); if (slow > 0.6 && scene.quality > 0.5) { scene.quality = Math.max(0.5, scene.quality - 0.17); slow = 0; scene.resize(); } }
  if (input) { try { input.update(now); } catch (e) { if (!g.warned) { g.warned = true; console.warn("body tracking:", e); } } if (input === camera) handsFree(now); }
  for (let t = real; t > 0.0005 && g.screen === "play"; t -= 0.034) tick(Math.min(0.034, t)); // small steps, so a slow computer never skips an obstacle
  if (g.screen === "play") hud(); place(Math.min(0.05, real), now); drawPip(now);
}
async function again() { if (g.screen !== "over" || g.starting) return; g.starting = true; const ok = await gate(); g.starting = false; if (ok && g.screen === "over") { mg?.startPlaying?.(); startRun(); } }
$("goCam").onclick = $("retry").onclick = useCamera; $("goKeys").onclick = $("oopsKeys").onclick = playKeys; $("oopsMenu").onclick = $("readyMenu").onclick = $("quit").onclick = $("toMenu").onclick = goMenu; $("resume").onclick = resume; $("again").onclick = again; $("pauseBtn").onclick = () => pause(); $("allGames").onclick = () => { camera?.stop(); location.href = "../index.html"; };
$("mute").onclick = () => { snd.wake(); $("mute").textContent = snd.toggleMute() ? "🔇" : "🔊"; }; $("mute").textContent = snd.isMuted() ? "🔇" : "🔊"; addEventListener("keydown", (e) => { if (e.code === "Escape" || e.code === "KeyP") g.screen === "pause" ? resume() : pause(); if (e.code === "Enter" && !e.target.closest?.("button,input")) { if (g.screen === "over") again(); else if (g.screen === "pause") resume(); } }); document.addEventListener("visibilitychange", () => { if (document.hidden) pause("Paused"); });
window.Temple = { g, scene, keys, tick, get camera() { return camera; }, get input() { return input; }, LEVELS }; // for tests and tinkering in the console
clearRun(); wardrobe(); show("menu"); requestAnimationFrame(loop);
