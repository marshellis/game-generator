/* mg.playTogether(), the page's side: the screens to make a room or join one with a code, and the line to our server (rooms.js in
 * marshellis/rocket-arena-server). docs/online-rooms.md. The game never talks to the server and never sees the code; it gets who is in the
 * room, and may send numbers, true, false, null, and the words its game.json lists: so no game, whoever made it, can be used to write to a
 * child. What comes in is held to the same list, whatever was sent.
 *   var rooms = MGTogether({ frame, game, version: function () {}, together: { max, words }, pass: function () {} (a game pass, or null), to: "*" });
 *   rooms.open() -> { me, host, players, max } | null     rooms.send(m)     rooms.leave()
 */
(function (root) {
  "use strict";
  var doc = root.document, LOCAL = /^(localhost|127\.0\.0\.1)$/.test(root.location.hostname);
  var URL_ = (LOCAL && root.MG_ROOMS) || "wss://rocket-arena-server.fly.dev/room";
  // The look of the site's own screens over a game (marshellis.js, docs/look.md).
  var CSS = ".mgt{position:fixed;inset:0;background:rgba(8,12,35,.86);z-index:99999;display:flex;padding:16px;overflow:auto;font-family:'Atkinson Next',system-ui,sans-serif;color:#17245c;font-size:17px;line-height:1.45}" +
    ".mgt>div{margin:auto;background:#fff;border:2px solid #17245c;border-radius:14px 14px 6px 6px;box-shadow:0 6px 0 #0c1438;padding:24px;width:min(100%,420px);text-align:center;box-sizing:border-box}.mgt h2{margin:0 0 8px;font:800 26px/1.2 Grandstander,'Atkinson Next',system-ui,sans-serif}.mgt p{margin:8px 0}.mgt [role=alert]{color:#a8201a;font-weight:700}" +
    ".mgt button{display:block;box-sizing:border-box;width:100%;min-height:52px;margin-top:16px;font:inherit;font-size:18px;font-weight:700;border:2px solid #6b7bbd;border-radius:10px 10px 4px 4px;background:transparent;color:#17245c;cursor:pointer}.mgt button:hover{background:#e6ebfb}.mgt .go{background:#ffd23f;border-color:#17245c;box-shadow:0 4px 0 #17245c}.mgt .go:hover{background:#ffe070}.mgt button:disabled{opacity:.55;cursor:default}" +
    ".mgt button:focus-visible,.mgt input:focus-visible{outline:3px solid #17245c;outline-offset:3px}.mgt .code{font:800 44px/1.2 ui-monospace,monospace;letter-spacing:.14em;margin:12px 0;padding:8px;background:#e6ebfb;border-radius:8px;user-select:all}" +
    ".mgt input{box-sizing:border-box;width:100%;margin-top:4px;padding:10px;font:800 32px ui-monospace,monospace;letter-spacing:.14em;text-align:center;text-transform:uppercase;border:2px solid #6b7bbd;border-radius:8px;background:#fff;color:#17245c}.mgt label{display:block;margin-top:8px;font-weight:700}.mgt ul{list-style:none;margin:8px 0;padding:0}.mgt li{padding:4px 0;font-weight:700}";
  var WHY = {
    "no-room": "There is no room with that code. Look at it again, letter by letter.", "other-version": "One of you has an older version of this game. Both load the page again, then try once more.",
    started: "That game has started already. Ask your friend to make a new room.", full: "That room is full.", busy: "Too many people are playing right now. Try again in a few minutes.",
    "too-long": "Nobody started the game, so the room closed.", time: "That is all the play time for today.", net: "We could not reach the game server. Check your connection and try again.",
  };
  function el(tag, props) { var e = doc.createElement(tag); for (var k in props) if (k.slice(0, 5) === "aria-" || k === "role") e.setAttribute(k, props[k]); else e[k] = props[k]; for (var i = 2; i < arguments.length; i++) if (arguments[i]) e.append(arguments[i]); return e; }

  function plain(v) { var p = Object.getPrototypeOf(v); return p === null || Object.getPrototypeOf(p) === null; }   // no Date, Map or the like
  /** What may travel between players: null, or why not. */
  function wrong(v, words, deep) {
    if (v === null || v === true || v === false) return null;
    if (typeof v === "number") return isFinite(v) ? null : "a number that is not one";
    if (typeof v === "string") return words.indexOf(v) >= 0 ? null : '"' + v.slice(0, 24) + '" is not in "words" of "together" in game.json';
    if (typeof v !== "object" || deep > 5 || !(Array.isArray(v) || plain(v))) return "only numbers, true, false, null, words from the list, and lists or objects of them";
    var keys = Array.isArray(v) ? null : Object.keys(v), n = keys ? keys.length : v.length, i, bad;
    for (i = 0; i < n; i++) {
      if (keys && keys[i].length > 2 && words.indexOf(keys[i]) < 0) return 'the key "' + keys[i].slice(0, 24) + '" is longer than 2 letters and not in "words" of "together" in game.json';
      if ((bad = wrong(v[keys ? keys[i] : i], words, deep + 1))) return bad;
    }
    return null;
  }

  function MGTogether(o) {
    var ws = null, box = null, state = null, answer = null, renewal = 0, words = o.together.words || [];
    function tell(kind, more) { if (o.frame.contentWindow) o.frame.contentWindow.postMessage(Object.assign({ mg: 1, room: kind }, more), o.to || "*"); }
    function close() { if (box) { box.remove(); box = null; root.removeEventListener("keydown", keys, true); } }
    function keys(e) { if (e.key === "Escape") { e.stopPropagation(); e.preventDefault(); stop(); } }
    /** Everything ends: the screen, the line, and the question the game is waiting on. */
    function stop(why) {
      var was = state, s = ws, a = answer; state = null; ws = null; answer = null; root.clearTimeout(renewal); o.frame.removeEventListener("load", gone); close();
      if (s) { s.onclose = s.onmessage = null; s.close(); }
      if (a) { a(null); try { o.frame.focus(); } catch (e) { /* gone */ } } else if (was) tell("closed", { why: why || "left" });
    }
    function gone() { state = null; stop(); }      // another game, or none, is in the frame now
    function screen(title) {
      if (!doc.getElementById("mgt-css")) doc.head.append(el("style", { id: "mgt-css", textContent: CSS }));
      if (!box) { box = el("div", { className: "mgt", role: "dialog", "aria-modal": "true", "aria-label": "Play with friends" }); doc.body.append(box); root.addEventListener("keydown", keys, true); }
      var card = el("div", {}, el("h2", { textContent: title })); for (var i = 1; i < arguments.length; i++) if (arguments[i]) card.append(arguments[i]);
      box.replaceChildren(card); var first = card.querySelector("input,button:not(:disabled)"); if (first) first.focus(); return card;
    }
    var cancel = function (t) { return el("button", { type: "button", textContent: t || "Cancel", onclick: function () { stop(); } }); };
    function start(said) {
      screen("Play with friends", said && el("p", { role: "alert", textContent: said }), el("p", { textContent: "One of you makes a room and tells the others its code." }),
        el("button", { type: "button", className: "go", textContent: "Make a room", onclick: function () { dial(null); } }), el("button", { type: "button", textContent: "I have a code", onclick: function () { ask(); } }), cancel());
    }
    function ask(said, had) {
      var input = el("input", { value: had || "", maxLength: 7, autocomplete: "off", spellcheck: false, autocapitalize: "characters", inputMode: "text" });
      var form = el("form", {}, el("label", {}, "The code of the room", input), el("p", { role: "alert", textContent: said || "" }), el("button", { className: "go", textContent: "Join" }), cancel());
      form.onsubmit = function (e) { e.preventDefault(); var c = input.value.toUpperCase().replace(/[^A-Z0-9]/g, ""); if (c.length !== 5) { form.querySelector("[role=alert]").textContent = "A code has 5 letters and numbers."; input.focus(); return; } dial(c); };
      screen("Join a room", form);
    }
    function lobby(m) {
      var host = m.host === state.n, alone = m.players.length < 2, list = el("ul", {}), nameOf = function (n) { var p = m.players.filter(function (x) { return x.n === n; })[0]; return p ? p.name : "your friend"; };
      m.players.forEach(function (p) { list.append(el("li", { textContent: p.name + (p.n === state.n ? " (you)" : "") })); });
      var go = host && el("button", { type: "button", className: "go", textContent: "Start", disabled: alone, onclick: function () { say({ k: "go" }); } });
      screen(host ? "Your room" : "You are in", host && el("p", { textContent: "Tell your friends this code. They open this game too, and press \u201cI have a code\u201d." }), host && el("div", { className: "code", textContent: state.code }),
        el("p", { role: "status", textContent: host ? (alone ? "Waiting for your friends." : m.players.length + " of " + state.max + " are here.") : "Waiting for " + nameOf(m.host) + " to start." }), list, go, cancel("Leave"));
    }
    function say(m) { if (ws && ws.readyState === 1) ws.send(JSON.stringify(m)); }
    function renew(exp) { root.clearTimeout(renewal); if (exp) renewal = root.setTimeout(function () { Promise.resolve(o.pass()).then(function (p) { if (p && p.pass) { say({ k: "renew", pass: p.pass }); renew(p.exp); } }); }, Math.max(5000, exp * 1000 - Date.now() - 45000)); }
    function dial(code) {
      screen("One moment", el("p", { role: "status", textContent: "Calling the game server." }), cancel());
      var mine = answer;
      Promise.resolve(o.pass()).then(function (p) {
        if (answer !== mine || !mine) return;
        if (p && p.noTime) return start(WHY.time);
        var q = new URLSearchParams({ g: o.game, v: o.version() }); if (code) q.set("code", code); else q.set("max", o.together.max); if (p && p.pass) q.set("pass", p.pass);
        var s = ws = new root.WebSocket(URL_ + "?" + q), why = null;
        s.onmessage = function (ev) {
          var m; try { m = JSON.parse(ev.data); } catch (e) { return; }
          if (m.k === "no") why = m.why;
          else if (m.type === "timeup") why = "time";
          else if (m.k === "in") { state = { n: m.n, code: m.code, max: m.max, on: false }; renew(p && p.exp); lobby(m); }
          else if (!state) return;
          else if (m.k === "players") { if (state.on) tell("players", { host: m.host === state.n, players: m.players }); else lobby(m); }
          else if (m.k === "go") { state.on = true; close(); var a = answer; answer = null; o.frame.addEventListener("load", gone); if (a) a({ me: state.n, host: m.host === state.n, players: m.players, max: state.max }); try { o.frame.focus(); } catch (e) { /* gone */ } }
          else if (m.k === "m" && state.on && !wrong(m.d, words, 0)) tell("message", { data: m.d, from: m.from });
        };
        s.onclose = function () {
          if (ws !== s) return; ws = null; var on = state && state.on; root.clearTimeout(renewal);
          if (on) return stop(why === "time" ? "time" : "net");
          state = null; if (code && why !== "time") ask(WHY[why] || WHY.net, code); else start(WHY[why] || WHY.net);
        };
      });
    }
    return {
      open: function () { stop(); return new Promise(function (yes) { answer = yes; start(); }); },
      send: function (m) { if (!state || !state.on) return; var bad = wrong(m.data, words, 0) || (JSON.stringify(m.data).length > 3500 ? "too big: 3,500 characters at most" : null); if (bad) return tell("refused", { why: bad }); say(m.to === undefined ? { k: "m", d: m.data } : { k: "m", d: m.data, to: m.to }); },
      leave: function () { stop(); },
    };
  }
  MGTogether._wrong = wrong;
  root.MGTogether = MGTogether;
})(typeof window !== "undefined" ? window : globalThis);
