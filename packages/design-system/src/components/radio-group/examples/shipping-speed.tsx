import { Label } from "../../label/label";
import { RadioGroup, RadioGroupItem } from "../radio-group";

export default function RadioGroupShippingSpeed() {
	return (
		<div className="flex max-w-sm flex-col gap-3">
			<Label id="shipping-speed-label">Shipping speed</Label>
			<RadioGroup defaultValue="standard" aria-labelledby="shipping-speed-label">
				<div className="flex items-start gap-2">
					<RadioGroupItem value="standard" id="speed-standard" />
					<div className="flex flex-col gap-1.5">
						<Label htmlFor="speed-standard">Standard</Label>
						<p className="text-sm text-muted-foreground">3–5 business days. No extra charge.</p>
					</div>
				</div>
				<div className="flex items-start gap-2">
					<RadioGroupItem value="express" id="speed-express" />
					<div className="flex flex-col gap-1.5">
						<Label htmlFor="speed-express">Express</Label>
						<p className="text-sm text-muted-foreground">Next business day. $24 per shipment.</p>
					</div>
				</div>
				<div className="flex items-center gap-2">
					<RadioGroupItem value="freight" id="speed-freight" disabled />
					<Label htmlFor="speed-freight">Freight (pallets only)</Label>
				</div>
			</RadioGroup>
		</div>
	);
}
