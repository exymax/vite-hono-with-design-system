/**
 * @fileoverview Everything the showcase shows, read from the design system package next to it: its
 * design-system.json, docs, assets, and each component's source, examples, README and props.
 */
// oxlint-disable-next-line typescript/triple-slash-reference -- the plugin's virtual module is typed by an ambient declaration
/// <reference path="./virtual.d.ts" />
import type { ComponentType } from "react";
import componentProps from "virtual:design-system-props";
import json from "../../design-system/design-system.json";
import packageJson from "../../design-system/package.json";
import { listBrandFiles } from "../lib/brand";
import { OTHER_GROUP, compareGroups, parseComponentReadme, parseDocPage, toComponentName, toTitle } from "../lib/readme";
import type { ComponentProps } from "../lib/types-props";
import type { BrandFile, DesignSystem, ReadmeBlock } from "../lib/types";

export const designSystem = json as DesignSystem;

/** Paths in the showcase are shown from the design system package's root. */
const PACKAGE_PREFIX = "../../design-system/";
const toPackagePath = (path: string) => path.slice(PACKAGE_PREFIX.length);

/** "Color usage" → "color-usage", a part of a page's path or an anchor. */
export const slugify = (text: string) =>
	text
		.toLowerCase()
		.replace(/[^a-z0-9]+/g, "-")
		.replace(/^-|-$/g, "");

// ---------- docs ----------

export interface DocFile {
	path: string;
	/** "guidelines/layout" for docs/guidelines/01-layout.md: its page in the showcase. */
	page: string;
	title: string;
	source: string;
}

export interface DocFolder {
	name: string;
	title: string;
	files: DocFile[];
}

const docSources = import.meta.glob<string>("../../design-system/docs/**/*.md", { query: "?raw", import: "default", eager: true });

const docFolders = new Map<string, DocFile[]>();

for (const [path, source] of Object.entries(docSources).sort(([a], [b]) => a.localeCompare(b))) {
	const [folder, ...rest] = toPackagePath(path).slice("docs/".length).split("/");

	if (rest.length === 0) {
		continue;
	}

	const files = docFolders.get(folder) ?? [];
	const fileName = rest[rest.length - 1];
	const { title, body } = parseDocPage(source, fileName);
	files.push({
		path: toPackagePath(path),
		page: `${folder}/${slugify(fileName.replace(/\.md$/, "").replace(/^\d+[-_ ]*/, ""))}`,
		title,
		source: body,
	});
	docFolders.set(folder, files);
}

/** The token groups of design-system.json that have a section of their own; a foundations file named after one opens it. */
export const TOKEN_GROUPS = ["typography", "color", "spacing", "radius", "border", "elevation", "layout", "motion", "iconography"] as const;
export type TokenGroup = (typeof TOKEN_GROUPS)[number];

/** A token group's page: "foundations/color". */
export const tokenPage = (group: TokenGroup) => `foundations/${group}`;

const folderFiles = (name: string) => docFolders.get(name) ?? [];
const fileStem = (file: DocFile) => file.path.split("/").pop()!.replace(/\.md$/, "");

export const introduction = folderFiles("introduction");

/** docs/foundations/<group>.md for each token group that has one. */
export const foundationsByGroup = new Map(
	folderFiles("foundations")
		.filter((file) => (TOKEN_GROUPS as readonly string[]).includes(fileStem(file)))
		.map((file) => [fileStem(file) as TokenGroup, file]),
);

/** The other files in docs/foundations, each a page under Foundations. */
export const otherFoundations = folderFiles("foundations").filter((file) => !(TOKEN_GROUPS as readonly string[]).includes(fileStem(file)));

const FIXED_FOLDERS = ["introduction", "foundations", "guidelines"];

/** docs/guidelines first, then every other folder in docs/, in name order. */
export const docSections: DocFolder[] = [
	...(docFolders.has("guidelines") ? ["guidelines"] : []),
	...[...docFolders.keys()].filter((name) => !FIXED_FOLDERS.includes(name)).sort(),
].map((name) => ({ name, title: toTitle(name), files: folderFiles(name) }));

// ---------- cover ----------

const covers = import.meta.glob<{ default: ComponentType }>("../../design-system/docs/introduction/cover.preview.tsx", { eager: true });

export const Cover = Object.values(covers)[0]?.default;
export const COVER_PATH = "docs/introduction/cover.preview.tsx";

// ---------- assets ----------

export interface AssetFile {
	path: string;
	name: string;
	url: string;
}

export interface AssetFolder {
	name: string;
	title: string;
	readme?: string;
	files: AssetFile[];
}

const assetUrls = import.meta.glob<string>("../../design-system/assets/**/*", { query: "?url", import: "default", eager: true });
const assetReadmes = import.meta.glob<string>("../../design-system/assets/**/README.md", { query: "?raw", import: "default", eager: true });

export interface BrandAssetFile extends AssetFile {
	brand: BrandFile;
}

const topAssetNames = Object.keys(assetUrls)
	.map((path) => toPackagePath(path).slice("assets/".length))
	.filter((name) => !name.includes("/"));

/** The brand's own files at the top of assets/: the logo, the mark, their dark versions and the favicon. */
export const brandFiles: BrandAssetFile[] = listBrandFiles(topAssetNames).map((brand) => ({
	path: `assets/${brand.fileName}`,
	name: brand.fileName,
	url: assetUrls[`${PACKAGE_PREFIX}assets/${brand.fileName}`],
	brand,
}));

const foldersByName = new Map<string, AssetFolder>();

for (const [path, url] of Object.entries(assetUrls).sort(([a], [b]) => a.localeCompare(b))) {
	const [folder, ...rest] = toPackagePath(path).slice("assets/".length).split("/");

	if (rest.length === 0 || rest[rest.length - 1] === "README.md") {
		continue;
	}

	const entry = foldersByName.get(folder) ?? {
		name: folder,
		title: toTitle(folder),
		readme: assetReadmes[`${PACKAGE_PREFIX}assets/${folder}/README.md`],
		files: [],
	};
	entry.files.push({ path: toPackagePath(path), name: rest.join("/"), url });
	foldersByName.set(folder, entry);
}

export const assetFolders = [...foldersByName.values()];

// ---------- components ----------

/** One example of a component: a file in its examples/, shown where its README places it. */
export interface ComponentExample {
	/** "variants" for examples/variants.tsx. */
	name: string;
	Example: ComponentType;
	source: string;
}

export interface ComponentEntry {
	folder: string;
	/** "components/button": its page in the showcase. */
	page: string;
	name: string;
	group: string;
	path: string;
	/** The external library the component comes from, when the folder has no source of its own. */
	library?: string;
	/** The README without its frontmatter, as markdown and the examples it places. */
	readme?: ReadmeBlock[];
	examples: ComponentExample[];
	parts: ComponentProps[];
	sharedProps: number;
}

const exampleModules = import.meta.glob<{ default: ComponentType }>("../../design-system/src/components/*/examples/*.tsx", { eager: true });
const exampleSources = import.meta.glob<string>("../../design-system/src/components/*/examples/*.tsx", {
	query: "?raw",
	import: "default",
	eager: true,
});
const readmes = import.meta.glob<string>("../../design-system/src/components/*/README.md", { query: "?raw", import: "default", eager: true });

const folderOf = (path: string) => toPackagePath(path).split("/")[2];
const findIn = <T,>(modules: Record<string, T>, folder: string) =>
	Object.entries(modules).find(([path]) => folderOf(path) === folder)?.[1];

const examplesOf = (folder: string): ComponentExample[] =>
	Object.entries(exampleModules)
		.filter(([path]) => folderOf(path) === folder)
		.map(([path, module]) => ({
			name: path.split("/").pop()!.replace(/\.tsx$/, ""),
			Example: module.default,
			source: exampleSources[path],
		}));

/** The plugin reads every folder in src/components, so its keys are the components. */
const componentFolders = Object.keys(componentProps);

/** The external library the system is built on, and the version its package.json asks for. */
export const library = designSystem.external?.library
	? {
			name: designSystem.external.library,
			version: (packageJson.dependencies as Record<string, string> | undefined)?.[designSystem.external.library]?.replace(/^[\^~]/, ""),
			docs: designSystem.external.docs,
		}
	: undefined;

export const components: ComponentEntry[] = componentFolders
	.map((folder) => {
		const readmeSource = findIn(readmes, folder);
		const readme = readmeSource === undefined ? undefined : parseComponentReadme(readmeSource);
		const { fromLibrary, parts, sharedProps } = componentProps[folder];

		return {
			folder,
			page: `components/${folder}`,
			name: toComponentName(folder),
			group: readme?.group ?? OTHER_GROUP,
			path: `src/components/${folder}/`,
			library: fromLibrary ? (library?.name ?? "the external library") : undefined,
			readme: readme?.blocks,
			examples: examplesOf(folder),
			parts,
			sharedProps,
		};
	})
	.sort((a, b) => a.name.localeCompare(b.name));

export const componentGroups = [...new Set(components.map((component) => component.group))]
	.sort(compareGroups)
	.map((group) => ({ group, components: components.filter((component) => component.group === group) }));
