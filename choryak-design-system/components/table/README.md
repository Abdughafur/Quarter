# Table

Responsive data table inside a rounded surface with optional caption, numeric columns and compact rows.

## Files

- `table.css` — base structure, states and local tokens.
- `table.variants.css` — variants and sizes.
- `example.html` — working HTML example.
- `README.md` — this document.

## Quick start

```html
<div class="ch-table-wrap">
  <table class="ch-table">
    <caption>Quarter 2 results</caption>
    <thead>
      <tr>
        <th scope="col">Student</th>
        <th scope="col" class="ch-table__num">Regular</th>
        <th scope="col" class="ch-table__num">Exam</th>
        <th scope="col" class="ch-table__num">Quarter</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <th scope="row" class="ch-table__strong">Аҳмадов С.</th>
        <td class="ch-table__num">4.50</td>
        <td class="ch-table__num">5.00</td>
        <td class="ch-table__num ch-table__strong">4.70</td>
      </tr>
      <tr>
        <th scope="row" class="ch-table__strong">Каримова М.</th>
        <td class="ch-table__num">4.20</td>
        <td class="ch-table__num">4.00</td>
        <td class="ch-table__num ch-table__strong">4.12</td>
      </tr>
      <tr>
        <th scope="row" class="ch-table__strong">Саидов Р.</th>
        <td class="ch-table__num">3.80</td>
        <td class="ch-table__num">4.00</td>
        <td class="ch-table__num ch-table__strong">3.88</td>
      </tr>
    </tbody>
  </table>
</div>
<div class="ch-table-wrap ch-table-wrap--plain">
  <table class="ch-table ch-table--compact ch-table--striped">
    <thead>
      <tr><th scope="col">School</th><th scope="col" class="ch-table__num">Classes</th></tr>
    </thead>
    <tbody>
      <tr><td>School 12</td><td class="ch-table__num">8</td></tr>
      <tr><td>School 7</td><td class="ch-table__num">4</td></tr>
    </tbody>
  </table>
</div>
```

## Classes

| Class | Role |
|---|---|
| `.ch-table-wrap` | Scrollable rounded surface around the table. |
| `.ch-table` | The `<table>` element. |
| `.ch-table__num` | Right-aligned numeric cell or header with tabular figures. |
| `.ch-table__strong` | Bold cell text. |
| `.ch-table__muted` | Muted cell text. |

## Variants

| Class | Result |
|---|---|
| `.ch-table--striped` | Alternating row background. |
| `.ch-table--compact` | Tighter cell padding. |
| `.ch-table--lg` | Larger padding and text. |
| `.ch-table-wrap--plain` | Removes outer border, radius and background. |
| `.ch-table--sticky-head` | Sticky header cell inside a scrolling container. |
| `.ch-table--fixed` | Fixed table layout. |

## States

- Row hover: soft surface highlight.
- Sticky header: stays at the top while scrolling.
- Overflow: horizontal scroll on narrow screens.

## Responsive behavior

The wrapper scrolls horizontally when the table is wider than its container. Keep important columns first and avoid hiding data needed on phones.

## Accessibility

- Use `<th scope="col">` for column headers and `<th scope="row">` for row headers.
- Add a `<caption>` or `aria-label` to describe the table.
- Keep the DOM order equal to the visual order. Do not use tables for page layout.
- Use `.ch-table__num` for numeric columns and align the matching header the same way.

## Customization

Override these local custom properties on the component to change one instance. Override the global tokens in `foundations/themes/` to theme every instance.

| Token | Default | Purpose |
|---|---|---|
| `--ch-radius-lg` | `1.25rem` | Outer corner radius. |
| `--ch-color-border` | `theme value` | Header and outer border. |

## Theming

The component uses only semantic tokens such as `--ch-color-surface`, `--ch-color-text` and `--ch-color-primary`. It follows `data-ch-theme="light"` and `data-ch-theme="dark"` automatically. It also supports the legacy `data-theme` attribute used by Quarter27.
