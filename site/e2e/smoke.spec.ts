import { test, expect } from "@playwright/test";
test("site boots with in-memory storage", async ({ page, request }) => {
  const r = await request.get("/api/leaderboard?game=flappy&limit=3");
  expect(r.status()).toBe(200);
  // The arcade's old address leads to the one catalogue, and a game opens from there.
  await page.goto("/arcade");
  await expect(page).toHaveURL(/:\d+\/$/);
  await page.getByRole("searchbox").fill("flappy");
  await page.locator("#results .cart").first().click();
  await expect(page).toHaveURL(/\/arcade\/flappy\/play/);
});
