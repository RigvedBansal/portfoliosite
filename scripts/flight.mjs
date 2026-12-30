import { chromium } from 'playwright'
import assert from 'node:assert/strict'
const browser = await chromium.launch()
try {
  await Promise.all(
    [1440, 390].map(async (width) => {
      const page = await browser.newPage({
        viewport: { width, height: width === 390 ? 844 : 900 },
        hasTouch: width === 390,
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
      if (width === 390) await worlds.first().tap()
      else {
        await page.keyboard.down('d')
        await page.waitForTimeout(200)
        await page.keyboard.up('d')
        await worlds.first().click()
      }
      await page.locator('.world[aria-current]').waitFor()
      await page.locator('.telemetry button').first().click()
      await page.getByText('Back to ship').click()
      await page.emulateMedia({ reducedMotion: 'reduce' })
      for (let n = 1; n < 6; n++) {
        await worlds.nth(n).click()
        await page.locator('.world[aria-current]').waitFor()
      }
      await page.getByText('All worlds visited').waitFor()
      await page.getByRole('button', { name: 'Deck', exact: true }).click()
      assert.equal(await page.locator('.spiral-card').count(), 8)
      console.log(width, 'flight passed')
    }),
  )
} finally {
  await browser.close()
}
