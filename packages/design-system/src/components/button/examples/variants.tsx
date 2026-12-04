import { Button } from "../button";

export default function ButtonVariants() {
	return (
		<>
			<Button>Create invoice</Button>
			<Button variant="secondary">Save draft</Button>
			<Button variant="outline">Export CSV</Button>
			<Button variant="ghost">Cancel</Button>
			<Button variant="destructive">Delete customer</Button>
			<Button variant="link">View shipment</Button>
		</>
	);
}
