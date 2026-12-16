# Empty pages pattern

Page-level empty layout for first-run screens, empty sections and no-result pages.

## Files

- `empty-pages.css` — page layout classes.
- `example.html` — working example that composes `ch-empty-state`.
- `README.md` — this document.

## Classes

| Class | Role |
|---|---|
| `.ch-empty-page` | Centered vertical page section. |
| `.ch-empty-page__eyebrow` | Optional small label. |
| `.ch-empty-page__title` | Large page heading. |
| `.ch-empty-page__description` | Muted explanation. |
| `.ch-empty-page__actions` | Action row. |
| `.ch-empty-page__card` | Optional card wrapper for the content. |

## Quick start

This pattern only provides the page layout. Use the `empty-state` component for the icon, title and actions:

```html
<section class="ch-empty-page">
  <div class="ch-empty-state ch-empty-state--card ch-empty-page__card">
    <span class="ch-empty-state__icon" aria-hidden="true">✦</span>
    <h1 class="ch-empty-state__title">No notes yet</h1>
    <p class="ch-empty-state__description">Create your first note to keep lesson ideas in one place.</p>
    <div class="ch-empty-state__actions">
      <button class="ch-button" type="button">New note</button>
    </div>
  </div>
</section>
```

## Accessibility

- One main heading on the page; use `<h1>` when this is the whole page.
- Give the primary action clear text.
- Keep decorative icons hidden with `aria-hidden="true"`.

## Customization

Adjust `min-height` on `.ch-empty-page` or compose with `ch-page-header` for pages that keep their header.
