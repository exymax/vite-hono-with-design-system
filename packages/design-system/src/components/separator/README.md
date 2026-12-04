---
group: Layout
---

A thin line that divides content into groups, across or down.

## When to use

- Split sections inside a card, panel or menu when spacing alone does not make the groups clear.
- Divide inline items in a row, such as counts or toolbar groups.

## Variants

<Example src="horizontal" title="Horizontal" layout="column" />

<Example src="vertical" title="Vertical" />

- `orientation="horizontal"` (default): between stacked sections. It fills the parent's width.
- `orientation="vertical"`: between items in a row. It fills the parent's height, so give the row a height, for example `flex h-5 items-center`.

The line is decorative by default and hidden from screen readers. Set `decorative={false}` only when the split carries meaning that assistive tech should announce.

## Do and don't

- Do try spacing first. Add a separator only where groups still run together.
- Do keep the same gap on both sides of the line.
- Don't put a separator under a heading or above a card footer just for decoration.
- Don't stack separators or use one as a border around content. Use a `Card` for that.

## Usage

```tsx
import { Separator } from "@major/design-system";

<Separator />;
```
