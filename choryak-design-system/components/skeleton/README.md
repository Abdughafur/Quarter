# Skeleton

Animated placeholder block for content that is still loading. Shows the shape of the coming content.

## Files

- `skeleton.css` — base structure, states and local tokens.
- `skeleton.variants.css` — variants and sizes.
- `example.html` — working HTML example.
- `README.md` — this document.

## Quick start

```html
<div class="ch-card" aria-busy="true" aria-label="Loading result">
  <div class="ch-card__body ch-stack ch-stack--sm">
    <div class="ch-cluster">
      <span class="ch-skeleton ch-skeleton--circle" aria-hidden="true"></span>
      <span class="ch-stack ch-stack--xs ch-flex-1">
        <span class="ch-skeleton ch-skeleton--title" aria-hidden="true"></span>
        <span class="ch-skeleton ch-skeleton--text ch-w-full" aria-hidden="true"></span>
      </span>
    </div>
    <span class="ch-skeleton ch-skeleton--text ch-w-full" aria-hidden="true"></span>
    <span class="ch-skeleton ch-skeleton--text" style="width: 80%" aria-hidden="true"></span>
    <span class="ch-skeleton ch-skeleton--button" aria-hidden="true"></span>
  </div>
</div>
```

## Classes

| Class | Role |
|---|---|
| `.ch-skeleton` | Base rectangular placeholder. |

## Variants

| Class | Result |
|---|---|
| `.ch-skeleton--text` | One line of text width with height relative to font size. |
| `.ch-skeleton--title` | Short heading bar. |
| `.ch-skeleton--circle` | Circular placeholder for an avatar or icon. |
| `.ch-skeleton--avatar-lg` | Large circle. |
| `.ch-skeleton--button` | Pill placeholder matching a button. |
| `.ch-skeleton--card` | Large card placeholder. |
| `.ch-skeleton--static` | Disables the shimmer animation. |

## States

- Loading: animated shimmer, left to right.
- Static: `.ch-skeleton--static` shows a flat placeholder.
- Reduced motion: the global reduced-motion rule stops the animation.

## Responsive behavior

Skeletons fill their parent width. Use spacing utilities for height and width.

## Accessibility

- Hide decorative skeletons from screen readers with `aria-hidden="true"`.
- Announce loading state on the container with `aria-busy="true"` and a visible or hidden status message.
- Replace skeletons with real content as soon as it is ready. Keep the layout stable to avoid jumps.

## Customization

Override these local custom properties on the component to change one instance. Override the global tokens in `foundations/themes/` to theme every instance.

| Token | Default | Purpose |
|---|---|---|
| `--ch-color-soft` | `theme value` | Base placeholder color. |
| `--ch-color-skeleton-shine` | `theme value` | Shimmer highlight color. |

## Theming

The component uses only semantic tokens such as `--ch-color-surface`, `--ch-color-text` and `--ch-color-primary`. It follows `data-ch-theme="light"` and `data-ch-theme="dark"` automatically. It also supports the legacy `data-theme` attribute used by Quarter27.
