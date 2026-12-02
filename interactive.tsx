'use client'
import Image from 'next/image'
import { animate as motionAnimate } from 'motion'
import { useEffect, useRef, useState, type MouseEvent } from 'react'
import type { Report } from './results'

export function Navigation() {
  const [open, setOpen] = useState(false)
  return <header className="site-header"><div className="scroll-progress"/><nav className="wrap nav" aria-label="Glavna navigacija">
    <a className="brand" href="#pocetna" onClick={() => setOpen(false)}><span>DK</span> David Kostadinović</a>
    <button className="menu-toggle" aria-expanded={open} aria-controls="nav-links" onClick={() => setOpen(!open)}>{open ? 'Zatvori' : 'Meni'}</button>
    <div className="nav-links" id="nav-links" data-open={open}>
      <a href="#meta" onClick={() => setOpen(false)}>Meta</a>
      <a href="#shopify" onClick={() => setOpen(false)}>Shopify</a>
      <a href="#o-meni" onClick={() => setOpen(false)}>O meni</a>
    </div>
  </nav></header>
}

export function Effects() {
  useEffect(() => {
    const root = document.documentElement
    const reduced = matchMedia('(prefers-reduced-motion: reduce)')
    const desktop = matchMedia('(min-width: 900px) and (pointer: fine)')
    const tones = Array.from(document.querySelectorAll<HTMLElement>('[data-tone]'))
    const approach = document.querySelector<HTMLElement>('.steps')
    const parallax = document.querySelector<HTMLElement>('[data-parallax]')
    const reveal = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('shown')
        reveal.unobserve(entry.target)
      }
    }), {threshold: .08})
    document.querySelectorAll('.reveal, .graph-meta, .graph-shopify').forEach(el => {
      if (el.getBoundingClientRect().top > innerHeight && !reduced.matches) el.classList.add('reveal-pending')
      reveal.observe(el)
    })
    let frame = 0
    const update = () => {
      frame = 0
      const current = tones.find(el => {
        const rect = el.getBoundingClientRect()
        return rect.top <= innerHeight * .48 && rect.bottom > innerHeight * .48
      })
      root.dataset.tone = current?.dataset.tone ?? 'dark'
      root.classList.toggle('scrolled', scrollY > 16)
      root.style.setProperty('--progress', String(scrollY / (root.scrollHeight - innerHeight || 1)))
      if (approach) {
        const rect = approach.getBoundingClientRect()
        approach.style.setProperty('--step-progress', String(Math.max(0, Math.min(1, (innerHeight * .72 - rect.top) / rect.height))))
      }
      if (!reduced.matches && desktop.matches && scrollY < innerHeight) parallax?.style.setProperty('--parallax', Math.min(34, scrollY * .09) + 'px')
      else parallax?.style.removeProperty('--parallax')
    }
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update) }
    const pointer = (event: PointerEvent) => {
      if (!desktop.matches || reduced.matches) return
      root.style.setProperty('--pointer-x', event.clientX + 'px')
      root.style.setProperty('--pointer-y', event.clientY + 'px')
    }
    const buttons = Array.from(document.querySelectorAll<HTMLElement>('[data-magnetic]'))
    const magnet = (event: PointerEvent) => {
      if (!desktop.matches || reduced.matches) return
      const button = event.currentTarget as HTMLElement
      const rect = button.getBoundingClientRect()
      button.style.translate = (event.clientX - rect.left - rect.width / 2) * .13 + 'px ' + (event.clientY - rect.top - rect.height / 2) * .19 + 'px'
    }
    const reset = (event: PointerEvent) => (event.currentTarget as HTMLElement).style.removeProperty('translate')
    buttons.forEach(button => { button.addEventListener('pointermove', magnet); button.addEventListener('pointerleave', reset) })
    update()
    addEventListener('scroll', schedule, {passive:true})
    addEventListener('resize', schedule)
    addEventListener('pointermove', pointer, {passive:true})
    return () => {
      reveal.disconnect()
      cancelAnimationFrame(frame)
      removeEventListener('scroll', schedule)
      removeEventListener('resize', schedule)
      removeEventListener('pointermove', pointer)
      buttons.forEach(button => { button.removeEventListener('pointermove', magnet); button.removeEventListener('pointerleave', reset) })
    }
  }, [])
  return <div className="ambient" aria-hidden="true"/>
}

const numberFormat = new Intl.NumberFormat('sr-Latn-RS')
const metrics = [
  { value: 1000000, milestone: 700000, label: 'Budžet za oglase kojim sam upravljao', money: true },
  { value: 2500000, milestone: 1700000, label: 'Ukupan prihod generisan za onlajn prodavnice', money: true },
  { value: 5, milestone: 0, label: 'Godina praktičnog iskustva', money: false },
]
export function Counters() {
  const group = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches || !group.current) return
    const numbers = Array.from(group.current.querySelectorAll<HTMLElement>('[data-count]'))
    const controls: { stop: () => void }[] = []
    numbers.forEach(el => { el.textContent = '0'; el.dataset.done = 'false' })
    const observer = new IntersectionObserver(entries => {
      if (!entries.some(entry => entry.isIntersecting)) return
      observer.disconnect()
      metrics.forEach(({value, milestone}, index) => {
        const el = numbers[index]
        const render = (next: number) => { el.textContent = numberFormat.format(Math.floor(next)) }
        controls.push(motionAnimate(0, milestone ? [0, milestone, value] : [0, value], {
          duration: milestone ? 4.65 : 1.25,
          ...(milestone ? { ease: ['easeOut', [0.16, 1, 0.3, 1]], times: [0, .65/4.65, 1] } : {ease:'easeOut'}),
          onUpdate: render, onComplete: () => { render(value); el.dataset.done = 'true' },
        }))
      })
    }, {threshold: .18})
    observer.observe(group.current)
    return () => { observer.disconnect(); controls.forEach(control => control.stop()) }
  }, [])
  return <div ref={group}>
    <div className="metrics-top"><h2>Rezultati kroz godine</h2><span>Ukupno kroz e-commerce projekte</span></div>
    <div className="metrics-grid">{metrics.map(({value, label, money}) => <div className="metric" key={label}>
      <p className="metric-value" aria-label={numberFormat.format(value) + ' i više' + (money ? ' evra' : ' godina')}><span aria-hidden="true"><span data-count>{numberFormat.format(value)}</span><span className="plus">+</span>{money && <small> €</small>}</span></p>
      <p>{label}</p>
    </div>)}</div>
  </div>
}

export function ReportGallery({items, platform}: {items: Report[]; platform: string}) {
  const [active, setActive] = useState<Report | null>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const opener = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    if (!active || !dialog.current) return
    dialog.current.showModal()
    document.body.classList.add('modal-open')
    return () => document.body.classList.remove('modal-open')
  }, [active])
  function tilt(event: MouseEvent<HTMLButtonElement>) {
    if (!matchMedia('(min-width: 900px) and (hover: hover) and (prefers-reduced-motion: no-preference)').matches) return
    const box = event.currentTarget.getBoundingClientRect()
    event.currentTarget.style.setProperty('--tilt-x', ((.5 - (event.clientY - box.top)/box.height)*3) + 'deg')
    event.currentTarget.style.setProperty('--tilt-y', (((event.clientX - box.left)/box.width - .5)*3) + 'deg')
  }
  return <>
    <div className={'report-grid ' + (platform === 'Shopify' ? 'shopify-grid' : 'meta-grid')}>
      {items.map(item => <article className="report reveal" key={item.src}>
        <button type="button" className="report-button" aria-haspopup="dialog" aria-label={'Uvećaj izveštaj: ' + item.value + ' · ' + item.detail} onClick={event => { opener.current = event.currentTarget; setActive(item) }} onMouseMove={tilt} onMouseLeave={event => { event.currentTarget.style.removeProperty('--tilt-x'); event.currentTarget.style.removeProperty('--tilt-y') }}>
          <span className="report-heading"><span className="report-value">{item.value}</span><span className="report-expand" aria-hidden="true"><span className="arrow arrow-up-right"/></span></span>
          <span className="report-label">{item.label}</span><span className="report-detail">{item.detail}</span>
          <span className="report-image"><Image src={'/results/' + item.src + '.png'} alt={'Izveštaj iz ' + platform + ' · ' + item.value} width={item.width} height={item.height} sizes="(max-width: 760px) 90vw, 540px" /></span>
        </button>
      </article>)}
    </div>
    <dialog ref={dialog} className="lightbox" aria-label={'Izveštaj ' + platform} onClose={() => { setActive(null); opener.current?.focus({preventScroll:true}) }} onClick={event => { if (event.target === event.currentTarget) dialog.current?.close() }}>
      {active && <div className="lightbox-inner">
        <div className="lightbox-bar"><strong>{active.value} · {active.label}</strong><button type="button" autoFocus onClick={() => dialog.current?.close()}>Zatvori ×</button></div>
        <Image unoptimized src={'/results/' + active.src + '.png'} alt={active.label} width={active.width} height={active.height} />
        <a href={'/results/' + active.src + '.png'} target="_blank" rel="noopener noreferrer">Otvori original</a>
      </div>}
    </dialog>
  </>
}
