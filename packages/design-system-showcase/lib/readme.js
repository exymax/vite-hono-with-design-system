// @ts-check
/**
 * @fileoverview Reads a component's README.md: the group its frontmatter names, and the examples its
 * `<Example src="…" />` lines place between the markdown. The showcase renders from it and validate checks it, so
 * both read the README the same way.
 */

/** How an example's preview lays out what it renders, as in Major's design system site. */
export const EXAMPLE_LAYOUTS = ["row", "column", "center", "full"];

const FRONTMATTER = /^---\r?\n([\s\S]*?)\r?\n---[ \t]*(?:\r?\n|$)/;
const EXAMPLE_LINE = /^<Example\s+([^>]*?)\s*\/>$/;
const FENCE = /^\s*(```|~~~)/;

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
