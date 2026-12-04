/**
 * @fileoverview The props the showcase's Vite plugin reads from a component's types.
 */

export interface PropDoc {
	name: string;
	type: string;
	/** The literal values of a union, such as a variant's names. */
	values?: string[];
	required: boolean;
	defaultValue?: string;
	description: string;
}

export interface ComponentProps {
	name: string;
	description: string;
	props: PropDoc[];
}

/** What the plugin serves for a folder in src/components. */
export interface ComponentFolderProps {
	/** True when the folder has no source: the component is the external library's, re-exported by the package. */
	fromLibrary: boolean;
	/** The components the folder's source defines, or the library component and its parts. */
	parts: ComponentProps[];
	/** A library component's props that every component of the library takes, counted rather than listed. */
	sharedProps: number;
}
