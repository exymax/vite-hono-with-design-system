---
group: Inputs
---

Label names a form control, so users and screen readers know what the field is for.

```tsx
import { Label } from "@major/design-system";
```

## When to use

- With every Input, Textarea, Select, Checkbox, Switch and RadioGroup item.
- Above text fields and selects; to the right of a checkbox, switch or radio item.
- As the heading of a radio group, linked with `aria-labelledby` on the `RadioGroup`.

## With a text field

The label sits above the field.

<Example src="text-field" layout="column" />

## With a checkbox

The label sits to the right of the checkbox and dims when it is disabled.

<Example src="checkbox" layout="column" />

## Do and don't

- Do connect it to its control with `htmlFor` matching the control's `id`. Clicking the label then focuses or toggles the control.
- Do place a checkbox or switch before its label in the markup. The label then dims when that control is disabled.
- Do keep the text short and specific: "Billing email", "Shipping speed".
- Don't end labels with a colon.
- Don't put help text inside the label. Put it in a `text-muted-foreground` paragraph below.
