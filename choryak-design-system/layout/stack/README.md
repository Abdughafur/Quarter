# Stack

Vertical flex container that adds one consistent gap between children.

## Files

- `stack.css` — styles for this primitive.
- `example.html` — working HTML example.
- `README.md` — this document.

## Usage

```html
<div class="ch-stack">
  <strong>Default stack</strong>
  <span>First item</span>
  <span>Second item</span>
</div>
<div class="ch-stack ch-stack--sm">
  <strong>Small stack</strong>
  <span>First item</span>
  <span>Second item</span>
</div>
```

## Classes

`.ch-stack` is the base class. Modifiers:

| Class | Result |
|---|---|
| `.ch-stack--xs` | 0.25rem gap |
| `.ch-stack--sm` | 0.5rem gap |
| `(default)` | 1rem gap |
| `.ch-stack--md` | 1rem gap |
| `.ch-stack--lg` | 1.5rem gap |
| `.ch-stack--xl` | 2.5rem gap |

## Customization

| Token | Default | Purpose |
|---|---|---|
| `--ch-stack-gap` | `var(--ch-space-4)` | Gap between children. |

Override these tokens on the element or on `:root` to change the spacing without editing the CSS file.

## Accessibility

Stack preserves DOM order. Use it for headings, paragraphs and form groups.

## Theming

The primitive uses semantic color tokens only where needed and follows `data-ch-theme` and `data-theme` automatically.
