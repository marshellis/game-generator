// Playing with other people. Two modes, up to 4 wizards:
//   coop: everyone fights the same endless monsters. The host's browser runs them and tells the others where they are 12 times a second.
//         Every attack comes at every wizard, so everyone blocks for themselves. If you fall, you are back next wave.
//   duel: last wizard standing. You see the others as wizards down the path; what you hit them with flies at THEIR screen, so they can block it.
// The server (marshellis/hand-wizard-server) only passes messages. Only hand shapes and positions are sent, never pictures.
import { Monster } from "./monsters.js";
import { waveList, SPELLS } from "./waves.js";

const URL_ = "wss://hand-wizard-server.fly.dev", STEP = 1 / 12, SHAPE = ["none", "open", "fist", "peace", "point", "horns", "gun", "pinky", "ok"], r2 = (v) => Math.round(v * 100) / 100;
const num = (v, lo, hi) => (Number.isFinite(v) ? Math.max(lo, Math.min(hi, v)) : lo);
export const HUES = ["#ffb04a", "#5cc8ff", "#ff7ab8", "#7dff9a"], DUEL_HP = 400, DUEL_POWER = 0.45, DUEL_MAX_PER_SEC = 80;
const WHY = { nocode: "No room has that code. Check the letters!", started: "That game already started. Wait for the next one!", full: "That room is full (4 wizards).", busy: "The server is full. Try again soon.", down: "Couldn't reach the online server. Check your internet and try again.", time: "That's all the play time for today.", lost: "The connection was lost." };

export function createOnline(A) { // A = the parts of the game this needs (see main.js)
  const { g } = A, o = { ws: null, on: false, mode: "coop", id: 0, room: null, mates: new Map(), nid: 0, acc: 0, picking: false, ready: false, pickT: 0, left: 0, heard: 0, known: null, taken: [] };
  let renew = 0;
  const others = () => (o.room?.who || []).filter((p) => p.id !== o.id), host = () => o.room?.host === o.id;
  o.isHost = host; o.guest = () => o.on && o.mode === "coop" && !host(); o.duel = () => o.on && o.mode === "duel"; o.coop = () => o.on && o.mode === "coop"; o.remote = () => o.guest() || o.duel(); o.size = () => (o.on ? 1 + others().length : 1);
  o.hue = (id) => HUES[Math.max(0, (o.room?.who || []).findIndex((p) => p.id === id)) % 4];
  const raw = (m) => { if (o.ws?.readyState === 1) o.ws.send(JSON.stringify(m)); }, say = (d) => raw({ t: "m", d }); o.say = say;

  // ---------- connecting ----------
  o.join = async (want) => {
    o.leave(); o.mode = want.mode; const p = A.mg ? await A.mg.getPass("hand-wizard").catch(() => null) : null; if (p?.noTime) return A.problem(WHY.time);
    const ws = (o.ws = new WebSocket(URL_ + (p?.pass ? "/?pass=" + encodeURIComponent(p.pass) : ""))); let hello = false; const late = setTimeout(() => { if (!hello) ws.close(); }, 20000);
    ws.onmessage = (e) => { if (o.ws !== ws) return; let m; try { m = JSON.parse(e.data); } catch { return; } if (m.t === "hi") { hello = true; clearTimeout(late); o.id = m.id; raw({ t: "join", ...want }); } else heard(m); };
    ws.onclose = (e) => { clearTimeout(late); if (o.ws !== ws) return; o.ws = null; clearInterval(renew); stop(); A.problem(e.code === 4003 ? WHY.time : e.code === 4000 ? WHY.busy : hello ? WHY.lost : WHY.down); };
    clearInterval(renew); if (p?.pass) renew = setInterval(async () => { const n = await A.mg.getPass("hand-wizard").catch(() => null); if (n?.pass && o.ws?.readyState === 1) o.ws.send(JSON.stringify({ type: "renew", pass: n.pass })); }, 600000);
  };
  o.leave = () => { const ws = o.ws; o.ws = null; clearInterval(renew); ws?.close(); stop(); o.room = null; };
  o.start = () => raw({ t: "start" });
  function stop() { if (o.known !== null) { g.known = o.known; o.known = null; A.spellBar(); } o.on = false; o.mates.clear(); }

  function heard(m) {
    if (m.t === "no") { const ws = o.ws; o.ws = null; ws?.close(); return A.problem(WHY[m.why] || WHY.down); }
    if (m.t === "room") { const was = o.room?.host; o.room = m; o.mode = m.mode; for (const [id, q] of o.mates) if (!m.who.some((p) => p.id === id)) { o.mates.delete(id); if (o.on) A.banner(`${q.name} left`); g.monsters.filter((x) => x.pid === id).forEach((x) => { x.dying = 0.35; }); } if (o.on && was !== m.host && host()) takeOver(); A.roomChanged(); return; }
    if (m.t === "go") return go();
    if (m.t === "m" && o.on && m.d && typeof m.d === "object") { const mate = o.mates.get(m.f); if (mate) hear(mate, m.d, m.f === o.room.host); }
  }

  // ---------- a match ----------
  function go() {
    o.known = g.known; if (o.mode === "duel") { g.known = SPELLS.length; A.spellBar(); } A.reset(); o.on = true; o.picking = o.ready = false; o.acc = 0; o.nid = 0; o.left = 0; o.taken = []; o.heard = performance.now(); o.mates.clear(); g.down = false; g.stuck = 0; g.webbed = 0;
    others().forEach((p) => o.mates.set(p.id, { id: p.id, name: String(p.name).slice(0, 20), hp: 100, max: 100, hands: [], down: false, ready: false, fire: 0 })); A.mg?.startPlaying?.(); A.show("play");
    if (o.mode === "coop") { if (host()) { say({ k: "cfg", level: g.level }); A.nextWave(); } return; }
    g.wave = 1; g.stats.maxHp = g.hp = DUEL_HP; A.duelStart(); const list = others(), lanes = { 1: [0], 2: [-5, 5], 3: [-7.5, 0, 7.5] }[list.length] || [0];
    list.forEach((p, i) => { const w = new Monster("wizard", 1, lanes[i], -12, o.hue(p.id)); Object.assign(w, { pid: p.id, name: o.mates.get(p.id).name, hue: o.hue(p.id), hp: DUEL_HP, maxHp: DUEL_HP, to: null }); w.shotAt = 0; A.addMonster(w); });
  }
  function takeOver() { // the host left: this browser runs the monsters from here
    if (o.mode !== "coop") return; o.nid = Math.max(0, ...g.monsters.map((m) => m.nid || 0)); g.queue = o.left > 0 ? waveList(g.wave).slice(-o.left) : []; g.gap = 1; for (const m of g.monsters) m.hp = Math.max(1, m.hp); if (o.picking) o.pickT = 0; A.banner("You're the leader now!");
  }
  o.waveSent = (w) => { o.picking = o.ready = false; say({ k: "wave", w }); revive(); };
  const revive = () => { if (g.down) { g.down = false; g.hp = Math.round(g.stats.maxHp / 2); A.banner("You're back!"); } };
  o.waveDone = () => { if (o.picking || !host()) return; say({ k: "end", w: g.wave }); endWave(); };
  function endWave() { o.picking = true; o.ready = false; o.pickT = 0; for (const q of o.mates.values()) q.ready = false; revive(); A.unlockThen(A.offer); }
  o.picked = () => { o.ready = true; if (o.picking) A.banner("Waiting for your friends…"); };
  o.fell = () => { if (g.down) return; g.down = true; g.hp = 0; A.lose(); A.banner(o.mode === "coop" ? "You're down! Back next wave" : "You're out!"); };
  function over(win) { if (!o.on) return; const mode = o.mode, name = win === o.id ? "You" : (o.room.who.find((p) => p.id === win)?.name || ""), lead = host(); stop(); if (lead) raw({ t: "lobby" }); A.finishOnline({ mode, won: win === o.id, name, draw: win === null }); }
  function judge() { // the host decides when it is over
    if (!host() || g.ended) return; const up = [...o.mates.values()].filter((q) => !q.down).map((q) => q.id); if (!g.down) up.push(o.id); if (o.mode === "coop" ? up.length === 0 && !o.picking : up.length <= 1) { const win = o.mode === "coop" ? null : up[0] ?? null; say({ k: "over", win }); over(win); }
  }

  // ---------- messages from other wizards (they come from other people's browsers, so check every number) ----------
  function hear(q, d, fromHost) {
    if (fromHost) o.heard = performance.now();
    if (d.k === "s") {
      q.hp = num(d.hp, 0, 9999); q.max = num(d.max, 1, 9999); q.down = !!d.down; q.ready = !!d.r; q.sh = !!d.sh; q.hands = (Array.isArray(d.h) ? d.h : []).slice(0, 2).map((h) => ({ gesture: SHAPE[h[0]] || "none", x: num(h[1], 0, 1), y: num(h[2], 0, 1) }));
      for (const x of Array.isArray(d.x) ? d.x.slice(0, 40) : []) if (o.mode === "coop") { if (!host()) break; const m = g.monsters.find((k) => k.nid === x[0]); if (!m || m.dying > 0) continue; m.frozen = Math.max(m.frozen, num(x[2], 0, 8)); m.slow = Math.max(m.slow, num(x[3], 0, 8)); if (!m.boss && x[4]) m.knock = Math.max(m.knock, num(x[4], 0, 25)); if (x[1] > 0) A.hit(m, num(x[1], 0, 9999), "#ffffff", true); } else if (x[0] === o.id) attacked(q, x);
      const w = g.monsters.find((m) => m.pid === q.id); if (w) { w.hp = q.hp; w.sh = q.sh; w.hands = q.hands; w.frozen = num(d.fz, 0, 3); w.slow = num(d.sl, 0, 5); if (q.down && !w.dying) { A.kill(w); } }
    } else if (d.k === "c") { const id = String(d.s), x = num(d.x, 0, 1), y = num(d.y, 0, 1); if (o.mode === "coop") A.ghostCast(id, x, y, d.dir < 0 ? -1 : 1, q, Math.round(num(d.e, 1, 11))); else { const w = g.monsters.find((m) => m.pid === q.id); if (w) { w.rune = id; w.runeT = 1.3; } } }
    if (!fromHost) return; // everything below is the host's word
    if (d.k === "over") over(d.win === null ? null : num(d.win, 0, 1e9)); if (o.mode !== "coop") return;
    if (d.k === "cfg" && ["easy", "normal", "hard"].includes(d.level)) g.netLevel = d.level;
    if (d.k === "wave") { A.forcePick(); o.picking = o.ready = false; g.wave = num(d.w, 1, 999) - 1; A.nextWave(); revive(); }
    if (d.k === "end") endWave();
    if (d.k === "shot" && Array.isArray(d.p)) A.shoot(A.vec(num(d.p[0], -30, 30), num(d.p[1], 0, 20), num(d.p[2], -60, 5)), num(d.d, 0, 60), num(d.v, 1, 40), num(d.c, 0, 0xffffff), null, d.o && typeof d.o === "object" ? { b: String(d.o.b), z: num(d.o.z, 0.3, 4), x: num(d.o.x, -12, 12) || 0, y: num(d.o.y, 0, 8), s: !!d.o.s, w: !!d.o.w, low: !!d.o.low, q: !!d.o.q } : null);
    if (d.k === "boss") { const m = g.monsters.find((k) => k.nid === d.id); if (m?.boss) A.bossHeard(m, String(d.a)); }
    if (d.k === "mel" && !g.down) { const m = g.monsters.find((k) => k.nid === d.id); if (A.incoming(num(d.d, 0, 60), num(d.x, -10, 10)) === "reflect" && m) A.hit(m, 30, "#9ff0ff"); }
    if (d.k === "w" && Array.isArray(d.m)) snapshot(d);
  }
  function snapshot(d) {
    const seen = new Set(); g.score = num(d.sc, 0, 1e9); o.left = num(d.q, 0, 60);
    for (const a of d.m.slice(0, 40)) { const [id, type, x, y, z, hp, max, fz, sl, ch, sw] = a; seen.add(id); let m = g.monsters.find((k) => k.nid === id); if (!m) { if (!["blob", "bat", "mage", "golem", "king", "dragon"].includes(type)) continue; m = new Monster(type, 1, num(x, -12, 12), num(z, -60, 9)); m.nid = id; A.addMonster(m); }
      m.to = [num(x, -12, 12), num(y, 0, 12), num(z, -60, 9)]; if (m.hp > hp) m.hurt = Math.max(m.hurt, 0.4); m.hp = num(hp, 0, 1e6); m.maxHp = num(max, 1, 1e6); m.charge = num(ch, 0, 1); m.swing = Math.max(m.swing, num(sw, 0, 1)); if (!(m.hold > performance.now())) { m.frozen = num(fz, 0, 8); m.slow = num(sl, 0, 8); } }
    for (const m of g.monsters) if (m.nid && !seen.has(m.nid) && !(m.dying > 0)) A.kill(m);
  }
  function attacked(q, x) { // duel: someone hit me. It flies at me as a shot, so I can still block it.
    if (g.down || g.ended) return; const now = performance.now(); o.taken = o.taken.filter((t) => now - t[0] < 1000); const room = DUEL_MAX_PER_SEC - o.taken.reduce((s, t) => s + t[1], 0), dmg = Math.min(room, num(x[1], 0, 999) * DUEL_POWER), w = g.monsters.find((m) => m.pid === q.id); if (!w) return;
    if (!g.shielding) { if (x[2] > 0) g.stuck = Math.max(g.stuck, 1.3); if (x[3] > 0) g.webbed = Math.max(g.webbed, 3.5); if (x[2] > 0) A.iced(); }
    if (dmg < 0.5) return; o.taken.push([now, dmg]); const p = w.center(A.vec(0, 0, 0)); p.z += 1.5; p.x += Math.random() * 2 - 1; A.shoot(p, dmg, 25, dmg > 40 ? 0xff4326 : dmg > 15 ? 0xd98bff : 0xff8a30, w);
  }

  // ---------- every frame ----------
  o.tick = (dt) => {
    if (!o.on) return; g.stuck = Math.max(0, g.stuck - dt); g.webbed = Math.max(0, g.webbed - dt);
    if (o.mode === "duel") g.star = Math.min(100, g.star + dt * 2.6);
    if (o.remote()) for (const m of g.monsters) { if (m.dying > 0) { m.dying -= dt; if (m.dying <= 0) m.dead = true; continue; } m.frozen = Math.max(0, m.frozen - dt); m.slow = Math.max(0, m.slow - dt); m.swing = Math.max(0, m.swing - dt * 2.6); if (m.runeT > 0) m.runeT -= dt; if (m.pid) { const h = m.hands || [], lean = h.length ? h.reduce((s, k) => s + k.x, 0) / h.length - 0.5 : 0; m.pos.x += (m.lane - lean * 6 - m.pos.x) * Math.min(1, dt * 5); } else if (m.to) { const k = 1 - Math.exp(-dt * 13); m.pos.x += (m.to[0] - m.pos.x) * k; m.pos.y += (m.to[1] - m.pos.y) * k; m.pos.z += (m.to[2] - m.pos.z) * k; } }
    if (o.mode === "coop") { for (const q of o.mates.values()) for (const [i, h] of q.hands.entries()) if (h.gesture === "open" && !q.down && g.time - q.fire > 0.42 / q.hands.length) { q.fire = g.time; A.ghostFire(h.x, h.y); }
      if (host() && o.picking) { o.pickT += dt; if (((o.ready && [...o.mates.values()].every((q) => q.ready)) || o.pickT > 30)) { A.forcePick(); A.nextWave(); } }
      if (!host() && performance.now() - o.heard > 4000) { o.heard = performance.now(); A.banner("Waiting for the leader…"); } }
    judge(); if (!o.on) return; if ((o.acc += dt) < STEP) return; o.acc %= STEP;
    const x = []; if (o.remote()) for (const m of g.monsters) { const fz = m.newFz || 0, sl = m.newSl || 0, kn = m.newKn || 0; if (!m.out && !fz && !sl && !kn) continue; x.push([m.pid ?? m.nid, r2(m.out || 0), r2(fz), r2(sl), r2(kn)]); if (fz || sl) m.hold = performance.now() + 350; m.out = m.newFz = m.newSl = m.newKn = 0; }
    say({ k: "s", hp: Math.ceil(g.hp), max: Math.round(g.stats.maxHp), down: g.down ? 1 : 0, r: o.ready ? 1 : 0, sh: g.shielding ? 1 : 0, fz: r2(g.stuck), sl: r2(g.webbed), h: A.hands().map((h) => [Math.max(0, SHAPE.indexOf(h.gesture)), r2(h.x), r2(h.y)]), x });
    if (o.mode === "coop" && host()) say({ k: "w", sc: g.score, q: g.queue.length, m: g.monsters.filter((m) => !(m.dying > 0) && !m.dead).map((m) => [(m.nid ??= ++o.nid), m.type, r2(m.pos.x), r2(m.pos.y), r2(m.pos.z), Math.ceil(m.hp), Math.ceil(m.maxHp), r2(Math.max(0, m.frozen)), r2(Math.max(0, m.slow)), r2(m.charge), r2(m.swing)]) });
  };
  o.shot = (p, dmg, speed, color, how) => { if (o.coop() && host()) say({ k: "shot", p: [r2(p.x), r2(p.y), r2(p.z)], d: dmg, v: speed, c: color, ...(how ? { o: { ...how, x: r2(how.x || 0), y: r2(how.y || 0) } } : {}) }); };
  o.boss = (m, a) => { if (o.coop() && host()) say({ k: "boss", id: (m.nid ??= ++o.nid), a }); };
  o.melee = (m, dmg = m.d.dmg) => { if (o.coop() && host()) say({ k: "mel", id: (m.nid ??= ++o.nid), d: dmg, x: r2(m.pos.x) }); };
  o.cast = (s, h, dir = 1) => { if (o.on) say({ k: "c", s, x: r2(h.x), y: r2(h.y), dir, e: A.stage(s) }); };
  return o;
}
