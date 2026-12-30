import { chromium } from 'playwright'
import assert from 'node:assert/strict'
const browser = await chromium.launch()
try {
  for (const width of process.env.SITE ? [1440, 390] : [1440, 1280, 1024, 768, 430, 390, 360]) {
    const mobile = width <= 768
    const page = await browser.newPage({
      viewport: { width, height: mobile ? 844 : 900 },
      hasTouch: mobile,
    })
    page.setDefaultTimeout(5000)
    await page.goto((process.env.SITE || 'http://127.0.0.1:3456/') + (mobile ? '#fly' : '#board'), {
      waitUntil: 'networkidle',
    })
    await page.waitForTimeout(700)
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width)
    assert.equal(await page.locator('.world').count(), mobile ? 0 : 6)
    assert.equal(await page.locator('.mode-picker button').count(), mobile ? 2 : 0)
    if (!process.env.SITE && [390, 1440].includes(width))
      await page.screenshot({
        path: 'screenshots/' + (mobile ? 'deck' : 'fly') + '-' + width + '.png',
      })
    if (mobile) {
      assert.equal(await page.locator('.spiral-card').count(), 8)
      await page.getByRole('button', { name: 'Board', exact: true }).tap()
      await page.locator('.roll-now').tap()
      await page.locator('dialog[open]').waitFor()
      await page.getByRole('button', { name: 'Close card' }).tap()
      await page.getByRole('button', { name: 'Deck', exact: true }).tap()
      await page.locator('.spiral-card').first().waitFor({ state: 'attached' })
    } else {
      await page.keyboard.down('w')
      await page.locator('.world[aria-current]').waitFor()
      await page.keyboard.up('w')
      await page.keyboard.press('Enter')
      await page.getByText('Back to ship').click()
    }
    console.log(width, 'passed')
    await page.close()
  }
} finally {
  await browser.close()
}
