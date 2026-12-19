"""Refresh the static website's examples from their canonical repository files.

SPDX-License-Identifier: MIT
Run this optional maintenance script after changing an included example.
Serving the website itself requires no Python runtime or build step.
"""

from html import escape
import json
from pathlib import Path
import re

ROOT = Path(__file__).resolve().parents[1]
EXAMPLES = {
    "panel": {
        "file": "panel-typography-cleanup.vipertext",
        "task": "Remove typography while preserving a complete panel.",
        "reference": "Attach the source panel image to an image-editing model.",
        "check": "Inspect text removal, component count, framing and the opaque white background.",
    },
    "sprite": {
        "file": "isolated-audio-controller.vipertext",
        "task": "Create one complete audio controller as an isolated production asset.",
        "reference": "This text example describes the asset; attach references if your chosen workflow needs them.",
        "check": "Check for two knobs, one screen, a frontal view and a uniform opaque white background.",
    },
    "material": {
        "file": "material-targets-resolved.txt",
        "task": "Apply explicit material descriptions to separate named targets.",
        "reference": "Attach the source panel image for the material-editing operation.",
        "check": "Keep the titanium panel and frame separate from the gunmetal buttons and knobs.",
    },
}


def render_code(text):
    rendered = []
    for index, line in enumerate(text.removesuffix("\n").split("\n")):
        match = re.match(r"^(\s*)([^:#\n]+)(:)(.*)$", line)
        if match:
            token = "token-header" if index == 0 else "token-key"
            content = (
                escape(match[1])
                + f'<span class="{token}">{escape(match[2])}</span>'
                + escape(match[3] + match[4])
            )
        else:
            content = escape(line)
        rendered.append(f'<span class="code-line">{content}</span>')
    return '<code id="example-code">' + "".join(rendered) + "</code>"


def replace_region(page, name, content):
    pattern = re.compile(
        r"(<!-- " + re.escape(name) + r":start -->).*?(<!-- "
        + re.escape(name) + r":end -->)", re.DOTALL
    )
    if len(pattern.findall(page)) != 1:
        raise ValueError(f"Expected exactly one {name} region in docs/index.html")
    return pattern.sub(lambda match: match[1] + content + match[2], page)


def main():
    page_path = ROOT / "docs/index.html"
    page = page_path.read_text(encoding="utf-8")
    payload = {}
    for identifier, metadata in EXAMPLES.items():
        source = ROOT / "examples" / metadata["file"]
        payload[identifier] = {**metadata, "text": source.read_text(encoding="utf-8")}
    encoded = json.dumps(payload, ensure_ascii=True).replace("<", "\\u003c").replace(
        ">", "\\u003e"
    ).replace("&", "\\u0026")
    page = replace_region(page, "example-code", render_code(payload["panel"]["text"]))
    page = replace_region(
        page, "example-data", '<script type="application/json" id="example-data">'
        + encoded + "</script>"
    )
    for metadata in EXAMPLES.values():
        target = ROOT / "docs/assets/examples" / metadata["file"]
        target.parent.mkdir(parents=True, exist_ok=True)
        target.write_bytes((ROOT / "examples" / metadata["file"]).read_bytes())
    page_path.write_bytes(page.encode("utf-8"))
    print(f"Updated {len(payload)} website examples; canonical examples unchanged.")


if __name__ == "__main__":
    main()
