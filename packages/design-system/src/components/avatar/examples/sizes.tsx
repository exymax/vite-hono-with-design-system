import { Avatar, AvatarFallback } from "../avatar";

export default function AvatarSizes() {
	return (
		<>
			<Avatar size="sm">
				<AvatarFallback>MR</AvatarFallback>
			</Avatar>
			<Avatar>
				<AvatarFallback>MR</AvatarFallback>
			</Avatar>
			<Avatar size="lg">
				<AvatarFallback>MR</AvatarFallback>
			</Avatar>
		</>
	);
}
