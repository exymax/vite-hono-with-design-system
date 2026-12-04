import { Label } from "../../label/label";
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectSeparator, SelectTrigger, SelectValue } from "../select";

export default function SelectGroupedOptions() {
	return (
		<div className="flex max-w-sm flex-col gap-2">
			<Label htmlFor="ticket-assignee">Assign ticket to</Label>
			<Select>
				<SelectTrigger id="ticket-assignee" className="w-full">
					<SelectValue placeholder="Choose an agent" />
				</SelectTrigger>
				<SelectContent>
					<SelectGroup>
						<SelectLabel>Billing team</SelectLabel>
						<SelectItem value="maria">Maria Chen</SelectItem>
						<SelectItem value="omar">Omar Haddad</SelectItem>
					</SelectGroup>
					<SelectSeparator />
					<SelectGroup>
						<SelectLabel>Logistics team</SelectLabel>
						<SelectItem value="jonas">Jonas Weber</SelectItem>
					</SelectGroup>
				</SelectContent>
			</Select>
		</div>
	);
}
