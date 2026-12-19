# Implementation status

Checked on **December 18, 2026**. Evidence levels are explicit. An instruction
example does not, by itself, prove that a generated image meets its requirements.
The saved-graph graphics review was extended on **December 19, 2026**; the
earlier executable-integration checks below retain their original scope.

| Capability | Status | Evidence and scope |
| --- | --- | --- |
| Write a task and ViperON states as text | Available instruction convention | Canonical reference and included modules. Interpretation depends on the model. |
| Reuse modules and libraries | Available templates | 13 original selected files plus 19 workflow-derived graphics files (7 examples and 12 modules), with separate SHA-256 provenance. Selection and substitution are manual unless an identified host implements them. |
| Prepare effects, world expansion, character art, graphic edit chains and turnarounds | Inspected source instructions and curated text | Four named graphics workflows reviewed; examples are complete prompts, not importable graphs or new image-result evidence. |
| Merge instructions and ten plug-ins | Verified, tested code | Installed MF-DIGE V2 assembler: 29 Python reference fixtures. |
| Deduplicate identical blocks and apply budgets | Verified, tested code | Shared Python/TypeScript contract, including Unicode and overflow cases. |
| Connect the assembler to The Grid's graph | Verified, tested code | 34 tests: parity, ports, save/restore, duplication, and state propagation. |
| Load `.txt` plug-ins and save debug output | Inspected code | Existing ComfyUI nodes with their own formats. No graphical end-to-end test of these two nodes during the audit. |
| Prepare panel tasks and guard adapted prompts | Inspected code | Existing `MFDIGEPanelTask` and `MFDIGEPromptGuard`; the guard checks hash and budget, not output pixels. |
| Preserve MF-DIGE paragraphs in the VRPL adapter | Inspected code and targeted checks | Format detection, warnings, and optional output blocking. |
| Evaluate bounded node expressions | Inspected code and direct checks | 121 stored expressions pass validation; 20 expression/resolver checks cover the reviewed examples and selected accepted/rejected forms. |
| Select branches using Boolean gates and expression cases | Inspected code, runtime unit checks, and saved graph wiring | Five existing Boolean tests pass with their SDK doubles. Four node classes used in the samples are registered in the running installation. Graph-node routing is distinct from a text `taskflow` interpreter. |
| Track execution in AIM3E | Inspected code and tracking tests | Existing monitor and execution contracts; no full language-interpreter claim. |
| Guarantee image compliance with a `locked` rule | Not guaranteed | Model instruction followed by result inspection. |
| Automatically resolve every document variable and `use` import | Specified; not established for V2 | Some workflows resolve specific values with host nodes. The V2 assembler does not implement a general resolver. |
| Evaluate document `when` and execute textual `taskflow` | Specified; not established as a standalone runtime | Real graph hosts can sequence and route nodes; that does not prove execution of the complete textual syntax. |
| Semantic reduction preserving every locked obligation | Compiler proposal | Current ordering and block deduplication do not establish that guarantee. |
| ViperON database / ViperOnSQL | Design or integration proposal | A text library is not a SQL engine. |
| Distributed clusters and self-modifying graphs | Outside this publication's verified scope | No corresponding implementation was validated in the audit. |

## What the checks establish

Assembler tests establish expected outputs for the examined implementations and
inputs. Python and The Grid counts overlap: the same 29 reference fixtures are
used in both checks. Saved workflow analysis establishes stored structure,
node types, selected values, and connections, not a successful historical run.

These checks do not measure image quality, rank providers, or guarantee every
possible input. No new provider generation was submitted during the audit.

The [verification record](verification.json) lists source hashes, checks, and
scope. Local logs and external integration source code are not distributed here.

## Promoting a proposal to an available feature

A useful proposal may remain unimplemented. Before announcing an executable
capability, identify its implementation, supply a reproducible example,
document errors and limits, and verify it. A design document's version must not
be presented as the release number of software that is not distributed.
