---
description: Compare a PUIK component against its Figma design and list the gaps
argument-hint: <figma url> [component name]
---

Compare a component in this repository against the PUIK design kit in Figma and
report every difference. **Read only — do not change code during this command.**

Figma URL and component: $ARGUMENTS

## Prerequisites

This needs the Figma MCP server. If its tools are not available, say so and
stop: a screenshot of a Figma frame is not an acceptable substitute, because it
loses the variables, the spacing values and the variant matrix, which is
exactly what is being compared.

## Method

1. **Read the design properly.** Use `get_design_context` on the node in the
   URL, not a screenshot. Pull `get_variable_defs` too: the design tokens are
   the common language between Figma and `packages/theme/src/theme.css`.

2. **Measure against the parent frame.** A value read off a single node means
   little on its own. Check spacing and sizing against the frame that contains
   it, so you report the intended rule rather than one instance of it.

3. **Read the component as it is shipped**, all of it:
   - `packages/components/<name>/src/<name>.ts` — the variants and sizes
     that actually exist;
   - `packages/theme/src/puik-<name>.css` — the rules that actually render;
   - `packages/theme/src/theme.css` — whether the colors the design asks for
     exist as tokens at all.

4. **Compare, in this order**: the variant matrix, then colors, then spacing
   and sizing, then typography, then icons, then states (hover, focus,
   disabled, loading), then accessible names and roles.

## Report

A table, one row per difference: property, what Figma says, what the code does,
and how it should be resolved. Then, separately:

- **Missing tokens** — colors or values the design uses that have no equivalent
  in `theme.css`. These are a design-system decision, not something to hardcode
  in a component stylesheet.
- **Deliberate differences** — where the code looks right and the design looks
  stale, or the opposite. Say which you think it is and why.
- **What you could not check** — nodes the MCP server would not return,
  interactions that are not in the file, anything you inferred.

End with the one-line verdict: is the component aligned, or not.

Do not open a pull request, and do not start fixing. The user decides what to
do with the list.
