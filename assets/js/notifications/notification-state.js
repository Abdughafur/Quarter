/* notification-state.js
   Pure notification state helpers.

   Saved state shape:
   {
     version: 1,
     items: {
       [notificationId]: { read: boolean, readAt: number, cleared: boolean, clearedAt: number }
     }
   }

   State is keyed by notification id, so new developer messages added in later
   app versions start as unread and do not duplicate existing entries. */

export const NOTIFICATION_STATE_VERSION = 1;
export const NOTIFICATION_FILTERS = Object.freeze(["unread", "read", "cleared"]);

const MAX_ITEMS = 200;
const MAX_ID_LENGTH = 128;

function isValidId(value) {
  return typeof value === "string" && value.length > 0 && value.length <= MAX_ID_LENGTH;
}

function safeTimestamp(value) {
  const numeric = Number(value);
  return Number.isFinite(numeric) && numeric > 0 ? numeric : 0;
}

function isRecord(value) {
  return Boolean(value && typeof value === "object" && !Array.isArray(value));
}

export function normalizeNotificationState(value) {
  const source = isRecord(value) ? value : {};
  const rawItems = isRecord(source.items) ? source.items : {};
  const items = {};
  let count = 0;

  for (const [id, raw] of Object.entries(rawItems)) {
    if (count >= MAX_ITEMS) break;
    if (!isValidId(id) || !isRecord(raw)) continue;
    const read = raw.read === true;
    const cleared = raw.cleared === true;
    items[id] = {
      read,
      readAt: read ? safeTimestamp(raw.readAt) : 0,
      cleared,
      clearedAt: cleared ? safeTimestamp(raw.clearedAt) : 0,
    };
    count += 1;
  }

  return { version: NOTIFICATION_STATE_VERSION, items };
}

export function getNotificationEntry(state, id) {
  const source = normalizeNotificationState(state);
  if (!isValidId(id) || !Object.prototype.hasOwnProperty.call(source.items, id)) {
    return { read: false, readAt: 0, cleared: false, clearedAt: 0 };
  }
  return { ...source.items[id] };
}

export function getNotificationStatus(state, id) {
  const entry = getNotificationEntry(state, id);
  if (entry.cleared) return "cleared";
  return entry.read ? "read" : "unread";
}

function updateNotificationEntry(state, id, updater) {
  const normalized = normalizeNotificationState(state);
  if (!isValidId(id)) return normalized;
  const current =
    normalized.items[id] || { read: false, readAt: 0, cleared: false, clearedAt: 0 };
  normalized.items[id] = updater({ ...current });
  return normalizeNotificationState(normalized);
}

export function markNotificationRead(state, id, now = Date.now()) {
  return updateNotificationEntry(state, id, (entry) => {
    if (entry.read) return entry;
    return { ...entry, read: true, readAt: safeTimestamp(now) };
  });
}

export function clearNotificationState(state, id, now = Date.now()) {
  return updateNotificationEntry(state, id, (entry) => {
    if (entry.cleared) return entry;
    // Clearing never changes the read status.
    return { ...entry, cleared: true, clearedAt: safeTimestamp(now) };
  });
}

export function restoreNotificationState(state, id) {
  return updateNotificationEntry(state, id, (entry) => {
    if (!entry.cleared) return entry;
    return { ...entry, cleared: false, clearedAt: 0 };
  });
}

export function countNotifications(state, ids = []) {
  const normalized = normalizeNotificationState(state);
  const counts = { unread: 0, read: 0, cleared: 0, total: 0 };
  const uniqueIds = new Set();

  for (const id of ids) {
    if (!isValidId(id) || uniqueIds.has(id)) continue;
    uniqueIds.add(id);
    counts[getNotificationStatus(normalized, id)] += 1;
    counts.total += 1;
  }

  return counts;
}

export function mergeNotificationStates(current, incoming) {
  const base = normalizeNotificationState(current);
  const extra = normalizeNotificationState(incoming);
  return normalizeNotificationState({
    version: NOTIFICATION_STATE_VERSION,
    items: { ...base.items, ...extra.items },
  });
}
