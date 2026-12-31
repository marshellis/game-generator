// Behind the email of a family account we prepared (lib/family/made.ts; the server's side is test/sim/made.sim.test.ts). This site sends no email, so
// the answers are written here; the page, the form and what it sends are real.
import { test, expect, type Page } from "@playwright/test";
import { PASSWORD } from "./helpers";

const waits = { email: "gran@example.com", isNew: true, agreed: false, children: [2014, 2017] };
/** Answers like the server, and keeps what the page sent. */
async function server(page: Page, view: object, answer: { status?: number; json: object } = { json: { children: ["brave-fox-12"] } }) {
  const sent: any[] = [];
  await page.route("**/api/family/parent/start", (r) => { const b = r.request().postDataJSON(); sent.push(b); return r.fulfill(b.version === undefined ? { json: view } : { status: answer.status ?? 200, json: answer.json }); });
  return sent;
}
test.use({ viewport: { width: 390, height: 844 } });

test("a new family: the children, the notice, a password and one button", async ({ page }) => {
  const sent = await server(page, waits); await page.goto("/family#start=abc.def");
  await expect(page.getByRole("heading", { name: "Your family account is ready" })).toBeVisible(); await expect(page.getByText("We save:")).toBeVisible();
  await expect(page.locator("#st-em")).toHaveValue("gran@example.com"); await expect(page.getByLabel("Born in 2014")).toBeChecked();
  const wide = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth); expect(wide).toBeLessThanOrEqual(0);
  if (process.env.SHOTS) await page.screenshot({ path: `${process.env.SHOTS}/made-new.png`, fullPage: true });
  expect(sent).toEqual([{ token: "abc.def" }]);   // looking agrees to nothing
  const go = page.getByRole("button", { name: "I am their parent or guardian, and I agree" });
  await page.locator("#st-pw").fill("short"); await go.click(); await expect(page.locator("#er")).toHaveText("Password needs at least 10 characters."); expect(sent).toHaveLength(1);
  await page.getByLabel("Born in 2014").uncheck(); await page.locator("#st-pw").fill(PASSWORD); await go.click(); await expect.poll(() => sent.length).toBe(2);
  expect(sent[1]).toMatchObject({ token: "abc.def", children: [1], password: PASSWORD }); expect(sent[1].version).toBeTruthy(); await expect(page).toHaveURL(/\/family$/);
});

test("a family that is there: no password, and it says who was added", async ({ page }) => {
  const sent = await server(page, { ...waits, isNew: false, agreed: true, children: [2018] }); await page.goto("/family#start=abc.def");
  await expect(page.getByRole("heading", { name: "Add to your family" })).toBeVisible(); await expect(page.locator("#st-pw")).toHaveCount(0); await expect(page.getByText("Nothing changes.")).toBeVisible();
  await page.getByRole("button", { name: /I agree/ }).click(); await expect(page.getByRole("status").first()).toContainText("Added: brave-fox-12."); expect(sent[1].password).toBeUndefined();
  if (process.env.SHOTS) await page.screenshot({ path: `${process.env.SHOTS}/made-add.png`, fullPage: true });
});

test("a link that has ended, and an email that did not go out, say so", async ({ page }) => {
  await page.goto("/family#start=abc.def"); await expect(page.getByRole("heading", { name: "This did not open" })).toBeVisible();   // the real server
  await page.getByRole("button", { name: "Go to log in" }).click(); await expect(page.locator("#login")).toBeVisible();
  await server(page, waits, { status: 502, json: { error: "email-failed" } }); await page.goto("about:blank"); await page.goto("/family#start=abc.def");
  await page.locator("#st-pw").fill(PASSWORD); await page.getByRole("button", { name: /I agree/ }).click(); await expect(page.locator("#er")).toContainText("could not send the email");
});
