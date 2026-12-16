# Input

Single-line text field with label, hint, error message and native states.

## Files

- `input.css` — base structure, states and local tokens.
- `input.variants.css` — variants and sizes.
- `example.html` — working HTML example.
- `README.md` — this document.

## Quick start

```html
<div class="ch-field">
  <label class="ch-field__label" for="ch-input-name">Full name</label>
  <input class="ch-input" id="ch-input-name" type="text" placeholder="Abdughafur Khujzoda" />
  <p class="ch-field__hint">Use the name shown in your documents.</p>
</div>
<div class="ch-field">
  <label class="ch-field__label" for="ch-input-email">Email <span class="ch-field__optional">(optional)</span></label>
  <input class="ch-input" id="ch-input-email" type="email" placeholder="name@example.com" />
</div>
<div class="ch-field">
  <label class="ch-field__label" for="ch-input-school">School number</label>
  <input class="ch-input" id="ch-input-school" type="text" value="12a" aria-invalid="true" aria-describedby="ch-input-school-error" />
  <p class="ch-field__error" id="ch-input-school-error">Use digits only.</p>
</div>
<div class="ch-field">
  <label class="ch-field__label" for="ch-input-disabled">Disabled</label>
  <input class="ch-input" id="ch-input-disabled" type="text" value="Read-only value" disabled />
</div>
```

## Classes

| Class | Role |
|---|---|
| `.ch-field` | Wrapper that stacks label, control, hint and error. |
| `.ch-field__label` | Visible label linked to the control with `for` / `id`. |
| `.ch-field__optional` | Muted suffix for optional fields. |
| `.ch-field__hint` | Helper text shown below the control. |
| `.ch-field__error` | Error text. Hidden automatically when empty. |
| `.ch-input` | The text input itself. |

## Sizes

| Class | Size |
|---|---|
| `.ch-input--sm` | 36px min-height. |
| `(default)` | 44px min-height. |
| `.ch-input--lg` | 52px min-height, larger radius. |
| `.ch-input--pill` | Fully rounded capsule. |

## States

- Default and placeholder.
- Hover: stronger border.
- Focus / focus-visible: brand border and soft focus ring.
- Invalid: `aria-invalid="true"` turns the border and ring red.
- Disabled: muted surface and `not-allowed` cursor.
- Read-only: inset surface.

## Accessibility

- Always connect a visible `<label>` with `for` and `id`. Do not use placeholder as a label.
- Add `aria-describedby` pointing to the hint or error element when present.
- Set `aria-invalid="true"` on invalid controls and show a specific error message.
- Use the correct `type` and `inputmode` so mobile keyboards match the data.

## Customization

Override these local custom properties on the component to change one instance. Override the global tokens in `foundations/themes/` to theme every instance.

| Token | Default | Purpose |
|---|---|---|
| `--ch-color-input-bg` | `theme value` | Background source token. |
| `--ch-color-input-border` | `theme value` | Resting border color. |
| `--ch-radius-control` | `1rem` | Corner radius. |

```css
.ch-input {
  min-height: 3rem;
  border-radius: var(--ch-radius-lg);
  font-weight: var(--ch-weight-medium);
}
```

## Theming

The component uses only semantic tokens such as `--ch-color-surface`, `--ch-color-text` and `--ch-color-primary`. It follows `data-ch-theme="light"` and `data-ch-theme="dark"` automatically. It also supports the legacy `data-theme` attribute used by Quarter27.
