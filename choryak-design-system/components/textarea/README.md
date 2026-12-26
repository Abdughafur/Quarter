# Textarea

Multi-line text field for notes, descriptions and long messages.

## Files

- `textarea.css` — base structure, states and local tokens.
- `textarea.variants.css` — variants and sizes.
- `example.html` — working HTML example.
- `README.md` — this document.

## Quick start

```html
<div class="ch-field">
  <label class="ch-field__label" for="ch-textarea-note">Lesson note</label>
  <textarea class="ch-textarea" id="ch-textarea-note" placeholder="Write a short note about the lesson..."></textarea>
  <p class="ch-field__hint">Use at least 10 characters for a useful note.</p>
</div>
<div class="ch-field">
  <label class="ch-field__label" for="ch-textarea-small">Small textarea</label>
  <textarea class="ch-textarea ch-textarea--sm" id="ch-textarea-small">Short message</textarea>
</div>
<div class="ch-field">
  <label class="ch-field__label" for="ch-textarea-disabled">Disabled</label>
  <textarea class="ch-textarea" id="ch-textarea-disabled" disabled>This field is locked.</textarea>
</div>
```

## Classes

| Class | Role |
|---|---|
| `.ch-textarea` | Multi-line text control. Use it inside `.ch-field` with a label. |

## Sizes

| Class | Size |
|---|---|
| `.ch-textarea--sm` | Small minimum height. |
| `(default)` | 7.5rem minimum height. |
| `.ch-textarea--lg` | 10rem minimum height. |

## States

- Default, hover and focus states mirror the input component.
- Invalid via `aria-invalid="true"`.
- Disabled and read-only use an inset surface.

## Responsive behavior

The textarea fills the available width and only changes its height with `resize: vertical`.

## Accessibility

- Connect a visible `<label>` with `for` and `id`.
- Do not disable vertical resizing unless the layout requires it.
- Add `aria-describedby` for hints and errors.

## Customization

Override these local custom properties on the component to change one instance. Override the global tokens in `foundations/themes/` to theme every instance.

| Token | Default | Purpose |
|---|---|---|
| `--ch-radius-control` | `1rem` | Corner radius. |
| `--ch-color-input-border` | `theme value` | Resting border color. |

## Theming

The component uses only semantic tokens such as `--ch-color-surface`, `--ch-color-text` and `--ch-color-primary`. It follows `data-ch-theme="light"` and `data-ch-theme="dark"` automatically. It also supports the legacy `data-theme` attribute used by Quarter27.
