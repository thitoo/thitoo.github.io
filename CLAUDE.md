# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

Personal portfolio site (React 19 + TypeScript + Vite + Tailwind v4), deployed as the GitHub Pages user site at `https://thitoo.github.io/` (served from the domain root, so Vite `base` stays `/`).

## Commands

Use Bun as the package manager and script runner. Do not use npm, yarn or pnpm.

- `bun install`: install dependencies (use `bun add` / `bun remove` to change them)
- `bun run dev`: Vite dev server
- `bun run build`: `tsc -b && vite build` (type-checks first, outputs to `dist/`)
- `bun run lint`: Oxlint (config in `.oxlintrc.json`)
- `bun run preview`: serve the production build
- `bun run test:e2e`: Playwright tests in `tests/` (builds and serves the site itself; desktop 1440x900 and phone 393x852 / 412x915). One test: `bunx playwright test -g "<title>" --project=desktop`. First time on a machine: `bunx playwright install chromium`.

Node version is pinned in `.nvmrc` (22) and used by CI.

## Deploy

Pushing to `main` triggers `.github/workflows/deploy.yml`: `bun install --frozen-lockfile`, `bun audit --audit-level=high`, `bun run lint`, `bun run build`, then deploy `dist/` to Pages. Bun is pinned in the workflow and Node comes from `.nvmrc` (Vite needs it). Commit `bun.lock` with any dependency change, since the frozen install fails if it is out of date. A high-severity audit finding fails the deploy. Work happens on feature branches merged to `main` via PR.

## Design rules

New pages and design updates are built from Claude Design output. Adapt that output to the existing stack (React, Tailwind v4, the `@/` alias, theme CSS variables in `src/index.css`).

- Never edit the Baby Alien components or their animations; reuse them as they are. This covers `AlienBaby`, `AlienHead` and their animation CSS in `src/index.css` (`.alien-beckon`, `.alien-walking`, `.alien-head-bob`), plus the hero intro that drives them (`useHeroIntro`). If a design needs a different look, wrap or position them from outside instead of changing them.

## Architecture

- The site is seven full-screen pages in one scroller (`src/App.tsx`): hello (`Hero`), about, toolkit, missions, path, logs, contact. `src/data/pages.ts` is the page list; `src/hooks/usePager.ts` owns paging (one page per wheel step, active page, rise-in `seen` state). Pages are `[data-sec]` children of the `<main>` scroller, not window scroll, so scroll listeners must target the scroller (see the `scroller` argument of `useScrollFade`).
- All copy lives in `src/data/profile.ts` (about, skills, tools, toolkit, missions, path, logs, links). Entries in `[BRACKETS]` are design placeholders still to be replaced with real content. Links, email and LinkedIn render only when set, so leave them empty rather than pointing at dead URLs.
- Mission cards show a 40px logo tile (`MissionLogo`). A mission's `logo` is an image URL (files in `public/logos/`) or `'alien'` for the alien head; unset shows the "Logo" placeholder tile. Phone cards keep two per row with a 32px tile and no meta line so all missions fit one screen.
- The contact form posts to Web3Forms (`src/lib/sendContact.ts`), which emails the address registered for the access key; the recipient is never in the code. The key comes from `VITE_WEB3FORMS_KEY` (`.env.local` locally, the `WEB3FORMS_ACCESS_KEY` repository secret or variable in CI; the deploy fails if both are missing, see `.env.example`). It is public by design but kept out of git. Tests set a fake key and mock the API, so they never send email.
- Folder rule: `src/lib/` holds utility functions (plain TypeScript, no JSX), `src/components/` holds every React component, including small shared ones like `FieldError.tsx` and the page sections. Keep a component and plain functions in separate files, or the fast refresh lint warns.
- Contact form helpers: `src/lib/sendContact.ts` (the Web3Forms request) and `src/lib/validate.ts` (`validate` and the `Field`/`Errors` types). `FieldError` (the inline message under a field) is in `src/components/FieldError.tsx`. The form uses `noValidate` and shows inline messages from `validate` ("Please enter email.", "Please enter your message.", a malformed-email message), so keep the browser's own validation bubbles off.
- Imports use the `@/` alias (resolved from `tsconfig.app.json` via `resolve.tsconfigPaths` in `vite.config.ts`).
- Phone rules (<=640px) are CSS classes in `src/index.css`: `hide-sm` hides an element, `work-card` (full-width toolkit cards), `tight-sm` and `chips-sm` shrink cards and chips. Mission and toolkit cards hide their text behind a "details" toggle on phones (`DetailsToggle.tsx`, `useDetails.ts`, the `.more*` rules in `src/index.css`; above 640px the text is always shown). The logs list is its own scroll box (max 46vh) that takes the wheel before the page does. Every page is exactly one screen tall (the hero must fit at 393x852 and 412x915, tested). A page with more content, like the missions list, scrolls inside itself first and the pager moves on only at its edge (see `Page.tsx`, `useScrollable.ts` and the wheel handler in `usePager.ts`). Missions are one column below 694px and two from 694px.
- Theme colors are CSS variables (e.g. `--accent`, `--surface`) defined in `src/index.css`; the alien SVG components derive their colors from them with `color-mix`.
- Animations (`.alien-beckon`, `.alien-walking`, `.alien-head-bob`) are in `src/index.css`, not in the components.

### Scroll lock during the intro

While the Baby Alien intro plays (walk, peek, and the ~1.1s head flight) the page cannot leave page 1. `src/hooks/useIntroLock.ts` turns the hero's `phase` (read only, from `useHeroIntro`) into `locked`: it starts locked, releases 1.2s after `done` (only if View Transitions exist), never re-locks, never locks under `prefers-reduced-motion`, and has a 20s failsafe. `Hero` reports it through `onLockChange`; `App` passes it to `usePager(locked)`, `Header` and `PageDots`. While locked: `go()` and the wheel do nothing, the scroller has `data-scroll-locked` (CSS `overflow-y: hidden` stops touch, keyboard and scrollbar), pages other than the hero are `inert`, and the nav, dots and hero buttons are `disabled`. Do not implement or change this inside `useHeroIntro`. Tests default to `reducedMotion: 'reduce'` (`playwright.config.ts`) so they are not held by the intro; the intro and lock tests set `reducedMotion: 'no-preference'`.

### Hero intro sequence (spans several files)

`src/hooks/useHeroIntro.ts` drives a three-phase state machine, `walk` -> `peek` -> `done`, used by `Hero`:

1. `walk`: the baby alien (`AlienBaby`) crosses the viewport via the Web Animations API while a clip-path animation on the greeting unveils it in step with the baby's position.
2. `peek`: a tilted second pose sits at the top-right corner for `PEEK_MS`.
3. `done`: the baby's head morphs into the scroll-cue head (`AlienHead`) using a View Transition. The two elements share the same `view-transition-name` (the `shared` prop on `AlienBaby`).

Gotchas:
- The layout effect runs once and drives all phases itself. The walk animation must outlive the `walk` -> `peek` state change, so don't add phase to its deps.
- Timer fallbacks exist because animation events can be missing or late (background tabs). Content must never get stuck hidden: missing elements, no Web Animations support, or `prefers-reduced-motion` all skip straight to `done`.
- The `peek` -> `done` swap uses `flushSync` inside `document.startViewTransition`, with a plain fallback when unsupported.

## SEO assets

`index.html` carries the canonical URL and Open Graph/meta tags. `public/og-image.png` is a square 1200x1200 share image (the og:image width/height must match). `public/sitemap.xml` and `public/robots.txt` are hand-maintained. Update them if pages or URLs change.

## Project Management
this is only management my app, note down the Todo test. ignore this session when you thinking of to build the app and developing
### ToDo
- enahncement the initial page load block the page scroll wait untail the baby alien animation end
- contact us form trace error
