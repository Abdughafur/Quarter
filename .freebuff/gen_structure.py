import json
import os

ROOT = "choryak-design-system"


def write(path, content):
    full = os.path.join(ROOT, path)
    os.makedirs(os.path.dirname(full), exist_ok=True)
    with open(full, "w", encoding="utf-8", newline="\n") as f:
        f.write(content.strip() + "\n")


def example_page(title, desc, body):
    return f"""<!doctype html>
<html lang="en" data-ch-theme="light">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Choryak Design System — {title}</title>
    <link rel="stylesheet" href="../../dist/choryak.css" />
  </head>
  <body>
    <main class="ch-container ch-container--narrow ch-py-8 ch-stack ch-stack--lg">
      <p class="ch-text-sm"><a href="../../playground/index.html">← Playground</a></p>
      <header class="ch-stack ch-stack--xs">
        <h1 class="ch-text-2xl ch-font-black">{title}</h1>
        <p class="ch-text-muted">{desc}</p>
      </header>
      {body.strip()}
    </main>
  </body>
</html>
"""


# ------------------------------------------------------------ layout docs
layout_docs = {
    "container": {
        "title": "Container",
        "desc": "Centers content and limits its width with responsive horizontal padding.",
        "css_class": ".ch-container",
        "sizes": [
            (".ch-container--narrow", "640px"),
            (".ch-container--sm", "720px"),
            (".ch-container--md", "960px"),
            (".ch-container--lg", "1120px (default)"),
            (".ch-container--xl", "1360px"),
            (".ch-container--fluid", "No max width"),
        ],
        "tokens": [
            ("--ch-container-width", "var(--ch-container-lg)", "Max width of the container."),
            ("--ch-gutter", "clamp(1rem, 4vw, 2rem)", "Inline padding."),
        ],
        "a11y": "Use one main container per page. Do not nest containers in each other.",
        "example": """
<main class="ch-container ch-py-6">
  <div class="ch-card"><div class="ch-card__body">Default container (1120px)</div></div>
</main>
<main class="ch-container ch-container--narrow ch-py-6">
  <div class="ch-card"><div class="ch-card__body">Narrow container (640px)</div></div>
</main>
""",
    },
    "stack": {
        "title": "Stack",
        "desc": "Vertical flex container that adds one consistent gap between children.",
        "css_class": ".ch-stack",
        "sizes": [
            (".ch-stack--xs", "0.25rem gap"),
            (".ch-stack--sm", "0.5rem gap"),
            ("(default)", "1rem gap"),
            (".ch-stack--md", "1rem gap"),
            (".ch-stack--lg", "1.5rem gap"),
            (".ch-stack--xl", "2.5rem gap"),
        ],
        "tokens": [
            ("--ch-stack-gap", "var(--ch-space-4)", "Gap between children."),
        ],
        "a11y": "Stack preserves DOM order. Use it for headings, paragraphs and form groups.",
        "example": """
<div class="ch-stack">
  <strong>Default stack</strong>
  <span>First item</span>
  <span>Second item</span>
</div>
<div class="ch-stack ch-stack--sm">
  <strong>Small stack</strong>
  <span>First item</span>
  <span>Second item</span>
</div>
""",
    },
    "cluster": {
        "title": "Cluster",
        "desc": "Wrapping row for buttons, badges, chips and toolbar items.",
        "css_class": ".ch-cluster",
        "sizes": [
            (".ch-cluster--xs", "0.25rem gap"),
            (".ch-cluster--sm", "0.5rem gap"),
            ("(default)", "0.75rem gap"),
            (".ch-cluster--lg", "1.5rem gap"),
        ],
        "tokens": [
            ("--ch-cluster-gap", "var(--ch-space-3)", "Gap between items."),
        ],
        "a11y": "Wrapped items keep their DOM order. Do not use `order` to change visual order.",
        "example": """
<div class="ch-cluster">
  <button class="ch-button" type="button">Save</button>
  <button class="ch-button ch-button--secondary" type="button">Cancel</button>
  <span class="ch-badge ch-badge--success">Ready</span>
</div>
<div class="ch-cluster ch-cluster--between">
  <strong>Left group</strong>
  <span class="ch-badge">Right group</span>
</div>
""",
    },
    "grid": {
        "title": "Grid",
        "desc": "Responsive CSS grid for card lists, forms and sidebar layouts.",
        "css_class": ".ch-grid",
        "sizes": [
            (".ch-grid--2 / --3 / --4 / --6", "Fixed column counts that stack to one column at 720px and below"),
            (".ch-grid--auto", "Auto-fit columns with a 220px minimum"),
            (".ch-grid--sidebar / --sidebar-right", "Sidebar column plus main column"),
        ],
        "tokens": [
            ("--ch-grid-columns", "1", "Column count for fixed grids."),
            ("--ch-grid-gap", "var(--ch-space-4)", "Gap between cells."),
            ("--ch-grid-min", "220px", "Minimum column width for `--auto`."),
            ("--ch-grid-aside", "260px", "Sidebar column width."),
        ],
        "a11y": "Grid changes visual placement only. Keep DOM order and heading order unchanged.",
        "example": """
<div class="ch-grid ch-grid--3">
  <div class="ch-card"><div class="ch-card__body">Cell 1</div></div>
  <div class="ch-card"><div class="ch-card__body">Cell 2</div></div>
  <div class="ch-card"><div class="ch-card__body">Cell 3</div></div>
</div>
<div class="ch-grid ch-grid--auto">
  <div class="ch-card"><div class="ch-card__body">Auto cell A</div></div>
  <div class="ch-card"><div class="ch-card__body">Auto cell B</div></div>
  <div class="ch-card"><div class="ch-card__body">Auto cell C</div></div>
</div>
""",
    },
    "divider": {
        "title": "Divider",
        "desc": "Horizontal or vertical separator with an optional text label.",
        "css_class": ".ch-divider",
        "sizes": [
            (".ch-divider--vertical", "Vertical separator inside a flex row"),
            (".ch-divider--strong", "Stronger border color"),
            (".ch-divider--labelled", "Horizontal line with a text label in the middle"),
        ],
        "tokens": [
            ("--ch-divider-space", "var(--ch-space-4)", "Space around the divider."),
        ],
        "a11y": "Use `<hr>` for a thematic break. Decorative separators can be a `<div aria-hidden=\"true\">`.",
        "example": """
<p>Section one</p>
<hr class="ch-divider" />
<p>Section two</p>
<div class="ch-divider ch-divider--labelled" role="separator"><span>or</span></div>
<p class="ch-cluster">
  <span>Left</span>
  <span class="ch-divider ch-divider--vertical" aria-hidden="true"></span>
  <span>Right</span>
</p>
""",
    },
}

for name, doc in layout_docs.items():
    sizes = "\n".join(f"| `{cls}` | {desc} |" for cls, desc in doc["sizes"])
    tokens = "\n".join(f"| `{var}` | `{default}` | {purpose} |" for var, default, purpose in doc["tokens"])
    readme = f"""# {doc['title']}

{doc['desc']}

## Files

- `{name}.css` — styles for this primitive.
- `example.html` — working HTML example.
- `README.md` — this document.

## Usage

```html
{doc['example'].strip()}
```

## Classes

`{doc['css_class']}` is the base class. Modifiers:

| Class | Result |
|---|---|
{sizes}

## Customization

| Token | Default | Purpose |
|---|---|---|
{tokens}

Override these tokens on the element or on `:root` to change the spacing without editing the CSS file.

## Accessibility

{doc['a11y']}

## Theming

The primitive uses semantic color tokens only where needed and follows `data-ch-theme` and `data-theme` automatically.
"""
    write(f"layout/{name}/README.md", readme)
    write(f"layout/{name}/example.html", example_page(doc["title"], doc["desc"], doc["example"]))


# ------------------------------------------------------------ patterns
write("patterns/forms/forms.css", """
/* Choryak Design System — Forms pattern
   Composes fields, inputs, selects, checkboxes and buttons. */

.ch-form {
  display: flex;
  flex-direction: column;
  gap: var(--ch-space-5);
  width: 100%;
  min-width: 0;
}

.ch-form__section {
  display: flex;
  flex-direction: column;
  gap: var(--ch-space-3);
  min-width: 0;
  margin: 0;
  padding: 0;
  border: 0;
}

.ch-fieldset {
  display: flex;
  flex-direction: column;
  gap: var(--ch-space-3);
  min-width: 0;
  margin: 0;
  padding: 0;
  border: 0;
}

.ch-fieldset > legend {
  margin-bottom: var(--ch-space-1);
  padding: 0;
}

.ch-form-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--ch-space-4);
  min-width: 0;
}

.ch-form-grid--3 {
  grid-template-columns: repeat(3, minmax(0, 1fr));
}

.ch-form__full {
  grid-column: 1 / -1;
}

.ch-form__hint {
  margin: 0;
  color: var(--ch-color-text-muted);
  font-size: var(--ch-text-xs);
  line-height: var(--ch-leading-normal);
}

.ch-form__actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  gap: var(--ch-space-2);
  padding-top: var(--ch-space-2);
}

.ch-form__actions--split {
  justify-content: space-between;
}

@media (max-width: 640px) {
  .ch-form-grid,
  .ch-form-grid--3 {
    grid-template-columns: minmax(0, 1fr);
  }

  .ch-form__actions {
    justify-content: stretch;
  }

  .ch-form__actions .ch-button {
    flex: 1 1 auto;
  }
}
""")

write("patterns/forms/README.md", """# Forms pattern

Layout helper for a complete form. It composes the public field controls instead of restyling them.

## Files

- `forms.css` — form layout classes.
- `example.html` — full form example.
- `README.md` — this document.

## Classes

| Class | Role |
|---|---|
| `.ch-form` | Vertical form wrapper with section spacing. |
| `.ch-form__section` | One group of fields. |
| `.ch-fieldset` | Borderless `<fieldset>` used with `<legend>`. |
| `.ch-form-grid` | Two-column field grid; one column at 640px and below. |
| `.ch-form-grid--3` | Three-column field grid. |
| `.ch-form__full` | Spans all grid columns. |
| `.ch-form__actions` | Right-aligned action row. |
| `.ch-form__hint` | Muted helper line for the whole form. |

## Quick start

Load the form pattern plus the components it uses: `input`, `select`, `textarea`, `checkbox`, `button`.

```html
<form class="ch-form">
  <div class="ch-form-grid">
    <div class="ch-field">
      <label class="ch-field__label" for="name">Full name</label>
      <input class="ch-input" id="name" type="text" />
    </div>
    <div class="ch-field">
      <label class="ch-field__label" for="school">School</label>
      <div class="ch-select-wrap">
        <select class="ch-select" id="school"><option>School 12</option></select>
      </div>
    </div>
  </div>
  <button class="ch-button" type="submit">Save</button>
</form>
```

See `example.html` for a complete working form.

## Accessibility

- Wrap related controls in `<fieldset>` and `<legend>`.
- Keep the submit button last in DOM order.
- Show errors next to the field with `aria-describedby` and `aria-invalid`.
- The two-column grid stacks automatically on small screens.

## Customization

Override spacing tokens on the form: `--ch-space-4` between grid cells, or add your own class to change `gap` on `.ch-form`.
""")

write("patterns/forms/example.html", example_page(
    "Forms pattern",
    "A complete form composed from the field, input, select, textarea, checkbox and button components.",
    """
<form class="ch-form">
  <fieldset class="ch-fieldset">
    <legend class="ch-field__label">Student details</legend>
    <div class="ch-form-grid">
      <div class="ch-field">
        <label class="ch-field__label" for="pf-name">Full name</label>
        <input class="ch-input" id="pf-name" type="text" placeholder="Abdughafur Khujzoda" />
      </div>
      <div class="ch-field">
        <label class="ch-field__label" for="pf-school">School</label>
        <div class="ch-select-wrap">
          <select class="ch-select" id="pf-school">
            <option value="12" selected>School 12</option>
            <option value="7">School 7</option>
          </select>
        </div>
      </div>
      <div class="ch-field ch-form__full">
        <label class="ch-field__label" for="pf-note">Note <span class="ch-field__optional">(optional)</span></label>
        <textarea class="ch-textarea" id="pf-note" placeholder="Add a short note"></textarea>
        <p class="ch-field__hint">Notes stay on this device.</p>
      </div>
    </div>
  </fieldset>
  <fieldset class="ch-fieldset">
    <legend class="ch-field__label">Options</legend>
    <label class="ch-checkbox">
      <input class="ch-checkbox__input" type="checkbox" checked />
      <span class="ch-checkbox__box" aria-hidden="true"></span>
      <span class="ch-checkbox__label">Send a reminder before the quarter ends</span>
    </label>
  </fieldset>
  <div class="ch-form__actions">
    <button class="ch-button ch-button--secondary" type="button">Cancel</button>
    <button class="ch-button" type="submit">Save changes</button>
  </div>
</form>
"""))

write("patterns/settings/settings.css", """
/* Choryak Design System — Settings pattern
   Composes cards, setting rows, switches, segmented controls and buttons. */

.ch-settings {
  display: flex;
  flex-direction: column;
  gap: var(--ch-space-4);
  width: 100%;
  min-width: 0;
}

.ch-settings__group {
  overflow: hidden;
  border: 1px solid var(--ch-color-border);
  border-radius: var(--ch-radius-card);
  background: linear-gradient(
    180deg,
    var(--ch-color-surface),
    var(--ch-color-surface-2)
  );
  box-shadow: var(--ch-shadow-sm);
}

.ch-settings__header {
  padding: var(--ch-space-4) var(--ch-space-4) var(--ch-space-2);
}

.ch-settings__title {
  margin: 0;
  color: var(--ch-color-text);
  font-size: var(--ch-text-md);
  font-weight: var(--ch-weight-black);
  line-height: var(--ch-leading-snug);
  letter-spacing: var(--ch-tracking-tight);
}

.ch-settings__subtitle {
  margin: var(--ch-space-1) 0 0;
  color: var(--ch-color-text-muted);
  font-size: var(--ch-text-xs);
  line-height: var(--ch-leading-normal);
}

.ch-settings__list {
  display: flex;
  flex-direction: column;
}

.ch-setting-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--ch-space-4);
  padding: var(--ch-space-3) var(--ch-space-4);
  border-top: 1px solid var(--ch-color-border-subtle);
}

.ch-setting-row__text {
  display: flex;
  flex-direction: column;
  gap: 0.125rem;
  min-width: 0;
}

.ch-setting-row__label {
  color: var(--ch-color-text);
  font-size: var(--ch-text-sm);
  font-weight: var(--ch-weight-bold);
  line-height: var(--ch-leading-snug);
}

.ch-setting-row__description {
  color: var(--ch-color-text-muted);
  font-size: var(--ch-text-xs);
  line-height: var(--ch-leading-normal);
}

.ch-setting-row__control {
  display: flex;
  align-items: center;
  gap: var(--ch-space-2);
  flex: none;
}

.ch-setting-row--stack {
  flex-direction: column;
  align-items: flex-start;
  gap: var(--ch-space-2);
}

.ch-setting-row--stack .ch-setting-row__control {
  width: 100%;
}

.ch-segmented {
  display: inline-flex;
  align-items: center;
  gap: 2px;
  padding: var(--ch-space-1);
  border: 1px solid var(--ch-color-border);
  border-radius: var(--ch-radius-full);
  background: var(--ch-color-surface-2);
}

.ch-segmented__option {
  min-height: 2rem;
  padding: 0 var(--ch-space-3);
  border: 0;
  border-radius: var(--ch-radius-full);
  background: transparent;
  color: var(--ch-color-text-muted);
  font-family: inherit;
  font-size: var(--ch-text-xs);
  font-weight: var(--ch-weight-heavy);
  line-height: 1;
  white-space: nowrap;
  cursor: pointer;
  transition:
    color var(--ch-transition-fast),
    background-color var(--ch-transition-fast),
    box-shadow var(--ch-transition-fast);
}

.ch-segmented__option:hover {
  color: var(--ch-color-text);
}

.ch-segmented__option:focus-visible {
  outline: 2px solid var(--ch-color-focus-ring);
  outline-offset: 2px;
}

.ch-segmented__option[aria-pressed="true"],
.ch-segmented__option[aria-checked="true"],
.ch-segmented__option.is-active {
  color: var(--ch-color-primary-contrast);
  background: var(--ch-color-primary);
  box-shadow: var(--ch-shadow-brand);
}

.ch-segmented--full {
  display: flex;
  width: 100%;
}

.ch-segmented--full .ch-segmented__option {
  flex: 1 1 0;
}

@media (max-width: 520px) {
  .ch-setting-row {
    flex-wrap: wrap;
  }
}
""")

write("patterns/settings/README.md", """# Settings pattern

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
""")

write("patterns/settings/example.html", example_page(
    "Settings pattern",
    "Settings groups that compose switch, segmented control and button components.",
    """
<div class="ch-settings">
  <section class="ch-settings__group">
    <header class="ch-settings__header">
      <h2 class="ch-settings__title">Appearance</h2>
      <p class="ch-settings__subtitle">Choose how the app looks on this device.</p>
    </header>
    <div class="ch-settings__list">
      <div class="ch-setting-row">
        <div class="ch-setting-row__text">
          <span class="ch-setting-row__label">Theme</span>
          <span class="ch-setting-row__description">Light, dark or follow the system.</span>
        </div>
        <div class="ch-setting-row__control">
          <div class="ch-segmented" role="group" aria-label="Theme">
            <button class="ch-segmented__option" type="button" aria-pressed="true">Light</button>
            <button class="ch-segmented__option" type="button" aria-pressed="false">Dark</button>
            <button class="ch-segmented__option" type="button" aria-pressed="false">System</button>
          </div>
        </div>
      </div>
      <div class="ch-setting-row">
        <div class="ch-setting-row__text">
          <span class="ch-setting-row__label">Sound effects</span>
          <span class="ch-setting-row__description">Play a short tone when a grade is added.</span>
        </div>
        <div class="ch-setting-row__control">
          <label class="ch-switch">
            <input class="ch-switch__input" type="checkbox" role="switch" checked />
            <span class="ch-switch__track" aria-hidden="true"><span class="ch-switch__thumb"></span></span>
            <span class="ch-visually-hidden">Sound effects</span>
          </label>
        </div>
      </div>
      <div class="ch-setting-row">
        <div class="ch-setting-row__text">
          <span class="ch-setting-row__label">Vibration</span>
          <span class="ch-setting-row__description">Vibrate on supported phones.</span>
        </div>
        <div class="ch-setting-row__control">
          <label class="ch-switch">
            <input class="ch-switch__input" type="checkbox" role="switch" />
            <span class="ch-switch__track" aria-hidden="true"><span class="ch-switch__thumb"></span></span>
            <span class="ch-visually-hidden">Vibration</span>
          </label>
        </div>
      </div>
    </div>
  </section>
  <section class="ch-settings__group">
    <header class="ch-settings__header">
      <h2 class="ch-settings__title">Data</h2>
    </header>
    <div class="ch-settings__list">
      <div class="ch-setting-row">
        <div class="ch-setting-row__text">
          <span class="ch-setting-row__label">Backup</span>
          <span class="ch-setting-row__description">Export all grades and notes to a JSON file.</span>
        </div>
        <div class="ch-setting-row__control">
          <button class="ch-button ch-button--sm" type="button">Export</button>
        </div>
      </div>
    </div>
  </section>
</div>
"""))

write("patterns/page-header/page-header.css", """
/* Choryak Design System — Page header pattern */

.ch-page-header {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: var(--ch-space-4);
  width: 100%;
  padding-bottom: var(--ch-space-4);
  border-bottom: 1px solid var(--ch-color-border-subtle);
}

.ch-page-header__main {
  display: flex;
  flex-direction: column;
  gap: var(--ch-space-1-5);
  min-width: 0;
}

.ch-page-header__eyebrow {
  color: var(--ch-color-primary-emphasis);
  font-size: var(--ch-text-2xs);
  font-weight: var(--ch-weight-black);
  letter-spacing: var(--ch-tracking-wider);
  text-transform: uppercase;
}

.ch-page-header__title {
  margin: 0;
  color: var(--ch-color-text);
  font-size: clamp(1.5rem, 4vw, 2.25rem);
  font-weight: var(--ch-weight-black);
  line-height: var(--ch-leading-tight);
  letter-spacing: var(--ch-tracking-tight);
}

.ch-page-header__description {
  max-width: 42rem;
  margin: 0;
  color: var(--ch-color-text-muted);
  font-size: var(--ch-text-sm);
  line-height: var(--ch-leading-normal);
}

.ch-page-header__actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--ch-space-2);
}

.ch-page-header--center {
  flex-direction: column;
  align-items: center;
  text-align: center;
}

.ch-page-header--center .ch-page-header__main {
  align-items: center;
}

@media (max-width: 640px) {
  .ch-page-header {
    align-items: flex-start;
  }
}
""")

write("patterns/page-header/README.md", """# Page header pattern

Page title block with optional eyebrow, description and action buttons.

## Files

- `page-header.css` — layout classes.
- `example.html` — working example.
- `README.md` — this document.

## Classes

| Class | Role |
|---|---|
| `.ch-page-header` | Header row with bottom border. |
| `.ch-page-header__main` | Column with eyebrow, title and description. |
| `.ch-page-header__eyebrow` | Small uppercase label above the title. |
| `.ch-page-header__title` | Page `<h1>`. |
| `.ch-page-header__description` | Muted summary line. |
| `.ch-page-header__actions` | Action buttons, added with `ch-button`. |
| `.ch-page-header--center` | Centered layout. |

## Quick start

```html
<header class="ch-page-header">
  <div class="ch-page-header__main">
    <h1 class="ch-page-header__title">Quarter results</h1>
    <p class="ch-page-header__description">School 12 · Class 7A</p>
  </div>
  <div class="ch-page-header__actions">
    <button class="ch-button" type="button">Add grade</button>
  </div>
</header>
```

## Accessibility

- Use one `<h1>` per page for the main title.
- Action buttons follow the title in DOM order.
- Keep the eyebrow text short; screen readers read it as part of the header.

## Customization

Change the title size with the `font-size` of `.ch-page-header__title`, or override the spacing tokens.
""")

write("patterns/page-header/example.html", example_page(
    "Page header pattern",
    "Header with title, description and actions.",
    """
<header class="ch-page-header">
  <div class="ch-page-header__main">
    <span class="ch-page-header__eyebrow">School 12 · Class 7A</span>
    <h1 class="ch-page-header__title">Quarter results</h1>
    <p class="ch-page-header__description">Check the average, the class percentage and the notes for this quarter.</p>
  </div>
  <div class="ch-page-header__actions">
    <button class="ch-button ch-button--secondary" type="button">Export</button>
    <button class="ch-button" type="button">Add grade</button>
  </div>
</header>
"""))

write("patterns/empty-pages/empty-pages.css", """
/* Choryak Design System — Empty pages pattern
   Page-level wrapper for first-run, no-results and empty sections.
   The example composes the ch-empty-state component inside. */

.ch-empty-page {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: var(--ch-space-4);
  width: 100%;
  min-height: min(60vh, 34rem);
  padding: var(--ch-space-10) var(--ch-space-4);
  text-align: center;
}

.ch-empty-page__eyebrow {
  color: var(--ch-color-primary-emphasis);
  font-size: var(--ch-text-2xs);
  font-weight: var(--ch-weight-black);
  letter-spacing: var(--ch-tracking-wider);
  text-transform: uppercase;
}

.ch-empty-page__title {
  margin: 0;
  color: var(--ch-color-text);
  font-size: clamp(1.5rem, 5vw, 2.25rem);
  font-weight: var(--ch-weight-black);
  line-height: var(--ch-leading-tight);
  letter-spacing: var(--ch-tracking-tight);
}

.ch-empty-page__description {
  max-width: 34rem;
  margin: 0;
  color: var(--ch-color-text-muted);
  font-size: var(--ch-text-base);
  line-height: var(--ch-leading-relaxed);
}

.ch-empty-page__actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: var(--ch-space-2);
  margin-top: var(--ch-space-2);
}

.ch-empty-page__card {
  width: 100%;
  max-width: 36rem;
}
""")

write("patterns/empty-pages/README.md", """# Empty pages pattern

Page-level empty layout for first-run screens, empty sections and no-result pages.

## Files

- `empty-pages.css` — page layout classes.
- `example.html` — working example that composes `ch-empty-state`.
- `README.md` — this document.

## Classes

| Class | Role |
|---|---|
| `.ch-empty-page` | Centered vertical page section. |
| `.ch-empty-page__eyebrow` | Optional small label. |
| `.ch-empty-page__title` | Large page heading. |
| `.ch-empty-page__description` | Muted explanation. |
| `.ch-empty-page__actions` | Action row. |
| `.ch-empty-page__card` | Optional card wrapper for the content. |

## Quick start

This pattern only provides the page layout. Use the `empty-state` component for the icon, title and actions:

```html
<section class="ch-empty-page">
  <div class="ch-empty-state ch-empty-state--card ch-empty-page__card">
    <span class="ch-empty-state__icon" aria-hidden="true">✦</span>
    <h1 class="ch-empty-state__title">No notes yet</h1>
    <p class="ch-empty-state__description">Create your first note to keep lesson ideas in one place.</p>
    <div class="ch-empty-state__actions">
      <button class="ch-button" type="button">New note</button>
    </div>
  </div>
</section>
```

## Accessibility

- One main heading on the page; use `<h1>` when this is the whole page.
- Give the primary action clear text.
- Keep decorative icons hidden with `aria-hidden="true"`.

## Customization

Adjust `min-height` on `.ch-empty-page` or compose with `ch-page-header` for pages that keep their header.
""")

write("patterns/empty-pages/example.html", example_page(
    "Empty pages pattern",
    "A page-level empty screen composed with the empty-state component.",
    """
<section class="ch-empty-page">
  <div class="ch-empty-state ch-empty-state--card ch-empty-page__card">
    <span class="ch-empty-state__icon" aria-hidden="true">✦</span>
    <h1 class="ch-empty-state__title">No notes yet</h1>
    <p class="ch-empty-state__description">Create your first note to keep lesson ideas, reminders and parent contacts in one place.</p>
    <div class="ch-empty-state__actions">
      <button class="ch-button" type="button">New note</button>
      <button class="ch-button ch-button--ghost" type="button">Restore from backup</button>
    </div>
  </div>
</section>
"""))

write("patterns/confirmation/confirmation.css", """
/* Choryak Design System — Confirmation pattern
   Content layout for a destructive or important confirmation.
   Use it inside the dialog or modal component. */

.ch-confirmation {
  --ch-confirmation-accent: var(--ch-color-primary);
  --ch-confirmation-accent-soft: var(--ch-color-primary-soft);
  text-align: center;
}

.ch-confirmation--danger {
  --ch-confirmation-accent: var(--ch-color-danger-emphasis);
  --ch-confirmation-accent-soft: var(--ch-color-danger-soft);
}

.ch-confirmation--warning {
  --ch-confirmation-accent: var(--ch-color-warning-emphasis);
  --ch-confirmation-accent-soft: var(--ch-color-warning-soft);
}

.ch-confirmation__icon {
  display: grid;
  place-items: center;
  width: 3.25rem;
  height: 3.25rem;
  margin: 0 auto var(--ch-space-3);
  border-radius: 50%;
  background: var(--ch-confirmation-accent-soft);
  color: var(--ch-confirmation-accent);
  font-size: 1.5rem;
  font-weight: var(--ch-weight-black);
  line-height: 1;
}

.ch-confirmation__title {
  margin: 0;
  color: var(--ch-color-text);
  font-size: var(--ch-text-xl);
  font-weight: var(--ch-weight-black);
  line-height: var(--ch-leading-snug);
  letter-spacing: var(--ch-tracking-tight);
}

.ch-confirmation__text {
  max-width: 30rem;
  margin: var(--ch-space-2) auto 0;
  color: var(--ch-color-text-muted);
  font-size: var(--ch-text-sm);
  line-height: var(--ch-leading-relaxed);
}

.ch-confirmation__actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: var(--ch-space-2);
  width: 100%;
}

.ch-confirmation__detail {
  margin-top: var(--ch-space-3);
  padding: var(--ch-space-3);
  border-radius: var(--ch-radius-md);
  background: var(--ch-color-soft);
  color: var(--ch-color-text-muted);
  font-size: var(--ch-text-xs);
  line-height: var(--ch-leading-normal);
  text-align: left;
}

.ch-confirmation .ch-dialog__footer {
  justify-content: center;
}

@media (max-width: 480px) {
  .ch-confirmation__actions {
    flex-direction: column-reverse;
  }

  .ch-confirmation__actions .ch-button {
    width: 100%;
  }
}
""")

write("patterns/confirmation/README.md", """# Confirmation pattern

Content layout for a confirmation dialog. It composes the `dialog` (or `modal`) and `button` components.

## Files

- `confirmation.css` — content classes.
- `example.html` — working example inside a native dialog.
- `README.md` — this document.

## Classes

| Class | Role |
|---|---|
| `.ch-confirmation` | Applied next to `.ch-dialog` or `.ch-modal__dialog`; centers content. |
| `.ch-confirmation--danger` | Red icon and accent. |
| `.ch-confirmation--warning` | Amber icon and accent. |
| `.ch-confirmation__icon` | Round icon badge at the top. |
| `.ch-confirmation__title` | Question or action title. |
| `.ch-confirmation__text` | Explanation of what will happen. |
| `.ch-confirmation__detail` | Optional box with extra facts. |
| `.ch-confirmation__actions` | Row of action buttons; stacks on small screens. |

## Quick start

```html
<dialog class="ch-dialog ch-dialog--sm ch-confirmation ch-confirmation--danger" aria-labelledby="confirm-title">
  <div class="ch-dialog__body">
    <span class="ch-confirmation__icon" aria-hidden="true">!</span>
    <h2 class="ch-confirmation__title" id="confirm-title">Delete this note?</h2>
    <p class="ch-confirmation__text">This action cannot be undone.</p>
  </div>
  <form method="dialog" class="ch-dialog__footer">
    <div class="ch-confirmation__actions">
      <button class="ch-button ch-button--secondary" value="cancel">Cancel</button>
      <button class="ch-button ch-button--danger" value="confirm">Delete note</button>
    </div>
  </form>
</dialog>
```

## Accessibility

- The title names the dialog through `aria-labelledby`.
- Focus the safe action (Cancel) by default.
- Use clear button labels that name the action ("Delete note"), not just "Yes".
- Use `method="dialog"` forms so Cancel and confirm buttons close the native dialog.

## Customization

Change the accent with `--ch-confirmation-accent` and `--ch-confirmation-accent-soft` on `.ch-confirmation`.
""")

write("patterns/confirmation/example.html", example_page(
    "Confirmation pattern",
    "A destructive confirmation dialog composed with the dialog and button components.",
    """
<dialog class="ch-dialog ch-dialog--sm ch-confirmation ch-confirmation--danger" open aria-labelledby="pc-title" aria-describedby="pc-text">
  <div class="ch-dialog__body">
    <span class="ch-confirmation__icon" aria-hidden="true">!</span>
    <h2 class="ch-confirmation__title" id="pc-title">Delete all grades?</h2>
    <p class="ch-confirmation__text" id="pc-text">All entered grades for School 12 will be removed from this device. This action cannot be undone.</p>
    <div class="ch-confirmation__detail">Tip: export a backup first. You can restore it later from Settings.</div>
  </div>
  <form method="dialog" class="ch-dialog__footer">
    <div class="ch-confirmation__actions">
      <button class="ch-button ch-button--secondary" value="cancel">Keep grades</button>
      <button class="ch-button ch-button--danger" value="confirm">Delete all grades</button>
    </div>
  </form>
</dialog>
"""))

write("patterns/index.css", """
/* Choryak Design System — patterns */
@import url("./forms/forms.css");
@import url("./settings/settings.css");
@import url("./page-header/page-header.css");
@import url("./empty-pages/empty-pages.css");
@import url("./confirmation/confirmation.css");
""")

# ------------------------------------------------------------ component index
components = json.load(open(".freebuff/components.json", encoding="utf-8"))
order = [
    "button", "input", "textarea", "select", "checkbox", "radio", "switch",
    "card", "badge", "avatar", "modal", "dialog", "dropdown", "tooltip",
    "tabs", "accordion", "toast", "alert", "progress", "skeleton", "spinner",
    "table", "pagination", "navigation", "breadcrumb", "sidebar", "navbar",
    "calendar", "date-picker", "empty-state",
]
imports = []
for name in order:
    imports.append(f'@import url("./{name}/{name}.css");')
    if os.path.exists(os.path.join(ROOT, f"components/{name}/{name}.variants.css")):
        imports.append(f'@import url("./{name}/{name}.variants.css");')
write("components/index.css", "/* Choryak Design System — components */\n" + "\n".join(imports))

write("index.css", """
/* Choryak Design System — full entry point
   Import this file to get foundations, layout, components, patterns and utilities. */
@import url("./foundations/index.css");
@import url("./layout/index.css");
@import url("./components/index.css");
@import url("./patterns/index.css");
@import url("./utilities/index.css");
""")

print("patterns, layout docs and indexes written")
