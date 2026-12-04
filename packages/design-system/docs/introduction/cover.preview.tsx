/**
 * The cover on the showcase's Overview: a slice of a typical screen built from the system's components.
 */
import { Plus } from "lucide-react";
import { Badge } from "../../src/components/badge/badge";
import { Button } from "../../src/components/button/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "../../src/components/card/card";
import { Input } from "../../src/components/input/input";
import { Label } from "../../src/components/label/label";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../../src/components/table/table";

const SHIPMENTS = [
	{ id: "NW-2041", customer: "Harbor Foods", status: "In transit", variant: "secondary", amount: "$4,820.00" },
	{ id: "NW-2040", customer: "Alder & Co.", status: "Delivered", variant: "default", amount: "$1,150.00" },
	{ id: "NW-2038", customer: "Kestrel Labs", status: "Delayed", variant: "destructive", amount: "$12,400.00" },
] as const;

export default function Cover() {
	return (
		<div className="grid gap-4 bg-muted/40 p-6 md:grid-cols-5">
			<Card className="md:col-span-3">
				<CardHeader className="flex flex-row items-start justify-between">
					<div className="flex flex-col gap-1.5">
						<CardTitle>Shipments</CardTitle>
						<CardDescription>This week, by most recent.</CardDescription>
					</div>
					<Button size="sm">
						<Plus />
						New shipment
					</Button>
				</CardHeader>
				<CardContent>
					<Table>
						<TableHeader>
							<TableRow>
								<TableHead>ID</TableHead>
								<TableHead>Customer</TableHead>
								<TableHead>Status</TableHead>
								<TableHead className="text-right">Amount</TableHead>
							</TableRow>
						</TableHeader>
						<TableBody>
							{SHIPMENTS.map((shipment) => (
								<TableRow key={shipment.id}>
									<TableCell className="font-mono">{shipment.id}</TableCell>
									<TableCell>{shipment.customer}</TableCell>
									<TableCell>
										<Badge variant={shipment.variant}>{shipment.status}</Badge>
									</TableCell>
									<TableCell className="text-right font-mono tabular-nums">{shipment.amount}</TableCell>
								</TableRow>
							))}
						</TableBody>
					</Table>
				</CardContent>
			</Card>
			<Card className="md:col-span-2">
				<CardHeader>
					<CardTitle>Track a shipment</CardTitle>
					<CardDescription>Enter the ID from the carrier's label.</CardDescription>
				</CardHeader>
				<CardContent className="flex flex-col gap-2">
					<Label htmlFor="cover-shipment-id">Shipment ID</Label>
					<Input id="cover-shipment-id" placeholder="NW-0000" />
				</CardContent>
				<CardFooter className="flex justify-end gap-2">
					<Button variant="ghost">Cancel</Button>
					<Button>Track</Button>
				</CardFooter>
			</Card>
		</div>
	);
}
