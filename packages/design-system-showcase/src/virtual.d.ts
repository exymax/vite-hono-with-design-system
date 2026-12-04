/**
 * @fileoverview Types of the module the showcase's Vite plugin serves.
 */
declare module "virtual:design-system-props" {
	import type { ComponentFolderProps } from "../lib/types-props";

	/** By folder in src/components: the props of the components the folder holds or stands for. */
	const props: Record<string, ComponentFolderProps>;
	export default props;
}

declare module "virtual:design-system-icons" {
	import type { ComponentType } from "react";

	/** A few icons from the system's icon library, when the showcase knows it; empty otherwise. */
	export const icons: Array<ComponentType<Record<string, unknown>>>;
	/** The library's props for a size and a stroke width. */
	export const toIconProps: (options: { size: number; stroke?: number }) => Record<string, unknown>;
}
