import { Label } from "../../label/label";
import { Checkbox } from "../checkbox";

export default function CheckboxStates() {
	return (
		<>
			<div className="flex items-center gap-2">
				<Checkbox id="confirm-refund" aria-invalid />
				<Label htmlFor="confirm-refund">I confirm the refund amount is correct</Label>
			</div>
			<div className="flex items-center gap-2">
				<Checkbox id="sync-crm" defaultChecked disabled />
				<Label htmlFor="sync-crm">Sync customer to CRM</Label>
			</div>
		</>
	);
}
