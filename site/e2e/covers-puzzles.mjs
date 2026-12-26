// Cover pictures of the puzzles: a real board of ours, half solved, seen close up. Build the site first, then:
//   python3 -m http.server 8792 --bind 127.0.0.1 -d site/dist/client &   BASE=http://127.0.0.1:8792 node e2e/covers-puzzles.mjs        CHROME=<path> if playwright has none
import { chromium } from "playwright-core";
import sharp from "sharp";
import fs from "node:fs";
import path from "node:path";
const HERE = import.meta.dirname, BASE = process.env.BASE ?? "http://127.0.0.1:8792", dist = path.join(HERE, "../dist/client"), first = (dir, want) => fs.readdirSync(path.join(dist, dir)).find((d) => d.includes(want));
const half = (sel) => [...document.querySelectorAll(sel)].forEach((e, i) => { if (i % 5 < 2) e.textContent = ""; });
// open = the page (an answer page already holds the solution), half = takes part of it away again, el = the board, size = its width in the 600 px picture
const COVERS = {
  sudoku: { open: `/sudoku/${first("sudoku", "-g6-")}/answer`, el: ".sudoku > div", run: half, arg: '.sudoku-cell[data-given="0"]', size: 900, x: -20, y: -20 },
  kenken: { open: `/number-cages/${first("kenken", "-g5-")}/answer`, el: ".kenken > div", run: half, arg: ".kenken-cell .val", size: 760, x: -20, y: -20 },
  "word-search": { open: `/word-search/${first("word-search", "-g3-")}/answer`, el: ".ws-grid", run: () => document.querySelectorAll(".bg-brand-100").forEach((e) => { if (+e.dataset.r % 3 !== 1) { e.classList.remove("bg-brand-100"); e.style.background = "#fff"; } else e.style.background = "#5ce0b8"; }), size: 900, x: -20, y: -20 },
  maze: { open: `/maze/${fs.readdirSync(path.join(dist, "maze")).filter((d) => /^\d{4}/.test(d))[9]}/answer`, el: ".maze-svg", size: 860, x: -30, y: -30, run: () => { const p = document.querySelector("#solution"), pts = p.getAttribute("points").trim().split(/\s+/); p.setAttribute("points", pts.slice(0, Math.ceil(pts.length * 0.6)).join(" ")); p.setAttribute("stroke", "#e0402f"); } },
  "logic-grid": { open: `/puzzle/${fs.readdirSync(path.join(dist, "puzzle"))[0]}`, el: "table.lg", size: 1050, x: -40, y: -120, run: () => [...document.querySelectorAll("table.lg td.cell")].forEach((e, i) => { const a = i % 4, r = Math.floor(i / 4) % 4; if (i % 7 === 5) return; e.click(); if (a === (r * 3 + 1) % 4) e.click(); }) },
  math: { open: `/packet/${first("packet", "-g3-")}`, el: "section.activity:has(input[data-answer])", size: 1000, x: -20, y: -150, run: () => [...document.querySelectorAll("input[data-answer]")].forEach((e, i) => { if (i % 3 !== 2) e.setAttribute("value", e.dataset.answer); }) },
};
const b = await chromium.launch({ executablePath: process.env.CHROME || undefined, args: ["--no-sandbox"] }), only = process.argv[2]?.split(",");
await Promise.all(Object.entries(COVERS).filter(([id]) => !only || only.includes(id)).map(async ([id, c]) => {
  for (const [name, w, h, k] of [[id, 600, 720, 1], [`${id}-wide`, 1200, 660, 1.45]]) {
    const p = await b.newPage({ viewport: { width: 900, height: 900 } }); await p.goto(BASE + c.open); await p.waitForTimeout(500); await p.evaluate(c.run, c.arg);
    await p.setViewportSize({ width: w, height: h });
    const found = await p.evaluate(({ c, k }) => { const e = document.querySelector(c.el); if (!e) return false; const box = document.createElement("div"); box.style.cssText = "position:fixed;inset:0;z-index:99999;background:#f3f6ff;overflow:hidden"; const r = e.getBoundingClientRect(); const s = (c.size * k) / r.width; const hold = document.createElement("div"); hold.style.cssText = `position:absolute;left:${c.x}px;top:${c.y}px;width:${r.width}px;transform-origin:0 0;transform:scale(${s})`; const par = e.parentElement; hold.className = par.className; hold.append(e); for (const [n, v] of Object.entries(par.dataset)) hold.dataset[n] = v; box.append(hold); document.body.append(box); return true; }, { c: { el: c.el, size: c.size, x: c.x, y: c.y }, k });
    if (!found) console.log(id, "no", c.el); const shot = await p.screenshot(); await sharp(shot).webp({ quality: 82 }).toFile(path.join(HERE, "../src/covers", `${name}.webp`)); await p.close();
  }
}));
await b.close();
