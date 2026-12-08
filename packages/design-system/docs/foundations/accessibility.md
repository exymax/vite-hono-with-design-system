---
description: What apps keep working on top of the components: labels, focus rings, contrast, no hover-only content.
---

# Accessibility

The components handle focus, keyboard and screen reader behavior. Apps keep it working:

- Every input has a visible `Label`, linked with `htmlFor`. A placeholder is not a label.
- Icon-only buttons have an `aria-label`.
- Don't remove focus rings. Every interactive element shows `ring` when focused with the keyboard.
- Text on `muted` and `card` backgrounds keeps a contrast of at least 4.5:1; the semantic pairs (`primary` and `primary-foreground`, ...) already do.
- Don't rely on hover alone: anything shown on hover is also reachable by focus or click.
