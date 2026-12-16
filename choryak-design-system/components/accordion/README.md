# Accordion

Expandable sections built on native `<details>` and `<summary>`, with a rotating chevron and optional exclusive behavior.

## Files

- `accordion.css` — base structure, states and local tokens.
- `accordion.variants.css` — variants and sizes.
- `example.html` — working HTML example.
- `README.md` — this document.

## Quick start

```html
<div class="ch-accordion-group">
  <details class="ch-accordion" name="ch-accordion-demo" open>
    <summary class="ch-accordion__trigger">
      How is the quarter grade calculated?
      <span class="ch-accordion__icon" aria-hidden="true"></span>
    </summary>
    <div class="ch-accordion__content">
      <p>Regular and exam grades are averaged separately, then combined with the configured weights.</p>
    </div>
  </details>
  <details class="ch-accordion" name="ch-accordion-demo">
    <summary class="ch-accordion__trigger">
      Can I use the app offline?
      <span class="ch-accordion__icon" aria-hidden="true"></span>
    </summary>
    <div class="ch-accordion__content">
      <p>Yes. The app stores data on your device and caches its files for offline use.</p>
    </div>
  </details>
</div>
```

## Classes

| Class | Role |
|---|---|
| `.ch-accordion-group` | Vertical stack of accordion items. |
| `.ch-accordion` | `<details>` element for one item. |
| `.ch-accordion__trigger` | `<summary>` clickable header. |
| `.ch-accordion__icon` | Chevron that rotates when open. |
| `.ch-accordion__content` | Content shown while open. |

## Variants

| Class | Result |
|---|---|
| `.ch-accordion--flush` | Borderless rows with bottom dividers. |
| `.ch-accordion--filled` | Soft brand background. |

## Sizes

| Class | Size |
|---|---|
| `.ch-accordion--sm` | Small padding and text. |
| `(default)` | 16px padding, base text. |
| `.ch-accordion--lg` | 20px padding, large title. |

## States

- Closed: `<details>` without `open`.
- Open: native `open` attribute; the chevron rotates.
- Hover: soft header background.
- Focus-visible: inner outline on the summary.
- Exclusive: give sibling `<details>` the same `name` attribute.

## Responsive behavior

Accordion headers wrap their label and keep the chevron on the right at every width.

## Accessibility

- Native `<details>` and `<summary>` are keyboard accessible without JavaScript.
- Do not put interactive controls inside `<summary>`.
- Use `name` on `<details>` for an exclusive group in modern browsers; otherwise keep several items open.
- Put the most important section first (or open it by default).

## Customization

Override these local custom properties on the component to change one instance. Override the global tokens in `foundations/themes/` to theme every instance.

| Token | Default | Purpose |
|---|---|---|
| `--ch-radius-lg` | `1.25rem` | Item corner radius. |
| `--ch-color-border` | `theme value` | Item border. |

## Theming

The component uses only semantic tokens such as `--ch-color-surface`, `--ch-color-text` and `--ch-color-primary`. It follows `data-ch-theme="light"` and `data-ch-theme="dark"` automatically. It also supports the legacy `data-theme` attribute used by Quarter27.
