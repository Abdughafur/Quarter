# Checkbox

Custom checkbox with a hidden native input, keyboard focus ring, checked, indeterminate and disabled states.

## Files

- `checkbox.css` — base structure, states and local tokens.
- `checkbox.variants.css` — variants and sizes.
- `example.html` — working HTML example.
- `README.md` — this document.

## Quick start

```html
<fieldset class="ch-fieldset">
  <legend class="ch-field__label">Notifications</legend>
  <div class="ch-checkbox-group">
    <label class="ch-checkbox">
      <input class="ch-checkbox__input" type="checkbox" checked />
      <span class="ch-checkbox__box" aria-hidden="true"></span>
      <span class="ch-checkbox__label">Grade reminders<span class="ch-checkbox__description">Show a reminder before the term ends.</span></span>
    </label>
    <label class="ch-checkbox">
      <input class="ch-checkbox__input" type="checkbox" />
      <span class="ch-checkbox__box" aria-hidden="true"></span>
      <span class="ch-checkbox__label">Weekly summary</span>
    </label>
    <label class="ch-checkbox">
      <input class="ch-checkbox__input" type="checkbox" disabled />
      <span class="ch-checkbox__box" aria-hidden="true"></span>
      <span class="ch-checkbox__label">Disabled option</span>
    </label>
  </div>
</fieldset>
```

## Classes

| Class | Role |
|---|---|
| `.ch-checkbox` | Label wrapper. Clicking the label toggles the input. |
| `.ch-checkbox__input` | Native checkbox, visually hidden but focusable. |
| `.ch-checkbox__box` | Painted box. Decorative, hidden from assistive tech. |
| `.ch-checkbox__label` | Text label. |
| `.ch-checkbox__description` | Optional muted secondary text. |

## Variants

| Class | Result |
|---|---|
| `.ch-checkbox-group` | Vertical list of checkboxes. |
| `.ch-checkbox-group--inline` | Wrapping horizontal list. |

## Sizes

| Class | Size |
|---|---|
| `.ch-checkbox--sm` | Smaller box and text. |
| `(default)` | 22px box. |
| `.ch-checkbox--lg` | 26px box. |

## States

- Unchecked, checked and indeterminate (`input.indeterminate = true`).
- Hover: brand border on the box.
- Focus-visible: outline on the painted box.
- Disabled: reduced opacity, muted label and `not-allowed` cursor.

## Accessibility

- Keep the native checkbox in the DOM. Never remove it.
- Wrap the input and label text in one `<label>` so the hit area is large.
- Do not use a checkbox for an action that takes effect immediately; use `ch-switch` instead.
- Add `aria-describedby` when you render `.ch-checkbox__description`.

## Customization

Override these local custom properties on the component to change one instance. Override the global tokens in `foundations/themes/` to theme every instance.

| Token | Default | Purpose |
|---|---|---|
| `--ch-color-primary` | `theme value` | Checked fill color. |
| `--ch-radius-sm` | `0.75rem` | Related radius token. |

```css
.ch-checkbox__box {
  width: 1.5rem;
  height: 1.5rem;
  border-radius: 0.55rem;
}
```

## Theming

The component uses only semantic tokens such as `--ch-color-surface`, `--ch-color-text` and `--ch-color-primary`. It follows `data-ch-theme="light"` and `data-ch-theme="dark"` automatically. It also supports the legacy `data-theme` attribute used by Quarter27.

## Usage notes

The `:has()` rule for the disabled label is progressive enhancement. Older browsers still show the dimmed box and block the input.
