---
'@prestashopcorp/puik-web-components': patch
---

The web components now work in a project that does not use the Vue plugin without any bundler configuration: they give Vue's compile-time feature flags (`__VUE_OPTIONS_API__`, `__VUE_PROD_DEVTOOLS__`, `__VUE_PROD_HYDRATION_MISMATCH_DETAILS__`) Vue's default values when nothing defined them. Until now, such a production build rendered no web component and threw `ReferenceError: __VUE_PROD_DEVTOOLS__ is not defined`. Values your bundler or your page already set are kept.
