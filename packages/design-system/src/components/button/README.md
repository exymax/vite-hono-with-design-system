---
group: Actions
---

Button starts an action: saving a form, opening a dialog, exporting data, deleting a record.

```tsx
import { Button } from "@major/design-system";
```

## When to use

- To trigger an action on the current page or submit a form.
- For navigation that looks like an action, render a link inside it with `asChild`.
- Use `size="icon"` for toolbar and row actions where an icon alone is clear.

## Variants

<Example src="variants" />

- `default` for the one primary action in a view, such as "Create invoice".
- `secondary` and `outline` for the actions next to it.
- `ghost` for low-emphasis actions in toolbars, table rows and menus.
- `destructive` for actions that delete or can't be undone.
- `link` for an action that sits inside text.

## Sizes

`default` in forms and page headers, `sm` in toolbars and tables, `lg` for a lone call to action, `xs` inside table cells.

<Example src="sizes" />

Each size has an `icon-*` twin for icon-only buttons.

<Example src="icon-buttons" />

## States

A button is disabled while its action runs, with a spinner in place of its icon.

<Example src="states" />

## Do and don't

- Do label buttons with a verb and its object: "Export CSV", "Delete customer".
- Do give icon-only buttons an `aria-label`.
- Do disable a button while its action runs.
- Don't put more than one `default` button in the same view.
