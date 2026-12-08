/**
 * @fileoverview The showcase's own building blocks: pages, anchored headings, links between pages, tags, code, the
 * preview frame and markdown. They use only the showcase's sc-* utilities, bound in showcase.css to the semantic colors every
 * design system has, so the page wears the system it shows.
 */
import { Children, Component, isValidElement, useState, type ComponentProps, type CSSProperties, type ErrorInfo, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { Check, Code2, Copy, Link2 } from "lucide-react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { CodeBlock } from "./code";
import { slugify } from "./data";

export const HEADING_STYLE: CSSProperties = { fontFamily: "var(--font-heading, var(--font-sans))" };

export const cx = (...classes: Array<string | false | undefined>) => classes.filter(Boolean).join(" ");

/**
 * A link to a page of the showcase by its path: "" for the overview, "components/button". With `hash`, it opens that
 * part of the page.
 */
export function PageLink({ page, hash, ...props }: { page: string; hash?: string } & Omit<ComponentProps<"a">, "href">) {
	return <Link to="/$" params={{ _splat: page }} hash={hash} activeOptions={{ exact: true, includeHash: false }} {...props} />;
}

/**
 * A heading that links to its own anchor on the page, so every part can be opened and shared by its address. The
 * link icon shows on hover.
 */
export function AnchorHeading({
	anchor,
	level,
	className,
	children,
}: {
	anchor: string;
	level: 2 | 3 | 4;
	className?: string;
	children: ReactNode;
}) {
	const Tag = `h${level}` as const;

	return (
		<Tag className={cx("group/anchor", className)} style={HEADING_STYLE}>
			<a href={`#${anchor}`} className="inline-flex items-center gap-2 decoration-sc-border underline-offset-4 hover:underline">
				{children}
				<Link2 aria-hidden className="size-4 shrink-0 text-sc-muted-foreground opacity-0 transition-opacity group-hover/anchor:opacity-100" />
			</a>
		</Tag>
	);
}

/** A page of the showcase: its eyebrow, title and lead, then its parts. */
export function Page({
	eyebrow,
	title,
	description,
	children,
}: {
	eyebrow: string;
	title: string;
	description?: ReactNode;
	children: ReactNode;
}) {
	return (
		<article className="flex flex-col gap-12">
			<header className="flex flex-col gap-3">
				<span className="text-xs font-medium tracking-wide text-sc-muted-foreground uppercase">{eyebrow}</span>
				<h1 className="text-4xl font-semibold tracking-tight" style={HEADING_STYLE}>
					{title}
				</h1>
				{description && <p className="max-w-[680px] text-[17px] leading-7 text-sc-muted-foreground">{description}</p>}
			</header>
			{children}
		</article>
	);
}

export function Subsection({
	id,
	title,
	description,
	children,
}: {
	id: string;
	title: string;
	description?: ReactNode;
	children: ReactNode;
}) {
	return (
		<div id={id} className="flex scroll-mt-6 flex-col gap-4">
			<div className="flex flex-col gap-1.5">
				<AnchorHeading anchor={id} level={3} className="text-xl font-semibold tracking-tight">
					{title}
				</AnchorHeading>
				{description && <p className="max-w-[680px] text-sm leading-6 text-sc-muted-foreground">{description}</p>}
			</div>
			{children}
		</div>
	);
}

/** Where a part of the page comes from in the package. */
export function SourcePath({ path }: { path: string }) {
	return <code className="w-fit font-mono text-xs text-sc-muted-foreground">{path}</code>;
}

export function Code({ children }: { children: ReactNode }) {
	return (
		<code className="w-fit justify-self-start rounded-md border border-sc-border bg-sc-muted/60 px-1.5 py-px font-mono text-[12px] text-sc-foreground">
			{children}
		</code>
	);
}

export function Tag({ tone = "neutral", children }: { tone?: "neutral" | "primary" | "destructive"; children: ReactNode }) {
	return (
		<span
			className={cx(
				"inline-flex h-6 w-fit items-center rounded-md px-2 text-xs font-medium",
				tone === "neutral" && "bg-sc-muted text-sc-muted-foreground",
				tone === "primary" && "bg-sc-primary/10 text-sc-primary",
				tone === "destructive" && "bg-sc-destructive/10 text-sc-destructive",
			)}
		>
			{children}
		</span>
	);
}

export function EmptyNote({ children }: { children: ReactNode }) {
	return <p className="rounded-xl border border-dashed border-sc-border p-6 text-sm leading-6 text-sc-muted-foreground">{children}</p>;
}

/** A bordered surface for tables and token lists. */
export function Panel({ className, children }: { className?: string; children: ReactNode }) {
	return <div className={cx("rounded-xl border border-sc-border bg-sc-background", className)}>{children}</div>;
}

function CopyButton({ text }: { text: string }) {
	const [isCopied, setIsCopied] = useState(false);

	const copy = async () => {
		try {
			await navigator.clipboard.writeText(text);
			setIsCopied(true);
			setTimeout(() => setIsCopied(false), 1500);
		} catch {
			// The clipboard can be off in a sandboxed iframe; the code stays selectable.
		}
	};

	return (
		<button
			type="button"
			aria-label="Copy code"
			onClick={copy}
			className="grid size-7 place-items-center rounded-md text-sc-muted-foreground hover:bg-sc-foreground/5 hover:text-sc-foreground"
		>
			{isCopied ? <Check className="size-3.5" /> : <Copy className="size-3.5" />}
		</button>
	);
}

/** A live preview on the system's background, with its code under it. */
/** How an example's stage lays out what it renders: EXAMPLE_LAYOUTS in lib/readme.js. */
const LAYOUT_CLASSES: Record<string, string> = {
	row: "flex flex-wrap items-center gap-3",
	column: "flex flex-col items-stretch gap-3",
	center: "flex flex-wrap items-center justify-center gap-3",
	full: "block",
};

/** A component's example: its title, the live example, and its code, folded until asked for. */
export function ExampleFrame({
	name,
	title,
	layout = "row",
	source,
	children,
}: {
	name: string;
	title?: string;
	layout?: string;
	source: string;
	children: ReactNode;
}) {
	const [isCodeShown, setIsCodeShown] = useState(false);

	return (
		<div className="flex flex-col gap-2">
			{title && <h4 className="text-sm font-semibold">{title}</h4>}
			<div className="overflow-hidden rounded-xl border border-sc-border bg-sc-background">
				<div className={cx("p-8 text-sc-foreground", LAYOUT_CLASSES[layout] ?? LAYOUT_CLASSES.row)}>
					<PreviewBoundary name={name}>{children}</PreviewBoundary>
				</div>
				<div className="flex h-10 items-center justify-between border-t border-sc-border px-2">
					<button
						type="button"
						onClick={() => setIsCodeShown((value) => !value)}
						aria-expanded={isCodeShown}
						className="flex h-7 items-center gap-1.5 rounded-md px-2 text-xs font-medium text-sc-muted-foreground hover:bg-sc-foreground/5 hover:text-sc-foreground"
					>
						<Code2 className="size-3.5" />
						{isCodeShown ? "Hide code" : "Show code"}
					</button>
					<CopyButton text={source} />
				</div>
				{isCodeShown && (
					<CodeBlock code={source} language="tsx" className="max-h-[28rem] overflow-auto border-t border-sc-border bg-sc-muted/40 px-4 py-3 font-mono text-xs leading-5 text-sc-foreground" />
				)}
			</div>
		</div>
	);
}

const textOf = (node: ReactNode): string =>
	Children.toArray(node)
		.map((child) => (typeof child === "string" || typeof child === "number" ? String(child) : isValidElement<{ children?: ReactNode }>(child) ? textOf(child.props.children) : ""))
		.join("");

/**
 * Markdown from docs/ and READMEs, with an anchor on each heading. A page that shows several files gives each an
 * `anchorPrefix`, so their headings don't share anchors.
 */
export function Markdown({ source, anchorPrefix }: { source: string; anchorPrefix?: string }) {
	const heading = (level: 2 | 3 | 4) =>
		function MarkdownHeading({ children }: { children?: ReactNode }) {
			const slug = slugify(textOf(children));
			const anchor = anchorPrefix ? `${anchorPrefix}/${slug}` : slug;

			return (
				<div id={anchor} className="scroll-mt-6">
					<AnchorHeading anchor={anchor} level={level}>
						{children}
					</AnchorHeading>
				</div>
			);
		};

	return (
		<div className="ds-prose">
			<ReactMarkdown
				remarkPlugins={[remarkGfm]}
				components={{
					h2: heading(2),
					h3: heading(3),
					h4: heading(4),
					pre: ({ children }) => {
						const code = isValidElement<{ className?: string; children?: ReactNode }>(children) ? children.props : undefined;
						const language = /language-([\w-]+)/.exec(code?.className ?? "")?.[1];

						return <CodeBlock code={textOf(code?.children).replace(/\n$/, "")} language={language} />;
					},
					a: ({ href, children }) => (
						<a href={href} target={href?.startsWith("#") ? undefined : "_blank"} rel="noreferrer">
							{children}
						</a>
					),
				}}
			>
				{source}
			</ReactMarkdown>
		</div>
	);
}

/** The markdown without its first "# Title" line, which the page shows as the anchored heading instead. */
interface PreviewBoundaryState {
	error?: Error;
}

/** Keeps one broken preview from taking the page down, and says what broke. */
export class PreviewBoundary extends Component<{ name: string; children: ReactNode }, PreviewBoundaryState> {
	state: PreviewBoundaryState = {};

	static getDerivedStateFromError(error: Error): PreviewBoundaryState {
		return { error };
	}

	componentDidCatch(error: Error, info: ErrorInfo) {
		console.error(`The preview of ${this.props.name} failed`, error, info.componentStack);
	}

	render() {
		if (this.state.error) {
			return (
				<div className="flex flex-col gap-1 text-sm">
					<p className="font-medium text-sc-destructive">The preview of {this.props.name} failed.</p>
					<p className="font-mono text-xs text-sc-muted-foreground">{this.state.error.message}</p>
				</div>
			);
		}

		return this.props.children;
	}
}
