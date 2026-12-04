---
group: Overlays
---

A panel that slides in from an edge of the screen to show a record's details, filters or a longer form, with the page still behind it.

Import it from `@major/design-system`:

```tsx
import {
  Button, Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger,
} from "@major/design-system";

<Sheet>
  <SheetTrigger asChild>
    <Button variant="outline">View shipment</Button>
  </SheetTrigger>
  <SheetContent>
    <SheetHeader>
      <SheetTitle>Shipment SHP-20418</SheetTitle>
      <SheetDescription>Acme Logistics · 12 pallets</SheetDescription>
    </SheetHeader>
    <div className="px-4">{/* details */}</div>
  </SheetContent>
</Sheet>
```

## Example

A shipment's details in a sheet that opens from a button.

<Example src="shipment-details" />

## When to use

- Open a record from a list (a shipment, a ticket) without leaving the list.
- Filters for a table, and forms too long for a dialog.
- Use Dialog for a confirmation or a short form that needs a decision.
- Use Popover for one or two fields next to the control that opens them.

## Variants

`side` on `SheetContent`: `right` (default) for details and forms, `left` for navigation, `top` and `bottom` for short full-width panels.

## Do and don't

- Always include a `SheetTitle`.
- `SheetHeader` and `SheetFooter` have their own padding. Give the body between them `px-4`.
- In `SheetFooter`, put the primary action first and a `SheetClose` button after it.
- Don't open a sheet from another sheet.
