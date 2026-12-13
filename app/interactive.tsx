'use client'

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
  useEffect(() => {
    const hero = document.querySelector<HTMLElement>('.hero')
    const wave = hero?.querySelector<HTMLElement>('.wave')
    if (!hero || !wave) return
    const desktop = matchMedia('(min-width: 840px) and (pointer: fine) and (prefers-reduced-motion: no-preference)')
    const shopify = document.getElementById('shopify')
    const stage = shopify?.parentElement
    const reduced = matchMedia('(prefers-reduced-motion: reduce)')
    let frame = 0
    function blend() {
      frame = 0
      if (!shopify || !stage || reduced.matches) return
      const progress = Math.max(0, Math.min(1, (.92 - shopify.getBoundingClientRect().top / innerHeight) / .8))
      stage.style.setProperty('--blend', (progress * progress * (3 - 2 * progress)).toFixed(3))
    }
    function queueBlend() {
      if (!frame) frame = requestAnimationFrame(blend)
    }
    blend()
    addEventListener('scroll', queueBlend, { passive: true })
    addEventListener('resize', queueBlend)
    reduced.addEventListener('change', queueBlend)
    const observer = new ResizeObserver(queueBlend)
    observer.observe(document.body)
    const follow = (event: PointerEvent) => {
      if (!desktop.matches) return
      wave.style.setProperty('--x', (event.clientX / innerWidth - .5) * 17 + 'px')
      wave.style.setProperty('--y', (event.clientY / innerHeight - .5) * 23 + 'px')
    }
    const reset = () => { wave.style.removeProperty('--x'); wave.style.removeProperty('--y') }
    hero.addEventListener('pointermove', follow)
    hero.addEventListener('pointerleave', reset)
    desktop.addEventListener('change', reset)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
      removeEventListener('scroll', queueBlend)
      removeEventListener('resize', queueBlend)
      reduced.removeEventListener('change', queueBlend)
      hero.removeEventListener('pointermove', follow)
      hero.removeEventListener('pointerleave', reset)
      desktop.removeEventListener('change', reset)
    }
  }, [])
  return null
}
