/**
 * @fileoverview The overview page: the system's name and description from design-system.json, what it's built on,
 * its cover, docs/introduction, and cards that open the other pages.
 */
import { ArrowRight, BookOpen, Boxes, Gem, Palette, type LucideIcon } from "lucide-react";
import {
	COVER_PATH,
	Cover,
	assetFolders,
	brandFiles,
	components,
	designSystem,
	docSections,
	introduction,
	library,
	tokenPage,
} from "../data";
import { withoutTitle } from "../../lib/readme";
import { AnchorHeading, HEADING_STYLE, Markdown, PageLink, PreviewBoundary, SourcePath } from "../ui";
import { listTokenGroups } from "./tokens";

interface OverviewCard {
	page: string;
	icon: LucideIcon;
	title: string;
	description: string;
}

function listCards(): OverviewCard[] {
	const assetCount = brandFiles.length + assetFolders.reduce((count, folder) => count + folder.files.length, 0);

	return [
		...(assetCount > 0
			? [{ page: "assets", icon: Gem, title: "Assets", description: `${assetCount} brand files: the logo and what goes with it.` }]
			: []),
		{
			page: tokenPage(listTokenGroups()[0]),
			icon: Palette,
			title: "Foundations",
			description: `${listTokenGroups().length} token groups: type, color, spacing and the rest, in light and dark.`,
		},
		...docSections.map((folder) => ({
			page: folder.files[0].page,
			icon: BookOpen,
			title: folder.title,
			description: folder.files.map((file) => file.title).join(", "),
		})),
		{
			page: "components",
			icon: Boxes,
			title: "Components",
			description: library
				? `${components.length} documented, on ${library.name}, each with its examples, guidelines and props.`
				: `${components.length} components, each with its examples, guidelines and props.`,
		},
	];
}

export function OverviewPage() {
	const fonts = [...new Set(Object.values(designSystem.typography.fonts).map((font) => font.family.replace(/ Variable$/, "")))];

	return (
		<article className="flex flex-col gap-10">
			<header className="flex flex-col gap-3">
				<span className="text-xs font-medium tracking-wide text-sc-muted-foreground uppercase">Design system</span>
				<h1 className="text-4xl font-semibold tracking-tight" style={HEADING_STYLE}>
					{designSystem.name}
				</h1>
				<p className="max-w-[680px] text-[17px] leading-7 text-sc-muted-foreground">{designSystem.description}</p>
				<dl className="mt-2 flex flex-wrap gap-x-6 gap-y-2 text-sm">
					<div className="flex gap-1.5">
						<dt className="text-sc-muted-foreground">Package</dt>
						<dd className="font-mono text-[13px]">@major/design-system</dd>
					</div>
					<div className="flex gap-1.5">
						<dt className="text-sc-muted-foreground">Built on</dt>
						<dd className="font-medium">
							{library ? (
								<a href={library.docs} target="_blank" rel="noreferrer" className="underline decoration-sc-border underline-offset-4 hover:decoration-sc-foreground">
									{library.name}
									{library.version && ` ${library.version}`}
								</a>
							) : (
								"shadcn/ui"
							)}
						</dd>
					</div>
					<div className="flex gap-1.5">
						<dt className="text-sc-muted-foreground">Fonts</dt>
						<dd className="font-medium">{fonts.join(", ")}</dd>
					</div>
				</dl>
			</header>

			{library && (
				<p className="rounded-xl border border-sc-border bg-sc-muted/40 px-5 py-4 text-sm leading-6">
					Built on <span className="font-medium">{library.name}</span>
					{library.version && ` ${library.version}`}. The package re-exports it,{" "}
					{designSystem.external?.theming === "library" ? "used as it ships" : "styled with this system's tokens"}: apps
					import it from <span className="font-mono text-[13px]">@major/design-system</span>, never from {library.name}. Components lists
					the ones the brand documents.
					{library.docs && (
						<>
							{" "}
							For the rest, see{" "}
							<a href={library.docs} target="_blank" rel="noreferrer" className="font-medium underline underline-offset-4">
								{library.docs.replace(/^https?:\/\//, "")}
							</a>
							.
						</>
					)}
				</p>
			)}

			{Cover && (
				<div className="flex flex-col gap-2">
					<div className="overflow-hidden rounded-xl border border-sc-border bg-sc-background text-sc-foreground">
						<PreviewBoundary name="the cover">
							<Cover />
						</PreviewBoundary>
					</div>
					<SourcePath path={COVER_PATH} />
				</div>
			)}

			<nav className="grid grid-cols-1 gap-3 sm:grid-cols-2">
				{listCards().map((card) => (
					<PageLink
						key={card.page}
						page={card.page}
						className="group/card flex flex-col gap-1.5 rounded-xl border border-sc-border bg-sc-background p-4 transition-shadow hover:shadow-md"
					>
						<span className="flex items-center gap-2 text-sm font-semibold">
							<card.icon className="size-4 text-sc-muted-foreground" />
							{card.title}
							<ArrowRight className="ml-auto size-4 text-sc-muted-foreground transition-transform group-hover/card:translate-x-0.5" />
						</span>
						<span className="line-clamp-2 text-sm leading-6 text-sc-muted-foreground">{card.description}</span>
					</PageLink>
				))}
			</nav>

			{introduction.map((file) => {
				const anchor = file.page.slice("introduction/".length);

				return (
					<div key={file.path} id={anchor} className="flex scroll-mt-6 flex-col gap-4">
						<AnchorHeading anchor={anchor} level={2} className="text-2xl font-semibold tracking-tight">
							{file.title}
						</AnchorHeading>
						<Markdown source={withoutTitle(file.source)} anchorPrefix={anchor} />
						<SourcePath path={file.path} />
					</div>
				);
			})}
		</article>
	);
}
