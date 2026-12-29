import { config } from './content/site'

export function countdownText(now: number) {
  const start = Date.parse(config.startsAt), end = Date.parse(config.endsAt)
  if (now >= end) return 'Thank you for celebrating with us'
  if (now >= start) return 'Happening now'
  const s = Math.floor((start - now) / 1000), pad = (n: number) => String(n).padStart(2, '0')
  const d = Math.floor(s / 86400)
  return `Starts in ${d ? `${d} day${d > 1 ? 's' : ''} ` : ''}${pad(Math.floor(s / 3600) % 24)}:${pad(Math.floor(s / 60) % 60)}:${pad(s % 60)}`
}
export function setupCountdown() {
  const el = document.querySelector('[data-countdown]')!
  const tick = () => { el.textContent = countdownText(Date.now()) }
  tick(); setInterval(tick, 1000)
}
