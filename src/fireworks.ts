import { sound } from './sound'

/** One canvas, one loop. The loop sleeps whenever the sky is empty. */
const palette = ['#ff5c8a', '#23b5b5', '#ffc93c', '#f2331f', '#fff1dc']
type Spark = { x: number; y: number; vx: number; vy: number; life: number; fade: number; color: string; size: number; drag: number }
type Rocket = { x: number; y: number; vy: number; top: number; color: string; big: number }

export class Fireworks {
  private ctx: CanvasRenderingContext2D
  private sparks: Spark[] = []
  private rockets: Rocket[] = []
  private raf = 0; private last = 0; private w = 0; private h = 0; private next = 0; private slow = 0
  /** Share of full particle count. Drops on weak phones, and again if frames run late. */
  private quality: number

  constructor(private canvas: HTMLCanvasElement) {
    this.ctx = canvas.getContext('2d')!
    const nav = navigator as Navigator & { deviceMemory?: number }
    this.quality = (nav.deviceMemory ?? 8) <= 4 || nav.hardwareConcurrency <= 4 ? 0.5 : innerWidth < 900 ? 0.7 : 1
    this.resize()
    addEventListener('resize', () => { if (innerWidth !== this.w) this.resize() })
    document.addEventListener('visibilitychange', () => { if (document.hidden) { cancelAnimationFrame(this.raf); this.raf = 0; this.sparks = []; this.rockets = []; this.ctx.clearRect(0, 0, this.w, this.h) } })
  }
  private resize() {
    const dpr = Math.min(devicePixelRatio || 1, 2)
    this.w = this.canvas.clientWidth; this.h = this.canvas.clientHeight
    this.canvas.width = this.w * dpr; this.canvas.height = this.h * dpr
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0); this.ctx.lineCap = 'round'
  }
  color() { return palette[this.next++ % palette.length] }

  launch(x = this.w * (0.15 + Math.random() * 0.7), top = this.h * (0.14 + Math.random() * 0.3), big = 1) {
    if (document.hidden || this.rockets.length > 14) return
    const from = this.h + 10, vy = -Math.sqrt(2 * 520 * (from - top))
    this.rockets.push({ x, y: from, vy, top, color: this.color(), big }); sound.whistle(big); this.wake()
  }
  burst(x: number, y: number, big = 1, color = this.color()) {
    sound.boom(big, (x / this.w) * 2 - 1)
    const n = Math.round(110 * big * this.quality), speed = Math.min(this.w, 1100) * 0.42 * big + 90, ring = Math.random() < 0.35
    const second = Math.random() < 0.5 ? this.color() : color
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2 + Math.random() * 0.12, s = speed * (ring ? 0.85 + Math.random() * 0.15 : Math.sqrt(Math.random()))
      this.sparks.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, life: 1, fade: 0.5 + Math.random() * 0.45, color: i % 3 ? color : second, size: 1.6 + Math.random() * 1.6, drag: 2.1 })
    }
    this.wake()
  }
  private wake() { if (!this.raf) { this.last = performance.now(); this.raf = requestAnimationFrame(this.tick) } }

  private tick = (now: number) => {
    const raw = (now - this.last) / 1000, dt = Math.min(raw, 0.034); this.last = now
    this.slow = raw > 0.026 ? this.slow + 1 : Math.max(0, this.slow - 1)
    if (this.slow > 24) { this.quality = Math.max(0.3, this.quality * 0.75); this.slow = 0 }
    const c = this.ctx; c.clearRect(0, 0, this.w, this.h)
    this.rockets = this.rockets.filter((r) => {
      r.vy += 520 * dt; r.y += r.vy * dt
      c.globalAlpha = 0.9; c.strokeStyle = '#ffe2ab'; c.lineWidth = 2.4; c.beginPath(); c.moveTo(r.x, r.y); c.lineTo(r.x, r.y - r.vy * 0.05); c.stroke()
      if (r.vy < -70 && r.y > r.top) return true
      this.burst(r.x, r.y, r.big, r.color); return false
    })
    let k = 0
    for (const s of this.sparks) {
      const f = Math.exp(-s.drag * dt); s.vx *= f; s.vy = s.vy * f + 130 * dt; s.x += s.vx * dt; s.y += s.vy * dt; s.life -= s.fade * dt
      if (s.life <= 0) continue
      this.sparks[k++] = s
      c.globalAlpha = s.life < 0.3 ? (s.life / 0.3) * (0.5 + Math.random() * 0.5) : 1
      c.strokeStyle = s.color; c.lineWidth = s.size; c.beginPath(); c.moveTo(s.x, s.y); c.lineTo(s.x - s.vx * 0.055, s.y - s.vy * 0.055); c.stroke()
    }
    this.sparks.length = k; c.globalAlpha = 1
    if (k || this.rockets.length) this.raf = requestAnimationFrame(this.tick)
    else { this.raf = 0; c.clearRect(0, 0, this.w, this.h) }
  }
}
