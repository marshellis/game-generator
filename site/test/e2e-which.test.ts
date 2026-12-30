// Which games a pull request opens in a real browser (e2e/which.mjs). Getting this wrong means a broken game nobody looked at.
import { describe, expect, it } from "vitest";
import { readdirSync } from "node:fs";
import { MULTIPLAYER, multiplayer, which } from "../e2e/which.mjs";

describe("which games a change can break", () => {
  it("a game's own files: that game, and the games that use its files", () => {
    expect(which(["site/public/arcade/flappy/index.html"])).toBe("flappy");
    expect(which(["site/public/arcade/flappy/game.json", "docs/runbook.md", "site/public/arcade/bounce/a/b.js"])).toBe("bounce,flappy");
    expect(which(["site/public/arcade/top-shelf/Build/WebGL.loader.js"])).toBe("hand-wizard,top-shelf");
  });
  it("anything shared: every game", () => {
    for (const f of ["site/public/arcade/_sdk/marshellis.js", "site/public/arcade/_template/index.html", "site/src/pages/arcade/[slug]/play.astro", "site/vercel.json", "site/package-lock.json", "site/e2e/helpers.ts", "site/e2e/guest.spec.ts",
      "generator/src/registry.ts", ".github/workflows/e2e.yml", "site/public/new-thing.js"]) expect(which(["site/public/arcade/flappy/index.html", f]), f).toBe("all");
  });
  it("the photos of hands: the game they are played to", () => { expect(which(["site/test/fixtures/hands/fist.jpg", "site/test/x.test.ts"])).toBe("hand-wizard"); });
  it("words and unit tests: no game; nor a game that is gone", () => {
    expect(which(["docs/a.md", "site/public/arcade/README.md", "site/test/x.test.ts", "site/e2e/live-smoke.mjs", "site/public/arcade/gone/index.html"])).toBe("none"); expect(which([])).toBe("none");
  });
});

describe("when the multiplayer tests run", () => {
  it("for a game they play, anything shared, and their own files", () => {
    for (const f of ["site/public/arcade/galaga/index.html", "site/public/arcade/_sdk/peer-relay.js", "site/src/lib/family/pass.ts", "site/e2e/multiplayer/setup.mjs", "site/e2e/multiplayer/galaga.spec.ts", ".github/workflows/e2e-multiplayer.yml"]) expect(multiplayer([f]), f).toBe(true);
  });
  it("not for a game played alone, words or nothing", () => {
    for (const f of ["site/public/arcade/flappy/index.html", "docs/a.md", "site/test/x.test.ts"]) expect(multiplayer([f]), f).toBe(false);
    expect(multiplayer([])).toBe(false);
  });
  it("the list is the games that have a test there", () => {
    const tested = new Set(readdirSync(new URL("../e2e/multiplayer", import.meta.url)).filter((f) => f.endsWith(".spec.ts") && !["renew.spec.ts", "play-together.spec.ts"].includes(f)).map((f) => f.replace(/(-protocol)?\.spec\.ts$/, "")));
    expect([...tested].sort()).toEqual(MULTIPLAYER);
  });
});
