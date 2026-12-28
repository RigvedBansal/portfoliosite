import { chromium } from 'playwright'
const browser = await chromium.launch()
for (const w of [1440, 390]) {
  const page = await browser.newPage({
    viewport: { width: w, height: w === 390 ? 844 : 990 },
    deviceScaleFactor: 1,
  })
  page.on('pageerror', (err) => console.error(err.message))
  page.on('console', (msg) => {
    if (msg.type() === 'error') console.error(msg.text())
  })
  await page.goto('http://127.0.0.1:3456/' + (process.argv[2] || ''), { waitUntil: 'networkidle' })
  await page.evaluate(() => document.fonts.ready)
  await page.waitForTimeout(850)
  await page.screenshot({ path: '/tmp/home' + w + '.png', fullPage: !!process.argv[3] })
  await page.close()
}
await browser.close()
