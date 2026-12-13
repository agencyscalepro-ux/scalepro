'use client'

import { memo, useEffect, useMemo, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react'
import type { Language } from './copy'
import { averageRoas, spend, revenue, last, percent } from './series'

const labels = {
  sr: {
    revenue: 'Prihod', spend: 'Potrošnja na oglase', label: 'Simulacija',
    average: 'Prosečan ROAS',
    explore: 'Simulacija prihoda, potrošnje na oglase i ROAS-a',
    help: 'Koristi strelice za promenu tačke na grafikonu, a Escape za zatvaranje.',
  },
  en: {
    revenue: 'Revenue', spend: 'Ad spend', label: 'Simulation',
    average: 'Average ROAS',
    explore: 'Revenue, ad spend and ROAS simulation',
    help: 'Use the arrow keys to explore the chart and Escape to dismiss.',
  },
}

const tracks = [
  { id: 'order', data: revenue, points: [10, 21, 29, 38, 42, last] },
  { id: 'lead', data: spend, points: [15, 25, 34, 42, last] },
]

// The static SVG and its markers never re-render while inspecting the plot.
const Lines = memo(function Lines() {
  return <div className="lines" aria-hidden="true">
    <div className="plot-grid"/>
    {tracks.map(({ id, data, points }) => <div key={id} className={'track ' + id}
      style={{ '--tip': percent(data.at(last)) + '%' } as React.CSSProperties}>
      <div className="trace">
        <svg viewBox="0 0 1000 400" preserveAspectRatio="none" fill="none">
          <defs>
            <linearGradient id={id + '-area'} x2="0" y2="1">
              <stop stopColor="currentColor" stopOpacity=".29"/>
              <stop offset=".7" stopColor="currentColor" stopOpacity=".09"/>
              <stop offset="1" stopColor="currentColor" stopOpacity="0"/>
            </linearGradient>
            <linearGradient id={id + '-ink'}>
              <stop stopColor="currentColor" stopOpacity=".14"/>
              <stop offset=".38" stopColor="currentColor" stopOpacity=".82"/>
              <stop offset=".85" stopColor="currentColor"/>
              <stop offset="1" stopColor={id === 'order' ? '#a6fba0' : '#7ac5ff'}/>
            </linearGradient>
          </defs>
          <path fill={'url(#' + id + '-area)'} d={data.path + 'V400H0Z'}/>
          <g stroke={'url(#' + id + '-ink)'} strokeLinecap="round">
            <path d={data.path} vectorEffect="non-scaling-stroke" className="bloom"/>
            <path d={data.path} vectorEffect="non-scaling-stroke" className="ink"/>
          </g>
          <path className="event-pulse" d={data.path} pathLength="1" strokeLinecap="round"/>
        </svg>
        {points.map(x => <i className={x === last ? 'node end' : 'node'} key={x}
          style={{ left: x / last * 100 + '%', top: percent(data.at(x)) + '%' }}>
          {x === last && <span className="spark"/>}
        </i>)}
      </div>
    </div>)}
  </div>
})

export function Graph({ lang }: { lang: Language }) {
  const t = labels[lang]
  const locale = lang === 'sr' ? 'sr-Latn-RS' : 'en-GB'
  const plot = useRef<HTMLDivElement>(null)
  const [position, inspect] = useState<number | null>(null)
  const x = position ?? last
  const sales = revenue.at(x)
  const cost = spend.at(x)
  const currency = useMemo(() => new Intl.NumberFormat(locale, { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }), [locale])
  const ratio = useMemo(() => new Intl.NumberFormat(locale, { minimumFractionDigits: 2, maximumFractionDigits: 2 }), [locale])
  const total = currency.format(sales)
  const spent = currency.format(cost)
  const roas = ratio.format(sales / cost) + '×'
  const average = useMemo(() => t.average + ' ' + averageRoas.toLocaleString(locale, { maximumFractionDigits: 1 }) + '×', [locale, t])

  useEffect(() => {
    const el = plot.current!
    const hero = el.closest('section')!
    const reduced = matchMedia('(prefers-reduced-motion: reduce)')
    const desktop = matchMedia('(min-width: 840px) and (pointer: fine)')
    let frame = 0
    function stopPulse() {
      el.getAnimations({ subtree: true }).forEach(a => { if (a.id === 'notice') a.cancel() })
    }
    function reset() {
      cancelAnimationFrame(frame)
      if (reduced.matches) stopPulse()
      el.style.removeProperty('--dx')
      el.style.removeProperty('--dy')
    }
    function parallax(e: globalThis.PointerEvent) {
      if (reduced.matches || !desktop.matches || e.pointerType !== 'mouse' || !el.hasAttribute('data-visible')) return
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        el.style.setProperty('--dx', (e.clientX / innerWidth - .5) * 22 + 'px')
        el.style.setProperty('--dy', (e.clientY / innerHeight - .5) * 16 + 'px')
      })
    }
    function hide() { inspect(null) }
    function escape(e: globalThis.KeyboardEvent) { if (e.key === 'Escape') hide() }
    function outside(e: Event) { if (!el.contains(e.target as Node)) hide() }
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) {
        hide()
        reset()
        stopPulse()
      }
      el.toggleAttribute('data-visible', entry.isIntersecting)
    })
    observer.observe(el)
    hero.addEventListener('pointermove', parallax)
    hero.addEventListener('pointerleave', reset)
    reduced.addEventListener('change', reset)
    document.addEventListener('pointerdown', outside)
    document.addEventListener('keydown', escape)
    window.addEventListener('scroll', hide, { passive: true })
    return () => {
      observer.disconnect()
      reset()
      hero.removeEventListener('pointermove', parallax)
      hero.removeEventListener('pointerleave', reset)
      reduced.removeEventListener('change', reset)
      document.removeEventListener('pointerdown', outside)
      document.removeEventListener('keydown', escape)
      window.removeEventListener('scroll', hide)
    }
  }, [])

  function point(e: PointerEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect()
    inspect(Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width)) * last)
  }
  function key(e: KeyboardEvent<HTMLDivElement>) {
    switch (e.key) {
      case 'Home': inspect(0); break
      case 'End': inspect(last); break
      case 'ArrowLeft': case 'ArrowDown': inspect(Math.max(0, Math.ceil(x)-1)); break
      case 'ArrowRight': case 'ArrowUp': inspect(Math.min(last, Math.floor(x)+1)); break
      default: return
    }
    e.preventDefault()
  }
  return <>
    <div className="plot" ref={plot}>
      <div className="order-light" aria-hidden="true"/>
      <Lines/>
      <div className="plot-control" role="slider" tabIndex={0}
        aria-label={t.explore} aria-description={average + '. ' + t.help} aria-valuemin={1} aria-valuemax={last+1}
        aria-valuenow={Math.round(x)+1} aria-valuetext={t.revenue + ' ' + total + ', ' + t.spend + ' ' + spent + ', ROAS ' + roas}
        onPointerDown={point} onPointerMove={point} onPointerCancel={() => inspect(null)}
        onPointerLeave={e => { if (e.pointerType !== 'touch') inspect(null) }}
        onFocus={e => { if (e.target.matches(':focus-visible')) inspect(last) }}
        onBlur={() => inspect(null)} onKeyDown={key}/>
      {position !== null && <div className="crosshair" aria-hidden="true" style={{
        left: x/last * 100 + '%', '--cursor': x/last * 94.5 + 'vw', '--level': percent(sales) + '%',
      } as React.CSSProperties}>
        <i className="order" style={{ top: percent(sales) + '%' }}/>
        <i className="lead" style={{ top: percent(cost) + '%' }}/>
        <div className="readout" data-side={x > last*.65 ? 'left' : 'right'} data-mobile={x > last*.5 ? 'left' : 'right'}>
          <p>{t.label}<span>{average}</span></p>
          <div><span className="revenue-label">{t.revenue}</span><b>{total}</b></div>
          <div><span className="spend-label">{t.spend}</span><b>{spent}</b></div>
          <div>ROAS<b>{roas}</b></div>
        </div>
      </div>}
    </div>
    <div className="legend shell" aria-hidden="true">
      <span className="revenue-label">{t.revenue}</span>
      <span className="spend-label">{t.spend}</span>
      <span>{t.label}</span>
    </div>
  </>
}
