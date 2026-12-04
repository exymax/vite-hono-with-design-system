import { CircleAlert, Info } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "../alert";

export default function AlertVariants() {
	return (
		<>
			<Alert>
				<Info />
				<AlertTitle>Carrier rates change on January 1</AlertTitle>
				<AlertDescription>Quotes created after that date use the new freight rate cards.</AlertDescription>
			</Alert>
			<Alert variant="destructive">
				<CircleAlert />
				<AlertTitle>Payment failed for INV-2038</AlertTitle>
				<AlertDescription>
					<p>The card on file for Northwind Traders was declined.</p>
					<p>Ask the customer to update their billing details before Dec 12.</p>
				</AlertDescription>
			</Alert>
		</>
	);
}
