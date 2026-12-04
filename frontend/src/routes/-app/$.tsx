/**
 * Any address no other page matches: the root's "Page not found".
 */
import { createFileRoute, notFound } from "@tanstack/react-router";

export const Route = createFileRoute("/$")({
	loader: () => {
		throw notFound();
	},
});
