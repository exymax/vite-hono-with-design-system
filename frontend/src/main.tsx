/**
 * Mounts the React app into #root with the router built from the file routes in src/routes/, inside the design system's provider.
 */
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { createRouter, RouterProvider } from "@tanstack/react-router";
import { DesignSystemProvider } from "@major/design-system";
import { routeTree } from "./routeTree.gen";
import "./styles.css";

const router = createRouter({ routeTree });

// Types every Link, navigate() and route param against the real routes.
declare module "@tanstack/react-router" {
	interface Register {
		router: typeof router;
	}
}

createRoot(document.getElementById("root")!).render(
	<StrictMode>
		<DesignSystemProvider>
			<RouterProvider router={router} />
		</DesignSystemProvider>
	</StrictMode>,
);
