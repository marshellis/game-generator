// Which games a pull request opens in a real browser (e2e/which.mjs). Getting this wrong means a broken game nobody looked at.
import { describe, expect, it } from "vitest";
import { which } from "../e2e/which.mjs";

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
  it("words and unit tests: no game; nor a game that is gone", () => {
    expect(which(["docs/a.md", "site/public/arcade/README.md", "site/test/x.test.ts", "site/e2e/live-smoke.mjs", "site/public/arcade/gone/index.html"])).toBe("none"); expect(which([])).toBe("none");
  });
});
