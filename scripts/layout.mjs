import { chromium } from 'playwright'
import assert from 'node:assert/strict'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
const browser = await chromium.launch()
try {
  await Promise.all(
    [1440, 1280, 768, 430, 390, 360].map(async (width) => {
      const page = await browser.newPage({
        viewport: { width, height: width > 1000 ? 900 : 844 },
        hasTouch: width < 1000,
      })
      page.on('pageerror', (e) => console.log(e.message))
      await page.goto('http://127.0.0.1:3456/', { waitUntil: 'networkidle' })
      await page.evaluate(() => document.fonts.ready)
      await page.waitForTimeout(700)
      await page.screenshot({ path: join(tmpdir(), 'portfolio-' + width + '.png'), fullPage: true })
      await page.screenshot({ path: join(tmpdir(), 'top-' + width + '.png') })
      const audit = await page.evaluate(() => ({
        width: document.documentElement.scrollWidth,
        short: [...document.querySelectorAll('a,button')]
          .filter((el) => el.offsetHeight && el.offsetHeight < 44 && !el.matches('.skip'))
          .map((el) => [el.innerText, el.offsetHeight]),
      }))
      console.log(width, audit)
      assert.equal(width, audit.width)
      await page.getByRole('button', { name: 'Explore Projects' }).click()
      await page.waitForTimeout(480)
      await page.screenshot({ path: join(tmpdir(), 'opened-' + width + '.png') })
      await page.keyboard.press('Escape')
      await page.getByRole('button', { name: 'Deck', exact: true }).click()
      await page.waitForTimeout(1000)
      await page.screenshot({ path: join(tmpdir(), 'deck-' + width + '.png') })
      await page.getByRole('button', { name: 'Previous card' }).click()
      await page.getByRole('button', { name: 'Previous card' }).click()
      await page.getByRole('button', { name: 'Next card' }).click()
      await page.waitForTimeout(690)
      assert.equal(
        await page.locator('.print[data-position="0"]').getAttribute('href'),
        '#experience',
      )
      await page.keyboard.press('ArrowLeft')
      await page.waitForTimeout(690)
      assert.equal(await page.locator('.print[data-position="0"]').getAttribute('href'), '#about')
      await page.close()
    }),
  )
} finally {
  await browser.close()
}
