import sys
sys.path.insert(0, ".freebuff")
from ds_lib import write_component

# ------------------------------------------------------------------ button
write_component({
    "name": "button",
    "title": "Button",
    "desc": "Pill-shaped action control with primary, secondary, ghost, outline and danger variants, three sizes, loading and disabled states.",
    "css": """
/* Choryak Design System — Button */

.ch-button {
  --ch-button-bg: var(--ch-color-primary);
  --ch-button-fg: var(--ch-color-primary-contrast);
  --ch-button-border: transparent;
  --ch-button-shadow: var(--ch-shadow-brand);
  --ch-button-height: 2.875rem;
  --ch-button-padding-x: var(--ch-space-4);
  --ch-button-radius: var(--ch-radius-pill);
  --ch-button-font-size: var(--ch-text-sm);

  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--ch-space-2);
  min-height: var(--ch-button-height);
  padding: 0 var(--ch-button-padding-x);
  border: 1px solid var(--ch-button-border);
  border-radius: var(--ch-button-radius);
  background: var(--ch-button-bg);
  color: var(--ch-button-fg);
  box-shadow: var(--ch-button-shadow);
  font-family: inherit;
  font-size: var(--ch-button-font-size);
  font-weight: var(--ch-weight-heavy);
  line-height: 1;
  letter-spacing: var(--ch-tracking-tight);
  text-align: center;
  text-decoration: none;
  white-space: nowrap;
  vertical-align: middle;
  cursor: pointer;
  user-select: none;
  -webkit-tap-highlight-color: transparent;
  transition:
    transform var(--ch-duration-fast) var(--ch-ease-standard),
    background-color var(--ch-duration-fast) var(--ch-ease-standard),
    border-color var(--ch-duration-fast) var(--ch-ease-standard),
    box-shadow var(--ch-duration-fast) var(--ch-ease-standard),
    opacity var(--ch-duration-fast) var(--ch-ease-standard);
}

.ch-button:hover {
  filter: brightness(1.06);
}

.ch-button:active {
  transform: scale(0.96);
}

.ch-button:focus-visible {
  outline: 2px solid var(--ch-color-focus-ring);
  outline-offset: 2px;
}

.ch-button[disabled],
.ch-button[aria-disabled="true"] {
  opacity: 0.55;
  cursor: not-allowed;
  filter: none;
  transform: none;
  box-shadow: none;
}

.ch-button[aria-busy="true"],
.ch-button.is-loading {
  color: transparent;
  cursor: progress;
  pointer-events: none;
}

.ch-button[aria-busy="true"]::after,
.ch-button.is-loading::after {
  content: "";
  position: absolute;
  width: 1.1em;
  height: 1.1em;
  border: 2px solid var(--ch-button-fg);
  border-right-color: transparent;
  border-radius: 50%;
  animation: ch-button-spin 0.7s linear infinite;
}

.ch-button svg {
  width: 1.15em;
  height: 1.15em;
  flex: none;
}

@keyframes ch-button-spin {
  to {
    transform: rotate(360deg);
  }
}
""",
    "variants": """
/* Choryak Design System — Button variants and sizes */

.ch-button--primary {
  --ch-button-bg: var(--ch-color-primary);
  --ch-button-fg: var(--ch-color-primary-contrast);
  --ch-button-border: transparent;
  --ch-button-shadow: var(--ch-shadow-brand);
}

.ch-button--secondary {
  --ch-button-bg: var(--ch-color-primary-soft);
  --ch-button-fg: var(--ch-color-text);
  --ch-button-border: var(--ch-color-border);
  --ch-button-shadow: none;
}

.ch-button--ghost {
  --ch-button-bg: transparent;
  --ch-button-fg: var(--ch-color-text);
  --ch-button-border: transparent;
  --ch-button-shadow: none;
}

.ch-button--outline {
  --ch-button-bg: transparent;
  --ch-button-fg: var(--ch-color-primary);
  --ch-button-border: var(--ch-color-primary-border);
  --ch-button-shadow: none;
}

.ch-button--danger {
  --ch-button-bg: var(--ch-color-danger);
  --ch-button-fg: #ffffff;
  --ch-button-border: transparent;
  --ch-button-shadow: 0 12px 28px rgba(239, 68, 68, 0.22);
}

.ch-button--success {
  --ch-button-bg: var(--ch-color-success);
  --ch-button-fg: #ffffff;
  --ch-button-border: transparent;
  --ch-button-shadow: 0 12px 28px rgba(16, 185, 129, 0.2);
}

.ch-button--ghost:hover,
.ch-button--outline:hover,
.ch-button--secondary:hover {
  background: var(--ch-color-surface-hover);
  filter: none;
}

.ch-button--outline:hover {
  background: var(--ch-color-primary-soft);
}

.ch-button--sm {
  --ch-button-height: 2.25rem;
  --ch-button-padding-x: var(--ch-space-3);
  --ch-button-font-size: var(--ch-text-xs);
}

.ch-button--lg {
  --ch-button-height: 3.25rem;
  --ch-button-padding-x: var(--ch-space-6);
  --ch-button-font-size: var(--ch-text-md);
}

.ch-button--icon {
  --ch-button-padding-x: 0;
  width: var(--ch-button-height);
}

.ch-button--block {
  width: 100%;
}

.ch-button--pill {
  --ch-button-radius: var(--ch-radius-pill);
}

.ch-button--rounded {
  --ch-button-radius: var(--ch-radius-control);
}
""",
    "classes": [
        (".ch-button", "Base button. Works on `<button>`, `<a>` and `<input type=\"button\">`."),
        (".ch-button--block", "Full-width button."),
        (".ch-button--icon", "Square icon-only button. Add `aria-label`."),
    ],
    "variant_docs": [
        (".ch-button--primary", "Brand blue fill (default look)."),
        (".ch-button--secondary", "Soft blue fill with a light border."),
        (".ch-button--ghost", "Transparent background, text color foreground."),
        (".ch-button--outline", "Transparent background with a brand border and blue text."),
        (".ch-button--danger", "Red fill for destructive actions."),
        (".ch-button--success", "Green fill for positive confirmation."),
    ],
    "size_docs": [
        (".ch-button--sm", "36px min-height, small text."),
        ("(default)", "46px min-height, 0.8125rem text."),
        (".ch-button--lg", "52px min-height, 1rem text."),
    ],
    "states": [
        "Default: filled, pill radius, brand shadow.",
        "Hover: slight brightness increase (ghost, outline and secondary switch to a soft surface).",
        "Active: scales to 0.96.",
        "Focus-visible: 2px outline in `--ch-color-focus-ring`.",
        "Disabled: `disabled` or `aria-disabled=\"true\"` lowers opacity and removes shadow and motion.",
        "Loading: `aria-busy=\"true\"` or `.is-loading` hides the label and shows a spinner.",
    ],
    "a11y": [
        "Use `<button type=\"button\">` for actions and `<a href=\"...\">` for navigation.",
        "Icon-only buttons must have an `aria-label`.",
        "Do not replace the label with an icon without a text alternative.",
        "Keep `disabled` for inactive controls; use `aria-disabled=\"true\"` when the control must stay focusable.",
        "The loading spinner is decorative; keep the label in the DOM so screen readers can read it.",
    ],
    "tokens": [
        ("--ch-button-bg", "var(--ch-color-primary)", "Background color."),
        ("--ch-button-fg", "var(--ch-color-primary-contrast)", "Text and icon color."),
        ("--ch-button-border", "transparent", "Border color."),
        ("--ch-button-shadow", "var(--ch-shadow-brand)", "Drop shadow."),
        ("--ch-button-height", "2.875rem", "Minimum height."),
        ("--ch-button-padding-x", "var(--ch-space-4)", "Horizontal padding."),
        ("--ch-button-radius", "var(--ch-radius-pill)", "Corner radius."),
    ],
    "css_snippet": """
.ch-button {
  --ch-button-radius: var(--ch-radius-control);
  --ch-button-height: 3rem;
  --ch-button-padding-x: var(--ch-space-5);
}
""",
    "notes": "Load `button.css` and `button.variants.css`, or use the merged `dist/components/button.css`. Quarter27 uses this component with its legacy `.btn` adapter rules.",
    "example": """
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
""",
})

# ------------------------------------------------------------------ input
write_component({
    "name": "input",
    "title": "Input",
    "desc": "Single-line text field with label, hint, error message and native states.",
    "css": """
/* Choryak Design System — Input */

.ch-field {
  display: flex;
  flex-direction: column;
  gap: var(--ch-space-1-5);
  min-width: 0;
}

.ch-field__label {
  display: inline-flex;
  align-items: center;
  gap: var(--ch-space-1-5);
  color: var(--ch-color-text);
  font-size: var(--ch-text-sm);
  font-weight: var(--ch-weight-bold);
  line-height: var(--ch-leading-snug);
}

.ch-field__optional {
  color: var(--ch-color-text-subtle);
  font-size: var(--ch-text-xs);
  font-weight: var(--ch-weight-medium);
}

.ch-field__hint {
  margin: 0;
  color: var(--ch-color-text-muted);
  font-size: var(--ch-text-xs);
  line-height: var(--ch-leading-normal);
}

.ch-field__error {
  margin: 0;
  color: var(--ch-color-danger);
  font-size: var(--ch-text-xs);
  font-weight: var(--ch-weight-semibold);
  line-height: var(--ch-leading-normal);
}

.ch-field__error:empty {
  display: none;
}

.ch-input {
  width: 100%;
  min-height: 2.75rem;
  padding: 0 var(--ch-space-3);
  border: 1px solid var(--ch-color-input-border);
  border-radius: var(--ch-radius-control);
  color: var(--ch-color-text);
  background: linear-gradient(
    180deg,
    var(--ch-color-surface),
    var(--ch-color-surface-2)
  );
  font-family: inherit;
  font-size: 0.92rem;
  font-weight: var(--ch-weight-semibold);
  line-height: var(--ch-leading-normal);
  outline: none;
  transition:
    border-color var(--ch-duration-fast) var(--ch-ease-standard),
    box-shadow var(--ch-duration-fast) var(--ch-ease-standard),
    background-color var(--ch-duration-fast) var(--ch-ease-standard);
}

.ch-input::placeholder {
  color: var(--ch-color-text-muted);
  opacity: 0.8;
}

.ch-input:hover:not(:disabled):not([aria-invalid="true"]) {
  border-color: var(--ch-color-border-strong);
}

.ch-input:focus-visible,
.ch-input:focus {
  border-color: var(--ch-color-primary);
  box-shadow: var(--ch-shadow-focus);
}

.ch-input[aria-invalid="true"] {
  border-color: var(--ch-color-danger);
}

.ch-input[aria-invalid="true"]:focus {
  box-shadow: 0 0 0 4px var(--ch-color-danger-soft);
}

.ch-input:disabled {
  color: var(--ch-color-text-subtle);
  background: var(--ch-color-surface-inset);
  cursor: not-allowed;
  opacity: 0.7;
}

.ch-input[readonly] {
  background: var(--ch-color-surface-inset);
}
""",
    "variants": """
/* Choryak Design System — Input sizes */

.ch-input--sm {
  min-height: 2.25rem;
  padding: 0 var(--ch-space-2-5);
  border-radius: var(--ch-radius-sm);
  font-size: var(--ch-text-sm);
}

.ch-input--lg {
  min-height: 3.25rem;
  padding: 0 var(--ch-space-5);
  border-radius: var(--ch-radius-lg);
  font-size: var(--ch-text-md);
}

.ch-input--pill {
  border-radius: var(--ch-radius-full);
  padding-inline: var(--ch-space-5);
}
""",
    "classes": [
        (".ch-field", "Wrapper that stacks label, control, hint and error."),
        (".ch-field__label", "Visible label linked to the control with `for` / `id`."),
        (".ch-field__optional", "Muted suffix for optional fields."),
        (".ch-field__hint", "Helper text shown below the control."),
        (".ch-field__error", "Error text. Hidden automatically when empty."),
        (".ch-input", "The text input itself."),
    ],
    "size_docs": [
        (".ch-input--sm", "36px min-height."),
        ("(default)", "44px min-height."),
        (".ch-input--lg", "52px min-height, larger radius."),
        (".ch-input--pill", "Fully rounded capsule."),
    ],
    "states": [
        "Default and placeholder.",
        "Hover: stronger border.",
        "Focus / focus-visible: brand border and soft focus ring.",
        "Invalid: `aria-invalid=\"true\"` turns the border and ring red.",
        "Disabled: muted surface and `not-allowed` cursor.",
        "Read-only: inset surface.",
    ],
    "a11y": [
        "Always connect a visible `<label>` with `for` and `id`. Do not use placeholder as a label.",
        "Add `aria-describedby` pointing to the hint or error element when present.",
        "Set `aria-invalid=\"true\"` on invalid controls and show a specific error message.",
        "Use the correct `type` and `inputmode` so mobile keyboards match the data.",
    ],
    "tokens": [
        ("--ch-color-input-bg", "theme value", "Background source token."),
        ("--ch-color-input-border", "theme value", "Resting border color."),
        ("--ch-radius-control", "1rem", "Corner radius."),
    ],
    "css_snippet": """
.ch-input {
  min-height: 3rem;
  border-radius: var(--ch-radius-lg);
  font-weight: var(--ch-weight-medium);
}
""",
    "example": """
<div class="ch-field">
  <label class="ch-field__label" for="ch-input-name">Full name</label>
  <input class="ch-input" id="ch-input-name" type="text" placeholder="Abdughafur Khujzoda" />
  <p class="ch-field__hint">Use the name shown in your documents.</p>
</div>
<div class="ch-field">
  <label class="ch-field__label" for="ch-input-email">Email <span class="ch-field__optional">(optional)</span></label>
  <input class="ch-input" id="ch-input-email" type="email" placeholder="name@example.com" />
</div>
<div class="ch-field">
  <label class="ch-field__label" for="ch-input-school">School number</label>
  <input class="ch-input" id="ch-input-school" type="text" value="12a" aria-invalid="true" aria-describedby="ch-input-school-error" />
  <p class="ch-field__error" id="ch-input-school-error">Use digits only.</p>
</div>
<div class="ch-field">
  <label class="ch-field__label" for="ch-input-disabled">Disabled</label>
  <input class="ch-input" id="ch-input-disabled" type="text" value="Read-only value" disabled />
</div>
""",
})

# ------------------------------------------------------------------ textarea
write_component({
    "name": "textarea",
    "title": "Textarea",
    "desc": "Multi-line text field for notes, descriptions and long messages.",
    "css": """
/* Choryak Design System — Textarea */

.ch-textarea {
  width: 100%;
  min-height: 7.5rem;
  padding: var(--ch-space-3);
  border: 1px solid var(--ch-color-input-border);
  border-radius: var(--ch-radius-control);
  color: var(--ch-color-text);
  background: linear-gradient(
    180deg,
    var(--ch-color-surface),
    var(--ch-color-surface-2)
  );
  font-family: inherit;
  font-size: 0.92rem;
  font-weight: var(--ch-weight-semibold);
  line-height: var(--ch-leading-relaxed);
  resize: vertical;
  outline: none;
  transition:
    border-color var(--ch-duration-fast) var(--ch-ease-standard),
    box-shadow var(--ch-duration-fast) var(--ch-ease-standard);
}

.ch-textarea::placeholder {
  color: var(--ch-color-text-muted);
  opacity: 0.8;
}

.ch-textarea:hover:not(:disabled):not([aria-invalid="true"]) {
  border-color: var(--ch-color-border-strong);
}

.ch-textarea:focus-visible,
.ch-textarea:focus {
  border-color: var(--ch-color-primary);
  box-shadow: var(--ch-shadow-focus);
}

.ch-textarea[aria-invalid="true"] {
  border-color: var(--ch-color-danger);
}

.ch-textarea[aria-invalid="true"]:focus {
  box-shadow: 0 0 0 4px var(--ch-color-danger-soft);
}

.ch-textarea:disabled {
  color: var(--ch-color-text-subtle);
  background: var(--ch-color-surface-inset);
  cursor: not-allowed;
  opacity: 0.7;
}

.ch-textarea[readonly] {
  background: var(--ch-color-surface-inset);
}
""",
    "variants": """
/* Choryak Design System — Textarea sizes */

.ch-textarea--sm {
  min-height: 5rem;
  padding: var(--ch-space-2);
  border-radius: var(--ch-radius-sm);
  font-size: var(--ch-text-sm);
}

.ch-textarea--lg {
  min-height: 10rem;
  padding: var(--ch-space-4);
  border-radius: var(--ch-radius-lg);
  font-size: var(--ch-text-md);
}

.ch-textarea--no-resize {
  resize: none;
}
""",
    "classes": [
        (".ch-textarea", "Multi-line text control. Use it inside `.ch-field` with a label."),
    ],
    "size_docs": [
        (".ch-textarea--sm", "Small minimum height."),
        ("(default)", "7.5rem minimum height."),
        (".ch-textarea--lg", "10rem minimum height."),
    ],
    "states": [
        "Default, hover and focus states mirror the input component.",
        "Invalid via `aria-invalid=\"true\"`.",
        "Disabled and read-only use an inset surface.",
    ],
    "responsive": "The textarea fills the available width and only changes its height with `resize: vertical`.",
    "a11y": [
        "Connect a visible `<label>` with `for` and `id`.",
        "Do not disable vertical resizing unless the layout requires it.",
        "Add `aria-describedby` for hints and errors.",
    ],
    "tokens": [
        ("--ch-radius-control", "1rem", "Corner radius."),
        ("--ch-color-input-border", "theme value", "Resting border color."),
    ],
    "example": """
<div class="ch-field">
  <label class="ch-field__label" for="ch-textarea-note">Lesson note</label>
  <textarea class="ch-textarea" id="ch-textarea-note" placeholder="Write a short note about the lesson..."></textarea>
  <p class="ch-field__hint">Use at least 10 characters for a useful note.</p>
</div>
<div class="ch-field">
  <label class="ch-field__label" for="ch-textarea-small">Small textarea</label>
  <textarea class="ch-textarea ch-textarea--sm" id="ch-textarea-small">Short message</textarea>
</div>
<div class="ch-field">
  <label class="ch-field__label" for="ch-textarea-disabled">Disabled</label>
  <textarea class="ch-textarea" id="ch-textarea-disabled" disabled>This field is locked.</textarea>
</div>
""",
})

# ------------------------------------------------------------------ select
write_component({
    "name": "select",
    "title": "Select",
    "desc": "Native select control styled to match the input component, with a custom chevron.",
    "css": """
/* Choryak Design System — Select */

.ch-select-wrap {
  position: relative;
  display: block;
  min-width: 0;
}

.ch-select {
  width: 100%;
  min-height: 2.75rem;
  padding: 0 var(--ch-space-10) 0 var(--ch-space-3);
  border: 1px solid var(--ch-color-input-border);
  border-radius: var(--ch-radius-control);
  color: var(--ch-color-text);
  background: linear-gradient(
    180deg,
    var(--ch-color-surface),
    var(--ch-color-surface-2)
  );
  font-family: inherit;
  font-size: 0.92rem;
  font-weight: var(--ch-weight-semibold);
  line-height: var(--ch-leading-normal);
  appearance: none;
  -webkit-appearance: none;
  cursor: pointer;
  outline: none;
  transition:
    border-color var(--ch-duration-fast) var(--ch-ease-standard),
    box-shadow var(--ch-duration-fast) var(--ch-ease-standard);
}

.ch-select-wrap::after {
  content: "";
  position: absolute;
  top: 50%;
  right: var(--ch-space-4);
  width: 0.5rem;
  height: 0.5rem;
  border-right: 2px solid var(--ch-color-text-muted);
  border-bottom: 2px solid var(--ch-color-text-muted);
  pointer-events: none;
  transform: translateY(-70%) rotate(45deg);
}

.ch-select:hover:not(:disabled):not([aria-invalid="true"]) {
  border-color: var(--ch-color-border-strong);
}

.ch-select:focus-visible,
.ch-select:focus {
  border-color: var(--ch-color-primary);
  box-shadow: var(--ch-shadow-focus);
}

.ch-select[aria-invalid="true"] {
  border-color: var(--ch-color-danger);
}

.ch-select:disabled {
  color: var(--ch-color-text-subtle);
  background: var(--ch-color-surface-inset);
  cursor: not-allowed;
  opacity: 0.7;
}

.ch-select option {
  color: var(--ch-color-text);
  background: var(--ch-color-surface-elevated);
}
""",
    "variants": """
/* Choryak Design System — Select sizes */

.ch-select--sm {
  min-height: 2.25rem;
  padding-left: var(--ch-space-2-5);
  border-radius: var(--ch-radius-sm);
  font-size: var(--ch-text-sm);
}

.ch-select--lg {
  min-height: 3.25rem;
  padding-left: var(--ch-space-5);
  border-radius: var(--ch-radius-lg);
  font-size: var(--ch-text-md);
}
""",
    "classes": [
        (".ch-select-wrap", "Positioning wrapper that draws the chevron."),
        (".ch-select", "The native `<select>` element."),
    ],
    "size_docs": [
        (".ch-select--sm", "36px min-height."),
        ("(default)", "44px min-height."),
        (".ch-select--lg", "52px min-height."),
    ],
    "states": [
        "Default, hover and focus states match the input component.",
        "Invalid via `aria-invalid=\"true\"`.",
        "Disabled uses an inset surface.",
    ],
    "responsive": "The select fills its container width. On small screens keep labels above the control.",
    "a11y": [
        "Use a real `<select>` with a `<label>` so native keyboard and mobile pickers work.",
        "Place the first option as a placeholder (`value=\"\"`) when no value is selected yet.",
        "Use `aria-invalid` and `aria-describedby` for validation messages.",
    ],
    "tokens": [
        ("--ch-radius-control", "1rem", "Corner radius."),
        ("--ch-space-10", "2.5rem", "Right padding reserved for the chevron."),
    ],
    "example": """
<div class="ch-field">
  <label class="ch-field__label" for="ch-select-school">School</label>
  <div class="ch-select-wrap">
    <select class="ch-select" id="ch-select-school">
      <option value="">Choose a school</option>
      <option value="7">School 7</option>
      <option value="12" selected>School 12</option>
    </select>
  </div>
  <p class="ch-field__hint">You can change this later in Settings.</p>
</div>
<div class="ch-field">
  <label class="ch-field__label" for="ch-select-size">Small select</label>
  <div class="ch-select-wrap">
    <select class="ch-select ch-select--sm" id="ch-select-size">
      <option>Term 1</option>
      <option>Term 2</option>
    </select>
  </div>
</div>
<div class="ch-field">
  <label class="ch-field__label" for="ch-select-disabled">Disabled</label>
  <div class="ch-select-wrap">
    <select class="ch-select" id="ch-select-disabled" disabled>
      <option>Locked option</option>
    </select>
  </div>
</div>
""",
})

# ------------------------------------------------------------------ checkbox
write_component({
    "name": "checkbox",
    "title": "Checkbox",
    "desc": "Custom checkbox with a hidden native input, keyboard focus ring, checked, indeterminate and disabled states.",
    "css": """
/* Choryak Design System — Checkbox */

.ch-checkbox {
  position: relative;
  display: inline-flex;
  align-items: flex-start;
  gap: var(--ch-space-2-5);
  color: var(--ch-color-text);
  font-size: var(--ch-text-base);
  font-weight: var(--ch-weight-semibold);
  line-height: var(--ch-leading-normal);
  cursor: pointer;
  user-select: none;
}

.ch-checkbox__input {
  position: absolute;
  width: 1px;
  height: 1px;
  margin: 0;
  opacity: 0;
  pointer-events: none;
}

.ch-checkbox__box {
  position: relative;
  flex: 0 0 auto;
  width: 1.375rem;
  height: 1.375rem;
  margin-top: 0.0625rem;
  border: 1.5px solid var(--ch-color-border-strong);
  border-radius: 0.5rem;
  background: var(--ch-color-surface);
  transition:
    background-color var(--ch-duration-fast) var(--ch-ease-standard),
    border-color var(--ch-duration-fast) var(--ch-ease-standard),
    box-shadow var(--ch-duration-fast) var(--ch-ease-standard);
}

.ch-checkbox__box::after {
  content: "";
  position: absolute;
  top: 45%;
  left: 50%;
  width: 0.32rem;
  height: 0.6rem;
  border-right: 2px solid #ffffff;
  border-bottom: 2px solid #ffffff;
  opacity: 0;
  transform: translate(-50%, -55%) rotate(45deg) scale(0.6);
  transition:
    opacity var(--ch-duration-fast) var(--ch-ease-standard),
    transform var(--ch-duration-fast) var(--ch-ease-spring);
}

.ch-checkbox__input:checked + .ch-checkbox__box {
  border-color: var(--ch-color-primary);
  background: var(--ch-color-primary);
}

.ch-checkbox__input:checked + .ch-checkbox__box::after {
  opacity: 1;
  transform: translate(-50%, -55%) rotate(45deg) scale(1);
}

.ch-checkbox__input:indeterminate + .ch-checkbox__box {
  border-color: var(--ch-color-primary);
  background: var(--ch-color-primary);
}

.ch-checkbox__input:indeterminate + .ch-checkbox__box::after {
  top: 50%;
  width: 0.6rem;
  height: 2px;
  border: 0;
  background: #ffffff;
  opacity: 1;
  transform: translate(-50%, -50%) rotate(0deg);
}

.ch-checkbox__input:focus-visible + .ch-checkbox__box {
  outline: 2px solid var(--ch-color-focus-ring);
  outline-offset: 2px;
}

.ch-checkbox:hover .ch-checkbox__box {
  border-color: var(--ch-color-primary);
}

.ch-checkbox__input:disabled + .ch-checkbox__box {
  opacity: 0.5;
  border-color: var(--ch-color-border);
}

.ch-checkbox:has(.ch-checkbox__input:disabled) {
  color: var(--ch-color-text-subtle);
  cursor: not-allowed;
}

.ch-checkbox__label {
  min-width: 0;
}

.ch-checkbox__description {
  display: block;
  margin-top: 0.125rem;
  color: var(--ch-color-text-muted);
  font-size: var(--ch-text-xs);
  font-weight: var(--ch-weight-regular);
}
""",
    "variants": """
/* Choryak Design System — Checkbox sizes and groups */

.ch-checkbox-group {
  display: flex;
  flex-direction: column;
  gap: var(--ch-space-3);
}

.ch-checkbox-group--inline {
  flex-direction: row;
  flex-wrap: wrap;
  gap: var(--ch-space-4);
}

.ch-checkbox--sm {
  gap: var(--ch-space-2);
  font-size: var(--ch-text-sm);
}

.ch-checkbox--sm .ch-checkbox__box {
  width: 1.125rem;
  height: 1.125rem;
  border-radius: 0.4rem;
}

.ch-checkbox--lg {
  gap: var(--ch-space-3);
  font-size: var(--ch-text-md);
}

.ch-checkbox--lg .ch-checkbox__box {
  width: 1.625rem;
  height: 1.625rem;
  border-radius: 0.5625rem;
}
""",
    "classes": [
        (".ch-checkbox", "Label wrapper. Clicking the label toggles the input."),
        (".ch-checkbox__input", "Native checkbox, visually hidden but focusable."),
        (".ch-checkbox__box", "Painted box. Decorative, hidden from assistive tech."),
        (".ch-checkbox__label", "Text label."),
        (".ch-checkbox__description", "Optional muted secondary text."),
    ],
    "variant_docs": [
        (".ch-checkbox-group", "Vertical list of checkboxes."),
        (".ch-checkbox-group--inline", "Wrapping horizontal list."),
    ],
    "size_docs": [
        (".ch-checkbox--sm", "Smaller box and text."),
        ("(default)", "22px box."),
        (".ch-checkbox--lg", "26px box."),
    ],
    "states": [
        "Unchecked, checked and indeterminate (`input.indeterminate = true`).",
        "Hover: brand border on the box.",
        "Focus-visible: outline on the painted box.",
        "Disabled: reduced opacity, muted label and `not-allowed` cursor.",
    ],
    "a11y": [
        "Keep the native checkbox in the DOM. Never remove it.",
        "Wrap the input and label text in one `<label>` so the hit area is large.",
        "Do not use a checkbox for an action that takes effect immediately; use `ch-switch` instead.",
        "Add `aria-describedby` when you render `.ch-checkbox__description`.",
    ],
    "tokens": [
        ("--ch-color-primary", "theme value", "Checked fill color."),
        ("--ch-radius-sm", "0.75rem", "Related radius token."),
    ],
    "css_snippet": """
.ch-checkbox__box {
  width: 1.5rem;
  height: 1.5rem;
  border-radius: 0.55rem;
}
""",
    "notes": "The `:has()` rule for the disabled label is progressive enhancement. Older browsers still show the dimmed box and block the input.",
    "example": """
<fieldset class="ch-fieldset">
  <legend class="ch-field__label">Notifications</legend>
  <div class="ch-checkbox-group">
    <label class="ch-checkbox">
      <input class="ch-checkbox__input" type="checkbox" checked />
      <span class="ch-checkbox__box" aria-hidden="true"></span>
      <span class="ch-checkbox__label">Grade reminders<span class="ch-checkbox__description">Show a reminder before the term ends.</span></span>
    </label>
    <label class="ch-checkbox">
      <input class="ch-checkbox__input" type="checkbox" />
      <span class="ch-checkbox__box" aria-hidden="true"></span>
      <span class="ch-checkbox__label">Weekly summary</span>
    </label>
    <label class="ch-checkbox">
      <input class="ch-checkbox__input" type="checkbox" disabled />
      <span class="ch-checkbox__box" aria-hidden="true"></span>
      <span class="ch-checkbox__label">Disabled option</span>
    </label>
  </div>
</fieldset>
""",
})

# ------------------------------------------------------------------ radio
write_component({
    "name": "radio",
    "title": "Radio",
    "desc": "Custom radio button that keeps the native input for keyboard and screen-reader support.",
    "css": """
/* Choryak Design System — Radio */

.ch-radio {
  position: relative;
  display: inline-flex;
  align-items: flex-start;
  gap: var(--ch-space-2-5);
  color: var(--ch-color-text);
  font-size: var(--ch-text-base);
  font-weight: var(--ch-weight-semibold);
  line-height: var(--ch-leading-normal);
  cursor: pointer;
  user-select: none;
}

.ch-radio__input {
  position: absolute;
  width: 1px;
  height: 1px;
  margin: 0;
  opacity: 0;
  pointer-events: none;
}

.ch-radio__dot {
  position: relative;
  flex: 0 0 auto;
  width: 1.375rem;
  height: 1.375rem;
  margin-top: 0.0625rem;
  border: 1.5px solid var(--ch-color-border-strong);
  border-radius: 50%;
  background: var(--ch-color-surface);
  transition:
    border-color var(--ch-duration-fast) var(--ch-ease-standard),
    box-shadow var(--ch-duration-fast) var(--ch-ease-standard);
}

.ch-radio__dot::after {
  content: "";
  position: absolute;
  top: 50%;
  left: 50%;
  width: 0.625rem;
  height: 0.625rem;
  border-radius: 50%;
  background: var(--ch-color-primary);
  opacity: 0;
  transform: translate(-50%, -50%) scale(0.4);
  transition:
    opacity var(--ch-duration-fast) var(--ch-ease-standard),
    transform var(--ch-duration-fast) var(--ch-ease-spring);
}

.ch-radio__input:checked + .ch-radio__dot {
  border-color: var(--ch-color-primary);
}

.ch-radio__input:checked + .ch-radio__dot::after {
  opacity: 1;
  transform: translate(-50%, -50%) scale(1);
}

.ch-radio__input:focus-visible + .ch-radio__dot {
  outline: 2px solid var(--ch-color-focus-ring);
  outline-offset: 2px;
}

.ch-radio:hover .ch-radio__dot {
  border-color: var(--ch-color-primary);
}

.ch-radio__input:disabled + .ch-radio__dot {
  opacity: 0.5;
  border-color: var(--ch-color-border);
}

.ch-radio:has(.ch-radio__input:disabled) {
  color: var(--ch-color-text-subtle);
  cursor: not-allowed;
}

.ch-radio__label {
  min-width: 0;
}

.ch-radio__description {
  display: block;
  margin-top: 0.125rem;
  color: var(--ch-color-text-muted);
  font-size: var(--ch-text-xs);
  font-weight: var(--ch-weight-regular);
}
""",
    "variants": """
/* Choryak Design System — Radio groups and sizes */

.ch-radio-group {
  display: flex;
  flex-direction: column;
  gap: var(--ch-space-3);
}

.ch-radio-group--inline {
  flex-direction: row;
  flex-wrap: wrap;
  gap: var(--ch-space-4);
}

.ch-radio--sm {
  gap: var(--ch-space-2);
  font-size: var(--ch-text-sm);
}

.ch-radio--sm .ch-radio__dot {
  width: 1.125rem;
  height: 1.125rem;
}

.ch-radio--lg {
  gap: var(--ch-space-3);
  font-size: var(--ch-text-md);
}

.ch-radio--lg .ch-radio__dot {
  width: 1.625rem;
  height: 1.625rem;
}

.ch-radio--card {
  align-items: center;
  width: 100%;
  padding: var(--ch-space-3) var(--ch-space-4);
  border: 1px solid var(--ch-color-border);
  border-radius: var(--ch-radius-control);
  background: var(--ch-color-surface);
}

.ch-radio--card:has(.ch-radio__input:checked) {
  border-color: var(--ch-color-primary-border);
  background: var(--ch-color-primary-soft);
}
""",
    "classes": [
        (".ch-radio", "Label wrapper for one option."),
        (".ch-radio__input", "Native radio input, visually hidden."),
        (".ch-radio__dot", "Painted circle, decorative."),
        (".ch-radio__label", "Option text."),
        (".ch-radio__description", "Optional muted secondary text."),
    ],
    "variant_docs": [
        (".ch-radio-group", "Vertical radio list."),
        (".ch-radio-group--inline", "Wrapping horizontal list."),
        (".ch-radio--card", "Full-width card style option."),
    ],
    "size_docs": [
        (".ch-radio--sm", "Smaller dot and text."),
        ("(default)", "22px dot."),
        (".ch-radio--lg", "26px dot."),
    ],
    "states": [
        "Unchecked and checked.",
        "Hover: brand border on the dot.",
        "Focus-visible: outline on the painted dot.",
        "Disabled: reduced opacity and muted label.",
    ],
    "a11y": [
        "Give every radio in one group the same `name` attribute.",
        "Wrap the group in `<fieldset>` with a `<legend>` for its question.",
        "Lay out options in one column or a simple row; keep labels short.",
        "Keep the native input so arrow keys move between options.",
    ],
    "tokens": [
        ("--ch-color-primary", "theme value", "Selected dot color."),
        ("--ch-radius-control", "1rem", "Radius for card style options."),
    ],
    "example": """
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
""",
})

# ------------------------------------------------------------------ switch
write_component({
    "name": "switch",
    "title": "Switch",
    "desc": "Instant on/off toggle for settings. The checked state turns the track brand blue.",
    "css": """
/* Choryak Design System — Switch */

.ch-switch {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: var(--ch-space-3);
  min-height: 2.125rem;
  color: var(--ch-color-text);
  font-size: var(--ch-text-base);
  font-weight: var(--ch-weight-semibold);
  line-height: var(--ch-leading-snug);
  cursor: pointer;
  user-select: none;
}

.ch-switch__input {
  position: absolute;
  width: 1px;
  height: 1px;
  margin: 0;
  opacity: 0;
  pointer-events: none;
}

.ch-switch__track {
  position: relative;
  display: inline-flex;
  align-items: center;
  flex: 0 0 auto;
  width: 3.625rem;
  height: 2.125rem;
  padding: 2px;
  border: 1px solid var(--ch-color-border);
  border-radius: var(--ch-radius-full);
  background: rgba(148, 163, 184, 0.35);
  transition:
    background-color var(--ch-duration-moderate) var(--ch-ease-standard),
    border-color var(--ch-duration-moderate) var(--ch-ease-standard);
}

.ch-switch__thumb {
  width: 1.75rem;
  height: 1.75rem;
  border-radius: 50%;
  background: linear-gradient(145deg, #ffffff, #eef2ff);
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.18);
  transition:
    transform var(--ch-duration-moderate) var(--ch-ease-spring),
    width var(--ch-duration-base) var(--ch-ease-standard);
}

.ch-switch__input:checked + .ch-switch__track {
  border-color: var(--ch-color-primary);
  background: var(--ch-color-primary);
}

.ch-switch__input:checked + .ch-switch__track .ch-switch__thumb {
  transform: translateX(1.5rem);
}

.ch-switch:active .ch-switch__thumb {
  width: 2.0625rem;
}

.ch-switch__input:focus-visible + .ch-switch__track {
  outline: 2px solid var(--ch-color-focus-ring);
  outline-offset: 2px;
}

.ch-switch__input:disabled + .ch-switch__track {
  opacity: 0.5;
}

.ch-switch:has(.ch-switch__input:disabled) {
  color: var(--ch-color-text-subtle);
  cursor: not-allowed;
}

.ch-switch__label {
  min-width: 0;
}

.ch-switch__description {
  display: block;
  margin-top: 0.125rem;
  color: var(--ch-color-text-muted);
  font-size: var(--ch-text-xs);
  font-weight: var(--ch-weight-regular);
}
""",
    "variants": """
/* Choryak Design System — Switch sizes and layouts */

.ch-switch--sm {
  gap: var(--ch-space-2);
  min-height: 1.75rem;
  font-size: var(--ch-text-sm);
}

.ch-switch--sm .ch-switch__track {
  width: 2.875rem;
  height: 1.75rem;
}

.ch-switch--sm .ch-switch__thumb {
  width: 1.375rem;
  height: 1.375rem;
}

.ch-switch--sm .ch-switch__input:checked + .ch-switch__track .ch-switch__thumb {
  transform: translateX(1.125rem);
}

.ch-switch--lg {
  gap: var(--ch-space-3);
  min-height: 2.5rem;
  font-size: var(--ch-text-md);
}

.ch-switch--lg .ch-switch__track {
  width: 4.25rem;
  height: 2.5rem;
}

.ch-switch--lg .ch-switch__thumb {
  width: 2.125rem;
  height: 2.125rem;
}

.ch-switch--lg .ch-switch__input:checked + .ch-switch__track .ch-switch__thumb {
  transform: translateX(1.75rem);
}

.ch-switch--between {
  width: 100%;
  justify-content: space-between;
}

.ch-switch--reverse {
  flex-direction: row-reverse;
}
""",
    "classes": [
        (".ch-switch", "Label wrapper for the toggle and its label."),
        (".ch-switch__input", "Native checkbox with `role=\"switch\"`, visually hidden."),
        (".ch-switch__track", "Painted capsule."),
        (".ch-switch__thumb", "Painted thumb inside the capsule."),
        (".ch-switch__label", "Visible label text."),
        (".ch-switch__description", "Optional helper text."),
    ],
    "variant_docs": [
        (".ch-switch--between", "Label on the left, toggle on the right; fills the row."),
        (".ch-switch--reverse", "Toggle before the label."),
    ],
    "size_docs": [
        (".ch-switch--sm", "46 x 28px track."),
        ("(default)", "58 x 34px track."),
        (".ch-switch--lg", "68 x 40px track."),
    ],
    "states": [
        "Off and on (`:checked`).",
        "Active: the thumb stretches while pressed.",
        "Focus-visible: outline around the track.",
        "Disabled: dimmed track and muted label.",
    ],
    "a11y": [
        "Use `<input type=\"checkbox\" role=\"switch\">` inside the label.",
        "Give the switch a visible label; avoid icon-only switches.",
        "Changes take effect immediately. If a change needs saving, use a checkbox or button instead.",
        "The thumb and track are decorative; do not put content inside them.",
    ],
    "tokens": [
        ("--ch-color-primary", "theme value", "On-state track color."),
        ("--ch-radius-full", "999px", "Capsule radius."),
    ],
    "notes": "Quarter27's legacy switch CSS styles bare `input[type=\"checkbox\"]`. The design system switch is scoped to `.ch-switch` and does not touch global inputs.",
    "example": """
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
""",
})

# ------------------------------------------------------------------ card
write_component({
    "name": "card",
    "title": "Card",
    "desc": "Rounded surface for one group of related content. Supports header, body, footer, media and interactive states.",
    "css": """
/* Choryak Design System — Card */

.ch-card {
  --ch-card-padding: var(--ch-space-4);
  --ch-card-radius: var(--ch-radius-card);
  --ch-card-bg: linear-gradient(
    180deg,
    var(--ch-color-surface),
    var(--ch-color-surface-2)
  );
  --ch-card-border: var(--ch-color-border);
  --ch-card-shadow: var(--ch-shadow-lg), var(--ch-shadow-inset);

  position: relative;
  display: flex;
  flex-direction: column;
  min-width: 0;
  overflow: hidden;
  border: 1px solid var(--ch-card-border);
  border-radius: var(--ch-card-radius);
  background: var(--ch-card-bg);
  box-shadow: var(--ch-card-shadow);
  color: var(--ch-color-text);
}

.ch-card__header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: var(--ch-space-3);
  padding: var(--ch-card-padding) var(--ch-card-padding) 0;
}

.ch-card__heading {
  display: flex;
  flex-direction: column;
  gap: var(--ch-space-1);
  min-width: 0;
}

.ch-card__title {
  margin: 0;
  color: var(--ch-color-text);
  font-size: var(--ch-text-lg);
  font-weight: var(--ch-weight-black);
  line-height: var(--ch-leading-snug);
  letter-spacing: var(--ch-tracking-tight);
}

.ch-card__description {
  margin: 0;
  color: var(--ch-color-text-muted);
  font-size: var(--ch-text-sm);
  line-height: var(--ch-leading-normal);
}

.ch-card__body {
  padding: var(--ch-card-padding);
  min-width: 0;
}

.ch-card__header + .ch-card__body {
  padding-top: var(--ch-space-3);
}

.ch-card__footer {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--ch-space-2);
  padding: var(--ch-space-3) var(--ch-card-padding) var(--ch-card-padding);
  border-top: 1px solid var(--ch-color-border-subtle);
}

.ch-card__media {
  display: block;
  width: 100%;
  aspect-ratio: 16 / 9;
  object-fit: cover;
  background: var(--ch-color-surface-inset);
}

.ch-card__media + .ch-card__body,
.ch-card__media + .ch-card__header {
  padding-top: var(--ch-card-padding);
}
""",
    "variants": """
/* Choryak Design System — Card variants and sizes */

.ch-card--interactive {
  transition:
    transform var(--ch-duration-base) var(--ch-ease-standard),
    box-shadow var(--ch-duration-base) var(--ch-ease-standard),
    border-color var(--ch-duration-base) var(--ch-ease-standard);
}

.ch-card--interactive:hover {
  border-color: var(--ch-color-border-strong);
  box-shadow: var(--ch-shadow-xl);
  transform: translateY(-2px);
}

.ch-card--interactive:focus-within {
  border-color: var(--ch-color-primary-border);
}

.ch-card--flat {
  --ch-card-shadow: none;
}

.ch-card--outline {
  --ch-card-bg: transparent;
  --ch-card-shadow: none;
}

.ch-card--brand {
  --ch-card-border: var(--ch-color-primary-border);
  --ch-card-bg: linear-gradient(
    145deg,
    var(--ch-color-primary),
    var(--ch-color-primary-strong)
  );
  --ch-card-shadow: var(--ch-shadow-brand);
  color: var(--ch-color-primary-contrast);
}

.ch-card--brand .ch-card__title,
.ch-card--brand .ch-card__description {
  color: var(--ch-color-primary-contrast);
}

.ch-card--brand .ch-card__description {
  opacity: 0.82;
}

.ch-card--brand .ch-card__footer {
  border-top-color: rgba(255, 255, 255, 0.18);
}

.ch-card--sm {
  --ch-card-padding: var(--ch-space-3);
  --ch-card-radius: var(--ch-radius-lg);
}

.ch-card--sm .ch-card__title {
  font-size: var(--ch-text-md);
}

.ch-card--lg {
  --ch-card-padding: var(--ch-space-6);
}

.ch-card--lg .ch-card__title {
  font-size: var(--ch-text-2xl);
}

.ch-card--stretch {
  height: 100%;
}
""",
    "classes": [
        (".ch-card", "Base card surface."),
        (".ch-card__header", "Top row with title group and optional action."),
        (".ch-card__heading", "Column that stacks title and description."),
        (".ch-card__title", "Card heading, usually an `<h3>`."),
        (".ch-card__description", "Short muted supporting text."),
        (".ch-card__body", "Main content area."),
        (".ch-card__footer", "Bottom action row with a subtle top border."),
        (".ch-card__media", "Full-width image or media at the top of the card."),
    ],
    "variant_docs": [
        (".ch-card--interactive", "Lifts slightly on hover; use when the whole card is clickable."),
        (".ch-card--flat", "No shadow."),
        (".ch-card--outline", "Transparent fill with a border."),
        (".ch-card--brand", "Brand-blue gradient with white text."),
        (".ch-card--stretch", "Fills the height of a grid cell."),
    ],
    "size_docs": [
        (".ch-card--sm", "Tight padding and smaller title."),
        ("(default)", "16px padding, 26px radius."),
        (".ch-card--lg", "24px padding and larger title."),
    ],
    "states": [
        "Default: gradient surface, border and soft shadow.",
        "Interactive hover: stronger border, larger shadow, 2px lift.",
        "Focus-within: brand border when a child control has focus.",
        "Brand variant: inverted content colors.",
    ],
    "responsive": "Cards fill their grid column. Use inside `.ch-grid--auto` for responsive card grids.",
    "a11y": [
        "Use a real heading for `.ch-card__title` so the page outline stays correct.",
        "When the whole card is a link, wrap the title in the link and stretch it with CSS; do not nest interactive controls inside another button.",
        "Images need meaningful `alt` text, or `alt=\"\"` when decorative.",
    ],
    "tokens": [
        ("--ch-card-padding", "var(--ch-space-4)", "Inner spacing."),
        ("--ch-card-radius", "var(--ch-radius-card)", "Corner radius."),
        ("--ch-card-bg", "gradient surface", "Background."),
        ("--ch-card-border", "var(--ch-color-border)", "Border color."),
        ("--ch-card-shadow", "var(--ch-shadow-lg)", "Shadow."),
    ],
    "css_snippet": """
.ch-card {
  --ch-card-radius: var(--ch-radius-modal);
  --ch-card-padding: var(--ch-space-5);
  --ch-card-border: var(--ch-color-primary-border);
}
""",
    "notes": "Quarter27 uses `.ch-card` on its legacy `.card` elements. Its page stylesheet sets the final padding and blur to keep the existing look.",
    "example": """
<article class="ch-card">
  <header class="ch-card__header">
    <div class="ch-card__heading">
      <h2 class="ch-card__title">Quarter result</h2>
      <p class="ch-card__description">Average of all entered grades.</p>
    </div>
    <span class="ch-badge ch-badge--success">Ready</span>
  </header>
  <div class="ch-card__body">
    <p class="ch-text-3xl ch-font-black">4.62</p>
  </div>
  <footer class="ch-card__footer">
    <button class="ch-button ch-button--sm" type="button">Open details</button>
    <button class="ch-button ch-button--sm ch-button--ghost" type="button">Dismiss</button>
  </footer>
</article>
<div class="ch-grid ch-grid--auto">
  <div class="ch-card ch-card--interactive ch-card--sm">
    <div class="ch-card__body">Interactive small card</div>
  </div>
  <div class="ch-card ch-card--outline ch-card--sm">
    <div class="ch-card__body">Outline card</div>
  </div>
  <div class="ch-card ch-card--brand ch-card--sm">
    <div class="ch-card__body">Brand card</div>
  </div>
</div>
""",
})

print("batch 1 done")
