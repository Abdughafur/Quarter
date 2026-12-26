# Confirmation pattern

Content layout for a confirmation dialog. It composes the `dialog` (or `modal`) and `button` components.

## Files

- `confirmation.css` — content classes.
- `example.html` — working example inside a native dialog.
- `README.md` — this document.

## Classes

| Class | Role |
|---|---|
| `.ch-confirmation` | Applied next to `.ch-dialog` or `.ch-modal__dialog`; centers content. |
| `.ch-confirmation--danger` | Red icon and accent. |
| `.ch-confirmation--warning` | Amber icon and accent. |
| `.ch-confirmation__icon` | Round icon badge at the top. |
| `.ch-confirmation__title` | Question or action title. |
| `.ch-confirmation__text` | Explanation of what will happen. |
| `.ch-confirmation__detail` | Optional box with extra facts. |
| `.ch-confirmation__actions` | Row of action buttons; stacks on small screens. |

## Quick start

```html
<dialog class="ch-dialog ch-dialog--sm ch-confirmation ch-confirmation--danger" aria-labelledby="confirm-title">
  <div class="ch-dialog__body">
    <span class="ch-confirmation__icon" aria-hidden="true">!</span>
    <h2 class="ch-confirmation__title" id="confirm-title">Delete this note?</h2>
    <p class="ch-confirmation__text">This action cannot be undone.</p>
  </div>
  <form method="dialog" class="ch-dialog__footer">
    <div class="ch-confirmation__actions">
      <button class="ch-button ch-button--secondary" value="cancel">Cancel</button>
      <button class="ch-button ch-button--danger" value="confirm">Delete note</button>
    </div>
  </form>
</dialog>
```

## Accessibility

- The title names the dialog through `aria-labelledby`.
- Focus the safe action (Cancel) by default.
- Use clear button labels that name the action ("Delete note"), not just "Yes".
- Use `method="dialog"` forms so Cancel and confirm buttons close the native dialog.

## Customization

Change the accent with `--ch-confirmation-accent` and `--ch-confirmation-accent-soft` on `.ch-confirmation`.
