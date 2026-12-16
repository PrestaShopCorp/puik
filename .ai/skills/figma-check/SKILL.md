---
name: figma-check
description: Compare a PUIK component against its design in the PUiK Figma design kit and list every gap (variants, colors, spacing, typography, states, missing tokens), read-only. Use when given a Figma link for a component, or asked to "check against Figma", "align with the design kit", "compare with the maquette".
---

# Figma check (read-only)

Arguments (Figma URL, then optionally the component name): $ARGUMENTS

**Do not change any code during this check.** The user decides what to do with
the list. Read [FIGMA.md](../../FIGMA.md) first.

## Prerequisite

A Figma integration that returns structured design data (the Figma MCP server).
If none is available, say so and stop: a screenshot is not a substitute, it
loses the variables, the spacing values and the variant matrix, which is
exactly what is compared.

## Method

1. **Read the design properly**: `get_design_context` on the node of the URL,
   and `get_variable_defs` for the variables, which are the common language
   with `packages/theme/src/theme.css`.
2. **Measure against the parent frame**, so you report the intended rule rather
   than one instance of it.
3. **Read the component as it ships**, all of it:
   - `packages/components/<name>/src/<name>.ts`: the variants and sizes that
     exist;
   - `packages/theme/src/puik-<name>.css`: the rules that render;
   - `packages/theme/src/theme.css`: whether the design's colors exist as
     tokens at all.
4. **Compare, in this order**: variant matrix, colors, spacing and sizing,
   typography, icons, states (hover, focus, disabled, loading), accessible
   names and roles.

## Report

A table, one row per difference: property, what Figma says, what the code does,
how it should be resolved. Then:

- **Missing tokens**: values the design uses with no equivalent in `theme.css`.
  A design-system decision, never a hardcoded value.
- **Deliberate differences**: where the code looks right and the design stale,
  or the opposite; say which and why.
- **Not checked**: nodes the integration would not return, interactions not in
  the file, anything inferred.

End with a one-line verdict: aligned or not. Do not start fixing and do not
open a pull request.
