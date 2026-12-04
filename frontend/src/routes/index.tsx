/**
 * The design system's showcase, at its overview ("/"). An app's repo gets its home page from -app/index.tsx instead.
 */
import { createFileRoute } from "@tanstack/react-router";
import { Showcase } from "../../../packages/design-system-showcase/src";

export const Route = createFileRoute("/")({
	component: () => <Showcase page="" />,
});
