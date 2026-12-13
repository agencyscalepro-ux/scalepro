'use client'

import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import type { Language } from './copy'
import { simulationCopy } from './simulation-copy'
import { Icon } from './icons'
import { startClock, type Notice } from './notice-clock'
import { readSession, saveSession } from './session'

type Example = Notice & { business: string; product: string }

function Notification({ item, lang, dismiss, pause, paused }: {
  item: Example; lang: Language; dismiss: () => void; pause: () => void; paused: boolean
}) {
  const t = simulationCopy[lang]
  const card = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()
  const order = item.kind === 'order'
  const amount = (item.cents / 100).toLocaleString(lang === 'sr' ? 'sr-Latn-RS' : 'en-GB', { style: 'currency', currency: 'EUR' })
  const headline = order ? (item.business || t.defaultShop) + t.newOrder
    : item.business ? t.customLead(item.business) : t.inquiries[item.line]
  const detail = order ? item.product || t.defaultProduct
    : item.product ? t.customDetail(item.product) : t.inquiryDetail

  // Keep taps on the page available through the glass, including on narrow screens.
  useEffect(() => {
    let start: Touch | undefined
    function begin(event: TouchEvent) {
      const rect = card.current?.getBoundingClientRect()
      const touch = event.touches[0]
      if (rect && touch && touch.clientX >= rect.left && touch.clientX <= rect.right &&
        touch.clientY >= rect.top && touch.clientY <= rect.bottom) start = touch
      else start = undefined
    }
    function end(event: TouchEvent) {
      const last = event.changedTouches[0]
      if (start && last && start.clientY - last.clientY > Math.max(32, Math.abs(last.clientX - start.clientX))) dismiss()
      start = undefined
    }
    document.addEventListener('touchstart', begin, { passive: true })
    document.addEventListener('touchend', end, { passive: true })
    return () => {
      document.removeEventListener('touchstart', begin)
      document.removeEventListener('touchend', end)
    }
  }, [dismiss])

  return <motion.div ref={card} className={'notice ' + item.kind}
    initial={reduced ? false : { y: -18, opacity: 0 }}
    animate={{ y: 0, opacity: 1 }}
    transition={reduced ? { duration: 0 } : { y: { type: 'spring', stiffness: 370, damping: 26 }, opacity: { duration: .16 } }}
    exit={{ y: reduced ? 0 : -12, opacity: 0, transition: { duration: reduced ? 0 : .2 } }}>
    <span className="notice-icon"><Image src={order ? '/shopify.svg' : '/meta.svg'} width={34} height={34} alt=""/></span>
    <div className="notice-content">
      <div key={item.id}>
        <div className="notice-meta">
          <strong>{order ? 'Shopify' : 'Meta Ads'}</strong><span>{t.badge}</span><small>{t.now}</small>
        </div>
        <p className="notice-title">{headline}</p>
        <p className="notice-detail">{detail}{order && <> · <strong>{amount}</strong></>}</p>
      </div>
      <div className="notice-actions">
        {!paused && <button type="button" onClick={pause} title={t.pause} aria-label={t.pause}><Icon name="pause" size={16}/></button>}
        <button type="button" onClick={dismiss} title={t.dismiss} aria-label={t.dismiss}><Icon name="close" size={16}/></button>
      </div>
    </div>
  </motion.div>
}

export function Demo({ lang }: { lang: Language }) {
  const t = simulationCopy[lang]
  const [paused, setPaused] = useState(false)
  const [item, setItem] = useState<Example | null>(null)
  const business = useRef<HTMLInputElement>(null)
  const product = useRef<HTMLInputElement>(null)
  const clock = useRef<ReturnType<typeof startClock> | null>(null)

  useEffect(() => {
    if (business.current) business.current.value = readSession('business') ?? ''
    if (product.current) product.current.value = readSession('product') ?? ''
    setPaused(readSession('paused') === '1')
    const controller = startClock(notice => {
      setItem(notice && {
        ...notice,
        business: business.current?.value.trim() || '',
        product: product.current?.value.trim() || '',
      })
    })
    clock.current = controller
    return () => { controller.dispose(); clock.current = null }
  }, [])

  function clear() {
    if (business.current) business.current.value = ''
    if (product.current) product.current.value = ''
    saveSession('business', null)
    saveSession('product', null)
    clock.current?.dismiss()
    business.current?.focus()
  }

  return <div className="demo">
    <div className="demo-title">
      <h3>{t.demoTitle}</h3>
      <p>{t.demoHelp}</p>
      {paused && <p role="status">{t.paused}</p>}
    </div>
    <div className="demo-fields">
      <label>{t.business} <small>({t.optional})</small>
        <input ref={business} placeholder={t.defaultShop} maxLength={60} autoComplete="off"
          onChange={e => saveSession('business', e.target.value || null)}/>
      </label>
      <label>{t.product} <small>({t.optional})</small>
        <input ref={product} placeholder={t.defaultProduct} maxLength={60} autoComplete="off"
          onChange={e => saveSession('product', e.target.value || null)}/>
      </label>
      <button className="order-test" type="button" onClick={() => clock.current?.test('order')}>
        <Image src="/shopify.svg" width={19} height={19} alt=""/>{t.testOrder}
      </button>
      <button className="lead-test" type="button" onClick={() => clock.current?.test('lead')}>
        <Image src="/meta.svg" width={21} height={21} alt=""/>{t.testLead}
      </button>
      <button type="button" className="clear-demo" onClick={clear}><Icon name="reset" size={14}/>{t.clear}</button>
    </div>
    <div className="notice-position" aria-live="polite" aria-atomic="true">
      <AnimatePresence>
        {item && <Notification lang={lang} item={item} paused={paused}
          dismiss={() => clock.current?.dismiss()}
          pause={() => { clock.current?.pause(); setPaused(true) }}/>}
      </AnimatePresence>
    </div>
  </div>
}
