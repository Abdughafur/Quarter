# Switch

Instant on/off toggle for settings. The checked state turns the track brand blue.

## Files

- `switch.css` — base structure, states and local tokens.
- `switch.variants.css` — variants and sizes.
- `example.html` — working HTML example.
- `README.md` — this document.

## Quick start

```html
<div class="ch-stack ch-stack--sm">
  <label class="ch-switch">
    <input class="ch-switch__input" type="checkbox" role="switch" checked />
    <span class="ch-switch__track" aria-hidden="true"><span class="ch-switch__thumb"></span></span>
    <span class="ch-switch__label">Sound effects</span>
  </label>
  <label class="ch-switch">
    <input class="ch-switch__input" type="checkbox" role="switch" />
    <span class="ch-switch__track" aria-hidden="true"><span class="ch-switch__thumb"></span></span>
    <span class="ch-switch__label">Vibration</span>
  </label>
  <label class="ch-switch ch-switch--sm">
    <input class="ch-switch__input" type="checkbox" role="switch" checked />
    <span class="ch-switch__track" aria-hidden="true"><span class="ch-switch__thumb"></span></span>
    <span class="ch-switch__label">Small switch</span>
  </label>
  <label class="ch-switch ch-switch--between">
    <span class="ch-switch__label">Full row layout<span class="ch-switch__description">Label on the left, control on the right.</span></span>
    <input class="ch-switch__input" type="checkbox" role="switch" checked />
    <span class="ch-switch__track" aria-hidden="true"><span class="ch-switch__thumb"></span></span>
  </label>
  <label class="ch-switch">
    <input class="ch-switch__input" type="checkbox" role="switch" disabled />
    <span class="ch-switch__track" aria-hidden="true"><span class="ch-switch__thumb"></span></span>
    <span class="ch-switch__label">Disabled</span>
  </label>
</div>
```

## Classes

| Class | Role |
|---|---|
| `.ch-switch` | Label wrapper for the toggle and its label. |
| `.ch-switch__input` | Native checkbox with `role="switch"`, visually hidden. |
| `.ch-switch__track` | Painted capsule. |
| `.ch-switch__thumb` | Painted thumb inside the capsule. |
| `.ch-switch__label` | Visible label text. |
| `.ch-switch__description` | Optional helper text. |

## Variants

| Class | Result |
|---|---|
| `.ch-switch--between` | Label on the left, toggle on the right; fills the row. |
| `.ch-switch--reverse` | Toggle before the label. |

## Sizes

| Class | Size |
|---|---|
| `.ch-switch--sm` | 46 x 28px track. |
| `(default)` | 58 x 34px track. |
| `.ch-switch--lg` | 68 x 40px track. |

## States

- Off and on (`:checked`).
- Active: the thumb stretches while pressed.
- Focus-visible: outline around the track.
- Disabled: dimmed track and muted label.

## Accessibility

- Use `<input type="checkbox" role="switch">` inside the label.
- Give the switch a visible label; avoid icon-only switches.
- Changes take effect immediately. If a change needs saving, use a checkbox or button instead.
- The thumb and track are decorative; do not put content inside them.

## Customization

Override these local custom properties on the component to change one instance. Override the global tokens in `foundations/themes/` to theme every instance.

| Token | Default | Purpose |
|---|---|---|
| `--ch-color-primary` | `theme value` | On-state track color. |
| `--ch-radius-full` | `999px` | Capsule radius. |

## Theming

The component uses only semantic tokens such as `--ch-color-surface`, `--ch-color-text` and `--ch-color-primary`. It follows `data-ch-theme="light"` and `data-ch-theme="dark"` automatically. It also supports the legacy `data-theme` attribute used by Quarter27.

## Usage notes

Quarter27's legacy switch CSS styles bare `input[type="checkbox"]`. The design system switch is scoped to `.ch-switch` and does not touch global inputs.
