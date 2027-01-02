// A sign-up people know: two boxes and a button, all on the first screen; the notice and the yes come after it (docs/legal/ftc-check.md). This site sends
// no email, so what the page shows with email is set up here; the live check (marshellis/bailey tests/live_family.py) uses real ones.
import { test, expect, type Page } from "@playwright/test";
import { makeFamily, PASSWORD, uniq } from "./helpers";

const shot = async (p: Page, name: string, fullPage = true) => { if (process.env.SHOTS) await p.screenshot({ path: `${process.env.SHOTS}/${name}.png`, fullPage }); };
const sizes = { phone: { width: 390, height: 844 }, laptop: { width: 1280, height: 800 } };
const onScreen = async (p: Page, at: string) => { const box = (await p.locator(at).boundingBox())!; expect(box.y + box.height, at).toBeLessThanOrEqual(p.viewportSize()!.height); };
const noSideways = async (p: Page) => expect(await p.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);

for (const [name, size] of Object.entries(sizes)) test(`both forms fit the first screen of a ${name}, also with a child's code`, async ({ page }) => {
  await page.setViewportSize(size); await page.goto("/family"); await expect(page.getByRole("heading", { level: 1 })).toHaveText("Make a family account");
  for (const at of ["#su", "#su-small"]) await onScreen(page, at); await noSideways(page); await shot(page, `signup-${name}`, false);
  await expect(page.locator("#su-small").getByRole("link", { name: "Privacy policy" })).toHaveAttribute("href", "/privacy"); await expect(page.locator("#su-small").getByRole("link", { name: "Terms" })).toHaveAttribute("href", "/terms");
  await page.locator(".tabs").getByRole("button", { name: "Log in" }).click(); await expect(page.getByRole("heading", { level: 1 })).toHaveText("Log in"); await onScreen(page, "#li"); await shot(page, `login-${name}`, false);
  await expect(page.locator("#ages")).toBeHidden(); await page.getByRole("button", { name: "Choose which games guests see" }).click(); await expect(page.locator("#device-ages")).toBeFocused();
  await page.goto("about:blank"); await page.goto("/family#join=ABC234"); await expect(page.locator("#joins")).toContainText("ABC 234"); await onScreen(page, "#su"); await shot(page, `signup-code-${name}`, false);
  await page.setViewportSize({ width: 320, height: 700 }); await noSideways(page); expect((await page.locator(".site-head .site-nav").boundingBox())!.height).toBeLessThan(60); // the menu stays on one line
});

test("after sign-up: check your email; send again; start again; and the page goes on when the yes was pressed elsewhere", async ({ page }) => {
  const email = `${uniq("w")}@example.com`, real = "**/api/family/household"; let waiting = true, again = 0;
  await page.route(real, async (r) => { const res = await r.fetch(); if (!res.ok() || !waiting) return r.fulfill({ response: res }); const j = await res.json(); return r.fulfill({ response: res, json: { ...j, consent: { ...j.consent, waiting: true, method: "waiting" } } }); });
  await page.setViewportSize(sizes.phone); await page.goto("/family"); await page.locator("#su-em").fill(email); await page.locator("#su-pw").fill(PASSWORD); await page.locator("#su").click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Check your email"); await expect(page.getByText(email)).toBeVisible(); await expect(page.getByText("We save:")).toHaveCount(0); await expect(page.locator("#add, #claim form")).toHaveCount(0); await shot(page, "signup-check");
  await page.route("**/api/family/parent/agree", (r) => { again++; return r.fulfill({ status: 429, json: { error: "email-just-sent" } }); });
  await page.getByRole("button", { name: "Send the email again" }).click(); await expect(page.getByRole("alert").filter({ hasText: "We just sent one" })).toBeVisible(); expect(again).toBe(1); await page.unroute("**/api/family/parent/agree");
  // The yes, somewhere else; coming back to this page is enough.
  const { version } = await (await page.request.get("/api/family/notice")).json(); await page.request.post("/api/family/parent/agree", { data: { version } }); waiting = false;
  await page.evaluate(() => document.dispatchEvent(new Event("visibilitychange"))); await expect(page.getByRole("heading", { level: 1 })).toHaveText("Add your child"); await onScreen(page, "#add"); await noSideways(page); await shot(page, "signup-add");
  // One thing to do: everything else is there, and closed.
  await expect(page.getByRole("button").filter({ visible: true }).and(page.locator("#fam button"))).toHaveText(["Another one", "Add my child"]); await expect(page.locator("#ages, #withdraw, #claim form, #tc")).toHaveCount(4); for (const at of ["#ages", "#withdraw", "#claim form", "#tc"]) await expect(page.locator(at)).toBeHidden();
  await page.locator("summary", { hasText: "Your account and data" }).focus(); await page.keyboard.press("Enter"); await expect(page.locator("#withdraw")).toBeVisible(); await expect(page.locator("#lock")).toBeVisible(); await expect(page.getByText(email)).toBeVisible(); await noSideways(page); await shot(page, "signup-add-open"); await page.setViewportSize({ width: 320, height: 700 }); await noSideways(page); await page.setViewportSize(sizes.phone); await page.getByText("Your account and data").click();
  await expect(page.locator(".site-head").getByRole("link", { name: "Family account" })).toHaveAttribute("aria-current", "page"); await expect(page.locator("#profile-chip button")).toHaveCount(0); // no "Sign in" for somebody who is in
  await page.locator("#by").fill("2016"); await page.locator("#add").click(); await expect(page.getByText("is ready. How will they play?")).toBeVisible(); await expect(page.locator("#by")).toBeHidden(); await expect(page.locator("#withdraw")).toBeHidden(); await shot(page, "signup-one");
});

test("a wrong address: start again, and the form is there", async ({ page }) => {
  await page.route("**/api/family/household", async (r) => { const res = await r.fetch(); if (!res.ok()) return r.fulfill({ response: res }); const j = await res.json(); return r.fulfill({ response: res, json: { ...j, consent: { ...j.consent, waiting: true, method: "waiting" } } }); });
  await page.goto("/family"); await page.locator("#su-em").fill(`${uniq("w")}@example.com`); await page.locator("#su-pw").fill(PASSWORD); await page.locator("#su").click();
  await page.getByRole("button", { name: "Wrong address? Start again" }).click(); await expect(page.locator("#su-em")).toBeVisible(); await expect(page.locator("#su-em")).toHaveValue("");
});

for (const [name, size] of Object.entries(sizes)) test(`"Verify my account" in the email, on a ${name}: that click is all, and it lands where the kids are added`, async ({ page, context }) => {
  await page.setViewportSize(size); const bodies: unknown[] = []; let who = "mum@example.com"; const api = "**/api/family/parent/verify"; await page.route(api, (r) => { bodies.push(r.request().postDataJSON()); return r.fulfill({ json: { ok: true, email: who } }); });
  // An old email, opened again where nobody is logged in: the log-in form, with the address in it.
  await page.goto("/family#verify=abc"); await expect(page.getByText("Your account is verified. Log in to add your kids.")).toBeVisible(); await expect(page.locator("#li-em")).toHaveValue("mum@example.com"); await expect(page.locator("#li-pw")).toBeFocused(); await shot(page, `verify-login-${name}`);
  await makeFamily(context); who = (await (await page.request.get("/api/family/household")).json()).email; await page.goto("about:blank"); await page.goto("/family#verify=abc"); await expect(page.getByText("Add another child")).toBeVisible();
  await expect(page.getByText("Your account is verified.", { exact: true })).toBeVisible(); await expect(page.getByText("We save:")).toHaveCount(0); await expect(page.getByRole("button", { name: /agree/ })).toHaveCount(0); expect(page.url()).not.toContain("verify="); expect(bodies).toEqual([{ token: "abc" }, { token: "abc" }]); await noSideways(page); await shot(page, `verify-${name}`);
  await page.unroute(api); await page.goto("about:blank"); await page.goto("/family#verify=abc"); await expect(page.getByRole("heading", { level: 1 })).toHaveText("This did not work"); await expect(page.getByText("This link has ended.")).toBeVisible(); await shot(page, `verify-ended-${name}`);
});

for (const [name, size] of Object.entries(sizes)) test(`a family asked again, on a ${name}: the whole notice behind the link, then one button; here or in another browser`, async ({ page, context }) => {
  await page.setViewportSize(size); let body: unknown; await page.route("**/api/family/parent/consent", (r) => { body = r.request().postDataJSON(); return r.fulfill({ json: { ok: true, email: "mum@example.com" } }); });
  await page.goto("/family#yes=abc"); await expect(page.getByRole("heading", { level: 1 })).toHaveText("Is this OK with you?"); const { text } = await (await page.request.get("/api/family/notice")).json();
  for (const line of text) await expect(page.getByText(line)).toBeVisible(); await noSideways(page); await shot(page, `yes-${name}`); expect(body).toBeUndefined();
  const yes = page.getByRole("button", { name: "I am their parent or guardian, and I agree" }), last = page.getByText(text.at(-1)); expect((await yes.boundingBox())!.y).toBeGreaterThan((await last.boundingBox())!.y);
  await yes.click(); await expect(page.getByText("Log in to add your kids.")).toBeVisible(); expect(body).toEqual({ token: "abc" }); await expect(page.locator("#li-em")).toHaveValue("mum@example.com"); await expect(page.locator("#li-pw")).toBeFocused(); await shot(page, `yes-login-${name}`);
  await makeFamily(context); await page.goto("about:blank"); await page.goto("/family#yes=abc"); await yes.click(); await expect(page.getByText("Thank you, your yes is saved.")).toBeVisible(); await expect(page.getByText("Add another child")).toBeVisible();
});
