---
paths:
  - "packages/theme/**"
---

# Theme (`packages/theme`)

Every CSS class PUIK renders, published as `@prestashopcorp/puik-theme`.
Repository-wide rules: [CONTEXT.md](CONTEXT.md).

**There is no CSS anywhere else.** No `<style>` block in an SFC, no inline
`style` attribute. If a component needs a rule, it belongs here.

## Build

Tailwind v4 through PostCSS (`@tailwindcss/postcss`, then cssnano). There is no
`tailwind.config.js` in this package.

```sh
pnpm build:theme                                    # once
pnpm --filter @prestashopcorp/puik-theme dev        # watch
```

`postcss ./src/*.css --dir ./dist` compiles **each file on its own**. Consumers
import `dist/index.css`, or one file through the `./*` export
(`@prestashopcorp/puik-theme/puik-button.css`, which is how the web components
inline their styles). An edit under `src/` is invisible until the theme is
rebuilt; `dev:playground` and `dev:storybook` rebuild it for you.

## Files

- `theme.css`: the design tokens in an `@theme` block (fonts, the color scale,
  spacing, breakpoints). **The only place a hex value belongs.**
- `typography.css`: the `puik-*` text utilities (`puik-body-default-medium`...).
- `base.css`, `font.css`, `elevation.css`, `grid.css`, `animations.css`,
  `screen-reader.css`, `scrollbar.css`, `tailwind-preflight.css`: foundations.
- `puik-<component>.css`: one file per component (and per sub-component).
- `index.css`: nothing but `@import` lines. **A component stylesheet missing
  from it is silently dropped from the bundle.**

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

- The `@reference` lines are mandatory: each file is compiled alone, so without
  them the tokens and utilities are out of scope and `@apply` fails.
- **BEM, always prefixed `puik-`**: `.puik-block__element--modifier`, the block
  being the component's kebab-case name.
- Build rules with `@apply` over design-system utilities. A raw hex color or a
  magic pixel value means a token is missing: raise it as a design-system
  question (see [FIGMA.md](FIGMA.md)) instead of hardcoding it. ESLint warns on
  hex literals in `packages/**` TypeScript and templates.
- Add the matching `@import './puik-<name>.css';` to `index.css`.
- A web component inlines only the files its wrapper lists: a new stylesheet a
  component depends on must be added there too (see
  [WEB-COMPONENTS.md](WEB-COMPONENTS.md)).

## Breakpoints

Use the Tailwind responsive variants (`md:`, `lg:`). In hand-written CSS:

- a media query against a custom property, `@media (max-width: var(--screen-xs))`,
  does not work: browsers ignore it silently;
- Tailwind only emits the variables it uses, so `var(--text-sm)` in plain CSS
  can point at nothing. Resolve a token at build time with `--theme()`:
  `font-size: --theme(--text-sm inline);`, `@media (width >= --theme(--breakpoint-md))`;
- `--theme()` only resolves Tailwind namespaces (`--breakpoint-*`, `--text-*`,
  `--color-*`...), not a custom token such as `--screen-xs`: the build fails
  with "Could not resolve value for theme function". Use the literal value
  with a comment pointing at the token.
