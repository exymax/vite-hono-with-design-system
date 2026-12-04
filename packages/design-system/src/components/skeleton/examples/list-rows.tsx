import { Skeleton } from "../skeleton";

export default function SkeletonListRows() {
	return (
		<div aria-busy="true" className="flex max-w-xl flex-col divide-y rounded-lg border">
			{[0, 1, 2].map((row) => (
				<div key={row} className="flex items-center gap-3 p-4">
					<Skeleton className="size-9 rounded-full" />
					<div className="flex flex-1 flex-col gap-2">
						<Skeleton className="h-4 w-2/5" />
						<Skeleton className="h-3 w-3/5" />
					</div>
					<Skeleton className="h-5 w-16" />
				</div>
			))}
		</div>
	);
}
