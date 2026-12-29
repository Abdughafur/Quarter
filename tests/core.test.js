import test from "node:test";
import assert from "node:assert/strict";
import { getRouteForProfile } from "../assets/js/core/route-policy.js";
import { calculateStats } from "../assets/js/core/stats.js";
import { calculatorFeature } from "../assets/js/core/app/features/calculator.js";
import {
  deleteNotification,
  getNotificationStatus,
  markNotificationRead,
  mergeNotificationStates,
  normalizeNotificationState,
} from "../assets/js/notifications/notification-state.js";
import {
  completeTask,
  deleteTask,
  purgeExpiredFinishedTasks,
  restoreTask,
} from "../assets/js/tasks/task-state.js";

test("profile route requires name, surname and a school", () => {
  assert.equal(getRouteForProfile({ name: "Ada", surname: "Lovelace", school: "12" }), "index.html");
  assert.equal(getRouteForProfile({ name: "Ada", surname: "", school: "12" }), "login.html");
  assert.equal(getRouteForProfile({ name: "Ada", surname: "Lovelace" }), "login.html");
  assert.equal(getRouteForProfile(null), "login.html");
});

test("grade statistics average regular and exam grades separately", () => {
  const result = calculateStats([
    { type: "regular", val: 8 },
    { type: "regular", val: 6 },
    { type: "exam", val: 10 },
    { type: "exam", val: 8 },
  ]);
  assert.equal(result.avgR, 7);
  assert.equal(result.avgE, 9);
  assert.equal(result.final, 8);
  assert.equal(calculateStats([{ val: 6 }, { val: 8 }]).final, 7);
});

test("percentage distribution rounds to exactly 100 with deterministic ties", () => {
  const result = calculatorFeature.buildPercentDistribution.call(
    { pct: { counts: { 10: 1, 9: 1, 8: 1 } } },
    3,
  );
  assert.deepEqual(result, { 10: 34, 9: 33, 8: 33, 7: 0, 6: 0, 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 });
  assert.equal(Object.values(result).reduce((sum, value) => sum + value, 0), 100);
});

test("notification state survives normalize, merge, read and permanent delete", () => {
  const read = markNotificationRead({ version: 1, items: {} }, "notice-a", 1234);
  assert.equal(getNotificationStatus(read, "notice-a"), "read");
  const merged = mergeNotificationStates(read, { items: {}, deleted: ["notice-b"] });
  const reloaded = normalizeNotificationState(merged);
  assert.equal(reloaded.items["notice-a"].readAt, 1234);
  assert.equal(getNotificationStatus(reloaded, "notice-b"), "unread");
  assert.deepEqual(deleteNotification(reloaded, "notice-a"), {
    version: 2,
    items: {},
    deleted: ["notice-b", "notice-a"],
  });
});

test("task lifecycle tracks completion, deletion, restore and retention", () => {
  const start = [{ id: "task-a", title: "Plan", scheduledDate: "2026-03-01", createdAt: 100 }];
  const finished = completeTask(start, "task-a", 200);
  assert.equal(finished[0].status, "finished");
  assert.equal(finished[0].calendarEventId, "task-a");

  const deleted = deleteTask(finished, "task-a", 300);
  assert.equal(deleted[0].deletedFrom, "finished");
  assert.equal(restoreTask(deleted, "task-a", 400)[0].status, "finished");
  assert.deepEqual(
    purgeExpiredFinishedTasks(finished, 7, 8 * 24 * 60 * 60 * 1000).removedIds,
    ["task-a"],
  );
});
