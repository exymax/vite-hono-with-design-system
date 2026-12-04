import { Label } from "../../label/label";
import { Checkbox } from "../checkbox";

export default function CheckboxOptions() {
	return (
		<>
			<div className="flex items-center gap-2">
				<Checkbox id="notify-delayed" defaultChecked />
				<Label htmlFor="notify-delayed">Notify me when a shipment is delayed</Label>
			</div>
			<div className="flex items-start gap-2">
				<Checkbox id="attach-pdf" />
				<div className="flex flex-col gap-1.5">
					<Label htmlFor="attach-pdf">Attach PDF copy</Label>
					<p className="text-sm text-muted-foreground">Customers receive the invoice as a PDF along with the payment link.</p>
				</div>
			</div>
		</>
	);
}
