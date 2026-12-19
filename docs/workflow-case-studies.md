# Concrete ComfyUI workflow studies

These studies connect the language documentation to existing saved workflows,
inspected on **December 18, 2026**, with a graphics-focused review extended on
**December 19, 2026**. They describe stored instructions, node
types, and connections. No graph was submitted and no new provider image
generation was performed for this audit.

The original workflow exports remain outside this repository. They depend on
custom nodes, reference images, and installation-specific configuration. The
[evidence record](workflow-evidence.json) contains their source filenames,
SHA-256 hashes, node counts, selected connections, and expression checks.
It contains no reference-image data or complete provider configuration.

## Follow the process in screenshots

The Citadels composition now includes an [illustrated ComfyUI walkthrough](https://josua.github.io/viperontext/compositions/citadels-of-the-storm/#workflows).
It connects the instruction blocks to analysis, assembly, model input and visual
results. The studies follow the codex columns, with their panels open by default.
Captures are centered without upscaling and can also be opened in the image viewer
and read at native pixel size.

The castle-to-village capture comes from the UI graph embedded in the original
PNG corresponding to `assets/village.jpg` in that composition. The embedded
graph has 41 root nodes and four subgraph definitions. It is an earlier stored
configuration, distinct from the corrected saved workflow counted below.
The graph was reopened in ComfyUI and its viewport reframed; no new render was
queued. Task 667, continuity 669, Balthazar identity 670 and detail 677 feed the
visible assembler. The embedded configuration is not a per-node execution trace.

Ten user-selected screenshots put the goblin and orc-goblin in the foreground:
artwork and graphic variants, A/T-pose and camera blocks, target-state VRPL
analysis, a profile image workflow, Meshy image-to-3D and multi-image-to-3D,
PBR retexturing, texture outputs and GLB mesh inspections in Windows 3D Viewer.
The image studies were captured on August 17, 2026; the graphic-variation and
3D studies were captured on August 10. These related studies do not establish
one uninterrupted execution across dates. The recorded mesh counters belong
to the supplied viewer screenshots; the original GLB files were not re-inspected.

The five earlier character captures remain in a supplementary reference panel:
image-to-VRPL analysis, a target-model adapter, isometric graphic variations,
orthographic views and a dragon knight wireframe render study. All captures
retain the recorded settings and labels. These examples do not establish the
generation history of every artwork in the composition. The [capture evidence](compositions/citadels-of-the-storm/workflow-illustrations.json)
records sources, dates, screenshot hashes and the original village PNG association.

## The selected workflows

| Saved workflow | Root nodes | Stored subgraph definitions | Nodes including definitions | Main pattern |
| --- | ---: | ---: | ---: | --- |
| `Music Frame Workflow.json` | 74 | 0 | 74 | Modular image-editing instructions, palettes, adapters, and guards. |
| `3D Isometric Workflow V2.9 Compact Prompts and Names.json` | 69 | 35 | 587 | Render, spatial-support, detail, and material selections. |
| `3D Orthographic Character Multi Views Generation Workflow - Camera Fix.json` | 42 | 3 | 61 | Select one of eight camera instruction blocks while preserving character design. |
| `Multi Models Edit Chain Workflow.json` | 63 | 10 | 238 | Shared prompt preparation and optional model-processing branches. |
| `Multi Models Edit Chain Castle To Village Workflow - Corrected.json` | 39 | 5 | 111 | Environment expansion, continuity, source-bound effects and Balthazar Gorgath's identity. |
| `Retro Cyber City Filter Robot Transform Workflow.json` | 44 | 0 | 44 | Multiple image transformation stages with typography and reporting instructions. |
| `Grok Panel Workflow.json` | 25 | 1 | 26 | Layer extraction, typography removal, panel reconstruction, and constrained output. |

Subgraph definitions are counted once as stored definitions. They are not
expanded per instance, and their presence does not establish that every
branch is reachable or enabled. These numbers must not be interpreted as
model-call counts. Node IDs below are local to the stated graph or subgraph.

## Music Frame: compose instructions for several editing stages

This graph contains six `MFDIGETextBlock` nodes, 28 plug-in file loaders,
two palette-prefix nodes, and four **legacy** `MFDIGEPromptAssembler` nodes.
It also contains four prompt-debug savers, four target-model adapters, and
four prompt guards.

The text describes distinct jobs: source-preserving cleanup, a main visual
transformation, and finishing constraints such as typography preservation
and an accompanying technical report. These are instructions to the model,
not independent image-analysis guarantees.

One stored path is:

```mermaid
flowchart LR
  B[Base text and plug-ins] --> A[Assembler 164]
  A --> C[Target-model adapter 264]
  C --> G[Prompt guard 265]
  G --> M[GPT Image Edit node 106]
  A --> D[Prompt debug saver 206]
```

Another branch connects assembler 165 to adapter 267, guard 268, and
`GeminiImageEditExtended` 107. These connections demonstrate modular prompt
preparation and a distinct adapter/guard stage. They do not establish which
model the operator ran most recently.

The legacy assembler must not be assigned the separately tested V2 contract.
The [integration reference](integrations.md) identifies which behaviors were
verified specifically for V2.

## Isometric characters: select rules before assembling text

The isometric file stores 28 text blocks, ten V2 assemblers, one legacy
assembler, two Boolean branches, 21 fixed expression switches, and five
dynamic expression switches, counting its subgraph definitions.

Inside `Plug-ins Assembler - Render Settings V2.7`, dynamic switch 815 selects
among Shaded, Flat, Albedo, Occlusion, Xray, Wireframe, and Depth. Fixed switch
825 selects spatial-support cases including No Support, Contact Plane, and
Terrain Tile. Material subgraphs include family selection for Metals,
Polymers and resins, Glass, Wood, and other material groups.

The graph also stores actual VIPERTEXT 0.2 rules. Examples include keeping
microdetail attached to physical surfaces and containing an entire isometric
terrain tile inside the image. This is a concrete use of reusable rules
alongside the subject description supplied in VRPL.

The selection mechanism is executable graph logic. The selected prose is
still interpreted by an image model. A selector named Albedo or Depth does
not certify that its generated image is a physically correct map.

The repository includes reviewed [render cases](../examples/render-case-config.json)
and a focused [material-family example](../examples/material-family-case-config.json).
They are node-configuration fragments, not complete workflow exports.

## Orthographic views: isolate the camera instruction

The orthographic file stores 15 text blocks, four V2 assemblers, one legacy
assembler, and a dynamic expression switch. Root switch 942 has eight cases:

| Camera azimuth | Selector value |
| --- | --- |
| 0 degrees | `0° Front View` |
| 45 degrees | `45° Front Left View` |
| 90 degrees | `90° Anatomical Left View` |
| 135 degrees | `135° Back Left View` |
| 180 degrees | `180° Rear Back View` |
| 225 degrees | `225° Back Right View` |
| 270 degrees | `270° Anatomical Right View` |
| 315 degrees | `315° Font Right View` |

For example, right-profile text block 949 explicitly asks for the character's
anatomical right side, with nose and toes toward image-right. It treats the
azimuth as an absolute camera position and asks the model to preserve
asymmetric costume details rather than horizontally flip a reference.

This addresses an instruction ambiguity: the graph can select distinct left
and right text. It does not make an image-generation node a geometric camera
renderer. The resulting side, silhouette, asymmetric details, and pose still
need inspection. Passing the selector-expression checks does not prove that
a historical right-profile image has the correct orientation.

The saved selector has a `Font` typo in its 315-degree string; match that
literal value when operating this graph. The public
[eight camera modules](graphics-examples.md#eight-camera-blocks-one-view-per-request)
use normalized English names. The complete
[turnaround example](../examples/orthographic-character-turnaround.vipertext)
combines the 270-degree view with adapted T-pose rules from node 1006. A
separate Boolean selection in the source chooses T-pose or A-pose; both pose
instructions should not be active in the same request.

## Multi-model editing: conditional processing branches

The multi-model file stores 26 text blocks, nine V2 assemblers, two legacy
assemblers, seven Boolean gates, one fixed expression switch, and one dynamic
expression switch, including subgraph definitions.

The saved graph includes GPT Image, Gemini, Grok, Flux, and Stable Diffusion
processing components. Some branches are disabled or bypassed in the saved
configuration. Their presence does not imply that every model runs in one
submission.

This case illustrates two independent mechanisms: reusable text preparation
and host-controlled routing. Boolean gates can suppress a node's own lazy
dependency when disabled; other graph consumers still determine whether the
same upstream work is needed elsewhere.

The December 19 review also inspected the instruction bodies in
`Image Analyzer To VRPL Generator & Plug-ins Assembler`: VFX node 802,
Surface Bound Detail Control 803 and Detail Distribution Control 804.
Node 802 has a linked `enabled` input, so its saved checkbox alone does not
establish effective activation. These blocks motivate the
[controlled VFX example](../examples/controlled-vfx-scene.vipertext), whose
chosen event is deliberately narrower than the saved list of possible effects.

## Castle to village: world continuity and character identity

The corrected file contains 39 root nodes and five stored subgraph definitions,
111 nodes in total. It stores ten MF-DIGE text blocks, four legacy assemblers
and four target-model adapters. Optional or bypassed branches are present.

Inside `Image Analyzer To VRPL Generator & Plug-ins Assembler`, the relevant
text nodes are:

| Node | Instruction role |
| --- | --- |
| 667 | Expand a source castle world into a complementary village view. |
| 669 | Preserve architectural ancestry, material identity, terrain, weather and effects. |
| 678 | Keep fine detail surface-bound and effects attached to coherent sources. |
| 592 | State a broad VFX goal. |
| 677 | Control detail distribution; its display title says Continuity but its body is Detail Distribution Control. |
| 670 | Define Balthazar Gorgath as one reusable character asset. |

These feed the legacy prompt assembly inside that subgraph, rather than
being separate image calls. The graph also includes image analysis and VRPL
reconstruction stages. Saved text buffers include a village/dragon scene and
a Balthazar scene; their presence does not establish a successful historical run.

The [castle-to-village example](../examples/castle-to-village.vipertext)
extracts the task, continuity and surface-detail bodies. The
[Balthazar example](../examples/balthazar-gorgath.vipertext) wraps the detailed
identity in a complete key-art task. The identity includes working armor,
rounded boots, a visible human face, a burial maul and a personal narrative,
rather than a generic fantasy-character description.

The saved VFX header uses `type: goal`, while the canonical documented block
vocabulary uses task/plug-in roles for this case. Public examples normalize
that role to `type: task`; they do not announce a new executable goal type.

## Retro Cyber City: transformation and output contracts

The city-transformation graph contains two MF-DIGE text blocks and eight
legacy assemblers, alongside GPT Image and Gemini editing nodes. Its stored
rules include using a typography control sheet as a reference aid. The larger
instructions are stored in the provider prompt and assembler `base_prompt`
widgets, rather than only in the two text-block nodes.

The saved direct image path 106 → 107 → 127 provides subject-preserving
preparation, retro graphic transformation and atmospheric/material polish.
Other branches include protagonist-removal variants and additional refinement.
The style instructions distinguish dark material colors from blue/magenta
additive illumination; the polish instructions distinguish anodized walls
from wet asphalt. Those distinctions are retained in the public
[three-pass graphic chain](graphics-examples.md#three-pass-graphic-edit-chain).

Some saved base prompts request image-only output, while connected text block
148 requests an image plus a report. That is a conflicting output contract.
The curated examples consistently request one image and document reports as
a separate host-dependent option.

This extends the examples beyond isolated panels and characters. It also
shows why the documentation separates an output contract from a verified
result: a request for an image and a report does not guarantee both will be
returned, or that a model's report accurately describes the visible changes.

## Grok panels: tasks, plug-ins, and named material targets

This smaller graph stores 12 text blocks, two legacy assemblers, one adapter,
one prompt guard, and a Grok editing node. Its blocks include the VIPERTEXT
Photoshop sprite module, polycarbonate layer extraction, panel stroke rules,
typography separation, textless reconstruction, and material-library rules.

The root graph connects assembler 136 into assembler 8, then adapter 137,
guard 138, and `GrokImageEditExtended` 2. A subgraph also supplies text to
assembler 8. This is a concrete layered-instruction pattern.

Some stored templates contain placeholders such as `[TASK]`, `[TEXTURES]`,
or `[TARGET_PARTS]`. A placeholder in a saved block is not evidence that the
generic assembler resolves it. Fill these values or identify the host nodes
that supply them before submitting the assembled prompt.

The corresponding curated material is available under
[modules and libraries](modules-and-libraries.md). Start with the
[complete panel-cleanup example](../examples/panel-typography-cleanup.vipertext)
or [resolved material-target text](../examples/material-targets-resolved.txt)
when an introductory example without unresolved placeholders is preferable.

## What was checked

All **121 non-empty stored case expressions** extracted from the isometric,
orthographic, and multi-model samples passed the installed evaluator's syntax
and subset validation: 103, 8, and 10 expressions respectively. This checks
expression validity, not every possible selector value or graph outcome.

The two reviewed JSON examples were additionally exercised for matching
cases and fallback selection. Together with allowed/rejected expression
checks, this produced 20 direct expression/resolver checks. Five existing
Boolean runtime unit tests also passed with their SDK doubles.

The [verification record](verification.json) records these checks separately
from the assembler, adapter, and execution-monitor tests. Original workflow
exports were read and hashed without modification.
