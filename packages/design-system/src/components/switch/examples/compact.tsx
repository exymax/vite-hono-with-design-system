import { Label } from "../../label/label";
import { Switch } from "../switch";

export default function SwitchCompact() {
	return (
		<div className="flex items-center gap-2">
			<Switch id="compact-rows" size="sm" defaultChecked />
			<Label htmlFor="compact-rows">Compact table rows</Label>
		</div>
	);
}
