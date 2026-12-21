<div align="center">
  <a href="https://prestashop.com">
    <img src="https://prestashop.com/sites/default/files/email/logo_x2_rebrand.png" alt="Logo" width="420">
  </a>

<h3 align="center">Puik Web Components</h3>

  <p align="center">
    The <b>P</b>restaShop <b>UI</b> <b>K</b>it Web Components
  </p>
  <a href="https://uikit.prestashop.com/">Documentation</a>
</div>

## About The Project

Puik Web Components is a library that aims to provide a complete set of reusable web components based on the PrestaShop Design System for all the PrestaShop ecosystem.

ℹ️ [see list of available Web components](https://github.com/PrestaShopCorp/puik/blob/main/RELEASE-NOTES-V2.md#available-components)

## Prerequisites

- Node.js LTS is required.

## Installation

```shell
# NPM
$ npm install @prestashopcorp/puik-web-components --save

# Yarn
$ yarn add @prestashopcorp/puik-web-components

# pnpm
$ pnpm install @prestashopcorp/puik-web-components
```

### Bundler configuration (projects without the Vue plugin)

The web components are built with Vue, which they import in its `esm-bundler`
build. That build expects the bundler to replace Vue's
[compile-time feature flags](https://vuejs.org/api/compile-time-flags).
`@vitejs/plugin-vue` defines them for you.

**Since 2.9.1, the web components give the flags Vue's default values
themselves** when nothing defined them: a project without the Vue plugin has
nothing to configure. Define them in your bundler only to change a value.

**Up to 2.9.0, a project that does not use the Vue plugin has to define them**:
otherwise the production build renders no web component, and every element
throws `ReferenceError: __VUE_PROD_DEVTOOLS__ is not defined` when it mounts.
The development server is not affected, so the problem only shows up in
production.

With Vite:

```js
// vite.config.js
import { defineConfig } from 'vite';

export default defineConfig({
  define: {
    __VUE_OPTIONS_API__: 'true',
    __VUE_PROD_DEVTOOLS__: 'false',
    __VUE_PROD_HYDRATION_MISMATCH_DETAILS__: 'false',
  },
});
```

With webpack, pass the same three entries to `webpack.DefinePlugin`; with
Rollup, to `@rollup/plugin-replace`.

## Using Puik Web Components

### Global registration

To use all Puik web components in your application, you first need to import and initialize them. Here’s how you can do it:  

```js
import {
  initAllWeb,
  PuikExampleCe,
  PuikAnotherExampleCe,
  // other components...
 } from @prestashopcorp/puik-web-components
 ```

Then, run the following function in your application:  
`initAllWeb();`

For each component, it replaces 'ce' in the component's name with the provided suffix to form the `tagname`.
If no suffix is provided, 'ce' is used as the default suffix

Here’s how you can do it:

```javascript
// Initialize all web components without argument
initAllWeb(); // The tagname for PuikExampleCe will default to 'puik-example-ce'

// Initialize all web components with 'mySuffix' as the suffix
initAllWeb('mySuffix'); // The tagname for PuikExampleCe will be 'puik-example-mySuffix'
```

### On-demand Registration (recommended)

If you only want to use a specific component in your application, you can import and initialize it individually.
In this case you can name your web-component whatever you want.

1 - Import the Web component in JS file and apply one of the following two ways to registering your custom element :

- By using the [`customElements.define`](https://developer.mozilla.org/en-US/docs/Web/API/Web_components/Using_custom_elements#registering_a_custom_element) method :

```js
import { PuikExampleCe } from @prestashopcorp/puik-web-components

customElements.define('your-tagname-here', PuikExampleCe);
```

- Or by using the `initCe` method that you can importing from the package :

```js
import { initCe, PuikExampleCe } from @prestashopcorp/puik-web-components

initCe('your-tagname-here', PuikExampleCe)
```

2 - Then, use your web-component:

```html
<your-tagname-here>
  ...
</your-tagname-here>
```

ℹ️ Web components can use the same props as Vue components
