'use client'

import './ambience.css'
import { Icon, Monogram } from './icons'
import { useEffect, useRef, useState } from 'react'
import type { Language } from './copy'

const sectionIds = ['pocetna', 'skaliranje', 'meta', 'pristup']

export function Navigation({ lang, labels, navigation, language, home, contact }: {
  lang: Language; labels: string[]; navigation: string; language: string; home: string; contact: string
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
  const close = () => setMenuOpen(false)
  return <header><nav className="nav shell" aria-label={navigation}
    onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) close() }}
    onKeyDown={e => { if (e.key === 'Escape' && menuOpen) { close(); toggle.current?.focus() } }}>
    <a className="brand" href="#pocetna" onClick={close} aria-label={'David Kostadinović · ' + home}>
      <Monogram/>
    </a>
    <button ref={toggle} className="menu" aria-controls="section-links" aria-expanded={menuOpen}
      aria-label={lang === 'sr' ? 'Meni' : 'Menu'} onClick={() => setMenuOpen(!menuOpen)}><i/><i/></button>
    <div className="nav-links" id="section-links" data-open={menuOpen}>
      {sectionIds.map((id, i) => <a key={id} href={'#' + id} onClick={close}
        aria-current={section === id || (id === 'meta' && section === 'shopify') ? 'location' : undefined}>{labels[i]}</a>)}
    </div>
    <div className="languages" role="group" aria-label={language}>
      {(['sr', 'en'] as const).map((l, i) => <span key={l}>{i > 0 && <b aria-hidden="true">|</b>}<a
        href={(l === 'sr' ? '/' : '/en') + (section === 'pocetna' ? '' : '#' + section)}
        lang={l === 'sr' ? 'sr-Latn' : l} hrefLang={l === 'sr' ? 'sr-Latn' : l}
        aria-label={l === 'sr' ? 'Srpski' : 'English'} aria-current={lang === l ? 'page' : undefined}>{l.toUpperCase()}</a></span>)}
    </div>
    <a href="#kontakt" className="contact-link" onClick={close}>{contact}<Icon name="diagonal" size={16}/></a>
  </nav></header>
}

export function Effects() {
  const blue = useRef<HTMLDivElement>(null)
  const green = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const meta = document.getElementById('meta')
    const shopify = document.getElementById('shopify')
    const approach = document.getElementById('pristup')
    const footer = document.getElementById('kontakt')
    if (!meta || !shopify || !approach || !footer) return
    const reduced = matchMedia('(prefers-reduced-motion: reduce)')
    let frame = 0

    // Crossfade two stationary layers as each new section fills the viewport.
    // The footer can be shorter than the screen, so use its own height as a limit.
    function progress(section: HTMLElement) {
      const { top, height } = section.getBoundingClientRect()
      const t = Math.max(0, Math.min(1, (innerHeight - top) / (Math.min(height, innerHeight) * .86)))
      return t * t * (3 - 2 * t)
    }
    const blend = () => {
      frame = 0
      if (reduced.matches || !blue.current || !green.current) return
      const start = progress(meta)
      const switchColor = progress(shopify)
      const end = progress(approach)
      const contact = progress(footer)
      blue.current.style.opacity = (start * (1 - switchColor) + contact * .7).toFixed(3)
      green.current.style.opacity = (switchColor * (1 - end) + contact * .8).toFixed(3)
    }
    const queue = () => { if (!reduced.matches && !frame) frame = requestAnimationFrame(blend) }
    blend()
    addEventListener('scroll', queue, { passive: true })
    addEventListener('resize', queue)
    reduced.addEventListener('change', queue)
    const observer = new ResizeObserver(queue)
    observer.observe(document.body)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
      removeEventListener('scroll', queue)
      removeEventListener('resize', queue)
      reduced.removeEventListener('change', queue)
    }
  }, [])

  return <div aria-hidden="true" className="ambience">
    <div ref={blue} className="meta-light"/>
    <div ref={green} className="shopify-light"/>
  </div>
}
