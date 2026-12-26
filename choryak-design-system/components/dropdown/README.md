# Dropdown

Disclosure menu built on native `<details>` and `<summary>`. No JavaScript is needed to open or close it.

## Files

- `dropdown.css` — base structure, states and local tokens.
- `dropdown.variants.css` — variants and sizes.
- `example.html` — working HTML example.
- `README.md` — this document.

## Quick start

```html
<div class="ch-cluster ch-cluster--lg">
  <details class="ch-dropdown">
    <summary class="ch-dropdown__trigger ch-button ch-button--secondary">
      Actions <span class="ch-dropdown__caret" aria-hidden="true"></span>
    </summary>
    <div class="ch-dropdown__menu">
      <span class="ch-dropdown__label">Note</span>
      <button class="ch-dropdown__item" type="button">Open note</button>
      <button class="ch-dropdown__item" type="button">Duplicate note</button>
      <hr class="ch-dropdown__separator" />
      <button class="ch-dropdown__item ch-dropdown__item--danger" type="button">Delete note</button>
    </div>
  </details>
  <details class="ch-dropdown ch-dropdown--end">
    <summary class="ch-dropdown__trigger ch-button ch-button--outline">
      Align end <span class="ch-dropdown__caret" aria-hidden="true"></span>
    </summary>
    <div class="ch-dropdown__menu">
      <a class="ch-dropdown__item" href="#dropdown">Profile</a>
      <a class="ch-dropdown__item" href="#dropdown">Settings</a>
      <button class="ch-dropdown__item" type="button" aria-disabled="true">Disabled item</button>
    </div>
  </details>
</div>
```

## Classes

| Class | Role |
|---|---|
| `.ch-dropdown` | `<details>` wrapper. |
| `.ch-dropdown__trigger` | `<summary>` trigger. Combine with `.ch-button` styles. |
| `.ch-dropdown__caret` | Chevron icon that rotates when open. |
| `.ch-dropdown__menu` | Floating menu panel. |
| `.ch-dropdown__item` | Menu link or button. Use `<a>` or `<button type="button">`. |
| `.ch-dropdown__label` | Group label inside the menu. |
| `.ch-dropdown__separator` | Horizontal divider between groups. |

## Variants

| Class | Result |
|---|---|
| `.ch-dropdown--end` | Align the menu to the right edge. |
| `.ch-dropdown--up` | Open the menu above the trigger. |
| `.ch-dropdown--full` | Trigger and menu fill the container width. |
| `.ch-dropdown--sm` | 10rem minimum menu width. |
| `.ch-dropdown--lg` | 16rem minimum menu width. |

## States

- Closed: `<details>` without `open`; the menu is not rendered.
- Open: native `open` attribute; caret rotates and menu fades in.
- Item hover: soft surface highlight.
- Item focus-visible: inner outline.
- Item disabled: `aria-disabled="true"` or `disabled`.
- Danger item: red text and red hover background.

## Responsive behavior

The menu width is capped to the viewport width with `calc(100vw - 2rem)`. Add `.ch-dropdown--end` for triggers near the right edge.

## Accessibility

- Native `<details>` gives keyboard open/close with Enter and Space for free.
- Use `<button type="button">` for actions and `<a href="...">` for navigation.
- Close the menu after an item action by removing the `open` attribute in your script.
- For a select-like menu, set `role="menu"` and `role="menuitem"` and add arrow-key handling; for simple link lists, native semantics are enough.

## Customization

Override these local custom properties on the component to change one instance. Override the global tokens in `foundations/themes/` to theme every instance.

| Token | Default | Purpose |
|---|---|---|
| `--ch-radius-md` | `1rem` | Menu radius. |
| `--ch-color-surface-elevated` | `theme value` | Menu background. |

## Theming

The component uses only semantic tokens such as `--ch-color-surface`, `--ch-color-text` and `--ch-color-primary`. It follows `data-ch-theme="light"` and `data-ch-theme="dark"` automatically. It also supports the legacy `data-theme` attribute used by Quarter27.
