---
group: Overlays
---

A short text label that appears when the user hovers over or focuses an element, most often to name an icon-only button.

Import it from `@major/design-system`. `DesignSystemProvider` already mounts `TooltipProvider`, so don't add another.

```tsx
import { Button, Tooltip, TooltipContent, TooltipTrigger } from "@major/design-system";

<Tooltip>
  <TooltipTrigger asChild>
    <Button variant="ghost" size="icon" aria-label="Print shipping label">
      <PrinterIcon />
    </Button>
  </TooltipTrigger>
  <TooltipContent>Print shipping label</TooltipContent>
</Tooltip>
```

## Icon buttons

A tooltip names each icon-only button.

<Example src="icon-buttons" />

## Explaining a term

One sentence next to an info icon, placed on the `right`.

<Example src="info-icon" />

## When to use

- Name an icon-only button.
- Explain a term or abbreviation in one sentence, next to an info icon.
- Use Popover when the content has links or buttons, runs longer than a sentence, or must work on touch screens.

## Variants

`side` on `TooltipContent`: `top` (default), `right`, `bottom`, `left`.

## Do and don't

- Keep it to one short line of plain text.
- Wrap a focusable element in `TooltipTrigger asChild` so keyboard users can open it too.
- Still give icon buttons an `aria-label`. The tooltip doesn't label the button for screen readers.
- Don't hide information needed to finish a task in a tooltip. Touch screens can't hover.
- Don't repeat a button's visible text in a tooltip.
