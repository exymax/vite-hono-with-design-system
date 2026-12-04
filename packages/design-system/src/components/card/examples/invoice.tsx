import { Download } from "lucide-react";
import { Badge } from "../../badge/badge";
import { Button } from "../../button/button";
import { Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "../card";

const details = [
	{ label: "Customer", value: "Northwind Traders" },
	{ label: "Issued", value: "Nov 18, 2026" },
	{ label: "Due", value: "Dec 18, 2026" },
	{ label: "Amount due", value: "$12,480.00" },
];

export default function CardInvoice() {
	return (
		<Card className="w-full max-w-sm">
			<CardHeader>
				<CardTitle>Invoice INV-2041</CardTitle>
				<CardDescription>Ocean freight and handling, November</CardDescription>
				<CardAction>
					<Badge variant="outline">Pending</Badge>
				</CardAction>
			</CardHeader>
			<CardContent>
				<dl className="flex flex-col gap-2 text-sm">
					{details.map((detail) => (
						<div key={detail.label} className="flex justify-between gap-4">
							<dt className="text-muted-foreground">{detail.label}</dt>
							<dd className="font-medium tabular-nums">{detail.value}</dd>
						</div>
					))}
				</dl>
			</CardContent>
			<CardFooter className="justify-end gap-2">
				<Button variant="outline" size="sm">
					<Download />
					PDF
				</Button>
				<Button size="sm">Mark as paid</Button>
			</CardFooter>
		</Card>
	);
}
