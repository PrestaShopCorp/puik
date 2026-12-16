# docs

Two independent documentation sites. A component change usually has to land in
both. Repository-wide rules are in the [root CLAUDE.md](../CLAUDE.md).

| | `docs/storybook` | `docs/vitepress` |
| --- | --- | --- |
| Package | `@prestashopcorp/puik-docs` | `@prestashopcorp/puik-user-docs` |
| Audience | contributors — every variant, every state | consumers — how to use the component |
| Run | `pnpm dev:storybook` | `pnpm dev:vitepress` |
| Published | Chromatic, on every PR | uikit.prestashop.com |

Both read the built theme, so run `pnpm build` (or let the `dev:*` scripts
rebuild it) before trusting what you see.

## Storybook

Stories live **next to the components**, not here:
`packages/components/<name>/stories/<name>.stories.ts`. This package only holds
the configuration ([.storybook/main.ts](storybook/.storybook/main.ts)) and the
introduction pages.

- Title is `Components/<PascalName>`.
- Build the `argTypes` options from the exported enums
  (`Object.values(PuikBadgeVariants)`) so stories cannot drift from the API.
- Document every prop: `control`, `description`, and the `table.type` summary.
- `autodocs` is on globally, and `@storybook/addon-a11y` is active —
  **a story with accessibility violations is a failing story.**
- Chromatic diffs every story, so a new story is also a new visual baseline to
  review. `chromatic: { pauseAnimationAtEnd: true }` is set globally; animated
  components may need their own parameters.

## VitePress

One page per component, in `src/vue-components/<name>.md`, with three parts:

1. **Frontmatter** — `description`, `name`, `outline: deep`.
2. **A `<script setup>` block** importing the live demo from
   `@vitepress/components/<PascalName>.vue` plus the `DataAttributes` and
   `ComponentOverview` utilities, and declaring the `attributes` array that
   feeds the props table (one entry per prop: `prop`, `type`, `default`,
   `description`, `required`, and `details` for enums).
3. **The body** — `# Title`, prose, an `Overview` section wrapping the demo in
   `<ComponentOverview>`, a `::: details Show Code` block repeating the demo
   source, then `## API Reference` rendering `<DataAttributes>`.

Two things are easy to forget:

- the demo component in `.vitepress/theme/components/<PascalName>.vue` — the
  page imports it and the build fails without it;
- the sidebar entry in `.vitepress/config.mts`, kept in alphabetical order.
  `pnpm component` appends new entries at the `hygen:vue-components` marker;
  move them into place.

The `attributes` array is hand-written and nothing checks it against the real
props. When you add, rename or remove a prop, update it in the same change.
