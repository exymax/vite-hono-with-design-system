// @ts-check
/**
 * @fileoverview The brand's own files at the top of assets/: their names, the formats each comes in and what each is
 * for. The showcase shows them, validate checks them and docs/index.md lists them, so all three read them the same way.
 */

const IMAGE_FORMATS = ["svg", "png", "webp"];

/**
 * In the order the showcase shows them. Every one is optional: a brand has the files it has. A dark version is its base
 * file for dark backgrounds, so it needs that file.
 * @type {import("./types").BrandFileKind[]}
 */
export const BRAND_FILES = [
	{ name: "logo", formats: IMAGE_FORMATS, use: "The full logo, for headers and sign-in pages." },
	{ name: "logo-dark", formats: IMAGE_FORMATS, darkVersionOf: "logo", use: "The full logo on dark backgrounds." },
	{ name: "mark", formats: IMAGE_FORMATS, use: "The symbol alone, where the logo doesn't fit." },
	{ name: "mark-dark", formats: IMAGE_FORMATS, darkVersionOf: "mark", use: "The symbol on dark backgrounds." },
	{ name: "favicon", formats: ["svg", "png", "ico"], use: "The browser tab icon." },
];

/**
 * The brand files among the names of the files at the top of assets/, in BRAND_FILES order.
 * @param {string[]} fileNames
 * @returns {import("./types").BrandFile[]}
 */
export function listBrandFiles(fileNames) {
	return BRAND_FILES.flatMap((kind) =>
		fileNames.filter((fileName) => kind.formats.some((format) => fileName === `${kind.name}.${format}`)).map((fileName) => ({ ...kind, fileName })),
	);
}
