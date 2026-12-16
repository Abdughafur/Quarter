# Tooltip

CSS-only hint bubble driven by a `data-ch-tooltip` attribute. Shows on hover and keyboard focus.

## Files

- `tooltip.css` — base structure, states and local tokens.
- `tooltip.variants.css` — variants and sizes.
- `example.html` — working HTML example.
- `README.md` — this document.

## Quick start

```html
<div class="ch-cluster ch-cluster--lg" style="padding-top: 3rem; padding-bottom: 3rem">
  <button class="ch-button ch-button--secondary" type="button" data-ch-tooltip="Top tooltip" aria-label="Top tooltip">Top</button>
  <button class="ch-button ch-button--secondary" type="button" data-ch-tooltip="Bottom tooltip" data-ch-tooltip-pos="bottom" aria-label="Bottom tooltip">Bottom</button>
  <button class="ch-button ch-button--secondary" type="button" data-ch-tooltip="Left tooltip" data-ch-tooltip-pos="left" aria-label="Left tooltip">Left</button>
  <button class="ch-button ch-button--secondary" type="button" data-ch-tooltip="Right tooltip" data-ch-tooltip-pos="right" aria-label="Right tooltip">Right</button>
</div>
```

## Classes

| Class | Role |
|---|---|
| `[data-ch-tooltip]` | Trigger attribute. Its value is the tooltip text. |
| `[data-ch-tooltip-pos]` | Optional position: `top` (default), `bottom`, `left`, `right`. |

## Variants

| Class | Result |
|---|---|
| `data-ch-tooltip-pos="top"` | Bubble above the trigger (default). |
| `data-ch-tooltip-pos="bottom"` | Bubble below the trigger. |
| `data-ch-tooltip-pos="left"` | Bubble to the left. |
| `data-ch-tooltip-pos="right"` | Bubble to the right. |

## States

- Hidden by default.
- Visible on pointer hover and on keyboard `:focus-visible`.
- No JavaScript state; the attribute holds the text.

## Responsive behavior

Tooltips appear on hover and focus. Touch devices do not have hover, so keep the same information available in the visible label or a help text.

## Accessibility

- CSS-generated tooltip text is not reliably announced by screen readers. Add `aria-label` or `aria-describedby` with the same text.
- Trigger tooltips from focusable elements only. Do not attach them to plain text or icons without a control.
- Keep tooltip text short and do not put links or buttons inside it.

## Customization

Override these local custom properties on the component to change one instance. Override the global tokens in `foundations/themes/` to theme every instance.

| Token | Default | Purpose |
|---|---|---|
| `--ch-radius-xs` | `0.5rem` | Bubble radius. |
| `--ch-color-text` | `theme value` | Bubble background. |
| `--ch-color-bg` | `theme value` | Bubble text color. |

## Theming

The component uses only semantic tokens such as `--ch-color-surface`, `--ch-color-text` and `--ch-color-primary`. It follows `data-ch-theme="light"` and `data-ch-theme="dark"` automatically. It also supports the legacy `data-theme` attribute used by Quarter27.
