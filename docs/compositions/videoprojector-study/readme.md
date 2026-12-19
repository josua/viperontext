# One object. Every angle.

[Open the object study](https://josua.github.io/viperontext/compositions/videoprojector-study/).

A static, interactive presentation of the supplied `videoprojector-set` images.
Its light industrial-design layout is distinct from the narrative compositions.
It includes eight selectable reference views, paper/graphite/grid viewing
surfaces, a transparent exploded illustration, an eight-view contact sheet,
the recorded ComfyUI capture and default-open instruction panels.

Images are centered without upscaling. The inspector supports fit-to-window,
native-pixel reading, scrolling, image downloads, keyboard closing and focus
restoration. Themes and viewing surfaces are stored locally. The page has a
print layout, uses no external fonts or dependencies and makes no model calls.

Serve the repository's `docs/` directory over HTTP. No build, account, API key
or local model server is needed.

## The supplied material

The eight reference images are 2048 × 2048 transparent PNGs in the source set.
Their web delivery copies preserve dimensions and alpha and use WebP quality
92. The exploded and contact-sheet previews are reduced without upscaling.
The three user-selected PNGs are also included unchanged for inspection and
download. [asset-provenance.json](asset-provenance.json) records the source
filenames, original and delivery hashes, dimensions and conversion operations.

The contact sheet actually measures 4096 × 2048, with four columns and two
rows containing eight views. Its original filename and sidecar say `4x4`;
the presentation follows the image dimensions and occupied cells.

## Workflow evidence and instruction adaptation

The graph embedded in the supplied untouched output PNG was inspected without
executing it. It contains eight `LoadImage` nodes, eight `ResizeImageMaskNode`
nodes, one shared integer, one `GPTImageEdit` node and one `SaveImage` node:
19 nodes and 25 links. The shared input sets the reference longer dimension
to 1024 pixels. This linked value overrides the inactive 512 widget displays.
The recorded output is 1024 × 1024; the supplied transparent presentation is
2048 × 2048. The original graph and its full configuration are not published.

The recorded load filenames include ComfyUI duplicate suffixes. The gallery
presents the supplied views from the same collection; the graph does not
provide per-input pixel hashes establishing exact input-file identity.
[workflow-evidence.json](workflow-evidence.json) records the inspected facts
and selected exact prompt excerpts. The model name is a recorded label, not
a statement of current provider availability.

The graph uses a direct natural-language prompt. The
[public VIPERTEXT pattern](../../../examples/product-exploded-view.vipertext)
is an editorial adaptation: it separates the exploded-view task, reference
identity and square-framing constraints. It clarifies deliberate part
separation and keeps the distinction between an illustrative interior and
verified engineering. No image was generated to validate the adaptation.

## Rights

Images © Philippe Jos / Retromatics. All rights reserved.
The supplied reference views, exploded illustration, contact sheet, workflow
capture and their web copies are excluded from the repository's CC BY 4.0 and
MIT grants. The notice is displayed in the page footer and image inspector and
is retained when printing the study. Third-party interfaces and quoted material
within images retain their respective rights.

Editorial text: CC BY 4.0, ViperOnText contributors.
Reusable HTML, CSS, JavaScript and instruction examples: MIT.
JMGO marks remain their owners' property. The illustration is not verified
CAD, a parts inventory or a manufacturer's service guide. See the
[repository license scope](../../../license.md).
