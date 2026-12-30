import { chromium } from 'playwright'
import assert from 'node:assert/strict'
const browser = await chromium.launch()
try {
  await Promise.all(
    [1440, 1280].map(async (width) => {
      const page = await browser.newPage({
        viewport: { width, height: 900 },
      })
      page.setDefaultTimeout(4500)
      await page.goto((process.env.SITE || 'http://127.0.0.1:3456/') + '#fly', {
        waitUntil: 'networkidle',
      })
      const worlds = page.locator('.world')
      await worlds.first().waitFor()
      await page.waitForTimeout(400)
      await page.screenshot({ path: '/tmp/fly-' + width + '.png' })
      assert.equal(await worlds.count(), 6)
      await page.keyboard.down('w')
      await page.locator('.world[aria-current]').waitFor()
      await page.keyboard.up('w')
      await page.keyboard.press('Enter')
      await page.getByText('Back to ship').click()
      for (const key of ['s', 'a', 'd']) {
        await page.keyboard.down(key)
        await page.locator('kbd.pressed').waitFor()
        await page.keyboard.up(key)
      }
      await worlds.first().click()
      await page.locator('.world[aria-current]').waitFor()
      await page.locator('.telemetry button').first().click()
      await page.getByText('Back to ship').click()
      await page.emulateMedia({ reducedMotion: 'reduce' })
      for (let n = 1; n < 6; n++) {
        await worlds.nth(n).click()
        await page.locator('.world[aria-current]').waitFor()
      }
      await page.getByText('All worlds visited').waitFor()
      console.log(width, 'flight passed')
    }),
  )
} finally {
  await browser.close()
}
