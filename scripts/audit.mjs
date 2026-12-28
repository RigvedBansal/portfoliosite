import lighthouse from 'lighthouse'
import { launch } from 'chrome-launcher'
import { chromium } from 'playwright'
import { writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
const chrome = await launch({
  chromePath: chromium.executablePath(),
  chromeFlags: ['--headless', '--disable-dev-shm-usage'],
})
try {
  const { lhr } = await lighthouse('http://127.0.0.1:3456/', {
    port: chrome.port,
    output: 'json',
    logLevel: 'error',
  })
  const file = join(tmpdir(), 'rigved-mobile-lighthouse.json')
  writeFileSync(file, JSON.stringify(lhr))
  console.log(file)
  for (const category of Object.values(lhr.categories)) {
    console.log(
      category.title,
      Math.round(category.score * 100),
      category.auditRefs
        .filter((r) => r.weight && lhr.audits[r.id].score != null && lhr.audits[r.id].score < 0.9)
        .map((r) => [r.id, lhr.audits[r.id].displayValue]),
    )
  }
  console.log('CLS', lhr.audits['cumulative-layout-shift'].numericValue)
} finally {
  await chrome.kill()
}
