// Last step of `npm run build:server`: vercel.json as plain patterns, next to the built site (server/addresses.mjs).
import fs from "node:fs";
import { getTransformedRoutes } from "@vercel/routing-utils";
import { rulesFrom } from "../server/addresses.mjs";

const at = (p) => new URL(p, import.meta.url), rules = rulesFrom(getTransformedRoutes, JSON.parse(fs.readFileSync(at("../vercel.json"), "utf8")));
fs.writeFileSync(at("../dist/addresses.json"), JSON.stringify(rules));
console.log(`${rules.redirects.length} redirects and ${rules.headers.length} header rules written`);
