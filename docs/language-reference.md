# VIPERTEXT 0.2 and ViperON reference

This reference follows the consolidated canonical conventions. A documented
convention and a runtime implementation are separate facts. See the
[implementation matrix](implementation-status.md) and [VIPER Logic](logic-nodes.md).

## Minimal structure

```text
vipertext: 0.2
name: Panel Cleanup
type: task
kind: separation
state: locked

task: remove visible typography from the source panel.

rules:
  preserve every physical component.
  reconstruct text-free surfaces using the surrounding material.
```

Indentation represents hierarchy; examples use two spaces. A key ending in
`:` opens a section. A simple assignment uses `name: value`. Natural-language
instructions end in a period. A continuation list uses commas and a final period:

```text
physical components:
  buttons,
  knobs,
  switches.
```

The notation is intended to remain readable inside prompts. It is not general
YAML: do not treat a YAML parser as a conformance checker. For example,
`#FFFFFF` is a color value in these documents; do not strip it by assuming
that every `#` introduces a comment.

## Header and block types

| Field | Meaning |
| --- | --- |
| `vipertext` | Version of the conventions being used. |
| `name` | Logical block name in the current context. |
| `type` | The block's role: task, reusable rules, data, and so on. |
| `kind` | Operation category, such as `separation` or `production`. |
| `state` | Intended priority, such as `locked` or `auto`. |

The canonical vocabulary includes `taskflow`, `task`, `plug-in`, `module`,
`data`, `profile`, `negative`, and `validation`. This does not imply that every
integration implements an execution engine for every type.

A module can have two uses, as in the Photoshop template:

```text
type: module
  - task
  - plug-in
```

As a task, it defines a complete operation. As a plug-in, it contributes rules
to a task already selected. Subtasks describe conceptual steps within an
operation; they do not themselves create additional API calls.

## Priorities

| State | Documentary intent |
| --- | --- |
| `locked` | A high-priority constraint to preserve. |
| `high` | An important rule normally retained. |
| `auto` | A rule or value adaptable to the context. |
| `optional` | A preference that may be removed first. |

For canonical panel work, the locked task takes precedence over specialized
locked plug-ins, which take precedence over generic `auto` production defaults.
Inactive rules should not contribute to the prepared task.

**Current scope:** these states guide the author, prompt preparation, and model.
The audited V2 assembler does not calculate this hierarchy: it follows input
order and the selected budget policy. Explicit graph routing can select which
blocks reach the assembler, but is a separate host mechanism.

## ViperON: objects and states

ViperON means **Viper Object Notation**. Objects describe states and properties;
rule sections describe the operations to perform.

```text
viperon:
  source panel:
    role: authoritative component map
    state: preserve
  typography:
    role: removable surface content
    state: remove all
  output:
    kind: complete textless panel
    background:
      mode: opaque white placeholder
      color: #FFFFFF
    alpha:
      generated: no
```

Keep one authoritative definition of the output state. Avoid requesting an
opaque background in one section and generated alpha in another. Canonical
Boolean values are `yes` and `no`; `none` can express the intended absence
of a property, such as camera rotation.

## Variables

```text
subject: [SUBJECT]
textures: [TEXTURES]
view: [REQUESTED_VIEW]
```

Square brackets mark values to supply. Replace template variables before
submission. Simple string assembly does not resolve them. Labels such as
`[SEMANTIC_KERNEL]` in adaptation templates are composition slots, not executable calls.

## Materials and targets

```text
textures:
  material: MET-025
  target: panel, external frame

  material: MET-017
  target: buttons, knobs
```

The library associates `MET-025` with titanium and `MET-017` with gunmetal.
Prefer explicit material descriptions and separate targets in the final model
prompt. See the [manually resolved example](../examples/material-targets-resolved.txt).
A text registry does not become a queryable database merely by listing these entries.

## Relations, conditions, and reuse

These forms belong to the canonical document vocabulary:

```text
panel -> frame: titanium.

when viperon.camera.requested view is front:
  camera:
    projection: orthographic
    rotation: none

use Panel Stroke Control

taskflow:
  cleanup -> retexture -> verify.
```

`->` expresses a directed relation, or an intended sequence inside `taskflow`.
`when` expresses a condition; `use` references a reusable block. Executing these
document forms requires a host that implements them. The inspected V2 assembler
does not evaluate them.

VIPER Logic does implement a separate, bounded expression syntax for node
conditions, for example `selector == "Shaded"`. Its parser and lazy routing
must not be confused with a complete interpreter for the document above.

## Validation and API boundaries

`validate:` lists expected checks. Automatic validation must identify the
implementation and its limits: visual inspection, OCR, dimensions, or another
function actually provided by the host.

Provider parameters, credentials, and reference-image handles belong to the
application or API node. Visual instructions do not replace those parameters
or transmit image pixels.
