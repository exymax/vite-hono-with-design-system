import { existsSync } from "node:fs";
import { fileURLToPath, pathToFileURL } from "node:url";
import { defineConfig, type PluginOption } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { tanstackRouter } from "@tanstack/router-plugin/vite";

// A design system's repo has the showcase package next to the design system; its plugin regenerates tokens.css
// and reads the components' props. An app's repo has no showcase.
const showcaseDir = fileURLToPath(new URL("../packages/design-system-showcase", import.meta.url));
const showcasePlugins: PluginOption[] = existsSync(showcaseDir)
	? [
			(await import(pathToFileURL(`${showcaseDir}/vite-plugin.js`).href)).default({
				packageDir: fileURLToPath(new URL("../packages/design-system", import.meta.url)),
			}),
		]
	: [];

// Do not set base, build.outDir or build.assetsDir: the platform serves dist/ with Vite's defaults.
export default defineConfig({
	// tanstackRouter must come before react(): it generates src/routeTree.gen.ts from src/routes/ and code-splits each page.
	plugins: [tanstackRouter({ target: "react", autoCodeSplitting: true }), react(), tailwindcss(), ...showcasePlugins],
	resolve: {
		alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) },
	},
	server: {
		port: Number(process.env.PORT) || 5173,
		strictPort: true,
		host: true,
		allowedHosts: true,
		proxy: {
			"/api": {
				target: `http://localhost:${process.env.BACKEND_PORT || 3002}`,
				changeOrigin: false,
			},
		},
	},
});
