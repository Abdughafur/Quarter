# Divider

Horizontal or vertical separator with an optional text label.

## Files

- `divider.css` — styles for this primitive.
- `example.html` — working HTML example.
- `README.md` — this document.

## Usage

```html
<p>Section one</p>
<hr class="ch-divider" />
<p>Section two</p>
<div class="ch-divider ch-divider--labelled" role="separator"><span>or</span></div>
<p class="ch-cluster">
  <span>Left</span>
  <span class="ch-divider ch-divider--vertical" aria-hidden="true"></span>
  <span>Right</span>
</p>
```

## Classes

`.ch-divider` is the base class. Modifiers:

| Class | Result |
|---|---|
| `.ch-divider--vertical` | Vertical separator inside a flex row |
| `.ch-divider--strong` | Stronger border color |
| `.ch-divider--labelled` | Horizontal line with a text label in the middle |

## Customization

| Token | Default | Purpose |
|---|---|---|
| `--ch-divider-space` | `var(--ch-space-4)` | Space around the divider. |

Override these tokens on the element or on `:root` to change the spacing without editing the CSS file.

## Accessibility

Use `<hr>` for a thematic break. Decorative separators can be a `<div aria-hidden="true">`.

## Theming

The primitive uses semantic color tokens only where needed and follows `data-ch-theme` and `data-theme` automatically.
