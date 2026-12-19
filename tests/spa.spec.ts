import { expect, test } from '@playwright/test'
import { currentPage, onPage, PAGE_IDS } from './helpers'

const isDesktop = (name: string) => name === 'desktop'

test.describe('hero intro (criterion 1)', () => {
  test.use({ reducedMotion: 'no-preference' })

  test('walks in, peeks, then the head lands in the scroll cue at the width-based pace', async ({ page }) => {
    await page.goto('/')
    const hero = page.locator('section[data-hero]')
    const started = Date.now()
    await expect(hero).toHaveAttribute('data-phase', 'walk')

    // Walk: 280px/s across the viewport, clamped to 4..9s (see useHeroIntro).
    const vw = page.viewportSize()!.width
    const walkMs = Math.min(9000, Math.max(4000, ((vw - 24) / 280) * 1000))
    await expect(hero).toHaveAttribute('data-phase', 'peek', { timeout: walkMs + 3000 })
    expect(Date.now() - started).toBeGreaterThan(walkMs - 600)

    // Peek holds for 3s, then the head flies to the cue.
    const peekStarted = Date.now()
    await expect(hero).toHaveAttribute('data-phase', 'done', { timeout: 6000 })
    expect(Date.now() - peekStarted).toBeGreaterThan(2400)
    await expect(page.getByRole('button', { name: 'Scroll to about section' })).toBeVisible()
    await expect(page.getByText('Curious to know more? Come on down')).toBeVisible()
  })

  test('the greeting is revealed behind the walking baby', async ({ page }) => {
    await page.goto('/')
    const h1 = page.getByRole('heading', { level: 1 })
    await expect(h1).toBeAttached()
    // Early in the walk the greeting is still mostly clipped.
    const clip = await h1.evaluate((el) => getComputedStyle(el.parentElement!).clipPath)
    expect(clip).not.toBe('none')
  })

  test('the cue scrolls to page 2 through the pager', async ({ page }) => {
    await page.goto('/')
    await expect(page.locator('section[data-hero]')).toHaveAttribute('data-phase', 'done', { timeout: 20_000 })
    // The head-to-cue View Transition covers the page for ~1.1s and swallows pointer events.
    await page.waitForTimeout(2000)
    await page.getByRole('button', { name: 'Scroll to about section' }).click()
    await expect.poll(() => onPage(page, 1)).toBe(true)
  })
})

test.describe('hero buttons', () => {
  test('hero buttons go to missions and contact', async ({ page }) => {
    await page.goto('/')
    await page.getByRole('button', { name: 'View missions' }).click()
    await expect.poll(() => onPage(page, 3)).toBe(true)
    await page.getByRole('button', { name: 'Back to top' }).click()
    await expect.poll(() => onPage(page, 0)).toBe(true)
    await page.getByRole('button', { name: 'Transmit a signal' }).click()
    await expect.poll(() => onPage(page, 6)).toBe(true)
  })
})

test.describe('paging', () => {
  test('one wheel step moves exactly one page; a second step inside 900ms does nothing extra (criterion 2)', async ({ page }, info) => {
    test.skip(!isDesktop(info.project.name), 'wheel paging is a desktop gesture')
    await page.goto('/')
    await page.mouse.move(700, 450)
    await page.mouse.wheel(0, 120)
    await page.waitForTimeout(150)
    await page.mouse.wheel(0, 120) // inside the 900ms lock
    await expect.poll(() => onPage(page, 1)).toBe(true)
    await page.waitForTimeout(500)
    expect(await currentPage(page)).toBe(1)
    // After the lock expires the next step moves one more page.
    await page.waitForTimeout(600)
    await page.mouse.wheel(0, 120)
    await expect.poll(() => onPage(page, 2)).toBe(true)
    // And back up one page.
    await page.waitForTimeout(1000)
    await page.mouse.wheel(0, -120)
    await expect.poll(() => onPage(page, 1)).toBe(true)
  })

  test('pinch zoom (ctrlKey) and tiny deltas do not page', async ({ page }, info) => {
    test.skip(!isDesktop(info.project.name), 'wheel paging is a desktop gesture')
    await page.goto('/')
    await page.mouse.move(700, 450)
    await page.mouse.wheel(0, 3)
    await page.keyboard.down('Control')
    await page.mouse.wheel(0, 200)
    await page.keyboard.up('Control')
    await page.waitForTimeout(1200)
    expect(await currentPage(page)).toBe(0)
  })
})

test.describe('back to top (criterion 3)', () => {
  test('hidden on pages 1 and 2, visible from page 3, returns to page 1', async ({ page }, info) => {
    await page.goto('/')
    const top = page.getByRole('button', { name: 'Back to top' })
    await expect(top).toBeHidden()
    await page.evaluate(() => document.querySelectorAll('main > [data-sec]')[1].scrollIntoView({ behavior: 'instant' }))
    await expect.poll(() => currentPage(page)).toBe(1)
    await expect(top).toBeHidden()
    await page.evaluate(() => document.querySelectorAll('main > [data-sec]')[2].scrollIntoView({ behavior: 'instant' }))
    await expect.poll(() => currentPage(page)).toBe(2)
    await expect(top).toBeVisible()
    await top.click()
    await expect.poll(() => onPage(page, 0)).toBe(true)
    await expect(top).toBeHidden()
    expect(info.project.name).toBeTruthy()
  })
})

test.describe('navigation (criterion 4)', () => {
  test('every section button lands on its page and becomes current', async ({ page }, info) => {
    test.skip(!isDesktop(info.project.name), 'section buttons are visible on desktop; phones use the menu')
    await page.goto('/')
    const nav = page.getByRole('navigation', { name: 'Sections' })
    for (const [i, id] of PAGE_IDS.entries()) {
      if (i === 0) continue
      await nav.getByRole('button', { name: id, exact: true }).click()
      await expect.poll(() => onPage(page, i)).toBe(true)
      await expect(nav.getByRole('button', { name: id, exact: true })).toHaveAttribute('aria-current', 'true')
    }
    await nav.getByRole('button', { name: /Thit Oo/ }).click()
    await expect.poll(() => onPage(page, 0)).toBe(true)
  })

  test('every dot lands on its page and becomes current', async ({ page }, info) => {
    test.skip(!isDesktop(info.project.name), 'dots show from 1100px wide')
    await page.goto('/')
    const dots = page.getByRole('navigation', { name: 'Pages' })
    await expect(dots).toBeVisible()
    for (const [i, id] of PAGE_IDS.entries()) {
      await dots.getByRole('button', { name: `Go to ${id}` }).click()
      await expect.poll(() => onPage(page, i)).toBe(true)
      await expect(dots.getByRole('button', { name: `Go to ${id}` })).toHaveAttribute('aria-current', 'true')
      await expect(dots).toContainText(`0${i + 1} / 07`)
    }
  })

  test('dots are hidden below 1100px', async ({ page }, info) => {
    test.skip(isDesktop(info.project.name), 'checked on the narrow projects')
    await page.goto('/')
    await expect(page.getByRole('navigation', { name: 'Pages' })).toBeHidden()
  })

  test('phone menu lists every page, navigates and closes', async ({ page }, info) => {
    test.skip(isDesktop(info.project.name), 'the menu only exists at 640px and below')
    await page.goto('/')
    const menu = page.getByRole('button', { name: 'Menu' })
    await menu.click()
    await expect(menu).toHaveAttribute('aria-expanded', 'true')
    for (const id of PAGE_IDS) await expect(page.locator('#nav-panel').getByRole('button', { name: `./${id}` })).toBeVisible()
    await page.locator('#nav-panel').getByRole('button', { name: './about' }).click()
    await expect(page.locator('#nav-panel')).toHaveCount(0)
    await expect.poll(() => onPage(page, 1)).toBe(true)
  })
})

test.describe('phone layout (criterion 5)', () => {
  test('every page is exactly one screen tall, content scrolls inside it, nothing overflows sideways', async ({ page }, info) => {
    test.skip(isDesktop(info.project.name), 'phone viewports only')
    await page.goto('/')
    const result = await page.evaluate(() => {
      const sc = document.querySelector('main')!
      const secs = Array.from(sc.querySelectorAll<HTMLElement>('[data-sec]'))
      return {
        count: secs.length,
        // The hero must fit; every other page is one screen tall and scrolls its own overflow.
        heroFits: secs[0].offsetHeight <= sc.clientHeight + 1,
        notOneScreen: secs.slice(1).filter((s) => Math.abs(s.offsetHeight - sc.clientHeight) > 1).map((s) => s.id),
        sideways: document.documentElement.scrollWidth > window.innerWidth || sc.scrollWidth > sc.clientWidth || secs.some((s) => s.scrollWidth > s.clientWidth),
      }
    })
    expect(result.count).toBe(7)
    expect(result.heroFits).toBe(true)
    expect(result.notOneScreen).toEqual([])
    expect(result.sideways).toBe(false)
  })

  test('missions are one column on phones and the last card is reachable inside the page', async ({ page }, info) => {
    test.skip(isDesktop(info.project.name), 'phone viewports only')
    await page.goto('/')
    await page.getByRole('button', { name: 'Menu' }).click()
    await page.locator('#nav-panel').getByRole('button', { name: './missions' }).click()
    await expect.poll(() => onPage(page, 3)).toBe(true)
    const grid = page.locator('#missions article').first().locator('..')
    expect(await grid.evaluate((el) => getComputedStyle(el).gridTemplateColumns.split(' ').length)).toBe(1)
    await page.locator('#missions article').last().scrollIntoViewIfNeeded()
    await expect(page.locator('#missions article').last()).toBeInViewport()
    expect(await onPage(page, 3)).toBe(true) // the page scrolled itself, the pager did not move
  })
})

test.describe('page content scrolls before the pager moves on', () => {
  const inner = (page: import('@playwright/test').Page) =>
    page.evaluate(() => {
      const s = document.querySelector('#missions') as HTMLElement
      return { top: s.scrollTop, max: s.scrollHeight - s.clientHeight }
    })

  test('down: through the page content, then the next page; up: back through it, then the previous page', async ({ page }, info) => {
    test.skip(!isDesktop(info.project.name), 'wheel gestures run on desktop')
    await page.goto('/')
    await page.getByRole('navigation', { name: 'Pages' }).getByRole('button', { name: 'Go to missions' }).click()
    await expect.poll(() => onPage(page, 3)).toBe(true)
    expect((await inner(page)).max).toBeGreaterThan(200) // 8 missions are taller than 900px
    expect((await inner(page)).top).toBe(0)

    // Down: the page scrolls itself, the pager stays on page 4.
    await page.mouse.move(700, 450)
    for (let i = 0; i < 30; i++) {
      const { top, max } = await inner(page)
      if (top >= max - 8) break
      await page.mouse.wheel(0, 300)
      await page.waitForTimeout(150)
      expect(await onPage(page, 3)).toBe(true)
    }
    const end = await inner(page)
    expect(end.top).toBeGreaterThan(end.max - 16)

    // At the end of the content the next step moves to the next page.
    await page.waitForTimeout(400)
    await page.mouse.wheel(0, 300)
    await expect.poll(() => onPage(page, 4)).toBe(true)

    // Up from the next page: back on missions, at the END of its content (not reset to the top).
    await page.waitForTimeout(1000)
    await page.mouse.wheel(0, -300)
    await expect.poll(() => onPage(page, 3)).toBe(true)
    const back = await inner(page)
    expect(back.top).toBeGreaterThan(back.max - 16)

    // Up through the content, still on page 4, then to the previous page.
    await page.waitForTimeout(1000)
    for (let i = 0; i < 30; i++) {
      if ((await inner(page)).top <= 8) break
      await page.mouse.wheel(0, -300)
      await page.waitForTimeout(150)
      expect(await onPage(page, 3)).toBe(true)
    }
    expect((await inner(page)).top).toBeLessThanOrEqual(8)
    await page.waitForTimeout(400)
    await page.mouse.wheel(0, -300)
    await expect.poll(() => onPage(page, 2)).toBe(true)
  })

  test('jumping to a page with the nav starts it at the top', async ({ page }, info) => {
    test.skip(!isDesktop(info.project.name), 'wheel gestures run on desktop')
    await page.goto('/')
    const dots = page.getByRole('navigation', { name: 'Pages' })
    await dots.getByRole('button', { name: 'Go to missions' }).click()
    await expect.poll(() => onPage(page, 3)).toBe(true)
    await page.mouse.move(700, 450)
    await page.mouse.wheel(0, 500)
    await expect.poll(async () => (await inner(page)).top).toBeGreaterThan(100)
    await dots.getByRole('button', { name: 'Go to toolkit' }).click()
    await expect.poll(() => onPage(page, 2)).toBe(true)
    await dots.getByRole('button', { name: 'Go to missions' }).click()
    await expect.poll(() => onPage(page, 3)).toBe(true)
    expect((await inner(page)).top).toBe(0)
  })
})

test.describe('reduced motion (criterion 6)', () => {
  test.use({ reducedMotion: 'reduce' })

  test('paging still works, instantly, with no animations', async ({ page }, info) => {
    await page.goto('/')
    await expect(page.locator('section[data-hero]')).toHaveAttribute('data-phase', 'done')
    await expect(page.locator('main')).not.toHaveAttribute('data-scroll-locked', '') // no intro, so no scroll lock
    const smooth = await page.evaluate(() => getComputedStyle(document.querySelector('main')!).scrollBehavior)
    expect(smooth).toBe('auto')
    // Only animations on elements that are actually visible count (the hidden walking pose keeps its
    // alien keyframes, which are off limits, but nothing moves on screen).
    const animated = await page.evaluate(() =>
      document
        .getAnimations()
        .filter((a) => {
          const target = (a.effect as KeyframeEffect | null)?.target as Element | null
          return (a as CSSAnimation).animationName && target?.checkVisibility({ visibilityProperty: true, opacityProperty: true })
        })
        .map((a) => (a as CSSAnimation).animationName),
    )
    expect(animated).toEqual([])

    if (isDesktop(info.project.name)) {
      await page.mouse.move(700, 450)
      await page.mouse.wheel(0, 120)
      await expect.poll(() => onPage(page, 1), { timeout: 400 }).toBe(true)
      await page.getByRole('navigation', { name: 'Pages' }).getByRole('button', { name: 'Go to missions' }).click()
      await expect.poll(() => onPage(page, 3), { timeout: 400 }).toBe(true)
    } else {
      await page.getByRole('button', { name: 'Menu' }).click()
      await page.locator('#nav-panel').getByRole('button', { name: './missions' }).click()
      await expect.poll(() => onPage(page, 3), { timeout: 400 }).toBe(true)
    }
    await expect(page.locator('.sec.seen .rise').first()).toBeAttached()
    const rise = await page.evaluate(() => getComputedStyle(document.querySelector('.sec.seen .rise')!).animationName)
    expect(rise).toBe('none')
  })
})

test.describe('theme (criterion 7)', () => {
  test('toggling switches the tokens and the alien colours', async ({ page }, info) => {
    await page.goto('/')
    const read = () =>
      page.evaluate(() => {
        const cs = getComputedStyle(document.documentElement)
        const head = document.querySelector('header svg')!
        return {
          dark: document.documentElement.classList.contains('dark'),
          tokens: ['--bg', '--surface', '--line', '--line2', '--fg', '--muted', '--accent', '--card', '--hdr'].map((v) => cs.getPropertyValue(v).trim()),
          alien: getComputedStyle(head).color,
        }
      })
    const before = await read()
    await page.getByRole('button', { name: /Switch to (light|dark) mode/ }).click()
    const after = await read()
    expect(after.dark).toBe(!before.dark)
    before.tokens.forEach((value, i) => expect(after.tokens[i], `token #${i}`).not.toBe(value))
    expect(after.alien).not.toBe(before.alien)
    expect(info.project.name).toBeTruthy()
  })
})

test.describe('scroll lock during the intro', () => {
  test.use({ reducedMotion: 'no-preference' })

  const sectionNav = (page: import('@playwright/test').Page) => page.getByRole('navigation', { name: 'Sections' })

  test('walk and peek: wheel, keys, Tab, nav, dots and hero buttons cannot leave page 1', async ({ page }, info) => {
    test.skip(!isDesktop(info.project.name), 'wheel and keyboard gestures run on desktop')
    await page.goto('/')
    const main = page.locator('main')
    const hero = page.locator('section[data-hero]')
    await expect(main).toHaveAttribute('data-scroll-locked', '')

    const assertStuckOnPageOne = async () => {
      await page.mouse.move(700, 450)
      await page.mouse.wheel(0, 600)
      for (const key of ['PageDown', 'Space', 'ArrowDown', 'End']) await page.keyboard.press(key)
      await page.waitForTimeout(1200) // longer than a smooth scroll would take
      expect(await onPage(page, 0)).toBe(true)
      expect(await page.evaluate(() => getComputedStyle(document.querySelector('main')!).overflowY)).toBe('hidden')
      // Tab never lands inside a later page (they are inert while locked).
      for (let i = 0; i < 12; i++) {
        await page.keyboard.press('Tab')
        expect(await page.evaluate(() => !!document.activeElement?.closest('[data-sec]:not([data-hero])'))).toBe(false)
      }
      expect(await onPage(page, 0)).toBe(true)
    }

    await expect(hero).toHaveAttribute('data-phase', 'walk')
    await assertStuckOnPageOne()
    await expect(page.locator('#about')).toHaveAttribute('inert', '')

    // Controls look and act disabled.
    await expect(sectionNav(page).getByRole('button', { name: 'about' })).toBeDisabled()
    await expect(page.getByRole('navigation', { name: 'Pages' }).getByRole('button', { name: 'Go to missions' })).toBeDisabled()
    await expect(page.getByRole('button', { name: 'View missions' })).toBeDisabled()
    await expect(page.getByRole('button', { name: 'Transmit a signal' })).toBeDisabled()
    await page.getByRole('button', { name: 'View missions' }).click({ force: true })
    await page.waitForTimeout(800)
    expect(await onPage(page, 0)).toBe(true)

    await expect(hero).toHaveAttribute('data-phase', 'peek', { timeout: 12_000 })
    await assertStuckOnPageOne()
  })

  test('stays locked through the head flight, then unlocks everything', async ({ page }, info) => {
    test.skip(!isDesktop(info.project.name), 'wheel gestures run on desktop')
    await page.goto('/')
    const main = page.locator('main')
    await expect(page.locator('section[data-hero]')).toHaveAttribute('data-phase', 'done', { timeout: 20_000 })
    await expect(main).toHaveAttribute('data-scroll-locked', '') // the flight still plays

    await expect(main).not.toHaveAttribute('data-scroll-locked', '', { timeout: 5000 })
    await expect(page.locator('#about')).not.toHaveAttribute('inert', '')
    await expect(sectionNav(page).getByRole('button', { name: 'about' })).toBeEnabled()
    await expect(page.getByRole('button', { name: 'View missions' })).toBeEnabled()
    await page.mouse.move(700, 450)
    await page.mouse.wheel(0, 120)
    await expect.poll(() => onPage(page, 1)).toBe(true)
  })

  test('phone: the menu, hero buttons and cue are disabled and the page cannot scroll while it plays', async ({ page }, info) => {
    test.skip(isDesktop(info.project.name), 'phone viewports only')
    await page.goto('/')
    await expect(page.locator('main')).toHaveAttribute('data-scroll-locked', '')
    await expect(page.getByRole('button', { name: 'Menu' })).toBeDisabled()
    await expect(page.getByRole('button', { name: 'View missions' })).toBeDisabled()
    await expect(page.getByRole('button', { name: 'Transmit a signal' })).toBeDisabled()
    expect(await page.evaluate(() => getComputedStyle(document.querySelector('main')!).overflowY)).toBe('hidden')
    await page.keyboard.press('PageDown')
    await page.waitForTimeout(1000)
    expect(await onPage(page, 0)).toBe(true)
  })
})

test.describe('design v3: details toggles, logs box, back-to-top', () => {
  const show = (page: import('@playwright/test').Page, id: string) =>
    page.evaluate((sec) => document.getElementById(sec)!.scrollIntoView(), id)

  for (const [id, card, panelHas] of [
    ['toolkit', 'article', 'p'],
    ['missions', 'article', 'p'],
  ] as const) {
    test(`phone: ${id} cards start collapsed and the details toggle opens and closes them (criterion 10)`, async ({ page }, info) => {
      test.skip(isDesktop(info.project.name), 'phone viewports only')
      await page.goto('/')
      await show(page, id)
      const first = page.locator(`#${id} ${card}`).first()
      const toggle = first.getByRole('button', { name: /details|less/ })
      const panel = first.locator('.more')
      await expect(toggle).toHaveAttribute('aria-expanded', 'false')
      await expect(toggle).toHaveText('details')
      await expect(panel.locator(panelHas).first()).toBeHidden()
      await toggle.click()
      await expect(toggle).toHaveAttribute('aria-expanded', 'true')
      await expect(toggle).toHaveText('less')
      await expect(panel.locator(panelHas).first()).toBeVisible()
      await toggle.click()
      await expect(toggle).toHaveText('details')
      await expect(panel.locator(panelHas).first()).toBeHidden()
    })
  }

  test('phone: links inside a collapsed mission card cannot take focus', async ({ page }, info) => {
    test.skip(isDesktop(info.project.name), 'phone viewports only')
    await page.goto('/')
    await show(page, 'missions')
    const link = page.locator('#missions .more a').first()
    await expect(link).toBeHidden()
    expect(await link.evaluate((el) => getComputedStyle(el).visibility)).toBe('hidden')
  })

  test('desktop: no toggle, details are always visible', async ({ page }, info) => {
    test.skip(!isDesktop(info.project.name), 'desktop only')
    await page.goto('/')
    await expect(page.locator('#missions .more-btn').first()).toBeHidden()
    await expect(page.locator('#missions .more p').first()).toBeVisible()
    await expect(page.locator('#toolkit .more p').first()).toBeVisible()
  })

  test('phone toggle has no transition under reduced motion', async ({ page }, info) => {
    test.skip(isDesktop(info.project.name), 'phone viewports only')
    await page.goto('/')
    const d = await page.locator('#missions .more').first().evaluate((el) => getComputedStyle(el).transitionDuration)
    expect(d.split(',').every((v) => parseFloat(v) === 0)).toBe(true)
  })

  test('mission meta is two lines: "mission 01" then the category', async ({ page }) => {
    await page.goto('/')
    const meta = page.locator('#missions article').first().locator('span.leading-snug > span')
    await expect(meta).toHaveCount(2)
    await expect(meta.nth(0)).toHaveText('mission 01')
    await expect(meta.nth(1)).toHaveText('Full-stack web app')
  })

  test('logs: every entry is in a focusable scroll box capped at 46vh', async ({ page }) => {
    await page.goto('/')
    const box = page.getByRole('list', { name: "Captain's log entries" })
    await expect(box).toHaveAttribute('tabindex', '0')
    expect(await box.locator('> li').count()).toBe(6)
    const r = await box.evaluate((el) => ({ max: getComputedStyle(el).maxHeight, vh: window.innerHeight, h: el.clientHeight }))
    expect(parseFloat(r.max)).toBeCloseTo(r.vh * 0.46, 0)
    expect(r.h).toBeLessThanOrEqual(r.vh * 0.46 + 1)
  })

  test('wheel over the logs box scrolls it to its end before the page changes (criterion 9)', async ({ page }, info) => {
    test.skip(!isDesktop(info.project.name), 'wheel gestures run on desktop')
    await page.setViewportSize({ width: 1440, height: 700 }) // short enough that the 6 logs overflow the 46vh box
    await page.goto('/')
    await page.getByRole('navigation', { name: 'Pages' }).getByRole('button', { name: 'Go to logs' }).click()
    await expect.poll(() => onPage(page, 5)).toBe(true)
    const box = page.getByRole('list', { name: "Captain's log entries" })
    const state = () => box.evaluate((el) => ({ top: el.scrollTop, max: el.scrollHeight - el.clientHeight }))
    expect((await state()).max).toBeGreaterThan(20)
    const bb = (await box.boundingBox())!
    await page.mouse.move(bb.x + bb.width / 2, bb.y + 60)
    for (let i = 0; i < 20; i++) {
      const s = await state()
      if (s.top >= s.max - 1) break
      await page.mouse.wheel(0, 120)
      await page.waitForTimeout(150)
      expect(await onPage(page, 5)).toBe(true) // the box scrolls, the page stays
    }
    const end = await state()
    expect(end.top).toBeGreaterThanOrEqual(end.max - 1)
    await page.waitForTimeout(500) // past the momentum pause
    await page.mouse.wheel(0, 200)
    await expect.poll(() => onPage(page, 6)).toBe(true)
  })

  test('back-to-top shows the label, hides on pages 1 and 2 and returns to page 1', async ({ page }) => {
    await page.goto('/')
    const btn = page.getByRole('button', { name: 'Back to top' })
    await expect(btn).toBeHidden()
    await page.evaluate(() => document.getElementById('missions')!.scrollIntoView())
    await expect(btn).toBeVisible()
    await expect(btn).toHaveText('back to top')
    await btn.click()
    await expect.poll(() => onPage(page, 0)).toBe(true)
  })
})
