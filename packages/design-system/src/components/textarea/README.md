---
group: Inputs
---

Textarea is a multi-line text field for notes, descriptions and replies.

```tsx
import { Textarea } from "@major/design-system";
```

## When to use

- For text that may run past one line: ticket replies, delivery notes, refund reasons.
- It starts at about two lines and grows with its content. Add a `min-h-*` class to start taller, or `max-h-*` to cap the height and scroll.
- Use Input for a single short value.

## With a hint

A short hint below the field says where the text goes.

<Example src="hint" layout="column" />

## States

A failed field and a disabled one.

<Example src="invalid" title="Invalid" layout="column" />

<Example src="disabled" title="Disabled" layout="column" />

## Do and don't

- Do pair it with a `Label` through `htmlFor` and `id`.
- Do add a short hint below the field when the text goes somewhere the user should know about, such as an email to the customer.
- Do mark a failed field with `aria-invalid` and show the error message below it.
- Don't use it for structured values such as addresses or amounts. Split those into separate inputs.
