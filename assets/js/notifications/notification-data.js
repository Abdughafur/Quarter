/* notification-data.js
   Developer-defined notifications for Чоряк.

   Add a new notification by adding an object to NOTIFICATION_DATA:
   {
     id: "stable-unique-id",          // Never change this after release. State is saved by id.
     title: "Title",
     message: "Short message",
     createdAt: "2026-12-17T12:00:00.000Z",
     icon: "welcome",                  // Optional: "welcome" | "bell" | "info"
     action: { label: "Open", href: "https://..." } // Optional. Use href or action.
   }

   Users cannot create notifications. They only read and clear these messages. */

export const NOTIFICATION_DATA = Object.freeze([
  Object.freeze({
    id: "welcome-choryak-v1",
    title: "Ба Чоряк хуш омадед",
    message:
      "Хуш омадед! Чоряк барои осон кардани ҳисобу китоби баҳои чоряк, нигоҳ доштани ёддоштҳо ва ҷадвали дарсҳо сохта шудааст. Умедворем, ки ин барнома кори шуморо сабуктар мекунад.",
    createdAt: "2026-12-17T12:00:00.000Z",
    icon: "welcome",
  }),
]);

function cleanText(value, maxLength) {
  return typeof value === "string" ? value.trim().slice(0, maxLength) : "";
}

function normalizeAction(value) {
  if (!value || typeof value !== "object" || Array.isArray(value)) return null;
  const label = cleanText(value.label, 64);
  const href = cleanText(value.href, 1024);
  const action = cleanText(value.action, 64);
  if (!label || (!href && !action)) return null;
  return { label, ...(href ? { href } : { action }) };
}

export function getNotificationDefinitions() {
  const seenIds = new Set();
  const notifications = [];

  for (const raw of NOTIFICATION_DATA) {
    if (!raw || typeof raw !== "object") continue;
    const id = cleanText(raw.id, 128);
    if (!id || seenIds.has(id)) continue;
    const title = cleanText(raw.title, 160);
    const message = cleanText(raw.message, 1200);
    if (!title || !message) continue;

    const createdAt =
      typeof raw.createdAt === "string"
        ? raw.createdAt
        : Number.isFinite(Number(raw.createdAt))
          ? new Date(Number(raw.createdAt)).toISOString()
          : "";
    const createdAtTime = createdAt ? Date.parse(createdAt) : NaN;

    seenIds.add(id);
    notifications.push({
      id,
      title,
      message,
      createdAt,
      createdAtTime: Number.isFinite(createdAtTime) ? createdAtTime : 0,
      icon: cleanText(raw.icon, 32) || "bell",
      action: normalizeAction(raw.action),
    });
  }

  return notifications.sort(
    (first, second) =>
      second.createdAtTime - first.createdAtTime ||
      first.title.localeCompare(second.title),
  );
}
