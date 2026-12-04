import { Label } from "../../label/label";
import { Switch } from "../switch";

export default function SwitchDisabled() {
	return (
		<div className="flex items-center gap-2">
			<Switch id="sso-only" disabled />
			<Label htmlFor="sso-only">Require single sign-on</Label>
		</div>
	);
}
