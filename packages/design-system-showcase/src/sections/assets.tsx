/**
 * @fileoverview The assets page: the brand's files (logo, mark, their dark versions, favicon) first, then a block per folder
 * in assets/ with its README and files.
 */
import { withoutTitle } from "../../lib/readme";
import { assetFolders, brandFiles, slugify, type AssetFile } from "../data";
import { EmptyNote, Markdown, Page, Panel, SourcePath, Subsection, cx } from "../ui";

const IMAGE = /\.(svg|png|jpe?g|gif|webp|avif|ico)$/i;

/** A logo or mark shows on the background it's made for: a dark version on black, the others on white. */
function AssetCard({ file, note, plate }: { file: AssetFile; note?: string; plate?: "light" | "dark" }) {
	return (
		<Panel className="flex flex-col overflow-hidden">
			<div
				className={cx(
					"flex h-40 items-center justify-center p-8",
					plate === "light" && "bg-white",
					plate === "dark" && "bg-black",
					!plate && "bg-sc-muted/40",
				)}
			>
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
					This system has no brand assets yet. The brand's own files go at the top of assets/: logo, logo-dark, mark, mark-dark and favicon,
					as the brand has them, with a Logo component that shows them as they are. Other assets go in a folder each, with a README.md on
					when to use them.
				</EmptyNote>
			)}

			{brandFiles.length > 0 && (
				<Subsection id="logo" title="Logo" description="Rendered in apps by the Logo component, as the brand made them.">
					<div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
						{brandFiles.map((file) => (
							<AssetCard
								key={file.path}
								file={file}
								note={file.brand.use}
								plate={file.brand.name === "favicon" ? undefined : file.brand.darkVersionOf ? "dark" : "light"}
							/>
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
