// Which part of the product a request or a page belongs to. The list is .canopy/product-areas.yaml (docs/logging.md).
import { parse } from "yaml";
import text from "../../../../.canopy/product-areas.yaml?raw";

export interface Area { key: string; name: string; description: string; kind?: "foundation"; routes: string[]; code: string[] }
/** Exactly what is sent to canopy. */
export const MANIFEST_TEXT: string = text;
export const MANIFEST = parse(text) as { product: string; name: string; areas: Area[] };
export const AREA_KEYS: string[] = MANIFEST.areas.map((a) => a.key);

const escape = (s: string) => s.replace(/[.+?^${}()|[\]\\]/g, "\\$&");
const matchers = MANIFEST.areas
  .flatMap((a) => a.routes.map((route) => ({ key: a.key, route, re: new RegExp(`^${escape(route).replace(/\*/g, ".+")}$`) })))
  .sort((a, b) => b.route.length - a.route.length); // the most specific route wins

export function areaFor(pathname: string): string | null {
  const p = pathname.replace(/\/index\.html$/, "").replace(/(.)\/+$/, "$1");
  return matchers.find((m) => m.re.test(p))?.key ?? null;
}

/**
 * Every API route, as the only words a log line or an error may use for one: `*` stands for a player's name.
 * A test holds this equal to the files in src/pages/api and the family router.
 */
export const ROUTES: readonly string[] = [
  "/api/admin/backup", "/api/admin/canopy-report", "/api/admin/counts", "/api/admin/families", "/api/admin/games", "/api/admin/gifts", "/api/admin/purchases", "/api/admin/retention", "/api/admin/studio", "/api/auth/login", "/api/auth/logout", "/api/auth/signup", "/api/beacon",
  "/api/completions", "/api/e2e/guest-spend", "/api/health", "/api/leaderboard", "/api/made", "/api/me", "/api/me/completions", "/api/me/export", "/api/me/trophies", "/api/scores", "/api/studio-ahead", "/api/studio-door", "/api/turn",
  "/api/family/access", "/api/family/shop", "/api/family/billing/cancel", "/api/family/billing/checkout", "/api/family/billing/gift", "/api/family/billing/resume", "/api/family/billing/subscription",
  "/api/family/billing/webhook/revenuecat", "/api/family/billing/webhook/stripe", "/api/family/device/ask", "/api/family/device/give", "/api/family/device/here", "/api/family/device/offer", "/api/family/device/take", "/api/family/device/use", "/api/family/household", "/api/family/household/export", "/api/family/notice", "/api/family/parent/agree", "/api/family/parent/consent", "/api/family/parent/forgot", "/api/family/parent/reset", "/api/family/parent/start", "/api/family/parent/verify", "/api/family/beta", "/api/family/beta/ask", "/api/family/beta/confirm", "/api/family/beta/leave", "/api/family/learn/answer", "/api/family/learn/next", "/api/family/learn/sample",
  "/api/family/learn/report", "/api/family/me/goals", "/api/family/me/goals/*", "/api/family/me/learner", "/api/family/me/progress", "/api/family/parent/lock", "/api/family/parent/login", "/api/family/parent/signup", "/api/family/pass",
  "/api/family/picker", "/api/family/play/status", "/api/family/play/tick", "/api/family/save", "/api/family/profiles", "/api/family/profiles/claim", "/api/family/profiles/*",
  "/api/family/profiles/*/export", "/api/family/profiles/*/goals", "/api/family/profiles/*/goals/*", "/api/family/profiles/*/learner", "/api/family/profiles/*/nickname", "/api/family/profiles/*/progress", "/api/family/store/games", "/api/family/store/mine", "/api/family/store/queue",
  "/api/family/store/review", "/api/family/store/submit", "/api/family/switch",
  "/api/family/studio", "/api/family/studio/agree", "/api/family/studio/pass", "/api/family/studio/owner", "/api/family/studio/owner/waiting", "/api/family/studio/owner/decide", "/api/family/studio/forget", "/api/family/studio/ours", "/api/family/studio/wish", "/api/family/studio/games/*/door", "/api/family/studio/games/*/brought", "/api/family/studio/games/*/newest", "/api/family/studio/games", "/api/family/studio/games/*", "/api/family/studio/games/*/files", "/api/family/studio/games/*/try", "/api/family/studio/games/*/assets", "/api/family/studio/games/*/drop",
  "/api/family/studio/games/*/keep", "/api/family/studio/games/*/played", "/api/family/studio/games/*/plays", "/api/family/studio/games/*/start", "/api/family/studio/games/*/back", "/api/family/studio/games/*/chat", "/api/family/studio/games/*/check", "/api/family/studio/games/*/publish", "/api/family/studio/games/*/put-back", "/api/family/studio/games/*/share", "/api/family/studio/games/*/down",
];
const known = new Set(ROUTES);
const patterns = ROUTES.filter((r) => r.includes("*")).map((route) => ({ route, parts: route.split("/") }));
/** The route pattern of a path. A path that is none of ours is "/api/other": it may hold anything a person typed. */
export function routePattern(pathname: string): string {
  const p = pathname.replace(/\/+$/, "");
  if (known.has(p) && !p.includes("*")) return p;
  const parts = p.split("/");
  return patterns.find((r) => r.parts.length === parts.length && r.parts.every((x, i) => x === "*" ? parts[i] !== "" : x === parts[i]))?.route ?? "/api/other";
}
