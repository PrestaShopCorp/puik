---
"@prestashopcorp/puik-components": patch
---

Fix the component specs so they type-check: test helpers are now typed, two
breadcrumb assertions that asserted nothing have been turned into real ones,
and a shadowed loop index in the table specs has been removed. Test-only, no
change to the published components.
