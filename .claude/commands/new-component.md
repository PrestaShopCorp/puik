---
description: Scaffold a new PUIK component and fill in every place it has to exist
argument-hint: <component-name in kebab-case> [what it is for]
---

Create the PUIK component `$1`, starting from the generator and finishing by
hand. Read [CLAUDE.md](../../CLAUDE.md) and
[packages/components/CLAUDE.md](../../packages/components/CLAUDE.md) first if
they are not already in context.

Everything the user said about what this component is for: $ARGUMENTS

## 1. Check it does not exist yet

Look under `packages/components/` and in the sidebar of
`docs/vitepress/.vitepress/config.mts`. A component that exists under another
name is a reason to stop and ask, not to add a second one.

Also look for an open issue describing it (`gh issue list --search "$1"`) —
it usually carries the props, the states and a Figma link worth following.

## 2. Scaffold

```sh
pnpm component --name $1
```

This creates or injects into the eleven places a component lives. Read its
output and check each injection landed: `packages/components/index.ts`,
`packages/puik/component.ts`, `packages/puik/global.d.ts`,
`packages/theme/src/index.css`, `packages/web-components/index.ts`,
`docs/vitepress/.vitepress/config.mts`.

Move the generated sidebar entry back into alphabetical order.

## 3. Fill in the skeleton

In this order, because each step informs the next:

1. **`src/$1.ts`** — the contract first. String enums for every closed set
   (`PuikXVariants`, `PuikXSizes`), the props interface, the `Instance` type.
   Decide the API here before writing any markup.
2. **`src/$1.vue`** — `defineOptions({ name: 'PuikX' })`, props via
   `defineProps<XProps>()` (with `withDefaults` if there are defaults),
   explicit `aria-*` bindings, a `:data-test="dataTest"` binding, and
   `useLocale()` for any default user-visible string. **No `<style>` block.**
3. **`packages/theme/src/puik-$1.css`** — BEM classes prefixed `puik-`, built
   with `@apply` over design-system utilities. No raw hex values: if a token is
   missing, say so rather than hardcoding a color.
4. **`test/$1.spec.ts`** — cover the variants and the emitted events, not just
   the smoke test. Coverage thresholds are global and at 60%.
5. **`stories/$1.stories.ts`** — one story per variant, `argTypes` built from
   the exported enums so the docs cannot drift from the API.
6. **The VitePress page and its demo** — fill in the `TODO`s, and make the
   `attributes` array match the real props exactly.
7. **The changeset** — keep only the packages you actually touched, and write
   a changelog-sized summary.

## 4. Verify

```sh
pnpm build
pnpm lint
pnpm exec vitest run packages/components/$1
```

Then look at it: `pnpm dev:storybook`, and check the a11y addon is green for
every story.

## 5. Report

Tell the user what the component's API ended up being (props, enums, events,
slots), what you could not decide alone, and anything the design left open.
Do not commit or open a pull request unless they ask.
