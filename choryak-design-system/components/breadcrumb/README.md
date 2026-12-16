# Breadcrumb

Hierarchical trail of links that shows where the current page sits.

## Files

- `breadcrumb.css` — base structure, states and local tokens.
- `example.html` — working HTML example.
- `README.md` — this document.

## Quick start

```html
<nav class="ch-breadcrumb" aria-label="Breadcrumb">
  <ol class="ch-breadcrumb__list">
    <li class="ch-breadcrumb__item"><a class="ch-breadcrumb__link" href="#breadcrumb">Home</a></li>
    <li class="ch-breadcrumb__item"><a class="ch-breadcrumb__link" href="#breadcrumb">School 12</a></li>
    <li class="ch-breadcrumb__item"><a class="ch-breadcrumb__link" href="#breadcrumb">Class 7A</a></li>
    <li class="ch-breadcrumb__item"><span class="ch-breadcrumb__current" aria-current="page">Quarter 2 results</span></li>
  </ol>
</nav>
```

## Classes

| Class | Role |
|---|---|
| `.ch-breadcrumb` | Wrapper. Use `<nav aria-label="Breadcrumb">`. |
| `.ch-breadcrumb__list` | Ordered or unordered list of trail items. |
| `.ch-breadcrumb__item` | One trail step. The separator is added automatically. |
| `.ch-breadcrumb__link` | Link to an ancestor page. |
| `.ch-breadcrumb__current` | Current page text with `aria-current="page"`. |

## States

- Link hover: brand color.
- Focus-visible: outline on links.
- Current page: bold text, truncated when long.

## Responsive behavior

Items wrap onto a second line on narrow screens. The current page truncates after 18rem.

## Accessibility

- Use `<nav aria-label="Breadcrumb">` and an ordered list.
- Mark the current page with `aria-current="page"`; render it as plain text, not a link.
- Keep labels short and match the page titles.

## Customization

Override these local custom properties on the component to change one instance. Override the global tokens in `foundations/themes/` to theme every instance.

| Token | Default | Purpose |
|---|---|---|
| `--ch-color-text-muted` | `theme value` | Link color. |
| `--ch-color-primary` | `theme value` | Link hover color. |

## Theming

The component uses only semantic tokens such as `--ch-color-surface`, `--ch-color-text` and `--ch-color-primary`. It follows `data-ch-theme="light"` and `data-ch-theme="dark"` automatically. It also supports the legacy `data-theme` attribute used by Quarter27.
