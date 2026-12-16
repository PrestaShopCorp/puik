---
name: release-prep
description: Report what a PUIK release would publish (pending changesets, merged changes without a changeset, resulting versions) and, only on an explicit "bump", run the version bump on a branch; never creates the GitHub release and never publishes. Use when preparing or checking a release, e.g. "prépare la release", "release-prep", "what would we publish", "bump the versions".
---

# Release prep

Mode, `check` (default) or `bump`: $ARGUMENTS

The full process is in [RELEASE.md](../../../RELEASE.md). This skill does the
part that is easy to get wrong, and stops before anything irreversible.

## Always: report the state first

1. **Last release**: `git describe --tags --abbrev=0 origin/main` and
   `gh release list --limit 3`.
2. **Pending changesets**: every `.changeset/*.md` except `README.md`, and for
   each one which packages it bumps and how. An empty changeset bumps nothing.
3. **Merged changes without a changeset**: list the merge commits since the
   last tag (`git log --merges <tag>..origin/main`) and, for each pull request
   that touched `packages/components`, `packages/theme`,
   `packages/web-components`, `packages/resolver` or `packages/puik`, check a
   changeset came with it. **These are the dangerous ones: a package without a
   changeset is not republished**, silently.
4. **Resulting versions**: what each published package would become
   (`pnpm exec changeset status --verbose`), including the cascade of a
   `puik-components` bump to `puik`, `puik-resolver` and `puik-web-components`.
5. **Release notes**: does a new or newly enabled component or web component
   need a line in [RELEASE-NOTES-V2.md](../../../RELEASE-NOTES-V2.md)?

Say plainly whether the repository is ready to release and what is missing.

## Mode `check` (default)

Stop after the report.

## Mode `bump`

Only with an explicit `bump`, on a branch cut from an up-to-date `main` (the
repository uses the "versioning template" issue and its branch):

```sh
pnpm changeset version   # consumes the changesets, writes the changelogs
pnpm install             # updates the lockfile
```

Then:

- show the diff: every `package.json` version and every `CHANGELOG.md` entry;
- check each changelog entry reads as a user-facing sentence, not a commit
  message;
- run `pnpm build`, `pnpm lint`, `pnpm typecheck`, `pnpm test:ci`.

Commit (`chore: bump versions to X.Y.Z for release`) and stop. **Never create the
GitHub release, never tag, never publish**: creating the release on GitHub by
hand is what triggers the publish workflow. Give the user the tag name
(`vX.Y.Z`, following the `@prestashopcorp/puik` version) and point them at
[RELEASE.md](../../../RELEASE.md).
