// Getting a family going, whoever found the site first and whoever's phone it is (docs/onboarding.md). Phone size, real pages.
import { test, expect, type Browser, type Page } from "@playwright/test";
import { makeFamily, PASSWORD, uniq, SITE } from "./helpers";

const phone = async (browser: Browser) => { const ctx = await browser.newContext({ baseURL: SITE, viewport: { width: 390, height: 844 }, hasTouch: true }); return { ctx, page: await ctx.newPage() }; };
const shot = async (page: Page, name: string, fullPage = true) => {
  expect(await page.evaluate(() => document.documentElement.scrollWidth), `${name} fits the screen`).toBeLessThanOrEqual(page.viewportSize()!.width);
  if (process.env.SHOTS) await page.screenshot({ path: `${process.env.SHOTS}/${name}.png`, fullPage });
};
const chip = (page: Page) => page.locator("#profile-chip");

test("child first, own phone: time is up, the parent scans the code on another phone, signs up, and the child's phone joins by itself", async ({ browser }) => {
  const kid = await phone(browser), mum = await phone(browser);
  await kid.page.goto("/arcade/flappy/play"); await kid.ctx.request.get("/api/family/play/status"); await kid.ctx.request.post("/api/e2e/guest-spend", { data: { seconds: 15 * 60 } });
  await kid.page.goto("/arcade/flappy/play#play"); await kid.page.reload();
  const way = kid.page.locator(".mg-ov").getByRole("link", { name: "Ask my grown-up" }); await expect(way).toBeVisible({ timeout: 15_000 });
  await shot(kid.page, "k1-time-up", false); await way.click();
  await expect(kid.page.getByRole("heading", { name: "Show this to your grown-up" })).toBeVisible();
  const code = (await kid.page.locator("[data-code]").innerText()).replace(/\s/g, ""); await expect(kid.page.getByRole("img", { name: "QR code" })).toBeVisible(); await shot(kid.page, "k2-code");

  await mum.page.goto(`/family#join=${code}`);
  await expect(mum.page.getByRole("status").first()).toContainText(`${code.slice(0, 3)} ${code.slice(3)}`); await shot(mum.page, "p1-signup");
  await mum.page.locator("#su-em").fill(`${uniq("j")}@example.com`); await mum.page.locator("#su-pw").fill(PASSWORD); await mum.page.locator("#su").click(); await shot(mum.page, "p1b-yes"); await mum.page.getByRole("button", { name: "I am their parent or guardian, and I agree" }).click();
  await expect(mum.page.locator("#waiting")).toContainText("First add your child"); await shot(mum.page, "p2-add");
  const name = await mum.page.locator("#nn").innerText(); await mum.page.locator("#by").fill("2017"); await mum.page.locator("#add").click();
  await expect(mum.page.locator("#waiting")).toContainText("Who uses that device?"); await shot(mum.page, "p3-pick");
  await mum.page.locator("#waiting").getByRole("button", { name }).click();
  await expect(mum.page.getByRole("status").first()).toContainText("can play on their own device now"); await shot(mum.page, "p4-done");

  await expect(kid.page.getByRole("heading", { name: "You're in!" })).toBeVisible({ timeout: 15_000 }); await shot(kid.page, "k3-in");
  await kid.page.getByRole("link", { name: "Pick a game" }).click(); await expect(chip(kid.page)).toContainText(name);
  await kid.ctx.close(); await mum.ctx.close();
});

test("parent first: play on this phone, hand it back, and set up the child's own phone", async ({ browser }) => {
  const mum = await phone(browser), kid = await phone(browser), fam = await makeFamily(mum.ctx), page = mum.page, card = page.locator(`#p-${fam.child}`);
  await page.goto("/family"); await shot(page, "f1-family");
  await card.getByRole("button", { name: "Set up their own phone or tablet" }).click();
  const code = (await card.locator("[data-code]").innerText()).replace(/\s/g, ""); await shot(page, "f2-offer");
  await kid.page.goto("/"); await chip(kid.page).getByRole("button", { name: "Sign in" }).click(); await shot(kid.page, "g1-sign-in", false);
  await kid.page.getByRole("link", { name: /Join your family/ }).click(); await shot(kid.page, "g2-join");
  await kid.page.getByRole("button", { name: "My grown-up gave me a code" }).click(); await kid.page.locator("#code").fill("222 222"); await kid.page.getByRole("button", { name: "Join" }).click();
  await expect(kid.page.getByRole("alert")).toContainText("did not work"); await shot(kid.page, "g3-wrong");
  await kid.page.goto("about:blank"); await kid.page.goto(`/join#${code}`); await kid.page.getByRole("button", { name: "Join on this device" }).click();
  await expect(kid.page.getByText(fam.child)).toBeVisible();

  await card.getByRole("button", { name: "Play on this device" }).click(); await expect(page).toHaveURL(/\/$/); await expect(chip(page)).toContainText(fam.child);
  expect((await mum.ctx.request.get("/api/family/household")).status()).toBe(401); // the child has the phone: parent mode is locked
  await chip(page).getByRole("button").click(); await shot(page, "h1-menu", false); await expect(page.getByRole("button", { name: "Someone else is playing" })).toBeHidden(); // an only child
  await page.getByRole("link", { name: "Family account" }).filter({ visible: true }).last().click(); await expect(page.locator("#li-pw")).toBeVisible(); await expect(page.getByRole("button", { name: "Log in" }).first()).toHaveAttribute("aria-pressed", "true");
  await mum.ctx.close(); await kid.ctx.close();
});

test("on a family's device the top button asks who is playing, and a PIN is asked for on the page", async ({ browser }) => {
  const { ctx, page } = await phone(browser), fam = await makeFamily(ctx), second = uniq("sis");
  expect((await ctx.request.post("/api/family/profiles", { data: { nickname: second, birthYear: 2015, pin: "4821" } })).ok()).toBe(true);
  await ctx.request.post("/api/family/parent/lock"); await page.goto("/"); await chip(page).getByRole("button", { name: "Sign in" }).click();
  const who = page.getByRole("dialog", { name: "Who's playing?" }); await expect(who).toBeVisible(); await shot(page, "w1-who", false);
  await who.getByRole("button", { name: second }).click(); const pin = page.getByRole("dialog"); await pin.getByLabel("Your PIN").fill("1111"); await pin.getByRole("button", { name: "Play" }).click();
  await expect(pin.getByRole("alert")).toHaveText("That PIN did not work."); await shot(page, "w2-pin", false);
  await pin.getByLabel("Your PIN").fill("4821"); await pin.getByRole("button", { name: "Play" }).click(); await expect(chip(page)).toContainText(second);
  await chip(page).getByRole("button").click(); await page.getByRole("button", { name: "Someone else is playing" }).click(); await page.getByRole("dialog").getByRole("button", { name: fam.child }).click();
  await expect(chip(page)).toContainText(fam.child);
  await chip(page).getByRole("button").click(); await page.getByRole("button", { name: "Someone else is playing" }).click(); await page.getByRole("button", { name: "I'm not on this list" }).click();
  await expect(page.getByRole("dialog", { name: "Sign in" })).toBeVisible();
  await ctx.close();
});

test("a parent types the code from the child's screen; a wrong one says what to do", async ({ browser }) => {
  const { ctx, page } = await phone(browser), kid = await phone(browser), fam = await makeFamily(ctx); await page.goto("/family");
  const typed = async (c: string) => { if (!(await page.locator("#tc").isVisible())) await page.getByText("My child's screen shows a code").click(); await page.locator("#tc").fill(c); await page.locator("#typed").getByRole("button", { name: "Next" }).click(); await page.locator("#waiting").getByRole("button", { name: fam.child }).click(); };
  await typed("zzz zzz"); await expect(page.locator("#waiting").getByRole("alert")).toContainText("Ask your child to show a new one");
  await page.getByRole("button", { name: "Not my child's device" }).click(); await expect(page.locator("#waiting")).toHaveCount(0);
  await kid.page.goto("/join#ask"); await typed(await kid.page.locator("[data-code]").innerText());
  await expect(kid.page.getByRole("heading", { name: "You're in!" })).toBeVisible({ timeout: 15_000 });
  await ctx.close(); await kid.ctx.close();
});

test("a reset link that has ended says so", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 }); await page.goto("/family#reset=nonsense"); await page.locator("#rs-pw").fill("a brand new password"); await page.getByRole("button", { name: "Save it and log in" }).click();
  await expect(page.getByRole("alert").first()).toContainText("ended or was used already"); await shot(page, "r1-reset");
  await page.getByRole("button", { name: "Go to log in" }).click(); await expect(page.locator("#li-em")).toBeVisible();
});
