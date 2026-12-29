import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import vercel from "@astrojs/vercel";
import { define, gameHeaders } from "./vite.shared.mjs";

export default defineConfig({
  site: "https://games.marshellis.com",
  output: "static", // Astro 5: static + per-route `prerender = false` is the old "hybrid"
  adapter: vercel(),
  redirects: { "/arcade": { status: 302, destination: "/" } }, // one catalogue, at the front page; every /arcade/<game>/play stays where it was
  integrations: [{ name: "studio-files", hooks: { "astro:config:setup": ({ injectRoute }) => injectRoute({ pattern: "/arcade/_g/[...path]", entrypoint: "./src/routes/studio-files.ts", prerender: false }) } }],
  devToolbar: { enabled: !process.env.E2E_MEMORY },   // in a test run it lies over the buttons at the bottom of the page
  vite: {
    plugins: [tailwindcss(), gameHeaders(), { name: "server-source-maps", configEnvironment: (name) => (name === "ssr" ? { build: { sourcemap: "inline" } } : undefined) }],
    define,
    server: { fs: { allow: [".."] } }, // the legal pages read their text from docs/legal, outside this folder (dev server only)
    // Server code only: keep the source maps inside it, so an error is reported at our own file and line (src/middleware.ts).
    // (`environments.ssr` in the config is dropped by Astro's own build settings; a plugin's word is not.)
  },
});
