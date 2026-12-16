# Calendar

Month calendar grid with weekday labels, navigation controls, today, selected and disabled days.

## Files

- `calendar.css` — base structure, states and local tokens.
- `calendar.variants.css` — variants and sizes.
- `example.html` — working HTML example.
- `README.md` — this document.

## Quick start

```html
<div class="ch-calendar">
  <div class="ch-calendar__header">
    <h2 class="ch-calendar__title" aria-live="polite">January 2026</h2>
    <div class="ch-calendar__nav">
      <button class="ch-calendar__nav-button" type="button" aria-label="Previous month">‹</button>
      <button class="ch-calendar__nav-button" type="button" aria-label="Next month">›</button>
    </div>
  </div>
  <div class="ch-calendar__weekdays" aria-hidden="true">
    <span class="ch-calendar__weekday">Mon</span>
    <span class="ch-calendar__weekday">Tue</span>
    <span class="ch-calendar__weekday">Wed</span>
    <span class="ch-calendar__weekday">Thu</span>
    <span class="ch-calendar__weekday">Fri</span>
    <span class="ch-calendar__weekday">Sat</span>
    <span class="ch-calendar__weekday">Sun</span>
  </div>
  <div class="ch-calendar__grid" role="grid" aria-label="January 2026">
    <span class="ch-calendar__empty" aria-hidden="true"></span>
    <span class="ch-calendar__empty" aria-hidden="true"></span>
    <span class="ch-calendar__empty" aria-hidden="true"></span>
    <button class="ch-calendar__day" type="button" aria-label="1 January 2026">1</button>
    <button class="ch-calendar__day" type="button" aria-label="2 January 2026">2</button>
    <button class="ch-calendar__day" type="button" aria-label="3 January 2026">3</button>
    <button class="ch-calendar__day" type="button" aria-label="4 January 2026">4</button>
    <button class="ch-calendar__day" type="button" aria-label="5 January 2026">5</button>
    <button class="ch-calendar__day" type="button" aria-label="6 January 2026">6</button>
    <button class="ch-calendar__day" type="button" aria-label="7 January 2026">7</button>
    <button class="ch-calendar__day" type="button" aria-label="8 January 2026">8</button>
    <button class="ch-calendar__day" type="button" aria-label="9 January 2026">9</button>
    <button class="ch-calendar__day" type="button" aria-label="10 January 2026">10</button>
    <button class="ch-calendar__day" type="button" aria-label="11 January 2026">11</button>
    <button class="ch-calendar__day" type="button" aria-label="12 January 2026">12</button>
    <button class="ch-calendar__day" type="button" aria-label="13 January 2026">13</button>
    <button class="ch-calendar__day" type="button" aria-label="14 January 2026">14</button>
    <button class="ch-calendar__day" type="button" aria-label="15 January 2026" aria-selected="true">15</button>
    <button class="ch-calendar__day" type="button" aria-label="16 January 2026" aria-current="date">16</button>
    <button class="ch-calendar__day" type="button" aria-label="17 January 2026">17</button>
    <button class="ch-calendar__day" type="button" aria-label="18 January 2026">18</button>
    <button class="ch-calendar__day" type="button" aria-label="19 January 2026">19</button>
    <button class="ch-calendar__day" type="button" aria-label="20 January 2026">20</button>
    <button class="ch-calendar__day" type="button" aria-label="21 January 2026">21</button>
    <button class="ch-calendar__day" type="button" aria-label="22 January 2026">22</button>
    <button class="ch-calendar__day" type="button" aria-label="23 January 2026">23</button>
    <button class="ch-calendar__day" type="button" aria-label="24 January 2026">24</button>
    <button class="ch-calendar__day" type="button" aria-label="25 January 2026">25</button>
    <button class="ch-calendar__day" type="button" aria-label="26 January 2026">26</button>
    <button class="ch-calendar__day" type="button" aria-label="27 January 2026">27</button>
    <button class="ch-calendar__day" type="button" aria-label="28 January 2026">28</button>
    <button class="ch-calendar__day" type="button" aria-label="29 January 2026">29</button>
    <button class="ch-calendar__day" type="button" aria-label="30 January 2026">30</button>
    <button class="ch-calendar__day" type="button" aria-label="31 January 2026">31</button>
  </div>
</div>
```

## Classes

| Class | Role |
|---|---|
| `.ch-calendar` | Calendar surface. |
| `.ch-calendar__header` | Month title row. |
| `.ch-calendar__title` | Month and year label. |
| `.ch-calendar__nav` | Group for previous and next buttons. |
| `.ch-calendar__nav-button` | Round previous or next button. |
| `.ch-calendar__weekdays` | Seven-column weekday header grid. |
| `.ch-calendar__weekday` | One weekday abbreviation. |
| `.ch-calendar__grid` | Seven-column day grid. |
| `.ch-calendar__day` | Day button. Use `aria-selected`, `aria-current="date"` and `disabled`. |
| `.ch-calendar__empty` | Leading or trailing blank cell. |
| `.ch-calendar__footer` | Optional summary row. |

## Variants

| Class | Result |
|---|---|
| `.ch-calendar--compact` | Smaller cells and padding. |
| `.ch-calendar--wide` | Removes the 26rem max width. |
| `.ch-calendar--flat` | No shadow. |
| `.ch-calendar--brand` | Cyan accent for the selected day. |
| `.ch-calendar__day--in-range` | Marks days inside a selected range. |

## States

- Default day and hover (soft background).
- Today: `aria-current="date"` or `.ch-calendar__day--today` draws a focus ring.
- Selected: `aria-selected="true"` or `.ch-calendar__day--selected` fills brand blue.
- Outside month: `.ch-calendar__day--outside` is dimmed.
- Disabled: `disabled` removes interaction and dims the day.
- Focus-visible: outline around the day.

## Responsive behavior

The grid has seven equal columns and stretches up to 26rem. Use `.ch-calendar--compact` below 360px if days feel tight.

## Accessibility

- Wrap the day buttons in a grid or table with an accessible label for the month.
- Use `aria-current="date"` for today and `aria-selected="true"` for the chosen day (or `aria-pressed`).
- Each day button needs an accessible date, for example `aria-label="15 January 2026"`.
- Implement arrow-key navigation between days and announce month changes with `aria-live="polite"` on `.ch-calendar__title`.

## Customization

Override these local custom properties on the component to change one instance. Override the global tokens in `foundations/themes/` to theme every instance.

| Token | Default | Purpose |
|---|---|---|
| `--ch-calendar-cell` | `2.375rem` | Minimum day cell height. |
| `--ch-radius-card` | `1.625rem` | Calendar corner radius. |
| `--ch-color-primary` | `theme value` | Selected day fill. |

## Theming

The component uses only semantic tokens such as `--ch-color-surface`, `--ch-color-text` and `--ch-color-primary`. It follows `data-ch-theme="light"` and `data-ch-theme="dark"` automatically. It also supports the legacy `data-theme` attribute used by Quarter27.
