---
group: Data display
---

A round picture or initials that stand for a person, such as an assignee, customer contact or teammate.

## When to use

- Show who owns or last touched a record, next to their name.
- Show the people on a ticket or account as a stacked group.
- Mark presence with `AvatarBadge`, for example a teammate who is online.

## Variants

<Example src="sizes" />

- `size="sm"` (24px): dense table rows and inline mentions.
- `size="default"` (32px): lists, comments and most places.
- `size="lg"` (40px): a person's header or a profile card.

`AvatarGroup` stacks avatars. Use `AvatarGroupCount` for the people you leave out, such as `+4`.

<Example src="group" />

## Presence

`AvatarBadge` marks a teammate who is online, next to their name.

<Example src="presence" />

## Do and don't

- Do always include `AvatarFallback` with initials. It shows while the image loads and when it fails.
- Do put the person's name next to the avatar, or in a tooltip when space is tight.
- Don't use an avatar for companies or products. Use their logo.
- Don't show more than four or five avatars in a group. Count the rest.

## Usage

```tsx
import { Avatar, AvatarFallback, AvatarImage } from "@major/design-system";

<Avatar>
	<AvatarImage src={user.imageUrl} alt={user.name} />
	<AvatarFallback>DO</AvatarFallback>
</Avatar>;
```
