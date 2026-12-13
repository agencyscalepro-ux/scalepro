'use client'

import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { copy, type Language } from './copy'
import { campaign, type Report } from './results'
import { Icon } from './icons'
import { ReportLink } from './report-link'
import { strand } from './ridge'
import { BudgetContact, Commerce, cents, euro, initialAmounts } from './commerce'
import { Demo } from './notifications'
import { simulationCopy } from './simulation-copy'

const typicalCents = Math.round(campaign.cost * 100)
const higherCents = Math.round(typicalCents * 1.3)
const min = 100
const initial = 2500
const max = 10000
const step = 100
const reduced = '(prefers-reduced-motion: reduce)'

// The x direction is the reveal of the stroke. Both endpoints use one shared vertical scale.
function Curves({ leads, alternate }: { leads: number; alternate: number }) {
  const graph = useRef<HTMLDivElement>(null)
  const [morph, setMorph] = useState(1)

  useEffect(() => {
    const el = graph.current
    if (!el || !('IntersectionObserver' in window) || matchMedia(reduced).matches) return
    let cancelled = false
    let animation: { stop(): void } | undefined
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      observer.disconnect()
      void import('motion').then(({ animate }) => {
        if (cancelled || matchMedia(reduced).matches) return
        animation = animate(0, 1, { duration: .88, ease: [.32,.08,.2,1], onUpdate: setMorph })
      }).catch(() => setMorph(1))
    })
    observer.observe(el)
    return () => { cancelled = true; observer.disconnect(); animation?.stop() }
  }, [])

  // Adjust the shared scale gradually as the budget grows to keep smaller results legible.
  const ceiling = Math.sqrt(max * 100 / typicalCents * leads)
  return <div className="curves" ref={graph} aria-hidden="true">
    {[leads, alternate].map((n, i) => {
      const height = n / ceiling * 391
      const d = strand((x, y) => {
        const target = 618 - height * x * x
        return y + (target - y) * morph
      })
      const id = 'curve-' + i
      return <div className={'curve ' + id} key={id} style={{ opacity: i ? morph : 1 }}>
        <svg viewBox="0 200 1440 434" preserveAspectRatio="none">
          <defs>
            <linearGradient id={id} x1="0" x2="0" y1="0" y2="1">
              <stop stopColor="currentColor" stopOpacity=".23"/>
              <stop offset="1" stopColor="currentColor" stopOpacity="0"/>
            </linearGradient>
          </defs>
          <path d={d + ' V634 H0Z'} fill={'url(#' + id + ')'}/>
          <path d={d} fill="none" stroke="currentColor" strokeWidth="2.5" vectorEffect="non-scaling-stroke"/>
        </svg>
        <i style={{ top: (418 - height) / 434 * 100 + '%', opacity: morph ** 8 }}/>
      </div>
    })}
  </div>
}

export function Simulator({ lang, report }: { lang: Language; report: Report }) {
  const t = copy[lang]
  const locale = lang === 'sr' ? 'sr-Latn-RS' : 'en-GB'
  const money = (value: number, digits = 0) => euro(lang, value, digits)
  const labels = simulationCopy[lang]
  const [commerce, setCommerce] = useState(false)
  const [amounts, setAmounts] = useState(initialAmounts)
  const [leadChanged, setLeadChanged] = useState(false)
  const [shopChanged, setShopChanged] = useState(false)
  const [budget, setBudget] = useState(initial)
  const selectedBudget = commerce ? cents(amounts.spend, lang) / 100 : budget
  const showContact = (commerce ? shopChanged : leadChanged) && Number.isFinite(selectedBudget)
  const question = commerce ? labels.ecommerceTitle : t.question
  const animation = useRef<{ stop(): void } | null>(null)
  const leads = Math.round(budget * 100 / typicalCents)
  const alternate = Math.round(budget * 100 / higherCents)
  const reset = budget * 2 > max
  const section = useRef<HTMLElement>(null)
  const motion = useRef<typeof import('motion').animate | null>(null)

  useEffect(() => {
    const el = section.current
    if (!el || !('IntersectionObserver' in window)) return
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      observer.disconnect()
      if (!matchMedia(reduced).matches) {
        void import('motion').then(module => { motion.current = module.animate }).catch(() => {})
      }
    }, { rootMargin: '180px' })
    observer.observe(el)
    return () => { observer.disconnect(); animation.current?.stop() }
  }, [])

  function changeBudget() {
    setLeadChanged(true)
    animation.current?.stop()
    const target = reset ? initial : budget * 2
    if (!motion.current || matchMedia(reduced).matches) {
      setBudget(target)
      return
    }
    animation.current = motion.current(budget, target, {
      duration: .52, ease: [.25,.8,.25,1],
      onUpdate: amount => setBudget(Math.round(amount / step) * step),
      onComplete: () => setBudget(target),
    })
  }

  return <section className="shell section" data-section id="skaliranje" ref={section}>
    <div className={'simulation' + (commerce ? ' commerce' : '')}>
      <div className="sim-title">
        <p className="kicker"><Icon name="sliders" size={18}/>{t.simulation}</p>
        <h2>{question[0]}<br/>{question[1]}</h2>
        <div role="group" className="goal-picker" aria-label={labels.goal}>
          <button type="button" aria-pressed={!commerce} onClick={() => setCommerce(false)}>{lang === 'sr' ? 'Leadovi' : 'Lead generation'}</button>
          <button type="button" aria-pressed={commerce} onClick={() => setCommerce(true)}>{lang === 'sr' ? 'Onlajn prodaja' : 'E-commerce'}</button>
        </div>
      </div>
      {commerce ? <Commerce lang={lang} amounts={amounts} change={(field, text) => {
        if (field === 'spend') setShopChanged(true)
        setAmounts(previous => ({ ...previous, [field]: text }))
      }}/> : <>
        <div className="budget">
          <div className="budget-label"><label htmlFor="spend">{t.budget}</label><strong>{money(budget)}</strong></div>
          <input type="range" id="spend" min={min} max={max} step={step} value={budget}
            style={{ '--progress': (budget - min) / (max - min) * 100 + '%' } as CSSProperties}
            aria-valuetext={money(budget)} aria-describedby="assumption"
            onChange={e => { animation.current?.stop(); setLeadChanged(true); setBudget(e.currentTarget.valueAsNumber) }}/>
          <div className="range-limits"><span>{money(min)}</span><span>{money(max)}</span></div>
          <button type="button" className="cta" onClick={changeBudget}>
            {reset ? t.reset : t.double}<Icon name={reset ? 'reset' : 'double'} size={18}/>
          </button>
        </div>
        <div className="comparison">
          <h3>{t.leads}</h3>
          <div className="scenarios">
            {[typicalCents, higherCents].map((cents, i) => <div key={cents}>
              <p><i/>{i ? t.higher : t.actual} · {money(cents / 100, 2)}</p>
              <strong key={budget}>{(i ? alternate : leads).toLocaleString(locale)}</strong>
            </div>)}
          </div>
          <Curves leads={leads} alternate={alternate}/>
          <div className="difference">
            <span>{t.difference}</span>
            <output htmlFor="spend">
              <span className="sr-only">{t.leads} · {leads} / {alternate}. {t.difference} </span>
              {(leads - alternate).toLocaleString(locale)}
            </output>
          </div>
        </div>
        <div className="sim-note">
          <p id="assumption">{t.assumption}</p>
          <ReportLink className="proof-link" lang={lang} report={report}>{t.proof}<Icon name="diagonal" size={17}/></ReportLink>
        </div>
      </>}
    </div>
    {showContact && <BudgetContact lang={lang} budget={selectedBudget} commerce={commerce}/>}
    <Demo lang={lang}/>
  </section>
}
