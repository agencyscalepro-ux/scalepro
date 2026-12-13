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
  const beam = document.querySelector<SVGPathElement>('.event-pulse')
  if (!beam || matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const rect = beam.getBoundingClientRect()
  if (rect.bottom <= 0 || rect.top >= innerHeight) return
  beam.style.stroke = kind === 'order' ? '#91ff93' : '#53adff'
  beam.getAnimations().forEach(animation => animation.cancel())
  beam.animate([
    { strokeDashoffset: '.13', opacity: 0 },
    { opacity: 1, offset: .18 },
    { opacity: 1, offset: .8 },
    { strokeDashoffset: '-1', opacity: 0 },
  ], { duration: 1050, easing: 'ease-in-out' })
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
