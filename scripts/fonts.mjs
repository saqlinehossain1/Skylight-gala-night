// Cuts the two typefaces down to what the page uses. Re-run after adding Bangla text: node scripts/fonts.mjs
import subsetFont from 'subset-font'
import { readFile, writeFile } from 'node:fs/promises'
const dir = 'node_modules/@fontsource-variable/'
const site = await readFile('src/content/site.ts', 'utf8')
const latin = Array.from({ length: 95 }, (_, i) => String.fromCharCode(32 + i)).join('') + '‘’“”–×…'
const bangla = [...new Set(site.match(/[\u0980-\u09ff\u200c\u200d]/g))].join('') + ' ,।'
await writeFile('public/fonts/anek-latin.woff2', await subsetFont(await readFile(dir + 'anek-latin/files/anek-latin-latin-wdth-normal.woff2'), latin, { targetFormat: 'woff2' }))
await writeFile('public/fonts/anek-bangla.woff2', await subsetFont(await readFile(dir + 'anek-bangla/files/anek-bangla-bengali-wght-normal.woff2'), bangla, { targetFormat: 'woff2' }))
