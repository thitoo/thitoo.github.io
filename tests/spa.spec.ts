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
  test('every page fits one screen with no inner overflow', async ({ page }, info) => {
    test.skip(isDesktop(info.project.name), 'phone viewports only')
    await page.goto('/')
    const result = await page.evaluate(() => {
      const sc = document.querySelector('main')!
      const secs = Array.from(sc.querySelectorAll<HTMLElement>('[data-sec]'))
      return {
        count: secs.length,
        tall: secs.filter((s) => s.scrollHeight > sc.clientHeight + 1).map((s) => s.id),
        sideways: document.documentElement.scrollWidth > window.innerWidth || sc.scrollWidth > sc.clientWidth,
      }
    })
    expect(result.count).toBe(7)
    expect(result.tall).toEqual([])
    expect(result.sideways).toBe(false)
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
