// Our rules for addresses (vercel.json: who answers what, and with which headers) for any server. They are written once, in Vercel's notation;
// its own open source compiler makes plain patterns of them when the site is built, and this file is all it takes to follow those.
/** The compiled rules: scripts/addresses.mjs for a build, test/addresses.test.ts for the tests. */
export function rulesFrom(getTransformedRoutes, conf) {
  const made = [{ redirects: conf.redirects }, { headers: conf.headers }].map((c) => getTransformedRoutes(c));
  for (const { error } of made) if (error) throw new Error(`vercel.json: ${error.message}`);
  const known = new Set(["src", "headers", "status", "has", "missing", "continue", "important"]);
  // A new kind of rule must not be left out in silence: a rule is often a wall.
  for (const r of made.flatMap((m) => m.routes)) {
    for (const k of Object.keys(r)) if (!known.has(k)) throw new Error(`vercel.json: server/addresses.mjs does not know "${k}" (${r.src})`);
    for (const h of [...(r.has ?? []), ...(r.missing ?? [])]) if (!["host", "header"].includes(h.type) || typeof h.value !== "string") throw new Error(`vercel.json: server/addresses.mjs does not know this condition: ${JSON.stringify(h)}`);
  }
  return { redirects: made[0].routes, headers: made[1].routes };
}
const holds = (c, host, headers) => (c.type === "host" ? host : headers[c.key.toLowerCase()]) === c.value;
const applies = (r, host, path, headers) =>
  (r.has ?? []).every((c) => holds(c, host, headers)) && !(r.missing ?? []).some((c) => holds(c, host, headers)) ? new RegExp(r.src).exec(path) : null;

/** Where host + path is sent, or null when the file (or function) itself answers. The first rule that fits wins. */
export function redirectOf(rules, host, path, headers = {}) {
  for (const r of rules.redirects) {
    const m = applies(r, host, path, headers);
    if (m) return { status: r.status, to: r.headers.Location.replace(/\$(\d)/g, (_, n) => m[Number(n)] ?? "") };
  }
  return null;
}
/** The headers host + path answers with: every rule that fits, a later one replacing an earlier one. Names in small letters. */
export function headersOf(rules, host, path, headers = {}) {
  const out = {};
  for (const r of rules.headers) if (applies(r, host, path, headers)) for (const [k, v] of Object.entries(r.headers)) out[k.toLowerCase()] = v;
  return out;
}
