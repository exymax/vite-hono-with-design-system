import { CircleCheck, Clock, TriangleAlert } from "lucide-react";
import { Badge } from "../badge";

export default function BadgeWithIcons() {
	return (
		<>
			<Badge variant="secondary">
				<CircleCheck />
				Delivered
			</Badge>
			<Badge variant="outline">
				<Clock />
				Awaiting pickup
			</Badge>
			<Badge variant="destructive">
				<TriangleAlert />
				Customs hold
			</Badge>
		</>
	);
}
