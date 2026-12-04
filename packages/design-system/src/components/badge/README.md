---
group: Data display
---

A small label that shows the status, category or ID of the record next to it.

## When to use

- Show the state of a row or record: an invoice is paid, a shipment is delayed.
- Tag an item with a short category or reference people scan for.
- Mark a count, such as open tickets on a tab.

## Variants

<Example src="variants" />

- `secondary`: neutral or finished states (Paid, Delivered). Most statuses use it.
- `default`: the one state you want to stand out in a list, such as In transit.
- `destructive`: states that need action (Overdue, Failed, Customs hold).
- `outline`: quiet metadata, drafts and waiting states.
- `ghost`: very low emphasis, such as Archived.
- `link`: a reference to another record. Wrap an `<a>` with `asChild`.

A lucide icon as the first child helps people scan long lists.

<Example src="with-icons" />

## Do and don't

- Do keep the label to one to three words.
- Do map each status to one variant and use that mapping everywhere.
- Don't use a badge as a button. For an action, use `Button`.
- Don't rely on color alone. The text must say the status.

## Usage

```tsx
import { Badge } from "@major/design-system";

<Badge variant="destructive">Overdue</Badge>;
```
