import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { readFileSync } from "node:fs";
import { createHash } from "node:crypto";

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    {
      name: "portfolio-offline-shell",
      apply: "build",
      generateBundle(_options, bundle) {
        // Version the worker with the actual build, including the lazy case study.
        const assets = Object.keys(bundle)
          .filter((file) => /\.(js|css|woff2|webp)$/.test(file))
          .map((file) => "/" + file)
          .sort();
        const template = readFileSync("public/sw.js", "utf8");
        const fingerprint = createHash("sha256").update(
          JSON.stringify(assets) + template,
        );
        for (const file of [
          "index.html",
          "public/site.webmanifest",
          "public/favicon.svg",
          "public/icon-192.png",
          "public/icon-512.png",
          "public/icon-maskable-512.png",
          "public/images/celestial-gate-mobile.webp",
          "public/images/celestial-gate.webp",
          "public/images/projects/luna-cafe-pos.webp",
          "public/images/projects/koupreng-marketing.webp",
        ])
          fingerprint.update(readFileSync(file));
        const version = fingerprint.digest("hex").slice(0, 12);
        this.emitFile({
          type: "asset",
          fileName: "sw.js",
          source: template
            .replace('"__BUILD_VERSION__"', JSON.stringify(version))
            .replace(
              "/* __BUILD_ASSETS__ */",
              assets.map((asset) => JSON.stringify(asset) + ",").join("\n"),
            ),
        });
      },
    },
  ],
  optimizeDeps: { entries: ["index.html"] },
  server: {
    watch: { ignored: ["**/output/**"] },
    allowedHosts: [
      "pronto-ashy-consoling.ngrok-free.dev",
      ".ngrok-free.dev",
      ".ngrok-free.app",
      ".ngrok.io",
    ],
  },
});
