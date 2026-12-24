import { defineConfig } from "vitest/config";
import { define } from "./vite.shared.mjs";
export default defineConfig({ define, test: { include: ["test/**/*.test.ts"] } });
