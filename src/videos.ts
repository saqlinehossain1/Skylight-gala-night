/** Nothing here loads until the visitor scrolls. Then stills and clips load just before they appear,
    and clips play only while visible. Data-saver and reduced motion keep the still. */
export function setupVideos(motion: boolean) {
  const conn = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection
  const wide = matchMedia('(min-width: 900px)').matches
  const still = !motion || conn?.saveData || /2g/.test(conn?.effectiveType ?? '')
  const all = [...document.querySelectorAll<HTMLVideoElement>('[data-video]')]
  const load = (v: HTMLVideoElement) => { v.poster ||= `${v.dataset.video}-${wide ? 'desktop' : 'phone'}.webp`; if (!still && !v.src) { v.src = `${v.dataset.video}-${wide ? 'desktop' : 'phone'}.mp4`; v.preload = 'auto' } }
  const near = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { load(e.target as HTMLVideoElement); near.unobserve(e.target) } }), { rootMargin: '90% 0px' })
  const seen = new IntersectionObserver((es) => es.forEach((e) => { const v = e.target as HTMLVideoElement; if (e.isIntersecting) { load(v); if (!still) v.play().catch(() => {}) } else v.pause() }), { threshold: 0.05 })
  // The midnight clip lives in the fixed sky, so its scene switches it on.
  const sky = document.querySelector<HTMLVideoElement>('.sky-video video')!, scene = document.querySelector('.midnight')!
  const night = new IntersectionObserver(([e]) => { if (e.isIntersecting) { load(sky); if (!still) sky.play().catch(() => {}) } else sky.pause() }, { rootMargin: '60% 0px' })
  const start = () => {
    for (const v of all) if (!v.closest('.sky')) { near.observe(v); seen.observe(v) }
    night.observe(scene)
  }
  if (scrollY > 0) start()
  else addEventListener('scroll', start, { once: true, passive: true })
}
