// @ts-check
/**
 * @fileoverview The showcase's Vite plugin: keeps tokens.css in step with design-system.json, and serves the
 * components' props, read from their types, as the module "virtual:design-system-props".
 */
import { readdir, readFile } from "node:fs/promises";
import { join, relative, sep } from "node:path";
import { createLibraryPropsReader, createPropsReader } from "./lib/props.js";
import { writeTokensCss } from "./lib/tokens.js";

/** @typedef {import("./lib/types-props").ComponentProps} ComponentProps */
/** @typedef {import("./lib/types-props").ComponentFolderProps} ComponentFolderProps */

const PROPS_ID = "virtual:design-system-props";
const RESOLVED_PROPS_ID = `\0${PROPS_ID}`;
const ICONS_ID = "virtual:design-system-icons";

/**
 * Five everyday icons from each icon library the showcase knows, and how the library takes a size and a stroke.
 * @type {Record<string, { names: string[]; toProps: string }>}
 */
const ICON_SAMPLES = {
	"lucide-react": { names: ["Search", "Settings", "Bell", "Check", "Plus"], toProps: "({ size, stroke }) => ({ size, strokeWidth: stroke })" },
	"@tabler/icons-react": {
		names: ["IconSearch", "IconSettings", "IconBell", "IconCheck", "IconPlus"],
		toProps: "({ size, stroke }) => ({ size, stroke })",
	},
	"@phosphor-icons/react": { names: ["MagnifyingGlass", "Gear", "Bell", "Check", "Plus"], toProps: "({ size }) => ({ size })" },
};

/** "text-input" → "TextInput", the export a library component's folder stands for. */
const toExportName = (/** @type {string} */ folder) =>
	folder
		.split("-")
		.map((part) => part.charAt(0).toUpperCase() + part.slice(1))
		.join("");

/**
 * @param {{ packageDir: string }} options packageDir is the design system package
 * @returns {import("vite").Plugin}
 */
export default function designSystemShowcase({ packageDir }) {
	const designSystemJson = join(packageDir, "design-system.json");
	const indexFile = join(packageDir, "src", "index.ts");
	const componentsDir = join(packageDir, "src", "components");
	// The icons module sits in the package, so the icon library resolves from the package's own dependencies.
	const iconsFile = join(packageDir, "src", ".showcase-icons.js");
	const readProps = createPropsReader(packageDir);
	const readLibraryProps = createLibraryPropsReader(packageDir);
	/** @type {Map<string, ComponentProps[]>} props by component file, so an edit re-reads one file */
	const propsCache = new Map();
	/** @type {Record<string, ComponentFolderProps> | undefined} library components by folder, read again when the folders or the exports change */
	let libraryCache;
	/** @type {import("vite").Logger | undefined} */
	let logger;

	const isComponentSource = (/** @type {string} */ file) =>
		file.startsWith(componentsDir + sep) && /\.tsx?$/.test(file) && !file.includes(`${sep}examples${sep}`);

	/** @returns {Promise<Array<{ folder: string; sources: string[] }>>} every folder in src/components, with its source files */
	async function listFolders() {
		const folders = await readdir(componentsDir, { withFileTypes: true }).catch(() => []);

		return Promise.all(
			folders
				.filter((folder) => folder.isDirectory())
				.map(async (folder) => ({
					folder: folder.name,
					sources: (await readdir(join(componentsDir, folder.name))).map((name) => join(componentsDir, folder.name, name)).filter(isComponentSource),
				})),
		);
	}

	/** @returns {Promise<Record<string, ComponentFolderProps>>} by component folder */
	async function readAllProps() {
		const folders = await listFolders();
		const files = folders.flatMap((folder) => folder.sources);
		const unread = files.filter((file) => !propsCache.has(file));

		if (unread.length > 0) {
			for (const [file, docs] of Object.entries(readProps(unread))) {
				propsCache.set(file, docs);
			}
		}

		// A folder without source stands for a component of the external library, re-exported by the package.
		const libraryFolders = folders.filter((folder) => folder.sources.length === 0).map((folder) => folder.folder);

		if (!libraryCache || libraryFolders.some((folder) => !libraryCache?.[folder])) {
			const byName = libraryFolders.length > 0 ? readLibraryProps(libraryFolders.map(toExportName)) : {};
			libraryCache = Object.fromEntries(
				libraryFolders.map((folder) => {
					const read = byName[toExportName(folder)];

					return [folder, { fromLibrary: true, parts: read?.parts ?? [], sharedProps: read?.sharedProps ?? 0 }];
				}),
			);
		}

		/** @type {Record<string, ComponentFolderProps>} */
		const byFolder = {};

		for (const { folder, sources } of folders) {
			byFolder[folder] =
				sources.length > 0
					? { fromLibrary: false, parts: sources.flatMap((file) => propsCache.get(file) ?? []), sharedProps: 0 }
					: (libraryCache[folder] ?? { fromLibrary: true, parts: [], sharedProps: 0 });
		}

		return byFolder;
	}

	async function regenerateTokens() {
		try {
			if (await writeTokensCss(packageDir)) {
				logger?.info("tokens.css regenerated from design-system.json", { timestamp: true });
			}
		} catch (error) {
			logger?.error(error instanceof Error ? error.message : String(error), { timestamp: true });
		}
	}

	return {
		name: "design-system-showcase",
		configResolved(config) {
			logger = config.logger;
		},
		async buildStart() {
			await regenerateTokens();
		},
		resolveId(id) {
			if (id === PROPS_ID) {
				return RESOLVED_PROPS_ID;
			}

			return id === ICONS_ID ? iconsFile : undefined;
		},
		async load(id) {
			if (id === RESOLVED_PROPS_ID) {
				return `export default ${JSON.stringify(await readAllProps())};`;
			}

			if (id !== iconsFile) {
				return undefined;
			}

			const { iconography } = JSON.parse(await readFile(designSystemJson, "utf8"));
			const samples = ICON_SAMPLES[iconography?.library];

			return samples
				? `import { ${samples.names.join(", ")} } from ${JSON.stringify(iconography.library)};\nexport const icons = [${samples.names.join(", ")}];\nexport const toIconProps = ${samples.toProps};`
				: "export const icons = [];\nexport const toIconProps = () => ({});";
		},
		configureServer(server) {
			server.watcher.add([designSystemJson, componentsDir, indexFile]);

			const onFileEvent = async (/** @type {string} */ file, /** @type {"change" | "add" | "unlink" | "addDir" | "unlinkDir"} */ event) => {
				if (file === designSystemJson) {
					await regenerateTokens();

					return;
				}

				const isFolderChange = event !== "change" && relative(componentsDir, file).split(sep).length <= 2 && file.startsWith(componentsDir + sep);

				if (!isComponentSource(file) && file !== indexFile && !isFolderChange) {
					return;
				}

				propsCache.delete(file);

				if (file === indexFile || isFolderChange) {
					libraryCache = undefined;
				}

				const propsModule = server.moduleGraph.getModuleById(RESOLVED_PROPS_ID);

				if (propsModule) {
					await server.reloadModule(propsModule);
				}
			};

			for (const event of /** @type {const} */ (["change", "add", "unlink", "addDir", "unlinkDir"])) {
				server.watcher.on(event, (file) => onFileEvent(file, event));
			}
		},
	};
}
