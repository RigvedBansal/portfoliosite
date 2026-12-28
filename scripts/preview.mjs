import { chromium } from 'playwright'
import assert from 'node:assert/strict'
import { mkdirSync } from 'node:fs'

const base = 'http://127.0.0.1:3456'
const browser = await chromium.launch({ args: ['--enable-unsafe-swiftshader'] })
mkdirSync('screenshots', { recursive: true })
const errors = []
try {
  for (const width of [1440, 390]) {
    const page = await browser.newPage({
      viewport: { width, height: width === 390 ? 844 : 900 },
      hasTouch: width === 390,
      permissions: ['clipboard-read', 'clipboard-write'],
    })
    page.on('pageerror', (e) => errors.push(e.message))
    page.on('response', (r) => {
      if (r.status() >= 400) errors.push(r.url())
    })
    await page.goto(base, { waitUntil: 'networkidle' })
    await page.evaluate(() => document.fonts.ready)
    await page.waitForTimeout(1100)
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width)
    await page.screenshot({ path: 'screenshots/home-' + width + '.png', fullPage: true })
    const button = page.locator('.solar-button')
    await button.focus()
    if (width === 390) await button.tap()
    else await page.keyboard.press('Enter')
    await page.locator('.solar-button[data-active][aria-pressed=true]').waitFor({ timeout: 7000 })
    await page.waitForTimeout(1250)
    await page.screenshot({ path: '/tmp/rb-open-' + width + '.png' })
    await page.keyboard.press('ArrowRight')
    await page.keyboard.press('Space')
    assert.equal(await button.getAttribute('aria-pressed'), 'false')
    await page.getByRole('button', { name: 'Copy email' }).click()
    await page.getByText('Copied', { exact: true }).waitFor({ timeout: 2500 })
    assert.equal(
      await page.evaluate(() => navigator.clipboard.readText()),
      'rigvedkbansal@gmail.com',
    )
    const links = await page
      .locator('.project .case-link')
      .evaluateAll((nodes) => nodes.map((a) => a.href))
    assert.equal(links.length, 5)
    const og = new Set()
    for (const link of links) {
      await page.goto(link)
      assert.equal(await page.locator('.study section').count(), 3)
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width)
      const image = await page.locator('meta[property="og:image"]').getAttribute('content')
      og.add(image)
      assert.equal((await page.request.get(base + new URL(image).pathname)).status(), 200)
    }
    assert.equal(og.size, 5)
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await page.goto(base, { waitUntil: 'networkidle' })
    await button.press('Enter')
    assert.equal(await button.getAttribute('aria-pressed'), 'true')
    assert.equal(await button.getAttribute('data-active'), null)
    assert.equal(await page.evaluate(() => document.getAnimations().length), 0)
    console.log(width, 'passed. Screenshots saved.')
    await page.close()
  }
  assert.deepEqual(errors, [])
} finally {
  await browser.close()
}
