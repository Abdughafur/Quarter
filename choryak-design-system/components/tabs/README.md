# Tabs

Pill tab list with panels. A small script switches `aria-selected`, `tabindex` and hidden panels with standard ARIA patterns.

## Files

- `tabs.css` — base structure, states and local tokens.
- `tabs.variants.css` — variants and sizes.
- `example.html` — working HTML example.
- `README.md` — this document.

## Quick start

```html
<div class="ch-tabs" data-ch-tabs>
  <div class="ch-tabs__list" role="tablist" aria-label="Result views">
    <button class="ch-tabs__tab" id="ch-tab-1" role="tab" aria-selected="true" aria-controls="ch-panel-1" type="button">Overview</button>
    <button class="ch-tabs__tab" id="ch-tab-2" role="tab" aria-selected="false" aria-controls="ch-panel-2" tabindex="-1" type="button">Details</button>
    <button class="ch-tabs__tab" id="ch-tab-3" role="tab" aria-selected="false" aria-controls="ch-panel-3" tabindex="-1" type="button">Notes</button>
  </div>
  <div class="ch-tabs__panel" id="ch-panel-1" role="tabpanel" aria-labelledby="ch-tab-1" tabindex="0">
    <p>Quarter average: <strong>4.62</strong></p>
  </div>
  <div class="ch-tabs__panel" id="ch-panel-2" role="tabpanel" aria-labelledby="ch-tab-2" tabindex="0" hidden>
    <p>Regular: 4.50 · Exams: 4.80</p>
  </div>
  <div class="ch-tabs__panel" id="ch-panel-3" role="tabpanel" aria-labelledby="ch-tab-3" tabindex="0" hidden>
    <p>No notes for this quarter.</p>
  </div>
</div>
```

## Classes

| Class | Role |
|---|---|
| `.ch-tabs` | Root wrapper. |
| `.ch-tabs__list` | Tab list with `role="tablist"`. |
| `.ch-tabs__tab` | Tab button with `role="tab"`. |
| `.ch-tabs__panel` | Panel with `role="tabpanel"`. |

## Variants

| Class | Result |
|---|---|
| `.ch-tabs--stretch` | Tabs share the full width equally. |
| `.ch-tabs--underline` | Underline style instead of pills. |
| `.ch-tabs--vertical` | Tab list on the left, panel on the right. |

## Sizes

| Class | Size |
|---|---|
| `.ch-tabs--sm` | Smaller tab height and text. |
| `(default)` | 36px tab height. |

## States

- Selected: `aria-selected="true"` (or `.is-active`) turns the tab brand blue.
- Hover: soft background and stronger text.
- Focus-visible: outline around the tab or panel.
- Disabled: `disabled` lowers opacity.
- Hidden panel: the `hidden` attribute.

## Responsive behavior

The tab list scrolls horizontally when it is wider than the screen. Vertical tabs stack on screens up to 640px.

## Accessibility

- Use the full ARIA tabs pattern: `role="tablist"`, `role="tab"`, `aria-selected`, `aria-controls`, `role="tabpanel"`, `aria-labelledby`.
- Keep only the active tab in the tab order (`tabindex="0"`) and give the others `tabindex="-1"`.
- Support Arrow Left, Arrow Right, Home and End to move between tabs.
- Name each tab. Icon-only tabs need `aria-label`.

## Customization

Override these local custom properties on the component to change one instance. Override the global tokens in `foundations/themes/` to theme every instance.

| Token | Default | Purpose |
|---|---|---|
| `--ch-color-primary` | `theme value` | Selected tab background. |
| `--ch-radius-full` | `999px` | Pill radius. |

## Theming

The component uses only semantic tokens such as `--ch-color-surface`, `--ch-color-text` and `--ch-color-primary`. It follows `data-ch-theme="light"` and `data-ch-theme="dark"` automatically. It also supports the legacy `data-theme` attribute used by Quarter27.

## Usage notes

The CSS only styles the states. Use the example script below as a starting point for switching tabs.
