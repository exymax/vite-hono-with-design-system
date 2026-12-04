import { Label } from "../../label/label";
import { Switch } from "../switch";

export default function SwitchSettings() {
	return (
		<div className="flex max-w-md flex-col gap-5">
			<div className="flex items-center justify-between gap-4">
				<div className="flex flex-col gap-1.5">
					<Label htmlFor="auto-reminders">Automatic payment reminders</Label>
					<p className="text-sm text-muted-foreground">Email customers 3 days before an invoice is due.</p>
				</div>
				<Switch id="auto-reminders" defaultChecked />
			</div>
			<div className="flex items-center justify-between gap-4">
				<div className="flex flex-col gap-1.5">
					<Label htmlFor="weekend-delivery">Weekend delivery</Label>
					<p className="text-sm text-muted-foreground">Allow carriers to deliver on Saturdays.</p>
				</div>
				<Switch id="weekend-delivery" />
			</div>
		</div>
	);
}
