# Container

Centers content and limits its width with responsive horizontal padding.

## Files

- `container.css` — styles for this primitive.
- `example.html` — working HTML example.
- `README.md` — this document.

## Usage

```html
<main class="ch-container ch-py-6">
  <div class="ch-card"><div class="ch-card__body">Default container (1120px)</div></div>
</main>
<main class="ch-container ch-container--narrow ch-py-6">
  <div class="ch-card"><div class="ch-card__body">Narrow container (640px)</div></div>
</main>
```

## Classes

`.ch-container` is the base class. Modifiers:

| Class | Result |
|---|---|
| `.ch-container--narrow` | 640px |
| `.ch-container--sm` | 720px |
| `.ch-container--md` | 960px |
| `.ch-container--lg` | 1120px (default) |
| `.ch-container--xl` | 1360px |
| `.ch-container--fluid` | No max width |

## Customization

| Token | Default | Purpose |
|---|---|---|
| `--ch-container-width` | `var(--ch-container-lg)` | Max width of the container. |
| `--ch-gutter` | `clamp(1rem, 4vw, 2rem)` | Inline padding. |

Override these tokens on the element or on `:root` to change the spacing without editing the CSS file.

## Accessibility

Use one main container per page. Do not nest containers in each other.

## Theming

The primitive uses semantic color tokens only where needed and follows `data-ch-theme` and `data-theme` automatically.
