/* Trollfight: the players and the trolls that happen to them. All drawn here; no pictures from anywhere else.
 * To add a troll: put one more entry in MEMES. start(c) sets it up, tick(c, t) runs every frame (t = seconds since the hit), and everything
 * made with c.add() is cleared away afterwards. Both players must have the same list, so add to the END. */
(function () {
  "use strict";
  var T = THREE, S = window.TFSound;
  function paint(c) { return new T.Color(c).convertSRGBToLinear(); }   // the colour you write is the colour you see
  function mat(color, extra) { var o = Object.assign({ roughness: 0.65, metalness: 0.05 }, extra, { color: paint(color) }); if (o.emissive) o.emissive = paint(o.emissive); return new T.MeshStandardMaterial(o); }
  function mesh(geo, m, x, y, z, parent) { var o = new T.Mesh(geo, m.isMaterial ? m : mat(m)); o.position.set(x || 0, y || 0, z || 0); o.castShadow = true; if (parent) parent.add(o); return o; }
  function box(w, h, d) { return new T.BoxGeometry(w, h, d); }
  function ball(r) { return new T.SphereGeometry(r, 24, 18); }
  function tube(a, b, h, open) { return new T.CylinderGeometry(a, b, h, 28, 1, !!open); }
  function picture(w, h, draw) { var c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d"), w, h); var t = new T.CanvasTexture(c); t.anisotropy = 4; t.encoding = T.sRGBEncoding; return t; }
  function clamp(x) { return Math.max(0, Math.min(1, x)); }
  function ease(x) { x = clamp(x); return 1 - Math.pow(1 - x, 3); }
  function bounce(x) { x = clamp(x); return 1 - Math.abs(Math.cos(x * Math.PI * 2.5)) * Math.pow(1 - x, 2); }

  function drawFace(g, w, h, skin, mood) {
    g.fillStyle = skin; g.fillRect(0, 0, w, h);
    var worried = mood === "hit";
    g.fillStyle = "#fff"; g.strokeStyle = "#1b1330"; g.lineWidth = 5;
    [[w * 0.3, 1], [w * 0.7, -1]].forEach(function (e) {
      g.beginPath(); g.ellipse(e[0], h * 0.42, worried ? 25 : 19, worried ? 30 : 21, 0, 0, 7); g.fill(); g.stroke();
      g.fillStyle = "#1b1330"; g.beginPath(); g.arc(e[0] + (worried ? 0 : e[1] * 3), h * 0.43, worried ? 6 : 10, 0, 7); g.fill(); g.fillStyle = "#fff";
      g.beginPath(); g.moveTo(e[0] - 24, h * (worried ? 0.2 : 0.22) - e[1] * (worried ? -8 : 7)); g.lineTo(e[0] + 24, h * (worried ? 0.2 : 0.22) + e[1] * (worried ? -8 : 7)); g.lineWidth = 8; g.stroke(); g.lineWidth = 5;
    });
    g.fillStyle = "#4a1030"; g.beginPath();
    if (worried) g.ellipse(w / 2, h * 0.77, 15, 20, 0, 0, 7); else { g.moveTo(w * 0.3, h * 0.7); g.quadraticCurveTo(w / 2, h * 0.92, w * 0.72, h * 0.66); g.quadraticCurveTo(w / 2, h * 0.78, w * 0.3, h * 0.7); }
    g.fill(); g.stroke();
  }

  function Guy(color, dark) {
    var g = new T.Group(), body = new T.Group(); g.add(body);
    var skin = "#ffd0a1", c = mat(color), k = mat(dark), sk = mat(skin), me = this;
    this.group = g; this.body = body;
    this.torso = mesh(box(0.62, 0.68, 0.36), c, 0, 1.05, 0, body);
    mesh(box(0.64, 0.12, 0.38), k, 0, 0.74, 0, body);
    this.head = new T.Group(); this.head.position.set(0, 1.42, 0); body.add(this.head);
    var calm = picture(160, 160, function (x, w, h) { drawFace(x, w, h, skin); }), hit = picture(160, 160, function (x, w, h) { drawFace(x, w, h, skin, "hit"); });
    var face = new T.MeshStandardMaterial({ map: calm, roughness: 0.7 });
    mesh(box(0.52, 0.5, 0.48), sk, 0, 0.25, 0, this.head);
    var f = mesh(new T.PlaneGeometry(0.5, 0.48), face, 0, 0.25, -0.245, this.head); f.rotation.y = Math.PI; f.castShadow = false;
    mesh(box(0.56, 0.14, 0.52), k, 0, 0.51, 0, this.head); mesh(box(0.5, 0.05, 0.26), k, 0, 0.46, -0.36, this.head);
    function limb(x, y, w, len, m, end) { var p = new T.Group(); p.position.set(x, y, 0); body.add(p); mesh(box(w, len, w), m, 0, -len / 2, 0, p); mesh(box(w * 1.12, 0.14, w * (end === k ? 1.6 : 1.12)), end, 0, -len, end === k ? -0.05 : 0, p); return p; }
    this.armL = limb(-0.42, 1.34, 0.18, 0.56, c, sk); this.armR = limb(0.42, 1.34, 0.18, 0.56, c, sk);
    this.legL = limb(-0.17, 0.72, 0.24, 0.64, mat("#33415c"), k); this.legR = limb(0.17, 0.72, 0.24, 0.64, mat("#33415c"), k);
    this.gun = new T.Group(); mesh(box(0.09, 0.3, 0.12), "#30343f", 0, -0.63, -0.05, this.gun); mesh(box(0.1, 0.42, 0.12), "#c9ced8", 0, -0.75, -0.16, this.gun); this.armR.add(this.gun);
    this.mood = function (m) { face.map = m === "hit" ? hit : calm; };
    this.reset = function () {
      [body, me.head, me.armL, me.armR, me.legL, me.legR].forEach(function (p) { p.rotation.set(0, 0, 0); p.scale.set(1, 1, 1); p.visible = true; });
      body.position.set(0, 0, 0); me.head.position.set(0, 1.42, 0); g.scale.set(1, 1, 1); g.visible = true; me.gun.visible = true; me.mood();
    };
    this.walk = function (t, moving, pitch, air) {
      var s = moving ? Math.sin(t * 11) * 0.75 : 0;
      if (air) s = 0.6;
      me.legL.rotation.x = s; me.legR.rotation.x = -s; me.armL.rotation.x = air ? 2.4 : -s * 0.7;
      me.armR.rotation.x = Math.PI / 2 + pitch; me.head.rotation.x = pitch * 0.7; body.position.y = moving ? Math.abs(Math.cos(t * 11)) * 0.06 : 0;
    };
  }

  // Our own troll: long chin, sideways eyes, far too many teeth
  var trollTex = null;
  function trollFace() {
    return trollTex || (trollTex = picture(512, 512, function (g) {
      g.lineJoin = g.lineCap = "round"; g.strokeStyle = "#14230f"; g.lineWidth = 11;
      g.fillStyle = "#8edb5a"; [[40, 1], [472, -1]].forEach(function (e) { g.beginPath(); g.moveTo(e[0] + e[1] * 70, 170); g.quadraticCurveTo(e[0] - e[1] * 50, 90, e[0] - e[1] * 20, 210); g.quadraticCurveTo(e[0] + e[1] * 20, 280, e[0] + e[1] * 80, 260); g.closePath(); g.fill(); g.stroke(); });
      g.beginPath(); g.moveTo(256, 60); g.bezierCurveTo(420, 55, 445, 190, 420, 300); g.bezierCurveTo(400, 420, 330, 490, 262, 494); g.bezierCurveTo(180, 490, 110, 420, 92, 300); g.bezierCurveTo(68, 190, 92, 55, 256, 60); g.fill(); g.stroke();
      g.fillStyle = "#ff4fa3"; g.beginPath(); g.moveTo(150, 84); [170, 200, 225, 256, 285, 312, 338, 362].forEach(function (x, i) { g.lineTo(x, i % 2 ? 78 : 6 + (i % 3) * 12); }); g.closePath(); g.fill(); g.stroke();
      [[175, -1], [337, 1]].forEach(function (e) {
        g.fillStyle = "#fff"; g.beginPath(); g.ellipse(e[0], 190, 52, 34, e[1] * 0.18, 0, 7); g.fill(); g.stroke();
        g.fillStyle = "#14230f"; g.beginPath(); g.arc(e[0] + 22, 196, 14, 0, 7); g.fill();
        g.lineWidth = 17; g.beginPath(); g.moveTo(e[0] - 58, e[1] < 0 ? 122 : 156); g.lineTo(e[0] + 58, e[1] < 0 ? 156 : 122); g.stroke(); g.lineWidth = 11;
      });
      g.fillStyle = "#75c044"; g.beginPath(); g.ellipse(256, 262, 46, 30, 0, 0, 7); g.fill(); g.stroke();
      g.fillStyle = "#fff"; g.beginPath(); g.moveTo(112, 268); g.quadraticCurveTo(256, 372, 402, 256); g.quadraticCurveTo(392, 412, 262, 422); g.quadraticCurveTo(130, 412, 112, 268); g.closePath(); g.save(); g.fill(); g.clip();
      g.lineWidth = 6; for (var x = 140; x < 400; x += 32) { g.beginPath(); g.moveTo(x, 250); g.lineTo(x + (256 - x) * 0.12, 430); g.stroke(); } g.beginPath(); g.moveTo(100, 316); g.quadraticCurveTo(256, 418, 410, 306); g.stroke(); g.restore(); g.stroke();
      g.lineWidth = 7; g.beginPath(); g.moveTo(226, 456); g.quadraticCurveTo(262, 472, 296, 454); g.stroke();
    }));
  }
  function sprite(tex, w, h) { var s = new T.Sprite(new T.SpriteMaterial({ map: tex, transparent: true, depthWrite: false })); s.scale.set(w, h || w, 1); return s; }

  function duck(size) {
    var g = new T.Group(), y = mat("#ffd91f", { roughness: 0.3 });
    var b = mesh(ball(1), y, 0, 0.8, 0, g); b.scale.set(1, 0.8, 1.25); mesh(ball(0.62), y, 0, 1.85, -0.6, g);
    var bill = mesh(ball(0.3), "#ff7a1a", 0, 1.75, -1.2, g); bill.scale.set(1.2, 0.45, 1); var tail = mesh(new T.ConeGeometry(0.4, 0.8, 12), y, 0, 1.2, 1.25, g); tail.rotation.x = 0.9;
    [-1, 1].forEach(function (s) { mesh(ball(0.1), "#111", s * 0.3, 2.05, -1.1, g); var w = mesh(ball(0.55), y, s * 0.92, 0.9, 0.15, g); w.scale.set(0.3, 0.6, 1); });
    g.scale.setScalar(size); return g;
  }

  var MEMES = [
    { id: "bonk", title: "BONK!", sub: "go to timeout", d: 6, h: 2.6, y: 1.3,
      start: function (c) {
        c.ham = c.add(new T.Group()); c.arm = new T.Group(); c.ham.add(c.arm); c.ham.position.set(2.7, 0.5, 0);
        mesh(tube(0.1, 0.1, 3), "#9b6a3c", 0, 1.5, 0, c.arm); var h = mesh(tube(0.75, 0.75, 1.7), "#ff4757", 0, 3, 0, c.arm); [-0.85, 0.85].forEach(function (y) { var e = mesh(tube(0.8, 0.8, 0.16), "#ffd32a", 0, y, 0, h); e.castShadow = false; }); h.rotation.z = Math.PI / 2; c.arm.rotation.z = -0.7;
      },
      tick: function (c, t) {
        c.arm.rotation.z = t < 0.45 ? -0.7 - ease(t / 0.45) * 0.4 : t < 0.6 ? -1.1 + (t - 0.45) / 0.15 * 2.55 : 1.45 - ease((t - 1) / 0.6) * 1.6;
        if (t > 0.58) { if (c.once("b")) { S.bonk(); c.shake(0.5); c.puff("#fff", 16); } var q = t < 1.5 ? 0.14 : 0.14 + 0.86 * bounce((t - 1.5) / 0.8); c.guy.body.scale.set(1.75 - 0.75 * q, q, 1.75 - 0.75 * q); if (t > 1.5 && c.once("u")) S.boing(); }
      } },
    { id: "umad", title: "U MAD?", sub: "problem?", d: 7, h: 1.7, y: 2.2,
      start: function (c) { c.face = c.add(sprite(trollFace(), 4.6)); c.face.position.y = -3; S.laugh(); c.guy.gun.visible = false; },
      tick: function (c, t) { c.face.position.z = 1.6; c.face.position.y = -2.5 + ease(t / 0.5) * 5.2 + Math.abs(Math.sin(t * 9)) * 0.22; c.face.material.rotation = Math.sin(t * 9) * 0.09; if (t > 1.15 && c.once("l")) S.laugh(); c.guy.body.rotation.x = -0.15; c.guy.armL.rotation.z = -2.6 + Math.sin(t * 20) * 0.2; c.guy.armR.rotation.z = 2.6 - Math.sin(t * 20) * 0.2; } },
    { id: "yeet", title: "YEET!", sub: "bye bye", d: 7.5, h: 1.2, y: 1.2,
      start: function (c) { S.whoosh(0.9); S.boing(); c.pad = c.add(new T.Group()); mesh(tube(0.9, 1, 0.16), "#ff4fa3", 0, 0.08, 0, c.pad); c.puff("#fff", 14); },
      tick: function (c, t) {
        var g = c.guy; g.body.position.y = t * t * 9 + t * 4; g.body.rotation.x = t * 9; g.body.rotation.z = t * 5; g.armL.rotation.z = -2; g.armR.rotation.z = 2; c.look = Math.min(9, 1.2 + g.body.position.y);
        if (t > 1.25) { g.body.visible = false; if (c.once("s")) { S.twinkle(); c.star = c.add(sprite(picture(128, 128, function (x) { x.translate(64, 64); x.fillStyle = "#fff"; x.beginPath(); for (var i = 0; i < 8; i++) { var r = i % 2 ? 8 : 60; x.lineTo(Math.cos(i * Math.PI / 4) * r, Math.sin(i * Math.PI / 4) * r); } x.fill(); }), 0.1)); c.star.position.y = 10; } var k = clamp((t - 1.25) / 0.5); c.star.scale.setScalar(0.01 + Math.sin(k * Math.PI) * 2.4); c.star.material.rotation = t * 3; }
      } },
    { id: "dance", title: "DANCE BREAK", sub: "you have no choice", d: 5.2, h: 1.9, y: 1.3, long: 0.5,
      start: function (c) {
        S.disco(); c.guy.gun.visible = false; c.tiles = []; var cols = ["#ff3b6b", "#ffd32a", "#2ed5ff", "#7bed5f", "#b45cff"];
        for (var x = -2; x <= 2; x++) for (var z = -2; z <= 2; z++) { var m = mesh(box(0.96, 0.05, 0.96), mat("#222"), x, 0.03, z, c.root); m.castShadow = false; m.userData.i = x * 3 + z * 7 + 40; c.tiles.push(m); }
        c.cols = cols.map(function (k) { return paint(k); }); c.disc = c.add(mesh(new T.IcosahedronGeometry(0.5, 1), mat("#ffffff", { metalness: 0.6, roughness: 0.15, flatShading: true }), 0, 3.6, 0));
      },
      tick: function (c, t) {
        var b = Math.floor(t / 0.23), s = Math.sin(t * Math.PI / 0.23), g = c.guy; c.tiles.forEach(function (m) { var k = c.cols[(m.userData.i + b) % 5]; m.material.color.copy(k); m.material.emissive.copy(k).multiplyScalar(0.55); }); c.disc.rotation.y = t * 3;
        g.body.rotation.y = s * 0.45 + (t > 1.6 ? (t - 1.6) * 9 : 0); g.body.position.y = Math.abs(s) * 0.18; g.body.rotation.z = Math.sin(t * Math.PI / 0.46) * 0.14; g.legL.rotation.x = s * 0.6; g.legR.rotation.x = -s * 0.6;
        if (b % 4 < 2) { g.armL.rotation.set(0, 0, -1.5 + s * 0.7); g.armR.rotation.set(0, 0, 1.5 + s * 0.7); } else { g.armR.rotation.set(0, 0, 2.6); g.armL.rotation.set(0, 0, -0.6); } g.head.rotation.x = s * 0.25;
      } },
    { id: "duck", title: "QUACK", sub: "it was at this moment...", d: 7.5, h: 2.6, y: 1.8,
      start: function (c) { S.whoosh(0.6); c.duck = c.add(duck(1.15)); c.duck.position.y = 14; c.shadow = c.add(new T.Mesh(new T.CircleGeometry(1.3, 24), new T.MeshBasicMaterial({ color: "#000", transparent: true, opacity: 0.3 }))); c.shadow.rotation.x = -Math.PI / 2; c.shadow.position.y = 0.04; },
      tick: function (c, t) { var y = 14 * (1 - Math.pow(clamp(t / 0.7), 2)); c.shadow.scale.setScalar(0.3 + clamp(t / 0.7) * 0.9); c.guy.head.rotation.x = 0.6; if (y <= 0.01) { if (c.once("d")) { S.quack(); S.boing(); c.shake(0.6); c.puff("#ffe98a", 22); } var k = t - 0.7; c.guy.body.scale.set(1.5, 0.06, 1.5); y = Math.abs(Math.sin(k * 7)) * 0.5 * Math.exp(-k * 2.4); c.duck.scale.set(1.15 + Math.exp(-k * 5) * 0.4, 1.15 - Math.exp(-k * 5) * 0.5 * Math.cos(k * 18), 1.15 + Math.exp(-k * 5) * 0.4); if (t > 1.7 && c.once("q")) { S.quack(); S.quack(0.25); } if (t > 1.7) c.duck.rotation.z = Math.sin(t * 22) * 0.07; } c.duck.position.y = y; } },
    { id: "cool", title: "DEAL WITH IT", sub: "", d: 3.2, h: 1.75, y: 1.6,
      start: function (c) {
        S.cool(); c.guy.gun.visible = false; c.guy.mood(); c.sh = new T.Group(); c.guy.head.add(c.sh); c.own.push(c.sh);
        ["1111111111111111", "0111110001111100", "0011100000111000"].forEach(function (row, r) { row.split("").forEach(function (b, i) { if (b === "1") mesh(box(0.041, 0.055, 0.05), (r === 1 && (i === 2 || i === 10)) ? "#ffffff" : "#0b0b10", (7.5 - i) * 0.04, -r * 0.055, 0, c.sh); }); });
      },
      tick: function (c, t) { c.sh.position.set(0, 0.36 + (1 - clamp(t / 1.15)) * 1.6, -0.29); c.guy.armL.rotation.set(0.9, 0, 1); c.guy.armR.rotation.set(0.9, 0, -1); if (t > 1.15) { if (c.once("g")) { c.flash(); c.screen("rays"); } c.guy.head.rotation.x = Math.sin((t - 1.15) * 13.5) * 0.12; } } },
    { id: "chicken", title: "CHICKEN!", sub: "bawk bawk bawk", d: 4.6, h: 1.6, y: 0.8,
      start: function (c) {
        S.pop(); S.cluck(); c.puff("#fff", 26); c.guy.body.visible = false; var g = c.ch = c.add(new T.Group()), w = mat("#ffffff"), r = mat("#ff3b3b"), o = mat("#ff9f1a");
        var b = mesh(ball(0.5), w, 0, 0.72, 0, g); b.scale.set(0.85, 0.85, 1.1); c.neck = new T.Group(); c.neck.position.set(0, 1, -0.35); g.add(c.neck); mesh(tube(0.15, 0.24, 0.5), w, 0, 0.1, 0, c.neck); mesh(ball(0.22), w, 0, 0.42, 0, c.neck);
        var beak = mesh(new T.ConeGeometry(0.09, 0.24, 8), o, 0, 0.4, -0.3, c.neck); beak.rotation.x = -Math.PI / 2; [0, 0.1, -0.1].forEach(function (z, i) { mesh(ball(i ? 0.07 : 0.1), r, 0, 0.66, z, c.neck); }); mesh(ball(0.07), r, 0, 0.24, -0.22, c.neck);
        [-1, 1].forEach(function (s) { mesh(ball(0.045), "#111", s * 0.17, 0.46, -0.13, c.neck); }); c.wl = mesh(box(0.08, 0.4, 0.55), w, -0.46, 0.8, 0, g); c.wr = mesh(box(0.08, 0.4, 0.55), w, 0.46, 0.8, 0, g);
        c.ll = mesh(box(0.07, 0.4, 0.07), o, -0.17, 0.2, 0, g); c.lr = mesh(box(0.07, 0.4, 0.07), o, 0.17, 0.2, 0, g); [0, 0.12, -0.12].forEach(function (x) { var f = mesh(box(0.1, 0.5, 0.06), w, x, 1.05, 0.52, g); f.rotation.x = 0.5; });
      },
      tick: function (c, t) { var a = t * 4.2, s = Math.sin(t * 26); c.ch.position.set(Math.cos(a) * 1.1 - 1.1, Math.abs(s) * 0.15, Math.sin(a) * 1.1); c.ch.rotation.y = -a + Math.PI; c.wl.rotation.z = -Math.abs(s) * 1.3; c.wr.rotation.z = Math.abs(s) * 1.3; c.ll.rotation.x = s; c.lr.rotation.x = -s; c.neck.rotation.x = s * 0.3; if (t > 1.2 && c.once("c")) S.cluck(); } },
    { id: "error", title: "", sub: "", d: 4, h: 1.8, y: 1.2, long: 0.3,
      start: function (c) { S.error(); c.n = 0; c.screen("errors"); },
      tick: function (c, t) {
        c.guy.body.position.x = Math.random() < 0.3 ? (Math.random() - 0.5) * 0.3 : 0; c.guy.body.scale.x = Math.random() < 0.12 ? 1.8 : 1; c.guy.armL.rotation.z = -1.5; c.guy.armR.rotation.z = 1.5;
        var want = t < 0.05 ? 0 : 1 + Math.floor(Math.max(0, t - 0.7) / 0.11);
        while (c.n < Math.min(want, 17)) { var txt = ["skill.exe has stopped working", "Aim not found (404)", "Dodge failed. Try again?", "Low IQ battery: 1%", "Are you even trying?", "Download more skill?"][c.n % 6], d = document.createElement("div"); d.className = "err"; d.innerHTML = "<b>Error<i>×</i></b><p><em>✖</em><span></span></p><u>OK</u>"; d.querySelector("span").textContent = txt; d.style.left = (c.n ? 8 + (c.n * 37) % 58 : 35) + "%"; d.style.top = (c.n ? 8 + (c.n * 23) % 62 : 36) + "%"; c.scr.appendChild(d); if (c.n) S.beep(false); c.n++; }
      } },
    { id: "flush", title: "FLUSHED", sub: "straight down the drain", d: 5.6, h: 3.6, y: 0.9,
      start: function (c) { S.flush(); var w = mat("#f7fbff", { roughness: 0.2 }), g = c.add(new T.Group()); mesh(tube(1.35, 0.75, 1, true), mat("#f7fbff", { roughness: 0.2, side: T.DoubleSide }), 0, 0.5, 0, g); var rim = mesh(new T.TorusGeometry(1.35, 0.16, 12, 36), w, 0, 1, 0, g); rim.rotation.x = Math.PI / 2; c.water = mesh(new T.CircleGeometry(1.2, 32), new T.MeshStandardMaterial({ map: picture(256, 256, function (x) { x.fillStyle = "#3db4ff"; x.fillRect(0, 0, 256, 256); x.strokeStyle = "#d9f3ff"; x.lineWidth = 9; for (var a = 0; a < 3; a++) { x.beginPath(); for (var i = 0; i < 60; i++) { var r = i * 2.1, q = i * 0.13 + a * 2.09; x.lineTo(128 + Math.cos(q) * r, 128 + Math.sin(q) * r); } x.stroke(); } }) }), 0, 0.75, 0, g); c.water.rotation.x = -Math.PI / 2; var tank = mesh(box(2, 1.5, 0.6), w, 0, 1.6, 1.75, g); mesh(box(0.4, 0.12, 0.12), "#c8ccd4", -0.6, 0.45, -0.36, tank); },
      tick: function (c, t) { var k = clamp(t / 2), r = (1 - k) * 0.7; c.water.rotation.z = -t * 9; c.guy.body.position.set(Math.cos(t * 9) * r, 0.75 - k * k * 1.7, Math.sin(t * 9) * r); c.guy.body.rotation.y = -t * 12; c.guy.body.scale.setScalar(Math.max(0.01, 1 - k * 0.75)); c.guy.armL.rotation.z = -2.8; c.guy.armR.rotation.z = 2.8; if (k >= 1) c.guy.body.visible = false; } },
    { id: "bighead", title: "BIG BRAIN", sub: "(it was not)", d: 6, h: 1.9, y: 2,
      start: function (c) { c.i = 0; c.guy.gun.visible = false; },
      tick: function (c, t) { var n = Math.min(6, Math.floor(t / 0.24)); if (n > c.i) { c.i = n; S.squeak(n); } var s = 1 + n * 0.62 + Math.sin(t * 40) * 0.05 * n / 6; if (t < 1.75) { c.guy.head.scale.setScalar(s); c.guy.body.position.y = Math.max(0, t - 1) * 0.8; c.guy.legL.rotation.x = Math.sin(t * 24) * 0.6; c.guy.legR.rotation.x = -Math.sin(t * 24) * 0.6; c.guy.armL.rotation.z = -1.3; c.guy.armR.rotation.z = 1.3; } else { c.guy.head.visible = false; if (c.once("p")) { S.pop(); c.shake(0.4); c.confetti(90, 3); S.sad(); } c.guy.body.position.y = Math.max(0, 0.6 - (t - 1.75) * 3); c.guy.body.rotation.x = -ease((t - 1.9) / 0.4) * 1.5; } } },
    { id: "ufo", title: "YOINK", sub: "the aliens want a refund", d: 7.5, h: 1.8, y: 2.6,
      start: function (c) { S.ufo(); var g = c.u = c.add(new T.Group()); var d = mesh(ball(1.7), mat("#aeb8c9", { metalness: 0.5, roughness: 0.3 }), 0, 0, 0, g); d.scale.y = 0.26; mesh(ball(0.75), mat("#7dffb0", { transparent: true, opacity: 0.7, emissive: "#1c8a4c" }), 0, 0.3, 0, g); for (var i = 0; i < 8; i++) mesh(ball(0.13), mat("#ffe14d", { emissive: "#ffb700" }), Math.cos(i * 0.785) * 1.45, -0.12, Math.sin(i * 0.785) * 1.45, g); c.beam = c.add(new T.Mesh(tube(0.6, 1.35, 5, true), new T.MeshBasicMaterial({ color: paint("#7dffb0"), transparent: true, opacity: 0.35, side: T.DoubleSide, depthWrite: false }))); c.beam.position.y = 2.5; },
      tick: function (c, t) { var leave = Math.max(0, t - 1.9); c.u.position.set(leave * leave * 60, 5 + (1 - ease(t / 0.5)) * 8 + leave * 6, 0); c.u.rotation.y = t * 4; c.u.rotation.z = Math.sin(t * 5) * 0.08; c.beam.visible = t > 0.5 && leave === 0; var k = clamp((t - 0.6) / 1.2); c.guy.body.position.y = k * k * 4.6; c.guy.body.rotation.y = t * 5; c.guy.body.scale.setScalar(1 - k * 0.7); c.guy.legL.rotation.x = Math.sin(t * 18) * 0.8; c.guy.legR.rotation.x = -Math.sin(t * 18) * 0.8; c.guy.armL.rotation.z = -2.5; c.guy.armR.rotation.z = 2.5; if (k >= 1) c.guy.body.visible = false; if (leave && c.once("w")) S.whoosh(0.5); } },
    { id: "banana", title: "SLIPPED!", sub: "banana 1 - 0 you", d: 5, h: 1.5, y: 1,
      start: function (c) { var g = c.b = c.add(new T.Group()), y = mat("#ffe135"); for (var i = 0; i < 4; i++) { var p = new T.Group(); p.rotation.y = i * Math.PI / 2; g.add(p); var s = mesh(box(0.16, 0.05, 0.5), y, 0, 0.12, 0.25, p); s.rotation.x = 0.35; } mesh(tube(0.06, 0.12, 0.25), y, 0, 0.27, 0, g); S.whoosh(0.5); S.squeak(6); },
      tick: function (c, t) { var k = clamp(t / 0.75), b = c.guy.body; c.b.position.set(-ease(t / 0.8) * 2.2, Math.sin(clamp(t / 0.8) * Math.PI) * 1.4, 0); c.b.rotation.z = t < 0.8 ? t * 9 : 0; b.rotation.x = ease(k) * (Math.PI * 2.5); b.position.y = Math.sin(k * Math.PI) * 2 + (k >= 1 ? 0.22 : 0); c.guy.armL.rotation.z = -2.2; c.guy.armR.rotation.z = 2.2; if (k >= 1) { if (c.once("t")) { S.bonk(); c.shake(0.35); c.puff("#fff", 12); S.sad(); c.stars = c.add(new T.Group()); for (var i = 0; i < 5; i++) mesh(new T.OctahedronGeometry(0.12), mat("#ffd32a", { emissive: "#a87800" }), Math.cos(i * 1.257) * 0.6, 0, Math.sin(i * 1.257) * 0.6, c.stars); c.stars.position.set(0, 0.9, 0); } c.stars.rotation.y = t * 5; c.guy.legL.rotation.x = c.guy.legR.rotation.x = Math.sin(t * 30) * 0.08 * Math.max(0, 1.6 - t); } } },
  ];

  window.TFMemes = { MEMES: MEMES, paint: paint, Guy: Guy, mat: mat, mesh: mesh, box: box, ball: ball, tube: tube, picture: picture, sprite: sprite, trollFace: trollFace };
})();
