// The tables of the privacy policy, as Markdown. `UPDATE_POLICY=1 npx vitest run test/privacy-inventory` writes them into docs/legal.
import { COOKIES, HOSTS, STORED } from "./inventory";
const table = (head: string[], rows: string[][]) => [head, head.map(() => "---"), ...rows].map((r) => `| ${r.join(" | ")} |`).join("\n");
export const TABLES: Record<string, string> = {
  stored: table(["What", "Why", "How long"], STORED.map((s) => [s.what, s.why, s.long[0].toUpperCase() + s.long.slice(1)])),
  cookies: table(["Cookie", "What it does", "How long"], COOKIES.map((c) => [`\`${c.name}\``, c.what, c.long[0].toUpperCase() + c.long.slice(1)])),
  hosts: table(["Who", "What reaches them"], HOSTS.map((h) => [h.who, h.sees])),
};
/** The policy with each `<!-- name -->…<!-- /name -->` part made new. */
export const withTables = (md: string) => Object.entries(TABLES).reduce((t, [k, v]) => t.replace(new RegExp(`(<!-- ${k} -->\\n)[\\s\\S]*?(\\n<!-- /${k} -->)`), (_m, a, b) => a + "\n" + v + "\n" + b), md);
