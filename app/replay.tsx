'use client'

import Image from 'next/image'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Icon } from './icons'
import { copy, type Language } from './copy'
import { daily, type Report } from './results'
import { enableAudio, playSound, silence } from './register'

export function Replay({ report, children, heading, lang }: {
  report: Report; lang: Language; children: ReactNode; heading: ReactNode
}) {
  const t = copy[lang]
  const [playing, setPlaying] = useState(false)
  const root = useRef<HTMLDivElement>(null)
  const timer = useRef<number | undefined>(undefined)
  const settled = useRef(false)
  const date = new Date(daily.start).toLocaleDateString(lang === 'sr' ? 'sr-Latn-RS' : 'en-GB', {
    day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC',
  })

  useEffect(() => () => { clearTimeout(timer.current); silence() }, [])

  function settle() {
    if (settled.current) return
    settled.current = true
    void playSound('receipt')
  }

  function finish() {
    clearTimeout(timer.current)
    timer.current = undefined
    setPlaying(false)
  }

  function replay() {
    if (timer.current !== undefined) return
    silence()
    enableAudio()
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
    root.current?.querySelector('.stage')?.scrollIntoView({ block: 'nearest', behavior: reduced ? 'instant' : 'smooth' })
    settled.current = false
    setPlaying(true)
    // Also release the button if the browser cancels the print animation.
    timer.current = window.setTimeout(finish, reduced ? 1950 : 3150)
    if (reduced) settle()
  }

  return <div className="feature" ref={root} data-playing={playing}>
    <div>
      {heading}
      <p className="feature-value">{report.value}</p>
      <p className="feature-detail"><strong>{daily.orders} {t.orders}</strong> · {date}</p>
      <button type="button" aria-disabled={playing} className="cta replay" onClick={replay}>
        <Icon name="play" size={17}/>Cha-Ching!
      </button>
    </div>
    <div className="stage">
      {children}
      {playing && <div className="print" aria-hidden="true" onAnimationEnd={e => {
        if (e.animationName === 'settle-total') settle()
        if (e.animationName === 'print-sale') finish()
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
