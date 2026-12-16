---
to: packages/web-components/components/<%= h.changeCase.param(name) %>.ts
---
import { defineCustomElement } from 'vue';
import { Puik<%= h.changeCase.pascal(name) %> } from '@prestashopcorp/puik-components';
import type { CustomElementWithName } from '../types';

import preflightStyles from '@prestashopcorp/puik-theme/tailwind-preflight.css?inline';
import baseStyles from '@prestashopcorp/puik-theme/base.css?inline';
import <%= h.changeCase.camel(name) %>Styles from '@prestashopcorp/puik-theme/puik-<%= h.changeCase.param(name) %>.css?inline';

const Puik<%= h.changeCase.pascal(name) %>Ce = defineCustomElement(Puik<%= h.changeCase.pascal(name) %>, {
  // Add the stylesheet of every PUIK component rendered inside this one
  styles: [preflightStyles, baseStyles, <%= h.changeCase.camel(name) %>Styles]
}) as CustomElementWithName;
Puik<%= h.changeCase.pascal(name) %>Ce.ceName = 'puik-<%= h.changeCase.param(name) %>-ce';

export default Puik<%= h.changeCase.pascal(name) %>Ce;
