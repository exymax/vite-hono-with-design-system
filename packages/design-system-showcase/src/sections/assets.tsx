/**
 * @fileoverview The assets page: the logo, mark and favicon first, then a block per folder in assets/ with its README and files.
 */
import { withoutTitle } from "../../lib/readme";
import { assetFolders, brandFiles, slugify, type AssetFile } from "../data";
import { EmptyNote, Markdown, Page, Panel, SourcePath, Subsection } from "../ui";

const IMAGE = /\.(svg|png|jpe?g|gif|webp|avif)$/i;

const BRAND_USE: Record<string, string> = {
	"logo.svg": "The full logo, for headers and sign-in pages.",
	"mark.svg": "The symbol alone, where the logo doesn't fit.",
	"favicon.svg": "The browser tab icon.",
};

function AssetCard({ file, note }: { file: AssetFile; note?: string }) {
	return (
		<Panel className="flex flex-col overflow-hidden">
			<div className="flex h-40 items-center justify-center bg-sc-muted/40 p-8">
				{IMAGE.test(file.name) ? (
					<img src={file.url} alt="" className="size-full object-contain" />
				) : (
					<span className="font-mono text-xs text-sc-muted-foreground">{file.name.split(".").pop()?.toUpperCase()}</span>
				)}
			</div>
			<div className="flex flex-col gap-1 border-t border-sc-border px-4 py-3">
				<div className="flex items-baseline justify-between gap-2">
					<span className="truncate text-sm font-medium">{file.name}</span>
					<a href={file.url} download className="shrink-0 text-xs font-medium text-sc-muted-foreground hover:text-sc-foreground">
						Download
					</a>
				</div>
				{note && <span className="text-xs leading-5 text-sc-muted-foreground">{note}</span>}
				<SourcePath path={file.path} />
			</div>
		</Panel>
	);
}

export function AssetsPage() {
	const isEmpty = brandFiles.length === 0 && assetFolders.length === 0;

	return (
		<Page eyebrow="Brand" title="Assets" description="The brand's files. Apps use them as they are; nobody redraws them.">
			{isEmpty && (
				<EmptyNote>
					This system has no brand assets yet. A logo goes in assets/logo.svg, mark.svg and favicon.svg, with a Logo component that renders
					it. Other assets go in a folder each, with a README.md on when to use them.
				</EmptyNote>
			)}

			{brandFiles.length > 0 && (
				<Subsection id="logo" title="Logo" description="Rendered in apps by the Logo component.">
					<div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
						{brandFiles.map((file) => (
							<AssetCard key={file.path} file={file} note={BRAND_USE[file.name]} />
						))}
					</div>
				</Subsection>
			)}

			{assetFolders.map((folder) => {
				const anchor = slugify(folder.name);

				return (
					<Subsection key={folder.name} id={anchor} title={folder.title}>
						{folder.readme && <Markdown source={withoutTitle(folder.readme)} anchorPrefix={anchor} />}
						<div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
							{folder.files.map((file) => (
								<AssetCard key={file.path} file={file} />
							))}
						</div>
					</Subsection>
				);
			})}
		</Page>
	);
}
