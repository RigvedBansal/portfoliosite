import { createCanvas, GlobalFonts, loadImage } from '@napi-rs/canvas'
import { build } from 'esbuild'
import { mkdirSync, writeFileSync } from 'node:fs'

const { outputFiles } = await build({
  stdin: {
    contents: "export {projects} from './data/projects'; export {profile} from './data/profile'",
    resolveDir: process.cwd(),
  },
  format: 'esm',
  bundle: true,
  write: false,
})
const { projects, profile } = await import(
  'data:text/javascript;base64,' + Buffer.from(outputFiles[0].text).toString('base64')
)
GlobalFonts.registerFromPath('app/fonts/newsreader.woff2', 'News')
GlobalFonts.registerFromPath('app/fonts/geist.woff2', 'Geist')
const desert = await loadImage('art/desert.png')
const relic = await loadImage('public/relic.webp')
mkdirSync('public/og', { recursive: true })
for (const project of [
  { slug: 'home', title: profile.name, category: 'Finance, strategy & technology' },
  ...projects,
]) {
  const c = createCanvas(1200, 630),
    ctx = c.getContext('2d')
  ctx.drawImage(desert, 0, -45, 1200, 675)
  ctx.fillStyle = '#f8ebd4'
  ctx.font = '24px Geist'
  ctx.fillText(
    project.slug === 'home' ? profile.city.toUpperCase() : profile.name.toUpperCase(),
    66,
    92,
  )
  ctx.font = '116px News'
  ctx.fillText(project.title, 60, 291, 730)
  ctx.font = '28px Geist'
  ctx.fillText(project.category, 66, 353)
  ctx.drawImage(relic, 692, 34, 526, 526)
  ctx.font = '20px Geist'
  ctx.fillText(new URL(profile.site).host, 66, 570)
  writeFileSync('public/og/' + project.slug + '.jpg', c.toBuffer('image/jpeg', 90))
}
