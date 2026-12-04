import { Avatar, AvatarFallback, AvatarGroup, AvatarGroupCount } from "../avatar";

const watchers = ["JL", "PS", "AK"];

export default function AvatarGroupExample() {
	return (
		<AvatarGroup>
			{watchers.map((initials) => (
				<Avatar key={initials} size="lg">
					<AvatarFallback>{initials}</AvatarFallback>
				</Avatar>
			))}
			<AvatarGroupCount>+4</AvatarGroupCount>
		</AvatarGroup>
	);
}
