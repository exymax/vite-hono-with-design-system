/**
 * @fileoverview The token pages, one per group in design-system.json, each opened by its file in docs/foundations/.
 */
import { useState, type ReactNode } from "react";
import { Moon, Play, Sun } from "lucide-react";
import { icons, toIconProps } from "virtual:design-system-icons";
import { withoutTitle } from "../../lib/readme";
import { designSystem, foundationsByGroup, type TokenGroup } from "../data";
import { Code, Markdown, Page, Panel, SourcePath, Subsection, cx } from "../ui";

// A library that owns the look brings its own utilities, so its system's pages describe values instead of naming ours.
const isLibraryTheming = designSystem.external?.theming === "library";

const SECTION_DESCRIPTIONS: Record<TokenGroup, string> = {
	typography: isLibraryTheming
		? "The fonts, the size scale and the named text styles."
		: "The fonts, the size scale and the named text styles. Each style is a utility: text-<name>.",
	color: isLibraryTheming
		? "Semantic colors are what components and apps use, each one of the library's variables."
		: "Primitives are the raw scales; semantic colors name a primitive per theme and are what components and apps use.",
	spacing: isLibraryTheming ? "The spacing steps." : "The spacing steps behind padding, margin and gap utilities.",
	radius: isLibraryTheming ? "Corner radii." : "Corner radii, used as rounded-<name>.",
	border: "Border widths.",
	elevation: isLibraryTheming ? "Shadows." : "Shadows, used as shadow-<name>.",
	layout: "Breakpoints, the page container and the grid.",
	motion: "Durations and easing curves for transitions.",
	iconography: "The icon library and the sizes icons come in.",
};

export const TOKEN_SECTION_TITLES: Record<TokenGroup, string> = {
	typography: "Typography",
	color: "Color",
	spacing: "Spacing",
	radius: "Radius",
	border: "Border",
	elevation: "Elevation",
	layout: "Layout",
	motion: "Motion",
	iconography: "Iconography",
};

/** The token groups the system has, in navigation order. */
export function listTokenGroups(): TokenGroup[] {
	const has: Record<TokenGroup, boolean> = {
		typography: true,
		color: true,
		spacing: Object.keys(designSystem.spacing ?? {}).length > 0,
		radius: Object.keys(designSystem.radius ?? {}).length > 0,
		border: Object.keys(designSystem.border ?? {}).length > 0,
		elevation: Object.keys(designSystem.elevation ?? {}).length > 0,
		layout: Boolean(designSystem.layout),
		motion: Boolean(designSystem.motion),
		iconography: Boolean(designSystem.iconography),
	};

	return (Object.keys(has) as TokenGroup[]).filter((group) => has[group]);
}

function TokenSection({ group, children }: { group: TokenGroup; children: ReactNode }) {
	const doc = foundationsByGroup.get(group);

	return (
		<Page eyebrow="Foundations" title={TOKEN_SECTION_TITLES[group]} description={SECTION_DESCRIPTIONS[group]}>
			{doc && (
				<div className="flex flex-col gap-3">
					<Markdown source={withoutTitle(doc.source)} />
					<SourcePath path={doc.path} />
				</div>
			)}
			{children}
		</Page>
	);
}

/** A list row: a token's name, its value and a sample. */
function TokenRow({ name, value, children }: { name: string; value: ReactNode; children?: ReactNode }) {
	return (
		<div className="grid grid-cols-[minmax(0,9rem)_minmax(0,9rem)_1fr] items-center gap-6 border-b border-sc-border px-5 py-3.5 last:border-b-0">
			<span className="truncate font-mono text-[13px] font-medium">{name}</span>
			<span className="truncate font-mono text-xs text-sc-muted-foreground">{value}</span>
			<div className="min-w-0">{children}</div>
		</div>
	);
}

// ---------- typography ----------

const SAMPLE_TEXT = "Every shipment, on time";

function TypographySection() {
	const { fonts, scale, styles = {} } = designSystem.typography;

	return (
		<TokenSection group="typography">
			<Subsection id="fonts" title="Fonts">
				<div className="grid grid-cols-1 gap-3 md:grid-cols-3">
					{Object.entries(fonts).map(([role, font]) => (
						<Panel key={role} className="flex flex-col overflow-hidden">
							<div className="flex h-32 items-end bg-sc-muted/40 px-5 pb-4">
								<span className="text-6xl leading-none" style={{ fontFamily: `var(--font-${role})` }}>
									Aa
								</span>
							</div>
							<div className="flex flex-col gap-1 border-t border-sc-border px-5 py-4">
								<div className="flex items-baseline justify-between gap-2">
									<span className="truncate text-sm font-medium">{font.family.replace(/ Variable$/, "")}</span>
									<span className="font-mono text-xs text-sc-muted-foreground">font-{role}</span>
								</div>
								<span className="text-xs text-sc-muted-foreground">
									{font.source === "npm" ? font.package : font.source === "google" ? "Google Fonts" : "fonts/"}
								</span>
							</div>
						</Panel>
					))}
				</div>
			</Subsection>

			<Subsection id="scale" title="Size scale">
				<Panel>
					{Object.entries(scale).map(([key, step]) => (
						<TokenRow key={key} name={`text-${key}`} value={`${step.size} / ${step.lineHeight}`}>
							<span className="block truncate" style={{ fontSize: step.size, lineHeight: step.lineHeight }}>
								{SAMPLE_TEXT}
							</span>
						</TokenRow>
					))}
				</Panel>
			</Subsection>

			{Object.keys(styles).length > 0 && (
				<Subsection id="styles" title="Text styles" description="Use these for text with a role; they set the font, size and weight together.">
					<Panel>
						{Object.entries(styles).map(([name, style]) => (
							<div key={name} className="flex flex-col gap-2 border-b border-sc-border px-5 py-4 last:border-b-0">
								<span
									className="block truncate"
									style={{
										fontFamily: `var(--font-${style.font})`,
										fontSize: scale[style.size]?.size,
										lineHeight: scale[style.size]?.lineHeight,
										fontWeight: style.weight,
										letterSpacing: style.tracking,
									}}
								>
									{SAMPLE_TEXT}
								</span>
								<span className="flex flex-wrap gap-x-3 font-mono text-xs text-sc-muted-foreground">
									<span className="font-medium text-sc-foreground">text-{name}</span>
									<span>{style.font}</span>
									<span>{scale[style.size] ? `${scale[style.size].size} / ${scale[style.size].lineHeight}` : style.size}</span>
									<span>{style.weight}</span>
									{style.tracking && <span>{style.tracking}</span>}
								</span>
							</div>
						))}
					</Panel>
				</Subsection>
			)}
		</TokenSection>
	);
}

// ---------- color ----------

const PRIMITIVE_REF = /^([a-z][\w-]*)\.([\w-]+)$/;

function resolveColor(value: string): { ref?: string; css: string } {
	const ref = PRIMITIVE_REF.exec(value);

	if (!ref) {
		return { css: value };
	}

	return { ref: value, css: designSystem.color.primitives?.[ref[1]]?.[ref[2]] ?? "transparent" };
}

const themesOf = (value: string | { light: string; dark: string }) => (typeof value === "string" ? { light: value, dark: value } : value);

/**
 * One theme's half of a swatch: the color over that theme's background, so a translucent color reads right.
 * The theme's class lets a value that is a library's variable resolve in that theme.
 */
function SwatchHalf({ css, background, label }: { css: string; background: string; label: "light" | "dark" }) {
	return (
		<div className={cx("relative", label)} style={{ background }}>
			<div className="absolute inset-0" style={{ background: css }} />
			<span
				className={cx(
					"absolute bottom-1.5 left-1.5 rounded px-1 font-mono text-[10px]",
					label === "light" ? "bg-white/85 text-black/70" : "bg-black/60 text-white/80",
				)}
			>
				{label}
			</span>
		</div>
	);
}

function ColorSection() {
	const { primitives = {}, semantic } = designSystem.color;
	const background = themesOf(semantic.background);
	const lightBackground = resolveColor(background.light).css;
	const darkBackground = resolveColor(background.dark).css;

	return (
		<TokenSection group="color">
			<Subsection
				id="semantic"
				title="Semantic"
				description={
					isLibraryTheming
						? "What components and apps use, each per theme."
						: "What components and apps use. Each is a utility for backgrounds, text and borders: bg-primary, text-muted-foreground, border-border."
				}
			>
				<div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
					{Object.entries(semantic).map(([name, value]) => {
						const themes = themesOf(value);
						const light = resolveColor(themes.light);
						const dark = resolveColor(themes.dark);

						return (
							<Panel key={name} className="flex flex-col overflow-hidden">
								<div className="grid h-16 grid-cols-2 border-b border-sc-border">
									<SwatchHalf css={light.css} background={lightBackground} label="light" />
									<SwatchHalf css={dark.css} background={darkBackground} label="dark" />
								</div>
								<div className="flex flex-col gap-1 px-3.5 py-3">
									<span className="truncate font-mono text-[13px] font-medium">{name}</span>
									<span className="flex min-w-0 items-center gap-3 font-mono text-[11px] text-sc-muted-foreground">
										<span className="flex min-w-0 items-center gap-1" title={light.css}>
											<Sun className="size-3 shrink-0" />
											<span className="truncate">{light.ref ?? light.css}</span>
										</span>
										<span className="flex min-w-0 items-center gap-1" title={dark.css}>
											<Moon className="size-3 shrink-0" />
											<span className="truncate">{dark.ref ?? dark.css}</span>
										</span>
									</span>
								</div>
							</Panel>
						);
					})}
				</div>
			</Subsection>

			{Object.keys(primitives).length > 0 && (
				<Subsection id="primitives" title="Primitives" description="The raw scales semantic colors point to. Apps don't use them directly.">
					<div className="flex flex-col gap-6">
						{Object.entries(primitives).map(([group, shades]) => (
							<div key={group} className="flex flex-col gap-2.5">
								<span className="text-sm font-medium capitalize">{group}</span>
								<div className="flex overflow-hidden rounded-xl border border-sc-border">
									{Object.entries(shades).map(([shade, value]) => (
										<span key={shade} className="h-14 min-w-0 flex-1" style={{ background: value }} title={`${group}.${shade} ${value}`} />
									))}
								</div>
								<div className="flex">
									{Object.entries(shades).map(([shade, value]) => (
										<div key={shade} className="flex min-w-0 flex-1 flex-col gap-0.5 pr-1">
											<span className="text-xs font-medium">{shade}</span>
											<span className="truncate font-mono text-[10px] text-sc-muted-foreground">{value}</span>
										</div>
									))}
								</div>
							</div>
						))}
					</div>
				</Subsection>
			)}
		</TokenSection>
	);
}

// ---------- the rest ----------

function SpacingSection() {
	return (
		<TokenSection group="spacing">
			<Panel>
				{Object.entries(designSystem.spacing ?? {}).map(([key, value]) => (
					<TokenRow key={key} name={`spacing-${key}`} value={value}>
						<span className="block h-4 rounded-sm bg-sc-primary/80" style={{ width: value }} />
					</TokenRow>
				))}
			</Panel>
		</TokenSection>
	);
}

function RadiusSection() {
	return (
		<TokenSection group="radius">
			<div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
				{Object.entries(designSystem.radius ?? {}).map(([key, value]) => (
					<Panel key={key} className="flex flex-col gap-3 p-4">
						<span className="h-20 border-2 border-sc-primary/40 bg-sc-primary/10" style={{ borderRadius: value }} />
						<div className="flex items-baseline justify-between gap-2">
							<span className="font-mono text-[13px] font-medium">rounded-{key}</span>
							<span className="font-mono text-[11px] text-sc-muted-foreground">{value}</span>
						</div>
					</Panel>
				))}
			</div>
		</TokenSection>
	);
}

function BorderSection() {
	return (
		<TokenSection group="border">
			<div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
				{Object.entries(designSystem.border ?? {}).map(([key, value]) => (
					<Panel key={key} className="flex flex-col gap-3 p-4">
						<span className="h-16 rounded-lg border-sc-foreground/70 bg-sc-muted/40" style={{ borderWidth: value, borderStyle: "solid" }} />
						<div className="flex items-baseline justify-between gap-2">
							<span className="font-mono text-[13px] font-medium">{key}</span>
							<span className="font-mono text-[11px] text-sc-muted-foreground">{value}</span>
						</div>
					</Panel>
				))}
			</div>
		</TokenSection>
	);
}

function ElevationSection() {
	return (
		<TokenSection group="elevation">
			<div className="grid grid-cols-2 gap-8 rounded-xl border border-sc-border bg-sc-muted/50 p-8 sm:grid-cols-4">
				{Object.entries(designSystem.elevation ?? {}).map(([key, value]) => (
					<div key={key} className="flex flex-col gap-3">
						<span className="h-24 rounded-xl bg-sc-background" style={{ boxShadow: value }} />
						<span className="font-mono text-[13px] font-medium">shadow-{key}</span>
					</div>
				))}
			</div>
		</TokenSection>
	);
}

function LayoutSection() {
	const layout = designSystem.layout ?? {};
	const columns = Number(layout.grid?.columns ?? 12);

	return (
		<TokenSection group="layout">
			{layout.breakpoints && (
				<Subsection id="breakpoints" title="Breakpoints" description={isLibraryTheming ? "The widths the layout changes at." : "Each is a variant that applies at that width and wider: md:grid-cols-2."}>
					<Panel>
						{Object.entries(layout.breakpoints).map(([key, value]) => (
							<TokenRow key={key} name={`${key}:`} value={`≥ ${value}`} />
						))}
					</Panel>
				</Subsection>
			)}
			{layout.container && (
				<Subsection id="container" title="Container">
					<Panel>
						{Object.entries(layout.container).map(([key, value]) => (
							<TokenRow key={key} name={key} value={value} />
						))}
					</Panel>
				</Subsection>
			)}
			{layout.grid && (
				<Subsection id="grid" title="Grid" description={`${columns} columns, ${layout.grid.gutter ?? "no"} gutter.`}>
					<div
						className="grid rounded-xl border border-sc-border bg-sc-background p-4"
						style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`, gap: layout.grid.gutter }}
					>
						{Array.from({ length: columns }, (_, index) => (
							<span key={index} className="h-20 rounded-md bg-sc-primary/15" />
						))}
					</div>
				</Subsection>
			)}
		</TokenSection>
	);
}

interface Transition {
	transitionDuration: string;
	transitionTimingFunction: string;
}

/** Plays a transition forward, and from its end back again. */
function usePlay() {
	const [isPlayed, setIsPlayed] = useState(false);

	return { isPlayed, play: () => setIsPlayed((value) => !value) };
}

function PlayButton({ label, onPlay }: { label: string; onPlay: () => void }) {
	return (
		<button
			type="button"
			aria-label={`Play ${label}`}
			title={`Play ${label}`}
			onClick={onPlay}
			className="grid size-7 shrink-0 place-items-center rounded-md border border-sc-border bg-sc-background text-sc-foreground hover:bg-sc-foreground/[0.05]"
		>
			<Play className="size-3.5 fill-current" />
		</button>
	);
}

/** A dot crossing a track: the curve's progress over time. */
function MotionTrack({ transition, isPlayed }: { transition: Transition; isPlayed: boolean }) {
	return (
		<span className="relative block h-2 w-full rounded-full bg-sc-foreground/10">
			<span
				className="absolute top-1/2 size-4 -translate-y-1/2 rounded-full bg-sc-primary transition-[left]"
				style={{ ...transition, left: isPlayed ? "calc(100% - 1rem)" : "0%" }}
			/>
		</span>
	);
}

function DurationRow({ name, value, easing }: { name: string; value: string; easing: string }) {
	const { isPlayed, play } = usePlay();
	const transition = { transitionDuration: value, transitionTimingFunction: easing };

	return (
		<TokenRow name={name} value={value}>
			<div className="flex items-center gap-3">
				<PlayButton label={name} onPlay={play} />
				<div className="min-w-0 flex-1">
					<MotionTrack transition={transition} isPlayed={isPlayed} />
				</div>
			</div>
		</TokenRow>
	);
}

/**
 * An easing at work on basic shapes: a block rises into its place (the dashed outline) as it grows and comes into
 * view, the way things arrive on screen, with the curve's track under it.
 */
function EasingCard({ name, value, duration }: { name: string; value: string; duration: string }) {
	const { isPlayed, play } = usePlay();
	const transition = { transitionDuration: duration, transitionTimingFunction: value };

	return (
		<Panel className="flex flex-col overflow-hidden">
			<div className="relative aspect-square overflow-hidden border-b border-sc-border bg-sc-foreground/[0.03]">
				<span className="absolute inset-x-[22%] top-[22%] h-[34%] rounded-xl border border-dashed border-sc-foreground/20" />
				<div
					className="absolute inset-x-[22%] top-[22%] flex h-[34%] flex-col justify-center gap-2.5 rounded-xl border border-sc-border bg-sc-background px-[8%] shadow-md transition-[opacity,transform]"
					style={{
						...transition,
						opacity: isPlayed ? 1 : 0.35,
						transform: isPlayed ? "none" : "translateY(85%) scale(0.8)",
					}}
				>
					<span className="size-6 shrink-0 rounded-full bg-sc-primary" />
					<span className="h-1.5 w-4/5 rounded-full bg-sc-foreground/20" />
					<span className="h-1.5 w-1/2 rounded-full bg-sc-foreground/10" />
				</div>
			</div>
			<div className="flex flex-col gap-3 px-4 pt-3 pb-4">
				<div className="flex min-w-0 items-center gap-3">
					<PlayButton label={`ease-${name}`} onPlay={play} />
					<div className="flex min-w-0 flex-col">
						<span className="truncate font-mono text-[13px] font-medium">ease-{name}</span>
						<span className="truncate font-mono text-[11px] text-sc-muted-foreground" title={value}>
							{value}
						</span>
					</div>
				</div>
				<MotionTrack transition={transition} isPlayed={isPlayed} />
			</div>
		</Panel>
	);
}

function MotionSection() {
	const { duration = {}, easing = {} } = designSystem.motion ?? {};
	const baseDuration = Object.values(duration)[Math.floor(Object.keys(duration).length / 2)] ?? "200ms";
	const standardEasing = Object.values(easing)[0] ?? "ease";

	return (
		<TokenSection group="motion">
			<Subsection id="duration" title="Duration">
				<Panel>
					{Object.entries(duration).map(([key, value]) => (
						<DurationRow key={key} name={key} value={value} easing={standardEasing} />
					))}
				</Panel>
			</Subsection>
			<Subsection id="easing" title="Easing" description={`Each played over ${baseDuration} × 3, so the curve shows.`}>
				<div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
					{Object.entries(easing).map(([key, value]) => (
						<EasingCard key={key} name={key} value={value} duration={`calc(${baseDuration} * 3)`} />
					))}
				</div>
			</Subsection>
		</TokenSection>
	);
}

function IconographySection() {
	const { library, sizes = {}, stroke } = designSystem.iconography ?? {};

	return (
		<TokenSection group="iconography">
			<p className="flex flex-wrap items-center gap-2 text-sm">
				Library <Code>{library ?? "none"}</Code>
				{stroke !== undefined && (
					<>
						stroke <Code>{stroke}</Code>
					</>
				)}
			</p>
			<Panel>
				{Object.entries(sizes).map(([key, size]) => (
					<TokenRow key={key} name={key} value={`${size}px`}>
						<span className="flex items-center gap-4 text-sc-foreground">
							{icons.length > 0 ? (
								icons.map((Icon, index) => <Icon key={index} {...toIconProps({ size, stroke })} />)
							) : (
								<span className="rounded-sm border border-dashed border-sc-muted-foreground/50" style={{ width: size, height: size }} />
							)}
						</span>
					</TokenRow>
				))}
			</Panel>
		</TokenSection>
	);
}

const TOKEN_SECTIONS: Record<TokenGroup, () => ReactNode> = {
	typography: TypographySection,
	color: ColorSection,
	spacing: SpacingSection,
	radius: RadiusSection,
	border: BorderSection,
	elevation: ElevationSection,
	layout: LayoutSection,
	motion: MotionSection,
	iconography: IconographySection,
};

export function TokenPage({ group }: { group: TokenGroup }) {
	const TokenGroupSection = TOKEN_SECTIONS[group];

	return <TokenGroupSection />;
}
