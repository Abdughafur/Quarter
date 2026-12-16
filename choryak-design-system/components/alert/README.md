# Alert

Inline message block for information, success, warning and error states with optional icon, title and action.

## Files

- `alert.css` — base structure, states and local tokens.
- `alert.variants.css` — variants and sizes.
- `example.html` — working HTML example.
- `README.md` — this document.

## Quick start

```html
<div class="ch-stack">
  <div class="ch-alert ch-alert--info" role="status">
    <span class="ch-alert__icon" aria-hidden="true">i</span>
    <div class="ch-alert__content">
      <span class="ch-alert__title">Offline mode</span>
      <span class="ch-alert__message">The app works without internet. Data stays on this device.</span>
    </div>
  </div>
  <div class="ch-alert ch-alert--success" role="status">
    <span class="ch-alert__icon" aria-hidden="true">✓</span>
    <div class="ch-alert__content">
      <span class="ch-alert__title">Backup restored</span>
      <span class="ch-alert__message">12 classes and 48 notes were added.</span>
    </div>
  </div>
  <div class="ch-alert ch-alert--warning" role="status">
    <span class="ch-alert__icon" aria-hidden="true">!</span>
    <div class="ch-alert__content">
      <span class="ch-alert__title">Low storage</span>
      <span class="ch-alert__message">Export a backup before you clear browser data.</span>
    </div>
  </div>
  <div class="ch-alert ch-alert--danger" role="alert">
    <span class="ch-alert__icon" aria-hidden="true">×</span>
    <div class="ch-alert__content">
      <span class="ch-alert__title">Invalid file</span>
      <span class="ch-alert__message">The selected file is not a Choryak backup.</span>
    </div>
    <button class="ch-alert__close" type="button" aria-label="Dismiss alert">×</button>
  </div>
</div>
```

## Classes

| Class | Role |
|---|---|
| `.ch-alert` | Message container. Default look is informational. |
| `.ch-alert__icon` | Leading icon glyph or inline SVG. |
| `.ch-alert__content` | Column for title and message. |
| `.ch-alert__title` | Optional bold title. |
| `.ch-alert__message` | Message text. |
| `.ch-alert__action` | Optional action, for example a small button or link. |
| `.ch-alert__close` | Optional dismiss button. |

## Variants

| Class | Result |
|---|---|
| `.ch-alert--info` | Blue accent (default). |
| `.ch-alert--success` | Green accent. |
| `.ch-alert--warning` | Amber accent. |
| `.ch-alert--danger` | Red accent. |
| `.ch-alert--neutral` | Muted accent. |

## Sizes

| Class | Size |
|---|---|
| `.ch-alert--sm` | Compact padding and smaller message text. |
| `(default)` | Standard padding. |
| `.ch-alert--banner` | Wrapping action layout for full-width notices. |

## States

- Static message block.
- Optional close button with hover state.
- Use a soft background for normal messages and keep text contrast high.

## Responsive behavior

Alert text wraps naturally. With `.ch-alert--banner`, the action moves to the next line on narrow screens.

## Accessibility

- Use `role="alert"` for urgent errors and `role="status"` for non-urgent information that appears after page load.
- Do not rely on color alone. Include an icon and clear text such as "Error" or "Saved".
- If the alert contains a close button, it needs an accessible name (`aria-label="Dismiss"`).

## Customization

Override these local custom properties on the component to change one instance. Override the global tokens in `foundations/themes/` to theme every instance.

| Token | Default | Purpose |
|---|---|---|
| `--ch-alert-accent` | `var(--ch-color-info)` | Left border and icon color. |
| `--ch-alert-bg` | `var(--ch-color-info-soft)` | Background color. |

## Theming

The component uses only semantic tokens such as `--ch-color-surface`, `--ch-color-text` and `--ch-color-primary`. It follows `data-ch-theme="light"` and `data-ch-theme="dark"` automatically. It also supports the legacy `data-theme` attribute used by Quarter27.
