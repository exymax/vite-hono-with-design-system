"use client";

/**
 * Wraps an app in what the design system's components need: the tooltip provider, and the toaster that
 * toast() from the package shows its messages in.
 */
import type { ReactNode } from "react";
import { Toaster } from "./components/sonner/sonner";
import { TooltipProvider } from "./components/tooltip/tooltip";

export function DesignSystemProvider({ children }: { children: ReactNode }) {
	return (
		<TooltipProvider>
			{children}
			<Toaster />
		</TooltipProvider>
	);
}
