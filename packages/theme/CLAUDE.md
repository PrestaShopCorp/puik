# packages/theme

Every CSS class PUIK renders, published as `@prestashopcorp/puik-theme`.
Repository-wide rules are in the [root CLAUDE.md](../../CLAUDE.md).

**There is no CSS anywhere else.** No `<style>` block in any SFC, no inline
`style` attribute. If a component needs a rule, it belongs here.

## Build

Tailwind v4 compiled by PostCSS — there is no `tailwind.config.js`:

```sh
pnpm build:theme      # or pnpm --filter @prestashopcorp/puik-theme dev to watch
```

`postcss ./src/*.css --dir ./dist` compiles each file individually, then
cssnano minifies. Consumers import `dist/index.css`, so an edit under `src/`
is invisible until the theme is rebuilt — `dev:playground` and `dev:storybook`
already do it for you.

## Files

- `theme.css` — the design tokens, inside an `@theme` block: fonts, the full
  color scale, spacing, breakpoints. **This is the only place a hex value
  belongs.**
- `typography.css` — the `puik-*` text utilities (`puik-body-default-medium`, …).
- `base.css`, `elevation.css`, `grid.css`, `animations.css`,
  `screen-reader.css`, `scrollbar.css` — foundations.
- `puik-<component>.css` — one file per component.
- `index.css` — nothing but `@import` lines. **A component stylesheet that is
  not imported here is silently dropped from the bundle.**

## Writing a component stylesheet

```css
@reference './theme.css';
@reference './typography.css';

.puik-badge {
  @apply rounded-2xl inline-block py-1 px-3 puik-body-default-medium;
}

.puik-badge--success {
  @apply bg-green-100;
}
```

- The `@reference` lines are mandatory: each file is compiled on its own, so
  without them the tokens and utilities are not in scope and `@apply` fails.
- **BEM, always prefixed `puik-`**: `.puik-block__element--modifier`.
  The block matches the component's kebab-case name.
- Build rules with `@apply` over design-system utilities. A raw hex color or a
  magic pixel value in a component file means a token is missing — raise it as
  a design-system question instead of hardcoding it.
- Add the matching `@import './puik-<name>.css';` to `index.css`.

## Breakpoints

Use the Tailwind responsive variants (`md:`, `lg:`). Writing a media query by
hand against a custom property — `@media (max-width: var(--screen-xs))` — does
not work: browsers ignore it silently.
