# ViperOnText — VIPERTEXT and ViperON

> One Language to rule them all, one Code to find them,
>
> One Algorithm to bring them all and in the prompt bind them...

**ViperOnText is a readable, structured language for writing instructions for AI models.**

It lets you describe what to create or change, what must stay the same, and the
result you expect, using reusable text blocks. For example, you can add storm
and fire effects to an environment while retaining its world identity, extend
a castle scene into its surrounding village, or restyle an illustration
without losing its protagonist.

It combines **VIPERTEXT** for tasks and rules with **ViperON** for objects,
properties, and desired states. This repository documents their use in
Retromatics workflows, based on the consolidated **VIPERTEXT 0.2** material.

This repository contains a language reference, examples, text modules,
libraries, interactive documentation studies, and an implementation status.
Production application backends and custom-node source code are not distributed
here. Integration checks are dated **December 18, 2026**;
the graphics-workflow review was extended on **December 19, 2026**.

Explore the [project website](https://josua.github.io/viperontext/), with a
browsable example viewer and links to this reference. The static website
source is [docs/index.html](docs/index.html). See the
[website publishing guide](docs/publishing-website.md) for maintenance and
Google Search Console setup.

## The three roles

| Component | Purpose |
| --- | --- |
| **VRPL** | Describe the subject, its identity, the scene, and the visual intent. |
| **VIPERTEXT** | Describe the task, its rules, priorities, and expected checks. |
| **ViperON** | Describe objects, their properties, and the intended result state. |

The assembler prepares text. Host applications and model nodes transmit
reference images, choose models, and perform the actual calls. Existing VIPER
Logic nodes also provide bounded expression evaluation and conditional routing
inside ComfyUI; their scope is documented separately from the text notation.

## A graphics example

With an environment image attached to an image-editing model:

```text
vipertext: 0.2
name: Controlled Storm and Fire Effects
type: task
kind: special_effects
state: locked

task: enhance the source scene with a coherent storm and fire event.

viperon:
  source scene:
    state: preserve composition, architecture and protagonist identity
  fire:
    location: existing damaged structures only
  snow and smoke:
    direction: one coherent wind across the scene
  output:
    kind: one complete edited environment image

rules:
  retain the source rendering medium and dominant palette.
  attach fine detail to architecture and physical surfaces.
  keep major subjects and landmarks readable beneath the effects.
  do not add unrelated portals or uniformly scattered glowing particles.

validate:
  the source composition and main subjects are still recognizable.
  every effect has a coherent source, direction and material response.
```

These fields express instructions for a model to interpret. `state: locked`
states an intended priority; it does not guarantee that the model will preserve
every detail. Here, `validate:` is a checklist rather than an automatic pixel analysis.

The [complete VFX example](examples/controlled-vfx-scene.vipertext) includes
a reusable surface-detail plug-in. The [graphics guide](docs/graphics-examples.md)
explains its source workflow, composition and result checks.

## Explore more complete uses

| Graphics task | Example and reusable structure |
| --- | --- |
| **Special effects** | [Controlled storm and fire](examples/controlled-vfx-scene.vipertext): coherent sources, weather, continuity and surface-bound detail. |
| **Worldbuilding** | [Castle to village](examples/castle-to-village.vipertext): a new composition in the same world, with architectural and event continuity. |
| **Character design** | [Balthazar Gorgath](examples/balthazar-gorgath.vipertext): key-art task plus a detailed reusable identity, silhouette, equipment and narrative. |
| **Graphic editing** | [Three-pass city chain](docs/graphics-examples.md#three-pass-graphic-edit-chain): prepare the image, restyle it, then refine materials and atmosphere. |
| **Character references** | [Orthographic turnaround](examples/orthographic-character-turnaround.vipertext): one selected camera, pose constraints and eight reusable view blocks. |

These are curated from the Multi Models Edit Chain, corrected Castle To Village,
Retro Cyber City Filter Robot Transform, and Orthographic Camera Fix workflows.
The [workflow studies](docs/workflow-case-studies.md) identify their saved nodes
and connections. A multi-pass chain runs through separate image requests in
the host; text alone does not schedule those calls.

The earlier [panel cleanup](examples/panel-typography-cleanup.vipertext),
[sprite production](examples/isolated-audio-controller.vipertext) and
[material targets](examples/material-targets-resolved.txt) remain available
for more specialized asset work.

## Explore complete visual studies

Explore two narrative worlds from The Grid's desktop and an object study built
from supplied image references:

- **[The Citadels of the Storm](https://josua.github.io/viperontext/compositions/citadels-of-the-storm/)**:
  Balthazar Gorgath, castle and village continuity, storm and fire variations,
  a construction diagram, a playable siege challenge, films and soundtracks.
- **[Luna Moonlight — District 2137](https://josua.github.io/viperontext/compositions/luna-moonlight/)**:
  an illustrated story, character dossiers, a searchable comparison gallery,
  cinematics, a three-panel storyboard editor and a signal-routing game.
- **[One object. Every angle.](https://josua.github.io/viperontext/compositions/videoprojector-study/)**:
  an industrial-design presentation with eight projector views, a transparent
  exploded illustration, a contact sheet and the recorded ComfyUI workflow.

The [composition guide](docs/compositions.md) connects these visual studies to
the relevant ViperOnText examples. The public prompts are reusable instruction
patterns; they are not presented as the exact prompts behind every historical
image. All studies run as static pages, with English interface and editorial
text. Existing text inside artwork and recorded dialogue retain their original
language. No API key or model call is needed to explore them.

## Available material

- Reusable graphics modules for scene continuity, surface detail, Balthazar
  Gorgath's identity, T-pose preparation and eight camera views.
- Modules for typography removal, textless panel reconstruction, translucent
  facade extraction, stroke control, and sprite preparation.
- Two text libraries: materials and panel families.
- Text adaptation templates historically used for GPT Image, Gemini, and Grok.
- An existing MF-DIGE V2 Python assembler and its TypeScript integration in
  The Grid: ordered blocks, ten plug-in inputs, identical-block deduplication,
  character budgets, and a JSON report.
- Existing VIPER Logic conditional nodes found in saved ComfyUI workflows,
  including expression switches and Boolean routing.

The modules can be used as instruction text. Executable behavior depends on
the installed integrations described in [Integrations](docs/integrations.md).
This repository does not provide an installation command for a standalone
VIPERTEXT interpreter.

## Documentation

| Document | Contents |
| --- | --- |
| [Quick start](docs/getting-started.md) | Use an example with a visual reference or an existing assembler. |
| [Graphics examples](docs/graphics-examples.md) | Effects, world expansion, character identity, graphic edit chains and turnarounds. |
| [Interactive compositions](docs/compositions.md) | Explore complete visual studies and connect them to reusable instructions. |
| [Language reference](docs/language-reference.md) | Canonical conventions, objects, variables, priorities, and execution boundaries. |
| [Modules and libraries](docs/modules-and-libraries.md) | Select the rules and data relevant to a task. |
| [Integrations](docs/integrations.md) | ComfyUI, The Grid, the VRPL adapter, and the AIM3E monitor. |
| [Concrete workflow studies](docs/workflow-case-studies.md) | Inspect existing graphs and distinguish their wiring from proven image results. |
| [VIPER Logic nodes](docs/logic-nodes.md) | The executable expression and routing subset used by those graphs. |
| [Implementation status](docs/implementation-status.md) | Tested behavior, inspected code, and features that remain specifications. |
| [Design notes](docs/design-notes.md) | Focused proposals with acceptance criteria. |
| [Contributing](docs/contributing.md) | Propose examples and document evidence. |

## Current boundaries

The inspected V2 assembler combines strings. It does not resolve the complete
language grammar, `use` imports, textual `when` conditions, or a semantic
`locked` / `auto` hierarchy. Fill template variables before submission unless
the host explicitly resolves them. VIPER Logic's expression parser and graph
routing are real, separate components; they are not a complete document compiler.

Profiles named `GPT_IMAGE_32000`, `GEMINI_48000`, `GEMINI_64000`, and `GROK_8000`
are saved character-budget configurations. Their names do not certify current
provider API limits.

The included Photoshop modules request an opaque white background for cutout
or compositing. A translucent-looking object and an alpha channel are different
properties. This workflow convention does not describe the capabilities of
every model or processing chain.

## Provenance and license

The selected modules come from the Retromatics canonical working set.
[provenance.json](provenance.json) records their relative source names and
SHA-256 hashes, including graphics examples adapted from specific workflow nodes.
Older documents were editorial sources; claims about available
functions were checked against existing code. Original source filenames and
technical identifiers are retained as provenance data.

Copyright (c) 2026 ViperOnText contributors.

| Material | License |
| --- | --- |
| Documentation prose, language reference, guides, and explanatory diagrams | [CC BY 4.0](licenses/cc-by-4.0.txt) |
| Examples, modules, prompt libraries, text templates, adapters, and configuration fragments | [MIT](licenses/mit.txt) |

Reusable VIPERTEXT/ViperON examples, code snippets, and configuration fragments
embedded in the documentation are also available under MIT. The surrounding
prose and explanatory diagrams remain under CC BY 4.0.

See [Licensing](license.md) for the complete file scope, attribution guidance,
and treatment of third-party material. Both licenses permit commercial use
subject to their respective terms.
