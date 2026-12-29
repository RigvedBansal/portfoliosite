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
    assert.equal(await page.locator('.spin-hint').getAttribute('href'), '#about')
    assert.deepEqual(await page.locator('.education-row h3').allTextContents(), ['BITS Pilani'])
    const button = page.locator('.solar-button')
    assert.match(await page.locator('main').innerText(), /8.19 CGPA/)
    assert.equal(
      await page.locator('a.live-link').getAttribute('href'),
      'https://flicksy-wheat.vercel.app',
    )
    assert.equal(await page.locator('#experience .assignment').count(), 4)
    assert.doesNotMatch(await page.locator('#experience').textContent(), /teaching assistant/i)
    await page.getByRole('button', { name: 'Board', exact: true }).click()
    const guest = page.getByRole('button', { name: 'Poke the sand' })
    await guest.click()
    assert.match(await guest.innerText(), /Walk without rhythm/)
    await page.keyboard.press('Escape')
    assert.equal(await guest.innerText(), '')
    const roll = page.locator('.roll-now')
    const dialog = page.getByRole('dialog')
    const cube = page.locator('.die')
    if (width === 390) {
      await cube.tap()
    } else {
      const pos = await cube.boundingBox()
      await page.mouse.move(pos.x + pos.width / 2, pos.y + pos.height / 2)
      await page.mouse.down()
      await page.mouse.move(pos.x + pos.width + 42, pos.y - 45, { steps: 8 })
      await page.mouse.up()
    }
    await dialog.waitFor({ timeout: 3500 })
    assert.match(await dialog.innerText(), /You rolled a [1-6]/)
    await page.keyboard.press('Escape')
    await roll.press('Enter')
    await dialog.waitFor({ timeout: 3500 })
    await page.getByRole('button', { name: 'Close card' }).click({ timeout: 2500 })
    for (const id of ['about', 'experience', 'work', 'thinking', 'skills', 'contact']) {
      await page
        .locator('.station button')
        .nth(['about', 'experience', 'work', 'thinking', 'skills', 'contact'].indexOf(id))
        .click()
      await dialog.waitFor({ timeout: 2000 })
      assert.equal(await dialog.locator('a').getAttribute('href'), '#' + id)
      await page.keyboard.press('Escape')
    }
    await page.getByRole('button', { name: 'Deck', exact: true }).click()
    await page.keyboard.press('ArrowRight')
    await page.waitForTimeout(950)
    assert.equal(await page.locator('.deck-caption h2').innerText(), 'Work experience')
    await page.getByLabel('1 of 3 desert secrets found').waitFor({ timeout: 3500 })
    await button.scrollIntoViewIfNeeded()
    await page.waitForTimeout(650)
    await button.focus()
    if (width === 390) await button.tap()
    else await page.keyboard.press('Enter')
    await page.locator('.solar-button[data-active][aria-pressed=true]').waitFor({ timeout: 7000 })
    await page.waitForTimeout(1250)
    await page.screenshot({ path: '/tmp/rb-open-' + width + '.png' })
    assert.match(await page.locator('.transmission').innerText(), /#REF!/)
    await page.keyboard.press('ArrowRight')
    await page.keyboard.press('Space')
    assert.equal(await button.getAttribute('aria-pressed'), 'false')
    const input = page.locator('.terminal input')
    await input.fill('spice')
    await input.press('Enter')
    await page.getByLabel('3 of 3 desert secrets found').click({ timeout: 4500 })
    await page.getByRole('button', { name: 'Start the eclipse' }).click({ timeout: 4500 })
    assert.equal(await page.locator('html.eclipse').count(), 1)
    await page.getByRole('button', { name: 'Restore the sun' }).click()
    await page.keyboard.press('Escape')
    await page.getByRole('button', { name: 'Board', exact: true }).click()
    await page.getByRole('button', { name: 'Explore Experience' }).click()
    await dialog.locator('a').click()
    await page.waitForURL('**/#experience', { timeout: 3000 })
    await page.waitForTimeout(700)
    assert.ok(
      await page.locator('#experience').evaluate((el) => el.getBoundingClientRect().top < 80),
    )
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
    await page.getByRole('button', { name: 'Board', exact: true }).click()
    await roll.press('Enter')
    assert.ok(await dialog.isVisible())
    await dialog.getByRole('button', { name: 'Roll again' }).click()
    assert.ok(await dialog.isVisible())
    await page.keyboard.press('Escape')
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
