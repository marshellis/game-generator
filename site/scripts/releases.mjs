// Before a production build (`npm run build`): puts each isolated game under its release's name in public/arcade/_r (not in git), and brings
// along the last few releases from the site as it is now, so that the server can point back to one (docs/publishing.md, docs/runbook.md).
// An older release is content-addressed: what comes back is used only if its files hash to its name. KEEP_FROM="" skips that part.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { loadBundles } from "../src/lib/arcade-manifest.ts";
import { KEEP, readFolder, RELEASE, releaseOf, releasePath } from "../src/lib/arcade-release.ts";

const PUBLIC = fileURLToPath(new URL("../public", import.meta.url)), ARCADE = path.join(PUBLIC, "arcade");
const inside = (p) => typeof p === "string" && /^[A-Za-z0-9_][A-Za-z0-9_ ./-]*$/.test(p) && !p.split("/").some((x) => x === "" || x.startsWith("."));

export async function build({ from, out = PUBLIC, bundles = loadBundles(ARCADE), dir = ARCADE, get = fetch, log = console.log }) {
  fs.rmSync(path.join(out, "arcade/_r"), { recursive: true, force: true });
  const put = (bundle, release, files) => { for (const [p, data] of files) { const at = path.join(out, releasePath(bundle, release), p); fs.mkdirSync(path.dirname(at), { recursive: true }); fs.writeFileSync(at, data); } };
  let before = {};
  if (from) try { const r = await get(`${from}/arcade/_r/index.json`, { signal: AbortSignal.timeout(10_000) }); if (r.ok) before = await r.json(); } catch (e) { log(`releases: none kept, ${from} did not answer (${e.name})`); }
  const index = {};
  for (const b of bundles.filter((x) => x.isolated)) {
    const files = readFolder(path.join(dir, b.id)), now = releaseOf(files);
    put(b.id, now, files); index[b.id] = [{ release: now, files: [...files.keys()].sort() }];
    for (const old of Array.isArray(before[b.id]) ? before[b.id] : []) {
      if (index[b.id].length >= KEEP) break;
      if (!RELEASE.test(old?.release) || old.release === now || !Array.isArray(old.files) || old.files.length > 500 || !old.files.every(inside)) continue;
      try {
        const got = new Map(await Promise.all(old.files.map(async (p) => {
          const r = await get(`${from}${releasePath(b.id, old.release)}/${p}`, { signal: AbortSignal.timeout(20_000) });
          if (!r.ok) throw new Error(`${p}: ${r.status}`);
          return [p, Buffer.from(await r.arrayBuffer())];
        })));
        if (releaseOf(got) !== old.release) throw new Error("not the files it is named after");
        put(b.id, old.release, got); index[b.id].push({ release: old.release, files: [...old.files].sort() });
      } catch (e) { log(`releases: ${b.id} ${old.release} left out (${e.message})`); }
    }
    log(`releases: ${b.id} ${index[b.id].map((r) => r.release).join(" ")}`);
  }
  fs.mkdirSync(path.join(out, "arcade/_r"), { recursive: true });
  fs.writeFileSync(path.join(out, "arcade/_r/index.json"), JSON.stringify(index));
  return index;
}
// Only the build that goes live asks the live site; anywhere else a build stands on its own.
if (process.argv[1] === fileURLToPath(import.meta.url)) await build({ from: process.env.KEEP_FROM ?? (process.env.VERCEL ? "https://play.marshellis.com" : "") });
