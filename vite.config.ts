import { defineConfig, type Plugin } from 'vite'
import { config, text } from './src/content/site'
import { media } from './src/content/media'

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;')

function picture(slot: string, opts: string[]) {
  const s = media[slot]
  if (!s) throw new Error(`Unknown media slot: ${slot}`)
  if (s.kind === 'video') {
    const b = `media/${slot}`
    return `<video class="media" data-video="${b}" muted loop playsinline preload="none" aria-label="${esc(s.alt)}"></video>`
  }
  const eager = opts.includes('eager')
  const sizes = opts.find((o) => o.startsWith('sizes='))?.slice(6) ?? '100vw'
  const set = (cut: 'phone' | 'desktop', ext: string) => s[cut]!.widths.map((w) => `media/${slot}-${cut}-${w}.${ext} ${w}w`).join(', ')
  const wide = s.desktop
    ? ['avif', 'webp'].map((e) => `<source media="(min-width: 900px)" type="image/${e}" srcset="${set('desktop', e)}" sizes="${sizes}">`).join('')
    : ''
  const [, , w, h] = s.phone.crop!
  const last = s.phone.widths.at(-1)
  return `<picture>${wide}<source type="image/avif" srcset="${set('phone', 'avif')}" sizes="${sizes}"><img class="media" src="media/${slot}-phone-${last}.webp" srcset="${set('phone', 'webp')}" sizes="${sizes}" width="${w}" height="${h}" alt="${esc(s.alt)}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async"></picture>`
}

/** Fills {{text.path}}, {{config.path}} and {{media:slot|options}} so all words are in the HTML itself. */
const content = (): Plugin => ({
  name: 'site-content',
  transformIndexHtml: {
    order: 'pre',
    handler: (html) =>
      html.replace(/\{\{([^}]+)\}\}/g, (_, key: string) => {
        if (key.startsWith('media:')) {
          const [slot, ...opts] = key.slice(6).split('|')
          return picture(slot, opts)
        }
        const v = key.split('.').reduce<any>((o, k) => o?.[k], { config, text })
        if (v === undefined) throw new Error(`Missing content: ${key}`)
        return esc(String(v))
      }),
  },
})

export default defineConfig({ base: './', plugins: [content()], build: { target: 'es2020' } })
