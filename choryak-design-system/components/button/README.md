# Button

Pill-shaped action control with primary, secondary, ghost, outline and danger variants, three sizes, loading and disabled states.

## Files

- `button.css` — base structure, states and local tokens.
- `button.variants.css` — variants and sizes.
- `example.html` — working HTML example.
- `README.md` — this document.

## Quick start

```html
<div class="ch-cluster">
  <button class="ch-button" type="button">Primary</button>
  <button class="ch-button ch-button--secondary" type="button">Secondary</button>
  <button class="ch-button ch-button--ghost" type="button">Ghost</button>
  <button class="ch-button ch-button--outline" type="button">Outline</button>
  <button class="ch-button ch-button--danger" type="button">Danger</button>
</div>
<div class="ch-cluster">
  <button class="ch-button ch-button--sm" type="button">Small</button>
  <button class="ch-button" type="button">Medium</button>
  <button class="ch-button ch-button--lg" type="button">Large</button>
  <button class="ch-button ch-button--icon" type="button" aria-label="Add item">+</button>
</div>
<div class="ch-cluster">
  <button class="ch-button" type="button" disabled>Disabled</button>
  <button class="ch-button" type="button" aria-busy="true">Saving</button>
  <a class="ch-button ch-button--secondary" href="#button">Link button</a>
</div>
```

## Classes

| Class | Role |
|---|---|
| `.ch-button` | Base button. Works on `<button>`, `<a>` and `<input type="button">`. |
| `.ch-button--block` | Full-width button. |
| `.ch-button--icon` | Square icon-only button. Add `aria-label`. |

## Variants

| Class | Result |
|---|---|
| `.ch-button--primary` | Brand blue fill (default look). |
| `.ch-button--secondary` | Soft blue fill with a light border. |
| `.ch-button--ghost` | Transparent background, text color foreground. |
| `.ch-button--outline` | Transparent background with a brand border and blue text. |
| `.ch-button--danger` | Red fill for destructive actions. |
| `.ch-button--success` | Green fill for positive confirmation. |

## Sizes

| Class | Size |
|---|---|
| `.ch-button--sm` | 36px min-height, small text. |
| `(default)` | 46px min-height, 0.8125rem text. |
| `.ch-button--lg` | 52px min-height, 1rem text. |

## States

- Default: filled, pill radius, brand shadow.
- Hover: slight brightness increase (ghost, outline and secondary switch to a soft surface).
- Active: scales to 0.96.
- Focus-visible: 2px outline in `--ch-color-focus-ring`.
- Disabled: `disabled` or `aria-disabled="true"` lowers opacity and removes shadow and motion.
- Loading: `aria-busy="true"` or `.is-loading` hides the label and shows a spinner.

## Accessibility

- Use `<button type="button">` for actions and `<a href="...">` for navigation.
- Icon-only buttons must have an `aria-label`.
- Do not replace the label with an icon without a text alternative.
- Keep `disabled` for inactive controls; use `aria-disabled="true"` when the control must stay focusable.
- The loading spinner is decorative; keep the label in the DOM so screen readers can read it.

## Customization

Override these local custom properties on the component to change one instance. Override the global tokens in `foundations/themes/` to theme every instance.

| Token | Default | Purpose |
|---|---|---|
| `--ch-button-bg` | `var(--ch-color-primary)` | Background color. |
| `--ch-button-fg` | `var(--ch-color-primary-contrast)` | Text and icon color. |
| `--ch-button-border` | `transparent` | Border color. |
| `--ch-button-shadow` | `var(--ch-shadow-brand)` | Drop shadow. |
| `--ch-button-height` | `2.875rem` | Minimum height. |
| `--ch-button-padding-x` | `var(--ch-space-4)` | Horizontal padding. |
| `--ch-button-radius` | `var(--ch-radius-pill)` | Corner radius. |

```css
.ch-button {
  --ch-button-radius: var(--ch-radius-control);
  --ch-button-height: 3rem;
  --ch-button-padding-x: var(--ch-space-5);
}
```

## Theming

The component uses only semantic tokens such as `--ch-color-surface`, `--ch-color-text` and `--ch-color-primary`. It follows `data-ch-theme="light"` and `data-ch-theme="dark"` automatically. It also supports the legacy `data-theme` attribute used by Quarter27.

## Usage notes

Load `button.css` and `button.variants.css`, or use the merged `dist/components/button.css`. Quarter27 uses this component with its legacy `.btn` adapter rules.
