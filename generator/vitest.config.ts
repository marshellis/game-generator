import { defineConfig } from "vitest/config";

export default defineConfig({
  // 30 s, not vitest's 5 s: making eighth-grade logic grids takes 3 to 6 s on a busy machine. A test that hangs still fails.
  test: { include: ["test/**/*.test.ts"], testTimeout: 30_000 },
});
