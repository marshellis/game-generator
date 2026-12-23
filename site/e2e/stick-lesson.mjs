// The "teach it my swing" lesson in a real browser, with made-up body points and no camera: three shots then two easy throws, and a hard swing during the easy ones is not accepted. Exit 1 = something failed.
//   python3 -m http.server 8791 --bind 127.0.0.1 -d site/public &   node e2e/stick-lesson.mjs [http://127.0.0.1:8791]
import { chromium } from "playwright-core";
const b = await chromium.launch({ executablePath: process.env.CHROME || undefined, args: ["--no-sandbox"] }), p = await b.newPage(), errors = []; let bad = 0; p.on("pageerror", (e) => errors.push(e.message));
await p.route("**/top-shelf/Build/**", (r) => r.abort()); // the game itself is not needed
await p.goto(`${process.argv[2] ?? "http://127.0.0.1:8791"}/arcade/hand-wizard/stick/index.html`); await p.waitForFunction(() => window.Game);
const got = await p.evaluate(() => {
  const G = window.Game, one = (peak) => ({ peak, wide: peak * 0.8, style: 0, soft: false, raw: { x: -0.1, y: -0.45 } }), title = () => document.getElementById("learnTitle").textContent, out = {}; let t = 5000;
  const begin = () => { const c = new G.CameraStick(); Object.assign(c.stick, { seen: true, base: {}, size: 0.14, handsSeen: true, rightTop: true }); Object.assign(G.s, { camera: c, learning: true, shots: [], easy: [], hardOne: false }); G.show("learn"); G.s.camera.stick.message = () => ""; for (let i = 0; i < 8; i++) G.picture({}, (t += 200)); };
  const go = (peak) => { G.picture(peak ? { shot: one(peak) } : {}, (t += 200)); return title(); }, rest = () => { for (let i = 0; i < 7; i++) go(); return title(); };
  begin(); out.start = title(); go(12); go(13); out.taught = go(12.5); out.then = rest(); out.tooHard = go(12); out.one = go(6); out.done = go(5.5); rest(); out.screen = G.s.screen; out.saved = JSON.parse(localStorage.getItem("topstick:swing"));
  return out;
});
const is = (k, ok) => { console.log(`${ok ? "PASS" : "FAIL"}  ${k}: ${JSON.stringify(got[k])}`); if (!ok) bad++; };
is("start", /Shoot at the middle/.test(got.start)); is("taught", /Got your swing/.test(got.taught)); is("then", /two easy/.test(got.then)); is("tooHard", /That was a shot/.test(got.tooHard)); is("one", /One more/.test(got.one)); is("done", /Got your pass/.test(got.done)); is("screen", got.screen === "play"); is("saved", Math.abs(got.saved.pass - 4.8) < 0.01 && Math.abs(got.saved.low - 9.6) < 0.01 && got.saved.hard > 14);
if (errors.length) { bad++; console.log("errors:", errors); } await b.close(); process.exit(bad ? 1 : 0);
