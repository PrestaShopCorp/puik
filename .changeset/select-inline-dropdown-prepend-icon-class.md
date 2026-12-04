---
"@prestashopcorp/puik-components": minor
"@prestashopcorp/puik-theme": minor
---

feat: [Select] add the `inlineDropdown` and `prependInputIconClass` props, hide the text caret

- `inlineDropdown` renders the dropdown in the document flow, so a modal grows with it instead of clipping it
- `prependInputIconClass` sets a class on the prepended icon (e.g. a text color)
- the select field no longer shows a text caret or a text cursor, as it cannot be typed in
