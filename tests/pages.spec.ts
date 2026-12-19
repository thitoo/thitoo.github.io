import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'
import { PAGE_IDS } from './helpers'
import { logs, missions } from '../src/data/profile'

const isDesktop = (name: string) => name === 'desktop'

test.describe('page content', () => {
  test('every page is a labelled region with a heading', async ({ page }) => {
    await page.goto('/')
    for (const id of PAGE_IDS) {
      const section = page.locator(`section#${id}`)
      await expect(section).toHaveCount(1)
      const labelledBy = await section.getAttribute('aria-labelledby')
      if (labelledBy) await expect(page.locator(`#${labelledBy}`)).not.toBeEmpty()
      else await expect(section).toHaveAttribute('aria-label', id)
    }
    await expect(page.getByRole('heading', { name: '// how I work' })).toBeAttached()
    await expect(page.getByRole('heading', { name: '// featured missions' })).toBeAttached()
    await expect(page.getByRole('heading', { name: '// flight path' })).toBeAttached()
    await expect(page.getByRole('heading', { name: "// captain's log" })).toBeAttached()
    await expect(page.getByRole('heading', { name: /Got a mission\?/ })).toBeAttached()
  })

  test('every mission card has a logo tile: alien, image or the Logo placeholder', async ({ page }) => {
    await page.goto('/')
    const cards = page.locator('#missions article')
    for (const [i, m] of missions.entries()) {
      const card = cards.nth(i)
      if (m.logo === 'alien') await expect(card.getByRole('img', { name: `${m.title} logo` })).toBeAttached()
      else if (m.logo) {
        const img = card.locator(`img[src="${m.logo}"]`)
        await expect(img).toBeAttached()
        await img.scrollIntoViewIfNeeded() // lazy images load only near the viewport
        await expect.poll(() => img.evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth > 0)).toBe(true)
      }
      else await expect(card.getByText('Logo', { exact: true })).toBeAttached()
    }
  })

  test('tablet: missions sit two per row and the page can scroll to the last card', async ({ page }, info) => {
    test.skip(!isDesktop(info.project.name), 'viewport is set in the test')
    await page.setViewportSize({ width: 820, height: 1180 })
    await page.goto('/')
    const grid = page.locator('#missions article').first().locator('..')
    const columns = await grid.evaluate((el) => getComputedStyle(el).gridTemplateColumns.split(' ').length)
    expect(columns).toBe(2)
    const last = page.locator('#missions article').last()
    await last.scrollIntoViewIfNeeded()
    await expect(last).toBeInViewport()
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true)
  })

  test('shows every mission and log, and 4 path stops', async ({ page }) => {
    await page.goto('/')
    await expect(page.locator('#missions article')).toHaveCount(missions.length)
    await expect(page.locator('#path li')).toHaveCount(4)
    await expect(page.locator('#logs li')).toHaveCount(logs.length)
    await expect(page.locator('#toolkit article')).toHaveCount(3)
  })

  test('has no dead links to design canvas files and no empty channel buttons', async ({ page }) => {
    await page.goto('/')
    const hrefs = await page.locator('main a[href]').evaluateAll((els) => els.map((e) => e.getAttribute('href')!))
    for (const href of hrefs) {
      expect(href).not.toMatch(/\.dc\.html$/)
      expect(href).not.toBe('#')
    }
    // Email and LinkedIn are only shown once their addresses are filled in profile.ts.
    await expect(page.locator('#contact').getByRole('link', { name: 'github' })).toHaveAttribute('href', /github\.com/)
  })
})

test.describe('contact form', () => {
  const API = 'https://api.web3forms.com/submit'
  const fill = async (page: import('@playwright/test').Page) => {
    const form = page.locator('#contact form')
    await form.getByLabel('email').fill('earthling@example.com')
    await form.getByLabel('message').fill('Hello from another planet')
    return form
  }

  test('sends the message to Web3Forms, shows "Signal received" and can be reset', async ({ page }) => {
    const bodies: Record<string, string>[] = []
    const external: string[] = []
    page.on('request', (r) => {
      // The site's own privacy-friendly analytics (Umami) is not the form.
      if (!r.url().startsWith('http://localhost') && !r.url().startsWith('data:') && !r.url().includes('umami.is')) external.push(r.url())
    })
    await page.route(API, async (route) => {
      bodies.push(route.request().postDataJSON())
      await route.fulfill({ json: { success: true, message: 'ok' } })
    })
    await page.goto('/')
    const form = page.locator('#contact form')
    await form.getByLabel('email').fill('not-an-email')
    await form.getByRole('button', { name: /Transmit signal/ }).click()
    await expect(page.getByRole('status')).toHaveCount(0) // native validation blocks the submit
    expect(bodies).toHaveLength(0)

    await fill(page)
    await form.getByRole('button', { name: /Transmit signal/ }).click()
    await expect(page.getByRole('status')).toContainText('Signal received')
    expect(bodies).toHaveLength(1)
    expect(bodies[0]).toMatchObject({ access_key: 'test-access-key', email: 'earthling@example.com', message: 'Hello from another planet' })
    expect(JSON.stringify(bodies[0])).not.toContain('@gmail.com') // the recipient is registered with Web3Forms, not in the page
    await page.getByRole('button', { name: 'Send another' }).click()
    await expect(page.locator('#contact form')).toBeVisible()
    expect(external).toEqual([API])
  })

  test.describe('field validation (email and message are required)', () => {
    const submitBtn = (page: import('@playwright/test').Page) => page.locator('#contact form').getByRole('button', { name: /Transmit signal/ })

    test('empty submit shows both messages, focuses email and sends nothing', async ({ page }) => {
      let calls = 0
      await page.route(API, (route) => {
        calls++
        return route.fulfill({ json: { success: true } })
      })
      await page.goto('/')
      await submitBtn(page).click()
      const form = page.locator('#contact form')
      await expect(form.getByText('Please enter email.')).toBeVisible()
      await expect(form.getByText('Please enter your message.')).toBeVisible()
      await expect(form.getByLabel('email')).toHaveAttribute('aria-invalid', 'true')
      await expect(form.getByLabel('message')).toHaveAttribute('aria-invalid', 'true')
      await expect(form.getByLabel('email')).toBeFocused()
      await expect(form.getByLabel('email')).toHaveAccessibleDescription('Please enter email.')
      await expect(page.getByRole('status')).toHaveCount(0)
      expect(calls).toBe(0)
    })

    test('a malformed email gets its own message, and a whitespace-only message counts as empty', async ({ page }) => {
      await page.goto('/')
      const form = page.locator('#contact form')
      await form.getByLabel('email').fill('not-an-email')
      await form.getByLabel('message').fill('   ')
      await submitBtn(page).click()
      await expect(form.getByText('Enter a valid email address, like you@example.com.')).toBeVisible()
      await expect(form.getByText('Please enter your message.')).toBeVisible()
      await expect(form.getByText('Please enter email.')).toHaveCount(0)
    })

    test('only the invalid field is flagged, focus goes to it, and each message clears as you type', async ({ page }) => {
      let calls = 0
      await page.route(API, (route) => {
        calls++
        return route.fulfill({ json: { success: true } })
      })
      await page.goto('/')
      const form = page.locator('#contact form')
      await form.getByLabel('email').fill('earthling@example.com')
      await submitBtn(page).click()
      await expect(form.getByText('Please enter your message.')).toBeVisible()
      await expect(form.getByText('Please enter email.')).toHaveCount(0)
      await expect(form.getByLabel('email')).not.toHaveAttribute('aria-invalid', 'true')
      await expect(form.getByLabel('message')).toBeFocused()

      await form.getByLabel('message').fill('Hello')
      await expect(form.getByText('Please enter your message.')).toHaveCount(0)
      await expect(form.getByLabel('message')).not.toHaveAttribute('aria-invalid', 'true')
      await submitBtn(page).click()
      await expect(page.getByRole('status')).toContainText('Signal received')
      expect(calls).toBe(1)
    })
  })

  test('shows an error and keeps the form when sending fails, then allows a retry', async ({ page }) => {
    let calls = 0
    await page.route(API, async (route) => {
      calls++
      if (calls === 1) await route.fulfill({ status: 500, json: { success: false, message: 'boom' } })
      else await route.fulfill({ json: { success: true } })
    })
    await page.goto('/')
    const form = await fill(page)
    await form.getByRole('button', { name: /Transmit signal/ }).click()
    await expect(page.getByRole('alert')).toContainText('lost')
    await expect(form.getByLabel('message')).toHaveValue('Hello from another planet') // nothing is lost
    await expect(page.getByRole('status')).toHaveCount(0)
    await form.getByRole('button', { name: /Transmit signal/ }).click()
    await expect(page.getByRole('status')).toContainText('Signal received')
  })

  test('the honeypot field stops bots without sending anything', async ({ page }) => {
    let calls = 0
    await page.route(API, (route) => {
      calls++
      return route.fulfill({ json: { success: true } })
    })
    await page.goto('/')
    const form = await fill(page)
    await form.locator('input[name="botcheck"]').evaluate((el: HTMLInputElement) => (el.checked = true))
    await form.getByRole('button', { name: /Transmit signal/ }).click()
    await expect(page.getByRole('status')).toContainText('Signal received')
    expect(calls).toBe(0)
  })
})

test.describe('phone content rules', () => {
  test('toolkit tiles, mission cards and path stops are reduced to titles', async ({ page }, info) => {
    test.skip(isDesktop(info.project.name), 'phone viewports only')
    await page.goto('/')
    await expect(page.locator('#toolkit article p')).toHaveCount(3)
    for (const p of await page.locator('#toolkit article p').all()) await expect(p).toBeHidden()
    await expect(page.locator('#toolkit > div > div > p').first()).toBeHidden() // intro line
    for (const p of await page.locator('#missions article p').all()) await expect(p).toBeHidden()
    for (const p of await page.locator('#path li p').all()) await expect(p).toBeHidden()
    await expect(page.locator('#path li h3').first()).toBeAttached()
  })
})

test.describe('keyboard and accessibility (criterion 8)', () => {
  test('every visible control is reachable with Tab', async ({ page }) => {
    await page.goto('/')
    const total = await page.evaluate(() => {
      const sel = 'a[href], button, input, textarea, select, [tabindex]:not([tabindex="-1"])'
      const els = Array.from(document.querySelectorAll<HTMLElement>(sel)).filter((e) => e.checkVisibility({ visibilityProperty: true }))
      els.forEach((e) => e.setAttribute('data-kb', ''))
      return els.length
    })
    expect(total).toBeGreaterThan(8)
    const reached = new Set<number>()
    for (let i = 0; i < total + 10; i++) {
      await page.keyboard.press('Tab')
      const idx = await page.evaluate(() => {
        const all = Array.from(document.querySelectorAll('[data-kb]'))
        return all.indexOf(document.activeElement as Element)
      })
      if (idx >= 0) reached.add(idx)
    }
    expect(reached.size).toBe(total)
  })

  for (const theme of ['dark', 'light'] as const) {
    test(`no serious axe violations on any page (${theme})`, async ({ page }) => {
      await page.addInitScript((t) => localStorage.setItem('theme', t), theme)
      await page.goto('/')
      await page.waitForTimeout(500)
      const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa']).analyze()
      const bad = results.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical')
      expect(bad.map((v) => `${v.id}: ${v.nodes.length} nodes (${v.nodes[0]?.target.join(' ')})`)).toEqual([])
    })
  }
})
