/* Trollfight: the rules, with nothing drawn (site/test/trollfight.test.ts runs this file).
 * Side 0 starts at +z, side 1 at -z. Looking along yaw 0 is -z. Everything in the arena has a twin turned half way round, so it is fair. */
(function (root) {
  "use strict";
  var HX = 14, HZ = 20, R = 0.4, TALL = 1.85, EYE = 1.62;
  var SPEED = 7, JUMP = 8.6, GRAVITY = 22, MAG = 8, COOLDOWN = 0.26, RELOAD = 1.15, WIN = 7;

  var half = [ // x, z, width, depth, height, kind
    [-9, 1.5, 1, 7, 3, "wall"], [5, 6.5, 2.2, 2.2, 1.15, "crate"], [-4.2, 7.5, 2.2, 2.2, 2.3, "crate"],
    [0, 12.5, 7, 1, 2.6, "wall"], [10.5, 12, 2.2, 2.2, 1.15, "crate"], [-10.6, 13.5, 2.6, 1.1, 1.15, "crate"],
  ];
  var BOXES = [{ x: 0, z: 0, w: 8, d: 1.2, h: 3, kind: "wall" }];
  half.forEach(function (b) {
    BOXES.push({ x: b[0], z: b[1], w: b[2], d: b[3], h: b[4], kind: b[5] });
    BOXES.push({ x: -b[0], z: -b[1], w: b[2], d: b[3], h: b[4], kind: b[5] });
  });

  function spawn(side) { return { x: 0, y: 0, z: side ? -17 : 17, vx: 0, vy: 0, vz: 0, yaw: side ? Math.PI : 0, pitch: 0, ground: true }; }
  function over(p, b) { return Math.abs(p.x - b.x) < b.w / 2 + R && Math.abs(p.z - b.z) < b.d / 2 + R; }

  // One step of walking. input: f (forward -1..1), s (sideways -1..1), jump
  function step(p, input, dt) {
    var f = input.f || 0, s = input.s || 0, len = Math.hypot(f, s);
    if (len > 1) { f /= len; s /= len; }
    var sin = Math.sin(p.yaw), cos = Math.cos(p.yaw), k = Math.min(1, dt * (p.ground ? 14 : 5));
    p.vx += ((-sin * f + cos * s) * SPEED - p.vx) * k;
    p.vz += ((-cos * f - sin * s) * SPEED - p.vz) * k;
    var i, b;
    p.x += p.vx * dt;
    for (i = 0; i < BOXES.length; i++) { b = BOXES[i]; if (p.y < b.h - 0.05 && over(p, b)) { p.x = b.x + (p.x > b.x ? 1 : -1) * (b.w / 2 + R); p.vx = 0; } }
    p.z += p.vz * dt;
    for (i = 0; i < BOXES.length; i++) { b = BOXES[i]; if (p.y < b.h - 0.05 && over(p, b)) { p.z = b.z + (p.z > b.z ? 1 : -1) * (b.d / 2 + R); p.vz = 0; } }
    p.x = Math.max(-HX + R, Math.min(HX - R, p.x)); p.z = Math.max(-HZ + R, Math.min(HZ - R, p.z));
    if (input.jump && p.ground) { p.vy = JUMP; p.ground = false; }
    var floor = 0;
    for (i = 0; i < BOXES.length; i++) { b = BOXES[i]; if (p.y >= b.h - 0.05 && over(p, b)) floor = Math.max(floor, b.h); }
    p.vy -= GRAVITY * dt; p.y += p.vy * dt;
    if (p.y <= floor) { p.y = floor; p.vy = 0; p.ground = true; } else p.ground = false;
    return p;
  }

  // How far along a ray (o, unit d) it enters a box, or Infinity
  function slab(o, d, x0, x1, y0, y1, z0, z1) {
    var lo = 0, hi = Infinity, a = [[o.x, d.x, x0, x1], [o.y, d.y, y0, y1], [o.z, d.z, z0, z1]];
    for (var i = 0; i < 3; i++) {
      var p = a[i][0], v = a[i][1];
      if (Math.abs(v) < 1e-9) { if (p < a[i][2] || p > a[i][3]) return Infinity; continue; }
      var t0 = (a[i][2] - p) / v, t1 = (a[i][3] - p) / v;
      lo = Math.max(lo, Math.min(t0, t1)); hi = Math.min(hi, Math.max(t0, t1));
      if (lo > hi) return Infinity;
    }
    return lo;
  }
  function aim(yaw, pitch) { var c = Math.cos(pitch); return { x: -Math.sin(yaw) * c, y: Math.sin(pitch), z: -Math.cos(yaw) * c }; }
  function eye(p) { return { x: p.x, y: p.y + EYE, z: p.z }; }
  function wallAt(o, d) { // distance to the first solid thing: cover, floor or the edge of the arena
    var t = Infinity;
    BOXES.forEach(function (b) { t = Math.min(t, slab(o, d, b.x - b.w / 2, b.x + b.w / 2, 0, b.h, b.z - b.d / 2, b.z + b.d / 2)); });
    if (d.y < 0) t = Math.min(t, -o.y / d.y);
    if (d.x) t = Math.min(t, ((d.x > 0 ? HX : -HX) - o.x) / d.x);
    if (d.z) t = Math.min(t, ((d.z > 0 ? HZ : -HZ) - o.z) / d.z);
    return t;
  }
  function bodyAt(o, d, p) { return slab(o, d, p.x - 0.42, p.x + 0.42, p.y, p.y + TALL, p.z - 0.42, p.z + 0.42); }
  function shoot(o, d, target) { var w = wallAt(o, d), b = bodyAt(o, d, target); return { hit: b < w, dist: Math.min(w, b, 80) }; }
  function toward(from, to) { // the yaw and pitch that look from one point to another
    var x = to.x - from.x, y = to.y - from.y, z = to.z - from.z;
    return { yaw: Math.atan2(-x, -z), pitch: Math.atan2(y, Math.hypot(x, z)) };
  }
  function turn(a, b) { var d = (b - a) % (Math.PI * 2); if (d > Math.PI) d -= Math.PI * 2; if (d < -Math.PI) d += Math.PI * 2; return d; }
  // Browsers send a fake mouse jump when a game takes the pointer (from where it was to the middle), which left you staring at the sky.
  // A real hand waits a moment, and never moves this far in one event.
  function realMove(dx, dy, msSinceTaken) { return msSinceTaken > 200 && Math.abs(dx) < 240 && Math.abs(dy) < 200; }
  function chest(p) { return { x: p.x, y: p.y + 1.15, z: p.z }; }
  function sees(a, b) {
    var o = eye(a);
    return [chest(b), eye(b)].some(function (c) { var l = toward(o, c); return shoot(o, aim(l.yaw, l.pitch), b).hit; });
  }

  // ---- finding a way round the cover: a grid of 1 m squares
  var GW = HX * 2 - 1, GD = HZ * 2 - 1, blocked = [];
  for (var gz = 0; gz < GD; gz++) for (var gx = 0; gx < GW; gx++) {
    var c = { x: gx - HX + 1, z: gz - HZ + 1 };
    blocked.push(BOXES.some(function (b) { return Math.abs(c.x - b.x) < b.w / 2 + R + 0.12 && Math.abs(c.z - b.z) < b.d / 2 + R + 0.12; }));
  }
  function cell(p) {
    var x = Math.max(0, Math.min(GW - 1, Math.round(p.x + HX - 1))), z = Math.max(0, Math.min(GD - 1, Math.round(p.z + HZ - 1))), best = -1, bd = Infinity;
    for (var dz = -2; dz <= 2; dz++) for (var dx = -2; dx <= 2; dx++) {
      var i = (z + dz) * GW + x + dx, d = Math.hypot(x + dx - HX + 1 - p.x, z + dz - HZ + 1 - p.z);
      if (x + dx >= 0 && x + dx < GW && z + dz >= 0 && z + dz < GD && !blocked[i] && d < bd) { bd = d; best = i; }
    }
    return best;
  }
  function path(from, to) { // the squares to walk through, nearest first
    var a = cell(from), b = cell(to), came = {}, q = [b], i = 0;
    came[b] = b;
    while (i < q.length && came[a] === undefined) {
      var n = q[i++], x = n % GW, z = (n - x) / GW;
      [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(function (s) {
        var nx = x + s[0], nz = z + s[1], m = nz * GW + nx;
        if (nx >= 0 && nx < GW && nz >= 0 && nz < GD && !blocked[m] && came[m] === undefined) { came[m] = n; q.push(m); }
      });
    }
    if (came[a] === undefined) return [];
    var out = [], at = a;
    for (;;) { out.push({ x: at % GW - HX + 1, z: Math.floor(at / GW) - HZ + 1 }); if (at === b) return out; at = came[at]; }
  }

  // ---- the bot. It sees only what it could see, takes time to react, and misses.
  var LEVELS = {
    easy: { react: 0.95, wobble: 0.1, every: 1.25, speed: 0.6, track: 4 },
    normal: { react: 0.6, wobble: 0.055, every: 0.8, speed: 0.85, track: 6.5 },
    hard: { react: 0.34, wobble: 0.032, every: 0.5, speed: 1, track: 10 },
  };
  function newBot(level) { return { L: LEVELS[level] || LEVELS.normal, seen: 0, wait: 0.5, way: [], think: 0, side: 1, sideFor: 0, ammo: MAG, stuck: 0 }; }
  function wobble(rnd) { return (rnd() + rnd() + rnd() - 1.5) * 1.15; } // about -1.7..1.7, mostly near 0
  // Moves bot body `me`; returns a shot {yaw, pitch} when it fires, or null
  function botStep(b, me, foe, dt, rnd) {
    rnd = rnd || Math.random;
    var L = b.L, can = sees(me, foe), look, inp = { f: 0, s: 0, jump: false };
    b.wait -= dt; b.think -= dt; b.sideFor -= dt;
    b.seen = can ? b.seen + dt : 0;
    if (can) {
      look = toward(eye(me), chest(foe));
      if (b.sideFor <= 0) { b.side = rnd() < 0.5 ? -1 : 1; b.sideFor = 0.5 + rnd() * 0.9; }
      var far = Math.hypot(foe.x - me.x, foe.z - me.z);
      inp.s = b.side * L.speed; inp.f = (far > 11 ? 0.6 : far < 5 ? -0.7 : 0) * L.speed;
      if (L.speed === 1 && rnd() < dt * 0.35) inp.jump = true;
      b.think = 0;
    } else {
      if (b.think <= 0) { b.way = path(me, foe); b.think = 0.7; }
      while (b.way.length > 1 && Math.hypot(b.way[0].x - me.x, b.way[0].z - me.z) < 0.55) b.way.shift();
      var next = b.way[0] || foe;
      look = { yaw: toward(me, { x: next.x, y: me.y, z: next.z }).yaw, pitch: 0 };
      inp.f = Math.abs(turn(me.yaw, look.yaw)) < 0.9 ? L.speed : 0.15;
    }
    me.yaw += turn(me.yaw, look.yaw) * Math.min(1, dt * L.track);
    me.pitch += (look.pitch - me.pitch) * Math.min(1, dt * L.track);
    var x = me.x, z = me.z;
    step(me, inp, dt);
    b.stuck = Math.hypot(me.x - x, me.z - z) < SPEED * dt * 0.1 ? b.stuck + dt : 0;
    if (b.stuck > 0.4) { b.side = -b.side; b.sideFor = 0.6; b.think = 0; b.stuck = 0; }
    if (!can || b.seen < L.react || b.wait > 0) return null;
    b.wait = L.every * (0.8 + rnd() * 0.5);
    if (--b.ammo <= 0) { b.ammo = MAG; b.wait += RELOAD; }
    var w = L.wobble * (Math.hypot(foe.vx || 0, foe.vz || 0) > 2 ? 1.35 : 0.9);
    return { yaw: look.yaw + wobble(rnd) * w, pitch: look.pitch + wobble(rnd) * w * 0.7 };
  }

  // ---- the match. Only the host (or the bot game) owns one; a hit counts once, for the round it was shot in.
  function newMatch() { return { score: [0, 0], round: 1, open: true, winner: -1 }; }
  function point(m, side, round) {
    if (!m.open || m.winner >= 0 || round !== m.round || (side !== 0 && side !== 1)) return false;
    m.score[side]++; m.open = false;
    if (m.score[side] >= WIN) m.winner = side;
    return true;
  }
  function nextRound(m) { if (m.winner >= 0) return false; m.round++; m.open = true; return true; }

  // Every meme once before any comes back, and never the same one twice in a row
  function bag(n, rnd) {
    var left = [], last = -1; rnd = rnd || Math.random;
    return function () {
      if (!left.length) for (var i = 0; i < n; i++) left.push(i);
      var k = Math.floor(rnd() * left.length);
      if (left[k] === last && left.length > 1) k = (k + 1) % left.length;
      last = left.splice(k, 1)[0]; return last;
    };
  }

  // ---- playing a friend: what may come in from the other browser. Anything odd is dropped.
  var LETTERS = "BCDFGHJKLMNPQRSTVWXZ"; // no vowels, so a code is never a word
  function newCode(rnd) { rnd = rnd || Math.random; var s = ""; while (s.length < 4) s += LETTERS[Math.floor(rnd() * LETTERS.length)]; return s; }
  function cleanCode(s) { return String(s || "").toUpperCase().replace(/[^A-Z]/g, "").slice(0, 4); }
  function num(v, lo, hi) { return typeof v === "number" && isFinite(v) && v >= lo && v <= hi; }
  function int(v, lo, hi) { return num(v, lo, hi) && Math.floor(v) === v; }
  function readMsg(m, memes) {
    if (!m || typeof m !== "object") return null;
    switch (m.t) {
      case "hi": case "full": case "again": case "go": return { t: m.t };
      case "s": return num(m.x, -HX, HX) && num(m.y, -1, 20) && num(m.z, -HZ, HZ) && num(m.a, -1e4, 1e4) && num(m.p, -2, 2) && int(m.r, 0, 99)
        ? { t: "s", x: m.x, y: m.y, z: m.z, a: m.a, p: m.p, r: m.r } : null;
      case "shot": return num(m.a, -1e4, 1e4) && num(m.p, -2, 2) && num(m.d, 0, 80) ? { t: "shot", a: m.a, p: m.p, d: m.d } : null;
      case "hit": return int(m.r, 0, 99) ? { t: "hit", r: m.r } : null;
      case "pt": return int(m.w, 0, 1) && int(m.m, 0, memes - 1) && int(m.a, 0, WIN) && int(m.b, 0, WIN) && int(m.r, 0, 99) ? { t: "pt", w: m.w, m: m.m, a: m.a, b: m.b, r: m.r } : null;
    }
    return null;
  }

  var api = { HX: HX, HZ: HZ, R: R, TALL: TALL, EYE: EYE, MAG: MAG, COOLDOWN: COOLDOWN, RELOAD: RELOAD, WIN: WIN, BOXES: BOXES, LEVELS: LEVELS, spawn: spawn, step: step, aim: aim, eye: eye, chest: chest,
    wallAt: wallAt, bodyAt: bodyAt, shoot: shoot, toward: toward, turn: turn, realMove: realMove, sees: sees, path: path, newBot: newBot, botStep: botStep, newMatch: newMatch, point: point, nextRound: nextRound, bag: bag,
    newCode: newCode, cleanCode: cleanCode, readMsg: readMsg };
  root.TF = api;
})(typeof window !== "undefined" ? window : globalThis);
