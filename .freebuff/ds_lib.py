import json
import os

ROOT = "choryak-design-system"
DATA_FILE = ".freebuff/components.json"


def _load():
    if os.path.exists(DATA_FILE):
        with open(DATA_FILE, encoding="utf-8") as f:
            return json.load(f)
    return []


def save_component(meta):
    items = [item for item in _load() if item["name"] != meta["name"]]
    items.append(meta)
    with open(DATA_FILE, "w", encoding="utf-8") as f:
        json.dump(items, f, ensure_ascii=False, indent=2)


def _write(path, content):
    full = os.path.join(ROOT, path)
    os.makedirs(os.path.dirname(full), exist_ok=True)
    with open(full, "w", encoding="utf-8", newline="\n") as f:
        f.write(content.strip() + "\n")


def _tokens_table(tokens):
    if not tokens:
        return ""
    lines = [
        "| Token | Default | Purpose |",
        "|---|---|---|",
    ]
    for name, default, purpose in tokens:
        lines.append(f"| `{name}` | `{default}` | {purpose} |")
    return "\n".join(lines)


def build_readme(meta):
    name = meta["name"]
    title = meta["title"]
    desc = meta["desc"].strip()
    parts = [f"# {title}", "", desc, ""]

    parts += [
        "## Files",
        "",
        f"- `{name}.css` — base structure, states and local tokens.",
    ]
    if meta.get("variants"):
        parts.append(f"- `{name}.variants.css` — variants and sizes.")
    parts += [
        "- `example.html` — working HTML example.",
        "- `README.md` — this document.",
        "",
    ]
    parts += [
        "## Quick start",
        "",
        "```html",
        meta["example"].strip(),
        "```",
        "",
    ]

    if meta.get("classes"):
        parts += [
            "## Classes",
            "",
            "| Class | Role |",
            "|---|---|",
        ]
        for cls, role in meta["classes"]:
            parts.append(f"| `{cls}` | {role} |")
        parts.append("")

    if meta.get("variant_docs"):
        parts += [
            "## Variants",
            "",
            "| Class | Result |",
            "|---|---|",
        ]
        for cls, role in meta["variant_docs"]:
            parts.append(f"| `{cls}` | {role} |")
        parts.append("")

    if meta.get("size_docs"):
        parts += [
            "## Sizes",
            "",
            "| Class | Size |",
            "|---|---|",
        ]
        for cls, role in meta["size_docs"]:
            parts.append(f"| `{cls}` | {role} |")
        parts.append("")

    parts += ["## States", ""]
    for state in meta["states"]:
        parts.append(f"- {state}")
    parts.append("")

    if meta.get("responsive"):
        parts += ["## Responsive behavior", "", meta["responsive"].strip(), ""]

    parts += ["## Accessibility", ""]
    for item in meta["a11y"]:
        parts.append(f"- {item}")
    parts.append("")

    parts += ["## Customization", ""]
    if meta.get("tokens"):
        parts += [
            "Override these local custom properties on the component to change "
            "one instance. Override the global tokens in "
            "`foundations/themes/` to theme every instance.",
            "",
            _tokens_table(meta["tokens"]),
            "",
        ]
    else:
        parts += [
            "This component uses the global design tokens directly. Override "
            "them on `:root` or on a theme scope to customize it.",
            "",
        ]
    snippet = meta.get("css_snippet") or ""
    if snippet:
        parts += ["```css", snippet.strip(), "```", ""]

    parts += [
        "## Theming",
        "",
        "The component uses only semantic tokens such as "
        "`--ch-color-surface`, `--ch-color-text` and `--ch-color-primary`. "
        "It follows `data-ch-theme=\"light\"` and `data-ch-theme=\"dark\"` "
        "automatically. It also supports the legacy `data-theme` attribute "
        "used by Quarter27.",
        "",
    ]
    if meta.get("notes"):
        parts += ["## Usage notes", "", meta["notes"].strip(), ""]
    return "\n".join(parts)


def build_example(meta):
    name = meta["name"]
    title = meta["title"]
    return f"""<!doctype html>
<html lang="en" data-ch-theme="light">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Choryak Design System — {title}</title>
    <link rel="stylesheet" href="../../dist/choryak.css" />
  </head>
  <body>
    <main class="ch-container ch-container--narrow ch-py-8 ch-stack ch-stack--lg">
      <p class="ch-text-sm"><a href="../../playground/index.html">← Playground</a></p>
      <header class="ch-stack ch-stack--xs">
        <h1 class="ch-text-2xl ch-font-black">{title}</h1>
        <p class="ch-text-muted">{meta['desc'].strip()}</p>
      </header>
      {meta['example'].strip()}
    </main>
    {meta.get('example_script', '').strip()}
  </body>
</html>
"""


def write_component(meta):
    name = meta["name"]
    _write(f"components/{name}/{name}.css", meta["css"])
    if meta.get("variants"):
        _write(f"components/{name}/{name}.variants.css", meta["variants"])
    _write(f"components/{name}/README.md", build_readme(meta))
    _write(f"components/{name}/example.html", build_example(meta))
    save_component(meta)
    print(f"component: {name}")
