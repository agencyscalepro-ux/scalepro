'use client'

import Image from 'next/image'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Icon } from './icons'
import { copy, type Language } from './copy'
import { daily, type Report } from './results'

type Register = typeof import('./register')

export function Replay({ report, children, heading, lang }: {
  report: Report; lang: Language; children: ReactNode; heading: ReactNode
}) {
  const t = copy[lang]
  const [sound, setSound] = useState(false)
  const [playing, setPlaying] = useState(false)
  const [unavailable, setUnavailable] = useState(false)
  const root = useRef<HTMLDivElement>(null)
  const register = useRef<ReturnType<Register['createRegister']>>(null)
  const audio = useRef<Register | null>(null)
  const timer = useRef<number | undefined>(undefined)
  const date = new Date(daily.start).toLocaleDateString(lang === 'sr' ? 'sr-Latn-RS' : 'en-GB', {
    day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC',
  })

  useEffect(() => {
    // Prepare the small module near the scene. Web Audio itself waits for a user gesture.
    const load = () => import('./register').then(mod => { audio.current = mod }).catch(() => {})
    const observer = 'IntersectionObserver' in window ? new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { observer?.disconnect(); void load() }
    }, { rootMargin: '400px' }) : null
    if (observer && root.current) observer.observe(root.current)
    else void load()
    return () => { observer?.disconnect(); register.current?.dispose(); clearTimeout(timer.current) }
  }, [])

  async function toggle() {
    if (register.current) {
      register.current.dispose()
      register.current = null
      setSound(false)
      return
    }
    try {
      const module = audio.current ?? await import('./register')
      if (!root.current || register.current) return
      register.current = module.createRegister()
      setSound(Boolean(register.current))
      setUnavailable(!register.current)
    } catch { setUnavailable(true) }
  }

  function replay() {
    if (playing) return
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      register.current?.play()
      root.current?.querySelector<HTMLAnchorElement>('.report-preview')?.click()
      return
    }
    root.current?.querySelector('.stage')?.scrollIntoView({ block: 'nearest', behavior: 'smooth' })
    setPlaying(true)
    // The report must remain accessible even if a browser cancels the CSS animation.
    timer.current = window.setTimeout(() => setPlaying(false), 3150)
  }

  return <div className="feature" ref={root} data-playing={playing}>
    <div>
      {heading}
      <p className="feature-value">{report.value}</p>
      <p className="feature-detail"><strong>{daily.orders} {t.orders}</strong> · {date}</p>
      <div className="replay-actions">
        <button type="button" aria-disabled={playing} className="cta" onClick={replay}>
          <Icon name="play" size={17}/>{playing ? t.playing : t.replay}
        </button>
        <button type="button" className="sound" aria-pressed={sound} aria-label={t.sound} onClick={toggle}>
          <Icon name={sound ? 'sound' : 'mute'} size={20}/>
          {unavailable ? t.noAudio : t.sound + ' ' + (sound ? t.on : t.off)}
        </button>
      </div>
    </div>
    <div className="stage">
      {children}
      {playing && <div className="print" aria-hidden="true" onAnimationEnd={e => {
        if (e.animationName === 'settle-total' && !document.hidden) register.current?.play()
        if (e.animationName === 'print-sale') { clearTimeout(timer.current); setPlaying(false) }
      }}>
        <div className="printer">
          <div className="receipt">
            <div className="receipt-logo"><Image src="/shopify.svg" width={27} height={29} alt=""/> Shopify</div>
            <p>{date}</p>
            <p className="order-count">{daily.orders} {t.orders}</p>
            <div className="total"><span>{t.total}</span><strong>{report.value}</strong></div>
            <div className="barcode"/>
          </div>
        </div>
      </div>}
    </div>
  </div>
}
