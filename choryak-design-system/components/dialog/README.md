# Dialog

Native `<dialog>` element with a styled backdrop. Use `showModal()` for built-in focus trapping and Escape handling.

## Files

- `dialog.css` — base structure, states and local tokens.
- `dialog.variants.css` — variants and sizes.
- `example.html` — working HTML example.
- `README.md` — this document.

## Quick start

```html
<dialog class="ch-dialog" open aria-labelledby="ch-dialog-demo-title">
  <div class="ch-dialog__header">
    <div>
      <h2 class="ch-dialog__title" id="ch-dialog-demo-title">Restore backup</h2>
      <p class="ch-dialog__description">Choose how to apply the saved data.</p>
    </div>
    <form method="dialog">
      <button class="ch-dialog__close" aria-label="Close dialog">×</button>
    </form>
  </div>
  <div class="ch-dialog__body">
    <p>Merge keeps current records and adds missing ones. Replace removes current records first.</p>
  </div>
  <form method="dialog" class="ch-dialog__footer">
    <button class="ch-button ch-button--secondary" value="cancel">Cancel</button>
    <button class="ch-button ch-button--secondary" value="merge">Merge</button>
    <button class="ch-button ch-button--danger" value="replace">Replace</button>
  </form>
</dialog>
```

## Classes

| Class | Role |
|---|---|
| `.ch-dialog` | Native `<dialog>` element. Open with `showModal()` or the `open` attribute. |
| `.ch-dialog__header` | Title row. |
| `.ch-dialog__title` | Dialog heading. |
| `.ch-dialog__description` | Muted supporting text. |
| `.ch-dialog__body` | Main content. |
| `.ch-dialog__footer` | Action row. |
| `.ch-dialog__close` | Optional close button in the header. |

## Variants

| Class | Result |
|---|---|
| `.ch-dialog--sm` | 22rem max width. |
| `(default)` | 30rem max width. |
| `.ch-dialog--lg` | 44rem max width. |
| `.ch-dialog--xl` | 56rem max width. |
| `.ch-dialog--full` | Nearly full-screen dialog. |

## States

- Closed: no `open` attribute, `display: none`.
- Open (modal): `dialog.showModal()` shows the dialog over `::backdrop` and traps focus.
- Open (non-modal): the `open` attribute shows it in the page flow, as in the example.
- Backdrop: overlay color plus blur from the theme.

## Responsive behavior

The dialog fills the viewport width up to its max width. Its height is limited to the viewport minus 2rem with internal scrolling.

## Accessibility

- Call `dialog.showModal()` from a trigger button. The browser handles focus trapping, Escape and inert background content.
- Label the dialog with `aria-labelledby` pointing at `.ch-dialog__title` and optionally `aria-describedby`.
- Close buttons inside a `<form method="dialog">` close the dialog without JavaScript.
- Return focus to the trigger after close (`dialog.returnValue` helps identify the chosen action).

## Customization

Override these local custom properties on the component to change one instance. Override the global tokens in `foundations/themes/` to theme every instance.

| Token | Default | Purpose |
|---|---|---|
| `--ch-radius-modal` | `1.75rem` | Corner radius. |
| `--ch-color-overlay` | `theme value` | Backdrop color. |

## Theming

The component uses only semantic tokens such as `--ch-color-surface`, `--ch-color-text` and `--ch-color-primary`. It follows `data-ch-theme="light"` and `data-ch-theme="dark"` automatically. It also supports the legacy `data-theme` attribute used by Quarter27.
