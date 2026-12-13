import { enableAudio, playSound, silence, type NoticeKind } from './register'
import { readSession, saveSession } from './session'

const interval = 10_000
const lifetime = 4300

export type Notice = { kind: NoticeKind; cents: number; line: number; id: number }

function price(previous: number) {
  // Weight common price endings, but keep every cent in the inclusive range reachable.
  const ending = Math.random() < .5 ? 90 : 99
  const first = ending === 90 ? 20 : 19
  const preferred = (first + Math.floor(Math.random() * (149 - first))) * 100 + ending
  const cents = Math.random() < .8 ? preferred : 1999 + Math.floor(Math.random() * 12902)
  return cents === previous ? (cents === 14900 ? 14899 : cents + 1) : cents
}

function pulse(kind: NoticeKind) {
  const plot = document.querySelector<HTMLElement>('.plot[data-visible]')
  if (!plot || matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const track = plot.querySelector('.track.' + kind)
  const beam = track?.querySelector('.event-pulse')
  if (!beam) return
  const bounds = beam.getBoundingClientRect()
  if (bounds.bottom <= 0 || bounds.top >= innerHeight) return
  // Retrigger only our effects, without restarting the hero reveal or the clock.
  plot.getAnimations({ subtree: true }).forEach(a => { if (a.id === 'notice') a.cancel() })
  beam.animate([
    { strokeDashoffset: '.105', opacity: 0 },
    { opacity: 1, offset: .15 },
    { opacity: 1, offset: .82 },
    { strokeDashoffset: '-1', opacity: 0 },
  ], { id: 'notice', duration: 920, easing: 'ease-in-out' })
  track?.querySelector('.spark')?.animate([
    { opacity: 0, transform: 'scale(.5)' },
    { opacity: .7, offset: .32 },
    { opacity: 0, transform: 'scale(1.35)' },
  ], { id: 'notice', delay: 650, duration: 550 })
  if (kind === 'order') {
    plot.querySelector('.order-light')?.animate(
      [{ opacity: 0 }, { opacity: 1, offset: .6 }, { opacity: 0 }],
      { id: 'notice', duration: 1250, easing: 'ease-in-out' }
    )
  }
}

// One timeout owns both deadlines. Only time spent on an unobstructed page counts.
export function startClock(render: (notice: Notice | null) => void) {
  let timer: number | undefined
  let next: NoticeKind = readSession('next') === 'lead' ? 'lead' : 'order'
  let lastPrice = Number(readSession('price'))
  let line = Number(readSession('line')) || 0
  let paused = readSession('paused') === '1'
  let remaining = Number(readSession('remaining')) || interval
  let deadline = 0
  let expires = 0
  let blocked = true
  let sequence = 0
  const replay = document.querySelector('.shopify .feature')
  const menu = document.querySelector('.menu')

  function hide() {
    if (!expires) return
    expires = 0
    render(null)
    silence(true)
  }

  function show(kind: NoticeKind) {
    if (kind === 'order') {
      lastPrice = price(lastPrice)
      saveSession('price', String(lastPrice))
    }
    render({ kind, cents: lastPrice, line, id: ++sequence })
    if (kind === 'lead') {
      line = (line + 1) % 3
      saveSession('line', String(line))
    }
    next = kind === 'order' ? 'lead' : 'order'
    saveSession('next', next)
    const now = performance.now()
    expires = now + lifetime
    deadline = now + interval
    pulse(kind)
    void playSound(kind)
  }

  function schedule() {
    clearTimeout(timer)
    if (blocked || (paused && !expires)) return
    const due = expires || deadline
    timer = window.setTimeout(() => {
      if (obstructed()) { sync(); return }
      const now = performance.now()
      if (expires && now >= expires) hide()
      if (!paused && now >= deadline) show(next)
      schedule()
    }, Math.max(0, due - performance.now()))
  }

  function obstructed() {
    return document.hidden || document.documentElement.hasAttribute('data-intro')
      || menu?.getAttribute('aria-expanded') === 'true'
      || !!document.querySelector('dialog[open]') || replay?.getAttribute('data-playing') === 'true'
  }

  function suspend() {
    if (blocked) return
    remaining = Math.max(0, deadline - performance.now()) || interval
    saveSession('remaining', String(remaining))
    blocked = true
    clearTimeout(timer)
    hide()
  }

  function sync() {
    if (document.hidden) silence()
    if (obstructed()) { suspend(); return }
    if (!blocked) return
    blocked = false
    deadline = performance.now() + remaining
    schedule()
  }

  const observer = new MutationObserver(sync)
  const watch = (element: Element | null, attr: string) => {
    if (element) observer.observe(element, { attributeFilter: [attr] })
  }
  watch(document.documentElement, 'data-intro')
  watch(menu, 'aria-expanded')
  watch(replay, 'data-playing')
  // Switching back to Lead Generation mounts a fresh report dialog.
  observer.observe(document.body, { attributeFilter: ['open'], subtree: true })
  document.addEventListener('visibilitychange', sync)
  window.addEventListener('pagehide', suspend)
  window.addEventListener('pageshow', sync)
  sync()

  return {
    test(kind: NoticeKind) {
      if (obstructed()) return
      enableAudio()
      show(kind)
      schedule()
    },
    dismiss() { hide(); schedule() },
    pause() {
      paused = true
      saveSession('paused', '1')
      hide()
      schedule()
    },
    dispose() {
      suspend()
      observer.disconnect()
      document.removeEventListener('visibilitychange', sync)
      window.removeEventListener('pagehide', suspend)
      window.removeEventListener('pageshow', sync)
    },
  }
}
