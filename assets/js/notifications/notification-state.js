/* notification-state.js
   Pure notification state helpers.

   Saved state shape:
   {
     version: 2,
     items: {
       [notificationId]: { read: boolean, readAt: number }
     },
     deleted: [notificationId]
   }

   `items` holds only the read status of messages that still exist.
   `deleted` holds the id of a message the user deleted. Deleted messages keep
   no content and cannot be restored: the id only stops the message from coming
   back after a reload.

   State is keyed by notification id, so new developer messages added in later
   app versions start as unread and do not duplicate existing entries. */

export const NOTIFICATION_STATE_VERSION = 2;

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
  const rawDeleted = Array.isArray(source.deleted)
    ? source.deleted
    : isRecord(source.deleted)
      ? Object.keys(source.deleted)
      : [];
  const deleted = [];
  const deletedIds = new Set();

  const addDeleted = (id) => {
    if (!isValidId(id) || deletedIds.has(id) || deleted.length >= MAX_ITEMS) {
      return false;
    }
    deletedIds.add(id);
    deleted.push(id);
    return true;
  };

  for (const rawId of rawDeleted) addDeleted(rawId);

  const items = {};
  let count = 0;

  for (const [id, raw] of Object.entries(rawItems)) {
    if (count >= MAX_ITEMS) break;
    if (!isValidId(id) || !isRecord(raw) || deletedIds.has(id)) continue;
    // Old saved data used `cleared` for deleted messages. Migrate it to a
    // permanent deletion instead of keeping the message around.
    if (raw.cleared === true) {
      addDeleted(id);
      continue;
    }
    const read = raw.read === true;
    items[id] = {
      read,
      readAt: read ? safeTimestamp(raw.readAt) : 0,
    };
    count += 1;
  }

  return { version: NOTIFICATION_STATE_VERSION, items, deleted };
}

export function isNotificationDeleted(state, id) {
  if (!isValidId(id)) return false;
  return normalizeNotificationState(state).deleted.includes(id);
}

export function getNotificationEntry(state, id) {
  const source = normalizeNotificationState(state);
  if (!isValidId(id) || !Object.prototype.hasOwnProperty.call(source.items, id)) {
    return { read: false, readAt: 0 };
  }
  return { ...source.items[id] };
}

export function getNotificationStatus(state, id) {
  return getNotificationEntry(state, id).read ? "read" : "unread";
}

export function markNotificationRead(state, id, now = Date.now()) {
  const normalized = normalizeNotificationState(state);
  if (!isValidId(id) || normalized.deleted.includes(id)) return normalized;
  const current = normalized.items[id] || { read: false, readAt: 0 };
  if (current.read) return normalized;
  normalized.items[id] = { read: true, readAt: safeTimestamp(now) };
  return normalizeNotificationState(normalized);
}

export function deleteNotification(state, id) {
  const normalized = normalizeNotificationState(state);
  if (!isValidId(id)) return normalized;
  delete normalized.items[id];
  if (!normalized.deleted.includes(id) && normalized.deleted.length < MAX_ITEMS) {
    normalized.deleted.push(id);
  }
  return normalizeNotificationState(normalized);
}

export function mergeNotificationStates(current, incoming) {
  const base = normalizeNotificationState(current);
  const extra = normalizeNotificationState(incoming);
  return normalizeNotificationState({
    version: NOTIFICATION_STATE_VERSION,
    items: { ...base.items, ...extra.items },
    deleted: [...base.deleted, ...extra.deleted],
  });
}
