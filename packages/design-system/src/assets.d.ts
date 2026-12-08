/**
 * @fileoverview Brand files import as their URLs, as Vite (which builds both the apps and the showcase) serves them.
 */
declare module "*.svg" {
	const url: string;
	export default url;
}

declare module "*.png" {
	const url: string;
	export default url;
}

declare module "*.webp" {
	const url: string;
	export default url;
}
