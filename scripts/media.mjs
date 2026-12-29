// Rebuilds public/media from src/content/media.ts.  npm run media [slot ...]
import { execFile } from 'node:child_process'
import { promisify } from 'node:util'
import { mkdir } from 'node:fs/promises'
import sharp from 'sharp'
import { media } from '../src/content/media.ts'

const run = promisify(execFile)
const out = 'public/media/'
await mkdir(out, { recursive: true })
const only = process.argv.slice(2)

async function image(name, s) {
  for (const [cut, c] of [['phone', s.phone], ['desktop', s.desktop]]) {
    if (!c) continue
    for (const w of c.widths) {
      let img = sharp(s.src).rotate()
      if (c.crop) { const [left, top, width, height] = c.crop; img = img.extract({ left, top, width, height }) }
      img = img.resize({ width: w })
      if (s.tone) img = img.modulate(s.tone)
      const f = `${out}${name}-${cut}-${w}`
      await Promise.all([img.clone().avif({ quality: 52 }).toFile(f + '.avif'), img.clone().webp({ quality: 74 }).toFile(f + '.webp')])
    }
  }
}
async function video(name, s) {
  await Promise.all([['phone', 720], ['desktop', 1280]].map(async ([cut, long]) => {
    const [x, y, w, h] = s[cut].crop
    const width = cut === 'phone' ? (h > w ? 540 : 640) : long
    const vf = `crop=${w}:${h}:${x}:${y},scale=${width}:-2,fps=24`
    const f = `${out}${name}-${cut}`
    // Fade the tail over the head so the loop has no visible jump.
    const d = s.seconds, x0 = 0.6
    const loop = `[0:v]${vf},setpts=PTS-STARTPTS,split[a][b];[a]trim=${x0}:${d},setpts=PTS-STARTPTS[m];[b]trim=0:${x0},setpts=PTS-STARTPTS[h];[m][h]xfade=transition=fade:duration=${x0 - 0.05}:offset=${(d - 2 * x0).toFixed(2)},format=yuv420p[v]`
    await run('ffmpeg', ['-v', 'error', '-y', '-ss', `${s[cut].start ?? s.start}`, '-t', `${d}`, '-i', s[cut].src ?? s.src, '-an', '-filter_complex', loop, '-map', '[v]',
      '-c:v', 'libx264', '-preset', 'medium', '-crf', '28', '-maxrate', '1300k', '-bufsize', '2600k', '-movflags', '+faststart', f + '.mp4'])
    await run('ffmpeg', ['-v', 'error', '-y', '-ss', '1', '-i', f + '.mp4', '-frames:v', '1', '-c:v', 'libwebp', '-quality', '68', f + '.webp'])
  }))
}
const jobs = Object.entries(media).filter(([n]) => !only.length || only.includes(n))
await Promise.all(jobs.filter(([, s]) => s.kind === 'image').map(([n, s]) => image(n, s)))
// Two clips at a time keeps the computer responsive.
const clips = jobs.filter(([, s]) => s.kind === 'video')
await Promise.all([0, 1].map(async () => { for (let j; (j = clips.shift());) await video(...j) }))
console.log(`${jobs.length} slots built`)
