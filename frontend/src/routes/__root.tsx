/**
 * Shell of a design system's repo: the showcase is the whole page, without an app's navigation.
 * An app's repo gets the shell in -app/__root.tsx instead.
 */
import { createRootRoute, Outlet } from "@tanstack/react-router";

export const Route = createRootRoute({
	component: Outlet,
	notFoundComponent: () => <p className="p-8 text-muted-foreground">Page not found.</p>,
});
