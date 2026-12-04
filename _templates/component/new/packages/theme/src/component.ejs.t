---
to: packages/theme/src/puik-<%= h.changeCase.param(name) %>.css
---
@reference './theme.css';
@reference './typography.css';

/* Use Tailwind utilities through @apply, never raw hex colors.
   Class names follow BEM: .puik-<block>__<element>--<modifier> */
.puik-<%= h.changeCase.param(name) %> {
  @apply block;
}
