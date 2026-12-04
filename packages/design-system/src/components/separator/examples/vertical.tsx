import { Separator } from "../separator";

export default function SeparatorVertical() {
	return (
		<div className="flex h-5 items-center gap-4 text-sm">
			<span>12 open invoices</span>
			<Separator orientation="vertical" />
			<span>3 shipments in transit</span>
			<Separator orientation="vertical" />
			<span>2 tickets</span>
		</div>
	);
}
