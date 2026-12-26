# Quarter27 (Чоряк)

<p align="center">
  <img src="assets/images/pics/logo.png" alt="Quarter Logo" width="100" />
</p>

<h3 align="center">A smarter way to manage quarterly results.</h3>

<p align="center">
  An open-source, offline-first companion app for teachers: quarterly grade calculation, class percentages, notes, weekly lessons, calendar and backup.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Branch-Quarter27-0284c7?style=flat-square" />
  <img src="https://img.shields.io/badge/Offline-PWA-10b981?style=flat-square" />
  <img src="https://img.shields.io/badge/License-MIT-green?style=flat-square" />
</p>

---

## Pages

| File | Purpose |
|---|---|
| `landing.html` | Public landing page. Redirects to `index.html` when a profile exists. |
| `login.html` | Onboarding: theme choice, backup restore, name, avatar, up to 5 schools. |
| `index.html` | Main app with 8 tabs: calculator, percent, tasks, notifications, notes, calendar, lessons, more. |
| `privacy.html` | Privacy and terms page (self-contained styles). |

Routing is handled by `assets/js/core/entry.js`: no profile goes to `landing.html`; an existing profile goes to `index.html`.

## Architecture

Quarter27 is a static PWA. It has no build step, no framework and no runtime dependencies.

### Styles

| File | Used by | Contents |
|---|---|---|
| `assets/css/app.css` | `index.html` | Single consolidated stylesheet: tokens, light/dark themes, base, layout, components, page styles, utilities, the fixed Олӣ (perfect) interface rules, responsive nav panel, reduced-motion rules. |
| `assets/css/landing.css` | `landing.html` | Self-contained landing page styles (reset + page styles). |
| `assets/css/login.css` | `login.html` | Self-contained login and avatar-picker styles. |

Each app stylesheet is loaded with one `<link>` request. No CSS `@import` chains are used.

Design tokens live at the top of `app.css` (`:root`, `[data-theme="light"]`, `[data-theme="dark"]`). Keep new colors, radii and spacing as variables so both themes stay consistent.

### JavaScript

ES modules with explicit imports. There is one module instance per file.

| Module | Role |
|---|---|
| `assets/js/core/entry.js` | Route guard (landing/login/app) and storage warning banner. |
| `assets/js/core/app.js` | App shell: init, event delegation, actions, settings, theme, save. |
| `assets/js/core/storage.js` | IndexedDB with localStorage fallback, backup validation, restore, migration. |
| `assets/js/core/backup.js` | Backup file download and read. |
| `assets/js/core/stats.js` | Grade statistics and MinAI progress insights. |
| `assets/js/core/pwa.js` | Service worker registration, install prompt, online/offline state. |
| `assets/js/core/login.js` | Onboarding flow, avatar, multi-school (max 5) and restore. |
| `assets/js/core/app/features/*` | Feature modules: `calculator`, `tasks`, `notifications`, `notes`, `lessons`, `navigation`, `profile`, `recovery`, `settings`.
| `assets/js/tasks/*` | Task data helpers (`task-state.js`): normalization, legacy migration, status changes, and auto-delete retention rules. |
| `assets/js/notifications/*` | Developer-defined notification content (`notification-data.js`) and pure state helpers (`notification-state.js`). |
| `assets/js/ui/*` | Shared UI helpers: `chart`, `modal`, `toast`, `avatar-picker`. |
| `assets/js/utils/helpers.js` | Small DOM and value helpers (`qs`, `clean`, `clamp`, `escapeHtml`, ...). |

### Notifications

- Notifications are messages written by developers in `assets/js/notifications/notification-data.js`. Users cannot create messages.
- Each message has a stable `id`, `title`, `message`, `createdAt`, and optional `icon` and `action`.
- Read state and deleted message ids are saved by message `id` in the app state (`notifications`). New messages start as unread and do not duplicate saved entries.
- Tasks are stored in the app state (`tasks`) and are the single source of truth for calendar task events. Each task uses its `id` as `calendarEventId`; deleted tasks are hidden from the calendar.
- Task sections are Active (`active`), Finished (`finished`), and Deleted (`deleted`). Deleting moves a task to Deleted with a confirmation; permanent deletion needs a second confirmation. Automatic deletion of finished tasks is off by default and uses a configurable retention period (7, 14, 30, 60, or 90 days) in Settings.
- The Notifications tab shows one list of all messages, read and unread. Opening a message marks it read and keeps it in the list. Deleting a message removes it for good: it does not come back and it cannot be restored.
- There are no unread count badges and no read/unread/deleted filters.
- Entering the Notifications tab does not mark messages as read.

### Data safety

- Data stays on the device. No server calls, no accounts, no analytics.
- Storage uses IndexedDB (`assets/js/core/storage.js`) and falls back to `localStorage`.
- Backup files are JSON with an integrity check. Restore merges or replaces data without touching the schema.
- The existing data schema and old backups remain compatible. Notification state is optional in backups, so older backup files still restore.

### Offline and PWA

- `manifest.json` defines the installable app (name, icons, colors, standalone display).
- `sw.js` precaches every page, stylesheet, script and image on install.
- Navigation requests use network-first with cached `index.html` fallback.
- Versioned assets (`?v=...`) use network-first with an unversioned cache fallback.
- Other same-origin assets use stale-while-revalidate.
- Old `choryak-cache-v*` caches are deleted on activate.

When you change CSS or JS, bump the version query in the HTML files and `APP_VERSION` in `sw.js`.

### Images and fonts

- Images live in `assets/images/`: `pics` (icons, developer photo, landing background, QR), `avatars` (10 picker avatars), `minai` (MinAI illustrations).
- Icons are 512px (`logo.png`) and 192px (`logo-192.png`).
- No web fonts are downloaded. The app uses the system font stack.
- Non-critical images use `loading="lazy" decoding="async"`.

## Local development

```bash
python3 -m http.server 4173
# or: npm start
```

Open `http://localhost:4173/`. Service workers require `localhost` or HTTPS. Use a fresh browser profile to see the landing and login pages.

## Branches

| Branch | Purpose |
|---|---|
| `main` | Stable version of Quarter |
| `Quarter27` | Lightweight premium refactor (this branch) |

## Built by

<p align="center">
  <img src="assets/images/pics/abdughafur.webp" alt="Abdughafur Khujzoda" width="130" />
  <br />
  <strong>Abdughafur Khujzoda</strong>
  <br />
  Founder & Developer
</p>

## License

Quarter is licensed under the **MIT License**. See the [LICENSE](LICENSE.md) file for details.
