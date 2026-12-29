import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { setupBooking } from './booking'
import { setupContact } from './contact'
import { setupCountdown } from './countdown'
import { Fireworks } from './fireworks'
import { setupFuse } from './fuse'
import { setupSound } from './sound'
import { setupStory } from './story'
import { setupVideos } from './videos'

const root = document.documentElement
const motion = root.classList.contains('motion')
const canvas = document.querySelector<HTMLCanvasElement>('.fx')!
const fx = motion ? new Fireworks(canvas) : null

setupCountdown()
setupBooking((count, from) => {
  if (!fx) return
  // The ticket covers most of a phone screen, so these fly in front of it.
  canvas.classList.add('over')
  const r = from.getBoundingClientRect()
  for (let i = 0; i < Math.min(count, 6); i++)
    setTimeout(() => fx.launch(r.left + r.width / 2 + (Math.random() - 0.5) * innerWidth * 0.5, innerHeight * (0.12 + Math.random() * 0.14), innerWidth < 900 ? 0.8 : 0.6), i * 160)
})
setupVideos(motion)
setupContact(motion)

if (fx) {
  setupStory(fx)
  setupFuse()
  setupSound(() => fx.launch())
  if (matchMedia('(min-width: 900px) and (pointer: fine)').matches) {
    const lenis = new Lenis({ anchors: true, lerp: 0.12 })
    lenis.on('scroll', ScrollTrigger.update)
    gsap.ticker.add((t) => lenis.raf(t * 1000)); gsap.ticker.lagSmoothing(0)
  }
  document.fonts?.ready.then(() => ScrollTrigger.refresh())
}

// The phone booking bar shows after the first scene and steps aside for the ticket.
const bar = document.querySelector('.bar')!, top = document.querySelector('.top')!, state = { hero: true, book: false }
const watch = (sel: string, key: 'hero' | 'book') =>
  new IntersectionObserver(([e]) => { state[key] = e.isIntersecting; const on = !state.hero && !state.book; bar.classList.toggle('on', on); top.classList.toggle('on', on); root.classList.toggle('at-hero', state.hero); root.classList.toggle('at-book', state.book); if (key === 'book' && !e.isIntersecting) canvas.classList.remove('over') }, { threshold: 0 }).observe(document.querySelector(sel)!)
watch('.hero', 'hero'); watch('.book', 'book')

;(window as unknown as { __ready: boolean }).__ready = true
