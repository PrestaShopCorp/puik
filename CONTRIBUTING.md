# How to contribute

> ℹ️ The [.ai/](.ai/) folder is the companion to this guide: the same conventions,
> written as exact commands and file paths, for humans and AI assistants alike
> (see [Working with an AI assistant](#working-with-an-ai-assistant)).

## Pull Request General Guidelines

If you want to contribute to this project, make your PR from a feature branch to the main branch following the GitFlow naming conventions of the repository (ex: `feat/short-desc-of-branch` for new components or feature, `fix/short-desc-of-branch`, etc.)

- Describe what has changed in the pull request
- Explain why this PR exists. Reference issues, Jira tickets, ...
- Make it clear how it does what it sets out to do.

⚠️ We use `commitlint` for conventional commit format. ([How to use](https://github.com/conventional-changelog/commitlint))

You can also use [commitizen](https://github.com/commitizen/cz-cli) to create your commit with an interactive command line to respect our commit conventions

```sh
$ pnpm cz
```

## Mono repository structure

This mono repository contains multiple packages under the folder `packages`

- `components` contains all the vue components and is released under the name `@prestashopcorp/puik-components`
- `locale` contains all the translations files for the default wording in the components, this package is bundled with the other packages when it's used and isn't released as a standalone
- `puik` contains all the other packages and is released under the name `@prestashopcorp/puik`
- `resolver` contains the code of the vue component resolver for [unplugin-vue-components](https://github.com/unplugin/unplugin-vue-components) and is released under the name `@prestashopcorp/puik-resolver`
- `theme` contains all the CSS classes used in our components and is released under the name `@prestashopcorp/puik-theme`
- `utils` contains all the utility functions used across our packages, this package is bundled with the other packages when it's used and isn't released as a standalone
- `web-components` contains all the web components and is released under the name `@prestashopcorp/puik-web-components` ([see available web-components](https://github.com/PrestaShopCorp/puik/blob/main/RELEASE-NOTES-V2.md#available-components))

The `playground` folder contains a Vue 3 to help you develop your components

The `docs` folder contains the configuration and the global documentation of the [Storybook](https://storybook.js.org/)

ℹ️ All the packages with the `private: true` property in the `package.json` aren't released but bundled when used

## Development

### Prerequisites

- NodeJS: the version in [.nvmrc](.nvmrc) (`v22`). The minimum supported is `20.18.3`, and the CI runs Node 22.
- [PNPM](https://pnpm.io/) **10.34.10**, pinned in the `packageManager` field. If `pnpm -v` does not print a 10.x version, a globally installed pnpm is shadowing it: use `corepack pnpm <command>`.

### Local development

1. Install dependencies

```sh
$ pnpm i
```

2. Build the packages once — the playground, the docs and the tests all consume `dist/`, not the sources

```sh
$ pnpm build
```

3. Start the playground dev server (it rebuilds the theme and watches it)

```sh
$ pnpm dev:playground
```

4. Import the component file to `playground/src/App.vue` (this file is git-ignored, it is your scratch pad)

```vue
<script setup lang="ts">
import { PuikComponent } from '@prestashopcorp/puik-components'
</script>

<template>
  <div class="app-container">
    <puik-component></puik-component>
  </div>
</template>
```

### Create a new component

This project uses [Hygen](https://www.hygen.io/) to generate the files for your components
You can generate a new component by using this command

```sh
$ pnpm component
```

This command generates multiple files and injects code into the files a
component has to be registered in:

``` plaintext
puik/
├── .changeset/
│   └── add-my-component.md              # created — edit it, drop untouched packages
├── docs/
│   └── vitepress/
│       ├── .vitepress/
│       │   ├── config.mts               # injected — move the sidebar entry back into alphabetical order
│       │   └── theme/components/
│       │       └── MyComponent.vue      # created — the live demo
│       └── src/vue-components/
│           └── my-component.md          # created — the doc page
└── packages/
    ├── components/
    │   ├── my-component/
    │   │   ├── src/
    │   │   │   ├── my-component.ts      # props interface and enums
    │   │   │   └── my-component.vue
    │   │   ├── stories/
    │   │   │   └── my-component.stories.ts
    │   │   ├── test/
    │   │   │   └── my-component.spec.ts
    │   │   └── index.ts
    │   └── index.ts                     # injected
    ├── puik/
    │   ├── component.ts                 # injected
    │   └── global.d.ts                  # injected
    ├── theme/
    │   └── src/
    │       ├── puik-my-component.css
    │       └── index.css                # injected
    └── web-components/
        ├── components/
        │   └── my-component.ts
        └── index.ts                     # injected
```

Everything it creates is a skeleton: the props interface is empty, the CSS has
a single placeholder rule and the doc page is full of `TODO`s. Fill them in.

### Style

All the CSS lives in `packages/theme/src` — never in a `<style>` block inside a
`.vue` file. One file per component, `puik-my-component.css`, imported from
`packages/theme/src/index.css`. **A stylesheet missing from `index.css` is
silently dropped from the bundle.**

Classes must be prefixed with `puik-` followed by the name of the component,
and follow the BEM convention.

Example : `.puik-my-component`, `.puik-my-component__label`, `.puik-my-component--disabled`

The theme is Tailwind v4 compiled by PostCSS, so each file starts by
re-declaring the references it uses, then builds its rules with `@apply`:

```css
@reference './theme.css';
@reference './typography.css';

.puik-my-component {
  @apply inline-block py-1 px-3 puik-body-default-medium;
}
```

Design tokens (colors, fonts, spacing) are declared in
`packages/theme/src/theme.css`. That is the only file where a hex value
belongs.

### Unit tests

This project uses [Vitest](https://vitest.dev/) & [Vue Test Utils](https://vue-test-utils.vuejs.org/) for unit testing.
Every new component or feature should have unit tests (if possible).

⚠️ `pnpm test` starts Vitest in **watch mode** and never exits. To run the
suite once:

```sh
$ pnpm exec vitest run

# or a single component
$ pnpm exec vitest run packages/components/my-component
```

Tests import from the package name (`@prestashopcorp/puik-components`), which
resolves to `dist/`. Run `pnpm build` after changing a component, otherwise you
are testing the previous build.

Before creating a PR or marking it ready-to-review, be sure that all tests pass.

This project uses [v8](https://v8.dev/blog/javascript-code-coverage) as test coverage provider. Run the following command to check the current coverage. Min coverage rate is at 60%

Example:

```sh
$ pnpm coverage
```

### Storybook

If you are adding a new feature, refactoring or changing the behavior of a component
or feature in any other manner, you'll likely want to document the changes.
Please include any changes to the docs in the same PR. You don't have to write documentation on the first commit
but as soon as the PR is mature enough do it.

There are two documentation surfaces, and a component change usually has to
land in both:

- **Storybook**, for contributors — every variant and every state. Stories live
  next to the component, in `packages/components/<name>/stories/`.
- **VitePress** (the public [uikit.prestashop.com](https://uikit.prestashop.com)),
  for consumers — one page under `docs/vitepress/src/vue-components/`, plus a
  live demo component and a sidebar entry.

```sh
# Storybook, on http://localhost:6006
$ pnpm dev:storybook

# User documentation
$ pnpm dev:vitepress
```

Storybook runs the accessibility addon and every story is captured by
Chromatic on each pull request, so a new story is also a new visual baseline
to review.

### Changesets

Every change to a published package needs a changeset — **without one the
package is not republished**, no matter how good the code is.

```sh
$ pnpm changeset
```

Pick the packages you touched, pick the bump (`patch` for a fix, `minor` for a
new component or a new prop, `major` for a breaking change), write a
changelog-sized summary. Commit the generated file in `.changeset/` with your
change.

Published packages: `puik-components`, `puik-theme`, `puik-web-components`,
`puik-resolver`, `puik`. `puik-locale` and `puik-utils` are private and bundled
into the others. See [RELEASE.md](RELEASE.md) for what happens next.

### Before you mark a PR ready

```sh
$ pnpm build        # also type-checks the package sources
$ pnpm lint         # no new error; warnings are known debt
$ pnpm typecheck    # sources and specs
$ pnpm coverage     # minimum 60%
```

Then check that your change carries its documentation: a Storybook story, a
VitePress page, and a changeset.

### Working with an AI assistant

The conventions are written once, in [.ai/](.ai/), without depending on a tool:

- [.ai/CONTEXT.md](.ai/CONTEXT.md): packages, commands, branches, commits,
  changesets; [.ai/GOTCHAS.md](.ai/GOTCHAS.md): the traps;
- one file per area ([components](.ai/COMPONENTS.md), [theme](.ai/THEME.md),
  [web components](.ai/WEB-COMPONENTS.md), [docs](.ai/DOCS.md)), plus
  [Figma](.ai/FIGMA.md) and [review](.ai/REVIEW.md);
- task procedures in [.ai/skills/](.ai/skills/), in the standard `SKILL.md`
  format: `new-component`, `figma-check` (read-only), `release-prep` (never
  publishes).

[CLAUDE.md](CLAUDE.md) and [AGENTS.md](AGENTS.md) only point there. For Claude
Code, `.claude/` is versioned and wires the same files in: `rules/` loads each
area file when a matching file is touched, `skills/` exposes the skills as
`/new-component`, `/figma-check` and `/release-prep`, `agents/` holds a
`design-system-review` agent, and `settings.json` allows the build and test
commands and denies any publish. Personal settings go in
`.claude/settings.local.json`, which is git-ignored.

Edit the files in `.ai/`, never the links in `.claude/`.

### Migrating Documentation from UIKit to PUIK

A documentation is available on [devdocs.uikit.prestashop.com](https://devdocs.uikit.prestashop.com) to help migrate component from old Prestashop UIKit to PUIK.
If you create a component which exists on Prestashop UIKit, you need to create a pull request on [doc migration repository](https://github.com/PrestaShopCorp/devdocs.uikit.prestashop.com) to add another paragraph about your component.
Review will be refused if the migrating documentation isn't updated.

## Testing a Branch

Use the `pnpm pack:all` command to generate `.tgz` files that will be stored in the `packages-tars` directory.
This allows you to test a package before publishing it, for example.

### Example in a Local Node Project

You can specify the dependencies in the `package.json` file of your project as shown below:

```json
"dependencies": {   
    "@prestashopcorp/puik-components": "file:[path_to_tar]/prestashopcorp-puik-components-0.0.0-test-[x].tgz",
    "@prestashopcorp/puik-resolver": "file:[path_to_tar]/prestashopcorp-puik-resolver-0.0.0-test-[x].tgz",
}
```
