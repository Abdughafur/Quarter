# Spinner

Small rotating indicator for short loading states and busy buttons.

## Files

- `spinner.css` — base structure, states and local tokens.
- `spinner.variants.css` — variants and sizes.
- `example.html` — working HTML example.
- `README.md` — this document.

## Quick start

```html
<div class="ch-cluster ch-cluster--lg">
  <span class="ch-spinner ch-spinner--sm" role="status" aria-label="Loading"></span>
  <span class="ch-spinner" role="status" aria-label="Loading"></span>
  <span class="ch-spinner ch-spinner--lg ch-spinner--success" role="status" aria-label="Saving"></span>
  <span class="ch-spinner ch-spinner--lg ch-spinner--danger" role="status" aria-label="Error"></span>
</div>
<p class="ch-cluster">
  <span class="ch-spinner ch-spinner--sm" aria-hidden="true"></span>
  <span class="ch-spinner-label">Loading classes...</span>
</p>
<p class="ch-cluster">
  <button class="ch-button ch-button--secondary" type="button" aria-busy="true">Saving</button>
</p>
```

## Classes

| Class | Role |
|---|---|
| `.ch-spinner` | Rotating ring. Decorative when a visible label or button text is present. |
| `.ch-spinner-label` | Optional text next to the spinner. |

## Variants

| Class | Result |
|---|---|
| `.ch-spinner--success` | Green ring. |
| `.ch-spinner--warning` | Amber ring. |
| `.ch-spinner--danger` | Red ring. |
| `.ch-spinner--current` | Uses the current text color, for use inside buttons. |

## Sizes

| Class | Size |
|---|---|
| `.ch-spinner--sm` | 16px. |
| `(default)` | 24px. |
| `.ch-spinner--lg` | 36px. |
| `.ch-spinner--xl` | 48px. |

## States

- Always animating while present.
- Reduced motion: the global rule slows the animation to near zero; keep the text label so the state is still clear.

## Accessibility

- Add `role="status"` and an accessible name (for example `aria-label="Loading"`) when the spinner is the only indicator.
- Pair the spinner with visible text (`.ch-spinner-label`) whenever possible.
- Buttons already support a loading state through `aria-busy="true"`; prefer that inside buttons.

## Customization

Override these local custom properties on the component to change one instance. Override the global tokens in `foundations/themes/` to theme every instance.

| Token | Default | Purpose |
|---|---|---|
| `--ch-spinner-size` | `1.5rem` | Width and height. |
| `--ch-spinner-width` | `2.5px` | Ring thickness. |
| `--ch-spinner-color` | `var(--ch-color-primary)` | Active arc color. |
| `--ch-spinner-track` | `var(--ch-color-primary-soft)` | Track color. |

## Theming

The component uses only semantic tokens such as `--ch-color-surface`, `--ch-color-text` and `--ch-color-primary`. It follows `data-ch-theme="light"` and `data-ch-theme="dark"` automatically. It also supports the legacy `data-theme` attribute used by Quarter27.
