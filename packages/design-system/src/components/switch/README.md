---
group: Inputs
---

Switch turns a setting on or off, and the change applies immediately.

```tsx
import { Switch } from "@major/design-system";
```

## When to use

- For settings that take effect as soon as they are toggled, such as enabling payment reminders.
- Use Checkbox inside a form that the user saves with a button.

## Settings rows

Label and description on the left, the switch on the right.

<Example src="settings" layout="column" />

## Variants

`size="default"` for settings pages. `size="sm"` for dense spots such as table toolbars and panel headers.

<Example src="compact" />

## Disabled

A switch the user can't change right now.

<Example src="disabled" />

## Do and don't

- Do pair it with a `Label` through `htmlFor` and `id`. On settings pages, put the label and a short description on the left and the switch on the right.
- Do name the setting in the label, such as "Weekend delivery". The switch itself shows whether it is on.
- Do save the change right away and show an error if saving fails.
- Don't use a switch for an option that only applies after the user presses Save.
