import sys
sys.path.insert(0, ".freebuff")
from ds_lib import write_component

# ------------------------------------------------------------------ sidebar
write_component({
    "name": "sidebar",
    "title": "Sidebar",
    "desc": "Two-column app layout with a navigation sidebar and a main content area. Collapses to one column on small screens.",
    "css": """
/* Choryak Design System — Sidebar */

.ch-sidebar-layout {
  display: grid;
  grid-template-columns: minmax(0, var(--ch-sidebar-width, 264px)) minmax(0, 1fr);
  gap: var(--ch-space-6);
  align-items: start;
  width: 100%;
  min-width: 0;
}

.ch-sidebar {
  display: flex;
  flex-direction: column;
  gap: var(--ch-space-4);
  min-width: 0;
  padding: var(--ch-space-4);
  border: 1px solid var(--ch-color-border);
  border-radius: var(--ch-radius-card);
  background: var(--ch-color-surface);
  box-shadow: var(--ch-shadow-sm);
}

.ch-sidebar__header {
  display: flex;
  align-items: center;
  gap: var(--ch-space-3);
  min-width: 0;
}

.ch-sidebar__title {
  margin: 0;
  color: var(--ch-color-text);
  font-size: var(--ch-text-md);
  font-weight: var(--ch-weight-black);
  line-height: var(--ch-leading-snug);
  letter-spacing: var(--ch-tracking-tight);
}

.ch-sidebar__description {
  margin: 0;
  color: var(--ch-color-text-muted);
  font-size: var(--ch-text-xs);
  line-height: var(--ch-leading-normal);
}

.ch-sidebar__nav {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}

.ch-sidebar__section-label {
  padding: var(--ch-space-2) var(--ch-space-3) var(--ch-space-1);
  color: var(--ch-color-text-subtle);
  font-size: var(--ch-text-2xs);
  font-weight: var(--ch-weight-black);
  letter-spacing: var(--ch-tracking-wide);
  text-transform: uppercase;
}

.ch-sidebar__link {
  display: flex;
  align-items: center;
  gap: var(--ch-space-2-5);
  padding: var(--ch-space-2-5) var(--ch-space-3);
  border-radius: var(--ch-radius-md);
  color: var(--ch-color-text-muted);
  font-size: var(--ch-text-sm);
  font-weight: var(--ch-weight-bold);
  line-height: var(--ch-leading-snug);
  text-decoration: none;
  transition:
    color var(--ch-transition-fast),
    background-color var(--ch-transition-fast);
}

.ch-sidebar__link:hover {
  color: var(--ch-color-text);
  background: var(--ch-color-soft);
}

.ch-sidebar__link:focus-visible {
  outline: 2px solid var(--ch-color-focus-ring);
  outline-offset: 2px;
}

.ch-sidebar__link[aria-current="page"],
.ch-sidebar__link.is-active {
  color: var(--ch-color-primary-emphasis);
  background: var(--ch-color-primary-soft);
  font-weight: var(--ch-weight-heavy);
}

.ch-sidebar__icon {
  width: 1.25rem;
  height: 1.25rem;
  flex: none;
}

.ch-sidebar__footer {
  margin-top: auto;
  padding-top: var(--ch-space-3);
  border-top: 1px solid var(--ch-color-border-subtle);
}

.ch-sidebar-main {
  min-width: 0;
}

@media (max-width: 900px) {
  .ch-sidebar-layout {
    grid-template-columns: minmax(0, 1fr);
    gap: var(--ch-space-4);
  }

  .ch-sidebar__nav {
    flex-direction: row;
    flex-wrap: wrap;
    gap: var(--ch-space-1-5);
  }

  .ch-sidebar__link {
    padding: var(--ch-space-2) var(--ch-space-3);
    border-radius: var(--ch-radius-full);
  }
}
""",
    "variants": """
/* Choryak Design System — Sidebar variants */

.ch-sidebar-layout--narrow {
  --ch-sidebar-width: 220px;
}

.ch-sidebar-layout--wide {
  --ch-sidebar-width: 320px;
}

.ch-sidebar-layout--right {
  grid-template-columns: minmax(0, 1fr) minmax(0, var(--ch-sidebar-width, 264px));
}

.ch-sidebar-layout--right .ch-sidebar {
  order: 2;
}

.ch-sidebar--sticky {
  position: sticky;
  top: var(--ch-space-4);
}

.ch-sidebar--compact {
  gap: var(--ch-space-2);
  padding: var(--ch-space-3);
}

.ch-sidebar--flat {
  border-color: transparent;
  background: transparent;
  box-shadow: none;
}

.ch-sidebar--brand {
  border-color: var(--ch-color-primary-border);
  background: linear-gradient(
    160deg,
    var(--ch-color-primary),
    var(--ch-color-primary-strong)
  );
  color: var(--ch-color-primary-contrast);
}

.ch-sidebar--brand .ch-sidebar__title,
.ch-sidebar--brand .ch-sidebar__link,
.ch-sidebar--brand .ch-sidebar__description,
.ch-sidebar--brand .ch-sidebar__section-label {
  color: var(--ch-color-primary-contrast);
}

.ch-sidebar--brand .ch-sidebar__link:hover {
  background: rgba(255, 255, 255, 0.14);
}

.ch-sidebar--brand .ch-sidebar__link[aria-current="page"],
.ch-sidebar--brand .ch-sidebar__link.is-active {
  color: var(--ch-color-primary);
  background: #ffffff;
}

@media (max-width: 900px) {
  .ch-sidebar-layout--right {
    grid-template-columns: minmax(0, 1fr);
  }

  .ch-sidebar-layout--right .ch-sidebar {
    order: 0;
  }

  .ch-sidebar--sticky {
    position: static;
  }
}
""",
    "classes": [
        (".ch-sidebar-layout", "Grid wrapper with sidebar and main column."),
        (".ch-sidebar", "Sidebar surface."),
        (".ch-sidebar__header", "Brand or heading block at the top."),
        (".ch-sidebar__title", "Sidebar heading."),
        (".ch-sidebar__description", "Optional muted line under the title."),
        (".ch-sidebar__nav", "Vertical navigation list."),
        (".ch-sidebar__section-label", "Small uppercase label for a group of links."),
        (".ch-sidebar__link", "Navigation link. Mark the active one with `aria-current=\"page\"`."),
        (".ch-sidebar__icon", "Optional inline icon."),
        (".ch-sidebar__footer", "Pinned bottom area."),
        (".ch-sidebar-main", "Main content column."),
    ],
    "variant_docs": [
        (".ch-sidebar-layout--narrow", "220px sidebar."),
        ("(default)", "264px sidebar."),
        (".ch-sidebar-layout--wide", "320px sidebar."),
        (".ch-sidebar-layout--right", "Sidebar on the right."),
        (".ch-sidebar--sticky", "Stays in view while the main column scrolls."),
        (".ch-sidebar--compact", "Tighter spacing."),
        (".ch-sidebar--flat", "No border or shadow."),
        (".ch-sidebar--brand", "Brand gradient sidebar with inverted colors."),
    ],
    "states": [
        "Active link: `aria-current=\"page\"` or `.is-active`.",
        "Hover: soft surface and stronger text.",
        "Focus-visible: outline.",
        "Brand variant: inverted link colors for contrast on blue.",
    ],
    "responsive": "At 900px and below the layout becomes one column and the navigation turns into a wrapping row of pills. Sticky positioning is disabled in one-column mode.",
    "a11y": [
        "Wrap the sidebar links in `<nav aria-label=\"Sidebar\">`.",
        "Set `aria-current=\"page\"` on the active link.",
        "Use one `<h2>` for `.ch-sidebar__title` only when it fits the page outline; otherwise use a `<p>` styled as a title.",
        "Keep the main content after the sidebar in DOM order so keyboard order matches the layout.",
    ],
    "tokens": [
        ("--ch-sidebar-width", "264px", "Sidebar column width."),
        ("--ch-radius-card", "1.625rem", "Sidebar corner radius."),
    ],
    "example": """
<div class="ch-sidebar-layout">
  <aside class="ch-sidebar">
    <header class="ch-sidebar__header">
      <span class="ch-avatar ch-avatar--sm" aria-hidden="true">Ч</span>
      <div>
        <p class="ch-sidebar__title">Чоряк</p>
        <p class="ch-sidebar__description">School 12 · 7A</p>
      </div>
    </header>
    <nav class="ch-sidebar__nav" aria-label="Sidebar">
      <span class="ch-sidebar__section-label">Workspace</span>
      <a class="ch-sidebar__link" href="#sidebar" aria-current="page">Calculator</a>
      <a class="ch-sidebar__link" href="#sidebar">Percent</a>
      <a class="ch-sidebar__link" href="#sidebar">Notes</a>
      <a class="ch-sidebar__link" href="#sidebar">Calendar</a>
    </nav>
    <div class="ch-sidebar__footer">
      <a class="ch-sidebar__link" href="#sidebar">Settings</a>
    </div>
  </aside>
  <main class="ch-sidebar-main">
    <div class="ch-card">
      <div class="ch-card__body">Main content area</div>
    </div>
  </main>
</div>
""",
})

# ------------------------------------------------------------------ navbar
write_component({
    "name": "navbar",
    "title": "Navbar",
    "desc": "Top navigation bar with brand, links, actions and a collapsible menu on small screens.",
    "css": """
/* Choryak Design System — Navbar */

.ch-navbar {
  position: relative;
  z-index: 500;
  width: 100%;
  border-bottom: 1px solid var(--ch-color-border);
  background: var(--ch-color-surface);
  color: var(--ch-color-text);
}

.ch-navbar__inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--ch-space-4);
  width: 100%;
  max-width: var(--ch-container-width, var(--ch-container-lg));
  min-height: 3.75rem;
  margin-inline: auto;
  padding-inline: var(--ch-gutter);
}

.ch-navbar__brand {
  display: inline-flex;
  align-items: center;
  gap: var(--ch-space-2);
  min-width: 0;
  color: var(--ch-color-text);
  font-size: var(--ch-text-md);
  font-weight: var(--ch-weight-black);
  letter-spacing: var(--ch-tracking-tight);
  text-decoration: none;
}

.ch-navbar__brand-mark {
  display: inline-grid;
  place-items: center;
  flex: none;
  width: 2rem;
  height: 2rem;
  border-radius: 0.65rem;
  background: linear-gradient(
    135deg,
    var(--ch-color-primary),
    var(--ch-color-accent)
  );
  color: #ffffff;
  font-size: var(--ch-text-sm);
  font-weight: var(--ch-weight-black);
}

.ch-navbar__menu {
  display: flex;
  align-items: center;
  gap: var(--ch-space-1-5);
  margin: 0;
  padding: 0;
  list-style: none;
}

.ch-navbar__link {
  display: inline-flex;
  align-items: center;
  gap: var(--ch-space-1-5);
  padding: var(--ch-space-2) var(--ch-space-3);
  border-radius: var(--ch-radius-full);
  color: var(--ch-color-text-muted);
  font-size: var(--ch-text-sm);
  font-weight: var(--ch-weight-bold);
  line-height: var(--ch-leading-snug);
  text-decoration: none;
  white-space: nowrap;
  transition:
    color var(--ch-transition-fast),
    background-color var(--ch-transition-fast);
}

.ch-navbar__link:hover {
  color: var(--ch-color-text);
  background: var(--ch-color-soft);
}

.ch-navbar__link:focus-visible {
  outline: 2px solid var(--ch-color-focus-ring);
  outline-offset: 2px;
}

.ch-navbar__link[aria-current="page"],
.ch-navbar__link.is-active {
  color: var(--ch-color-primary-emphasis);
  background: var(--ch-color-primary-soft);
  font-weight: var(--ch-weight-heavy);
}

.ch-navbar__actions {
  display: flex;
  align-items: center;
  gap: var(--ch-space-2);
  flex: none;
}

.ch-navbar__toggle {
  display: none;
  place-items: center;
  width: 2.5rem;
  height: 2.5rem;
  padding: 0;
  border: 1px solid var(--ch-color-border);
  border-radius: 50%;
  background: var(--ch-color-surface);
  color: var(--ch-color-text);
  cursor: pointer;
}

.ch-navbar__toggle:hover {
  background: var(--ch-color-soft);
}

.ch-navbar__toggle:focus-visible {
  outline: 2px solid var(--ch-color-focus-ring);
  outline-offset: 2px;
}

.ch-navbar__toggle-line {
  display: block;
  width: 1rem;
  height: 2px;
  margin: 2px 0;
  border-radius: 2px;
  background: currentColor;
}

@media (max-width: 768px) {
  .ch-navbar__toggle {
    display: inline-grid;
  }

  .ch-navbar__menu {
    position: absolute;
    top: 100%;
    right: 0;
    left: 0;
    display: none;
    flex-direction: column;
    align-items: stretch;
    gap: var(--ch-space-1);
    padding: var(--ch-space-3) var(--ch-gutter) var(--ch-space-4);
    border-bottom: 1px solid var(--ch-color-border);
    background: var(--ch-color-surface-elevated);
    box-shadow: var(--ch-shadow-lg);
  }

  .ch-navbar.is-open .ch-navbar__menu,
  .ch-navbar__menu.is-open {
    display: flex;
  }

  .ch-navbar__link {
    width: 100%;
    padding: var(--ch-space-3);
    border-radius: var(--ch-radius-md);
    font-size: var(--ch-text-base);
  }
}
""",
    "variants": """
/* Choryak Design System — Navbar variants */

.ch-navbar--sticky {
  position: sticky;
  top: 0;
  -webkit-backdrop-filter: blur(var(--ch-blur-md));
  backdrop-filter: blur(var(--ch-blur-md));
}

.ch-navbar--transparent {
  border-bottom-color: transparent;
  background: transparent;
}

.ch-navbar--brand {
  border-bottom-color: transparent;
  background: linear-gradient(
    120deg,
    var(--ch-color-primary),
    var(--ch-color-primary-strong)
  );
  color: var(--ch-color-primary-contrast);
}

.ch-navbar--brand .ch-navbar__brand,
.ch-navbar--brand .ch-navbar__link {
  color: var(--ch-color-primary-contrast);
}

.ch-navbar--brand .ch-navbar__link:hover {
  background: rgba(255, 255, 255, 0.14);
}

.ch-navbar--brand .ch-navbar__link[aria-current="page"],
.ch-navbar--brand .ch-navbar__link.is-active {
  color: var(--ch-color-primary);
  background: #ffffff;
}

.ch-navbar--compact .ch-navbar__inner {
  min-height: 3rem;
}

.ch-navbar--centered .ch-navbar__menu {
  position: absolute;
  left: 50%;
  transform: translateX(-50%);
}

@media (max-width: 768px) {
  .ch-navbar--centered .ch-navbar__menu {
    position: absolute;
    left: 0;
    transform: none;
  }
}
""",
    "classes": [
        (".ch-navbar", "Header bar. Add `.is-open` to show the mobile menu."),
        (".ch-navbar__inner", "Centered content row."),
        (".ch-navbar__brand", "Brand link."),
        (".ch-navbar__brand-mark", "Small square logo mark."),
        (".ch-navbar__menu", "List of navigation links."),
        (".ch-navbar__link", "One navigation link."),
        (".ch-navbar__actions", "Right-side action group."),
        (".ch-navbar__toggle", "Menu button shown on small screens."),
        (".ch-navbar__toggle-line", "One bar of the hamburger icon."),
    ],
    "variant_docs": [
        (".ch-navbar--sticky", "Sticks to the top with a blurred surface."),
        (".ch-navbar--transparent", "No border and transparent background."),
        (".ch-navbar--brand", "Brand gradient bar with inverted colors."),
        (".ch-navbar--compact", "48px bar height."),
        (".ch-navbar--centered", "Centers the menu on desktop."),
    ],
    "states": [
        "Active link: `aria-current=\"page\"` or `.is-active`.",
        "Hover: soft background.",
        "Focus-visible: outline on links and toggle.",
        "Mobile menu closed: menu has `display: none`; open: `.ch-navbar.is-open` or `.ch-navbar__menu.is-open`.",
    ],
    "responsive": "At 768px and below the links move into a dropdown panel below the bar and the toggle button appears. Toggle `aria-expanded` and `.is-open` from a small script.",
    "a11y": [
        "Use `<header>` with `<nav aria-label=\"Main\">`.",
        "The toggle button needs `aria-expanded=\"false|true\"` and `aria-controls` pointing at the menu `id`.",
        "Keep the menu in the DOM order right after the toggle.",
        "Set `aria-current=\"page\"` on the active link.",
    ],
    "tokens": [
        ("--ch-container-width", "1120px", "Max content width."),
        ("--ch-gutter", "clamp(1rem, 4vw, 2rem)", "Horizontal padding."),
        ("--ch-blur-md", "16px", "Blur for sticky variant."),
    ],
    "notes": "The CSS shows and hides the mobile menu. Add a few lines of JavaScript to toggle `.is-open` and `aria-expanded` on `.ch-navbar__toggle` click.",
    "example": """
<header class="ch-navbar">
  <div class="ch-navbar__inner">
    <a class="ch-navbar__brand" href="#navbar"><span class="ch-navbar__brand-mark" aria-hidden="true">Ч</span>Choryak</a>
    <nav aria-label="Main">
      <ul class="ch-navbar__menu" id="ch-navbar-demo-menu">
        <li><a class="ch-navbar__link" href="#navbar" aria-current="page">Home</a></li>
        <li><a class="ch-navbar__link" href="#navbar">Components</a></li>
        <li><a class="ch-navbar__link" href="#navbar">Docs</a></li>
      </ul>
    </nav>
    <div class="ch-navbar__actions">
      <a class="ch-button ch-button--sm" href="#navbar">Get started</a>
      <button class="ch-navbar__toggle" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="ch-navbar-demo-menu">
        <span class="ch-navbar__toggle-line"></span>
        <span class="ch-navbar__toggle-line"></span>
        <span class="ch-navbar__toggle-line"></span>
      </button>
    </div>
  </div>
</header>
""",
})

# ------------------------------------------------------------------ calendar
write_component({
    "name": "calendar",
    "title": "Calendar",
    "desc": "Month calendar grid with weekday labels, navigation controls, today, selected and disabled days.",
    "css": """
/* Choryak Design System — Calendar */

.ch-calendar {
  --ch-calendar-cell: 2.375rem;

  width: 100%;
  max-width: 26rem;
  padding: var(--ch-space-4);
  border: 1px solid var(--ch-color-border);
  border-radius: var(--ch-radius-card);
  background: linear-gradient(
    180deg,
    var(--ch-color-surface),
    var(--ch-color-surface-2)
  );
  color: var(--ch-color-text);
  box-shadow: var(--ch-shadow-md);
}

.ch-calendar__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--ch-space-2);
  margin-bottom: var(--ch-space-3);
}

.ch-calendar__title {
  margin: 0;
  font-size: var(--ch-text-md);
  font-weight: var(--ch-weight-black);
  line-height: var(--ch-leading-snug);
  letter-spacing: var(--ch-tracking-tight);
}

.ch-calendar__nav {
  display: flex;
  align-items: center;
  gap: var(--ch-space-1);
}

.ch-calendar__nav-button {
  display: inline-grid;
  place-items: center;
  width: 2rem;
  height: 2rem;
  padding: 0;
  border: 1px solid var(--ch-color-border);
  border-radius: 50%;
  background: var(--ch-color-surface);
  color: var(--ch-color-text);
  font-size: var(--ch-text-md);
  line-height: 1;
  cursor: pointer;
  transition: background-color var(--ch-transition-fast);
}

.ch-calendar__nav-button:hover {
  background: var(--ch-color-soft);
}

.ch-calendar__nav-button:focus-visible {
  outline: 2px solid var(--ch-color-focus-ring);
  outline-offset: 2px;
}

.ch-calendar__weekdays,
.ch-calendar__grid {
  display: grid;
  grid-template-columns: repeat(7, minmax(0, 1fr));
  gap: var(--ch-space-1);
}

.ch-calendar__weekdays {
  margin-bottom: var(--ch-space-1);
}

.ch-calendar__weekday {
  display: grid;
  place-items: center;
  height: 1.75rem;
  color: var(--ch-color-text-subtle);
  font-size: var(--ch-text-2xs);
  font-weight: var(--ch-weight-heavy);
  letter-spacing: var(--ch-tracking-wide);
  text-transform: uppercase;
}

.ch-calendar__day {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  min-height: var(--ch-calendar-cell);
  padding: 0;
  border: 0;
  border-radius: var(--ch-radius-full);
  background: transparent;
  color: var(--ch-color-text);
  font-family: inherit;
  font-size: var(--ch-text-sm);
  font-weight: var(--ch-weight-semibold);
  font-variant-numeric: tabular-nums;
  line-height: 1;
  cursor: pointer;
  transition:
    background-color var(--ch-transition-fast),
    color var(--ch-transition-fast),
    box-shadow var(--ch-transition-fast);
}

.ch-calendar__day:hover {
  background: var(--ch-color-soft);
}

.ch-calendar__day:focus-visible {
  outline: 2px solid var(--ch-color-focus-ring);
  outline-offset: 2px;
}

.ch-calendar__day[aria-current="date"],
.ch-calendar__day--today {
  color: var(--ch-color-primary-emphasis);
  box-shadow: inset 0 0 0 1.5px var(--ch-color-primary);
  font-weight: var(--ch-weight-heavy);
}

.ch-calendar__day[aria-selected="true"],
.ch-calendar__day--selected {
  color: var(--ch-color-primary-contrast);
  background: var(--ch-color-primary);
  box-shadow: var(--ch-shadow-brand);
  font-weight: var(--ch-weight-heavy);
}

.ch-calendar__day:disabled,
.ch-calendar__day--outside {
  color: var(--ch-color-text-subtle);
  opacity: 0.45;
}

.ch-calendar__day:disabled {
  cursor: not-allowed;
}

.ch-calendar__empty {
  min-height: var(--ch-calendar-cell);
}

.ch-calendar__footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--ch-space-2);
  margin-top: var(--ch-space-3);
  padding-top: var(--ch-space-3);
  border-top: 1px solid var(--ch-color-border-subtle);
  color: var(--ch-color-text-muted);
  font-size: var(--ch-text-xs);
}
""",
    "variants": """
/* Choryak Design System — Calendar variants */

.ch-calendar--compact {
  --ch-calendar-cell: 1.875rem;
  padding: var(--ch-space-3);
}

.ch-calendar--compact .ch-calendar__day {
  font-size: var(--ch-text-xs);
}

.ch-calendar--wide {
  max-width: none;
}

.ch-calendar--flat {
  box-shadow: none;
}

.ch-calendar--brand .ch-calendar__day[aria-selected="true"],
.ch-calendar--brand .ch-calendar__day--selected {
  background: var(--ch-color-accent);
  box-shadow: 0 10px 22px rgba(6, 182, 212, 0.28);
}

.ch-calendar--range .ch-calendar__day--in-range {
  background: var(--ch-color-primary-soft);
  color: var(--ch-color-primary-emphasis);
  border-radius: 0;
}
""",
    "classes": [
        (".ch-calendar", "Calendar surface."),
        (".ch-calendar__header", "Month title row."),
        (".ch-calendar__title", "Month and year label."),
        (".ch-calendar__nav", "Group for previous and next buttons."),
        (".ch-calendar__nav-button", "Round previous or next button."),
        (".ch-calendar__weekdays", "Seven-column weekday header grid."),
        (".ch-calendar__weekday", "One weekday abbreviation."),
        (".ch-calendar__grid", "Seven-column day grid."),
        (".ch-calendar__day", "Day button. Use `aria-selected`, `aria-current=\"date\"` and `disabled`."),
        (".ch-calendar__empty", "Leading or trailing blank cell."),
        (".ch-calendar__footer", "Optional summary row."),
    ],
    "variant_docs": [
        (".ch-calendar--compact", "Smaller cells and padding."),
        (".ch-calendar--wide", "Removes the 26rem max width."),
        (".ch-calendar--flat", "No shadow."),
        (".ch-calendar--brand", "Cyan accent for the selected day."),
        (".ch-calendar__day--in-range", "Marks days inside a selected range."),
    ],
    "states": [
        "Default day and hover (soft background).",
        "Today: `aria-current=\"date\"` or `.ch-calendar__day--today` draws a focus ring.",
        "Selected: `aria-selected=\"true\"` or `.ch-calendar__day--selected` fills brand blue.",
        "Outside month: `.ch-calendar__day--outside` is dimmed.",
        "Disabled: `disabled` removes interaction and dims the day.",
        "Focus-visible: outline around the day.",
    ],
    "responsive": "The grid has seven equal columns and stretches up to 26rem. Use `.ch-calendar--compact` below 360px if days feel tight.",
    "a11y": [
        "Wrap the day buttons in a grid or table with an accessible label for the month.",
        "Use `aria-current=\"date\"` for today and `aria-selected=\"true\"` for the chosen day (or `aria-pressed`).",
        "Each day button needs an accessible date, for example `aria-label=\"15 January 2026\"`.",
        "Implement arrow-key navigation between days and announce month changes with `aria-live=\"polite\"` on `.ch-calendar__title`.",
    ],
    "tokens": [
        ("--ch-calendar-cell", "2.375rem", "Minimum day cell height."),
        ("--ch-radius-card", "1.625rem", "Calendar corner radius."),
        ("--ch-color-primary", "theme value", "Selected day fill."),
    ],
    "example": """
<div class="ch-calendar">
  <div class="ch-calendar__header">
    <h2 class="ch-calendar__title" aria-live="polite">January 2026</h2>
    <div class="ch-calendar__nav">
      <button class="ch-calendar__nav-button" type="button" aria-label="Previous month">‹</button>
      <button class="ch-calendar__nav-button" type="button" aria-label="Next month">›</button>
    </div>
  </div>
  <div class="ch-calendar__weekdays" aria-hidden="true">
    <span class="ch-calendar__weekday">Mon</span>
    <span class="ch-calendar__weekday">Tue</span>
    <span class="ch-calendar__weekday">Wed</span>
    <span class="ch-calendar__weekday">Thu</span>
    <span class="ch-calendar__weekday">Fri</span>
    <span class="ch-calendar__weekday">Sat</span>
    <span class="ch-calendar__weekday">Sun</span>
  </div>
  <div class="ch-calendar__grid" role="grid" aria-label="January 2026">
    <span class="ch-calendar__empty" aria-hidden="true"></span>
    <span class="ch-calendar__empty" aria-hidden="true"></span>
    <span class="ch-calendar__empty" aria-hidden="true"></span>
    <button class="ch-calendar__day" type="button" aria-label="1 January 2026">1</button>
    <button class="ch-calendar__day" type="button" aria-label="2 January 2026">2</button>
    <button class="ch-calendar__day" type="button" aria-label="3 January 2026">3</button>
    <button class="ch-calendar__day" type="button" aria-label="4 January 2026">4</button>
    <button class="ch-calendar__day" type="button" aria-label="5 January 2026">5</button>
    <button class="ch-calendar__day" type="button" aria-label="6 January 2026">6</button>
    <button class="ch-calendar__day" type="button" aria-label="7 January 2026">7</button>
    <button class="ch-calendar__day" type="button" aria-label="8 January 2026">8</button>
    <button class="ch-calendar__day" type="button" aria-label="9 January 2026">9</button>
    <button class="ch-calendar__day" type="button" aria-label="10 January 2026">10</button>
    <button class="ch-calendar__day" type="button" aria-label="11 January 2026">11</button>
    <button class="ch-calendar__day" type="button" aria-label="12 January 2026">12</button>
    <button class="ch-calendar__day" type="button" aria-label="13 January 2026">13</button>
    <button class="ch-calendar__day" type="button" aria-label="14 January 2026">14</button>
    <button class="ch-calendar__day" type="button" aria-label="15 January 2026" aria-selected="true">15</button>
    <button class="ch-calendar__day" type="button" aria-label="16 January 2026" aria-current="date">16</button>
    <button class="ch-calendar__day" type="button" aria-label="17 January 2026">17</button>
    <button class="ch-calendar__day" type="button" aria-label="18 January 2026">18</button>
    <button class="ch-calendar__day" type="button" aria-label="19 January 2026">19</button>
    <button class="ch-calendar__day" type="button" aria-label="20 January 2026">20</button>
    <button class="ch-calendar__day" type="button" aria-label="21 January 2026">21</button>
    <button class="ch-calendar__day" type="button" aria-label="22 January 2026">22</button>
    <button class="ch-calendar__day" type="button" aria-label="23 January 2026">23</button>
    <button class="ch-calendar__day" type="button" aria-label="24 January 2026">24</button>
    <button class="ch-calendar__day" type="button" aria-label="25 January 2026">25</button>
    <button class="ch-calendar__day" type="button" aria-label="26 January 2026">26</button>
    <button class="ch-calendar__day" type="button" aria-label="27 January 2026">27</button>
    <button class="ch-calendar__day" type="button" aria-label="28 January 2026">28</button>
    <button class="ch-calendar__day" type="button" aria-label="29 January 2026">29</button>
    <button class="ch-calendar__day" type="button" aria-label="30 January 2026">30</button>
    <button class="ch-calendar__day" type="button" aria-label="31 January 2026">31</button>
  </div>
</div>
""",
})

# ------------------------------------------------------------------ date-picker
write_component({
    "name": "date-picker",
    "title": "Date picker",
    "desc": "Text input paired with a calendar panel. The panel opens on focus-within or when `.is-open` is added.",
    "requires": ["calendar"],
    "requires_note": "Load `components/calendar/calendar.css` (plus its variants) before `date-picker.css`. The merged `dist/components/date-picker.css` already includes the calendar styles.",
    "css": """
/* Choryak Design System — Date picker
   Requires calendar component styles. */

.ch-date-picker {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: var(--ch-space-1-5);
  min-width: 0;
}

.ch-date-picker__control {
  position: relative;
  display: flex;
  align-items: center;
  min-width: 0;
}

.ch-date-picker__control .ch-input {
  padding-right: 2.875rem;
}

.ch-date-picker__toggle {
  position: absolute;
  top: 50%;
  right: 0.375rem;
  display: inline-grid;
  place-items: center;
  width: 2rem;
  height: 2rem;
  padding: 0;
  border: 0;
  border-radius: 50%;
  background: transparent;
  color: var(--ch-color-text-muted);
  cursor: pointer;
  transform: translateY(-50%);
  transition:
    background-color var(--ch-transition-fast),
    color var(--ch-transition-fast);
}

.ch-date-picker__toggle:hover {
  background: var(--ch-color-soft);
  color: var(--ch-color-text);
}

.ch-date-picker__toggle:focus-visible {
  outline: 2px solid var(--ch-color-focus-ring);
  outline-offset: 2px;
}

.ch-date-picker__toggle svg {
  width: 1.15rem;
  height: 1.15rem;
}

.ch-date-picker__panel {
  position: absolute;
  top: calc(100% + var(--ch-space-2));
  left: 0;
  z-index: 300;
  display: none;
  width: min(22rem, calc(100vw - 2rem));
  max-width: 100%;
  padding: var(--ch-space-2);
  border: 1px solid var(--ch-color-border);
  border-radius: var(--ch-radius-card);
  background: var(--ch-color-surface-elevated);
  box-shadow: var(--ch-shadow-lg);
}

.ch-date-picker:focus-within .ch-date-picker__panel,
.ch-date-picker.is-open .ch-date-picker__panel,
.ch-date-picker__panel.is-open {
  display: block;
}

.ch-date-picker__panel .ch-calendar {
  max-width: none;
  border: 0;
  background: transparent;
  box-shadow: none;
}

.ch-date-picker__actions {
  display: flex;
  justify-content: flex-end;
  gap: var(--ch-space-2);
  padding: var(--ch-space-2) var(--ch-space-1) var(--ch-space-1);
}
""",
    "classes": [
        (".ch-date-picker", "Root wrapper. Add `.is-open` to pin the panel open."),
        (".ch-date-picker__control", "Positions the toggle button over the input."),
        (".ch-date-picker__toggle", "Calendar icon button next to the input. Add `aria-label`."),
        (".ch-date-picker__panel", "Floating panel that holds a `.ch-calendar`."),
        (".ch-date-picker__actions", "Optional row for Clear and Apply buttons."),
    ],
    "states": [
        "Closed: panel is hidden.",
        "Open: focus within the wrapper (keyboard or mouse) or `.is-open`.",
        "Selected day: comes from `.ch-calendar` states.",
        "Disabled: use the `disabled` attribute on the input and toggle.",
    ],
    "responsive": "The panel is capped to the viewport width minus 2rem and stays inside the wrapper. Use it inside forms with enough surrounding space.",
    "a11y": [
        "Connect the label to the input; the toggle button needs `aria-label=\"Open calendar\"` and `aria-expanded`.",
        "Use the calendar component's ARIA guidance for the day grid.",
        "Keep a plain date format hint such as `YYYY-MM-DD` in the label or placeholder.",
        "Close the panel on Escape and after a date is chosen when you add JavaScript.",
    ],
    "tokens": [
        ("--ch-radius-card", "1.625rem", "Panel corner radius."),
        ("--ch-shadow-lg", "0 24px 60px rgba(15, 23, 42, 0.08)", "Panel shadow."),
    ],
    "notes": "This example uses the `:focus-within` rule plus `.is-open` so the calendar is visible right away. In production, toggle `.is-open` and `aria-expanded` from a script and close the panel after selection.",
    "example": """
<div class="ch-date-picker is-open">
  <label class="ch-field__label" for="ch-date-picker-demo">Exam date</label>
  <div class="ch-date-picker__control">
    <input class="ch-input" id="ch-date-picker-demo" type="text" value="2026-01-15" placeholder="YYYY-MM-DD" aria-haspopup="dialog" aria-expanded="true" />
    <button class="ch-date-picker__toggle" type="button" aria-label="Open calendar">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M8 3v4M16 3v4M3 10h18"/></svg>
    </button>
  </div>
  <div class="ch-date-picker__panel">
    <div class="ch-calendar ch-calendar--compact">
      <div class="ch-calendar__header">
        <h2 class="ch-calendar__title">January 2026</h2>
        <div class="ch-calendar__nav">
          <button class="ch-calendar__nav-button" type="button" aria-label="Previous month">‹</button>
          <button class="ch-calendar__nav-button" type="button" aria-label="Next month">›</button>
        </div>
      </div>
      <div class="ch-calendar__weekdays" aria-hidden="true">
        <span class="ch-calendar__weekday">Mo</span><span class="ch-calendar__weekday">Tu</span><span class="ch-calendar__weekday">We</span><span class="ch-calendar__weekday">Th</span><span class="ch-calendar__weekday">Fr</span><span class="ch-calendar__weekday">Sa</span><span class="ch-calendar__weekday">Su</span>
      </div>
      <div class="ch-calendar__grid" role="grid" aria-label="January 2026">
        <span class="ch-calendar__empty" aria-hidden="true"></span>
        <span class="ch-calendar__empty" aria-hidden="true"></span>
        <span class="ch-calendar__empty" aria-hidden="true"></span>
        <button class="ch-calendar__day" type="button" aria-label="1 January 2026">1</button>
        <button class="ch-calendar__day" type="button" aria-label="2 January 2026">2</button>
        <button class="ch-calendar__day" type="button" aria-label="3 January 2026">3</button>
        <button class="ch-calendar__day" type="button" aria-label="4 January 2026">4</button>
        <button class="ch-calendar__day" type="button" aria-label="5 January 2026">5</button>
        <button class="ch-calendar__day" type="button" aria-label="6 January 2026">6</button>
        <button class="ch-calendar__day" type="button" aria-label="7 January 2026">7</button>
        <button class="ch-calendar__day" type="button" aria-label="8 January 2026">8</button>
        <button class="ch-calendar__day" type="button" aria-label="9 January 2026">9</button>
        <button class="ch-calendar__day" type="button" aria-label="10 January 2026">10</button>
        <button class="ch-calendar__day" type="button" aria-label="11 January 2026">11</button>
        <button class="ch-calendar__day" type="button" aria-label="12 January 2026">12</button>
        <button class="ch-calendar__day" type="button" aria-label="13 January 2026">13</button>
        <button class="ch-calendar__day" type="button" aria-label="14 January 2026">14</button>
        <button class="ch-calendar__day" type="button" aria-label="15 January 2026" aria-selected="true">15</button>
        <button class="ch-calendar__day" type="button" aria-label="16 January 2026" aria-current="date">16</button>
        <button class="ch-calendar__day" type="button" aria-label="17 January 2026">17</button>
        <button class="ch-calendar__day" type="button" aria-label="18 January 2026">18</button>
        <button class="ch-calendar__day" type="button" aria-label="19 January 2026">19</button>
        <button class="ch-calendar__day" type="button" aria-label="20 January 2026">20</button>
      </div>
      <div class="ch-calendar__footer">Selected: 15 January 2026</div>
    </div>
  </div>
</div>
""",
})

# ------------------------------------------------------------------ empty-state
write_component({
    "name": "empty-state",
    "title": "Empty state",
    "desc": "Friendly placeholder for empty lists, search results and first-run screens, with optional icon, title, text and actions.",
    "css": """
/* Choryak Design System — Empty state */

.ch-empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: var(--ch-space-3);
  width: 100%;
  padding: var(--ch-space-8) var(--ch-space-4);
  color: var(--ch-color-text-muted);
  text-align: center;
}

.ch-empty-state__icon {
  display: grid;
  place-items: center;
  flex: none;
  width: 5rem;
  height: 5rem;
  overflow: hidden;
  border-radius: var(--ch-radius-lg);
  background: var(--ch-color-primary-soft);
  color: var(--ch-color-primary);
  font-size: 1.75rem;
  line-height: 1;
}

.ch-empty-state__icon img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.ch-empty-state__title {
  margin: 0;
  color: var(--ch-color-text);
  font-size: var(--ch-text-lg);
  font-weight: var(--ch-weight-black);
  line-height: var(--ch-leading-snug);
  letter-spacing: var(--ch-tracking-tight);
}

.ch-empty-state__description {
  max-width: 32rem;
  margin: 0;
  color: var(--ch-color-text-muted);
  font-size: var(--ch-text-sm);
  line-height: var(--ch-leading-normal);
}

.ch-empty-state__actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: var(--ch-space-2);
  margin-top: var(--ch-space-1);
}
""",
    "variants": """
/* Choryak Design System — Empty state variants */

.ch-empty-state--compact {
  gap: var(--ch-space-2);
  padding: var(--ch-space-5) var(--ch-space-3);
}

.ch-empty-state--compact .ch-empty-state__icon {
  width: 3.5rem;
  height: 3.5rem;
  font-size: 1.25rem;
}

.ch-empty-state--compact .ch-empty-state__title {
  font-size: var(--ch-text-md);
}

.ch-empty-state--card {
  border: 1px dashed var(--ch-color-border-strong);
  border-radius: var(--ch-radius-card);
  background: linear-gradient(
    180deg,
    var(--ch-color-surface),
    var(--ch-color-surface-2)
  );
}

.ch-empty-state--inline {
  flex-direction: row;
  align-items: center;
  justify-content: flex-start;
  gap: var(--ch-space-4);
  text-align: left;
}

.ch-empty-state--inline .ch-empty-state__actions {
  margin-top: 0;
  margin-left: auto;
  justify-content: flex-end;
}

.ch-empty-state--brand .ch-empty-state__icon {
  background: linear-gradient(
    135deg,
    var(--ch-color-primary),
    var(--ch-color-accent)
  );
  color: #ffffff;
}

@media (max-width: 640px) {
  .ch-empty-state--inline {
    flex-direction: column;
    text-align: center;
  }

  .ch-empty-state--inline .ch-empty-state__actions {
    margin-left: 0;
    justify-content: center;
  }
}
""",
    "classes": [
        (".ch-empty-state", "Centered empty state block."),
        (".ch-empty-state__icon", "Illustration or icon box. Can contain an `<img>` or inline SVG."),
        (".ch-empty-state__title", "Short heading, usually an `<h3>`."),
        (".ch-empty-state__description", "One or two lines that explain what to do next."),
        (".ch-empty-state__actions", "Row of buttons or links."),
    ],
    "variant_docs": [
        (".ch-empty-state--compact", "Smaller icon and padding for dense panels."),
        (".ch-empty-state--card", "Dashed border and surface background."),
        (".ch-empty-state--inline", "Horizontal layout on desktop, centered on mobile."),
        (".ch-empty-state--brand", "Brand gradient icon background."),
    ],
    "states": [
        "Static element. Hide it when content arrives and show the list instead.",
        "Actions wrap on narrow screens.",
    ],
    "responsive": "The inline variant becomes vertical at 640px and below.",
    "a11y": [
        "Use a heading for `.ch-empty-state__title` that fits the page outline.",
        "Mark decorative illustrations with `alt=\"\"` and `aria-hidden=\"true\"`.",
        "Give the user a clear next step with one primary action.",
        "If the empty state appears after a search or filter, announce the result count in a polite live region.",
    ],
    "tokens": [
        ("--ch-radius-card", "1.625rem", "Card variant radius."),
        ("--ch-color-primary-soft", "theme value", "Icon background."),
    ],
    "notes": "Quarter27 adds `.ch-empty-state` to its existing `.empty` containers. The legacy page rules set the final row layout, border and spacing.",
    "example": """
<div class="ch-empty-state ch-empty-state--card">
  <span class="ch-empty-state__icon" aria-hidden="true">✎</span>
  <h2 class="ch-empty-state__title">No grades yet</h2>
  <p class="ch-empty-state__description">Enter the first grade with the keypad. The quarter result will appear here.</p>
  <div class="ch-empty-state__actions">
    <button class="ch-button" type="button">Add grade</button>
    <button class="ch-button ch-button--ghost" type="button">How it works</button>
  </div>
</div>
<div class="ch-empty-state ch-empty-state--compact ch-empty-state--inline">
  <span class="ch-empty-state__icon ch-empty-state--brand" aria-hidden="true">✓</span>
  <div>
    <h3 class="ch-empty-state__title">All tasks done</h3>
    <p class="ch-empty-state__description">Nothing needs your attention today.</p>
  </div>
  <div class="ch-empty-state__actions">
    <button class="ch-button ch-button--sm ch-button--secondary" type="button">View archive</button>
  </div>
</div>
""",
})

print("batch 4 done")
