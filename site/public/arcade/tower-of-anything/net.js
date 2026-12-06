/* Tower of Anything - the online client (room server protocol, see the server README).
 * The server is the referee; this only sends what you type and hands its messages to the game.
 */
(function () {
  'use strict';
  const TOA = window.TOA;
  const PROD = 'wss://tower-of-anything-server.fly.dev/';
  const RENEW_MS = 10 * 60 * 1000;

  function serverUrl() {
    const o = TOA.U.qs('server');
    if (o && /^wss?:\/\//.test(o)) return o.replace(/\/?$/, '/');
    return PROD;
  }

  function Net(handlers) {
    this.h = handlers; this.ws = null; this.renewTimer = null; this.closedByUs = false; this.open = false;
  }
  // opts: { name, mode: 'quick'|'create'|'join', code, pass, getPass }
  Net.prototype.connect = function (opts) {
    this.close();
    this.closedByUs = false; this.opts = opts;
    let url = serverUrl();
    if (opts.pass) url += (url.indexOf('?') >= 0 ? '&' : '?') + 'pass=' + encodeURIComponent(opts.pass);
    let ws;
    try { ws = new WebSocket(url); } catch (e) { this.h.onError('Could not reach the tower server.'); return; }
    this.ws = ws;
    ws.onopen = () => {
      this.open = true;
      this.send({ type: 'hello', name: opts.name, mode: opts.mode, code: opts.code || undefined });
      if (opts.getPass) this.renewTimer = setInterval(() => this.renew(), RENEW_MS);
    };
    ws.onmessage = (ev) => {
      let msg; try { msg = JSON.parse(ev.data); } catch (e) { return; }
      if (msg && msg.type) this.h.onMessage(msg);
    };
    ws.onerror = () => { /* onclose follows */ };
    ws.onclose = (ev) => {
      const was = this.open; this.open = false; clearInterval(this.renewTimer); this.renewTimer = null;
      if (this.closedByUs) return;
      if (ev.code === 4003) this.h.onTimeUp();
      else if (ev.code === 1013) this.h.onError('The tower is full right now. Try again in a minute.');
      else if (ev.code === 4001) this.h.onError('Sign in to play online.');
      else this.h.onError(was ? 'Lost the connection to the tower.' : 'Could not reach the tower server.');
    };
  };
  Net.prototype.renew = async function () {
    try {
      const p = await this.opts.getPass();
      if (p && p.noTime) { this.h.onTimeUp(); return; }
      if (p && p.pass) this.send({ type: 'renew', pass: p.pass });
    } catch (e) { /* keep playing; the server says when time is up */ }
  };
  Net.prototype.send = function (o) { if (this.ws && this.ws.readyState === 1) { try { this.ws.send(JSON.stringify(o)); } catch (e) { /* gone */ } } };
  Net.prototype.move = function (text) { this.send({ type: 'move', text: String(text).slice(0, 140) }); };
  Net.prototype.rematch = function () { this.send({ type: 'rematch' }); };
  Net.prototype.leave = function () { this.send({ type: 'leave' }); };
  Net.prototype.close = function () {
    this.closedByUs = true; clearInterval(this.renewTimer); this.renewTimer = null;
    if (this.ws) { try { this.send({ type: 'leave' }); this.ws.close(); } catch (e) { /* ignore */ } }
    this.ws = null; this.open = false;
  };

  TOA.Net = Net;
})();
