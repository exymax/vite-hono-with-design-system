/**
 * @fileoverview Search across the showcase, as on Major's design system site: ⌘K / Ctrl K or the sidebar's field opens
 * it, and it finds a page by its title, its place in the sidebar, a component's summary and the names it exports.
 */
import { useEffect, useId, useRef, useState, type ChangeEvent, type KeyboardEvent, type ReactNode } from "react";
import { useNavigate } from "@tanstack/react-router";
import { CornerDownLeft, FileText, Search as SearchIcon, type LucideIcon } from "lucide-react";
import { components } from "./data";
import { buildNav, isParent } from "./navigation";
import { summaryOf } from "../lib/readme";
import { cx } from "./ui";

interface SearchEntry {
	title: string;
	page: string;
	icon: LucideIcon;
	/** Where it lives: "Foundations", "Components · Inputs". */
	section: string;
	summary?: string;
	/** More words that find it: the names a component exports. */
	keywords: string[];
}

/** Points per query word, by where it matched. A word that matches nowhere rules the page out. */
const SCORES = { TITLE_PREFIX: 6, TITLE_WORD_PREFIX: 4, TITLE_SUBSTRING: 3, KEYWORD: 2, SECTION_OR_SUMMARY: 1 } as const;
/** Pages listed before anything is typed. */
const MAX_SUGGESTED = 12;
const MAX_RESULTS = 30;

const isApplePlatform = () => /Mac|iPhone|iPad/.test(navigator.userAgent);

/** ⌘K / Ctrl K. */
export const isSearchShortcut = (event: globalThis.KeyboardEvent) => event.key.toLowerCase() === "k" && (event.metaKey || event.ctrlKey);

/** Every page in the sidebar, once, with its place in the tree. */
function listSearchEntries(): SearchEntry[] {
	const entries = new Map<string, SearchEntry>();

	const add = (entry: SearchEntry) => {
		if (!entries.has(entry.page)) {
			entries.set(entry.page, entry);
		}
	};

	for (const section of buildNav()) {
		for (const entry of section.entries) {
			if (!isParent(entry)) {
				add({ title: entry.label, page: entry.page, icon: entry.icon ?? FileText, section: section.title ?? "Docs", keywords: [] });
				continue;
			}

			for (const child of entry.children) {
				const component = components.find((candidate) => candidate.page === child.page);
				add({
					title: child.label,
					page: child.page,
					icon: entry.icon,
					section: section.title ? `${section.title} · ${entry.label}` : entry.label,
					summary: component?.readme && summaryOf(component.readme),
					keywords: component?.parts.map((part) => part.name) ?? [],
				});
			}
		}
	}

	return [...entries.values()];
}

/** Every word must match somewhere; the title counts most. 0 means no match. */
function scoreEntry(entry: SearchEntry, words: string[]): number {
	const title = entry.title.toLowerCase();
	const keywords = entry.keywords.join(" ").toLowerCase();
	const rest = `${entry.section} ${entry.summary ?? ""}`.toLowerCase();
	let total = 0;

	for (const word of words) {
		if (title.startsWith(word)) {
			total += SCORES.TITLE_PREFIX;
		} else if (title.split(/\s+/).some((titleWord) => titleWord.startsWith(word))) {
			total += SCORES.TITLE_WORD_PREFIX;
		} else if (title.includes(word)) {
			total += SCORES.TITLE_SUBSTRING;
		} else if (keywords.includes(word)) {
			total += SCORES.KEYWORD;
		} else if (rest.includes(word)) {
			total += SCORES.SECTION_OR_SUMMARY;
		} else {
			return 0;
		}
	}

	return total;
}

/** Best matches first; ties keep the sidebar's order. Without a query: the pages that aren't components. */
function listResults(entries: SearchEntry[], query: string): SearchEntry[] {
	const words = query.trim().toLowerCase().split(/\s+/).filter(Boolean);

	if (words.length === 0) {
		return entries.filter((entry) => !entry.page.startsWith("components/")).slice(0, MAX_SUGGESTED);
	}

	return entries
		.map((entry, index) => ({ entry, score: scoreEntry(entry, words), index }))
		.filter((result) => result.score > 0)
		.sort((a, b) => b.score - a.score || a.index - b.index)
		.slice(0, MAX_RESULTS)
		.map((result) => result.entry);
}

function Kbd({ children }: { children: ReactNode }) {
	return (
		<kbd className="inline-flex h-5 min-w-5 items-center justify-center rounded border border-sc-border bg-sc-foreground/[0.04] px-1 font-sans text-[11px] leading-none text-sc-muted-foreground">
			{children}
		</kbd>
	);
}

/** The sidebar's way into search: a row that looks like a field. */
export function SearchButton({ onOpen }: { onOpen: () => void }) {
	const isApple = isApplePlatform();

	return (
		<button
			type="button"
			onClick={onOpen}
			aria-keyshortcuts={isApple ? "Meta+K" : "Control+K"}
			className="flex h-8 w-full items-center gap-2 rounded-lg border border-sc-border bg-sc-background pr-1.5 pl-2.5 text-left text-[13px] text-sc-muted-foreground outline-none transition-colors hover:border-sc-foreground/25 focus-visible:ring-2 focus-visible:ring-sc-ring dark:bg-sc-card"
		>
			<SearchIcon className="size-4 shrink-0 stroke-[1.5]" />
			<span className="flex-1">Search</span>
			<Kbd>{isApple ? "⌘K" : "Ctrl K"}</Kbd>
		</button>
	);
}

/** The narrow screens' way into search: an icon in the top bar. */
export function SearchIconButton({ onOpen }: { onOpen: () => void }) {
	return (
		<button
			type="button"
			aria-label="Search"
			onClick={onOpen}
			className="grid size-8 place-items-center rounded-lg text-sc-muted-foreground hover:bg-sc-foreground/5 hover:text-sc-foreground"
		>
			<SearchIcon className="size-4" />
		</button>
	);
}

/** The index is built once: the pages don't change while the showcase is open. */
let searchEntries: SearchEntry[] | undefined;

function SearchPanel({ onNavigate }: { onNavigate: () => void }) {
	const navigate = useNavigate();
	const [query, setQuery] = useState("");
	const [activeIndex, setActiveIndex] = useState(0);
	const inputRef = useRef<HTMLInputElement>(null);
	const listRef = useRef<HTMLUListElement>(null);
	const listId = useId();
	searchEntries ??= listSearchEntries();
	const results = listResults(searchEntries, query);
	const hasQuery = query.trim().length > 0;

	useEffect(() => {
		inputRef.current?.focus();
	}, []);

	useEffect(() => {
		listRef.current?.querySelector(`[data-index="${activeIndex}"]`)?.scrollIntoView({ block: "nearest" });
	}, [activeIndex]);

	const open = (entry: SearchEntry | undefined) => {
		if (!entry) {
			return;
		}

		onNavigate();
		void navigate({ to: "/$", params: { _splat: entry.page } });
	};

	const onQueryChange = (event: ChangeEvent<HTMLInputElement>) => {
		setQuery(event.target.value);
		setActiveIndex(0);
	};

	const onQueryKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
		if (event.key === "ArrowDown") {
			event.preventDefault();
			setActiveIndex((index) => Math.min(results.length - 1, index + 1));
		} else if (event.key === "ArrowUp") {
			event.preventDefault();
			setActiveIndex((index) => Math.max(0, index - 1));
		} else if (event.key === "Enter") {
			event.preventDefault();
			open(results[activeIndex]);
		}
	};

	return (
		<>
			<div className="flex h-12 shrink-0 items-center gap-2.5 border-b border-sc-border px-4 text-sc-muted-foreground">
				<SearchIcon className="size-4 shrink-0 stroke-[1.5]" />
				<input
					ref={inputRef}
					value={query}
					onChange={onQueryChange}
					onKeyDown={onQueryKeyDown}
					placeholder="Search components, foundations, guidelines…"
					aria-label="Search the design system"
					role="combobox"
					aria-expanded
					aria-controls={listId}
					aria-activedescendant={results[activeIndex] ? `${listId}-${activeIndex}` : undefined}
					className="h-full min-w-0 flex-1 bg-transparent text-sm text-sc-foreground outline-none placeholder:text-sc-muted-foreground"
				/>
				<Kbd>Esc</Kbd>
			</div>

			<div className="max-h-[min(420px,60dvh)] overflow-y-auto p-1.5">
				{results.length > 0 ? (
					<>
						{!hasQuery && <div className="px-2.5 pt-1.5 pb-1 text-[11px] font-medium tracking-wide text-sc-muted-foreground uppercase">Pages</div>}
						<ul ref={listRef} id={listId} role="listbox" aria-label="Results" className="flex flex-col gap-px">
							{results.map((entry, index) => {
								const Icon = entry.icon;
								const isActive = index === activeIndex;

								return (
									<li
										key={entry.page}
										id={`${listId}-${index}`}
										data-index={index}
										role="option"
										aria-selected={isActive}
										onMouseMove={() => setActiveIndex(index)}
										onClick={() => open(entry)}
										className={cx("flex cursor-pointer items-center gap-2.5 rounded-lg px-2.5 py-2 text-[13.5px]", isActive && "bg-sc-foreground/5")}
									>
										<Icon className="size-4 shrink-0 stroke-[1.5] text-sc-muted-foreground" />
										<div className="flex min-w-0 flex-1 flex-col">
											<span className="truncate">{entry.title}</span>
											{entry.summary && <span className="truncate text-xs leading-4 text-sc-muted-foreground">{entry.summary}</span>}
										</div>
										<span className="shrink-0 text-xs text-sc-muted-foreground max-sm:hidden">{entry.section}</span>
										{isActive && <CornerDownLeft className="size-3.5 shrink-0 stroke-[1.5] text-sc-muted-foreground" />}
									</li>
								);
							})}
						</ul>
					</>
				) : (
					<p className="px-3 py-8 text-center text-sm text-sc-muted-foreground">No results for “{query.trim()}”.</p>
				)}
			</div>

			<div className="flex h-9 shrink-0 items-center gap-4 border-t border-sc-border px-4 text-xs text-sc-muted-foreground">
				<span className="inline-flex items-center gap-1.5">
					<Kbd>↑</Kbd>
					<Kbd>↓</Kbd> to move
				</span>
				<span className="inline-flex items-center gap-1.5">
					<Kbd>↵</Kbd> to open
				</span>
			</div>
		</>
	);
}

/** The search window. Its panel mounts only while it's open, so every opening starts with an empty query. */
export function SearchDialog({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
	const dialogRef = useRef<HTMLDialogElement>(null);

	useEffect(() => {
		const dialog = dialogRef.current;

		if (isOpen && !dialog?.open) {
			dialog?.showModal();
		} else if (!isOpen && dialog?.open) {
			dialog.close();
		}
	}, [isOpen]);

	return (
		<dialog
			ref={dialogRef}
			aria-label="Search the design system"
			onClose={onClose}
			onClick={(event) => {
				// A click outside the panel lands on the dialog itself: the backdrop.
				if (event.target === event.currentTarget) {
					onClose();
				}
			}}
			className="mx-auto mt-[12vh] w-[min(640px,calc(100vw-2rem))] overflow-hidden rounded-xl border border-sc-border bg-sc-background p-0 font-sans text-sc-foreground shadow-2xl backdrop:bg-black/40 dark:bg-sc-card"
		>
			{isOpen && (
				<div className="flex flex-col">
					<SearchPanel onNavigate={onClose} />
				</div>
			)}
		</dialog>
	);
}
