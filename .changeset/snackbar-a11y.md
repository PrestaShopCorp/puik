---
"@prestashopcorp/puik-components": patch
---

[Snackbar] Fix the accessibility violations axe-core reported on displayed snackbars (issue #539): the toasts and their container are now `div` elements instead of a list whose items carried `role="alert"`, and the two focus guards around the toasts are no longer `aria-hidden` while focusable.
