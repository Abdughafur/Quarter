import sys
sys.path.insert(0, ".freebuff")
from ds_lib import write_component

# ------------------------------------------------------------------ toast
write_component({
    "name": "toast",
    "title": "Toast",
    "desc": "Short, non-blocking status message that appears in a fixed region at the top or bottom of the screen.",
    "css": """
/* Choryak Design System — Toast */

.ch-toast-region {
  position: fixed;
  top: var(--ch-space-4);
  left: 50%;
  z-index: 3000;
  display: flex;
  flex-direction: column;
  gap: var(--ch-space-2);
  width: min(26rem, calc(100% - var(--ch-space-8)));
  pointer-events: none;
  transform: translateX(-50%);
}

.ch-toast {
  --ch-toast-accent: var(--ch-color-primary);

  display: flex;
  align-items: flex-start;
  gap: var(--ch-space-3);
  width: 100%;
  padding: var(--ch-space-3) var(--ch-space-4);
  border: 1px solid var(--ch-color-border);
  border-radius: var(--ch-radius-md);
  background: var(--ch-color-surface-elevated);
  color: var(--ch-color-text);
  box-shadow: var(--ch-shadow-md);
  pointer-events: auto;
  animation: ch-toast-in var(--ch-duration-moderate) var(--ch-ease-out) both;
}

.ch-toast[hidden] {
  display: none;
}

.ch-toast__icon {
  display: inline-grid;
  place-items: center;
  flex: none;
  width: 1.25rem;
  height: 1.25rem;
  color: var(--ch-toast-accent);
  font-size: var(--ch-text-md);
  font-weight: var(--ch-weight-black);
  line-height: 1;
}

.ch-toast__content {
  display: flex;
  flex-direction: column;
  gap: 0.125rem;
  flex: 1 1 auto;
  min-width: 0;
}

.ch-toast__title {
  color: var(--ch-color-text);
  font-size: var(--ch-text-sm);
  font-weight: var(--ch-weight-heavy);
  line-height: var(--ch-leading-snug);
}

.ch-toast__message {
  color: var(--ch-color-text-muted);
  font-size: var(--ch-text-xs);
  line-height: var(--ch-leading-normal);
  overflow-wrap: anywhere;
}

.ch-toast__close {
  flex: none;
  width: 1.75rem;
  height: 1.75rem;
  padding: 0;
  border: 0;
  border-radius: 50%;
  background: transparent;
  color: var(--ch-color-text-muted);
  font-size: 1.1rem;
  line-height: 1;
  cursor: pointer;
}

.ch-toast__close:hover {
  background: var(--ch-color-soft);
  color: var(--ch-color-text);
}

.ch-toast__close:focus-visible {
  outline: 2px solid var(--ch-color-focus-ring);
  outline-offset: 2px;
}

@keyframes ch-toast-in {
  from {
    opacity: 0;
    transform: translateY(-10px) scale(0.98);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}
""",
    "variants": """
/* Choryak Design System — Toast variants and positions */

.ch-toast--success {
  --ch-toast-accent: var(--ch-color-success-emphasis);
}

.ch-toast--warning {
  --ch-toast-accent: var(--ch-color-warning-emphasis);
}

.ch-toast--danger {
  --ch-toast-accent: var(--ch-color-danger-emphasis);
}

.ch-toast--info {
  --ch-toast-accent: var(--ch-color-info-emphasis);
}

.ch-toast-region--bottom {
  top: auto;
  bottom: var(--ch-space-4);
}

.ch-toast-region--end {
  right: var(--ch-space-4);
  left: auto;
  transform: none;
}

.ch-toast-region--bottom .ch-toast {
  animation-name: ch-toast-in-up;
}

@keyframes ch-toast-in-up {
  from {
    opacity: 0;
    transform: translateY(10px) scale(0.98);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}
""",
    "classes": [
        (".ch-toast-region", "Fixed container for one or more toasts. Put it at the end of `<body>`."),
        (".ch-toast", "One toast message."),
        (".ch-toast__icon", "Leading status glyph or inline SVG."),
        (".ch-toast__content", "Column for title and message."),
        (".ch-toast__title", "Short bold summary."),
        (".ch-toast__message", "Optional details."),
        (".ch-toast__close", "Optional dismiss button."),
    ],
    "variant_docs": [
        (".ch-toast--success", "Green icon accent."),
        (".ch-toast--warning", "Amber icon accent."),
        (".ch-toast--danger", "Red icon accent."),
        (".ch-toast--info", "Blue icon accent."),
        (".ch-toast-region--bottom", "Region at the bottom of the screen."),
        (".ch-toast-region--end", "Region aligned to the right edge."),
    ],
    "states": [
        "Visible by default when rendered inside the region.",
        "Hidden: add the `hidden` attribute after the timeout.",
        "Enter animation: fades and slides in.",
        "Close button: hover and focus-visible states.",
    ],
    "responsive": "The region uses the full width minus 2rem on small screens and caps at 26rem on large screens.",
    "a11y": [
        "Use `role=\"status\"` for polite updates and `role=\"alert\"` for errors that need immediate attention.",
        "Toasts disappear on their own. Do not put required actions or long text inside them.",
        "Pause the dismiss timer while the pointer is over the toast or while it has focus.",
        "The close button needs `aria-label=\"Dismiss notification\"` when it shows only an icon.",
    ],
    "tokens": [
        ("--ch-toast-accent", "var(--ch-color-primary)", "Accent color for the icon."),
        ("--ch-radius-md", "1rem", "Toast corner radius."),
    ],
    "example": """
<div class="ch-toast-region" style="position: static; transform: none; width: 100%">
  <div class="ch-toast" role="status">
    <span class="ch-toast__icon" aria-hidden="true">✓</span>
    <div class="ch-toast__content">
      <span class="ch-toast__title">Saved</span>
      <span class="ch-toast__message">Your grades were saved on this device.</span>
    </div>
    <button class="ch-toast__close" type="button" aria-label="Dismiss notification">×</button>
  </div>
  <div class="ch-toast ch-toast--success" role="status">
    <span class="ch-toast__icon" aria-hidden="true">✓</span>
    <div class="ch-toast__content">
      <span class="ch-toast__title">Backup exported</span>
      <span class="ch-toast__message">The backup file is ready in your downloads.</span>
    </div>
  </div>
  <div class="ch-toast ch-toast--danger" role="alert">
    <span class="ch-toast__icon" aria-hidden="true">!</span>
    <div class="ch-toast__content">
      <span class="ch-toast__title">Restore failed</span>
      <span class="ch-toast__message">The backup file is damaged or incomplete.</span>
    </div>
  </div>
</div>
""",
})

# ------------------------------------------------------------------ alert
write_component({
    "name": "alert",
    "title": "Alert",
    "desc": "Inline message block for information, success, warning and error states with optional icon, title and action.",
    "css": """
/* Choryak Design System — Alert */

.ch-alert {
  --ch-alert-accent: var(--ch-color-info);
  --ch-alert-bg: var(--ch-color-info-soft);

  display: flex;
  align-items: flex-start;
  gap: var(--ch-space-3);
  padding: var(--ch-space-3) var(--ch-space-4);
  border: 1px solid var(--ch-color-border);
  border-inline-start: 4px solid var(--ch-alert-accent);
  border-radius: var(--ch-radius-md);
  background: var(--ch-alert-bg);
  color: var(--ch-color-text);
}

.ch-alert__icon {
  display: inline-grid;
  place-items: center;
  flex: none;
  width: 1.25rem;
  height: 1.25rem;
  margin-top: 0.0625rem;
  color: var(--ch-alert-accent);
  font-size: var(--ch-text-md);
  font-weight: var(--ch-weight-black);
  line-height: 1;
}

.ch-alert__content {
  display: flex;
  flex-direction: column;
  gap: 0.125rem;
  flex: 1 1 auto;
  min-width: 0;
}

.ch-alert__title {
  color: var(--ch-color-text);
  font-size: var(--ch-text-sm);
  font-weight: var(--ch-weight-heavy);
  line-height: var(--ch-leading-snug);
}

.ch-alert__message {
  color: var(--ch-color-text-muted);
  font-size: var(--ch-text-sm);
  line-height: var(--ch-leading-normal);
}

.ch-alert__action {
  flex: none;
  align-self: center;
}

.ch-alert__close {
  flex: none;
  width: 1.75rem;
  height: 1.75rem;
  padding: 0;
  border: 0;
  border-radius: 50%;
  background: transparent;
  color: var(--ch-color-text-muted);
  font-size: 1.1rem;
  line-height: 1;
  cursor: pointer;
}

.ch-alert__close:hover {
  background: var(--ch-color-soft);
  color: var(--ch-color-text);
}
""",
    "variants": """
/* Choryak Design System — Alert variants and sizes */

.ch-alert--info {
  --ch-alert-accent: var(--ch-color-info-emphasis);
  --ch-alert-bg: var(--ch-color-info-soft);
}

.ch-alert--success {
  --ch-alert-accent: var(--ch-color-success-emphasis);
  --ch-alert-bg: var(--ch-color-success-soft);
}

.ch-alert--warning {
  --ch-alert-accent: var(--ch-color-warning-emphasis);
  --ch-alert-bg: var(--ch-color-warning-soft);
}

.ch-alert--danger {
  --ch-alert-accent: var(--ch-color-danger-emphasis);
  --ch-alert-bg: var(--ch-color-danger-soft);
}

.ch-alert--neutral {
  --ch-alert-accent: var(--ch-color-text-muted);
  --ch-alert-bg: var(--ch-color-soft);
}

.ch-alert--sm {
  gap: var(--ch-space-2);
  padding: var(--ch-space-2) var(--ch-space-3);
  border-inline-start-width: 3px;
  border-radius: var(--ch-radius-sm);
}

.ch-alert--sm .ch-alert__message {
  font-size: var(--ch-text-xs);
}

.ch-alert--banner {
  align-items: center;
  flex-wrap: wrap;
}
""",
    "classes": [
        (".ch-alert", "Message container. Default look is informational."),
        (".ch-alert__icon", "Leading icon glyph or inline SVG."),
        (".ch-alert__content", "Column for title and message."),
        (".ch-alert__title", "Optional bold title."),
        (".ch-alert__message", "Message text."),
        (".ch-alert__action", "Optional action, for example a small button or link."),
        (".ch-alert__close", "Optional dismiss button."),
    ],
    "variant_docs": [
        (".ch-alert--info", "Blue accent (default)."),
        (".ch-alert--success", "Green accent."),
        (".ch-alert--warning", "Amber accent."),
        (".ch-alert--danger", "Red accent."),
        (".ch-alert--neutral", "Muted accent."),
    ],
    "size_docs": [
        (".ch-alert--sm", "Compact padding and smaller message text."),
        ("(default)", "Standard padding."),
        (".ch-alert--banner", "Wrapping action layout for full-width notices."),
    ],
    "states": [
        "Static message block.",
        "Optional close button with hover state.",
        "Use a soft background for normal messages and keep text contrast high.",
    ],
    "responsive": "Alert text wraps naturally. With `.ch-alert--banner`, the action moves to the next line on narrow screens.",
    "a11y": [
        "Use `role=\"alert\"` for urgent errors and `role=\"status\"` for non-urgent information that appears after page load.",
        "Do not rely on color alone. Include an icon and clear text such as \"Error\" or \"Saved\".",
        "If the alert contains a close button, it needs an accessible name (`aria-label=\"Dismiss\"`).",
    ],
    "tokens": [
        ("--ch-alert-accent", "var(--ch-color-info)", "Left border and icon color."),
        ("--ch-alert-bg", "var(--ch-color-info-soft)", "Background color."),
    ],
    "example": """
<div class="ch-stack">
  <div class="ch-alert ch-alert--info" role="status">
    <span class="ch-alert__icon" aria-hidden="true">i</span>
    <div class="ch-alert__content">
      <span class="ch-alert__title">Offline mode</span>
      <span class="ch-alert__message">The app works without internet. Data stays on this device.</span>
    </div>
  </div>
  <div class="ch-alert ch-alert--success" role="status">
    <span class="ch-alert__icon" aria-hidden="true">✓</span>
    <div class="ch-alert__content">
      <span class="ch-alert__title">Backup restored</span>
      <span class="ch-alert__message">12 classes and 48 notes were added.</span>
    </div>
  </div>
  <div class="ch-alert ch-alert--warning" role="status">
    <span class="ch-alert__icon" aria-hidden="true">!</span>
    <div class="ch-alert__content">
      <span class="ch-alert__title">Low storage</span>
      <span class="ch-alert__message">Export a backup before you clear browser data.</span>
    </div>
  </div>
  <div class="ch-alert ch-alert--danger" role="alert">
    <span class="ch-alert__icon" aria-hidden="true">×</span>
    <div class="ch-alert__content">
      <span class="ch-alert__title">Invalid file</span>
      <span class="ch-alert__message">The selected file is not a Choryak backup.</span>
    </div>
    <button class="ch-alert__close" type="button" aria-label="Dismiss alert">×</button>
  </div>
</div>
""",
})

# ------------------------------------------------------------------ progress
write_component({
    "name": "progress",
    "title": "Progress",
    "desc": "Linear progress bar with optional label, value and indeterminate animation.",
    "css": """
/* Choryak Design System — Progress */

.ch-progress {
  display: flex;
  flex-direction: column;
  gap: var(--ch-space-1-5);
  width: 100%;
  min-width: 0;
}

.ch-progress__header {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: var(--ch-space-2);
  color: var(--ch-color-text-muted);
  font-size: var(--ch-text-xs);
  font-weight: var(--ch-weight-bold);
  line-height: var(--ch-leading-snug);
}

.ch-progress__label {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.ch-progress__value {
  flex: none;
  color: var(--ch-color-text);
  font-weight: var(--ch-weight-heavy);
  font-variant-numeric: tabular-nums;
}

.ch-progress__bar {
  position: relative;
  width: 100%;
  height: var(--ch-progress-height, 0.5rem);
  overflow: hidden;
  border-radius: var(--ch-radius-full);
  background: var(--ch-color-soft);
}

.ch-progress__fill {
  display: block;
  width: var(--ch-progress-value, 0%);
  height: 100%;
  border-radius: inherit;
  background: var(--ch-progress-color, var(--ch-color-primary));
  transition: width var(--ch-duration-moderate) var(--ch-ease-standard);
}

.ch-progress--indeterminate .ch-progress__fill {
  width: 35%;
  animation: ch-progress-slide 1.2s var(--ch-ease-standard) infinite;
}

@keyframes ch-progress-slide {
  from {
    transform: translateX(-100%);
  }
  to {
    transform: translateX(300%);
  }
}
""",
    "variants": """
/* Choryak Design System — Progress sizes and colors */

.ch-progress--sm {
  --ch-progress-height: 0.25rem;
}

.ch-progress--lg {
  --ch-progress-height: 0.75rem;
}

.ch-progress--xl {
  --ch-progress-height: 1rem;
}

.ch-progress--success {
  --ch-progress-color: var(--ch-color-success);
}

.ch-progress--warning {
  --ch-progress-color: var(--ch-color-warning);
}

.ch-progress--danger {
  --ch-progress-color: var(--ch-color-danger);
}

.ch-progress--info {
  --ch-progress-color: var(--ch-color-info);
}

.ch-progress--secondary {
  --ch-progress-color: var(--ch-color-accent);
}
""",
    "classes": [
        (".ch-progress", "Wrapper for header and bar."),
        (".ch-progress__header", "Optional row with label and value."),
        (".ch-progress__label", "Text shown on the left."),
        (".ch-progress__value", "Text shown on the right."),
        (".ch-progress__bar", "Track. Put `role=\"progressbar\"` and ARIA values here."),
        (".ch-progress__fill", "Colored fill controlled by `--ch-progress-value`."),
    ],
    "variant_docs": [
        (".ch-progress--indeterminate", "Animated bar when the amount is unknown."),
        (".ch-progress--success", "Green fill."),
        (".ch-progress--warning", "Amber fill."),
        (".ch-progress--danger", "Red fill."),
        (".ch-progress--info", "Blue fill."),
        (".ch-progress--secondary", "Cyan accent fill."),
    ],
    "size_docs": [
        (".ch-progress--sm", "4px track."),
        ("(default)", "8px track."),
        (".ch-progress--lg", "12px track."),
        (".ch-progress--xl", "16px track."),
    ],
    "states": [
        "Determinate: set `--ch-progress-value` from 0% to 100%.",
        "Indeterminate: add `.ch-progress--indeterminate` and omit the value.",
        "Transition: width animates toward the new value.",
    ],
    "a11y": [
        "Add `role=\"progressbar\"` to `.ch-progress__bar` with `aria-valuemin=\"0\"`, `aria-valuemax=\"100\"` and `aria-valuenow`.",
        "Give it an accessible name with `aria-label` or `aria-labelledby` pointing at `.ch-progress__label`.",
        "For indeterminate progress, omit `aria-valuenow` and set `aria-busy=\"true\"` on the surrounding region if needed.",
    ],
    "tokens": [
        ("--ch-progress-value", "0%", "Fill width."),
        ("--ch-progress-color", "var(--ch-color-primary)", "Fill color."),
        ("--ch-progress-height", "0.5rem", "Track height."),
    ],
    "example": """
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
""",
})

# ------------------------------------------------------------------ skeleton
write_component({
    "name": "skeleton",
    "title": "Skeleton",
    "desc": "Animated placeholder block for content that is still loading. Shows the shape of the coming content.",
    "css": """
/* Choryak Design System — Skeleton */

.ch-skeleton {
  position: relative;
  display: block;
  width: 100%;
  height: 1rem;
  overflow: hidden;
  border-radius: var(--ch-radius-sm);
  background: var(--ch-color-soft);
}

.ch-skeleton::after {
  content: "";
  position: absolute;
  inset: 0;
  background: linear-gradient(
    90deg,
    transparent,
    var(--ch-color-skeleton-shine),
    transparent
  );
  transform: translateX(-100%);
  animation: ch-skeleton-shimmer 1.4s ease-in-out infinite;
}

@keyframes ch-skeleton-shimmer {
  to {
    transform: translateX(100%);
  }
}
""",
    "variants": """
/* Choryak Design System — Skeleton shapes */

.ch-skeleton--text {
  height: 0.85em;
  margin-block: 0.2em;
  border-radius: var(--ch-radius-xs);
}

.ch-skeleton--title {
  width: 42%;
  height: 1.5rem;
  border-radius: var(--ch-radius-sm);
}

.ch-skeleton--circle {
  width: 2.5rem;
  height: 2.5rem;
  border-radius: 50%;
}

.ch-skeleton--avatar-lg {
  width: 4rem;
  height: 4rem;
  border-radius: 50%;
}

.ch-skeleton--button {
  width: 7rem;
  height: 2.875rem;
  border-radius: var(--ch-radius-full);
}

.ch-skeleton--card {
  height: 8rem;
  border-radius: var(--ch-radius-card);
}

.ch-skeleton--static::after {
  animation: none;
}
""",
    "classes": [
        (".ch-skeleton", "Base rectangular placeholder."),
    ],
    "variant_docs": [
        (".ch-skeleton--text", "One line of text width with height relative to font size."),
        (".ch-skeleton--title", "Short heading bar."),
        (".ch-skeleton--circle", "Circular placeholder for an avatar or icon."),
        (".ch-skeleton--avatar-lg", "Large circle."),
        (".ch-skeleton--button", "Pill placeholder matching a button."),
        (".ch-skeleton--card", "Large card placeholder."),
        (".ch-skeleton--static", "Disables the shimmer animation."),
    ],
    "states": [
        "Loading: animated shimmer, left to right.",
        "Static: `.ch-skeleton--static` shows a flat placeholder.",
        "Reduced motion: the global reduced-motion rule stops the animation.",
    ],
    "responsive": "Skeletons fill their parent width. Use spacing utilities for height and width.",
    "a11y": [
        "Hide decorative skeletons from screen readers with `aria-hidden=\"true\"`.",
        "Announce loading state on the container with `aria-busy=\"true\"` and a visible or hidden status message.",
        "Replace skeletons with real content as soon as it is ready. Keep the layout stable to avoid jumps.",
    ],
    "tokens": [
        ("--ch-color-soft", "theme value", "Base placeholder color."),
        ("--ch-color-skeleton-shine", "theme value", "Shimmer highlight color."),
    ],
    "example": """
<div class="ch-card" aria-busy="true" aria-label="Loading result">
  <div class="ch-card__body ch-stack ch-stack--sm">
    <div class="ch-cluster">
      <span class="ch-skeleton ch-skeleton--circle" aria-hidden="true"></span>
      <span class="ch-stack ch-stack--xs ch-flex-1">
        <span class="ch-skeleton ch-skeleton--title" aria-hidden="true"></span>
        <span class="ch-skeleton ch-skeleton--text ch-w-full" aria-hidden="true"></span>
      </span>
    </div>
    <span class="ch-skeleton ch-skeleton--text ch-w-full" aria-hidden="true"></span>
    <span class="ch-skeleton ch-skeleton--text" style="width: 80%" aria-hidden="true"></span>
    <span class="ch-skeleton ch-skeleton--button" aria-hidden="true"></span>
  </div>
</div>
""",
})

# ------------------------------------------------------------------ spinner
write_component({
    "name": "spinner",
    "title": "Spinner",
    "desc": "Small rotating indicator for short loading states and busy buttons.",
    "css": """
/* Choryak Design System — Spinner */

.ch-spinner {
  --ch-spinner-size: 1.5rem;
  --ch-spinner-width: 2.5px;
  --ch-spinner-color: var(--ch-color-primary);
  --ch-spinner-track: var(--ch-color-primary-soft);

  display: inline-block;
  flex: none;
  width: var(--ch-spinner-size);
  height: var(--ch-spinner-size);
  border: var(--ch-spinner-width) solid var(--ch-spinner-track);
  border-top-color: var(--ch-spinner-color);
  border-radius: 50%;
  animation: ch-spinner-rotate 0.75s linear infinite;
  vertical-align: middle;
}

.ch-spinner-label {
  margin-left: var(--ch-space-2);
  color: var(--ch-color-text-muted);
  font-size: var(--ch-text-sm);
  font-weight: var(--ch-weight-semibold);
  vertical-align: middle;
}

@keyframes ch-spinner-rotate {
  to {
    transform: rotate(360deg);
  }
}
""",
    "variants": """
/* Choryak Design System — Spinner sizes and colors */

.ch-spinner--sm {
  --ch-spinner-size: 1rem;
  --ch-spinner-width: 2px;
}

.ch-spinner--lg {
  --ch-spinner-size: 2.25rem;
  --ch-spinner-width: 3px;
}

.ch-spinner--xl {
  --ch-spinner-size: 3rem;
  --ch-spinner-width: 4px;
}

.ch-spinner--success {
  --ch-spinner-color: var(--ch-color-success);
  --ch-spinner-track: var(--ch-color-success-soft);
}

.ch-spinner--warning {
  --ch-spinner-color: var(--ch-color-warning);
  --ch-spinner-track: var(--ch-color-warning-soft);
}

.ch-spinner--danger {
  --ch-spinner-color: var(--ch-color-danger);
  --ch-spinner-track: var(--ch-color-danger-soft);
}

.ch-spinner--current {
  --ch-spinner-color: currentColor;
  --ch-spinner-track: transparent;
}
""",
    "classes": [
        (".ch-spinner", "Rotating ring. Decorative when a visible label or button text is present."),
        (".ch-spinner-label", "Optional text next to the spinner."),
    ],
    "variant_docs": [
        (".ch-spinner--success", "Green ring."),
        (".ch-spinner--warning", "Amber ring."),
        (".ch-spinner--danger", "Red ring."),
        (".ch-spinner--current", "Uses the current text color, for use inside buttons."),
    ],
    "size_docs": [
        (".ch-spinner--sm", "16px."),
        ("(default)", "24px."),
        (".ch-spinner--lg", "36px."),
        (".ch-spinner--xl", "48px."),
    ],
    "states": [
        "Always animating while present.",
        "Reduced motion: the global rule slows the animation to near zero; keep the text label so the state is still clear.",
    ],
    "a11y": [
        "Add `role=\"status\"` and an accessible name (for example `aria-label=\"Loading\"`) when the spinner is the only indicator.",
        "Pair the spinner with visible text (`.ch-spinner-label`) whenever possible.",
        "Buttons already support a loading state through `aria-busy=\"true\"`; prefer that inside buttons.",
    ],
    "tokens": [
        ("--ch-spinner-size", "1.5rem", "Width and height."),
        ("--ch-spinner-width", "2.5px", "Ring thickness."),
        ("--ch-spinner-color", "var(--ch-color-primary)", "Active arc color."),
        ("--ch-spinner-track", "var(--ch-color-primary-soft)", "Track color."),
    ],
    "example": """
<div class="ch-cluster ch-cluster--lg">
  <span class="ch-spinner ch-spinner--sm" role="status" aria-label="Loading"></span>
  <span class="ch-spinner" role="status" aria-label="Loading"></span>
  <span class="ch-spinner ch-spinner--lg ch-spinner--success" role="status" aria-label="Saving"></span>
  <span class="ch-spinner ch-spinner--lg ch-spinner--danger" role="status" aria-label="Error"></span>
</div>
<p class="ch-cluster">
  <span class="ch-spinner ch-spinner--sm" aria-hidden="true"></span>
  <span class="ch-spinner-label">Loading classes...</span>
</p>
<p class="ch-cluster">
  <button class="ch-button ch-button--secondary" type="button" aria-busy="true">Saving</button>
</p>
""",
})

# ------------------------------------------------------------------ table
write_component({
    "name": "table",
    "title": "Table",
    "desc": "Responsive data table inside a rounded surface with optional caption, numeric columns and compact rows.",
    "css": """
/* Choryak Design System — Table */

.ch-table-wrap {
  width: 100%;
  overflow-x: auto;
  border: 1px solid var(--ch-color-border);
  border-radius: var(--ch-radius-lg);
  background: var(--ch-color-surface);
  -webkit-overflow-scrolling: touch;
}

.ch-table {
  width: 100%;
  border-collapse: collapse;
  color: var(--ch-color-text);
  font-size: var(--ch-text-sm);
  line-height: var(--ch-leading-snug);
}

.ch-table caption {
  padding: var(--ch-space-3) var(--ch-space-4);
  color: var(--ch-color-text-muted);
  font-size: var(--ch-text-xs);
  font-weight: var(--ch-weight-bold);
  letter-spacing: var(--ch-tracking-wide);
  text-align: left;
  text-transform: uppercase;
}

.ch-table th {
  padding: var(--ch-space-3) var(--ch-space-4);
  border-bottom: 1px solid var(--ch-color-border);
  background: var(--ch-color-surface-inset);
  color: var(--ch-color-text-muted);
  font-size: var(--ch-text-xs);
  font-weight: var(--ch-weight-black);
  letter-spacing: var(--ch-tracking-wide);
  text-align: left;
  text-transform: uppercase;
  white-space: nowrap;
}

.ch-table td {
  padding: var(--ch-space-3) var(--ch-space-4);
  border-bottom: 1px solid var(--ch-color-border-subtle);
  vertical-align: middle;
}

.ch-table tbody tr:last-child td {
  border-bottom: 0;
}

.ch-table tbody tr:hover {
  background: var(--ch-color-surface-hover);
}

.ch-table__num {
  text-align: right;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}

.ch-table__strong {
  font-weight: var(--ch-weight-bold);
}

.ch-table__muted {
  color: var(--ch-color-text-muted);
}
""",
    "variants": """
/* Choryak Design System — Table variants and sizes */

.ch-table--striped tbody tr:nth-child(even) {
  background: var(--ch-color-soft);
}

.ch-table--compact th,
.ch-table--compact td {
  padding: var(--ch-space-2) var(--ch-space-3);
}

.ch-table--lg th,
.ch-table--lg td {
  padding: var(--ch-space-4) var(--ch-space-5);
}

.ch-table--lg {
  font-size: var(--ch-text-base);
}

.ch-table--plain .ch-table-wrap,
.ch-table-wrap--plain {
  border: 0;
  border-radius: 0;
  background: transparent;
}

.ch-table--sticky-head th {
  position: sticky;
  top: 0;
  z-index: 1;
}

.ch-table--fixed {
  table-layout: fixed;
}
""",
    "classes": [
        (".ch-table-wrap", "Scrollable rounded surface around the table."),
        (".ch-table", "The `<table>` element."),
        (".ch-table__num", "Right-aligned numeric cell or header with tabular figures."),
        (".ch-table__strong", "Bold cell text."),
        (".ch-table__muted", "Muted cell text."),
    ],
    "variant_docs": [
        (".ch-table--striped", "Alternating row background."),
        (".ch-table--compact", "Tighter cell padding."),
        (".ch-table--lg", "Larger padding and text."),
        (".ch-table-wrap--plain", "Removes outer border, radius and background."),
        (".ch-table--sticky-head", "Sticky header cell inside a scrolling container."),
        (".ch-table--fixed", "Fixed table layout."),
    ],
    "states": [
        "Row hover: soft surface highlight.",
        "Sticky header: stays at the top while scrolling.",
        "Overflow: horizontal scroll on narrow screens.",
    ],
    "responsive": "The wrapper scrolls horizontally when the table is wider than its container. Keep important columns first and avoid hiding data needed on phones.",
    "a11y": [
        "Use `<th scope=\"col\">` for column headers and `<th scope=\"row\">` for row headers.",
        "Add a `<caption>` or `aria-label` to describe the table.",
        "Keep the DOM order equal to the visual order. Do not use tables for page layout.",
        "Use `.ch-table__num` for numeric columns and align the matching header the same way.",
    ],
    "tokens": [
        ("--ch-radius-lg", "1.25rem", "Outer corner radius."),
        ("--ch-color-border", "theme value", "Header and outer border."),
    ],
    "example": """
<div class="ch-table-wrap">
  <table class="ch-table">
    <caption>Quarter 2 results</caption>
    <thead>
      <tr>
        <th scope="col">Student</th>
        <th scope="col" class="ch-table__num">Regular</th>
        <th scope="col" class="ch-table__num">Exam</th>
        <th scope="col" class="ch-table__num">Quarter</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <th scope="row" class="ch-table__strong">Аҳмадов С.</th>
        <td class="ch-table__num">4.50</td>
        <td class="ch-table__num">5.00</td>
        <td class="ch-table__num ch-table__strong">4.70</td>
      </tr>
      <tr>
        <th scope="row" class="ch-table__strong">Каримова М.</th>
        <td class="ch-table__num">4.20</td>
        <td class="ch-table__num">4.00</td>
        <td class="ch-table__num ch-table__strong">4.12</td>
      </tr>
      <tr>
        <th scope="row" class="ch-table__strong">Саидов Р.</th>
        <td class="ch-table__num">3.80</td>
        <td class="ch-table__num">4.00</td>
        <td class="ch-table__num ch-table__strong">3.88</td>
      </tr>
    </tbody>
  </table>
</div>
<div class="ch-table-wrap ch-table-wrap--plain">
  <table class="ch-table ch-table--compact ch-table--striped">
    <thead>
      <tr><th scope="col">School</th><th scope="col" class="ch-table__num">Classes</th></tr>
    </thead>
    <tbody>
      <tr><td>School 12</td><td class="ch-table__num">8</td></tr>
      <tr><td>School 7</td><td class="ch-table__num">4</td></tr>
    </tbody>
  </table>
</div>
""",
})

# ------------------------------------------------------------------ pagination
write_component({
    "name": "pagination",
    "title": "Pagination",
    "desc": "Page navigation with links, previous and next controls, current page and ellipsis.",
    "css": """
/* Choryak Design System — Pagination */

.ch-pagination {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: var(--ch-space-2);
  flex-wrap: wrap;
}

.ch-pagination__list {
  display: flex;
  align-items: center;
  gap: var(--ch-space-1);
  margin: 0;
  padding: 0;
  list-style: none;
}

.ch-pagination__link {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--ch-space-1);
  min-width: 2.25rem;
  height: 2.25rem;
  padding: 0 var(--ch-space-2);
  border: 1px solid var(--ch-color-border);
  border-radius: var(--ch-radius-sm);
  background: var(--ch-color-surface);
  color: var(--ch-color-text);
  font-family: inherit;
  font-size: var(--ch-text-sm);
  font-weight: var(--ch-weight-bold);
  line-height: 1;
  text-decoration: none;
  white-space: nowrap;
  cursor: pointer;
  transition:
    background-color var(--ch-transition-fast),
    border-color var(--ch-transition-fast),
    color var(--ch-transition-fast);
}

.ch-pagination__link:hover {
  border-color: var(--ch-color-border-strong);
  background: var(--ch-color-surface-hover);
  color: var(--ch-color-text);
}

.ch-pagination__link:focus-visible {
  outline: 2px solid var(--ch-color-focus-ring);
  outline-offset: 2px;
}

.ch-pagination__link[aria-current="page"],
.ch-pagination__link.is-active {
  border-color: var(--ch-color-primary);
  background: var(--ch-color-primary);
  color: var(--ch-color-primary-contrast);
  box-shadow: var(--ch-shadow-brand);
}

.ch-pagination__link[aria-disabled="true"] {
  opacity: 0.45;
  pointer-events: none;
}

.ch-pagination__ellipsis {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 1.5rem;
  height: 2.25rem;
  color: var(--ch-color-text-subtle);
  font-size: var(--ch-text-sm);
  font-weight: var(--ch-weight-bold);
}
""",
    "variants": """
/* Choryak Design System — Pagination sizes */

.ch-pagination--sm .ch-pagination__link {
  min-width: 1.875rem;
  height: 1.875rem;
  padding: 0 var(--ch-space-1-5);
  border-radius: var(--ch-radius-xs);
  font-size: var(--ch-text-xs);
}

.ch-pagination--lg .ch-pagination__link {
  min-width: 2.75rem;
  height: 2.75rem;
  padding: 0 var(--ch-space-3);
  border-radius: var(--ch-radius-md);
  font-size: var(--ch-text-base);
}

.ch-pagination--start {
  justify-content: flex-start;
}

.ch-pagination--end {
  justify-content: flex-end;
}
""",
    "classes": [
        (".ch-pagination", "Navigation wrapper. Use `<nav aria-label=\"Pagination\">`."),
        (".ch-pagination__list", "List of page items."),
        (".ch-pagination__link", "Page link or button. Use `aria-current=\"page\"` on the current page."),
        (".ch-pagination__ellipsis", "Non-interactive gap marker (…)."),
    ],
    "variant_docs": [
        (".ch-pagination--start", "Align to the start."),
        (".ch-pagination--end", "Align to the end."),
    ],
    "size_docs": [
        (".ch-pagination--sm", "30px controls."),
        ("(default)", "36px controls."),
        (".ch-pagination--lg", "44px controls."),
    ],
    "states": [
        "Current page: `aria-current=\"page\"` or `.is-active`.",
        "Hover: stronger border and soft background.",
        "Focus-visible: outline.",
        "Disabled previous or next: `aria-disabled=\"true\"`.",
    ],
    "responsive": "Controls wrap onto the next line when space is limited. Hide middle page numbers on tiny screens with a media query in your own CSS if needed.",
    "a11y": [
        "Wrap in `<nav aria-label=\"Pagination\">` so screen-reader users can find it.",
        "Mark the current page with `aria-current=\"page\"`.",
        "Use links for page URLs and buttons only when navigation happens without a URL.",
        "Give previous and next controls accessible labels such as \"Previous page\".",
    ],
    "tokens": [
        ("--ch-radius-sm", "0.75rem", "Control radius."),
        ("--ch-color-primary", "theme value", "Current page fill."),
    ],
    "example": """
<nav class="ch-pagination" aria-label="Results pages">
  <ul class="ch-pagination__list">
    <li><a class="ch-pagination__link" href="#pagination" aria-label="Previous page" aria-disabled="true">←</a></li>
    <li><a class="ch-pagination__link" href="#pagination" aria-current="page">1</a></li>
    <li><a class="ch-pagination__link" href="#pagination">2</a></li>
    <li><a class="ch-pagination__link" href="#pagination">3</a></li>
    <li><span class="ch-pagination__ellipsis" aria-hidden="true">…</span></li>
    <li><a class="ch-pagination__link" href="#pagination">12</a></li>
    <li><a class="ch-pagination__link" href="#pagination" aria-label="Next page">→</a></li>
  </ul>
</nav>
""",
})

# ------------------------------------------------------------------ navigation
write_component({
    "name": "navigation",
    "title": "Navigation",
    "desc": "Pill navigation bar for the main sections of an app. Can sit in a layout or dock to the bottom of the screen.",
    "css": """
/* Choryak Design System — Navigation */

.ch-nav {
  display: flex;
  justify-content: center;
  width: 100%;
  min-width: 0;
}

.ch-nav__list {
  display: flex;
  align-items: center;
  gap: var(--ch-space-1);
  max-width: 100%;
  margin: 0;
  padding: var(--ch-space-1);
  overflow-x: auto;
  border: 1px solid var(--ch-color-border);
  border-radius: var(--ch-radius-full);
  background: var(--ch-color-surface);
  box-shadow: var(--ch-shadow-md);
  list-style: none;
  scrollbar-width: none;
}

.ch-nav__list::-webkit-scrollbar {
  display: none;
}

.ch-nav__item {
  display: flex;
  flex: none;
}

.ch-nav__link {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--ch-space-1-5);
  min-width: 3.25rem;
  min-height: 2.75rem;
  padding: var(--ch-space-1-5) var(--ch-space-3);
  border-radius: var(--ch-radius-full);
  color: var(--ch-color-text-muted);
  font-family: inherit;
  font-size: var(--ch-text-2xs);
  font-weight: var(--ch-weight-heavy);
  line-height: 1.1;
  text-align: center;
  text-decoration: none;
  white-space: nowrap;
  cursor: pointer;
  transition:
    color var(--ch-transition-fast),
    background-color var(--ch-transition-fast),
    box-shadow var(--ch-transition-fast);
}

.ch-nav__link:hover {
  color: var(--ch-color-text);
  background: var(--ch-color-soft);
}

.ch-nav__link:focus-visible {
  outline: 2px solid var(--ch-color-focus-ring);
  outline-offset: 2px;
}

.ch-nav__link[aria-current="page"],
.ch-nav__link.is-active {
  color: var(--ch-color-primary-contrast);
  background: var(--ch-color-primary);
  box-shadow: var(--ch-shadow-brand);
}

.ch-nav__icon {
  width: 1.25rem;
  height: 1.25rem;
  flex: none;
}

.ch-nav__label {
  display: block;
}

.ch-nav__badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 1.1rem;
  height: 1.1rem;
  padding: 0 0.25rem;
  border-radius: var(--ch-radius-full);
  background: var(--ch-color-danger);
  color: #ffffff;
  font-size: 0.625rem;
  font-weight: var(--ch-weight-black);
  line-height: 1;
}
""",
    "variants": """
/* Choryak Design System — Navigation layouts */

.ch-nav--dock {
  position: fixed;
  bottom: max(var(--ch-space-3), env(safe-area-inset-bottom));
  left: 50%;
  z-index: 900;
  width: auto;
  max-width: calc(100% - var(--ch-space-6));
  transform: translateX(-50%);
  pointer-events: none;
}

.ch-nav--dock .ch-nav__list {
  pointer-events: auto;
}

.ch-nav--vertical {
  justify-content: flex-start;
}

.ch-nav--vertical .ch-nav__list {
  flex-direction: column;
  align-items: stretch;
  width: 100%;
  border-radius: var(--ch-radius-lg);
}

.ch-nav--vertical .ch-nav__link {
  justify-content: flex-start;
  width: 100%;
  border-radius: var(--ch-radius-md);
  font-size: var(--ch-text-sm);
}

.ch-nav--sm .ch-nav__link {
  min-width: 2.5rem;
  min-height: 2.25rem;
  padding: var(--ch-space-1) var(--ch-space-2-5);
  font-size: var(--ch-text-xs);
}

.ch-nav--lg .ch-nav__link {
  min-width: 4rem;
  min-height: 3.25rem;
  padding: var(--ch-space-2) var(--ch-space-4);
  font-size: var(--ch-text-xs);
}

.ch-nav--stretch .ch-nav__list {
  width: 100%;
}

.ch-nav--stretch .ch-nav__item {
  flex: 1 1 0;
}

.ch-nav--stretch .ch-nav__link {
  width: 100%;
}
""",
    "classes": [
        (".ch-nav", "Outer wrapper. Use `<nav aria-label=\"Main\">`."),
        (".ch-nav__list", "Pill container with the list of links."),
        (".ch-nav__item", "List item for one link."),
        (".ch-nav__link", "Navigation link or button. Active item uses `aria-current=\"page\"`."),
        (".ch-nav__icon", "Optional inline icon."),
        (".ch-nav__label", "Visible text label."),
        (".ch-nav__badge", "Optional count badge."),
    ],
    "variant_docs": [
        (".ch-nav--dock", "Fixes the nav to the bottom center of the screen."),
        (".ch-nav--vertical", "Stacked vertical navigation."),
        (".ch-nav--stretch", "Items share the width equally."),
    ],
    "size_docs": [
        (".ch-nav--sm", "Compact items."),
        ("(default)", "44px items."),
        (".ch-nav--lg", "52px items."),
    ],
    "states": [
        "Active: `aria-current=\"page\"` (or `.is-active`) shows a brand-blue pill.",
        "Hover: soft background and stronger text.",
        "Focus-visible: outline.",
        "Dock: stays above content and uses safe-area padding.",
    ],
    "responsive": "The list scrolls horizontally when items do not fit. Use `--dock` for phone layouts and a normal nav or `ch-sidebar` on desktop.",
    "a11y": [
        "Wrap in `<nav>` with `aria-label=\"Main\"` (or a specific name).",
        "Set `aria-current=\"page\"` on the active link.",
        "Give every link a visible text label. If you use icons only, add `aria-label`.",
        "The dock covers page content; add bottom padding to the page equal to the dock height.",
    ],
    "tokens": [
        ("--ch-radius-full", "999px", "Pill radius."),
        ("--ch-color-primary", "theme value", "Active item fill."),
    ],
    "notes": "This component is intentionally separate from `.ch-navbar` (top page bar) and `.ch-sidebar` (side layout).",
    "example": """
<nav class="ch-nav" aria-label="Main sections">
  <ul class="ch-nav__list">
    <li class="ch-nav__item"><a class="ch-nav__link" href="#navigation" aria-current="page"><span class="ch-nav__label">Home</span></a></li>
    <li class="ch-nav__item"><a class="ch-nav__link" href="#navigation"><span class="ch-nav__label">Percent</span></a></li>
    <li class="ch-nav__item"><a class="ch-nav__link" href="#navigation"><span class="ch-nav__label">Notes</span><span class="ch-nav__badge">3</span></a></li>
    <li class="ch-nav__item"><a class="ch-nav__link" href="#navigation"><span class="ch-nav__label">Calendar</span></a></li>
    <li class="ch-nav__item"><a class="ch-nav__link" href="#navigation"><span class="ch-nav__label">More</span></a></li>
  </ul>
</nav>
""",
})

# ------------------------------------------------------------------ breadcrumb
write_component({
    "name": "breadcrumb",
    "title": "Breadcrumb",
    "desc": "Hierarchical trail of links that shows where the current page sits.",
    "css": """
/* Choryak Design System — Breadcrumb */

.ch-breadcrumb {
  min-width: 0;
  color: var(--ch-color-text-muted);
  font-size: var(--ch-text-sm);
  line-height: var(--ch-leading-snug);
}

.ch-breadcrumb__list {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: var(--ch-space-1-5);
  margin: 0;
  padding: 0;
  list-style: none;
}

.ch-breadcrumb__item {
  display: inline-flex;
  align-items: center;
  gap: var(--ch-space-1-5);
  min-width: 0;
}

.ch-breadcrumb__item + .ch-breadcrumb__item::before {
  content: "/";
  color: var(--ch-color-text-subtle);
  font-weight: var(--ch-weight-regular);
}

.ch-breadcrumb__link {
  border-radius: var(--ch-radius-xs);
  color: var(--ch-color-text-muted);
  font-weight: var(--ch-weight-semibold);
  text-decoration: none;
  transition: color var(--ch-transition-fast);
}

.ch-breadcrumb__link:hover {
  color: var(--ch-color-primary);
}

.ch-breadcrumb__link:focus-visible {
  outline: 2px solid var(--ch-color-focus-ring);
  outline-offset: 2px;
}

.ch-breadcrumb__current {
  max-width: 18rem;
  overflow: hidden;
  color: var(--ch-color-text);
  font-weight: var(--ch-weight-bold);
  text-overflow: ellipsis;
  white-space: nowrap;
}
""",
    "classes": [
        (".ch-breadcrumb", "Wrapper. Use `<nav aria-label=\"Breadcrumb\">`."),
        (".ch-breadcrumb__list", "Ordered or unordered list of trail items."),
        (".ch-breadcrumb__item", "One trail step. The separator is added automatically."),
        (".ch-breadcrumb__link", "Link to an ancestor page."),
        (".ch-breadcrumb__current", "Current page text with `aria-current=\"page\"`."),
    ],
    "states": [
        "Link hover: brand color.",
        "Focus-visible: outline on links.",
        "Current page: bold text, truncated when long.",
    ],
    "responsive": "Items wrap onto a second line on narrow screens. The current page truncates after 18rem.",
    "a11y": [
        "Use `<nav aria-label=\"Breadcrumb\">` and an ordered list.",
        "Mark the current page with `aria-current=\"page\"`; render it as plain text, not a link.",
        "Keep labels short and match the page titles.",
    ],
    "tokens": [
        ("--ch-color-text-muted", "theme value", "Link color."),
        ("--ch-color-primary", "theme value", "Link hover color."),
    ],
    "example": """
<nav class="ch-breadcrumb" aria-label="Breadcrumb">
  <ol class="ch-breadcrumb__list">
    <li class="ch-breadcrumb__item"><a class="ch-breadcrumb__link" href="#breadcrumb">Home</a></li>
    <li class="ch-breadcrumb__item"><a class="ch-breadcrumb__link" href="#breadcrumb">School 12</a></li>
    <li class="ch-breadcrumb__item"><a class="ch-breadcrumb__link" href="#breadcrumb">Class 7A</a></li>
    <li class="ch-breadcrumb__item"><span class="ch-breadcrumb__current" aria-current="page">Quarter 2 results</span></li>
  </ol>
</nav>
""",
})

print("batch 3 done")
