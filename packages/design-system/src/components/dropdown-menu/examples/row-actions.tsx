import { CircleCheckIcon, CopyIcon, DownloadIcon, EllipsisIcon, PencilIcon, SendIcon, Trash2Icon } from "lucide-react";
import { Button } from "../../button/button";
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuGroup,
	DropdownMenuItem,
	DropdownMenuLabel,
	DropdownMenuSeparator,
	DropdownMenuShortcut,
	DropdownMenuTrigger,
} from "../dropdown-menu";

export default function DropdownMenuRowActions() {
	return (
		<div className="flex max-w-md items-center justify-between gap-4 rounded-lg border px-4 py-3 text-sm">
			<div className="flex flex-col">
				<span className="font-medium">INV-1042 · Acme Logistics</span>
				<span className="text-muted-foreground">$4,280.00 · due Dec 18</span>
			</div>
			<DropdownMenu>
				<DropdownMenuTrigger asChild>
					<Button variant="ghost" size="icon-sm" aria-label="Invoice actions">
						<EllipsisIcon />
					</Button>
				</DropdownMenuTrigger>
				<DropdownMenuContent align="end" className="w-52">
					<DropdownMenuLabel>Invoice INV-1042</DropdownMenuLabel>
					<DropdownMenuGroup>
						<DropdownMenuItem>
							<PencilIcon /> Edit <DropdownMenuShortcut>⌘E</DropdownMenuShortcut>
						</DropdownMenuItem>
						<DropdownMenuItem>
							<CopyIcon /> Duplicate <DropdownMenuShortcut>⌘D</DropdownMenuShortcut>
						</DropdownMenuItem>
						<DropdownMenuItem>
							<DownloadIcon /> Download PDF <DropdownMenuShortcut>⇧⌘S</DropdownMenuShortcut>
						</DropdownMenuItem>
					</DropdownMenuGroup>
					<DropdownMenuSeparator />
					<DropdownMenuGroup>
						<DropdownMenuItem>
							<SendIcon /> Send reminder
						</DropdownMenuItem>
						<DropdownMenuItem>
							<CircleCheckIcon /> Mark as paid
						</DropdownMenuItem>
					</DropdownMenuGroup>
					<DropdownMenuSeparator />
					<DropdownMenuItem variant="destructive">
						<Trash2Icon /> Void invoice <DropdownMenuShortcut>⌘⌫</DropdownMenuShortcut>
					</DropdownMenuItem>
				</DropdownMenuContent>
			</DropdownMenu>
		</div>
	);
}
