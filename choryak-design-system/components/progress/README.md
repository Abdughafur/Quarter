# Progress

Linear progress bar with optional label, value and indeterminate animation.

## Files

- `progress.css` — base structure, states and local tokens.
- `progress.variants.css` — variants and sizes.
- `example.html` — working HTML example.
- `README.md` — this document.

## Quick start

```html
<div class="ch-progress" style="--ch-progress-value: 65%">
  <div class="ch-progress__header">
    <span class="ch-progress__label" id="ch-progress-demo">Quarter progress</span>
    <span class="ch-progress__value">65%</span>
  </div>
  <div class="ch-progress__bar" role="progressbar" aria-labelledby="ch-progress-demo" aria-valuemin="0" aria-valuemax="100" aria-valuenow="65">
    <span class="ch-progress__fill"></span>
  </div>
</div>
<div class="ch-progress ch-progress--success" style="--ch-progress-value: 100%">
  <div class="ch-progress__header">
    <span class="ch-progress__label">Backup complete</span>
    <span class="ch-progress__value">100%</span>
  </div>
  <div class="ch-progress__bar" role="progressbar" aria-label="Backup complete" aria-valuemin="0" aria-valuemax="100" aria-valuenow="100">
    <span class="ch-progress__fill"></span>
  </div>
</div>
<div class="ch-progress ch-progress--danger ch-progress--lg" style="--ch-progress-value: 20%">
  <div class="ch-progress__bar" role="progressbar" aria-label="Storage used" aria-valuemin="0" aria-valuemax="100" aria-valuenow="20">
    <span class="ch-progress__fill"></span>
  </div>
</div>
<div class="ch-progress ch-progress--sm ch-progress--indeterminate">
  <div class="ch-progress__bar" role="progressbar" aria-label="Loading results">
    <span class="ch-progress__fill"></span>
  </div>
</div>
```

## Classes

| Class | Role |
|---|---|
| `.ch-progress` | Wrapper for header and bar. |
| `.ch-progress__header` | Optional row with label and value. |
| `.ch-progress__label` | Text shown on the left. |
| `.ch-progress__value` | Text shown on the right. |
| `.ch-progress__bar` | Track. Put `role="progressbar"` and ARIA values here. |
| `.ch-progress__fill` | Colored fill controlled by `--ch-progress-value`. |

## Variants

| Class | Result |
|---|---|
| `.ch-progress--indeterminate` | Animated bar when the amount is unknown. |
| `.ch-progress--success` | Green fill. |
| `.ch-progress--warning` | Amber fill. |
| `.ch-progress--danger` | Red fill. |
| `.ch-progress--info` | Blue fill. |
| `.ch-progress--secondary` | Cyan accent fill. |

## Sizes

| Class | Size |
|---|---|
| `.ch-progress--sm` | 4px track. |
| `(default)` | 8px track. |
| `.ch-progress--lg` | 12px track. |
| `.ch-progress--xl` | 16px track. |

## States

- Determinate: set `--ch-progress-value` from 0% to 100%.
- Indeterminate: add `.ch-progress--indeterminate` and omit the value.
- Transition: width animates toward the new value.

## Accessibility

- Add `role="progressbar"` to `.ch-progress__bar` with `aria-valuemin="0"`, `aria-valuemax="100"` and `aria-valuenow`.
- Give it an accessible name with `aria-label` or `aria-labelledby` pointing at `.ch-progress__label`.
- For indeterminate progress, omit `aria-valuenow` and set `aria-busy="true"` on the surrounding region if needed.

## Customization

Override these local custom properties on the component to change one instance. Override the global tokens in `foundations/themes/` to theme every instance.

| Token | Default | Purpose |
|---|---|---|
| `--ch-progress-value` | `0%` | Fill width. |
| `--ch-progress-color` | `var(--ch-color-primary)` | Fill color. |
| `--ch-progress-height` | `0.5rem` | Track height. |

## Theming

The component uses only semantic tokens such as `--ch-color-surface`, `--ch-color-text` and `--ch-color-primary`. It follows `data-ch-theme="light"` and `data-ch-theme="dark"` automatically. It also supports the legacy `data-theme` attribute used by Quarter27.
