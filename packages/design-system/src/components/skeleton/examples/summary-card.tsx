import { Skeleton } from "../skeleton";

export default function SkeletonSummaryCard() {
	return (
		<div aria-busy="true" className="flex max-w-xl flex-col gap-4 rounded-lg border p-6">
			<div className="flex items-center justify-between">
				<Skeleton className="h-5 w-32" />
				<Skeleton className="h-5 w-14 rounded-full" />
			</div>
			<Skeleton className="h-8 w-40" />
			<div className="flex flex-col gap-2">
				<Skeleton className="h-3 w-full" />
				<Skeleton className="h-3 w-4/5" />
			</div>
			<Skeleton className="h-9 w-28" />
		</div>
	);
}
