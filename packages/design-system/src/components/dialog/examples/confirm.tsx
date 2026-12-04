import { Button } from "../../button/button";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "../dialog";

export default function DialogConfirm() {
	return (
		<Dialog>
			<DialogTrigger asChild>
				<Button variant="destructive">Cancel shipment</Button>
			</DialogTrigger>
			<DialogContent className="sm:max-w-md">
				<DialogHeader>
					<DialogTitle>Cancel shipment SHP-20418?</DialogTitle>
					<DialogDescription>The carrier pickup is released and the customer gets a cancellation email. This can't be undone.</DialogDescription>
				</DialogHeader>
				<DialogFooter>
					<DialogClose asChild>
						<Button variant="outline">Keep shipment</Button>
					</DialogClose>
					<DialogClose asChild>
						<Button variant="destructive">Cancel shipment</Button>
					</DialogClose>
				</DialogFooter>
			</DialogContent>
		</Dialog>
	);
}
