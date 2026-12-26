# Grid

Responsive CSS grid for card lists, forms and sidebar layouts.

## Files

- `grid.css` — styles for this primitive.
- `example.html` — working HTML example.
- `README.md` — this document.

## Usage

```html
<div class="ch-grid ch-grid--3">
  <div class="ch-card"><div class="ch-card__body">Cell 1</div></div>
  <div class="ch-card"><div class="ch-card__body">Cell 2</div></div>
  <div class="ch-card"><div class="ch-card__body">Cell 3</div></div>
</div>
<div class="ch-grid ch-grid--auto">
  <div class="ch-card"><div class="ch-card__body">Auto cell A</div></div>
  <div class="ch-card"><div class="ch-card__body">Auto cell B</div></div>
  <div class="ch-card"><div class="ch-card__body">Auto cell C</div></div>
</div>
```

## Classes

`.ch-grid` is the base class. Modifiers:

| Class | Result |
|---|---|
| `.ch-grid--2 / --3 / --4 / --6` | Fixed column counts that stack to one column at 720px and below |
| `.ch-grid--auto` | Auto-fit columns with a 220px minimum |
| `.ch-grid--sidebar / --sidebar-right` | Sidebar column plus main column |

## Customization

| Token | Default | Purpose |
|---|---|---|
| `--ch-grid-columns` | `1` | Column count for fixed grids. |
| `--ch-grid-gap` | `var(--ch-space-4)` | Gap between cells. |
| `--ch-grid-min` | `220px` | Minimum column width for `--auto`. |
| `--ch-grid-aside` | `260px` | Sidebar column width. |

Override these tokens on the element or on `:root` to change the spacing without editing the CSS file.

## Accessibility

Grid changes visual placement only. Keep DOM order and heading order unchanged.

## Theming

The primitive uses semantic color tokens only where needed and follows `data-ch-theme` and `data-theme` automatically.
