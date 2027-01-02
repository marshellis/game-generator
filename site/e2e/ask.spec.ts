// The site's own "are you sure?" and password boxes (lib/ask-client.ts) on the family page: what each asks, a wrong password,
// Escape and Cancel that change nothing, the keyboard, and never one of the browser's own boxes.
// The owners' page is in studio.spec.ts: there is one owner at a time, so its tests run one after another.
import { test, expect, type APIRequestContext, type Page } from "@playwright/test";
import { makeFamily, PASSWORD } from "./helpers";

test.describe.configure({ mode: "parallel" });
const WRONG = "not-the-password", box = (p: Page) => p.getByRole("dialog"), pw = (p: Page) => box(p).getByLabel("Your parent password");
const noneOfTheBrowsers = (p: Page) => p.on("dialog", (d) => { throw new Error(`the browser's own box: ${d.message()}`); });
/** Every write the page sends, so "nothing was changed" is more than how it looks. */
const writes = (p: Page) => { const w: string[] = []; p.on("request", (r) => { if (r.method() !== "GET" && r.url().includes("/api/family/")) w.push(`${r.method()} ${r.url().split("/api/family/")[1]}`); }); return w; };
const there = async (r: APIRequestContext, child: string) => (await r.get(`/api/family/profiles/${child}/export`)).ok();

test("deleting a child: Escape and Cancel change nothing, a wrong password is said in the box, the right one deletes", async ({ page, context }) => {
  noneOfTheBrowsers(page); const f = await makeFamily(context), sent = writes(page); await page.goto("/family");
  await page.getByText("Time limits, learning and progress").click(); const press = page.locator(`#p-${f.child} [data-act="delete"]`);
  await press.click(); await expect(box(page)).toHaveAccessibleName(`Delete ${f.child}?`); await expect(box(page)).toContainText("all their progress and scores");
  await expect(pw(page)).toBeFocused(); await expect(pw(page)).toHaveAttribute("type", "password"); await expect(pw(page)).toHaveAttribute("autocomplete", "current-password");
  await page.keyboard.type(PASSWORD); await page.keyboard.press("Escape"); await expect(box(page)).toHaveCount(0); await expect(press).toBeFocused();
  await press.click(); await expect(pw(page)).toHaveValue(""); await pw(page).fill(PASSWORD); await box(page).getByRole("button", { name: "Cancel" }).click(); await expect(box(page)).toHaveCount(0);
  await press.click(); await page.keyboard.press("Enter"); await expect(box(page)).toBeVisible(); expect(sent).toEqual([]);   // no password: it asks for one
  await page.keyboard.type(WRONG); await page.keyboard.press("Enter"); await expect(box(page).getByRole("alert")).toHaveText("That password didn't match."); await expect(pw(page)).toBeFocused();
  expect(sent).toHaveLength(1); expect(await there(context.request, f.child)).toBe(true);
  await page.keyboard.type(PASSWORD); await page.keyboard.press("Enter"); await expect(page.locator(`#p-${f.child}`)).toHaveCount(0); expect(await there(context.request, f.child)).toBe(false);
  expect(await page.evaluate((s) => document.documentElement.outerHTML.includes(s) || JSON.stringify([{ ...localStorage }, { ...sessionStorage }, location.href]).includes(s), PASSWORD)).toBe(false);
});

test("taking back the yes: the box names the children, the Tab key stays in it, a wrong password deletes nothing", async ({ page, context }) => {
  noneOfTheBrowsers(page); const f = await makeFamily(context), sent = writes(page); await page.goto("/family"); await page.getByText("Your account and data").click();
  const press = page.getByRole("button", { name: "Take back my yes and delete everything" }); await press.click();
  await expect(box(page)).toContainText(`This deletes your account, ${f.child}, all scores and all progress, for good.`);
  for (let i = 0; i < 6; i++) { await page.keyboard.press("Tab"); expect(await page.evaluate(() => document.activeElement === document.body || !!document.activeElement?.closest("dialog"))).toBe(true); }
  await box(page).getByRole("button", { name: "Cancel" }).click(); expect(sent).toEqual([]);
  await press.click(); await pw(page).fill(WRONG); await box(page).getByRole("button", { name: "Delete everything" }).click(); await expect(box(page).getByRole("alert")).toHaveText("That password didn't match."); expect(await there(context.request, f.child)).toBe(true);
  await pw(page).fill(PASSWORD); await box(page).getByRole("button", { name: "Delete everything" }).click(); await expect(page).toHaveURL(/\/$/);
  expect((await page.request.post("/api/family/parent/login", { data: { email: f.email, password: PASSWORD } })).status()).toBe(401);
});

test("a PIN and a nickname: too short is said in the box, another name can be drawn, Cancel keeps the old one", async ({ page, context }) => {
  noneOfTheBrowsers(page); const f = await makeFamily(context), sent = writes(page); await page.goto("/family"); await page.getByText("Time limits, learning and progress").click();
  const kid = page.locator(`#p-${f.child}`); await kid.locator('[data-act="pin"]').click(); const pin = box(page).getByLabel("New PIN"); await page.keyboard.press("Escape"); expect(sent).toEqual([]);
  await kid.locator('[data-act="pin"]').click(); await pin.fill("12"); await page.keyboard.press("Enter"); await expect(box(page).getByRole("alert")).toHaveText("PIN must be 4–8 digits.");
  await pin.fill("4821"); await box(page).getByRole("button", { name: "Save the PIN" }).click(); await expect(box(page)).toHaveCount(0); await expect(kid.locator('[data-act="nopin"]')).toHaveCount(1); sent.length = 0;
  await kid.locator('[data-act="nick"]').click(); const name = async () => /“(.+)”/.exec(await box(page).innerText())![1]!; const first = await name();
  await box(page).getByRole("button", { name: "Another one" }).click(); await expect.poll(name).not.toBe(first); const second = await name(); await box(page).getByRole("button", { name: "Cancel" }).click(); await expect(kid).toBeVisible(); expect(sent).toEqual([]);
  await kid.locator('[data-act="nick"]').click(); const third = await name(); await box(page).getByRole("button", { name: "Use this nickname" }).click(); await expect(page.locator(`#p-${third}`)).toBeVisible(); expect(third).not.toBe(second);
});

test("ending a subscription: a wrong password keeps it, and a report they do not have is told", async ({ page, context }) => {
  noneOfTheBrowsers(page); await makeFamily(context); const got: string[] = [];
  await page.route("**/api/family/billing/subscription", async (r) => { const a = await r.fetch(); await r.fulfill({ response: a, json: { ...(await a.json()), selling: true, alsoPaying: [], offers: [], bought: [{ id: "s", name: "Family, yearly", source: "stripe", kind: "subscription", status: "active", renews: true, until: Date.UTC(2027, 0, 20), price: null, opens: [] }] } }); });
  await page.route("**/api/family/billing/cancel", async (r) => { const b = r.request().postDataJSON(); got.push(b.id); await (b.password === PASSWORD ? r.fulfill({ json: { ok: true } }) : r.fulfill({ status: 403, json: { error: "password-required" } })); });
  await page.route("**/progress", (r) => r.fulfill({ status: 402, json: { error: "not-in-plan" } }));
  await page.goto("/family"); const press = page.locator('[data-cancel="s"]'); await press.click(); await expect(box(page)).toContainText("You keep access until the end of the period you paid for."); await box(page).getByRole("button", { name: "Keep it" }).click(); expect(got).toEqual([]);
  await press.click(); await pw(page).fill(WRONG); await page.keyboard.press("Enter"); await expect(box(page).getByRole("alert")).toHaveText("That password didn't match.");
  await pw(page).fill(PASSWORD); await page.keyboard.press("Enter"); await expect(box(page)).toHaveCount(0); expect(got).toEqual(["s", "s"]);
  await page.getByText("Time limits, learning and progress").click(); await page.locator('[data-act="progress"]').click(); await expect(box(page)).toContainText("Progress reports are not part of what your family has."); await expect(box(page).getByRole("button", { name: "OK" })).toBeFocused(); await page.keyboard.press("Enter"); await expect(box(page)).toHaveCount(0);
});

test("a yes that is on its way cannot be cancelled any more, and a site that does not answer is said", async ({ page, context }) => {
  noneOfTheBrowsers(page); const f = await makeFamily(context); await page.goto("/family"); await page.getByText("Time limits, learning and progress").click();
  let go = () => {}; const wait = new Promise<void>((y) => { go = y; }); await page.route(`**/api/family/profiles/${f.child}`, async (r) => { await wait; await r.abort(); });
  await page.locator('[data-act="delete"]').click(); await pw(page).fill(PASSWORD); await page.keyboard.press("Enter"); await expect(box(page).getByRole("button", { name: "Cancel" })).toBeDisabled();
  await page.keyboard.press("Escape"); await expect(box(page)).toBeVisible(); go(); await expect(box(page).getByRole("alert")).toHaveText("We could not reach the site. Try again."); await expect(page.locator(`#p-${f.child}`)).toHaveCount(1);
});
