import Image from 'next/image'
import { copy, type Language } from './copy'
import { Icon } from './icons'
import { ReportLink } from './report-link'
import { Replay } from './replay'
import type { Report } from './results'

export function Reports({ lang, items, platform }: {
  lang: Language; items: Report[]; platform: 'meta' | 'shopify'
}) {
  const t = copy[lang]
  const meta = platform === 'meta'
  const [main, ...others] = items
  const platformName = meta ? 'Meta Ads Manager' : 'Shopify Analytics'
  const title = <div className="report-heading">
    <p className="kicker"><Image src={'/' + platform + '.svg'} alt="" width={28} height={28}/>{platformName}</p>
    <h2>{meta ? t.metaTitle : t.shopTitle}</h2>
    <p className="section-desc">{meta ? t.metaIntro : t.shopIntro}</p>
  </div>
  const preview = <ReportLink lang={lang} report={main} className="report-preview">
    <Image src={'/results/' + main.src + '.png'} alt={main.value + ' · ' + main.label + ' · ' + main.detail}
      width={main.width} height={main.height} unoptimized/>
    <span className="expand"><Icon name="expand" size={19}/><span className="sr-only">{t.expand}</span></span>
  </ReportLink>
  return <section id={platform} data-section className={'proof ' + platform}>
    <div className="shell section">
      {meta ? <div className="feature">
        <div>
          {title}
          <p className="feature-value">{main.value} <span>{main.label}</span></p>
          <p className="feature-detail">{main.detail}</p>
        </div>
        <div className="stage">{preview}</div>
      </div> : <Replay lang={lang} report={main} heading={title}>{preview}</Replay>}
      <div className="more-reports">
        {others.map(report => <ReportLink lang={lang} key={report.src} report={report} className="other-report">
          <span className="other-title">
            <strong>{report.value}</strong><Icon name="diagonal" size={19}/>
          </span>
          <span className="other-label">{report.label}</span>
          <span className="other-detail">{report.detail}</span>
          <span className="sr-only">{t.expand}</span>
        </ReportLink>)}
      </div>
    </div>
  </section>
}
