import { Label } from "../../label/label";
import { RadioGroup, RadioGroupItem } from "../radio-group";

const paymentTerms = [
	{ value: "net-15", label: "Net 15" },
	{ value: "net-30", label: "Net 30" },
	{ value: "net-60", label: "Net 60" },
];

export default function RadioGroupPaymentTerms() {
	return (
		<div className="flex max-w-sm flex-col gap-3">
			<Label id="invoice-terms-label">Payment terms</Label>
			<RadioGroup defaultValue="net-30" aria-labelledby="invoice-terms-label" className="flex flex-wrap gap-4">
				{paymentTerms.map((term) => (
					<div key={term.value} className="flex items-center gap-2">
						<RadioGroupItem value={term.value} id={`terms-${term.value}`} />
						<Label htmlFor={`terms-${term.value}`}>{term.label}</Label>
					</div>
				))}
			</RadioGroup>
		</div>
	);
}
