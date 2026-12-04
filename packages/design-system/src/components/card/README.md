---
group: Layout
---

A bordered surface that groups one record or one topic, with an optional header, body and footer actions.

## When to use

- Summarize one record, such as an invoice or a customer, with the actions that apply to it.
- Show a single metric on a dashboard, such as open tickets.
- Group a short form or a settings section apart from the rest of the page.

Build it from parts: `CardHeader` holds `CardTitle`, `CardDescription` and an optional `CardAction` (a badge or button pinned top right). `CardContent` holds the body. `CardFooter` holds the actions.

## Record card

A card for one invoice, with a status badge and footer actions.

<Example src="invoice" layout="full" />

## Metric card

A card for a single number on a dashboard.

<Example src="metric" layout="full" />

## Do and don't

- Do keep one subject per card, named in `CardTitle`.
- Do put the primary action last in the footer, with secondary actions before it.
- Do give cards in a grid the same width and structure.
- Don't nest cards inside cards. Use a `Separator` or spacing to split the content.
- Don't wrap a whole page or a large table in a card.

## Usage

```tsx
import { Button, Card, CardContent, CardFooter, CardHeader, CardTitle } from "@major/design-system";

<Card>
	<CardHeader>
		<CardTitle>Invoice INV-2041</CardTitle>
	</CardHeader>
	<CardContent>$12,480.00 due Dec 18</CardContent>
	<CardFooter>
		<Button size="sm">Mark as paid</Button>
	</CardFooter>
</Card>;
```
