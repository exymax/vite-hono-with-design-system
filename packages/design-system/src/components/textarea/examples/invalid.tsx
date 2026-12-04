import { Label } from "../../label/label";
import { Textarea } from "../textarea";

export default function TextareaInvalid() {
	return (
		<div className="flex max-w-sm flex-col gap-2">
			<Label htmlFor="refund-reason">Refund reason</Label>
			<Textarea id="refund-reason" aria-invalid aria-describedby="refund-reason-error" />
			<p id="refund-reason-error" className="text-sm text-destructive">
				Add a reason before issuing the refund.
			</p>
		</div>
	);
}
