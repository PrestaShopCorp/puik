---
to: docs/vitepress/.vitepress/config.mts
inject: true
skip_if: "/vue-components/<%= h.changeCase.param(name) %>'"
before: hygen:vue-components
eof_last: false
---
          { text: '<%= h.changeCase.title(name) %>', link: '/vue-components/<%= h.changeCase.param(name) %>' },
