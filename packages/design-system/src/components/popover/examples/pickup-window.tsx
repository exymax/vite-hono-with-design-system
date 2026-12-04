import { CalendarClockIcon } from "lucide-react";
import { Button } from "../../button/button";
import { Input } from "../../input/input";
import { Label } from "../../label/label";
import { Popover, PopoverContent, PopoverDescription, PopoverHeader, PopoverTitle, PopoverTrigger } from "../popover";

export default function PopoverPickupWindow() {
	return (
		<Popover>
			<PopoverTrigger asChild>
				<Button variant="outline">
					<CalendarClockIcon /> Pickup window
				</Button>
			</PopoverTrigger>
			<PopoverContent align="start" className="flex flex-col gap-4">
				<PopoverHeader>
					<PopoverTitle>Pickup window</PopoverTitle>
					<PopoverDescription>The carrier arrives at the dock between these times.</PopoverDescription>
				</PopoverHeader>
				<div className="grid grid-cols-2 gap-3">
					<div className="grid gap-2">
						<Label htmlFor="pickup-from">From</Label>
						<Input id="pickup-from" type="time" defaultValue="09:00" />
					</div>
					<div className="grid gap-2">
						<Label htmlFor="pickup-to">To</Label>
						<Input id="pickup-to" type="time" defaultValue="12:00" />
					</div>
				</div>
				<Button size="sm" className="self-end">
					Save window
				</Button>
			</PopoverContent>
		</Popover>
	);
}
