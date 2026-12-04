---
group: Feedback
---

A short, temporary message (a toast) about something that just happened, such as a sent invoice or a failed refund.

Call `toast` from `@major/design-system`. `DesignSystemProvider` already mounts the `<Toaster />`, so don't render another one.

```tsx
import { toast } from "@major/design-system";

toast.success("Invoice INV-1042 sent");
toast.error("Couldn't refund order #8812", {
  description: "The payment provider timed out.",
  action: { label: "Retry", onClick: retryRefund },
});
```

## When to use

- Confirm an action that finished: sent, saved, archived, assigned.
- Report a failure the user can retry, with a Retry action.
- Offer Undo after a reversible action instead of asking for confirmation first.
- Show a field error next to its field, a problem that blocks the page in an Alert, and a question before a destructive action in a Dialog.

## Variants

`toast()` for neutral messages, plus `toast.success()`, `toast.error()`, `toast.warning()`, `toast.info()`, `toast.loading()` and `toast.promise()` for async work.

<Example src="toasts" />

## Do and don't

- Keep the title to a few words and put details in `description`.
- Name the record: "Invoice INV-1042 sent".
- Give a toast one action at most.
- Don't put anything the user must read or act on only in a toast. It disappears on its own.
