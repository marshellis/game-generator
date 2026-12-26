// The picture a shared link to the site shows (src/images/share.jpg, 1200 x 630). Run again after changing the covers in it:
//   node e2e/share-picture.mjs
import { chromium } from "@playwright/test";
import fs from "node:fs";
const at = (p) => new URL(p, import.meta.url), data = (p, type) => `data:${type};base64,${fs.readFileSync(at(p)).toString("base64")}`;
const covers = ["ragdoll-soccer", "laser-hop", "maze", "bounce"].map((id) => data(`../src/covers/${id}.webp`, "image/webp"));
const html = `<style>
  @font-face { font-family: T; src: url(${data("../src/fonts/grandstander-800.woff2", "font/woff2")}); }
  * { box-sizing: border-box; margin: 0 } body { width: 1200px; height: 630px; background: #17245c; color: #fff; font-family: T; padding: 44px 56px; overflow: hidden }
  h1 { font-size: 84px; line-height: 1 } p { font-size: 38px; color: #ffd23f; margin: 14px 0 30px } div { display: flex; gap: 24px }
  img { width: 254px; height: 372px; object-fit: cover; border-radius: 22px; border: 5px solid #fff }
</style><h1>Games made by kids</h1><p>Free. No ads. games.marshellis.com</p><div>${covers.map((c) => `<img src="${c}">`).join("")}</div>`;
const browser = await chromium.launch(), page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await page.setContent(html, { waitUntil: "load" }); await page.evaluate(() => document.fonts.ready);
await page.screenshot({ path: at("../src/images/share.jpg").pathname, type: "jpeg", quality: 88 });
await browser.close();
