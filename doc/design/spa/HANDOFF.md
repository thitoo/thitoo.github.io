# Single page app: design handoff for Claude Code

Source: the "Single page app" page of the thitoo.github.io design canvas.
Goal: turn the current home page into seven full-screen pages that move one page at a time, without changing the Baby Alien work that already exists.

## Hard rules

1. Do not modify the existing Baby Alien components or their animations: walk-in with text reveal, peek from the right edge, head-to-cue view transition, blink, tilt, antenna sway, beckon, trot, step, head-bob. Reuse them as they are inside page 1.
2. The only change near the hero: the "Curious to know more? Come on down" cue scrolls to page 2 through the pager instead of a plain anchor jump.
3. Keep the current CSS variable names (`--bg`, `--surface`, `--line`, `--fg`, `--muted`, `--accent`, `--on-accent`, `--glow`). Add the new ones from `reference/tokens.css` next to them.
4. Respect `prefers-reduced-motion` everywhere (no smooth scroll, no rise-in, no button bounce).

## Page map

| # | id | Content | Phone (≤640px) |
|---|----|---------|----------------|
| 1 | hello | Existing hero + alien sequence, two buttons (to missions, to contact), scroll cue | Hero bottom padding 140px so the cue never overlaps |
| 2 | about | Two paragraphs, `// core stack` chips | Chips 12px |
| 3 | toolkit | `// how I work` 3 cards (Build, Measure, Deliver), `// tools` chips | Cards become 3 small tiles (icon + title only), intro line hidden |
| 4 | missions | 4 compact mission cards with logo tiles, "all missions" link. Two cards per row from 694px wide (tablet and up) | Cards show logo, meta and title only |
| 5 | path | 4 timeline stops in a row with a rail | Stacked, company line and quote hidden |
| 6 | logs | 4 latest logs | Same |
| 7 | contact | Heading, 3 channel buttons, email + message form with "Signal received" state, footer line | Same |

Each page has a kicker like `04 / 07 · missions` and a 28 to 40px heading.

## Mission logos (new in v2)

- Every mission card starts with a 40×40 logo tile, left of `mission 0X · category`, 10px gap, 10px radius, 1px `--line` border.
- Mission 01 (thitoo.github.io) uses the alien head (28px wide, with tilt and blink) on `--bg`.
- Missions 02 to 04 show an empty tile on `--slot` with the label "Logo". In code, make it a `logo` prop that accepts an image URL; fall back to the placeholder tile when it is missing.
- The same tile appears on the Projects page cards and in Home's featured missions (see `pages/`).

## Behaviour (exact values)

**Scroll container**
- One full-viewport scroller (`height: 100svh`; the design used `100vh`), `overflow-y: auto`, `scroll-snap-type: y mandatory`, `scroll-behavior: smooth`.
- Each page: `min-height: 100%`, `scroll-snap-align: start`, `scroll-snap-stop: always`.
- Header (56px), page dots and back-to-top sit outside the scroller as overlays. The starry sky stays fixed behind it, like the live site.

**One page per wheel gesture**
- Native `wheel` listener on the scroller with `{ passive: false }`.
- Ignore `ctrlKey` (pinch zoom) and `|deltaY| < 6`.
- If the current page is taller than the viewport, let it scroll natively until its edge, then page.
- Otherwise `preventDefault()`, lock for 900ms, scroll to the next or previous page start.
- Touch and keyboard rely on native snap (no keydown handler on window).

**Active page**
- On scroll (throttled with requestAnimationFrame), the active page is the last one whose top is at or above `scrollTop + 45%` of the viewport height.
- A page counts as visible when more than 4% of it is on screen.

**Rise-in**
- When a page becomes visible, its marked children animate from `opacity: 0; translateY(28px)` to rest in 700ms, `cubic-bezier(.2,.7,.2,1)`, staggered at 50, 120, 200, 280, 360 and 440ms.
- When a page leaves the screen completely, the marker is removed so it plays again next time.
- The resting look is the element's own style, so nothing stays hidden if scripting fails.

**Back-to-top (alien head)**
- Visible when the active page index is 2 or more (page 3 onward); hidden on pages 1 and 2.
- 64px circle, surface background, `--line2` border, accent glow; 44px alien head (tilt + blink); 24px accent badge with an up arrow, 12px above the circle.
- Bottom-right, 24px from the edges.
- Enter: `translateY(160%) → 0`, opacity 0 → 1, 550ms `cubic-bezier(.34,1.56,.64,1)`. Exit is the reverse, then `visibility: hidden` so it can't take focus.
- Hover: head lifts 3px. Click: smooth scroll to page 1. `aria-label="Back to top"`.

**Page dots**
- Only at 1100px wide and up. Right 20px, vertically centred.
- 7 buttons with 44px hit areas, 6px pill, active pill 28px tall in `--accent`, others 8px in `--line`.
- Counter below in vertical text, like `04 / 07`.

**Nav**
- Logo (alien head with tilt) goes to page 1. Section buttons: about, toolkit, missions, path, logs, contact. The active one is accent with an underline and `aria-current="true"`.
- Light/dark toggle as on the live site.
- ≤640px: links move into a menu button; the panel lists `./hello` to `./contact` and closes after a choice.

**Breakpoints:** 640 (phone layout and menu), 768 (alien 160px wide instead of 224, as on the live site), 1100 (page dots).

## Acceptance criteria (turn these into Playwright tests)

1. On load the alien walks in, reveals the text, peeks from the right and its head flies into the scroll cue; timings follow the hero width at 280px a second.
2. One wheel step down moves exactly one page; a second step inside 900ms does nothing extra.
3. Back-to-top is hidden on pages 1 and 2 and visible from page 3; clicking it returns to page 1.
4. Each dot and nav button lands on its page, and the active one updates.
5. At 393×852 and 412×915 every page fits one screen (no inner overflow).
6. With reduced motion on, paging still works, with no smooth scroll and no animations.
7. The light/dark toggle switches all tokens, including the alien colours.
8. Lighthouse accessibility is 95 or higher; every control is reachable by keyboard.

## Changelog

- v2: logo tiles on all mission cards (single page app, Projects page, Home featured missions); single page app mission cards now sit two per row on tablet so the page still fits one screen.
- v1: first handoff.

## Files

- `screens/spa/`: every page of the single page app at desktop (1440×900), tablet (820×1180) and phone (393×852), dark and light, plus the hero mid-walk and peek.
- `screens/pages/`: full-length desktop captures of the multi-page designs (Home, Projects, Case study, Experience, Logs, Contact), dark and light.
- `pages/`: design source for every artboard component (`SPA.dc.html` plus the six multi-page designs). Each is HTML with an embedded component class; treat it as a reference for markup, spacing and logic, not as code to copy.
- `reference/tokens.css`: dark and light theme tokens.
- `reference/motion.css`: alien keyframes (measured from the live site) plus the snap, rise-in, back-to-top and dots rules.
- `reference/pager-reference.js`: the paging, active-page and back-to-top logic to port (to hooks if the project uses React).
