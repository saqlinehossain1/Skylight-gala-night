import { sound } from './sound'

/** The line down the left edge is a lit fuse: scrolling burns it, and the burning tip throws sparks. */
const colors = ['#fff6d8', '#ffe08a', '#ffc93c', '#ff9a2e', '#ff9a2e', '#ff5c8a', '#2fcaca']
type Spark = { x: number; y: number; vx: number; vy: number; life: number; fade: number; color: string; size: number }

export function setupFuse() {
  const box = document.querySelector<HTMLElement>('.led')!, burnt = box.querySelector<HTMLElement>('i')!
  const canvas = box.querySelector('canvas')!, c = canvas.getContext('2d')!
  let w = 0, h = 0, max = 1, tip = 0, due = 0, last = 0, raf = 0, ended = false, sparks: Spark[] = []
  const measure = () => {
    const dpr = Math.min(devicePixelRatio || 1, 2)
    w = canvas.clientWidth; h = canvas.clientHeight; canvas.width = w * dpr; canvas.height = h * dpr
    c.setTransform(dpr, 0, 0, dpr, 0, 0); c.lineCap = 'round'
  }
  const room = () => { max = Math.max(1, document.documentElement.scrollHeight - innerHeight) }
  const throwSpark = (y: number, power: number) => {
    // Mostly up and outward, like a sparkler that is travelling down.
    const a = -Math.PI / 2 + (Math.random() - 0.5) * 3.6, s = (70 + Math.random() * 330) * power
    sparks.push({ x: w / 2, y, vx: Math.cos(a) * s * (w < 110 ? 0.5 : 0.85), vy: Math.sin(a) * s, life: 1, fade: 1 + Math.random() * 1.5, color: colors[(Math.random() * colors.length) | 0], size: 1.4 + Math.random() * 1.9 })
  }
  const tick = (now: number) => {
    const dt = Math.min((now - last) / 1000, 0.034); last = now
    const p = Math.min(1, Math.max(0, scrollY / max)), target = 34 + p * (h - (w < 110 ? 124 : 60)), before = tip
    tip += (target - tip) * (1 - Math.exp(-14 * dt))
    const speed = Math.min(1, Math.abs(tip - before) / dt / 260)
    sound.fuse(speed)
    burnt.style.transform = `scaleY(${tip / h})`
    due += dt * (70 + speed * 190) * (w < 110 ? 0.6 : 1)
    for (; due > 1; due--) if (sparks.length < 220) throwSpark(tip, 0.7 + speed * 0.6)
    // The fuse reaches the end: one last shower.
    if (p > 0.995 && !ended) { ended = true; for (let i = 0; i < 60; i++) throwSpark(tip, 1.9) }
    if (p < 0.9) ended = false
    c.clearRect(0, 0, w, h); c.globalCompositeOperation = 'source-over'
    sparks = sparks.filter((s) => {
      const f = Math.exp(-2.4 * dt); s.vx *= f; s.vy = s.vy * f + 170 * dt; s.x += s.vx * dt; s.y += s.vy * dt; s.life -= s.fade * dt
      if (s.life <= 0) return false
      c.globalAlpha = Math.min(1, s.life * 1.5); c.strokeStyle = s.color; c.lineWidth = s.size
      c.beginPath(); c.moveTo(s.x, s.y); c.lineTo(s.x - s.vx * 0.045, s.y - s.vy * 0.045); c.stroke()
      return true
    })
    const r = (w < 110 ? 17 : 32) * (0.85 + Math.random() * 0.3), g = c.createRadialGradient(w / 2, tip, 0, w / 2, tip, r)
    g.addColorStop(0, '#fffbe8'); g.addColorStop(0.18, '#ffe08a'); g.addColorStop(0.45, '#ff9a2e88'); g.addColorStop(1, '#ff6a1e00')
    c.globalAlpha = 1; c.fillStyle = g; c.fillRect(w / 2 - r, tip - r, r * 2, r * 2)
    raf = requestAnimationFrame(tick)
  }
  const start = () => { if (!raf) { last = performance.now(); raf = requestAnimationFrame(tick) } }
  document.addEventListener('visibilitychange', () => { if (document.hidden) { cancelAnimationFrame(raf); raf = 0; sparks = [] } else start() })
  addEventListener('resize', () => { measure(); room() })
  new ResizeObserver(room).observe(document.body)
  measure(); room(); start()
}
