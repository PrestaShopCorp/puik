# Figma

The source of truth for how a component looks is the **PUiK: PrestaShop Core
Design Kit** in Figma. Design issues in this repository (`[Design] [Snackbar]
...`) link straight to a node in it, and that link is the specification: the
issue text only summarises it.

When a change starts from a design:

- Read the design through a Figma integration that returns structured data
  (with the Figma MCP server: `get_design_context` on the node, and
  `get_variable_defs` for the variables). **Do not work from a screenshot**: it
  loses the variant matrix, the exact spacing and the variable names, which is
  all of what you need.
- Measure against the parent frame, not the isolated node. One node's padding
  describes that instance; the frame describes the rule.
- Figma variables map onto the tokens in `packages/theme/src/theme.css`. A
  design color with no token is a design-system decision to raise, not a hex
  value to paste into a component stylesheet.
- The design can be ahead of the code, and sometimes behind it. When they
  disagree, say which one you think is stale rather than silently picking one.

The `figma-check` skill runs this comparison and reports the gaps without
changing anything.
