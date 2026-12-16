# Forms pattern

Layout helper for a complete form. It composes the public field controls instead of restyling them.

## Files

- `forms.css` — form layout classes.
- `example.html` — full form example.
- `README.md` — this document.

## Classes

| Class | Role |
|---|---|
| `.ch-form` | Vertical form wrapper with section spacing. |
| `.ch-form__section` | One group of fields. |
| `.ch-fieldset` | Borderless `<fieldset>` used with `<legend>`. |
| `.ch-form-grid` | Two-column field grid; one column at 640px and below. |
| `.ch-form-grid--3` | Three-column field grid. |
| `.ch-form__full` | Spans all grid columns. |
| `.ch-form__actions` | Right-aligned action row. |
| `.ch-form__hint` | Muted helper line for the whole form. |

## Quick start

Load the form pattern plus the components it uses: `input`, `select`, `textarea`, `checkbox`, `button`.

```html
<form class="ch-form">
  <div class="ch-form-grid">
    <div class="ch-field">
      <label class="ch-field__label" for="name">Full name</label>
      <input class="ch-input" id="name" type="text" />
    </div>
    <div class="ch-field">
      <label class="ch-field__label" for="school">School</label>
      <div class="ch-select-wrap">
        <select class="ch-select" id="school"><option>School 12</option></select>
      </div>
    </div>
  </div>
  <button class="ch-button" type="submit">Save</button>
</form>
```

See `example.html` for a complete working form.

## Accessibility

- Wrap related controls in `<fieldset>` and `<legend>`.
- Keep the submit button last in DOM order.
- Show errors next to the field with `aria-describedby` and `aria-invalid`.
- The two-column grid stacks automatically on small screens.

## Customization

Override spacing tokens on the form: `--ch-space-4` between grid cells, or add your own class to change `gap` on `.ch-form`.
