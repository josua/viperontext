"""Refresh the static website's examples from their canonical repository files.

SPDX-License-Identifier: MIT
Run this optional maintenance script after changing an included example.
Serving the website itself requires no Python runtime or build step.
"""

from html import escape
import hashlib
import json
from pathlib import Path
import re

ROOT = Path(__file__).resolve().parents[1]
EXAMPLES = {
    "vfx": {
        "label": "Visual effects",
        "file": "controlled-vfx-scene.vipertext",
        "task": "Build a coherent storm and fire event without losing the source scene.",
        "reference": "Attach an environment image with existing damaged structures.",
        "check": "Inspect composition, effect sources, wind direction, surface detail and subject readability.",
    },
    "village": {
        "label": "World expansion",
        "file": "castle-to-village.vipertext",
        "task": "Create a complementary village view belonging to the source castle world.",
        "reference": "Attach the castle scene establishing architecture, terrain, weather and visual identity.",
        "check": "Look for shared architectural ancestry, spatial connections, a recognizable castle and coherent effects.",
    },
    "character": {
        "label": "Character identity",
        "file": "balthazar-gorgath.vipertext",
        "task": "Create Balthazar Gorgath key art from a detailed reusable character brief.",
        "reference": "The file includes the character identity. Attach existing design references when available.",
        "check": "Inspect the human face, rounded work armor, heavy boots, burial maul and complete silhouette.",
    },
    "restyle": {
        "label": "Graphic edit chain",
        "file": "retro-city-restyle.vipertext",
        "task": "Restyle an urban artwork while retaining its protagonist, camera and scene. This is pass 2 of the documented chain.",
        "reference": "Attach the accepted preparation image; optional style and typography references remain separate aids.",
        "check": "Keep dark materials distinct from blue/magenta light and preserve signs, identity and architecture.",
    },
    "turnaround": {
        "label": "Eight-view toolkit",
        "file": "orthographic-character-turnaround.vipertext",
        "task": "Request one anatomical right profile using a camera block and T-pose constraints.",
        "reference": "Attach character design references. The guide provides eight camera blocks for separate requests.",
        "check": "Inspect visible anatomical side, scale, asymmetric equipment, pose and joint clearance.",
    },
    "panel": {
        "label": "Panel cleanup",
        "file": "panel-typography-cleanup.vipertext",
        "task": "Remove typography while preserving a complete panel.",
        "reference": "Attach the source panel image to an image-editing model.",
        "check": "Inspect text removal, component count, framing and the opaque white background.",
    },
    "sprite": {
        "label": "Sprite production",
        "file": "isolated-audio-controller.vipertext",
        "task": "Create one complete audio controller as an isolated production asset.",
        "reference": "This text example describes the asset; attach references if your chosen workflow needs them.",
        "check": "Check for two knobs, one screen, a frontal view and a uniform opaque white background.",
    },
    "material": {
        "label": "Material targets",
        "file": "material-targets-resolved.txt",
        "task": "Apply explicit material descriptions to separate named targets.",
        "reference": "Attach the source panel image for the material-editing operation.",
        "check": "Keep the titanium panel and frame separate from the gunmetal buttons and knobs.",
    },
}

EXTRA_DOWNLOADS = ("product-exploded-view.vipertext",)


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
    first_id = next(iter(payload))
    first = payload[first_id]
    page = replace_region(page, "example-code", render_code(first["text"]))
    buttons = []
    for identifier, metadata in EXAMPLES.items():
        active = identifier == first_id
        buttons.append(
            f'<button id="tab-{identifier}" type="button" role="tab" '
            f'aria-selected="{str(active).lower()}" aria-controls="example-panel" '
            f'data-example="{identifier}"' + ('' if active else ' tabindex="-1"')
            + f'>{escape(metadata["label"])}</button>'
        )
    page = re.sub(
        r'(<div class="example-tabs"[^>]*>).*?(</div>)',
        lambda match: match[1] + "\n              "
        + "\n              ".join(buttons) + "\n            " + match[2],
        page, count=1, flags=re.DOTALL,
    )
    for name in ("task", "reference", "check", "filename"):
        value = first["file"] if name == "filename" else first[name]
        page = re.sub(
            r'(<(?:dd|span) id="example-' + name + r'">).*?(</(?:dd|span)>)',
            lambda match: match[1] + escape(value) + match[2], page, count=1,
        )
    page = re.sub(r'(id="example-panel" role="tabpanel" aria-labelledby=")[^"]+',
                  lambda match: match[1] + "tab-" + first_id, page, count=1)
    page = re.sub(r'(id="example-download" href=")[^"]+(" download=")[^"]+',
                  lambda match: match[1] + "assets/examples/" + first["file"]
                  + match[2] + first["file"], page, count=1)
    page = replace_region(
        page, "example-data", '<script type="application/json" id="example-data">'
        + encoded + "</script>"
    )
    for filename in [metadata["file"] for metadata in EXAMPLES.values()] + list(EXTRA_DOWNLOADS):
        target = ROOT / "docs/assets/examples" / filename
        target.parent.mkdir(parents=True, exist_ok=True)
        target.write_bytes((ROOT / "examples" / filename).read_bytes())
    for asset in ("site.css", "site.js"):
        version = hashlib.sha256((ROOT / "docs/assets" / asset).read_bytes()).hexdigest()[:12]
        page = re.sub(
            r'((?:href|src)="assets/' + re.escape(asset) + r')(?:\?[^"\s]*)?(?=")',
            lambda match: match[1] + "?v=" + version, page,
        )
    page_path.write_bytes(page.encode("utf-8"))
    print(f"Updated {len(payload)} website examples; canonical examples unchanged.")


if __name__ == "__main__":
    main()
