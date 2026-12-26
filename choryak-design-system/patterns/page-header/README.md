# Page header pattern

Page title block with optional eyebrow, description and action buttons.

## Files

- `page-header.css` — layout classes.
- `example.html` — working example.
- `README.md` — this document.

## Classes

| Class | Role |
|---|---|
| `.ch-page-header` | Header row with bottom border. |
| `.ch-page-header__main` | Column with eyebrow, title and description. |
| `.ch-page-header__eyebrow` | Small uppercase label above the title. |
| `.ch-page-header__title` | Page `<h1>`. |
| `.ch-page-header__description` | Muted summary line. |
| `.ch-page-header__actions` | Action buttons, added with `ch-button`. |
| `.ch-page-header--center` | Centered layout. |

## Quick start

```html
<header class="ch-page-header">
  <div class="ch-page-header__main">
    <h1 class="ch-page-header__title">Quarter results</h1>
    <p class="ch-page-header__description">School 12 · Class 7A</p>
  </div>
  <div class="ch-page-header__actions">
    <button class="ch-button" type="button">Add grade</button>
  </div>
</header>
```

## Accessibility

- Use one `<h1>` per page for the main title.
- Action buttons follow the title in DOM order.
- Keep the eyebrow text short; screen readers read it as part of the header.

## Customization

Change the title size with the `font-size` of `.ch-page-header__title`, or override the spacing tokens.
