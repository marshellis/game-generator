// The site inside our phone app (lib/in-app.ts): what the server refuses there, and that nobody else is touched by it.
import fs from "node:fs";
import path from "node:path";
import { afterEach, describe, expect, it } from "vitest";
import { createWorld } from "./sim/world";
import { Parent } from "./sim/actors";
import { APP_NAME, isApp } from "../src/lib/in-app";
import { handle } from "../src/lib/family/router";

const IPHONE = "Mozilla/5.0 (iPhone; CPU iPhone OS 27_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Mobile/15E148";

afterEach(() => { delete process.env.STRIPE_SECRET_KEY; delete process.env.STRIPE_PRICE_FAMILY_MONTHLY; });

describe("inside the phone app", () => {
  it("knows our app from every other browser", () => {
    expect(isApp(`${IPHONE} ${APP_NAME}/1.0.0`)).toBe(true);
    for (const ua of [IPHONE, "", null, undefined, `${IPHONE} Not${APP_NAME}/1`, `${APP_NAME}/`]) expect(isApp(ua), String(ua)).toBe(false);
  });
  it("the server sells nothing on the website's terms there, and does everywhere else", async () => {
    process.env.STRIPE_SECRET_KEY = "sk"; process.env.STRIPE_PRICE_FAMILY_MONTHLY = "price";
    const w = createWorld(), mum = await Parent.signup(w), tokens = { parent: mum.b.cookie("mg_parent"), household: mum.b.cookie("mg_household") };
    const buy = (ua: string) => handle({ method: "POST", path: ["billing", "checkout"], body: {}, tokens, query: {}, headers: { "user-agent": ua } }, w.deps());
    expect(await buy(`${IPHONE} ${APP_NAME}/1.0.0`)).toMatchObject({ status: 403, json: { error: "buy-in-app" } });
    await expect(buy(IPHONE)).rejects.toThrow(); // it went on to Stripe, which these tests cannot reach with a made-up key
  });
  it("every style rule is for the app only", () => {
    const css = fs.readFileSync(path.join(__dirname, "../src/styles/in-app.css"), "utf8").replace(/\/\*[\s\S]*?\*\//g, "");
    for (const rule of css.split("}").map((r) => r.split("{")[0].trim()).filter(Boolean)) for (const one of rule.split(/,(?![^(]*\))/)) expect(one.trim()).toMatch(/^(\.in-app |html:not\(\.in-app\) \.app-only$|\.app-note)/);
  });
});
