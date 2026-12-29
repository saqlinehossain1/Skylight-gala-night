// Builds public/share.jpg, the picture WhatsApp and Facebook show with the link.
import { execFileSync } from 'node:child_process'
import subsetFont from 'subset-font'
import { readFile, writeFile, mkdir } from 'node:fs/promises'
const src = 'urban brew bistro/622802274_122119787127125683_7785769953544952751_n.jpg'
const woff = await readFile('node_modules/@fontsource-variable/anek-latin/files/anek-latin-latin-wdth-normal.woff2')
await mkdir('media-src/fonts', { recursive: true })
const chars = Array.from({ length: 95 }, (_, i) => String.fromCharCode(32 + i)).join('')
for (const [name, wght] of [['GalaBold', 800], ['GalaText', 600]])
  await writeFile(`media-src/fonts/${name}.ttf`, await subsetFont(woff, chars, { targetFormat: 'sfnt', variationAxes: { wght, wdth: 100 } }))
// Draws the words on the photo with the real font files (Pillow reads them directly).
execFileSync('python', ['scripts/share.py', src], { stdio: 'inherit' })
