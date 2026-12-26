# Modal

Overlay dialog with header, scrollable body and footer actions. Opens with `:target` or the `.is-open` class; JavaScript toggles the state.

## Files

- `modal.css` — base structure, states and local tokens.
- `modal.variants.css` — variants and sizes.
- `example.html` — working HTML example.
- `README.md` — this document.

## Quick start

```html
<div class="ch-cluster">
  <a class="ch-button" href="#ch-modal-demo">Open modal</a>
  <a class="ch-button ch-button--ghost" href="#!">Close any modal (target reset)</a>
</div>
<div class="ch-modal" id="ch-modal-demo" role="dialog" aria-modal="true" aria-labelledby="ch-modal-demo-title">
  <div class="ch-modal__dialog">
    <div class="ch-modal__header">
      <div>
        <h2 class="ch-modal__title" id="ch-modal-demo-title">Delete note?</h2>
        <p class="ch-modal__description">This action cannot be undone.</p>
      </div>
      <a class="ch-modal__close" href="#!" aria-label="Close dialog">×</a>
    </div>
    <div class="ch-modal__body">
      <p>The note will be removed from this device. Export a backup first if you need a copy.</p>
    </div>
    <div class="ch-modal__footer">
      <a class="ch-button ch-button--secondary" href="#!">Cancel</a>
      <a class="ch-button ch-button--danger" href="#!">Delete note</a>
    </div>
  </div>
</div>
```

## Classes

| Class | Role |
|---|---|
| `.ch-modal` | Fixed overlay. Add `id` and open it with `:target` or `.is-open`. |
| `.ch-modal__dialog` | Dialog surface inside the overlay. |
| `.ch-modal__header` | Title row with close control. |
| `.ch-modal__title` | Dialog heading, linked by `aria-labelledby`. |
| `.ch-modal__description` | Optional supporting line under the title. |
| `.ch-modal__close` | Close control. Use a `<button>` or an `<a href="#!">`. |
| `.ch-modal__body` | Scrollable content area. |
| `.ch-modal__footer` | Action row aligned to the end. |

## Variants

| Class | Result |
|---|---|
| `.ch-modal--sm` | 22rem max width. |
| `(default)` | 30rem max width. |
| `.ch-modal--lg` | 44rem max width. |
| `.ch-modal--xl` | 56rem max width. |
| `.ch-modal--center` | Centered vertically on all screens. |
| `.ch-modal--sheet` | Bottom sheet corners on mobile. |

## States

- Closed: no `:target` and no `.is-open`; the overlay is `display: none`.
- Open: add the `is-open` class or link to the modal `id` (`:target`).
- Hidden: the `hidden` attribute always hides the overlay.
- Animation: fade overlay and rise dialog; disabled by reduced-motion rules.

## Responsive behavior

On screens up to 640px the dialog sits at the bottom edge with safe-area padding; on larger screens it centers vertically.

## Accessibility

- Set `role="dialog"` and `aria-modal="true"` on the overlay, and link the title with `aria-labelledby`.
- Move focus into the dialog when it opens, trap focus inside, and return focus to the trigger on close.
- Close on Escape and on overlay click. The CSS does not implement focus management; add a small script or use the native `ch-dialog`.
- Use the `hidden` attribute or `.is-open`; do not rely on animation alone.

## Customization

Override these local custom properties on the component to change one instance. Override the global tokens in `foundations/themes/` to theme every instance.

| Token | Default | Purpose |
|---|---|---|
| `--ch-radius-modal` | `1.75rem` | Dialog corner radius. |
| `--ch-color-overlay` | `theme value` | Backdrop color. |
| `--ch-blur-md` | `16px` | Backdrop blur radius. |
| `--ch-shadow-xl` | `theme value` | Dialog shadow. |

## Theming

The component uses only semantic tokens such as `--ch-color-surface`, `--ch-color-text` and `--ch-color-primary`. It follows `data-ch-theme="light"` and `data-ch-theme="dark"` automatically. It also supports the legacy `data-theme` attribute used by Quarter27.

## Usage notes

This example opens with `:target` only, so it works without JavaScript. Click Open, then click × or the backdrop link to close. For full keyboard support, prefer `ch-dialog` or add focus trapping.
