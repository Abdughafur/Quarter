# Pagination

Page navigation with links, previous and next controls, current page and ellipsis.

## Files

- `pagination.css` — base structure, states and local tokens.
- `pagination.variants.css` — variants and sizes.
- `example.html` — working HTML example.
- `README.md` — this document.

## Quick start

```html
<nav class="ch-pagination" aria-label="Results pages">
  <ul class="ch-pagination__list">
    <li><a class="ch-pagination__link" href="#pagination" aria-label="Previous page" aria-disabled="true">←</a></li>
    <li><a class="ch-pagination__link" href="#pagination" aria-current="page">1</a></li>
    <li><a class="ch-pagination__link" href="#pagination">2</a></li>
    <li><a class="ch-pagination__link" href="#pagination">3</a></li>
    <li><span class="ch-pagination__ellipsis" aria-hidden="true">…</span></li>
    <li><a class="ch-pagination__link" href="#pagination">12</a></li>
    <li><a class="ch-pagination__link" href="#pagination" aria-label="Next page">→</a></li>
  </ul>
</nav>
```

## Classes

| Class | Role |
|---|---|
| `.ch-pagination` | Navigation wrapper. Use `<nav aria-label="Pagination">`. |
| `.ch-pagination__list` | List of page items. |
| `.ch-pagination__link` | Page link or button. Use `aria-current="page"` on the current page. |
| `.ch-pagination__ellipsis` | Non-interactive gap marker (…). |

## Variants

| Class | Result |
|---|---|
| `.ch-pagination--start` | Align to the start. |
| `.ch-pagination--end` | Align to the end. |

## Sizes

| Class | Size |
|---|---|
| `.ch-pagination--sm` | 30px controls. |
| `(default)` | 36px controls. |
| `.ch-pagination--lg` | 44px controls. |

## States

- Current page: `aria-current="page"` or `.is-active`.
- Hover: stronger border and soft background.
- Focus-visible: outline.
- Disabled previous or next: `aria-disabled="true"`.

## Responsive behavior

Controls wrap onto the next line when space is limited. Hide middle page numbers on tiny screens with a media query in your own CSS if needed.

## Accessibility

- Wrap in `<nav aria-label="Pagination">` so screen-reader users can find it.
- Mark the current page with `aria-current="page"`.
- Use links for page URLs and buttons only when navigation happens without a URL.
- Give previous and next controls accessible labels such as "Previous page".

## Customization

Override these local custom properties on the component to change one instance. Override the global tokens in `foundations/themes/` to theme every instance.

| Token | Default | Purpose |
|---|---|---|
| `--ch-radius-sm` | `0.75rem` | Control radius. |
| `--ch-color-primary` | `theme value` | Current page fill. |

## Theming

The component uses only semantic tokens such as `--ch-color-surface`, `--ch-color-text` and `--ch-color-primary`. It follows `data-ch-theme="light"` and `data-ch-theme="dark"` automatically. It also supports the legacy `data-theme` attribute used by Quarter27.
