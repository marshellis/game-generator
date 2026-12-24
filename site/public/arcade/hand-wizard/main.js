// Hand Wizard: the game itself. Rules and spells live here; see gestures.js, hands.js, waves.js, monsters.js, world.js, sound.js.
import * as T from "./vendor/three.mjs";
import { World, glow, dye, dyed } from "./world.js";
import { EVO, STAGES, SECRET, STRONG, WIDE, gains, canEvolve, grown, bossGrown, shapeOf } from "./evolve.js";
import { body, makeStars } from "./stars.js";
import { shape, NAMES } from "./shapes.js";
import { makeBosses, thrown } from "./bosses.js";
import { Monster } from "./monsters.js";
import { CameraHands, PointerHands } from "./hands.js";
import { CircleSpotter, SwipeSpotter, FlickSpotter, PushSpotter, SlashSpotter } from "./gestures.js";
import { drawRune, drawCircle, drawGlove, runeIcon, handIcon, TINT } from "./symbols.js";
import { waveList, hpScale, freshStats, pickUpgrades, LEVELS, FINAL_WAVE, SPELLS, spellsEarned, toughness } from "./waves.js";
import { makeSpells } from "./spells.js";
import { Effects, orb, flame, back } from "./effects.js";
import { createOnline, HUES } from "./online.js";
import { SHAPES } from "./hands.js";
import * as snd from "./sound.js";

const $ = (id) => document.getElementById(id), rnd = (a, b) => a + Math.random() * (b - a), clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const store = { get: (k, d) => { try { return localStorage.getItem("hand-wizard:" + k) ?? d; } catch { return d; } }, set: (k, v) => { try { localStorage.setItem("hand-wizard:" + k, v); } catch {} } };
const COLOR = { open: "#ff9a3c", fist: "#5cc8ff", peace: "#c4f4ff", point: "#d98bff", horns: "#c9d3ff", gun: "#ff5a3c", pinky: "#ffe14a", ok: "#b45aff", none: "#b9a9ff" }, COLOR0 = { ...COLOR };
const CASTS = { open: "fire", fist: "shield", peace: "ice", point: "meteor", horns: "web", gun: "gun", pinky: "bolt", ok: "hole" };
const PAIRS = { point: "stars", gun: "laser", horns: "rock", peace: "blizzard", pinky: "storm" }; // the same shape with both hands
const mg = window.Marshellis ? window.Marshellis.init({ game: "hand-wizard", chip: "#mg-chip", account: "#mg-account", board: "#mg-board" }) : null;

const v1 = new T.Vector3(), v2 = new T.Vector3();
let world;
try { world = new World($("world")); } catch (e) { $("menu").querySelector(".scroll").innerHTML = "<h2>This game needs 3D graphics</h2><p class='sub'>Your browser has WebGL turned off. Try Chrome, Edge or Safari on another device.</p>"; throw e; }
const fxs = new Effects(world); // only draws; see effects.js
Monster.fx = {
  spawn(m) { if (m.pid || m.dummy) return; world.portal = 1; m.center(v1); fxs.pop(v1, 0xb48bff, m.d.r * 3.4, 0.4); fxs.wave(v1, 0xb48bff, m.d.r * 2.4, 0.5, false); },
  step(m) { if (m.pos.z < -34) return; v1.copy(m.pos).setY(0.2); const big = m.type === "golem"; fxs.puff(v1, big ? 4 : 1, big ? 1.7 : 0.8, 0x6b668a, big ? 0.9 : 0.4, big ? 0.8 : 0.5); if (big && m.pos.z > -18) world.shake = Math.max(world.shake, 0.16 + (m.pos.z + 18) * 0.012); },
  dying(m, dt) { if (!m.boss || (m.popT = (m.popT || 0) - dt) > 0) return; m.popT = 0.13; m.center(v1); v1.x += rnd(-2, 2); v1.y += rnd(-2, 2); v1.z += 1.5; fxs.pop(v1, Math.random() < 0.5 ? 0xffb04a : 0xff5ad0, rnd(3, 6)); world.particles.burst(v1, [0xffe27a, 0xff5ad0], 14, 9, 0.8, 0.6); world.shake = Math.max(world.shake, 0.6); },
  shatter(m) { m.center(v1); fxs.chunks(v1, [0xe8fbff, 0x9fe4ff, 0x5cc8ff], 12, 7, 0.3 * m.d.r); fxs.pop(v1, 0xbff2ff, m.d.r * 3); },
};
const magic = $("magic"), pen = magic.getContext("2d"), pip = $("pip"), pipPen = pip.getContext("2d");
let W = 0, H = 0, DPR = 1;
function resize() { W = innerWidth; H = innerHeight; DPR = Math.min(devicePixelRatio || 1, 1.5); magic.width = W * DPR; magic.height = H * DPR; world.resize(); }
addEventListener("resize", resize); resize();

const g = { screen: "menu", level: store.get("level", "normal"), monsters: [], bolts: [], shots: [], rocks: [], texts: [], rings: [], stats: freshStats(), taken: {}, hp: 100, shield: 100, broken: 0, star: 0, ice: 0, score: 0, combo: 0, comboT: 0, wave: 0, queue: [], gap: 0, kills: 0, practice: null, shieldAt: -9, shielding: false, time: 0, ended: false, waveDone: 0, starSaid: false, cd: {}, last: {}, fx: [], zaps: [], tracers: [], total: +store.get("beaten", 0) || 0, known: 0, beam: null, near: { fists: 0, palms: 0, pair: 0, id: null, rest: 0 } };
Object.assign(g, { sparks: [], ripples: [], shards: [], slowT: 0, party: false, shown: 0, down: false, stuck: 0, webbed: 0, netLevel: null });
g.known = Math.min(spellsEarned(g.total), +store.get("known", 0) || 0);
if (!LEVELS[g.level]) g.level = "normal";
let online = { on: false, remote: () => false, guest: () => false, duel: () => false, coop: () => false, size: () => 1 }; // replaced by the real thing at the bottom of this file
// Which weapon is making things right now: { id, s: its star 1 to 10 (11 is the secret level 100), k: how strong (an echo is weaker) }. Everything drawn or hit meanwhile gets that stage's colours, size and strength.
let ctx = null; const TINT0 = { ...TINT }, stage = (id) => g.evo?.[id] || 1, tint = (id, s) => (s > 1 ? EVO[id].look[s - 2] : TINT0[id]).map((c) => (c === "rainbow" ? "#ff50c0" : c));
function enter(c) { ctx = c; dye.on = !!c && c.s > 1; dye.wide = c ? WIDE[c.s - 1] : 1; dye.soft = c ? (c.again ? 0.25 : c.s > 1 ? 0.45 : 0.7) : 1; if (dye.on) { [dye.hi, dye.lo] = EVO[c.id].look[c.s - 2]; dye.key = dye.lo; } }
function paint(id, s) { TINT[id] = s > 1 ? tint(id, s) : TINT0[id]; delete fxs.circles[id]; const pose = Object.keys(CASTS).find((k) => CASTS[k] === id); if (pose) COLOR[pose] = s > 1 ? TINT[id][1] : COLOR0[pose]; }
/** Wraps a spell so it runs inside its star. From star 2 the star's own attack follows (stars.js); star 4 strikes twice, and from star 7 the second strike is twice as strong (one strong copy, not two: less clutter). */
let mateStage = 1; const wear = (id, cast) => (...a) => {
  const was = ctx, c = { id, s: ghosting ? mateStage : stage(id), k: 1, did: false }; enter(c); try { return cast(...a); } finally { enter(was); if (ghosting) starShow(id, c.s, 0.35); else if (c.did) { g.used[id] = (g.used[id] || 0) + 1; if (id !== "beam" && id !== "fire") if (c.s >= 4) g.echoes.push({ t: 0.55, id, s: c.s, k: c.s >= 7 ? 1 : 0.5, run: () => cast(...a) }); starShow(id, c.s, id === "meteor" || id === "beam" ? 1.1 : 0.35); } } };
/** Queues the star's own attack. Quick weapons rest a moment between shows, so the screen never fills up. */
function starShow(id, s, wait, k = 1) { if (s < 2) return; const key = (ghosting ? "mate:" : "") + id, rest = (g.rested ??= {}); if (g.time < (rest[key] ?? -9)) return; rest[key] = g.time + (s >= SECRET ? 3.2 : s >= 10 ? 7 : 2.6); g.echoes.push({ t: wait, id, s, k, show: true, ghost: ghosting }); }
function echoes(dt) { if (!g.echoes?.length) return; const ready = g.echoes.filter((e) => (e.t -= dt) <= 0); if (!ready.length) return; g.echoes = g.echoes.filter((e) => e.t > 0); for (const e of ready) { const was = ghosting; ghosting = !!e.ghost; enter({ id: e.id, s: e.s, k: e.k, echo: true, again: !!e.run }); try { if (e.run) e.run(); else { const busy = g.time < (g.finalUntil ?? -9); if (e.s >= 10 && !busy) g.finalUntil = g.time + (e.s >= SECRET ? 3 : 4); stars(e.id, e.s, busy); } } finally { enter(null); ghosting = was; } } }
/** A piece of the weapon's own shape that pops up at p, spins and fades. */
function badge(p, size = 1, life = 0.5) { const n = ctx && shapeOf(ctx.id, ctx.s); if (!n) return; const o = body(n, size, 0.3), y = p.y; o.position.copy(p); fxs.add(o, life, (k) => { o.scale.setScalar(Math.max(0.001, size * back(Math.min(1, k * 4)) * Math.min(1, (1 - k) * 4))); o.rotation.y = k * 5; o.position.y = y + k * 0.8; }); }
/** The shape the weapon being cast wears, as a thing to add to it (or nothing at star 1). */
const wearing = (size, halo = 0) => { const n = ctx && shapeOf(ctx.id, ctx.s); return n ? body(n, size, halo) : null; }, wornGeo = () => { const n = ctx && shapeOf(ctx.id, ctx.s); return n ? shape(n) : null; };
let ghosting = false; // true while drawing a teammate's spell: it looks real but hurts nothing here (their own game reports the damage)
let afterInput = null; const lv = () => LEVELS[(online.on && g.netLevel) || g.level];
let input = null, camera = null, pointer = null;
const spotters = new Map(), casts = new Map();

// ---------- screens ----------
const SCREENS = ["games", "menu", "friends", "room", "loading", "oops", "upgrade", "evolve", "secret", "unlock", "pause", "over"];
function show(name) {
  g.screen = name; for (const s of SCREENS) $(s).hidden = s !== name;
  const inGame = name === "play" || name === "upgrade" || name === "evolve" || name === "secret" || name === "unlock" || name === "pause";
  $("hud").hidden = !inGame; $("pauseBtn").hidden = name !== "play"; $("tip").hidden = !(name === "play" && g.practice); pip.hidden = !(input?.kind === "camera" && name !== "menu" && name !== "friends" && name !== "oops" && name !== "loading");
  dwell.at = performance.now() + 700; dwell.el = null; snd.quiet(name === "pause"); if (name !== "play" && !(name === "pause" && bossHere())) snd.setMood(0);
}
const dwell = { el: null, t: 0, at: 0 };
function banner(text) { const b = $("banner"); b.textContent = text; b.classList.remove("go"); void b.offsetWidth; b.classList.add("go"); }
function pulse(cls, ms) { const v = $("vignette"); v.classList.add(cls); clearTimeout(v["t" + cls]); v["t" + cls] = setTimeout(() => v.classList.remove(cls), ms); }

for (const [id, l] of Object.entries(LEVELS)) { const b = document.createElement("button"); b.textContent = l.label; b.className = id === g.level ? "on" : ""; b.onclick = () => { g.level = id; store.set("level", id); [...$("levels").children].forEach((c) => c.classList.toggle("on", c === b)); }; $("levels").append(b); }
const showBest = () => { const b = +store.get("best", 0); $("best").textContent = b ? `Your best: ${b.toLocaleString()} points, wave ${store.get("bestWave", 1)}` : ""; };
showBest();
for (const d of document.querySelectorAll("[data-hand]")) d.prepend(handIcon(d.dataset.hand, innerHeight < 620 || innerWidth < 500 ? 74 : 104));

// ---------- the spellbook: four spells to start, four more to earn (kept on this device) ----------
const has = (id) => SPELLS.findIndex((q) => q.id === id) < g.known;
function book() {
  $("bookRow").replaceChildren(...SPELLS.map((q, i) => { const d = document.createElement("div"), got = i < g.known; d.className = got ? "got" : ""; d.style.setProperty("--lo", TINT[q.id][1]); d.title = got ? `${q.name}: ${q.cam}` : `Beat ${q.need} monsters`; d.append(runeIcon(got ? q.id : "lock", SPELLS.length > 10 ? 26 : 38)); if (got) d.onclick = () => { $("bookText").textContent = `${q.name}: ${q.cam}`; }; return d; }));
  const next = SPELLS[g.known], left = next ? next.need - g.total : 0; $("bookText").textContent = !next ? "You know every spell!" : left > 0 ? `Beat ${left} more monster${left === 1 ? "" : "s"} to unlock a secret spell` : "A new spell is waiting for you!";
}
const BAR = [["fire", "Fire"], ["shield", "Shield"], ["ice", "Ice"], ["meteor", "Meteor"]];
function spellBar() {
  const list = [...BAR, ...SPELLS.slice(0, g.known).map((q) => [q.id, q.short])], many = list.length > 5, next = SPELLS[g.known]; if (next) list.push(["lock", ""]);
  $("spells").className = list.length > 12 ? "many loads" : many ? "many" : ""; $("spells").replaceChildren(...list.map(([id, name]) => {
    const b = document.createElement("button"); b.className = "spell" + (id === "lock" ? " locked" : ""); b.dataset.s = id; b.style.setProperty("--hi", TINT[id][0]); b.style.setProperty("--lo", TINT[id][1]); const label = document.createElement("b"); label.textContent = name; b.append(document.createElement("i"), runeIcon(id, 46), label); if (stage(id) > 1) { const st = document.createElement("u"); st.textContent = stage(id) >= SECRET ? "100" : "★" + stage(id); b.append(st); b.classList.add("evolved", "s" + stage(id)); if (stage(id) >= STAGES) b.classList.add("max"); }
    if (id !== "lock") { const h = handIcon(id, 25, false); h.className = "mini"; b.append(h); }
    b.addEventListener("pointerdown", (e) => { if (input !== pointer || g.screen !== "play") return; e.preventDefault(); if (id === "shield") pointer.shield = true; else if (id === "fire") pointer.fire = true; else mouseCast(id); });
    for (const ev of ["pointerup", "pointerleave", "pointercancel"]) b.addEventListener(ev, () => { if (!pointer) return; if (id === "shield") pointer.shield = false; if (id === "fire") pointer.fire = false; }); return b; }));
}
/** Pictures of spells: the hand shape, the name and how to do it. */
function spellCards(list, size, how) { return list.map((q) => { const d = document.createElement("div"), n = document.createElement("b"); d.className = "scard"; d.style.setProperty("--lo", TINT[q.id][1]); n.textContent = q.name; d.append(handIcon(q.id, size), n); if (how) { const e = document.createElement("em"); e.textContent = input === pointer && pointer ? `Key: ${q.key.toUpperCase()}` : q.cam; d.append(e); } return d; }); }
/** Shows the next earned spell, then carries on. */
function unlockThen(next) {
  if (g.known >= spellsEarned(g.total)) { next(); return; }
  const fresh = SPELLS.slice(g.known, spellsEarned(g.total)); $("unArt").classList.toggle("lots", fresh.length > 2);
  if (fresh.length > 2) { g.known += fresh.length; store.set("known", g.known); spellBar(); book(); $("unArt").replaceChildren(...spellCards(fresh, Math.min(96, innerWidth * 0.14, innerHeight * 0.14))); $("unName").textContent = `${fresh.length} new spells!`; $("unHow").textContent = "Pause any time to see how to do each one."; $("unText").textContent = ""; snd.play.unlock(); show("unlock"); $("unGo").onclick = () => { if (g.screen === "unlock") { $("unGo").classList.remove("hot"); next(); } }; return; }
  const q = SPELLS[g.known++]; store.set("known", g.known); spellBar(); book(); $("unArt").replaceChildren(handIcon(q.id, Math.min(230, innerHeight * 0.32, innerWidth * 0.42)), runeIcon(q.id, Math.min(230, innerHeight * 0.32, innerWidth * 0.42), true)); $("unName").textContent = q.name; $("unHow").textContent = input.kind === "camera" ? q.cam : `Press its button${matchMedia("(pointer: fine)").matches ? ` or the ${q.key} key` : ""}!`; $("unText").textContent = q.text;
  $("unArt").style.animation = "none"; void $("unArt").offsetWidth; $("unArt").style.animation = ""; snd.play.unlock(); show("unlock"); $("unGo").onclick = () => { if (g.screen === "unlock") { $("unGo").classList.remove("hot"); unlockThen(next); } };
}
book(); spellBar();

async function useCamera(next = begin) {
  afterInput = next;
  snd.wake(); show("loading"); const say = (t) => { $("loadText").textContent = t; }; say("Getting ready…");
  try { camera ??= new CameraHands(); await camera.start(say); input = camera; next(); }
  catch (e) {
    console.warn("camera:", e); const denied = e.name === "NotAllowedError", none = e.name === "NotFoundError" || e.name === "OverconstrainedError", busy = e.name === "NotReadableError";
    $("oopsTitle").textContent = denied ? "The camera is blocked" : none ? "No camera found" : busy ? "The camera is busy" : "The hand magic didn't load";
    $("oopsText").textContent = denied ? "Click the camera or lock icon next to the web address, choose Allow, then try again. A grown-up may need to allow it on a tablet." : none ? "Plug in a camera or try a laptop, tablet or phone. You can still play with a mouse or your finger." : busy ? "Another app is using it. Close video calls and other camera apps, then try again." : "Check your internet and try again, or play with a mouse or your finger.";
    show("oops");
  }
}
function useMouse(next = begin) { snd.wake(); camera?.stop(); pointer ??= new PointerHands(); pointer.stop(); input = pointer; next(); }
function goMenu() { online.leave?.(); g.netLevel = null; $("again").textContent = "Play again"; camera?.stop(); input = null; clearField(); g.practice = null; world.skyTo = 0; showBest(); book(); show("menu"); }
$("goCam").onclick = () => useCamera(); $("retry").onclick = () => useCamera(afterInput || begin); $("goMouse").onclick = () => useMouse(); $("oopsMouse").onclick = () => useMouse(afterInput || begin); $("quit").onclick = $("home").onclick = goMenu;
$("mute").textContent = snd.isMuted() ? "🔇" : "🔊"; $("mute").onclick = () => { snd.wake(); $("mute").textContent = snd.toggleMute() ? "🔇" : "🔊"; };
$("pauseBtn").onclick = () => pause("Paused", ""); $("resume").onclick = () => { if (g.screen !== "pause") return; if (input) input.lastSeen = Math.max(input.lastSeen, performance.now()); show("play"); mood(); };
$("again").onclick = async () => { if (g.screen !== "over" || !input) return; if (online.room) { if (mg && !(await mg.gate())) return; clearField(); g.score = 0; roomChanged(true); return; } if (mg && !(await mg.gate())) return; startGame(); }; $("endless").onclick = () => { if (g.screen !== "over" || !g.won) return; g.won = false; g.ended = false; g.hp = g.stats.maxHp; offer(); };
function pause(title, text) { if (g.screen !== "play") return; $("pauseTitle").textContent = title; $("pauseText").textContent = online.on ? "Your friends are still playing, so the game keeps going!" : text; $("pauseBook").replaceChildren(...spellCards(SPELLS.slice(0, g.known), 58, true)); show("pause"); }
document.addEventListener("visibilitychange", () => { if (document.hidden) pause("Paused", "Welcome back!"); });
addEventListener("keydown", (e) => { if (e.key === "Escape" || e.key === "p") { if (g.screen === "play") pause("Paused", ""); else if (g.screen === "pause") $("resume").click(); } if (input === pointer && g.screen === "play" && !e.repeat) { if (e.key === "e" || e.key === "2") mouseCast("ice"); if (e.key === " " || e.key === "3") { e.preventDefault(); mouseCast("meteor"); } const q = SPELLS.find((k) => k.key === e.key); if (q) mouseCast(q.id); } });
addEventListener("pagehide", () => camera?.stop());
const POSES = { hole: "ok", punch: "fist", blade: "point", stars: "point", swords: "open", geyser: "open", rock: "horns", laser: "gun", blizzard: "peace", storm: "pinky", ice: "peace", meteor: "point", bolt: "pinky", web: "horns", gun: "gun", wind: "open", quake: "fist", beam: "open" };
function mouseCast(id) {
  if (!pointer || input !== pointer) return; const h = pointer.hand; if (POSES[id] && id !== "beam") pointer.show(POSES[id], 350, performance.now());
  if (id === "ice") castIce(h); if (id === "meteor") castMeteor(h.x, h.y); if (id === "bolt") castBolt(h); if (id === "web") castWeb(h); if (id === "gun") castGun(h); if (id === "wind") castWind(h.x < 0.5 ? 1 : -1, h); if (id === "quake") castQuake(); if (id === "beam") castBeam(); more[id]?.(h, h.x < 0.5 ? 1 : -1);
}

// ---------- starting, waves, ending ----------
function clearField() { for (const m of g.monsters) m.dispose(world.scene); for (const b of [...g.bolts, ...g.shots, ...g.rocks, ...g.fx]) world.scene.remove(b.o); fxs.clear(); g.sparks = []; g.ripples = []; g.shards = []; g.slowT = 0; g.party = false; g.monsters = []; g.bolts = []; g.shots = []; g.rocks = []; g.fx = []; g.zaps = []; g.tracers = []; g.beam = null; g.texts = []; g.rings = []; }
function begin() { snd.startMusic(); mg?.startPlaying?.(); if (store.get("taught", "") !== input.kind) startPractice(); else startGame(); }
function reset() { clearField(); Object.assign(g, { stats: freshStats(), taken: {}, hp: 100, shield: 100, broken: 0, star: 0, ice: 0, score: 0, combo: 0, comboT: 0, wave: 0, queue: [], kills: 0, practice: null, ended: false, won: false, waveDone: 0, starSaid: false, cd: {}, last: {}, bossDown: false, evo: {}, used: {}, echoes: [], rested: {}, finalUntil: -9, secret: false, askAt: 0 }); g.near.glasses = 0; enter(null); for (const id in TINT0) if (TINT[id] !== TINT0[id]) paint(id, 1); if ($("spells").children.length) spellBar(); world.skyTo = 0; }
function startGame() { reset(); unlockThen(() => { show("play"); nextWave(); }); }
/** Every boss (each 5th wave) has its own final boss song. */
const bossHere = () => (g.ended || g.practice || g.bossDown ? null : g.monsters.find((m) => m.boss && !m.dying)?.type || (g.wave > 0 && g.wave % 5 === 0 && !online?.duel?.() ? (g.wave % 10 ? "king" : "dragon") : null));
function mood() { const who = bossHere(); g.practice ? snd.setMood(0) : snd.setMood(who ? 2 : 1, who); }
function nextWave() {
  g.wave++; g.queue = online.guest() ? [] : waveList(g.wave); if (online.coop() && online.isHost()) online.waveSent(g.wave); g.gap = 1.8; g.waveDone = 0; g.bossDown = false; world.skyTo = Math.floor((g.wave - 1) / 5) % 2; const boss = g.wave % 5 === 0;
  $("wave").textContent = "Wave " + g.wave; banner(boss ? "BOSS!" : "Wave " + g.wave); world.portal = 1.4; if (boss) { if (!fxs.calm) world.zoom = 1; world.gust = 1; fxs.wave(v1.set(0, 5.4, -48), 0xff5a5a, 22, 1, false); } boss ? snd.play.roar() : snd.play.wave(); mood();
}
function offer() {
  const list = pickUpgrades(g.taken); if (!list.length) { offerEvolve(); return; }
  $("upTitle").textContent = `Wave ${g.wave} beaten!`; $("upHow").textContent = input.kind === "camera" ? "Hold your hand over a card to take that power." : "Pick a power."; $("cards").replaceChildren(...list.map((u) => {
    const b = document.createElement("button"); b.className = "card"; b.dataset.dwell = ""; b.innerHTML = `<b>${u.name}</b><em>${u.text}</em>`; b.prepend(runeIcon(u.icon, Math.min(120, innerWidth * 0.2, innerHeight * 0.2), true));
    b.onclick = () => { if (g.screen !== "upgrade") return; g.taken[u.id] = (g.taken[u.id] || 0) + 1; u.take(g.stats, g); g.hp = Math.min(g.stats.maxHp, g.hp + 15); snd.play.pick(); offerEvolve(); }; return b; }));
  show("upgrade");
}
/** After the power: pick one weapon and it earns a star. Four at a time, the ones you use most first. */
function offerEvolve(page = 0) {
  const go = () => { show("play"); online.on ? online.picked() : nextWave(); }, all = canEvolve([...BAR.map((q) => q[0]), ...SPELLS.slice(0, g.known).map((q) => q.id)], g.evo, g.used); if (!all.length) return go();
  const pages = Math.ceil(all.length / 4), at = page % pages, size = Math.min(104, innerWidth * 0.15, innerHeight * 0.17); $("evoHow").textContent = input.kind === "camera" ? "Hold your hand over a weapon to evolve it." : "Pick one. It gets stronger and looks cooler!"; $("evoMore").hidden = pages < 2; $("evoMore").textContent = `More weapons (${at + 1} of ${pages})`; $("evoMore").onclick = () => { if (g.screen === "evolve") { snd.play.shieldUp(); offerEvolve(page + 1); } };
  $("evoCards").replaceChildren(...all.slice(at * 4, at * 4 + 4).map((id) => {
    const now = stage(id), b = document.createElement("button"), pics = document.createElement("span"), was = TINT[id]; b.className = "card evo s" + (now + 1); b.dataset.dwell = ""; b.dataset.id = id; b.innerHTML = `<small>${EVO[id].names[now - 1]}</small><b>${EVO[id].names[now]}</b><em>${gains(id, now + 1)}</em><i class="pips">${pips(now + 1)}</i>`;
    pics.className = "grow"; pics.append(runeIcon(id, size * 0.55)); TINT[id] = tint(id, now + 1); b.style.setProperty("--hi", TINT[id][0]); b.style.setProperty("--lo", TINT[id][1]); pics.append("➜", portrait(id, now + 1) || runeIcon(id, size, true)); TINT[id] = was; if (now + 1 === STAGES) b.classList.add("max"); b.prepend(pics);
    b.onclick = () => { if (g.screen !== "evolve") return; g.evo[id] = now + 1; paint(id, now + 1); spellBar(); snd.play.evolve(); go(); banner(EVO[id].names[now] + "!"); showOff(id); }; return b; }));
  if (g.screen !== "evolve") show("evolve"); else dwell.at = performance.now() + 900;
}
const pips = (n) => "★".repeat(n) + "☆".repeat(STAGES - n);
/** A small picture of the 3D shape a weapon gets at a star. */
const portraits = {}; let booth = null;
function portrait(id, s) {
  const key = id + s; if (!portraits[key]) try {
    booth ??= (() => { const r = new T.WebGLRenderer({ alpha: true, antialias: true, preserveDrawingBuffer: true }), scene = new T.Scene(), cam = new T.PerspectiveCamera(30, 1, 0.1, 20), sun = new T.DirectionalLight(0xffffff, 2.6); r.setSize(150, 150, false); cam.position.set(0, 0.5, 5); cam.lookAt(0, 0, 0); sun.position.set(2, 4, 5); scene.add(sun, new T.HemisphereLight(0xffffff, 0x554488, 1.4)); return { r, scene, cam }; })();
    enter({ id, s, k: 1 }); const o = body(shapeOf(id, s), 1, 0); enter(null); o.rotation.set(0.12, -0.5, 0); booth.scene.add(o); booth.r.render(booth.scene, booth.cam); booth.scene.remove(o); o.traverse((c) => c.material?.dispose()); portraits[key] = booth.r.domElement.toDataURL();
  } catch { return null; }
  const i = new Image(); i.src = portraits[key]; i.alt = ""; i.className = "shape"; return i;
}
/** The secret: hold two OK signs like glasses (or type 1 0 0) and every weapon can jump to level 100. Not in a duel, that would not be fair. In a team game nothing can wait for a question, so it just happens. */
function secret() { g.near.glasses = 0; if (g.screen !== "play" || g.secret || g.practice || g.ended || g.down || online.duel() || g.time < g.askAt) return; g.askAt = g.time + 3; if (online.on) return level100(); snd.play.unlock(); show("secret"); }
function level100() {
  g.secret = true; for (const id in EVO) { g.evo[id] = SECRET; paint(id, SECRET); } g.rested = {}; g.cd = {}; g.ice = 0; g.star = 100; g.shield = 100; g.broken = 0; g.hp = g.stats.maxHp; spellBar(); if (g.screen === "secret") { show("play"); mood(); } banner("LEVEL 100!"); snd.play.evolve(); world.shake = 0.8; world.gust = 2;
  for (const [i, id] of ["fire", "ice", "storm"].entries()) { const p = from(0.25 + i * 0.25, 0.45, 9); enter({ id, s: SECRET, k: 1 }); fxs.pop(p, 0xff8a30, 6, 0.6); fxs.dome(p, 0xff7a20, 4, 0.8); world.particles.burst(p, [0xffe8c0, 0xff8a30, 0xff5a10], 70, 11, 0.6, 1.2, 2); badge(p, 1.1, 1.3); enter(null); }
}
$("secretGo").onclick = () => { if (g.screen === "secret") level100(); }; $("secretNo").onclick = () => { if (g.screen === "secret") { show("play"); mood(); } };
let typed = ""; addEventListener("keydown", (e) => { if (input !== pointer || g.screen !== "play" || e.repeat) return; typed = (typed + e.key).slice(-3); if (typed === "100") { typed = ""; secret(); } });
/** The new weapon lights up in front of you. */
function showOff(id) { const s = stage(id), p = from(0.5, 0.5, 9); enter({ id, s, k: 1 }); fxs.pop(p, 0xff8a30, 7, 0.6); for (let i = 0; i < Math.min(5, s); i++) fxs.wave(p, i % 2 ? 0xffe0b0 : 0xff7a20, 3 + i * 1.3, 0.6 + i * 0.1, false, i * 0.09); fxs.dome(p, 0xff7a20, 4, 0.8); world.particles.burst(p, [0xffe8c0, 0xff8a30, 0xff5a10], 60 + s * 12, 10, 0.5, 1.1, 2); badge(p, 1.1, 1.3); enter(null); world.kick = 1; }
function finish(won) {
  if (g.ended) return; g.ended = true; g.won = g.party = won; const best = +store.get("best", 0), isBest = g.score > best && !g.secret; if (isBest) { store.set("best", g.score); store.set("bestWave", g.wave); }
  $("overTitle").textContent = won ? "You saved the forest!" : "The monsters got through"; $("overScore").textContent = g.score.toLocaleString(); $("overText").textContent = `${g.kills} monsters beaten, wave ${g.wave}, ${LEVELS[g.level].label}.` + (isBest ? " New best!" : "") + (g.secret ? " Level 100 game, so no high score." : "") + (g.known < spellsEarned(g.total) ? " You earned a new spell! It's waiting in your next game." : ""); $("endless").hidden = !won; $("again").hidden = false; $("mg-board").hidden = false;
  won ? snd.play.win() : snd.play.lose(); show("over"); if (!g.secret) mg?.submitScore?.(g.score)?.then?.(() => mg.refreshBoard?.()).catch?.(() => {}); mg?.refreshBoard?.()?.catch?.(() => {});
  window.MGRounds && MGRounds.end();
}

// ---------- practice ----------
const LESSONS = [
  { g: "fire", cam: "Hold up an open hand to shoot fire. Aim at the slimes!", mouse: "Hold the mouse button (or your finger) to shoot fire. Aim at the slimes!", set() { for (const x of [-4, 0, 4]) dummy(x); }, done: () => !g.monsters.length },
  { g: "shield", cam: "Make a fist to block the purple magic!", mouse: "Hold the Shield button, Shift, or right-click to block the purple magic!", set() { g.blocked = 0; g.gap = 1.2; }, tick(dt) { if ((g.gap -= dt) <= 0) { g.gap = 2.6; shoot(new T.Vector3(rnd(-4, 4), 4, -22), 0, 9); } }, done: () => g.blocked >= 2 },
  { g: "ice", cam: "Make a peace sign to freeze them!", mouse: "Press the Ice button (or E) to freeze them!", set() { for (const x of [-3, 3]) dummy(x, 60); g.ice = 0; }, tick() { if (g.monsters.some((m) => m.frozen > 0)) g.iced = true; }, done: () => g.iced },
  { g: "meteor", cam: "Point one finger and draw a big circle in the air!", mouse: "Press the Meteor button (or Space) to drop a meteor!", set() { while (g.monsters.length < 3) dummy(rnd(-5, 5), 60); g.star = 100; g.met = false; }, tick() { if (!g.met) g.star = 100; }, done: () => g.met && !g.rocks.length },
];
function dummy(x, hp = 20) { const m = new Monster("blob", 1, x, -15); m.hp = m.maxHp = hp; m.dummy = true; addMonster(m); }
function startPractice() { reset(); g.practice = { i: -1, wait: 0 }; g.iced = false; $("wave").textContent = "Practice"; show("play"); lesson(); }
function lesson() { const p = g.practice; p.i++; if (p.i >= LESSONS.length) { store.set("taught", input.kind); $("tip").hidden = true; startGame(); return; } const l = LESSONS[p.i]; $("tipBig").replaceChildren(handIcon(l.g, Math.min(150, innerHeight * 0.22))); $("tipText").textContent = l[input.kind === "camera" ? "cam" : "mouse"]; $("tip").hidden = false; p.wait = 0; l.set(); }
$("skip").onclick = () => { if (!g.practice || !input) return; store.set("taught", input.kind); startGame(); };
function tickPractice(dt) { const p = g.practice, l = LESSONS[p.i]; g.hp = 100; if (p.wait > 0) { if ((p.wait -= dt) <= 0) lesson(); return; } l.tick?.(dt); if (l.done()) { p.wait = 1.3; $("tipBig").replaceChildren(runeIcon("burst", Math.min(150, innerHeight * 0.22), true)); $("tipText").textContent = ["You're a wizard!", "Great block!", "Brrr! Nice!", "KABOOM! You're ready."][p.i]; snd.play.pick(); } }

// ---------- monsters ----------
function addMonster(m) { g.monsters.push(m); world.scene.add(m.root, m.shadow); return m; }
function spawn(type, x) { const L = { ...LEVELS[g.level] }; L.hp *= toughness(g.known) * grown(g.evo) * (1 + 0.7 * (online.size() - 1)); const boss = type === "king" || type === "dragon"; return addMonster(new Monster(type, L.hp * hpScale(g.wave) * (boss ? bossGrown(g.evo) * (g.wave > 10 ? 1.3 : 0.8) : 1), x ?? (boss ? 0 : rnd(-4.6, 4.6)))); }
/** Something flies at you. how (all optional): b = its shape, z = size, s = spins, x / y = how far it swings out sideways / up, w = crosses over, low = slides along the ground, q = quiet. */
function shoot(from, dmg, speed = 13, color = 0xff4df0, owner = null, how = null) { online.shot?.(from, dmg, speed, color, how); const o = new T.Group(); o.add(glow(color, 2.6, 0.9), glow(0xffffff, 1, 0.7), orb(color, 0.5)); o.position.copy(from); world.scene.add(o); fxs.trail(o, color, 0.34, 0.3); fxs.pop(from, color, 3.4); const dir = world.home.clone().add(new T.Vector3(0, rnd(-0.4, 0.2), 0)).sub(from).normalize(); const s = { o, dir, speed, dmg, color, owner, back: false }; if (how) { if (NAMES.includes(how.b) || how.b === "twister") { s.body = thrown(how.b, color, how.z || 1); s.twist = how.b === "twister"; s.spin = how.s; o.add(s.body); o.children[2].visible = how.b === "flame"; } if (how.x || how.y || how.low) Object.assign(s, { t: 0, a: from.clone(), b: world.home.clone().setY(how.low ? 0.6 : world.home.y - 0.2), x: how.x || 0, y: how.y || 0, w: how.w }); s.b && (s.far = s.a.distanceTo(s.b)); } g.shots.push(s); if (!how?.q) snd.play.shot(); }
function hurtPlayer(dmg) {
  if (g.practice) { banner("Block it with a fist!"); return; } if (g.ended || g.down) return;
  g.hp = Math.max(0, g.hp - dmg * (online.duel() ? 1 : lv().dmg)); g.combo = 0; world.shake = Math.min(1.1, world.shake + 0.55); world.kick = 1; pulse("hurt", 130); snd.play.hurt(); if (g.hp <= 0) online.on ? online.fell() : finish(false);
}
/** An attack arrives. Returns "reflect" (just raised the shield), "block" or "hit". */
function incoming(dmg, x) {
  if (g.shielding) { const ss = stage("shield"); g.shield -= dmg * 1.1 * g.stats.shieldCost / STRONG[ss - 1]; g.used.shield = (g.used.shield || 0) + 0.5; if (ss >= 4) g.hp = Math.min(g.stats.maxHp, g.hp + (ss >= 7 ? 6 : 3)); const perfect = g.time - g.shieldAt < (ss >= 3 ? 0.9 : 0.5); g.blocked = (g.blocked || 0) + 1; v1.set(clamp(x, -3, 3), 2.8, 5); world.particles.burst(v1, [0x5cc8ff, 0xffffff], 22, 7, 0.35, 0.5, 2); world.shake = Math.min(1, world.shake + 0.22); world.kick = 0.6; fxs.hit(v1, 0x5cc8ff, 1.5); g.ripples.push({ a: rnd(-2.4, -0.7) + clamp(x, -4, 4) * 0.12, life: 0.5 });
    if (perfect) { starShow("shield", ss, 0.1); snd.play.reflect(); g.texts.push({ x: W / 2, y: H * 0.42, t: "PERFECT!", c: "#9ff0ff", life: 1, s: 1.8 }); return "reflect"; } snd.play.block(); return "block"; }
  hurtPlayer(dmg); return "hit";
}
function hit(m, dmg, color = "#ffd27a", mates = false) {
  if (ghosting || m.dying > 0 || m.dead) return; const c = ctx;
  if (c && !mates) { if (dye.on) color = dye.hi; const raw = dmg; dmg *= STRONG[c.s - 1] * c.k; if (c.s >= 3 && !c.splash && g.time - (c.last ?? -9) > 0.4) { c.last = g.time; c.splash = true; const p = m.center(new T.Vector3()); fxs.pop(p, 0xff8a30, 2.4, 0.25); world.particles.burst(p, [0xff8a30, 0xffe0b0], 12, 8, 0.35, 0.5, 4); for (const o of g.monsters) if (o !== m && !o.dying && !o.dead && o.center(v2).distanceTo(p) < 5 + o.d.r) hit(o, raw * 0.25, color); c.splash = false; } }
  const away = online.remote(); if (away) m.out = (m.out || 0) + dmg; else m.hp -= dmg; m.hurt = 1; const s = world.toScreen(m.center(v1).add(v2.set(rnd(-0.5, 0.5), m.d.r, 0))); if (m.tag?.life > 0.45) { m.tag.n += dmg; m.tag.t = Math.round(m.tag.n); } else g.texts.push((m.tag = { x: s.x, y: s.y, n: dmg, t: Math.round(dmg), c: color, life: 0.8, s: dmg > 40 ? 1.5 : 1 })); // quick hits add up in one number
  if (!mates) g.star = Math.min(100, g.star + Math.min(dmg, 40) * 0.17 * g.stats.starRate); if (!away && m.hp <= 0) kill(m);
}
function kill(m) {
  const icy = m.frozen > 0; m.dying = icy ? 0.14 : m.boss ? 1.5 : 0.5; m.charge = 0; m.swing = 0; m.center(v1);
  if (icy) fxs.chunks(v1, [0xe8fbff, 0x9fe4ff, 0x5cc8ff], 16, 9, 0.34 * m.d.r); else if (m.type === "golem") { fxs.chunks(v1, [0x77819c, 0x565e7a, 0xff9a30], 22, 8, 0.55); fxs.puff(v1, 9, 2.4, 0x7b789a, 1.6); } else if (m.type === "blob") fxs.chunks(v1, ["#" + m.k.mats[0].color.getHexString()], 9, 7, 0.24); else if (!m.boss) fxs.puff(v1, 5, 1.5, m.type === "mage" ? 0x5a3f96 : 0x4a3a7a);
  fxs.hit(v1, m.boss ? 0xffe27a : icy ? 0x9fe4ff : 0xffa85a, m.boss ? 9 : m.d.r * 1.9); if (m.boss) { fxs.dome(v1, 0xff9a5a, 14, 0.9); fxs.wave(v2.copy(m.pos), 0xffe27a, 26, 1.1); fxs.chunks(v1, m.type === "king" ? [0xf3ead6, 0x2b1a52, 0xffc84a] : [0xd8402f, 0xffc266, 0xff7a3c], 40, 14, 0.6); if (!online.on && !fxs.calm) g.slowT = 1.1; world.gust = 1.5; }
  world.particles.burst(v1, m.boss ? [0xffe27a, 0xff5ad0, 0xffffff] : m.frozen > 0 ? [0xbff2ff, 0x5cc8ff] : [0xffc05a, 0xff6a3a, 0xc58bff], m.boss ? 220 : 30, m.boss ? 15 : 7, m.boss ? 1 : 0.6, m.boss ? 1.5 : 0.8); snd.play.die(); if (m.dummy || m.pid) return;
  g.kills++; g.total++; store.set("beaten", g.total); g.combo++; g.comboT = 3.6; const pts = Math.round(m.d.score * (1 + Math.min(g.combo - 1, 20) * 0.1) * lv().score); if (!online.guest()) g.score += pts; if (g.stats.heal) g.hp = Math.min(g.stats.maxHp, g.hp + g.stats.heal);
  if (m.boss) { g.bossDown = true; mood(); snd.play.bossDown(); snd.play.boom(); world.shake = 1.2; g.queue = []; for (const o of g.monsters) if (o !== m && !o.dying) { o.hp = 0; o.dying = 0.35; } for (const s of g.shots) world.scene.remove(s.o); g.shots = []; }
}
/** Freeze, slow or push a monster (and tell the browser that runs it, when that is not this one). */
function affect(m, { frozen = 0, slow = 0, knock = 0 }) {
  if (ghosting) return; if (ctx) { const k = 1 + 0.15 * (ctx.s - 1); frozen *= k; slow *= k; } if (frozen) { m.frozen = Math.max(m.frozen, frozen); m.newFz = Math.max(m.newFz || 0, frozen); } if (slow) { m.slow = Math.max(m.slow, slow); m.newSl = Math.max(m.newSl || 0, slow); } if (knock) { m.knock = Math.max(m.knock, knock); m.newKn = Math.max(m.newKn || 0, knock); }
}
function think(m, dt) {
  if (m.dying > 0) { m.dying -= dt; if (m.dying <= 0) m.dead = true; return; } if (m.frozen > 0) { m.frozen -= dt; if (Math.random() < dt * 5) { m.center(v1); world.particles.add(v1.x + rnd(-1, 1), v1.y + rnd(-1, 1), v1.z + 1, 0, 0.6, 0, 0xc4f4ff, 0.4, 0.6); } return; } if (m.dummy) return;
  const p = m.pos, sp = m.d.speed * (1 + Math.min(g.wave, 20) * 0.018); m.swing = Math.max(0, m.swing - dt * 2.6);
  if (m.knock > 0) { p.z -= m.knock * dt; m.knock = Math.max(0, m.knock - dt * 22); return; }
  if (m.slow > 0) { m.slow -= dt; dt *= m.boss ? 0.65 : 0.28; }
  if (m.d.stop != null) { // shooters and bosses: come to a spot, then attack from there (bosses: see bosses.js)
    if (p.z < m.d.stop - 0.01 && !m.atk) p.z += sp * dt; else if (m.boss) bosses.tick(m, dt);
    else { m.cool -= dt; m.charge = clamp(1 - m.cool / 0.75, 0, 1); if (m.cool <= 0) { m.charge = 0; m.phase++; m.center(v1).z += 1.5; v1.y += 1; shoot(v1, m.d.dmg); m.cool = rnd(2.8, 4); } }
    return;
  }
  if (p.z < 3.2) { p.z += sp * dt; if (m.type === "bat") { p.x = m.lane + Math.sin(m.age * 1.9) * 2.6; p.y = 3.1 + Math.sin(m.age * 3.1) * 1.1; } else p.x += (m.lane * 0.62 - p.x) * dt * 0.12; m.attack = 0.35; }
  else if ((m.attack -= dt) <= 0) { m.swing = 1; online.melee?.(m); const r = g.down ? "block" : incoming(m.d.dmg, p.x); m.knock = r === "hit" ? 9 : m.type === "golem" ? 13 : 20; m.attack = 0.8; if (r === "reflect") hit(m, 30, "#9ff0ff"); }
}

// ---------- spells ----------
/** The monster nearest to where the hand points (in screen distance), if any is close enough to help the aim. */
function aimAt(x, y, reach = 0.17) { let best = null, bd = H * reach; for (const m of g.monsters) { if (m.dying > 0 || m.dead || m.born < 0.3) continue; const s = world.toScreen(m.center(v1)), e = world.toScreen(v2.copy(v1).setY(v1.y + m.d.r)), d = Math.hypot(s.x - x * W, s.y - y * H) - Math.abs(s.y - e.y); if (s.front && d < bd) { bd = d; best = m; } } return best; }
const from = (x, y, dist) => world.ray(x, y).multiplyScalar(dist).add(world.cam.position);
function castFire(h, i) {
  const c = casts.get(h.id) || 0; if (g.time - c < g.stats.rate * (g.webbed > 0 ? 2.5 : 1)) return; casts.set(h.id, g.time); g.used.fire = (g.used.fire || 0) + 0.12; const target = aimAt(h.x, h.y), s = ctx?.s || 1, n = 1 + g.stats.twin + (s >= SECRET ? 4 : s >= 7 ? 2 : s >= 4 ? 1 : 0); if (!ghosting) starShow("fire", s, 0.3);
  for (let k = 0; k < n; k++) { const o = new T.Group(); o.add(glow(0xff6a1a, 2.7, 0.8), orb(0xff5a10, 0.4), orb(0xffd060, 0.2)); { const q = wearing(0.55); if (q) { q.name = "spin"; o.add(q); } } o.position.copy(from(h.x, h.y, 2.4)); o.position.x += (k - (n - 1) / 2) * 0.5; world.scene.add(o); fxs.trail(o, 0xff6a18, 0.3, 0.24); const dir = world.ray(h.x, h.y); dir.x += (k - (n - 1) / 2) * 0.09; dir.normalize(); g.bolts.push({ o, dir, target, life: 1.5, c: ctx && { ...ctx } }); }
  world.flash(i, from(h.x, h.y, 3), 0xff8a30, 26); fxs.pop(from(h.x, h.y, 3), 0xffa040, 0.9, 0.16); fxs.wave(from(h.x, h.y, 3), 0xffb050, 0.55, 0.22, false); h.rec = 1; snd.play.fire();
}
function castIce(h) {
  if (!ghosting && !ctx?.echo) { if (g.ice > 0 || g.ended) return; g.ice = g.stats.iceCool * (ctx?.s >= SECRET ? 0.4 : 1); online.cast?.("ice", h); if (ctx) ctx.did = true; } const t = aimAt(h.x, h.y, 0.4); const c = t ? t.center(new T.Vector3()) : from(h.x, h.y, 22); let n = 0;
  for (const m of g.monsters) if (!m.dying && m.center(v1).distanceTo(c) < 9 * dye.wide) { affect(m, { frozen: m.boss ? g.stats.iceTime * 0.45 : g.stats.iceTime }); if (!ghosting) m.charge = 0; hit(m, 14 * hpScale(Math.max(1, g.wave)), "#bff2ff"); n++; }
  c.y = Math.max(0.6, c.y); h.rec = 1; for (const k of [-1, 0, 1]) more.ray(from(h.x + k * 0.02, h.y, 2.6), c.clone().add(v2.set(k * 1.6, 0, 0)), 0x7ad8ff, k ? 0.09 : 0.2, 0.3); fxs.dome(c, 0x8ae4ff, 8, 0.6); fxs.chunks(c, [0xe8fbff, 0x9fe4ff], 12, 9, 0.24); fxs.crystals(c, 17); fxs.wave(v2.set(c.x, 0.2, c.z), 0x8ae4ff, 9, 0.6); fxs.wave(v2, 0xffffff, 6, 0.6, true, 0.12); fxs.puff(v2, 7, 2.4, 0xbfe6ff, 3.5, 1.2); fxs.pop(c, 0xbff2ff, 7, 0.35); world.particles.ring(c, 0xbff2ff, 46, 11, 0.9, 0.7); world.particles.burst(c, [0xffffff, 0x8ae4ff], 60, 10, 0.6, 0.9, 3); world.flash(0, c, 0x8ae4ff, 160); if (!ghosting) pulse("ice", 180); badge(c, 2.6, 0.9); snd.play.ice(); for (const s of g.shots) if (!s.back && s.o.position.distanceTo(c) < 9) s.gone = true;
}
function castMeteor(x, y) {
  const again = ctx?.echo; if (!ghosting && !again && (g.ended || g.rocks.some((q) => !q.ghost))) return; if (!ghosting && !again && g.star < 100) { if (g.time - (g.nopeAt || -9) > 1.2) { g.nopeAt = g.time; snd.play.nope(); g.texts.push({ x: x * W, y: y * H, t: "Beat monsters to charge it!", c: "#e6c0ff", life: 1.3, s: 1 }); } return; }
  if (!ghosting && !again) { g.star = ctx?.s >= SECRET ? 60 : 0; g.starSaid = false; online.cast?.("meteor", { x, y }); if (ctx) ctx.did = true; } const t = aimAt(x, y, 0.6), at = new T.Vector3(); if (t) at.copy(t.pos).setY(0); else { const r = world.ray(x, y); const k = r.y < -0.02 ? Math.min(45, -world.cam.position.y / r.y) : 28; at.copy(r).multiplyScalar(k).add(world.cam.position).setY(0); at.z = clamp(at.z, -42, 0); }
  const o = new T.Group(), rock = new T.Mesh(new T.IcosahedronGeometry(1.7, 1), new T.MeshStandardMaterial({ color: dyed(0x5a3048), emissive: dyed(0xff5a10), emissiveIntensity: 0.9, flatShading: true })); const fire = orb(0xff5a14, 2.5); o.add(rock, glow(0xff6a20, 9, 0.75), fire); fxs.circle(at, "meteor", 7.5, 1.15); world.gust = Math.max(world.gust, 0.8); o.position.set(at.x + 9, 34, at.z - 12); world.scene.add(o); fxs.trail(o, 0xff5a14, 2.3, 0.55); if (ctx?.s > 1) { rock.scale.setScalar(dye.wide); fire.scale.multiplyScalar(dye.wide); rock.geometry = wornGeo(); rock.scale.setScalar(3.4); fire.scale.setScalar(1.5); const edge = new T.Mesh(rock.geometry, new T.MeshBasicMaterial({ color: dyed(0xffe0b0), side: T.BackSide, fog: false })); edge.scale.setScalar(1.08); rock.add(edge); } g.rocks.push({ o, at, start: o.position.clone(), t: 0, ghost: ghosting, c: ctx }); snd.play.meteor(); g.met = true;
  for (let i = 0; i < 6; i++) { const q = new T.Group(), a = i * 1.05, to = at.clone().add(v2.set(Math.cos(a) * rnd(4, 8), 0.3, Math.sin(a) * rnd(3, 6))), was = to.clone().add(v2.set(9, 34, -12)), late = 0.12 + i * 0.09; q.add(orb(0xff6a20, 0.55), glow(0xff8a30, 3, 0.7)); q.position.copy(was); fxs.trail(q, 0xff8a30, 0.5, 0.3); fx(q, 0.95 + late, (dt, f) => { const k = clamp((f.max - f.life - late) / 0.9, 0, 1); q.position.lerpVectors(was, to, k * k); world.particles.add(q.position.x, q.position.y, q.position.z, 0, 2, 0, 0xff9a30, 0.8, 0.4); if (f.life <= 0) { fxs.hit(to, 0xff8a30, 2.6); fxs.chunks(to, [0x7a4a50, 0xff7a20], 5, 8, 0.24); fxs.wave(to, 0xffb04a, 3.6, 0.45); } }); } // little meteors rain down around the big one
}
function land(r) { const p = r.at.clone().setY(0.8); fxs.dome(p, 0xff8a30, 12, 0.7); fxs.wave(p, 0xffd27a, 17, 0.8); fxs.wave(p, 0xff5a20, 12, 0.9, true, 0.1); fxs.pop(p, 0xffc04a, 17, 0.4); fxs.chunks(p, [0x5a3048, 0x7a4a50, 0xff7a20], 30, 15, 0.55, 1.2); fxs.scorch(r.at, 6); fxs.embers(p, [0xffe27a, 0xff8a30, 0xff4a10], 50, 7, 9); world.bend(p, 0.75, 0.07, 0.8); fxs.puff(p, 14, 4.4, 0x4a3b50, 4, 1.7); world.gust = 2; world.kick = 1.4; world.bright = 0.7; world.particles.burst(p, [0xffe27a, 0xff7a20, 0xff3a10], 190, 17, 1.2, 1.3, 9); world.particles.ring(p, 0xffb04a, 60, 19, 1.3, 0.7); world.flash(0, p.clone().setY(4), 0xff8a30, 900); world.shake = 1.25; snd.play.boom(); for (const m of g.monsters) { const d = Math.hypot(m.pos.x - r.at.x, m.pos.z - r.at.z); if (d < 13 * dye.wide) hit(m, 170 * hpScale(Math.max(1, g.wave)) * (d < 6 * dye.wide ? 1 : 0.65), "#ff9a5a"); } }

// ---------- earned spells ----------
function use(id, h = { x: 0.5, y: 0.5 }, dir = 1) { if (ghosting || ctx?.echo) return true; if (!has(id) || g.ended || g.practice || (g.cd[id] || 0) > 0) return false; g.cd[id] = SPELLS.find((q) => q.id === id).cool * (stage(id) >= SECRET ? 0.4 : 1); g.last[id] = g.time; online.cast?.(id, h, dir); flourish(id, h); if (ctx) ctx.did = true; return true; }
/** Every spell opens with a burst of its own colour from the hand that cast it. */
function flourish(id, h) { const p = from(h.x, h.y, 3), [hi, lo] = TINT[id]; fxs.pop(p, lo, 1.5, 0.24); fxs.wave(p, hi, 1.1, 0.35, false); world.particles.burst(p, [hi, lo], 14, 4, 0.3, 0.45, 2); h.rec = 1; }
const power = () => hpScale(Math.max(1, g.wave)), alive = () => g.monsters.filter((m) => !m.dying && !m.dead);
const fx = (o, life, tick) => { world.scene.add(o); const c = ctx; g.fx.push({ o, life, max: life, tick: c ? (dt, f) => { const was = ctx; enter(c); try { tick(dt, f); } finally { enter(was); } } : tick, ghost: ghosting }); };
const more = makeSpells({ world, g, fxs, use, power, alive, hit, affect, aimAt, from, fx, hands: () => input?.hands || [], ghost: () => ghosting, remote: () => online.remote(), wearing, wornGeo, badge, again: () => !!ctx?.echo }), NEW = new Set(SPELLS.slice(6).map((q) => q.id)); // see spells.js
const bosses = makeBosses({ g, world, fxs, fx, hit: (m, dmg, c) => hit(m, dmg, c, true), shoot, spawn, incoming: (dmg, x) => (g.down ? "block" : incoming(dmg, x)), banner, melee: (m, dmg) => online.melee?.(m, dmg), tell: (m, id) => online.boss?.(m, id),
  say: (t) => g.texts.push({ x: W / 2, y: H * 0.3, t, c: "#ffe9b0", life: 2, s: 1.15 }) });
const stars = makeStars({ world, g, fxs, fx, hit, affect, alive, power, ray: more.ray, ghost: () => ghosting, id: () => ctx.id, star: () => ctx?.s || 1, heal: (n) => { g.hp = Math.min(g.stats.maxHp, g.hp + n); g.shield = 100; g.broken = 0; },
  big: (m, dmg) => hit(m, m.boss ? Math.min(dmg, (m.maxHp * (ctx.s >= SECRET ? 0.5 : 0.3)) / (STRONG[ctx.s - 1] * ctx.k)) : dmg) }); // the star 10 finisher: a boss loses at most a third of its health to one
function castBolt(h) { // jumps from monster to monster
  const first = aimAt(h.x, h.y, 0.6); if (!first || !use("bolt", h)) return; const hitList = [first]; while (hitList.length < 5) { const at = hitList[hitList.length - 1].center(new T.Vector3()); let best = null, bd = 13; for (const m of alive()) { const d = hitList.includes(m) ? 99 : m.center(v1).distanceTo(at); if (d < bd) { bd = d; best = m; } } if (!best) break; hitList.push(best); }
  const pts = [from(h.x, h.y, 2.6), ...hitList.map((m) => m.center(new T.Vector3()))]; g.zaps.push({ pts, life: 0.5 }); for (let i = 1; i < pts.length; i++) more.ray(pts[i - 1], pts[i], 0xffd840, 0.16, 0.22); fxs.scorch(v2.set(pts[1].x, 0, pts[1].z), 1.8); hitList.forEach((m, i) => { const p = pts[i + 1]; world.particles.burst(p, [0xffffff, 0xffe14a, 0x8fd0ff], 26, 9, 0.5, 0.5, 2); fxs.hit(p, 0xffe88a, 2.6); badge(p, 1.3, 0.5); fxs.wave(v2.set(p.x, 0.2, p.z), 0x8fd0ff, 3.4, 0.45, true, i * 0.05); hit(m, 42 * power() * 0.9 ** i, "#ffe14a"); });
  world.flash(0, pts[1], 0xfff0a0, 420); world.bright = 1; h.rec = 1; g.zaps[g.zaps.length - 1].max = 0.5; world.shake = Math.min(1, world.shake + 0.4); snd.play.bolt();
}
const TWIST = Array.from({ length: 9 }, (_, i) => new T.TorusGeometry(0.5 + i * 0.3, 0.17 + i * 0.022, 6, 18, 5));
function castWind(dir, h) { // a twister that crosses the path
  if (!use("wind", h, dir)) return; const t = aimAt(h.x, h.y, 0.5) || alive().sort((a, b) => b.pos.z - a.pos.z)[0], z = clamp(t ? t.pos.z : -10, -26, -3), o = new T.Group(), mat = new T.MeshBasicMaterial({ color: dyed(0x8dffd2), transparent: true, opacity: 0.34, blending: T.AdditiveBlending, depthWrite: false, side: T.DoubleSide });
  for (let i = 0; i < 9; i++) { const c = new T.Mesh(TWIST[i], mat); c.rotation.x = 1.57 + Math.sin(i * 2) * 0.16; c.position.y = 0.3 + i * 0.75; o.add(c); } const bits = Array.from({ length: 12 }, (_, i) => { const b = new T.Mesh(SPIKE, new T.MeshBasicMaterial({ color: i % 2 ? 0x3b9a70 : 0x6c6590 })); { const w = wornGeo(); if (w) { b.geometry = w; b.material.color.set(dyed(i % 2 ? 0xff7a20 : 0xffb060)); b.scale.setScalar(0.62); } else b.scale.set(0.2, 0.08, 0.2); } b.userData.bit = i; o.add(b); return b; }); world.gust = 2.2; const g1 = glow(0x2fe0a0, 11, 0.4); g1.position.y = 3.5; o.add(g1); o.position.set(-dir * 11, 0, z); snd.play.wind();
  fx(o, 2.3, (dt, f) => { const p = o.position; p.x += dir * dt * 9.6; bits.forEach((b, i) => { const y = (i * 0.61 + g.time * 1.6) % 6.5, a = g.time * 9 + i * 2.1, q = 0.9 + y * 0.45; b.position.set(Math.cos(a) * q, y, Math.sin(a) * q); b.rotation.set(a, a * 1.3, 0); }); o.rotation.z = Math.sin(g.time * 5) * 0.07; o.scale.setScalar(Math.min(1, (f.max - f.life) * 4, f.life * 3)); if (Math.random() < dt * 22) fxs.puff(p, 1, 1.9, 0x5b7a78, 1.2, 0.7); o.children.forEach((c, i) => { if (c.isMesh && c.userData.bit == null) { c.rotation.z += dt * (15 - i); c.position.x = Math.sin(g.time * 7 + i * 0.6) * 0.09 * i; } }); mat.opacity = 0.34 * Math.min(1, f.life * 3);
    if (Math.random() < dt * 5) { const a = rnd(0, 6.283); g.zaps.push({ pts: [p.clone().setY(6.2), p.clone().add(v2.set(Math.cos(a) * 2.4, 0.2, Math.sin(a) * 2.4))], life: 0.16 }); } for (let i = 0; i < 5; i++) { const a = rnd(0, 6.283), y = rnd(0, 6.5), q = 0.6 + y * 0.42; world.particles.add(p.x + Math.cos(a) * q, y, p.z + Math.sin(a) * q, -Math.sin(a) * 9, 2.5, Math.cos(a) * 9, i % 2 ? 0x8dffd2 : 0xe8fff6, 0.5, 0.4); }
    f.bite = (f.bite || 0) - dt; if (f.bite <= 0) { f.bite = 0.22; for (const m of alive()) if (Math.hypot(m.pos.x - p.x, m.pos.z - p.z) < 5.4 * dye.wide) { hit(m, 15 * power(), "#8dffd2"); if (!m.boss && m.d.stop == null) affect(m, { knock: 11 }); } for (const s of g.shots) if (!s.back && Math.hypot(s.o.position.x - p.x, s.o.position.z - p.z) < 4) s.gone = true; } });
}
function castWeb(h) {
  if (!use("web", h)) return; const target = aimAt(h.x, h.y, 0.24), o = new T.Group(); o.add(glow(0xdfe6ff, 1.5, 0.9), glow(0xffffff, 0.7, 1)); o.position.copy(from(h.x, h.y, 2.4)); const start = o.position.clone(), dir = world.ray(h.x, h.y); snd.play.web();
  fx(o, 1.1, (dt, f) => { const p = o.position; if (target && !target.dead && !target.dying) dir.lerp(target.center(v1).sub(p).normalize(), Math.min(1, dt * 16)).normalize(); p.addScaledVector(dir, 46 * dt); f.line = [start, p];
    if (p.y < 0.1 || alive().some((m) => p.distanceTo(m.center(v1)) < m.d.r + 0.8)) { f.life = 0; let n = 0; for (const m of alive()) if (p.distanceTo(m.center(v1)) < m.d.r + 3.6) { affect(m, { slow: m.boss ? 3 : 6 }); hit(m, 5 * power(), "#dfe6ff"); n++; } world.particles.burst(p, [0xffffff, 0xa9b8ff], 26, 7, 0.4, 0.5, 5); fxs.web(p, 8); badge(p, 1.6, 0.6); fxs.wave(p, 0xdfe6ff, 3.6, 0.4, false); if (n) snd.play.hit(); } });
}
/** Is the crosshair really on a monster? No aim help here. Returns the nearest one it touches and how close to the middle (0 = dead centre). */
function onTarget(x, y) {
  let best = null; for (const m of alive()) { if (m.born < 0.3) continue; const s = world.toScreen(m.center(v1)); if (!s.front) continue; const e = world.toScreen(v2.copy(v1).setY(v1.y + m.d.r)), off = Math.hypot(s.x - x * W, s.y - y * H) / Math.max(H * 0.022, Math.abs(s.y - e.y)); if (off < 1 && (!best || m.pos.z > best.m.pos.z)) best = { m, off }; } return best;
}
function castGun(h) {
  if (!use("gun", h)) return; const t = onTarget(h.x, h.y), end = t ? t.m.center(new T.Vector3()) : from(h.x, h.y, 55), a = from(h.x, h.y + 0.03, 2.2); g.tracers.push({ a, b: end, life: 0.22 }); more.ray(a, end, 0xff7a30, 0.12, 0.2); if (t) badge(end, 1.5, 0.45); for (const k of [0.2, 0.45, 0.75]) fxs.wave(a.clone().lerp(end, k), 0xffb070, 0.9 + k, 0.4, false, k * 0.06); snd.play.gun(); world.shake = Math.min(1.1, world.shake + 0.5); world.flash(1, a, 0xffc070, 120); world.particles.burst(a, [0xfff0c0, 0xff8a30], 14, 5, 0.35, 0.25, 0); fxs.pop(a, 0xffb050, 1.5, 0.14); fxs.puff(a, 2, 0.4, 0x8a86a8, 0.12, 0.8); world.kick = 1; h.kick = 1;
  if (ghosting) return; if (!t) { g.texts.push({ x: h.x * W, y: h.y * H - H * 0.06, t: "Miss!", c: "#c9c2e6", life: 0.7, s: 0.9 }); return; } const bull = t.off < 0.34; fxs.hit(end, bull ? 0xffe27a : 0xff6a3a, bull ? 5 : 3); fxs.chunks(end, [0xffc04a, 0xff4326], bull ? 14 : 6, 9, 0.2); if (bull) fxs.wave(end, 0xffffff, 8, 0.5, false, 0.07); world.particles.burst(end, [0xffffff, 0xffc04a, 0xff4326], bull ? 70 : 36, 12, 0.7, 0.6); if (!t.m.boss && t.m.d.stop == null) affect(t.m, { knock: 12 }); hit(t.m, 120 * power() * (bull ? 2 : 1), "#ff6a4a"); if (bull) { snd.play.bullseye(); g.texts.push({ x: h.x * W, y: h.y * H - H * 0.1, t: "BULLSEYE!", c: "#ffe27a", life: 1.1, s: 1.8 }); }
}
const SPIKE = new T.ConeGeometry(0.8, 3.4, 5);
function castQuake() {
  if (!use("quake")) return; const o = new T.Group(), mat = new T.MeshStandardMaterial({ color: dyed(0x9a7a68), emissive: dyed(0xff6a20), emissiveIntensity: 0.3, flatShading: true }); for (let i = 0; i < 40; i++) { const m = new T.Mesh(wornGeo() || SPIKE, mat), row = Math.floor(i / 5); m.position.set((i % 5 - 2) * 2.7 + rnd(-0.7, 0.7), -3, 1 - row * 3.8 + rnd(-0.8, 0.8)); m.rotation.set(rnd(-0.25, 0.25), rnd(0, 6), rnd(-0.25, 0.25)); m.scale.setScalar(rnd(0.7, 1.35)); m.userData.at = row * 0.075; o.add(m); }
  snd.play.boom(); world.shake = 1.25; world.bend(v1.set(0, 0.6, -4), 0.7, 0.05, 0.7); world.particles.ring(v1.set(0, 0.6, 2), 0xffb060, 50, 18, 1, 0.7); const done = new Set();
  fx(o, 1.7, (dt, f) => { const t = f.max - f.life; for (const m of o.children) { const u = clamp((t - m.userData.at) * 6, 0, 1), k = u * (1 + Math.sin(u * 3.14) * 0.35) * clamp(f.life * 3.5, 0, 1); m.position.y = -3 + k * 4.1; } const front = 3 - t * 50; if (t < 0.65 && (f.row = (f.row || 0) - dt) <= 0) { f.row = 0.07; v1.set(rnd(-4, 4), 0.4, front); fxs.chunks(v1, [0x9a7a68, 0x6b5560, 0xff8a40], 5, 8, 0.32, 1.3); fxs.puff(v1, 3, 2.4, 0x7a6a72, 3, 1.1); fxs.wave(v1.setX(0), 0xff9a50, 5, 0.4); fxs.scorch(v1.set(rnd(-3, 3), 0, front), 2.6); } if (t < 0.65) for (let i = 0; i < 4; i++) world.particles.add(rnd(-6, 6), 0.4, front + rnd(-2, 2), rnd(-2, 2), rnd(5, 10), 0, i % 2 ? 0xffb060 : 0xff6a20, 0.8, 0.7, 14);
    for (const m of alive()) if (!done.has(m) && m.pos.z > front && m.pos.z > -31) { done.add(m); hit(m, 52 * power(), "#ffc890"); if (!m.boss) affect(m, { knock: 24 }); } });
  if (!ghosting) for (const s of g.shots) if (!s.back) s.gone = true;
}
const TUBE = new T.CylinderGeometry(1, 1, 1, 14, 1, true).rotateX(Math.PI / 2).translate(0, 0, -0.5);
const HELIX = (() => { const v = [], n = 220; for (let i = 0; i < n; i++) { const at = (k, w) => { const a = (k / n) * 75; return [Math.cos(a) * w, Math.sin(a) * w, -k / n]; }, a = at(i, 0.9), b = at(i, 1.12), c = at(i + 1, 0.9), d = at(i + 1, 1.12); v.push(...a, ...b, ...c, ...b, ...d, ...c); } const q = new T.BufferGeometry(); q.setAttribute("position", new T.Float32BufferAttribute(v, 3)); return q; })();
/** The beam: bright core, coloured layers, and two ribbons of light twisting around it. */
function beamBody() { const o = new T.Group(); for (const [w, c, k, geo, spin] of [[0.95, 0xff2a5a, 0.3, TUBE, 0], [0.6, 0xff8a3a, 0.5, TUBE, 0], [0.28, 0xffffff, 0.95, TUBE, 0], [0.95, 0xffc04a, 0.7, HELIX, 16], [1.2, 0xff5ab0, 0.45, HELIX, -11]]) { const m = new T.Mesh(geo, new T.MeshBasicMaterial({ color: dyed(c), transparent: true, opacity: k, blending: T.AdditiveBlending, depthWrite: false, side: T.DoubleSide, fog: false })); m.userData.w = w; m.userData.spin = spin; o.add(m); } return o; }
function shapeBeam(o, k) { for (const m of o.children) { const w = m.userData.w * k * (m.userData.spin ? 1 : 1 + Math.sin(g.time * 50) * 0.13); m.scale.set(w, w, 60); m.rotation.z = g.time * m.userData.spin; } }
function castBeam() { if (g.beam || !use("beam")) return; snd.play.charge(); g.beam = { t: 0, x: 0.5, y: 0.5, c: ctx, long: ctx?.s >= 7 ? 2 : ctx?.s >= 4 ? 1.1 : 0 }; if (input === pointer) { g.beam.x = pointer.hand.x; g.beam.y = pointer.hand.y; } }
function tickBeam(dt) {
  const b = g.beam; if (!b) return; b.t += dt; const palms = input.hands.filter((h) => h.gesture === "open" || input === pointer); if (palms.length) { const n = palms.length, x = palms.reduce((s, h) => s + h.x, 0) / n, y = palms.reduce((s, h) => s + h.y, 0) / n; b.x += (x - b.x) * Math.min(1, dt * 14); b.y += (y - b.y) * Math.min(1, dt * 14); }
  const a = world.cam.position.clone().add(v2.set((b.x - 0.5) * 2, -2, -3)), aim = aimAt(b.x, b.y), dir = (aim ? aim.center(new T.Vector3()) : from(b.x, b.y, 34)).sub(a).normalize(); // starts below your eyes, so you can see where it goes
  if (!b.ball) { b.ball = new T.Group(); b.ball.add(glow(0xff3a6a, 4, 0.7), orb(0xff3a6a, 0.8)); fx(b.ball, 2.5 + b.long, (dt, f) => { if (g.beam !== b) f.life = 0; }); } b.ball.position.copy(a); b.ball.scale.setScalar(b.t < 0.6 ? 0.1 + b.t * 1.1 + Math.sin(g.time * 60) * 0.05 * b.t : 0.55);
  if (b.t < 0.6) { for (let i = 0; i < 4; i++) { v1.set(rnd(-1, 1), rnd(-1, 1), rnd(-0.6, 0.6)).normalize().multiplyScalar(1.7); world.particles.add(a.x + v1.x, a.y + v1.y, a.z + v1.z, -v1.x * 3.4, -v1.y * 3.4, -v1.z * 3.4, i % 2 ? 0xff3a6a : 0xffe08a, 0.3, 0.28); } return; }
  if (!b.o) { b.o = beamBody(); world.kick = 1.2; fxs.pop(a, 0xffc0d0, 4, 0.3); fx(b.o, 1.8 + b.long, () => {}); snd.play.beam(); }
  const left = 2.4 + b.long - b.t; if (left <= 0) { g.beam = null; return; } b.o.position.copy(a); b.o.lookAt(v2.copy(a).sub(dir)); shapeBeam(b.o, back(Math.min(1, (b.t - 0.6) * 5)) * Math.min(1, left * 4) * dye.wide); if ((b.sp = (b.sp || 0) - dt) <= 0) { b.sp = 0.07; const e = aim ? aim.center(new T.Vector3()) : a.clone().addScaledVector(dir, 38); fxs.pop(e, Math.random() < 0.5 ? 0xff9ab0 : 0xffc04a, aim ? 4.5 : 6, 0.2); if (aim) fxs.chunks(e, [0xffc04a, 0xff3a6a], 1, 9, 0.2); if ((b.h = (b.h || 0) + 1) % 5 === 1) badge(e, 2, 0.5); b.n = ((b.n || 0) + 1) % 5; fxs.wave(a.clone().addScaledVector(dir, 5 + b.n * 6), b.n % 2 ? 0xffc04a : 0xff5ab0, 2.6, 0.35, false); } world.shake = Math.max(world.shake, 0.42); world.flash(0, v2.copy(a).addScaledVector(dir, 12), 0xff5a4a, 240);
  for (let i = 0; i < 5; i++) { const k = rnd(2, 45); world.particles.add(a.x + dir.x * k, a.y + dir.y * k, a.z + dir.z * k, rnd(-4, 4), rnd(-4, 4), rnd(-4, 4), i % 2 ? 0xffc04a : 0xff3a6a, 0.8, 0.4); }
  b.bite = (b.bite || 0) - dt; if (b.bite <= 0) { b.bite = 0.12; for (const m of alive()) { m.center(v1).sub(a); const k = v1.dot(dir); if (k > 0 && v1.addScaledVector(dir, -k).length() < m.d.r + 1.3 * dye.wide) { hit(m, 24 * power(), "#ff9ab0"); if (!m.boss) affect(m, { knock: 7 }); } } for (const s of g.shots) if (!s.back && v1.copy(s.o.position).sub(a).addScaledVector(dir, -v1.dot(dir)).length() < 2) s.gone = true; }
}
castFire = wear("fire", castFire); castIce = wear("ice", castIce); castMeteor = wear("meteor", castMeteor); castBolt = wear("bolt", castBolt); castWeb = wear("web", castWeb); castGun = wear("gun", castGun); castWind = wear("wind", castWind); castQuake = wear("quake", castQuake); castBeam = wear("beam", castBeam); for (const id of NEW) more[id] = wear(id, more[id]);
tickBeam = ((f) => (dt) => { enter(g.beam?.c || null); try { f(dt); } finally { enter(null); } })(tickBeam);
/** Two fists side by side = earthquake, two open hands close together = beam, any other shape with both hands = its big spell. */
function twoHands(dt) {
  const glasses = input.hands.length === 2 && input.hands.every((h) => h.gesture === "ok"); g.near.glasses = glasses ? (g.near.glasses || 0) + dt : Math.max(0, (g.near.glasses || 0) - dt * 3); if (g.near.glasses > 1.2) secret();
  const [a, b] = input.hands, close = b && Math.hypot(a.px - b.px, a.py - b.py); const both = (q) => b && a.gesture === q && b.gesture === q;
  g.near.fists = both("fist") && close < 0.6 ? g.near.fists + dt : 0; g.near.palms = both("open") && close < 0.5 ? g.near.palms + dt : 0;
  if (g.near.fists > 0.3) castQuake(); if (g.near.palms > 0.35) castBeam();
  const id = b && a.gesture === b.gesture ? PAIRS[a.gesture] : null, ready = id && has(id) && !(g.cd[id] > 0) && !g.practice; g.near.pair = ready && g.near.id === id ? g.near.pair + dt : 0; g.near.id = ready ? id : null; if (g.near.pair > 0.28) { g.near.pair = 0; g.near.id = null; g.near.rest = g.time + 1.2; more[id]({ id: "both", x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 }); }
}

function castSpells(now, dt) {
  for (const k in g.cd) if (g.cd[k] > 0 && (g.cd[k] -= dt) <= 0 && SPELLS.find((q) => q.id === k).cool > 3) snd.play.shieldUp(); if (input.kind === "camera") twoHands(dt); tickBeam(dt); echoes(dt);
  if (g.stuck > 0) { for (const h of input.hands) if (h.gesture !== "fist") h.gesture = "none"; } // frozen in a duel: only the shield works
  let shield = false; const live = new Set(), rings = input.hands.length === 2 && input.hands.every((h) => h.gesture === "ok");
  input.hands.forEach((h, i) => { live.add(h.id); h.ring = h.gesture === "ok" ? (h.ring || 0) + dt : 0;
    if (h.gesture === "fist") shield = true; else if (h.gesture === "open") { if (!g.beam) castFire(h, i); } else if (input.kind === "camera" && !g.near.id && g.time > g.near.rest) { if (h.gesture === "peace") castIce(h); if (h.gesture === "pinky") castBolt(h); if (h.gesture === "horns") castWeb(h); if (h.gesture === "ok" && !rings && !(g.near.glasses > 0) && h.ring > 0.12) more.hole(h); /* a short wait: a second hand may be coming up to make the secret glasses */ } // both hands the same: wait for the big one
    if (h.gesture === "gun" && input.kind === "camera" && !g.near.id && g.time > g.near.rest) { h.aimed = (h.aimed || 0) + dt; if (h.aimed > 0.45) castGun(h); } else h.aimed = 0;
    if (input.kind === "camera") { let s = spotters.get(h.id); if (!s) spotters.set(h.id, s = { c: new CircleSpotter(), w: new SwipeSpotter(), f: new FlickSpotter(), p: new PushSpotter(), l: new SlashSpotter(), free: 0, trail: [], on: 0 }); if (h.gesture === "open" && !g.beam) { if (now < s.free) { s.w.reset(); s.f.reset(); } else if (h.seen === now) { const d = s.w.push(h.px, h.py, now), u = d ? 0 : s.f.push(h.px, h.py, now); if (d) castWind(d, h); if (u < 0) more.geyser(h); if (u > 0) more.swords(h); if (d || u) s.free = now + 900; } } else { s.w.reset(); s.f.reset(); } // bringing the hand back is not a second swipe
      if (h.gesture === "fist") { if (h.seen === now && s.p.push(h.px, h.py, Math.hypot(h.pts[5].x - h.pts[17].x, h.pts[5].y - h.pts[17].y), now)) more.punch(h); } else s.p.reset(); if (h.gesture === "point" && !g.near.id && g.time > g.near.rest) { const k = h.seen === now ? s.l.push(h.tip.x * W / H, h.tip.y, now) : null; if (k) { s.trail = []; s.c.reset(); more.blade({ id: h.id, x: clamp(k.x * H / W, 0.05, 0.95), y: k.y }, Math.sin(k.a * 2) < 0 ? 1 : -1, -k.a); } } else s.l.reset();
      if (h.gesture === "point" || (h.gesture === "gun" && now - s.on < 260 && s.trail.length > 8)) s.on = now; if (now - s.on < 260) { s.trail.push({ x: h.tip.x, y: h.tip.y, t: now }); const c = s.c.push(h.tip.x * W / H, h.tip.y, now); if (c && (h.gesture !== "gun" || g.star >= 100)) { s.trail = []; g.rings.push({ x: c.x * H, y: c.y * H, r: c.r * H, life: 0.7 }); castMeteor(c.x * H / W, c.y); } } else s.c.reset(); s.trail = s.trail.filter((q) => now - q.t < 900); }
  });
  for (const k of spotters.keys()) if (!live.has(k)) spotters.delete(k);
  g.broken = Math.max(0, g.broken - dt); const was = g.shielding; g.shielding = shield && g.broken <= 0 && g.shield > 0; if (g.shielding && !was) { g.shieldAt = g.time; snd.play.shieldUp(); }
  if (g.shielding) { g.shield -= 11 * g.stats.shieldCost * dt / STRONG[stage("shield") - 1]; if (g.practice) g.shield = Math.max(30, g.shield); if (g.shield <= 0) { g.shield = 0; g.broken = 2.2; g.shielding = false; snd.play.crack(); banner("Shield broken!"); { const f = input.hands.find((q) => q.gesture === "fist") || { x: 0.5, y: 0.5 }; for (let i = 0; i < 26; i++) { const a = rnd(0, 6.283), v = rnd(0.25, 0.9); g.shards.push({ x: f.x * W + Math.cos(a) * H * rnd(0.05, 0.3), y: f.y * H + Math.sin(a) * H * rnd(0.05, 0.3), vx: Math.cos(a) * H * v, vy: Math.sin(a) * H * v - H * 0.2, r: rnd(0, 6), w: rnd(-9, 9), s: H * rnd(0.015, 0.045), life: rnd(0.5, 1) }); } } } } else g.shield = Math.min(100, g.shield + 21 * dt);
}

// ---------- the game loop ----------
function tick(dt, now, idle = false) {
  g.time += dt; g.ice = Math.max(0, g.ice - dt); if ((g.comboT -= dt) <= 0) g.combo = 0;
  if (idle || g.down) { g.shielding = false; g.beam = null; } else castSpells(now, dt);
  if (online.on) { online.tick(dt); if (!online.on) return; }
  if (g.practice) tickPractice(dt);
  else if (!online.remote()) { if (g.queue.length) { if ((g.gap -= dt) <= 0 && g.monsters.length < 13) { spawn(g.queue.shift().type); g.gap = g.queue[0]?.gap ?? 0; } } else if (!g.monsters.length && !g.ended) { g.waveDone += dt; if (g.waveDone > 1.1) { if (online.on) online.waveDone(); else if (g.wave === FINAL_WAVE) finish(true); else unlockThen(offer); } } }
  if (g.ended || (g.screen !== "play" && !online.on)) return;
  if (!online.remote()) for (const m of g.monsters) think(m, dt);
  for (const b of g.bolts) { ghosting = !!b.ghost; enter(b.c); const p = b.o.position; if (b.c?.s > 1) for (const q of b.o.children) if (q.name === "spin") q.rotation.z = Math.sin(g.time * 16) * 0.5; b.life -= dt; if (b.target && !b.target.dead && !b.target.dying) { b.target.center(v1); b.dir.lerp(v1.sub(p).normalize(), Math.min(1, dt * 12)).normalize(); } p.addScaledVector(b.dir, 40 * dt); b.o.lookAt(v2.copy(p).add(b.dir)); world.particles.add(p.x, p.y, p.z, rnd(-0.6, 0.6), rnd(-0.2, 1), rnd(0, 2), Math.random() < 0.5 ? 0xff8a30 : 0xffd060, 0.8, 0.36); const swirl = b.life * 26; for (const k of [0, 3.14]) world.particles.add(p.x + Math.cos(swirl + k) * 0.42, p.y + Math.sin(swirl + k) * 0.42, p.z, 0, 0.5, 0, k ? 0xff4a10 : 0xffe07a, 0.34, 0.3); // two sparks twist round the fireball
    for (const m of g.monsters) if (!m.dying && !m.dead && p.distanceTo(m.center(v1)) < m.d.r + 0.65) { if (b.c) b.c.last = -9; hit(m, g.stats.fire); fxs.hit(p, 0xff8a30, 2); if (b.c?.s >= 10) { fxs.dome(p, 0xff8a30, 2.4, 0.4); fxs.wave(p, 0xffe0a0, 3, 0.4, false); } fxs.chunks(p, [0xffc04a, 0xff5a1a], 3, 6, 0.13); fxs.puff(p, 2, 1, 0x4a3a50, 0.3, 0.6); world.particles.burst(p, [0xffc05a, 0xff6a20], 16, 7, 0.45, 0.45); snd.play.hit(); if (g.stats.splash) { world.particles.ring(p, 0xff8a30, 16, 7, 0.7, 0.3); for (const o of g.monsters) if (o !== m && p.distanceTo(o.center(v2)) < 4.4) hit(o, g.stats.fire * g.stats.splash, "#ffa05a"); } b.life = 0; break; }
    if (p.y < 0.1) { b.life = 0; world.particles.burst(p, [0xff8a30], 7, 3, 0.4, 0.3); fxs.wave(p, 0xff8a30, 1.6, 0.35); } }
  ghosting = false; enter(null);
  for (const s of g.shots) { const p = s.o.position; if (s.back) { const t = s.owner && !s.owner.dying && !s.owner.dead ? s.owner : (s.owner = g.monsters.find((m) => !m.dying && !m.dead)); if (t) s.dir.copy(t.center(v1)).sub(p).normalize(); s.life -= dt; if (t && p.distanceTo(v1.copy(t.center(v1))) < t.d.r + 1) { hit(t, 45 * hpScale(Math.max(1, g.wave)), "#9ff0ff"); fxs.hit(p, 0x7fe4ff, 3); s.gone = true; } if (s.life <= 0) s.gone = true; }
    if (s.t != null && !s.back) { s.t += (s.speed * dt) / s.far; const k = Math.min(1, s.t); v2.copy(p); p.lerpVectors(s.a, s.b, k); p.x += s.x * Math.sin(k * 3.1416 * (s.w ? 2 : 1)) * (s.w ? 1 - k * 0.6 : 1); p.y += s.y * Math.sin(k * 3.1416); s.dir.copy(p).sub(v2).normalize(); if (k >= 1) p.z = Math.max(p.z, 5.5); } else p.addScaledVector(s.dir, s.speed * dt); if (s.body) { if (s.spin) s.body.rotation.x += dt * 9; else s.body.rotation.y = s.twist ? 0 : Math.sin(g.time * 7) * 0.3; if (s.twist) s.body.children.forEach((c, i) => { c.rotation.z += dt * (14 - i); }); } s.o.lookAt(v2.copy(p).add(s.t != null && s.b.y < 1 ? v1.set(0, 0, 1) : s.dir)); s.o.scale.setScalar(1 + Math.sin(g.time * 22) * 0.14); if (Math.random() < 0.7) world.particles.add(p.x, p.y, p.z, rnd(-0.5, 0.5), rnd(-0.5, 0.5), 0, s.color, 0.6, 0.35);
    if (!s.back && p.z > 5.4) { const r = g.down ? "block" : incoming(s.dmg, p.x); if (r === "reflect") { s.back = true; s.color = 0x7fe4ff; s.speed = 30; s.life = 3; s.o.children[0].material.color.set(0x5cc8ff); s.o.children[2].material = flame(0x5cc8ff); fxs.wave(p, 0x9ff0ff, 4, 0.45, false); fxs.dome(p, 0x5cc8ff, 3, 0.35); } else s.gone = true; if (g.ended) return; } }
  for (const r of g.rocks) { enter(r.c); r.t += dt / 0.95; r.o.position.lerpVectors(r.start, r.at, Math.min(1, r.t * r.t)); r.o.children[0].rotation.x += dt * 7; r.o.children[2].lookAt(v2.copy(r.at)); const p = r.o.position; if (Math.random() < dt * 30) fxs.puff(p, 1, 3.4, 0x4a3340, 0.6, 1.1); world.shake = Math.max(world.shake, r.t * 0.35); for (let i = 0; i < 4; i++) world.particles.add(p.x + rnd(-1, 1), p.y + rnd(-1, 1), p.z, rnd(-1, 1), 3, 0, 0xff7a20, 1.7, 0.6); if (r.t >= 1) { r.gone = true; ghosting = r.ghost; land(r); ghosting = false; } enter(null); }
  const sweep = (l, f) => l.filter((x) => { if (!f(x)) { world.scene.remove(x.o); return false; } return true; }); g.bolts = sweep(g.bolts, (b) => b.life > 0); g.shots = sweep(g.shots, (s) => !s.gone); g.rocks = sweep(g.rocks, (r) => !r.gone); for (const f of g.fx) { f.life -= dt; ghosting = f.ghost; f.tick(dt, f); ghosting = false; } g.fx = sweep(g.fx, (f) => f.life > 0 || f.o.traverse((c) => c.material?.dispose()));
  g.monsters = g.monsters.filter((m) => { if (m.dead) m.dispose(world.scene); return !m.dead; });
  if (g.star >= 100 && !g.starSaid && !g.practice) { g.starSaid = true; snd.play.ready(); banner(input.kind === "camera" ? "Meteor ready! Draw a circle!" : "Meteor ready!"); }
}
const setBar = (el, k) => { el.style.transform = `scaleX(${clamp(k, 0, 1)})`; };
const bump = (el) => { el.classList.remove("bump"); void el.offsetWidth; el.classList.add("bump"); };
function hud() {
  if (g.shown > g.score) g.shown = g.score; const gap = g.score - g.shown; if (gap > 0) { g.shown = gap < 2 ? g.score : g.shown + gap * 0.16; if (g.score !== g.scoreWas) { g.scoreWas = g.score; bump($("score")); } } // the score rolls up
  setBar($("hp"), g.hp / g.stats.maxHp); $("hpText").textContent = Math.ceil(g.hp); setBar($("sh"), g.shield / 100); $("sh").parentNode.classList.toggle("broken", g.broken > 0); $("score").textContent = online.duel() ? "" : Math.round(g.shown).toLocaleString(); $("hpLag").style.transform = `scaleX(${clamp(g.hp / g.stats.maxHp, 0, 1)})`; $("vignette").classList.toggle("low", g.hp > 0 && g.hp < g.stats.maxHp * 0.3 && g.screen === "play"); if (g.combo !== g.comboWas) { g.comboWas = g.combo; $("combo").textContent = g.combo > 1 ? `${g.combo} in a row!` : ""; bump($("combo")); }
  const boss = g.monsters.find((m) => m.boss); $("bossBox").hidden = !boss; if (boss) { snd.bossHeat(boss.hp < boss.maxHp * 0.45); $("bossName").textContent = boss.d.boss; setBar($("bossHp"), boss.hp / boss.maxHp); }
  if (online.on) { const list = [...online.mates.values()], el = $("party"); while (el.children.length > list.length) el.lastChild.remove(); while (el.children.length < list.length) { const d = document.createElement("div"); d.append(document.createElement("i"), document.createElement("span")); el.append(d); } list.forEach((q, i) => { const d = el.children[i]; d.style.setProperty("--hue", online.hue(q.id)); d.className = q.down ? "down" : ""; d.firstChild.style.transform = `scaleX(${clamp(q.hp / q.max, 0, 1)})`; d.lastChild.textContent = q.name + (q.down ? " (down)" : ""); }); } else if ($("party").firstChild) $("party").replaceChildren();
  const fill = { fire: 1, shield: g.broken > 0 ? 0 : g.shield / 100, ice: 1 - g.ice / g.stats.iceCool, meteor: g.star / 100, lock: 1 }, next = SPELLS[g.known], on = new Set(input?.hands.map((h) => CASTS[h.gesture])); for (const q of SPELLS) { fill[q.id] = 1 - (g.cd[q.id] || 0) / q.cool; if (g.time - (g.last[q.id] ?? -9) < 0.6) on.add(q.id); }
  if (next) { const from0 = g.known ? SPELLS[g.known - 1].need : 0; fill.lock = (g.total - from0) / (next.need - from0); }
  for (const b of document.querySelectorAll(".spell")) { const s = b.dataset.s, k = clamp(fill[s], 0, 1); b.firstElementChild.style.transform = `scaleY(${k})`; if (s === "lock") { b.querySelector("b").textContent = next && g.total < next.need ? `${next.need - g.total} to go` : "Earned!"; continue; } b.classList.toggle("on", on.has(s)); b.classList.toggle("wait", k < 1 && s !== "shield"); b.classList.toggle("ready", k >= 1 && s !== "fire" && s !== "shield"); }
}

// ---------- drawing the magic hands on top ----------
const FING = [[1, 2, 3, 4], [5, 6, 7, 8], [9, 10, 11, 12], [13, 14, 15, 16], [17, 18, 19, 20]];
function line(pts, w, c) { pen.strokeStyle = c; pen.lineWidth = w; pen.beginPath(); pts.forEach((p, i) => (i ? pen.lineTo(p.x, p.y) : pen.moveTo(p.x, p.y))); pen.stroke(); }
function drawHand(h, now) {
  const playing = g.screen === "play", size = Math.hypot(h.pts[9].x - h.pts[0].x, h.pts[9].y - h.pts[0].y) || 1, k = (H * (playing ? 0.078 : 0.095)) / size, cx = h.x * W, cy = h.y * H, c = COLOR[h.gesture], spell = CASTS[h.gesture];
  const r = H * (0.17 + Math.sin(now / 160) * 0.008), gr = pen.createRadialGradient(cx, cy, 0, cx, cy, r); gr.addColorStop(0, c + "aa"); gr.addColorStop(0.5, c + "33"); gr.addColorStop(1, c + "00"); pen.fillStyle = gr; pen.fillRect(cx - r, cy - r, r * 2, r * 2);
  if (h.was !== h.gesture) { h.was = h.gesture; h.wasAt = now; } const grow = Math.min(1, (now - h.wasAt) / 240); h.rec = Math.max(0, (h.rec || 0) - 0.09); const bump = 1 + Math.sin(grow * Math.PI) * 0.13 - h.rec * 0.1; if (playing && spell && grow < 1) { pen.globalAlpha = 1 - grow; pen.strokeStyle = c; pen.lineWidth = H * 0.009 * (1 - grow) + 1; pen.beginPath(); pen.arc(cx, cy, H * (0.06 + 0.16 * grow), 0, 7); pen.stroke(); pen.globalAlpha = 1; }
  if (playing && spell && spell !== "shield" && !fxs.calm && g.sparks.length < 90 && Math.random() < 0.5) { const f = h.pts[[4, 8, 12, 16, 20][Math.floor(Math.random() * 5)]]; g.sparks.push({ x: cx + (f.x - h.px) * k, y: cy + (f.y - h.py) * k, vx: rnd(-0.05, 0.05) * H, vy: -rnd(0.08, 0.24) * H, c, life: 0.6, s: H * rnd(0.003, 0.008) }); } // a magic circle opens behind the hand for whatever spell it is casting
  if (playing && spell && spell !== "shield" && (!SPELLS.some((q) => q.id === spell) || has(spell)) && spell !== "gun") { const R = H * 0.125 * back(0.3 + 0.7 * grow) * (1 + h.rec * 0.14); drawCircle(pen, spell, cx, cy, R, now * (spell === "fire" ? 2 : 1), 0.8 * grow); if (spell !== "fire") drawRune(pen, spell, cx, cy - R * 1.42, H * 0.062, false); }
  const gun = playing && spell === "gun" && has("gun"); if (gun) drawSight(h, cx, cy); h.kick = Math.max(0, (h.kick || 0) - 0.07); const low = gun ? H * (0.13 + h.kick * 0.045) : h.rec * H * 0.022, tilt = gun ? -h.kick * 0.35 : 0, ct = Math.cos(tilt), sn = Math.sin(tilt); // the glove sits below the crosshair, so you can see what you are aiming at
  drawGlove(pen, h.pts.map((p) => { const x = (p.x - h.px) * k * bump, y = (p.y - h.py) * k * bump; return { x: cx + x * ct - y * sn, y: cy + low + x * sn + y * ct }; }), H * (playing ? 0.0225 : 0.027), c, now);
}
function drawSight(h, x, y) {
  const t = onTarget(h.x, h.y), wait = clamp((g.cd.gun || 0) / 1.4, 0, 1), c = t ? (t.off < 0.34 ? "#ffe27a" : "#ff4326") : "#ffffff", r = H * (0.03 + wait * 0.045); pen.lineCap = "round"; for (const [w, col] of [[7, "rgba(8,5,30,.6)"], [3, c]]) { pen.strokeStyle = col; pen.lineWidth = w; pen.beginPath(); pen.arc(x, y, r, 0, 7); for (let i = 0; i < 4; i++) { const a = i * 1.5708; pen.moveTo(x + Math.cos(a) * r * 0.6, y + Math.sin(a) * r * 0.6); pen.lineTo(x + Math.cos(a) * r * 1.6, y + Math.sin(a) * r * 1.6); } pen.stroke(); } pen.fillStyle = c; pen.beginPath(); pen.arc(x, y, H * 0.005, 0, 7); pen.fill();
}
function drawZaps(dt) {
  g.tracers = g.tracers.filter((z) => (z.life -= dt) > 0); pen.lineCap = "round"; for (const z of g.tracers) { const q = [z.a, z.b].map((p) => world.toScreen(p)), a = z.life / 0.22; line(q, H * 0.02 * a, `rgba(255,110,40,${a * 0.6})`); line(q, H * 0.007, `rgba(255,250,220,${a})`); }
  for (const f of g.fx) if (f.line) { const [a, b] = f.line.map((p) => world.toScreen(p)), n = 14, dx = b.x - a.x, dy = b.y - a.y, L = Math.hypot(dx, dy) || 1; for (const s of [0, 1, -1]) line(Array.from({ length: n + 1 }, (_, i) => { const o = s * Math.sin((i / n) * 12.57) * H * 0.008; return { x: a.x + (dx * i) / n - (dy / L) * o, y: a.y + (dy * i) / n + (dx / L) * o }; }), s ? 1.6 : 3.5, "rgba(235,240,255,.9)"); }
  g.zaps = g.zaps.filter((z) => (z.life -= dt) > 0); pen.lineCap = pen.lineJoin = "round"; for (const z of g.zaps) { const a = Math.min(1, z.life * 4), q = z.pts.map((p) => world.toScreen(p)); for (let twig = 0; twig < 3; twig++) for (let i = 1; i < q.length; i++) { const n = 9, L = []; for (let k = 0; k <= n; k++) { const j = k % n ? H * (twig ? 0.05 : 0.022) : 0; L.push({ x: q[i - 1].x + (q[i].x - q[i - 1].x) * k / n + rnd(-j, j), y: q[i - 1].y + (q[i].y - q[i - 1].y) * k / n + rnd(-j, j) }); } if (!twig) { line(L, H * 0.022, `rgba(255,210,50,${a * 0.45})`); line(L, H * 0.008, `rgba(255,255,240,${a})`); } else line(L, H * 0.003, `rgba(170,220,255,${a * 0.8})`); } }
  if (g.near.id && g.near.pair > 0 && input.hands[1]) { const [a, b] = input.hands, k = clamp(g.near.pair / 0.28, 0, 1), x = ((a.x + b.x) / 2) * W, y = ((a.y + b.y) / 2) * H; drawCircle(pen, g.near.id, x, y, H * (0.06 + 0.12 * k), g.time * 3000, k); drawRune(pen, g.near.id, x, y, H * 0.13 * k, false); }
  if (g.beam) { const x = g.beam.x * W, y = g.beam.y * H, k = Math.min(1, g.beam.t / 0.6); drawCircle(pen, "beam", x, y, H * (0.09 + 0.09 * k), g.time * 4000, 0.8);  }
}
function drawShield(now) {
  const h = input.hands.find((q) => q.gesture === "fist"); if (!h) return; const x = h.x * W, y = h.y * H, r = H * 0.34 * back(clamp(0.35 + (g.time - g.shieldAt) * 3.2, 0, 1)) * (1 + Math.sin(now / 260) * 0.012), k = 0.35 + 0.65 * g.shield / 100; pen.save(); pen.globalCompositeOperation = "lighter"; const gr = pen.createRadialGradient(x, y, r * 0.3, x, y, r); gr.addColorStop(0, "rgba(60,160,255,.05)"); gr.addColorStop(0.86, `rgba(80,190,255,${0.32 * k})`); gr.addColorStop(1, "rgba(160,230,255,0)"); pen.fillStyle = gr; pen.beginPath(); pen.arc(x, y, r, 0, 7); pen.fill();
  pen.translate(x, y); pen.strokeStyle = `rgba(170,232,255,${0.85 * k})`; pen.lineWidth = H * 0.006; for (const [rr, sides, sp] of [[0.93, 0, 0], [0.82, 6, 0.0007], [0.82, 6, -0.0007], [0.5, 3, 0.0012]]) { pen.beginPath(); if (!sides) pen.arc(0, 0, r * rr, 0, 7); else for (let i = 0; i <= sides; i++) pen.lineTo(Math.cos(now * sp + (i / sides) * 6.2832) * r * rr, Math.sin(now * sp + (i / sides) * 6.2832) * r * rr); pen.stroke(); } pen.lineCap = "round"; for (const q of g.ripples) { const u = 1 - q.life / 0.5; for (const e of [0, 0.22]) { const v = clamp(u - e, 0, 1); pen.strokeStyle = `rgba(255,255,255,${(1 - v) * 0.9})`; pen.lineWidth = H * 0.014 * (1 - v); pen.beginPath(); pen.arc(0, 0, r * (0.95 - e * 0.4), q.a - 0.2 - v * 1.3, q.a + 0.2 + v * 1.3); pen.stroke(); } } pen.restore();
}
const MATE = {}; for (const [k, pts] of Object.entries(SHAPES)) MATE[k] = pts;
function label(text, x, y, size, color) { pen.textAlign = "center"; pen.font = `900 ${size}px "Trebuchet MS", sans-serif`; pen.lineWidth = size * 0.24; pen.lineJoin = "round"; pen.strokeStyle = "#160c30"; pen.strokeText(text, x, y); pen.fillStyle = color; pen.fillText(text, x, y); }
/** A teammate's glove: see-through, so it never hides your own. */
function mateHand(q, h, now) { const x = h.x * W, y = h.y * H, k = H * 0.055; pen.globalAlpha = 0.5; drawGlove(pen, MATE[h.gesture].map((p) => ({ x: x + p.x * k, y: y + p.y * k })), H * 0.0165, COLOR[h.gesture], now); pen.globalAlpha = 0.9; label(q.name, x, y + H * 0.085, H * 0.021, online.hue(q.id)); pen.globalAlpha = 1; }
function nameTag(m) { m.center(v1).y += 3.9; const s = world.toScreen(v1), w = H * 0.19; label(m.name, s.x, s.y - 9, H * 0.032, m.hue); pen.fillStyle = "rgba(8,5,30,.75)"; pen.fillRect(s.x - w / 2 - 2, s.y - 2, w + 4, 12); pen.fillStyle = "#ff5a72"; pen.fillRect(s.x - w / 2, s.y, w * clamp(m.hp / m.maxHp, 0, 1), 8); if (m.runeT > 0 && TINT[m.rune]) { pen.globalAlpha = Math.min(1, m.runeT * 2); drawRune(pen, m.rune, s.x, s.y - H * 0.085, H * 0.075, false); pen.globalAlpha = 1; } }
function drawMagic(now, dt) {
  pen.setTransform(DPR, 0, 0, DPR, 0, 0); pen.clearRect(0, 0, W, H); const off = !input || ["games", "menu", "friends", "loading", "oops"].includes(g.screen) || (input.kind === "pointer" && g.screen !== "play"); magic.style.visibility = off ? "hidden" : ""; if (off) return;
  if (g.screen === "play") for (const m of g.monsters) if (m.pid && !m.dying) nameTag(m); else if (!m.boss && !m.dying && m.hp < m.maxHp) { m.center(v1).y += m.d.r + 0.55; const s = world.toScreen(v1), w = H * 0.075; pen.fillStyle = "rgba(8,5,30,.7)"; pen.fillRect(s.x - w / 2 - 2, s.y - 2, w + 4, 9); pen.fillStyle = m.frozen > 0 ? "#8ae4ff" : "#ff5a72"; pen.fillRect(s.x - w / 2, s.y, w * Math.max(0, m.hp / m.maxHp), 5); }
  if (g.shielding && g.screen === "play") drawShield(now); g.ripples = g.ripples.filter((q) => (q.life -= dt) > 0);
  g.sparks = g.sparks.filter((q) => (q.life -= dt) > 0); pen.globalCompositeOperation = "lighter"; for (const q of g.sparks) { q.x += q.vx * dt; q.y += q.vy * dt; pen.globalAlpha = q.life / 0.6; pen.fillStyle = q.c; pen.beginPath(); pen.arc(q.x, q.y, q.s * (0.4 + q.life), 0, 7); pen.fill(); } pen.globalCompositeOperation = "source-over"; pen.globalAlpha = 1;
  g.shards = g.shards.filter((q) => (q.life -= dt) > 0); for (const q of g.shards) { q.x += q.vx * dt; q.y += q.vy * dt; q.vy += H * 1.6 * dt; q.r += q.w * dt; pen.save(); pen.translate(q.x, q.y); pen.rotate(q.r); pen.globalAlpha = Math.min(1, q.life * 2); pen.fillStyle = "#a9e6ff"; pen.beginPath(); pen.moveTo(-q.s, q.s * 0.7); pen.lineTo(q.s * 0.2, -q.s); pen.lineTo(q.s, q.s * 0.5); pen.fill(); pen.restore(); }
  for (const s of spotters.values()) if (s.trail.length > 1 && g.screen === "play") { pen.lineCap = "round"; for (let i = 1; i < s.trail.length; i++) { const p = s.trail[i - 1], q = s.trail[i], a = 1 - (now - q.t) / 900; for (const [w, c] of [[0.03, `rgba(200,110,255,${a * 0.4})`], [0.011, `rgba(255,240,255,${a})`]]) line([{ x: p.x * W, y: p.y * H }, { x: q.x * W, y: q.y * H }], H * w * (0.4 + a * 0.6), c); } }
  g.rings = g.rings.filter((r) => (r.life -= dt) > 0); for (const r of g.rings) { pen.strokeStyle = `rgba(255,220,130,${r.life / 0.7})`; pen.lineWidth = H * 0.014; pen.beginPath(); pen.arc(r.x, r.y, r.r * (1.7 - r.life), 0, 7); pen.stroke(); }
  if (g.screen === "play") drawZaps(dt);
  if (g.screen === "play" && online.coop()) for (const q of online.mates.values()) if (!q.down) for (const h of q.hands) mateHand(q, h, now);
  if (input.kind === "camera" || g.screen === "play") for (const h of input.hands) {
    if (g.screen === "play" && h.gesture !== "fist" && h.gesture !== "gun") { const m = aimAt(h.x, h.y); if (m) { const s = world.toScreen(m.center(v1)), e = world.toScreen(v2.copy(v1).setY(v1.y + m.d.r)), r = Math.abs(s.y - e.y) * 1.25 + 6; pen.strokeStyle = COLOR[h.gesture]; pen.lineWidth = 4; for (let q = 0; q < 4; q++) { pen.beginPath(); pen.arc(s.x, s.y, r, now / 500 + q * 1.571, now / 500 + q * 1.571 + 0.8); pen.stroke(); } } } // the monster your hand is aiming at
    pen.globalAlpha = 1; drawHand(h, now);
  }
  g.texts = g.texts.filter((t) => (t.life -= dt) > 0); pen.textAlign = "center"; for (const t of g.texts) { t.age = (t.age || 0) + dt; t.vx ??= typeof t.t === "number" ? rnd(-45, 45) : 0; t.x += t.vx * dt; t.y -= dt * 130 * Math.max(0.15, 1 - t.age * 2); pen.globalAlpha = Math.min(1, t.life * 3); pen.font = `900 ${H * 0.032 * t.s * (0.4 + 0.6 * back(Math.min(1, t.age * 6)) + 0.25 * Math.max(0, 1 - t.age * 6))}px "Trebuchet MS", sans-serif`; pen.lineWidth = H * 0.008; pen.strokeStyle = "#160c30"; pen.strokeText(t.t, t.x, t.y); pen.fillStyle = t.c; pen.fillText(t.t, t.x, t.y); } pen.globalAlpha = 1;
  if (dwell.el && dwell.t > 0 && dwell.h) { pen.strokeStyle = "rgba(8,5,30,.7)"; pen.lineWidth = 15; pen.beginPath(); pen.arc(dwell.h.x * W, dwell.h.y * H, H * 0.115, 0, 7); pen.stroke(); pen.strokeStyle = "#ffe27a"; pen.lineWidth = 9; pen.beginPath(); pen.arc(dwell.h.x * W, dwell.h.y * H, H * 0.115, -1.57, -1.57 + 6.283 * dwell.t); pen.stroke(); }
}
function handMenus(now, dt) { // hold a hand over a card or button to press it
  if (input?.kind !== "camera" || !["room", "upgrade", "evolve", "secret", "unlock", "pause", "over"].includes(g.screen) || now < dwell.at) { if (dwell.el) dwell.el.classList.remove("hot"); dwell.el = null; dwell.t = 0; return; }
  let el = null, hand = null; for (const h of input.hands) for (const b of $(g.screen).querySelectorAll("[data-dwell]")) { if (b.hidden) continue; const r = b.getBoundingClientRect(), x = h.x * W, y = h.y * H, pad = 14; if (x > r.left - pad && x < r.right + pad && y > r.top - pad && y < r.bottom + pad && (!el || b === dwell.el)) { el = b; hand = h; } }
  if (el !== dwell.el) { dwell.el?.classList.remove("hot"); el?.classList.add("hot"); dwell.t = 0; dwell.el = el; } dwell.h = hand; if (el && (dwell.t += dt / 1.15) >= 1) { dwell.t = 0; dwell.at = now + 900; el.click(); }
}
let pipAt = 0;
function drawPip(now) { if (pip.hidden || now - pipAt < 50 || !camera?.video?.videoWidth) return; pipAt = now; const v = camera.video, w = pip.width, h = pip.height, ar = v.videoWidth / v.videoHeight, dw = h * ar, ox = (w - dw) / 2; pipPen.save(); pipPen.translate(w, 0); pipPen.scale(-1, 1); pipPen.drawImage(v, ox, 0, dw, h); pipPen.restore(); for (const hd of input.hands) { pipPen.strokeStyle = pipPen.fillStyle = COLOR[hd.gesture]; pipPen.lineWidth = 3; for (const f of FING) { pipPen.beginPath(); for (const i of [0, ...f]) pipPen.lineTo(ox + hd.pts[i].x * h, hd.pts[i].y * h); pipPen.stroke(); } } if (!input.hands.length) { pipPen.fillStyle = "rgba(8,5,30,.66)"; pipPen.fillRect(0, h - 28, w, 28); pipPen.fillStyle = "#ffe27a"; pipPen.font = "bold 14px sans-serif"; pipPen.textAlign = "center"; pipPen.fillText("Show me your hands!", w / 2, h - 9); } }

let last = performance.now(), slow = 0;
/** Online, everyone's clock must run at the same speed: a slow computer takes several small steps, and the game goes on behind your menus. */
function onlineSteps(sec, now) { for (let left = Math.min(1.2, sec); left > 0.001 && online.on; left -= 0.05) tick(Math.min(0.05, left), now, g.screen !== "play" || document.hidden); }
setInterval(() => { if (!document.hidden || !online.on) return; const now = performance.now(), gone = (now - last) / 1000; if (gone > 0.2) { last = now; onlineSteps(gone, now); } }, 250); // a hidden tab gets no frames, but friends are still playing
function loop(now) {
  requestAnimationFrame(loop); const gone = (now - last) / 1000, real = Math.min(0.25, gone), slo = g.slowT > 0 && g.screen === "play" ? 0.35 : 1, dt = Math.min(0.05, real) * slo; last = now; g.slowT = Math.max(0, g.slowT - real); // a beaten boss falls in slow motion
  if (g.party && g.screen === "over" && !fxs.calm && (g.boomT = (g.boomT || 0) - real) <= 0) { g.boomT = rnd(0.25, 0.6); fxs.firework(); }
  // If this device is struggling, draw fewer pixels instead of getting choppy.
  if (g.screen === "play" && !document.hidden) { slow = slow * 0.985 + (real > 0.03 ? 0.015 : 0); if (slow > 0.6 && world.quality > 0.5) { world.quality = Math.max(0.5, world.quality - 0.17); slow = 0; world.resize(); } }
  if (input) { try { input.update(now); } catch (e) { if (!g.warned) { g.warned = true; console.warn("hand tracking:", e); } } }
  if (online.on) onlineSteps(gone, now);
  else if (g.screen === "play") { if (input.kind === "camera" && !g.practice && !online.on && now - input.lastSeen > 3000) pause("Where did your hands go?", "Hold them up where the camera can see them, then hold one over the button."); else tick(dt, now); }
    if (g.screen === "play" || g.screen === "upgrade" || g.screen === "evolve" || g.screen === "secret" || g.screen === "unlock" || g.screen === "pause") hud();
  if (g.screen !== "pause" || online.on) for (const m of g.monsters) m.look(dt);
  handMenus(now, real); world.frame(g.screen === "pause" && !online.on ? 0 : dt); drawMagic(now, dt); drawPip(now);
}

// ---------- playing with other people (online.js) ----------
/** Draws a spell a teammate cast. */
function ghostCast(id, x, y, dir, q, s = 1) {
  mateStage = s;
  const h = { id: "mate" + q.id, x, y }; ghosting = true; try { if (id === "ice") castIce(h); if (id === "meteor") castMeteor(x, y); if (id === "bolt") castBolt(h); if (id === "web") castWeb(h); if (id === "gun") castGun(h); if (id === "wind") castWind(dir, h); if (id === "quake") castQuake(); if (id === "beam") wear("beam", mateBeam)(q); if (NEW.has(id)) more[id](h, dir); } finally { ghosting = false; }
}
function mateBeam(q) {
  const o = beamBody(); snd.play.beam();
  fx(o, 2.4, (dt, f) => { o.visible = f.life < 1.8; const n = q.hands.length || 1, x = q.hands.reduce((s, h) => s + h.x, 0) / n || 0.5, y = q.hands.reduce((s, h) => s + h.y, 0) / n || 0.5, a = world.cam.position.clone().add(v2.set(3.4, -2, -3)); o.position.copy(a); o.lookAt(a.clone().sub(from(x, y, 34).sub(a).normalize())); shapeBeam(o, 0.8 * Math.min(1, f.life * 4)); });
}
function ghostFire(x, y) { const o = new T.Group(); o.add(glow(0xff6a1a, 1.4, 0.6), orb(0xff6a1a, 0.22)); o.position.copy(from(x, y, 2.4)); world.scene.add(o); g.bolts.push({ o, dir: world.ray(x, y), target: aimAt(x, y), life: 1.5, ghost: true }); }
function forcePick() { if (g.screen === "upgrade") $("cards").firstElementChild?.click(); if (g.screen === "evolve") $("evoCards").firstElementChild?.click(); if (g.screen === "unlock" || g.screen === "upgrade" || g.screen === "evolve") show("play"); }
function finishOnline({ mode, won, name, draw }) {
  g.ended = true; g.won = false; g.party = won; const duel = mode === "duel"; $("overTitle").textContent = duel ? (won ? "You win the duel!" : draw ? "It's a tie!" : `${name} wins!`) : "The monsters got through"; $("overScore").textContent = duel ? (won ? "🏆" : "") : g.score.toLocaleString(); $("overText").textContent = duel ? "Good duel, wizards!" : `Your team reached wave ${g.wave}.` + (g.known < spellsEarned(g.total) ? " You earned a new spell!" : "");
  $("endless").hidden = true; $("again").textContent = "Back to the room"; won ? snd.play.win() : snd.play.lose(); show("over"); $("mg-board").hidden = true; window.MGRounds && MGRounds.end();
}
function problem(text) { if (g.screen === "menu" || g.screen === "games") return; g.netLevel = null; clearField(); camera?.stop(); input = null; $("again").textContent = "Play again"; $("netMsg").textContent = text; show("friends"); }
function roomChanged(force) {
  const q = online.room; if (!q || online.on || (g.screen === "over" && !force)) return; $("roomMode").textContent = q.mode === "duel" ? "Wizard duel: last one standing wins" : "Team up: endless waves"; $("roomCode").textContent = q.code; $("roomTip").textContent = q.open ? "Anyone looking for a game can join. Friends can use this code too." : "Tell your friends this code.";
  $("roomWho").replaceChildren(...q.who.map((p, i) => { const d = document.createElement("div"); d.style.setProperty("--hue", HUES[i % 4]); d.textContent = p.name + (p.id === online.id ? " (you)" : ""); return d; })); const lead = q.host === online.id, n = q.who.length; $("roomStart").hidden = !lead || n < 2; $("roomWait").textContent = n < 2 ? "Waiting for another wizard…" : lead ? "" : `Waiting for ${q.who[0].name} to start…`; if (g.screen !== "room") show("room");
}
online = createOnline({ g, mg, show, banner, reset, nextWave, offer, unlockThen, spellBar, addMonster, shoot, hit, kill, incoming, ghostCast, ghostFire, bossHeard: (m, id) => bosses.heard(m, id), forcePick, finishOnline, problem, roomChanged: () => roomChanged(), lose: () => snd.play.lose(), iced: () => { pulse("ice", 400); snd.play.ice(); }, vec: (x, y, z) => new T.Vector3(x, y, z), stage, hands: () => input?.hands || [], duelStart: () => { $("wave").textContent = ""; banner("DUEL!"); snd.play.wave(); snd.setMood(2); } });
const pick = { modes: "coop", ctrl: store.get("ctrl", "camera") === "pointer" ? "pointer" : "camera" };
const MODE_TEXT = { coop: "Fight endless waves together. If you fall, you come back next wave.", duel: "Fight each other! Everyone gets every spell. Last wizard standing wins." };
for (const k of ["modes", "ctrl"]) { const paint = () => { for (const b of $(k).children) b.classList.toggle("on", b.dataset.v === pick[k]); $("modeText").textContent = MODE_TEXT[pick.modes]; }; for (const b of $(k).children) b.onclick = () => { pick[k] = b.dataset.v; if (k === "ctrl") store.set("ctrl", b.dataset.v); paint(); }; paint(); }
async function goOnline(want) { $("netMsg").textContent = ""; if (mg && !(await mg.gate())) return; const next = () => { snd.startMusic(); $("loadText").textContent = "Finding the other wizards…"; show("loading"); online.join({ mode: pick.modes, ...want }); }; pick.ctrl === "camera" ? useCamera(next) : useMouse(next); }
$("goFriends").onclick = () => { snd.wake(); $("netMsg").textContent = ""; show("friends"); }; $("friendsBack").onclick = goMenu; $("makeRoom").onclick = () => goOnline({ make: true }); $("quickRoom").onclick = () => goOnline({ quick: true }); $("codeForm").onsubmit = (e) => { e.preventDefault(); const code = $("code").value.trim().toUpperCase(); if (!/^[A-Z]{4}$/.test(code)) { $("netMsg").textContent = "A room code is 4 letters."; return; } $("code").blur(); goOnline({ code }); };
$("roomStart").onclick = () => online.start(); $("roomLeave").onclick = goMenu;

// ---------- choosing a game (Temple Escape lives in run/) ----------
/** The cover you point at (or tab to) also fills the room behind the games. */
for (const card of $("pickGame").children) {
  const look = () => { const [a, b] = $("homeBg").children, [now, next] = a.className ? [a, b] : [b, a], src = card.querySelector("img").src; if (now.src === src) return; next.src = src; next.className = "on"; now.className = ""; };
  card.addEventListener("pointerenter", look); card.addEventListener("focus", look);
  card.addEventListener("pointermove", (e) => { if (e.pointerType !== "mouse") return; const r = card.getBoundingClientRect(); card.style.setProperty("--tx", ((e.clientX - r.left) / r.width - 0.5) * 9 + "deg"); card.style.setProperty("--ty", ((e.clientY - r.top) / r.height - 0.5) * -9 + "deg"); });
  card.addEventListener("pointerleave", () => { card.style.removeProperty("--tx"); card.style.removeProperty("--ty"); });
}
$("gameWizard").onclick = () => { snd.wake(); goMenu(); }; $("allGames").onclick = () => show("games");
show(location.hash === "#wizard" ? "menu" : "games"); requestAnimationFrame(loop);
window.HandWizard = { g, online, bosses, fxs, castIce, castMeteor, castFire, shoot, kill, hurtPlayer, goMenu, testHit: (n) => { for (const m of g.monsters) hit(m, n); }, testHurt: (n) => hurtPlayer(n), tick, SPELLS, castWeb, castGun, onTarget, castBolt, castWind, castQuake, castBeam, more, spellBar, unlockThen, spawn, finish, offer, nextWave, snd, setStage: (id, n) => { g.evo[id] = n; paint(id, n); }, world, get input() { return input; } }; // for tests and tinkering in the console
