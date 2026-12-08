---
description: What a table's columns, statuses, row actions, empty state and loading state look like.
---

# Tables

- The first column identifies the record (a name or an ID) and opens it.
- Numbers and amounts align right, in `font-mono tabular-nums`. Dates are short ("Mar 4"), with the full date in a tooltip.
- Status is a `Badge`. Pick one variant per status and use it everywhere.
- Row actions go in a `DropdownMenu` at the end of the row. Destructive actions are last and red.
- An empty table says why it's empty and what to do: "No invoices yet. Create one to bill a customer."
- While loading, show `Skeleton` rows in the table's shape, not a spinner.
