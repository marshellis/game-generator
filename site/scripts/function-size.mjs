// Runs after the build: the server's function must stay small. Vercel refuses one over 250 MB, and only when it is deployed, so a page that
// packs the game folders in (2026-12-29: 1.7 GB) went green here and stopped every deploy.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
const LIMIT = 120, dir = fileURLToPath(new URL("../.vercel/output/functions", import.meta.url));
const size = (p) => { const s = fs.lstatSync(p); return s.isDirectory() ? fs.readdirSync(p).reduce((n, x) => n + size(path.join(p, x)), 0) : s.size; };
for (const f of fs.existsSync(dir) ? fs.readdirSync(dir).filter((x) => x.endsWith(".func")) : []) {
  const mb = Math.round(size(path.join(dir, f)) / 1e6); console.log(`${f}: ${mb} MB`);
  if (mb > LIMIT) { console.error(`Over ${LIMIT} MB. What is in it: ${fs.readdirSync(path.join(dir, f)).join(", ")}. Does a page made on the server import lib/arcade or lib/catalogue? (lib/frame.ts)`); process.exitCode = 1; }
}
