import { Label } from "../../label/label";
import { Input } from "../input";

export default function InputBasic() {
	return (
		<div className="flex max-w-sm flex-col gap-2">
			<Label htmlFor="customer-name">Customer name</Label>
			<Input id="customer-name" placeholder="Acme Logistics" />
		</div>
	);
}
