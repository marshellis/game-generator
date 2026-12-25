/* Playing with a friend, through our own server: the part of PeerJS's `Peer` our games use, without connecting two browsers to each other.
 *
 *   <script src="/arcade/_sdk/peer-relay.js"></script>      game.json: "connect": ["wss://rocket-arena-server.fly.dev"]
 *   const peer = new Peer("netrally-v1-ABCD");              // host: claim a name; new Peer() gets a random one
 *   peer.on("open" | "connection" | "error" | "disconnected", ...); const c = peer.connect("netrally-v1-ABCD");
 *   c.on("open" | "data" | "close" | "error", ...); c.send({ any: "JSON" });
 *
 * Why not WebRTC: it shows each player's network address to the other one, needs somebody else's servers to introduce them, and cannot
 * connect many home networks. Everything here goes over one WebSocket to relay.js in marshellis/rocket-arena-server, which saves nothing.
 * A new game: add its prefix to ID in that file. Messages are JSON (no Blobs or typed arrays), up to 64 KB, 400 a second.
 */
(function (root) {
  "use strict";
  var URL_ = "wss://rocket-arena-server.fly.dev/peer";
  function Emitter() { this._on = {}; }
  Emitter.prototype.on = function (e, f) { (this._on[e] = this._on[e] || []).push(f); return this; };
  Emitter.prototype.off = function (e, f) { this._on[e] = (this._on[e] || []).filter(function (x) { return x !== f; }); return this; };
  Emitter.prototype.emit = function (e, a) { (this._on[e] || []).slice().forEach(function (f) { try { f(a); } catch (x) { root.setTimeout(function () { throw x; }); } }); };
  function make(C) { C.prototype = Object.create(Emitter.prototype); C.prototype.constructor = C; }

  function Conn(peer, id, options) { Emitter.call(this); this.provider = peer; this.peer = id; this.open = false; this.metadata = (options || {}).metadata; this.c = null; this.gone = false; }
  make(Conn);
  Conn.prototype.send = function (m) { if (this.open) this.provider._send({ k: "d", c: this.c, p: m }); };
  Conn.prototype.close = function () { if (this.gone) return; if (this.c !== null) this.provider._send({ k: "bye", c: this.c }); this._end(); };
  Conn.prototype._start = function (c) { this.c = c; this.provider._links[c] = this; };
  Conn.prototype._end = function () { if (this.gone) return; this.gone = true; this.open = false; if (this.c !== null) delete this.provider._links[this.c]; this.emit("close"); };

  function Peer(id) {
    Emitter.call(this);
    this.id = null; this.open = false; this.destroyed = false; this.disconnected = false;
    this._want = typeof id === "string" ? id : null; this._links = {}; this._calls = {}; this._ref = 0;
    this._dial();
  }
  make(Peer);
  Peer.prototype._send = function (o) { if (this._ws && this._ws.readyState === 1) this._ws.send(JSON.stringify(o)); };
  Peer.prototype._fail = function (type) { var e = new Error(type); e.type = type; this.emit("error", e); };
  Peer.prototype._dial = function () {
    var me = this, ws = me._ws = new root.WebSocket(URL_ + (me._want ? "?id=" + encodeURIComponent(me._want) : "")), refused = false;
    ws.onmessage = function (ev) {
      var m, l; try { m = JSON.parse(ev.data); } catch (e) { return; }
      if (me.destroyed || ws !== me._ws) return;
      if (m.k === "open") { me.id = m.id; me.open = true; me.disconnected = false; me.emit("open", m.id); }
      else if (m.k === "err") {
        if (m.ref === undefined) refused = true;
        else if ((l = me._calls[m.ref])) { delete me._calls[m.ref]; l.gone = true; }
        me._fail(m.type);
      }
      else if (m.k === "call") { l = new Conn(me, m.from); l._start(m.c); me.emit("connection", l); if (!l.gone) { l.open = true; l.emit("open"); } }
      else if (m.k === "link") {
        l = me._calls[m.ref]; delete me._calls[m.ref];
        if (!l || l.gone) return me._send({ k: "bye", c: m.c });     // given up on while it was being made
        l._start(m.c); l.open = true; l.emit("open");
      }
      else if (m.k === "d") { l = me._links[m.c]; if (l) l.emit("data", m.p); }
      else if (m.k === "bye") { l = me._links[m.c]; if (l) l._end(); }
    };
    ws.onclose = function () {
      if (me.destroyed || ws !== me._ws) return;
      var was = me.open; me.open = false; me.disconnected = true;
      me._endAll();
      if (was) me.emit("disconnected", me.id); else if (!refused) me._fail("network");
    };
  };
  Peer.prototype._endAll = function () { for (var c in this._links) this._links[c]._end(); };
  Peer.prototype.connect = function (id, options) {
    var l = new Conn(this, id, options), ref = ++this._ref;
    this._calls[ref] = l; this._send({ k: "call", to: id, ref: ref });
    return l;
  };
  Peer.prototype.reconnect = function () { var me = this; if (!me.destroyed && !me.open) root.setTimeout(function () { if (!me.destroyed) me._dial(); }, 1000); };
  Peer.prototype.disconnect = function () { if (this._ws) this._ws.close(); };
  Peer.prototype.destroy = function () { if (this.destroyed) return; this._endAll(); this.destroyed = true; this.open = false; if (this._ws) this._ws.close(); };
  root.Peer = Peer;
})(typeof window !== "undefined" ? window : globalThis);
