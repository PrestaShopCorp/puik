---
"@prestashopcorp/puik-components": patch
---

fix: [Icon][Link][Input] keep icons intact when the browser translates the page

Icons are Material Symbols ligatures, so their name is plain text that browser translation (Google Translate) used to translate and break. `PuikIcon`, the `_blank` icon of `PuikLink` and the number controls and reveal-password icons of `PuikInput` now carry `translate="no"`.
