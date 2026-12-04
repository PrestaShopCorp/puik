---
to: packages/theme/src/index.css
inject: true
skip_if: puik-<%= h.changeCase.param(name) %>\.css
append: true
eof_last: false
---
@import './puik-<%= h.changeCase.param(name) %>.css';
