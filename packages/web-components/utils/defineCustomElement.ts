import { defineCustomElement as vueDefineCustomElement } from 'vue';

// Vue's esm-bundler build leaves its compile-time feature flags for the
// consumer's bundler to replace. `@vitejs/plugin-vue` does it; without it the
// flags stay free identifiers, and a custom element reads
// `__VUE_PROD_DEVTOOLS__` when it mounts, before Vue gives the flags a default:
// the production build throws a ReferenceError and renders nothing. Give them
// Vue's own defaults on `globalThis`, unless the bundler or the page set them.
const VUE_FEATURE_FLAG_DEFAULTS = {
  __VUE_OPTIONS_API__: true,
  __VUE_PROD_DEVTOOLS__: false,
  __VUE_PROD_HYDRATION_MISMATCH_DETAILS__: false
} as const;

const setVueFeatureFlagDefaults = (): void => {
  const target = globalThis as Record<string, unknown>;
  for (const [flag, value] of Object.entries(VUE_FEATURE_FLAG_DEFAULTS)) {
    if (typeof target[flag] !== 'boolean') {
      target[flag] = value;
    }
  }
};

// Vue's `defineCustomElement`, called by every wrapper, so that the flags are
// set before any element can mount, however it is registered (`initAllWeb`,
// `initCe` or `customElements.define`). A side-effect-only import would not
// do: the package is `sideEffects: false`.
export const defineCustomElement = ((...args: Parameters<typeof vueDefineCustomElement>) => {
  setVueFeatureFlagDefaults();
  return vueDefineCustomElement(...args);
}) as typeof vueDefineCustomElement;

export default defineCustomElement;
