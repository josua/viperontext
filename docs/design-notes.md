# Design proposals to evaluate

These focused proposals come from the language-design work. They are not
announced as executable features of this documentation repository.

## A parser for the full documented instruction format

Indentation, fields, and punctuation could support a parser for a published
subset of complete VIPERTEXT documents. This is separate from the existing
VIPER Logic expression parser. A first document parser should produce a tree
and localized errors without confusing hexadecimal colors with comments or
claiming to accept all YAML.

Acceptance criteria: explicit grammar, accepted and rejected examples,
stable diagnostics, and preservation of original text.

## Explicit module and variable resolution

`use`, material registries, and variables could form a deterministic composition
mechanism. It must report loaded modules, detect cycles, and identify missing
values. Loading must stay within authorized sources. Existing workflow selectors
are concrete host-side implementations of some narrower selection tasks.

Acceptance criteria: the same inputs produce the same resolved text, with
reference provenance and explicit failures.

## Priority-aware reduction

`locked`, `high`, `auto`, and `optional` can guide reduction once represented
in code. Distinguish deterministic removal of optional content from model-based
rewriting.

Acceptance criteria: report every altered or removed block. An impossible
budget must produce an error or request for a decision rather than silently
cutting an obligation and reporting success.

## Versioned adaptation profiles and output contracts

Profiles could carry configured budgets, required references, and a workflow's
output conventions. Keep the verification date and actual target integration;
do not infer capabilities from a provider name alone.

Acceptance criteria: examples and tests against the actual adapter, separating
instructions, technical request options, and observed results.

## Textual sequencing on top of a host

An existing orchestrator could consume textual task sequences. Execution
identity, cancellation, errors, budgets, and recovery must be defined by that
component. Existing VIPER graph routing is a useful implementation reference,
not evidence that the textual sequence notation already has that runtime.

Acceptance criteria: recover an existing run after disconnection without
duplicate submission, and preserve traceable intermediate outputs.

Broader explorations remain in the design archives until their concrete
problem, cost, and validation mechanism are defined.
