---
paths:
  - "packages/web-components/**"
---

# Web components (`packages/web-components`)

Every Vue component, wrapped as a custom element with Vue's
`defineCustomElement`, published as `@prestashopcorp/puik-web-components`.
Repository-wide rules: [CONTEXT.md](CONTEXT.md).

## A wrapper

```ts
import { defineCustomElement } from '../utils/defineCustomElement';
import { PuikModal } from '@prestashopcorp/puik-components';
import type { CustomElementWithName } from '../types';

import preflightStyles from '@prestashopcorp/puik-theme/tailwind-preflight.css?inline';
import baseStyles from '@prestashopcorp/puik-theme/base.css?inline';
import modalStyles from '@prestashopcorp/puik-theme/puik-modal.css?inline';
import buttonStyles from '@prestashopcorp/puik-theme/puik-button.css?inline';

const PuikModalCe = defineCustomElement(PuikModal, {
  styles: [preflightStyles, baseStyles, modalStyles, buttonStyles]
}) as CustomElementWithName;
PuikModalCe.ceName = 'puik-modal-ce';

export default PuikModalCe;
```

- The element renders in a **shadow root**: the page's CSS does not reach it.
  It gets exactly the stylesheets listed in `styles`, so list the component's
  own file **and the file of every PUIK component it renders inside**
  (a modal renders buttons, icons and tooltips). A missing entry gives an
  unstyled part, with no error anywhere.
- Import `defineCustomElement` from `../utils/defineCustomElement`, never from
  `vue`: the PUIK one first gives Vue's compile-time flags their defaults, so a
  consumer without the Vue plugin does not get a `ReferenceError` on mount.
  ESLint (`no-restricted-imports`) fails the import from `vue`.
- `ceName` is `puik-<name>-ce`. `initAllWeb(suffix)` replaces `ce` with the
  suffix to build the tag name; consumers may also register an element under
  any name with `customElements.define` or `initCe`.
- Register a new wrapper in [index.ts](../packages/web-components/index.ts):
  import, named export, and an entry in the `components` array.

## Shadow DOM rules for the Vue components

A Vue component that works in the playground can still break as a custom
element. In `packages/components`:

- never query through `document` (`document.querySelector`,
  `document.getElementById`): use a template ref, or `el.getRootNode()`;
- a `Teleport` to `body` leaves the shadow root, and with it the styles.

Eleven wrappers are commented out in `index.ts` today (modal, select, input,
menu and its items, pagination, table, sortable-list, sidebar-group-item).
Do not re-enable one without rendering it inside an element with
`attachShadow()` and exercising its keyboard behaviour.
