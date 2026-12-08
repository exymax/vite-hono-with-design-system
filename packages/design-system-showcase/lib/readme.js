// @ts-check
/**
 * @fileoverview Reads the package's markdown: a component's README.md (the group its frontmatter names, and the
 * examples its `<Example src="…" />` lines place between the markdown) and a docs page (its title and description).
 * The showcase renders from it, validate checks it and docs/index.md is written from it, so all three read the
 * markdown the same way.
 */

/** How an example's preview lays out what it renders, as in Major's design system site. */
export const EXAMPLE_LAYOUTS = ["row", "column", "center", "full"];

const FRONTMATTER = /^---\r?\n([\s\S]*?)\r?\n---[ \t]*(?:\r?\n|$)/;
const EXAMPLE_LINE = /^<Example\s+([^>]*?)\s*\/>$/;
const FENCE = /^\s*(```|~~~)/;

/** The groups READMEs put their components in, in the order the showcase and docs/index.md show them; any other group follows. */
const GROUP_ORDER = ["Brand", "Actions", "Inputs", "Data display", "Feedback", "Navigation", "Overlays", "Layout"];
export const OTHER_GROUP = "Other";

/** "01-color-usage.md" → "Color usage". */
export function toTitle(/** @type {string} */ fileName) {
	const words = fileName
		.replace(/\.[^.]+$/, "")
		.replace(/^\d+[-_ ]*/, "")
		.replace(/[-_]+/g, " ")
		.trim();

	return words.charAt(0).toUpperCase() + words.slice(1);
}

/** "dropdown-menu" → "DropdownMenu": the component a folder of src/components holds. */
export const toComponentName = (/** @type {string} */ folder) =>
	folder
		.split("-")
		.map((part) => part.charAt(0).toUpperCase() + part.slice(1))
		.join("");

/** Sorts component groups in the order the showcase and docs/index.md show them. */
export function compareGroups(/** @type {string} */ a, /** @type {string} */ b) {
	const rank = (/** @type {string} */ group) => {
		const index = GROUP_ORDER.indexOf(group);

		return index === -1 ? GROUP_ORDER.length + (group === OTHER_GROUP ? 1 : 0) : index;
	};

	return rank(a) - rank(b) || a.localeCompare(b);
}

/** Markdown without its leading `# Title`, which the showcase shows as the page's own heading. */
export const withoutTitle = (/** @type {string} */ source) => source.replace(/^\s*#\s+.+\n+/, "");

/** The first paragraph of markdown, as plain text: what an index says about the file. */
export const firstParagraphOf = (/** @type {string} */ markdown) =>
	withoutTitle(markdown)
		.split(/\n\s*\n/)
		.find((paragraph) => !/^\s*(#|```|<|import )/.test(paragraph))
		?.replace(/[`*_]/g, "")
		.trim();

/**
 * A component's summary: the first paragraph of its README.
 * @param {import("./types").ReadmeBlock[]} blocks
 */
export const summaryOf = (blocks) => {
	const markdown = blocks.find((block) => block.kind === "markdown");

	return markdown?.kind === "markdown" ? firstParagraphOf(markdown.source) : undefined;
};

/**
 * A page of docs/: its title (its `# Title`, else the file name), the description its frontmatter gives, and the
 * markdown without the frontmatter.
 * @param {string} source
 * @param {string} fileName
 * @returns {import("./types").DocPage}
 */
export function parseDocPage(source, fileName) {
	const frontmatter = FRONTMATTER.exec(source);
	const body = source.slice(frontmatter?.[0].length ?? 0);

	return {
		title: /^#\s+(.+)$/m.exec(body)?.[1] ?? toTitle(fileName),
		description: frontmatter ? /^description:\s*(.+?)\s*$/m.exec(frontmatter[1])?.[1].replace(/^"(.*)"$/, "$1") : undefined,
		body,
	};
}

/**
 * @param {string} attributes
 * @param {string} name
 */
const attributeOf = (attributes, name) => new RegExp(`\\b${name}="([^"]*)"`).exec(attributes)?.[1];

/**
 * @param {string} readme
 * @returns {import("./types").ComponentReadme}
 */
export function parseComponentReadme(readme) {
	const frontmatter = FRONTMATTER.exec(readme);
	const group = frontmatter ? /^group:\s*(.+?)\s*$/m.exec(frontmatter[1])?.[1] : undefined;
	/** @type {import("./types").ReadmeBlock[]} */
	const blocks = [];
	/** @type {string[]} */
	let markdown = [];
	let isInFence = false;

	const flushMarkdown = () => {
		if (markdown.join("").trim()) {
			blocks.push({ kind: "markdown", source: markdown.join("\n") });
		}

		markdown = [];
	};

	for (const line of readme.slice(frontmatter?.[0].length ?? 0).split("\n")) {
		if (FENCE.test(line)) {
			isInFence = !isInFence;
		}

		const example = isInFence ? null : EXAMPLE_LINE.exec(line.trim());

		if (example) {
			flushMarkdown();
			blocks.push({
				kind: "example",
				src: attributeOf(example[1], "src") ?? "",
				title: attributeOf(example[1], "title"),
				layout: attributeOf(example[1], "layout"),
			});
		} else {
			markdown.push(line);
		}
	}

	flushMarkdown();

	return { group, blocks };
}
