import type { Page } from '@playwright/test'

export const PAGE_IDS = ['hello', 'about', 'toolkit', 'missions', 'path', 'logs', 'contact']

/** Index of the page the scroller is currently on (same rule as the app: last page above 45%). */
export function currentPage(page: Page) {
  return page.evaluate(() => {
    const sc = document.querySelector('main')!
    const secs = Array.from(sc.querySelectorAll<HTMLElement>('[data-sec]'))
    let active = 0
    secs.forEach((s, i) => {
      if (s.offsetTop <= sc.scrollTop + sc.clientHeight * 0.45) active = i
    })
    return active
  })
}

/** True once the scroller rests exactly on the top of page `i`. */
export function onPage(page: Page, i: number) {
  return page.evaluate((index) => {
    const sc = document.querySelector('main')!
    const s = sc.querySelectorAll<HTMLElement>('[data-sec]')[index]
    return Math.abs(sc.scrollTop - s.offsetTop) <= 2
  }, i)
}
