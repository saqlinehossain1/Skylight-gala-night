/** The floating contact button. Near the contact section it flies into the heading there and becomes part of it. */
export function setupContact(motion: boolean) {
  const $ = <T extends HTMLElement>(s: string) => document.querySelector<T>(s)!
  const box = $('.reach'), fab = $<HTMLButtonElement>('.reach-btn'), panel = $('.reach-panel'), slot = $('.talk-mark'), talk = $('.find-talk')
  const open = (yes: boolean) => { panel.hidden = !yes; fab.setAttribute('aria-expanded', String(yes)); box.classList.toggle('open', yes) }
  fab.addEventListener('click', () => open(!!panel.hidden))
  document.addEventListener('pointerdown', (e) => { if (!box.contains(e.target as Node)) open(false) })
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !panel.hidden) { open(false); fab.focus() } })

  // t runs 0 (floating) to 1 (landed). It flies in one go, so it never comes to rest on top of another button.
  let t = 0, goal = 0, raf = 0, last = 0, first = true
  const land = () => { const done = t === 1; talk.classList.toggle('merged', done); box.classList.toggle('merged', done) }
  const step = (now: number) => {
    const dt = Math.min(now - last, 40) / 480; last = now
    t = goal > t ? Math.min(goal, t + dt) : Math.max(goal, t - dt)
    if (t === goal) { raf = 0; land(); if (t === 0) { fab.style.transform = ''; return } } else raf = requestAnimationFrame(step)
    const s = slot.getBoundingClientRect(), b = box.getBoundingClientRect(), e = t * t * (3 - 2 * t)
    const x = s.left + s.width / 2 - (b.right - fab.offsetWidth / 2), y = s.top + s.height / 2 - (b.bottom - fab.offsetHeight / 2)
    fab.style.transform = `translate(${x * e}px, ${y * e - Math.sin(Math.PI * e) * 50}px) scale(${1 + (s.width / fab.offsetHeight - 1) * e})`
  }
  new IntersectionObserver(([e]) => {
    // Landed while the heading is above the bottom sixth of the screen, or already scrolled past.
    const next = e.isIntersecting || e.boundingClientRect.top < 0 ? 1 : 0
    if (next === goal && !first) return
    goal = next; if (goal) open(false)
    if (!motion || first) { t = goal; first = false; land(); return }
    if (t === 1) { box.classList.remove('merged'); talk.classList.remove('merged') }
    if (!raf) { last = performance.now(); raf = requestAnimationFrame(step) }
  }, { rootMargin: '0px 0px -16% 0px', threshold: 0.5 }).observe(slot)
}
