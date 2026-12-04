import { useState } from "react";
import { Button } from "../../button/button";
import { Input } from "../../input/input";
import { Label } from "../../label/label";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "../dialog";

export default function DialogEditForm() {
	const [open, setOpen] = useState(false);

	return (
		<Dialog open={open} onOpenChange={setOpen}>
			<DialogTrigger asChild>
				<Button variant="outline">Edit customer</Button>
			</DialogTrigger>
			<DialogContent className="sm:max-w-md">
				<form
					className="grid gap-4"
					onSubmit={(event) => {
						event.preventDefault();
						setOpen(false);
					}}
				>
					<DialogHeader>
						<DialogTitle>Edit customer</DialogTitle>
						<DialogDescription>Changes apply to open invoices and future shipments.</DialogDescription>
					</DialogHeader>
					<div className="grid gap-2">
						<Label htmlFor="customer-name">Company name</Label>
						<Input id="customer-name" defaultValue="Acme Logistics" />
					</div>
					<div className="grid gap-2">
						<Label htmlFor="customer-email">Billing email</Label>
						<Input id="customer-email" type="email" defaultValue="billing@acme.com" />
					</div>
					<DialogFooter>
						<DialogClose asChild>
							<Button variant="outline">Cancel</Button>
						</DialogClose>
						<Button type="submit">Save changes</Button>
					</DialogFooter>
				</form>
			</DialogContent>
		</Dialog>
	);
}
