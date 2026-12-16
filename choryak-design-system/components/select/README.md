# Select

Native select control styled to match the input component, with a custom chevron.

## Files

- `select.css` — base structure, states and local tokens.
- `select.variants.css` — variants and sizes.
- `example.html` — working HTML example.
- `README.md` — this document.

## Quick start

```html
<div class="ch-field">
  <label class="ch-field__label" for="ch-select-school">School</label>
  <div class="ch-select-wrap">
    <select class="ch-select" id="ch-select-school">
      <option value="">Choose a school</option>
      <option value="7">School 7</option>
      <option value="12" selected>School 12</option>
    </select>
  </div>
  <p class="ch-field__hint">You can change this later in Settings.</p>
</div>
<div class="ch-field">
  <label class="ch-field__label" for="ch-select-size">Small select</label>
  <div class="ch-select-wrap">
    <select class="ch-select ch-select--sm" id="ch-select-size">
      <option>Term 1</option>
      <option>Term 2</option>
    </select>
  </div>
</div>
<div class="ch-field">
  <label class="ch-field__label" for="ch-select-disabled">Disabled</label>
  <div class="ch-select-wrap">
    <select class="ch-select" id="ch-select-disabled" disabled>
      <option>Locked option</option>
    </select>
  </div>
</div>
```

## Classes

| Class | Role |
|---|---|
| `.ch-select-wrap` | Positioning wrapper that draws the chevron. |
| `.ch-select` | The native `<select>` element. |

## Sizes

| Class | Size |
|---|---|
| `.ch-select--sm` | 36px min-height. |
| `(default)` | 44px min-height. |
| `.ch-select--lg` | 52px min-height. |

## States

- Default, hover and focus states match the input component.
- Invalid via `aria-invalid="true"`.
- Disabled uses an inset surface.

## Responsive behavior

The select fills its container width. On small screens keep labels above the control.

## Accessibility

- Use a real `<select>` with a `<label>` so native keyboard and mobile pickers work.
- Place the first option as a placeholder (`value=""`) when no value is selected yet.
- Use `aria-invalid` and `aria-describedby` for validation messages.

## Customization

Override these local custom properties on the component to change one instance. Override the global tokens in `foundations/themes/` to theme every instance.

| Token | Default | Purpose |
|---|---|---|
| `--ch-radius-control` | `1rem` | Corner radius. |
| `--ch-space-10` | `2.5rem` | Right padding reserved for the chevron. |

## Theming

The component uses only semantic tokens such as `--ch-color-surface`, `--ch-color-text` and `--ch-color-primary`. It follows `data-ch-theme="light"` and `data-ch-theme="dark"` automatically. It also supports the legacy `data-theme` attribute used by Quarter27.
