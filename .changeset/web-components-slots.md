---
"@prestashopcorp/puik-components": patch
"@prestashopcorp/puik-web-components": patch
---

[Alert][Radio][Switch][Textarea][Tooltip] As web components, content passed through a slot now shows without the matching attribute: the alert description, the radio and switch labels, the textarea `hint` and `error`, the tooltip `heading` and `description`. It used to be dropped unless the attribute was also set.
