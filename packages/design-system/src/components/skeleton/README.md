---
group: Feedback
---

A placeholder in the shape of content that is still loading, so the layout holds still when the data arrives.

Import it from `@major/design-system` and size it with Tailwind classes. It has no props of its own.

```tsx
import { Skeleton } from "@major/design-system";

<div aria-busy="true" className="flex items-center gap-3">
  <Skeleton className="size-9 rounded-full" />
  <Skeleton className="h-4 w-40" />
</div>
```

## List rows

Customer rows while the page loads.

<Example src="list-rows" layout="full" />

## Summary card

An invoice summary card while it loads.

<Example src="summary-card" layout="full" />

## When to use

- A list, table row, card or detail panel is fetching data and you know its layout.
- The wait is long enough to notice, roughly 300 ms or more.
- For an action in progress (saving, sending), show a spinner or disabled state on its button instead.

## Do and don't

- Match the final content: same row height, avatar size and number of text lines.
- Show two or three placeholder rows for a list. A full screen of them reads as noise.
- Set `aria-busy="true"` on the container that is loading.
- Make text lines different widths so they read as text.
- Don't replace data that is already on screen with a skeleton while it refreshes. Keep the old data until the new data arrives.
