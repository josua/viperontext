# Existing integrations

Audited on **December 18, 2026**. This page describes code present in the
examined working installations. These integrations are not distributed in this
documentation repository and are not assumed to be installed on a reader's machine.

## ComfyUI: MF-DIGE Prompt Nodes

The installed package exposes these components:

| Node class | Observed function |
| --- | --- |
| `MFDIGETextBlock` | Prepare a reusable text block. |
| `MFDIGEPluginFileLoader` | Load a `.txt` file from `plugins/`, with its own metadata and state options. |
| `MFDIGEPalettePrefix` | Prepare a palette prefix. |
| `MFDIGEPromptAssembler` | Legacy assembler; do not assume the V2 contract. |
| `MFDIGEPromptAssemblerV2` | Assemble base text, ten plug-in slots, and negative constraints. |
| `MFDIGEPromptDebugSaver` | Write the prompt and report when the output node is enabled. |
| `MFDIGEPanelTask` | Prepare panel-task instructions and model-branch selection. |
| `MFDIGEPromptGuard` | Check an adapted prompt's hash, status, and budget before passing it onward. |

The inspected file loader lists `.txt` files only, not this repository's
`.vipertext` files. The directly documented path is to paste their contents into
a text input. File-loader use requires explicit adaptation to its extension
and metadata format; inspect the output before connecting it to the assembler.

## The V2 assembler contract

Four base merge orders are exposed:

- `node_prompt_then_incoming_prompt`;
- `incoming_prompt_then_node_prompt`;
- `incoming_prompt_only`;
- `node_prompt_only`.

`plugin_input_01` through `plugin_input_10` follow slot order. Negative
constraints are appended last. Empty blocks are ignored. Optional deduplication
compares **complete identical blocks**, preserving repeated lines inside each
block, including JSON structure.

Outputs are a final prompt and a JSON report. The report includes base sources,
character counts, block order, removed duplicates, plug-ins dropped for budget,
and remaining overflow.

The assembler does not substitute variables, load `use` files, evaluate textual
`when` conditions, or create a complete ViperON syntax tree. It makes no model
call on its own. Host nodes can implement additional preparation around it.

## Budgets and overflow

The inspected code contains `GPT_IMAGE_32000`, `GEMINI_48000`, `GEMINI_64000`,
`GROK_8000`, and `CUSTOM`. These set working character budgets, not verified
current API limits. Python counting and the TypeScript port were checked
against the same Unicode cases.

| Policy | Verified behavior |
| --- | --- |
| `warn_only` | Retain the complete text and report overflow. |
| `drop_plugins_from_end` | Remove plug-ins from the end while protecting base and negative-constraint sections. Overflow may remain when the protected sections alone are too long. |
| `hard_truncate` | Cut to the budget and add a marker. A critical section can be cut; preservation of the full task is not guaranteed. |

The budget policy does not understand a plug-in's semantic `locked` state.
Position and policy can therefore expose an important block to removal.

## ComfyUI: VIPER Logic

The separate `comfyui-viper-logic` package implements `VIPER_BooleanBranch`,
`VIPER_BooleanGate`, `VIPER_ExpressionSwitchCase`, and
`VIPER_ExpressionSwitchCaseDynamic`. It includes a bounded expression parser,
validator, evaluator, first-match resolution, and lazy branch selection.

These are executable graph components. Saved workflows use them for render
selection, material-family selection, camera-view selection, and optional
processing branches. See [Logic nodes](logic-nodes.md) for precise boundaries
and [Workflow studies](workflow-case-studies.md) for graph evidence.

## The Grid: TypeScript integration

`desktop/src/graph-mfdige-assembler.ts` ports the V2 contract into The Grid's
graph. Its integration exposes final text and debug JSON, text-preview
connections, node save/restore, and duplication.

The audit ran **34 tests**, including 29 Python-parity fixtures and graph
contract checks. The **same 29 fixtures** were also run directly against the
installed Python assembler. These are code tests without provider image generation.

## VRPL adapter: preserving MF-DIGE instructions

The installed `mfdige_adapter.py` path recognizes `### MF-DIGE BASE PROMPT` and
`MF-DIGE PANEL TASK`. It preserves order, indentation, and instruction paragraphs
instead of interpreting them as ordinary VRPL sections. It may normalize
trailing whitespace and blank lines.

On overflow, `block_output` can block the result. For this input format,
`hard_trim` does not destructively trim instructions and reports a warning.
The function produces an audit report and a separate rewrite instruction;
producing that instruction does not call an AI model.

This specific path is different from the assembler's `hard_truncate` policy.
They are separate processing stages with separate contracts.

## AIM3E: VIPER monitor

AIM3E includes `VIPER Execution Monitor` in `src/execution/`. It tracks processing
states, nodes, timings, cache, progress, interruptions, and recovery. Execution
tracking distinguishes history recovery from a new submission.

The monitor accompanies execution by a SwarmUI/ComfyUI host. Its name does not
prove a complete VIPERTEXT interpreter. AIM3E's conversation storage, MCP
connectors, and agents have their own implementations; they are not automatically
instructions in the language.

## Installation and availability

This repository installs none of these applications. It announces no standalone
ViperOnText package, `pip install` command, or language API route. A future code
distribution must supply its source, license, dependencies, and reproducible
installation instructions separately.
