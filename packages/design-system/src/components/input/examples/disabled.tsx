import { Label } from "../../label/label";
import { Input } from "../input";

export default function InputDisabled() {
	return (
		<div className="flex max-w-sm flex-col gap-2">
			<Label htmlFor="invoice-number">Invoice number</Label>
			<Input id="invoice-number" defaultValue="INV-2024-0187" disabled />
			<p className="text-sm text-muted-foreground">Assigned when the invoice is created.</p>
		</div>
	);
}
