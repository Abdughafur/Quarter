# Quarter (Чоряк)

<p align="center">
  <img src="assets/images/pics/logo.png" alt="Quarter logo" width="100" />
</p>

<p align="center"><strong>v4.6D</strong></p>

<p align="center">
  <img src="https://img.shields.io/badge/version-v4.6D-0284c7?style=flat-square" alt="Version v4.6D" />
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

### Landing page

The public landing page and its unused assets have been removed. On GitHub Pages,
direct requests to the old `landing.html` URL receive the platform's normal 404;
GitHub Pages does not support per-path rewrite rules for a custom redirect or
410. The service worker also returns 404 for retired landing paths and removes
old cached copies when its update installs. Offline clients cannot receive that
worker until they reconnect and download the update.

## Routing

`assets/js/core/entry.js` makes the profile-based route decision before either
page initializes its UI. It loads and normalizes saved state once, then passes
that state to the selected page:

- No valid profile (name, surname and school are all set): redirect to `login.html`.
- Valid profile exists: redirect to `index.html`.
- Both pages stay hidden until the route decision completes, so the wrong page
  does not flash during a redirect.
- If saved state cannot be read, the page displays an explicit storage warning;
  it does not initialize with empty/default user data.
- Login and onboarding keep the same flow: after the profile is saved, the app
  opens `index.html`.

## Architecture

Quarter is a static PWA. It has no build step, no framework and no runtime
dependencies. It uses plain HTML, modular CSS and ES modules.

### Stylesheets

| File | Used by | Contents |
|---|---|---|
| `assets/css/app.css` | `index.html` | CSS entry point that imports foundations, layout, components, pages and utilities in cascade order. |
| `assets/css/login.css` | `login.html` | Self-contained onboarding styles. |

The import order is intentional and preserves the cascade. `app.css` is a small
entry point; individual imported CSS modules contain the application rules. The
Choryak Design System is a separate project (see below).

### JavaScript modules

| Module | Role |
|---|---|
| `assets/js/core/entry.js` | Single route decision, saved-state handoff and storage warning banner. |
| `assets/js/core/route-policy.js` | Pure profile-to-page routing rule. |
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
- Logout writes a recovery marker before deleting either store. If cleanup is
  interrupted, the next load completes it before reading fallback data, avoiding
  accidental restoration of a logged-out profile.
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

`sw.js` uses `APP_VERSION = "4.6D"` and the cache name is built from it
(`choryak-cache-v4-6d`). A new version gets a new cache.

Strategies:

| Request | Strategy |
|---|---|
| Navigation (documents) | Network first, then a cached document, then `index.html`, then `./`; query variants share one cache entry. |
| CSS/JS with a single `?v=` query | Network first into the unversioned cache key, then the cached asset or `Response.error()`. |
| Pre-cached app assets | Cache first; a new service-worker version refreshes them as one update. |
| Other images and fonts | Stale-while-revalidate, up to 40 runtime entries, 2 MiB per response, and 30 days per cached entry. Responses without a known bounded size are not cached. |
| Other same-origin requests | Network only; they are not added to the runtime cache. |

Precache:

- The list holds the active app only: `./`, `index.html`, `login.html`, `privacy.html`, `manifest.json`, the app and login stylesheets, runtime modules and app icons.
- Avatars, MinAI illustrations and share images are loaded on demand and enter the bounded runtime cache when eligible.
- Retired landing URLs return 404 from an updated worker. During installation, the worker purges only retired landing-page entries from prior Quarter caches; other old cache contents remain available until the user accepts the update.
- No duplicate entries are in the list.
- If any precache entry fails, the install step logs each failed path and rejects, so the browser does not activate a cache that is incomplete.
- On activate, old `choryak-cache-*` caches are deleted except the current one. Since updates wait for approval, this happens only after the user accepts.

When changing app CSS or JS, update the `?v=` references, `APP_VERSION` in
`sw.js`, and `package.json` together.

## Checks

Run the dependency-free Node test suite and source syntax checks with:

```bash
npm test
npm run check
```

GitHub Actions runs both checks on Node 18, 20 and 22 for pushes and pull
requests. The automated suite covers routing, grade/percentage calculations,
storage migration and logout recovery, backup merge/replace, notification state,
task lifecycle, PWA cache policies, manifest assets and local resource paths.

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
├── manifest.json         # PWA manifest
├── sw.js                 # service worker
├── package.json          # name, version, start scripts
├── assets/
│   ├── css/              # app.css entry point, modular app styles, login.css
│   ├── js/               # core, app features, ui, notifications, tasks, utils
│   └── images/           # pics, avatars, minai
├── choryak-design-system/ # separate Design System (in development)
├── LICENSE.md            # MIT license
└── README.md
```

## Branches

| Branch | Purpose |
|---|---|
| `main` | Stable release. |
| `Quarter27` | Current development branch for v4.6D. |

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
