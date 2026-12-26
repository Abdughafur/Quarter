# Navbar

Top navigation bar with brand, links, actions and a collapsible menu on small screens.

## Files

- `navbar.css` — base structure, states and local tokens.
- `navbar.variants.css` — variants and sizes.
- `example.html` — working HTML example.
- `README.md` — this document.

## Quick start

```html
<header class="ch-navbar">
  <div class="ch-navbar__inner">
    <a class="ch-navbar__brand" href="#navbar"><span class="ch-navbar__brand-mark" aria-hidden="true">Ч</span>Choryak</a>
    <nav aria-label="Main">
      <ul class="ch-navbar__menu" id="ch-navbar-demo-menu">
        <li><a class="ch-navbar__link" href="#navbar" aria-current="page">Home</a></li>
        <li><a class="ch-navbar__link" href="#navbar">Components</a></li>
        <li><a class="ch-navbar__link" href="#navbar">Docs</a></li>
      </ul>
    </nav>
    <div class="ch-navbar__actions">
      <a class="ch-button ch-button--sm" href="#navbar">Get started</a>
      <button class="ch-navbar__toggle" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="ch-navbar-demo-menu">
        <span class="ch-navbar__toggle-line"></span>
        <span class="ch-navbar__toggle-line"></span>
        <span class="ch-navbar__toggle-line"></span>
      </button>
    </div>
  </div>
</header>
```

## Classes

| Class | Role |
|---|---|
| `.ch-navbar` | Header bar. Add `.is-open` to show the mobile menu. |
| `.ch-navbar__inner` | Centered content row. |
| `.ch-navbar__brand` | Brand link. |
| `.ch-navbar__brand-mark` | Small square logo mark. |
| `.ch-navbar__menu` | List of navigation links. |
| `.ch-navbar__link` | One navigation link. |
| `.ch-navbar__actions` | Right-side action group. |
| `.ch-navbar__toggle` | Menu button shown on small screens. |
| `.ch-navbar__toggle-line` | One bar of the hamburger icon. |

## Variants

| Class | Result |
|---|---|
| `.ch-navbar--sticky` | Sticks to the top with a blurred surface. |
| `.ch-navbar--transparent` | No border and transparent background. |
| `.ch-navbar--brand` | Brand gradient bar with inverted colors. |
| `.ch-navbar--compact` | 48px bar height. |
| `.ch-navbar--centered` | Centers the menu on desktop. |

## States

- Active link: `aria-current="page"` or `.is-active`.
- Hover: soft background.
- Focus-visible: outline on links and toggle.
- Mobile menu closed: menu has `display: none`; open: `.ch-navbar.is-open` or `.ch-navbar__menu.is-open`.

## Responsive behavior

At 768px and below the links move into a dropdown panel below the bar and the toggle button appears. Toggle `aria-expanded` and `.is-open` from a small script.

## Accessibility

- Use `<header>` with `<nav aria-label="Main">`.
- The toggle button needs `aria-expanded="false|true"` and `aria-controls` pointing at the menu `id`.
- Keep the menu in the DOM order right after the toggle.
- Set `aria-current="page"` on the active link.

## Customization

Override these local custom properties on the component to change one instance. Override the global tokens in `foundations/themes/` to theme every instance.

| Token | Default | Purpose |
|---|---|---|
| `--ch-container-width` | `1120px` | Max content width. |
| `--ch-gutter` | `clamp(1rem, 4vw, 2rem)` | Horizontal padding. |
| `--ch-blur-md` | `16px` | Blur for sticky variant. |

## Theming

The component uses only semantic tokens such as `--ch-color-surface`, `--ch-color-text` and `--ch-color-primary`. It follows `data-ch-theme="light"` and `data-ch-theme="dark"` automatically. It also supports the legacy `data-theme` attribute used by Quarter27.

## Usage notes

The CSS shows and hides the mobile menu. Add a few lines of JavaScript to toggle `.is-open` and `aria-expanded` on `.ch-navbar__toggle` click.
