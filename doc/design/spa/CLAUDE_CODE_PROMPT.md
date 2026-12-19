# Prompts for Claude Code

Unzip this folder into your repo as `docs/design/spa/`, open Claude Code in the repo, switch to plan mode (Shift+Tab) and paste one of these.

## Starting fresh

```
Read docs/design/spa/HANDOFF.md, the screens in docs/design/spa/screens/ and the
page designs in docs/design/spa/pages/. Inspect the repo first (framework, where the
hero and Baby Alien components live, how theme variables are defined) and give me a
plan before writing code. Keep the Baby Alien components and animations untouched.
Build the single-page layout as the home page and follow the hard rules, behaviour
values and acceptance criteria in the handoff. Add Playwright tests for the criteria.
Small commits; stop for my review after the plan and after the first working page.
```

## Updating from an earlier handoff

```
The design handoff in docs/design/spa/ is now v3. Read the Changelog and the sections
marked "new in v3" in HANDOFF.md, compare with what we built, and plan only the
changes: phone details toggles (missions and toolkit) with the exact timings, two-line
mission meta, removing the "all missions" link, all six logs in an inner scroll box
with the content-first wheel rule, and the restyled back-to-top. Don't touch the
Baby Alien code. Update the Playwright tests for criteria 9 and 10.
```
