// Every arcade game, in a real browser, on the isolated origin. Cannot check game RULES (they are the kids' own
// code) but does catch the failures that matter most: game won't load, throws on start, renders nothing, dies on
// input, escapes its sandbox, or ignores the parent's time limit.
import { test, expect, type Page } from "@playwright/test";
import { gamesToTest, becomeKid, gameFrame, makeFamily, watchPolicy } from "./helpers";
import { ORIGINS } from "../playwright.config";

// Its tests do not share anything, so they can be dealt out one by one to the parallel parts of a CI run.
test.describe.configure({ mode: "parallel" });

// Multiplayer servers live on the public internet; a test must never create rooms on them. The game has to cope.
const blockRealtime = (page: Page) => page.route(/\.fly\.dev|peerjs|stun\.|metered\.|googleapis/i, (r) => r.abort());
// Headless CI has no GPU; 3D games log this and nothing else is wrong.
const ENV_NOISE = /WebGL|webgl|GPU|AudioContext|autoplay|Failed to load resource|net::ERR|WebSocket|ERR_BLOCKED|Pointer ?lock|requestPointerLock|fullscreen/i;
// WebKit only, and not an exception: every Unity WebGL build probes navigator.mediaDevices.enumerateDevices() at
// startup (webcam/mic support). The host iframe grants no camera/microphone (`frameAllow`; only a game that declares it gets a camera), so
// WebKit logs "Permission policy 'Camera'|'Microphone' check failed for document with origin '…'" and "Not allowed
// to call enumerateDevices." as console errors; Unity catches the call. Playwright's WebKit backend reports every
// console error with source "javascript" as a pageerror, split at the first ':' (hence the truncated
// "/127.0.0.1:4321'." messages). Matched on the full text (e.stack) so a real exception never slips through.
const WEBKIT_MEDIA_POLICY_NOISE = /^(Permission policy '(Camera|Microphone)' check failed for document with origin '[^']*'\.|Not allowed to call enumerateDevices\.)(\n|$)/;

// WebKit only: this file's own isolation probe (below) has the game ask the site's family API and expects the browser to refuse. WebKit
// sometimes logs that refusal as a pageerror. The probe itself still asserts that the request was blocked.
// The same words come when WebKit drops one of the page's own calls to its own site (the picker); a site is never refused by itself.
const WEBKIT_PROBE_NOISE = /\/localhost:\d+\/api\/family\/(household|picker) due to access control checks\.$/;

// Software-rendered 3D / wasm engines can starve the main thread on a CI box; load + one click is the honest check there. Such a game says
// "checks": { "slow": true } in its game.json (ragdoll-siege hung once when the box was busy; grand-theft-marshall and lava-run time out screenshotting).

// A small window: without a graphics card a 3D game spends the whole machine on drawing pixels, and nothing here depends on their number.
test.use({ viewport: { width: 720, height: 540 }, deviceScaleFactor: 1 });

for (const { slug, file, checks, isolated } of gamesToTest()) {
  test.describe(slug, () => {
    test("loads on the isolated origin, renders, survives input, stays inside its sandbox", async ({ page, browserName }) => {
      test.setTimeout(240_000);   // most need 15 s; a 3D game drawn without a graphics card, beside another one, has needed 100
      const errors: string[] = [];
      page.on("pageerror", (e) => {
        if (ENV_NOISE.test(e.message)) return;
        if (browserName === "webkit" && WEBKIT_MEDIA_POLICY_NOISE.test(e.stack ?? "")) return;
        if (browserName === "webkit" && WEBKIT_PROBE_NOISE.test(e.message)) return;
        errors.push(e.message.slice(0, 160));
      });
      const refused = await watchPolicy(page);
      await blockRealtime(page);
      await page.goto(`/arcade/${slug}/play#play`);
      const frameEl = page.locator("#game-frame");
      await expect(frameEl).toHaveAttribute("src", `${ORIGINS.PLAY}${file}`, { timeout: 15_000 });
      const frame = await gameFrame(page, slug);
      await expect(page.locator(".mg-ov")).toHaveCount(0);   // a guest: no sign-in wall, no gate, no learning first
      // 1. isolation first, while the page is still responsive (a software-rendered 3D/wasm game can starve the main thread)
      const probe = await frame.evaluate(async (site) => {
        const st = async (u: string, o?: RequestInit) => { try { return (await fetch(u, o)).status; } catch { return "blocked"; } };
        const cookie = (() => { try { return document.cookie; } catch { return ""; } })();   // (a frame without an origin may not even ask)
        return { cookie, origin: self.origin, cross: await st(site + "/api/family/household", { credentials: "include" }), away: await st("https://elsewhere.invalid/") };
      }, ORIGINS.SITE);
      expect(probe.cookie).toBe(""); expect(probe.origin).toBe(isolated ? "null" : ORIGINS.PLAY);
      expect(probe.cross === "blocked" || probe.cross >= 400).toBe(true);

      await page.waitForTimeout(2500);
      const box = (await frameEl.boundingBox())!;
      if (checks.slow) {
        // honest minimum for heavy engines: it started, nothing blew up while it ran for a while
        await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2).catch(() => {});
        await page.waitForTimeout(4000);
      } else {
        // 2. it drew something (a blank/failed game is a tiny, near-uniform PNG)
        const before = await frameEl.screenshot();
        expect(before.length, "frame looks blank").toBeGreaterThan(4000);
        // 3. generic input: click the middle, mash keys, move the mouse (menus start, characters move, canvases animate)
        await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2);
        for (const k of ["Enter", "Space", "ArrowRight", "ArrowUp", "KeyW", "KeyD", "Space"]) { await page.keyboard.press(k); await page.waitForTimeout(150); }
        await page.mouse.move(box.x + box.width / 3, box.y + box.height / 3);
        await page.waitForTimeout(1500);
        const after = await frameEl.screenshot();
        expect(after.length).toBeGreaterThan(4000);
        test.info().annotations.push({ type: "alive", description: before.equals(after) ? "static after input (menu/idle?)" : "changed after input" });
      }

      expect(errors, `uncaught errors in ${slug}`).toEqual([]);
      if (browserName === "chromium") expect(refused.some((r) => r.includes("elsewhere.invalid")), "the policy did not see our own probe").toBe(true);
      expect(refused.filter((r) => !/elsewhere\.invalid/.test(r) && !r.includes(ORIGINS.SITE)), `${slug} uses something its game.json does not allow`).toEqual([]);   // (the probe above is ours)
    });

    test("a child with no play time left never gets the game (host enforces, game can't opt out)", async ({ page, context }) => {
      const fam = await makeFamily(context, { settings: { gamesUpTo: 13, allowance: { freePlayMin: 0, maxPlayMin: 0 }, enforcement: "hard" } });
      await becomeKid(context, fam);
      await blockRealtime(page);
      await page.goto(`/arcade/${slug}/play#play`);
      await expect(page.locator(".mg-ov")).toContainText(/all the play time for today/i, { timeout: 15_000 });
      const src = await page.locator("#game-frame").getAttribute("src");
      expect(src === null || src === "" || src === "about:blank", `game loaded anyway: ${src}`).toBe(true);
    });
  });
}

test("the play page frames its own game and nothing else", async ({ page }) => {
  await blockRealtime(page);
  await page.goto("/arcade/flappy/play#play");
  await expect(page.locator("#game-frame")).toHaveAttribute("src", /flappy/);
  const inFrame = () => page.frames().filter((f) => f !== page.mainFrame()).map((f) => f.url());
  const own = (await page.locator("#game-frame").getAttribute("data-src")) ?? "";
  expect(own).toMatch(/\/arcade\/_r\/flappy\/[0-9a-f]+\/index\.html$/);
  await expect.poll(inFrame).toEqual([own]);
  for (const to of [`${ORIGINS.SITE}/family`, `${ORIGINS.PLAY}/arcade/bounce/index.html`, "https://example.com/"]) {
    await page.goto("/arcade/flappy/play#play");
    await expect.poll(inFrame).toEqual([own]);
    await page.frames().find((f) => f.url().includes("/flappy/"))!.evaluate((u) => { setTimeout(() => { location.href = u; }, 0); }, to);
    await page.waitForTimeout(1500);
    expect(inFrame().some((u) => u.startsWith(to)), `the frame went to ${to}`).toBe(false);
  }
});
