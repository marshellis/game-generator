// Going online: the hall (who is here, challenge them), rooms, and messages during a match. The server (marshellis/hand-wizard-server) only passes messages.
// Only the paddle's place and the ball are sent, never camera pictures. No chat.
const URL_ = "wss://hand-wizard-server.fly.dev/?game=pong";
const WHY = { nocode: "No room has that code. Check the letters!", started: "That game already started. Wait for the next one!", full: "That room is full.", busy: "The server is full. Try again soon.", down: "Couldn't reach the online server. Check your internet and try again.", time: "That's all the play time for today.", lost: "The connection was lost." };
/** on = { hall(list), asked(id, name), declined(name), room(room), go(), left(id), msg(from, data, fromHost), problem(text) } */
export function createNet(mg, on) {
  const o = { ws: null, id: 0, name: "", room: null, hall: [], ready: false }; let renew = 0, want = null;
  const raw = (m) => { if (o.ws?.readyState === 1) o.ws.send(JSON.stringify(m)); }; o.say = (d) => raw({ t: "m", d }); o.isHost = () => !!o.room && o.room.host === o.id; o.nameOf = (id) => String(o.room?.who.find((p) => p.id === id)?.name ?? "Player").slice(0, 20);
  o.open = async () => {
    if (o.ws) { if (o.ready && !o.room) raw({ t: "hall", on: true }); return; } const token = (o.token = {}), p = mg ? await mg.getPass("hand-wizard").catch(() => null) : null; if (o.token !== token) return; if (p?.noTime) return on.problem(WHY.time);
    const ws = (o.ws = new WebSocket(URL_ + (p?.pass ? "&pass=" + encodeURIComponent(p.pass) : ""))), late = setTimeout(() => { if (!o.ready) ws.close(); }, 20000);
    ws.onmessage = (e) => { if (o.ws !== ws) return; let m; try { m = JSON.parse(e.data); } catch { return; } if (m.t === "hi") { o.ready = true; clearTimeout(late); o.id = m.id; o.name = String(m.name).slice(0, 20); if (want) { raw(want); want = null; } else raw({ t: "hall", on: true }); on.hall([]); } else heard(m); };
    ws.onclose = (e) => { clearTimeout(late); if (o.ws !== ws) return; const was = o.ready; drop(); on.problem(e.code === 4003 ? WHY.time : e.code === 4000 ? WHY.busy : was ? WHY.lost : WHY.down); };
    clearInterval(renew); if (p?.pass) renew = setInterval(async () => { const n = await mg.getPass("hand-wizard").catch(() => null); if (n?.pass) raw({ type: "renew", pass: n.pass }); }, 600000);
  };
  function drop() { o.ws = null; o.token = null; o.ready = false; o.room = null; o.hall = []; want = null; clearInterval(renew); }
  o.close = () => { const ws = o.ws; raw({ t: "leave" }); drop(); ws?.close(); }; // say it first: a closed line takes 2 seconds to reach the others
  o.join = (m) => { const q = { t: "join", ...m }; if (o.ready) raw(q); else { want = q; o.open(); } };
  o.leave = () => { o.room = null; raw({ t: "leave" }); raw({ t: "hall", on: true }); };
  o.start = () => raw({ t: "start" }); o.lobby = () => raw({ t: "lobby" }); o.challenge = (id) => raw({ t: "challenge", to: id }); o.answer = (id, yes) => raw({ t: "answer", to: id, yes });
  function heard(m) {
    if (m.t === "no") { raw({ t: "hall", on: true }); return on.problem(WHY[m.why] || WHY.down, true); }
    if (m.t === "hall") { o.hall = (Array.isArray(m.who) ? m.who : []).slice(0, 40).map((p) => ({ id: p.id, name: String(p.name).slice(0, 20) })); return on.hall(o.hall); }
    if (m.t === "challenged") return on.asked(m.id, String(m.name).slice(0, 20)); if (m.t === "declined") return on.declined(String(m.name).slice(0, 20));
    if (m.t === "room") { const old = o.room; o.room = m; if (old) for (const p of old.who) if (!m.who.some((q) => q.id === p.id)) on.left(p.id, String(p.name).slice(0, 20)); return on.room(m); }
    if (m.t === "go") return on.go(); if (m.t === "m" && o.room && m.d && typeof m.d === "object") on.msg(m.f, m.d, m.f === o.room.host);
  }
  return o;
}
