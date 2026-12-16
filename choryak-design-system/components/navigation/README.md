# Navigation

Pill navigation bar for the main sections of an app. Can sit in a layout or dock to the bottom of the screen.

## Files

- `navigation.css` — base structure, states and local tokens.
- `navigation.variants.css` — variants and sizes.
- `example.html` — working HTML example.
- `README.md` — this document.

## Quick start

```html
<nav class="ch-nav" aria-label="Main sections">
  <ul class="ch-nav__list">
    <li class="ch-nav__item"><a class="ch-nav__link" href="#navigation" aria-current="page"><span class="ch-nav__label">Home</span></a></li>
    <li class="ch-nav__item"><a class="ch-nav__link" href="#navigation"><span class="ch-nav__label">Percent</span></a></li>
    <li class="ch-nav__item"><a class="ch-nav__link" href="#navigation"><span class="ch-nav__label">Notes</span><span class="ch-nav__badge">3</span></a></li>
    <li class="ch-nav__item"><a class="ch-nav__link" href="#navigation"><span class="ch-nav__label">Calendar</span></a></li>
    <li class="ch-nav__item"><a class="ch-nav__link" href="#navigation"><span class="ch-nav__label">More</span></a></li>
  </ul>
</nav>
```

## Classes

| Class | Role |
|---|---|
| `.ch-nav` | Outer wrapper. Use `<nav aria-label="Main">`. |
| `.ch-nav__list` | Pill container with the list of links. |
| `.ch-nav__item` | List item for one link. |
| `.ch-nav__link` | Navigation link or button. Active item uses `aria-current="page"`. |
| `.ch-nav__icon` | Optional inline icon. |
| `.ch-nav__label` | Visible text label. |
| `.ch-nav__badge` | Optional count badge. |

## Variants

| Class | Result |
|---|---|
| `.ch-nav--dock` | Fixes the nav to the bottom center of the screen. |
| `.ch-nav--vertical` | Stacked vertical navigation. |
| `.ch-nav--stretch` | Items share the width equally. |

## Sizes

| Class | Size |
|---|---|
| `.ch-nav--sm` | Compact items. |
| `(default)` | 44px items. |
| `.ch-nav--lg` | 52px items. |

## States

- Active: `aria-current="page"` (or `.is-active`) shows a brand-blue pill.
- Hover: soft background and stronger text.
- Focus-visible: outline.
- Dock: stays above content and uses safe-area padding.

## Responsive behavior

The list scrolls horizontally when items do not fit. Use `--dock` for phone layouts and a normal nav or `ch-sidebar` on desktop.

## Accessibility

- Wrap in `<nav>` with `aria-label="Main"` (or a specific name).
- Set `aria-current="page"` on the active link.
- Give every link a visible text label. If you use icons only, add `aria-label`.
- The dock covers page content; add bottom padding to the page equal to the dock height.

## Customization

Override these local custom properties on the component to change one instance. Override the global tokens in `foundations/themes/` to theme every instance.

| Token | Default | Purpose |
|---|---|---|
| `--ch-radius-full` | `999px` | Pill radius. |
| `--ch-color-primary` | `theme value` | Active item fill. |

## Theming

The component uses only semantic tokens such as `--ch-color-surface`, `--ch-color-text` and `--ch-color-primary`. It follows `data-ch-theme="light"` and `data-ch-theme="dark"` automatically. It also supports the legacy `data-theme` attribute used by Quarter27.

## Usage notes

This component is intentionally separate from `.ch-navbar` (top page bar) and `.ch-sidebar` (side layout).
