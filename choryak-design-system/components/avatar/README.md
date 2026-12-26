# Avatar

Circular profile image or initials with optional presence status and overlapping groups.

## Files

- `avatar.css` — base structure, states and local tokens.
- `avatar.variants.css` — variants and sizes.
- `example.html` — working HTML example.
- `README.md` — this document.

## Quick start

```html
<div class="ch-cluster ch-cluster--lg">
  <span class="ch-avatar ch-avatar--xs" aria-hidden="true">Ч</span>
  <span class="ch-avatar ch-avatar--sm" aria-hidden="true">АҲ</span>
  <span class="ch-avatar" aria-hidden="true">БС<span class="ch-avatar__status ch-avatar__status--online"></span></span>
  <span class="ch-avatar ch-avatar--lg ch-avatar--neutral" aria-hidden="true">12</span>
  <span class="ch-avatar ch-avatar--xl ch-avatar--warm" aria-hidden="true">Ч</span>
  <span class="ch-avatar ch-avatar--lg ch-avatar--rounded ch-avatar--success" aria-hidden="true">7</span>
</div>
<div class="ch-avatar-group">
  <span class="ch-avatar ch-avatar--sm" aria-hidden="true">А</span>
  <span class="ch-avatar ch-avatar--sm ch-avatar--neutral" aria-hidden="true">Б</span>
  <span class="ch-avatar ch-avatar--sm ch-avatar--warm" aria-hidden="true">В</span>
  <span class="ch-avatar ch-avatar--sm ch-avatar--success" aria-hidden="true">Г</span>
</div>
```

## Classes

| Class | Role |
|---|---|
| `.ch-avatar` | Base avatar container. Shows initials when no image is present. |
| `.ch-avatar__image` | Profile image that fills the avatar. |
| `.ch-avatar__initials` | Initials layer, uppercase. |
| `.ch-avatar__status` | Optional presence dot at the bottom right. |

## Variants

| Class | Result |
|---|---|
| `.ch-avatar--neutral` | Muted gray surface. |
| `.ch-avatar--success` | Green gradient. |
| `.ch-avatar--warm` | Red-orange gradient. |
| `.ch-avatar--rounded` | Rounded square instead of a circle. |
| `.ch-avatar__status--online` | Green presence dot. |
| `.ch-avatar__status--busy` | Red presence dot. |
| `.ch-avatar__status--away` | Amber presence dot. |
| `.ch-avatar__status--offline` | Muted presence dot. |

## Sizes

| Class | Size |
|---|---|
| `.ch-avatar--xs` | 24px. |
| `.ch-avatar--sm` | 24px with smaller type. |
| `(default)` | 40px. |
| `.ch-avatar--md` | 40px explicit. |
| `.ch-avatar--lg` | 52px. |
| `.ch-avatar--xl` | 64px. |

## States

- Image loaded: `.ch-avatar__image` covers the avatar.
- No image: initials show on the gradient background.
- Presence: combine `.ch-avatar__status` with a modifier.
- Group: `.ch-avatar-group` overlaps avatars by 10px.

## Accessibility

- Give `<img>` a meaningful `alt` (the person's name) or `alt=""` when the name is adjacent text.
- Mark the initials layer with `aria-hidden="true"` when the image has the same name in `alt`.
- Status dots are visual only. Add a visually hidden label such as "Online" when the status matters.

## Customization

Override these local custom properties on the component to change one instance. Override the global tokens in `foundations/themes/` to theme every instance.

| Token | Default | Purpose |
|---|---|---|
| `--ch-color-primary` | `theme value` | Gradient start. |
| `--ch-color-accent` | `theme value` | Gradient end. |

## Theming

The component uses only semantic tokens such as `--ch-color-surface`, `--ch-color-text` and `--ch-color-primary`. It follows `data-ch-theme="light"` and `data-ch-theme="dark"` automatically. It also supports the legacy `data-theme` attribute used by Quarter27.
