/* Only in a draft in the game studio, and only when the page asks for it (?mgplay=laptop or phone): a robot that plays the game and says in plain
 * words what it found (docs/studio.md "The robot that plays it"). It runs before the game's own scripts, for three things: a clock of its own, so that a
 * minute of play takes seconds; the presses, sent as the key, mouse and touch events a player makes; and a look at every text the game draws.
 *
 * A game tells it how it is played, once, at the end of its script. In a published game MGPlay does not exist, so nothing of this runs there:
 *   window.MGPlay && MGPlay({
 *     see: () => ({ screen, score, x: me.x }),          // screen: "title", "play", "paused", "won" or "lost"; the rest: numbers worth looking at
 *     controls: [{ does: "goes left", keys: ["ArrowLeft"], touch: { x: 40, y: 600 }, then: (a, b) => b.x < a.x }],
 *     win: () => ({ keys: ["ArrowRight"], touch: { x, y } }),   // what a good player presses NOW, asked 15 times a second; it never changes the game
 *     lose: () => ({}),                                  // the same for a bad player; leave it out when doing nothing loses
 *     endless: true,                                     // there is no win: then a good player must get a higher score than one who does nothing
 *     seconds: 60 });                                    // the longest a win takes, at most 120
 * touch: { x, y } on the screen, { on: "#jump" } a button, { x, y, dx, dy } a swipe, a list of them for more fingers at once. `look: [dx, dy]` turns the head in a 3D game that locks the mouse.
 */
(function (w) {
  "use strict";
  var device = (/[?&]mgplay=(laptop|phone)\b/.exec(w.location.search) || [])[1];
  if (!device) return;
  var doc = w.document, phone = device === "phone", REAL_MS = 20000, FRAME = 1000 / 60, SCREENS = ["title", "play", "paused", "won", "lost"];
  var raf = w.requestAnimationFrame.bind(w), wait = w.setTimeout.bind(w), stopWait = w.clearTimeout.bind(w), clock = w.performance.now.bind(w.performance), RealDate = w.Date;
  var born = clock(), t = born, skew = RealDate.now() - t, id = 1e6, frames = new Map(), timers = new Map(), drew = 0;

  // ---- the clock the game sees, the same dice every time, and a screen that is a phone when it should be one
  w.requestAnimationFrame = function (f) { frames.set(++id, f); return id; };
  w.cancelAnimationFrame = function (n) { frames.delete(n); };
  function timer(again) { return function (f, ms) { var a = Array.prototype.slice.call(arguments, 2), every = Math.max(1, Number(ms) || 0); if (typeof f === "function") timers.set(++id, { f: f, a: a, at: t + every, every: again ? every : 0 }); return id; }; }
  w.setTimeout = timer(false); w.setInterval = timer(true);
  w.clearTimeout = w.clearInterval = function (n) { timers.delete(n); };
  Object.defineProperty(w.performance, "now", { configurable: true, value: function () { return t; } });
  function Now() { return !new.target ? new RealDate(t + skew).toString() : arguments.length ? Reflect.construct(RealDate, arguments, new.target) : Reflect.construct(RealDate, [t + skew], new.target); }
  Now.prototype = RealDate.prototype; Object.setPrototypeOf(Now, RealDate); Now.now = function () { return Math.floor(t + skew); }; w.Date = Now;
  var dice = 20261230; w.Math.random = function () { dice = (dice + 0x6d2b79f5) | 0; var x = Math.imul(dice ^ (dice >>> 15), 1 | dice); x = (x + Math.imul(x ^ (x >>> 7), 61 | x)) ^ x; return ((x ^ (x >>> 14)) >>> 0) / 4294967296; };
  function set(o, k, v) { try { Object.defineProperty(o, k, { configurable: true, get: function () { return v; } }); } catch (e) { /* as it is */ } }
  set(w.navigator, "maxTouchPoints", phone ? 5 : 0); doc.hasFocus = function () { return true; };
  if (phone && !("ontouchstart" in w)) w.ontouchstart = null;
  var media = w.matchMedia && w.matchMedia.bind(w);
  if (media) w.matchMedia = function (q) { var m = media(q), hand = /\(\s*(any-)?(pointer|hover)\s*:\s*(\w+)\s*\)/.exec(q); if (hand) set(m, "matches", (hand[2] === "pointer" ? (phone ? "coarse" : "fine") : phone ? "none" : "hover") === hand[3]); return m; };
  // The browser knows nothing of our finger, and would refuse to follow it.
  ["setPointerCapture", "releasePointerCapture"].forEach(function (k) { var was = w.Element.prototype[k]; w.Element.prototype[k] = function (n) { if (n < FINGER || n > FINGER + 4) return was.call(this, n); }; });
  var FINGER = 77, locked = null;
  w.Element.prototype.requestPointerLock = function () { locked = this; set(doc, "pointerLockElement", this); wait(function () { doc.dispatchEvent(new w.Event("pointerlockchange")); }, 0); return Promise.resolve(); };
  doc.exitPointerLock = function () { locked = null; set(doc, "pointerLockElement", null); doc.dispatchEvent(new w.Event("pointerlockchange")); };

  function attempt(f, a) { try { f.apply(w, a); } catch (e) { if (w.reportError) w.reportError(e); else wait(function () { throw e; }, 0); } }
  function tick(ms) {
    t += ms || FRAME;
    Array.from(timers).filter(function (x) { return x[1].at <= t; }).sort(function (a, b) { return a[1].at - b[1].at; }).forEach(function (x) {
      if (!timers.has(x[0])) return;
      if (x[1].every) x[1].at = Math.max(x[1].at + x[1].every, t); else timers.delete(x[0]);
      attempt(x[1].f, x[1].a);
    });
    var now = Array.from(frames); drew = now.length;
    now.forEach(function (x) { if (frames.delete(x[0])) attempt(x[1], [t]); });
  }
  function nextReal() { return new Promise(function (yes) { var done = false, go = function (late) { if (!done) { done = true; stopWait(n); yes(late); } }, n = wait(function () { go(true); }, 1500); raf(function () { go(false); }); }); }
  /** Plays on for `ms` of the game's time, or until `each` says stop. */
  async function run(ms, each) {
    var end = t + ms, from;
    while (t < end) {
      from = clock(); if (await nextReal() && doc.hidden) throw new Error("hidden");
      if (clock() - born > REAL_MS) throw new Error("late");
      var began = clock(), n = 0, room = Math.max(8, Math.min(80, began - from));   // as long as the browser itself takes for a picture
      // Only the last of these is ever on the screen, so only that one is painted: that is what makes a minute of play take seconds.
      blind = !mustPaint; var stop = false;
      while (!stop && t < end - FRAME && ++n < 60 && clock() - began < room) { tick(); await null; stop = !!(each && each()); }
      // And nobody sees it here, so even that one is painted only now and then, and at the end, when the robot is about to look.
      if (mustPaint || t >= end - 3 * FRAME || clock() - painted > 200) { blind = false; painted = clock(); }
      tick(); blind = false; await null; if (stop || (each && each())) return true;
    }
    return false;
  }
  var blind = false, mustPaint = false, painted = 0;
  function skips(proto, names, onScreen) { if (proto) names.forEach(function (k) { var was = proto[k]; if (typeof was === "function") proto[k] = function () { if (blind && onScreen(this)) return undefined; return was.apply(this, arguments); }; }); }
  function onPage(c) { return !!(c.canvas && c.canvas.isConnected); }
  skips(w.CanvasRenderingContext2D && w.CanvasRenderingContext2D.prototype, ["fill", "stroke", "fillRect", "strokeRect", "clearRect", "drawImage", "fillText", "strokeText", "putImageData", "beginPath", "closePath", "moveTo", "lineTo", "arc", "arcTo", "ellipse", "rect", "roundRect", "quadraticCurveTo", "bezierCurveTo", "clip"], onPage);
  [w.WebGLRenderingContext, w.WebGL2RenderingContext].forEach(function (G) { skips(G && G.prototype, ["drawArrays", "drawElements", "drawArraysInstanced", "drawElementsInstanced"], onPage); });
  // Until the game is there: as fast as a real clock.
  var ready = false, had = born;
  (function idle() { if (ready) return; var n = clock(); tick(Math.min(100, n - had)); had = n; raf(idle); })();

  // ---- hands
  function fire(el, type, Kind, o) {
    var e; o = Object.assign({ bubbles: true, cancelable: true, composed: true, view: w }, o);
    try { e = new Kind(type, o); } catch (x) { e = new w.Event(type, o); }
    for (var k in o) if (e[k] === undefined || k === "keyCode" || k === "which") set(e, k, o[k]);
    set(e, "timeStamp", t); el.dispatchEvent(e); return e;
  }
  var CODES = { " ": ["Space", 32], Enter: ["Enter", 13], Escape: ["Escape", 27], Shift: ["ShiftLeft", 16], ArrowLeft: ["ArrowLeft", 37], ArrowUp: ["ArrowUp", 38], ArrowRight: ["ArrowRight", 39], ArrowDown: ["ArrowDown", 40] };
  function key(k, down) {
    if (k === "Space") k = " ";
    var c = CODES[k] || [/^[a-z]$/i.test(k) ? "Key" + k.toUpperCase() : /^\d$/.test(k) ? "Digit" + k : k, k.toUpperCase().charCodeAt(0)], at = doc.activeElement || doc.body;
    var e = fire(at, down ? "keydown" : "keyup", w.KeyboardEvent, { key: k, code: c[0], keyCode: c[1], which: c[1] });
    if (down && !e.defaultPrevented && (k === "Enter" || k === " ") && /^(BUTTON|A)$/.test(at.tagName)) at.click();
  }
  var held = new Set(), fingers = [null, null, null];
  function touches(el, i, type) {
    var all = fingers.map(function (f, n) { if (!f) return null; var o = { identifier: FINGER + n, target: f.el, clientX: f.x, clientY: f.y, pageX: f.x, pageY: f.y, screenX: f.x, screenY: f.y }; try { return new w.Touch(o); } catch (e) { return o; /* a browser without touch: a plain object will do */ } });
    var one = all[i], list = all.filter(function (x, n) { return x && !(type === "touchend" && n === i); }), ev = new w.Event(type, { bubbles: true, cancelable: true, composed: true });
    set(ev, "touches", list); set(ev, "targetTouches", list.filter(function (x) { return x.target === el; })); set(ev, "changedTouches", [one]); set(ev, "timeStamp", t); el.dispatchEvent(ev); return ev;
  }
  function point(i, what, x, y) {   // what: down, move, up
    var f = fingers[i], el = what === "down" ? doc.elementFromPoint(x, y) || doc.body : f.el, o = { clientX: x, clientY: y, pageX: x, pageY: y, screenX: x, screenY: y, movementX: f ? x - f.x : 0, movementY: f ? y - f.y : 0, button: what === "move" ? -1 : 0, buttons: what === "up" ? 0 : 1, pointerId: FINGER + i, pointerType: phone ? "touch" : "mouse", isPrimary: i === 0, width: phone ? 20 : 1, height: phone ? 20 : 1, pressure: what === "up" ? 0 : 0.5 };
    if (what === "down") f = fingers[i] = { el: el, calm: true };
    f.x = x; f.y = y;
    var calm = !fire(el, "pointer" + what, w.PointerEvent, o).defaultPrevented;
    if (phone) { if (touches(el, i, { down: "touchstart", move: "touchmove", up: "touchend" }[what]).defaultPrevented) f.calm = false; }
    else if (calm) fire(what === "move" ? doc.elementFromPoint(x, y) || el : el, "mouse" + what, w.MouseEvent, o);
    if (what === "up") {
      fingers[i] = null;
      if (phone && f.calm) { fire(el, "mousedown", w.MouseEvent, o); fire(el, "mouseup", w.MouseEvent, o); }
      if ((!phone || f.calm) && el.isConnected && el.contains(doc.elementFromPoint(x, y))) fire(el, "click", w.MouseEvent, o);
    }
  }
  function where(p) {
    if (!p) return null;
    if (p.on) { var e = typeof p.on === "string" ? doc.querySelector(p.on) : p.on, r = e && e.getBoundingClientRect && e.getBoundingClientRect(); return r && r.width ? { x: r.x + r.width / 2, y: r.y + r.height / 2, on: e } : null; }
    return typeof p.x === "number" && typeof p.y === "number" && isFinite(p.x + p.y) ? { x: Math.max(1, Math.min(w.innerWidth - 2, p.x)), y: Math.max(1, Math.min(w.innerHeight - 2, p.y)) } : null;
  }
  /** What is down from now on. On a phone only fingers; on a laptop the keys, and the mouse when a game gives no keys. */
  function press(now) {
    now = now || {};
    var keys = phone ? [] : (now.keys || []).map(String), at = (phone ? [].concat(now.touch || []).slice(0, 3) : now.keys ? [] : [].concat(now.touch || []).slice(0, 1)).map(where).filter(Boolean);
    Array.from(held).forEach(function (k) { if (keys.indexOf(k) < 0) { held.delete(k); key(k, false); } });
    keys.forEach(function (k) { if (!held.has(k)) { held.add(k); key(k, true); } });
    // A finger stays on its button; one that only has a place on the screen goes there.
    fingers.forEach(function (f, i) { if (f && !at.some(function (p) { return f.on === p.on; })) point(i, "up", f.x, f.y); });
    at.forEach(function (p) {
      var i = fingers.findIndex(function (f) { return f && f.on === p.on; });
      if (i < 0) { i = fingers.indexOf(null); if (i >= 0) { point(i, "down", p.x, p.y); if (fingers[i]) fingers[i].on = p.on; } } else if (!p.on && (fingers[i].x !== p.x || fingers[i].y !== p.y)) point(i, "move", p.x, p.y);
    });
    if (now.look && locked) fire(locked, "mousemove", w.MouseEvent, { movementX: now.look[0], movementY: now.look[1], clientX: 0, clientY: 0 });
  }
  function tap(p) { point(0, "down", p.x, p.y); if (fingers[0]) point(0, "up", p.x, p.y); }

  // ---- eyes
  var small = doc.createElement("canvas"), pen = null, busy = false, texts = new Map(), reads = 0;
  function pixels(draw) { if (!pen) { small.width = small.height = 24; pen = small.getContext("2d", { willReadFrequently: true }); } busy = true; try { pen.setTransform(1, 0, 0, 1, 0, 0); pen.clearRect(0, 0, 24, 24); draw(pen); return pen.getImageData(0, 0, 24, 24).data; } catch (e) { return null; } finally { busy = false; } }
  function color(css) { var d = pixels(function (p) { p.fillStyle = "#000"; p.fillStyle = css; p.fillRect(0, 0, 24, 24); }); return d && [d[0], d[1], d[2], d[3] / 255]; }
  function over(a, b) { return [0, 1, 2].map(function (i) { return a[i] * a[3] + b[i] * (1 - a[3]); }).concat(1); }
  function light(c) { var f = [0, 1, 2].map(function (i) { var v = c[i] / 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }); return 0.2126 * f[0] + 0.7152 * f[1] + 0.0722 * f[2]; }
  function contrast(a, b) { var x = light(a), y = light(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); }
  function mean(d) { var s = [0, 0, 0], n = 0; if (!d) return null; for (var i = 0; i < d.length; i += 4) if (d[i + 3] > 200) { s[0] += d[i]; s[1] += d[i + 1]; s[2] += d[i + 2]; n++; } return n > d.length / 8 ? [s[0] / n, s[1] / n, s[2] / n, 1] : null; }
  function canvases() { return Array.from(doc.querySelectorAll("canvas")).filter(function (c) { return c.width && c.height && c.getBoundingClientRect().width > 40; }); }
  /** The screen in a few numbers: the same twice means nothing moved. */
  function picture() {
    var out = [doc.body ? doc.body.innerText : ""];
    canvases().forEach(function (c) { var d = pixels(function (p) { p.drawImage(c, 0, 0, 24, 24); }), n = 0; if (d) for (var i = 0; i < d.length; i++) n = (n * 31 + d[i]) | 0; out.push(d ? n : "?"); });
    Array.from(doc.querySelectorAll("body *")).slice(0, 250).forEach(function (e) { var r = e.getBoundingClientRect(), s = w.getComputedStyle(e); out.push(Math.round(r.x) + "," + Math.round(r.y) + "," + Math.round(r.width) + s.backgroundColor + s.opacity + s.visibility); });
    return out.join("|");
  }
  var WORDS = /[\p{L}\p{N}]{2}/u, toldText = new Set();
  var proto = w.CanvasRenderingContext2D && w.CanvasRenderingContext2D.prototype;
  if (proto) {
    // A game that looks at its own picture (to see what it hit, say) needs all of it painted.
    ["getImageData", "isPointInPath", "isPointInStroke"].forEach(function (k) { var look = proto[k]; if (look) proto[k] = function () { if (!busy && onPage(this)) { mustPaint = true; blind = false; } return look.apply(this, arguments); }; });
    var fill = proto.fillText, stroke = proto.strokeText, stroked = new Set();
    proto.strokeText = function (s) { if (!busy) stroked.add(String(s)); return stroke.apply(this, arguments); };
    proto.fillText = function (s, x, y) {
      var c = this.canvas; s = String(s);
      if (!busy && ready && WORDS.test(s) && c.isConnected && this.globalAlpha > 0.6 && texts.size < 60) try {
        var m = this.getTransform(), box = c.getBoundingClientRect(), k = box.width / c.width, px = (parseFloat((/([\d.]+)px/.exec(this.font) || [])[1]) || 10) * Math.sqrt(Math.abs(m.a * m.d - m.b * m.c)) * k, name = s.slice(0, 40).replace(/\d+/g, "0"), had = texts.get(name) || { px: px, best: 0, looks: 0 };
        had.px = Math.max(had.px, px);
        if (had.looks < 3 && reads < 150 && typeof this.fillStyle === "string") {
          var wide = this.measureText(s).width, left = x - (/center/.test(this.textAlign) ? wide / 2 : /right|end/.test(this.textAlign) ? wide : 0), p = m.transformPoint(new w.DOMPoint(left, y)), q = m.transformPoint(new w.DOMPoint(left + wide, y)), high = px / k, up = /top|hanging/.test(this.textBaseline) ? 0 : /middle/.test(this.textBaseline) ? 0.5 : 0.8;
          if (p.x >= -4 && q.x <= c.width + 4 && p.y > 0 && p.y < c.height) {
            reads++; var back = mean(pixels(function (o) { o.drawImage(c, p.x, p.y - high * up, Math.max(2, q.x - p.x), Math.max(2, high), 0, 0, 24, 24); })), ink = color(this.fillStyle);
            if (back && ink) { had.looks++; had.best = Math.max(had.best, contrast(over(ink, back), back)); }
          } else if (p.y > 0 && p.y < c.height && q.x - p.x > c.width + 8) had.wide = true;
        }
        had.s = s; texts.set(name, had);
      } catch (e) { /* not a text we can measure */ }
      return fill.apply(this, arguments);
    };
  }
  function quote(s) { s = s.replace(/\s+/g, " ").trim(); return "\"" + (s.length > 30 ? s.slice(0, 28) + "…" : s) + "\""; }
  function shown(e) { for (var x = e, o = 1; x && x !== doc; x = x.parentElement) { var s = w.getComputedStyle(x); o *= Number(s.opacity); if (s.display === "none" || s.visibility === "hidden" || o < 0.3) return false; } return true; }
  function scrolls(e) { for (var x = e.parentElement; x; x = x.parentElement) { var s = w.getComputedStyle(x); if ((/auto|scroll/.test(s.overflowY) || x === doc.documentElement && !/hidden|clip/.test(s.overflowY + w.getComputedStyle(doc.body).overflowY)) && x.scrollHeight > x.clientHeight + 4) return true; } return false; }
  function behind(e, r) {
    for (var x = e, tint = []; x; x = x.parentElement) { var s = w.getComputedStyle(x), c = color(s.backgroundColor); if (s.backgroundImage !== "none") return null; if (c && c[3] > 0.95) return tint.reduceRight(function (b, a) { return over(a, b); }, c); if (c && c[3] > 0.02) tint.push(c); if (x === doc.body || w.getComputedStyle(x).position === "fixed" || w.getComputedStyle(x).position === "absolute") { var under = canvases().find(function (k) { var q = k.getBoundingClientRect(); return !x.contains(k) || x === doc.body ? r.x >= q.x - 1 && r.right <= q.right + 1 && r.y >= q.y - 1 && r.bottom <= q.bottom + 1 : false; }); if (under) { var q = under.getBoundingClientRect(), kx = under.width / q.width, ky = under.height / q.height, m = mean(pixels(function (p) { p.drawImage(under, (r.x - q.x) * kx, (r.y - q.y) * ky, Math.max(1, r.width * kx), Math.max(1, r.height * ky), 0, 0, 24, 24); })); return m && tint.reduceRight(function (b, a) { return over(a, b); }, m); } } }
    return tint.reduceRight(function (b, a) { return over(a, b); }, [255, 255, 255, 1]);
  }
  /** Every text and button on the screen now: big enough, clear enough, and on the screen. */
  function read(at) {
    if (!doc.body) return;
    function text(s, what, why) { var k = what + s.replace(/\d+/g, "0"); if (toldText.has(k)) return; toldText.add(k); (bad[what] = bad[what] || []).push([s, why]); }
    var bad = {}, walk = doc.createTreeWalker(doc.body, w.NodeFilter.SHOW_TEXT), n, count = 0;
    while ((n = walk.nextNode()) && count++ < 400) {
      var e = n.parentElement, s = n.nodeValue.trim(); if (!WORDS.test(s) || !e || /^(SCRIPT|STYLE|NOSCRIPT|TITLE|OPTION)$/.test(e.tagName) || !shown(e)) continue;
      var range = doc.createRange(); range.selectNodeContents(n); var r = range.getBoundingClientRect(); if (r.width < 2 || r.height < 2) continue;
      var style = w.getComputedStyle(e), px = parseFloat(style.fontSize) * (e.offsetWidth ? e.getBoundingClientRect().width / e.offsetWidth : 1), off = r.x < -6 || r.right > w.innerWidth + 6 || r.y < -6 || r.bottom > w.innerHeight + 6;
      if (off) { if (!scrolls(e)) text(s, "off", ""); continue; }
      var top = doc.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2); if (style.pointerEvents !== "none" && top && !e.contains(top) && !top.contains(e)) continue;   // something is in front of it
      if (px < 11) text(s, "small", px);
      var back = style.textShadow === "none" && !parseFloat(style.webkitTextStrokeWidth) ? behind(e, r) : null, ink = back && color(style.color);
      if (back && ink && contrast(over(ink, back), back) < 2.5) text(s, "pale", "");
    }
    Array.from(doc.querySelectorAll("button,[role=button]")).slice(0, 40).forEach(function (b) {
      var q = b.getBoundingClientRect(), name = quote(b.textContent.trim() || b.getAttribute("aria-label") || b.id || "without a name"); if (!q.width || !shown(b)) return;
      if ((q.x + q.width / 2 < 0 || q.x + q.width / 2 > w.innerWidth || q.y + q.height / 2 < 0 || q.y + q.height / 2 > w.innerHeight) && !scrolls(b)) note("fix", "The button " + name + " is off the screen " + at + ".");
      else if (phone && Math.min(q.width, q.height) < 30) note("fix", "The button " + name + " is too small for a finger (" + Math.round(Math.min(q.width, q.height)) + " px; make it 48).");
    });
    texts.forEach(function (x) {
      var s = x.s;
      if (x.px < 10) text(s, "small", x.px);
      if (x.looks > 1 && x.best < 1.9 && !stroked.has(s)) text(s, "pale", "");
      if (x.wide) text(s, "off", "");
    });
    Object.keys(bad).forEach(function (k) {
      var l = bad[k], names = l.slice(0, 3).map(function (x) { return quote(x[0]); }).join(", ") + (l.length > 3 ? " and " + (l.length - 3) + " more" : ""), px = Math.round(Math.min.apply(null, l.map(function (x) { return x[1]; })));
      note("fix", (k === "small" ? "Too small to read " + at + " (" + px + " px; make it 14 or more): " : k === "pale" ? "Hard to read " + at + ", because the color is almost the color behind it: " : "Partly off the screen " + at + ": ") + names + ".");
    });
    texts.clear(); reads = 0;
  }

  // ---- playing
  var found = { fix: [], fine: [], unknown: [] }, help = null, rounds = 0, played = 0;
  function note(kind, text) { if (found[kind].indexOf(text) < 0 && found[kind].length < 12) found[kind].push(text); }
  w.MGPlay = function (h) { help = h && typeof h === "object" ? h : null; };
  /** What the game says about itself. A helper that breaks is something to mend, and not the game's end. */
  function ask(what, f, a) { try { return f.apply(help, a || []); } catch (e) { note("fix", "MGPlay: `" + what + "` broke: " + String(e && e.message).slice(0, 120)); return undefined; } }
  function see() { var s = ask("see", help.see) || {}; if (SCREENS.indexOf(s.screen) < 0) note("fix", "MGPlay: `see().screen` must be \"title\", \"play\", \"paused\", \"won\" or \"lost\", and was " + JSON.stringify(s.screen === undefined ? null : s.screen).slice(0, 30) + "."); Object.keys(s).forEach(function (k) { if (typeof s[k] === "number" && !isFinite(s[k])) note("fix", "`" + k.slice(0, 20) + "` is not a number any more while it is played: something is counted wrong."); }); return Object.assign({}, s); }
  var GO = /play|start|go\b|go on|again|next|ok\b|ready|retry|resume|continue|new game/i, NOT = /pause|mute|sound|music|menu|help|how|setting|sign|log ?in|log ?out|account|home|back|store|shop/i;
  function goButton() {
    var best = null, most = 0;
    doc.querySelectorAll("button,[role=button],a").forEach(function (b) {
      var q = b.getBoundingClientRect(), x = q.x + q.width / 2, y = q.y + q.height / 2, name = b.textContent + " " + (b.getAttribute("aria-label") || "") + b.id, top = q.width && doc.elementFromPoint(x, y);
      if (!top || b.disabled || !shown(b) || !(b.contains(top)) || NOT.test(name)) return;
      var n = q.width * q.height + (GO.test(name) ? 1e7 : 0); if (n > most) { most = n; best = { x: x, y: y, name: b.textContent.trim() }; }
    });
    return best;
  }
  /** From any screen into play, the way a player does it: the button, or a key, or a tap. */
  async function begin() {
    press(null);
    for (var i = 0; i < 6; i++) {
      if (see().screen === "play") { rounds = 0; return true; }
      var b = goButton(), mid = { x: w.innerWidth / 2, y: w.innerHeight / 2 };
      if (b) tap(b); else if (phone || i % 3 === 2) tap(mid); else { key(i % 3 ? " " : "Enter", true); await run(60); key(i % 3 ? " " : "Enter", false); }
      await run(i < 2 ? 700 : 1500, function () { return see().screen === "play"; });
    }
    if (see().screen === "play") { rounds = 0; return true; }
    return false;
  }
  function over_(s) { return s.screen === "won" || s.screen === "lost"; }
  /** One round, by whoever says what to press. */
  async function round(who, seconds) {
    var n = 0, last = null, still = 0, moved = drew, froze = false, from = t;
    await run(seconds * 1000, function () {
      last = see(); if (over_(last)) return true;
      if (last.screen === "play" && moved && !drew) { if (++still > 150) { froze = true; return true; } } else { still = 0; if (drew) moved = drew; }
      if (n++ % 4 === 0) press(who && last.screen === "play" ? ask(who, help[who]) : last.screen === "paused" ? null : {});
      return false;
    });
    press(null); played += t - from;
    if (froze) note("fix", "The game stops moving after about " + Math.max(1, Math.round((t - from) / 1000 - 2.5)) + " seconds, while it says it is being played.");
    if (last && over_(last)) { await run(1200); if (!rounds) note("fix", "A round ended and MGRounds.end() was not called."); read("when a round is over"); }
    return { screen: last && last.screen, score: Number(last && last.score) || 0, froze: froze, took: Math.round((t - from) / 1000) };
  }
  async function again() {
    if (await begin()) { note("fine", "After a round, another one starts."); return true; }
    note("fix", "It gets stuck when a round is over: the robot could not start another one."); return false;
  }
  async function controls() {
    var list = (Array.isArray(help.controls) ? help.controls : []).slice(0, 10).map(function (c) { return { c: c || {}, name: String((c && c.does) || "?").slice(0, 60), ok: false, idle: 0, tries: 0 }; }), todo;
    if (!list.length) { note("fix", "MGPlay: say in `controls` what each control does, so the robot can try them."); return true; }
    list = list.filter(function (x) {
      if (typeof x.c.then !== "function") { note("fix", "MGPlay: the control \"" + x.name + "\" needs `then: (a, b) => ...`."); return false; }
      if (phone && !x.c.touch) { note("fix", "There is no way to do this with a finger: " + x.name + "."); return false; }
      return phone || x.c.keys || x.c.touch;
    });
    for (var pass = 0; pass < 5 && (todo = list.filter(function (x) { return !x.ok; })).length; pass++) for (var i = 0; i < todo.length; i++) {
      var x = todo[i], ms = Math.max(50, Math.min(2000, Number(x.c.ms) || 300)), p = phone || !x.c.keys ? x.c.touch : null;
      if (see().screen !== "play" && !(await again())) return false;
      if (pass) { await run(300 + 300 * pass); if (see().screen !== "play") continue; }   // on ice, or in the air: wait until the last thing is over
      var a = see(); await run(ms); var b = see(), alone = !!ask("then", x.c.then, [a, b]);
      if (b.screen !== "play") continue;
      a = see(); press(x.c); await run(60);
      if (p && (p.dx || p.dy)) for (var k = 1, o = where(p); k <= 5 && o; k++) { if (fingers[0]) point(0, "move", o.x + (p.dx || 0) * k / 5, o.y + (p.dy || 0) * k / 5); await run(20); }
      if (p && (p.dx || p.dy) || x.c.tap) press(null);
      await run(ms); b = see(); press(null); var did = !!ask("then", x.c.then, [a, b]);
      // What also happens without pressing says nothing: then it is tried again.
      if (did && alone) x.alone = true; else { x.tries++; x.ok = did; }
      await run(200);
    }
    list.forEach(function (x) {
      if (x.ok) return;
      if (x.alone && x.tries < 2) note("unknown", "Whether this works, because it also happens when nothing is pressed: " + x.name + ".");
      else if (!x.tries) note("unknown", "Whether this works, because every round was over too soon: " + x.name + ".");
      else note("fix", (phone ? "With a finger, this does not work: " : "This control does not do what the game says: ") + x.name + ".");
    });
    var good = list.filter(function (x) { return x.ok; }).map(function (x) { return x.name; });
    if (good.length) note("fine", "These controls work: " + good.join(", ") + ".");
    return true;
  }
  async function withHelp() {
    if (typeof help.see !== "function") { note("fix", "MGPlay: `see` is missing."); return; }
    if (!(await begin())) { note("fix", "The game does not start: the robot pressed Play, Enter, Space and the middle of the screen."); return; }
    note("fine", "It starts.");
    await run(500); read("while playing");
    if (see().screen === "play") { var was = picture(); await run(300); if (help.moves !== false && drew && picture() === was) await run(1500); }
    var idle = await round(null, typeof help.lose === "function" ? 6 : 25), most = Math.max(10, Math.min(120, Number(help.seconds) || 60)), lost = idle.screen === "lost", best = null, i;
    if (idle.froze) return;
    if (idle.screen === "won") note("fix", "The game is won without pressing anything.");
    if (see().screen !== "play" && !(await again())) return;
    if (!(await controls())) return;
    if (typeof help.win !== "function") note("fix", "MGPlay: `win` is missing, so nobody could try to win.");
    else if (idle.screen !== "won") {
      for (i = 0; i < 4; i++) {
        // A round of its own: the one the controls were tried in is played to its end first, by a good player too.
        if (see().screen !== "play" && !(await again())) return;
        var r = await round("win", most); if (r.froze) return;
        if (!best || r.score > best.score) best = r;
        if (r.screen === "lost") lost = true;
        if (r.screen === "won" || (help.endless && (best.score > idle.score || !r.screen))) { best = r; break; }
        if (r.screen === "play") break;
      }
      if (help.endless) best.score > idle.score ? note("fine", "There is no end to win. A good player gets " + best.score + " points; one who does nothing gets " + idle.score + ".") : note("fix", "A good player gets no more points (" + best.score + ") than one who does nothing (" + idle.score + ").");
      else best.screen === "won" ? note("fine", "It can be won" + (best.took > 0 ? ", here in " + best.took + " seconds." : ".")) : note("fix", best.screen === "lost" ? "The robot could not win: it lost every time, playing as the game says a good player does." : "The robot could not win in " + most + " seconds, playing as the game says a good player does.");
    }
    if (!lost && typeof help.lose === "function") { if (see().screen !== "play" && !(await again())) return; lost = (await round("lose", most)).screen === "lost"; }
    if (lost) note("fine", "It can be lost."); else note("fix", typeof help.lose === "function" ? "It cannot be lost: the robot played as badly as it could." : "It is not lost by doing nothing. If it can be lost another way, say how in MGPlay `lose`.");
    if (see().screen !== "play") await again();
  }
  /** A game that says nothing about itself: press everything, and say plainly what that cannot tell. */
  async function without() {
    var first = picture(), b = goButton(), keys = ["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", " ", "a", "d", "w", "s"], changed = false, i;
    if (b && GO.test(b.name)) { tap(b); await run(900); if (picture() === first) { await run(1500); if (picture() === first) note("unknown", "Whether " + quote(b.name) + " does anything: the robot saw no change."); } else { note("fine", "It starts."); changed = true; } }
    else { key("Enter", true); await run(60); key("Enter", false); tap({ x: w.innerWidth / 2, y: w.innerHeight / 2 }); await run(900); }
    read("while playing");
    for (i = 0; i < 70 && !rounds && clock() - born < 14000; i++) {
      var g = i % 6 === 5 ? goButton() : null;
      if (g && GO.test(g.name)) tap(g); else press(phone || i % 4 === 3 ? { touch: { x: w.innerWidth * (0.1 + 0.8 * w.Math.random()), y: w.innerHeight * (0.2 + 0.75 * w.Math.random()) } } : { keys: [keys[Math.floor(w.Math.random() * keys.length)]] });
      await run(350); press(null); await run(60); if (i % 5 === 4 && picture() !== first) changed = true; played += 410;
    }
    if (!changed && !rounds && picture() === first) note("fix", "Nothing on the screen ever changed, whatever the robot pressed.");
    if (rounds) { note("fine", "A round was played to its end."); await run(1200); read("when a round is over"); }
    note("unknown", "Whether it can be won and lost, and whether each control does what the game says: the game has no MGPlay.");
  }
  async function play() {
    var R = w.MGRounds; if (R && R.end) { var end = R.end; R.end = function () { rounds++; return end.apply(this, arguments); }; }
    await new Promise(function (yes) { wait(yes, 900); }); ready = true;
    if (doc.body && !doc.body.innerText.trim() && !doc.querySelector("canvas,svg,img")) { note("fix", "The first screen is empty."); return; }
    await run(100); read("on the first screen");
    await (help ? withHelp() : without());
  }
  w.addEventListener("load", function () {
    play().catch(function (e) { note("unknown", e && e.message === "hidden" ? "Everything after that: the page was not on the screen, and then a browser stops games." : e && e.message === "late" ? "Everything after that: the robot ran out of time." : "Everything after that: the robot itself broke (" + String(e && e.message).slice(0, 80) + ")."); })
      .then(function () { w.parent.postMessage({ mgStudio: 1, kind: "played", found: found, seconds: Math.round(played / 1000), took: Math.round(clock() - born) }, "*"); });
  });
})(window);
