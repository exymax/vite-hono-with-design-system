import { Separator } from "../separator";

export default function SeparatorHorizontal() {
	return (
		<div className="flex max-w-md flex-col gap-4">
			<div className="flex flex-col gap-1">
				<span className="text-sm font-medium">Northwind Traders</span>
				<span className="text-sm text-muted-foreground">Customer since March 2021, Net 30 terms</span>
			</div>
			<Separator />
		</div>
	);
}
