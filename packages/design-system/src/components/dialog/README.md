---
group: Overlays
---

A modal window for one focused task, such as confirming a destructive action or editing a few fields. The page behind it is blocked until it closes.

Import it from `@major/design-system`:

```tsx
import {
  Button, Dialog, DialogClose, DialogContent, DialogDescription,
  DialogFooter, DialogHeader, DialogTitle, DialogTrigger,
} from "@major/design-system";

<Dialog>
  <DialogTrigger asChild>
    <Button variant="destructive">Cancel shipment</Button>
  </DialogTrigger>
  <DialogContent>
    <DialogHeader>
      <DialogTitle>Cancel shipment SHP-20418?</DialogTitle>
      <DialogDescription>This can't be undone.</DialogDescription>
    </DialogHeader>
    <DialogFooter>
      <DialogClose asChild>
        <Button variant="outline">Keep shipment</Button>
      </DialogClose>
      <Button variant="destructive" onClick={cancelShipment}>Cancel shipment</Button>
    </DialogFooter>
  </DialogContent>
</Dialog>
```

## When to use

- Confirm a destructive or irreversible action: cancel, void, delete.
- A short form, up to about five fields, that the user finishes or dismisses before going on.
- Use Sheet to show a record's details or filters while the list stays in view.
- Use Popover for one or two quick fields next to the control that opens them.
- Use a toast with Undo for a reversible action, so the user isn't interrupted.

## Edit in a dialog

A short form that closes on submit.

<Example src="edit-form" />

## Confirm an action

A destructive confirmation that says what will happen.

<Example src="confirm" />

## Do and don't

- Always include a `DialogTitle`, and a `DialogDescription` that says what will happen.
- Label buttons with the action ("Cancel shipment"). Avoid "OK" and "Yes".
- Put a `<form>` inside `DialogContent` and close the dialog from `onSubmit` with a controlled `open`.
- Don't open a dialog from another dialog.
- Set the width with `className="sm:max-w-md"`. The default is `sm:max-w-lg`.
