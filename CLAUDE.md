# Working in PUIK

PUIK (**P**restaShop **UI** **K**it) is the component library of the PrestaShop
design system. Every package here is published to npm, so a change to a
component is a change to a **public API** used by other PrestaShop products.

Read [CONTRIBUTING.md](CONTRIBUTING.md) for the human-facing contribution guide.
This file is the operational one: exact commands, exact file layout, and the
rules a change has to respect.

## Setup

- Node: see [.nvmrc](.nvmrc) (`v22`); the minimum is `>= 20.18.3` and CI runs Node 20.
- Package manager: **pnpm 10.33.0**, pinned in `packageManager`.
  A globally installed pnpm 9 will shadow it — use `corepack pnpm <cmd>` if
  `pnpm -v` does not print 10.x.
- `pnpm install`

## Commands

| Goal | Command | Notes |
| --- | --- | --- |
| Build every package | `pnpm build` | **Run this first.** Tests and docs consume `dist/`, not the sources. |
| Run tests once | `pnpm exec vitest run` | `pnpm test` starts vitest in **watch mode** and never exits. |
| Run one component's tests | `pnpm exec vitest run packages/components/<name>` | |
| Tests + coverage | `pnpm coverage` | What CI runs. Thresholds: 60% (branches, functions, lines, statements). |
| Lint | `pnpm lint` / `pnpm lint:fix` | |
| Playground | `pnpm dev:playground` | Rebuilds the theme first. Edit `playground/src/App.vue` (git-ignored). |
| Storybook | `pnpm dev:storybook` | |
| User docs (VitePress) | `pnpm dev:vitepress` | |
| Scaffold a component | `pnpm component` | See below. |

CI ([.github/workflows/ci.yml](.github/workflows/ci.yml)) runs exactly:
`pnpm i --frozen-lockfile`, `pnpm build`, `pnpm lint`, `pnpm coverage`.
Chromatic publishes Storybook on every PR for visual review.

## Anatomy of a component

A component named `my-component` lives in **11 places**. `pnpm component`
creates or injects into all of them; if you add one by hand, do not forget any.

```plaintext
packages/components/my-component/
  index.ts                            # export const PuikMyComponent = ...
  src/my-component.ts                 # props interface + enums
  src/my-component.vue                # the SFC
  stories/my-component.stories.ts     # Storybook
  test/my-component.spec.ts           # Vitest
packages/components/index.ts          # + export * from './my-component'
packages/puik/component.ts            # + import and default array entry
packages/puik/global.d.ts             # + GlobalComponents entry
packages/theme/src/puik-my-component.css
packages/theme/src/index.css          # + @import './puik-my-component.css'
packages/web-components/components/my-component.ts
packages/web-components/index.ts      # + import, export and components entry
docs/vitepress/.vitepress/theme/components/MyComponent.vue   # live demo
docs/vitepress/src/vue-components/my-component.md            # doc page
docs/vitepress/.vitepress/config.mts                         # sidebar entry
.changeset/*.md                       # version bump
```

`pnpm component` appends the sidebar entry at the end of the list — move it
back into alphabetical order.

## Hard rules

These hold across all 64 existing SFCs. Follow them.

- **No `<style>` block in a `.vue` file, ever.** All CSS lives in
  `packages/theme/src/puik-<name>.css`.
- Every SFC declares `defineOptions({ name: 'PuikMyComponent' })`.
- Props are a `MyComponentProps` interface exported from `src/my-component.ts`,
  consumed with `defineProps<MyComponentProps>()` (plus `withDefaults` when
  there are defaults).
- Variants and other closed sets are **string enums** named `PuikMyComponentVariants`,
  exported from the same file, and accepted as a union of the enum and its
  template-literal form, so plain strings work too (see
  [button.ts](packages/components/button/src/button.ts)).
- Expose a `dataTest?: string` prop and bind it with `:data-test="dataTest"`.
- User-visible default wording goes through `useLocale()` from
  `@prestashopcorp/puik-locale` — never a hardcoded English string.
- Accessibility is part of the component, not an afterthought: explicit `aria-*`
  bindings, and the Storybook a11y addon must stay green.

## Styling

`packages/theme` is Tailwind v4 compiled by PostCSS. A component stylesheet starts
by re-declaring the references it needs:

```css
@reference './theme.css';
@reference './typography.css';

.puik-my-component {
  @apply rounded-2xl inline-block py-1 px-3;
}

.puik-my-component--success {
  @apply bg-green-100;
}
```

- Class names are **BEM**, always prefixed `puik-`:
  `.puik-block__element--modifier`.
- Use `@apply` with design-system utilities. **No raw hex colors, no magic
  pixel values** — if a token is missing, that is a design-system discussion,
  not a local override.
- The `.vue` file only composes class names:

  ```vue
  <button
    class="puik-button"
    :class="[
      `puik-button--${variant}`,
      { 'puik-button--disabled': disabled }
    ]"
  >
  ```

## Tests

Vitest + `@vue/test-utils`, jsdom. The scaffolded spec gives you the `factory`
pattern used everywhere else. Tests import from the **package name**
(`@prestashopcorp/puik-components`), which resolves to `dist/` — so a stale
`dist` makes tests pass or fail for the wrong reason. Run `pnpm build` after
changing a component, before running its tests.

Note: `tsconfig.build.json` excludes `**/stories` and `**/test`, so nothing
type-checks those files. A spec that would not compile still runs.

## Documentation

A component change is not finished until both surfaces are updated:

- **Storybook** (`stories/*.stories.ts`) — one story per variant, `argTypes`
  documenting every prop, generated from the exported enums.
- **VitePress** (`docs/vitepress/src/vue-components/*.md`) — prose description,
  a live demo component under `.vitepress/theme/components/`, and the
  `attributes` array feeding the props table.

## Figma

The source of truth for how a component looks is the **PUiK: PrestaShop Core
Design Kit** in Figma. Design issues in this repository link straight to a node
in it (`[Design] [Snackbar] …` and friends), and that link is the specification
— the issue text is a summary of it.

When a change starts from a design:

- Read the design with the Figma MCP server's `get_design_context`, and pull
  `get_variable_defs` for the variables. **Do not work from a screenshot**: it
  loses the variant matrix, the exact spacing and the variable names, which is
  all of what you need.
- Measure against the parent frame, not the isolated node. One node's padding
  tells you about that instance; the frame tells you the rule.
- Figma variables map onto the tokens in `packages/theme/src/theme.css`. If the
  design uses a color that has no token, that is a design-system decision to
  raise — not a hex value to paste into a component stylesheet.
- The design can be ahead of the code, and sometimes behind it. When they
  disagree, say which you think is stale rather than silently picking one.

`/figma-check <url>` runs this comparison and reports the gaps without changing
anything.

## Commits, branches, releases

- Branches: `feat/short-description`, `fix/short-description`.
- **Conventional commits**, enforced by commitlint on `commit-msg`
  (`pnpm cz` for an interactive prompt). Scope style in this repo is
  `fix(theme): [Snackbar] ...`.
- **Any change to a published package needs a changeset.** Run `pnpm changeset`,
  commit the generated file. Published packages: `puik-components`,
  `puik-theme`, `puik-web-components`, `puik-resolver`, `puik`.
  `puik-locale` and `puik-utils` are private and bundled.
  Without a changeset the package is not republished — see [RELEASE.md](RELEASE.md).

## Known traps

- `pnpm test` is **watch mode**. Use `pnpm exec vitest run`.
- Tests and Storybook read `dist/`. Build before you trust a result.
- `.changeset/config.json` still points `baseBranch` at `feat/2.0.0-beta`, so
  `changeset status` compares against a dead branch.
- `pnpm lint` enforces only two Vue rules today; passing it says very little.
- `packages/tailwind-preset` no longer exists — it was dropped in v2.6.0,
  although some docs still mention it.

## Tooling in this repository

`.claude/` holds shared, versioned helpers — they are part of the repository,
so a fix to one benefits everybody:

| | |
| --- | --- |
| `/new-component <name>` | Scaffolds a component and walks through the eleven places it has to exist. |
| `/figma-check <url>` | Compares a component against the design kit and lists the gaps. Read-only. |
| `/release-prep [check\|bump]` | Reports what a release would publish, and which changes have no changeset. |
| `design-system-review` agent | Reviews a change against the conventions no linter can check. |

`.github/workflows/claude-review.yml` runs the same kind of review on a pull
request when it is labelled `claude-review`. It is opt-in and stays inert
unless the repository has the credentials for it.

## Before opening a PR

1. `pnpm build` — includes `vue-tsc --noEmit` on the sources.
2. `pnpm lint`
3. `pnpm coverage`
4. A changeset exists for every published package you touched.
5. Storybook story and VitePress page updated.
6. Fill in [the PR template](.github/PULL_REQUEST_TEMPLATE.md) honestly.
