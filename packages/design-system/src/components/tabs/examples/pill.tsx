import { Tabs, TabsContent, TabsList, TabsTrigger } from "../tabs";

const customerTabs = [
	{ value: "overview", label: "Overview", content: "Customer since 2021, pays on Net 30 terms." },
	{ value: "invoices", label: "Invoices", content: "12 open invoices, $48,230.00 outstanding." },
	{ value: "shipments", label: "Shipments", content: "3 shipments in transit. The next one arrives on Dec 9." },
];

export default function TabsPill() {
	return (
		<Tabs defaultValue="overview" className="max-w-md">
			<TabsList>
				{customerTabs.map((tab) => (
					<TabsTrigger key={tab.value} value={tab.value}>
						{tab.label}
					</TabsTrigger>
				))}
			</TabsList>
			{customerTabs.map((tab) => (
				<TabsContent key={tab.value} value={tab.value} className="text-sm text-muted-foreground">
					{tab.content}
				</TabsContent>
			))}
		</Tabs>
	);
}
