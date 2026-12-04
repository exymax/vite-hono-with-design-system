import { Label } from "../../label/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../select";

export default function SelectSmallSize() {
	return (
		<>
			<Label htmlFor="rows-per-page">Rows per page</Label>
			<Select defaultValue="25">
				<SelectTrigger id="rows-per-page" size="sm">
					<SelectValue />
				</SelectTrigger>
				<SelectContent>
					<SelectItem value="25">25</SelectItem>
					<SelectItem value="50">50</SelectItem>
					<SelectItem value="100">100</SelectItem>
				</SelectContent>
			</Select>
		</>
	);
}
