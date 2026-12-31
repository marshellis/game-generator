/* Marshellis game SDK - one shared account + leaderboard for every arcade game.
 *
 *   <div id="mg-chip"></div> <div id="mg-account"></div> <div id="mg-board"></div>
 *   <script src="/arcade/_sdk/marshellis.js"></script>
 *   const mg = Marshellis.init({ game: "flappy", chip: "#mg-chip", account: "#mg-account",
 *                                board: "#mg-board", onChange: (me) => {} });
 *   mg.who()                -> { username, avatar, avatarColor } | null  (null = guest)
 *   await mg.submitScore(n) -> { best } | null     (guests: no-op, keep best on the device)
 *   await mg.submitScore(n, "<game>-race")          optional sub-board: must be your game slug or start with "<slug>-"
 *   mg.refreshBoard([board])
 *   await mg.top([board])   -> the ten best as [{ rank, username, score }] for a game that draws its own board, or null (no answer)
 *   await mg.gate()         -> true when allowed to start a round (shows learning breaks / time-up screens)
 *   await mg.askQuestion({ subject })   -> one question as part of play (a power-up, a door):
 *       { asked: true, correct, earnedSec } or { asked: false } (a guest, no question left, asked too soon). `subject` is optional:
 *       math, logic, language, science or spatial. Open the door on { asked: false }: not everybody can be asked.
 *   await mg.account()      -> the page shows its sign-in screen (or "Log out"); resolves with who is playing now. For your own "Sign in" button.
 *   await mg.save(value) / await mg.load()   a small notebook per game and player (JSON, 64 KB). The page keeps it in this browser and,
 *       for a child in a family, with their account, so the phone app or another device goes on from the same place. Call load() once, at the start.
 *   mg.startPlaying() / await mg.roundEnded()   -> play clock + round counting for parent time limits
 *   await mg.playTogether() -> a room with friends, or null (they pressed Cancel, or nobody can play online here). The page shows the screens: make
 *       a room, or join with a code. Your game.json says "together": { "max": 4, "words": ["jump"] } and "players": { ..., "online": true }.
 *       room.me (your number), room.host (true for one of you: let that one decide things), room.players [{ n, name }], room.send(data[, to]),
 *       room.on("message", (data, from) => {}), room.on("players", (players) => {}) when somebody left, room.on("closed", () => {}), room.leave().
 *       `data`: numbers, true, false, null, words from the list, and lists or objects of them (keys of 1 or 2 letters, or from the list). 20 a second.
 *   await mg.getPass(room)  -> { pass, exp } | { noTime: true } (403: no play time left) | null (guest / error)
 *       a signed pass for your multiplayer server (see docs/game-pass.md): put it on the ws URL as ?pass=<token>.
 *       Over a long-lived socket send {"type":"renew","pass":<fresh>} and call getPass again about every
 *       10 minutes (a pass lasts 15), or the server ends the session with {"type":"timeup"} + close 4003.
 *   opts.boards / opts.rooms / opts.board: host page only - what the game's game.json declares, and its main board
 *   opts.picker: mount point for the "Who's playing?" profile picker (phone-handoff)
 *
 * Host metering: the arcade wrapper page (outside the game's iframe) calls init({ host: true }). It owns
 * the gate and the play clock, so time limits hold even for a game that never calls the SDK. A game that
 * does call gate()/startPlaying()/roundEnded() is routed to the host's single clock (no double counting). With `waits: true` the clock
 * stands still until the page has opened its own gate: a page that shows a cover first counts nothing before Play.
 *
 * Games never implement sign-in themselves. All calls degrade silently: gameplay never
 * depends on the network. Same-origin only (the arcade iframe keeps allow-same-origin).
 * Every element is optional - omit a mount point and that piece is not drawn.
 */
(function (root) {
  "use strict";
  var AVATARS = ["🦊","🐼","🐯","🦁","🐸","🐵","🐙","🦄","🐶","🐱","🐧","🐝","🦖","🐢","🦉","🐳"];
  var DEFAULT_COLOR = "#fde68a";
  var USER_RE = /^[a-z0-9_-]{3,20}$/;
  var PIN_RE = /^[0-9]{4,8}$/;

  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }
  function validate(username, pin) {
    var u = String(username || "").trim().toLowerCase(), p = String(pin || "").trim();
    if (!USER_RE.test(u)) return { error: "Username: 3–20 letters, numbers, - or _." };
    if (!PIN_RE.test(p)) return { error: "PIN must be 4–8 digits." };
    return { u: u, p: p };
  }

  var CSS = ".mg-box{background:#1e293b;border-radius:12px;padding:14px;color:#e2e8f0;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif}" +
    ".mg-title{font-size:14px;font-weight:600;color:#93c5fd;margin-bottom:10px;display:flex;justify-content:space-between}" +
    ".mg-row{display:flex;gap:8px;margin-bottom:8px}" +
    ".mg-form{text-align:left}.mg-form label{display:block;font-size:16px;font-weight:700;margin-top:12px}.mg-form input{display:block;box-sizing:border-box;width:100%;min-height:48px;margin-top:4px;padding:8px 12px;font-size:17px;border:2px solid #6b7bbd;border-radius:8px;background:#fff;color:#17245c}" +
    ".mg-btns button{flex:1;font:inherit;font-size:15px;border:0;border-radius:9px;padding:11px;cursor:pointer}" +
    ".mg-login{background:#334155;color:#e2e8f0}.mg-create{background:#f9d71c;color:#1c2530;font-weight:600}" +
    ".mg-msg{min-height:17px;font-size:13px;margin-top:8px}.mg-msg.err{color:#ff8a7a}.mg-msg.ok{color:#8fe388}.mg-msg.busy{color:#94a3b8}" +
    ".mg-note{font-size:12px;color:#64748b;margin-top:8px}" +
    ".mg-chip{display:flex;align-items:center;gap:8px;font-size:14px;color:#e2e8f0}" +
    ".mg-av{display:inline-flex;align-items:center;justify-content:center;width:28px;height:28px;border-radius:9999px;font-size:16px}" +
    ".mg-chip button{margin-left:auto;font:inherit;font-size:12px;background:#334155;color:#e2e8f0;border:0;border-radius:8px;padding:5px 9px;cursor:pointer}" +
    ".mg-board ol{list-style:none;margin:0;padding:0}" +
    ".mg-board li{display:flex;gap:10px;padding:5px 0;font-size:14px;border-top:1px solid rgba(255,255,255,.06)}.mg-board li:first-child{border-top:0}" +
    ".mg-rk{width:22px;color:#64748b}.mg-nm{flex:1}.mg-sc{color:#f9d71c;font-weight:700}.mg-board li.me .mg-nm::after{content:' (you)';color:#93c5fd;font-size:12px}.mg-empty{color:#64748b;font-size:13px}" +
    ".mg-pick{display:flex;flex-wrap:wrap;gap:10px;align-items:center}.mg-pick button{min-height:48px;background:#17245c;border:2px solid #6b7bbd;border-radius:10px 10px 4px 4px;color:#fff;padding:6px 14px;font:inherit;font-size:16px;font-weight:700;cursor:pointer;display:flex;gap:8px;align-items:center}.mg-pick button:hover{background:#26367f}" +
    // The screens over a game are the site's own: its look (docs/look.md), in plain values because this file also runs where the site's styles are not.
    ".mg-ov{position:fixed;inset:0;background:rgba(8,12,35,.86);z-index:99999;display:flex;padding:16px;overflow:auto;font-family:'Atkinson Next',system-ui,-apple-system,'Segoe UI',Helvetica,Arial,sans-serif;color:#17245c;font-size:17px;line-height:1.45}" +
    ".mg-card{margin:auto;box-sizing:border-box;background:#fff;border:2px solid #17245c;border-radius:14px 14px 6px 6px;box-shadow:0 6px 0 #0c1438;padding:24px;width:min(100%,420px);text-align:center}" +
    ".mg-card :focus-visible{outline:3px solid #17245c;outline-offset:3px}" +
    ".mg-q{font:800 26px/1.25 Grandstander,'Atkinson Next',system-ui,sans-serif;margin:12px 0;overflow-wrap:anywhere}.mg-ch{display:grid;grid-template-columns:1fr 1fr;gap:12px}" +
    ".mg-ch button,.mg-card .mg-go{box-sizing:border-box;min-height:52px;font:inherit;font-size:18px;font-weight:700;line-height:1.25;padding:10px 14px;border:2px solid #6b7bbd;border-radius:10px 10px 4px 4px;background:#fff;color:#17245c;cursor:pointer}.mg-ch button{font-size:20px;overflow-wrap:anywhere}.mg-ch button:hover,.mg-card .mg-quiet:hover{background:#e6ebfb}" +
    ".mg-ch button.ok{background:#0d6244;border-color:#0d6244;color:#fff}.mg-ch button.bad{background:#a8201a;border-color:#a8201a;color:#fff}.mg-card .mg-go{display:flex;align-items:center;justify-content:center;flex-wrap:wrap;gap:0 8px;width:100%;margin-top:16px;text-decoration:none}.mg-card .mg-go:not(.mg-quiet){background:#ffd23f;border-color:#17245c;box-shadow:0 4px 0 #17245c}.mg-card .mg-go:not(.mg-quiet):hover{background:#ffe070}.mg-card .mg-go:disabled{opacity:.55;cursor:default}" +
    ".mg-sub{color:#46527f;font-size:17px}.mg-how{margin-top:16px;text-align:left}.mg-how b{color:#0d6244}.mg-card .mg-msg{min-height:0;font-size:16px;font-weight:700}.mg-card .mg-msg.err{color:#a8201a}" +
    ".mg-ch.long{grid-template-columns:1fr}.mg-ch.long button{font-size:18px}.mg-goal{color:#46527f;font-size:16px;margin-top:4px}.mg-pickone .mg-goal{display:block;font-size:15px}" +
    ".mg-say{min-height:44px;font:inherit;font-size:16px;font-weight:700;background:none;border:2px solid #6b7bbd;border-radius:10px 10px 4px 4px;color:#17245c;padding:4px 14px;margin:8px 0 4px;cursor:pointer}.mg-party{font-size:64px;line-height:1.1;margin:6px 0}" +
    "@media (prefers-reduced-motion:no-preference){.mg-party{animation:mg-pop .6s cubic-bezier(.2,.9,.3,1.6)}.mg-bit{position:absolute;top:-30px;font-size:24px;animation:mg-fall linear forwards}}" +
    "@media (prefers-reduced-motion:reduce){.mg-bit{display:none}}@keyframes mg-pop{from{transform:scale(.2)}to{transform:scale(1)}}@keyframes mg-fall{to{transform:translateY(110vh) rotate(360deg)}}";

  // A board is the game slug itself or "<slug>-<name>"; "nexusx" and "nexus_" are other games' names.
  function boardAllowed(game, b) {
    return typeof game === "string" && typeof b === "string" && /^[a-z0-9-]{1,40}$/.test(b) && (b === game || b.indexOf(game + "-") === 0 && b.length > game.length + 1);
  }

  // A game that throws on the isolated origin tells its host page "it crashed", once per load and nothing more: the page counts
  // crashes per game. Never what the error said.
  function reportCrash() {
    var told = false, blocked = false;
    root.addEventListener("error", function (ev) {
      if (told || !ev || !ev.error || /ResizeObserver/.test(String(ev.message))) return;
      told = true;
      try { root.parent.postMessage({ mg: 1, type: "crash" }, "*"); } catch (e) { /* nobody to tell */ }
    });
    // The same for something its game.json does not allow (an outside address): that it happened, never what it was.
    root.document.addEventListener("securitypolicyviolation", function () {
      if (blocked) return;
      blocked = true;
      try { root.parent.postMessage({ mg: 1, type: "blocked" }, "*"); } catch (e) { /* nobody to tell */ }
    });
  }
  try { if (root.document && root.parent && root.parent !== root) reportCrash(); } catch (e) { /* not a window */ }

  function init(opts) {
    var doc = root.document, game = opts.game, me = null;
    var $ = function (sel) { return sel ? doc.querySelector(sel) : null; };
    var chipEl = $(opts.chip), accEl = $(opts.account), boardEl = $(opts.board);
    if (!doc.getElementById("mg-sdk-css")) { var st = doc.createElement("style"); st.id = "mg-sdk-css"; st.textContent = CSS; doc.head.appendChild(st); }   // once per page, however many inits

    // ---- cross-origin mode: the game runs on the isolated arcade origin (no cookies, no site access).
    // Every platform call is then relayed through the wrapper page, which only forwards an allowlist.
    var framed = (function () {
      try { return root.parent && root.parent !== root && root.parent.location.origin !== root.location.origin; }
      catch (e) { return root.parent !== root; } // reading a cross-origin parent's location throws
    })();
    var seq = 0, pending = {};
    if (framed) {
      root.addEventListener("message", function (ev) {
        var m = ev.data;
        if (ev.source !== root.parent || !m || m.mg !== 1) return;
        if (m.room) return hearRoom(m);
        if (!pending[m.id]) return;
        var done = pending[m.id]; delete pending[m.id]; done(m);
      });
    }
    function rpc(type, payload) {
      return new Promise(function (resolve) {
        var id = ++seq; pending[id] = resolve;
        root.parent.postMessage(Object.assign({ mg: 1, id: id, type: type }, payload), "*");
        // "gate", "ask", "account", "load" and "together" may wait for a person (a brain break takes as long as it takes; "which game do you want?"): only the machine-speed calls time out.
        if (type !== "gate" && type !== "ask" && type !== "account" && type !== "load" && type !== "together") root.setTimeout(function () { if (pending[id]) { delete pending[id]; resolve(null); } }, 45000);
      });
    }
    function api(path, o) {
      if (framed) {
        return rpc("api", { method: (o && o.method) || "GET", path: path, body: o && o.body ? JSON.parse(o.body) : undefined }).then(function (m) {
          return m && m.ok !== false && m.status ? { ok: m.status < 400, status: m.status, json: function () { return Promise.resolve(m.json); } } : null;
        });
      }
      try {
        var h = o && o.body ? { "content-type": "application/json" } : undefined;
        return root.fetch(path, Object.assign({ credentials: "same-origin", headers: h }, o));
      } catch (e) { return Promise.resolve(null); }
    }
    function safe(p) { return p.catch(function () { return null; }); }

    // ---- chip + account. The page draws the sign-in screen, never the game: a game only says "the player pressed Sign in".
    if (accEl) {
      accEl.innerHTML = '<div class="mg-box"><div class="mg-title">Join the leaderboard <span style="font-weight:400;color:#94a3b8">free · username + PIN · no email</span></div>' +
        '<div class="mg-row mg-btns"><button class="mg-create">Sign in</button></div>' +
        '<div class="mg-note">No account needed: you can keep playing as a guest. Your best is saved on this device.</div></div>';
      accEl.querySelector("button").onclick = accountOrHost;
    }
    function render() {
      // A guest is a first-class player: say so, and keep sign-up one tap away instead of in the way.
      if (accEl) accEl.hidden = !!me || !!chipEl;       // with a chip, the chip has the button
      if (!chipEl) return;
      if (!me) {
        chipEl.innerHTML = '<div class="mg-chip"><span class="mg-av" style="background:' + DEFAULT_COLOR + '">\ud83d\udc64</span>Playing as <b>Guest</b><button>Sign in</button></div>';
        chipEl.querySelector("button").onclick = accountOrHost;
        return;
      }
      chipEl.innerHTML = '<div class="mg-chip"><span class="mg-av" style="background:' + esc(me.avatarColor || DEFAULT_COLOR) + '">' +
        esc(me.avatar || AVATARS[0]) + "</span>Playing as <b>" + esc(me.username) + '</b><button>Log out</button></div>';
      chipEl.querySelector("button").onclick = accountOrHost;
    }
    function changed() { render(); refreshBoard(); if (opts.onChange) opts.onChange(me); }

    /** Our own sign-in screen, over the game. Signed out: username and PIN. Signed in: who is playing, and "Log out". Resolves with whoever
     *  is signed in when it closes. A game can ask for it (mg.account()); it cannot fill it in, read it or answer it. */
    var signing = null, lastSigning = 0;
    function account(fromGame) {
      if (signing) return signing;
      if (gating || asking) return Promise.resolve(me);
      if (fromGame) {            // only right after a real tap or key, and never again and again
        var ua = root.navigator && root.navigator.userActivation;
        if ((ua && !ua.isActive) || Date.now() - lastSigning < 1500) return Promise.resolve(me);
      }
      function done() { signing = null; try { if (opts.frame) opts.frame.focus(); } catch (e) { /* gone */ } }
      signing = new Promise(function (res) {
        var ov = overlay(me
          ? '<div class="mg-q">Playing as ' + esc(me.username) + '</div><button class="mg-go" data-close>Keep playing</button><button class="mg-go mg-quiet" data-out>Log out</button>'
          : '<div class="mg-q" style="margin-top:0">Sign in</div><div class="mg-sub">You do not need an account to play. An account saves your scores.</div><a class="mg-go" href="/join" target="_top">Did a grown-up add you? Join your family</a><form class="mg-form">' +
            '<label>Username<input class="mg-u" type="text" maxlength="20" autocomplete="username" autocapitalize="off" spellcheck="false"></label>' +
            '<label>PIN (4 to 8 numbers)<input class="mg-p" type="password" inputmode="numeric" maxlength="8" autocomplete="off" data-1p-ignore></label>' +
            '<div class="mg-msg err" role="alert"></div><button class="mg-go mg-login" type="submit">Sign in</button></form>' +
            '<a class="mg-go mg-quiet" href="/join#ask" target="_top">New here? Ask my grown-up</a><button class="mg-go mg-quiet" data-close>Keep playing</button>');
        var card = ov.firstChild, form = card.querySelector("form");
        card.setAttribute("role", "dialog"); card.setAttribute("aria-modal", "true"); card.setAttribute("aria-label", me ? "Your account" : "Sign in");
        function close(who) { ov.remove(); res(who); }
        card.querySelector("[data-close]").onclick = function () { close(me); };
        ov.addEventListener("keydown", function (e) { if (e.key === "Escape") { e.stopPropagation(); close(me); } });
        (card.querySelector("input") || card.querySelector("button")).focus();
        if (!form) { card.querySelector("[data-out]").onclick = async function () { await safe(api("/api/auth/logout", { method: "POST" })); close(null); }; return; }
        form.onsubmit = async function (e) {
          e.preventDefault();
          var msg = card.querySelector(".mg-msg"), btn = card.querySelector(".mg-login"), v = validate(card.querySelector(".mg-u").value, card.querySelector(".mg-p").value);
          msg.textContent = v.error || ""; if (v.error) return;
          btn.disabled = true;
          var r = await safe(api("/api/auth/login", { method: "POST", body: JSON.stringify({ username: v.u, pin: v.p }) }));
          btn.disabled = false;
          if (r && r.ok) return close(await r.json());
          msg.textContent = !r ? "Network error. Try again." : r.status === 429 ? "Too many tries. Wait a few minutes." : "Wrong username or PIN.";
        };
      });
      signing.then(done, done);
      return signing.then(function (who) {
        if ((who && who.username) === (me && me.username)) { lastSigning = Date.now(); return me; }      // sent away: do not come straight back
        var wasGuest = !me; me = who; render(); refreshBoard(); loadPicker();
        if (opts.onChange) opts.onChange(me, { joined: wasGuest && !!me && !!fromGame });     // joined: the guest who was playing is still the one playing
        return me;
      });
    }
    /** Whoever draws: the page around the game when there is one. Resolves with { username, avatar, avatarColor } or null (a guest). */
    async function accountOrHost() {
      var h = hostApi(); if (!h) return account(false);
      if (!h.account) return me;
      var who = await h.account();
      if ((who && who.username) !== (me && me.username)) { me = who; changed(); }
      return me;
    }

    async function load() {
      var r = await safe(api("/api/me"));
      me = r && r.ok ? await r.json() : null;
      changed();
    }

    // ---- scores + leaderboard
    // A game may use its own slug or "<slug>-<name>" sub-boards; anything else is refused (no request is sent).
    function boardOk(b) { return boardAllowed(game, b); }
    var mainBoard = opts.board || game;      // the board "score to beat" is about
    // The page around the game may offer it as "score to beat" (opts.onScore). Shown on this device only; nothing is sent to the site.
    function tellScore(n, board) {
      if (typeof n !== "number" || !isFinite(n)) return;
      if (framed) return root.parent.postMessage({ mg: 1, type: "score", score: n, board: board }, "*");
      try { var h = root.parent && root.parent !== root && root.parent.__mgHost; if (h && h.score) h.score(n, board); } catch (e) { /* no host */ }
    }
    function hostScore(n, board) { if (opts.onScore && (board === undefined || board === mainBoard) && typeof n === "number" && Math.floor(n) === n && n > 0 && n <= 1e9) opts.onScore(n); }
    async function submitScore(score, board) {
      var b = board == null ? game : board;
      if (!boardOk(b)) return null;
      tellScore(score, b);        // a guest has a score to share too
      if (!me) return null;
      var r = await safe(api("/api/scores", { method: "POST", body: JSON.stringify({ game: b, score: score }) }));
      var out = r && r.ok ? await r.json() : null;
      refreshBoard(b);
      return out;
    }
    /** The ten best of a board as [{ rank, username, score }], for a game that draws its own. null: no answer (or not this game's board). */
    async function topScores(board) {
      var b = board == null ? game : board;
      if (!boardOk(b)) return null;
      var r = await safe(api("/api/leaderboard?game=" + encodeURIComponent(b) + "&limit=10"));
      if (!r || !r.ok) return null;
      return (await r.json()).top || [];
    }
    async function refreshBoard(board) {
      if (!boardEl) return;
      var top = await topScores(board);
      if (!top) return;
      var rows = top.length ? top.map(function (row) {
        return "<li" + (me && row.username === me.username ? ' class="me"' : "") + '><span class="mg-rk">' + row.rank +
          '</span><span class="mg-nm">' + esc(row.username) + '</span><span class="mg-sc">' + row.score + "</span></li>";
      }).join("") : '<li class="mg-empty">No scores yet — be the first!</li>';
      boardEl.innerHTML = '<div class="mg-box mg-board"><div class="mg-title"><span>Global leaderboard</span><span style="color:#5dcaa5">● live</span></div><ol>' + rows + "</ol></div>";
    }

    // ---- saves: a game's own small notebook, one per game and player, and the only storage an isolated game has. The page keeps it in this
    // browser first, so it works without a network. For a child in a family it also goes to their account (lib/family/saves.ts), and what is
    // there comes back when the game asks for its save. `mg-save-rev:` remembers which save of the account this browser's one follows.
    var SAVE_MAX = 65536;
    var online = null, sending = null, busy = false, apart = false;       // online: a promise for the player `online.who`. apart: another device went on without this one
    function saveKey(kind) { return "mg-save" + (kind || "") + ":" + (opts.saves || game) + ":" + (me ? me.username : ""); }
    function kept(kind) { try { return root.localStorage.getItem(saveKey(kind)); } catch (e) { return null; } }
    function keep(kind, v) { try { root.localStorage.setItem(saveKey(kind), v); return true; } catch (e) { return false; } }
    function follows() { var n = Number(kept("-rev")); return n > 0 ? n : 0; }          // 0: this browser's save was never in step with the account
    /** Two devices went on without each other: the player knows which one they want. */
    function whichSave(there) {
      function when(ms) { try { return new Date(ms).toLocaleString([], { weekday: "long", hour: "numeric", minute: "2-digit" }); } catch (e) { return ""; } }
      return new Promise(function (res) {
        var ov = overlay('<div class="mg-q" style="margin-top:0">Which game do you want?</div><div class="mg-sub">You played on two devices. Pick the one to go on with. The other one is gone after that.</div>' +
          '<button class="mg-go" data-pick="there">The one from my other device<br><small>' + esc(when(there.rev)) + '</small></button><button class="mg-go mg-quiet" data-pick="here">The one on this device</button>');
        ov.firstChild.setAttribute("role", "dialog"); ov.firstChild.setAttribute("aria-modal", "true"); ov.firstChild.setAttribute("aria-label", "Which game do you want?");
        ov.querySelectorAll("[data-pick]").forEach(function (b) { b.onclick = function () { ov.remove(); res(b.getAttribute("data-pick")); }; });
      });
    }
    /** Something here that the account has not seen. A save from before this browser was ever in step counts too. */
    function unseen() { return kept() !== null && (kept("-new") === "1" || !follows()); }
    /** Brings this browser and the account into step, once per player. Slow or no network: the game goes on with what is here.
     *  `asking`: the game is opening and waits, so a question may be put. Never in the middle of a game. */
    function getInStep(asking) {
      var who = me && me.username;
      if (!who || !opts.host) return Promise.resolve(false);
      if (online && online.who === who) return online;
      apart = false;
      var late = new Promise(function (res) { root.setTimeout(function () { res(null); }, 5000); });
      online = Promise.race([late, safe(api("/api/family/save?game=" + encodeURIComponent(opts.saves || game))).then(function (r) { return r && r.ok ? r.json() : null; })]).then(async function (a) {
        if (!a || !a.on || !me || me.username !== who) return false;
        var there = a.save;
        if (!there) keep("-rev", "0");
        else if (there.value !== kept() && there.rev !== follows()) {
          if (unseen()) {
            if (!asking) { apart = true; return false; }
            if ((await whichSave(there)) === "here") keep("-new", "1"); else { keep("", there.value); keep("-new", "0"); }
          } else keep("", there.value);
        }
        if (there) keep("-rev", String(there.rev));
        if (kept() !== null && !(there && there.value === kept())) { keep("-new", "1"); sendSoon(0); } else keep("-new", "0");
        return true;
      }).catch(function () { return false; });
      online.who = who;
      return online;
    }
    function sendSoon(ms) { if (!sending) sending = root.setTimeout(function () { sending = null; sendSave(false); }, ms === undefined ? 10000 : ms); }
    async function sendSave(leaving) {
      if (apart || !me || kept("-rev") === null || kept("-new") !== "1" || (busy && !leaving)) return;
      var value = kept(), key = saveKey(); busy = true;
      var r = await safe(api("/api/family/save", { method: "POST", keepalive: !!leaving && value.length < 60000, body: JSON.stringify({ game: opts.saves || game, value: value, base: follows() }) }));
      busy = false;
      if (key !== saveKey()) return;                                   // somebody else is playing now
      if (r && r.ok) { keep("-rev", String((await r.json()).rev)); if (kept() === value) keep("-new", "0"); else sendSoon(); }
      else if (r && r.status === 409) apart = true;                    // another device saved meanwhile: asked about when the game is next opened
      else if (!r || r.status === 429 || r.status >= 500) sendSoon(30000);
    }
    if (opts.host) {
      root.addEventListener("pagehide", function () { sendSave(true); });
      doc.addEventListener("visibilitychange", function () { if (doc.visibilityState === "hidden") sendSave(true); });
    }
    /** Keeps `value` (anything JSON can hold, 64 KB at most) in place of the last one. Resolves true when it is kept. */
    function save(value) {
      if (framed) return rpc("save", { value: value }).then(function (m) { return !!(m && m.data); });
      var t; try { t = JSON.stringify(value); } catch (e) { return Promise.resolve(false); }
      if (t === undefined || t.length > SAVE_MAX) return Promise.resolve(false);
      if (!keep("", t)) return Promise.resolve(false);
      if (kept("-rev") !== null) { keep("-new", "1"); sendSoon(); }    // this player's saves go to their account
      getInStep(false);                                                // (does nothing when the game has called load())
      return Promise.resolve(true);
    }
    /** What was saved last, or null. */
    function loadSave() {
      if (framed) return rpc("load").then(function (m) { return m && m.data !== undefined ? m.data : null; });
      return ready.then(function () { return getInStep(true); }).then(function () { try { return JSON.parse(kept() || "null"); } catch (e) { return null; } });
    }

    /** For an isolated game written for localStorage (_sdk/storage.js): puts what this player kept into the frame's name, to be there from the
     *  first line of the game. The first time, that is what the game kept under the old address. `keys`: null for any other game. */
    function storage(frame, keys) {
      if (!keys) return Promise.resolve();
      return loadSave().then(function (v) {
        if (v && v.localStorage) return v.localStorage;
        return oldSaves(frame, keys).then(function (old) { if (Object.keys(old).length) save({ localStorage: old }); return old; });
      }).then(function (all) {
        var home = frame.parentNode, next = frame.nextSibling;
        frame.removeAttribute("src"); frame.name = JSON.stringify({ mgStorage: all });
        home.removeChild(frame); home.insertBefore(frame, next);        // a frame takes its name only when it is made
      });
    }
    function oldSaves(frame, keys) {
      return new Promise(function (res) {
        var at = new URL("/arcade/_saves/old.html", new URL(frame.dataset.src, root.location.href)), f = doc.createElement("iframe");
        function done(saves) { root.removeEventListener("message", hear); f.remove(); res(saves); }
        function hear(ev) {
          var m = ev.data; if (ev.source !== f.contentWindow || ev.origin !== at.origin || !m || m.mg !== 1) return;
          if (m.type === "old-ready") f.contentWindow.postMessage({ mg: 1, type: "old", keys: keys }, at.origin); else if (m.type === "old") done(m.saves || {});
        }
        root.addEventListener("message", hear); root.setTimeout(function () { done({}); }, 4000);
        f.hidden = true; f.src = at.href; doc.body.appendChild(f);
      });
    }

    // ---- multiplayer game pass. Works same-origin and framed (api() relays POST /api/family/pass).
    async function getPass(room) {
      var r = await safe(api("/api/family/pass", { method: "POST", body: JSON.stringify({ room: room }) }));
      if (!r) return null;
      if (r.status === 403) return { noTime: true };
      if (!r.ok) return null;
      var j = await safe(r.json());
      return j && j.pass ? { pass: j.pass, exp: j.exp } : null;
    }

    // ---- playing with friends: the page has the screens and the line (play-together.js); the game gets this.
    var room = null;
    function hearRoom(m) {
      if (m.room === "refused") return root.console.error("room.send: " + m.why);
      if (!room) return;
      if (m.room === "message") room._say("message", m.data, m.from);
      if (m.room === "players") { room.players = m.players; room.host = m.host; room._say("players", m.players); }
      if (m.room === "closed") { var was = room; room = null; was._say("closed", m.why); }
    }
    function playTogether() {
      if (!framed) return Promise.resolve(null);
      return rpc("together").then(function (m) {
        var d = m && m.data; if (!d) return null;
        var on = {}, early = [], mine = room = {
          me: d.me, host: d.host, players: d.players, max: d.max,
          on: function (what, f) { (on[what] = on[what] || []).push(f); if (what === "message") early.splice(0).forEach(function (a) { f(a[0], a[1]); }); return mine; },
          send: function (data, to) { if (room === mine) root.parent.postMessage({ mg: 1, type: "together-send", data: data, to: to }, "*"); },
          leave: function () { if (room === mine) { room = null; root.parent.postMessage({ mg: 1, type: "together-leave" }, "*"); } },
          // What a friend sent before this game was listening is not lost.
          _say: function (what, a, b) { if (what === "message" && !on.message) { if (early.length < 200) early.push([a, b]); return; } (on[what] || []).slice().forEach(function (f) { f(a, b); }); },
        };
        return mine;
      });
    }

    // ---- profile picker (phone-handoff): the parent's device lists the kids; tap one to play as them
    var pickEl = $(opts.picker);
    async function loadPicker() {
      if (!pickEl || hostApi()) return; // inside a game the wrapper page shows the picker (a game cannot switch profiles)
      var r = await safe(api("/api/family/picker"));
      if (!r || !r.ok) { pickEl.innerHTML = ""; return; }
      var j = await r.json();
      if (!j.profiles.length) { pickEl.innerHTML = ""; return; }
      pickEl.innerHTML = '<div class="mg-box"><div class="mg-title">Who\'s playing?</div><div class="mg-pick"></div></div>';
      var box = pickEl.querySelector(".mg-pick");
      j.profiles.forEach(function (p) {
        var b = doc.createElement("button");
        b.innerHTML = '<span class="mg-av" style="background:' + esc(p.avatarColor) + '">' + esc(p.avatar) + "</span>" + esc(p.username) + (p.locked ? " \ud83d\udd12" : "");
        b.onclick = async function () {
          var pin = p.locked ? root.prompt("PIN for " + p.username) : undefined;
          if (p.locked && !pin) return;
          var r2 = await safe(api("/api/family/switch", { method: "POST", body: JSON.stringify({ username: p.username, pin: pin }) }));
          if (!r2 || !r2.ok) return root.alert("That PIN didn't work.");
          await load(); loadPicker();
        };
        box.appendChild(b);
      });
    }

    // ---- play gate: parent-set time limits and learning breaks (managed profiles only)
    var timer = null, lastTick = 0;
    /** The server's word on the game itself, in the clock's answers: stopped, or another release is live. */
    var stopped = false, counted = false;   // counted: its maker sees totals of how it is played (lib/studio/plays.ts). Without this word nothing is sent for them
    function hear(j) {
      if (!opts.host || !j) return j;
      counted = !!(j.game && j.game.counted);
      if (j.game && j.game.release && opts.onRelease) opts.onRelease(j.game.release, j.game.at);
      if (j.game && j.game.stopped && !stopped) { stopped = true; if (opts.onStop) opts.onStop(); }
      return j;
    }
    async function status() {
      var r = await safe(api("/api/family/play/status" + (opts.host ? "?game=" + encodeURIComponent(game) : "")));
      return r && r.ok ? hear(await r.json()) : { ok: true, unmanaged: true };
    }
    function overlay(html) {
      // A game may have put its own frame in full screen: nothing of this page can be seen over that, so end it first.
      try { var fe = doc.fullscreenElement || doc.webkitFullscreenElement; if (fe && fe !== doc.documentElement && !fe.contains(doc.body)) (doc.exitFullscreen || doc.webkitExitFullscreen).call(doc); } catch (e) { /* no full screen here */ }
      var ov = doc.createElement("div"); ov.className = "mg-ov"; ov.innerHTML = '<div class="mg-card">' + html + "</div>";
      doc.body.appendChild(ov); return ov;
    }
    /** Show a screen with one button; resolves when it is pressed. */
    function say(html) {
      return new Promise(function (res) { var ov = overlay(html); ov.querySelector("button.mg-go").onclick = function () { ov.remove(); res(); }; });
    }
    function fmt(sec) { var m = Math.floor(sec / 60); return m >= 1 ? m + " min" : sec + " sec"; }

    // Read a question aloud, with a voice that lives on this device: a voice from the internet would send the text to its maker.
    function localVoice() {
      try {
        var all = root.speechSynthesis.getVoices().filter(function (v) { return v.localService && /^en/i.test(v.lang); });
        return all[0] || null;
      } catch (e) { return null; }
    }
    function speak(text) {
      var v = localVoice(); if (!v) return;
      try { var u = new root.SpeechSynthesisUtterance(text.replace(/−/g, " minus ").replace(/×/g, " times ").replace(/÷/g, " divided by ")); u.voice = v; u.rate = 0.9; root.speechSynthesis.cancel(); root.speechSynthesis.speak(u); } catch (e) { /* no speech here */ }
    }
    function hush() { try { root.speechSynthesis.cancel(); } catch (e) { /* no speech here */ } }

    /** A goal was reached: make something of it. Resolves when the child has enjoyed it. */
    async function party(card, won) {
      for (var i = 0; i < won.length; i++) {
        card.innerHTML = '<div class="mg-sub">You reached your goal!</div><div class="mg-party">' + esc(won[i].emoji) + '</div><div class="mg-q">' + esc(won[i].label) + '</div><div class="mg-sub">You earned a badge. It is on your profile.</div><button class="mg-go">Hooray!</button>';
        for (var n = 0; n < 24; n++) {
          var bit = doc.createElement("span"); bit.className = "mg-bit"; bit.textContent = ["🎉", "⭐", "🎊", "✨"][n % 4]; bit.setAttribute("aria-hidden", "true");
          bit.style.left = (n * 37) % 100 + "%"; bit.style.animationDuration = 2 + (n % 5) * 0.4 + "s"; bit.style.animationDelay = (n % 7) * 0.12 + "s";
          card.parentNode.appendChild(bit);
        }
        await new Promise(function (res) { card.querySelector(".mg-go").onclick = res; });
        Array.prototype.forEach.call(card.parentNode.querySelectorAll(".mg-bit"), function (b) { b.remove(); });
      }
    }

    /** One question on `card`. Resolves with the server's answer ({ correct, again?, remainingSec, ... }), or null if it could not be checked. */
    function askOne(card, it, title, aloud) {
      return new Promise(function (resolve) {
        var long = it.choices.some(function (c) { return String(c).length > 14; });
        card.innerHTML = '<div class="mg-sub">' + title + '</div>' + (it.goal ? '<div class="mg-goal">🎯 For your goal: ' + esc(it.goal) + "</div>" : "") + '<div class="mg-q">' + esc(it.prompt) + '</div><div class="mg-ch' + (long ? " long" : "") + '"></div>';
        var box = card.querySelector(".mg-ch"), words = it.prompt + " " + it.choices.join(", or ");
        if (aloud && localVoice()) {
          var sayB = doc.createElement("button"); sayB.className = "mg-say"; sayB.textContent = "🔊 Read it to me"; sayB.onclick = function () { speak(words); };
          card.insertBefore(sayB, box); speak(words);
        }
        it.choices.forEach(function (c) {
          var b = doc.createElement("button"); b.textContent = c;
          b.onclick = async function () {
            Array.prototype.forEach.call(box.children, function (x) { x.disabled = true; }); hush();
            var r2 = it.answer !== undefined ? null : await safe(api("/api/family/learn/answer", { method: "POST", body: JSON.stringify({ id: it.id, token: it.token, choice: c }) }));
            var j = it.answer !== undefined ? { correct: String(c) === String(it.answer), answer: it.answer, how: it.how } : r2 && r2.ok ? await r2.json() : null;
            if (!j) return resolve(null);          // nobody could check it: say nothing about right or wrong
            b.className = j.correct ? "ok" : "bad";
            if (j.correct || !j.answer) return root.setTimeout(function () { resolve(j); }, 700);
            Array.prototype.forEach.call(box.children, function (x) { if (x.textContent === String(j.answer)) x.className = "ok"; });
            card.insertAdjacentHTML("beforeend", '<div class="mg-how">The answer is <b>' + esc(j.answer) + "</b>. " + esc(j.how || "") + '</div><button class="mg-go">Got it</button>');
            if (aloud) speak("The answer is " + j.answer + ". " + (j.how || ""));
            card.querySelector(".mg-go").onclick = function () { hush(); resolve(j); };   // the child decides when they have read it
          };
          box.appendChild(b);
        });
      });
    }

    // A brain break for someone without a family: only if they ask for it. Nothing is sent, scored or kept, and it earns no play time.
    async function tryBreak() {
      var ov = overlay(""), card = ov.firstChild;
      try {
        var lv = await new Promise(function (res) {
          card.innerHTML = '<div class="mg-sub">Brain break: 3 questions, just for fun</div><div class="mg-q">How tricky?</div><div class="mg-ch mg-pickone"><button>Easy</button><button>Medium</button><button>Hard</button></div>';
          Array.prototype.forEach.call(card.querySelectorAll(".mg-ch button"), function (b, i) { b.onclick = function () { res([1, 3, 6][i]); }; });
        });
        var r = await safe(api("/api/family/learn/sample?grade=" + lv)), got = r && r.ok ? await r.json() : null;
        for (var i = 0; got && i < got.items.length; i++) await askOne(card, got.items[i], "Brain break " + (i + 1) + " of " + got.items.length);
        card.innerHTML = '<div class="mg-q">' + (got ? "Nice thinking!" : "The questions are taking a nap") + '</div><div class="mg-sub">' + (got ? "We did not keep your answers." : "Try again in a little while.") + '</div><button class="mg-go">OK</button>';
        await new Promise(function (res) { card.querySelector(".mg-go").onclick = res; });
      } finally { ov.remove(); }
    }

    // Time is up for someone without a family. "Not now" is the last button; a brain break comes back to this screen.
    async function timeUp(guest) {
      for (var again = true; again;) {
        again = await new Promise(function (res) {
          var ov = overlay('<div class="mg-q">' + (guest ? "That\'s all the guest play time for today" : "That\'s all the play time for today") + '</div><div class="mg-sub">Come back tomorrow. For more play time, ask a grown-up to set up your family.</div>' +
            '<a class="mg-go" href="/join#ask" target="_top">Ask my grown-up</a>' +
            '<button class="mg-go mg-quiet" data-try>Try a brain break</button><button class="mg-go mg-quiet" data-no>Not now</button>');
          ov.querySelector("[data-try]").onclick = function () { ov.remove(); res(true); };
          ov.querySelector("[data-no]").onclick = function () { ov.remove(); res(false); };
        });
        if (again) await tryBreak();
      }
    }

    // A brain break: pick one of two skills, then N quick questions. Resolves with the final status. A miss shows the right answer and
    // how to get it, and that skill comes back once before the break ends. Nothing is ever taken away.
    function learn(count) {
      return new Promise(async function (resolve) {
        async function refused() { return resolve(Object.assign({}, await status(), { refused: true })); }   // gate() must not ask again
        async function next(extra) { var r = await safe(api("/api/family/learn/next?count=" + count + extra)); return r && r.ok ? await r.json() : null; }
        var got = await next("&choose=1");
        if (!got) return refused();
        var before = await status(), ov = overlay(""), card = ov.firstChild;
        if (got.choose) {
          var skill = await new Promise(function (res) {
            card.innerHTML = '<div class="mg-sub">Quick brain break</div><div class="mg-q">What do you want to do?</div><div class="mg-ch mg-pickone"></div>';
            got.choose.forEach(function (s) {
              var b = doc.createElement("button"); b.textContent = s.label;
              if (s.goal) b.insertAdjacentHTML("beforeend", '<span class="mg-goal">🎯 your goal</span>');
              b.onclick = function () { res(s.id); };
              card.querySelector(".mg-ch").appendChild(b);
            });
          });
          got = await next("&skill=" + encodeURIComponent(skill));
          if (!got) { ov.remove(); return refused(); }
        }
        var items = got.items.slice(), last = null, right = 0, won = [];
        for (var i = 0; i < items.length; i++) {
          var j = await askOne(card, items[i], items[i].again ? "One more like the one you missed" : "Quick brain break " + (i + 1) + " of " + items.length, got.aloud);
          if (j && j.remainingSec !== undefined) last = j;
          if (j && j.correct) right++;
          if (j && j.celebrate) won = won.concat(j.celebrate);
          if (j && j.again) items.push(Object.assign({}, j.again, { again: true }));
        }
        await party(card, won);
        var gained = Math.max(0, (last ? last.remainingSec : 0) - (before.remainingSec || 0)), st = last || await status();   // never null: gate() reads .ok
        card.innerHTML = gained > 0
          ? '<div class="mg-sub">Nice work!</div><div class="mg-q">+' + fmt(gained) + ' of play time</div><button class="mg-go">Play</button>'
          : '<div class="mg-sub">' + (right ? "Nice work!" : "Good try! Those were tricky ones.") + '</div><div class="mg-q">' + (st.ok ? "Back to the game" : "Try a few more to earn play time") + '</div><button class="mg-go">' + (st.ok ? "Play" : "Try again") + "</button>";
        card.querySelector(".mg-go").onclick = function () { ov.remove(); resolve(st); };
      });
    }

    // One question as part of play. The page asks it (never the game), so a game cannot see the answer or change what is earned.
    var asking = null, lastAsk = 0;
    function askQuestion(o) {
      var no = { asked: false };
      if (gating || asking || Date.now() - lastAsk < 10000) return Promise.resolve(no);   // one screen at a time, and not a stream of them
      var subject = o && /^(math|logic|language|science|spatial)$/.test(o.subject) ? "&subject=" + o.subject : "";
      asking = (async function () {
        if (!me) return no;
        var before = await status();
        if (before.unmanaged || before.guest || !before.ok) return no;
        var r = await safe(api("/api/family/learn/next?count=1&for=game" + subject));
        var got = r && r.ok ? await r.json() : null, it = got && got.items[0];
        if (!it) return no;
        var ov = overlay(""), j = await askOne(ov.firstChild, it, "Question time!", got.aloud);
        if (j && j.celebrate) await party(ov.firstChild, j.celebrate);
        ov.remove();
        return j ? { asked: true, correct: j.correct, earnedSec: Math.max(0, j.remainingSec - before.remainingSec) } : no;
      })();
      function done() { asking = null; lastAsk = lastTick = Date.now(); try { if (opts.frame) opts.frame.focus(); } catch (e) { /* gone */ } }   // thinking is not play time
      asking.then(done, done);
      return asking.catch(function () { return no; });
    }

    // await mg.gate() before starting each round. Resolves true when the child may play, false if time is up for today.
    // One gate at a time: a second caller (the host's timer, the game itself) joins the screen already showing.
    var gating = null;
    function gate() {
      if (!gating) { gating = (asking ? asking.then(runGate, runGate) : runGate()); gating.then(ungate, ungate); }
      return gating;
    }
    function ungate() { gating = null; lastTick = Date.now(); }   // time spent on a break is not play time
    async function runGate() {
      var st = await status();
      if (stopped) {
        await say('<div class="mg-q">This game is taking a rest</div><div class="mg-sub">We are fixing something in it. Your scores are safe.</div><a class="mg-go" href="/" target="_top">Pick another game</a><button class="mg-go mg-quiet">OK</button>');
        return false;
      }
      if (st.older) {                           // the parent's choice for this child; it is not about time
        await say('<div class="mg-q">This game is for older players</div><div class="mg-sub">Your grown-up picks which games you can play. They can change it on their family page.</div><a class="mg-go" href="/" target="_top">Pick another game</a><button class="mg-go mg-quiet">OK</button>');
        if (opts.onOlder) opts.onOlder();
        return false;
      }
      if (st.unmanaged) return true;            // a signed-in standalone account: no managed limits
      if (!me && !st.guest) return true;        // (platform unreachable)
      // a guest (no account) is metered too: a flat daily allowance, no way to earn more
      while (!st.ok || st.breakNow) {
        if (!st.ok && st.reason === "limit") {
          if (st.guest || st.alone) await timeUp(st.guest);
          else await say('<div class="mg-q">That\'s all the play time for today</div><div class="mg-sub">See you tomorrow!</div><button class="mg-go">OK</button>');
          return false;
        }
        st = await learn(st.questionsPerBreak || 3);
        if (st.refused && !st.ok) {               // no question to be had: say so once and stop, never ask in a loop
          await say(st.reason === "limit"
            ? '<div class="mg-q">That\'s all the play time for today</div><div class="mg-sub">You did all of today\'s questions. See you tomorrow!</div><button class="mg-go">OK</button>'
            : '<div class="mg-q">The questions are taking a nap</div><div class="mg-sub">We could not get a question just now. Try again in a little while.</div><button class="mg-go">OK</button>');
          return false;
        }
        if (st.ok) break; // earned time (or a voluntary break was done): go play; never loop on a voluntary break
      }
      return true;
    }
    // The wrapper page (same origin, outside the iframe) may own the clock; see opts.host.
    function hostApi() {
      if (framed) return { gate: function () { return rpc("gate").then(function (m) { return !m || m.data !== false; }); }, roundEnded: function (how) { return rpc("roundEnded", { how: how }).then(function (m) { return m && m.data; }); },
        account: function () { return rpc("account").then(function (m) { return m && m.ok ? m.data || null : me; }); },
        askQuestion: function (o) { return rpc("ask", { subject: o && o.subject }).then(function (m) { return (m && m.data) || { asked: false }; }); } };
      try { var h = root.parent && root.parent !== root && root.parent.__mgHost; return h && h.gate ? h : null; } catch (e) { return null; }
    }
    function startPlaying() {
      if (hostApi() || timer) return;  // guests are metered too
      lastTick = Date.now();
      timer = root.setInterval(function () { tickNow(false); }, 15000);
    }
    /** How a round went, as the page passes it on: won or not, and which part of the game it ended in (1 to 20). Nothing else a game says is passed on. */
    function howOf(h) { var x = {}; if (h && typeof h.won === "boolean") x.won = h.won; if (h && Number.isInteger(h.at) && h.at >= 1 && h.at <= 20) x.at = h.at; return x; }
    var played = { told: false, after: 0 };   // for the numbers the maker of a game sees: totals only (lib/studio/plays.ts)
    async function tickNow(round, how) {
      if ((doc.hidden || gating || asking) && !round) { lastTick = Date.now(); return null; } // a hidden tab, or a child answering a question, is not playing
      var secs = Math.round((Date.now() - lastTick) / 1000); lastTick = Date.now();
      var more = counted ? Object.assign({}, !played.told && { first: true }, played.after && { after: played.after }, round && { how: howOf(how) }) : null;
      var r = await safe(api("/api/family/play/tick", { method: "POST", body: JSON.stringify(Object.assign({ seconds: secs, round: round, game: opts.host ? game : undefined }, more)) }));
      if (r && r.ok && more) { played.told = true; } played.after = 0;
      return r && r.ok ? hear(await r.json()) : null;
    }
    async function stopPlaying() { if (hostApi()) return; if (timer) { root.clearInterval(timer); timer = null; await tickNow(false); } }   // guests are metered too
    // call when a round/game-over happens: stops the clock and counts the round toward "break every N rounds"
    async function roundEnded(how) {
      var h = hostApi(); if (h) return h.roundEnded(how);
      if (opts.host) { return tickNow(true, how); } // the host clock keeps running between rounds
      if (timer) { root.clearInterval(timer); timer = null; } return tickNow(true);
    }
    var gateImpl = gate;
    function askOrHost(o) { var h = hostApi(); return h ? (h.askQuestion ? h.askQuestion(o) : Promise.resolve({ asked: false })) : askQuestion(o); }
    function gateOrHost() { var h = hostApi(); return h ? h.gate() : gateImpl(); }

    // Host side of cross-origin mode. ONLY these calls are relayed for a game: who is playing, scores and its own boards, a room pass.
    // Signing in, the play clock and learning questions are screens of this page: a game can ask for one, never call the route.
    var RELAY = [
      ["GET", /^\/api\/me$/], ["GET", /^\/api\/leaderboard\?game=[a-z0-9-]+&limit=\d+$/], ["POST", /^\/api\/scores$/], ["DELETE", /^\/api\/scores$/],
    ];
    // The host page says which boards and rooms the game's game.json declares (opts.boards, opts.rooms). Not declared, not relayed.
    function declared(list, x) { return Array.isArray(list) && typeof x === "string" && list.indexOf(x) >= 0; }
    // A game made in the studio calls its boards by its own names; here they have others (opts.names, lib/studio/games.ts).
    function boardIs(x) { return opts.names && typeof x === "string" && Object.prototype.hasOwnProperty.call(opts.names, x) ? opts.names[x] : x; }
    function relayAllowed(method, path, body) {
      if (path.indexOf("/api/leaderboard?") === 0) { var q = /[?&]game=([^&]*)/.exec(path); if (!q || !declared(opts.boards, q[1])) return false; }
      if (path === "/api/scores" && (method === "POST" || method === "DELETE")) { if (!body || !declared(opts.boards, body.game)) return false; }
      if (path === "/api/family/pass") return method === "POST" && !!body && declared(opts.rooms, body.room);   // (the server re-checks the child's time)
      return RELAY.some(function (r) { return r[0] === method && r[1].test(path); });
    }
    // Who is playing, as a game may know it: the name and the picture. Never more, whatever the route learns to say later.
    function publicMe(j) { return j && j.username ? { username: j.username, avatar: j.avatar, avatarColor: j.avatarColor } : null; }
    /** One number for the site's own counts: this game crashed, was opened, is still being played. The game's name, never the player's. */
    function tell(what) { var b = {}; b[what] = game; if (!root.navigator.webdriver) safe(api("/api/beacon", { method: "POST", body: JSON.stringify(b) })); }
    function installProxy(frame) {
      var rooms = null, crashes = 0, refused = 0, from = new URL((frame.dataset && frame.dataset.src) || frame.src, root.location.href).origin, to = from;   // the one origin the game is served from
      if (opts.isolated) { from = "null"; to = "*"; }     // a frame without an origin: it is known by its window, and has no name to answer to
      root.addEventListener("message", function (ev) {
        var m = ev.data;
        if (!frame.contentWindow || ev.source !== frame.contentWindow || ev.origin !== from || !m || m.mg !== 1) return;
        function reply(extra) { ev.source.postMessage(Object.assign({ mg: 1, id: m.id }, extra), to); }
        if (m.type === "api") {
          var method = String(m.method || "GET").toUpperCase(), path = String(m.path || "");
          if (opts.names) {
            path = path.replace(/^(\/api\/leaderboard\?game=)([a-z0-9-]+)/, function (all, start, x) { return start + boardIs(x); });
            if (path === "/api/scores" && m.body) m.body = Object.assign({}, m.body, { game: boardIs(m.body.game) });
          }
          if (!relayAllowed(method, path, m.body)) return reply({ ok: false, status: 403, json: { error: "not-relayed" } });
          if (method === "POST" && path === "/api/scores") hostScore(m.body.score, m.body.game);   // a game that calls the API itself
          return api(path, method === "GET" ? undefined : { method: method, body: JSON.stringify(m.body || {}) }).then(function (r) {
            return r ? r.json().then(function (j) { reply({ ok: true, status: r.status, json: path === "/api/me" ? publicMe(j) : j }); }) : reply({ ok: false, status: 502, json: null });
          });
        }
        if (m.type === "crash") {   // believed only as far as a count: at most 3 per page
          if (++crashes <= 3) tell("crash");
          return;
        }
        if (m.type === "account") return account(true).then(function (who) { reply({ ok: true, data: publicMe(who) }); });
        if (m.type === "blocked") { if (++refused <= 1) tell("blocked"); return; }
        if (m.type === "save") return save(m.value).then(function (ok) { reply({ ok: true, data: ok }); });
        if (m.type === "load") return loadSave().then(function (v) { reply({ ok: true, data: v }); });
        if (m.type === "gate") return gate().then(function (ok) { reply({ ok: true, data: ok }); });
        if (m.type === "score") return hostScore(m.score, boardIs(m.board));
        if (m.type === "ask") return askQuestion({ subject: m.subject }).then(function (a) { reply({ ok: true, data: a }); });
        if (m.type === "together") { if (opts.together && !rooms) rooms = root.MGTogether({ frame: frame, game: opts.saves || game, version: function () { return (frame.dataset && frame.dataset.release) || "1"; }, together: opts.together, pass: function () { return getPass("play-together"); }, to: to }); return (rooms ? rooms.open() : Promise.resolve(null)).then(function (d) { reply({ ok: true, data: d }); }); }
        if (m.type === "together-send") return rooms && rooms.send(m);
        if (m.type === "together-leave") return rooms && rooms.leave();
        if (m.type === "roundEnded") return tickNow(true, m.how).then(function (d) { reply({ ok: true, data: d }); });
      });
    }

    var ready = load().then(loadPicker);
    var api2 = {
      who: function () { return me; }, submitScore: submitScore, refreshBoard: refreshBoard, top: topScores, ready: ready,
      getPass: getPass, playTogether: playTogether, save: save, load: loadSave, storage: storage, gate: gateOrHost, startPlaying: startPlaying, stopPlaying: stopPlaying, roundEnded: roundEnded, learn: learn, askQuestion: askOrHost, account: accountOrHost, status: status,
    };
    if (opts.host) {
      // `closed`: the page's own gate said no (or onLimit has just unloaded the game), so nothing is on screen: no clock, no
      // second time-up screen. Only the page's own calls set it. A game asking for the gate must not be able to stop the clock.
      var closed = false, opened = false;
      api2.gate = function () { return gate().then(function (ok) { closed = !ok; if (ok && !opened) { opened = true; tell("opened"); } return ok; }); };
      // Meter from the moment the game is on screen, whether or not it cooperates; re-check every 30s and
      // re-raise the gate (time-up screen / learning break) over the iframe when the parent's limit is reached.
      ready.then(function () {
        lastTick = Date.now();
        var seenSec = 0;
        timer = root.setInterval(async function () {
          if (closed || gating || asking || (opts.waits && !opened)) { lastTick = Date.now(); return; }   // `waits`: the cover is showing, nobody pressed Play
          if (!doc.hidden) { seenSec += 15; played.after = { 60: 1, 180: 3, 600: 10 }[seenSec] || 0; if (seenSec === 180) tell("stayed"); }
          await tickNow(false);
          if (stopped) { closed = true; gate(); return; }
          var st = await status();
          if ((st.older || (!st.ok && !st.unmanaged)) && opts.onLimit && !closed && !gating && !asking) { closed = true; opts.onLimit(st); }
        }, 15000);
      });
      if (opts.frame) installProxy(opts.frame);
      try { root.__mgHost = { account: function () { return account(true).then(publicMe); }, gate: gate, score: hostScore, askQuestion: askQuestion, roundEnded: function (how) { return tickNow(true, how); } }; } catch (e) { /* not a window */ }
    }
    return api2;
  }

  var api = { init: init, _validate: validate, AVATARS: AVATARS };
  root.Marshellis = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
})(typeof window !== "undefined" ? window : globalThis);
