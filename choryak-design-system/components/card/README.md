# Card

Rounded surface for one group of related content. Supports header, body, footer, media and interactive states.

## Files

- `card.css` — base structure, states and local tokens.
- `card.variants.css` — variants and sizes.
- `example.html` — working HTML example.
- `README.md` — this document.

## Quick start

```html
<article class="ch-card">
  <header class="ch-card__header">
    <div class="ch-card__heading">
      <h2 class="ch-card__title">Quarter result</h2>
      <p class="ch-card__description">Average of all entered grades.</p>
    </div>
    <span class="ch-badge ch-badge--success">Ready</span>
  </header>
  <div class="ch-card__body">
    <p class="ch-text-3xl ch-font-black">4.62</p>
  </div>
  <footer class="ch-card__footer">
    <button class="ch-button ch-button--sm" type="button">Open details</button>
    <button class="ch-button ch-button--sm ch-button--ghost" type="button">Dismiss</button>
  </footer>
</article>
<div class="ch-grid ch-grid--auto">
  <div class="ch-card ch-card--interactive ch-card--sm">
    <div class="ch-card__body">Interactive small card</div>
  </div>
  <div class="ch-card ch-card--outline ch-card--sm">
    <div class="ch-card__body">Outline card</div>
  </div>
  <div class="ch-card ch-card--brand ch-card--sm">
    <div class="ch-card__body">Brand card</div>
  </div>
</div>
```

## Classes

| Class | Role |
|---|---|
| `.ch-card` | Base card surface. |
| `.ch-card__header` | Top row with title group and optional action. |
| `.ch-card__heading` | Column that stacks title and description. |
| `.ch-card__title` | Card heading, usually an `<h3>`. |
| `.ch-card__description` | Short muted supporting text. |
| `.ch-card__body` | Main content area. |
| `.ch-card__footer` | Bottom action row with a subtle top border. |
| `.ch-card__media` | Full-width image or media at the top of the card. |

## Variants

| Class | Result |
|---|---|
| `.ch-card--interactive` | Lifts slightly on hover; use when the whole card is clickable. |
| `.ch-card--flat` | No shadow. |
| `.ch-card--outline` | Transparent fill with a border. |
| `.ch-card--brand` | Brand-blue gradient with white text. |
| `.ch-card--stretch` | Fills the height of a grid cell. |

## Sizes

| Class | Size |
|---|---|
| `.ch-card--sm` | Tight padding and smaller title. |
| `(default)` | 16px padding, 26px radius. |
| `.ch-card--lg` | 24px padding and larger title. |

## States

- Default: gradient surface, border and soft shadow.
- Interactive hover: stronger border, larger shadow, 2px lift.
- Focus-within: brand border when a child control has focus.
- Brand variant: inverted content colors.

## Responsive behavior

Cards fill their grid column. Use inside `.ch-grid--auto` for responsive card grids.

## Accessibility

- Use a real heading for `.ch-card__title` so the page outline stays correct.
- When the whole card is a link, wrap the title in the link and stretch it with CSS; do not nest interactive controls inside another button.
- Images need meaningful `alt` text, or `alt=""` when decorative.

## Customization

Override these local custom properties on the component to change one instance. Override the global tokens in `foundations/themes/` to theme every instance.

| Token | Default | Purpose |
|---|---|---|
| `--ch-card-padding` | `var(--ch-space-4)` | Inner spacing. |
| `--ch-card-radius` | `var(--ch-radius-card)` | Corner radius. |
| `--ch-card-bg` | `gradient surface` | Background. |
| `--ch-card-border` | `var(--ch-color-border)` | Border color. |
| `--ch-card-shadow` | `var(--ch-shadow-lg)` | Shadow. |

```css
.ch-card {
  --ch-card-radius: var(--ch-radius-modal);
  --ch-card-padding: var(--ch-space-5);
  --ch-card-border: var(--ch-color-primary-border);
}
```

## Theming

The component uses only semantic tokens such as `--ch-color-surface`, `--ch-color-text` and `--ch-color-primary`. It follows `data-ch-theme="light"` and `data-ch-theme="dark"` automatically. It also supports the legacy `data-theme` attribute used by Quarter27.

## Usage notes

Quarter27 uses `.ch-card` on its legacy `.card` elements. Its page stylesheet sets the final padding and blur to keep the existing look.
