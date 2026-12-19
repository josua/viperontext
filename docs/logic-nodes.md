# VIPER Logic: expressions and conditional routing

VIPER Logic is an existing ComfyUI custom-node package, separate from the
VIPERTEXT document notation and the MF-DIGE text assembler. The inspected
package is named `comfyui-viper-logic`. Its source is not distributed in this
documentation repository.

This page describes the implementation checked on **December 18, 2026**.
The four node classes used in the selected workflow studies were also found
in the running local ComfyUI server's node registry. Registration confirms
availability in that installation; it does not establish a successful graph run.

## Available node behaviors

| Node class | Behavior established by inspected code |
| --- | --- |
| `VIPER_BooleanGate` | Pass a typed value when `enabled` is true; otherwise block the output. The value input is lazy. |
| `VIPER_BooleanBranch` | Send a value to exactly one of two outputs, according to `switch`; block the other output. |
| `VIPER_DualBooleanGate` | Enable or block two outputs independently. Its value input is needed when at least one output is enabled. |
| `VIPER_ExpressionSwitchCase` | Evaluate up to four ordered cases, then request the selected value input or the default. |
| `VIPER_ExpressionSwitchCaseDynamic` | Use a JSON case list and growing value inputs, with an implementation maximum of 100 cases. |

The Boolean behaviors were checked with the package's five existing runtime
unit tests, using their lightweight Comfy SDK doubles. The dual gate is covered
by those tests but was not found in the six selected saved workflow files.

Lazy selection means the node requests only the dependency it needs. It does
not promise that another consumer, another output node, or the rest of the
graph will never request an unselected branch. Examine the complete graph
before drawing conclusions about provider calls or execution cost.

## The expression subset

The parser uses Python's expression AST and a custom validator and evaluator.
It does not execute arbitrary Python with `eval`. The accepted subset is
deliberately small:

| Element | Accepted form |
| --- | --- |
| Names | `selector`, `a`, `b`, `c`, `d`, when provided by the node context. |
| Constants | Strings, integers, floats, and Booleans. |
| Boolean operations | `and`, `or`, `not`. |
| Arithmetic | `+`, `-`, `*`, `/`, `%`, unary `+` and `-`. |
| Comparisons | `==`, `!=`, `<`, `<=`, `>`, `>=`, `in`, `not in`, subject to type checks. |
| Grouping | Parentheses. |

The fixed switch exposes the optional scalar inputs `a` through `d` alongside
`selector`. The inspected dynamic switch exposes `selector`; it does not
expose those four additional context inputs.

Examples accepted by the checked evaluator:

```python
selector == "Shaded"
selector == "Metals" or selector == "Glass"
(selector * 2 + a) == 10
"ink" in selector
not selector and a
```

String membership requires strings. Addition supports string concatenation
or numeric operands; other arithmetic requires numbers. Boolean comparisons
support equality and inequality. With `strict_boolean_result` enabled, a
case expression must evaluate to an actual Boolean rather than just a truthy
value.

Function calls, attribute access, indexing, imports, lambdas, and other AST
constructs are rejected. For example, `selector.__class__`, `selector[0]`,
`__import__("os")`, and `2 ** 3` are outside the accepted subset.

The inspected limits are 512 characters per expression, 128 AST nodes,
AST depth 24, 256 characters per string literal, and an absolute numeric
literal value no greater than `10**100`. These implementation bounds do not
constitute a general security audit.

## Case order and error handling

Cases are checked in their configured order. Empty expressions are skipped;
the **first true expression wins**. No match selects `default_value`.

The expression switches expose the selected value and diagnostic outputs:
`matched_case`, `matched_label`, `matched_expression`, `used_default`, and
`status`. Index zero represents the default branch. Labels describe cases;
they do not independently select a branch.

Two expression-error policies exist:

- `raise`: report a branch-selection error with the case and expression.
- `use_default`: select the default immediately and report the expression
  error in the status. This does not continue searching later cases.

A selected value input must be connected and produce a value. Configuring a
label and expression does not supply that input's payload.

## A render selector from a concrete workflow

The isometric workflow contains a dynamic render switch with cases for
Shaded, Flat, Albedo, Occlusion, Xray, Wireframe, and Depth. A reviewed
[case configuration](../examples/render-case-config.json) reproduces these
selector values without exporting the complete application graph.

For example, the beginning of `case_config` is:

```json
[
  { "label": "shaded", "expression": "selector == \"Shaded\"" },
  { "label": "flat", "expression": "selector == \"Flat\"" }
]
```

With `selector` equal to `Flat`, the complete example selects case 2 and its
`case_2_value` payload. In the dynamic node, ComfyUI groups the growing sockets
under `case_values`; serialized socket names may therefore appear as
`case_values.case_2_value`. Connect the intended text or value through the
node interface, and connect an explicit default value.

The JSON file is a configuration fragment for an already installed node,
not an importable ComfyUI workflow. Its expressions and case resolution were
tested directly against the installed expression engine. It does not create
the corresponding render instruction payloads or call an image model.

## A material-family selector

The same isometric graph uses expression switches for material families.
The shorter [material configuration](../examples/material-family-case-config.json)
contains Metals, Glass, and Wood, extracted as a focused example from that
larger selection pattern.

For `selector == "Glass"`, case 2 chooses the connected glass-family value.
Selecting a family does not by itself apply material pixels or resolve every
material-library reference. Subsequent host nodes and instruction blocks
perform the relevant preparation.

## Relationship to VIPERTEXT

These graph nodes provide executable conditional selection. They do not
parse a whole `.vipertext` document, resolve every `use` import, enforce
semantic priorities, or execute the proposed textual `taskflow` syntax.

A typical division of responsibility is:

1. A graph selector chooses an instruction block or typed value.
2. The MF-DIGE assembler combines the selected text and other inputs.
3. Adapter and model nodes prepare and submit the request.
4. The resulting image is inspected against the task's visual requirements.

See the [workflow studies](workflow-case-studies.md) for the actual saved
graph evidence and the [verification record](verification.json) for the
checks and their limits.
