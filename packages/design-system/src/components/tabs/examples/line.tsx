import { Tabs, TabsContent, TabsList, TabsTrigger } from "../tabs";

const ticketTabs = [
	{ value: "open", label: "Open", content: "18 tickets are waiting for a first reply." },
	{ value: "pending", label: "Pending", content: "7 tickets are waiting on the customer." },
	{ value: "resolved", label: "Resolved", content: "64 tickets were resolved this week." },
];

export default function TabsLine() {
	return (
		<Tabs defaultValue="open" className="max-w-md">
			<TabsList variant="line">
				{ticketTabs.map((tab) => (
					<TabsTrigger key={tab.value} value={tab.value}>
						{tab.label}
					</TabsTrigger>
				))}
				<TabsTrigger value="spam" disabled>
					Spam
				</TabsTrigger>
			</TabsList>
			{ticketTabs.map((tab) => (
				<TabsContent key={tab.value} value={tab.value} className="text-sm text-muted-foreground">
					{tab.content}
				</TabsContent>
			))}
		</Tabs>
	);
}
