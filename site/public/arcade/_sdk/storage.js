/* Marshellis storage shim - lets a game written for localStorage run with no storage of its own ("isolated": true, "storage": [...] in game.json).
 *
 *   <script src="/arcade/_sdk/storage.js"></script>     <- first thing in <head>
 *
 * The page around the game puts what was kept into the frame's name before it loads, so it is here at once, as localStorage is. Every change goes back
 * to the page, which keeps it like any mg.save() (this game, this player, 64 KB). Opened without that (a slow network, or on its own), the
 * game runs and nothing is kept: better than writing an empty game over a real one. A game uses this OR mg.save(), never both.
 */
(function (root) {
  "use strict";
  try { if (root.localStorage) return; } catch (e) { /* no origin, no storage: this is the case we are for */ }
  var given = null;
  try { given = JSON.parse(root.name).mgStorage; } catch (e) { /* opened without the page */ }
  if (root.name) root.name = "";
  function store(start, changed) {
    var m = new Map(Object.entries(start));
    var api = {
      getItem: function (k) { k = String(k); return m.has(k) ? m.get(k) : null; },
      setItem: function (k, v) { k = String(k); v = String(v); if (m.get(k) !== v) { m.set(k, v); changed(m); } },
      removeItem: function (k) { if (m.delete(String(k))) changed(m); },
      clear: function () { if (m.size) { m.clear(); changed(m); } },
      key: function (i) { return Array.from(m.keys())[i] || null; },
    };
    return new Proxy(api, {                                   // localStorage.level = 3 works too
      get: function (_, k) { return k === "length" ? m.size : k in api ? api[k] : typeof k === "string" && m.has(k) ? m.get(k) : undefined; },
      set: function (_, k, v) { api.setItem(k, v); return true; },
      deleteProperty: function (_, k) { api.removeItem(k); return true; },
      has: function (_, k) { return k in api || m.has(k); },
      ownKeys: function () { return Array.from(m.keys()); },
      getOwnPropertyDescriptor: function (_, k) { return m.has(k) ? { value: m.get(k), writable: true, enumerable: true, configurable: true } : undefined; },
    });
  }
  var timer = null, waiting = null, seq = 0;
  function send() {
    root.clearTimeout(timer); timer = null;
    if (waiting) root.parent.postMessage({ mg: 1, id: "s" + (++seq), type: "save", value: { localStorage: Object.fromEntries(waiting) } }, "*");
    waiting = null;
  }
  function put(name, s) { Object.defineProperty(root, name, { configurable: true, enumerable: true, value: s }); }
  put("localStorage", store(given || {}, function (m) { if (!given) return; waiting = m; if (!timer) timer = root.setTimeout(send, 400); }));
  put("sessionStorage", store({}, function () {}));
  root.addEventListener("pagehide", send);
})(typeof window !== "undefined" ? window : globalThis);
