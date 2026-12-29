/** Sound effects, all made in the browser, so there is nothing to download. Silent until the visitor presses the button. */
let ctx: AudioContext | null = null, out: AudioNode, on = false, noise: AudioBuffer
let fuseGain: GainNode, grillGain: GainNode, grilling = false, lastBoom = 0

const make = (c: AudioContext, seconds: number, fill: (d: Float32Array, rate: number) => void) => {
  const b = c.createBuffer(1, c.sampleRate * seconds, c.sampleRate); fill(b.getChannelData(0), c.sampleRate); return b
}
/** Short random clicks, like sparks or fat hitting coals. */
const crackle = (perSecond: number, decay: number) => (d: Float32Array, rate: number) => {
  let v = 0
  for (let i = 0; i < d.length; i++) { if (Math.random() < perSecond / rate) v = 0.3 + Math.random() * 0.7; d[i] = (Math.random() * 2 - 1) * v; v *= decay }
}
function loop(c: AudioContext, buffer: AudioBuffer, type: BiquadFilterType, freq: number, to: AudioNode) {
  const s = c.createBufferSource(), f = c.createBiquadFilter()
  s.buffer = buffer; s.loop = true; f.type = type; f.frequency.value = freq; s.connect(f).connect(to); s.start()
}
function build() {
  const c = ctx = new AudioContext(), limit = c.createDynamicsCompressor(), master = c.createGain()
  limit.threshold.value = -14; limit.ratio.value = 12; master.gain.value = 0.8
  limit.connect(master).connect(c.destination); out = limit
  noise = make(c, 2, (d) => { for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1 })
  fuseGain = c.createGain(); grillGain = c.createGain(); fuseGain.gain.value = grillGain.gain.value = 0
  fuseGain.connect(out); grillGain.connect(out)
  loop(c, make(c, 3, crackle(70, 0.985)), 'highpass', 2400, fuseGain)
  const hiss = c.createGain(); hiss.gain.value = 0.16; hiss.connect(grillGain)
  loop(c, noise, 'bandpass', 3800, hiss); loop(c, make(c, 4, crackle(9, 0.994)), 'bandpass', 1500, grillGain)
}
const live = () => (on && ctx?.state === 'running' ? ctx : null)

export const sound = {
  whistle(big: number) {
    const c = live(); if (!c || Math.random() < 0.4) return
    const t = c.currentTime, o = c.createOscillator(), g = c.createGain()
    o.frequency.setValueAtTime(700, t); o.frequency.exponentialRampToValueAtTime(1900 + Math.random() * 500, t + 0.8)
    g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(0.03 * big, t + 0.2); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.85)
    o.connect(g).connect(out); o.start(t); o.stop(t + 0.9)
  },
  /** A burst: a low thump, a rolling boom and a tail of crackle. `side` runs from -1 (left) to 1 (right). */
  boom(big: number, side: number) {
    const c = live(); if (!c) return
    const t = c.currentTime, soft = t - lastBoom < 0.12 ? 0.5 : 1, level = Math.min(1, 0.55 * big) * soft; lastBoom = t
    const pan = c.createStereoPanner(); pan.pan.value = Math.max(-0.8, Math.min(0.8, side)); pan.connect(out)
    const o = c.createOscillator(), og = c.createGain()
    o.frequency.setValueAtTime(130, t); o.frequency.exponentialRampToValueAtTime(38, t + 0.35)
    og.gain.setValueAtTime(level, t); og.gain.exponentialRampToValueAtTime(0.0001, t + 0.6); o.connect(og).connect(pan); o.start(t); o.stop(t + 0.65)
    const n = (at: number, length: number, type: BiquadFilterType, f0: number, f1: number, gain: number, buffer = noise) => {
      const s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain()
      s.buffer = buffer; f.type = type; f.frequency.setValueAtTime(f0, at); f.frequency.exponentialRampToValueAtTime(f1, at + length)
      g.gain.setValueAtTime(gain, at); g.gain.exponentialRampToValueAtTime(0.0001, at + length)
      s.connect(f).connect(g).connect(pan); s.start(at, Math.random() * 0.3); s.stop(at + length)
    }
    n(t, 1.5, 'lowpass', 1700, 90, level)
    n(t + 0.22, 1.1, 'highpass', 2600, 4200, level * 0.35, tail ??= make(c, 1.6, crackle(120, 0.98)))
  },
  /** One beat of the countdown; the last three ring higher. */
  tick(n: number) {
    const c = live(); if (!c) return
    const t = c.currentTime, f = n <= 3 ? 990 : 660
    for (const [k, v] of [[1, 0.3], [2.76, 0.08]]) {
      const o = c.createOscillator(), g = c.createGain(); o.type = 'triangle'; o.frequency.value = f * k
      g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.28 / k); o.connect(g).connect(out); o.start(t); o.stop(t + 0.3)
    }
  },
  /** Called every frame by the fuse: quiet while it rests, busier while scrolling burns it. */
  fuse(speed: number) { const c = live(); if (c) fuseGain.gain.setTargetAtTime(0.035 + speed * 0.2, c.currentTime, 0.12) },
}
let tail: AudioBuffer | undefined

export function setupSound(hello: () => void) {
  const b = document.querySelector<HTMLButtonElement>('.sound')!
  b.hidden = false
  const grill = () => { const c = live(); if (c) grillGain.gain.setTargetAtTime(grilling ? 0.4 : 0, c.currentTime, 0.4) }
  new IntersectionObserver(([e]) => { grilling = e.isIntersecting; grill() }, { rootMargin: '-35% 0px' }).observe(document.querySelector('.bbq')!)
  b.addEventListener('click', async () => {
    on = !on; b.setAttribute('aria-pressed', String(on))
    if (!on) return void ctx?.suspend()
    if (!ctx) build()
    await ctx!.resume(); grill(); hello()
  })
  document.addEventListener('visibilitychange', () => { if (on) void (document.hidden ? ctx?.suspend() : ctx?.resume()) })
}
