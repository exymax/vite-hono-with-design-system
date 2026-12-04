/**
 * @fileoverview The components: an index of them by the group each README names, and a page per component with
 * its README, the examples the README places, and props. A component the external library provides says so and shows
 * the props its types declare.
 */
import { ArrowRight } from "lucide-react";
import type { ComponentProps } from "../../lib/types-props";
import type { ReadmeBlock } from "../../lib/types";
import { componentGroups, components, library, slugify, type ComponentEntry, type ComponentExample } from "../data";
import { AnchorHeading, Code, EmptyNote, ExampleFrame, Markdown, Page, PageLink, SourcePath, Subsection, Tag, withoutTitle } from "../ui";

/** The README's first paragraph, as plain text: what the index says about a component. */
export const summaryOf = (readme: ReadmeBlock[]) =>
	withoutTitle(readme.find((block) => block.kind === "markdown")?.source ?? "")
		.split(/\n\s*\n/)
		.find((paragraph) => !/^\s*(#|```|<|import )/.test(paragraph))
		?.replace(/[`*_]/g, "")
		.trim();

function SourceTag({ component }: { component: ComponentEntry }) {
	return component.library ? <Tag tone="primary">From {component.library}</Tag> : <Tag>Own component</Tag>;
}

function PropsTable({ part }: { part: ComponentProps }) {
	return (
		<div className="flex flex-col gap-2">
			<span className="font-mono text-[13px] font-medium">{part.name}</span>
			<div className="overflow-x-auto rounded-xl border border-border bg-background">
				<table className="w-full table-fixed text-left text-xs">
					<thead className="border-b border-border text-muted-foreground">
						<tr>
							<th className="w-1/4 px-4 py-2.5 font-medium">Prop</th>
							<th className="w-1/2 px-4 py-2.5 font-medium">Type</th>
							<th className="w-1/4 px-4 py-2.5 font-medium">Default</th>
						</tr>
					</thead>
					<tbody>
						{part.props.map((prop) => (
							<tr key={prop.name} className="border-b border-border align-top last:border-b-0">
								<td className="px-4 py-2.5 font-mono font-medium break-words">
									{prop.name}
									{prop.required && <span className="text-destructive">*</span>}
								</td>
								<td className="px-4 py-2.5 font-mono break-words text-muted-foreground">
									{prop.values ? prop.values.join(" | ") : prop.type}
									{prop.description && <p className="mt-1 font-sans leading-5 text-foreground">{prop.description}</p>}
								</td>
								<td className="px-4 py-2.5 font-mono break-words text-muted-foreground">{prop.defaultValue ?? "—"}</td>
							</tr>
						))}
					</tbody>
				</table>
			</div>
		</div>
	);
}

function ComponentApi({ component }: { component: ComponentEntry }) {
	const { parts, sharedProps } = component;
	const withProps = parts.filter((part) => part.props.length > 0);
	const htmlOnly = parts.filter((part) => part.props.length === 0);

	if (parts.length === 0) {
		return component.library ? (
			<p className="text-sm text-muted-foreground">
				{component.library} doesn't export <Code>{component.name}</Code>, or the package doesn't re-export it.
			</p>
		) : null;
	}

	return (
		<div className="flex flex-col gap-5">
			{withProps.map((part) => (
				<PropsTable key={part.name} part={part} />
			))}
			{htmlOnly.length > 0 && (
				<p className="text-xs leading-5 text-muted-foreground">
					{withProps.length > 0 ? "Also exports " : "Exports "}
					{htmlOnly.map((part, index) => (
						<span key={part.name}>
							{index > 0 && ", "}
							<Code>{part.name}</Code>
						</span>
					))}
					, which take the props of the element they render.
				</p>
			)}
			{sharedProps > 0 && (
				<p className="text-xs leading-5 text-muted-foreground">
					Also takes {sharedProps} props every {component.library} component takes: style props, className and the like.
				</p>
			)}
		</div>
	);
}

function Example({ component, example, title, layout }: { component: ComponentEntry; example: ComponentExample; title?: string; layout?: string }) {
	const { Example: Live } = example;

	return (
		<ExampleFrame name={`${component.name} (examples/${example.name}.tsx)`} title={title} layout={layout} source={example.source}>
			<Live />
		</ExampleFrame>
	);
}

/** The README with each example where its `<Example src="…" />` line places it. */
function Readme({ component, readme }: { component: ComponentEntry; readme: ReadmeBlock[] }) {
	return (
		<div className="flex flex-col gap-6">
			{readme.map((block, index) => {
				if (block.kind === "markdown") {
					return <Markdown key={index} source={index === 0 ? withoutTitle(block.source) : block.source} />;
				}

				const example = component.examples.find(({ name }) => name === block.src);

				return example ? (
					<Example key={index} component={component} example={example} title={block.title} layout={block.layout} />
				) : (
					<p key={index} className="text-sm text-destructive">
						The README places examples/{block.src}.tsx, which doesn't exist.
					</p>
				);
			})}
		</div>
	);
}

export function ComponentPage({ component }: { component: ComponentEntry }) {
	const placed = new Set(component.readme?.flatMap((block) => (block.kind === "example" ? [block.src] : [])));
	const unplaced = component.examples.filter((example) => !placed.has(example.name));

	return (
		<Page eyebrow={component.group} title={component.name}>
			<div className="-mt-6 flex flex-wrap items-center gap-2">
				<SourceTag component={component} />
				{component.examples.length === 0 && <Tag tone="destructive">No examples yet</Tag>}
				{!component.readme && <Tag tone="destructive">No README yet</Tag>}
				{component.readme && unplaced.length > 0 && <Tag tone="destructive">{unplaced.length} examples not in the README</Tag>}
				<SourcePath path={component.path} />
			</div>

			{component.readme && <Readme component={component} readme={component.readme} />}

			{unplaced.length > 0 && (
				<div className="flex flex-col gap-6">
					{unplaced.map((example) => (
						<Example key={example.name} component={component} example={example} title={example.name} />
					))}
				</div>
			)}

			<div id="props" className="flex scroll-mt-6 flex-col gap-4">
				<AnchorHeading anchor="props" level={2} className="text-xl font-semibold tracking-tight">
					Props
				</AnchorHeading>
				<ComponentApi component={component} />
			</div>
		</Page>
	);
}

export function ComponentsPage() {
	const fromLibrary = components.filter((component) => component.library).length;

	return (
		<Page
			eyebrow="Components"
			title="All components"
			description={
				library
					? `Everything an app builds its screens from. Import them from @major/design-system. ${fromLibrary} of the ${components.length} come from ${library.name}, which the package re-exports in full; the rest are the system's own.`
					: "Everything an app builds its screens from. Import them from @major/design-system; each one's page shows how it's meant to be used."
			}
		>
			{componentGroups.length === 0 && <EmptyNote>This system has no components yet.</EmptyNote>}
			{componentGroups.map(({ group, components: groupComponents }) => (
				<Subsection key={group} id={slugify(group)} title={group}>
					<div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
						{groupComponents.map((component) => (
							<PageLink
								key={component.folder}
								page={component.page}
								className="group/card flex flex-col gap-2 rounded-xl border border-border bg-background p-4 transition-shadow hover:shadow-md"
							>
								<span className="flex items-center gap-2 text-sm font-semibold">
									{component.name}
									<ArrowRight className="ml-auto size-4 text-muted-foreground transition-transform group-hover/card:translate-x-0.5" />
								</span>
								{component.readme && <span className="line-clamp-2 text-sm leading-6 text-muted-foreground">{summaryOf(component.readme)}</span>}
								{library && <SourceTag component={component} />}
							</PageLink>
						))}
					</div>
				</Subsection>
			))}
		</Page>
	);
}
