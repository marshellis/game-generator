/* Trollfight: drawing, controls, the match and playing a friend. Rules: logic.js. Trolls: memes.js. */
(function () {
  "use strict";
  var T = THREE, L = TF, M = TFMemes, S = TFSound, $ = function (id) { return document.getElementById(id); };
  var TROLL = 2.7, READY = 0.9;

  // ---------------------------------------------------------------- the arena
  var ren = new T.WebGLRenderer({ canvas: $("gl"), antialias: true });
  ren.setPixelRatio(Math.min(2, window.devicePixelRatio || 1)); ren.outputEncoding = T.sRGBEncoding; ren.shadowMap.enabled = true; ren.shadowMap.type = T.PCFSoftShadowMap;
  var scene = new T.Scene(), cam = new T.PerspectiveCamera(75, 1, 0.05, 160); cam.rotation.order = "YXZ"; scene.add(cam);
  scene.background = M.picture(4, 256, function (g) { var k = g.createLinearGradient(0, 0, 0, 256); k.addColorStop(0, "#3a8dff"); k.addColorStop(0.6, "#a5e0ff"); k.addColorStop(1, "#fff1c9"); g.fillStyle = k; g.fillRect(0, 0, 4, 256); });
  scene.add(new T.HemisphereLight("#eaf6ff", "#b88a5a", 0.75));
  var sun = new T.DirectionalLight("#fff3d6", 0.95); sun.position.set(12, 26, 9); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); Object.assign(sun.shadow.camera, { left: -25, right: 25, top: 25, bottom: -25, near: 1, far: 60 }); sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.03; scene.add(sun);
  var floorTex = M.picture(256, 256, function (g) { g.fillStyle = "#e3c88f"; g.fillRect(0, 0, 256, 256); g.fillStyle = "#d6b877"; g.fillRect(0, 0, 128, 128); g.fillRect(128, 128, 128, 128); });
  floorTex.wrapS = floorTex.wrapT = T.RepeatWrapping; floorTex.repeat.set(L.HX / 2, L.HZ / 2);
  var floor = new T.Mesh(new T.PlaneGeometry(L.HX * 2, L.HZ * 2), new T.MeshStandardMaterial({ map: floorTex, roughness: 0.95 })); floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; scene.add(floor);
  var ground = new T.Mesh(new T.CircleGeometry(120, 32), M.mat("#7ccf62", { roughness: 1 })); ground.rotation.x = -Math.PI / 2; ground.position.y = -0.06; scene.add(ground);
  var crateTex = M.picture(128, 128, function (g) { g.fillStyle = "#c98b4a"; g.fillRect(0, 0, 128, 128); g.strokeStyle = "#8a5526"; g.lineWidth = 3; [32, 64, 96].forEach(function (y) { g.beginPath(); g.moveTo(0, y); g.lineTo(128, y); g.stroke(); }); g.strokeStyle = "#a86c33"; g.lineWidth = 16; g.strokeRect(8, 8, 112, 112); g.strokeStyle = "#8a5526"; g.lineWidth = 3; g.strokeRect(17, 17, 94, 94); });
  var covers = L.BOXES.map(function (b) {
    var m = b.kind === "crate" ? new T.MeshStandardMaterial({ map: crateTex, roughness: 0.85 }) : M.mat(b.z > 0.1 || (b.z === 0) ? (b.z === 0 ? "#8a63e8" : "#4f9dff") : "#ff9a52");
    var o = new T.Mesh(new T.BoxGeometry(b.w, b.h, b.d), m); o.position.set(b.x, b.h / 2, b.z); o.castShadow = o.receiveShadow = true; scene.add(o);
    if (b.kind === "wall") { var cap = new T.Mesh(new T.BoxGeometry(b.w + 0.16, 0.18, b.d + 0.16), M.mat("#ffffff")); cap.position.y = b.h / 2; cap.castShadow = true; o.add(cap); }
    return o;
  });
  [[0, L.HZ + 0.25, L.HX * 2 + 1, 0.5], [0, -L.HZ - 0.25, L.HX * 2 + 1, 0.5], [L.HX + 0.25, 0, 0.5, L.HZ * 2], [-L.HX - 0.25, 0, 0.5, L.HZ * 2]].forEach(function (w, i) {
    var o = new T.Mesh(new T.BoxGeometry(w[2], 3.4, w[3]), M.mat(i === 0 ? "#4f9dff" : i === 1 ? "#ff9a52" : "#fff4dc")); o.position.set(w[0], 1.7, w[1]); o.receiveShadow = true; scene.add(o);
  });
  // troll posters on the end walls and the middle wall
  var faceTex = M.trollFace();
  [[-7, 1.8, L.HZ - 0.02, Math.PI, 2.6], [7, 1.8, L.HZ - 0.02, Math.PI, 2.6], [-7, 1.8, -L.HZ + 0.02, 0, 2.6], [7, 1.8, -L.HZ + 0.02, 0, 2.6]].forEach(function (p) { poster(p, scene); });
  poster([0, 0, 0.62, 0, 2.3], covers[0]); poster([0, 0, -0.62, Math.PI, 2.3], covers[0]);
  function poster(p, parent) { var o = new T.Mesh(new T.PlaneGeometry(p[4], p[4]), new T.MeshStandardMaterial({ map: faceTex, transparent: true, roughness: 0.9 })); o.position.set(p[0], p[1], p[2]); o.rotation.y = p[3]; parent.add(o); }

  var guys = [new M.Guy("#2e8bff", "#173f8c"), new M.Guy("#ff7a2e", "#8f3410")]; guys.forEach(function (g) { scene.add(g.group); });   // by side
  // the pistol in your hand
  var hand = new T.Group(); cam.add(hand); (function () {
    var steel = M.mat("#d5dae4", { metalness: 0.35, roughness: 0.35 }), dark = M.mat("#30343f"), b = M.box;
    M.mesh(b(0.055, 0.06, 0.34), steel, 0, 0.03, -0.12, hand); M.mesh(b(0.05, 0.035, 0.3), dark, 0, -0.015, -0.11, hand); var grip = M.mesh(b(0.05, 0.17, 0.075), dark, 0, -0.1, 0.02, hand); grip.rotation.x = 0.22;
    M.mesh(b(0.012, 0.02, 0.012), dark, 0, 0.068, -0.27, hand); M.mesh(b(0.035, 0.016, 0.012), dark, 0, 0.066, 0.03, hand); var f = M.mesh(b(0.09, 0.1, 0.1), "#ffd0a1", 0.005, -0.1, 0.04, hand); f.rotation.x = 0.22; var a = M.mesh(b(0.1, 0.1, 0.34), "#2e8bff", 0.02, -0.17, 0.24, hand); a.rotation.x = 0.35;
    hand.traverse(function (o) { o.castShadow = false; }); hand.sleeve = a;
  })();
  var flashTex = M.picture(64, 64, function (g) { var k = g.createRadialGradient(32, 32, 2, 32, 32, 30); k.addColorStop(0, "#fff"); k.addColorStop(0.4, "#ffe14d"); k.addColorStop(1, "rgba(255,140,0,0)"); g.fillStyle = k; g.fillRect(0, 0, 64, 64); });
  var muzzle = M.sprite(flashTex, 0.35); muzzle.position.set(0, 0.03, -0.36); muzzle.visible = false; hand.add(muzzle);
  function fit() { var w = window.innerWidth, h = window.innerHeight; ren.setSize(w, h, false); cam.aspect = w / h; cam.fov = w >= h ? 72 : 88; cam.updateProjectionMatrix(); }
  window.addEventListener("resize", fit); fit();

  // ---------------------------------------------------------------- little effects
  var bits = [], tracers = [], bitGeo = new T.BoxGeometry(0.12, 0.12, 0.12), shake = 0;
  function bit(x, y, z, color, speed, life) { if (bits.length > 220) return; var o = new T.Mesh(bitGeo, new T.MeshBasicMaterial({ color: M.paint(color) })), a = Math.random() * 6.28, u = Math.random(); o.position.set(x, y, z); scene.add(o); bits.push({ o: o, vx: Math.cos(a) * speed * u, vy: speed * (0.4 + Math.random()), vz: Math.sin(a) * speed * u, t: life * (0.6 + Math.random() * 0.6) }); }
  function burst(p, y, color, n, speed) { for (var i = 0; i < n; i++) bit(p.x, y, p.z, Array.isArray(color) ? color[i % color.length] : color, speed, 0.9); }
  function tracer(from, dir, dist, color) {
    var len = Math.max(0.1, dist), g = new T.CylinderGeometry(0.018, 0.018, len, 5); g.rotateX(Math.PI / 2); var o = new T.Mesh(g, new T.MeshBasicMaterial({ color: M.paint(color), transparent: true }));
    o.position.set(from.x + dir.x * len / 2, from.y + dir.y * len / 2, from.z + dir.z * len / 2); o.lookAt(from.x + dir.x * len, from.y + dir.y * len, from.z + dir.z * len); scene.add(o); tracers.push({ o: o, t: 0.09 });
  }
  function effects(dt) {
    bits = bits.filter(function (b) { b.t -= dt; b.vy -= 12 * dt; b.o.position.x += b.vx * dt; b.o.position.y = Math.max(0.06, b.o.position.y + b.vy * dt); b.o.position.z += b.vz * dt; b.o.rotation.x += dt * 9; b.o.rotation.y += dt * 7; if (b.t < 0.25) b.o.scale.setScalar(Math.max(0.01, b.t * 4)); if (b.t > 0) return true; scene.remove(b.o); b.o.material.dispose(); return false; });
    tracers = tracers.filter(function (b) { b.t -= dt; b.o.material.opacity = Math.max(0, b.t / 0.09); if (b.t > 0) return true; scene.remove(b.o); b.o.geometry.dispose(); b.o.material.dispose(); return false; });
    shake = Math.max(0, shake - dt * 1.4);
  }
  function flash(k) { var f = $("flash"); f.style.transition = "none"; f.style.opacity = k; void f.offsetWidth; f.style.transition = "opacity .35s"; f.style.opacity = 0; }

  // ---------------------------------------------------------------- the match
  var G = { phase: "menu", mode: "bot", side: 0, t: 0, paused: false, level: "normal", match: null, score: [0, 0], round: 1 };
  var me = L.spawn(0), foe = L.spawn(1), foeTo = null, bot = null, gun = { ammo: L.MAG, wait: 0, load: 0, kick: 0 }, nextMeme = L.bag(M.MEMES.length), clock = 0, stepT = 0, sendT = 0, foeMove = 0, troll = null;
  var keys = {}, stick = { f: 0, s: 0 }, jump = false, touch = false, locked = false, taken = 0;

  function show(id) { ["menu", "wait", "pause", "over"].forEach(function (p) { $(p).hidden = p !== id; }); $("hud").hidden = G.phase === "menu" || G.phase === "wait" || G.phase === "over"; $("touch").hidden = !touch || $("hud").hidden || !!id; }
  function hud() { $("sMe").textContent = G.score[G.side]; $("sFoe").textContent = G.score[1 - G.side]; $("foeName").textContent = G.mode === "bot" ? "BOT" : "FRIEND"; $("sMe").style.background = G.side ? "#ff7a2e" : "#2e8bff"; $("sFoe").style.background = G.side ? "#2e8bff" : "#ff7a2e"; }
  for (var i = 0; i < L.MAG; i++) $("ammo").appendChild(document.createElement("i"));
  function ammo() { [].forEach.call($("ammo").children, function (e, i) { e.className = i < gun.ammo ? "" : "out"; }); }

  function startMatch(mode, side) {
    G.mode = mode; G.side = side; G.score = [0, 0]; G.round = 1; G.paused = false; G.match = side === 0 ? L.newMatch() : null; net.again = net.theirs = false;
    hand.sleeve.material.color.copy(M.paint(side ? "#ff7a2e" : "#2e8bff")); S.wake(); respawn(); show(null); lock();
  }
  function respawn() {
    endTroll(); me = L.spawn(G.side); foe = L.spawn(1 - G.side); foeTo = null; bot = G.mode === "bot" ? L.newBot(G.level) : null;
    gun.ammo = L.MAG; gun.wait = gun.load = gun.kick = 0; jump = false; G.phase = "ready"; G.t = 0; guys.forEach(function (g) { g.reset(); }); hud(); ammo(); $("big").textContent = "READY"; S.beep(false);
  }
  // side w hit the other one. Only side 0's game (or the bot game) decides this; the friend is told.
  function award(w, round) {
    if (!G.match || !L.point(G.match, w, round)) return;
    var m = nextMeme(); if (forced !== null) m = forced;
    if (G.mode === "net") net.send({ t: "pt", w: w, m: m, a: G.match.score[0], b: G.match.score[1], r: round });
    startTroll(w, m, G.match.score);
  }
  function startTroll(w, m, score) { G.score = score.slice(); G.phase = "troll"; G.t = 0; $("big").textContent = ""; $("cross").className = ""; hud(); $("cross").hidden = $("ammo").hidden = true; $("touch").hidden = true; troll = makeTroll(1 - w, M.MEMES[m]); }
  function afterTroll() {
    if (Math.max(G.score[0], G.score[1]) >= L.WIN) return finish();
    if (G.match) L.nextRound(G.match); G.round++; respawn(); show(null);
  }
  function finish() {
    var won = G.score[G.side] > G.score[1 - G.side]; endTroll(); G.phase = "over"; unlock(); show("over"); $("overHead").textContent = won ? "YOU WIN!" : "YOU GOT TROLLED"; $("overText").textContent = "You " + G.score[G.side] + ", " + (G.mode === "bot" ? "bot " : "friend ") + G.score[1 - G.side]; $("overNote").textContent = ""; $("again").disabled = false;
    if (won) S.win(); else S.sad(); window.MGRounds && MGRounds.end();
  }

  // ---------------------------------------------------------------- a troll: the camera flies to whoever got hit
  function makeTroll(side, meme) {
    var guy = guys[side], p = side === G.side ? me : foe, x = Math.max(-L.HX + 3, Math.min(L.HX - 3, p.x)), z = Math.max(-L.HZ + 3, Math.min(L.HZ - 3, p.z)), dx = -x, dz = -z, n = Math.hypot(dx, dz);
    if (n < 1) { dx = 0; dz = 1; n = 1; } dx /= n; dz /= n; // look from the middle of the arena, where there is room
    var yaw = Math.atan2(-dx, -dz), root = new T.Group(), done = {}, own = [];
    guys[1 - side].group.visible = false; guy.reset(); guy.mood("hit"); guy.group.position.set(x, 0, z); guy.group.rotation.y = yaw; root.position.set(x, 0, z); root.rotation.y = yaw; scene.add(root); hand.visible = false;
    covers.forEach(function (o, i) { // cover in the way of the show steps aside
      var b = L.BOXES[i]; for (var k = -3; k <= meme.d; k += 0.5) if (Math.abs(x + dx * k - b.x) < b.w / 2 + 2 && Math.abs(z + dz * k - b.z) < b.d / 2 + 2) o.visible = false;
    });
    var scr = $("scr"); scr.className = ""; scr.innerHTML = ""; $("tt").textContent = meme.title; $("ts").textContent = meme.sub; $("troll").hidden = false; ["tt", "ts"].forEach(function (id) { var e = $(id); e.style.animation = "none"; void e.offsetWidth; e.style.animation = ""; });
    var c = { guy: guy, root: root, scr: scr, own: own, look: meme.y, add: function (o) { root.add(o); return o; }, once: function (k) { return done[k] ? false : (done[k] = true); }, shake: function (k) { shake = k; }, flash: function () { flash(0.8); },
      screen: function (k) { scr.className = k; }, puff: function (color, n) { burst({ x: x, z: z }, 0.6, color, n, 5); }, confetti: function (n, y) { burst({ x: x, z: z }, y, ["#ff3b6b", "#ffd32a", "#2ed5ff", "#7bed5f", "#b45cff"], n, 7); } };
    flash(0.45); meme.start(c);
    return { c: c, meme: meme, x: x, z: z, dx: dx, dz: dz, long: TROLL + (meme.long || 0), side: side };
  }
  function trollCam(t) {
    var m = troll.meme, k = 1 - Math.pow(1 - Math.min(1, t / 0.3), 3), d = m.d * (1.25 - 0.25 * k) * (cam.aspect < 1 ? 1.35 : 1), sway = Math.sin(t * 0.9) * 0.18, x = troll.dx * Math.cos(sway) - troll.dz * Math.sin(sway), z = troll.dz * Math.cos(sway) + troll.dx * Math.sin(sway);
    cam.position.set(troll.x + x * d, m.h, troll.z + z * d); cam.lookAt(troll.x, troll.c.look + 0.45, troll.z);
  }
  function endTroll() {
    if (!troll) return; var c = troll.c; troll = null; c.own.forEach(function (o) { o.parent && o.parent.remove(o); wipe(o); }); scene.remove(c.root); wipe(c.root); covers.forEach(function (o) { o.visible = true; }); $("troll").hidden = true; c.scr.innerHTML = ""; c.scr.className = ""; hand.visible = true; $("cross").hidden = $("ammo").hidden = false;
    guys.forEach(function (g) { g.reset(); });
  }
  function wipe(root) { root.traverse(function (o) { if (o.isSprite) return o.material.dispose(); if (o.geometry) o.geometry.dispose(); if (o.material && o.material.dispose) o.material.dispose(); }); }

  // ---------------------------------------------------------------- shooting
  function fire() {
    if (G.phase !== "play" || G.paused || gun.wait > 0 || gun.load > 0) return;
    if (gun.ammo <= 0) { S.dry(); return reload(); }
    gun.ammo--; gun.wait = L.COOLDOWN; gun.kick = 1; ammo(); S.shot(1); muzzle.visible = true; muzzle.material.rotation = Math.random() * 6;
    var o = L.eye(me), yaw = me.yaw, pitch = me.pitch;
    if (touch) { var to = L.toward(o, L.chest(foe)); if (Math.abs(L.turn(yaw, to.yaw)) < 0.075 && Math.abs(to.pitch - pitch) < 0.11 && L.sees(me, foe)) { yaw = to.yaw; pitch = to.pitch; } } // thumbs get a little help
    var d = L.aim(yaw, pitch), r = L.shoot(o, d, foe), cos = Math.cos(yaw), sin = Math.sin(yaw);
    tracer({ x: o.x + cos * 0.18, y: o.y - 0.14, z: o.z - sin * 0.18 }, d, r.dist, "#ffe14d"); if (!r.hit && r.dist < 60) spark(o, d, r.dist);
    if (G.mode === "net") net.send({ t: "shot", a: yaw, p: pitch, d: r.dist });
    if (r.hit) { S.hitmark(); $("cross").className = "hit"; setTimeout(function () { $("cross").className = ""; }, 160); if (G.match) award(G.side, G.round); else net.send({ t: "hit", r: G.round }); }
    if (!gun.ammo) reload();
  }
  function spark(o, d, dist) { for (var i = 0; i < 5; i++) bit(o.x + d.x * dist * 0.99, o.y + d.y * dist * 0.99, o.z + d.z * dist * 0.99, "#fff3c4", 2, 0.35); }
  function reload() { if (gun.load <= 0 && gun.ammo < L.MAG && G.phase === "play") { gun.load = L.RELOAD; S.reload(); } }
  function foeShot(yaw, pitch, dist) { var o = L.eye(foe), d = L.aim(yaw, pitch); S.shot(0.55); tracer({ x: o.x, y: o.y - 0.25, z: o.z }, d, dist, "#ff5c7c"); spark(o, d, dist); }

  // ---------------------------------------------------------------- every frame
  function play(dt) {
    var f = (keys.KeyW || keys.ArrowUp ? 1 : 0) - (keys.KeyS || keys.ArrowDown ? 1 : 0) + stick.f, s = (keys.KeyD || keys.ArrowRight ? 1 : 0) - (keys.KeyA || keys.ArrowLeft ? 1 : 0) + stick.s;
    for (var left = dt; left > 0; left -= 1 / 60) { L.step(me, { f: f, s: s, jump: jump || keys.Space }, Math.min(left, 1 / 60)); jump = false; }
    gun.wait -= dt; if (gun.load > 0 && (gun.load -= dt) <= 0) { gun.ammo = L.MAG; ammo(); }
    if (me.ground && Math.hypot(me.vx, me.vz) > 2 && (stepT -= dt) < 0) { stepT = 0.31; S.step(); }
    if (bot) for (left = dt; left > 0 && G.phase === "play"; left -= 1 / 60) {
      var shot = L.botStep(bot, foe, me, Math.min(left, 1 / 60)); if (!shot) continue;
      var r = L.shoot(L.eye(foe), L.aim(shot.yaw, shot.pitch), me); foeShot(shot.yaw, shot.pitch, r.dist); if (r.hit) award(1 - G.side, G.round);
    }
  }
  function friend(dt) {
    if (foeTo) { var k = Math.min(1, dt * 16), x = foe.x, z = foe.z; foe.x += (foeTo.x - foe.x) * k; foe.y += (foeTo.y - foe.y) * k; foe.z += (foeTo.z - foe.z) * k; foe.yaw += L.turn(foe.yaw, foeTo.a) * k; foe.pitch += (foeTo.p - foe.pitch) * k; foe.vx = (foe.x - x) / Math.max(dt, 0.001); foe.vz = (foe.z - z) / Math.max(dt, 0.001); foe.ground = foe.y < 0.05 || Math.abs(foeTo.y - foe.y) < 0.03; }
    if ((sendT -= dt) <= 0) { sendT = 0.045; net.send({ t: "s", x: me.x, y: Math.max(0, me.y), z: me.z, a: me.yaw % (Math.PI * 2), p: me.pitch, r: G.round }); }
  }
  function draw(dt) {
    var g = guys[1 - G.side];
    if (troll) { troll.meme.tick(troll.c, G.t); trollCam(G.t); }
    else if (G.phase === "menu" || G.phase === "wait" || G.phase === "over") {
      var a = clock * 0.12; cam.position.set(Math.sin(a) * 11, 7.5, Math.cos(a) * 15); cam.lookAt(0, 0.8, 0); hand.visible = false;
      guys.forEach(function (q, i) { q.group.visible = true; q.group.position.set(i ? 3 : -3, 0, i ? -5 : 5); q.group.rotation.y = Math.atan2(cam.position.x - q.group.position.x, cam.position.z - q.group.position.z) + Math.PI; q.walk(clock + i, false, 0); q.armL.rotation.z = -2.6 + Math.sin(clock * 8 + i * 2) * 0.35; q.armL.rotation.x = 0; q.body.position.y = Math.abs(Math.sin(clock * 4 + i)) * 0.12; });
    } else {
      hand.visible = true; guys[G.side].group.visible = false; g.group.visible = true; g.group.position.set(foe.x, foe.y, foe.z); g.group.rotation.y = foe.yaw;
      var moving = Math.hypot(foe.vx, foe.vz) > 1; foeMove += moving ? dt : 0; g.walk(foeMove, moving, foe.pitch, !foe.ground);
      var bob = me.ground ? Math.min(1, Math.hypot(me.vx, me.vz) / 7) : 0; cam.position.set(me.x, me.y + L.EYE + Math.sin(clock * 11) * 0.025 * bob, me.z); cam.rotation.set(me.pitch + gun.kick * 0.02, me.yaw, 0);
      gun.kick = Math.max(0, gun.kick - dt * 7); if (gun.kick < 0.6) muzzle.visible = false; var ld = gun.load > 0 ? Math.sin((1 - gun.load / L.RELOAD) * Math.PI) : 0;
      hand.position.set(Math.min(0.24, 0.13 * cam.aspect) + Math.cos(clock * 5.5) * 0.008 * bob, -0.21 - ld * 0.16 + Math.abs(Math.sin(clock * 5.5)) * 0.01 * bob, -0.42 + gun.kick * 0.07); hand.rotation.set(gun.kick * 0.32 - ld * 0.7, 0.03, ld * 0.6);
    }
    if (shake) { cam.position.x += (Math.random() - 0.5) * shake * 0.4; cam.position.y += (Math.random() - 0.5) * shake * 0.4; }
    ren.render(scene, cam);
  }
  var last = performance.now();
  function frame(now) {
    requestAnimationFrame(frame); var dt = Math.min(0.1, (now - last) / 1000), real = Math.min(5, (now - last) / 1000); last = now; if (G.paused) return;
    clock += dt; G.t += G.mode === "net" ? real : dt;
    if (G.phase === "ready" && G.t > READY) { G.phase = "play"; $("big").textContent = "FIGHT!"; S.beep(true); setTimeout(function () { if (G.phase === "play") $("big").textContent = ""; }, 600); }
    if (G.phase === "play") play(dt);
    if (G.mode === "net" && (G.phase === "ready" || G.phase === "play")) friend(dt);
    if (G.phase === "troll" && G.t > troll.long) afterTroll();
    effects(dt); draw(dt);
  }

  // ---------------------------------------------------------------- controls
  function inMatch() { return G.phase === "ready" || G.phase === "play" || G.phase === "troll"; }
  function lock() { if (!touch && $("gl").requestPointerLock) { try { var p = $("gl").requestPointerLock(); if (p && p.catch) p.catch(function () {}); } catch (e) {} } }
  function unlock() { if (document.pointerLockElement) document.exitPointerLock(); }
  function pause(on) { if (on && !inMatch()) return; G.paused = on && G.mode === "bot"; show(on ? "pause" : null); if (on) { keys = {}; stick.f = stick.s = 0; unlock(); } else { S.wake(); lock(); } }
  function look(dx, dy, k) { me.yaw -= dx * k; me.pitch = Math.max(-1.45, Math.min(1.45, me.pitch - dy * k)); }
  document.addEventListener("pointerlockchange", function () { var was = locked; locked = !!document.pointerLockElement; taken = performance.now(); if (was && !locked && inMatch() && $("pause").hidden) pause(true); });
  document.addEventListener("mousemove", function (e) { if (!touch && $("pause").hidden && (G.phase === "play" || G.phase === "ready") && (locked || e.buttons) && L.realMove(e.movementX, e.movementY, performance.now() - taken)) look(e.movementX, e.movementY, 0.0022); });
  $("gl").addEventListener("mousedown", function (e) { if (touch || e.button || !inMatch()) return; if (!locked) lock(); fire(); });
  window.addEventListener("keydown", function (e) {
    if (e.target.tagName === "INPUT") return;
    if (inMatch() && $("pause").hidden) { if (/^(Space|Arrow)/.test(e.code)) e.preventDefault(); keys[e.code] = true; if (e.code === "KeyR") reload(); if (e.code === "KeyF" && !e.repeat) fire(); if ((e.code === "Escape" || e.code === "KeyP") && !e.repeat) pause(true); }
  });
  window.addEventListener("keyup", function (e) { keys[e.code] = false; });
  window.addEventListener("blur", function () { keys = {}; if (G.mode === "bot" && inMatch() && !G.paused) pause(true); });
  window.addEventListener("contextmenu", function (e) { e.preventDefault(); });
  // phones and tablets: left thumb walks, right thumb looks, buttons shoot and jump
  window.addEventListener("pointerdown", function (e) { if (e.pointerType === "touch" && !touch) { touch = true; thumbs(); } }, true);
  function thumbs() { $("keys").textContent = "Left thumb to move, right thumb to aim"; }
  if (window.matchMedia("(pointer: coarse)").matches) thumbs();
  var fingers = {};
  function finger(e, kind) { fingers[e.pointerId] = { kind: kind, x: e.clientX, y: e.clientY, ox: e.clientX, oy: e.clientY }; }
  $("gl").addEventListener("pointerdown", function (e) { if (e.pointerType !== "touch" || !inMatch()) return; var left = e.clientX < window.innerWidth * 0.42; finger(e, left ? "walk" : "look"); if (left) { var k = $("stick"); k.style.left = e.clientX + "px"; k.style.top = e.clientY + "px"; k.style.bottom = "auto"; } });
  [["fire", fire], ["jump", function () { jump = true; }], ["reload", reload]].forEach(function (b) { $(b[0]).addEventListener("pointerdown", function (e) { e.preventDefault(); if (e.pointerType === "touch") finger(e, "look"); b[1](); }); });   // you can keep aiming with the thumb that fires
  window.addEventListener("pointermove", function (e) {
    var f = fingers[e.pointerId]; if (!f) return;
    if (f.kind === "look") { if (G.phase !== "troll") look(e.clientX - f.x, e.clientY - f.y, 0.0058); f.x = e.clientX; f.y = e.clientY; }
    else { var x = (e.clientX - f.ox) / 46, y = (e.clientY - f.oy) / 46, n = Math.max(1, Math.hypot(x, y)); stick.s = x / n; stick.f = -y / n; $("stick").firstChild.style.transform = "translate(" + stick.s * 34 + "px," + -stick.f * 34 + "px)"; }
  });
  ["pointerup", "pointercancel"].forEach(function (n) { window.addEventListener(n, function (e) { var f = fingers[e.pointerId]; delete fingers[e.pointerId]; if (f && f.kind === "walk") { stick.f = stick.s = 0; $("stick").firstChild.style.transform = ""; } }); });

  // ---------------------------------------------------------------- playing a friend, through our own relay
  var net = {
    peer: null, conn: null, again: false, theirs: false,
    send: function (m) { if (net.conn) net.conn.send(m); },
    close: function () { var p = net.peer; net.peer = net.conn = null; if (p) p.destroy(); },
  };
  function toMenu(note) { net.close(); endTroll(); G.phase = "menu"; G.paused = false; unlock(); guys.forEach(function (g) { g.reset(); }); $("note").textContent = note || ""; show("menu"); }
  function waiting(head, code, text) { G.phase = "wait"; $("waitHead").textContent = head; $("code").textContent = code; $("waitText").textContent = text; show("wait"); }
  function host(tries) {
    net.close(); var code = L.newCode(), p = net.peer = new Peer("trollfight-v1-" + code); waiting("Your code", "....", "Getting a code");
    p.on("open", function () { if (p === net.peer) waiting("Your code", code, "Tell your friend this code. The fight starts when they join."); });
    p.on("connection", function (c) {
      if (p !== net.peer || net.conn) { c.on("open", function () { c.send({ t: "full" }); setTimeout(function () { c.close(); }, 300); }); return; }
      wire(c);
    });
    p.on("error", function (e) { if (p !== net.peer) return; if (e.type === "unavailable-id" && tries < 4) return host(tries + 1); toMenu("Couldn't get a code. Try again in a moment."); });
    p.on("disconnected", function () { if (p === net.peer) toMenu("The connection dropped."); });
  }
  function join(code) {
    net.close(); var p = net.peer = new Peer(); waiting("Joining", code, "Looking for your friend");
    p.on("open", function () { if (p === net.peer) wire(p.connect("trollfight-v1-" + code)); });
    p.on("error", function (e) { if (p === net.peer) toMenu(e.type === "peer-unavailable" ? "No game with the code " + code + ". Check it with your friend." : "Couldn't connect. Try again in a moment."); });
    p.on("disconnected", function () { if (p === net.peer) toMenu("The connection dropped."); });
  }
  function wire(c) {
    net.conn = c; var hosting = !!net.peer.id && net.peer.id.indexOf("trollfight-v1-") === 0;
    c.on("open", function () { if (!hosting) c.send({ t: "hi" }); });
    c.on("close", function () { if (net.conn === c) toMenu("Your friend left."); });
    c.on("data", function (raw) {
      var m = L.readMsg(raw, M.MEMES.length); if (!m || net.conn !== c) return;
      if (m.t === "hi") { if (hosting && G.phase === "wait") { c.send({ t: "go" }); startMatch("net", 0); } }
      else if (m.t === "go") { if (!hosting && (G.phase === "wait" || G.phase === "over")) startMatch("net", 1); }
      else if (m.t === "full") toMenu("That game already has two players.");
      else if (m.t === "s") { if (m.r === G.round) foeTo = m; }
      else if (m.t === "shot") { if (G.phase === "play") foeShot(m.a, m.p, m.d); }
      else if (m.t === "hit") { if (hosting && (G.phase === "play" || G.phase === "ready")) award(1, m.r); }
      else if (m.t === "pt") { if (!hosting && inMatch()) { endTroll(); G.round = m.r; startTroll(m.w, m.m, [m.a, m.b]); } }
      else if (m.t === "again") { net.theirs = true; $("overNote").textContent = net.again ? "" : "Your friend wants to play again!"; rematch(hosting); }
    });
    net.hosting = hosting;
  }
  function rematch(hosting) { if (hosting && net.again && net.theirs && G.phase === "over") { net.send({ t: "go" }); startMatch("net", 0); } }

  // ---------------------------------------------------------------- buttons
  $("levels").addEventListener("click", function (e) { var l = e.target.dataset.l; if (!l) return; G.level = l; [].forEach.call($("levels").children, function (b) { b.setAttribute("aria-pressed", String(b === e.target)); }); });
  $("solo").onclick = function () { net.close(); startMatch("bot", 0); };
  $("make").onclick = function () { S.wake(); host(0); };
  $("joinCode").onkeydown = function (e) { if (e.key === "Enter") $("join").click(); };
  $("join").onclick = function () { S.wake();   // not a <form>: the play page's sandbox blocks those
    var c = L.cleanCode($("joinCode").value); if (c.length < 4) { $("note").textContent = "The code is 4 letters."; return; } document.activeElement.blur(); join(c); };
  $("cancel").onclick = $("quit").onclick = $("leave").onclick = function () { toMenu(); };
  $("resume").onclick = function () { pause(false); };
  $("again").onclick = function () { if (G.mode === "bot") return startMatch("bot", 0); net.again = true; net.send({ t: "again" }); $("again").disabled = true; $("overNote").textContent = "Waiting for your friend"; rematch(net.hosting); };
  var muted = false; $("mute").onclick = function () { muted = !muted; S.wake(); S.mute(muted); $("mute").textContent = muted ? "🔇" : "🔊"; $("mute").setAttribute("aria-label", muted ? "Sound is off" : "Sound is on"); this.blur(); };
  window.addEventListener("pagehide", function () { net.close(); });

  // For the tests and the cover picture only: index.html?test
  var forced = null; if (/[?&]test\b/.test(location.search)) window.__tf = { G: G, memes: M.MEMES.map(function (m) { return m.id; }), me: function () { return me; }, foe: function () { return foe; }, force: function (i) { forced = i; }, award: function (w) { award(w, G.round); }, aimAt: function () { var a = L.toward(L.eye(me), L.chest(foe)); me.yaw = a.yaw; me.pitch = a.pitch; }, fire: fire, place: function (who, x, z) { var p = who ? foe : me; p.x = x; p.z = z; }, noBot: function () { bot = null; },
    still: function (i, w, t) { endTroll(); G.paused = false; startTroll(w, i, [1, 0]); G.paused = true; for (G.t = 0; G.t < t; G.t += 1 / 60) { troll.meme.tick(troll.c, G.t); effects(1 / 60); } draw(0); }, info: ren.info };
  show("menu"); requestAnimationFrame(frame);
})();
