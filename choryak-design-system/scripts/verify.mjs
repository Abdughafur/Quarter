#!/usr/bin/env node
/* Choryak Design System — verification script (no dependencies)
   Checks structure, naming, tokens, docs, examples, playground and dist. */

import { readFile, readdir, stat } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { execFileSync } from "node:child_process";
import { gzipSync } from "node:zlib";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const errors = [];
const passed = [];

function check(condition, message) {
  if (condition) passed.push(message);
  else errors.push(message);
}

async function exists(path) {
  try {
    await stat(join(ROOT, path));
    return true;
  } catch {
    return false;
  }
}

async function read(path) {
  return readFile(join(ROOT, path), "utf8");
}

const COMPONENTS = [
  "button", "input", "textarea", "select", "checkbox", "radio", "switch",
  "card", "badge", "avatar", "modal", "dialog", "dropdown", "tooltip",
  "tabs", "accordion", "toast", "alert", "progress", "skeleton", "spinner",
  "table", "pagination", "navigation", "breadcrumb", "sidebar", "navbar",
  "calendar", "date-picker", "empty-state",
];
const LAYOUT = ["container", "stack", "cluster", "grid", "divider"];
const PATTERNS = ["forms", "settings", "page-header", "empty-pages", "confirmation"];
const DOCS = [
  "getting-started.md", "installation.md", "architecture.md",
  "design-tokens.md", "theming.md", "accessibility.md", "customization.md",
  "contributing.md",
];

// ---------------------------------------------------------------- structure
const required = [
  "package.json", "README.md", "LICENSE", "index.css",
  "foundations/index.css", "foundations/tokens/index.css",
  "foundations/themes/index.css", "foundations/base/index.css",
  "layout/index.css", "components/index.css", "patterns/index.css",
  "utilities/index.css",
  "playground/index.html", "playground/playground.css", "playground/playground.js",
  "dist/choryak.css", "dist/choryak.min.css", "dist/foundations.css",
  "dist/layout.css", "dist/components.css", "dist/patterns.css",
  "dist/utilities.css",
];
for (const token of ["colors", "typography", "spacing", "radius", "shadows", "motion"]) {
  required.push(`foundations/tokens/${token}.css`);
}
for (const theme of ["light", "dark"]) required.push(`foundations/themes/${theme}.css`);
for (const base of ["reset", "global", "accessibility"]) required.push(`foundations/base/${base}.css`);
for (const util of ["display", "spacing", "typography", "colors"]) required.push(`utilities/${util}.css`);
for (const doc of DOCS) required.push(`documentation/${doc}`);
for (const path of required) {
  check(await exists(path), `exists: ${path}`);
}

// ---------------------------------------------------------------- components
let cssFiles = [];
for (const name of COMPONENTS) {
  const base = `components/${name}/${name}.css`;
  const readme = `components/${name}/README.md`;
  const example = `components/${name}/example.html`;
  check(await exists(base), `component css: ${name}`);
  check(await exists(readme), `component readme: ${name}`);
  check(await exists(example), `component example: ${name}`);
  check(await exists(`dist/components/${name}.css`), `dist component: ${name}`);
  cssFiles.push(base);
  if (await exists(`components/${name}/${name}.variants.css`)) {
    cssFiles.push(`components/${name}/${name}.variants.css`);
  }
  if ((await exists(readme)) && (await exists(example))) {
    const md = await read(readme);
    const html = await read(example);
    for (const heading of ["## Files", "## Quick start", "## States", "## Accessibility", "## Customization", "## Theming"]) {
      check(md.includes(heading), `${name} README has ${heading}`);
    }
    check(html.includes("../../dist/choryak.css"), `${name} example loads dist/choryak.css`);
    check(/<html[^>]+data-ch-theme=/.test(html), `${name} example has a theme attribute`);
  }
}
for (const name of LAYOUT) {
  check(await exists(`layout/${name}/${name}.css`), `layout css: ${name}`);
  check(await exists(`layout/${name}/README.md`), `layout readme: ${name}`);
  check(await exists(`layout/${name}/example.html`), `layout example: ${name}`);
  cssFiles.push(`layout/${name}/${name}.css`);
}
for (const name of PATTERNS) {
  check(await exists(`patterns/${name}/${name}.css`), `pattern css: ${name}`);
  check(await exists(`patterns/${name}/README.md`), `pattern readme: ${name}`);
  check(await exists(`patterns/${name}/example.html`), `pattern example: ${name}`);
  cssFiles.push(`patterns/${name}/${name}.css`);
}
for (const base of ["reset", "global", "accessibility"]) cssFiles.push(`foundations/base/${base}.css`);
const tokensFiles = ["colors", "typography", "spacing", "radius", "shadows", "motion"].map(
  (name) => `foundations/tokens/${name}.css`,
);
const themeFiles = ["light", "dark"].map((name) => `foundations/themes/${name}.css`);
for (const util of ["display", "spacing", "typography", "colors"]) cssFiles.push(`utilities/${util}.css`);
cssFiles = [...tokensFiles, ...themeFiles, ...cssFiles];

// ---------------------------------------------------------------- css checks
let allCss = "";
const definitions = new Set();
const usages = [];
for (const file of cssFiles) {
  if (!(await exists(file))) continue;
  const css = await read(file);
  allCss += `\n${css}`;
  const plain = css
    .replace(/\/\*[\s\S]*?\*\//g, "")
    .replace(/"(?:[^"\\]|\\.)*"/g, '""')
    .replace(/'(?:[^'\\]|\\.)*'/g, "''");
  const opens = (plain.match(/{/g) || []).length;
  const closes = (plain.match(/}/g) || []).length;
  check(opens === closes, `braces balanced: ${file} (${opens}/${closes})`);
  check(!plain.includes("!important") || file === "foundations/base/accessibility.css",
    `no !important outside accessibility.css: ${file}`);
  for (const match of plain.matchAll(/\.(-?[A-Za-z_][A-Za-z0-9_-]*)/g)) {
    const cls = match[1];
    if (!cls.startsWith("ch-")) {
      // Ignore decimal-like values and known non-class tokens
      check(false, `class namespace: ${file} uses .${cls}`);
    }
  }
  for (const match of css.matchAll(/(--ch-[a-z0-9-]+)\s*:/g)) definitions.add(match[1]);
  for (const match of css.matchAll(/var\((--ch-[a-z0-9-]+)/g)) usages.push({ file, name: match[1] });
  if (file.startsWith("components/")) {
    check(css.includes("var(--ch-"), `component uses design tokens: ${file}`);
  }
}
const lightDefs = new Set(
  [...(await read("foundations/themes/light.css")).matchAll(/(--ch-[a-z0-9-]+)\s*:/g)].map((m) => m[1]),
);
const darkDefs = new Set(
  [...(await read("foundations/themes/dark.css")).matchAll(/(--ch-[a-z0-9-]+)\s*:/g)].map((m) => m[1]),
);
for (const name of lightDefs) {
  if (name.startsWith("--ch-color-") && name !== "--ch-color-brand" && name !== "--ch-color-brand-strong" && name !== "--ch-color-brand-accent") {
    check(darkDefs.has(name), `dark theme defines ${name}`);
  }
}
const missingVars = new Set();
for (const use of usages) {
  if (!definitions.has(use.name)) missingVars.add(`${use.file}: ${use.name}`);
}
check(missingVars.size === 0, `all var(--ch-*) usages are defined (${missingVars.size} missing)`);
for (const missing of missingVars) errors.push(`  undefined token: ${missing}`);

// ---------------------------------------------------------------- docs
for (const doc of DOCS) {
  if (!(await exists(`documentation/${doc}`))) continue;
  const text = await read(`documentation/${doc}`);
  check(text.length > 300, `documentation has content: ${doc}`);
  check(/^# /m.test(text), `documentation has a title: ${doc}`);
}

// ---------------------------------------------------------------- examples
const exampleDirs = ["examples/html", "examples/components", "examples/themes"];
for (const dir of exampleDirs) {
  let files = [];
  try {
    files = (await readdir(join(ROOT, dir))).filter((file) => file.endsWith(".html"));
  } catch {
    files = [];
  }
  check(files.length > 0, `examples exist in ${dir}`);
  for (const file of files) {
    const html = await read(`${dir}/${file}`);
    check(html.includes("../../dist/choryak.css"), `${dir}/${file} loads dist/choryak.css`);
    check(html.includes("data-ch-theme"), `${dir}/${file} has a theme attribute`);
  }
}
for (const file of ["light.html", "dark.html", "custom.html"]) {
  check(await exists(`examples/themes/${file}`), `theme example: ${file}`);
}

// ---------------------------------------------------------------- playground
const playground = await read("playground/index.html");
check(playground.includes("../dist/choryak.css"), "playground loads dist/choryak.css");
check(playground.includes("playground.js"), "playground loads playground.js");
check(playground.includes("playground.css"), "playground loads playground.css");
for (const name of COMPONENTS) {
  check(playground.includes(`id="component-${name}"`), `playground section: ${name}`);
}
for (const token of ["Copy HTML", "Copy CSS", "light", "dark", "customize"]) {
  check(playground.toLowerCase().includes(token.toLowerCase()), `playground has: ${token}`);
}

// ---------------------------------------------------------------- package
const pkg = JSON.parse(await read("package.json"));
check(pkg.name === "choryak-design-system", "package name");
check(!pkg.dependencies && !pkg.devDependencies, "package has no dependencies");
check(pkg.style === "dist/choryak.css", "package style entry");
for (const [key, target] of Object.entries(pkg.exports || {})) {
  if (target.includes("*")) continue;
  check(await exists(target.replace(/^\.\//, "")), `package export ${key} -> ${target}`);
}

// ---------------------------------------------------------------- dist
try {
  const result = execFileSync(process.execPath, [join(ROOT, "scripts/build.mjs"), "--check"], {
    encoding: "utf8",
  });
  check(true, `dist check: ${result.trim()}`);
} catch (error) {
  check(false, "dist matches source (run npm run build)");
  errors.push(String(error.stdout || error.message).trim());
}

// ---------------------------------------------------------------- report
const distCss = await read("dist/choryak.css");
const distMin = await read("dist/choryak.min.css");
const gzip = gzipSync(Buffer.from(distMin)).length;
console.log(`Choryak Design System — verify`);
console.log(`  components: ${COMPONENTS.length}`);
console.log(`  patterns: ${PATTERNS.length}`);
console.log(`  layout primitives: ${LAYOUT.length}`);
console.log(`  source css files: ${cssFiles.length}`);
console.log(`  dist/choryak.css: ${(Buffer.byteLength(distCss) / 1024).toFixed(1)} KB`);
console.log(`  dist/choryak.min.css: ${(Buffer.byteLength(distMin) / 1024).toFixed(1)} KB (${(gzip / 1024).toFixed(1)} KB gzip)`);
console.log(`  checks passed: ${passed.length}`);
if (errors.length) {
  console.error(`\nFAILED (${errors.length}):`);
  for (const error of errors.slice(0, 60)) console.error(`  - ${error}`);
  process.exit(1);
}
console.log("ALL CHECKS PASSED");
