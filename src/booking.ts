import { config, text } from './content/site'

export type Who = 'boys' | 'girls'
export type Booking = { who: Who | null; name: string; guests: number; fireworks: number }

const money = (n: number) => n.toLocaleString('en-US')
const some = (n: number, one: string) => `${n} ${n === 1 ? one : one + 's'}`

export const totalOf = (b: Booking) => b.guests * config.ticketPrice + b.fireworks * config.fireworkPrice

export const message = (b: Booking) =>
  `Hi! I want to book Skylight Gala Night (31 December 2026).
Name: ${b.name}
Guests: ${b.guests}
Extra fireworks: ${b.fireworks}${b.fireworks ? ` (${b.fireworks * config.fireworkPrice} taka)` : ''}
Total: ${totalOf(b)} taka
Please confirm my seat.`

export const whatsappLink = (b: Booking & { who: Who }) => `https://wa.me/${config.contacts[b.who].intl}?text=${encodeURIComponent(message(b))}`

const $ = <T extends Element>(s: string, root: ParentNode = document) => root.querySelector<T>(s)!

export function setupBooking(onFirework: (count: number, from: Element) => void) {
  const section = $<HTMLElement>('.book'), form = $<HTMLFormElement>('.ticket')
  const whatsapp = $<HTMLAnchorElement>('[data-whatsapp]'), call = $<HTMLAnchorElement>('[data-call]')
  const nameInput = $<HTMLInputElement>('#name'), sent = $<HTMLElement>('.sent')
  const b: Booking = { who: null, name: '', guests: 1, fireworks: 0 }
  form.addEventListener('submit', (e) => e.preventDefault())

  if (config.soldOut) {
    section.classList.add('sold')
    $('h2', section).textContent = text.ticket.soldOut
    $('.book-head p').textContent = text.ticket.soldOutBody
    $('.actions').innerHTML = (['boys', 'girls'] as const)
      .map((w) => `<a class="btn btn-line" href="tel:+${config.contacts[w].intl}">Call ${text.ticket[w].toLowerCase()}: ${config.contacts[w].shown}</a>`).join('')
    document.querySelectorAll('[data-book]').forEach((a) => (a.textContent = text.ticket.soldOut))
    return
  }

  const setError = (field: 'who' | 'name', msg: string) => {
    $(`#${field}-error`).textContent = msg
    if (field === 'name') nameInput.setAttribute('aria-invalid', String(!!msg))
  }
  const render = () => {
    $('[data-total]').textContent = money(totalOf(b))
    const parts = `${some(b.guests, 'guest')} ${money(b.guests * config.ticketPrice)}`
    $('[data-parts]').textContent = b.fireworks
      ? `${parts} + ${some(b.fireworks, 'extra firework')} ${money(b.fireworks * config.fireworkPrice)} = ${money(totalOf(b))} taka` : parts
    if (b.who) call.href = `tel:+${config.contacts[b.who].intl}`
    whatsapp.href = b.who && b.name ? whatsappLink({ ...b, who: b.who }) : '#book'
  }

  form.querySelectorAll<HTMLInputElement>('[name=who]').forEach((r) => r.addEventListener('change', () => { b.who = r.value as Who; setError('who', ''); render() }))
  nameInput.addEventListener('input', () => { b.name = nameInput.value.trim().replace(/\s+/g, ' '); if (b.name) setError('name', ''); render() })

  form.querySelectorAll<HTMLElement>('[data-stepper]').forEach((box) => {
    const key = box.dataset.stepper as 'guests' | 'fireworks'
    const min = Number(box.dataset.min), max = Number(box.dataset.max)
    const input = $<HTMLInputElement>('input', box), buttons = box.querySelectorAll<HTMLButtonElement>('button')
    const set = (n: number, write = true) => {
      const next = Math.min(max, Math.max(min, Math.floor(n) || min)), added = next - b[key]
      b[key] = next
      if (write) input.value = String(next)
      buttons[0].setAttribute('aria-disabled', String(next <= min)); buttons[1].setAttribute('aria-disabled', String(next >= max))
      if (key === 'fireworks' && added > 0) onFirework(added, input)
      render()
    }
    buttons.forEach((btn) => btn.addEventListener('click', () => set(b[key] + Number(btn.dataset.step))))
    input.addEventListener('focus', () => input.select())
    input.addEventListener('input', () => { const d = input.value.replace(/\D/g, ''); if (d !== input.value) input.value = d; if (d) set(Number(d), Number(d) > max) })
    input.addEventListener('blur', () => set(Number(input.value)))
    set(b[key])
  })

  const missing = (needName: boolean) => {
    setError('who', b.who ? '' : 'Choose boys or girls so we know which number to use.')
    if (needName) setError('name', b.name ? '' : 'Add your name for the booking.')
    const first = !b.who ? $<HTMLInputElement>('[name=who]') : needName && !b.name ? nameInput : null
    first?.focus({ preventScroll: true })
    first?.closest('.field')?.scrollIntoView({ block: 'center', behavior: document.documentElement.classList.contains('motion') ? 'smooth' : 'auto' })
    return !!first
  }
  whatsapp.addEventListener('click', (e) => { if (missing(true)) e.preventDefault(); else sent.textContent = 'Now press send in WhatsApp to finish your booking.' })
  call.addEventListener('click', (e) => { if (missing(false)) e.preventDefault() })

  const copy = $<HTMLButtonElement>('[data-copy]')
  let t = 0
  copy.addEventListener('click', async () => {
    let ok = true
    try { await navigator.clipboard.writeText(config.bkash) } catch { ok = false }
    copy.textContent = ok ? 'Copied' : `Press and hold: ${config.bkash}`
    clearTimeout(t); t = window.setTimeout(() => (copy.textContent = text.ticket.copy), 2400)
  })
  copy.setAttribute('aria-live', 'polite')
  render()
}
