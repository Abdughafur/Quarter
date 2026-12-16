# Badge

Compact status label with soft semantic colors, optional dot and solid style.

## Files

- `badge.css` — base structure, states and local tokens.
- `badge.variants.css` — variants and sizes.
- `example.html` — working HTML example.
- `README.md` — this document.

## Quick start

```html
<div class="ch-cluster">
  <span class="ch-badge">Primary</span>
  <span class="ch-badge ch-badge--neutral">Neutral</span>
  <span class="ch-badge ch-badge--success"><span class="ch-badge__dot"></span>Done</span>
  <span class="ch-badge ch-badge--warning">Pending</span>
  <span class="ch-badge ch-badge--danger">Late</span>
  <span class="ch-badge ch-badge--info">Info</span>
</div>
<div class="ch-cluster">
  <span class="ch-badge ch-badge--outline">Outline</span>
  <span class="ch-badge ch-badge--solid">Solid</span>
  <span class="ch-badge ch-badge--sm">Small</span>
  <span class="ch-badge ch-badge--lg">Large</span>
</div>
```

## Classes

| Class | Role |
|---|---|
| `.ch-badge` | Base badge; default look is soft primary. |
| `.ch-badge__dot` | Small status dot that inherits the badge text color. |

## Variants

| Class | Result |
|---|---|
| `.ch-badge--neutral` | Neutral gray-blue. |
| `.ch-badge--primary` | Brand blue (default). |
| `.ch-badge--success` | Green, for completed or positive states. |
| `.ch-badge--warning` | Amber, for pending states. |
| `.ch-badge--danger` | Red, for errors or overdue states. |
| `.ch-badge--info` | Light blue, for information. |
| `.ch-badge--outline` | Transparent background with a colored border. |
| `.ch-badge--solid` | Solid brand fill with white text. |

## Sizes

| Class | Size |
|---|---|
| `.ch-badge--sm` | 20px min-height. |
| `(default)` | 24px min-height. |
| `.ch-badge--lg` | 30px min-height. |

## States

- Static element. Use `aria-live="polite"` on a parent when a badge changes on its own.
- The dot inherits `currentColor`, so it always matches the variant.

## Accessibility

- Text inside a badge is real text and is read by screen readers.
- Do not use color alone to communicate status. Include a word such as "Done" or "Late".
- Avoid making badges the only label of an interactive control.

## Customization

Override these local custom properties on the component to change one instance. Override the global tokens in `foundations/themes/` to theme every instance.

| Token | Default | Purpose |
|---|---|---|
| `--ch-badge-bg` | `var(--ch-color-primary-soft)` | Background color per variant. |
| `--ch-badge-fg` | `var(--ch-color-primary-emphasis)` | Text color per variant. |
| `--ch-badge-border` | `transparent` | Border color. |

## Theming

The component uses only semantic tokens such as `--ch-color-surface`, `--ch-color-text` and `--ch-color-primary`. It follows `data-ch-theme="light"` and `data-ch-theme="dark"` automatically. It also supports the legacy `data-theme` attribute used by Quarter27.
