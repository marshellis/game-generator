// npm run policy - writes each game's policy (src/lib/arcade-policy.ts) from its game.json into vercel.json.
import fs from "node:fs";
import { fileURLToPath } from "node:url";
import { loadBundles } from "../src/lib/arcade-manifest.ts";
import { policyRules } from "../src/lib/arcade-policy.ts";

const at = (p) => fileURLToPath(new URL(p, import.meta.url)), file = at("../vercel.json"), text = fs.readFileSync(file, "utf8");
const rules = policyRules(loadBundles(at("../public/arcade"))), first = policyRules([])[0].source;
// Only the generated lines are rewritten, at the end of `headers`: the rest of the file keeps its hand-made layout.
const start = text.indexOf('  "headers": ['), end = text.indexOf("\n  ]", start), had = text.indexOf(`,\n    {"source":"${first}"`, start);
if (start < 0 || end < 0) throw new Error("vercel.json: no headers list");
fs.writeFileSync(file, text.slice(0, had > 0 ? had : end) + rules.map((r) => `,\n    ${JSON.stringify(r)}`).join("") + text.slice(end));
JSON.parse(fs.readFileSync(file, "utf8"));
console.log(`${rules.length} policies written`);
