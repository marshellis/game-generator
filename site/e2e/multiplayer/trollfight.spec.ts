// A 4-letter CODE is claimed as an id on our relay (rocket-arena-server /peer). The host keeps the score; every message goes through the relay.
import { test, expect, joinAsKid, gameFrame, expectRelayed, type Kid } from "./harness";
import type { Frame } from "@playwright/test";

const until = (f: Frame, expr: string, timeout = 60_000) => f.waitForFunction(expr, null, { timeout, polling: 200 });
const code = async (f: Frame) => { await until(f, "/^[A-Z]{4}$/.test(document.getElementById('code').textContent)"); return (await f.textContent("#code"))!; };
const enter = async (f: Frame, c: string) => { await f.fill("#joinCode", c); await f.click("#join"); };
// The game on its own with its test handles, so a test can aim.
const alone = async (k: Kid) => { await k.page.goto("/arcade/trollfight/index.html?test"); return k.page.mainFrame(); };

test("trollfight: a friend joins with the code, a hit trolls both screens, and leaving is told", async ({ browser }) => {
  const [a, b, c] = await Promise.all([joinAsKid(browser), joinAsKid(browser), joinAsKid(browser)]);
  const [fa, fb, fc] = await Promise.all([alone(a), alone(b), alone(c)]);
  await fa.click("#make"); const k = await code(fa); await enter(fb, k);
  for (const f of [fa, fb]) await until(f, "__tf.G.phase === 'play' && __tf.G.mode === 'net'");
  await enter(fc, k); await until(fc, "/already has two players/.test(document.getElementById('note').textContent)");
  // the GUEST walks into the open and shoots the host: the host counts it, both see the same troll and mirrored scores
  await fa.evaluate("__tf.place(0, 12, 10)"); await fb.evaluate("__tf.place(0, 12, -2)");
  await until(fb, "Math.abs(__tf.foe().z - 10) < 0.3 && Math.abs(__tf.foe().x - 12) < 0.3");
  await fb.evaluate("__tf.aimAt(); __tf.fire()");
  for (const f of [fa, fb]) await until(f, "__tf.G.phase === 'troll'");
  expect(await fa.textContent("#tt")).toBe(await fb.textContent("#tt"));
  expect([await fa.textContent("#sMe"), await fa.textContent("#sFoe")]).toEqual(["0", "1"]);
  expect([await fb.textContent("#sMe"), await fb.textContent("#sFoe")]).toEqual(["1", "0"]);
  for (const f of [fa, fb]) await until(f, "__tf.G.phase === 'play' && __tf.G.round === 2");
  // match point: the guest wins, and it starts again only when BOTH want to
  await fa.evaluate("__tf.G.match.score = [0, 6]; __tf.award(1)");
  for (const f of [fa, fb]) await until(f, "__tf.G.phase === 'over'");
  expect([await fa.textContent("#overHead"), await fb.textContent("#overHead")]).toEqual(["YOU GOT TROLLED", "YOU WIN!"]);
  await fa.evaluate("document.getElementById('again').click()"); await until(fb, "/wants to play again/.test(document.getElementById('overNote').textContent)");
  expect(await fa.evaluate("__tf.G.phase")).toBe("over");
  await fb.evaluate("document.getElementById('again').click()");
  for (const f of [fa, fb]) await until(f, "__tf.G.phase === 'play' && __tf.G.score.join() === '0,0'");
  expectRelayed(a, b);
  await b.context.close(); await until(fa, "/friend left/.test(document.getElementById('note').textContent)");
  await a.context.close(); await c.context.close();
});

test("trollfight: it starts inside the real play page too, and a wrong code says so", async ({ browser }) => {
  const [a, b] = await Promise.all([joinAsKid(browser), joinAsKid(browser)]);
  const open = async (k: Kid) => { await k.page.goto("/arcade/trollfight/play#play"); const f = await gameFrame(k.page, "trollfight"); await f.waitForSelector("#make", { timeout: 60_000 }); return f; };
  const [fa, fb] = await Promise.all([open(a), open(b)]);
  await enter(fb, "ZZZZ"); await until(fb, "/No game with the code ZZZZ/.test(document.getElementById('note').textContent)");
  await fa.click("#make"); await enter(fb, await code(fa));
  for (const f of [fa, fb]) await until(f, "!document.getElementById('hud').hidden && document.getElementById('foeName').textContent === 'FRIEND'");
  expectRelayed(a, b); await a.context.close(); await b.context.close();
});
