import sys
sys.path.insert(0, ".freebuff")
from ds_lib import write_component

# ------------------------------------------------------------------ badge
write_component({
    "name": "badge",
    "title": "Badge",
    "desc": "Compact status label with soft semantic colors, optional dot and solid style.",
    "css": """
/* Choryak Design System — Badge */

.ch-badge {
  --ch-badge-bg: var(--ch-color-primary-soft);
  --ch-badge-fg: var(--ch-color-primary-emphasis);
  --ch-badge-border: transparent;

  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--ch-space-1-5);
  min-height: 1.5rem;
  padding: 0.1875rem 0.625rem;
  border: 1px solid var(--ch-badge-border);
  border-radius: var(--ch-radius-full);
  background: var(--ch-badge-bg);
  color: var(--ch-badge-fg);
  font-family: inherit;
  font-size: var(--ch-text-2xs);
  font-weight: var(--ch-weight-black);
  line-height: 1.2;
  letter-spacing: var(--ch-tracking-wide);
  text-transform: uppercase;
  white-space: nowrap;
  vertical-align: middle;
}

.ch-badge__dot {
  width: 0.4375rem;
  height: 0.4375rem;
  flex: none;
  border-radius: 50%;
  background: currentColor;
}
""",
    "variants": """
/* Choryak Design System — Badge variants and sizes */

.ch-badge--neutral {
  --ch-badge-bg: var(--ch-color-soft);
  --ch-badge-fg: var(--ch-color-text-muted);
}

.ch-badge--primary {
  --ch-badge-bg: var(--ch-color-primary-soft);
  --ch-badge-fg: var(--ch-color-primary-emphasis);
}

.ch-badge--success {
  --ch-badge-bg: var(--ch-color-success-soft);
  --ch-badge-fg: var(--ch-color-success-emphasis);
}

.ch-badge--warning {
  --ch-badge-bg: var(--ch-color-warning-soft);
  --ch-badge-fg: var(--ch-color-warning-emphasis);
}

.ch-badge--danger {
  --ch-badge-bg: var(--ch-color-danger-soft);
  --ch-badge-fg: var(--ch-color-danger-emphasis);
}

.ch-badge--info {
  --ch-badge-bg: var(--ch-color-info-soft);
  --ch-badge-fg: var(--ch-color-info-emphasis);
}

.ch-badge--outline {
  --ch-badge-bg: transparent;
  --ch-badge-border: currentColor;
}

.ch-badge--solid {
  --ch-badge-bg: var(--ch-color-primary);
  --ch-badge-fg: var(--ch-color-primary-contrast);
}

.ch-badge--sm {
  min-height: 1.25rem;
  padding: 0.0625rem 0.45rem;
  font-size: 0.625rem;
}

.ch-badge--lg {
  min-height: 1.875rem;
  padding: 0.25rem 0.8rem;
  font-size: var(--ch-text-xs);
}
""",
    "classes": [
        (".ch-badge", "Base badge; default look is soft primary."),
        (".ch-badge__dot", "Small status dot that inherits the badge text color."),
    ],
    "variant_docs": [
        (".ch-badge--neutral", "Neutral gray-blue."),
        (".ch-badge--primary", "Brand blue (default)."),
        (".ch-badge--success", "Green, for completed or positive states."),
        (".ch-badge--warning", "Amber, for pending states."),
        (".ch-badge--danger", "Red, for errors or overdue states."),
        (".ch-badge--info", "Light blue, for information."),
        (".ch-badge--outline", "Transparent background with a colored border."),
        (".ch-badge--solid", "Solid brand fill with white text."),
    ],
    "size_docs": [
        (".ch-badge--sm", "20px min-height."),
        ("(default)", "24px min-height."),
        (".ch-badge--lg", "30px min-height."),
    ],
    "states": [
        "Static element. Use `aria-live=\"polite\"` on a parent when a badge changes on its own.",
        "The dot inherits `currentColor`, so it always matches the variant.",
    ],
    "a11y": [
        "Text inside a badge is real text and is read by screen readers.",
        "Do not use color alone to communicate status. Include a word such as \"Done\" or \"Late\".",
        "Avoid making badges the only label of an interactive control.",
    ],
    "tokens": [
        ("--ch-badge-bg", "var(--ch-color-primary-soft)", "Background color per variant."),
        ("--ch-badge-fg", "var(--ch-color-primary-emphasis)", "Text color per variant."),
        ("--ch-badge-border", "transparent", "Border color."),
    ],
    "example": """
<div class="ch-cluster">
  <span class="ch-badge">Primary</span>
  <span class="ch-badge ch-badge--neutral">Neutral</span>
  <span class="ch-badge ch-badge--success"><span class="ch-badge__dot"></span>Done</span>
  <span class="ch-badge ch-badge--warning">Pending</span>
  <span class="ch-badge ch-badge--danger">Late</span>
  <span class="ch-badge ch-badge--info">Info</span>
</div>
<div class="ch-cluster">
  <span class="ch-badge ch-badge--outline">Outline</span>
  <span class="ch-badge ch-badge--solid">Solid</span>
  <span class="ch-badge ch-badge--sm">Small</span>
  <span class="ch-badge ch-badge--lg">Large</span>
</div>
""",
})

# ------------------------------------------------------------------ avatar
write_component({
    "name": "avatar",
    "title": "Avatar",
    "desc": "Circular profile image or initials with optional presence status and overlapping groups.",
    "css": """
/* Choryak Design System — Avatar */

.ch-avatar {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: none;
  width: 2.5rem;
  height: 2.5rem;
  border-radius: 50%;
  background: linear-gradient(
    135deg,
    var(--ch-color-primary),
    var(--ch-color-accent)
  );
  color: var(--ch-color-primary-contrast);
  font-size: var(--ch-text-sm);
  font-weight: var(--ch-weight-black);
  line-height: 1;
  letter-spacing: var(--ch-tracking-wide);
  text-transform: uppercase;
  vertical-align: middle;
  user-select: none;
}

.ch-avatar__image {
  display: block;
  width: 100%;
  height: 100%;
  border-radius: inherit;
  object-fit: cover;
}

.ch-avatar__initials {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
  border-radius: inherit;
}

.ch-avatar__status {
  position: absolute;
  right: -0.0625rem;
  bottom: -0.0625rem;
  width: 0.75rem;
  height: 0.75rem;
  border: 2px solid var(--ch-color-surface-elevated);
  border-radius: 50%;
  background: var(--ch-color-text-subtle);
}

.ch-avatar__status--online {
  background: var(--ch-color-success);
}

.ch-avatar__status--busy {
  background: var(--ch-color-danger);
}

.ch-avatar__status--away {
  background: var(--ch-color-warning);
}

.ch-avatar__status--offline {
  background: var(--ch-color-text-subtle);
}
""",
    "variants": """
/* Choryak Design System — Avatar sizes, shapes, colors and groups */

.ch-avatar--xs {
  font-size: 0.5625rem;
}

.ch-avatar--xs,
.ch-avatar--sm {
  --ch-avatar-size: 1.5rem;
}

.ch-avatar--sm {
  font-size: var(--ch-text-2xs);
}

.ch-avatar--md {
  --ch-avatar-size: 2.5rem;
}

.ch-avatar--lg {
  --ch-avatar-size: 3.25rem;
  font-size: var(--ch-text-md);
}

.ch-avatar--xl {
  --ch-avatar-size: 4rem;
  font-size: var(--ch-text-lg);
}

.ch-avatar--xs,
.ch-avatar--sm,
.ch-avatar--md,
.ch-avatar--lg,
.ch-avatar--xl {
  width: var(--ch-avatar-size);
  height: var(--ch-avatar-size);
}

.ch-avatar--rounded {
  border-radius: var(--ch-radius-md);
}

.ch-avatar--neutral {
  background: var(--ch-color-soft);
  color: var(--ch-color-text-muted);
}

.ch-avatar--success {
  background: linear-gradient(135deg, var(--ch-color-success), #34d399);
  color: #ffffff;
}

.ch-avatar--warm {
  background: linear-gradient(135deg, var(--ch-color-danger), #fb923c);
  color: #ffffff;
}

.ch-avatar-group {
  display: inline-flex;
  align-items: center;
}

.ch-avatar-group .ch-avatar {
  border: 2px solid var(--ch-color-surface-elevated);
  margin-left: -0.625rem;
}

.ch-avatar-group .ch-avatar:first-child {
  margin-left: 0;
}
""",
    "classes": [
        (".ch-avatar", "Base avatar container. Shows initials when no image is present."),
        (".ch-avatar__image", "Profile image that fills the avatar."),
        (".ch-avatar__initials", "Initials layer, uppercase."),
        (".ch-avatar__status", "Optional presence dot at the bottom right."),
    ],
    "variant_docs": [
        (".ch-avatar--neutral", "Muted gray surface."),
        (".ch-avatar--success", "Green gradient."),
        (".ch-avatar--warm", "Red-orange gradient."),
        (".ch-avatar--rounded", "Rounded square instead of a circle."),
        (".ch-avatar__status--online", "Green presence dot."),
        (".ch-avatar__status--busy", "Red presence dot."),
        (".ch-avatar__status--away", "Amber presence dot."),
        (".ch-avatar__status--offline", "Muted presence dot."),
    ],
    "size_docs": [
        (".ch-avatar--xs", "24px."),
        (".ch-avatar--sm", "24px with smaller type."),
        ("(default)", "40px."),
        (".ch-avatar--md", "40px explicit."),
        (".ch-avatar--lg", "52px."),
        (".ch-avatar--xl", "64px."),
    ],
    "states": [
        "Image loaded: `.ch-avatar__image` covers the avatar.",
        "No image: initials show on the gradient background.",
        "Presence: combine `.ch-avatar__status` with a modifier.",
        "Group: `.ch-avatar-group` overlaps avatars by 10px.",
    ],
    "a11y": [
        "Give `<img>` a meaningful `alt` (the person's name) or `alt=\"\"` when the name is adjacent text.",
        "Mark the initials layer with `aria-hidden=\"true\"` when the image has the same name in `alt`.",
        "Status dots are visual only. Add a visually hidden label such as \"Online\" when the status matters.",
    ],
    "tokens": [
        ("--ch-color-primary", "theme value", "Gradient start."),
        ("--ch-color-accent", "theme value", "Gradient end."),
    ],
    "example": """
<div class="ch-cluster ch-cluster--lg">
  <span class="ch-avatar ch-avatar--xs" aria-hidden="true">Ч</span>
  <span class="ch-avatar ch-avatar--sm" aria-hidden="true">АҲ</span>
  <span class="ch-avatar" aria-hidden="true">БС<span class="ch-avatar__status ch-avatar__status--online"></span></span>
  <span class="ch-avatar ch-avatar--lg ch-avatar--neutral" aria-hidden="true">12</span>
  <span class="ch-avatar ch-avatar--xl ch-avatar--warm" aria-hidden="true">Ч</span>
  <span class="ch-avatar ch-avatar--lg ch-avatar--rounded ch-avatar--success" aria-hidden="true">7</span>
</div>
<div class="ch-avatar-group">
  <span class="ch-avatar ch-avatar--sm" aria-hidden="true">А</span>
  <span class="ch-avatar ch-avatar--sm ch-avatar--neutral" aria-hidden="true">Б</span>
  <span class="ch-avatar ch-avatar--sm ch-avatar--warm" aria-hidden="true">В</span>
  <span class="ch-avatar ch-avatar--sm ch-avatar--success" aria-hidden="true">Г</span>
</div>
""",
})

# ------------------------------------------------------------------ modal
write_component({
    "name": "modal",
    "title": "Modal",
    "desc": "Overlay dialog with header, scrollable body and footer actions. Opens with `:target` or the `.is-open` class; JavaScript toggles the state.",
    "css": """
/* Choryak Design System — Modal */

.ch-modal {
  position: fixed;
  inset: 0;
  z-index: 2000;
  display: none;
  align-items: flex-end;
  justify-content: center;
  padding: var(--ch-space-4);
  overflow-y: auto;
  overscroll-behavior: contain;
  background: var(--ch-color-overlay);
  -webkit-backdrop-filter: blur(var(--ch-blur-md));
  backdrop-filter: blur(var(--ch-blur-md));
}

.ch-modal:target,
.ch-modal.is-open {
  display: flex;
  animation: ch-modal-fade var(--ch-duration-base) var(--ch-ease-standard) both;
}

.ch-modal[hidden] {
  display: none;
}

.ch-modal__dialog {
  position: relative;
  display: flex;
  flex-direction: column;
  width: 100%;
  max-width: 30rem;
  max-height: calc(100vh - 2rem);
  max-height: calc(100dvh - 2rem);
  margin: auto;
  overflow: hidden;
  border: 1px solid var(--ch-color-border);
  border-radius: var(--ch-radius-modal);
  background: linear-gradient(
    180deg,
    var(--ch-color-surface),
    var(--ch-color-surface-2)
  );
  color: var(--ch-color-text);
  box-shadow: var(--ch-shadow-xl);
  animation: ch-modal-rise var(--ch-duration-moderate) var(--ch-ease-out) both;
}

.ch-modal__header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: var(--ch-space-3);
  padding: var(--ch-space-5) var(--ch-space-5) 0;
}

.ch-modal__title {
  margin: 0;
  font-size: var(--ch-text-xl);
  font-weight: var(--ch-weight-black);
  line-height: var(--ch-leading-snug);
  letter-spacing: var(--ch-tracking-tight);
}

.ch-modal__description {
  margin: var(--ch-space-1) 0 0;
  color: var(--ch-color-text-muted);
  font-size: var(--ch-text-sm);
  line-height: var(--ch-leading-normal);
}

.ch-modal__close {
  display: inline-grid;
  place-items: center;
  flex: none;
  width: 2.25rem;
  height: 2.25rem;
  padding: 0;
  border: 1px solid var(--ch-color-border);
  border-radius: 50%;
  background: var(--ch-color-soft);
  color: var(--ch-color-text);
  font-size: 1.25rem;
  line-height: 1;
  text-decoration: none;
  cursor: pointer;
  transition: background-color var(--ch-transition-fast);
}

.ch-modal__close:hover {
  background: var(--ch-color-primary-soft);
}

.ch-modal__close:focus-visible {
  outline: 2px solid var(--ch-color-focus-ring);
  outline-offset: 2px;
}

.ch-modal__body {
  padding: var(--ch-space-4) var(--ch-space-5);
  overflow-y: auto;
  overscroll-behavior: contain;
  color: var(--ch-color-text);
  font-size: var(--ch-text-base);
  line-height: var(--ch-leading-relaxed);
}

.ch-modal__footer {
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  gap: var(--ch-space-2);
  padding: var(--ch-space-3) var(--ch-space-5) var(--ch-space-5);
}

@media (max-width: 640px) {
  .ch-modal {
    padding: var(--ch-space-3);
    padding-bottom: max(var(--ch-space-3), env(safe-area-inset-bottom));
  }

  .ch-modal__dialog {
    max-height: 88vh;
    max-height: 88dvh;
  }
}

@keyframes ch-modal-fade {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

@keyframes ch-modal-rise {
  from {
    opacity: 0;
    transform: translateY(14px) scale(0.98);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}
""",
    "variants": """
/* Choryak Design System — Modal sizes and layouts */

.ch-modal--sm .ch-modal__dialog {
  max-width: 22rem;
}

.ch-modal--lg .ch-modal__dialog {
  max-width: 44rem;
}

.ch-modal--xl .ch-modal__dialog {
  max-width: 56rem;
}

.ch-modal--center {
  align-items: center;
}

.ch-modal--sheet .ch-modal__dialog {
  border-radius: var(--ch-radius-modal) var(--ch-radius-modal) 0 0;
}

@media (max-width: 640px) {
  .ch-modal--center .ch-modal__dialog {
    border-radius: var(--ch-radius-modal);
  }
}

.ch-modal__dialog--scroll-body {
  max-height: min(44rem, calc(100dvh - 2rem));
}

.ch-modal--flush .ch-modal__body {
  padding-top: 0;
}
""",
    "classes": [
        (".ch-modal", "Fixed overlay. Add `id` and open it with `:target` or `.is-open`."),
        (".ch-modal__dialog", "Dialog surface inside the overlay."),
        (".ch-modal__header", "Title row with close control."),
        (".ch-modal__title", "Dialog heading, linked by `aria-labelledby`."),
        (".ch-modal__description", "Optional supporting line under the title."),
        (".ch-modal__close", "Close control. Use a `<button>` or an `<a href=\"#!\">`."),
        (".ch-modal__body", "Scrollable content area."),
        (".ch-modal__footer", "Action row aligned to the end."),
    ],
    "variant_docs": [
        (".ch-modal--sm", "22rem max width."),
        ("(default)", "30rem max width."),
        (".ch-modal--lg", "44rem max width."),
        (".ch-modal--xl", "56rem max width."),
        (".ch-modal--center", "Centered vertically on all screens."),
        (".ch-modal--sheet", "Bottom sheet corners on mobile."),
    ],
    "states": [
        "Closed: no `:target` and no `.is-open`; the overlay is `display: none`.",
        "Open: add the `is-open` class or link to the modal `id` (`:target`).",
        "Hidden: the `hidden` attribute always hides the overlay.",
        "Animation: fade overlay and rise dialog; disabled by reduced-motion rules.",
    ],
    "responsive": "On screens up to 640px the dialog sits at the bottom edge with safe-area padding; on larger screens it centers vertically.",
    "a11y": [
        "Set `role=\"dialog\"` and `aria-modal=\"true\"` on the overlay, and link the title with `aria-labelledby`.",
        "Move focus into the dialog when it opens, trap focus inside, and return focus to the trigger on close.",
        "Close on Escape and on overlay click. The CSS does not implement focus management; add a small script or use the native `ch-dialog`.",
        "Use the `hidden` attribute or `.is-open`; do not rely on animation alone.",
    ],
    "tokens": [
        ("--ch-radius-modal", "1.75rem", "Dialog corner radius."),
        ("--ch-color-overlay", "theme value", "Backdrop color."),
        ("--ch-blur-md", "16px", "Backdrop blur radius."),
        ("--ch-shadow-xl", "theme value", "Dialog shadow."),
    ],
    "notes": "This example opens with `:target` only, so it works without JavaScript. Click Open, then click × or the backdrop link to close. For full keyboard support, prefer `ch-dialog` or add focus trapping.",
    "example": """
<div class="ch-cluster">
  <a class="ch-button" href="#ch-modal-demo">Open modal</a>
  <a class="ch-button ch-button--ghost" href="#!">Close any modal (target reset)</a>
</div>
<div class="ch-modal" id="ch-modal-demo" role="dialog" aria-modal="true" aria-labelledby="ch-modal-demo-title">
  <div class="ch-modal__dialog">
    <div class="ch-modal__header">
      <div>
        <h2 class="ch-modal__title" id="ch-modal-demo-title">Delete note?</h2>
        <p class="ch-modal__description">This action cannot be undone.</p>
      </div>
      <a class="ch-modal__close" href="#!" aria-label="Close dialog">×</a>
    </div>
    <div class="ch-modal__body">
      <p>The note will be removed from this device. Export a backup first if you need a copy.</p>
    </div>
    <div class="ch-modal__footer">
      <a class="ch-button ch-button--secondary" href="#!">Cancel</a>
      <a class="ch-button ch-button--danger" href="#!">Delete note</a>
    </div>
  </div>
</div>
""",
})

# ------------------------------------------------------------------ dialog
write_component({
    "name": "dialog",
    "title": "Dialog",
    "desc": "Native `<dialog>` element with a styled backdrop. Use `showModal()` for built-in focus trapping and Escape handling.",
    "css": """
/* Choryak Design System — Dialog (native <dialog>) */

.ch-dialog {
  width: 100%;
  max-width: 30rem;
  max-height: calc(100vh - 2rem);
  max-height: calc(100dvh - 2rem);
  padding: 0;
  overflow: hidden;
  border: 1px solid var(--ch-color-border);
  border-radius: var(--ch-radius-modal);
  background: linear-gradient(
    180deg,
    var(--ch-color-surface),
    var(--ch-color-surface-2)
  );
  color: var(--ch-color-text);
  box-shadow: var(--ch-shadow-xl);
}

.ch-dialog:not([open]) {
  display: none;
}

.ch-dialog::backdrop {
  background: var(--ch-color-overlay);
  -webkit-backdrop-filter: blur(var(--ch-blur-md));
  backdrop-filter: blur(var(--ch-blur-md));
}

.ch-dialog__header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: var(--ch-space-3);
  padding: var(--ch-space-5) var(--ch-space-5) 0;
}

.ch-dialog__title {
  margin: 0;
  font-size: var(--ch-text-xl);
  font-weight: var(--ch-weight-black);
  line-height: var(--ch-leading-snug);
  letter-spacing: var(--ch-tracking-tight);
}

.ch-dialog__description {
  margin: var(--ch-space-1) 0 0;
  color: var(--ch-color-text-muted);
  font-size: var(--ch-text-sm);
  line-height: var(--ch-leading-normal);
}

.ch-dialog__body {
  padding: var(--ch-space-4) var(--ch-space-5);
  overflow-y: auto;
  color: var(--ch-color-text);
  font-size: var(--ch-text-base);
  line-height: var(--ch-leading-relaxed);
}

.ch-dialog__footer {
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  gap: var(--ch-space-2);
  padding: var(--ch-space-3) var(--ch-space-5) var(--ch-space-5);
}

.ch-dialog__close {
  display: inline-grid;
  place-items: center;
  flex: none;
  width: 2.25rem;
  height: 2.25rem;
  padding: 0;
  border: 1px solid var(--ch-color-border);
  border-radius: 50%;
  background: var(--ch-color-soft);
  color: var(--ch-color-text);
  font-size: 1.25rem;
  line-height: 1;
  cursor: pointer;
}

.ch-dialog__close:hover {
  background: var(--ch-color-primary-soft);
}
""",
    "variants": """
/* Choryak Design System — Dialog sizes */

.ch-dialog--sm {
  max-width: 22rem;
}

.ch-dialog--lg {
  max-width: 44rem;
}

.ch-dialog--xl {
  max-width: 56rem;
}

.ch-dialog--full {
  max-width: calc(100vw - 1.5rem);
  max-height: calc(100dvh - 1.5rem);
}

.ch-dialog--flush .ch-dialog__body {
  padding-top: 0;
}
""",
    "classes": [
        (".ch-dialog", "Native `<dialog>` element. Open with `showModal()` or the `open` attribute."),
        (".ch-dialog__header", "Title row."),
        (".ch-dialog__title", "Dialog heading."),
        (".ch-dialog__description", "Muted supporting text."),
        (".ch-dialog__body", "Main content."),
        (".ch-dialog__footer", "Action row."),
        (".ch-dialog__close", "Optional close button in the header."),
    ],
    "variant_docs": [
        (".ch-dialog--sm", "22rem max width."),
        ("(default)", "30rem max width."),
        (".ch-dialog--lg", "44rem max width."),
        (".ch-dialog--xl", "56rem max width."),
        (".ch-dialog--full", "Nearly full-screen dialog."),
    ],
    "states": [
        "Closed: no `open` attribute, `display: none`.",
        "Open (modal): `dialog.showModal()` shows the dialog over `::backdrop` and traps focus.",
        "Open (non-modal): the `open` attribute shows it in the page flow, as in the example.",
        "Backdrop: overlay color plus blur from the theme.",
    ],
    "responsive": "The dialog fills the viewport width up to its max width. Its height is limited to the viewport minus 2rem with internal scrolling.",
    "a11y": [
        "Call `dialog.showModal()` from a trigger button. The browser handles focus trapping, Escape and inert background content.",
        "Label the dialog with `aria-labelledby` pointing at `.ch-dialog__title` and optionally `aria-describedby`.",
        "Close buttons inside a `<form method=\"dialog\">` close the dialog without JavaScript.",
        "Return focus to the trigger after close (`dialog.returnValue` helps identify the chosen action).",
    ],
    "tokens": [
        ("--ch-radius-modal", "1.75rem", "Corner radius."),
        ("--ch-color-overlay", "theme value", "Backdrop color."),
    ],
    "example": """
<dialog class="ch-dialog" open aria-labelledby="ch-dialog-demo-title">
  <div class="ch-dialog__header">
    <div>
      <h2 class="ch-dialog__title" id="ch-dialog-demo-title">Restore backup</h2>
      <p class="ch-dialog__description">Choose how to apply the saved data.</p>
    </div>
    <form method="dialog">
      <button class="ch-dialog__close" aria-label="Close dialog">×</button>
    </form>
  </div>
  <div class="ch-dialog__body">
    <p>Merge keeps current records and adds missing ones. Replace removes current records first.</p>
  </div>
  <form method="dialog" class="ch-dialog__footer">
    <button class="ch-button ch-button--secondary" value="cancel">Cancel</button>
    <button class="ch-button ch-button--secondary" value="merge">Merge</button>
    <button class="ch-button ch-button--danger" value="replace">Replace</button>
  </form>
</dialog>
""",
})

# ------------------------------------------------------------------ dropdown
write_component({
    "name": "dropdown",
    "title": "Dropdown",
    "desc": "Disclosure menu built on native `<details>` and `<summary>`. No JavaScript is needed to open or close it.",
    "css": """
/* Choryak Design System — Dropdown */

.ch-dropdown {
  position: relative;
  display: inline-block;
}

.ch-dropdown__trigger {
  list-style: none;
  cursor: pointer;
}

.ch-dropdown__trigger::-webkit-details-marker {
  display: none;
}

.ch-dropdown__caret {
  width: 0.45rem;
  height: 0.45rem;
  flex: none;
  border-right: 2px solid currentColor;
  border-bottom: 2px solid currentColor;
  transform: translateY(-2px) rotate(45deg);
  transition: transform var(--ch-transition-fast);
}

.ch-dropdown[open] .ch-dropdown__caret {
  transform: translateY(1px) rotate(-135deg);
}

.ch-dropdown__menu {
  position: absolute;
  top: calc(100% + var(--ch-space-1-5));
  left: 0;
  z-index: 200;
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 12.5rem;
  max-width: min(22rem, calc(100vw - 2rem));
  padding: var(--ch-space-1-5);
  border: 1px solid var(--ch-color-border);
  border-radius: var(--ch-radius-md);
  background: var(--ch-color-surface-elevated);
  box-shadow: var(--ch-shadow-md);
  animation: ch-dropdown-in var(--ch-duration-fast) var(--ch-ease-out) both;
}

.ch-dropdown__item {
  display: flex;
  align-items: center;
  gap: var(--ch-space-2);
  width: 100%;
  padding: var(--ch-space-2) var(--ch-space-3);
  border: 0;
  border-radius: var(--ch-radius-sm);
  background: transparent;
  color: var(--ch-color-text);
  font-family: inherit;
  font-size: var(--ch-text-sm);
  font-weight: var(--ch-weight-semibold);
  line-height: var(--ch-leading-snug);
  text-align: left;
  text-decoration: none;
  cursor: pointer;
  transition: background-color var(--ch-transition-fast);
}

.ch-dropdown__item:hover {
  background: var(--ch-color-surface-hover);
}

.ch-dropdown__item:focus-visible {
  outline: 2px solid var(--ch-color-focus-ring);
  outline-offset: -2px;
}

.ch-dropdown__item[aria-disabled="true"],
.ch-dropdown__item:disabled {
  opacity: 0.5;
  pointer-events: none;
}

.ch-dropdown__item--danger {
  color: var(--ch-color-danger-emphasis);
}

.ch-dropdown__item--danger:hover {
  background: var(--ch-color-danger-soft);
}

.ch-dropdown__separator {
  height: 1px;
  margin: var(--ch-space-1) 0;
  border: 0;
  background: var(--ch-color-border-subtle);
}

.ch-dropdown__label {
  padding: var(--ch-space-1-5) var(--ch-space-3);
  color: var(--ch-color-text-subtle);
  font-size: var(--ch-text-2xs);
  font-weight: var(--ch-weight-black);
  letter-spacing: var(--ch-tracking-wide);
  text-transform: uppercase;
}

@keyframes ch-dropdown-in {
  from {
    opacity: 0;
    transform: translateY(-4px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
""",
    "variants": """
/* Choryak Design System — Dropdown positions and widths */

.ch-dropdown--end .ch-dropdown__menu {
  left: auto;
  right: 0;
}

.ch-dropdown--up .ch-dropdown__menu {
  top: auto;
  bottom: calc(100% + var(--ch-space-1-5));
}

.ch-dropdown--full {
  display: block;
  width: 100%;
}

.ch-dropdown--full .ch-dropdown__trigger {
  width: 100%;
}

.ch-dropdown--full .ch-dropdown__menu {
  width: 100%;
  max-width: none;
}

.ch-dropdown--sm .ch-dropdown__menu {
  min-width: 10rem;
}

.ch-dropdown--lg .ch-dropdown__menu {
  min-width: 16rem;
}
""",
    "classes": [
        (".ch-dropdown", "`<details>` wrapper."),
        (".ch-dropdown__trigger", "`<summary>` trigger. Combine with `.ch-button` styles."),
        (".ch-dropdown__caret", "Chevron icon that rotates when open."),
        (".ch-dropdown__menu", "Floating menu panel."),
        (".ch-dropdown__item", "Menu link or button. Use `<a>` or `<button type=\"button\">`."),
        (".ch-dropdown__label", "Group label inside the menu."),
        (".ch-dropdown__separator", "Horizontal divider between groups."),
    ],
    "variant_docs": [
        (".ch-dropdown--end", "Align the menu to the right edge."),
        (".ch-dropdown--up", "Open the menu above the trigger."),
        (".ch-dropdown--full", "Trigger and menu fill the container width."),
        (".ch-dropdown--sm", "10rem minimum menu width."),
        (".ch-dropdown--lg", "16rem minimum menu width."),
    ],
    "states": [
        "Closed: `<details>` without `open`; the menu is not rendered.",
        "Open: native `open` attribute; caret rotates and menu fades in.",
        "Item hover: soft surface highlight.",
        "Item focus-visible: inner outline.",
        "Item disabled: `aria-disabled=\"true\"` or `disabled`.",
        "Danger item: red text and red hover background.",
    ],
    "responsive": "The menu width is capped to the viewport width with `calc(100vw - 2rem)`. Add `.ch-dropdown--end` for triggers near the right edge.",
    "a11y": [
        "Native `<details>` gives keyboard open/close with Enter and Space for free.",
        "Use `<button type=\"button\">` for actions and `<a href=\"...\">` for navigation.",
        "Close the menu after an item action by removing the `open` attribute in your script.",
        "For a select-like menu, set `role=\"menu\"` and `role=\"menuitem\"` and add arrow-key handling; for simple link lists, native semantics are enough.",
    ],
    "tokens": [
        ("--ch-radius-md", "1rem", "Menu radius."),
        ("--ch-color-surface-elevated", "theme value", "Menu background."),
    ],
    "example": """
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
""",
})

# ------------------------------------------------------------------ tooltip
write_component({
    "name": "tooltip",
    "title": "Tooltip",
    "desc": "CSS-only hint bubble driven by a `data-ch-tooltip` attribute. Shows on hover and keyboard focus.",
    "css": """
/* Choryak Design System — Tooltip (CSS-only) */

[data-ch-tooltip] {
  position: relative;
  display: inline-flex;
}

[data-ch-tooltip]::after {
  content: attr(data-ch-tooltip);
  position: absolute;
  left: 50%;
  bottom: calc(100% + 0.5rem);
  z-index: 600;
  width: max-content;
  max-width: 15rem;
  padding: var(--ch-space-1-5) var(--ch-space-2-5);
  border-radius: var(--ch-radius-xs);
  background: var(--ch-color-text);
  color: var(--ch-color-bg);
  box-shadow: var(--ch-shadow-md);
  font-family: var(--ch-font-sans);
  font-size: var(--ch-text-xs);
  font-weight: var(--ch-weight-semibold);
  line-height: var(--ch-leading-snug);
  letter-spacing: 0;
  text-align: center;
  white-space: normal;
  opacity: 0;
  pointer-events: none;
  transform: translate(-50%, 0.25rem);
  transition:
    opacity var(--ch-duration-fast) var(--ch-ease-standard),
    transform var(--ch-duration-fast) var(--ch-ease-standard);
}

[data-ch-tooltip]::before {
  content: "";
  position: absolute;
  left: 50%;
  bottom: calc(100% + 0.0625rem);
  z-index: 601;
  border: 0.3125rem solid transparent;
  border-top-color: var(--ch-color-text);
  opacity: 0;
  pointer-events: none;
  transform: translate(-50%, 0.25rem);
  transition:
    opacity var(--ch-duration-fast) var(--ch-ease-standard),
    transform var(--ch-duration-fast) var(--ch-ease-standard);
}

[data-ch-tooltip]:hover::after,
[data-ch-tooltip]:hover::before,
[data-ch-tooltip]:focus-visible::after,
[data-ch-tooltip]:focus-visible::before {
  opacity: 1;
  transform: translate(-50%, 0);
}
""",
    "variants": """
/* Choryak Design System — Tooltip positions */

[data-ch-tooltip][data-ch-tooltip-pos="bottom"]::after {
  top: calc(100% + 0.5rem);
  bottom: auto;
}

[data-ch-tooltip][data-ch-tooltip-pos="bottom"]::before {
  top: calc(100% + 0.0625rem);
  bottom: auto;
  border-top-color: transparent;
  border-bottom-color: var(--ch-color-text);
}

[data-ch-tooltip][data-ch-tooltip-pos="bottom"]:hover::after,
[data-ch-tooltip][data-ch-tooltip-pos="bottom"]:hover::before,
[data-ch-tooltip][data-ch-tooltip-pos="bottom"]:focus-visible::after,
[data-ch-tooltip][data-ch-tooltip-pos="bottom"]:focus-visible::before {
  transform: translate(-50%, 0);
}

[data-ch-tooltip][data-ch-tooltip-pos="left"]::after {
  top: 50%;
  right: calc(100% + 0.5rem);
  bottom: auto;
  left: auto;
  transform: translate(0.25rem, -50%);
}

[data-ch-tooltip][data-ch-tooltip-pos="left"]::before {
  top: 50%;
  right: calc(100% + 0.0625rem);
  bottom: auto;
  left: auto;
  border-top-color: transparent;
  border-left-color: var(--ch-color-text);
  transform: translate(0.25rem, -50%);
}

[data-ch-tooltip][data-ch-tooltip-pos="left"]:hover::after,
[data-ch-tooltip][data-ch-tooltip-pos="left"]:hover::before,
[data-ch-tooltip][data-ch-tooltip-pos="left"]:focus-visible::after,
[data-ch-tooltip][data-ch-tooltip-pos="left"]:focus-visible::before {
  transform: translate(0, -50%);
}

[data-ch-tooltip][data-ch-tooltip-pos="right"]::after {
  top: 50%;
  bottom: auto;
  left: calc(100% + 0.5rem);
  transform: translate(-0.25rem, -50%);
}

[data-ch-tooltip][data-ch-tooltip-pos="right"]::before {
  top: 50%;
  bottom: auto;
  left: calc(100% + 0.0625rem);
  border-top-color: transparent;
  border-right-color: var(--ch-color-text);
  transform: translate(-0.25rem, -50%);
}

[data-ch-tooltip][data-ch-tooltip-pos="right"]:hover::after,
[data-ch-tooltip][data-ch-tooltip-pos="right"]:hover::before,
[data-ch-tooltip][data-ch-tooltip-pos="right"]:focus-visible::after,
[data-ch-tooltip][data-ch-tooltip-pos="right"]:focus-visible::before {
  transform: translate(0, -50%);
}
""",
    "classes": [
        ("[data-ch-tooltip]", "Trigger attribute. Its value is the tooltip text."),
        ("[data-ch-tooltip-pos]", "Optional position: `top` (default), `bottom`, `left`, `right`."),
    ],
    "variant_docs": [
        ("data-ch-tooltip-pos=\"top\"", "Bubble above the trigger (default)."),
        ("data-ch-tooltip-pos=\"bottom\"", "Bubble below the trigger."),
        ("data-ch-tooltip-pos=\"left\"", "Bubble to the left."),
        ("data-ch-tooltip-pos=\"right\"", "Bubble to the right."),
    ],
    "states": [
        "Hidden by default.",
        "Visible on pointer hover and on keyboard `:focus-visible`.",
        "No JavaScript state; the attribute holds the text.",
    ],
    "responsive": "Tooltips appear on hover and focus. Touch devices do not have hover, so keep the same information available in the visible label or a help text.",
    "a11y": [
        "CSS-generated tooltip text is not reliably announced by screen readers. Add `aria-label` or `aria-describedby` with the same text.",
        "Trigger tooltips from focusable elements only. Do not attach them to plain text or icons without a control.",
        "Keep tooltip text short and do not put links or buttons inside it.",
    ],
    "tokens": [
        ("--ch-radius-xs", "0.5rem", "Bubble radius."),
        ("--ch-color-text", "theme value", "Bubble background."),
        ("--ch-color-bg", "theme value", "Bubble text color."),
    ],
    "example": """
<div class="ch-cluster ch-cluster--lg" style="padding-top: 3rem; padding-bottom: 3rem">
  <button class="ch-button ch-button--secondary" type="button" data-ch-tooltip="Top tooltip" aria-label="Top tooltip">Top</button>
  <button class="ch-button ch-button--secondary" type="button" data-ch-tooltip="Bottom tooltip" data-ch-tooltip-pos="bottom" aria-label="Bottom tooltip">Bottom</button>
  <button class="ch-button ch-button--secondary" type="button" data-ch-tooltip="Left tooltip" data-ch-tooltip-pos="left" aria-label="Left tooltip">Left</button>
  <button class="ch-button ch-button--secondary" type="button" data-ch-tooltip="Right tooltip" data-ch-tooltip-pos="right" aria-label="Right tooltip">Right</button>
</div>
""",
})

# ------------------------------------------------------------------ tabs
write_component({
    "name": "tabs",
    "title": "Tabs",
    "desc": "Pill tab list with panels. A small script switches `aria-selected`, `tabindex` and hidden panels with standard ARIA patterns.",
    "css": """
/* Choryak Design System — Tabs */

.ch-tabs {
  display: flex;
  flex-direction: column;
  gap: var(--ch-space-4);
  min-width: 0;
}

.ch-tabs__list {
  display: flex;
  align-items: center;
  gap: var(--ch-space-1);
  width: fit-content;
  max-width: 100%;
  padding: var(--ch-space-1);
  overflow-x: auto;
  border: 1px solid var(--ch-color-border);
  border-radius: var(--ch-radius-full);
  background: var(--ch-color-surface);
  scrollbar-width: none;
}

.ch-tabs__list::-webkit-scrollbar {
  display: none;
}

.ch-tabs__tab {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--ch-space-2);
  min-height: 2.25rem;
  padding: 0 var(--ch-space-4);
  border: 0;
  border-radius: var(--ch-radius-full);
  background: transparent;
  color: var(--ch-color-text-muted);
  font-family: inherit;
  font-size: var(--ch-text-sm);
  font-weight: var(--ch-weight-heavy);
  line-height: 1;
  white-space: nowrap;
  cursor: pointer;
  transition:
    color var(--ch-transition-fast),
    background-color var(--ch-transition-fast),
    box-shadow var(--ch-transition-fast);
}

.ch-tabs__tab:hover {
  color: var(--ch-color-text);
  background: var(--ch-color-soft);
}

.ch-tabs__tab:focus-visible {
  outline: 2px solid var(--ch-color-focus-ring);
  outline-offset: 2px;
}

.ch-tabs__tab[aria-selected="true"],
.ch-tabs__tab.is-active {
  color: var(--ch-color-primary-contrast);
  background: var(--ch-color-primary);
  box-shadow: var(--ch-shadow-brand);
}

.ch-tabs__tab[disabled] {
  opacity: 0.5;
  cursor: not-allowed;
}

.ch-tabs__panel {
  min-width: 0;
  outline: none;
}

.ch-tabs__panel[hidden] {
  display: none;
}

.ch-tabs__panel:focus-visible {
  outline: 2px solid var(--ch-color-focus-ring);
  outline-offset: 4px;
  border-radius: var(--ch-radius-md);
}
""",
    "variants": """
/* Choryak Design System — Tabs variants */

.ch-tabs--stretch .ch-tabs__list {
  width: 100%;
}

.ch-tabs--stretch .ch-tabs__tab {
  flex: 1 1 0;
}

.ch-tabs--underline .ch-tabs__list {
  gap: var(--ch-space-4);
  padding: 0;
  border: 0;
  border-bottom: 1px solid var(--ch-color-border);
  border-radius: 0;
  background: transparent;
}

.ch-tabs--underline .ch-tabs__tab {
  padding: 0 var(--ch-space-1) var(--ch-space-2);
  border-radius: 0;
  background: transparent;
  box-shadow: none;
}

.ch-tabs--underline .ch-tabs__tab[aria-selected="true"],
.ch-tabs--underline .ch-tabs__tab.is-active {
  color: var(--ch-color-primary);
  background: transparent;
  box-shadow: inset 0 -2px 0 var(--ch-color-primary);
}

.ch-tabs--vertical {
  flex-direction: row;
  align-items: flex-start;
  gap: var(--ch-space-5);
}

.ch-tabs--vertical .ch-tabs__list {
  flex-direction: column;
  align-items: stretch;
  width: 12rem;
  flex: none;
  border-radius: var(--ch-radius-lg);
}

.ch-tabs--vertical .ch-tabs__tab {
  justify-content: flex-start;
  border-radius: var(--ch-radius-md);
}

.ch-tabs--sm .ch-tabs__tab {
  min-height: 1.875rem;
  padding: 0 var(--ch-space-3);
  font-size: var(--ch-text-xs);
}

@media (max-width: 640px) {
  .ch-tabs--vertical {
    flex-direction: column;
  }

  .ch-tabs--vertical .ch-tabs__list {
    flex-direction: row;
    width: fit-content;
    max-width: 100%;
  }
}
""",
    "classes": [
        (".ch-tabs", "Root wrapper."),
        (".ch-tabs__list", "Tab list with `role=\"tablist\"`."),
        (".ch-tabs__tab", "Tab button with `role=\"tab\"`."),
        (".ch-tabs__panel", "Panel with `role=\"tabpanel\"`."),
    ],
    "variant_docs": [
        (".ch-tabs--stretch", "Tabs share the full width equally."),
        (".ch-tabs--underline", "Underline style instead of pills."),
        (".ch-tabs--vertical", "Tab list on the left, panel on the right."),
    ],
    "size_docs": [
        (".ch-tabs--sm", "Smaller tab height and text."),
        ("(default)", "36px tab height."),
    ],
    "states": [
        "Selected: `aria-selected=\"true\"` (or `.is-active`) turns the tab brand blue.",
        "Hover: soft background and stronger text.",
        "Focus-visible: outline around the tab or panel.",
        "Disabled: `disabled` lowers opacity.",
        "Hidden panel: the `hidden` attribute.",
    ],
    "responsive": "The tab list scrolls horizontally when it is wider than the screen. Vertical tabs stack on screens up to 640px.",
    "a11y": [
        "Use the full ARIA tabs pattern: `role=\"tablist\"`, `role=\"tab\"`, `aria-selected`, `aria-controls`, `role=\"tabpanel\"`, `aria-labelledby`.",
        "Keep only the active tab in the tab order (`tabindex=\"0\"`) and give the others `tabindex=\"-1\"`.",
        "Support Arrow Left, Arrow Right, Home and End to move between tabs.",
        "Name each tab. Icon-only tabs need `aria-label`.",
    ],
    "tokens": [
        ("--ch-color-primary", "theme value", "Selected tab background."),
        ("--ch-radius-full", "999px", "Pill radius."),
    ],
    "notes": "The CSS only styles the states. Use the example script below as a starting point for switching tabs.",
    "example_script": """
<script>
  document.querySelectorAll(".ch-tabs").forEach(function (root) {
    var tabs = Array.from(root.querySelectorAll('[role="tab"]'));
    function select(tab) {
      tabs.forEach(function (item) {
        var active = item === tab;
        item.setAttribute("aria-selected", String(active));
        item.tabIndex = active ? 0 : -1;
        var panel = document.getElementById(item.getAttribute("aria-controls"));
        if (panel) panel.hidden = !active;
      });
      tab.focus();
    }
    tabs.forEach(function (tab, index) {
      tab.addEventListener("click", function () { select(tab); });
      tab.addEventListener("keydown", function (event) {
        var next = null;
        if (event.key === "ArrowRight" || event.key === "ArrowDown") next = tabs[(index + 1) % tabs.length];
        if (event.key === "ArrowLeft" || event.key === "ArrowUp") next = tabs[(index - 1 + tabs.length) % tabs.length];
        if (event.key === "Home") next = tabs[0];
        if (event.key === "End") next = tabs[tabs.length - 1];
        if (next) { event.preventDefault(); select(next); }
      });
    });
  });
</script>
""",
    "example": """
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
""",
})

# ------------------------------------------------------------------ accordion
write_component({
    "name": "accordion",
    "title": "Accordion",
    "desc": "Expandable sections built on native `<details>` and `<summary>`, with a rotating chevron and optional exclusive behavior.",
    "css": """
/* Choryak Design System — Accordion */

.ch-accordion-group {
  display: flex;
  flex-direction: column;
  gap: var(--ch-space-2);
}

.ch-accordion {
  overflow: hidden;
  border: 1px solid var(--ch-color-border);
  border-radius: var(--ch-radius-lg);
  background: var(--ch-color-surface);
  color: var(--ch-color-text);
}

.ch-accordion__trigger {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--ch-space-3);
  padding: var(--ch-space-4);
  list-style: none;
  color: var(--ch-color-text);
  font-size: var(--ch-text-base);
  font-weight: var(--ch-weight-bold);
  line-height: var(--ch-leading-snug);
  cursor: pointer;
  transition: background-color var(--ch-transition-fast);
}

.ch-accordion__trigger::-webkit-details-marker {
  display: none;
}

.ch-accordion__trigger:hover {
  background: var(--ch-color-surface-hover);
}

.ch-accordion__trigger:focus-visible {
  outline: 2px solid var(--ch-color-focus-ring);
  outline-offset: -2px;
}

.ch-accordion__icon {
  flex: none;
  width: 0.5rem;
  height: 0.5rem;
  border-right: 2px solid var(--ch-color-text-muted);
  border-bottom: 2px solid var(--ch-color-text-muted);
  transform: rotate(45deg);
  transition: transform var(--ch-transition-moderate);
}

.ch-accordion[open] .ch-accordion__icon {
  transform: rotate(-135deg);
}

.ch-accordion__content {
  padding: 0 var(--ch-space-4) var(--ch-space-4);
  color: var(--ch-color-text-muted);
  font-size: var(--ch-text-sm);
  line-height: var(--ch-leading-relaxed);
}

.ch-accordion__content > :first-child {
  margin-top: 0;
}

.ch-accordion__content > :last-child {
  margin-bottom: 0;
}
""",
    "variants": """
/* Choryak Design System — Accordion variants */

.ch-accordion--flush {
  border: 0;
  border-bottom: 1px solid var(--ch-color-border);
  border-radius: 0;
  background: transparent;
}

.ch-accordion--flush .ch-accordion__trigger {
  padding-inline: 0;
}

.ch-accordion--flush .ch-accordion__content {
  padding-inline: 0;
}

.ch-accordion--filled {
  border-color: transparent;
  background: var(--ch-color-primary-soft);
}

.ch-accordion--sm .ch-accordion__trigger {
  padding: var(--ch-space-3);
  font-size: var(--ch-text-sm);
}

.ch-accordion--sm .ch-accordion__content {
  padding: 0 var(--ch-space-3) var(--ch-space-3);
  font-size: var(--ch-text-xs);
}

.ch-accordion--lg .ch-accordion__trigger {
  padding: var(--ch-space-5);
  font-size: var(--ch-text-lg);
}

.ch-accordion--lg .ch-accordion__content {
  padding: 0 var(--ch-space-5) var(--ch-space-5);
}
""",
    "classes": [
        (".ch-accordion-group", "Vertical stack of accordion items."),
        (".ch-accordion", "`<details>` element for one item."),
        (".ch-accordion__trigger", "`<summary>` clickable header."),
        (".ch-accordion__icon", "Chevron that rotates when open."),
        (".ch-accordion__content", "Content shown while open."),
    ],
    "variant_docs": [
        (".ch-accordion--flush", "Borderless rows with bottom dividers."),
        (".ch-accordion--filled", "Soft brand background."),
    ],
    "size_docs": [
        (".ch-accordion--sm", "Small padding and text."),
        ("(default)", "16px padding, base text."),
        (".ch-accordion--lg", "20px padding, large title."),
    ],
    "states": [
        "Closed: `<details>` without `open`.",
        "Open: native `open` attribute; the chevron rotates.",
        "Hover: soft header background.",
        "Focus-visible: inner outline on the summary.",
        "Exclusive: give sibling `<details>` the same `name` attribute.",
    ],
    "responsive": "Accordion headers wrap their label and keep the chevron on the right at every width.",
    "a11y": [
        "Native `<details>` and `<summary>` are keyboard accessible without JavaScript.",
        "Do not put interactive controls inside `<summary>`.",
        "Use `name` on `<details>` for an exclusive group in modern browsers; otherwise keep several items open.",
        "Put the most important section first (or open it by default).",
    ],
    "tokens": [
        ("--ch-radius-lg", "1.25rem", "Item corner radius."),
        ("--ch-color-border", "theme value", "Item border."),
    ],
    "example": """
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
""",
})

print("batch 2 done")
