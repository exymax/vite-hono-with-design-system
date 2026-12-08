---
description: What the system is for and how apps import it.
---

# About this system

Major's built-in system is for internal tools: tables of records, forms that edit them, dashboards that summarize them. It stays neutral so that the data, the status colors and the primary action are what people see first.

Every app on it imports its UI from `@major/design-system`:

```tsx
import { Button, Card, Input } from "@major/design-system";
```

The package holds the components, the tokens and these docs. Read the guidelines before designing a screen, and a component's README and examples before using it.
