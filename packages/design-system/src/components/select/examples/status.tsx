import { Label } from "../../label/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../select";

export default function SelectStatus() {
	return (
		<div className="flex max-w-sm flex-col gap-2">
			<Label htmlFor="shipment-status">Shipment status</Label>
			<Select defaultValue="in-transit">
				<SelectTrigger id="shipment-status" className="w-full">
					<SelectValue />
				</SelectTrigger>
				<SelectContent>
					<SelectItem value="pending">Pending pickup</SelectItem>
					<SelectItem value="in-transit">In transit</SelectItem>
					<SelectItem value="delivered">Delivered</SelectItem>
					<SelectItem value="returned" disabled>
						Returned
					</SelectItem>
				</SelectContent>
			</Select>
		</div>
	);
}
