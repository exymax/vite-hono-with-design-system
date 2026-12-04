import { Button } from "../../button/button";
import { toast } from "../sonner";

export default function SonnerToasts() {
	return (
		<>
			<Button variant="outline" onClick={() => toast("Shipment SHP-20418 assigned to Dana Ruiz")}>
				Assign shipment
			</Button>
			<Button
				variant="outline"
				onClick={() => toast.success("Invoice INV-1042 sent", { description: "Acme Logistics gets it at billing@acme.com." })}
			>
				Send invoice
			</Button>
			<Button
				variant="outline"
				onClick={() =>
					toast.error("Couldn't refund order #8812", {
						description: "The payment provider timed out.",
						action: { label: "Retry", onClick: () => toast.success("Refund of $240.00 issued") },
					})
				}
			>
				Refund order
			</Button>
			<Button
				variant="outline"
				onClick={() =>
					toast("Ticket TCK-311 archived", {
						action: { label: "Undo", onClick: () => toast("Ticket TCK-311 restored") },
					})
				}
			>
				Archive ticket
			</Button>
		</>
	);
}
