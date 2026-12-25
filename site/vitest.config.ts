import { defineConfig } from "vitest/config";
import { define } from "./vite.shared.mjs";
// 30 s, not vitest's 5 s: the long simulations take 1-2 s on a free machine and passed 5 s whenever a game
// build ran beside them. A test that hangs still fails.
export default defineConfig({ define, test: { include: ["test/**/*.test.ts"], testTimeout: 30_000 } });
