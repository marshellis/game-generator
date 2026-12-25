// Cover pictures of Typing: a real wave of Falling words. Build the site first, serve site/dist/client on BASE (see covers-puzzles.mjs), then: node e2e/covers-typing.mjs
import { chromium } from "@playwright/test";
import sharp from "sharp";
import path from "node:path";
const BASE = process.env.BASE ?? "http://127.0.0.1:8792", b = await chromium.launch({ args: ["--no-sandbox"] });
for (const [name, w, h] of [["typing", 600, 720], ["typing-wide", 1200, 660]]) {
  const p = await b.newPage({ viewport: { width: w / 2, height: h / 2 }, deviceScaleFactor: 2 });
  await p.clock.install(); await p.goto(`${BASE}/typing/play/falling/`); await p.getByRole("button", { name: "Grade 3", exact: true }).click();
  await p.locator("[data-start]").click(); await p.addStyleTag({ content: ".ty-stage{position:fixed!important;inset:0;height:100vh!important;border-radius:0!important;z-index:99999}" });
  for (let i = 0; i < 60 && (await p.locator(".ty-rock").count()) < 4; i++) await p.clock.runFor(500);
  const word = await p.locator(".ty-rock").first().innerText(); await p.keyboard.type(word.slice(0, 2)); await p.clock.runFor(40);
  await sharp(await p.screenshot()).webp({ quality: 85 }).toFile(path.join(import.meta.dirname, "../src/covers", `${name}.webp`)); await p.close();
}
await b.close();
