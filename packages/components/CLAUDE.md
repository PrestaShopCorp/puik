# packages/components

The Vue 3 library, published as `@prestashopcorp/puik-components`.
Repository-wide rules are in the [root CLAUDE.md](../../CLAUDE.md).

## Layout of one component

```plaintext
my-component/
  index.ts                        # public export
  src/my-component.ts             # props interface, enums, Instance type
  src/my-component.vue            # SFC, no <style> block
  stories/my-component.stories.ts
  test/my-component.spec.ts
```

`index.ts` always follows the same shape:

```ts
import MyComponent from './src/my-component.vue';

export const PuikMyComponent = MyComponent;
export default PuikMyComponent;

export * from './src/my-component';
```

and the component is re-exported from [index.ts](index.ts).

## src/my-component.ts

Holds the contract, never the implementation:

- string enums for closed sets — `PuikMyComponentVariants`, `PuikMyComponentSizes`;
- the `MyComponentProps` interface, with every prop optional unless it truly
  is not;
- `export type MyComponentInstance = InstanceType<typeof MyComponent>;`.

Both the stories and the VitePress page read these enums to build their
option lists, so adding a variant there propagates to the docs.

## src/my-component.vue

- `defineOptions({ name: 'PuikMyComponent' })` — all 64 components do this.
- `defineProps<MyComponentProps>()`, wrapped in `withDefaults` when needed.
- Only class composition in the template; the CSS is in
  [packages/theme](../theme/CLAUDE.md).
- Reach for `useLocale()` (`@prestashopcorp/puik-locale`) for any default
  user-visible string.
- Sub-components that share state use `provide`/`inject` with an exported
  injection key (see `button-group`, `tab-navigation`).

## Tests

```sh
pnpm build                                        # tests resolve dist/, not src/
pnpm exec vitest run packages/components/my-component
```

Specs import from `@prestashopcorp/puik-components`, not by relative path.
They are **not** type-checked by `pnpm build` (`tsconfig.build.json` excludes
`**/test` and `**/stories`), so a type error there surfaces only at runtime.

Coverage thresholds are global, 60%. A new component with only the scaffolded
smoke test will drag them down — cover the variants and the emitted events.

## Dependencies

Several components wrap third-party primitives (`radix-vue`, `@headlessui/vue`,
`embla-carousel`, `sortablejs`). Prefer an existing primitive over a new
dependency; adding one changes what every consumer ships.
