import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";

const source = readFileSync(new URL("../sw.js", import.meta.url), "utf8");

function createWorkerHarness(fetchAsset = async () =>
  new Response("asset", { headers: { "content-length": "5" } }),
) {
  const listeners = {};
  const cacheData = new Map();
  const location = {
    href: "https://quarter.test/Quarter/sw.js",
    origin: "https://quarter.test",
  };

  class WorkerRequest {
    constructor(input, options = {}) {
      this.url =
        input instanceof WorkerRequest
          ? input.url
          : new URL(String(input), location.href).href;
      this.method = options.method || input.method || "GET";
      this.mode = options.mode || input.mode || "";
      this.destination = options.destination || input.destination || "";
      this.headers = new Headers(options.headers || input.headers || {});
    }
  }

  class MemoryCache {
    constructor() {
      this.responses = new Map();
    }

    cacheKey(key) {
      return new URL(typeof key === "string" ? key : key.url, location.href).href;
    }

    async add(request) {
      this.responses.set(
        this.cacheKey(request),
        new Response("precache", { headers: { "content-length": "8" } }),
      );
    }

    async put(key, response) {
      this.responses.set(this.cacheKey(key), response);
    }

    async match(key) {
      return this.responses.get(this.cacheKey(key));
    }

    async keys() {
      return Array.from(this.responses.keys(), (url) => new WorkerRequest(url));
    }

    async delete(key) {
      return this.responses.delete(this.cacheKey(key));
    }
  }

  const caches = {
    async open(name) {
      if (!cacheData.has(name)) cacheData.set(name, new MemoryCache());
      return cacheData.get(name);
    },
    async keys() {
      return Array.from(cacheData.keys());
    },
    async delete(name) {
      return cacheData.delete(name);
    },
  };
  const self = {
    location,
    clients: { claim: async () => {} },
    addEventListener(type, callback) {
      listeners[type] = callback;
    },
    skipWaiting: async () => {},
  };
  const context = {
    self,
    caches,
    fetch: fetchAsset,
    Request: WorkerRequest,
    Response,
    Headers,
    URL,
    Promise,
    Date,
    Number,
    Array,
    String,
    Math,
    console,
  };
  vm.runInNewContext(source, context);

  return { listeners, caches, cacheData, Request: WorkerRequest };
}

function eventFor(request) {
  let responsePromise;
  const pending = [];
  return {
    event: {
      request,
      respondWith(promise) {
        responsePromise = promise;
      },
      waitUntil(promise) {
        pending.push(promise);
      },
    },
    async response() {
      const response = await responsePromise;
      await Promise.all(pending);
      return response;
    },
  };
}

test("install removes stale landing copies while preserving other old-cache entries", async () => {
  const harness = createWorkerHarness();
  const oldCache = await harness.caches.open("choryak-cache-v4-6c");
  await oldCache.put(
    "https://quarter.test/Quarter/landing.html",
    new Response("retired landing"),
  );
  await oldCache.put(
    "https://quarter.test/Quarter/index.html",
    new Response("existing app"),
  );

  let installPromise;
  harness.listeners.install({
    waitUntil(promise) {
      installPromise = promise;
    },
  });
  await installPromise;

  assert.equal(await oldCache.match("https://quarter.test/Quarter/landing.html"), undefined);
  assert.equal(
    await (await oldCache.match("https://quarter.test/Quarter/index.html")).text(),
    "existing app",
  );

  const retiredRequest = new harness.Request(
    "https://quarter.test/Quarter/landing.html",
    { mode: "navigate", destination: "document" },
  );
  const retiredEvent = eventFor(retiredRequest);
  harness.listeners.fetch(retiredEvent.event);
  assert.equal((await retiredEvent.response()).status, 404);
});

test("runtime media caching enforces entry count, size and query-key bounds", async () => {
  const harness = createWorkerHarness(async (request) => {
    const oversized = request.url.endsWith("/large.webp");
    const size = oversized ? String(3 * 1024 * 1024) : "5";
    return new Response("asset", { headers: { "content-length": size } });
  });
  const cache = await harness.caches.open("choryak-cache-v4-6d");

  for (let index = 0; index < 45; index += 1) {
    const call = eventFor(
      new harness.Request(
        `https://quarter.test/Quarter/assets/images/runtime-${index}.webp`,
        { destination: "image" },
      ),
    );
    harness.listeners.fetch(call.event);
    assert.equal((await call.response()).status, 200);
  }

  const runtimeKeys = await cache.keys();
  assert.equal(runtimeKeys.length, 40);

  for (const query of ["?resize=small", "?resize=large"]) {
    const sameImage = eventFor(
      new harness.Request(
        `https://quarter.test/Quarter/assets/images/runtime-0.webp${query}`,
        { destination: "image" },
      ),
    );
    harness.listeners.fetch(sameImage.event);
    await sameImage.response();
  }
  assert.equal((await cache.keys()).length, 40);

  const large = eventFor(
    new harness.Request("https://quarter.test/Quarter/assets/images/large.webp", {
      destination: "image",
    }),
  );
  harness.listeners.fetch(large.event);
  await large.response();
  assert.equal(
    await cache.match("https://quarter.test/Quarter/assets/images/large.webp"),
    undefined,
  );

  for (const version of ["4.6D", "other"]) {
    const versioned = eventFor(
      new harness.Request(
        `https://quarter.test/Quarter/assets/css/app.css?v=${version}`,
        { destination: "style" },
      ),
    );
    harness.listeners.fetch(versioned.event);
    await versioned.response();
  }
  const appStyles = (await cache.keys()).filter((request) =>
    new URL(request.url).pathname.endsWith("/assets/css/app.css"),
  );
  assert.equal(appStyles.length, 1);
  assert.equal(new URL(appStyles[0].url).search, "");
});
