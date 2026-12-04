import { Label } from "../../label/label";
import { Textarea } from "../textarea";

export default function TextareaHint() {
	return (
		<div className="flex max-w-sm flex-col gap-2">
			<Label htmlFor="ticket-reply">Reply to customer</Label>
			<Textarea id="ticket-reply" placeholder="Describe the fix and any next steps for the customer." />
			<p className="text-sm text-muted-foreground">Sent by email and added to the ticket history.</p>
		</div>
	);
}
