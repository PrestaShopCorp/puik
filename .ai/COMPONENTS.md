---
paths:
  - "packages/components/**"
  - "packages/puik/**"
  - "_templates/**"
---

# Components (`packages/components`)

The Vue 3 library, published as `@prestashopcorp/puik-components`. Every
component is also shipped as a custom element (see
[WEB-COMPONENTS.md](WEB-COMPONENTS.md)), and its CSS lives in the theme (see
[THEME.md](THEME.md)). Repository-wide rules: [CONTEXT.md](CONTEXT.md).

## Anatomy: the places a component lives

`pnpm component --name my-component` creates or injects into all of them. If you
add a component, or a sub-component, by hand, do not forget any.

```plaintext
packages/components/my-component/
  index.ts                            # export const PuikMyComponent = ...
  src/my-component.ts                 # the contract: props interface, enums, Instance type
  src/my-component.vue                # the SFC
  stories/my-component.stories.ts     # Storybook
  test/my-component.spec.ts           # Vitest
packages/components/index.ts          # + export * from './my-component'
packages/puik/component.ts            # + import and entry in the default array
packages/puik/global.d.ts             # + GlobalComponents entry
packages/theme/src/puik-my-component.css
packages/theme/src/index.css          # + @import './puik-my-component.css'
packages/web-components/components/my-component.ts
packages/web-components/index.ts      # + import, export and components entry
docs/vitepress/.vitepress/theme/components/MyComponent.vue   # live demo
docs/vitepress/src/vue-components/my-component.md            # doc page
docs/vitepress/.vitepress/config.mts                         # sidebar entry
.changeset/add-my-component.md                               # version bump
```

The generator appends the sidebar entry at the `hygen:vue-components` marker:
move it back into alphabetical order. The `new-component` skill walks through
the whole procedure.

## `index.ts`

```ts
import MyComponent from './src/my-component.vue';

export const PuikMyComponent = MyComponent;
export default PuikMyComponent;

export * from './src/my-component';
```

## `src/my-component.ts`: the contract, never the implementation

- String enums for closed sets: `PuikMyComponentVariants`,
  `PuikMyComponentSizes`. Props accept the template-literal union so plain
  strings work too: `variant?: \`${PuikMyComponentVariants}\``
  (see [button.ts](../packages/components/button/src/button.ts)).
- The `MyComponentProps` interface, every prop optional unless it truly is not.
- `export type MyComponentInstance = InstanceType<typeof MyComponent>;`
- Emits as an exported array when there are any (`modalEmits`).
- Shared state between a component and its sub-components goes through
  `provide`/`inject` with an exported `InjectionKey` (`accordion-group`,
  `button-group`, `tab-navigation`).

Stories and VitePress pages build their option lists from these enums, so a
new variant propagates to the docs.

## `src/my-component.vue`

These hold across all 62 SFCs:

- `defineOptions({ name: 'PuikMyComponent' })`.
- `defineProps<MyComponentProps>()`, wrapped in `withDefaults` when there are
  defaults.
- **No `<style>` block, no inline `style` attribute.** The template only
  composes class names; the CSS is in `packages/theme`. ESLint rejects a
  `<style>` block.
- A `dataTest?: string` prop. Two binding forms coexist:
  - plain, `:data-test="dataTest"` (27 components);
  - prefixed per element, so a consumer can target each part:
    `:data-test="dataTest != undefined ? \`select-label-${dataTest}\` : undefined"`
    (20 components: select, table, input, pagination...).
  Follow the form already used by the component you are editing; a new
  component with several targetable parts uses the prefixed form.
- Default user-visible wording goes through `useLocale()` from
  `@prestashopcorp/puik-locale`, never a hardcoded English string. The
  strings themselves are in `packages/locale/lang`.
- Accessibility is part of the component: explicit `aria-*` bindings, an
  accessible name, keyboard operability, focus management for anything that
  opens or traps. The Storybook a11y addon must stay green.
- **Never look an element up through `document`** (`document.querySelector`,
  `document.getElementById`): inside a custom element the component lives in a
  shadow root and the lookup returns `null`. Use a template ref, or
  `el.getRootNode()` when you really need a query.

## Tests

Vitest and `@vue/test-utils`, jsdom. Specs import from the **package name**
(`@prestashopcorp/puik-components`), which resolves to `dist/`:

```sh
pnpm build                                          # a stale dist/ gives wrong results
pnpm exec vitest run packages/components/my-component
```

- Use the `factory(props, options)` pattern of the scaffolded spec.
- Cover the variants, the emitted events and the keyboard behaviour, not just
  the smoke test. Coverage thresholds (60%) apply to
  `packages/components/**/src`.
- Specs are type-checked by `pnpm typecheck`, not by `pnpm build`.
- Never comment a failing test out: fix it or delete it with a reason.

## Dependencies

Several components wrap third-party primitives (`radix-vue`, `@headlessui/vue`,
`embla-carousel`, `sortablejs`). Prefer an existing primitive over a new
dependency: a new one ships to every consumer.
