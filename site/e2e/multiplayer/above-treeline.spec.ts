import { test, expect, joinAsKid, gameFrame, until } from "./harness";

test("above-treeline: one kid starts a ski party, another types the code, and both see each other by nickname", async ({ browser }) => {
  const [a, b] = await Promise.all([joinAsKid(browser), joinAsKid(browser)]);
  for (const k of [a, b]) await k.page.goto("/arcade/above-treeline/play#play");
  const [fa, fb] = [await gameFrame(a.page, "above-treeline"), await gameFrame(b.page, "above-treeline")];
  for (const f of [fa, fb]) await until(f, "window.__ready === true");
  await fa.locator("#friends").click();
  await fa.locator("#party .big").click();
  const code = (await fa.locator("#party .code").textContent({ timeout: 60_000 }))!;
  expect(code).toMatch(/^[B-Z]{5}$/);
  await fb.locator("#friends").click();
  await fb.locator("#party input").fill(code.toLowerCase());
  await fb.locator("#party .type button").click();
  await expect(fb.locator("#party .pals b")).toHaveText(a.fam.child, { timeout: 60_000 });
  await expect(fa.locator("#party .pals b")).toHaveText(b.fam.child, { timeout: 60_000 });
  await until(fa, "[...__ski.party.pals.values()].every((p) => p.here)");   // where the friend is came through too
  await b.context.close();
  await expect(fa.locator("#party .pals b")).toHaveCount(0, { timeout: 60_000 });
  await a.context.close();
});
