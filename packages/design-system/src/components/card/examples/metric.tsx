import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../card";

export default function CardMetric() {
	return (
		<Card className="w-full max-w-56">
			<CardHeader>
				<CardDescription>Open tickets</CardDescription>
				<CardTitle className="text-2xl tabular-nums">42</CardTitle>
			</CardHeader>
			<CardContent className="text-sm text-muted-foreground">6 more than yesterday</CardContent>
		</Card>
	);
}
