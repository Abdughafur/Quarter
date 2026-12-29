import test, { beforeEach } from "node:test";
import assert from "node:assert/strict";
import { webcrypto } from "node:crypto";

class MemoryStorage {
  values = new Map();
  failingWrites = new Set();
  failingRemovals = new Set();

  get length() {
    return this.values.size;
  }

  key(index) {
    return Array.from(this.values.keys())[index] ?? null;
  }

  getItem(key) {
    return this.values.get(String(key)) ?? null;
  }

  setItem(key, value) {
    if (this.failingWrites.has(String(key))) throw new Error("Write blocked");
    this.values.set(String(key), String(value));
  }

  removeItem(key) {
    if (this.failingRemovals.has(String(key))) throw new Error("Removal blocked");
    this.values.delete(String(key));
  }

  clear() {
    this.values.clear();
  }
}

const localStorage = new MemoryStorage();
const sessionStorage = new MemoryStorage();
let indexedState = null;
const indexedDB = {
  open() {
    const request = {};
    queueMicrotask(() => {
      request.result = {
        objectStoreNames: { contains: () => true },
        close() {},
        transaction() {
          const transaction = {};
          transaction.objectStore = () => ({
            get() {
              const getRequest = {};
              queueMicrotask(() => {
                getRequest.result = indexedState;
                getRequest.onsuccess?.();
                queueMicrotask(() => transaction.oncomplete?.());
              });
              return getRequest;
            },
            put(value) {
              queueMicrotask(() => {
                indexedState = JSON.parse(JSON.stringify(value));
                transaction.oncomplete?.();
              });
            },
          });
          return transaction;
        },
      };
      request.onsuccess?.();
    });
    return request;
  },
  deleteDatabase() {
    const request = {};
    queueMicrotask(() => {
      indexedState = null;
      request.onsuccess?.();
    });
    return request;
  },
};

globalThis.BroadcastChannel = undefined;
globalThis.crypto = webcrypto;
globalThis.localStorage = localStorage;
globalThis.indexedDB = indexedDB;
globalThis.sessionStorage = sessionStorage;
globalThis.CustomEvent = class CustomEvent {
  constructor(type, options = {}) {
    this.type = type;
    this.detail = options.detail;
  }
};
globalThis.window = {
  indexedDB,
  localStorage,
  sessionStorage,
  addEventListener() {},
  dispatchEvent() {},
  location: { reload() {} },
};

const storage = await import("../assets/js/core/storage.js");

beforeEach(() => {
  localStorage.clear();
  sessionStorage.clear();
  localStorage.failingWrites.clear();
  localStorage.failingRemovals.clear();
  sessionStorage.failingWrites.clear();
  sessionStorage.failingRemovals.clear();
  indexedState = null;
});

test("legacy local storage state is normalized and migrated without data loss", async () => {
  localStorage.setItem(
    "chorak_v4.2_profile",
    JSON.stringify({ name: "Ada", surname: "Lovelace", school: "12" }),
  );
  localStorage.setItem(
    "chorak_v4.2_grades",
    JSON.stringify([{ id: "legacy-grade", val: 9 }]),
  );

  const state = await storage.loadState();
  assert.equal(state.profile.name, "Ada");
  assert.equal(state.grades[0].id, "legacy-grade");
  assert.ok(localStorage.getItem("chorak_state"));
  assert.equal(indexedState.grades[0].val, 9);
});

test("backup replace and merge preserve and update records by id", async () => {
  await storage.restoreBackupData(
    {
      grades: [{ id: "grade-1", val: 7 }],
      notes: [{ id: "note-1", title: "Original", body: "Keep" }],
      profile: { name: "Ada", surname: "Lovelace", school: "12" },
      notifications: {
        version: 2,
        items: { "notice-1": { read: true, readAt: 1234 } },
      },
    },
    "replace",
  );

  await storage.restoreBackupData(
    {
      grades: [
        { id: "grade-1", val: 10 },
        { id: "grade-2", val: 8 },
      ],
      notes: [{ id: "note-1", title: "Updated", body: "Merged" }],
      profile: { name: "Ada", surname: "Lovelace", school: "12" },
      notifications: { version: 2, items: {} },
    },
    "merge",
  );

  const state = await storage.loadState();
  assert.deepEqual(
    state.grades.map(({ id, val }) => [id, val]),
    [
      ["grade-1", 10],
      ["grade-2", 8],
    ],
  );
  assert.equal(state.notes[0].title, "Updated");
  assert.equal(state.notifications.items["notice-1"].readAt, 1234);
});

test("a failed backup integrity check does not overwrite existing state", async () => {
  await storage.restoreBackupData(
    {
      grades: [{ id: "safe-grade", val: 6 }],
      profile: { name: "Saved", surname: "Teacher", school: "4" },
    },
    "replace",
  );

  const invalidBackup = {
    format: "choryak-backup",
    formatVersion: 2,
    data: {
      grades: [],
      settings: {},
      pct: {},
      info: {},
      profile: {},
      notes: [],
    },
    integrity: { algorithm: "SHA-256", digest: "0".repeat(64) },
  };
  await assert.rejects(
    storage.restoreBackupData(invalidBackup, "replace"),
    /integrity check failed/i,
  );
  assert.equal((await storage.loadState()).grades[0].id, "safe-grade");
});

test("interrupted logout recovery cannot restore the local fallback copy", async () => {
  await storage.saveState({
    grades: [{ id: "logout-grade", val: 8 }],
    profile: { name: "Saved", surname: "Teacher", school: "4" },
  });
  localStorage.failingRemovals.add("chorak_state");

  const originalConsoleError = console.error;
  console.error = () => {};
  try {
    await assert.rejects(storage.clearState(), /Logout could not verify/);
    assert.ok(localStorage.getItem("choryak:logout-event")?.startsWith("logout-start:"));
    assert.equal(indexedState, null);
    await assert.rejects(storage.loadState(), /Logout could not verify/);
  } finally {
    console.error = originalConsoleError;
  }

  localStorage.failingRemovals.clear();
  const state = await storage.loadState();
  assert.deepEqual(state.grades, []);
  assert.equal(state.profile.name, "");
  assert.equal(localStorage.getItem("chorak_state"), null);
  assert.equal(localStorage.getItem("choryak:logout-event"), null);
});

test("logout aborts before deleting data when its recovery marker cannot be saved", async () => {
  indexedState = { id: "state", grades: [{ id: "keep-grade", val: 8 }] };
  localStorage.failingWrites.add("choryak:logout-event");

  await assert.rejects(storage.clearState(), /recovery marker was not saved/i);
  assert.equal(indexedState.grades[0].id, "keep-grade");
});
