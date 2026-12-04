import { Input } from "../../input/input";
import { Label } from "../label";

export default function LabelTextField() {
	return (
		<div className="flex max-w-sm flex-col gap-2">
			<Label htmlFor="po-number">Purchase order number</Label>
			<Input id="po-number" placeholder="PO-55120" />
		</div>
	);
}
