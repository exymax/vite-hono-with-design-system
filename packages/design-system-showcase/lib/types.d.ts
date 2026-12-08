/**
 * @fileoverview The shape of design-system.json, shared by the tokens generator and the showcase page.
 */

export type Font =
	| { family: string; source: "npm"; package: string; fallback?: string }
	| { family: string; source: "google"; weights?: string; fallback?: string }
	| {
			family: string;
			source: "file";
			files: Array<{ path: string; weight?: string; style?: string }>;
			fallback?: string;
	  };

export interface TypeStep {
	size: string;
	lineHeight: string;
}

export interface TypeStyle {
	font: string;
	size: string;
	weight: number;
	tracking?: string;
}

/** A primitive reference ("neutral.900") or a CSS color, the same in both themes or one per theme. */
export type SemanticColor = string | { light: string; dark: string };

export interface DesignSystem {
	schemaVersion: 1;
	name: string;
	description: string;
	typography: {
		fonts: Record<string, Font>;
		scale: Record<string, TypeStep>;
		styles?: Record<string, TypeStyle>;
	};
	color: {
		/** Optional: a system whose library owns the look may have none. */
		primitives?: Record<string, Record<string, string>>;
		semantic: Record<string, SemanticColor>;
	};
	spacing?: Record<string, string>;
	radius?: Record<string, string>;
	border?: Record<string, string>;
	elevation?: Record<string, string>;
	layout?: {
		breakpoints?: Record<string, string>;
		container?: Record<string, string>;
		grid?: Record<string, string | number>;
	};
	motion?: {
		duration?: Record<string, string>;
		easing?: Record<string, string>;
	};
	iconography?: {
		library?: string;
		sizes?: Record<string, number>;
		stroke?: number;
	};
	external?: {
		library?: string;
		docs?: string;
		/**
		 * Who owns the look. "tokens" (the default): the tokens drive the library, through src/theme.ts or cssVariables.
		 * "library": the library's look is fixed; the tokens only describe it, and tokens.css adds nothing to Tailwind's theme.
		 */
		theming?: "tokens" | "library";
		/** For "library": the library's stylesheet that brings its look, imported as it ships ("@major-tech/ui/tailwind.css"). */
		stylesheet?: string;
		cssVariables?: Record<string, string>;
	};
}

/** A part of a component's README: markdown, or an example its `<Example src="…" />` line places there. */
export type ReadmeBlock =
	| { kind: "markdown"; source: string }
	| {
			kind: "example";
			/** "variants" for examples/variants.tsx. */
			src: string;
			title?: string;
			/** One of EXAMPLE_LAYOUTS; row when the line names none. */
			layout?: string;
	  };

export interface DocPage {
	title: string;
	/** The one line its frontmatter gives: what docs/index.md says about the page. */
	description?: string;
	/** The markdown without its frontmatter. */
	body: string;
}

export interface ComponentReadme {
	/** The group its frontmatter names: where the components index lists it. */
	group?: string;
	blocks: ReadmeBlock[];
}

/** A brand file the package may have at the top of assets/, as brand.js lists them. */
export interface BrandFileKind {
	/** The file's name without its extension, as in "logo-dark". */
	name: string;
	formats: string[];
	/** A dark version's base file, which it needs. */
	darkVersionOf?: string;
	use: string;
}

export interface BrandFile extends BrandFileKind {
	/** The name of the file in assets/, as in "logo-dark.png". */
	fileName: string;
}
