# Quarter (Чоряк)

<p align="center">
  <img src="assets/images/pics/logo.png" alt="Quarter logo" width="100" />
</p>

<p align="center"><strong>v4.6C</strong></p>

<p align="center">
  <img src="https://img.shields.io/badge/version-v4.6C-0284c7?style=flat-square" alt="Version v4.6C" />
  <img src="https://img.shields.io/badge/License-MIT-green?style=flat-square" alt="MIT License" />
  <img src="https://img.shields.io/badge/Offline-PWA-10b981?style=flat-square" alt="Offline PWA" />
</p>

Quarter (Чоряк) is a free, offline-first web app for school teachers. It calculates
quarter grades, shows class percentages, and keeps notes, tasks, a calendar and a
weekly lesson schedule in one place. All data stays on the device.

## Who it is for

Teachers in secondary schools who need a fast, simple and reliable tool for
quarter grade results. The interface is in Tajik.

## Features

- Quarter grade calculator: regular grades and exam grades, average, exact result, keypad input, optional chart view.
- Class percentage board: total pupils and grade counts, 7–10 and 4–10 ranges, export.
- MinAI analysis: short progress summary for the calculator and the percentage page.
- Tasks: title, class, date, description, details; Active, Finished and Deleted sections; calendar integration; optional automatic deletion of finished tasks.
- Notifications: a single list of developer-written messages.
- Notes: list, search, detail panel and editor.
- Calendar: month view, day tasks and the lessons of the selected day.
- Lessons: weekly schedule per school, up to 5 schools.
- Profile: name, surname, schools, avatar, theme.
- Backup: download and restore a JSON file with an integrity check.
- PWA: installation, offline start and offline navigation.

## Pages

| File | Purpose |
|---|---|
| `index.html` | Main application with the calculator, percentages, tasks, notes, notifications, calendar, lessons and settings. |
| `login.html` | Onboarding: theme, optional backup restore, name, avatar and school numbers. |
| `privacy.html` | Privacy and terms page. Self-contained styles, no scripts. |
| `landing.html` | Public landing page. **Temporarily unavailable** (see below). |

### Landing page status

The public landing page is **temporarily unavailable**. It is not part of the
active user journey. `assets/js/core/entry.js` sends users directly to
`login.html` when no valid profile exists, and directly to `index.html` when a
valid profile exists. No route, link, manifest entry or precache entry points to
`landing.html`.

The files `landing.html`, `assets/css/landing.css`, `assets/js/landing.js` and
`assets/images/landing/*` stay in the repository for future work. They are not
precached, so they are not available offline and are not advertised anywhere in
the app.

## Routing

Routing is handled by `assets/js/core/entry.js`, loaded by `index.html` and
`login.html`:

- No valid profile (name, surname and school are all set): redirect to `login.html`.
- Valid profile exists: redirect to `index.html`.
- `landing.html` is never a redirect target, so no redirect loop can occur.
- Login and onboarding keep the same flow: after the profile is saved, the app
  opens `index.html`.

## Architecture

Quarter is a static PWA. It has no build step, no framework and no runtime
dependencies. It uses plain HTML, one stylesheet per page and ES modules.

### Stylesheets

| File | Used by | Contents |
|---|---|---|
| `assets/css/app.css` | `index.html` | One consolidated stylesheet: design tokens, light and dark themes, base styles, layout, components, page styles, responsive rules and motion rules. |
| `assets/css/login.css` | `login.html` | Self-contained onboarding styles. |
| `assets/css/landing.css` | `landing.html` | Self-contained landing styles. Temporarily inactive. |

### CSS architecture status

`assets/css/app.css` is very large: about 17,000 lines in one file. Most of the
application styling is consolidated there. The CSS architecture is still large
and needs future architectural improvement (splitting, clearer layering and dead
rule removal). This release does not change it. Treat this as known technical
debt of the main application stylesheet.

This point is about `assets/css/app.css` only. It is not a statement about the
Choryak Design System (see below).

### JavaScript modules

| Module | Role |
|---|---|
| `assets/js/core/entry.js` | Route guard (login or app) and storage warning banner. |
| `assets/js/core/app.js` | App shell: start-up, event delegation, action map, settings, theme, saving. |
| `assets/js/core/storage.js` | IndexedDB storage with localStorage fallback, normalization, backup validation, restore, migration, logout clearing. |
| `assets/js/core/backup.js` | Backup file download and file reading. |
| `assets/js/core/stats.js` | Grade statistics and MinAI progress text. |
| `assets/js/core/pwa.js` | Service worker registration, install prompt, online and offline state. |
| `assets/js/core/login.js` | Onboarding flow, avatar picker, schools, restore. |
| `assets/js/core/app/shared.js` | Shared constants and small helpers. |
| `assets/js/core/app/features/*.js` | Feature modules: `calculator`, `tasks`, `notes`, `notifications`, `lessons`, `navigation`, `profile`, `recovery`, `settings`. |
| `assets/js/tasks/task-state.js` | Task normalization, legacy migration, status changes, retention rules. |
| `assets/js/notifications/notification-data.js` | Developer-written notification content. |
| `assets/js/notifications/notification-state.js` | Pure notification state helpers (read and deleted ids). |
| `assets/js/ui/*.js` | Shared UI helpers: `chart`, `modal`, `toast`, `avatar-picker`. |
| `assets/js/utils/helpers.js` | Small DOM and value helpers. |

There are no dynamic `import()` calls. Every import is static, so the module list
above is the full runtime set.

## Storage model

- One state object per device: `grades`, `settings`, `pct`, `info`, `profile`, `notes`, `lessons`, `notifications`, `tasks`.
- Primary storage is IndexedDB (`ChoryakDB`, store `state`, record id `state`).
- A copy is also written to `localStorage` (`chorak_state`) as a fallback.
- On load, the newer copy wins. Legacy keys (`chorak_v4.0` to `chorak_v4.2`) are read once and migrated.
- Profile validity needs `name`, `surname` and at least one school number.
- No server calls, no accounts, no analytics.

## Backup and restore

- Download creates a JSON file with `format: "choryak-backup"`, `formatVersion: 2`, `appVersion`, `exportedAt`, `data` and a SHA-256 `integrity` digest.
- Restore checks the format, validates every section, then verifies the digest before any write.
- Restore supports merge and replace. Replace needs a complete backup with a valid profile.
- Merge adds and updates records by id for grades, notes, tasks and lessons, and merges settings, percentages, info and profile.
- Older backup shapes (aliases, legacy keys, version 1 files) still restore. Notification state is optional in a backup.

## Notifications and tasks

Notifications:

- Messages are written by developers in `assets/js/notifications/notification-data.js`. Users cannot create messages.
- State keeps read flags and deleted ids. Opening a message marks it read and keeps it in the list.
- Deleting a message is permanent. It does not return and cannot be restored.
- There are no unread badges and no read, unread or deleted filters. Entering the tab does not mark messages as read.

Tasks:

- Tasks are stored in `tasks` and are the only source of calendar task events. A task id is also its `calendarEventId`.
- Sections are Active, Finished and Deleted. Deleting asks for confirmation; permanent deletion asks again.
- Automatic deletion of finished tasks is off by default. Settings offer 7, 14, 30, 60 or 90 days.

## PWA and offline behaviour

- `manifest.json` defines the installable app: name, icons, colors, `start_url: "./"`, standalone display.
- The app checks `sw.js` on load and announces a waiting update before applying it.
- The new worker waits for the user's choice. Choosing “later” keeps the active worker and cache; accepting activates the new worker, removes older caches and reloads the page.
- An install prompt button is shown when the browser allows it. iOS Safari shows a short guide link instead.

## Service Worker caching

`sw.js` uses `APP_VERSION = "4.6C"` and the cache name is built from it
(`choryak-cache-v4-6c`). A new version gets a new cache.

Strategies:

| Request | Strategy |
|---|---|
| Navigation (documents) | Network first, then the cached request, then `index.html`, then `./`. |
| Asset with a single `?v=` query | Network first into the versioned key, with fallback to the unversioned cached file, then `Response.error()`. |
| Other same-origin GET | Stale-while-revalidate. |

Precache:

- The list holds the active app only: `./`, `index.html`, `login.html`, `privacy.html`, `manifest.json`, the app and login stylesheets, all runtime modules, the app icons, the avatars, the MinAI images and the share QR image.
- `landing.html`, `assets/css/landing.css`, `assets/js/landing.js` and `assets/images/landing/*` are not precached.
- No duplicate entries are in the list.
- If any precache entry fails, the install step logs each failed path and rejects, so the browser does not activate a cache that is incomplete.
- On activate, old `choryak-cache-*` caches are deleted except the current one. Since updates wait for approval, this happens only after the user accepts.

When you change CSS or JS, change the `?v=` value in `index.html` and `login.html`
and `APP_VERSION` in `sw.js` together.

## Design System status

The repository also contains `choryak-design-system/` (its own `package.json`,
version `1.0.0`). It is a separate, still developing project.

**Its components are not ready for production or general use.** The main
application does not load or use them: no file in `index.html`, `login.html`,
`privacy.html` or `assets/` references `choryak-design-system/`. Do not treat the
Design System as integrated or production-ready.

## Local development

```bash
python3 -m http.server 4173
# or: npm start
```

Open `http://localhost:4173/`. A service worker needs `localhost` or HTTPS. Use a
fresh browser profile to see onboarding, because an existing profile skips login.

## Repository structure

```
Quarter/
├── index.html            # main application
├── login.html            # onboarding
├── privacy.html          # privacy and terms
├── landing.html          # landing page (temporarily unavailable)
├── manifest.json         # PWA manifest
├── sw.js                 # service worker
├── package.json          # name, version, start scripts
├── assets/
│   ├── css/              # app.css, login.css, landing.css
│   ├── js/               # core, app features, ui, notifications, tasks, utils
│   └── images/           # pics, avatars, minai, landing
├── choryak-design-system/ # separate Design System (in development)
├── LICENSE.md            # MIT license
└── README.md
```

## Branches

| Branch | Purpose |
|---|---|
| `main` | Stable release. |
| `Quarter27` | Current development branch for v4.6C. |

## Author

<p align="center">
  <img src="assets/images/pics/abdughafur.webp" alt="Abdughafur Khujzoda" width="130" />
  <br />
  <strong>Abdughafur Khujzoda</strong>
  <br />
  Founder and developer
</p>

## License

Quarter is released under the **MIT License**. See [LICENSE.md](LICENSE.md).
