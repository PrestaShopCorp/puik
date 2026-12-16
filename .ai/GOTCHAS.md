# Gotchas

The traps that cost the most time in this repository.

- **`pnpm test` is watch mode** and never exits. Use `pnpm test:ci` or
  `pnpm exec vitest run <path>`.
- **Tests, Storybook and VitePress read `dist/`**, not the sources. Build
  before you trust a result: a stale `dist/` makes tests pass or fail for the
  wrong reason.
- **A package without a changeset is not republished**, and nothing warns at
  release time. CI now fails a pull request that touches a package folder
  without one; `pnpm changeset --empty` when nothing ships.
- **A bump of `puik-components` cascades** to `puik`, `puik-resolver` and
  `puik-web-components` (`updateInternalDependencies: patch`).
- **A stylesheet missing from `packages/theme/src/index.css` is dropped** from
  the bundle without any error.
- **A web component only gets the CSS its wrapper lists**: a missing entry is
  an unstyled part, silently.
- **`document.querySelector` returns `null` inside a custom element.** Use a
  template ref or `getRootNode()`.
- **A media query on a CSS variable does not work**:
  `@media (max-width: var(--screen-xs))` is ignored by browsers. Use
  `--theme()` or a literal value (see [THEME.md](THEME.md)).
- **`var(--some-token)` in the theme can point at nothing**: Tailwind only emits
  the variables it uses. Inline the value with `--theme(--token inline)`.
- **`packages/tailwind-preset` no longer exists** (dropped in v2.6.0, the theme
  moved to Tailwind v4); some external docs still mention it.
- **`playground/src/App.vue` is git-ignored**: it is your scratch file, never
  part of a change.
- **A branch pushed from a Claude Code cloud session may not trigger the
  workflows**: if a pull request shows no checks at all, close and reopen it.
