# Reviewing a change

What a PUIK review checks beyond correctness: the ways a change can work and
still be wrong for a design system. Correctness (logic, edge cases, regressions)
is checked too, but this file covers what no linter or test catches.

## Method

- Read the diff against its base (`git diff origin/main...HEAD`), then the files
  around it: a convention is only visible in context.
- Before reporting something as missing or new, check it on `origin/main`, so
  you do not blame the change for what was already there.
- Check a claim before making it: "this prop is undocumented" means you opened
  the VitePress page and it was not there.

## What to check

**The public API.** A removed or renamed prop, a changed default, a narrowed
type, an enum value that disappears, an emitted event renamed, a component no
longer exported from `packages/components/index.ts`, `packages/puik/component.ts`
or `packages/puik/global.d.ts`: each is a breaking change for every PrestaShop
product consuming the library. Say plainly when it needs a `major` changeset.

**The surfaces stay in step.** A new or changed prop appears in the props
interface, the story `argTypes`, the VitePress `attributes` array (compare it
field by field: nothing else does) and at least one test.

**Styling.** No `<style>` block or inline `style`. No raw hex outside
`packages/theme/src/theme.css`. BEM classes prefixed `puik-`. A new stylesheet
has its `@reference` lines and is imported from `packages/theme/src/index.css`.
A web component wrapper lists every stylesheet it needs. See [THEME.md](THEME.md).

**Component conventions.** `defineOptions({ name: 'PuikX' })`, closed sets as
string enums, a `dataTest` prop, default wording through `useLocale()`, no DOM
lookup through `document`. See [COMPONENTS.md](COMPONENTS.md) and
[WEB-COMPONENTS.md](WEB-COMPONENTS.md).

**Accessibility.** Explicit `aria-*` where the role needs it, an accessible
name, keyboard operability, focus handling in anything that opens or traps. A
story that would fail the Storybook a11y addon is a finding.

**Tests.** The new behaviour is tested (variants, events, keyboard), and no
test was commented out or weakened to pass.

**The changeset.** Present when a published package changed, with a bump that
matches the impact (remember the cascade to `puik`, `puik-resolver` and
`puik-web-components`), and a summary that reads as a changelog entry. Empty
when the change ships nothing.

## Reporting

Most severe first. For each finding: file and line, the convention, what the
change does instead, and what breaks because of it, concretely, for a consumer
of the library or for someone using assistive technology.

Keep apart:

- findings the change introduces;
- pre-existing problems noticed nearby (not this change's fault, maybe not its
  job to fix);
- what you could not verify.

If the change respects every convention, say so in one line. Do not invent
findings to look thorough, and do not report preferences no written convention
supports.
