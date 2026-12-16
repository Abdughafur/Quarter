# Cluster

Wrapping row for buttons, badges, chips and toolbar items.

## Files

- `cluster.css` — styles for this primitive.
- `example.html` — working HTML example.
- `README.md` — this document.

## Usage

```html
<div class="ch-cluster">
  <button class="ch-button" type="button">Save</button>
  <button class="ch-button ch-button--secondary" type="button">Cancel</button>
  <span class="ch-badge ch-badge--success">Ready</span>
</div>
<div class="ch-cluster ch-cluster--between">
  <strong>Left group</strong>
  <span class="ch-badge">Right group</span>
</div>
```

## Classes

`.ch-cluster` is the base class. Modifiers:

| Class | Result |
|---|---|
| `.ch-cluster--xs` | 0.25rem gap |
| `.ch-cluster--sm` | 0.5rem gap |
| `(default)` | 0.75rem gap |
| `.ch-cluster--lg` | 1.5rem gap |

## Customization

| Token | Default | Purpose |
|---|---|---|
| `--ch-cluster-gap` | `var(--ch-space-3)` | Gap between items. |

Override these tokens on the element or on `:root` to change the spacing without editing the CSS file.

## Accessibility

Wrapped items keep their DOM order. Do not use `order` to change visual order.

## Theming

The primitive uses semantic color tokens only where needed and follows `data-ch-theme` and `data-theme` automatically.
