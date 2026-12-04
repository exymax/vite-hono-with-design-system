import { Avatar, AvatarBadge, AvatarFallback } from "../avatar";

export default function AvatarPresence() {
	return (
		<>
			<Avatar size="lg">
				<AvatarFallback>DO</AvatarFallback>
				<AvatarBadge />
			</Avatar>
			<div className="flex flex-col">
				<span className="text-sm font-medium">Dana Okafor</span>
				<span className="text-sm text-muted-foreground">Support lead, online</span>
			</div>
		</>
	);
}
