import { Plus } from "lucide-react";
import { Button } from "../button";

export default function ButtonSizes() {
	return (
		<>
			<Button size="sm">
				<Plus />
				New ticket
			</Button>
			<Button>
				<Plus />
				New ticket
			</Button>
			<Button size="lg">
				<Plus />
				New ticket
			</Button>
		</>
	);
}
