// @ts-check
/**
 * @fileoverview Reads the props of a design system's components from their TypeScript types, for the
 * showcase's props tables: the package's own components from their source, a library's components from the
 * package's re-exports of it.
 */
import { join } from "node:path";
import docgen from "react-docgen-typescript";
import ts from "typescript";

/** @typedef {import("./types-props").ComponentProps} ComponentProps */
/** @typedef {import("./types-props").PropDoc} PropDoc */

const REACT_TYPES = "/@types/react/";

/** An optional prop's "| null" or "| undefined" says nothing a props table doesn't already. */
const cleanType = (/** @type {string} */ type) => type.replace(/\s*\|\s*(null|undefined)\b/g, "");

const byRequiredThenName = (/** @type {PropDoc} */ a, /** @type {PropDoc} */ b) =>
	Number(b.required) - Number(a.required) || a.name.localeCompare(b.name);

/**
 * Props every DOM element accepts are noise in a props table; the ones a component or its library declares stay.
 * @param {import("react-docgen-typescript").PropItem} prop
 */
const isOwnProp = (prop) => !prop.declarations?.length || prop.declarations.some((declaration) => !declaration.fileName.includes(REACT_TYPES));

/**
 * @param {string} packageDir the design system package
 */
export function createPropsReader(packageDir) {
	const parser = docgen.withCustomConfig(join(packageDir, "tsconfig.json"), {
		propFilter: isOwnProp,
		shouldExtractLiteralValuesFromEnum: true,
		shouldRemoveUndefinedFromOptional: true,
		savePropValueAsString: true,
	});

	/**
	 * @param {string[]} files component source files
	 * @returns {Record<string, ComponentProps[]>} by file
	 */
	return function readProps(files) {
		/** @type {Record<string, ComponentProps[]>} */
		const byFile = Object.fromEntries(files.map((file) => [file, []]));

		for (const doc of parser.parse(files)) {
			byFile[doc.filePath]?.push({
				name: doc.displayName,
				description: doc.description,
				props: Object.values(doc.props)
					.map((prop) => ({
						name: prop.name,
						type: cleanType(prop.type.raw && prop.type.name === "enum" ? prop.type.raw : prop.type.name),
						values:
							prop.type.name === "enum"
								? (prop.type.value ?? [])
										.map((/** @type {{ value: string }} */ v) => v.value)
										.filter((/** @type {string} */ value) => value !== "null" && value !== "undefined")
								: undefined,
						required: prop.required,
						defaultValue: prop.defaultValue?.value === undefined ? undefined : String(prop.defaultValue.value),
						description: prop.description,
					}))
					.sort(byRequiredThenName),
			});
		}

		return byFile;
	};
}

/**
 * @typedef {object} LibraryComponentProps
 * @property {ComponentProps[]} parts the component, then its parts (Tabs.List, Tabs.Tab)
 * @property {number} sharedProps how many props it takes that every component of the library takes
 */

/**
 * Reads the props of library components the package re-exports from src/index.ts, by export name. Props
 * declared in a file most listed components draw from (a library's base box, style props, styling API) are
 * counted, not listed: they are the same on every component. A library's style `variant` stays.
 * @param {string} packageDir the design system package
 */
export function createLibraryPropsReader(packageDir) {
	const indexFile = join(packageDir, "src", "index.ts");
	const { config } = ts.readConfigFile(join(packageDir, "tsconfig.json"), ts.sys.readFile);
	const { options } = ts.parseJsonConfigFileContent(config, ts.sys, packageDir);

	/**
	 * @param {string[]} names export names, such as Button and TextInput
	 * @returns {Record<string, LibraryComponentProps | undefined>} by name; undefined when the package doesn't export it
	 */
	return function readLibraryProps(names) {
		/** @type {Record<string, LibraryComponentProps | undefined>} */
		const result = Object.fromEntries(names.map((name) => [name, undefined]));
		const program = ts.createProgram([indexFile], { ...options, noEmit: true });
		const checker = program.getTypeChecker();
		const sourceFile = program.getSourceFile(indexFile);
		const moduleSymbol = sourceFile && checker.getSymbolAtLocation(sourceFile);

		if (!sourceFile || !moduleSymbol) {
			return result;
		}

		const exports = new Map(checker.getExportsOfModule(moduleSymbol).map((symbol) => [symbol.name, symbol]));
		const typeOf = (/** @type {ts.Symbol} */ symbol) => checker.getTypeOfSymbolAtLocation(symbol, sourceFile);
		const fileOf = (/** @type {ts.Symbol} */ prop) => prop.declarations?.[0]?.getSourceFile().fileName ?? "";

		/** The props of a component type, without the DOM's and the library's internal ones. */
		const propsOf = (/** @type {ts.Type} */ type) => {
			const parameter = type.getCallSignatures()[0]?.parameters[0];

			return parameter
				? typeOf(parameter)
						.getProperties()
						.filter((prop) => !fileOf(prop).includes(REACT_TYPES) && !prop.name.startsWith("__"))
				: undefined;
		};

		/** @type {Map<string, { props: ts.Symbol[]; parts: Array<{ name: string; props: ts.Symbol[] }> }>} */
		const found = new Map();

		for (const name of names) {
			const symbol = exports.get(name);
			const type = symbol && typeOf(symbol.flags & ts.SymbolFlags.Alias ? checker.getAliasedSymbol(symbol) : symbol);
			const props = type && propsOf(type);

			if (!type || !props) {
				continue;
			}

			// Compound parts are the component's static members that are components themselves: Tabs.List, Tabs.Tab.
			const parts = type
				.getProperties()
				.filter((member) => /^[A-Z]/.test(member.name))
				.flatMap((member) => {
					const partProps = propsOf(typeOf(member));

					return partProps ? [{ name: `${name}.${member.name}`, props: partProps }] : [];
				});

			found.set(name, { props, parts });
		}

		// A file is the library's shared base when most components listed draw props from it (a tooltip or a menu
		// may not take the base box's props). With too few components to tell, nothing counts as shared.
		/** @type {Map<string, number>} */
		const fileCounts = new Map();

		for (const { props } of found.values()) {
			for (const file of new Set(props.map(fileOf))) {
				fileCounts.set(file, (fileCounts.get(file) ?? 0) + 1);
			}
		}

		const sharedFiles = new Set(found.size >= 3 ? [...fileCounts].filter(([, count]) => count > found.size / 2).map(([file]) => file) : []);
		const isShared = (/** @type {ts.Symbol} */ prop) => sharedFiles.has(fileOf(prop)) && prop.name !== "variant";

		/** @returns {PropDoc} */
		const toDoc = (/** @type {ts.Symbol} */ prop) => {
			const propType = typeOf(prop);
			const members = propType.isUnion() ? propType.types.filter((member) => !(member.flags & (ts.TypeFlags.Undefined | ts.TypeFlags.Null))) : [];
			const isLiteralUnion = members.length > 1 && members.every((member) => member.isStringLiteral());
			const defaultTag = prop.getJsDocTags(checker).find((tag) => tag.name === "default");

			return {
				name: prop.name,
				type: cleanType(checker.typeToString(propType)),
				values: isLiteralUnion ? members.map((member) => JSON.stringify(/** @type {ts.StringLiteralType} */ (member).value)) : undefined,
				required: !(prop.flags & ts.SymbolFlags.Optional),
				defaultValue: defaultTag ? ts.displayPartsToString(defaultTag.text) : undefined,
				description: ts.displayPartsToString(prop.getDocumentationComment(checker)),
			};
		};

		const toPart = (/** @type {string} */ name, /** @type {ts.Symbol[]} */ props) => ({
			name,
			description: "",
			props: props.filter((prop) => !isShared(prop)).map(toDoc).sort(byRequiredThenName),
		});

		for (const [name, { props, parts }] of found) {
			result[name] = {
				parts: [toPart(name, props), ...parts.map((part) => toPart(part.name, part.props))],
				sharedProps: props.filter(isShared).length,
			};
		}

		return result;
	};
}
