// The site inside our phone app (lib/in-app.ts): what the server refuses there, and that nobody else is touched by it.
import fs from "node:fs";
import path from "node:path";
import { afterEach, describe, expect, it } from "vitest";
import { createWorld } from "./sim/world";
import { Parent } from "./sim/actors";
import { APP_NAME, isApp } from "../src/lib/in-app";
import { catalogue, outOfApp } from "../src/lib/catalogue";
import { GET as links } from "../src/pages/.well-known/apple-app-site-association";
import "../src/lib/family/register";
import { handle } from "../src/lib/family/router";
import { sell, sellNothing } from "./strategies";

const IPHONE = "Mozilla/5.0 (iPhone; CPU iPhone OS 27_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Mobile/15E148";

afterEach(sellNothing);

describe("inside the phone app", () => {
  it("knows our app from every other browser", () => {
    expect(isApp(`${IPHONE} ${APP_NAME}/1.0.0`)).toBe(true);
    for (const ua of [IPHONE, "", null, undefined, `${IPHONE} Not${APP_NAME}/1`, `${APP_NAME}/`]) expect(isApp(ua), String(ua)).toBe(false);
  });
  it("the server sells nothing on the website's terms there, and does everywhere else", async () => {
    sell("subscription");
    const w = createWorld(), mum = await Parent.signup(w), tokens = { parent: mum.b.cookie("mg_parent"), household: mum.b.cookie("mg_household") };
    const buy = (ua: string) => handle({ method: "POST", path: ["billing", "checkout"], body: { product: "family-month" }, tokens, query: {}, headers: { "user-agent": ua } }, w.deps());
    expect(await buy(`${IPHONE} ${APP_NAME}/1.0.0`)).toMatchObject({ status: 403, json: { error: "buy-in-app" } });
    await expect(buy(IPHONE)).rejects.toThrow(); // it went on to Stripe, which these tests cannot reach with a made-up key
  });
  it("a game with shooting, blood or scares in it is never offered there (the app's age rating counts on it)", () => {
    const there = catalogue().filter((g) => !outOfApp(g));
    expect(there.length).toBeGreaterThan(15);
    for (const g of there) expect(g.notes.filter((n) => /shoot|blood|scary|hunt/i.test(n)), `${g.id}: raise the age rating in both stores first (marshellis-games-app docs/store)`).toEqual([]);
    const ids = there.map((g) => g.id);
    for (const id of ["ragdoll-siege", "trollfight"]) expect(ids).not.toContain(id); // they work on a phone, so only their signs keep them out
    for (const id of ["flappy", "dungeon-crawler", "checkout"]) expect(ids).toContain(id);
  });
  it("a link to any game opens the app on an iPhone that has it; a parent's links stay in the browser (Apple 4.7.4)", async () => {
    const { applinks } = await (links as unknown as () => Response)().json(), rules: { "/": string; "exclude"?: boolean }[] = applinks.details[0].components;
    expect(applinks.details[0].appIDs).toEqual(["6GY92LKY29.com.marshellis.games"]);
    const opens = (p: string) => rules.some((r) => new RegExp(`^${r["/"].replaceAll("*", ".*")}$`).test(p));
    for (const g of catalogue()) expect(opens(g.url), g.url).toBe(true);
    for (const p of ["/family", "/privacy", "/terms", "/store", "/api/family/household", "/arcade/flappy/index.html"]) expect(opens(p), p).toBe(false);
  });
  it("every style rule is for the app only", () => {
    const css = fs.readFileSync(path.join(__dirname, "../src/styles/in-app.css"), "utf8").replace(/\/\*[\s\S]*?\*\//g, "");
    for (const rule of css.split("}").map((r) => r.split("{")[0].trim()).filter(Boolean)) for (const one of rule.split(/,(?![^(]*\))/)) expect(one.trim()).toMatch(/^(\.in-app |html:not\(\.in-app\) \.app-only$|\.app-note)/);
  });
});
