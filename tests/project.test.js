import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const read = (path) => readFileSync(join(root, path), "utf8");

function localPathFromUrl(path, url) {
  const cleanUrl = url.split(/[?#]/, 1)[0];
  if (
    !cleanUrl ||
    /^(?:[a-z]+:|\/\/|#)/i.test(cleanUrl) ||
    cleanUrl.startsWith("data:")
  ) {
    return null;
  }
  return cleanUrl.startsWith("/")
    ? resolve(root, cleanUrl.slice(1))
    : resolve(root, dirname(path), cleanUrl);
}

test("active HTML, CSS imports and module imports resolve to repository files", () => {
  for (const htmlPath of ["index.html", "login.html", "privacy.html"]) {
    const html = read(htmlPath);
    for (const match of html.matchAll(/\b(?:href|src)="([^"]+)"/g)) {
      const localPath = localPathFromUrl(htmlPath, match[1]);
      if (localPath) assert.ok(existsSync(localPath), `${htmlPath}: ${match[1]}`);
    }
  }

  const pending = [
    "assets/js/core/app.js",
    "assets/js/core/login.js",
    "assets/js/core/pwa.js",
  ];
  const checked = new Set();
  const precache = new Set(
    Array.from(
      read("sw.js")
        .match(/var PRECACHE = \[([\s\S]*?)\n\];/)[1]
        .matchAll(/"([^"]+)"/g),
      (match) => match[1].split(/[?#]/, 1)[0],
    ),
  );
  while (pending.length) {
    const modulePath = pending.pop();
    if (checked.has(modulePath)) continue;
    checked.add(modulePath);
    const source = read(modulePath);
    const imports = [
      ...source.matchAll(/\bimport\s+(?:[^'"]*?\sfrom\s*)?["']([^"']+)["']/g),
      ...source.matchAll(/\bexport\s+[^'"]*?\sfrom\s*["']([^"']+)["']/g),
    ];
    for (const match of imports) {
      const specifier = match[1].split(/[?#]/, 1)[0];
      if (!specifier.startsWith(".")) continue;
      const importedPath = resolve(root, dirname(modulePath), specifier);
      assert.ok(existsSync(importedPath), `${modulePath}: ${match[1]}`);
      if (importedPath.endsWith(".js")) {
        const relativePath = relative(root, importedPath).replaceAll("\\", "/");
        assert.ok(precache.has(`./${relativePath}`), `${relativePath} is precached`);
        pending.push(relativePath);
      }
    }
  }

  assert.ok(precache.has("./assets/css/app.css"));
  assert.ok(precache.has("./assets/css/login.css"));
  for (const match of read("assets/css/app.css").matchAll(
    /@import\s+url\(["']?([^)"']+)/g,
  )) {
    const importedPath = resolve(root, "assets/css", match[1].split(/[?#]/, 1)[0]);
    assert.ok(existsSync(importedPath), `app.css: ${match[1]}`);
    const relativePath = relative(root, importedPath).replaceAll("\\", "/");
    assert.ok(precache.has(`./${relativePath}`), `${relativePath} is precached`);
  }
});

test("service-worker precache is unique, complete and excludes the retired landing page", () => {
  const serviceWorker = read("sw.js");
  const precacheMatch = serviceWorker.match(/var PRECACHE = \[([\s\S]*?)\n\];/);
  assert.ok(precacheMatch, "precache array exists");
  const entries = Array.from(precacheMatch[1].matchAll(/"([^"]+)"/g), (match) => match[1]);
  assert.equal(new Set(entries).size, entries.length);
  assert.ok(entries.includes("./assets/js/core/route-policy.js"));
  assert.ok(entries.every((entry) => !entry.toLowerCase().includes("landing")));
  for (const entry of entries) {
    const localPath = resolve(root, entry.replace(/^\.\//, "").split(/[?#]/, 1)[0]);
    assert.ok(existsSync(localPath), `precache path: ${entry}`);
  }

  for (const retiredPath of [
    "landing.html",
    "assets/css/landing.css",
    "assets/js/landing.js",
    "assets/images/landing",
  ]) {
    assert.equal(existsSync(join(root, retiredPath)), false, `${retiredPath} is removed`);
  }
});

test("manifest icons and application cache-busting versions are consistent", () => {
  const manifest = JSON.parse(read("manifest.json"));
  assert.equal(manifest.start_url, "./");
  assert.equal(manifest.scope, "./");
  assert.equal(manifest.display, "standalone");
  for (const icon of manifest.icons) {
    const image = readFileSync(join(root, icon.src));
    assert.equal(image.toString("hex", 0, 8), "89504e470d0a1a0a");
    assert.equal(image.readUInt32BE(16), Number(icon.sizes.split("x")[0]));
    assert.equal(image.readUInt32BE(20), Number(icon.sizes.split("x")[1]));
  }

  const packageVersion = JSON.parse(read("package.json")).version;
  const appVersion = packageVersion.replace(/^4\.6\.0-/, "4.6");
  assert.match(read("sw.js"), new RegExp(`APP_VERSION = "${appVersion}"`));
  const versionedFiles = [
    "index.html",
    "login.html",
    "assets/css/app.css",
    "assets/js/core/app.js",
    "assets/js/core/login.js",
  ];
  for (const path of versionedFiles) {
    const source = read(path).replace(/\/\*[\s\S]*?\*\//g, "");
    const versions = Array.from(source.matchAll(/[?&]v=([^"'&)\s]+)/g), (match) => match[1]);
    assert.ok(versions.length > 0, `${path} has versioned URLs`);
    assert.ok(versions.every((version) => version === appVersion), `${path} uses ${appVersion}`);
  }
});
