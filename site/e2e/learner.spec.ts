// Learning profile and goals through the real pages: the parent reads the notice and turns it on, sets a goal and an interest; the
// child sees them on /profile, picks a goal of their own, and a break says what it is for.
import { test, expect } from "@playwright/test";
import { becomeKid, makeFamily } from "./helpers";

test("parent turns on the learning profile and sets a goal; the child sees it, picks their own, and a break serves it", async ({ page, context }) => {
  const fam = await makeFamily(context, { settings: { allowance: { freePlayMin: 0, maxPlayMin: 90 }, mix: { preset: "balanced", questionsPerBreak: 2 } } });
  await page.goto("/family");
  const panel = page.locator(`[data-learner="${fam.child}"]`);
  await page.locator(`#p-${fam.child}`).getByText("Time limits, learning and progress").click();
  await panel.getByText("Read what is kept").click();
  await expect(panel).toContainText("What is kept");
  await panel.locator("[data-on]").click();
  await panel.locator("select[name=goal]").selectOption("days:3");
  await panel.getByRole("button", { name: "Set goal" }).click();
  await expect(panel).toContainText("0 of 3 this week");
  await panel.locator('[data-pick="interests"][data-id="sports"]').click();
  await expect(panel.locator('[data-pick="interests"][data-id="sports"]')).toHaveAttribute("aria-pressed", "true");
  if (process.env.SHOTS) await panel.screenshot({ path: `${process.env.SHOTS}/family.png` });

  await becomeKid(context, fam);
  await page.goto("/profile");
  const mine = page.locator("#learner-root");
  await expect(mine).toContainText("Practice 3 days a week");
  await expect(mine.getByRole("link").first()).toBeVisible(); // games tagged for sports
  await mine.locator("select[name=goal]").selectOption("skill:science.facts");
  await mine.getByRole("button", { name: "Set goal" }).click();
  await expect(mine).toContainText("Learn Science");
  await expect(mine.locator("form")).toHaveCount(0); // one of their own
  await mine.locator('[data-pick="wants"]').first().click();
  await expect(mine.locator('[data-pick="wants"][aria-pressed="true"]')).toHaveCount(1);
  if (process.env.SHOTS) await page.screenshot({ path: `${process.env.SHOTS}/profile.png`, fullPage: true });

  await page.goto("/arcade/flappy/play#play");
  await expect(page.locator(".mg-pickone button").first()).toContainText("your goal");
  await page.locator(".mg-pickone button").first().click();
  await expect(page.locator(".mg-goal", { hasText: "For your goal" })).toBeVisible();
});

test("turning it off asks first in the site's own box: Cancel keeps it, yes deletes it", async ({ page, context }) => {
  const fam = await makeFamily(context); await page.goto("/family"); page.on("dialog", (d) => { throw new Error(`the browser's own box: ${d.message()}`); });
  const panel = page.locator(`[data-learner="${fam.child}"]`), box = page.getByRole("dialog"), off = panel.getByRole("button", { name: "Turn off and delete these choices, goals and badges" });
  await page.getByText("Time limits, learning and progress").click(); await panel.getByText("Read what is kept").click(); await panel.locator("[data-on]").click();
  await off.click(); await expect(box).toContainText("The interests, goals and badges are deleted now."); await expect(box.getByRole("button", { name: "Cancel" })).toBeFocused();
  await page.keyboard.press("Enter"); await expect(box).toHaveCount(0); await expect(off).toBeVisible();
  await off.click(); await box.getByRole("button", { name: "Turn off and delete" }).click(); await expect(off).toHaveCount(0);
});
