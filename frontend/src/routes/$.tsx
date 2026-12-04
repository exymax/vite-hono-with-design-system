/**
 * The showcase's other pages: "/foundations/color", "/components/button". An app's repo gets -app/$.tsx instead.
 */
import { createFileRoute } from "@tanstack/react-router";
import { Showcase } from "../../../packages/design-system-showcase/src";

export const Route = createFileRoute("/$")({
	component: ShowcasePage,
});

function ShowcasePage() {
	const { _splat } = Route.useParams();

	return <Showcase page={_splat ?? ""} />;
}
