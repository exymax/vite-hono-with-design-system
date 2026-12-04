---
group: Data display
---

A table for records people compare across columns, such as shipments, invoices or customers.

## Example

Shipments with a status badge and right-aligned values.

<Example src="shipments" layout="full" />

## When to use

- Show many records with the same fields, where people scan a column or compare rows.
- Show a list people sort, filter or act on row by row.
- Show a small summary with a total in `TableFooter`.

For a few records with uneven content, use a list of cards instead.

## Do and don't

- Do right-align numbers and money, and add `tabular-nums` so the digits line up.
- Do show statuses with a `Badge` in their own column.
- Do keep cell text short. Cells don't wrap, and the table scrolls sideways when it is wider than its container.
- Do put the record's ID or name in the first column so each row has a clear subject.
- Don't put more than one or two actions in a row. Move the rest into a `DropdownMenu`.
- Don't use a table for page layout.

## Usage

```tsx
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@major/design-system";

<Table>
	<TableHeader>
		<TableRow>
			<TableHead>Invoice</TableHead>
			<TableHead className="text-right">Amount</TableHead>
		</TableRow>
	</TableHeader>
	<TableBody>
		<TableRow>
			<TableCell className="font-medium">INV-2041</TableCell>
			<TableCell className="text-right tabular-nums">$1,250.00</TableCell>
		</TableRow>
	</TableBody>
</Table>;
```
