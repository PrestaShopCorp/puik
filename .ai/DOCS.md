---
paths:
  - "docs/**"
  - "packages/components/**/stories/**"
---

# Documentation (`docs/`)

Two independent documentation sites. A component change usually lands in
both. Repository-wide rules: [CONTEXT.md](CONTEXT.md).

| | `docs/storybook` | `docs/vitepress` |
| --- | --- | --- |
| Package | `@prestashopcorp/puik-docs` | `@prestashopcorp/puik-user-docs` |
| Audience | contributors: every variant, every state | consumers: how to use the component |
| Run | `pnpm dev:storybook` | `pnpm dev:vitepress` |
| Published | Chromatic, on every PR | uikit.prestashop.com |

Both read the built theme: run `pnpm build` (or let the `dev:*` scripts rebuild
it) before trusting what you see.

## Storybook

Stories live **next to the components**:
`packages/components/<name>/stories/<name>.stories.ts`. `docs/storybook` only
holds the configuration (`.storybook/main.ts`, `.storybook/preview.ts`) and the
introduction pages under `stories/`.

- Title: `Components/<PascalName>`.
- Build the `argTypes` options from the exported enums
  (`Object.values(PuikBadgeVariants)`) so the stories cannot drift from the API.
- Document every prop: `control`, `description`, and `table.type` /
  `table.defaultValue` summaries.
- `pnpm typecheck:stories` still reports errors in the existing stories
  (non-blocking in CI). Do not add new ones: check that the story you touch
  does not appear in its output.
- `autodocs` is on globally and `@storybook/addon-a11y` is active: **a story
  with accessibility violations is a failing story.**
- Chromatic diffs every story, so a new story is a new visual baseline to
  accept in "UI Review". `chromatic: { pauseAnimationAtEnd: true }` is global;
  animated components may need their own parameters.

## VitePress

One page per component, `src/vue-components/<name>.md`, in three parts:

1. **Frontmatter**: `description`, `name`, `outline: deep`.
2. **A `<script setup>` block** importing the live demo from
   `@vitepress/components/<PascalName>.vue` plus the `DataAttributes` and
   `ComponentOverview` utilities, and declaring the `attributes` array that
   feeds the props table (one entry per prop: `prop`, `type`, `default`,
   `description`, `required`, and `details` for enums).
3. **The body**: `# Title`, prose, an `Overview` section wrapping the demo in
   `<ComponentOverview>`, a `::: details Show Code` block repeating the demo
   source, then `## API Reference` rendering `<DataAttributes>`.

Easy to forget:

- the demo component `.vitepress/theme/components/<PascalName>.vue`: the page
  imports it and the build fails without it;
- the sidebar entry in `.vitepress/config.mts`, in alphabetical order;
- the `attributes` array is hand-written and nothing checks it against the
  real props: add, rename or remove a prop there in the same change.

Known gap: the Carousel has no VitePress page yet.
