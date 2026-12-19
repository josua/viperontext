# Quick start

## Choose one specific operation

Start with one transformation: enhance effects, extend an environment, create
character key art, restyle an illustration or request one turnaround view.
Selecting a task does not implicitly activate the others.

Complete starting examples are available in the [graphics guide](graphics-examples.md):

- [Controlled VFX](../examples/controlled-vfx-scene.vipertext) adds a coherent
  storm and fire event to a reference environment.
- [Castle to village](../examples/castle-to-village.vipertext) creates a new
  complementary view while retaining the source world's identity.
- [Balthazar Gorgath](../examples/balthazar-gorgath.vipertext) combines a
  key-art task with a detailed reusable character brief.
- [Graphic restyling](../examples/retro-city-restyle.vipertext) changes graphic
  treatment while preserving the subject, camera and scene.
- [Orthographic turnaround](../examples/orthographic-character-turnaround.vipertext)
  requests one anatomical right profile using attached design references.

For focused production work, [typography cleanup](../examples/panel-typography-cleanup.vipertext)
and [sprite production](../examples/isolated-audio-controller.vipertext) remain available.

These are editorial instruction examples. Including them here does not mean
that a generation was submitted or that its pixels were validated.

## Direct use with an image model

1. Choose an interface that accepts text and, for editing, a reference image.
   Check that the selected interface actually provides this capability.
2. Attach the reference to the request. Writing its filename in the prompt
   does not transmit the image pixels.
3. Paste the example file's contents into the prompt.
4. Set image size, output format, and other API options in the host interface.
5. Submit one generation and compare its result against `validate:`.

For a model unfamiliar with VIPERTEXT, introduce the example with:

> Interpret this document as structured instructions. VIPERTEXT fields define
> the operation and its constraints; ViperON describes the intended state.
> Do not draw the field names. Report contradictions or missing references.

This use relies on model interpretation and its limitations. The language
does not give a model visual capabilities or tools that the host does not supply.

## Add a reusable rule

For controlled VFX:

1. Keep the effect operation as the main task.
2. Add [Surface Bound Detail Control](../modules/surface-bound-detail-control.vipertext)
   to keep architectural richness distinct from decorative particles.
3. Check that requested fire, smoke, snow and light have compatible sources.

The complete VFX example already includes this plug-in. Do not append it again.
For another use, [Panel Stroke Control](../modules/panel-stroke-control.vipertext)
preserves thin source outlines during panel cleanup.

In this manual path, paste the required module. `use Panel Stroke Control`
remains a documentary reference unless an actual resolver is installed.

Files in `modules/` may contain `[TASK]`, `[TEXTURES]`, `[OPTION]`, or other
variables. Replace them with explicit values. Explicitly disable or remove an
unused value from the prepared prompt.

## Use an existing MF-DIGE V2 assembler

This path requires an installation that actually exposes
`MFDIGEPromptAssemblerV2` or its The Grid counterpart. Its source code is
outside this documentation repository.

A typical connection pattern is:

```text
Main instructions ----------------> node_prompt
Optional incoming instructions ---> incoming_prompt
Relevant rules, in chosen order --> plugin_input_01 ... plugin_input_10
Negative constraints -------------> negative_constraints_input

MFDIGEPromptAssemblerV2
  output 1: final_prompt ----------> model node's prompt input
  output 2: debug_report_json -----> text preview / inspection
```

Start with `node_prompt_then_incoming_prompt` and `warn_only`. The first gives
the base an explicit order; the second retains all text while reporting budget
overflow. Resolve overflow before generation when the provider enforces a limit.

Enable deduplication only when complete identical plug-in blocks are repeated.
V2 retains repeated lines inside each block. See
[Budgets and overflow](integrations.md#budgets-and-overflow) for the three policies.

## Learn from the saved workflows

The [workflow studies](workflow-case-studies.md) follow existing Music Frame,
isometric, orthographic, multi-model, castle-to-village and city-editing graphs.
They show how text modules,
selectors, logic nodes, model adapters, and image nodes fit together.

Saved graph contents establish wiring and configuration, not a successful run.
Check installed node versions and required assets before reproducing a workflow.

For an existing VIPER dynamic switch, the repository also supplies
[render cases](../examples/render-case-config.json) and
[material-family cases](../examples/material-family-case-config.json).
These are reviewed `case_config` fragments, not complete ComfyUI graphs.
See [VIPER Logic](logic-nodes.md) for connections, selection order, and defaults.

## Inspect the result

For a graphics transformation, check these separately:

- protagonist identity, silhouette, costume and asymmetric details;
- scene composition, camera, scale and recognizable landmarks;
- effect sources, weather direction and surface response;
- preserved readable text and any remaining pseudo-lettering;
- material changes limited to explicitly named targets;
- the requested background and the actual presence or absence of alpha.

Keep the submitted prompt and assembly report alongside the output.
Neither `locked` nor a `validate:` section replaces that inspection.
