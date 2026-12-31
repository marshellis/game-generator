// The boxes a password manager fills: two fixed forms on /family (hidden, never redrawn), names and a method on every one, our own words when
// a password is too short, and nothing typed in the address. What 1Password itself does with them is not tested here.
import { test, expect, type Browser, type Page } from "@playwright/test";
import { makeFamily, PASSWORD, SITE, uniq } from "./helpers";

test.describe.configure({ mode: "parallel" });
const phone = async (browser: Browser) => { const ctx = await browser.newContext({ baseURL: SITE, viewport: { width: 390, height: 844 } }); return { ctx, page: await ctx.newPage() }; };
const posts = (p: Page) => { const w: string[] = []; p.on("request", (r) => { if (r.method() !== "GET" && r.url().includes("/parent/")) w.push(r.url().split("/parent/")[1]!); }); return w; };
const tab = (p: Page, name: string) => p.locator(".tabs").getByRole("button", { name });
/** Every password on the page: in a form that posts, with a name; a new one with its rules. */
const boxes = (p: Page) => p.locator("input[type=password]").evaluateAll((all) => (all as HTMLInputElement[]).map((x) => ({ name: x.name, method: x.form?.method, says: x.autocomplete, rules: x.getAttribute("passwordrules"), min: x.minLength, max: x.maxLength })));
const NEW = { name: "new-password", method: "post", says: "new-password", rules: "minlength: 10; maxlength: 200; allowed: ascii-printable;", min: 10, max: 200 }, NOW = { name: "current-password", method: "post", says: "current-password", rules: null, min: -1, max: 200 };

test("both forms are in the page from the start, and the tabs only hide them", async ({ page, request }) => {
  const html = await (await request.get("/family")).text(); for (const id of ["signup", "login", "su-em", "su-pw", "li-em", "li-pw"]) expect(html).toContain(`id="${id}"`);
  await page.goto("/family"); await expect(page.locator("#signup")).toBeVisible(); await expect(page.locator("#login")).toBeHidden(); expect(await boxes(page)).toEqual([NEW, NOW]);
  const kept = await page.evaluateHandle(() => [...document.querySelectorAll("#enter input")]);
  await page.locator("#su-em").fill("a@example.com"); await tab(page, "Log in").click();
  await expect(page.locator("#login")).toBeVisible(); await expect(page.locator("#signup")).toBeHidden(); await expect(tab(page, "Log in")).toHaveAttribute("aria-pressed", "true"); await expect(tab(page, "New here")).toHaveAttribute("aria-pressed", "false");
  await tab(page, "New here").click(); await expect(page.locator("#su-em")).toBeVisible(); await expect(page.locator("#su-em")).toHaveValue("a@example.com");
  expect(await kept.evaluate((was) => { const now = [...document.querySelectorAll("#enter input")]; return now.length === was.length && now.every((x, i) => x === was[i]); })).toBe(true);
});

test("sign up and log in, with Enter and with the button; a short and a wrong password are said in our words", async ({ page }) => {
  const email = `${uniq("pw")}@example.com`, sent = posts(page); await page.goto("/family");
  await page.locator("#su-em").fill(email); await page.locator("#co").check(); await page.locator("#su-pw").pressSequentially("short"); await page.locator("#su").click();
  await expect(page.locator("#su-er")).toHaveText("Password needs at least 10 characters."); await expect(page.locator("#su-pw")).toBeFocused(); expect(sent).toEqual([]);
  if (process.env.SHOTS) await page.screenshot({ path: `${process.env.SHOTS}/pw-signup.png`, fullPage: true });
  await page.locator("#su-pw").fill(PASSWORD); await page.keyboard.press("Enter"); await expect(page.locator("#lock")).toBeVisible(); await expect(page.locator("#enter")).toBeHidden(); expect(sent).toEqual(["signup"]);
  expect(await page.locator("#enter input[type=password]").evaluateAll((x) => (x as HTMLInputElement[]).map((i) => i.value))).toEqual(["", ""]);
  await page.locator("#lock").click(); await expect(page.locator("#li-pw")).toBeVisible();
  await page.locator("#li-em").fill(email); await page.locator("#li-pw").fill("not-the-password"); await page.keyboard.press("Enter"); await expect(page.locator("#li-er")).toHaveText("Wrong email or password.");
  if (process.env.SHOTS) await page.screenshot({ path: `${process.env.SHOTS}/pw-login.png`, fullPage: true });
  await tab(page, "New here").click(); await tab(page, "Log in").click(); await expect(page.locator("#li-er")).toHaveText("");
  await page.locator("#li-pw").fill(PASSWORD); await page.locator("#li").click(); await expect(page.locator("#lock")).toBeVisible(); expect(page.url()).toBe(`${SITE}/family`);
});

test("a parent who has an account logs in from the child's code", async ({ browser }) => {
  const mum = await phone(browser), kid = await phone(browser), fam = await makeFamily(mum.ctx); await mum.ctx.request.post("/api/family/parent/lock");
  await kid.page.goto("/join#ask"); const code = (await kid.page.locator("[data-code]").innerText()).replace(/\s/g, "");
  await mum.page.goto(`/family#join=${code}`); await expect(mum.page.locator("#joins")).toContainText(`${code.slice(0, 3)} ${code.slice(3)}`); await expect(mum.page.locator("#login")).toBeVisible();
  await mum.page.locator("#li-em").fill(fam.email); await mum.page.locator("#li-pw").fill(PASSWORD); await mum.page.keyboard.press("Enter");
  await mum.page.locator("#waiting").getByRole("button", { name: fam.child }).click(); await expect(kid.page.getByRole("heading", { name: "You're in!" })).toBeVisible({ timeout: 15_000 });
  await mum.ctx.close(); await kid.ctx.close();
});

test("the other boxes: a new password, a parent's password, and a child's PIN that a password manager leaves alone", async ({ page, context }) => {
  await page.goto("/family#reset=nonsense"); expect(await boxes(page)).toContainEqual(NEW); await page.locator("#rs-pw").pressSequentially("short"); await page.keyboard.press("Enter"); await expect(page.locator("#er")).toHaveText("Password needs at least 10 characters.");
  await page.getByRole("button", { name: "Go to log in" }).click(); await expect(page.locator("#li-em")).toBeVisible();
  const fam = await makeFamily(context); await page.goto("about:blank"); await page.goto("/family"); await expect(page.locator("#np")).toHaveAttribute("data-1p-ignore", "");
  await page.getByText("Time limits, learning and progress").click(); await page.locator(`#p-${fam.child} [data-act="delete"]`).click(); const box = page.getByRole("dialog");
  await expect(box.locator("form")).toHaveAttribute("method", "post"); await expect(box.getByLabel("Your parent password")).toHaveAttribute("name", "current-password"); await expect(box.locator("[name=email]")).toHaveValue(fam.email); await page.keyboard.press("Escape");
  await page.locator(`#p-${fam.child} [data-act="pin"]`).click(); await expect(box.getByLabel("New PIN")).toHaveAttribute("data-1p-ignore", "");
});
