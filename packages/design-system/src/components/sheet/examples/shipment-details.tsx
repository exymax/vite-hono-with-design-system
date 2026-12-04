import { Button } from "../../button/button";
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetFooter, SheetHeader, SheetTitle, SheetTrigger } from "../sheet";

const details = [
	["Status", "In transit"],
	["Carrier", "DHL Freight"],
	["Origin", "Rotterdam, NL"],
	["Destination", "Lyon, FR"],
	["Weight", "1,240 kg"],
	["Estimated delivery", "Dec 9, 2026"],
];

export default function SheetShipmentDetails() {
	return (
		<Sheet>
			<SheetTrigger asChild>
				<Button variant="outline">View shipment</Button>
			</SheetTrigger>
			<SheetContent>
				<SheetHeader>
					<SheetTitle>Shipment SHP-20418</SheetTitle>
					<SheetDescription>Acme Logistics · 12 pallets</SheetDescription>
				</SheetHeader>
				<dl className="flex flex-col divide-y px-4 text-sm">
					{details.map(([term, value]) => (
						<div key={term} className="flex justify-between gap-4 py-3">
							<dt className="text-muted-foreground">{term}</dt>
							<dd className="font-medium">{value}</dd>
						</div>
					))}
				</dl>
				<SheetFooter>
					<Button>Track shipment</Button>
					<SheetClose asChild>
						<Button variant="outline">Close</Button>
					</SheetClose>
				</SheetFooter>
			</SheetContent>
		</Sheet>
	);
}
