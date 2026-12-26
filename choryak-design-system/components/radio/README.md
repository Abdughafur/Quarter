# Radio

Custom radio button that keeps the native input for keyboard and screen-reader support.

## Files

- `radio.css` — base structure, states and local tokens.
- `radio.variants.css` — variants and sizes.
- `example.html` — working HTML example.
- `README.md` — this document.

## Quick start

```html
<fieldset class="ch-fieldset">
  <legend class="ch-field__label">Theme</legend>
  <div class="ch-radio-group">
    <label class="ch-radio ch-radio--card">
      <input class="ch-radio__input" type="radio" name="ch-radio-theme" value="light" checked />
      <span class="ch-radio__dot" aria-hidden="true"></span>
      <span class="ch-radio__label">Light<span class="ch-radio__description">Bright surface for daytime work.</span></span>
    </label>
    <label class="ch-radio ch-radio--card">
      <input class="ch-radio__input" type="radio" name="ch-radio-theme" value="dark" />
      <span class="ch-radio__dot" aria-hidden="true"></span>
      <span class="ch-radio__label">Dark<span class="ch-radio__description">Low-light surface for evening work.</span></span>
    </label>
    <label class="ch-radio ch-radio--card">
      <input class="ch-radio__input" type="radio" name="ch-radio-theme" value="system" disabled />
      <span class="ch-radio__dot" aria-hidden="true"></span>
      <span class="ch-radio__label">System (disabled)</span>
    </label>
  </div>
</fieldset>
```

## Classes

| Class | Role |
|---|---|
| `.ch-radio` | Label wrapper for one option. |
| `.ch-radio__input` | Native radio input, visually hidden. |
| `.ch-radio__dot` | Painted circle, decorative. |
| `.ch-radio__label` | Option text. |
| `.ch-radio__description` | Optional muted secondary text. |

## Variants

| Class | Result |
|---|---|
| `.ch-radio-group` | Vertical radio list. |
| `.ch-radio-group--inline` | Wrapping horizontal list. |
| `.ch-radio--card` | Full-width card style option. |

## Sizes

| Class | Size |
|---|---|
| `.ch-radio--sm` | Smaller dot and text. |
| `(default)` | 22px dot. |
| `.ch-radio--lg` | 26px dot. |

## States

- Unchecked and checked.
- Hover: brand border on the dot.
- Focus-visible: outline on the painted dot.
- Disabled: reduced opacity and muted label.

## Accessibility

- Give every radio in one group the same `name` attribute.
- Wrap the group in `<fieldset>` with a `<legend>` for its question.
- Lay out options in one column or a simple row; keep labels short.
- Keep the native input so arrow keys move between options.

## Customization

Override these local custom properties on the component to change one instance. Override the global tokens in `foundations/themes/` to theme every instance.

| Token | Default | Purpose |
|---|---|---|
| `--ch-color-primary` | `theme value` | Selected dot color. |
| `--ch-radius-control` | `1rem` | Radius for card style options. |

## Theming

The component uses only semantic tokens such as `--ch-color-surface`, `--ch-color-text` and `--ch-color-primary`. It follows `data-ch-theme="light"` and `data-ch-theme="dark"` automatically. It also supports the legacy `data-theme` attribute used by Quarter27.
