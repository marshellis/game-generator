// The site's health from outside: node site/scripts/health-probe.mjs (what it checks: src/lib/site-probe.mjs). Run by .github/workflows/health.yml
// and at the end of every deploy. Prints one line per check. With GITHUB_OUTPUT set, writes fail=<what is wrong> (empty = healthy).
import fs from "node:fs";
import { pathToFileURL } from "node:url";
import { probe } from "../src/lib/site-probe.mjs";

export { probe };

/** Twice, a minute apart, before anybody is told: one slow answer is not an outage. Only what is wrong both times counts. */
export async function probeTwice(options = {}, waitMs = 60_000) {
  const first = await probe(options);
  if (!first.length) return [];
  options.log?.(`trying again in ${waitMs / 1000} s: ${first.join(" ")}`);
  await new Promise((ok) => setTimeout(ok, waitMs));
  const name = (f) => f.split("=")[0], again = await probe(options);
  return again.filter((f) => first.some((x) => name(x) === name(f)));
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const fails = await probeTwice({ log: console.log });
  console.log(fails.length ? `NOT HEALTHY: ${fails.join(" ")}` : "healthy");
  if (process.env.GITHUB_OUTPUT) fs.appendFileSync(process.env.GITHUB_OUTPUT, `fail=${fails.join(" ")}\n`);
  else process.exitCode = fails.length ? 1 : 0;
}
