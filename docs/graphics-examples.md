# Graphics examples from working ComfyUI documents

These examples cover environment art, character design, special effects,
graphic restyling and character turnarounds. They were curated from saved
ComfyUI workflows inspected on **December 19, 2026**. Each `.vipertext` example
is complete instruction text with explicit rules and an inspection checklist.
It can be pasted into a suitable image interface; it is not a ComfyUI import.

The examples preserve the useful modular structure of the original work,
without publishing installation-specific configuration or conflicting prompt
variants. Their source nodes, hashes and editorial changes are recorded in
[provenance.json](../provenance.json). Original graphs were inspected, not
executed for this publication. No new image result is claimed here.

## Choose a graphics task

| Example | Input to supply | What it demonstrates |
| --- | --- | --- |
| [Controlled visual effects](../examples/controlled-vfx-scene.vipertext) | An environment image with existing damaged structures. | Add a coherent storm/fire event while preserving composition and attaching detail to surfaces. |
| [Castle to village](../examples/castle-to-village.vipertext) | A castle scene establishing the world, architecture, terrain and weather. | Create a complementary village view with architectural ancestry, spatial connections and event continuity. |
| [Balthazar Gorgath](../examples/balthazar-gorgath.vipertext) | A text brief; optional existing character reference images. | Combine a complete key-art task with a detailed reusable character identity. |
| [Graphic edit chain](#three-pass-graphic-edit-chain) | One urban illustration, then the accepted output of each pass. | Separate preparation, graphic restyling and material/atmosphere polish. |
| [Orthographic turnaround](../examples/orthographic-character-turnaround.vipertext) | Character design reference images. | Combine identity preservation, one selected camera and T-pose rules. |

The earlier [panel cleanup](../examples/panel-typography-cleanup.vipertext),
[sprite](../examples/isolated-audio-controller.vipertext) and
[material-target](../examples/material-targets-resolved.txt) examples remain
available as specialized production tasks.

## Controlled effects: change the event, retain the scene

The [VFX example](../examples/controlled-vfx-scene.vipertext) combines a main
task and [Surface Bound Detail Control](../modules/surface-bound-detail-control.vipertext).
The task names the actual effect sources: damaged structures for fire,
consistent wind for smoke and snow, and a distant lightning discharge.
The plug-in keeps surface richness separate from floating decorative particles.

This structure comes from VFX block 802 and detail blocks 803/804 in
`Multi Models Edit Chain Workflow.json`, and blocks 592/678/677 in the
corrected castle-to-village workflow. The original VFX text lists many possible
effects together. The public example selects a coherent subset; replace that
selection when your scene needs a different event.

The saved VFX node 802 has a linked `enabled` input. Its stored checkbox value
alone does not establish whether the effect block reaches a particular run.
Choose active blocks in the host, then inspect the final assembled text.

## Expand a world instead of cropping a reference

[Castle to village](../examples/castle-to-village.vipertext) contains three
explicit blocks: the expansion task, the
[continuity plug-in](../modules/castle-village-continuity.vipertext), and surface
detail rules. All three are included in the file; no import resolver is needed.

The task changes the camera composition to reveal the village. Continuity
preserves the source world's architecture, materials, terrain, weather,
lighting and supernatural event. Roads, bridges, walls or terrain connect the
new foreground to the distant castle. Preservation therefore concerns the
world's identity rather than identical framing.

Inspect the result for a recognizable castle, related building materials,
coherent effect directions and a genuinely new view. An unrelated medieval
village or a crop of the castle does not satisfy this task.

## Character identity as a reusable design block

**Balthazar Gorgath is one character.** The
[identity plug-in](../modules/balthazar-gorgath-identity.vipertext) separates
his silhouette, face, clothing, armor, signature burial tool, palette,
motivation and exclusions. His rounded work boots, visible human face,
mixed workwear and excavation weapon distinguish him from a generic dark lord.

The [complete key-art example](../examples/balthazar-gorgath.vipertext) adds
a generation task and a scene. For a different use, pair the identity module
with a new task and review its scene/camera sections. Do not retain its
low three-quarter key-art camera when requesting an orthographic reference.
Likewise, a T-pose preparation task should explicitly move the weapon out of
the hands. An assembler concatenates these rules; it does not reconcile them.

## Three-pass graphic edit chain

The chain is adapted from `Retro Cyber City Filter Robot Transform Workflow.json`:

| Pass | File | Intended change | Retained anchors |
| --- | --- | --- | --- |
| 1. Prepare | [retro-city-prepare.vipertext](../examples/retro-city-prepare.vipertext) | Repair artifacts and broken local connections. | Protagonist, scene, camera, narrative action and valid signs. |
| 2. Restyle | [retro-city-restyle.vipertext](../examples/retro-city-restyle.vipertext) | Apply precise graphic contours and a coherent retro-futurist treatment. | Composition, identity, architecture and readable typography. |
| 3. Polish | [retro-city-polish.vipertext](../examples/retro-city-polish.vipertext) | Refine materials, rain, reflections and atmospheric depth. | Accepted style, object positions, text and scene hierarchy. |

```mermaid
flowchart LR
  S[Source artwork] --> P[Prepare]
  P --> C1[Inspect and accept]
  C1 --> R[Restyle]
  R --> C2[Inspect and accept]
  C2 --> F[Material and atmosphere polish]
  F --> C3[Inspect final image]
```

Run the passes as **three separate image-editing requests**. Attach the
accepted previous image to the next request. You may keep the same model
or choose another compatible image model in the host. Pasting all three
tasks together does not execute a chain or transfer images between calls.

The saved graph contains a direct image path from GPT edit node 106 to Gemini
edit node 107 to GPT edit node 127. Other paths include protagonist-removal
variants and further Gemini refinement. Those alternatives are not all part
of this subject-preserving example.

The most useful graphic distinction is **material color versus illumination**:
navy/graphite surfaces receive blue and magenta light, rim highlights and wet
reflections. The instruction does not ask to paint every building or road cyan
and pink. Similarly, anodized wall material must not turn asphalt into metal.

Each public pass requests one image. Some saved base prompts request image-only
output while a connected plug-in requests an image plus a report. That conflict
was removed from these examples. If the chosen host supports text with images,
request a report separately and compare it with visible changes; a self-report
is not an independent image audit.

## Eight camera blocks, one view per request

The [complete turnaround example](../examples/orthographic-character-turnaround.vipertext)
requests a **270-degree anatomical right profile** and includes exactly one
camera block and the [T-pose plug-in](../modules/turnaround-t-pose.vipertext).
Attach the character references in the host. These are instructions for a
generated reference image, not a 3D reconstruction or a rigging operation.

For another view, change the task's requested view **and replace** its camera
block with one file below. Retain the identity and pose rules. Submit a separate
request for each view and compare the accepted images for continuity.

| Absolute camera azimuth | Reusable camera block |
| --- | --- |
| 0 degrees | [Front](../modules/camera-views/000-front.vipertext) |
| 45 degrees | [Front-left](../modules/camera-views/045-front-left.vipertext) |
| 90 degrees | [Anatomical left](../modules/camera-views/090-left.vipertext) |
| 135 degrees | [Back-left](../modules/camera-views/135-back-left.vipertext) |
| 180 degrees | [Back](../modules/camera-views/180-back.vipertext) |
| 225 degrees | [Back-right](../modules/camera-views/225-back-right.vipertext) |
| 270 degrees | [Anatomical right](../modules/camera-views/270-right.vipertext) |
| 315 degrees | [Front-right](../modules/camera-views/315-front-right.vipertext) |

The convention comes from the inspected camera-fix workflow: a stationary
character faces the front camera; camera 90 is on anatomical left and camera
270 on anatomical right. The requested left profile points nose/toes toward
image-left, and the right profile toward image-right. Never manufacture the
opposite side by mirroring asymmetric equipment.

The graph's switch 942 performs host-side selection among eight text inputs.
Its saved selector strings include `180° Rear Back View` and the typo
`315° Font Right View`. The public filenames use normalized English names;
match the actual selector strings when editing that existing graph.

Orthographic and T-pose words do not turn an image model into a geometric
camera. Inspect side orientation, occlusion, scale, silhouette, asymmetric
details and visible joints. Exact hidden geometry and successful rigging
require their own downstream checks.

## Assemble the selected blocks in ComfyUI

For complete visual context, explore the [two interactive compositions](compositions.md).
The Citadels of the Storm connects Balthazar's identity, castle-to-village
continuity and controlled effects. District 2137 connects Luna Moonlight's
character references with urban restyling and visual storytelling. The guide
identifies useful instruction patterns without claiming an exact generation
history for each artwork.

For an existing MF-DIGE V2 installation, put the task in `node_prompt`, an
optional incoming VRPL subject description in `incoming_prompt`, and selected
rule blocks in `plugin_input_01` through `plugin_input_10`. Connect the actual
reference images to the image model node. Inspect `final_prompt` and
`debug_report_json` before submitting.

Use the [documented V2 settings](getting-started.md#use-an-existing-mf-dige-v2-assembler).
If pasting one of the complete examples as a single task input, do not append
its already-included plug-ins a second time. For the legacy assembler, ports
are instead `base_prompt`, `base_prompt_input` and `plugin_01` through
`plugin_10`; see the saved-workflow studies. These are different node contracts.

`state: locked`, `kind`, object states and `validate:` express the production
brief. The host chooses branches, calls models and transmits images. The
[workflow evidence](workflow-evidence.json) and
[implementation status](implementation-status.md) describe what was actually checked.
