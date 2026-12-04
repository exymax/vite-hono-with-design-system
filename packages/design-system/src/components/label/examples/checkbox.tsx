import { Checkbox } from "../../checkbox/checkbox";
import { Label } from "../label";

export default function LabelCheckbox() {
	return (
		<>
			<div className="flex items-center gap-2">
				<Checkbox id="email-receipt" defaultChecked />
				<Label htmlFor="email-receipt">Email a receipt to the customer</Label>
			</div>
			<div className="flex items-center gap-2">
				<Checkbox id="auto-close" disabled />
				<Label htmlFor="auto-close">Close the ticket when the customer replies</Label>
			</div>
		</>
	);
}
