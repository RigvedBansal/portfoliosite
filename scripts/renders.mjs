import { chromium } from 'playwright'
import { build } from 'esbuild'
import { readFileSync, writeFileSync } from 'node:fs'
import sharp from 'sharp'
const bundle = await build({
  entryPoints: ['lib/scene.ts'],
  bundle: true,
  write: false,
  format: 'iife',
  globalName: 'Relic',
})
const browser = await chromium.launch({ args: ['--enable-unsafe-swiftshader'] })
try {
  const page = await browser.newPage()
  page.on('console', (msg) => console.log(msg.text()))
  await page.addScriptTag({ content: bundle.outputFiles[0].text })
  await page.evaluate((raw) => {
    const canvas = document.createElement('canvas')
    canvas.style.width = '1240px'
    document.body.appendChild(canvas)
    window.stage = window.Relic.createScene(
      canvas,
      Uint8Array.from(atob(raw), (c) => c.charCodeAt(0)).buffer,
    )
  }, readFileSync('public/relic.bin').toString('base64'))
  for (const [file, state] of [
    ['relic', [0, 0, 0, 0, 0, 0]],
    ['open', [0, 0, 0, 0, 1, 0]],
    ['orbit', [0, 0, 0.54, 0.4, 0.65, 0]],
  ]) {
    const base64 = await page.evaluate((pose) => {
      window.stage.render(...pose)
      return document.querySelector('canvas').toDataURL().split(',')[1]
    }, state)
    const output = await sharp(Buffer.from(base64, 'base64'))
      .resize(file === 'orbit' ? 790 : 960)
      .webp({ quality: 83 })
      .toBuffer()
    writeFileSync('public/' + file + '.webp', output)
  }
} finally {
  await browser.close()
}
