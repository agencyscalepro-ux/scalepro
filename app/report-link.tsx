'use client'

import Image from 'next/image'
import { useRef, useState, type ReactNode } from 'react'
import { copy, type Language } from './copy'
import { Icon } from './icons'
import type { Report } from './results'

export function ReportLink({ report, lang, className, children }: {
  report: Report; lang: Language; className: string; children: ReactNode
}) {
  const t = copy[lang]
  const dialog = useRef<HTMLDialogElement>(null)
  const [loaded, setLoaded] = useState(false)
  const src = '/results/' + report.src + '.png'
  const label = report.value + ' · ' + report.label

  return <>
    <a className={className} href={src} aria-haspopup="dialog"
      onClick={event => {
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || !dialog.current?.showModal) return
        event.preventDefault()
        setLoaded(true)
        dialog.current.showModal()
      }}>
      {children}
    </a>
    <dialog ref={dialog} className="lightbox" aria-label={label} onClick={e => {
      if (e.target === e.currentTarget) e.currentTarget.close()
    }}>
      <div className="lightbox-panel">
        <div className="lightbox-bar">
          <strong>{label}</strong>
          <button type="button" onClick={() => dialog.current?.close()}>{t.close} <Icon name="close" size={16}/></button>
        </div>
        {loaded && <Image unoptimized src={src} alt={label + ' · ' + report.detail} width={report.width} height={report.height}/>}
        <div className="lightbox-foot">
          <span>{report.detail}</span>
          <a href={src} target="_blank" rel="noreferrer">{t.original}<Icon name="diagonal" size={16}/></a>
        </div>
      </div>
    </dialog>
  </>
}
