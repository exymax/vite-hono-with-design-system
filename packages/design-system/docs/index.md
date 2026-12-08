<!-- Written from the package where the system is edited; don't edit it there. An app that adds a component to its copy of the package adds the component's line here. -->

# Major design system

Major's built-in design system: shadcn components on a neutral palette, set in Geist. Quiet by default, so the data and the actions stand out.

Paths are relative to the package, `packages/design-system/`. Find your task under Start here, then open only the files it names.

## Start here

- **What the system is:** `docs/introduction/`.
- **Building a screen:** `docs/guidelines/`, then the README of each component you use and the examples it places.
- **Colors, type, spacing, radius, elevation, motion:** `docs/foundations/` for how to use them, `design-system.json` for the values. Style only with the utilities in the `@theme` block of `tokens.css`.

## Introduction

- **About this system** (`docs/introduction/01-about.md`): What the system is for and how apps import it.

## Foundations

- **Accessibility** (`docs/foundations/accessibility.md`): What apps keep working on top of the components: labels, focus rings, contrast, no hover-only content.
- **Color** (`docs/foundations/color.md`): Which semantic color means what: primary for the one main action, destructive for deletes and errors, status as a Badge.
- **Spacing** (`docs/foundations/spacing.md`): The 4px spacing steps to use inside components, between fields, between sections and around the page.
- **Typography** (`docs/foundations/typography.md`): Fonts, text sizes, heading levels, numbers in tables and sentence case.

## Guidelines

- **Layout** (`docs/guidelines/01-layout.md`): The three kinds of screen (list, record, dashboard) and how wide content goes.
- **Forms** (`docs/guidelines/02-forms.md`): Form layout, optional fields, validation, the submit button and what happens after a save.
- **Tables** (`docs/guidelines/03-tables.md`): What a table's columns, statuses, row actions, empty state and loading state look like.
- **Writing** (`docs/guidelines/04-writing.md`): How UI text reads: buttons, errors, confirmations and the business's own words.

## Components

Each component's README gives its usage rules and places its examples, from `examples/` next to it.

### Actions

- **Button** (`src/components/button/README.md`): Button starts an action: saving a form, opening a dialog, exporting data, deleting a record.

### Inputs

- **Checkbox** (`src/components/checkbox/README.md`): Checkbox turns an option on or off as part of a form that the user submits.
- **Input** (`src/components/input/README.md`): Input is a single-line text field for short values such as names, emails, amounts and reference numbers.
- **Label** (`src/components/label/README.md`): Label names a form control, so users and screen readers know what the field is for.
- **RadioGroup** (`src/components/radio-group/README.md`): RadioGroup lets the user choose exactly one option from a short list where all options stay visible.
- **Select** (`src/components/select/README.md`): Select lets the user pick one value from a fixed list, such as a status, an owner or a region.
- **Switch** (`src/components/switch/README.md`): Switch turns a setting on or off, and the change applies immediately.
- **Textarea** (`src/components/textarea/README.md`): Textarea is a multi-line text field for notes, descriptions and replies.

### Data display

- **Avatar** (`src/components/avatar/README.md`): A round picture or initials that stand for a person, such as an assignee, customer contact or teammate.
- **Badge** (`src/components/badge/README.md`): A small label that shows the status, category or ID of the record next to it.
- **Table** (`src/components/table/README.md`): A table for records people compare across columns, such as shipments, invoices or customers.

### Feedback

- **Alert** (`src/components/alert/README.md`): A box in the page flow that tells people about something that affects what they are looking at.
- **Skeleton** (`src/components/skeleton/README.md`): A placeholder in the shape of content that is still loading, so the layout holds still when the data arrives.
- **Sonner** (`src/components/sonner/README.md`): A short, temporary message (a toast) about something that just happened, such as a sent invoice or a failed refund.

### Overlays

- **Dialog** (`src/components/dialog/README.md`): A modal window for one focused task, such as confirming a destructive action or editing a few fields. The page behind it is blocked until it closes.
- **DropdownMenu** (`src/components/dropdown-menu/README.md`): A menu of actions that opens from a button, most often the "…" button at the end of a table row.
- **Popover** (`src/components/popover/README.md`): A small panel anchored to a trigger, for a quick edit or extra detail the user opens on click.
- **Sheet** (`src/components/sheet/README.md`): A panel that slides in from an edge of the screen to show a record's details, filters or a longer form, with the page still behind it.
- **Tooltip** (`src/components/tooltip/README.md`): A short text label that appears when the user hovers over or focuses an element, most often to name an icon-only button.

### Layout

- **Card** (`src/components/card/README.md`): A bordered surface that groups one record or one topic, with an optional header, body and footer actions.
- **Separator** (`src/components/separator/README.md`): A thin line that divides content into groups, across or down.
- **Tabs** (`src/components/tabs/README.md`): Tabs switch between views of the same subject without leaving the page.
