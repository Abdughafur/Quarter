# Sidebar

Two-column app layout with a navigation sidebar and a main content area. Collapses to one column on small screens.

## Files

- `sidebar.css` — base structure, states and local tokens.
- `sidebar.variants.css` — variants and sizes.
- `example.html` — working HTML example.
- `README.md` — this document.

## Quick start

```html
<div class="ch-sidebar-layout">
  <aside class="ch-sidebar">
    <header class="ch-sidebar__header">
      <span class="ch-avatar ch-avatar--sm" aria-hidden="true">Ч</span>
      <div>
        <p class="ch-sidebar__title">Чоряк</p>
        <p class="ch-sidebar__description">School 12 · 7A</p>
      </div>
    </header>
    <nav class="ch-sidebar__nav" aria-label="Sidebar">
      <span class="ch-sidebar__section-label">Workspace</span>
      <a class="ch-sidebar__link" href="#sidebar" aria-current="page">Calculator</a>
      <a class="ch-sidebar__link" href="#sidebar">Percent</a>
      <a class="ch-sidebar__link" href="#sidebar">Notes</a>
      <a class="ch-sidebar__link" href="#sidebar">Calendar</a>
    </nav>
    <div class="ch-sidebar__footer">
      <a class="ch-sidebar__link" href="#sidebar">Settings</a>
    </div>
  </aside>
  <main class="ch-sidebar-main">
    <div class="ch-card">
      <div class="ch-card__body">Main content area</div>
    </div>
  </main>
</div>
```

## Classes

| Class | Role |
|---|---|
| `.ch-sidebar-layout` | Grid wrapper with sidebar and main column. |
| `.ch-sidebar` | Sidebar surface. |
| `.ch-sidebar__header` | Brand or heading block at the top. |
| `.ch-sidebar__title` | Sidebar heading. |
| `.ch-sidebar__description` | Optional muted line under the title. |
| `.ch-sidebar__nav` | Vertical navigation list. |
| `.ch-sidebar__section-label` | Small uppercase label for a group of links. |
| `.ch-sidebar__link` | Navigation link. Mark the active one with `aria-current="page"`. |
| `.ch-sidebar__icon` | Optional inline icon. |
| `.ch-sidebar__footer` | Pinned bottom area. |
| `.ch-sidebar-main` | Main content column. |

## Variants

| Class | Result |
|---|---|
| `.ch-sidebar-layout--narrow` | 220px sidebar. |
| `(default)` | 264px sidebar. |
| `.ch-sidebar-layout--wide` | 320px sidebar. |
| `.ch-sidebar-layout--right` | Sidebar on the right. |
| `.ch-sidebar--sticky` | Stays in view while the main column scrolls. |
| `.ch-sidebar--compact` | Tighter spacing. |
| `.ch-sidebar--flat` | No border or shadow. |
| `.ch-sidebar--brand` | Brand gradient sidebar with inverted colors. |

## States

- Active link: `aria-current="page"` or `.is-active`.
- Hover: soft surface and stronger text.
- Focus-visible: outline.
- Brand variant: inverted link colors for contrast on blue.

## Responsive behavior

At 900px and below the layout becomes one column and the navigation turns into a wrapping row of pills. Sticky positioning is disabled in one-column mode.

## Accessibility

- Wrap the sidebar links in `<nav aria-label="Sidebar">`.
- Set `aria-current="page"` on the active link.
- Use one `<h2>` for `.ch-sidebar__title` only when it fits the page outline; otherwise use a `<p>` styled as a title.
- Keep the main content after the sidebar in DOM order so keyboard order matches the layout.

## Customization

Override these local custom properties on the component to change one instance. Override the global tokens in `foundations/themes/` to theme every instance.

| Token | Default | Purpose |
|---|---|---|
| `--ch-sidebar-width` | `264px` | Sidebar column width. |
| `--ch-radius-card` | `1.625rem` | Sidebar corner radius. |

## Theming

The component uses only semantic tokens such as `--ch-color-surface`, `--ch-color-text` and `--ch-color-primary`. It follows `data-ch-theme="light"` and `data-ch-theme="dark"` automatically. It also supports the legacy `data-theme` attribute used by Quarter27.
