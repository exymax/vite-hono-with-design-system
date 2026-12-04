---
group: Layout
---

Tabs switch between views of the same subject without leaving the page.

## When to use

- Split one record into sections people move between, such as a customer's overview, invoices and shipments.
- Filter one list into a few fixed sets, such as open, pending and resolved tickets.

## Variants

<Example src="pill" title="Pill" layout="full" />

<Example src="line" title="Line" layout="full" />

- `TabsList` default: a filled pill. Use it for a small set of views inside a card or panel.
- `TabsList variant="line"`: an underline under the active tab. Use it at the top of a page or section, where tabs act as navigation.
- `Tabs orientation="vertical"`: stacks the tabs down the side. Use it for settings pages with many sections.

## Do and don't

- Do keep labels to one or two words, and keep two to six tabs.
- Do set `defaultValue`, or control `value` when the active tab belongs in the URL.
- Do disable a tab that has nothing to show yet, so the set of tabs stays stable.
- Don't use tabs for steps people must complete in order.
- Don't nest tabs inside tabs.

## Usage

```tsx
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@major/design-system";

<Tabs defaultValue="invoices">
	<TabsList>
		<TabsTrigger value="invoices">Invoices</TabsTrigger>
		<TabsTrigger value="shipments">Shipments</TabsTrigger>
	</TabsList>
	<TabsContent value="invoices">…</TabsContent>
	<TabsContent value="shipments">…</TabsContent>
</Tabs>;
```
