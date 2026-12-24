// Top Shelf: Real Stick. The real Top Shelf (Unity, in ../../top-shelf/Build), played with a real lacrosse stick in front of the camera.
// This page watches you (stick.js), and tells the game about it (Assets/Scripts/StickCam.cs in the marshellis/top-shelf repo).
// PRIVACY: camera pictures are read by the model on this device and thrown away. Nothing is recorded, saved or sent.
import { CameraArms } from "../kit/arms.js";
import { Stick, throwMessage, spot, clamp } from "./stick.js";
const $ = (id) => document.getElementById(id), BUILD = "../../top-shelf/Build/", BOARD = "hand-wizard-stick";
const store = { get: (k, d) => { try { return localStorage.getItem("topstick:" + k) ?? d; } catch { return d; } }, set: (k, v) => { try { localStorage.setItem("topstick:" + k, v); } catch { /* private window */ } } };
const saved = () => { try { const m = JSON.parse(store.get("swing", "null")); return m && [m.hard, m.x, m.y].every(Number.isFinite) ? m : null; } catch { return null; } };
const mg = window.Marshellis ? window.Marshellis.init({ game: "hand-wizard", chip: "#mg-chip", account: "#mg-account", board: "#mg-board" }) : null; window.__tsmg = mg || undefined; // the game asks this for your name and for online passes

class CameraStick extends CameraArms {
  constructor() { super(); this.stick = new Stick(saved() || {}); this.on = null; }
  ready() { this.stick.reset(); }
  update(t) {
    const res = this.next(t); if (!res) return; this.gap = (this.gap ?? 33) * 0.95 + Math.min(250, t - (this.at ?? t - 33)) * 0.05; this.at = t; const lm = res.landmarks[0], D = res.worldLandmarks?.[0]; this.pts = lm ? lm.map((p) => ({ x: (1 - p.x) * this.ar, y: p.y, v: p.visibility ?? 1 })) : null;
    this.on(this.stick.push(this.pts, lm && D ? D.map((p) => ({ x: -p.x, y: -p.y, z: -p.z })) : null, t), t); if (this.stick.seen) this.lastSeen = t;
  }
}

// ---- the game ----
let unity = null, ready; const loaded = new Promise((ok, no) => { ready = { ok, no }; }); loaded.catch(() => {});
/** A slow computer shares its time between drawing the game and watching you. The game turns its own graphics down first (Perf.cs in the top-shelf repo);
 *  if camera pictures are still slow after that, it is drawn a bit less sharp, because your stick comes first. */
let sharpAt = 0;
function keepUp(t) { const M = unity?.Module, now = M?.devicePixelRatio || devicePixelRatio || 1; if (!M || t - sharpAt < 9000 || !(s.camera.gap > 47) || now > 1 || now <= 0.65) return; sharpAt = t; M.devicePixelRatio = now > 0.8 ? 0.8 : 0.65; }
const tell = (what, v = "") => { try { unity?.SendMessage("StickCam", what, String(v)); } catch (e) { console.warn("game:", e); } };
const progress = (f, text) => { $("load").firstElementChild.style.transform = `scaleX(${clamp(f, 0, 1)})`; if (text) $("load").lastElementChild.textContent = text; };
async function loadGame() {
  // the data file is cut into pieces for the website (Tools/site_build.py in the top-shelf repo)
  const list = await fetch(BUILD + "parts.json").then((r) => { if (!r.ok) throw new Error("parts " + r.status); return r.json(); }); let got = 0;
  const bufs = await Promise.all(list.parts.map(async (name) => { const r = await fetch(BUILD + name); if (!r.ok) throw new Error("missing " + name); if (!r.body) return r.arrayBuffer(); const reader = r.body.getReader(), chunks = []; for (;;) { const { done, value } = await reader.read(); if (done) return new Blob(chunks).arrayBuffer(); chunks.push(value); got += value.length; progress((0.7 * got) / list.size); } }));
  await new Promise((ok, no) => { const s = document.createElement("script"); s.src = BUILD + "WebGL.loader.js"; s.onload = ok; s.onerror = () => no(new Error("loader")); document.body.append(s); });
  unity = await window.createUnityInstance($("unity-canvas"), { arguments: [], dataUrl: URL.createObjectURL(new Blob(bufs)), frameworkUrl: BUILD + "WebGL.framework.js.unityweb", codeUrl: BUILD + "WebGL.wasm.unityweb", streamingAssetsUrl: "StreamingAssets", companyName: "Marshellis", productName: "Top Shelf", productVersion: "1.0", devicePixelRatio: Math.min(devicePixelRatio || 1, 1.25), showBanner: (m, type) => { if (type === "error") console.warn(m); } }, (p) => progress(0.7 + 0.3 * p));
  progress(1); $("load").classList.add("done");
}
loadGame().then(ready.ok, (e) => { console.warn("load:", e); progress(0, "The game didn't load. Check your internet and reload."); ready.no(e); });

// ---- screens ----
const s = { screen: "menu", want: "practice", camera: null, shots: [], state: { where: "menu" }, since: 0, okFor: 0, last: 0 }, SCREENS = ["menu", "loading", "learn", "oops"], pip = $("pip"), pen = pip.getContext("2d");
function show(name) { s.screen = name; s.since = performance.now(); s.okFor = 0; for (const k of SCREENS) $(k).hidden = k !== name; const cam = s.camera?.stream && (name === "learn" || name === "play"); pip.hidden = !cam; $("pace").hidden = !cam || name !== "play"; pip.classList.toggle("large", name === "learn"); $("leave").hidden = name !== "play" && name !== "mouse"; cue(); if (name !== "play") $("pops").replaceChildren(); }
function cue(text = "") { $("cue").hidden = !text; if ($("cueText").textContent !== text) $("cueText").textContent = text; }
function pop(text, color = "#fff") { const d = document.createElement("div"); d.textContent = text; d.style.cssText = `left:50%;top:74%;color:${color}`; $("pops").replaceChildren(d); setTimeout(() => d.remove(), 1000); }
const say = (a, b) => { if ($("learnTitle").textContent !== a) $("learnTitle").textContent = a; if ($("learnText").textContent !== b) $("learnText").textContent = b; };
const wait = (t) => { $("loadText").textContent = t; };
function menu() { s.camera?.stop(); tell("Turn", "0"); tell("Menu"); const b = +store.get("best", 0); $("best").textContent = b ? `Your best practice score: ${b.toLocaleString()}` : ""; $("relearn").hidden = !saved(); show("menu"); }
let busy = false;
async function go(want, learnAgain) {
  if (busy) return; busy = true; s.want = want; show("loading"); wait("Getting ready…");
  try {
    if (mg && !(await mg.gate())) { show("menu"); return; }
    s.camera ??= new CameraStick(); s.camera.on = picture; await s.camera.start(wait); if (s.screen !== "loading") { s.camera.stop(); return; }
    wait("Getting the field ready…"); await loaded; if (s.screen !== "loading") { s.camera.stop(); return; }
    s.learning = learnAgain || !(saved()?.pass && saved().low); /* taught before passes were part of it: once more */ s.shots = []; s.easy = []; s.camera.stick.reset(); if (s.learning) s.camera.stick.swing.mine = new Stick().swing.mine; show("learn");
  } catch (e) {
    console.warn("camera:", e); s.camera?.stop(); if (s.screen !== "loading") return; const no = e.name === "NotAllowedError", none = e.name === "NotFoundError" || e.name === "OverconstrainedError", inUse = e.name === "NotReadableError";
    $("oopsTitle").textContent = no ? "The camera is blocked" : none ? "No camera found" : inUse ? "The camera is busy" : "Something didn't load"; $("oopsText").textContent = no ? "Click the camera or lock icon next to the web address, choose Allow, then try again. A grown-up may need to allow it on a tablet." : none ? "Plug in a camera or try a laptop. You can still play with the mouse from the menu." : inUse ? "Another app is using it. Close video calls and other camera apps, then try again." : "Check your internet and try again."; show("oops");
  } finally { busy = false; }
}
function play() { show("play"); s.handsAt = sharpAt = performance.now(); mg?.startPlaying?.(); tell("Turn", "1"); tell("Stick", s.camera.stick.message()); if (s.want !== "menu") tell("Play", s.want); }

/** Getting you set up: in the picture, stick in both hands, and (the first time) three shots so it knows your swing. */
function learn(now, t) {
  const k = s.camera.stick, dt = Math.min(200, t - s.last); s.last = t;
  if (!k.seen) return void ((s.okFor = 0), say("Get in the picture", "Step back until I can see your head, your hands and your belt."));
  if (!k.base) return void say("Stand still for a second", "Stand in the middle, facing the screen.");
  if (k.size > 0.27) return void ((s.okFor = 0), say("Take a big step back", "Your stick needs room, and I need to see both hands."));
  if (!k.handsSeen || k.rightTop === null) return void ((s.okFor = 0), say("Hold your stick up", "Both hands on it, like you're cradling."));
  s.okFor += dt; if (!s.learning) { say("Got you!", k.rightTop ? "Right hand on top. Here we go!" : "Left hand on top. Here we go!"); if (s.okFor > 1300) play(); return; }
  if (s.easy.length >= 2) { if (t - s.doneAt > 1100) play(); return; }
  if (s.shots.length >= 3) return learnPass(now, t, k);
  if (s.okFor > 900 && now.shot) { s.shots.push(now.shot); if (s.shots.length === 3) { store.set("swing", JSON.stringify(k.swing.learn(s.shots))); s.doneAt = t; say("Got your swing!", "Now an easy one…"); return; } }
  say(s.shots.length ? `${3 - s.shots.length} more!` : "Shoot at the middle, three times", s.shots.length ? "Nice. Same again: your normal hard shot at the middle." : "Pretend there's a ball. Wind up and take your normal hard shot, straight at the screen.");
}
/** Then two easy throws, so it can tell your pass from your shot. */
function learnPass(now, t, k) {
  if (t - s.doneAt < 1100) return; const w = k.swing; if (s.okFor > 900 && now.shot) {
    s.hardOne = now.shot.wide > w.mine.low * 0.85; if (!s.hardOne) { s.easy.push(now.shot); if (s.easy.length === 2) { store.set("swing", JSON.stringify(w.learnPass(s.easy))); s.doneAt = t; say("Got your pass!", "Easy throw: pass. Hard swing: shot."); return; } }
  }
  say(s.hardOne ? "That was a shot! Easier." : s.easy.length ? "One more easy one!" : "Now two easy throws", "Toss it softly, like a pass to a friend close by.");
}
function picture(now, t) {
  const k = s.camera.stick; if (s.screen === "learn") return learn(now, t); if (s.screen !== "play") return;
  if (!k.seen) { if (t - s.camera.lastSeen > 700) { cue("Step back into the picture"); tell("Lost"); } return; } if (k.handsSeen) s.handsAt = t; cue(t - s.handsAt > 1100 ? "Show me both hands on your stick" : ""); keepUp(t);
  tell("Stick", k.message()); if (now.dodge && s.state.ball) { s.dodge = now.dodge.kind; tell("Dodge", `${now.dodge.kind}|${now.dodge.side}`); }
  if (now.call && s.state.match && !s.state.ball && t - (s.calledAt ?? -9999) > 1200) { s.calledAt = t; tell("Call"); pop("Over here!", "#8fd0ff"); } if (now.snap && s.state.where === "faceoff") tell("Snap");
  if (now.shot) { const had = s.state.ball; tell("Throw", throwMessage(now.shot)); if (s.state.where === "practice" && had) now.shot.soft ? pop("Pass!", "#8fd0ff") : pop(spot(now.shot), "#ffe27a"); if (!now.shot.soft) s.spot = spot(now.shot); }
  pace(k.run); if (now.up && s.state.where === "over") again();
}
/** Which speed your feet are doing, lit up over the camera window, so you can feel where walking turns into jogging and running. */
function pace(run) { const n = run > 0.8 ? 3 : run > 0.45 ? 2 : run > 0.12 ? 1 : 0; if (n !== s.pace) { s.pace = n; $("pace").dataset.n = n; $("paceText").textContent = ["Feet still", "Walking", "Jogging", "Running!"][n]; } }
let asking = false; async function again() { if (asking || performance.now() - s.overAt < 1200) return; asking = true; const ok = !mg || (await mg.gate()); if (ok && s.screen === "play" && s.state.where === "over") tell("Again"); setTimeout(() => { asking = false; }, 900); }
/** The game says what is going on: see Game.StickState in the top-shelf repo. */
window.topShelfState = (text) => {
  const [where, ball, shots, goals, score, mph, last, match, dodges = 0, snap] = text.split("|"), was = s.state; s.state = { where, ball: ball === "1", shots: +shots, goals: +goals, score: +score, mph: +mph, last, match: match === "1", dodges: +dodges, snap: snap === "1" };
  if (s.screen === "play") { // said only once the game has really done it
    if (snap === "1" && !was.snap) pop("NOW! Snap it!", "#7dffb0");
    if (+dodges > (was.dodges ?? 0) && s.dodge) pop({ roll: "Roll dodge!", split: "Split dodge!", face: "Face dodge!", step: "Dodge!" }[s.dodge], "#7dffb0"); s.dodge = null;
    if (where === "practice" && +shots > was.shots && s.spot) pop(`${s.spot}  ${mph} mph`, "#ffe27a"); s.spot = null;
  }
  if (where === "over" && was.where !== "over") { s.overAt = performance.now(); if (!s.state.match && s.screen === "play") { if (+score > +store.get("best", 0)) store.set("best", score); Promise.resolve(mg?.submitScore?.(+score, BOARD)).then(() => mg?.refreshBoard?.(BOARD)).catch(() => {}); } }
};
window.topShelfRoundEnd = () => { window.MGRounds && MGRounds.end(); };

// ---- the camera window: you, your bones, and the line of your stick ----
const BONES = [[11, 12], [11, 13], [13, 15], [12, 14], [14, 16], [11, 23], [12, 24], [23, 24]]; let pipAt = 0;
function drawPip(t) {
  const cam = s.camera; if (pip.hidden || t - pipAt < 45 || !cam?.video?.videoWidth) return; pipAt = t; const big = s.screen === "learn"; if (pip.width !== (big ? 640 : 240)) { pip.width = big ? 640 : 240; pip.height = big ? 480 : 180; }
  const v = cam.video, w = pip.width, h = pip.height, dw = (h * v.videoWidth) / v.videoHeight, ox = (w - dw) / 2, X = (p) => ox + p.x * h, U = h / 180, k = cam.stick; pen.save(); pen.translate(w, 0); pen.scale(-1, 1); pen.drawImage(v, ox, 0, dw, h); pen.restore(); pen.lineCap = "round";
  const line = (a, b, wide, col) => { pen.strokeStyle = col; pen.lineWidth = wide * U; pen.beginPath(); pen.moveTo(...a); pen.lineTo(...b); pen.stroke(); };
  if (!cam.pts || !k.seen) { pen.fillStyle = "rgba(4,16,24,.7)"; pen.fillRect(0, h - 26 * U, w, 26 * U); pen.fillStyle = "#ffe27a"; pen.font = `bold ${14 * U}px sans-serif`; pen.textAlign = "center"; pen.fillText("I can't see you!", w / 2, h - 8 * U); return; }
  const P = cam.pts; for (const [a, b] of BONES) if (P[a].v > 0.4 && P[b].v > 0.4) line([X(P[a]), P[a].y * h], [X(P[b]), P[b].y * h], 2.5, "rgba(255,255,255,.75)");
  if (k.handsSeen && k.top && k.bottom) { const mx = (P[11].x + P[12].x) / 2, my = (P[11].y + P[12].y) / 2, z = k.size, at = (q) => [ox + (mx + q.x * z) * h, (my - q.y * z) * h], T = k.top, a = k.axis, end = { x: T.x + a.x * 1.1, y: T.y + a.y * 1.1 }; line(at(k.bottom), at(end), 7, "rgba(4,16,24,.75)"); line(at(k.bottom), at(end), 4, k.winding ? "#ff8a2a" : "#7dffb0"); pen.strokeStyle = "#fff"; pen.lineWidth = 3 * U; pen.beginPath(); pen.arc(...at(end), 9 * U, 0, 7); pen.stroke(); }
}
function loop(t) { requestAnimationFrame(loop); if (s.camera?.stream && (s.screen === "learn" || s.screen === "play")) { try { s.camera.update(t); } catch (e) { if (!s.warned) { s.warned = true; console.warn("tracking:", e); } } } drawPip(t); }

// ---- little drawings of a player with a stick ----
function drawing(cv, { l, r, tip, head = [0, -34], arrow }) {
  cv.width = cv.height = 220; const c = cv.getContext("2d"); c.translate(110, 104); c.scale(2, 2); c.lineCap = c.lineJoin = "round"; const L = (...p) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(...q) : c.moveTo(...q))); c.stroke(); }, elbow = (a, b, k) => [(a[0] + b[0]) / 2 + k, (a[1] + b[1]) / 2 + 5];
  for (const [w, col] of [[11, "rgba(4,16,24,.85)"], [6, "#fff"]]) { c.strokeStyle = c.fillStyle = col; c.lineWidth = w; L([-10, 44], [0, 14], [10, 44]); L([0, 14], [0, -16]); L([-9, -16], elbow([-9, -16], l, -6), l); L([9, -16], elbow([9, -16], r, 6), r); c.beginPath(); c.arc(...head, w > 8 ? 11 : 8, 0, 7); c.fill(); }
  const low = r[1] > l[1] ? r : l, d = Math.hypot(tip[0] - low[0], tip[1] - low[1]), ux = (tip[0] - low[0]) / d, uy = (tip[1] - low[1]) / d; c.strokeStyle = "#ff8a2a"; c.lineWidth = 3.5; L([low[0] - ux * 5, low[1] - uy * 5], tip); c.save(); c.translate(tip[0] + ux * 6, tip[1] + uy * 6); c.rotate(Math.atan2(uy, ux)); c.lineWidth = 3; c.fillStyle = "rgba(255,255,255,.3)"; c.beginPath(); c.moveTo(-6, -2); c.lineTo(6, -7); c.lineTo(9, 0); c.lineTo(6, 7); c.lineTo(-6, 2); c.closePath(); c.fill(); c.stroke(); c.restore();
  if (arrow) { const [x, y, a] = arrow; c.strokeStyle = "#ffe27a"; c.lineWidth = 4; c.translate(x, y); c.rotate(a); L([-8, 0], [8, 0]); L([2, -6], [8, 0], [2, 6]); }
}
for (const [look, b, text] of [[{ l: [-4, 4], r: [14, -14], tip: [24, -36] }, "Cradle", "Your stick moves, so does the one in the game."], [{ l: [0, -8], r: [18, -24], tip: [33, -37], arrow: [-26, -30, Math.PI] }, "Shoot", "Wind up and really swing. Faster is harder."], [{ l: [2, 6], r: [-12, -2], tip: [-38, -14], arrow: [-34, 14, Math.PI * 0.75] }, "Aim", "Finish where you want the ball to go."], [{ l: [-4, 4], r: [14, -14], tip: [24, -36], arrow: [-32, 26, Math.PI] }, "Move", "Run on the spot to go forward. Jog or walk to go slower. Step to the side to go sideways."], [{ l: [-2, 2], r: [12, -10], tip: [27, -28], arrow: [32, 10, 0] }, "Pass", "An easy throw goes to the teammate with the PASS tag. Stick up high to call for it."], [{ l: [4, 0], r: [-10, -18], tip: [-20, -33], arrow: [30, 24, 0] }, "Dodge", "Spin round, switch hands, pull it across your face, or step quickly to the side."]]) { const d = document.createElement("div"), c = document.createElement("canvas"), n = document.createElement("b"); drawing(c, look); c.style.width = innerHeight < 760 ? "78px" : "96px"; n.textContent = b; d.append(c, n, text); document.querySelector(".how").append(d); }

$("practice").onclick = () => go("practice"); for (const b of document.querySelectorAll("[data-play]")) b.onclick = () => go(b.dataset.play); $("relearn").onclick = () => go("practice", true); $("retry").onclick = () => go(s.want); for (const b of document.querySelectorAll(".back")) b.onclick = menu; $("leave").onclick = menu;
$("mouse").onclick = async () => { if (busy) return; busy = true; show("loading"); wait("Getting the field ready…"); try { if (mg && !(await mg.gate())) return void show("menu"); await loaded; if (s.screen !== "loading") return; tell("Turn", "0"); mg?.startPlaying?.(); show("mouse"); } catch { $("oopsTitle").textContent = "Something didn't load"; $("oopsText").textContent = "Check your internet and try again."; show("oops"); } finally { busy = false; } };
$("allGames").onclick = () => { s.camera?.stop(); location.href = "../index.html"; }; addEventListener("keydown", (e) => { if (e.code === "Escape" && s.screen === "play") menu(); });
menu(); window.Game = { s, picture, tell, show, play, learnOff: () => { s.learning = false; }, CameraStick, get unity() { return unity; } }; requestAnimationFrame(loop); // window.Game is for tests and tinkering in the console
