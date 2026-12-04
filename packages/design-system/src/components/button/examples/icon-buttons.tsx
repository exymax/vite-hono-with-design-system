import { Download, Ellipsis, Trash2 } from "lucide-react";
import { Button } from "../button";

export default function ButtonIconButtons() {
	return (
		<>
			<Button variant="outline" size="icon" aria-label="Download invoice">
				<Download />
			</Button>
			<Button variant="ghost" size="icon-sm" aria-label="More actions">
				<Ellipsis />
			</Button>
			<Button variant="destructive" size="icon-sm" aria-label="Delete shipment">
				<Trash2 />
			</Button>
		</>
	);
}
