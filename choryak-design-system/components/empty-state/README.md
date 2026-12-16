# Empty state

Friendly placeholder for empty lists, search results and first-run screens, with optional icon, title, text and actions.

## Files

- `empty-state.css` — base structure, states and local tokens.
- `empty-state.variants.css` — variants and sizes.
- `example.html` — working HTML example.
- `README.md` — this document.

## Quick start

```html
<div class="ch-empty-state ch-empty-state--card">
  <span class="ch-empty-state__icon" aria-hidden="true">✎</span>
  <h2 class="ch-empty-state__title">No grades yet</h2>
  <p class="ch-empty-state__description">Enter the first grade with the keypad. The quarter result will appear here.</p>
  <div class="ch-empty-state__actions">
    <button class="ch-button" type="button">Add grade</button>
    <button class="ch-button ch-button--ghost" type="button">How it works</button>
  </div>
</div>
<div class="ch-empty-state ch-empty-state--compact ch-empty-state--inline">
  <span class="ch-empty-state__icon ch-empty-state--brand" aria-hidden="true">✓</span>
  <div>
    <h3 class="ch-empty-state__title">All tasks done</h3>
    <p class="ch-empty-state__description">Nothing needs your attention today.</p>
  </div>
  <div class="ch-empty-state__actions">
    <button class="ch-button ch-button--sm ch-button--secondary" type="button">View archive</button>
  </div>
</div>
```

## Classes

| Class | Role |
|---|---|
| `.ch-empty-state` | Centered empty state block. |
| `.ch-empty-state__icon` | Illustration or icon box. Can contain an `<img>` or inline SVG. |
| `.ch-empty-state__title` | Short heading, usually an `<h3>`. |
| `.ch-empty-state__description` | One or two lines that explain what to do next. |
| `.ch-empty-state__actions` | Row of buttons or links. |

## Variants

| Class | Result |
|---|---|
| `.ch-empty-state--compact` | Smaller icon and padding for dense panels. |
| `.ch-empty-state--card` | Dashed border and surface background. |
| `.ch-empty-state--inline` | Horizontal layout on desktop, centered on mobile. |
| `.ch-empty-state--brand` | Brand gradient icon background. |

## States

- Static element. Hide it when content arrives and show the list instead.
- Actions wrap on narrow screens.

## Responsive behavior

The inline variant becomes vertical at 640px and below.

## Accessibility

- Use a heading for `.ch-empty-state__title` that fits the page outline.
- Mark decorative illustrations with `alt=""` and `aria-hidden="true"`.
- Give the user a clear next step with one primary action.
- If the empty state appears after a search or filter, announce the result count in a polite live region.

## Customization

Override these local custom properties on the component to change one instance. Override the global tokens in `foundations/themes/` to theme every instance.

| Token | Default | Purpose |
|---|---|---|
| `--ch-radius-card` | `1.625rem` | Card variant radius. |
| `--ch-color-primary-soft` | `theme value` | Icon background. |

## Theming

The component uses only semantic tokens such as `--ch-color-surface`, `--ch-color-text` and `--ch-color-primary`. It follows `data-ch-theme="light"` and `data-ch-theme="dark"` automatically. It also supports the legacy `data-theme` attribute used by Quarter27.

## Usage notes

Quarter27 adds `.ch-empty-state` to its existing `.empty` containers. The legacy page rules set the final row layout, border and spacing.
