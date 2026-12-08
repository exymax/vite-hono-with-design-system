// @ts-check
/**
 * @fileoverview Writes the package's docs/index.md, the map agents start from: what the system is built on, which file
 * answers which task, and every docs page, component and asset folder with one line on it. Like tokens.css, it is
 * generated from the package and never edited by hand where the system is edited.
 */
import { existsSync } from "node:fs";
import { readdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { listBrandFiles } from "./brand.js";
import { OTHER_GROUP, compareGroups, firstParagraphOf, parseComponentReadme, parseDocPage, summaryOf, toComponentName, toTitle } from "./readme.js";

export const DOCS_INDEX_PATH = "docs/index.md";

/** docs/ folders in the order the showcase shows them; any other folder follows, in name order. */
const DOC_FOLDER_ORDER = ["introduction", "foundations", "guidelines"];

/**
 * @param {string} dir
 * @returns {Promise<import("node:fs").Dirent[]>} the entries of dir in name order, none if it doesn't exist
 */
async function listEntries(dir) {
	if (!existsSync(dir)) {
		return [];
	}

	return (await readdir(dir, { withFileTypes: true })).sort((a, b) => a.name.localeCompare(b.name));
}

/**
 * One line of the index: a file, where it is, and what it's for.
 * @param {string} name
 * @param {string} path
 * @param {string | undefined} summary
 * @param {string} [note] said next to the path, such as the library a component comes from
 */
const entryLine = (name, path, summary, note) => `- **${name}** (\`${path}\`${note ? `, ${note}` : ""})${summary ? `: ${summary}` : ""}`;

/**
 * @param {string} packageDir the design system package
 * @returns {Promise<string>} the index's markdown
 */
export async function generateDocsIndex(packageDir) {
	const path = (/** @type {string} */ relativePath) => join(packageDir, relativePath);
	/** @type {import("./types").DesignSystem} */
	const system = JSON.parse(await readFile(path("design-system.json"), "utf8"));
	const packageJson = JSON.parse(await readFile(path("package.json"), "utf8"));
	const library = system.external?.library;
	const libraryVersion = library ? packageJson.dependencies?.[library]?.replace(/^[\^~]/, "") : undefined;
	const isLibraryTheming = Boolean(library) && system.external?.theming === "library";

	const docFolders = (await listEntries(path("docs")))
		.filter((entry) => entry.isDirectory())
		.map((entry) => entry.name)
		.sort((a, b) => {
			const rank = (/** @type {string} */ name) => (DOC_FOLDER_ORDER.includes(name) ? DOC_FOLDER_ORDER.indexOf(name) : DOC_FOLDER_ORDER.length);

			return rank(a) - rank(b) || a.localeCompare(b);
		});
	const docSections = await Promise.all(
		docFolders.map(async (folder) => {
			const files = (await listEntries(path(`docs/${folder}`))).filter((entry) => entry.isFile() && entry.name.endsWith(".md"));
			const lines = await Promise.all(
				files.map(async (file) => {
					const relativePath = `docs/${folder}/${file.name}`;
					const source = await readFile(path(relativePath), "utf8");
					const page = parseDocPage(source, file.name);

					return entryLine(page.title, relativePath, page.description);
				}),
			);

			return { folder, lines };
		}),
	);
	const hasDocs = (/** @type {string} */ folder) => docSections.some((section) => section.folder === folder && section.lines.length > 0);

	const assetEntries = await listEntries(path("assets"));
	const brandFiles = listBrandFiles(assetEntries.filter((entry) => entry.isFile()).map((entry) => entry.name));
	const filesOf = (/** @type {string[]} */ names) =>
		brandFiles
			.filter((file) => names.includes(file.name))
			.map((file) => `\`assets/${file.fileName}\``)
			.join(", ");
	const hasLogo = brandFiles.some((file) => file.name === "logo");
	const favicon = filesOf(["favicon"]);
	const assetLines = await Promise.all(
		assetEntries
			.filter((entry) => entry.isDirectory() && existsSync(path(`assets/${entry.name}/README.md`)))
			.map(async (entry) => {
				const relativePath = `assets/${entry.name}/README.md`;
				const readme = await readFile(path(relativePath), "utf8");

				return entryLine(toTitle(entry.name), relativePath, firstParagraphOf(readme));
			}),
	);

	const components = await Promise.all(
		(await listEntries(path("src/components")))
			.filter((entry) => entry.isDirectory())
			.map(async (entry) => {
				const dir = `src/components/${entry.name}`;
				const readmePath = `${dir}/README.md`;
				const readmeSource = await readFile(path(readmePath), "utf8").catch(() => undefined);
				const readme = readmeSource === undefined ? undefined : parseComponentReadme(readmeSource);
				const files = await readdir(path(dir));
				// A folder without source stands for a component of the external library, which src/index.ts re-exports.
				const hasSource = files.some((file) => /\.tsx?$/.test(file));
				const name = toComponentName(entry.name);

				return {
					name,
					group: readme?.group ?? OTHER_GROUP,
					line: entryLine(name, readmePath, readme && summaryOf(readme.blocks), hasSource || !library ? undefined : `from ${library}`),
				};
			}),
	);
	const groups = [...new Set(components.map((component) => component.group))].sort(compareGroups);

	const startHere = [
		hasDocs("introduction") && "- **What the system is:** `docs/introduction/`.",
		`- **Building a screen:** ${hasDocs("guidelines") ? "`docs/guidelines/`, then " : ""}the README of each component you use and the examples it places.`,
		`- **Colors, type, spacing, radius, elevation, motion:** ${hasDocs("foundations") ? "`docs/foundations/` for how to use them, " : ""}\`design-system.json\` for the values. ${isLibraryTheming ? `Style only with ${library}'s own utilities and variables, as its docs name them: its look is fixed, and the tokens describe it without changing it.` : "Style only with the utilities in the `@theme` block of `tokens.css`."}`,
		(brandFiles.length > 0 || assetLines.length > 0) && "- **The logo and brand assets:** Brand, below.",
	].filter(Boolean);

	const builtOn = library
		? [
				`## Built on ${library}${libraryVersion ? ` ${libraryVersion}` : ""}`,
				"",
				`The package re-exports \`${library}\`: import it from \`@major/design-system\`, never from \`${library}\`. The components below have a README and examples. For any other ${library} component, read ${system.external?.docs ?? "the library's docs"}${libraryVersion ? ` for version ${libraryVersion}` : ""}, and ${isLibraryTheming ? "use it as those docs say, without restyling it" : `style it only through ${existsSync(path("src/theme.ts")) ? "`src/theme.ts`" : "the tokens"}`}.`,
				"",
			]
		: [];

	const brand =
		brandFiles.length > 0 || assetLines.length > 0
			? [
					"## Brand",
					"",
					...(hasLogo
						? [
								`- **Logo:** \`<Logo />\` from the package, with the variants its README names. It shows the brand's files as they are, never redrawn or recolored: ${filesOf(["logo", "logo-dark", "mark", "mark-dark"])}.`,
							]
						: []),
					...(favicon ? [`- **Favicon:** ${favicon}.`] : []),
					...assetLines,
					"",
				]
			: [];

	return [
		"<!-- Written from the package where the system is edited; don't edit it there. An app that adds a component to its copy of the package adds the component's line here. -->",
		"",
		`# ${system.name} design system`,
		"",
		system.description,
		"",
		"Paths are relative to the package, `packages/design-system/`. Find your task under Start here, then open only the files it names.",
		"",
		...builtOn,
		"## Start here",
		"",
		...startHere,
		"",
		...docSections
			.filter((section) => section.lines.length > 0)
			.flatMap((section) => [`## ${toTitle(section.folder)}`, "", ...section.lines, ""]),
		...brand,
		"## Components",
		"",
		"Each component's README gives its usage rules and places its examples, from `examples/` next to it.",
		"",
		...groups.flatMap((group) => [
			`### ${group}`,
			"",
			...components
				.filter((component) => component.group === group)
				.sort((a, b) => a.name.localeCompare(b.name))
				.map((component) => component.line),
			"",
		]),
	].join("\n");
}

/**
 * Rewrites docs/index.md when the package has changed what it says.
 * @param {string} packageDir the design system package
 * @returns {Promise<boolean>} whether the file changed
 */
export async function writeDocsIndex(packageDir) {
	const markdown = await generateDocsIndex(packageDir);
	const target = join(packageDir, DOCS_INDEX_PATH);
	const current = await readFile(target, "utf8").catch(() => "");

	if (current === markdown) {
		return false;
	}

	await writeFile(target, markdown);

	return true;
}
