import { Badge } from "../../badge/badge";
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from "../table";

const statusVariant = {
	Delivered: "secondary",
	"In transit": "default",
	"Awaiting pickup": "outline",
	Delayed: "destructive",
} as const;

const shipments: { id: string; customer: string; destination: string; status: keyof typeof statusVariant; value: string }[] = [
	{ id: "SHP-10482", customer: "Northwind Traders", destination: "Rotterdam, NL", status: "Delivered", value: "$12,480.00" },
	{ id: "SHP-10483", customer: "Contoso Foods", destination: "Austin, US", status: "In transit", value: "$3,215.50" },
	{ id: "SHP-10484", customer: "Fabrikam Steel", destination: "Hamburg, DE", status: "Delayed", value: "$48,900.00" },
	{ id: "SHP-10485", customer: "Tailspin Toys", destination: "Osaka, JP", status: "Awaiting pickup", value: "$7,640.25" },
	{ id: "SHP-10486", customer: "Litware Medical", destination: "Toronto, CA", status: "In transit", value: "$21,030.00" },
];

export default function TableShipments() {
	return (
		<Table>
			<TableCaption>Shipments dispatched this week.</TableCaption>
			<TableHeader>
				<TableRow>
					<TableHead>Shipment</TableHead>
					<TableHead>Customer</TableHead>
					<TableHead>Destination</TableHead>
					<TableHead>Status</TableHead>
					<TableHead className="text-right">Value</TableHead>
				</TableRow>
			</TableHeader>
			<TableBody>
				{shipments.map((shipment) => (
					<TableRow key={shipment.id}>
						<TableCell className="font-medium">{shipment.id}</TableCell>
						<TableCell>{shipment.customer}</TableCell>
						<TableCell className="text-muted-foreground">{shipment.destination}</TableCell>
						<TableCell>
							<Badge variant={statusVariant[shipment.status]}>{shipment.status}</Badge>
						</TableCell>
						<TableCell className="text-right tabular-nums">{shipment.value}</TableCell>
					</TableRow>
				))}
			</TableBody>
		</Table>
	);
}
