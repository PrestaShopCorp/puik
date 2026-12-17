# PUIK: AI context (root)

PUIK (**P**restaShop **UI** **K**it) is the component library of the PrestaShop
design system. Every published package here is consumed by other PrestaShop
products, so a change to a component is a change to a **public API**.

This folder is tool-agnostic: any assistant, and any human, can read it.
[CONTRIBUTING.md](../CONTRIBUTING.md) is the human-facing guide; these files are
the operational version of it: exact commands, exact paths, the rules a change
has to respect.

| File | Read it when you touch |
| --- | --- |
| [COMPONENTS.md](COMPONENTS.md) | `packages/components/**`: the anatomy of a component, its contract, its tests |
| [THEME.md](THEME.md) | `packages/theme/**`: Tailwind v4, BEM, tokens |
| [WEB-COMPONENTS.md](WEB-COMPONENTS.md) | `packages/web-components/**`, or anything that looks up the DOM |
| [DOCS.md](DOCS.md) | `docs/**` or a `*.stories.ts`: Storybook and VitePress |
| [FIGMA.md](FIGMA.md) | a change that starts from a design |
| [REVIEW.md](REVIEW.md) | reviewing a change, yours or someone else's |
| [GOTCHAS.md](GOTCHAS.md) | always: the traps that cost the most time |

Task-shaped procedures live in [skills/](skills/): `new-component`,
`figma-check`, `release-prep`.

## Packages

| Folder | npm name | Published |
| --- | --- | --- |
| `packages/components` | `@prestashopcorp/puik-components` | yes |
| `packages/theme` | `@prestashopcorp/puik-theme` | yes |
| `packages/web-components` | `@prestashopcorp/puik-web-components` | yes |
| `packages/resolver` | `@prestashopcorp/puik-resolver` | yes |
| `packages/puik` | `@prestashopcorp/puik` (bundles the others) | yes |
| `packages/locale`, `packages/utils` | | no, bundled into the others |
| `docs/storybook`, `docs/vitepress`, `playground` | | no |

## Setup

- Node: see [.nvmrc](../.nvmrc) (`v22`); the minimum is `>= 20.18.3` and CI runs Node 22.
- Package manager: **pnpm 10.34.10**, pinned in `packageManager`. A global
  pnpm 9 shadows it: use `corepack pnpm <cmd>` if `pnpm -v` does not print 10.x.
  npm and yarn are refused by the `preinstall` hook.
- `pnpm install`

## Commands

| Goal | Command | Notes |
| --- | --- | --- |
| Build every package | `pnpm build` | **Run it first.** Tests and docs consume `dist/`, not the sources. |
| Run tests once | `pnpm test:ci` | `pnpm test` is **watch mode** and never exits. |
| Run one component's tests | `pnpm exec vitest run packages/components/<name>` | |
| Tests and coverage | `pnpm coverage` | What CI runs. 60% thresholds on `packages/components/**/src`. |
| Lint | `pnpm lint` / `pnpm lint:fix` | `error` = regression, `warn` = known debt (see `eslint.config.mjs`). |
| Typecheck sources and specs | `pnpm typecheck` | Blocking in CI. |
| Typecheck stories | `pnpm typecheck:stories` | Reported in CI, not blocking yet. |
| Changeset check | `pnpm exec changeset status --since=origin/main` | Blocking in CI. |
| Playground | `pnpm dev:playground` | Rebuilds the theme first. Edit `playground/src/App.vue` (git-ignored). |
| Storybook | `pnpm dev:storybook` | |
| User docs (VitePress) | `pnpm dev:vitepress` | |
| Scaffold a component | `pnpm component --name <kebab-name>` | See [COMPONENTS.md](COMPONENTS.md). |

CI ([.github/workflows/ci.yml](../.github/workflows/ci.yml)) runs on every pull
request: `pnpm i --frozen-lockfile`, `pnpm build`, `pnpm lint`,
`pnpm typecheck`, `pnpm typecheck:stories` (non-blocking), `changeset status`,
`pnpm coverage`. Chromatic publishes Storybook and diffs the stories
(the "UI Review" and "UI Tests" checks, both required on `main`). TurboSnap
only retests the stories whose imports changed, plus every story when a file
of its `externals` (`packages/theme/src/**`) changed.

## Branches, commits, changesets

- Branch from `main`: `feat/short-description`, `fix/short-description`, or the
  `<issue-number>-<slug>` branch GitHub creates from an issue.
- **Conventional commits**, enforced by commitlint on `commit-msg`
  (`pnpm cz` for an interactive prompt). The component goes in brackets after
  the type: `feat: [Modal] add the contentOverflowVisible prop`,
  `fix(theme): [Snackbar] add an exit animation to the closed state`.
- **Any change to a published package needs a changeset**: `pnpm changeset`,
  then commit the generated file. Without one the package is **not
  republished**, and nothing says so. A change that touches a package folder
  but ships nothing (specs only, for instance) takes an empty changeset:
  `pnpm changeset --empty`. Remember that `updateInternalDependencies: patch`
  cascades a bump of `puik-components` to `puik`, `puik-resolver` and
  `puik-web-components`.
- Write the changeset summary as a changelog entry for a consumer, not as a
  commit message.
- Releases: [RELEASE.md](../RELEASE.md), and the `release-prep` skill.

## Before opening a pull request

1. `pnpm build`
2. `pnpm lint` (no new `error`)
3. `pnpm typecheck`
4. `pnpm coverage`
5. A changeset for every published package you touched (or an empty one).
6. The story and the VitePress page updated ([DOCS.md](DOCS.md)).
7. Fill in [the PR template](../.github/PULL_REQUEST_TEMPLATE.md) honestly.
