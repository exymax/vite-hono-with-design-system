---
group: Feedback
---

A box in the page flow that tells people about something that affects what they are looking at.

## When to use

- Warn about a problem with the current record, such as a failed payment on an invoice.
- Explain a change or limit that applies to this page, such as new carrier rates.
- Confirm the result of a long action that stays relevant, such as a finished export.

For a short confirmation after an action, use a toast from `sonner` instead.

## Variants

<Example src="variants" layout="column" />

- `default`: information and confirmations.
- `destructive`: errors and problems that need action. It turns the title, icon and description red.

## Title only

A short confirmation needs no description.

<Example src="title-only" layout="column" />

## Do and don't

- Do start with an icon from `lucide-react` as the first child. It gets its own column.
- Do keep the title to one line. Long titles are cut off. Put details in `AlertDescription`.
- Do say what happened and what to do next.
- Don't show more than one or two alerts at once.
- Don't use an alert for form field errors. Show those under the field.

## Usage

```tsx
import { Alert, AlertDescription, AlertTitle } from "@major/design-system";
import { CircleAlert } from "lucide-react";

<Alert variant="destructive">
	<CircleAlert />
	<AlertTitle>Payment failed</AlertTitle>
	<AlertDescription>The card on file was declined.</AlertDescription>
</Alert>;
```
