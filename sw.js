/* sw.js */
var APP_VERSION = "4.6D";
var CACHE_NAME =
  "choryak-cache-v" + APP_VERSION.toLowerCase().replace(/\./g, "-");
var CACHE_TIMESTAMP_HEADER = "x-quarter-cached-at";
var MAX_RUNTIME_CACHE_ENTRIES = 40;
var MAX_CACHE_ENTRY_BYTES = 2 * 1024 * 1024;
var MAX_RUNTIME_CACHE_AGE_MS = 30 * 24 * 60 * 60 * 1000;

var PRECACHE = [
  "./",
  "./index.html",
  "./login.html",
  "./privacy.html",
  "./manifest.json",
  "./assets/css/app.css",
  "./assets/css/foundations/reset.css",
  "./assets/css/foundations/tokens.css",
  "./assets/css/foundations/themes.css",
  "./assets/css/foundations/base.css",
  "./assets/css/foundations/typography.css",
  "./assets/css/utilities/animations.css",
  "./assets/css/layout/grid.css",
  "./assets/css/layout/container.css",
  "./assets/css/layout/header.css",
  "./assets/css/layout/footer.css",
  "./assets/css/layout/navigation.css",
  "./assets/css/components/buttons.css",
  "./assets/css/components/cards.css",
  "./assets/css/components/inputs.css",
  "./assets/css/components/switches.css",
  "./assets/css/components/modals.css",
  "./assets/css/components/avatar-picker.css",
  "./assets/css/components/toast.css",
  "./assets/css/components/charts.css",
  "./assets/css/components/keypad.css",
  "./assets/css/components/loader.css",
  "./assets/css/components/badges.css",
  "./assets/css/pages/home.css",
  "./assets/css/pages/calendar.css",
  "./assets/css/pages/lessons.css",
  "./assets/css/pages/percent.css",
  "./assets/css/pages/ai.css",
  "./assets/css/pages/settings.css",
  "./assets/css/utilities/helpers.css",
  "./assets/css/layout/app-shell.css",
  "./assets/css/layout/navigation-desktop.css",
  "./assets/css/pages/percent-actions.css",
  "./assets/css/pages/home-design.css",
  "./assets/css/pages/more.css",
  "./assets/css/pages/notifications.css",
  "./assets/css/pages/tasks.css",
  "./assets/css/layout/app-canvas.css",
  "./assets/css/components/controls.css",
  "./assets/css/layout/navigation-dock.css",
  "./assets/css/pages/tabs.css",
  "./assets/css/components/modals-sheets.css",
  "./assets/css/utilities/motion.css",
  "./assets/css/pages/tab-craft.css",
  "./assets/css/components/profile-edit.css",
  "./assets/css/components/design-refresh.css",
  "./assets/css/utilities/accessibility.css",
  "./assets/css/utilities/overrides.css",
  "./assets/css/login.css",
  "./assets/images/pics/logo.png",
  "./assets/images/pics/logo-192.png",
  "./assets/js/core/app.js",
  "./assets/js/core/backup.js",
  "./assets/js/core/entry.js",
  "./assets/js/core/route-policy.js",
  "./assets/js/core/login.js",
  "./assets/js/core/pwa.js",
  "./assets/js/core/stats.js",
  "./assets/js/core/storage.js",
  "./assets/js/core/app/shared.js",
  "./assets/js/core/app/features/calculator.js",
  "./assets/js/core/app/features/lessons.js",
  "./assets/js/core/app/features/navigation.js",
  "./assets/js/core/app/features/notes.js",
  "./assets/js/core/app/features/notifications.js",
  "./assets/js/core/app/features/tasks.js",
  "./assets/js/core/app/features/profile.js",
  "./assets/js/core/app/features/recovery.js",
  "./assets/js/core/app/features/settings.js",
  "./assets/js/ui/avatar-picker.js",
  "./assets/js/ui/chart.js",
  "./assets/js/ui/modal.js",
  "./assets/js/ui/toast.js",
  "./assets/js/notifications/notification-data.js",
  "./assets/js/notifications/notification-state.js",
  "./assets/js/tasks/task-state.js",
  "./assets/js/utils/helpers.js"
];
var PRECACHE_PATHS = PRECACHE.map(function(url) {
  return new URL(url, self.location.href).pathname;
});

function requestPath(request) {
  return new URL(request.url).pathname;
}

function isRetiredLandingRequest(request) {
  var path = requestPath(request);
  return (
    /\/landing\.html$/.test(path) ||
    /\/assets\/(?:css\/landing\.css|js\/landing\.js)$/.test(path) ||
    /\/assets\/images\/landing\//.test(path)
  );
}

function isPrecachedRequest(request) {
  return PRECACHE_PATHS.indexOf(requestPath(request)) !== -1;
}

function isSameOrigin(request) {
  try {
    return new URL(request.url).origin === self.location.origin;
  } catch (e) {
    return false;
  }
}

function isNavigationRequest(request) {
  return request.mode === "navigate" || request.destination === "document";
}

function getCacheKey(request) {
  var url = new URL(request.url);
  if (
    isNavigationRequest(request) ||
    request.destination === "image" ||
    request.destination === "font"
  ) {
    url.search = "";
    url.hash = "";
  }
  return url.href;
}

function getUnversionedCacheKey(request) {
  var url = new URL(request.url);
  var queryKeys = Array.from(url.searchParams.keys());
  if (
    !isNavigationRequest(request) &&
    queryKeys.length === 1 &&
    queryKeys[0] === "v"
  ) {
    url.search = "";
  }
  return url.href;
}

function isVersionedRequest(request) {
  var url = new URL(request.url);
  var queryKeys = Array.from(url.searchParams.keys());
  return (
    !isNavigationRequest(request) &&
    (request.destination === "script" || request.destination === "style") &&
    queryKeys.length === 1 &&
    queryKeys[0] === "v"
  );
}

function trimRuntimeCache(cache) {
  return cache.keys().then(function(requests) {
    var runtimeRequests = requests.filter(function(request) {
      return !isPrecachedRequest(request);
    });
    if (runtimeRequests.length <= MAX_RUNTIME_CACHE_ENTRIES) {
      return;
    }

    return Promise.all(
      runtimeRequests.map(function(request) {
        return cache.match(request).then(function(response) {
          return {
            request: request,
            cachedAt: Number(response && response.headers.get(CACHE_TIMESTAMP_HEADER)) || 0
          };
        });
      })
    ).then(function(entries) {
      entries.sort(function(left, right) {
        return left.cachedAt - right.cachedAt;
      });
      return Promise.all(
        entries
          .slice(0, entries.length - MAX_RUNTIME_CACHE_ENTRIES)
          .map(function(entry) {
            return cache.delete(entry.request);
          })
      );
    });
  });
}

function stampResponse(response) {
  var copy = response.clone();
  var headers = new Headers(copy.headers);
  headers.set(CACHE_TIMESTAMP_HEADER, String(Date.now()));
  return new Response(copy.body, {
    status: copy.status,
    statusText: copy.statusText,
    headers: headers
  });
}

function cacheResponse(cache, key, response, request) {
  if (!response || !response.ok) return Promise.resolve(response);
  if (!isPrecachedRequest(request)) {
    var contentLength = Number(response.headers.get("content-length"));
    if (
      !Number.isFinite(contentLength) ||
      contentLength <= 0 ||
      contentLength > MAX_CACHE_ENTRY_BYTES
    ) {
      return Promise.resolve(response);
    }
  }
  return cache
    .put(key, stampResponse(response))
    .then(function() {
      return trimRuntimeCache(cache);
    })
    .then(function() {
      return response;
    })
    .catch(function(error) {
      console.warn("Unable to cache response:", key, error);
      return response;
    });
}

function getFreshCachedResponse(cache, key, request) {
  return cache.match(key).then(function(cached) {
    if (!cached || isPrecachedRequest(request)) return cached;
    var cachedAt = Number(cached.headers.get(CACHE_TIMESTAMP_HEADER));
    if (
      !Number.isFinite(cachedAt) ||
      cachedAt <= 0 ||
      Date.now() - cachedAt > MAX_RUNTIME_CACHE_AGE_MS
    ) {
      return cache.delete(key).then(function() {
        return null;
      });
    }
    return cached;
  });
}

function networkFirst(request) {
  return caches.open(CACHE_NAME).then(function(cache) {
    return fetch(request)
      .then(function(response) {
        return cacheResponse(cache, getCacheKey(request), response, request);
      })
      .catch(function() {
        return getFreshCachedResponse(cache, getCacheKey(request), request)
          .then(function(cached) {
            if (cached) return cached;
            var fallbackKey = getUnversionedCacheKey(request);
            return fallbackKey === getCacheKey(request)
              ? null
              : getFreshCachedResponse(cache, fallbackKey, request);
          })
          .then(function(cached) {
            return cached || cache.match("./index.html");
          })
          .then(function(cached) {
            return cached || cache.match("/index.html");
          })
          .then(function(cached) {
            return cached || cache.match("./");
          });
      });
  });
}

function cacheVersionedAsset(request) {
  var fallbackKey = getUnversionedCacheKey(request);

  return caches.open(CACHE_NAME).then(function(cache) {
    return fetch(request)
      .then(function(response) {
        if (response && response.ok) {
          return cacheResponse(cache, fallbackKey, response, request);
        }

        return getFreshCachedResponse(cache, fallbackKey, request).then(function(cached) {
          return cached || response;
        });
      })
      .catch(function(error) {
        console.warn("Unable to fetch versioned asset:", fallbackKey, error);
        return getFreshCachedResponse(cache, fallbackKey, request).then(function(cached) {
          return cached || Response.error();
        });
      });
  });
}

function cachePrecachedAsset(request) {
  var cacheKey = getCacheKey(request);
  return caches.open(CACHE_NAME).then(function(cache) {
    return cache.match(cacheKey).then(function(cached) {
      return cached || fetch(request);
    });
  });
}

function staleWhileRevalidate(request, event) {
  var cacheKey = getCacheKey(request);
  var cachePromise = caches.open(CACHE_NAME);
  var updatePromise = cachePromise.then(function(cache) {
    return fetch(request).then(function(response) {
      if (!response || !response.ok) return response;
      var contentLength = Number(response.headers.get("content-length"));
      if (
        !["image", "font"].includes(request.destination) ||
        isRetiredLandingRequest(request) ||
        !Number.isFinite(contentLength) ||
        contentLength <= 0 ||
        contentLength > MAX_CACHE_ENTRY_BYTES
      ) {
        return response;
      }
      return cacheResponse(cache, cacheKey, response, request);
    });
  });

  event.waitUntil(
    updatePromise.catch(function(error) {
      console.warn("Unable to refresh cached response:", cacheKey, error);
    })
  );

  return cachePromise
    .then(function(cache) {
      return getFreshCachedResponse(cache, cacheKey, request);
    })
    .then(function(cached) {
      return cached || updatePromise;
    })
    .catch(function(error) {
      console.warn("Unable to read cached response:", cacheKey, error);
      return Response.error();
    });
}

function purgeRetiredLandingEntries() {
  return caches.keys().then(function(keys) {
    return Promise.all(
      keys
        .filter(function(key) {
          return key.indexOf("choryak-cache") === 0;
        })
        .map(function(key) {
          return caches.open(key).then(function(cache) {
            return cache.keys().then(function(requests) {
              return Promise.all(
                requests
                  .filter(isRetiredLandingRequest)
                  .map(function(request) {
                    return cache.delete(request);
                  })
              );
            });
          });
        })
    );
  });
}

self.addEventListener("install", function(event) {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then(function(cache) {
        return Promise.all(
          PRECACHE.map(function(url) {
            return cache.add(new Request(url, { cache: "reload" })).then(
              function() {
                return null;
              },
              function(error) {
                return { url: url, error: error };
              }
            );
          })
        ).then(function(results) {
          var failed = results.filter(Boolean);
          if (failed.length) {
            var paths = failed.map(function(item) {
              return item.url;
            });
            failed.forEach(function(item) {
              console.error("Unable to precache:", item.url, item.error);
            });
            throw new Error(
              "Critical precache failed for: " + paths.join(", ")
            );
          }
          return purgeRetiredLandingEntries();
        });
      })
  );
});

self.addEventListener("message", function(event) {
  if (event.data && event.data.type === "APPLY_UPDATE") {
    event.waitUntil(self.skipWaiting());
  }
});

self.addEventListener("activate", function(event) {
  event.waitUntil(
    caches
      .keys()
      .then(function(keys) {
        return Promise.all(
          keys
            .filter(function(key) {
              return key.indexOf("choryak-cache") === 0 && key !== CACHE_NAME;
            })
            .map(function(key) {
              return caches.delete(key);
            })
        );
      })
      .then(function() {
        return self.clients.claim();
      })
  );
});

self.addEventListener("fetch", function(event) {
  if (event.request.method !== "GET" || !isSameOrigin(event.request)) {
    return;
  }

  if (event.request.headers.has("range")) {
    return;
  }

  if (isRetiredLandingRequest(event.request)) {
    event.respondWith(new Response(null, { status: 404, statusText: "Not Found" }));
    return;
  }

  if (isNavigationRequest(event.request)) {
    event.respondWith(networkFirst(event.request));
    return;
  }

  if (isVersionedRequest(event.request)) {
    event.respondWith(cacheVersionedAsset(event.request));
    return;
  }

  if (["image", "font"].includes(event.request.destination)) {
    event.respondWith(staleWhileRevalidate(event.request, event));
    return;
  }

  event.respondWith(cachePrecachedAsset(event.request));
});
// Created by Abdughafur - Believe GOD
