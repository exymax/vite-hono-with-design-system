/**
 * @fileoverview The showcase's pages by path: the overview at "", the assets, a page per token group and per docs
 * file, the component index and a page per component.
 */
import type { ReactNode } from "react";
import { components, docSections, otherFoundations, tokenPage } from "./data";
import { AssetsPage } from "./sections/assets";
import { ComponentPage, ComponentsPage } from "./sections/components";
import { DocPage } from "./sections/docs";
import { OverviewPage } from "./sections/overview";
import { TOKEN_SECTION_TITLES, TokenPage, listTokenGroups } from "./sections/tokens";

export interface ShowcasePage {
	title: string;
	content: ReactNode;
}

/** @returns undefined when no page has the path */
export function findPage(page: string): ShowcasePage | undefined {
	if (page === "") {
		return { title: "Overview", content: <OverviewPage /> };
	}

	if (page === "assets") {
		return { title: "Assets", content: <AssetsPage /> };
	}

	if (page === "components") {
		return { title: "All components", content: <ComponentsPage /> };
	}

	const group = listTokenGroups().find((tokenGroup) => tokenPage(tokenGroup) === page);

	if (group) {
		return { title: TOKEN_SECTION_TITLES[group], content: <TokenPage group={group} /> };
	}

	const component = components.find((entry) => entry.page === page);

	if (component) {
		return { title: component.name, content: <ComponentPage component={component} /> };
	}

	const docs = [
		...otherFoundations.map((file) => ({ file, eyebrow: "Foundations" })),
		...docSections.flatMap((folder) => folder.files.map((file) => ({ file, eyebrow: folder.title }))),
	];
	const doc = docs.find((entry) => entry.file.page === page);

	return doc ? { title: doc.file.title, content: <DocPage file={doc.file} eyebrow={doc.eyebrow} /> } : undefined;
}
