/**
 * @fileoverview The showcase: the open page on a panel, the sidebar on the window background, search, and the light
 * and dark switch, in the system's own tokens and fonts.
 */
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import "./showcase.css";
import { designSystem } from "./data";
import { Sidebar, ThemeToggle } from "./navigation";
import { findPage } from "./pages";
import { SearchButton, SearchDialog, SearchIconButton, isSearchShortcut } from "./search";
import { HEADING_STYLE, Page, PageLink, cx } from "./ui";

const THEME_KEY = "design-system-showcase:theme";

function readStoredTheme(): "light" | "dark" | undefined {
	try {
		const stored = localStorage.getItem(THEME_KEY);

		return stored === "light" || stored === "dark" ? stored : undefined;
	} catch {
		return undefined;
	}
}

function useTheme() {
	const [theme, setTheme] = useState<"light" | "dark">(
		() => readStoredTheme() ?? (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"),
	);

	useEffect(() => {
		document.documentElement.classList.toggle("dark", theme === "dark");

		try {
			localStorage.setItem(THEME_KEY, theme);
		} catch {
			// Storage can be off (private windows, sandboxed iframes); the theme then lasts for the visit.
		}
	}, [theme]);

	return [theme, setTheme] as const;
}

/**
 * The showcase, open at `page`: "" for the overview, "foundations/color", "components/button". The routes in the
 * frontend pass it the path.
 */
export function Showcase({ page }: { page: string }) {
	const [theme, setTheme] = useTheme();
	// The menu (on narrow screens) is open on the page it was opened on, so going to another page closes it.
	const [menuOpenOn, setMenuOpenOn] = useState<string>();
	const panelRef = useRef<HTMLElement>(null);
	const current = page.replace(/\/+$/, "");
	const found = findPage(current);
	const isMenuOpen = menuOpenOn === current;
	const [isSearchOpen, setIsSearchOpen] = useState(false);

	useEffect(() => {
		const onKeyDown = (event: KeyboardEvent) => {
			if (isSearchShortcut(event)) {
				event.preventDefault();
				setIsSearchOpen((isOpen) => !isOpen);
			}
		};

		document.addEventListener("keydown", onKeyDown);

		return () => document.removeEventListener("keydown", onKeyDown);
	}, []);

	// A page opens at its top, or at the part its address names.
	useLayoutEffect(() => {
		const anchor = decodeURIComponent(window.location.hash.slice(1));
		const target = anchor ? document.getElementById(anchor) : null;

		if (target) {
			target.scrollIntoView({ behavior: "instant", block: "start" });
		} else {
			panelRef.current?.scrollTo({ top: 0, behavior: "instant" });
		}
	}, [current]);

	useEffect(() => {
		document.title = current === "" ? designSystem.name : `${found?.title ?? "Page not found"} · ${designSystem.name}`;
	}, [current, found?.title]);

	return (
		<div className="flex h-dvh flex-col gap-1 bg-sc-muted p-1 font-sans text-sc-foreground md:flex-row dark:bg-sc-background">
			<header className="flex h-12 shrink-0 items-center gap-1 px-2 md:hidden">
				<span className="mr-auto truncate text-sm font-semibold" style={HEADING_STYLE}>
					{designSystem.name}
				</span>
				<SearchIconButton onOpen={() => setIsSearchOpen(true)} />
				<ThemeToggle theme={theme} onChange={setTheme} />
				<button
					type="button"
					aria-label={isMenuOpen ? "Close menu" : "Open menu"}
					aria-expanded={isMenuOpen}
					onClick={() => setMenuOpenOn(isMenuOpen ? undefined : current)}
					className="grid size-8 place-items-center rounded-lg text-sc-muted-foreground hover:bg-sc-foreground/5 hover:text-sc-foreground"
				>
					{isMenuOpen ? <X className="size-4" /> : <Menu className="size-4" />}
				</button>
			</header>

			<aside className={cx("w-[248px] shrink-0 flex-col md:flex", isMenuOpen ? "flex min-h-0 flex-1 max-md:w-auto" : "hidden")}>
				<Sidebar current={current} theme={theme} onThemeChange={setTheme} search={<SearchButton onOpen={() => setIsSearchOpen(true)} />} />
			</aside>

			<main
				ref={panelRef}
				className={cx(
					"min-h-0 min-w-0 flex-1 scroll-smooth overflow-y-auto rounded-xl border border-sc-border bg-sc-background shadow-sm dark:bg-sc-card",
					isMenuOpen && "max-md:hidden",
				)}
			>
				<div key={current} className="mx-auto max-w-[916px] px-5 pt-14 pb-32 md:px-7">
					{found ? (
						found.content
					) : (
						<Page eyebrow="Not found" title="Page not found">
							<p className="text-[15px] leading-7 text-sc-muted-foreground">
								Nothing in this design system lives at this address.{" "}
								<PageLink page="" className="font-medium text-sc-foreground underline underline-offset-4">
									Go to the overview
								</PageLink>
								.
							</p>
						</Page>
					)}
				</div>
			</main>

			<SearchDialog isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
		</div>
	);
}
