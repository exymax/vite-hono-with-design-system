---
group: Inputs
---

Checkbox turns an option on or off as part of a form that the user submits.

```tsx
import { Checkbox } from "@major/design-system";
```

## When to use

- For an option that takes effect when the form is saved: "Attach PDF copy".
- For picking several items from a list, such as rows in a table.
- For a confirmation the user must give before submitting.
- Use Switch for a setting that applies as soon as it is toggled.
- Use RadioGroup when exactly one option must be chosen.

## Options

A label, with optional help text below it.

<Example src="options" layout="column" />

## States

Invalid and disabled checkboxes.

<Example src="states" layout="column" />

## Do and don't

- Do put the checkbox before its `Label` and connect them with `htmlFor` and `id`.
- Do word the label so that checking it means "yes": "Notify me when a shipment is delayed".
- Do add `aria-invalid` when a required box is left unchecked.
- Don't use a single checkbox to choose between two unrelated options. Use RadioGroup.
