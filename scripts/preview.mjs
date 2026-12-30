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
    await page.evaluate(async () => {
      await document.fonts.ready
      // Offscreen lazy assets should also appear in the full-page deliverable.
      await Promise.all(
        Array.from(document.images, (image) => {
          image.loading = 'eager'
          return image.decode()
        }),
      )
    })
    await page.waitForTimeout(1100)
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width)
    await page.screenshot({ path: 'screenshots/home-' + width + '.png', fullPage: true })
    assert.equal(await page.locator('.hero + #about').count(), 1)
    assert.deepEqual(await page.locator('.education-row h3').allTextContents(), ['BITS Pilani'])
    assert.match(await page.locator('main').innerText(), /8.19 CGPA/)
    assert.equal(
      await page.locator('a.live-link').getAttribute('href'),
      'https://flicksy-wheat.vercel.app',
    )
    assert.equal(await page.locator('#experience .assignment').count(), 4)
    assert.doesNotMatch(await page.locator('#experience').textContent(), /teaching assistant/i)
    await page.locator('#experience').scrollIntoViewIfNeeded()
    const detail = page.locator('.assignment button').first()
    await detail.click()
    assert.equal(await detail.getAttribute('aria-expanded'), 'true')
    await detail.click()
    for (const [filter, count] of [
      ['Products', 2],
      ['Consulting', 3],
      ['All work', 5],
    ]) {
      await page.getByRole('button', { name: filter, exact: true }).click()
      assert.equal(await page.locator('.project').count(), count)
    }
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
    if (width === 390) {
      await page.getByRole('button', { name: 'Board', exact: true }).tap()
      await page.locator('.roll-now').tap()
      await page.locator('dialog[open]').waitFor()
      await page.keyboard.press('Escape')
    } else {
      await page.keyboard.press('w')
      await page.locator('.world[aria-current]').waitFor()
    }
    assert.equal(await page.evaluate(() => document.getAnimations().length), 0)
    console.log(width, 'passed. Screenshots saved.')
    await page.close()
  }
  assert.deepEqual(errors, [])
} finally {
  await browser.close()
}
