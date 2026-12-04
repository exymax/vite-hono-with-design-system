#!/usr/bin/env node
// @ts-check
/**
 * @fileoverview Adds shadcn components to the design system package in its own layout: each component in
 * src/components/<name>/<name>.tsx with relative imports and "use client", exported from src/index.ts.
 * Usage: pnpm --filter @major/design-system component:add <name>...
 */
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readdirSync, readFileSync, renameSync, rmSync, writeFileSync } from "node:fs";
import { basename, join } from "node:path";
import { fileURLToPath } from "node:url";

const packageDir = fileURLToPath(new URL("..", import.meta.url));
const componentsDir = join(packageDir, "src", "components");
const shadcnDir = join(componentsDir, "ui");
const hooksDir = join(packageDir, "src", "hooks");
const indexPath = join(packageDir, "src", "index.ts");
const stylesPath = join(packageDir, "styles.css");

const names = process.argv.slice(2);

if (names.length === 0) {
	console.error("Usage: pnpm --filter @major/design-system component:add <name>...");
	process.exit(1);
}

/** @param {string} source */
const withClientDirective = (source) => (/^\s*["']use client["']/.test(source) ? source : `"use client";\n\n${source}`);

/** @param {string} source a file in src/components/<name>/ */
const rewriteComponentImports = (source) =>
	source
		.replace(/from "@\/components\/ui\/([\w-]+)"/g, 'from "../$1/$1"')
		.replace(/from "@\/(lib|hooks)\/([\w./-]+)"/g, 'from "../../$1/$2"');

/** @param {string} source a file in src/hooks/ */
const rewriteHookImports = (source) => source.replace(/from "@\/lib\/([\w./-]+)"/g, 'from "../lib/$1"').replace(/from "@\/hooks\/([\w./-]+)"/g, 'from "./$1"');

// shadcn writes the CSS variables a component wants into styles.css. The system's tokens come from design-system.json,
// so the stylesheet is put back and the variables are reported instead.
const styles = readFileSync(stylesPath, "utf8");

execFileSync("pnpm", ["dlx", "shadcn@latest", "add", ...names, "--yes"], { cwd: packageDir, stdio: "inherit" });

const stylesAfter = readFileSync(stylesPath, "utf8");

if (stylesAfter !== styles) {
	writeFileSync(stylesPath, styles);
	console.warn(
		"\nshadcn wanted to add CSS variables to styles.css. Add the ones the system lacks to color.semantic in design-system.json:\n",
		stylesAfter.match(/--[\w-]+:/g)?.filter((name) => !styles.includes(name)).join(" ") ?? "",
	);
}

const added = [];
const kept = [];

for (const file of existsSync(shadcnDir) ? readdirSync(shadcnDir) : []) {
	const name = basename(file, ".tsx");
	const targetDir = join(componentsDir, name);

	// A component the system already has stays as the system made it; shadcn only re-wrote it as a dependency.
	if (existsSync(targetDir)) {
		kept.push(name);
		rmSync(join(shadcnDir, file));
		continue;
	}

	mkdirSync(targetDir);
	const target = join(targetDir, `${name}.tsx`);
	renameSync(join(shadcnDir, file), target);
	writeFileSync(target, withClientDirective(rewriteComponentImports(readFileSync(target, "utf8"))));
	added.push(name);
}

if (existsSync(shadcnDir)) {
	rmSync(shadcnDir, { recursive: true });
}

for (const file of existsSync(hooksDir) ? readdirSync(hooksDir) : []) {
	const path = join(hooksDir, file);
	writeFileSync(path, rewriteHookImports(readFileSync(path, "utf8")));
}

const index = readFileSync(indexPath, "utf8");
const exports = added.map((name) => `export * from "./components/${name}/${name}";`).filter((line) => !index.includes(line));

if (exports.length > 0) {
	writeFileSync(indexPath, `${index.trimEnd()}\n${exports.join("\n")}\n`);
}

console.log(`\nAdded: ${added.join(", ") || "nothing"}`);

if (kept.length > 0) {
	console.log(`Kept the system's own: ${kept.join(", ")}`);
}

if (added.length > 0) {
	console.log(
		`Every component needs a README and examples. Write src/components/<name>/README.md and src/components/<name>/examples/*.tsx for: ${added.join(", ")}`,
	);
}
