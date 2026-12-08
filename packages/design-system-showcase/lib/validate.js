// @ts-check
/**
 * @fileoverview Checks the parts of a design system package that are fixed, so that publishing never ships a system an
 * app or an agent can't use. Returns the problems; an empty list means the package is valid.
 */
import { existsSync } from "node:fs";
import { readdir, readFile } from "node:fs/promises";
import { join, relative, sep } from "node:path";
import { BRAND_FILES, listBrandFiles } from "./brand.js";
import { DOCS_INDEX_PATH, generateDocsIndex } from "./docs-index.js";
import { EXAMPLE_LAYOUTS, parseComponentReadme, parseDocPage } from "./readme.js";
import { generateTokensCss, listTokenProblems } from "./tokens.js";

const REQUIRED_PATHS = ["package.json", "design-system.json", "tokens.css", "styles.css", "src/index.ts", "src/provider.tsx", "src/components"];
const STYLES_HEAD = ['@import "./tokens.css";', '@source "./src";', '@source not "./src/components/*/examples";'];
const COMPONENT_EXPORT = /export \* from "\.\/components\/([\w-]+)\/[\w.-]+";/g;
const CLIENT_DIRECTIVE = /^\s*["']use client["']/;
const NEXT_IMPORT = /from\s+["']next\/|import\(\s*["']next\//;
const VITE_ENV = /import\.meta\.env/;
const VARIABLE_DEFINITION = /(--[\w-]+)\s*:/g;
const VARIABLE_REFERENCE = /var\(\s*(--[\w-]+)/g;

/**
 * @param {string} dir
 * @returns {Promise<string[]>} every file under dir
 */
async function listFiles(dir) {
	if (!existsSync(dir)) {
		return [];
	}

	const entries = await readdir(dir, { withFileTypes: true, recursive: true });

	return entries.filter((entry) => entry.isFile()).map((entry) => join(entry.parentPath, entry.name));
}

/**
 * A library that owns the look is described by tokens written as its variables, var(--…). Lists the references that
 * neither the library's CSS nor another token defines, so a typo fails here instead of rendering nothing.
 * @param {string} packageDir
 * @param {import("./types").DesignSystem} system
 * @param {string} library
 * @returns {Promise<string[]>}
 */
async function listUnknownVariables(packageDir, system, library) {
	const libraryDir = join(packageDir, "node_modules", library);

	if (!existsSync(libraryDir)) {
		return [`${library} isn't installed: run pnpm install, then validate again`];
	}

	const defined = new Set();
	const stylesheets = (await listFiles(libraryDir)).filter((file) => file.endsWith(".css") && !relative(libraryDir, file).includes("node_modules"));

	for (const file of stylesheets) {
		for (const match of (await readFile(file, "utf8")).matchAll(VARIABLE_DEFINITION)) {
			defined.add(match[1]);
		}
	}

	const semantic = Object.entries(system.color?.semantic ?? {});
	// external.cssVariables may point at the tokens themselves; every other group describes the library.
	const otherGroups = Object.entries(system).filter(([group]) => group !== "external" && group !== "color");
	/** @type {Array<[string, string, string | undefined]>} where, the JSON it holds, and the token it may not refer to itself through */
	const sources = [
		...semantic.map(([name, value]) => /** @type {[string, string, string]} */ ([`color.semantic.${name}`, JSON.stringify(value), name])),
		["color.primitives", JSON.stringify(system.color?.primitives ?? {}), undefined],
		...otherGroups.map(([group, value]) => /** @type {[string, string, undefined]} */ ([group, JSON.stringify(value), undefined])),
	];
	const problems = [];

	for (const [where, json, ownName] of sources) {
		for (const [, variable] of json.matchAll(VARIABLE_REFERENCE)) {
			const isOtherToken = semantic.some(([name]) => name !== ownName && variable === `--${name}`);

			if (!defined.has(variable) && !isOtherToken) {
				problems.push(`design-system.json: ${where} refers to var(${variable}), which neither ${library}'s CSS nor another token defines`);
			}
		}
	}

	return problems;
}

/**
 * @param {string} packageDir the design system package
 * @returns {Promise<string[]>}
 */
export async function validateDesignSystem(packageDir) {
	const problems = [];
	const path = (/** @type {string} */ relativePath) => join(packageDir, relativePath);
	const read = (/** @type {string} */ relativePath) => readFile(path(relativePath), "utf8");

	for (const required of REQUIRED_PATHS) {
		if (!existsSync(path(required))) {
			problems.push(`${required} is missing`);
		}
	}

	if (problems.length > 0) {
		return problems;
	}

	const packageJson = JSON.parse(await read("package.json"));

	if (packageJson.name !== "@major/design-system") {
		problems.push(`package.json: the name must be @major/design-system, not ${packageJson.name}`);
	}

	if (packageJson.exports?.["."] !== "./src/index.ts" || packageJson.exports?.["./styles.css"] !== "./styles.css") {
		problems.push('package.json: exports must map "." to ./src/index.ts and "./styles.css" to ./styles.css');
	}

	/** @type {import("./types").DesignSystem | undefined} */
	let system;

	try {
		system = JSON.parse(await read("design-system.json"));
	} catch (error) {
		problems.push(`design-system.json is not valid JSON: ${error instanceof Error ? error.message : String(error)}`);
	}

	if (system) {
		if (system.schemaVersion !== 1) {
			problems.push("design-system.json: schemaVersion must be 1");
		}

		const tokenProblems = listTokenProblems(system);
		problems.push(...tokenProblems.map((problem) => `design-system.json: ${problem}`));

		if (tokenProblems.length === 0 && (await generateTokensCss(system)) !== (await read("tokens.css"))) {
			problems.push("tokens.css doesn't match design-system.json: regenerate it with `pnpm --filter @major/design-system-showcase tokens`");
		}

		const library = system.external?.library;
		const theming = system.external?.theming;

		if (library && !packageJson.dependencies?.[library]) {
			problems.push(`design-system.json names ${library} as the external library, but package.json doesn't depend on it`);
		}

		if (theming !== undefined && theming !== "tokens" && theming !== "library") {
			problems.push(`design-system.json: external.theming must be "tokens" or "library", not "${theming}"`);
		} else if (library && theming === "library") {
			if (existsSync(path("src/theme.ts"))) {
				problems.push(`src/theme.ts restyles ${library}, but "theming": "library" says its look is fixed: delete it, or set "theming": "tokens"`);
			}

			problems.push(...(await listUnknownVariables(packageDir, system, library)));
		} else if (library && !existsSync(path("src/theme.ts")) && Object.keys(system.external?.cssVariables ?? {}).length === 0) {
			problems.push(`The tokens drive ${library}, so map them onto it in src/theme.ts or external.cssVariables; if its look is fixed instead, set "external.theming": "library"`);
		}
	}

	const styles = await read("styles.css");

	for (const line of STYLES_HEAD) {
		if (!styles.includes(line)) {
			problems.push(`styles.css must keep \`${line}\``);
		}
	}

	const index = await read("src/index.ts");

	if (!index.includes('"./provider"') || !(await read("src/provider.tsx")).includes("export function DesignSystemProvider")) {
		problems.push("src/index.ts must export DesignSystemProvider from ./provider");
	}

	const exportedFolders = [...index.matchAll(COMPONENT_EXPORT)].map((match) => match[1]);
	const folders = (await readdir(path("src/components"), { withFileTypes: true })).filter((entry) => entry.isDirectory()).map((entry) => entry.name);

	for (const folder of exportedFolders.filter((name) => !folders.includes(name))) {
		problems.push(`src/index.ts exports src/components/${folder}/, which doesn't exist`);
	}

	for (const folder of folders) {
		const dir = `src/components/${folder}`;
		const files = await readdir(path(dir));
		// A folder without source stands for a component of the external library, which src/index.ts re-exports.
		const hasSource = files.some((file) => /\.tsx?$/.test(file));

		if (hasSource && !exportedFolders.includes(folder)) {
			problems.push(`${dir} isn't exported from src/index.ts`);
		}

		if (!hasSource && !system?.external?.library) {
			problems.push(`${dir} has no source, and design-system.json names no external library it could come from`);
		}

		const examples = existsSync(path(`${dir}/examples`)) ? (await readdir(path(`${dir}/examples`))).filter((file) => file.endsWith(".tsx")) : [];

		if (examples.length === 0) {
			problems.push(`${dir}: examples/ has no examples (one .tsx file each)`);
		}

		for (const file of examples) {
			if (!/export default function\b/.test(await read(`${dir}/examples/${file}`))) {
				problems.push(`${dir}/examples/${file} must export a default function component`);
			}
		}

		if (!existsSync(path(`${dir}/README.md`))) {
			problems.push(`${dir}: README.md is missing`);
			continue;
		}

		const readme = parseComponentReadme(await read(`${dir}/README.md`));
		const placed = readme.blocks.flatMap((block) => (block.kind === "example" ? [block] : []));

		if (!readme.group) {
			problems.push(`${dir}/README.md must open with frontmatter naming its group: \`group: Inputs\` between two \`---\` lines`);
		}

		for (const example of placed) {
			if (!examples.includes(`${example.src}.tsx`)) {
				problems.push(`${dir}/README.md places <Example src="${example.src}" />, but examples/${example.src}.tsx doesn't exist`);
			}

			if (example.layout && !EXAMPLE_LAYOUTS.includes(example.layout)) {
				problems.push(`${dir}/README.md: <Example src="${example.src}" /> has layout "${example.layout}"; use one of ${EXAMPLE_LAYOUTS.join(", ")}`);
			}
		}

		for (const file of examples.filter((file) => !placed.some((example) => `${example.src}.tsx` === file))) {
			problems.push(`${dir}/examples/${file} isn't placed in README.md: add <Example src="${file.replace(/\.tsx$/, "")}" /> where it belongs`);
		}
	}

	const assetEntries = existsSync(path("assets")) ? await readdir(path("assets"), { withFileTypes: true }) : [];
	const assetFileNames = assetEntries.filter((entry) => entry.isFile()).map((entry) => entry.name);
	const brandFiles = listBrandFiles(assetFileNames);

	for (const kind of BRAND_FILES) {
		const files = brandFiles.filter((file) => file.name === kind.name).map((file) => file.fileName);
		const misformatted = assetFileNames.filter((fileName) => fileName.startsWith(`${kind.name}.`) && !files.includes(fileName));

		if (files.length > 1) {
			problems.push(`assets/ has ${files.join(" and ")}: keep one ${kind.name}, an SVG when the brand has one`);
		}

		for (const fileName of misformatted) {
			problems.push(`assets/${fileName}: a ${kind.name} comes as ${kind.formats.join(", ")}`);
		}

		if (files.length > 0 && kind.darkVersionOf && !brandFiles.some((file) => file.name === kind.darkVersionOf)) {
			problems.push(`assets/${files[0]} is the dark version of a ${kind.darkVersionOf}, which assets/ doesn't have`);
		}
	}

	// The folder loop above already holds a logo.tsx to its export and a source-less folder to the external library.
	if (brandFiles.some((file) => file.name === "logo") && !folders.includes("logo")) {
		problems.push("assets/ has a logo, so src/components/logo/ must document a Logo component: the brand library's, or a logo.tsx");
	}

	for (const entry of assetEntries) {
		if (entry.isDirectory() && !existsSync(path(`assets/${entry.name}/README.md`))) {
			problems.push(`assets/${entry.name}: README.md is missing (what its files are and when to use them)`);
		}
	}

	const docPages = (await listFiles(path("docs"))).filter((file) => file.endsWith(".md") && relative(packageDir, file) !== DOCS_INDEX_PATH);

	for (const file of docPages) {
		const name = relative(packageDir, file);
		const source = await readFile(file, "utf8");

		// The showcase shows only the files in docs/<folder>/.
		if (name.split(sep).length > 2 && !parseDocPage(source, name).description) {
			problems.push(`${name} must open with frontmatter giving its one line for docs/index.md: \`description: …\` between two \`---\` lines`);
		}
	}

	if (system) {
		const expectedIndex = await generateDocsIndex(packageDir);
		const currentIndex = await read(DOCS_INDEX_PATH).catch(() => "");

		if (expectedIndex !== currentIndex) {
			problems.push(`${DOCS_INDEX_PATH} doesn't match the package: rewrite it with \`pnpm --filter @major/design-system-showcase index\``);
		}
	}

	const sources = [...(await listFiles(path("src"))), ...(await listFiles(path("docs")))].filter((file) => /\.[cm]?[jt]sx?$/.test(file));

	for (const file of sources) {
		const source = await readFile(file, "utf8");
		const name = relative(packageDir, file);

		// Examples are only for the showcase; apps never render them.
		if (name.startsWith("src/components/") && !name.includes("/examples/") && file.endsWith(".tsx") && !CLIENT_DIRECTIVE.test(source)) {
			problems.push(`${name} must start with "use client" (Next.js apps render the package too)`);
		}

		if (NEXT_IMPORT.test(source)) {
			problems.push(`${name} imports next/*: the package must work in Vite apps too`);
		}

		if (VITE_ENV.test(source)) {
			problems.push(`${name} reads import.meta.env: the package must work in Next.js apps too`);
		}
	}

	return problems;
}
