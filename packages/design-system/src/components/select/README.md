---
group: Inputs
---

Select lets the user pick one value from a fixed list, such as a status, an owner or a region.

```tsx
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@major/design-system";
```

## When to use

- For one choice out of roughly 4 to 15 options.
- Use RadioGroup when there are 2 or 3 options and seeing them all helps the user decide.
- It has no search, so it gets slow to use past about 15 options.

## Default and disabled options

A select with a default value and an option that can't be chosen right now.

<Example src="status" layout="column" />

## Grouped options

Groups with labels and a separator, and a placeholder while empty.

<Example src="grouped-options" layout="column" />

## Variants

`SelectTrigger` takes `size="default"` for forms and `size="sm"` for table toolbars and filters. The trigger fits its content; add `className="w-full"` to make it fill a form column.

<Example src="small-size" />

## Do and don't

- Do give the trigger an `id` and pair it with a `Label`.
- Do use `SelectValue placeholder` for an empty value: "Choose an agent".
- Do group related options with `SelectGroup` and `SelectLabel`, and divide groups with `SelectSeparator`.
- Do disable an option with `disabled` when it exists but can't be chosen right now.
- Don't use Select for actions. Use DropdownMenu for those.
