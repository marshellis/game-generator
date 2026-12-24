// One match of Ping Pong Tower: whose turn it is, the ball in the air, the score. It knows nothing about drawing or cameras, so tests can play whole matches.
// Online, every player's browser runs one of these. You alone decide if YOU got the ball back, so slow internet never makes you miss. The host runs the robots, keeps the score and starts each rally.
import { hit, where, flip, reply, missing, order, won, clamp, TRICKS, WIDE } from "./rules.js";
const num = (v, lo, hi) => (Number.isFinite(v) ? clamp(v, lo, hi) : lo), r3 = (v) => Math.round(v * 1000) / 1000;
/** A ball that came over the internet: check every number. */
export function clean(s) { if (!s || typeof s !== "object") return null; const c = { x: num(s.x, -WIDE, WIDE), y: num(s.y, 0, 1.4), ax: num(s.ax, -1.2, 1.2), ay: num(s.ay, 0.05, 1.2), curve: num(s.curve, -0.8, 0.8), T: num(s.T, 0.4, 3), arch: num(s.arch, 0.1, 1.6), spin: Math.sign(num(s.spin, -1, 1)), trick: TRICKS.includes(s.trick) ? s.trick : "", power: num(s.power, 0, 1) }; return c; }

export class Match {
  /** o = { mode: "tower" | "versus", teams: [[id], [id]], who: Map(id -> { name, rival? }), me, host, slow, lives, rand, say(message), on: { rally, hit, point, over, floor } } */
  constructor(o) { Object.assign(this, { rand: Math.random, say() {}, slow: 1, lives: 0, need: 3, floor: 1 }, o); this.score = [0, 0]; this.rally = 0; this.points = 0; this.t = 0; this.phase = "wait"; this.seq = []; this.n = -1; this.shot = null; this.first = 0; this.idle = 0; this.best = 0; }
  team(id) { return this.teams[0].includes(id) ? 0 : 1; }
  get mine() { return this.team(this.me); }
  local(id) { return id === this.me || (this.host && !!this.who.get(id)?.rival); }
  get server() { return this.seq[0]; }
  /** Who must play the ball now. */
  get turn() { return this.phase === "serve" ? this.seq[0] : this.phase === "fly" ? this.seq[(this.n + 1) % 4] : null; }
  /** The ball in the eyes of player id (their side is +z). */
  ball(id = this.me, t = this.t) { if (!this.shot) return null; const p = where(this.shot, t); return this.team(this.by) === this.team(id) ? p : flip(p); }

  // ---------- the host starts rallies ----------
  start() { if (!this.host || this.phase === "over") return; const total = this.score[0] + this.score[1], first = this.mode === "tower" ? (this.rally % 2 ? 1 : 0) : Math.floor(total / 2) % 2, m = { k: "s", r: this.rally + 1, seq: order(this.teams, first, Math.floor(this.rally / 2)), a: this.score, h: this.lives, f: this.floor, pt: this.points }; this.say(m); this.begin(m); }
  begin(m) { this.rally = m.r; this.seq = m.seq; this.score = [...m.a]; this.lives = m.h; this.points = m.pt; this.phase = "serve"; this.t = this.idle = 0; this.n = -1; this.shot = null; this.why = ""; this.bots(); this.on.rally?.(); }
  bots() { this.plan = null; }
  // ---------- hitting ----------
  /** A player on this computer hits (or serves) the ball. */
  hit(id, s) { if (this.turn !== id || !this.local(id)) return false; const m = { k: "h", r: this.rally, n: this.n + 1, s: { ...s, x: r3(s.x), y: r3(s.y), ax: r3(s.ax), T: r3(s.T), curve: r3(s.curve) } }; this.say(m); this.fly(id, m); return true; }
  fly(id, m) { const old = this.shot; this.n = m.n; this.by = id; this.shot = m.s; this.t = this.idle = 0; this.phase = "fly"; this.best = Math.max(this.best, m.n + 1); this.bots(); this.on.hit?.(id, m.s, m.n, old); }
  /** A player on this computer did not get it. saved = a second chance: the ball is played again. */
  miss(id, saved = false) { if (this.turn !== id || !this.local(id)) return; if (this.host) this.point(id, saved); else { this.phase = "lost"; this.idle = 0; this.say({ k: "x", r: this.rally, n: this.n, v: saved ? 1 : 0 }); } }
  /** Host only: id missed. */
  point(id, saved = false) {
    const lost = this.team(id), m = { k: "p", r: this.rally, id, n: this.n, v: saved ? 1 : 0 }; if (!saved) { this.score[1 - lost]++; if (this.mode === "tower") { if (lost === 0) this.lives--; else this.points += Math.round((100 + this.floor * 10 + (this.n + 1) * 10) * (this.worth?.() || 1)); } }
    let end = -1; if (this.mode === "versus") end = won(this.score); else if (this.lives <= 0) end = 1; else if (this.score[0] >= this.need) { end = 0; this.points += 250 + this.floor * 50; } Object.assign(m, { a: [...this.score], h: this.lives, pt: this.points, end }); this.say(m); this.scored(m);
  }
  scored(m) { this.score = [...m.a]; this.lives = m.h; this.points = m.pt; this.t = this.idle = 0; this.phase = m.end < 0 ? "point" : this.mode === "tower" && m.end === 0 ? "floor" : "over"; this.end = m.end; this.on.point?.(m.id, !!m.v, m.end); if (m.end >= 0) (this.phase === "floor" ? this.on.floor : this.on.over)?.(m.end); }

  // ---------- messages from other players: from = who sent it ----------
  heard(from, m, fromHost) {
    if (m.k === "h") { if (m.r !== this.rally || m.n !== this.n + 1 || !["serve", "fly"].includes(this.phase)) return; const id = this.seq[m.n % 4]; if (id !== from && !(fromHost && this.who.get(id)?.rival)) return; const s = clean(m.s); if (s) this.fly(id, { n: m.n, s }); return; }
    if (m.k === "x") { if (this.host && m.r === this.rally && this.phase === "fly" && this.turn === from && m.n === this.n) this.point(from, !!m.v && this.mode === "tower"); return; }
    if (!fromHost) return; const pair = (a) => Array.isArray(a) && a.length === 2 && a.every(Number.isFinite);
    if (m.k === "s" && Array.isArray(m.seq) && m.seq.length === 4 && m.seq.every((q) => this.who.has(q)) && pair(m.a)) this.begin({ r: num(m.r, 0, 1e6), seq: m.seq, a: m.a, h: num(m.h, 0, 99), pt: num(m.pt, 0, 1e9) });
    if (m.k === "p" && this.who.has(m.id) && pair(m.a)) this.scored({ id: m.id, v: m.v, a: m.a, h: num(m.h, 0, 99), pt: num(m.pt, 0, 1e9), end: num(m.end, -1, 1) });
  }

  // ---------- time ----------
  tick(dt) {
    this.t += dt; if (!this.host) return; const id = this.turn, q = this.who.get(id);
    if (this.phase === "point" && this.t > 1.5) return this.start();
    if (id != null && q?.rival) {
      const at = (this.at ??= new Map()), x = at.get(id) || 0; if (this.phase === "serve") { if (this.t > 1.1) { at.set(id, 0); this.hit(id, reply(q.rival, this.rand, 0, 0.4, 0, this.slow)); } return; }
      this.plan ??= { miss: this.rand() < missing(q.rival, this.shot, x) }; if (this.t >= this.shot.T + (this.plan.miss ? 0.16 : 0)) { if (this.plan.miss) this.miss(id); else { const b = this.ball(id); at.set(id, b.x * 0.55); this.hit(id, reply(q.rival, this.rand, b.x, b.y, this.n + 1, this.slow)); } } return;
    }
    if (id != null && id !== this.me) { const wait = this.phase === "serve" ? 9 : this.shot.T + 2.5; if (this.t > wait) this.point(id); } // no word from them: their internet or their tab went to sleep
  }
  /** The host left and now it is us. */
  takeOver() { this.host = true; if (this.phase === "lost") { this.phase = "point"; } if (["wait", "serve", "fly"].includes(this.phase)) { this.phase = "point"; this.t = 0; } }
}
