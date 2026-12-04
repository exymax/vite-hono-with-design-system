import { Label } from "../../label/label";
import { Input } from "../input";

export default function InputInvalid() {
	return (
		<div className="flex max-w-sm flex-col gap-2">
			<Label htmlFor="billing-email">Billing email</Label>
			<Input id="billing-email" type="email" defaultValue="billing@acme" aria-invalid aria-describedby="billing-email-error" />
			<p id="billing-email-error" className="text-sm text-destructive">
				Enter a full email address, like billing@acme.com.
			</p>
		</div>
	);
}
