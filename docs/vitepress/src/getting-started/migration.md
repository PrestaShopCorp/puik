---
description: Getting started - Migration
name: migration
outline: deep
---

# Migration

This page lists the Puik releases that ask something of you when you upgrade, newest first, and what to change. A release that is not listed here can be installed as is: its changes are in the [release notes](https://github.com/PrestaShopCorp/puik/releases) and in the `CHANGELOG.md` of each package.

Versions follow the `@prestashopcorp/puik` package. The theme and the resolver have their own version numbers, given in each section.

## 2.9.0 (theme 3.0.0, resolver 10.0.0)

[Release notes](https://github.com/PrestaShopCorp/puik/releases/tag/v2.9.0)

### Upgrade the packages together

`@prestashopcorp/puik-components` 2.9.0 depends on `@prestashopcorp/puik-theme` 3.0.0, and `@prestashopcorp/puik-resolver` 9.x only accepts the exact versions of the components and the theme it was released with, so npm refuses a partial upgrade:

```sh
npm install @prestashopcorp/puik-theme@^3.0.0 @prestashopcorp/puik-components@^2.9.0 @prestashopcorp/puik-resolver@^10.0.0
```

`@prestashopcorp/puik-web-components` and `@prestashopcorp/puik` 2.9.0 ship the theme 3.0.0 inlined: upgrade them to 2.9.0 as well.

From the resolver 10.0.0 on, its peer dependencies accept any compatible version (`^`): the next minor of the components will not need a new resolver.

### Typography inherits its color

The typography classes (`puik-h1` to `puik-h6`, `puik-jumbotron`, `puik-brand-*`, `puik-body-*`, `puik-body-default-link`, `puik-monospace-*`, `puik-text-button-*`) no longer force the `primary` color (#1d1d1b). They only carry font properties and **inherit their color from their parent**. The default color is set once, on `body` and on the host of the web components.

- A heading or a text inside a container that sets its own `color` (a colored banner, a dark panel, a link) now takes that color. Where it must stay `primary`, set the color on the element.
- If your application sets a `color` on `body`, Puik text takes it too.
- If you import single stylesheets (`typography.css`, `puik-button.css`...) instead of `index.css`, also import `base.css`, which sets the default color:

  ```css
  @import '@prestashopcorp/puik-theme/base.css';
  @import '@prestashopcorp/puik-theme/typography.css';
  ```

- If you load the theme from a CDN without a version (`https://unpkg.com/@prestashopcorp/puik-theme/dist/index.css`), you got 3.0.0 on its release day. Pin `@2.8.1` in the URL until you have migrated.

### Markup changes

Check the CSS and the test selectors that target these elements:

- **Button**: `PuikButton` wraps its default slot in a `span.puik-button__label`. Selectors on `.puik-button > span` or on the button text node have to change. Set the icon of a text button with `left-icon` / `right-icon`: a `PuikIcon` placed in the default slot is underlined with the label.
- **Alert**: the `puik-alert__content` wrapper is replaced by `puik-alert__icon-wrapper` and `puik-alert__actions`; the close button is a `<button class="puik-alert__close">`.
- **Snackbar**: the toasts and their container are `div` elements instead of a list.

### Visual changes

- **Snackbar**: every variant has a light background with dark text (`default` moves from the dark background to `primary-400`, `danger` and `success` to `red-100` and `green-100`). Check your overrides of `.puik-snackbar-root`.
- **Alert**: new Alert Banner design, title in Body default bold instead of `puik-h3`.
- **Modal**: the "Cancel" button of the `feedback` and `destructive` variants uses the `text` variant, and a long title wraps instead of being truncated.

### Locale messages

The close buttons of the Alert and the Snackbar read their accessible name from the new `puik.alert.closeBtnLabel` and `puik.snackbar.closeBtnLabel` keys. If you pass your own locale messages, add both keys.

### Web components without the Vue plugin

Not new in 2.9.0: up to 2.9.0, a project that uses the web components without `@vitejs/plugin-vue` must define Vue's [compile-time feature flags](https://vuejs.org/api/compile-time-flags), otherwise its production build renders no web component (`ReferenceError: __VUE_PROD_DEVTOOLS__ is not defined`). See [Bundler configuration](https://github.com/PrestaShopCorp/puik/blob/main/packages/web-components/README.md#bundler-configuration-projects-without-the-vue-plugin) in the web components README. Since 2.9.1, the web components set the flags themselves: upgrading removes the need for this configuration.

## 2.6.0 (Tailwind CSS v4)

[Release notes](https://github.com/PrestaShopCorp/puik/releases/tag/v2.6.0)

The theme moved to Tailwind CSS v4, which configures Tailwind in CSS instead of a JavaScript file.

- `@prestashopcorp/puik-tailwind-preset` is no longer published (its last version is 2.4.1). Remove it from your dependencies and remove `presets: [puikTailwindPreset]` from your `tailwind.config.{js,ts}`.
- `@prestashopcorp/puik-theme` ships compiled CSS: load it as before (`@prestashopcorp/puik-theme` or `dist/index.css`) and use the `puik-*` classes.
- If your application uses Tailwind CSS v4 too, import the theme **before** Tailwind: the theme starts with the `@import url()` of its fonts, which must precede every other rule, or the icon font is dropped.

  ```css
  @import '@prestashopcorp/puik-theme';
  @import 'tailwindcss';
  ```

## 2.0.0 (from Puik v1)

Puik v2 split the library into separate packages (Vue components, web components, resolver, theme) and moved the Snackbar from Headless UI to Radix Vue. See [the v2 breaking changes](https://github.com/PrestaShopCorp/puik/blob/main/RELEASE-NOTES-V2.md#breaking-changes).
