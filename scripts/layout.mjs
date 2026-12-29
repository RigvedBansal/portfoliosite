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
      await page.mouse.move(width / 2, 380)
      await page.mouse.wheel(0, 100)
      await page.waitForTimeout(970)
      assert.equal(await page.locator('.deck-caption h2').innerText(), 'Work experience')
      assert.equal(await page.evaluate(() => scrollY), 0)
      await page.keyboard.press('ArrowLeft')
      await page.waitForTimeout(860)
      assert.equal(await page.locator('.deck-caption h2').innerText(), 'About me')
      await page.locator('.spiral-card[aria-current]').click({ timeout: 2500 })
      await page.waitForTimeout(400)
      await page.screenshot({ path: join(tmpdir(), 'opened-' + width + '.png') })
      await page.keyboard.press('ArrowDown')
      assert.equal(await page.locator('.sheet h2').innerText(), 'Right now')
      await page.keyboard.press('Escape')
      await page.getByRole('button', { name: 'Board', exact: true }).click()
      await page.getByRole('button', { name: 'Explore Projects' }).click()
      await page.keyboard.press('Escape')
      await page.close()
    }),
  )
} finally {
  await browser.close()
}
