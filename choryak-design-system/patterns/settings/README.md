# Settings pattern

Grouped settings list built from cards, setting rows, switch, segmented controls and buttons.

## Files

- `settings.css` — settings layout classes.
- `example.html` — working settings screen.
- `README.md` — this document.

## Classes

| Class | Role |
|---|---|
| `.ch-settings` | Vertical stack of setting groups. |
| `.ch-settings__group` | Rounded surface for one group. |
| `.ch-settings__header` | Heading area with title and subtitle. |
| `.ch-settings__title` | Group title. |
| `.ch-settings__subtitle` | Muted description. |
| `.ch-settings__list` | Column of setting rows. |
| `.ch-setting-row` | One setting: text on the left, control on the right. |
| `.ch-setting-row__text` | Column with label and description. |
| `.ch-setting-row__label` | Setting name. |
| `.ch-setting-row__description` | Short explanation. |
| `.ch-setting-row__control` | Control area. |
| `.ch-setting-row--stack` | Puts the control on its own line. |
| `.ch-segmented` | Pill segmented control. |
| `.ch-segmented__option` | One option. Active option uses `aria-pressed="true"` or `aria-checked="true"`. |
| `.ch-segmented--full` | Segmented control fills the row. |

## Quick start

Compose with `switch`, `button` and `select`. Set `aria-pressed` (or `aria-checked` on radios) on the active segmented option.

```html
<section class="ch-settings__group">
  <header class="ch-settings__header">
    <h2 class="ch-settings__title">Appearance</h2>
  </header>
  <div class="ch-settings__list">
    <div class="ch-setting-row">
      <div class="ch-setting-row__text">
        <span class="ch-setting-row__label">Sound</span>
        <span class="ch-setting-row__description">Play a short tone on key press.</span>
      </div>
      <div class="ch-setting-row__control">
        <label class="ch-switch">
          <input class="ch-switch__input" type="checkbox" role="switch" checked />
          <span class="ch-switch__track" aria-hidden="true"><span class="ch-switch__thumb"></span></span>
          <span class="ch-visually-hidden">Sound</span>
        </label>
      </div>
    </div>
  </div>
</section>
```

## Accessibility

- Use `<fieldset>` with a `<legend>` or a heading plus `aria-labelledby` for each settings group.
- The switch inside a row already has its own label; if you hide it visually, use `.ch-visually-hidden`.
- Segmented controls need `aria-pressed` or radio semantics with arrow-key support.
- Keep descriptions short and explain the result of the change.

## Customization

Change the group radius with `--ch-radius-card` or add a custom class to `.ch-settings__group` to override the background.
