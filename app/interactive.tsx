'use client'

import Image from 'next/image'
import { animate } from 'motion'
import { useEffect, useRef, useState } from 'react'
import type { Language } from './copy'
import type { Report } from './results'

const sectionIds = ['meta', 'pristup', 'kontakt']
const reducedQuery = '(prefers-reduced-motion: reduce)'

export function Navigation({ lang, labels, navigation, language, home }: {
  lang: Language; labels: string[]; navigation: string; language: string; home: string
}) {
  const [section, setSection] = useState('pocetna')
  const [menuOpen, setMenuOpen] = useState(false)
  const toggle = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>('[data-section]'))
    let frame = 0
    const update = () => {
      const mark = innerHeight * .4
      const current = sections.filter(el => el.getBoundingClientRect().top <= mark).pop()
      const atEnd = Math.ceil(scrollY + innerHeight) >= document.documentElement.scrollHeight
      setSection(atEnd ? 'kontakt' : current?.id ?? 'pocetna')
      frame = 0
    }
    const queue = () => { if (!frame) frame = requestAnimationFrame(update) }
    update()
    addEventListener('scroll', queue, { passive: true })
    addEventListener('resize', queue)
    return () => { cancelAnimationFrame(frame); removeEventListener('scroll', queue); removeEventListener('resize', queue) }
  }, [])
  return <header><nav className="nav shell" aria-label={navigation}
    onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) setMenuOpen(false) }}
    onKeyDown={e => { if (e.key === 'Escape' && menuOpen) { setMenuOpen(false); toggle.current?.focus() } }}>
    <a className="brand" href="#pocetna" onClick={() => setMenuOpen(false)} aria-label={'David Kostadinović · Meta × Shopify · ' + home}>
      <span className="brand-logos" aria-hidden="true">
        <Image className="meta-logo" src="/meta.svg" alt="" width={30} height={30} loading="eager"/>
        <span>×</span>
        <Image src="/shopify.svg" alt="" width={24} height={24} loading="eager"/>
      </span>
      <span>David Kostadinović</span>
    </a>
    <button ref={toggle} className="menu" aria-controls="section-links" aria-expanded={menuOpen}
      aria-label={lang === 'sr' ? 'Meni' : 'Menu'} onClick={() => setMenuOpen(!menuOpen)}><i/><i/></button>
    <div className="nav-links" id="section-links" data-open={menuOpen}>{sectionIds.map((id, i) => <a key={id} href={'#' + id} onClick={() => setMenuOpen(false)} aria-current={section === id || (id === 'meta' && section === 'shopify') ? 'location' : undefined}>{labels[i]}</a>)}</div>
    <div className="languages" role="group" aria-label={language}>
      {(['sr', 'en'] as const).map((l, i) => <span key={l}>{i > 0 && <b aria-hidden="true">|</b>}<a href={(l === 'sr' ? '/' : '/en') + (section === 'pocetna' ? '' : '#' + section)} lang={l === 'sr' ? 'sr-Latn' : l} hrefLang={l === 'sr' ? 'sr-Latn' : l} aria-label={l === 'sr' ? 'Srpski' : 'English'} aria-current={lang === l ? 'page' : undefined}>{l.toUpperCase()}</a></span>)}
    </div>
  </nav></header>
}

export function LeadCount({ lang }: { lang: Language }) {
  const ref = useRef<HTMLSpanElement>(null)
  const formatted = lang === 'sr' ? '55.000' : '55,000'
  useEffect(() => {
    const el = ref.current
    const media = matchMedia(reducedQuery)
    if (!el || media.matches || el.getBoundingClientRect().bottom < 0) return
    const format = new Intl.NumberFormat(lang === 'sr' ? 'sr-Latn-RS' : 'en-GB')
    const finish = () => { el.textContent = formatted; el.parentElement?.classList.add('settled') }
    const motion = animate(0, 55000, { duration: .88, ease: [.2, .7, .2, 1],
      onUpdate: n => { el.textContent = format.format(Math.round(n)) }, onComplete: finish,
    })
    const change = () => { if (media.matches) { motion.stop(); finish() } }
    media.addEventListener('change', change)
    return () => { motion.stop(); media.removeEventListener('change', change) }
  }, [lang, formatted])
  return <span className="lead-value" aria-hidden="true"><span ref={ref}>{formatted}</span><small>+</small></span>
}

export function Effects() {
  useEffect(() => {
    const enter = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) { entry.target.classList.add('entered'); enter.unobserve(entry.target) }
      })
    }, { threshold: .08 })
    document.querySelectorAll('[data-enter]').forEach(el => enter.observe(el))
    const steps = Array.from(document.querySelectorAll<HTMLElement>('.steps li'))
    const field = document.querySelector<HTMLElement>('.signal-field')
    const stage = document.querySelector<HTMLElement>('.proof-stage')
    const shopify = document.getElementById('shopify')
    const reduced = matchMedia(reducedQuery)
    const desktop = matchMedia('(min-width: 900px) and (pointer: fine) and (prefers-reduced-motion: no-preference)')
    let frame = 0
    const update = () => {
      frame = 0
      const active = steps.filter(el => el.getBoundingClientRect().top < innerHeight * .53).pop() ?? steps[0]
      if (stage && shopify && !reduced.matches) {
        const progress = Math.max(0, Math.min(1, (.92 - shopify.getBoundingClientRect().top / innerHeight) / .8))
        const blend = (progress * progress * (3 - 2 * progress)).toFixed(3)
        if (stage.style.getPropertyValue('--shopify-blend') !== blend) stage.style.setProperty('--shopify-blend', blend)
      }
      steps.forEach(el => el.classList.toggle('active', el === active))
      if (desktop.matches && scrollY <= innerHeight) field?.style.setProperty('--depth', Math.round(scrollY * .055) + 'px')
    }
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update) }
    const reset = () => { field?.style.removeProperty('--look-x'); field?.style.removeProperty('--look-y') }
    const follow = (e: PointerEvent) => {
      if (!desktop.matches || !field) return
      const rect = field.getBoundingClientRect()
      field.style.setProperty('--look-x', ((e.clientX - rect.left) / rect.width * 12 - 6) + 'px')
      field.style.setProperty('--look-y', ((e.clientY - rect.top) / rect.height * 8 - 4) + 'px')
    }
    update()
    stage?.setAttribute('data-scroll-color', '')
    reduced.addEventListener('change', schedule)
    addEventListener('scroll', schedule, { passive: true })
    addEventListener('resize', schedule)
    field?.addEventListener('pointermove', follow)
    field?.addEventListener('pointerleave', reset)
    return () => {
      enter.disconnect(); cancelAnimationFrame(frame)
      stage?.removeAttribute('data-scroll-color')
      stage?.style.removeProperty('--shopify-blend')
      reduced.removeEventListener('change', schedule)
      removeEventListener('scroll', schedule); removeEventListener('resize', schedule)
      field?.removeEventListener('pointermove', follow); field?.removeEventListener('pointerleave', reset)
    }
  }, [])
  return null
}

export function ReportGallery({ items, platform, expand, close, original }: {
  items: Report[]; platform: string; expand: string; close: string; original: string
}) {
  const [selected, setSelected] = useState<Report | null>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const panel = useRef<HTMLDivElement>(null)
  const opener = useRef<HTMLButtonElement | null>(null)
  const transition = useRef<Animation | null>(null)
  const closing = useRef(false)

  // Anchor the dialog's transform to the thumbnail that opened it.
  function transformFromCard() {
    const from = opener.current?.querySelector('img')?.getBoundingClientRect()
    const to = panel.current?.getBoundingClientRect()
    if (!from || !to || !to.width) return 'scale(.96)'
    const x = from.left + from.width / 2 - to.left - to.width / 2
    const y = from.top + from.height / 2 - to.top - to.height / 2
    return 'translate(' + x + 'px,' + y + 'px) scale(' + Math.min(.92, from.width / to.width) + ')'
  }
  useEffect(() => {
    if (!selected || !dialog.current) return
    dialog.current.showModal()
    if (!matchMedia(reducedQuery).matches && panel.current) {
      transition.current = panel.current.animate([{ transform: transformFromCard(), opacity: .15 }, { transform: 'none', opacity: 1 }],
        { duration: 270, easing: 'cubic-bezier(.17,.73,.26,1)' })
    }
    return () => transition.current?.cancel()
  }, [selected])
  function dismiss() {
    if (closing.current) return
    transition.current?.cancel()
    if (matchMedia(reducedQuery).matches || !panel.current) { dialog.current?.close(); return }
    closing.current = true
    const animation = panel.current.animate([{ transform: 'none', opacity: 1 }, { transform: transformFromCard(), opacity: .05 }],
      { duration: 170, easing: 'ease-in', fill: 'forwards' })
    transition.current = animation
    animation.onfinish = () => dialog.current?.close()
  }

  return <>
    <div className="reports">{items.map((item, i) => <article key={item.src} data-enter className={'report' + (i === 0 ? ' feature' : '')}>
      <button className="report-button" type="button" aria-haspopup="dialog" aria-label={expand + ' · ' + item.value + ' ' + item.label + ' · ' + item.detail}
        onClick={e => { opener.current = e.currentTarget; setSelected(item) }}>
        <span className="report-info"><strong>{item.value}</strong><span className="report-label">{item.label}</span><span className="report-detail">{item.detail}</span></span>
        <span className="report-art"><Image src={'/results/' + item.src + '.png'} alt="" width={item.width} height={item.height}
          sizes={i === 0 ? '(max-width: 760px) 88vw, 600px' : '(max-width: 680px) 88vw, 360px'}/>
          <span className="expand-icon" aria-hidden="true">↗</span>
        </span>
      </button>
    </article>)}</div>
    <dialog ref={dialog} className="lightbox" aria-label={platform} onCancel={e => { e.preventDefault(); dismiss() }}
      onClick={e => { if (e.target === dialog.current) dismiss() }}
      onClose={() => { closing.current = false; setSelected(null); opener.current?.focus({ preventScroll: true }) }}>
      {selected && <div className="lightbox-panel" ref={panel}>
        <div className="lightbox-bar"><strong>{selected.value} · {selected.label}</strong><button autoFocus onClick={dismiss}>{close} ×</button></div>
        <Image unoptimized src={'/results/' + selected.src + '.png'} alt={platform + ' · ' + selected.value + ' ' + selected.label + ' · ' + selected.detail} width={selected.width} height={selected.height}/>
        <div className="lightbox-foot"><span>{selected.detail}</span><a href={'/results/' + selected.src + '.png'} target="_blank" rel="noreferrer">{original} ↗</a></div>
      </div>}
    </dialog>
  </>
}
