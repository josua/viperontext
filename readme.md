# ViperOnText — VIPERTEXT and ViperON

> One Language to rule them all, one Code to find them,
>
> One Algorithm to bring them all and in the prompt bind them...

**ViperOnText is a readable, structured language for writing instructions for AI models.**

It lets you describe what to create or change, what must stay the same, and the
result you expect, using reusable text blocks. For example, you can ask an image
model to remove text from a control panel while keeping its buttons, knobs,
and layout.

It combines **VIPERTEXT** for tasks and rules with **ViperON** for objects,
properties, and desired states. This repository documents their use in
Retromatics workflows, based on the consolidated **VIPERTEXT 0.2** material.

This repository contains a language reference, examples, text modules,
libraries, and an implementation status. Application and custom-node source
code is not distributed here. The documented audit is dated **December 18, 2026**.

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

## A first example

With a source panel image attached to an image-editing model:

```text
vipertext: 0.2
name: Panel Typography Cleanup
type: task
kind: separation
state: locked

task: remove visible typography from the complete source panel.

viperon:
  source panel:
    state: preserve geometry and physical components
  typography:
    state: remove all
  output:
    kind: complete textless panel
    background: opaque white #FFFFFF

rules:
  preserve knobs, buttons, connectors, screens and meter needles.
  reconstruct label surfaces using the surrounding material.
  do not invent replacement text or remove physical components.

validate:
  no typography remains.
  all physical components remain complete.
```

These fields express instructions for a model to interpret. `state: locked`
states an intended priority; it does not guarantee that the model will preserve
every detail. Here, `validate:` is a checklist rather than an automatic pixel analysis.

The [complete example](examples/panel-typography-cleanup.vipertext) can be used
with a reference image. The [quick start](docs/getting-started.md) covers manual
use and assembly within an existing workflow.

## Available material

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
SHA-256 hashes. Older documents were editorial sources; claims about available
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
