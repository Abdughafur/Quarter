# Toast

Short, non-blocking status message that appears in a fixed region at the top or bottom of the screen.

## Files

- `toast.css` — base structure, states and local tokens.
- `toast.variants.css` — variants and sizes.
- `example.html` — working HTML example.
- `README.md` — this document.

## Quick start

```html
<div class="ch-toast-region" style="position: static; transform: none; width: 100%">
  <div class="ch-toast" role="status">
    <span class="ch-toast__icon" aria-hidden="true">✓</span>
    <div class="ch-toast__content">
      <span class="ch-toast__title">Saved</span>
      <span class="ch-toast__message">Your grades were saved on this device.</span>
    </div>
    <button class="ch-toast__close" type="button" aria-label="Dismiss notification">×</button>
  </div>
  <div class="ch-toast ch-toast--success" role="status">
    <span class="ch-toast__icon" aria-hidden="true">✓</span>
    <div class="ch-toast__content">
      <span class="ch-toast__title">Backup exported</span>
      <span class="ch-toast__message">The backup file is ready in your downloads.</span>
    </div>
  </div>
  <div class="ch-toast ch-toast--danger" role="alert">
    <span class="ch-toast__icon" aria-hidden="true">!</span>
    <div class="ch-toast__content">
      <span class="ch-toast__title">Restore failed</span>
      <span class="ch-toast__message">The backup file is damaged or incomplete.</span>
    </div>
  </div>
</div>
```

## Classes

| Class | Role |
|---|---|
| `.ch-toast-region` | Fixed container for one or more toasts. Put it at the end of `<body>`. |
| `.ch-toast` | One toast message. |
| `.ch-toast__icon` | Leading status glyph or inline SVG. |
| `.ch-toast__content` | Column for title and message. |
| `.ch-toast__title` | Short bold summary. |
| `.ch-toast__message` | Optional details. |
| `.ch-toast__close` | Optional dismiss button. |

## Variants

| Class | Result |
|---|---|
| `.ch-toast--success` | Green icon accent. |
| `.ch-toast--warning` | Amber icon accent. |
| `.ch-toast--danger` | Red icon accent. |
| `.ch-toast--info` | Blue icon accent. |
| `.ch-toast-region--bottom` | Region at the bottom of the screen. |
| `.ch-toast-region--end` | Region aligned to the right edge. |

## States

- Visible by default when rendered inside the region.
- Hidden: add the `hidden` attribute after the timeout.
- Enter animation: fades and slides in.
- Close button: hover and focus-visible states.

## Responsive behavior

The region uses the full width minus 2rem on small screens and caps at 26rem on large screens.

## Accessibility

- Use `role="status"` for polite updates and `role="alert"` for errors that need immediate attention.
- Toasts disappear on their own. Do not put required actions or long text inside them.
- Pause the dismiss timer while the pointer is over the toast or while it has focus.
- The close button needs `aria-label="Dismiss notification"` when it shows only an icon.

## Customization

Override these local custom properties on the component to change one instance. Override the global tokens in `foundations/themes/` to theme every instance.

| Token | Default | Purpose |
|---|---|---|
| `--ch-toast-accent` | `var(--ch-color-primary)` | Accent color for the icon. |
| `--ch-radius-md` | `1rem` | Toast corner radius. |

## Theming

The component uses only semantic tokens such as `--ch-color-surface`, `--ch-color-text` and `--ch-color-primary`. It follows `data-ch-theme="light"` and `data-ch-theme="dark"` automatically. It also supports the legacy `data-theme` attribute used by Quarter27.
