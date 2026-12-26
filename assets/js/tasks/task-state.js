/* task-state.js
   Pure task data helpers for Чоряк.

   A task is the single source of truth for its calendar event.
   `calendarEventId` is always the task id, so the calendar never stores a
   second copy of the same task and cannot create duplicate events. */

import { uid } from "../utils/helpers.js";

export const TASK_STATUSES = Object.freeze(["active", "finished", "deleted"]);
export const TASK_RETENTION_OPTIONS = Object.freeze([7, 14, 30, 60, 90]);
export const DEFAULT_TASK_RETENTION_DAYS = 30;

const MAX_TASKS = 500;
const MAX_ID_LENGTH = 128;
const DAY_MS = 24 * 60 * 60 * 1000;

function isRecord(value) {
  return Boolean(value && typeof value === "object" && !Array.isArray(value));
}

function safeText(value, maxLength) {
  return typeof value === "string" ? value.trim().slice(0, maxLength) : "";
}

function safeTimestamp(value) {
  const numeric = Number(value);
  return Number.isFinite(numeric) && numeric > 0 ? numeric : 0;
}

export function normalizeRetentionDays(value) {
  const numeric = Number(value);
  return TASK_RETENTION_OPTIONS.includes(numeric)
    ? numeric
    : DEFAULT_TASK_RETENTION_DAYS;
}

export function localDateKey(value = new Date()) {
  const date = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function isDateKey(value) {
  if (typeof value !== "string") return false;
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value.trim());
  if (!match) return false;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  if (year < 1900 || year > 2100) return false;
  const date = new Date(year, month - 1, day);
  return (
    date.getFullYear() === year &&
    date.getMonth() === month - 1 &&
    date.getDate() === day
  );
}

export function dateFromKey(value) {
  if (!isDateKey(value)) return null;
  const [year, month, day] = value.trim().split("-").map(Number);
  return new Date(year, month - 1, day);
}

export function normalizeTask(raw) {
  if (!isRecord(raw)) return null;
  const title = safeText(raw.title ?? raw.name, 120);
  if (!title) return null;

  const rawId = raw.id == null ? "" : String(raw.id).trim().slice(0, MAX_ID_LENGTH);
  const id = rawId || uid();
  const createdAt = safeTimestamp(raw.createdAt) || Date.now();
  const updatedAt = safeTimestamp(raw.updatedAt) || createdAt;

  const rawDate =
    typeof raw.scheduledDate === "string"
      ? raw.scheduledDate.trim()
      : typeof raw.date === "string"
        ? raw.date.trim()
        : "";
  const scheduledDate = isDateKey(rawDate)
    ? rawDate
    : localDateKey(new Date(createdAt)) || localDateKey(new Date());

  const legacyCompleted =
    raw.completed === true ||
    raw.done === true ||
    raw.status === "completed" ||
    raw.status === "done";
  let status = TASK_STATUSES.includes(raw.status) ? raw.status : "";
  if (!status) {
    status =
      legacyCompleted || safeTimestamp(raw.completedAt) > 0
        ? "finished"
        : "active";
  }

  const completedAtRaw = safeTimestamp(raw.completedAt);
  const completedAt =
    status === "active"
      ? 0
      : completedAtRaw ||
        (status === "finished" ? updatedAt || createdAt : 0);

  const deletedFrom =
    status === "deleted"
      ? raw.deletedFrom === "finished" || raw.deletedFrom === "active"
        ? raw.deletedFrom
        : completedAt > 0
          ? "finished"
          : "active"
      : "";
  const deletedAt =
    status === "deleted" ? safeTimestamp(raw.deletedAt) || updatedAt : 0;

  return {
    id,
    title,
    description: safeText(raw.description ?? raw.body ?? raw.text, 600),
    details: safeText(raw.details ?? raw.additionalDetails, 200),
    className: safeText(raw.className ?? raw.class ?? raw.group, 32),
    scheduledDate,
    createdAt,
    updatedAt,
    completedAt,
    status,
    deletedFrom,
    deletedAt,
    calendarEventId: id,
  };
}

export function normalizeTasks(value) {
  if (!Array.isArray(value)) return [];
  const seenIds = new Set();
  const tasks = [];
  for (const raw of value) {
    const task = normalizeTask(raw);
    if (!task || seenIds.has(task.id)) continue;
    seenIds.add(task.id);
    tasks.push(task);
    if (tasks.length >= MAX_TASKS) break;
  }
  return tasks;
}

export function mergeTasks(current, incoming) {
  const byId = new Map();
  for (const task of normalizeTasks(current)) byId.set(task.id, task);
  for (const task of normalizeTasks(incoming)) byId.set(task.id, task);
  return normalizeTasks(Array.from(byId.values()));
}

function updateTask(tasks, id, updater) {
  const list = normalizeTasks(tasks);
  const next = list.map((task) => {
    if (task.id !== id) return task;
    return normalizeTask(updater({ ...task }));
  });
  return normalizeTasks(next.filter(Boolean));
}

export function completeTask(tasks, id, now = Date.now()) {
  const timestamp = safeTimestamp(now) || Date.now();
  return updateTask(tasks, id, (task) => {
    if (task.status !== "active") return task;
    return {
      ...task,
      status: "finished",
      completedAt: timestamp,
      updatedAt: timestamp,
      deletedFrom: "",
      deletedAt: 0,
    };
  });
}

export function restoreTask(tasks, id, now = Date.now()) {
  const timestamp = safeTimestamp(now) || Date.now();
  return updateTask(tasks, id, (task) => {
    if (task.status === "finished") {
      return {
        ...task,
        status: "active",
        completedAt: 0,
        updatedAt: timestamp,
        deletedFrom: "",
        deletedAt: 0,
      };
    }
    if (task.status === "deleted") {
      if (task.deletedFrom === "finished") {
        return {
          ...task,
          status: "finished",
          completedAt: task.completedAt || timestamp,
          updatedAt: timestamp,
          deletedFrom: "",
          deletedAt: 0,
        };
      }
      return {
        ...task,
        status: "active",
        completedAt: 0,
        updatedAt: timestamp,
        deletedFrom: "",
        deletedAt: 0,
      };
    }
    return task;
  });
}

export function deleteTask(tasks, id, now = Date.now()) {
  const timestamp = safeTimestamp(now) || Date.now();
  return updateTask(tasks, id, (task) => {
    if (task.status === "deleted") return task;
    const wasFinished = task.status === "finished";
    return {
      ...task,
      status: "deleted",
      deletedFrom: wasFinished ? "finished" : "active",
      deletedAt: timestamp,
      completedAt: wasFinished ? task.completedAt || timestamp : 0,
      updatedAt: timestamp,
    };
  });
}

export function purgeTask(tasks, id) {
  return normalizeTasks(tasks).filter((task) => task.id !== id);
}

export function purgeExpiredFinishedTasks(
  tasks,
  retentionDays = DEFAULT_TASK_RETENTION_DAYS,
  now = Date.now(),
) {
  const days = normalizeRetentionDays(retentionDays);
  const cutoff = now - days * DAY_MS;
  const removedIds = [];
  const remaining = normalizeTasks(tasks).filter((task) => {
    if (task.status !== "finished") return true;
    if (!task.completedAt || task.completedAt > cutoff) return true;
    removedIds.push(task.id);
    return false;
  });
  return { tasks: remaining, removedIds };
}
