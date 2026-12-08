---
description: Which semantic color means what: primary for the one main action, destructive for deletes and errors, status as a Badge.
---

Color carries meaning here, so most of the screen is neutral.

- Use `primary` for the one action a screen is about. A screen with three primary buttons has none.
- Use `destructive` only for actions that delete or cancel something, and for errors.
- Status (paid, late, failed) is shown with a `Badge` and a word, never with color alone.
- Text is `foreground`; secondary text, hints and timestamps are `muted-foreground`. Don't go lighter than that: it stops being readable.
- Never write a raw color in an app. If a color is missing, it belongs in `design-system.json`.
