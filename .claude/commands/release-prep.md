---
description: Check what a release would publish, and prepare the version bump
argument-hint: [check | bump]
---

Prepare a PUIK release. The full process is in [RELEASE.md](../../RELEASE.md);
this command does the part that is easy to get wrong, and stops before anything
irreversible.

Mode (default `check`): $ARGUMENTS

## Always: report the state first

1. **Pending changesets** — list `.changeset/*.md` (excluding `README.md` and
   `config.json`), and for each one say which packages it bumps and how.

2. **Changes without a changeset** — compare `origin/main` against the last
   release tag and find commits touching a published package
   (`puik-components`, `puik-theme`, `puik-web-components`, `puik-resolver`,
   `puik`) with no matching changeset. **These are the dangerous ones: a
   package with no changeset is not republished at all**, and the omission is
   silent.

3. **Resulting versions** — what each package's version would become, and
   whether that matches what the pending changesets claim.

4. **Published vs private** — `puik-locale` and `puik-utils` are private and
   bundled; they never appear in a release.

Note that `.changeset/config.json` has historically pointed `baseBranch` at a
dead branch, which makes `changeset status` compare against the wrong place.
Check its current value before trusting any changeset command.

## Mode `check` (default)

Stop after the report. Say plainly whether the repository is ready to release
and what is missing.

## Mode `bump`

Only with an explicit `bump`, and only from a branch cut from `main`:

```sh
pnpm changeset version   # consumes the changesets, writes the changelogs
pnpm install             # updates the lockfile, rebuilds
```

Then:

- show the diff, in particular every `package.json` version and every
  `CHANGELOG.md` entry;
- check the changelog entries read like a changelog — a user-facing sentence,
  not a commit message;
- run `pnpm build`, `pnpm lint` and `pnpm exec vitest run`.

Commit, and stop there. **Never create the GitHub release and never publish**:
the release is created by hand on GitHub, which is what triggers the publish
workflow. Tell the user the tag name to use and point them at
[RELEASE.md](../../RELEASE.md).
