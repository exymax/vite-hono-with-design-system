import { CircleCheck } from "lucide-react";
import { Alert, AlertTitle } from "../alert";

export default function AlertTitleOnly() {
	return (
		<Alert>
			<CircleCheck />
			<AlertTitle>1,204 shipments exported to shipments.csv</AlertTitle>
		</Alert>
	);
}
