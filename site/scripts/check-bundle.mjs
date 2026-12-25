// npm run check:bundle <folder> - the automatic check of a game's files (src/lib/bundle-check.ts). Exit code 1 when they are refused.
import path from "node:path";
import { readFolder } from "../src/lib/arcade-release.ts";
import { checkBundle } from "../src/lib/bundle-check.ts";

const dir = process.argv[2];
if (!dir) { console.error("npm run check:bundle <folder>"); process.exit(2); }
const at = path.resolve(process.env.INIT_CWD ?? ".", dir), r = checkBundle(readFolder(at), path.basename(at));
const show = (f) => console.log(`  ${f.file || "the folder"}${f.line ? `:${f.line}` : ""}  ${f.rule}: ${f.why}`);
if (r.refused.length) { console.log("REFUSED"); r.refused.forEach(show); }
if (r.look.length) { console.log("A person must look at"); r.look.forEach(show); }
console.log(r.refused.length ? "Not accepted." : `Accepted for review as release ${r.release}`);
process.exit(r.refused.length ? 1 : 0);
