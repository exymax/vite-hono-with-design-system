// @ts-check
/**
 * @fileoverview Turns a design system's design-system.json into its tokens.css: font loading, the CSS
 * variables for light and dark, and the Tailwind theme and utilities they map to. A system whose library owns
 * the look ("theming": "library") gets the library's stylesheet instead of a Tailwind theme of its own.
 */
import { readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";

/** @typedef {import("./types").DesignSystem} DesignSystem */
/** @typedef {import("./types").Font} Font */
/** @typedef {import("./types").SemanticColor} SemanticColor */

const HEADER = "/* Generated from design-system.json. Do not edit: change design-system.json instead. */";

/** Semantic colors that app code and the built-in components rely on. */
export const REQUIRED_COLORS = [
	"background",
	"foreground",
	"card",
	"card-foreground",
	"popover",
	"popover-foreground",
	"primary",
	"primary-foreground",
	"secondary",
	"secondary-foreground",
	"muted",
	"muted-foreground",
	"accent",
	"accent-foreground",
	"destructive",
	"destructive-foreground",
	"border",
	"input",
	"ring",
];

export const REQUIRED_FONTS = ["sans", "mono"];

/** Google serves woff2 @font-face rules only to browsers it knows. */
const BROWSER_USER_AGENT =
	"Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36";

const PRIMITIVE_REF = /^([a-z][\w-]*)\.([\w-]+)$/;

/** A theme key may hold a dot ("0.5"); CSS custom property names need it escaped. */
const escapeKey = (/** @type {string} */ key) => key.replace(/\./g, "\\.");

/**
 * Lists what the generator can't build from: missing required tokens and references to primitives that don't exist.
 * @param {DesignSystem} system
 * @returns {string[]}
 */
export function listTokenProblems(system) {
	const problems = [];
	const semantic = system.color?.semantic ?? {};
	const primitives = system.color?.primitives ?? {};
	const library = system.external?.library;
	const isLibraryTheming = system.external?.theming === "library";

	if (isLibraryTheming && !system.external?.stylesheet?.startsWith(`${library}/`)) {
		problems.push(`external.stylesheet must name the stylesheet of ${library ?? "external.library"} that brings its look, as in "${library ?? "<library>"}/styles.css"`);
	}

	for (const name of REQUIRED_COLORS) {
		if (!semantic[name]) {
			problems.push(`color.semantic.${name} is required`);
		}
	}

	for (const role of REQUIRED_FONTS) {
		if (!system.typography?.fonts?.[role]) {
			problems.push(`typography.fonts.${role} is required`);
		}
	}

	for (const [name, value] of Object.entries(semantic)) {
		for (const themeValue of new Set(Object.values(toThemes(value)))) {
			const ref = PRIMITIVE_REF.exec(themeValue);

			if (ref && isLibraryTheming) {
				problems.push(`color.semantic.${name} refers to ${themeValue}, but a library that owns the look gets no primitives in tokens.css: use the library's variable, var(--…)`);
			} else if (ref && !primitives[ref[1]]?.[ref[2]]) {
				problems.push(`color.semantic.${name} refers to ${themeValue}, which is not in color.primitives`);
			}
		}
	}

	for (const [name, style] of Object.entries(system.typography?.styles ?? {})) {
		if (!system.typography?.fonts?.[style.font]) {
			problems.push(`typography.styles.${name} uses font "${style.font}", which is not in typography.fonts`);
		}

		if (!system.typography?.scale?.[style.size]) {
			problems.push(`typography.styles.${name} uses size "${style.size}", which is not in typography.scale`);
		}
	}

	return problems;
}

/**
 * @param {SemanticColor} value
 * @returns {{ light: string, dark: string }}
 */
function toThemes(value) {
	return typeof value === "string" ? { light: value, dark: value } : value;
}

/**
 * A semantic color's CSS value: a primitive reference ("neutral.900") becomes its theme variable, anything else is a CSS color.
 * @param {string} value
 */
function toColorValue(value) {
	const ref = PRIMITIVE_REF.exec(value);

	return ref ? `var(--color-${ref[1]}-${escapeKey(ref[2])})` : value;
}

/**
 * @param {string} role
 * @param {Font} font
 */
function toFontStack(role, font) {
	const fallback = font.fallback ?? (role === "mono" ? "ui-monospace, monospace" : "ui-sans-serif, system-ui, sans-serif");

	return `"${font.family}", ${fallback}`;
}

/**
 * The CSS that loads one font: a CSS import of an npm package, or font-face rules for Google Fonts or the package's own files.
 * @param {Font} font
 * @returns {Promise<{ imports: string[], faces: string[] }>}
 */
async function loadFont(font) {
	if (font.source === "npm") {
		return { imports: [`@import "${font.package}";`], faces: [] };
	}

	if (font.source === "google") {
		const family = font.family.replace(/ /g, "+");
		const axes = font.weights ? `:wght@${font.weights}` : "";
		const url = `https://fonts.googleapis.com/css2?family=${family}${axes}&display=swap`;
		const response = await fetch(url, { headers: { "user-agent": BROWSER_USER_AGENT } });

		if (!response.ok) {
			throw new Error(`Google Fonts has no "${font.family}" (${response.status} for ${url})`);
		}

		return { imports: [], faces: [(await response.text()).trim()] };
	}

	const faces = font.files.map((file) =>
		[
			"@font-face {",
			`  font-family: "${font.family}";`,
			`  src: url("./${file.path}") format("${file.path.endsWith(".woff2") ? "woff2" : "woff"}");`,
			`  font-weight: ${file.weight ?? "400"};`,
			`  font-style: ${file.style ?? "normal"};`,
			"  font-display: swap;",
			"}",
		].join("\n"),
	);

	return { imports: [], faces };
}

/**
 * @param {string} selector
 * @param {Array<[string, string | number]>} declarations
 */
function block(selector, declarations) {
	if (declarations.length === 0) {
		return "";
	}

	return [`${selector} {`, ...declarations.map(([name, value]) => `  ${name}: ${value};`), "}"].join("\n");
}

/**
 * @param {DesignSystem} system
 * @returns {Promise<string>}
 */
export async function generateTokensCss(system) {
	const problems = listTokenProblems(system);

	if (problems.length > 0) {
		throw new Error(`design-system.json can't be turned into tokens:\n- ${problems.join("\n- ")}`);
	}

	const fonts = Object.entries(system.typography?.fonts ?? {});
	const loaded = await Promise.all(fonts.map(([, font]) => loadFont(font)));
	const semantic = Object.entries(system.color?.semantic ?? {});
	const isLibraryTheming = system.external?.theming === "library";
	// A token written as var(--<its own name>) is the library's own variable, which tokens.css leaves to the library.
	const declared = semantic.filter(([name, value]) => !Object.values(toThemes(value)).includes(`var(--${name})`));

	/** @type {Array<[string, string | number]>} */
	const light = declared.map(([name, value]) => [`--${name}`, toColorValue(toThemes(value).light)]);
	/** @type {Array<[string, string | number]>} */
	const dark = declared.map(([name, value]) => [`--${name}`, toColorValue(toThemes(value).dark)]);

	/** @type {Array<[string, string | number]>} */
	const plainVariables = [
		...Object.entries(system.border ?? {}).map(([key, value]) => /** @type {[string, string]} */ ([`--border-width-${escapeKey(key)}`, value])),
		...Object.entries(system.layout?.container ?? {}).map(([key, value]) => /** @type {[string, string]} */ ([`--layout-container-${key}`, value])),
		...Object.entries(system.layout?.grid ?? {}).map(([key, value]) => /** @type {[string, string | number]} */ ([`--layout-grid-${key}`, value])),
		...Object.entries(system.motion?.duration ?? {}).map(([key, value]) => /** @type {[string, string]} */ ([`--duration-${escapeKey(key)}`, value])),
		...Object.entries(system.iconography?.sizes ?? {}).map(([key, value]) => /** @type {[string, string]} */ ([`--icon-size-${escapeKey(key)}`, `${value}px`])),
		...(system.iconography?.stroke === undefined ? [] : [/** @type {[string, number]} */ (["--icon-stroke", system.iconography.stroke])]),
		...Object.entries(system.external?.cssVariables ?? {}).map(([name, value]) => {
			const ref = /^color\.(.+)$/.exec(value);

			return /** @type {[string, string]} */ ([name, ref ? `var(--${ref[1]})` : value]);
		}),
	];

	/** @type {Array<[string, string | number]>} */
	const mappedColors = semantic.map(([name]) => [`--color-${name}`, `var(--${name})`]);

	/** @type {Array<[string, string | number]>} */
	const theme = [
		...Object.entries(system.color?.primitives ?? {}).flatMap(([group, shades]) =>
			Object.entries(shades).map(([shade, value]) => /** @type {[string, string]} */ ([`--color-${group}-${escapeKey(shade)}`, value])),
		),
		...fonts.map(([role, font]) => /** @type {[string, string]} */ ([`--font-${role}`, toFontStack(role, font)])),
		...Object.entries(system.typography?.scale ?? {}).flatMap(([key, step]) => [
			/** @type {[string, string]} */ ([`--text-${escapeKey(key)}`, step.size]),
			/** @type {[string, string]} */ ([`--text-${escapeKey(key)}--line-height`, step.lineHeight]),
		]),
		...Object.entries(system.spacing ?? {}).map(([key, value]) => /** @type {[string, string]} */ ([`--spacing-${escapeKey(key)}`, value])),
		...Object.entries(system.radius ?? {}).map(([key, value]) => /** @type {[string, string]} */ ([`--radius-${escapeKey(key)}`, value])),
		...Object.entries(system.elevation ?? {}).map(([key, value]) => /** @type {[string, string]} */ ([`--shadow-${escapeKey(key)}`, value])),
		...Object.entries(system.layout?.breakpoints ?? {}).map(([key, value]) => /** @type {[string, string]} */ ([`--breakpoint-${escapeKey(key)}`, value])),
		...Object.entries(system.motion?.easing ?? {}).map(([key, value]) => /** @type {[string, string]} */ ([`--ease-${escapeKey(key)}`, value])),
	];

	const styles = Object.entries(system.typography?.styles ?? {}).map(([name, style]) =>
		[
			`@utility text-${name} {`,
			`  font-family: var(--font-${style.font});`,
			`  font-size: var(--text-${escapeKey(style.size)});`,
			`  line-height: var(--text-${escapeKey(style.size)}--line-height);`,
			`  font-weight: ${style.weight};`,
			...(style.tracking ? [`  letter-spacing: ${style.tracking};`] : []),
			"}",
		].join("\n"),
	);

	const imports = [...(isLibraryTheming ? [`@import "${system.external?.stylesheet}";`] : []), ...loaded.flatMap((font) => font.imports)];
	// A library that owns the look brings its own Tailwind theme; utilities of ours would collide with its names.
	const tailwindTheme = isLibraryTheming ? [] : [block("@theme inline", mappedColors), block("@theme static", theme), styles.join("\n\n")];

	const sections = [
		HEADER,
		imports.join("\n"),
		loaded.flatMap((font) => font.faces).join("\n\n"),
		block(":root", [...light, ...plainVariables]),
		block(".dark", dark),
		...tailwindTheme,
	];

	return `${sections.filter(Boolean).join("\n\n")}\n`;
}

/**
 * Regenerates <packageDir>/tokens.css from <packageDir>/design-system.json. Writes only when the result changed.
 * @param {string} packageDir
 * @returns {Promise<boolean>} whether tokens.css changed
 */
export async function writeTokensCss(packageDir) {
	const system = JSON.parse(await readFile(join(packageDir, "design-system.json"), "utf8"));
	const css = await generateTokensCss(system);
	const target = join(packageDir, "tokens.css");
	const current = await readFile(target, "utf8").catch(() => "");

	if (current === css) {
		return false;
	}

	await writeFile(target, css);

	return true;
}
