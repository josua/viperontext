# Modules and libraries

The `.vipertext` files are reusable structured text. They do not load software
or call a model on their own. The original canonical set preserves its logical
names and contents. The later graphics set includes reviewed adaptations from
saved workflows. [provenance.json](../provenance.json) records hashes and changes
separately for those two groups.

## Graphics and character modules

The [graphics guide](graphics-examples.md) supplies complete examples and
explains how to choose compatible blocks.

| Module | Contribution |
| --- | --- |
| [Surface Bound Detail Control](../modules/surface-bound-detail-control.vipertext) | Keep visual complexity in geometry and materials, with coherent particle sources. |
| [Castle/Village Continuity](../modules/castle-village-continuity.vipertext) | Extend a world without replacing its architecture, weather or event. |
| [Balthazar Gorgath Identity](../modules/balthazar-gorgath-identity.vipertext) | Reuse a detailed character brief across compatible tasks. |
| [Turnaround T-Pose](../modules/turnaround-t-pose.vipertext) | Specify pose and joint clearance while leaving view authority to the selected camera. |
| [Eight camera views](graphics-examples.md#eight-camera-blocks-one-view-per-request) | Choose exactly one absolute camera azimuth per image request. |

These blocks do not share the panel modules' white-background convention.
Use the background required by the selected task. Review scene, camera and
pose sections before combining character identity with a different task.

## Choose one main task

| Module | Purpose and expected input |
| --- | --- |
| [Typography Separation Control](../modules/typography-separation-control.vipertext) | Remove typographic marks from a reference while preserving physical components. Can serve as a task or as separation rules. |
| [Textless Panel Reconstruction](../modules/textless-panel-reconstruction.vipertext) | Reconstruct the complete panel without text, preserving its component map and applying materials only to named targets. |
| [Panel Polycarbonate Layer Extraction](../modules/panel-polycarbonate-layer-extraction.vipertext) | Isolate the facade and structural elements, remove underlying contents, and request a white-background compositing source. |
| [Photoshop Sprite Production](../modules/photoshop-sprite-production.vipertext) | Define a complete sprite task or supply generic framing, background, and Photoshop preparation rules. |

Typography removal and facade extraction are different operations. Extraction
can explicitly remove components that cleanup must preserve. Do not combine
these tasks without defining their relationship in an actual workflow.

## Add the relevant rules

| Module | Contribution |
| --- | --- |
| [Panel Stroke Control](../modules/panel-stroke-control.vipertext) | Preserve thin contours and avoid a global black outline. |
| [Material Library Database Plug-in](../modules/material-library-database-plug-in.vipertext) | Assign materials to named targets. |
| [Typography constraints](../modules/negative-typography.txt) | Compact list of unwanted textual outputs. |
| [Asset constraints](../modules/negative-asset-constraints.txt) | Unwanted alterations and artifacts. |

The Photoshop module contains a default black external outline. For panels
whose thin source edges must be retained, explicitly prioritize the specialized
stroke plug-in. This defines the production contract; V2 does not automatically
remove contradictory instructions.

## Material library

The [material library](../libraries/material-library-database.vipertext) maps
identifiers to materials. Use it as a selection registry rather than pasting
the entire file into every prompt.

| Identifier | Material | Selected target |
| --- | --- | --- |
| `MET-025` | titanium | panel and external frame |
| `MET-017` | gunmetal | buttons and knobs |

After selection, pass explicit descriptions and separate targets to the model,
as in [material-targets-resolved.txt](../examples/material-targets-resolved.txt).
The resulting image should not print those identifiers as labels.

Resolution is manual in these introductory examples. An external selector or
compiler may implement it, but that capability must be checked. The saved
isometric graph provides a concrete example of host-side selection through
material subgraphs and VIPER expression switches; see the
[workflow studies](workflow-case-studies.md).

## Panel library

The [panel library](../libraries/panel-library.vipertext) describes families
and their characteristic components. Select the family relevant to the task.
When preservation is requested, the source image remains authoritative for geometry.

This library is neither an embedded image catalog nor a SQL engine.

## Text adaptation templates

Three templates are retained:

- [GPT Image](../adapters/gpt-image-execution-kernel.txt);
- [Gemini](../adapters/gemini-execution-kernel.txt);
- [Grok](../adapters/grok-execution-kernel.txt).

They come from panel and sprite production work. These are instructions with
composition slots, not SDK adapters or provider configurations. They do not
guarantee current model availability or API character limits.

All three request an opaque white background. That is this compositing
workflow's output contract, not evidence that every provider API lacks alpha
support. Recheck historical observations when changing models, interfaces, or tasks.

## Before submission

Fill variables, choose scope, review overlapping rules, inspect the assembled
text, and attach the required references. Use `validate:` as the subsequent
result-inspection checklist.
