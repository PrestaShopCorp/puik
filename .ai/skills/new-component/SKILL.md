---
name: new-component
description: Scaffold a new PUIK component with the generator, then fill in every place it has to exist (contract, SFC, theme, web component, tests, story, VitePress page, changeset) and verify it. Use when asked to create, add or scaffold a component or a sub-component in this repository, e.g. "new component", "add a PuikFoo", "crée le composant".
---

# New PUIK component

Arguments (component name in kebab-case, then what it is for): $ARGUMENTS

Read [COMPONENTS.md](../../COMPONENTS.md), [THEME.md](../../THEME.md),
[WEB-COMPONENTS.md](../../WEB-COMPONENTS.md) and [DOCS.md](../../DOCS.md) first
if they are not already in context.

## 1. Check it does not exist yet

Look under `packages/components/` and in the sidebar of
`docs/vitepress/.vitepress/config.mts`. A component that exists under another
name is a reason to stop and ask, not to add a second one.

Look for the issue describing it (`gh issue list --search "<name>"`): it usually
carries the props, the states and a Figma link (see [FIGMA.md](../../FIGMA.md)).

## 2. Scaffold

```sh
pnpm component --name <name>
```

Read the output and check every injection landed: `packages/components/index.ts`,
`packages/puik/component.ts`, `packages/puik/global.d.ts`,
`packages/theme/src/index.css`, `packages/web-components/index.ts`,
`docs/vitepress/.vitepress/config.mts`. Move the sidebar entry back into
alphabetical order.

## 3. Fill in the skeleton

In this order, each step informs the next:

1. **`src/<name>.ts`**: the contract first. String enums for every closed set,
   the props interface (it already has `dataTest`), the `Instance` type, the
   emits. Decide the API here, before any markup.
2. **`src/<name>.vue`**: explicit `aria-*` bindings, `useLocale()` for default
   wording, template refs instead of `document` lookups. No `<style>` block.
3. **`packages/theme/src/puik-<name>.css`**: BEM classes prefixed `puik-`,
   `@apply` over design-system utilities, no raw hex. A missing token is a
   question for the user, not a hardcoded value.
4. **`packages/web-components/components/<name>.ts`**: add to `styles` the
   stylesheet of every PUIK component this one renders.
5. **`test/<name>.spec.ts`**: variants, emitted events, keyboard behaviour.
6. **`stories/<name>.stories.ts`**: one story per variant, `argTypes` built
   from the enums.
7. **The VitePress page and its demo**: replace the `TODO`s, and make the
   `attributes` array match the real props exactly.
8. **The changeset**: keep only the packages actually touched, and write a
   changelog-sized summary.

## 4. Verify

```sh
pnpm build
pnpm lint
pnpm typecheck
pnpm exec vitest run packages/components/<name>
```

Then `pnpm dev:storybook`: the a11y addon must be green on every story.

## 5. Report

The API the component ended up with (props, enums, events, slots), what you
could not decide alone, and what the design left open. Do not commit or open a
pull request unless asked.
