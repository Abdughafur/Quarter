import os

ROOT = "choryak-design-system"

def write(path, content):
    full = os.path.join(ROOT, path)
    os.makedirs(os.path.dirname(full), exist_ok=True)
    with open(full, "w", encoding="utf-8", newline="\n") as f:
        f.write(content.strip() + "\n")

# ---------------------------------------------------------------- tokens
write("foundations/tokens/colors.css", """
/* Choryak Design System — color primitives
   Raw palette values. Use semantic tokens from themes/*.css in components. */

:root {
  --ch-palette-white: #ffffff;
  --ch-palette-black: #000000;

  --ch-palette-sky-50: #f0f9ff;
  --ch-palette-sky-100: #e0f2fe;
  --ch-palette-sky-200: #bae6fd;
  --ch-palette-sky-300: #7dd3fc;
  --ch-palette-sky-400: #38bdf8;
  --ch-palette-sky-500: #0ea5e9;
  --ch-palette-sky-600: #0284c7;
  --ch-palette-sky-700: #0369a1;
  --ch-palette-sky-800: #075985;
  --ch-palette-sky-900: #0c4a6e;
  --ch-palette-sky-950: #082f49;

  --ch-palette-cyan-300: #67e8f9;
  --ch-palette-cyan-400: #22d3ee;
  --ch-palette-cyan-500: #06b6d4;
  --ch-palette-cyan-600: #0891b2;

  --ch-palette-slate-50: #f8fafc;
  --ch-palette-slate-100: #f1f5f9;
  --ch-palette-slate-200: #e2e8f0;
  --ch-palette-slate-300: #cbd5e1;
  --ch-palette-slate-400: #94a3b8;
  --ch-palette-slate-500: #64748b;
  --ch-palette-slate-600: #475569;
  --ch-palette-slate-700: #334155;
  --ch-palette-slate-800: #1e293b;
  --ch-palette-slate-900: #0f172a;
  --ch-palette-slate-950: #020617;

  --ch-palette-green-400: #34d399;
  --ch-palette-green-500: #10b981;
  --ch-palette-green-600: #059669;
  --ch-palette-amber-400: #fbbf24;
  --ch-palette-amber-500: #f59e0b;
  --ch-palette-red-400: #f87171;
  --ch-palette-red-500: #ef4444;
  --ch-palette-red-600: #dc2626;

  --ch-palette-navy-950: #02060f;
  --ch-palette-navy-900: #06111d;
  --ch-palette-navy-800: #07131f;
  --ch-palette-navy-700: #0d1f2f;
  --ch-palette-navy-600: #0b2231;

  /* Brand aliases for consumers that only need the base brand color. */
  --ch-color-brand: var(--ch-palette-sky-600);
  --ch-color-brand-strong: var(--ch-palette-sky-700);
  --ch-color-brand-accent: var(--ch-palette-cyan-500);
}
""")

write("foundations/tokens/typography.css", """
/* Choryak Design System — typography tokens */

:root {
  --ch-font-sans:
    Inter, ui-rounded, -apple-system, BlinkMacSystemFont, "SF Pro Display",
    "Segoe UI", sans-serif;
  --ch-font-display: var(--ch-font-sans);
  --ch-font-mono:
    ui-monospace, "SF Mono", "Cascadia Code", "Segoe UI Mono", Consolas,
    monospace;

  --ch-text-2xs: 0.6875rem;
  --ch-text-xs: 0.75rem;
  --ch-text-sm: 0.8125rem;
  --ch-text-base: 0.9375rem;
  --ch-text-md: 1rem;
  --ch-text-lg: 1.125rem;
  --ch-text-xl: 1.25rem;
  --ch-text-2xl: 1.5rem;
  --ch-text-3xl: 1.875rem;
  --ch-text-4xl: 2.35rem;
  --ch-text-5xl: 3rem;

  --ch-weight-regular: 400;
  --ch-weight-medium: 500;
  --ch-weight-semibold: 600;
  --ch-weight-bold: 700;
  --ch-weight-heavy: 800;
  --ch-weight-black: 900;

  --ch-leading-none: 1;
  --ch-leading-tight: 1.1;
  --ch-leading-snug: 1.25;
  --ch-leading-normal: 1.5;
  --ch-leading-relaxed: 1.65;

  --ch-tracking-tight: -0.02em;
  --ch-tracking-snug: -0.01em;
  --ch-tracking-normal: 0;
  --ch-tracking-wide: 0.04em;
  --ch-tracking-wider: 0.08em;
}
""")

write("foundations/tokens/spacing.css", """
/* Choryak Design System — spacing tokens (4px base grid) */

:root {
  --ch-space-0: 0;
  --ch-space-px: 1px;
  --ch-space-0-5: 0.125rem;
  --ch-space-1: 0.25rem;
  --ch-space-1-5: 0.375rem;
  --ch-space-2: 0.5rem;
  --ch-space-2-5: 0.625rem;
  --ch-space-3: 0.75rem;
  --ch-space-3-5: 0.875rem;
  --ch-space-4: 1rem;
  --ch-space-5: 1.25rem;
  --ch-space-6: 1.5rem;
  --ch-space-7: 1.75rem;
  --ch-space-8: 2rem;
  --ch-space-10: 2.5rem;
  --ch-space-12: 3rem;
  --ch-space-16: 4rem;
  --ch-space-20: 5rem;
  --ch-space-24: 6rem;

  --ch-container-sm: 720px;
  --ch-container-md: 960px;
  --ch-container-lg: 1120px;
  --ch-container-xl: 1360px;
  --ch-gutter: clamp(1rem, 4vw, 2rem);
}
""")

write("foundations/tokens/radius.css", """
/* Choryak Design System — radius tokens */

:root {
  --ch-radius-none: 0;
  --ch-radius-xs: 0.5rem;
  --ch-radius-sm: 0.75rem;
  --ch-radius-md: 1rem;
  --ch-radius-lg: 1.25rem;
  --ch-radius-xl: 1.5rem;
  --ch-radius-2xl: 1.625rem;
  --ch-radius-3xl: 1.875rem;
  --ch-radius-full: 999px;

  --ch-radius-control: var(--ch-radius-md);
  --ch-radius-card: var(--ch-radius-2xl);
  --ch-radius-modal: 1.75rem;
  --ch-radius-pill: var(--ch-radius-full);
}
""")

write("foundations/tokens/shadows.css", """
/* Choryak Design System — shadow, blur and elevation tokens */

:root {
  --ch-shadow-xs: 0 1px 2px rgba(15, 23, 42, 0.06);
  --ch-shadow-sm: 0 4px 10px rgba(15, 23, 42, 0.06);
  --ch-shadow-md: 0 12px 26px rgba(15, 23, 42, 0.08);
  --ch-shadow-lg: 0 24px 60px rgba(15, 23, 42, 0.08);
  --ch-shadow-xl: 0 32px 80px rgba(15, 23, 42, 0.14);
  --ch-shadow-brand: 0 12px 28px rgba(14, 165, 233, 0.24);
  --ch-shadow-inset: inset 0 1px 0 rgba(255, 255, 255, 0.35);
  --ch-shadow-focus: 0 0 0 4px var(--ch-color-focus-ring, rgba(2, 132, 199, 0.25));
  --ch-blur-sm: 8px;
  --ch-blur-md: 16px;
  --ch-blur-lg: 22px;
}
""")

write("foundations/tokens/motion.css", """
/* Choryak Design System — motion tokens */

:root {
  --ch-duration-instant: 0ms;
  --ch-duration-fast: 120ms;
  --ch-duration-base: 180ms;
  --ch-duration-moderate: 260ms;
  --ch-duration-slow: 420ms;

  --ch-ease-standard: cubic-bezier(0.22, 0.9, 0.24, 1);
  --ch-ease-out: cubic-bezier(0.22, 1, 0.36, 1);
  --ch-ease-in: cubic-bezier(0.4, 0, 1, 1);
  --ch-ease-spring: cubic-bezier(0.34, 1.56, 0.64, 1);
  --ch-ease-linear: linear;

  --ch-transition-fast: var(--ch-duration-fast) var(--ch-ease-standard);
  --ch-transition-base:
    var(--ch-duration-base) var(--ch-ease-standard);
  --ch-transition-moderate:
    var(--ch-duration-moderate) var(--ch-ease-standard);
  --ch-transition-spring:
    var(--ch-duration-moderate) var(--ch-ease-spring);
}
""")

write("foundations/tokens/index.css", """
/* Choryak Design System — design tokens */
@import url("./colors.css");
@import url("./typography.css");
@import url("./spacing.css");
@import url("./radius.css");
@import url("./shadows.css");
@import url("./motion.css");
""")

# ---------------------------------------------------------------- themes
write("foundations/themes/light.css", """
/* Choryak Design System — light theme (default)
   Applies to :root and to any element with data-ch-theme="light".
   The legacy data-theme attribute is also supported for Quarter27. */

:root,
[data-theme="light"],
[data-ch-theme="light"] {
  color-scheme: light;

  --ch-color-bg: #eaf9ff;
  --ch-color-bg-2: #d7f1ff;
  --ch-color-bg-radial-1: rgba(14, 165, 233, 0.18);
  --ch-color-bg-radial-2: rgba(14, 165, 233, 0.12);
  --ch-color-bg-radial-3: rgba(14, 165, 233, 0.1);

  --ch-color-surface: rgba(255, 255, 255, 0.98);
  --ch-color-surface-2: rgba(239, 250, 255, 0.94);
  --ch-color-surface-elevated: #ffffff;
  --ch-color-surface-inset: #f7fcff;
  --ch-color-surface-hover: #f1faff;

  --ch-color-border: rgba(14, 165, 233, 0.18);
  --ch-color-border-strong: rgba(14, 165, 233, 0.34);
  --ch-color-border-subtle: rgba(14, 165, 233, 0.1);

  --ch-color-text: #0f172a;
  --ch-color-text-muted: #475569;
  --ch-color-text-subtle: #64748b;
  --ch-color-text-inverse: #f8fafc;

  --ch-color-primary: #0284c7;
  --ch-color-primary-strong: #0369a1;
  --ch-color-primary-soft: rgba(2, 132, 199, 0.1);
  --ch-color-primary-border: rgba(2, 132, 199, 0.2);
  --ch-color-primary-contrast: #ffffff;
  --ch-color-accent: #06b6d4;
  --ch-color-accent-soft: rgba(6, 182, 212, 0.12);

  --ch-color-soft: rgba(14, 165, 233, 0.08);
  --ch-color-selection: rgba(2, 132, 199, 0.18);
  --ch-color-overlay: rgba(2, 6, 23, 0.28);
  --ch-color-focus-ring: rgba(2, 132, 199, 0.45);
  --ch-color-input-bg: #ffffff;
  --ch-color-input-border: rgba(14, 165, 233, 0.2);

  --ch-color-success: #10b981;
  --ch-color-success-soft: rgba(16, 185, 129, 0.12);
  --ch-color-warning: #f59e0b;
  --ch-color-warning-soft: rgba(245, 158, 11, 0.14);
  --ch-color-danger: #ef4444;
  --ch-color-danger-soft: rgba(239, 68, 68, 0.12);
  --ch-color-info: #0ea5e9;
  --ch-color-info-soft: rgba(14, 165, 233, 0.12);

  --ch-shadow-xs: 0 1px 2px rgba(15, 23, 42, 0.06);
  --ch-shadow-sm: 0 4px 10px rgba(15, 23, 42, 0.06);
  --ch-shadow-md: 0 12px 26px rgba(15, 23, 42, 0.08);
  --ch-shadow-lg: 0 24px 60px rgba(15, 23, 42, 0.08);
  --ch-shadow-xl: 0 32px 80px rgba(15, 23, 42, 0.14);
}
""")

write("foundations/themes/dark.css", """
/* Choryak Design System — dark theme
   Applies to data-ch-theme="dark" and legacy data-theme="dark". */

[data-theme="dark"],
[data-ch-theme="dark"] {
  color-scheme: dark;

  --ch-color-bg: #02060f;
  --ch-color-bg-2: #06111d;
  --ch-color-bg-radial-1: transparent;
  --ch-color-bg-radial-2: transparent;
  --ch-color-bg-radial-3: transparent;

  --ch-color-surface: #07131f;
  --ch-color-surface-2: #0d1f2f;
  --ch-color-surface-elevated: #0b1b2b;
  --ch-color-surface-inset: rgba(255, 255, 255, 0.035);
  --ch-color-surface-hover: #102536;

  --ch-color-border: rgba(255, 255, 255, 0.08);
  --ch-color-border-strong: rgba(255, 255, 255, 0.18);
  --ch-color-border-subtle: rgba(255, 255, 255, 0.05);

  --ch-color-text: #e8f7ff;
  --ch-color-text-muted: #8fa9bf;
  --ch-color-text-subtle: #6f8aa1;
  --ch-color-text-inverse: #07131f;

  --ch-color-primary: #0284c7;
  --ch-color-primary-strong: #0369a1;
  --ch-color-primary-soft: rgba(6, 182, 212, 0.12);
  --ch-color-primary-border: rgba(6, 182, 212, 0.22);
  --ch-color-primary-contrast: #ffffff;
  --ch-color-accent: #06b6d4;
  --ch-color-accent-soft: rgba(6, 182, 212, 0.16);

  --ch-color-soft: rgba(255, 255, 255, 0.06);
  --ch-color-selection: rgba(34, 211, 238, 0.25);
  --ch-color-overlay: rgba(0, 0, 0, 0.48);
  --ch-color-focus-ring: rgba(34, 211, 238, 0.5);
  --ch-color-input-bg: rgba(10, 16, 24, 0.94);
  --ch-color-input-border: rgba(255, 255, 255, 0.08);

  --ch-color-success: #10b981;
  --ch-color-success-soft: rgba(16, 185, 129, 0.16);
  --ch-color-warning: #f59e0b;
  --ch-color-warning-soft: rgba(245, 158, 11, 0.16);
  --ch-color-danger: #ef4444;
  --ch-color-danger-soft: rgba(239, 68, 68, 0.18);
  --ch-color-info: #0ea5e9;
  --ch-color-info-soft: rgba(14, 165, 233, 0.16);

  --ch-shadow-xs: 0 1px 2px rgba(0, 0, 0, 0.24);
  --ch-shadow-sm: 0 4px 10px rgba(0, 0, 0, 0.24);
  --ch-shadow-md: 0 10px 24px rgba(0, 0, 0, 0.22);
  --ch-shadow-lg: 0 10px 24px rgba(0, 0, 0, 0.22);
  --ch-shadow-xl: 0 18px 46px rgba(0, 0, 0, 0.34);
}
""")

write("foundations/themes/index.css", """
/* Choryak Design System — themes */
@import url("./light.css");
@import url("./dark.css");
""")

# ---------------------------------------------------------------- base
write("foundations/base/reset.css", """
/* Choryak Design System — reset
   Kept small and low-specificity so host applications can override it. */

*,
*::before,
*::after {
  box-sizing: border-box;
}

:where(html) {
  -webkit-text-size-adjust: 100%;
  text-size-adjust: 100%;
}

:where(body) {
  margin: 0;
}

:where(img, picture, video, canvas) {
  max-width: 100%;
}

:where(button, input, select, textarea) {
  font: inherit;
  color: inherit;
}

:where(button) {
  cursor: pointer;
}

:where(table) {
  border-collapse: collapse;
  border-spacing: 0;
}
""")

write("foundations/base/global.css", """
/* Choryak Design System — global base styles */

body {
  min-height: 100vh;
  font-family: var(--ch-font-sans);
  font-size: var(--ch-text-base);
  font-weight: var(--ch-weight-regular);
  line-height: var(--ch-leading-normal);
  letter-spacing: var(--ch-tracking-snug);
  color: var(--ch-color-text);
  background: var(--ch-color-bg);
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

::selection {
  color: var(--ch-color-text);
  background: var(--ch-color-selection);
}

:where(a) {
  color: var(--ch-color-primary);
  text-underline-offset: 0.2em;
}

:where(a:hover) {
  color: var(--ch-color-primary-strong);
}

:where(code, kbd, samp) {
  font-family: var(--ch-font-mono);
  font-size: 0.9em;
}

:where(hr) {
  border: 0;
}

:where(:focus-visible) {
  outline: 2px solid var(--ch-color-focus-ring);
  outline-offset: 2px;
}
""")

write("foundations/base/accessibility.css", """
/* Choryak Design System — accessibility helpers */

.ch-visually-hidden {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
  clip-path: inset(50%);
  white-space: nowrap;
  border: 0;
}

.ch-skip-link {
  position: fixed;
  top: var(--ch-space-3);
  left: var(--ch-space-3);
  z-index: 10000;
  padding: var(--ch-space-2) var(--ch-space-4);
  border-radius: var(--ch-radius-full);
  color: var(--ch-color-primary-contrast);
  background: var(--ch-color-primary);
  font-weight: var(--ch-weight-heavy);
  text-decoration: none;
  transform: translateY(-200%);
  transition: transform var(--ch-transition-fast);
}

.ch-skip-link:focus-visible {
  transform: translateY(0);
  outline: 2px solid var(--ch-color-primary-contrast);
  outline-offset: 2px;
}

@media (prefers-reduced-motion: reduce) {
  [class^="ch-"],
  [class*=" ch-"],
  [class^="ch-"]::before,
  [class^="ch-"]::after,
  [class*=" ch-"]::before,
  [class*=" ch-"]::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    scroll-behavior: auto !important;
    transition-duration: 0.01ms !important;
  }
}

@media (forced-colors: active) {
  .ch-button,
  .ch-input,
  .ch-select,
  .ch-textarea,
  .ch-badge,
  .ch-card {
    border: 1px solid CanvasText;
  }
}
""")

write("foundations/base/index.css", """
/* Choryak Design System — base layer */
@import url("./reset.css");
@import url("./global.css");
@import url("./accessibility.css");
""")

write("foundations/index.css", """
/* Choryak Design System — foundations (tokens + themes + base) */
@import url("./tokens/index.css");
@import url("./themes/index.css");
@import url("./base/index.css");
""")

# ---------------------------------------------------------------- layout
write("layout/container/container.css", """
/* Choryak Design System — container layout primitive */

.ch-container {
  width: 100%;
  max-width: var(--ch-container-width, var(--ch-container-lg));
  margin-inline: auto;
  padding-inline: var(--ch-gutter);
}

.ch-container--sm {
  --ch-container-width: var(--ch-container-sm);
}

.ch-container--md {
  --ch-container-width: var(--ch-container-md);
}

.ch-container--lg {
  --ch-container-width: var(--ch-container-lg);
}

.ch-container--xl {
  --ch-container-width: var(--ch-container-xl);
}

.ch-container--fluid {
  --ch-container-width: none;
}

.ch-container--narrow {
  --ch-container-width: 640px;
}
""")

write("layout/stack/stack.css", """
/* Choryak Design System — stack layout primitive (vertical flow) */

.ch-stack {
  display: flex;
  flex-direction: column;
  gap: var(--ch-stack-gap, var(--ch-space-4));
  min-width: 0;
}

.ch-stack--xs {
  --ch-stack-gap: var(--ch-space-1);
}

.ch-stack--sm {
  --ch-stack-gap: var(--ch-space-2);
}

.ch-stack--md {
  --ch-stack-gap: var(--ch-space-4);
}

.ch-stack--lg {
  --ch-stack-gap: var(--ch-space-6);
}

.ch-stack--xl {
  --ch-stack-gap: var(--ch-space-10);
}

.ch-stack--center {
  align-items: center;
}

.ch-stack--start {
  align-items: flex-start;
}

.ch-stack--end {
  align-items: flex-end;
}

.ch-stack--stretch {
  align-items: stretch;
}
""")

write("layout/cluster/cluster.css", """
/* Choryak Design System — cluster layout primitive (wrapping row) */

.ch-cluster {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--ch-cluster-gap, var(--ch-space-3));
  min-width: 0;
}

.ch-cluster--xs {
  --ch-cluster-gap: var(--ch-space-1);
}

.ch-cluster--sm {
  --ch-cluster-gap: var(--ch-space-2);
}

.ch-cluster--md {
  --ch-cluster-gap: var(--ch-space-3);
}

.ch-cluster--lg {
  --ch-cluster-gap: var(--ch-space-6);
}

.ch-cluster--between {
  justify-content: space-between;
}

.ch-cluster--center {
  justify-content: center;
}

.ch-cluster--end {
  justify-content: flex-end;
}

.ch-cluster--nowrap {
  flex-wrap: nowrap;
}
""")

write("layout/grid/grid.css", """
/* Choryak Design System — grid layout primitive */

.ch-grid {
  display: grid;
  gap: var(--ch-grid-gap, var(--ch-space-4));
  grid-template-columns: repeat(
    var(--ch-grid-columns, 1),
    minmax(0, 1fr)
  );
  min-width: 0;
}

.ch-grid--2 {
  --ch-grid-columns: 2;
}

.ch-grid--3 {
  --ch-grid-columns: 3;
}

.ch-grid--4 {
  --ch-grid-columns: 4;
}

.ch-grid--6 {
  --ch-grid-columns: 6;
}

.ch-grid--auto {
  grid-template-columns: repeat(
    auto-fit,
    minmax(min(100%, var(--ch-grid-min, 220px)), 1fr)
  );
}

.ch-grid--sidebar {
  grid-template-columns: minmax(0, var(--ch-grid-aside, 260px)) minmax(0, 1fr);
}

.ch-grid--sidebar-right {
  grid-template-columns: minmax(0, 1fr) minmax(0, var(--ch-grid-aside, 260px));
}

.ch-grid--gap-sm {
  --ch-grid-gap: var(--ch-space-2);
}

.ch-grid--gap-lg {
  --ch-grid-gap: var(--ch-space-6);
}

.ch-grid--align-center {
  align-items: center;
}

@media (max-width: 720px) {
  .ch-grid--2,
  .ch-grid--3,
  .ch-grid--4,
  .ch-grid--6,
  .ch-grid--sidebar,
  .ch-grid--sidebar-right {
    grid-template-columns: minmax(0, 1fr);
  }
}
""")

write("layout/divider/divider.css", """
/* Choryak Design System — divider layout primitive */

.ch-divider {
  width: 100%;
  height: 1px;
  margin-block: var(--ch-divider-space, var(--ch-space-4));
  border: 0;
  background: var(--ch-color-border);
}

.ch-divider--vertical {
  width: 1px;
  height: auto;
  align-self: stretch;
  margin-block: 0;
  margin-inline: var(--ch-divider-space, var(--ch-space-4));
}

.ch-divider--strong {
  background: var(--ch-color-border-strong);
}

.ch-divider--labelled {
  display: flex;
  align-items: center;
  gap: var(--ch-space-3);
  height: auto;
  margin-block: var(--ch-divider-space, var(--ch-space-4));
  background: none;
  color: var(--ch-color-text-subtle);
  font-size: var(--ch-text-xs);
  font-weight: var(--ch-weight-bold);
  letter-spacing: var(--ch-tracking-wide);
  text-transform: uppercase;
}

.ch-divider--labelled::before,
.ch-divider--labelled::after {
  content: "";
  flex: 1 1 0;
  height: 1px;
  background: var(--ch-color-border);
}
""")

write("layout/index.css", """
/* Choryak Design System — layout primitives */
@import url("./container/container.css");
@import url("./stack/stack.css");
@import url("./cluster/cluster.css");
@import url("./grid/grid.css");
@import url("./divider/divider.css");
""")

# ---------------------------------------------------------------- utilities
write("utilities/display.css", """
/* Choryak Design System — display utilities */

.ch-block { display: block; }
.ch-inline { display: inline; }
.ch-inline-block { display: inline-block; }
.ch-flex { display: flex; }
.ch-inline-flex { display: inline-flex; }
.ch-grid-display { display: grid; }
.ch-hidden { display: none; }

.ch-flex-col { flex-direction: column; }
.ch-flex-row { flex-direction: row; }
.ch-flex-wrap { flex-wrap: wrap; }
.ch-flex-nowrap { flex-wrap: nowrap; }
.ch-flex-1 { flex: 1 1 0%; }
.ch-grow { flex-grow: 1; }
.ch-shrink-0 { flex-shrink: 0; }

.ch-items-start { align-items: flex-start; }
.ch-items-center { align-items: center; }
.ch-items-end { align-items: flex-end; }
.ch-items-stretch { align-items: stretch; }
.ch-self-start { align-self: flex-start; }
.ch-self-center { align-self: center; }
.ch-self-end { align-self: flex-end; }

.ch-justify-start { justify-content: flex-start; }
.ch-justify-center { justify-content: center; }
.ch-justify-end { justify-content: flex-end; }
.ch-justify-between { justify-content: space-between; }

.ch-relative { position: relative; }
.ch-absolute { position: absolute; }
.ch-sticky { position: sticky; }
.ch-overflow-hidden { overflow: hidden; }
.ch-overflow-auto { overflow: auto; }
.ch-w-full { width: 100%; }
.ch-h-full { height: 100%; }
.ch-min-w-0 { min-width: 0; }

@media (max-width: 640px) {
  .ch-hide-sm { display: none; }
}

@media (min-width: 641px) and (max-width: 960px) {
  .ch-hide-md { display: none; }
}

@media (min-width: 961px) {
  .ch-hide-lg { display: none; }
}
""")

write("utilities/spacing.css", """
/* Choryak Design System — spacing utilities */

.ch-m-0 { margin: var(--ch-space-0); }
.ch-m-1 { margin: var(--ch-space-1); }
.ch-m-2 { margin: var(--ch-space-2); }
.ch-m-3 { margin: var(--ch-space-3); }
.ch-m-4 { margin: var(--ch-space-4); }
.ch-m-5 { margin: var(--ch-space-5); }
.ch-m-6 { margin: var(--ch-space-6); }
.ch-m-8 { margin: var(--ch-space-8); }
.ch-m-10 { margin: var(--ch-space-10); }
.ch-m-12 { margin: var(--ch-space-12); }
.ch-m-auto { margin: auto; }
.ch-mx-auto { margin-inline: auto; }
.ch-mt-0 { margin-top: var(--ch-space-0); }
.ch-mt-1 { margin-top: var(--ch-space-1); }
.ch-mt-2 { margin-top: var(--ch-space-2); }
.ch-mt-3 { margin-top: var(--ch-space-3); }
.ch-mt-4 { margin-top: var(--ch-space-4); }
.ch-mt-6 { margin-top: var(--ch-space-6); }
.ch-mt-8 { margin-top: var(--ch-space-8); }
.ch-mb-0 { margin-bottom: var(--ch-space-0); }
.ch-mb-1 { margin-bottom: var(--ch-space-1); }
.ch-mb-2 { margin-bottom: var(--ch-space-2); }
.ch-mb-3 { margin-bottom: var(--ch-space-3); }
.ch-mb-4 { margin-bottom: var(--ch-space-4); }
.ch-mb-6 { margin-bottom: var(--ch-space-6); }
.ch-mb-8 { margin-bottom: var(--ch-space-8); }
.ch-ml-auto { margin-left: auto; }
.ch-mr-auto { margin-right: auto; }

.ch-p-0 { padding: var(--ch-space-0); }
.ch-p-1 { padding: var(--ch-space-1); }
.ch-p-2 { padding: var(--ch-space-2); }
.ch-p-3 { padding: var(--ch-space-3); }
.ch-p-4 { padding: var(--ch-space-4); }
.ch-p-5 { padding: var(--ch-space-5); }
.ch-p-6 { padding: var(--ch-space-6); }
.ch-p-8 { padding: var(--ch-space-8); }
.ch-px-0 { padding-inline: var(--ch-space-0); }
.ch-px-1 { padding-inline: var(--ch-space-1); }
.ch-px-2 { padding-inline: var(--ch-space-2); }
.ch-px-3 { padding-inline: var(--ch-space-3); }
.ch-px-4 { padding-inline: var(--ch-space-4); }
.ch-px-6 { padding-inline: var(--ch-space-6); }
.ch-px-8 { padding-inline: var(--ch-space-8); }
.ch-py-0 { padding-block: var(--ch-space-0); }
.ch-py-1 { padding-block: var(--ch-space-1); }
.ch-py-2 { padding-block: var(--ch-space-2); }
.ch-py-3 { padding-block: var(--ch-space-3); }
.ch-py-4 { padding-block: var(--ch-space-4); }
.ch-py-6 { padding-block: var(--ch-space-6); }
.ch-py-8 { padding-block: var(--ch-space-8); }
.ch-pt-0 { padding-top: var(--ch-space-0); }
.ch-pt-2 { padding-top: var(--ch-space-2); }
.ch-pt-4 { padding-top: var(--ch-space-4); }
.ch-pb-2 { padding-bottom: var(--ch-space-2); }
.ch-pb-4 { padding-bottom: var(--ch-space-4); }

.ch-gap-0 { gap: var(--ch-space-0); }
.ch-gap-1 { gap: var(--ch-space-1); }
.ch-gap-2 { gap: var(--ch-space-2); }
.ch-gap-3 { gap: var(--ch-space-3); }
.ch-gap-4 { gap: var(--ch-space-4); }
.ch-gap-5 { gap: var(--ch-space-5); }
.ch-gap-6 { gap: var(--ch-space-6); }
.ch-gap-8 { gap: var(--ch-space-8); }
""")

write("utilities/typography.css", """
/* Choryak Design System — typography utilities */

.ch-text-2xs { font-size: var(--ch-text-2xs); }
.ch-text-xs { font-size: var(--ch-text-xs); }
.ch-text-sm { font-size: var(--ch-text-sm); }
.ch-text-base { font-size: var(--ch-text-base); }
.ch-text-md { font-size: var(--ch-text-md); }
.ch-text-lg { font-size: var(--ch-text-lg); }
.ch-text-xl { font-size: var(--ch-text-xl); }
.ch-text-2xl { font-size: var(--ch-text-2xl); }
.ch-text-3xl { font-size: var(--ch-text-3xl); }

.ch-font-normal { font-weight: var(--ch-weight-regular); }
.ch-font-medium { font-weight: var(--ch-weight-medium); }
.ch-font-semibold { font-weight: var(--ch-weight-semibold); }
.ch-font-bold { font-weight: var(--ch-weight-bold); }
.ch-font-heavy { font-weight: var(--ch-weight-heavy); }
.ch-font-black { font-weight: var(--ch-weight-black); }

.ch-text-left { text-align: left; }
.ch-text-center { text-align: center; }
.ch-text-right { text-align: right; }

.ch-uppercase {
  letter-spacing: var(--ch-tracking-wide);
  text-transform: uppercase;
}

.ch-tracking-tight { letter-spacing: var(--ch-tracking-tight); }
.ch-tracking-wide { letter-spacing: var(--ch-tracking-wide); }
.ch-leading-none { line-height: var(--ch-leading-none); }
.ch-leading-tight { line-height: var(--ch-leading-tight); }
.ch-leading-snug { line-height: var(--ch-leading-snug); }
.ch-leading-normal { line-height: var(--ch-leading-normal); }
.ch-leading-relaxed { line-height: var(--ch-leading-relaxed); }

.ch-truncate {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.ch-underline { text-decoration: underline; }
.ch-no-underline { text-decoration: none; }
.ch-italic { font-style: italic; }
""")

write("utilities/colors.css", """
/* Choryak Design System — semantic color utilities */

.ch-text-primary { color: var(--ch-color-primary); }
.ch-text-default { color: var(--ch-color-text); }
.ch-text-muted { color: var(--ch-color-text-muted); }
.ch-text-subtle { color: var(--ch-color-text-subtle); }
.ch-text-inverse { color: var(--ch-color-text-inverse); }
.ch-text-success { color: var(--ch-color-success); }
.ch-text-warning { color: var(--ch-color-warning); }
.ch-text-danger { color: var(--ch-color-danger); }
.ch-text-info { color: var(--ch-color-info); }

.ch-bg-page { background-color: var(--ch-color-bg); }
.ch-bg-surface { background-color: var(--ch-color-surface); }
.ch-bg-surface-2 { background-color: var(--ch-color-surface-2); }
.ch-bg-elevated { background-color: var(--ch-color-surface-elevated); }
.ch-bg-inset { background-color: var(--ch-color-surface-inset); }
.ch-bg-primary { background-color: var(--ch-color-primary); color: var(--ch-color-primary-contrast); }
.ch-bg-primary-soft { background-color: var(--ch-color-primary-soft); }
.ch-bg-success-soft { background-color: var(--ch-color-success-soft); }
.ch-bg-warning-soft { background-color: var(--ch-color-warning-soft); }
.ch-bg-danger-soft { background-color: var(--ch-color-danger-soft); }
.ch-bg-info-soft { background-color: var(--ch-color-info-soft); }

.ch-border { border: 1px solid var(--ch-color-border); }
.ch-border-strong { border: 1px solid var(--ch-color-border-strong); }
.ch-border-primary { border: 1px solid var(--ch-color-primary-border); }
.ch-border-0 { border: 0; }

.ch-radius-none { border-radius: var(--ch-radius-none); }
.ch-radius-sm { border-radius: var(--ch-radius-sm); }
.ch-radius-md { border-radius: var(--ch-radius-md); }
.ch-radius-lg { border-radius: var(--ch-radius-lg); }
.ch-radius-xl { border-radius: var(--ch-radius-xl); }
.ch-radius-full { border-radius: var(--ch-radius-full); }

.ch-shadow-none { box-shadow: none; }
.ch-shadow-sm { box-shadow: var(--ch-shadow-sm); }
.ch-shadow-md { box-shadow: var(--ch-shadow-md); }
.ch-shadow-lg { box-shadow: var(--ch-shadow-lg); }
""")

write("utilities/index.css", """
/* Choryak Design System — utilities */
@import url("./display.css");
@import url("./spacing.css");
@import url("./typography.css");
@import url("./colors.css");
""")

print("foundations, layout and utilities written")
