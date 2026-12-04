---
group: Inputs
---

RadioGroup lets the user choose exactly one option from a short list where all options stay visible.

```tsx
import { RadioGroup, RadioGroupItem } from "@major/design-system";
```

## When to use

- For 2 to 5 options where seeing them side by side helps the user decide, such as shipping speeds with their prices.
- Use Select for longer lists or when space is tight.
- Use Checkbox when the user can pick more than one option.

## Options with descriptions

A short description under each option helps when the options differ in cost or effect. A disabled option stays visible.

<Example src="shipping-speed" layout="column" />

## Options in a row

Short options fit in a row.

<Example src="payment-terms" layout="column" />

## Do and don't

- Do set `defaultValue` (or `value`) so one option is chosen from the start, unless the user must make a deliberate choice.
- Do give each `RadioGroupItem` an `id` and a `Label` with a matching `htmlFor`.
- Do name the whole group with a `Label` and `aria-labelledby` on `RadioGroup`.
- Do add a short description under an option when the options differ in cost or effect.
- Do lay short options out in a row with `className="flex flex-wrap gap-4"`. The group stacks them by default.
- Don't use a radio group for a single on/off choice. Use Checkbox or Switch.
