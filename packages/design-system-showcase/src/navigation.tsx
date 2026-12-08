/**
 * @fileoverview The sidebar: the system's brand, the way into search, a tree of the showcase's pages that marks the
 * open one, and the light and dark switch.
 */
import { useEffect, useState, type MouseEvent, type ReactNode } from "react";
import {
	BookOpen,
	Boxes,
	ChevronDown,
	ChevronRight,
	Compass,
	FileText,
	Gem,
	House,
	Layers,
	LayoutGrid,
	Megaphone,
	Moon,
	MousePointerClick,
	Palette,
	Shapes,
	Sun,
	Table2,
	TextCursorInput,
	type LucideIcon,
} from "lucide-react";
import { brandFiles, componentGroups, designSystem, docSections, otherFoundations, tokenPage } from "./data";
import { TOKEN_SECTION_TITLES, listTokenGroups } from "./sections/tokens";
import { HEADING_STYLE, PageLink, cx } from "./ui";

interface NavLeaf {
	page: string;
	label: string;
	icon?: LucideIcon;
}

interface NavParent {
	label: string;
	icon: LucideIcon;
	children: NavLeaf[];
}

type NavEntry = NavLeaf | NavParent;

interface NavSection {
	title?: string;
	entries: NavEntry[];
}

const GROUP_ICONS: Record<string, LucideIcon> = {
	Brand: Gem,
	Actions: MousePointerClick,
	Inputs: TextCursorInput,
	"Data display": Table2,
	Feedback: Megaphone,
	Navigation: Compass,
	Overlays: Layers,
	Layout: LayoutGrid,
};

export const isParent = (entry: NavEntry): entry is NavParent => "children" in entry;

/** The showcase's pages as the sidebar lists them; search indexes the same tree. */
export function buildNav(): NavSection[] {
	const foundations: NavLeaf[] = [
		...listTokenGroups().map((group) => ({ page: tokenPage(group), label: TOKEN_SECTION_TITLES[group] })),
		...otherFoundations.map((file) => ({ page: file.page, label: file.title })),
	];

	return [
		{
			entries: [
				{ page: "", label: "Overview", icon: House },
				{ page: "assets", label: "Assets", icon: Gem },
				{ label: "Foundations", icon: Palette, children: foundations },
				...docSections.map((folder) => ({
					label: folder.title,
					icon: BookOpen,
					children: folder.files.map((file) => ({ page: file.page, label: file.title })),
				})),
			],
		},
		{
			title: "Components",
			entries: [
				{ page: "components", label: "All components", icon: Boxes },
				...componentGroups.map(({ group, components }) => ({
					label: group,
					icon: GROUP_ICONS[group] ?? Shapes,
					children: components.map((component) => ({ page: component.page, label: component.name })),
				})),
			],
		},
	];
}

const ROW = "flex h-8 w-full min-w-0 items-center gap-2.5 rounded-lg px-2 text-left text-sm outline-none transition-colors focus-visible:ring-2 focus-visible:ring-sc-ring [&>svg]:size-[18px] [&>svg]:shrink-0 [&>svg]:stroke-[1.5]";
const ROW_IDLE = "text-sc-foreground/80 hover:bg-sc-foreground/5 [&>svg]:text-sc-muted-foreground";
const ROW_SELECTED = "bg-sc-background font-medium text-sc-foreground shadow-sm ring-1 ring-sc-border ring-inset dark:bg-sc-card [&>svg]:text-sc-foreground";

function Row({ entry, isSelected }: { entry: NavLeaf; isSelected: boolean }) {
	const Icon = entry.icon ?? FileText;

	return (
		<PageLink page={entry.page} className={cx(ROW, isSelected ? ROW_SELECTED : ROW_IDLE)}>
			<Icon />
			<span className="truncate">{entry.label}</span>
		</PageLink>
	);
}

/** A child row, drawn with its branch of the tree. */
function SubRow({ entry, isSelected, isLast }: { entry: NavLeaf; isSelected: boolean; isLast: boolean }) {
	return (
		<li className="relative">
			<span aria-hidden className="pointer-events-none absolute -top-1 left-2.5 h-[calc(50%+0.25rem)] w-2.5 rounded-bl-md border-b border-l border-sc-foreground/20" />
			{!isLast && <span aria-hidden className="pointer-events-none absolute top-1/2 -bottom-0.5 left-2.5 border-l border-sc-foreground/20" />}
			<PageLink page={entry.page} className={cx(ROW, "h-7 pl-7 text-[13px]", isSelected ? ROW_SELECTED : ROW_IDLE)}>
				<span className="truncate">{entry.label}</span>
			</PageLink>
		</li>
	);
}

function Group({ entry, current, isOpen, onOpenChange }: { entry: NavParent; current: string; isOpen: boolean; onOpenChange: (isOpen: boolean) => void }) {
	const Icon = entry.icon;

	// Clicking a closed group opens it and goes to its first page; clicking an open one only folds it.
	const onClick = (event: MouseEvent<HTMLAnchorElement>) => {
		if (isOpen) {
			event.preventDefault();
		}

		onOpenChange(!isOpen);
	};

	return (
		<div className={cx("flex flex-col rounded-lg transition-colors", isOpen && "bg-sc-foreground/[0.04]")}>
			<PageLink page={entry.children[0].page} aria-expanded={isOpen} onClick={onClick} className={cx(ROW, ROW_IDLE)}>
				<Icon />
				<span className="truncate">{entry.label}</span>
				{isOpen ? <ChevronDown className="ml-auto size-4! text-sc-muted-foreground" /> : <ChevronRight className="ml-auto size-4! text-sc-muted-foreground" />}
			</PageLink>
			{isOpen && (
				<ul className="flex flex-col gap-px px-1 pt-px pb-1">
					{entry.children.map((child, index) => (
						<SubRow key={child.page} entry={child} isSelected={child.page === current} isLast={index === entry.children.length - 1} />
					))}
				</ul>
			)}
		</div>
	);
}

function Brand() {
	const mark = brandFiles.find((file) => file.brand.name === "mark");
	const darkMark = brandFiles.find((file) => file.brand.name === "mark-dark");

	return (
		<div className="flex min-w-0 items-center gap-2.5 px-2">
			{mark ? (
				<>
					<img src={mark.url} alt="" className={cx("size-7 shrink-0 object-contain", darkMark && "dark:hidden")} />
					{darkMark && <img src={darkMark.url} alt="" className="hidden size-7 shrink-0 object-contain dark:block" />}
				</>
			) : (
				<span className="grid size-7 shrink-0 place-items-center rounded-lg bg-sc-primary text-sm font-semibold text-sc-primary-foreground" style={HEADING_STYLE}>
					{designSystem.name.charAt(0)}
				</span>
			)}
			<div className="flex min-w-0 flex-col leading-tight">
				<span className="truncate text-sm font-semibold" style={HEADING_STYLE}>
					{designSystem.name}
				</span>
				<span className="truncate text-xs text-sc-muted-foreground">Design system</span>
			</div>
		</div>
	);
}

export function ThemeToggle({ theme, onChange }: { theme: "light" | "dark"; onChange: (theme: "light" | "dark") => void }) {
	return (
		<button
			type="button"
			aria-label={theme === "dark" ? "Switch to light" : "Switch to dark"}
			onClick={() => onChange(theme === "dark" ? "light" : "dark")}
			className="grid size-8 place-items-center rounded-lg text-sc-muted-foreground hover:bg-sc-foreground/5 hover:text-sc-foreground"
		>
			{theme === "dark" ? <Sun className="size-4" /> : <Moon className="size-4" />}
		</button>
	);
}

/**
 * @param current the open page's path
 * @param search the way into search, under the brand
 */
export function Sidebar({
	current,
	theme,
	onThemeChange,
	search,
}: {
	current: string;
	theme: "light" | "dark";
	onThemeChange: (theme: "light" | "dark") => void;
	search: ReactNode;
}) {
	const [nav] = useState(buildNav);
	const [openGroups, setOpenGroups] = useState<ReadonlySet<string>>(() => new Set());

	// The group holding the open page opens, so the selected row is always visible.
	useEffect(() => {
		const holder = nav.flatMap((section) => section.entries).find((entry) => isParent(entry) && entry.children.some((child) => child.page === current));

		if (holder) {
			setOpenGroups((groups) => (groups.has(holder.label) ? groups : new Set(groups).add(holder.label)));
		}
	}, [current, nav]);

	const setGroupOpen = (label: string, isOpen: boolean) =>
		setOpenGroups((groups) => {
			const next = new Set(groups);

			if (isOpen) {
				next.add(label);
			} else {
				next.delete(label);
			}

			return next;
		});

	return (
		<>
			<div className="flex h-14 shrink-0 items-center">
				<Brand />
			</div>
			<div className="shrink-0 pb-3 max-md:hidden">{search}</div>
			<nav className="min-h-0 flex-1 overflow-y-auto pb-4">
				{nav.map((section, index) => (
					<div key={section.title ?? index} className="flex flex-col gap-px pb-4">
						{section.title && <span className="flex h-8 items-center px-2 text-[13px] text-sc-muted-foreground">{section.title}</span>}
						{section.entries.map((entry) =>
							isParent(entry) ? (
								<Group
									key={entry.label}
									entry={entry}
									current={current}
									isOpen={openGroups.has(entry.label)}
									onOpenChange={(isOpen) => setGroupOpen(entry.label, isOpen)}
								/>
							) : (
								<Row key={entry.page} entry={entry} isSelected={entry.page === current} />
							),
						)}
					</div>
				))}
			</nav>
			<div className="flex h-12 shrink-0 items-center justify-between border-t border-sc-border px-2">
				<span className="truncate font-mono text-xs text-sc-muted-foreground">@major/design-system</span>
				<ThemeToggle theme={theme} onChange={onThemeChange} />
			</div>
		</>
	);
}
