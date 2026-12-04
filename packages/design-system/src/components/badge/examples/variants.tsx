import { Badge } from "../badge";

export default function BadgeVariants() {
	return (
		<>
			<Badge>In transit</Badge>
			<Badge variant="secondary">Paid</Badge>
			<Badge variant="destructive">Overdue</Badge>
			<Badge variant="outline">Draft</Badge>
			<Badge variant="ghost">Archived</Badge>
			<Badge variant="link" asChild>
				<a href="#component-badge">TCK-8812</a>
			</Badge>
		</>
	);
}
