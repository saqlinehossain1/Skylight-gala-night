import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import type { Fireworks } from './fireworks'
import { sound } from './sound'

const $ = <T extends Element = HTMLElement>(s: string) => document.querySelector<T>(s)!

export function setupStory(fx: Fireworks) {
  gsap.registerPlugin(ScrollTrigger)
  ScrollTrigger.config({ ignoreMobileResize: true })
  const mm = gsap.matchMedia()
  mm.add({ wide: '(min-width: 900px)', narrow: '(max-width: 899px)' }, (ctx) => {
    const wide = !!ctx.conditions!.wide
    arrival(wide); sky()
    rooftop(wide)
    plan(); music(wide); barbecue(wide); plate(wide)
    const stop = midnight(fx)
    return stop
  })
}

function arrival(wide: boolean) {
  if (scrollY < innerHeight * 0.5) {
    const lines = gsap.utils.toArray<SVGPathElement>('#roofline path')
    gsap.timeline()
      .fromTo('.hero-unlit', { opacity: 0.84 }, { opacity: 0.84, duration: 0.25 })
      .fromTo(lines, { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.2, ease: 'power2.inOut', stagger: { each: 0.13 } }, 0.25)
      // The strips catch like real lights: two flickers, then steady.
      .to('.hero-unlit', { keyframes: [{ opacity: 0.35, duration: 0.05 }, { opacity: 0.75, duration: 0.09 }, { opacity: 0.2, duration: 0.05 }, { opacity: 0.5, duration: 0.12 }, { opacity: 0, duration: 0.7, ease: 'power2.out' }] }, 1.55)
  }
  const st = { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true }
  gsap.timeline({ scrollTrigger: st, defaults: { ease: 'none' } })
    .fromTo('.hero-scene', { scale: 1, yPercent: 0 }, { scale: wide ? 1.45 : 1.3, yPercent: wide ? 20 : 14 }, 0)
    .fromTo('.hero-copy', { y: 0 }, { y: () => innerHeight * (wide ? 0.3 : 0.18) }, 0)
  if (wide && matchMedia('(pointer: fine)').matches) {
    const px = gsap.quickTo('.hero-photo', 'x', { duration: 0.9, ease: 'power3' }), lx = gsap.quickTo('.hero-led', 'x', { duration: 0.9, ease: 'power3' }), tx = gsap.quickTo('.hero-copy', 'x', { duration: 0.9, ease: 'power3' })
    $('.hero').addEventListener('pointermove', (e) => { const p = e.clientX / innerWidth - 0.5; px(p * -14); lx(p * -14); tx(p * 12) })
  }
}

function sky() {
  gsap.fromTo('.sky-stars', { opacity: 0 }, { opacity: 0.8, ease: 'none', scrollTrigger: { trigger: '.roof', start: 'top bottom', end: 'top top', scrub: true } })
  gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: '.book', start: 'top bottom', end: 'top top', scrub: true } })
    .fromTo('.sky-smoke', { opacity: 0 }, { opacity: 1 })
}

/** Computer: the photos are dealt from one stack into the grid. Phone: each slides in and settles. */
function rooftop(wide: boolean) {
  const cards = gsap.utils.toArray<HTMLElement>('.shots li'), tilt = [-4, 7, -9, 5]
  if (!wide) {
    cards.forEach((c, i) => gsap.fromTo(c, { x: i % 2 ? 50 : -50, rotation: tilt[i] * 0.6, scale: 0.9 }, { x: 0, rotation: 0, scale: 1, ease: 'power2.out', scrollTrigger: { trigger: c, start: 'top 100%', end: 'top 62%', scrub: true } }))
    return
  }
  const grid = $('.shots')
  const tl = gsap.timeline({ defaults: { ease: 'power2.inOut' }, scrollTrigger: { trigger: '.roof', start: 'top 35%', end: 'bottom bottom', scrub: 0.5, invalidateOnRefresh: true } })
  cards.forEach((c, i) => {
    tl.fromTo(c, {
      x: () => grid.clientWidth / 2 - (c.offsetLeft + c.offsetWidth / 2), y: () => grid.clientHeight / 2 - (c.offsetTop + c.offsetHeight / 2),
      rotation: tilt[i], scale: 0.86, zIndex: cards.length - i,
    }, { x: 0, y: 0, rotation: 0, scale: 1, duration: 0.6 }, 0.1 + (cards.length - i) * 0.05)
  })
  tl.to({}, { duration: 0.2 })
  tl.fromTo('.roof .rays', { rotation: 0 }, { rotation: 50, duration: tl.duration(), ease: 'none' }, 0)
}

/** Each step of the night lights up like another strip switching on. */
function plan() {
  gsap.utils.toArray<HTMLElement>('.plan li').forEach((li) => {
    gsap.fromTo(li, { opacity: 0.3, x: 40 }, { opacity: 1, x: 0, ease: 'power2.out', scrollTrigger: { trigger: li, start: 'top 92%', end: 'top 62%', scrub: true } })
  })
}

function barbecue(wide: boolean) {
  const box = $('.embers')
  box.innerHTML = Array.from({ length: wide ? 26 : 12 }, () => `<i style="left:${(Math.random() * 100).toFixed(1)}%;--t:${(3 + Math.random() * 4).toFixed(1)}s;--d:-${(Math.random() * 6).toFixed(1)}s;--x:${Math.round(Math.random() * 120 - 60)}px"></i>`).join('')
  ScrollTrigger.create({ trigger: '.bbq', toggleClass: 'live' })
  gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: '.bbq', start: 'top 60%', end: 'bottom bottom', scrub: true } })
    .fromTo('.bbq-window', { scale: wide ? 0.42 : 0.6, rotation: -4, borderRadius: 40 }, { scale: 1, rotation: 0, duration: 0.7, ease: 'power1.inOut' })
    .set('.bbq-window', { borderRadius: 0 })
    .fromTo('.bbq-copy', { yPercent: 60, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.2, ease: 'power2.out' }, 0.48)
    .to({}, { duration: 0.2 })
}

function plate(wide: boolean) {
  gsap.fromTo('.plate .rays', { rotation: 0 }, { rotation: 60, ease: 'none', scrollTrigger: { trigger: '.plate', start: 'top bottom', end: 'bottom top', scrub: true } })
  gsap.utils.toArray<HTMLElement>('.dish').forEach((d, i) => d.style.setProperty('--i', String(i)))
  if (!wide) return
  gsap.fromTo('.plate-pan', { rotation: -50 }, { rotation: 20, ease: 'none', scrollTrigger: { trigger: '.plate', start: 'top bottom', end: 'bottom top', scrub: true } })
  const tl = gsap.timeline({ defaults: { ease: 'power2.out' }, scrollTrigger: { trigger: '.plate', start: 'top 45%', end: 'bottom bottom', scrub: 0.4, invalidateOnRefresh: true } })
  const from = [[-0.2, 1.1, -70], [0.7, -0.9, 80], [0.8, 0.5, 60], [-0.6, 1, -50], [0.2, 1, 40]]
  gsap.utils.toArray<HTMLElement>('.dish').forEach((d, i) => {
    const [x, y, r] = from[i], at = i * 0.85
    tl.fromTo(d, { x: () => innerWidth * x, y: () => innerHeight * y }, { x: 0, y: 0, duration: 1 }, at)
      .fromTo(d.querySelector('.disc'), { rotation: r }, { rotation: 0, duration: 1 }, at)
      .fromTo(d.querySelector('p'), { opacity: 0 }, { opacity: 1, duration: 0.25 }, at + 0.75)
  })
  tl.to({}, { duration: 0.7 })
}

function music(wide: boolean) {
  const h = $('.wave')
  if (!h.children.length) {
    const words = h.textContent!
    h.setAttribute('aria-label', words)
    h.innerHTML = [...words].map((c) => `<i aria-hidden="true">${c}</i>`).join('')
  }
  const letters = [...h.children] as HTMLElement[], set = letters.map((l) => gsap.quickSetter(l, 'scaleY') as (v: number) => void)
  const height = wide ? 0.62 : 0.4
  ScrollTrigger.create({
    trigger: '.music', start: 'top bottom', end: 'bottom top', scrub: true,
    onUpdate: (s) => letters.forEach((_, i) => set[i](1 + height * Math.max(0, Math.sin(s.progress * 16 - i * 0.8)) * Math.sin(Math.PI * s.progress))),
  })
}

function midnight(fx: Fireworks) {
  const count = $('.count'), stage = $('.midnight .stage'), hny = $('.hny'), clip = $('.sky-video')
  const at = 0.6, hues = ['#fff1dc', '#ff5c8a', '#ffc93c', '#2fcaca']
  let past = false, shown = 0, timer = 0
  const show = () => {
    clearInterval(timer)
    timer = window.setInterval(() => { if (!document.hidden) fx.launch() }, 620)
  }
  const cross = (now: boolean, celebrate: boolean) => {
    past = now
    gsap.set(count, { autoAlpha: now ? 0 : 1 })
    gsap.to(hny, { autoAlpha: now ? 1 : 0, scale: now ? 1 : 0.92, duration: now ? 0.5 : 0, ease: 'power3.out', overwrite: true })
    gsap.to(clip, { opacity: now ? 1 : 0, duration: now ? 0.8 : 0.3, overwrite: true })
    if (!now) return clearInterval(timer)
    show()
    if (!celebrate) return
    gsap.fromTo('.flash', { opacity: 0.8 }, { opacity: 0, duration: 1.1, ease: 'power2.out', overwrite: true })
    const w = innerWidth, h = innerHeight
    fx.burst(w * 0.5, h * 0.4, 1.5); fx.burst(w * 0.18, h * 0.28, 0.9); fx.burst(w * 0.82, h * 0.3, 0.9)
  }
  const st = ScrollTrigger.create({
    trigger: '.midnight', start: 'top top', end: 'bottom bottom',
    onUpdate: (s) => {
      const now = s.progress >= at
      if (now !== past) cross(now, now && s.direction > 0)
      if (now) return
      const p = (s.progress / at) * 10, n = Math.max(1, 10 - Math.floor(p)), f = p % 1
      if (n !== shown) { shown = n; if (s.direction > 0) sound.tick(n); count.textContent = String(n); count.style.color = hues[n % hues.length] }
      gsap.set(count, { scale: 0.8 + f * 0.35, opacity: f > 0.75 ? 1 - (f - 0.75) * 2.4 : 1 })
    },
    onLeave: () => { clearInterval(timer); gsap.to(clip, { opacity: 0, duration: 0.6, overwrite: true }) },
    onEnterBack: () => { cross(true, false) },
    onLeaveBack: () => cross(false, false),
  })
  count.textContent = '10'; shown = 10
  // Arriving below the scene (a refresh, or a jump to booking) leaves it finished, not mid-count.
  past = st.progress >= at
  gsap.set(count, { autoAlpha: past ? 0 : 1 }); gsap.set(hny, { autoAlpha: past ? 1 : 0 })
  const tap = (e: PointerEvent) => { if (past) fx.burst(e.clientX, e.clientY, 0.9) }
  stage.addEventListener('pointerup', tap)
  return () => { clearInterval(timer); stage.removeEventListener('pointerup', tap) }
}
