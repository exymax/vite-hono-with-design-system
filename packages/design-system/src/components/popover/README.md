---
group: Overlays
---

A small panel anchored to a trigger, for a quick edit or extra detail the user opens on click.

Import it from `@major/design-system`:

```tsx
import {
  Button, Popover, PopoverContent, PopoverDescription,
  PopoverHeader, PopoverTitle, PopoverTrigger,
} from "@major/design-system";

<Popover>
  <PopoverTrigger asChild>
    <Button variant="outline">Pickup window</Button>
  </PopoverTrigger>
  <PopoverContent align="start">
    <PopoverHeader>
      <PopoverTitle>Pickup window</PopoverTitle>
      <PopoverDescription>The carrier arrives between these times.</PopoverDescription>
    </PopoverHeader>
    {/* one or two fields and a Save button */}
  </PopoverContent>
</Popover>
```

## Example

A popover with two time fields and a save button.

<Example src="pickup-window" />

## When to use

- Edit one or two values in place: an assignee, a due date, a pickup window.
- Show detail the user asks for, such as a ticket's SLA breakdown, when it contains links or buttons.
- Use Tooltip for a short hover label with nothing to click in it.
- Use Dropdown menu for a list of actions.
- Use Dialog or Sheet when the form needs more than a few fields or a confirmation.

## Variants

`side` (`top`, `right`, `bottom`, `left`) and `align` (`start`, `center`, `end`) on `PopoverContent` place it next to the trigger. It is `w-72` wide by default; change that with `className`.

## Do and don't

- Keep it to one task with one primary button.
- Use `PopoverHeader`, `PopoverTitle` and `PopoverDescription` when the content needs a heading.
- Don't open a popover from another popover.
