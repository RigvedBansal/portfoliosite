// Orthographic sphere rasterizer with fractal terrain, cloud bands and a grazing sun.
import sharp from 'sharp'
import { mkdirSync } from 'node:fs'
mkdirSync('public/flight', { recursive: true })
const colors = [
  ['88401c', 'e47a32', 'ffd798'],
  ['073859', '16879c', 'bce3d9'],
  ['303041', '787885', 'f9dabb'],
  ['6e4034', 'c68462', 'ffeaba'],
  ['303055', '70659e', 'f6c8e6'],
  ['5b2620', 'ad4531', 'fda967'],
]
const lerp = (a, b, f) => a + (b - a) * f
const clamp = (n) => Math.max(0, Math.min(1, n))
const hash = (a, b) => {
  const n = Math.sin(a * 127.1 + b * 311.7) * 43758.5453
  return n - Math.floor(n)
}
function noise(x, y) {
  const a = Math.floor(x),
    b = Math.floor(y)
  const s = (t) => t * t * (3 - 2 * t),
    u = s(x - a),
    v = s(y - b)
  return lerp(lerp(hash(a, b), hash(a + 1, b), u), lerp(hash(a, b + 1), hash(a + 1, b + 1), u), v)
}
function terrain(x, y) {
  let sum = 0
  for (let i = 1; i < 128; i *= 2) sum += (noise(x * i, y * i) * 0.5) / i
  return sum
}
for (let i = 0; i < 6; i++) {
  const n = 480,
    buffer = Buffer.alloc(n * n * 4)
  const palette = colors[i].map((hex) => [0, 2, 4].map((j) => parseInt(hex.slice(j, j + 2), 16)))
  for (let j = 0; j < n * n; j++) {
    const x = (((j % n) + 0.5) / n) * 2 - 1,
      y = ((Math.floor(j / n) + 0.5) / n) * 2 - 1,
      r = x * x + y * y
    if (r > 1) continue
    const z = Math.sqrt(1 - r),
      u = Math.atan2(x, z) * 2 + 15 * i,
      v = Math.asin(y) * 3 + x * 0.95
    const t = terrain(u, v)
    const f = terrain(u + t * 2, v + t * 2)
    const bands = terrain(u * 0.5, v * 7 + t * 5 + f * 2)
    let c = clamp((f * 0.72 + bands * 0.28 - 0.25) * 2)
    if (i === 0 || i === 3) c = clamp(bands * 1.85 - 0.35)
    if (i === 1) c = clamp(f * 1.1 - 0.28 + Math.max(0, bands - 0.49) * 2)
    if (i === 2) c = clamp(terrain(u * 6, v * 6) * 1.6 - 0.38)
    const light = clamp(-x * 0.72 - y * 0.54 + z * 0.56)
    const rim = (1 - z) ** 3
    const grain = hash(x * 37, y * 19) * 0.1 - 0.05
    for (let k = 0; k < 3; k++) {
      const rgb = lerp(
        palette[c < 0.5 ? 0 : 1][k],
        palette[c < 0.5 ? 1 : 2][k],
        c < 0.5 ? c * 2 : c * 2 - 1,
      )
      buffer[j * 4 + k] = Math.min(
        255,
        Math.max(
          0,
          8 + rgb * (0.092 + light ** 0.66 + grain) + rim * (0.24 + light) * palette[2][k],
        ),
      )
    }
    buffer[j * 4 + 3] = 255 * clamp(((1 - r) * n) / 3)
  }
  await sharp(buffer, { raw: { width: n, height: n, channels: 4 } })
    .resize(356)
    .webp({ quality: 89 })
    .toFile('public/flight/' + i + '.webp')
}
