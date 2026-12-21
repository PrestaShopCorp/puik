# How to release

To release new versions of our packages we use a Github action that triggers on the creation of a new Github release.
As we use [pnpm](https://pnpm.io/) to manage our monorepo the `pnpm publish` command is used in this Github action and will release all the packages not flagged with the `private` property in the `package.json`
The released packages are :

- `@prestashopcorp/puik-components`
- `@prestashopcorp/puik-web-components`
- `@prestashopcorp/puik-resolver`
- `@prestashopcorp/puik-theme`
- `@prestashopcorp/puik-tailwind-preset` (no longer published since puik `v2.6.0` and theme migration to tailwind v4)
- `@prestashopcorp/puik`

ℹ️ Only packages whose version has been bumped will be published in the npm registry (see below):

## 1 - Versioning with changset

> ⚠️ **Be careful, this is an important step** :
>
> Before creating a release on github, you must bump the versions of the packages that have been modified with [Changeset](https://github.com/changesets/changesets) otherwise packages whose versions have not been changed will not be published to the npm registry.
For the moment this step is not yet automated and the following steps will need to be carried out.

**Here are the steps to follow:**

1. To generate a new changeset, create a branch from `main` to bumped versions (use [versioning template issue](https://github.com/PrestaShopCorp/puik/issues) on github and create branch from it).
2. Run `pnpm changeset` in the root of the repository. The generated markdown files in the `.changeset` directory should be committed to the repository.

3. Run `pnpm changeset version`. This consumes all changesets, and updates automatically to the most appropriate semver version based on those changesets. It also writes changelog entries for each consumed changeset.

4. Run `pnpm install`. This will update the lockfile and rebuild packages.

5. Commit the changes and create a new Pull Request to `main` branch.

6. Test the packages from this branch in a consumer app (see next step).

7. Merge Pull Request to `main` branch and then you can create a new release from github (see step 3).

## 2 - Test the packed packages in a consumer app

Before creating the release, install the packages the way a consumer does, from the bump branch:

1. Run `pnpm build`, then `pnpm pack:all`. It writes one tarball per package into the git-ignored `packages-tars/` folder, named `prestashopcorp-<package>-0.0.0-test-<n>.tgz`: `<n>` is a counter kept in `packages-tars/versions.json`, and the `package.json` inside carries the real version.
2. In a Vue 3 app outside this repository, point every `@prestashopcorp/puik-*` package at its tarball, both in `dependencies` and in `pnpm.overrides` (npm: `overrides`). The packages depend on each other at exact versions that are not on npm yet, so without the overrides the install fails or mixes versions.
3. Check at least:
   - the app installs and builds;
   - the components and stylesheets the release changes, as Vue components and as web components;
   - the auto-imports of `puik-resolver`;
   - an install with npm, which enforces peer dependency ranges (pnpm only warns), without `--legacy-peer-deps`.
4. Put the app back on the published versions once done.

## 3 - Use github release system

You can find the link `Create a new release` on the right on this [page](https://github.com/PrestaShopCorp/puik) or you can use directly this [link](https://github.com/PrestaShopCorp/puik/releases/new).

Once you clicked on, you have to create a tag by clicking on `Choose a tag`, write your tag name like `vX.X.X` by respecting the [semantic versioning](https://semver.org/).

Make sure that `main` is selected as `Target`.

Set the `Release title` as the version of your tag `vX.X.X` and for the description you have to click on `Generate release notes`.
When a package takes a major version, write its breaking changes and their migration above the generated notes.
Add the same migration, as a new section at the top, to the [Migration page](docs/vitepress/src/getting-started/migration.md) of the user documentation, in the version bump pull request.

And finally you can smash the `Publish release` button.

The packages will be pushed to `npm` publicly.

>NB: Only bumped packages with changeset are published (During version changes only the global puik package changes each time and is supposed to follow the github release number but the version numbers for individual packages are therefore not necessarily the same as the github release version).

## 4 - Announce the release

Once the packages are on npm (`npm view @prestashopcorp/puik version`), announce the release in the internal tech channel:

- the version and the main changes, then the fixes;
- the breaking changes and their migration, with a link to the release notes when a package takes a major version;
- thanks to the contributors;
- the release notes GitHub generated (`What's Changed` and the `Full Changelog` link).
