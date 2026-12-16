# Date picker

Text input paired with a calendar panel. The panel opens on focus-within or when `.is-open` is added.

## Files

- `date-picker.css` — base structure, states and local tokens.
- `example.html` — working HTML example.
- `README.md` — this document.

## Quick start

```html
<div class="ch-date-picker is-open">
  <label class="ch-field__label" for="ch-date-picker-demo">Exam date</label>
  <div class="ch-date-picker__control">
    <input class="ch-input" id="ch-date-picker-demo" type="text" value="2026-01-15" placeholder="YYYY-MM-DD" aria-haspopup="dialog" aria-expanded="true" />
    <button class="ch-date-picker__toggle" type="button" aria-label="Open calendar">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M8 3v4M16 3v4M3 10h18"/></svg>
    </button>
  </div>
  <div class="ch-date-picker__panel">
    <div class="ch-calendar ch-calendar--compact">
      <div class="ch-calendar__header">
        <h2 class="ch-calendar__title">January 2026</h2>
        <div class="ch-calendar__nav">
          <button class="ch-calendar__nav-button" type="button" aria-label="Previous month">‹</button>
          <button class="ch-calendar__nav-button" type="button" aria-label="Next month">›</button>
        </div>
      </div>
      <div class="ch-calendar__weekdays" aria-hidden="true">
        <span class="ch-calendar__weekday">Mo</span><span class="ch-calendar__weekday">Tu</span><span class="ch-calendar__weekday">We</span><span class="ch-calendar__weekday">Th</span><span class="ch-calendar__weekday">Fr</span><span class="ch-calendar__weekday">Sa</span><span class="ch-calendar__weekday">Su</span>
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
      </div>
      <div class="ch-calendar__footer">Selected: 15 January 2026</div>
    </div>
  </div>
</div>
```

## Classes

| Class | Role |
|---|---|
| `.ch-date-picker` | Root wrapper. Add `.is-open` to pin the panel open. |
| `.ch-date-picker__control` | Positions the toggle button over the input. |
| `.ch-date-picker__toggle` | Calendar icon button next to the input. Add `aria-label`. |
| `.ch-date-picker__panel` | Floating panel that holds a `.ch-calendar`. |
| `.ch-date-picker__actions` | Optional row for Clear and Apply buttons. |

## States

- Closed: panel is hidden.
- Open: focus within the wrapper (keyboard or mouse) or `.is-open`.
- Selected day: comes from `.ch-calendar` states.
- Disabled: use the `disabled` attribute on the input and toggle.

## Responsive behavior

The panel is capped to the viewport width minus 2rem and stays inside the wrapper. Use it inside forms with enough surrounding space.

## Accessibility

- Connect the label to the input; the toggle button needs `aria-label="Open calendar"` and `aria-expanded`.
- Use the calendar component's ARIA guidance for the day grid.
- Keep a plain date format hint such as `YYYY-MM-DD` in the label or placeholder.
- Close the panel on Escape and after a date is chosen when you add JavaScript.

## Customization

Override these local custom properties on the component to change one instance. Override the global tokens in `foundations/themes/` to theme every instance.

| Token | Default | Purpose |
|---|---|---|
| `--ch-radius-card` | `1.625rem` | Panel corner radius. |
| `--ch-shadow-lg` | `0 24px 60px rgba(15, 23, 42, 0.08)` | Panel shadow. |

## Theming

The component uses only semantic tokens such as `--ch-color-surface`, `--ch-color-text` and `--ch-color-primary`. It follows `data-ch-theme="light"` and `data-ch-theme="dark"` automatically. It also supports the legacy `data-theme` attribute used by Quarter27.

## Usage notes

This example uses the `:focus-within` rule plus `.is-open` so the calendar is visible right away. In production, toggle `.is-open` and `aria-expanded` from a script and close the panel after selection.
