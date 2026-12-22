// Hand Wizard: the game itself. Rules and spells live here; see gestures.js, hands.js, waves.js, monsters.js, world.js, sound.js.
import * as T from "./vendor/three.mjs";
import { World, glow } from "./world.js";
import { Monster } from "./monsters.js";
import { CameraHands, PointerHands } from "./hands.js";
import { CircleSpotter } from "./gestures.js";
import { waveList, hpScale, freshStats, pickUpgrades, LEVELS, FINAL_WAVE } from "./waves.js";
import * as snd from "./sound.js";

const $ = (id) => document.getElementById(id), rnd = (a, b) => a + Math.random() * (b - a), clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const store = { get: (k, d) => { try { return localStorage.getItem("hand-wizard:" + k) ?? d; } catch { return d; } }, set: (k, v) => { try { localStorage.setItem("hand-wizard:" + k, v); } catch {} } };
const COLOR = { open: "#ff9a3c", fist: "#5cc8ff", peace: "#c4f4ff", point: "#d98bff", none: "#b9a9ff" };
const mg = window.Marshellis ? window.Marshellis.init({ game: "hand-wizard", chip: "#mg-chip", account: "#mg-account", board: "#mg-board" }) : null;

let world;
try { world = new World($("world")); } catch (e) { $("menu").querySelector(".scroll").innerHTML = "<h2>This game needs 3D graphics</h2><p class='sub'>Your browser has WebGL turned off. Try Chrome, Edge or Safari on another device.</p>"; throw e; }
const magic = $("magic"), pen = magic.getContext("2d"), pip = $("pip"), pipPen = pip.getContext("2d");
let W = 0, H = 0, DPR = 1;
function resize() { W = innerWidth; H = innerHeight; DPR = Math.min(devicePixelRatio || 1, 1.5); magic.width = W * DPR; magic.height = H * DPR; world.resize(); }
addEventListener("resize", resize); resize();

const g = { screen: "menu", level: store.get("level", "normal"), monsters: [], bolts: [], shots: [], rocks: [], texts: [], rings: [], stats: freshStats(), taken: {}, hp: 100, shield: 100, broken: 0, star: 0, ice: 0, score: 0, combo: 0, comboT: 0, wave: 0, queue: [], gap: 0, kills: 0, practice: null, shieldAt: -9, shielding: false, time: 0, ended: false, waveDone: 0, starSaid: false };
if (!LEVELS[g.level]) g.level = "normal";
let input = null, camera = null, pointer = null;
const spotters = new Map(), casts = new Map();

// ---------- screens ----------
const SCREENS = ["menu", "loading", "oops", "upgrade", "pause", "over"];
function show(name) {
  g.screen = name; for (const s of SCREENS) $(s).hidden = s !== name;
  const inGame = name === "play" || name === "upgrade" || name === "pause";
  $("hud").hidden = !inGame; $("pauseBtn").hidden = name !== "play"; $("tip").hidden = !(name === "play" && g.practice); pip.hidden = !(input?.kind === "camera" && name !== "menu" && name !== "oops" && name !== "loading");
  dwell.at = performance.now() + 700; dwell.el = null; snd.quiet(name === "pause"); if (name !== "play") snd.setMood(0);
}
const dwell = { el: null, t: 0, at: 0 };
function banner(text) { const b = $("banner"); b.textContent = text; b.classList.remove("go"); void b.offsetWidth; b.classList.add("go"); }
function pulse(cls, ms) { const v = $("vignette"); v.classList.add(cls); clearTimeout(v["t" + cls]); v["t" + cls] = setTimeout(() => v.classList.remove(cls), ms); }

for (const [id, l] of Object.entries(LEVELS)) { const b = document.createElement("button"); b.textContent = l.label; b.className = id === g.level ? "on" : ""; b.onclick = () => { g.level = id; store.set("level", id); [...$("levels").children].forEach((c) => c.classList.toggle("on", c === b)); }; $("levels").append(b); }
const showBest = () => { const b = +store.get("best", 0); $("best").textContent = b ? `Your best: ${b.toLocaleString()} points, wave ${store.get("bestWave", 1)}` : ""; };
showBest();

async function useCamera() {
  snd.wake(); show("loading"); const say = (t) => { $("loadText").textContent = t; }; say("Getting ready…");
  try { camera ??= new CameraHands(); await camera.start(say); input = camera; begin(); }
  catch (e) {
    console.warn("camera:", e); const denied = e.name === "NotAllowedError", none = e.name === "NotFoundError" || e.name === "OverconstrainedError", busy = e.name === "NotReadableError";
    $("oopsTitle").textContent = denied ? "The camera is blocked" : none ? "No camera found" : busy ? "The camera is busy" : "The hand magic didn't load";
    $("oopsText").textContent = denied ? "Click the camera or lock icon next to the web address, choose Allow, then try again. A grown-up may need to allow it on a tablet." : none ? "Plug in a camera or try a laptop, tablet or phone. You can still play with a mouse or your finger." : busy ? "Another app is using it. Close video calls and other camera apps, then try again." : "Check your internet and try again, or play with a mouse or your finger.";
    show("oops");
  }
}
function useMouse() { snd.wake(); camera?.stop(); pointer ??= new PointerHands(); pointer.stop(); input = pointer; begin(); }
function goMenu() { camera?.stop(); input = null; clearField(); g.practice = null; world.skyTo = 0; showBest(); show("menu"); }
$("goCam").onclick = $("retry").onclick = useCamera; $("goMouse").onclick = $("oopsMouse").onclick = useMouse; $("quit").onclick = $("home").onclick = goMenu;
$("mute").textContent = snd.isMuted() ? "🔇" : "🔊"; $("mute").onclick = () => { snd.wake(); $("mute").textContent = snd.toggleMute() ? "🔇" : "🔊"; };
$("pauseBtn").onclick = () => pause("Paused", ""); $("resume").onclick = () => { if (g.screen !== "pause") return; if (input) input.lastSeen = Math.max(input.lastSeen, performance.now()); show("play"); snd.setMood(g.practice ? 0 : 1); };
$("again").onclick = async () => { if (g.screen !== "over" || !input) return; if (mg && !(await mg.gate())) return; startGame(); }; $("endless").onclick = () => { if (g.screen !== "over" || !g.won) return; g.won = false; g.ended = false; g.hp = g.stats.maxHp; offer(); };
function pause(title, text) { if (g.screen !== "play") return; $("pauseTitle").textContent = title; $("pauseText").textContent = text; show("pause"); }
document.addEventListener("visibilitychange", () => { if (document.hidden) pause("Paused", "Welcome back!"); });
addEventListener("keydown", (e) => { if (e.key === "Escape" || e.key === "p") { if (g.screen === "play") pause("Paused", ""); else if (g.screen === "pause") $("resume").click(); } if (input === pointer && g.screen === "play" && !e.repeat) { if (e.key === "e" || e.key === "2") mouseIce(); if (e.key === " " || e.key === "3") { e.preventDefault(); mouseMeteor(); } } });
addEventListener("pagehide", () => camera?.stop());
const mouseIce = () => { if (pointer) { pointer.show("peace", 350, performance.now()); castIce(pointer.hand); } };
const mouseMeteor = () => { if (pointer) { pointer.show("point", 500, performance.now()); castMeteor(pointer.hand.x, pointer.hand.y); } };
for (const b of document.querySelectorAll(".spell")) {
  const s = b.dataset.s;
  b.addEventListener("pointerdown", (e) => { if (input !== pointer || g.screen !== "play") return; e.preventDefault(); if (s === "fist") pointer.shield = true; if (s === "open") pointer.fire = true; if (s === "peace") mouseIce(); if (s === "point") mouseMeteor(); });
  for (const ev of ["pointerup", "pointerleave", "pointercancel"]) b.addEventListener(ev, () => { if (!pointer) return; if (s === "fist") pointer.shield = false; if (s === "open") pointer.fire = false; });
}

// ---------- starting, waves, ending ----------
function clearField() { for (const m of g.monsters) m.dispose(world.scene); for (const b of [...g.bolts, ...g.shots, ...g.rocks]) world.scene.remove(b.o); g.monsters = []; g.bolts = []; g.shots = []; g.rocks = []; g.texts = []; g.rings = []; }
function begin() { snd.startMusic(); mg?.startPlaying?.(); if (store.get("taught", "") !== input.kind) startPractice(); else startGame(); }
function reset() { clearField(); Object.assign(g, { stats: freshStats(), taken: {}, hp: 100, shield: 100, broken: 0, star: 0, ice: 0, score: 0, combo: 0, comboT: 0, wave: 0, queue: [], kills: 0, practice: null, ended: false, won: false, waveDone: 0, starSaid: false }); world.skyTo = 0; }
function startGame() { reset(); show("play"); nextWave(); }
function nextWave() {
  g.wave++; g.queue = waveList(g.wave); g.gap = 1.8; g.waveDone = 0; world.skyTo = Math.floor((g.wave - 1) / 5) % 2; const boss = g.wave % 5 === 0;
  $("wave").textContent = "Wave " + g.wave; banner(boss ? "BOSS!" : "Wave " + g.wave); boss ? snd.play.roar() : snd.play.wave(); snd.setMood(boss ? 2 : 1);
}
function offer() {
  const list = pickUpgrades(g.taken); if (!list.length) { show("play"); nextWave(); return; }
  $("upTitle").textContent = `Wave ${g.wave} beaten!`; $("upHow").textContent = input.kind === "camera" ? "Hold your hand over a card to take that power." : "Pick a power."; $("cards").replaceChildren(...list.map((u) => {
    const b = document.createElement("button"); b.className = "card"; b.dataset.dwell = ""; b.innerHTML = `<span>${u.icon}</span><b>${u.name}</b><em>${u.text}</em>`;
    b.onclick = () => { if (g.screen !== "upgrade") return; g.taken[u.id] = (g.taken[u.id] || 0) + 1; u.take(g.stats, g); g.hp = Math.min(g.stats.maxHp, g.hp + 15); snd.play.pick(); show("play"); nextWave(); }; return b; }));
  show("upgrade");
}
function finish(won) {
  if (g.ended) return; g.ended = true; g.won = won; const best = +store.get("best", 0), isBest = g.score > best; if (isBest) { store.set("best", g.score); store.set("bestWave", g.wave); }
  $("overTitle").textContent = won ? "You saved the forest!" : "The monsters got through"; $("overScore").textContent = g.score.toLocaleString(); $("overText").textContent = `${g.kills} monsters beaten, wave ${g.wave}, ${LEVELS[g.level].label}.` + (isBest ? " New best!" : ""); $("endless").hidden = !won; $("again").hidden = false;
  won ? snd.play.win() : snd.play.lose(); show("over"); mg?.submitScore?.(g.score)?.then?.(() => mg.refreshBoard?.()).catch?.(() => {}); mg?.refreshBoard?.()?.catch?.(() => {});
  window.MGRounds && MGRounds.end();
}

// ---------- practice ----------
const LESSONS = [
  { g: "✋", cam: "Hold up an open hand to shoot fire. Aim at the slimes!", mouse: "Hold the mouse button (or your finger) to shoot fire. Aim at the slimes!", set() { for (const x of [-4, 0, 4]) dummy(x); }, done: () => !g.monsters.length },
  { g: "✊", cam: "Make a fist to block the purple magic!", mouse: "Hold the Shield button, Shift, or right-click to block the purple magic!", set() { g.blocked = 0; g.gap = 1.2; }, tick(dt) { if ((g.gap -= dt) <= 0) { g.gap = 2.6; shoot(new T.Vector3(rnd(-4, 4), 4, -22), 0, 9); } }, done: () => g.blocked >= 2 },
  { g: "✌️", cam: "Make a peace sign to freeze them!", mouse: "Press the Ice button (or E) to freeze them!", set() { for (const x of [-3, 3]) dummy(x, 60); g.ice = 0; }, tick() { if (g.monsters.some((m) => m.frozen > 0)) g.iced = true; }, done: () => g.iced },
  { g: "☝️", cam: "Point one finger and draw a big circle in the air!", mouse: "Press the Meteor button (or Space) to drop a meteor!", set() { while (g.monsters.length < 3) dummy(rnd(-5, 5), 60); g.star = 100; g.met = false; }, tick() { if (!g.met) g.star = 100; }, done: () => g.met && !g.rocks.length },
];
function dummy(x, hp = 20) { const m = new Monster("blob", 1, x, -15); m.hp = m.maxHp = hp; m.dummy = true; addMonster(m); }
function startPractice() { reset(); g.practice = { i: -1, wait: 0 }; g.iced = false; $("wave").textContent = "Practice"; show("play"); lesson(); }
function lesson() { const p = g.practice; p.i++; if (p.i >= LESSONS.length) { store.set("taught", input.kind); $("tip").hidden = true; startGame(); return; } const l = LESSONS[p.i]; $("tipBig").textContent = l.g; $("tipText").textContent = l[input.kind === "camera" ? "cam" : "mouse"]; $("tip").hidden = false; p.wait = 0; l.set(); }
$("skip").onclick = () => { if (!g.practice || !input) return; store.set("taught", input.kind); startGame(); };
function tickPractice(dt) { const p = g.practice, l = LESSONS[p.i]; g.hp = 100; if (p.wait > 0) { if ((p.wait -= dt) <= 0) lesson(); return; } l.tick?.(dt); if (l.done()) { p.wait = 1.3; $("tipBig").textContent = "⭐"; $("tipText").textContent = ["You're a wizard!", "Great block!", "Brrr! Nice!", "KABOOM! You're ready."][p.i]; snd.play.pick(); } }

// ---------- monsters ----------
function addMonster(m) { g.monsters.push(m); world.scene.add(m.root, m.shadow); return m; }
function spawn(type, x) { const L = LEVELS[g.level], boss = type === "king" || type === "dragon"; return addMonster(new Monster(type, L.hp * hpScale(g.wave) * (boss && g.wave > 10 ? 1.3 : boss ? 0.8 : 1), x ?? (boss ? 0 : rnd(-4.6, 4.6)))); }
const v1 = new T.Vector3(), v2 = new T.Vector3();
function shoot(from, dmg, speed = 13, color = 0xff4df0, spread = 0) { const o = new T.Group(); o.add(glow(color, 2.6, 0.9), glow(0xffffff, 1, 1)); o.position.copy(from); world.scene.add(o); const dir = world.home.clone().add(new T.Vector3(spread, rnd(-0.4, 0.2), 0)).sub(from).normalize(); g.shots.push({ o, dir, speed, dmg, color, back: false }); snd.play.shot(); }
function hurtPlayer(dmg) {
  if (g.practice) { banner("Block it with a fist!"); return; } if (g.ended) return;
  g.hp = Math.max(0, g.hp - dmg * LEVELS[g.level].dmg); g.combo = 0; world.shake = Math.min(1.1, world.shake + 0.55); pulse("hurt", 130); snd.play.hurt(); if (g.hp <= 0) finish(false);
}
/** An attack arrives. Returns "reflect" (just raised the shield), "block" or "hit". */
function incoming(dmg, x) {
  if (g.shielding) { g.shield -= dmg * 1.1 * g.stats.shieldCost; const perfect = g.time - g.shieldAt < 0.5; g.blocked = (g.blocked || 0) + 1; v1.set(clamp(x, -3, 3), 2.8, 5); world.particles.burst(v1, [0x5cc8ff, 0xffffff], 22, 7, 0.35, 0.5, 2); world.shake = Math.min(1, world.shake + 0.22);
    if (perfect) { snd.play.reflect(); g.texts.push({ x: W / 2, y: H * 0.42, t: "PERFECT!", c: "#9ff0ff", life: 1, s: 1.8 }); return "reflect"; } snd.play.block(); return "block"; }
  hurtPlayer(dmg); return "hit";
}
function hit(m, dmg, color = "#ffd27a") {
  if (m.dying > 0 || m.dead) return; m.hp -= dmg; m.hurt = 1; const s = world.toScreen(m.center(v1).add(v2.set(rnd(-0.5, 0.5), m.d.r, 0))); g.texts.push({ x: s.x, y: s.y, t: Math.round(dmg), c: color, life: 0.8, s: dmg > 40 ? 1.5 : 1 });
  g.star = Math.min(100, g.star + Math.min(dmg, 40) * 0.17 * g.stats.starRate); if (m.hp <= 0) kill(m);
}
function kill(m) {
  m.dying = 0.35; m.charge = 0; m.center(v1); world.particles.burst(v1, m.boss ? [0xffe27a, 0xff5ad0, 0xffffff] : m.frozen > 0 ? [0xbff2ff, 0x5cc8ff] : [0xffc05a, 0xff6a3a, 0xc58bff], m.boss ? 220 : 30, m.boss ? 15 : 7, m.boss ? 1 : 0.6, m.boss ? 1.5 : 0.8); snd.play.die(); if (m.dummy) return;
  g.kills++; g.combo++; g.comboT = 3.6; const pts = Math.round(m.d.score * (1 + Math.min(g.combo - 1, 20) * 0.1) * LEVELS[g.level].score); g.score += pts; if (g.stats.heal) g.hp = Math.min(g.stats.maxHp, g.hp + g.stats.heal);
  if (m.boss) { snd.play.boom(); world.shake = 1.2; g.queue = []; for (const o of g.monsters) if (o !== m && !o.dying) { o.hp = 0; o.dying = 0.35; } for (const s of g.shots) world.scene.remove(s.o); g.shots = []; }
}
function think(m, dt) {
  if (m.dying > 0) { m.dying -= dt; if (m.dying <= 0) m.dead = true; return; } if (m.frozen > 0) { m.frozen -= dt; if (Math.random() < dt * 5) { m.center(v1); world.particles.add(v1.x + rnd(-1, 1), v1.y + rnd(-1, 1), v1.z + 1, 0, 0.6, 0, 0xc4f4ff, 0.4, 0.6); } return; } if (m.dummy) return;
  const p = m.pos, sp = m.d.speed * (1 + Math.min(g.wave, 20) * 0.018); m.swing = Math.max(0, m.swing - dt * 2.6);
  if (m.knock > 0) { p.z -= m.knock * dt; m.knock = Math.max(0, m.knock - dt * 22); return; }
  if (m.d.stop != null) { // shooters and bosses: come to a spot, then attack from there
    if (p.z < m.d.stop) p.z += sp * dt; else {
      if (m.boss) p.x = Math.sin(m.age * 0.45) * 5; m.cool -= dt; const wind = m.boss ? 0.95 : 0.75; m.charge = clamp(1 - m.cool / wind, 0, 1);
      if (m.cool <= 0) { m.charge = 0; m.phase++; const angry = m.hp < m.maxHp * 0.45; m.center(v1).z += 1.5; v1.y += m.boss ? 1.4 : 1;
        if (!m.boss) { shoot(v1, m.d.dmg); m.cool = rnd(2.8, 4); }
        else { const c = m.type === "king" ? 0xc05aff : 0xff7a20, n = m.type === "king" ? (angry ? 4 : 3) : angry ? 6 : 4, a = v1.clone(); m.volley = { left: n, t: 0, a, c }; m.cool = angry ? 3.1 : 4.1; if (m.phase % 3 === 0) { spawn("bat"); if (angry) spawn(m.type === "king" ? "blob" : "bat"); } }
      }
      if (m.volley) { m.volley.t -= dt; if (m.volley.t <= 0) { shoot(m.volley.a.clone().add(v2.set(rnd(-2, 2), rnd(-0.6, 0.9), 0)), m.d.dmg, m.type === "king" ? 14 : 17, m.volley.c); m.volley.t = m.type === "king" ? 0.3 : 0.2; if (--m.volley.left <= 0) m.volley = null; } }
    } return;
  }
  if (p.z < 3.2) { p.z += sp * dt; if (m.type === "bat") { p.x = m.lane + Math.sin(m.age * 1.9) * 2.6; p.y = 3.1 + Math.sin(m.age * 3.1) * 1.1; } else p.x += (m.lane * 0.62 - p.x) * dt * 0.12; m.attack = 0.35; }
  else if ((m.attack -= dt) <= 0) { m.swing = 1; const r = incoming(m.d.dmg, p.x); m.knock = r === "hit" ? 9 : m.type === "golem" ? 13 : 20; m.attack = 0.8; if (r === "reflect") hit(m, 30, "#9ff0ff"); }
}

// ---------- spells ----------
/** The monster nearest to where the hand points (in screen distance), if any is close enough to help the aim. */
function aimAt(x, y, reach = 0.17) { let best = null, bd = H * reach; for (const m of g.monsters) { if (m.dying > 0 || m.dead || m.born < 0.3) continue; const s = world.toScreen(m.center(v1)), e = world.toScreen(v2.copy(v1).setY(v1.y + m.d.r)), d = Math.hypot(s.x - x * W, s.y - y * H) - Math.abs(s.y - e.y); if (s.front && d < bd) { bd = d; best = m; } } return best; }
const from = (x, y, dist) => world.ray(x, y).multiplyScalar(dist).add(world.cam.position);
function castFire(h, i) {
  const c = casts.get(h.id) || 0; if (g.time - c < g.stats.rate) return; casts.set(h.id, g.time); const target = aimAt(h.x, h.y), n = 1 + g.stats.twin;
  for (let k = 0; k < n; k++) { const o = new T.Group(); o.add(glow(0xff6a1a, 1.7, 0.95), glow(0xffe9a0, 0.8, 1)); o.position.copy(from(h.x, h.y, 2.4)); o.position.x += (k - (n - 1) / 2) * 0.5; world.scene.add(o); const dir = world.ray(h.x, h.y); dir.x += (k - (n - 1) / 2) * 0.09; dir.normalize(); g.bolts.push({ o, dir, target, life: 1.5 }); }
  world.flash(i, from(h.x, h.y, 3), 0xff8a30, 26); snd.play.fire();
}
function castIce(h) {
  if (g.ice > 0 || g.ended) { return; } const t = aimAt(h.x, h.y, 0.4); g.ice = g.stats.iceCool; const c = t ? t.center(new T.Vector3()) : from(h.x, h.y, 22); let n = 0;
  for (const m of g.monsters) if (!m.dying && m.center(v1).distanceTo(c) < 9) { m.frozen = m.boss ? g.stats.iceTime * 0.45 : g.stats.iceTime; m.charge = 0; hit(m, 14 * hpScale(Math.max(1, g.wave)), "#bff2ff"); n++; }
  c.y = Math.max(0.6, c.y); world.particles.ring(c, 0xbff2ff, 46, 11, 0.9, 0.7); world.particles.burst(c, [0xffffff, 0x8ae4ff], 60, 10, 0.6, 0.9, 3); world.flash(0, c, 0x8ae4ff, 160); pulse("ice", 180); snd.play.ice(); for (const s of g.shots) if (!s.back && s.o.position.distanceTo(c) < 9) s.gone = true;
}
function castMeteor(x, y) {
  if (g.ended || g.rocks.length) return; if (g.star < 100) { if (g.time - (g.nopeAt || -9) > 1.2) { g.nopeAt = g.time; snd.play.nope(); g.texts.push({ x: x * W, y: y * H, t: "Beat monsters to charge it!", c: "#e6c0ff", life: 1.3, s: 1 }); } return; }
  g.star = 0; g.starSaid = false; const t = aimAt(x, y, 0.6), at = new T.Vector3(); if (t) at.copy(t.pos).setY(0); else { const r = world.ray(x, y); const k = r.y < -0.02 ? Math.min(45, -world.cam.position.y / r.y) : 28; at.copy(r).multiplyScalar(k).add(world.cam.position).setY(0); at.z = clamp(at.z, -42, 0); }
  const o = new T.Group(), rock = new T.Mesh(new T.IcosahedronGeometry(1.7, 1), new T.MeshStandardMaterial({ color: 0x5a3048, emissive: 0xff5a10, emissiveIntensity: 0.9, flatShading: true })); o.add(rock, glow(0xff6a20, 10, 0.95), glow(0xffe0a0, 5, 0.8)); o.position.set(at.x + 9, 34, at.z - 12); world.scene.add(o); g.rocks.push({ o, at, start: o.position.clone(), t: 0 }); snd.play.meteor(); g.met = true;
}
function land(r) { const p = r.at.clone().setY(0.8); world.particles.burst(p, [0xffe27a, 0xff7a20, 0xff3a10], 190, 17, 1.2, 1.3, 9); world.particles.ring(p, 0xffb04a, 60, 19, 1.3, 0.7); world.flash(0, p.clone().setY(4), 0xff8a30, 900); world.shake = 1.25; snd.play.boom(); for (const m of g.monsters) { const d = Math.hypot(m.pos.x - r.at.x, m.pos.z - r.at.z); if (d < 13) hit(m, 170 * hpScale(Math.max(1, g.wave)) * (d < 6 ? 1 : 0.65), "#ff9a5a"); } }

function castSpells(now, dt) {
  let shield = false; const live = new Set();
  input.hands.forEach((h, i) => { live.add(h.id);
    if (h.gesture === "fist") shield = true; else if (h.gesture === "open") castFire(h, i); else if (h.gesture === "peace" && input.kind === "camera") castIce(h);
    if (input.kind === "camera") { let s = spotters.get(h.id); if (!s) spotters.set(h.id, s = { c: new CircleSpotter(), trail: [], on: 0 }); if (h.gesture === "point") s.on = now; if (now - s.on < 260) { s.trail.push({ x: h.tip.x, y: h.tip.y, t: now }); const c = s.c.push(h.tip.x * W / H, h.tip.y, now); if (c) { s.trail = []; g.rings.push({ x: c.x * H, y: c.y * H, r: c.r * H, life: 0.7 }); castMeteor(c.x * H / W, c.y); } } else s.c.reset(); s.trail = s.trail.filter((q) => now - q.t < 900); }
  });
  for (const k of spotters.keys()) if (!live.has(k)) spotters.delete(k);
  g.broken = Math.max(0, g.broken - dt); const was = g.shielding; g.shielding = shield && g.broken <= 0 && g.shield > 0; if (g.shielding && !was) { g.shieldAt = g.time; snd.play.shieldUp(); }
  if (g.shielding) { g.shield -= 11 * g.stats.shieldCost * dt; if (g.practice) g.shield = Math.max(30, g.shield); if (g.shield <= 0) { g.shield = 0; g.broken = 2.2; g.shielding = false; snd.play.crack(); banner("Shield broken!"); } } else g.shield = Math.min(100, g.shield + 21 * dt);
}

// ---------- the game loop ----------
function tick(dt, now) {
  g.time += dt; g.ice = Math.max(0, g.ice - dt); if ((g.comboT -= dt) <= 0) g.combo = 0;
  castSpells(now, dt);
  if (g.practice) tickPractice(dt);
  else { if (g.queue.length) { if ((g.gap -= dt) <= 0 && g.monsters.length < 13) { spawn(g.queue.shift().type); g.gap = g.queue[0]?.gap ?? 0; } } else if (!g.monsters.length && !g.ended) { g.waveDone += dt; if (g.waveDone > 1.1) { if (g.wave === FINAL_WAVE) finish(true); else offer(); } } }
  if (g.screen !== "play") return;
  for (const m of g.monsters) think(m, dt);
  for (const b of g.bolts) { const p = b.o.position; b.life -= dt; if (b.target && !b.target.dead && !b.target.dying) { b.target.center(v1); b.dir.lerp(v1.sub(p).normalize(), Math.min(1, dt * 12)).normalize(); } p.addScaledVector(b.dir, 40 * dt); world.particles.add(p.x, p.y, p.z, rnd(-0.6, 0.6), rnd(-0.2, 1), rnd(0, 2), Math.random() < 0.5 ? 0xff8a30 : 0xffd060, 0.62, 0.32);
    for (const m of g.monsters) if (!m.dying && !m.dead && p.distanceTo(m.center(v1)) < m.d.r + 0.65) { hit(m, g.stats.fire); world.particles.burst(p, [0xffc05a, 0xff6a20], 13, 5.5, 0.5, 0.4); snd.play.hit(); if (g.stats.splash) { world.particles.ring(p, 0xff8a30, 16, 7, 0.7, 0.3); for (const o of g.monsters) if (o !== m && p.distanceTo(o.center(v2)) < 4.4) hit(o, g.stats.fire * g.stats.splash, "#ffa05a"); } b.life = 0; break; }
    if (p.y < 0.1) { b.life = 0; world.particles.burst(p, [0xff8a30], 7, 3, 0.4, 0.3); } }
  for (const s of g.shots) { const p = s.o.position; if (s.back) { const t = s.owner && !s.owner.dying && !s.owner.dead ? s.owner : (s.owner = g.monsters.find((m) => !m.dying && !m.dead)); if (t) s.dir.copy(t.center(v1)).sub(p).normalize(); s.life -= dt; if (t && p.distanceTo(v1.copy(t.center(v1))) < t.d.r + 1) { hit(t, 45 * hpScale(Math.max(1, g.wave)), "#9ff0ff"); s.gone = true; } if (s.life <= 0) s.gone = true; }
    p.addScaledVector(s.dir, s.speed * dt); s.o.scale.setScalar(1 + Math.sin(g.time * 22) * 0.14); if (Math.random() < 0.7) world.particles.add(p.x, p.y, p.z, rnd(-0.5, 0.5), rnd(-0.5, 0.5), 0, s.color, 0.6, 0.35);
    if (!s.back && p.z > 5.4) { const r = incoming(s.dmg, p.x); if (r === "reflect") { s.back = true; s.color = 0x7fe4ff; s.speed = 30; s.life = 3; s.o.children[0].material.color.set(0x5cc8ff); } else s.gone = true; if (g.screen !== "play") return; } }
  for (const r of g.rocks) { r.t += dt / 0.95; r.o.position.lerpVectors(r.start, r.at, Math.min(1, r.t * r.t)); r.o.rotation.x += dt * 5; const p = r.o.position; for (let i = 0; i < 4; i++) world.particles.add(p.x + rnd(-1, 1), p.y + rnd(-1, 1), p.z, rnd(-1, 1), 3, 0, 0xff7a20, 1.7, 0.6); if (r.t >= 1) { r.gone = true; land(r); } }
  const sweep = (l, f) => l.filter((x) => { if (!f(x)) { world.scene.remove(x.o); return false; } return true; }); g.bolts = sweep(g.bolts, (b) => b.life > 0); g.shots = sweep(g.shots, (s) => !s.gone); g.rocks = sweep(g.rocks, (r) => !r.gone);
  g.monsters = g.monsters.filter((m) => { if (m.dead) m.dispose(world.scene); return !m.dead; });
  if (g.star >= 100 && !g.starSaid && !g.practice) { g.starSaid = true; snd.play.ready(); banner(input.kind === "camera" ? "Meteor ready! Draw a circle ☝️" : "Meteor ready!"); }
}
const setBar = (el, k) => { el.style.transform = `scaleX(${clamp(k, 0, 1)})`; };
function hud() {
  setBar($("hp"), g.hp / g.stats.maxHp); $("hpText").textContent = Math.ceil(g.hp); setBar($("sh"), g.shield / 100); $("sh").parentNode.classList.toggle("broken", g.broken > 0); $("score").textContent = g.score.toLocaleString(); $("combo").textContent = g.combo > 1 ? `${g.combo} in a row!` : "";
  const boss = g.monsters.find((m) => m.boss); $("bossBox").hidden = !boss; if (boss) { $("bossName").textContent = boss.d.boss; setBar($("bossHp"), boss.hp / boss.maxHp); }
  const fill = { open: 1, fist: g.broken > 0 ? 0 : g.shield / 100, peace: 1 - g.ice / g.stats.iceCool, point: g.star / 100 }, on = new Set(input?.hands.map((h) => h.gesture)); for (const b of document.querySelectorAll(".spell")) { const s = b.dataset.s; b.firstElementChild.style.transform = `scaleY(${clamp(fill[s], 0, 1)})`; b.classList.toggle("on", on.has(s)); b.classList.toggle("ready", s === "point" && g.star >= 100); }
}

// ---------- drawing the magic hands on top ----------
const FING = [[1, 2, 3, 4], [5, 6, 7, 8], [9, 10, 11, 12], [13, 14, 15, 16], [17, 18, 19, 20]];
function line(pts, w, c) { pen.strokeStyle = c; pen.lineWidth = w; pen.beginPath(); pts.forEach((p, i) => (i ? pen.lineTo(p.x, p.y) : pen.moveTo(p.x, p.y))); pen.stroke(); }
function drawHand(h, now) {
  const size = Math.hypot(h.pts[9].x - h.pts[0].x, h.pts[9].y - h.pts[0].y) || 1, k = (H * (g.screen === "play" ? 0.078 : 0.095)) / size, cx = h.x * W, cy = h.y * H, c = COLOR[h.gesture], P = h.pts.map((p) => ({ x: cx + (p.x - h.px) * k, y: cy + (p.y - h.py) * k })), w = H * (g.screen === "play" ? 0.0225 : 0.027);
  const r = H * (0.17 + Math.sin(now / 160) * 0.008), gr = pen.createRadialGradient(cx, cy, 0, cx, cy, r); gr.addColorStop(0, c + "aa"); gr.addColorStop(0.5, c + "33"); gr.addColorStop(1, c + "00"); pen.fillStyle = gr; pen.fillRect(cx - r, cy - r, r * 2, r * 2);
  pen.lineCap = pen.lineJoin = "round"; const palm = [0, 1, 5, 9, 13, 17].map((i) => P[i]), ux = P[0].x - P[9].x, uy = P[0].y - P[9].y, ul = Math.hypot(ux, uy) || 1, a = { x: P[0].x + (ux / ul) * w * 0.4, y: P[0].y + (uy / ul) * w * 0.4 }, b = { x: P[0].x + (ux / ul) * w * 1.9, y: P[0].y + (uy / ul) * w * 1.9 };
  const poly = (grow, col) => { pen.fillStyle = pen.strokeStyle = col; pen.lineWidth = grow; pen.beginPath(); palm.forEach((p, i) => (i ? pen.lineTo(p.x, p.y) : pen.moveTo(p.x, p.y))); pen.closePath(); pen.fill(); pen.stroke(); };
  line([a, b], w * 2.5, "#1a0f3c"); for (const f of FING) line(f.map((i) => P[i]), w * 1.32, "#1a0f3c"); poly(w * 1.5, "#1a0f3c"); line([a, b], w * 2.1, "#ffc84a"); poly(w * 1.1, "#7a5ce0"); for (const f of FING) { const q = f.map((i) => P[i]); line(q, w * 0.95, "#8f72f2"); line(q.map((p) => ({ x: p.x - w * 0.14, y: p.y - w * 0.16 })), w * 0.26, "rgba(255,255,255,.42)"); pen.fillStyle = c; pen.beginPath(); pen.arc(q[3].x, q[3].y, w * 0.38, 0, 7); pen.fill(); }
  const mx = palm.reduce((s, p) => s + p.x, 0) / 6, my = palm.reduce((s, p) => s + p.y, 0) / 6; pen.fillStyle = "#ffe27a"; pen.beginPath(); for (let i = 0; i < 10; i++) { const A = now / 900 + i * Math.PI / 5, q = i % 2 ? w * 0.36 : w * 0.85; pen.lineTo(mx + Math.cos(A) * q, my + Math.sin(A) * q); } pen.closePath(); pen.fill();
}
function drawShield(now) {
  const h = input.hands.find((q) => q.gesture === "fist"); if (!h) return; const x = h.x * W, y = h.y * H, r = H * 0.34 * Math.min(1, 0.6 + (g.time - g.shieldAt) * 4), k = 0.35 + 0.65 * g.shield / 100; pen.save(); pen.globalCompositeOperation = "lighter"; const gr = pen.createRadialGradient(x, y, r * 0.3, x, y, r); gr.addColorStop(0, "rgba(60,160,255,.05)"); gr.addColorStop(0.86, `rgba(80,190,255,${0.32 * k})`); gr.addColorStop(1, "rgba(160,230,255,0)"); pen.fillStyle = gr; pen.beginPath(); pen.arc(x, y, r, 0, 7); pen.fill();
  pen.translate(x, y); pen.strokeStyle = `rgba(170,232,255,${0.85 * k})`; pen.lineWidth = H * 0.006; for (const [rr, sides, sp] of [[0.93, 0, 0], [0.82, 6, 0.0007], [0.82, 6, -0.0007], [0.5, 3, 0.0012]]) { pen.beginPath(); if (!sides) pen.arc(0, 0, r * rr, 0, 7); else for (let i = 0; i <= sides; i++) pen.lineTo(Math.cos(now * sp + (i / sides) * 6.2832) * r * rr, Math.sin(now * sp + (i / sides) * 6.2832) * r * rr); pen.stroke(); } pen.restore();
}
function drawMagic(now, dt) {
  pen.setTransform(DPR, 0, 0, DPR, 0, 0); pen.clearRect(0, 0, W, H); const off = !input || ["menu", "loading", "oops"].includes(g.screen) || (input.kind === "pointer" && g.screen !== "play"); magic.style.visibility = off ? "hidden" : ""; if (off) return;
  if (g.screen === "play") for (const m of g.monsters) if (!m.boss && !m.dying && m.hp < m.maxHp) { m.center(v1).y += m.d.r + 0.55; const s = world.toScreen(v1), w = H * 0.075; pen.fillStyle = "rgba(8,5,30,.7)"; pen.fillRect(s.x - w / 2 - 2, s.y - 2, w + 4, 9); pen.fillStyle = m.frozen > 0 ? "#8ae4ff" : "#ff5a72"; pen.fillRect(s.x - w / 2, s.y, w * Math.max(0, m.hp / m.maxHp), 5); }
  if (g.shielding && g.screen === "play") drawShield(now);
  for (const s of spotters.values()) if (s.trail.length > 1 && g.screen === "play") { pen.lineCap = "round"; for (let i = 1; i < s.trail.length; i++) { const p = s.trail[i - 1], q = s.trail[i], a = 1 - (now - q.t) / 900; for (const [w, c] of [[0.03, `rgba(200,110,255,${a * 0.4})`], [0.011, `rgba(255,240,255,${a})`]]) line([{ x: p.x * W, y: p.y * H }, { x: q.x * W, y: q.y * H }], H * w * (0.4 + a * 0.6), c); } }
  g.rings = g.rings.filter((r) => (r.life -= dt) > 0); for (const r of g.rings) { pen.strokeStyle = `rgba(255,220,130,${r.life / 0.7})`; pen.lineWidth = H * 0.014; pen.beginPath(); pen.arc(r.x, r.y, r.r * (1.7 - r.life), 0, 7); pen.stroke(); }
  if (input.kind === "camera" || g.screen === "play") for (const h of input.hands) {
    if (g.screen === "play" && h.gesture !== "fist") { const m = aimAt(h.x, h.y); if (m) { const s = world.toScreen(m.center(v1)), e = world.toScreen(v2.copy(v1).setY(v1.y + m.d.r)), r = Math.abs(s.y - e.y) * 1.25 + 6; pen.strokeStyle = COLOR[h.gesture]; pen.lineWidth = 4; for (let q = 0; q < 4; q++) { pen.beginPath(); pen.arc(s.x, s.y, r, now / 500 + q * 1.571, now / 500 + q * 1.571 + 0.8); pen.stroke(); } } } // the monster your hand is aiming at
    pen.globalAlpha = 1; drawHand(h, now);
  }
  g.texts = g.texts.filter((t) => (t.life -= dt) > 0); pen.textAlign = "center"; for (const t of g.texts) { t.y -= dt * 55; pen.globalAlpha = Math.min(1, t.life * 2.5); pen.font = `900 ${H * 0.032 * t.s}px "Trebuchet MS", sans-serif`; pen.lineWidth = H * 0.008; pen.strokeStyle = "#160c30"; pen.strokeText(t.t, t.x, t.y); pen.fillStyle = t.c; pen.fillText(t.t, t.x, t.y); } pen.globalAlpha = 1;
  if (dwell.el && dwell.t > 0 && dwell.h) { pen.strokeStyle = "rgba(8,5,30,.7)"; pen.lineWidth = 15; pen.beginPath(); pen.arc(dwell.h.x * W, dwell.h.y * H, H * 0.115, 0, 7); pen.stroke(); pen.strokeStyle = "#ffe27a"; pen.lineWidth = 9; pen.beginPath(); pen.arc(dwell.h.x * W, dwell.h.y * H, H * 0.115, -1.57, -1.57 + 6.283 * dwell.t); pen.stroke(); }
}
function handMenus(now, dt) { // hold a hand over a card or button to press it
  if (input?.kind !== "camera" || !["upgrade", "pause", "over"].includes(g.screen) || now < dwell.at) { if (dwell.el) dwell.el.classList.remove("hot"); dwell.el = null; dwell.t = 0; return; }
  let el = null, hand = null; for (const h of input.hands) for (const b of $(g.screen).querySelectorAll("[data-dwell]")) { if (b.hidden) continue; const r = b.getBoundingClientRect(), x = h.x * W, y = h.y * H, pad = 14; if (x > r.left - pad && x < r.right + pad && y > r.top - pad && y < r.bottom + pad && (!el || b === dwell.el)) { el = b; hand = h; } }
  if (el !== dwell.el) { dwell.el?.classList.remove("hot"); el?.classList.add("hot"); dwell.t = 0; dwell.el = el; } dwell.h = hand; if (el && (dwell.t += dt / 1.15) >= 1) { dwell.t = 0; dwell.at = now + 900; el.click(); }
}
let pipAt = 0;
function drawPip(now) { if (pip.hidden || now - pipAt < 50 || !camera?.video?.videoWidth) return; pipAt = now; const v = camera.video, w = pip.width, h = pip.height, ar = v.videoWidth / v.videoHeight, dw = h * ar, ox = (w - dw) / 2; pipPen.save(); pipPen.translate(w, 0); pipPen.scale(-1, 1); pipPen.drawImage(v, ox, 0, dw, h); pipPen.restore(); for (const hd of input.hands) { pipPen.strokeStyle = pipPen.fillStyle = COLOR[hd.gesture]; pipPen.lineWidth = 3; for (const f of FING) { pipPen.beginPath(); for (const i of [0, ...f]) pipPen.lineTo(ox + hd.pts[i].x * h, hd.pts[i].y * h); pipPen.stroke(); } } if (!input.hands.length) { pipPen.fillStyle = "rgba(8,5,30,.66)"; pipPen.fillRect(0, h - 28, w, 28); pipPen.fillStyle = "#ffe27a"; pipPen.font = "bold 14px sans-serif"; pipPen.textAlign = "center"; pipPen.fillText("Show me your hands!", w / 2, h - 9); } }

let last = performance.now(), slow = 0;
function loop(now) {
  requestAnimationFrame(loop); const real = Math.min(0.25, (now - last) / 1000), dt = Math.min(0.05, real); last = now;
  // If this device is struggling, draw fewer pixels instead of getting choppy.
  if (g.screen === "play" && !document.hidden) { slow = slow * 0.985 + (real > 0.03 ? 0.015 : 0); if (slow > 0.6 && world.quality > 0.5) { world.quality = Math.max(0.5, world.quality - 0.17); slow = 0; world.resize(); } }
  if (input) { try { input.update(now); } catch (e) { if (!g.warned) { g.warned = true; console.warn("hand tracking:", e); } } }
  if (g.screen === "play") { if (input.kind === "camera" && !g.practice && now - input.lastSeen > 3000) pause("Where did your hands go?", "Hold them up where the camera can see them, then hold one over the button."); else tick(dt, now); }
  if (g.screen === "play" || g.screen === "upgrade" || g.screen === "pause") hud();
  if (g.screen !== "pause") for (const m of g.monsters) m.look(dt);
  handMenus(now, real); world.frame(g.screen === "pause" ? 0 : dt); drawMagic(now, dt); drawPip(now);
}
show("menu"); requestAnimationFrame(loop);
window.HandWizard = { g, tick, spawn, finish, offer, nextWave, world, get input() { return input; } }; // for tests and tinkering in the console
