---
group: Inputs
---

Input is a single-line text field for short values such as names, emails, amounts and reference numbers.

```tsx
import { Input } from "@major/design-system";
```

## Basic

A field with its label and a placeholder.

<Example src="basic" layout="column" />

## When to use

- For short free-form text or numbers. Set `type` to `email`, `number`, `search`, `password` or `date` so browsers show the right keyboard and validation.
- Use Textarea for text that runs longer than one line.
- Use Select when the value comes from a fixed list.

## Invalid

Mark the field with `aria-invalid` and show the message below it.

<Example src="invalid" layout="column" />

## Disabled

A value the user can't change, with help text explaining why.

<Example src="disabled" layout="column" />

## Do and don't

- Do pair every input with a `Label` through `htmlFor` and `id`.
- Do mark a failed field with `aria-invalid`, and put the error message below it, linked with `aria-describedby`.
- Do use `placeholder` for an example value, such as "Acme Logistics".
- Don't use the placeholder as the label. It disappears once the user types.
- Don't set a fixed width. The input fills its container, so size the container instead.
