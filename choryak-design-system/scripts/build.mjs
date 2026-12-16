#!/usr/bin/env node
/* Choryak Design System — build script
   Concatenates source CSS into dist/ files. No dependencies. */

import { mkdir, readFile, writeFile, readdir } from "node:fs/promises";
import { dirname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const VERSION = JSON.parse(
  await readFile(join(ROOT, "package.json"), "utf8"),
).version;

const TOKENS = ["colors", "typography", "spacing", "radius", "shadows", "motion"];
const THEMES = ["light", "dark"];
const BASE = ["reset", "global", "accessibility"];
const LAYOUT = ["container", "stack", "cluster", "grid", "divider"];
const COMPONENTS = [
  "button", "input", "textarea", "select", "checkbox", "radio", "switch",
  "card", "badge", "avatar", "modal", "dialog", "dropdown", "tooltip",
  "tabs", "accordion", "toast", "alert", "progress", "skeleton", "spinner",
  "table", "pagination", "navigation", "breadcrumb", "sidebar", "navbar",
  "calendar", "date-picker", "empty-state",
];
const COMPONENT_REQUIRES = {
  "date-picker": ["calendar"],
};
const PATTERNS = ["forms", "settings", "page-header", "empty-pages", "confirmation"];
const UTILITIES = ["display", "spacing", "typography", "colors"];

async function readCss(path) {
  return (await readFile(join(ROOT, path), "utf8")).trim();
}

async function exists(path) {
  try {
    await readFile(join(ROOT, path));
    return true;
  } catch {
    return false;
  }
}

async function section(title, paths) {
  const chunks = [];
  for (const path of paths) {
    const css = await readCss(path);
    chunks.push(`/* ---- ${title}: ${relative("choryak-design-system", path)} ---- */\n${css}`);
  }
  return chunks.join("\n\n");
}

async function componentBlock(name) {
  const parts = [];
  const deps = COMPONENT_REQUIRES[name] || [];
  for (const dep of deps) {
    parts.push(await componentBlock(dep));
  }
  parts.push(`/* ---- Component: ${name} ---- */`);
  parts.push(await readCss(`components/${name}/${name}.css`));
  if (await exists(`components/${name}/${name}.variants.css`)) {
    parts.push(await readCss(`components/${name}/${name}.variants.css`));
  }
  return parts.join("\n\n");
}

async function buildSections() {
  const tokens = await section(
    "Tokens",
    TOKENS.map((name) => `foundations/tokens/${name}.css`),
  );
  const themes = await section(
    "Themes",
    THEMES.map((name) => `foundations/themes/${name}.css`),
  );
  const base = await section(
    "Base",
    BASE.map((name) => `foundations/base/${name}.css`),
  );
  const layout = await section(
    "Layout",
    LAYOUT.map((name) => `layout/${name}/${name}.css`),
  );
  const components = [];
  for (const name of COMPONENTS) {
    components.push(await componentBlock(name));
  }
  const patterns = await section(
    "Patterns",
    PATTERNS.map((name) => `patterns/${name}/${name}.css`),
  );
  const utilities = await section(
    "Utilities",
    UTILITIES.map((name) => `utilities/${name}.css`),
  );
  return {
    foundations: [tokens, themes, base].join("\n\n"),
    layout,
    components: components.join("\n\n"),
    patterns,
    utilities,
  };
}

function banner(label) {
  return `/*! Choryak Design System v${VERSION} — ${label}\n * MIT License · https://github.com/Abdughafur/Quarter\n * Generated file. Edit the source files and run "npm run build". */\n`;
}

function minifyCss(input) {
  let output = "";
  let quote = null;
  let i = 0;
  while (i < input.length) {
    const char = input[i];
    const next = input[i + 1];
    if (quote) {
      output += char;
      if (char === "\\") {
        output += next ?? "";
        i += 2;
        continue;
      }
      if (char === quote) quote = null;
      i += 1;
      continue;
    }
    if (char === '"' || char === "'") {
      quote = char;
      output += char;
      i += 1;
      continue;
    }
    if (char === "/" && next === "*") {
      const end = input.indexOf("*/", i + 2);
      i = end === -1 ? input.length : end + 2;
      continue;
    }
    if (/\s/.test(char)) {
      output += " ";
      while (i + 1 < input.length && /\s/.test(input[i + 1])) i += 1;
      i += 1;
      continue;
    }
    output += char;
    i += 1;
  }
  return output
    .replace(/\s*([{};,])\s*/g, "$1")
    .replace(/:\s+/g, ":")
    .replace(/\s*>\s*/g, ">")
    .replace(/\s+/g, " ")
    .replace(/;}/g, "}")
    .trim();
}

const sections = await buildSections();
const all = [
  sections.foundations,
  sections.layout,
  sections.components,
  sections.patterns,
  sections.utilities,
].join("\n\n");

const outputs = new Map();
outputs.set(
  "dist/choryak.css",
  `${banner("complete design system")}\n${all}\n`,
);
outputs.set(
  "dist/choryak.min.css",
  `${banner("complete design system (minified)")}${minifyCss(all)}\n`,
);
outputs.set(
  "dist/foundations.css",
  `${banner("foundations: tokens, themes and base")}\n${sections.foundations}\n`,
);
outputs.set(
  "dist/layout.css",
  `${banner("layout primitives")}\n${sections.layout}\n`,
);
outputs.set(
  "dist/components.css",
  `${banner("components")}\n${sections.components}\n`,
);
outputs.set(
  "dist/patterns.css",
  `${banner("patterns")}\n${sections.patterns}\n`,
);
outputs.set(
  "dist/utilities.css",
  `${banner("utilities")}\n${sections.utilities}\n`,
);
for (const name of COMPONENTS) {
  outputs.set(
    `dist/components/${name}.css`,
    `${banner(`component: ${name}`)}\n${await componentBlock(name)}\n`,
  );
}

const check = process.argv.includes("--check");
let stale = [];
if (check) {
  for (const [path, content] of outputs) {
    let current = null;
    try {
      current = await readFile(join(ROOT, path), "utf8");
    } catch {
      current = null;
    }
    if (current !== content) stale.push(path);
  }
  if (stale.length) {
    console.error("Dist is out of date. Run: node scripts/build.mjs");
    for (const path of stale) console.error(`  - ${path}`);
    process.exit(1);
  }
  console.log(`dist is up to date (${outputs.size} files)`);
  process.exit(0);
}

for (const [path, content] of outputs) {
  const full = join(ROOT, path);
  await mkdir(dirname(full), { recursive: true });
  await writeFile(full, content, "utf8");
}
const distComponents = (await readdir(join(ROOT, "dist/components"))).filter(
  (file) => file.endsWith(".css"),
);
console.log(
  `built ${outputs.size} files (${distComponents.length} component bundles)`,
);
for (const path of ["dist/choryak.css", "dist/choryak.min.css"]) {
  const content = outputs.get(path);
  console.log(`  ${path}: ${(Buffer.byteLength(content) / 1024).toFixed(1)} KB`);
}
