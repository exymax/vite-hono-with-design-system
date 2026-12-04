---
group: Overlays
---

A menu of actions that opens from a button, most often the "…" button at the end of a table row.

Import it from `@major/design-system`:

```tsx
import {
  Button, DropdownMenu, DropdownMenuContent, DropdownMenuItem,
  DropdownMenuSeparator, DropdownMenuTrigger,
} from "@major/design-system";

<DropdownMenu>
  <DropdownMenuTrigger asChild>
    <Button variant="ghost" size="icon-sm" aria-label="Invoice actions"><EllipsisIcon /></Button>
  </DropdownMenuTrigger>
  <DropdownMenuContent align="end">
    <DropdownMenuItem onSelect={editInvoice}>Edit</DropdownMenuItem>
    <DropdownMenuSeparator />
    <DropdownMenuItem variant="destructive" onSelect={voidInvoice}>Void invoice</DropdownMenuItem>
  </DropdownMenuContent>
</DropdownMenu>
```

## When to use

- Row actions on a record: edit, duplicate, download, void.
- An account or "More" menu in a page header.
- Use Select when the user picks a value for a form field.
- Use Popover when the content is a form or text.
- Keep the two or three most frequent actions as visible buttons and put the rest in the menu.

## Row actions

A record with a "…" menu, grouped items, shortcuts and a destructive item last.

<Example src="row-actions" layout="full" />

## Variants

`DropdownMenuItem` takes `variant="destructive"` for actions that delete or void. The menu also has checkbox items, radio groups and one-level submenus (`DropdownMenuCheckboxItem`, `DropdownMenuRadioGroup`, `DropdownMenuSub`).

## Do and don't

- Group related items with `DropdownMenuGroup` and divide groups with `DropdownMenuSeparator`.
- Put the destructive item last, in its own group.
- Give an icon-only trigger an `aria-label`.
- Use `align="end"` when the trigger sits at the right edge.
- Only show a `DropdownMenuShortcut` when the shortcut is wired up.
- Use `onSelect` on items. They close the menu after it runs.
