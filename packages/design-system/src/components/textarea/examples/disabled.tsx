import { Label } from "../../label/label";
import { Textarea } from "../textarea";

export default function TextareaDisabled() {
	return (
		<div className="flex max-w-sm flex-col gap-2">
			<Label htmlFor="delivery-notes">Delivery notes</Label>
			<Textarea id="delivery-notes" defaultValue="Leave at loading dock B. Call the site manager on arrival." disabled />
		</div>
	);
}
