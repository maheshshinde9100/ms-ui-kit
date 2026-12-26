import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import path from "node:path";
import { readFileSync, readdirSync, existsSync } from "node:fs";
import { catalog } from "./src/catalog.js";
import manifest from "./package.json";

export default defineConfig(async ({ mode }) => {
  const plugins = [react(), tailwindcss()];
  if (mode === "webview") {
    plugins.push({
      name: "component-catalog",
      generateBundle() {
        const source = readFileSync("src/examples.jsx", "utf8").replaceAll(
          "\r",
          "",
        );
        const items = catalog(source);
        if (
          !items.length ||
          items.length !== source.split("export function ").length - 1
        )
          this.error("Invalid example catalog");
        this.emitFile({
          type: "asset",
          fileName: "catalog.json",
          source: JSON.stringify(items),
        });
        this.emitFile({
          type: "asset",
          fileName: "Inter-LICENSE.txt",
          source: readFileSync(
            "node_modules/@fontsource-variable/inter/LICENSE",
          ),
        });
      },
    });
    return {
      plugins,
      publicDir: false,
      base: "./",
      build: {
        outDir: "vscode_extension/media",
        rollupOptions: {
          input: "src/main.jsx",
          output: {
            entryFileNames: "gallery.js",
            assetFileNames: "[name][extname]",
          },
        },
      },
    };
  }
  if (!["lib", "analyze"].includes(mode)) return { plugins };
  if (mode === "analyze") {
    const { visualizer } = await import("rollup-plugin-visualizer");
    plugins.push(
      visualizer({ filename: "stats.html", open: true, gzipSize: true }),
    );
  }
  const deps = Object.keys({
    ...manifest.dependencies,
    ...manifest.peerDependencies,
  });
  return {
    plugins,
    publicDir: false,
    build: {
      outDir: "lib",
      lib: {
        entry: [
          path.resolve("src/components/index.js"),
          ...readdirSync("src/components")
            .map((name) => path.resolve("src/components", name, "index.js"))
            .filter(existsSync),
        ],
        formats: ["es"],
        cssFileName: "styles",
      },
      rollupOptions: {
        external: (id) =>
          deps.some((dep) => id === dep || id.startsWith(dep + "/")),
        output: {
          preserveModules: true,
          preserveModulesRoot: "src",
          entryFileNames: "[name].js",
        },
      },
      target: "es2020",
    },
  };
});
