# @prestashopcorp/puik-components

## 2.9.0

### Minor Changes

- 12120e3: [Modal] Add the `contentOverflowVisible` prop

  - lets a dropdown or a popover opened from the modal content overflow the modal instead of being clipped

- 1a030cf: [Modal] Add a `title-icon` slot: it replaces the `titleIcon` icon in the same round background, so the icon can take its own color (issue #551). The slot passes `fontSize`, the size the header expects.
- a40b5cb: [Modal] Align the component with the Figma design kit (issue #531)

  - `titleIcon` is now honoured on the `destructive` variant, which keeps `warning` as its default icon.
  - A long title wraps on several lines instead of being truncated, and it no longer shows a tooltip. The title icon and the close button stay on its first line.
  - The close button clickable area goes from 36 × 36 to 48 × 48.
  - The second ("Cancel") button uses the `text` variant on the `feedback` and `destructive` variants (it used `secondary` and `tertiary`). The `dialog` variant is unchanged.

- 74acc7b: [Alert] Update PuikAlert to match the new Alert Banner design

  - Add `disableBackground`, which combined with the borders renders the new `outlined` style (white background + colored border) on the 4 variants
  - Add an optional inline link below the description: `inlineLinkLabel`, `internalInlineLink`, `externalInlineLink`, `inlineLinkTarget`, `ariaLabelInlineLink` and the `clickInlineLink` event. Distinct from `linkLabel`, which remains the text button of the actions area
  - Render the close button as a real focusable `<button>`, labelled by the new `puik.alert.closeBtnLabel` translation key (`en` and `fr`) and overridable per instance with `ariaLabelClose`
  - Display the leading icon in a round container tinted with the alert color
  - Switch the title typography to Body default bold instead of `puik-h3`
  - Rework the layouts: on small screens the close button moves next to the text and the actions drop to their own full-width row

  Existing props keep working, but the internal markup changed: the `puik-alert__content` wrapper is replaced by `puik-alert__icon-wrapper` and `puik-alert__actions`, and the close button is now a `button` element carrying the `puik-alert__close` class.

- 9a94a6c: [Select] Add the `inlineDropdown` and `prependInputIconClass` props, hide the text caret

  - `inlineDropdown` renders the dropdown in the document flow, so a modal grows with it instead of clipping it
  - `prependInputIconClass` sets a class on the prepended icon (e.g. a text color)
  - the select field no longer shows a text caret or a text cursor, as it cannot be typed in

- 50c36a6: [Snackbar] Align the Snackbar with the Toast design kit

  - Add the `reverse` and `warning` values to `PuikSnackbarVariants`
  - Every variant now uses a light background with `primary` text, icon and close button, and `warning`, `danger` and `success` show a leading icon
  - Typography, spacing, 450px width, drop shadow and `PuikButton` `text` action and close button aligned with the design kit
  - The close button `aria-label` now comes from the `puik.snackbar.closeBtnLabel` locale key instead of a hardcoded English label

  **Visual change:** `default`, `danger` and `success` change appearance. `default` moves from the dark `primary` background with white text to `primary-400`, and `danger` / `success` from saturated `red` / `green` with white text to light `red-100` / `green-100`; all three now use dark `primary` text, and `danger` and `success` gain a leading icon. Check any custom CSS override on `.puik-snackbar-root`.

### Patch Changes

- 853346f: [Card] The card is no longer a tab stop (pass `tabindex` to make it focusable)
- 1d9d7c9: [Icon][Link][Input] Keep icons intact when the browser translates the page

  Icons are Material Symbols ligatures, so their name is plain text that browser translation (Google Translate) used to translate and break. `PuikIcon`, the `_blank` icon of `PuikLink` and the number controls and reveal-password icons of `PuikInput` now carry `translate="no"`.

- a224027: [Modal] Escape closes the dialog variant, like the other variants
- 7fb637e: [NotificationBar] Do not start the message rotation during server-side rendering

  With several messages, rendering the component on the server (Nuxt, VitePress) left an interval running that crashed the process 5 seconds later (`Cannot read properties of undefined (reading 'classList')`). The rotation now only starts once the messages are rendered in the browser.

- 72d9741: [Select] Escape closes the open list only, no longer the modal around it
- 08f02c3: [Select] Arrow keys and the dropdown position work when the select is rendered inside a shadow root
- dcbcb40: [Snackbar] Fix the accessibility violations axe-core reported on displayed snackbars (issue #539): the toasts and their container are now `div` elements instead of a list whose items carried `role="alert"`, and the two focus guards around the toasts are no longer `aria-hidden` while focusable.
- 4a73a5f: [TabNavigation] Arrow keys work when the component is rendered inside a shadow root
- 0a7c368: [Button] Never underline the icon in the text variants

  - The icon of a `text` / `text-reverse` button is no longer underlined, in any state, which makes an icon only button match the design kit
  - `PuikButton` now wraps its default slot in a `span.puik-button__label`, which carries the underline: code targeting `.puik-button > span` or the button text node in CSS or in end-to-end selectors has to be updated
  - An icon of a text button must be set through the `left-icon` / `right-icon` props: a `PuikIcon` placed in the default slot lands inside the label and is underlined with it
  - The label reproduces the button's flex layout (`inline-flex`, `items-center`, the button's `gap`), so default slot content that relied on the button's gap (an icon next to a text label) keeps the spacing it had
  - Plain HTML/CSS usage of `puik-button.css` without a `.puik-button__label` element keeps its current rendering

- d57e40c: [Alert][Radio][Switch][Textarea][Tooltip] As web components, content passed through a slot now shows without the matching attribute: the alert description, the radio and switch labels, the textarea `hint` and `error`, the tooltip `heading` and `description`. It used to be dropped unless the attribute was also set.
- Updated dependencies [12120e3]
- Updated dependencies [1a030cf]
- Updated dependencies [a40b5cb]
- Updated dependencies [74acc7b]
- Updated dependencies [9a94a6c]
- Updated dependencies [2a9108d]
- Updated dependencies [50c36a6]
- Updated dependencies [5f31d96]
- Updated dependencies [0a7c368]
- Updated dependencies [cc70027]
- Updated dependencies [df16be7]
  - @prestashopcorp/puik-theme@3.0.0

## 2.8.1

### Patch Changes

- fix npm publish version tag
- Updated dependencies
  - @prestashopcorp/puik-theme@2.8.1

## 2.8.0

### Minor Changes

- feat(carousel): add new Carousel component

  New component with full embla-carousel integration:

  - `PuikCarousel`, `PuikCarouselContent`, `PuikCarouselItem`
  - `PuikCarouselNext`, `PuikCarouselPrevious`, `PuikCarouselIndicators`
  - Horizontal and vertical orientation
  - Configurable navigation buttons, indicators and accessibility props
  - Keyboard navigation support
  - Full embla-carousel event and method exposure
  - Web component (`PuikCarouselCe`) and theme CSS included

- feat(select): enhance dropdown with description, tag and rich option support

  - Add description and tag display in dropdown options
  - Add icon support and `selected-tag` slot for rich option tags
  - Display selected tag in input field for rich options
  - Fix fuzzy search: use substring match instead of per-character search
  - Fix multiSelect: prevent single-select inputs from rendering in multiSelect mode

- feat(tab-navigation): add `to` prop for Vue Router nested route support

### Patch Changes

- Updated dependencies
- Updated dependencies
  - @prestashopcorp/puik-theme@2.8.0

## 2.7.0

### Minor Changes

- release Puik v2.7.0

### Patch Changes

- Updated dependencies
  - @prestashopcorp/puik-theme@2.7.0

## 2.6.0

### Minor Changes

see changelog - https://github.com/PrestaShopCorp/puik/releases/tag/v2.6.0

### Patch Changes

- Updated dependencies
  - @prestashopcorp/puik-theme@2.6.0

## 2.5.1

### Patch Changes

- patch v2.5.1
- Updated dependencies
  - @prestashopcorp/puik-theme@2.5.1

## 2.5.0

### Minor Changes

- see changelog - https://github.com/PrestaShopCorp/puik/releases/tag/v2.5.0

### Patch Changes

- Updated dependencies
  - @prestashopcorp/puik-theme@2.5.0

## 2.4.0

### Minor Changes

- see changelog - https://github.com/PrestaShopCorp/puik/releases/tag/v2.4.0

### Patch Changes

- Updated dependencies
  - @prestashopcorp/puik-theme@2.4.0

## 2.3.0

### Minor Changes

- see changelog - https://github.com/PrestaShopCorp/puik/releases/tag/v2.3.0

### Patch Changes

- Updated dependencies
  - @prestashopcorp/puik-theme@2.3.0

## 2.2.0

### Minor Changes

- see changelog - https://github.com/PrestaShopCorp/puik/releases/tag/v2.2.0

### Patch Changes

- Updated dependencies
  - @prestashopcorp/puik-theme@2.2.0

## 2.1.0

### Minor Changes

- see changelog - https://github.com/PrestaShopCorp/puik/releases/tag/v2.1.0

### Patch Changes

- Updated dependencies
  - @prestashopcorp/puik-theme@2.1.0

## 2.0.1

### Patch Changes

- update documentations (storybook and readme's), patch link component (style defaut link for visited state)
- Updated dependencies
  - @prestashopcorp/puik-theme@2.0.1

## 2.0.0

### Major Changes

- ad02b14: Init Puik v2

  For more informations, please refer to the [release-notes-v2](../RELEASE-NOTES-V2.md) and [readme file](../RELEASE-NOTES-V2.md)

### Minor Changes

- 86b0a60: update pnpm version and fix ci workflows
- 62b93eb: update dependencies

### Patch Changes

- e1968b8: merge main branch (see release v1.14.2) and update packages descriptions
- 13cc8a6: - Changing package descriptions.
  - upgrade unplugin-vue-components
- Updated dependencies [e1968b8]
- Updated dependencies [86b0a60]
- Updated dependencies [13cc8a6]
- Updated dependencies [62b93eb]
- Updated dependencies [ad02b14]
  - @prestashopcorp/puik-theme@2.0.0

## 2.0.0-beta.4

### Minor Changes

- update pnpm version and fix ci workflows

### Patch Changes

- Updated dependencies
  - @prestashopcorp/puik-theme@2.0.0-beta.4

## 2.0.0-beta.3

### Minor Changes

- update dependencies

### Patch Changes

- Updated dependencies
  - @prestashopcorp/puik-theme@2.0.0-beta.3

## 2.0.0-beta.2

### Patch Changes

- merge main branch (see release v1.14.2) and update packages descriptions
- Updated dependencies
  - @prestashopcorp/puik-theme@2.0.0-beta.2

## 2.0.0-beta.1

### Patch Changes

- 13cc8a6: - Changing package descriptions.
  - upgrade unplugin-vue-components
- Updated dependencies [13cc8a6]
  - @prestashopcorp/puik-theme@2.0.0-beta.1

## 2.0.0-beta.0

### Major Changes

- Init Puik v2 beta

  For more informations, please refer to the [release-notes-v2](../RELEASE-NOTES-V2.md) and [readme file](../RELEASE-NOTES-V2.md)

### Patch Changes

- Updated dependencies
  - @prestashopcorp/puik-theme@2.0.0-beta.0
