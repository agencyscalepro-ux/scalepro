import Image from 'next/image'
import { copy, type Language } from './copy'
import { Graph } from './graph'
import { Effects, LeadCount, Navigation, ReportGallery } from './interactive'
import { getReports } from './results'

export function Portfolio({ lang }: { lang: Language }) {
  const t = copy[lang]
  const reports = getReports(lang)
  const count = lang === 'sr' ? '55.000+' : '55,000+'
  return <>
    <Effects />
    <a className="skip" href="#content">{t.skip}</a>
    <Navigation lang={lang} labels={t.nav} navigation={t.navigation} language={t.language} home={t.home}/>
    <main id="content">
      <section id="pocetna" className="hero" data-section>
        <div className="shell hero-layout">
          <div className="hero-copy">
            <p className="kicker"><span className="signal-icon" aria-hidden="true"><i/><i/><i/><i/></span>{t.role}</p>
            <h1><span className="mask"><span>David</span></span>{' '}<span className="mask"><span>Kostadinović<span className="dot">.</span></span></span></h1>
            <p className="intro">{t.intro}</p>
            <a className="cta" href="#meta">{t.cta}<span aria-hidden="true">↘</span></a>
          </div>
          <div className="signal-field">
            <div className="plot-grid" aria-hidden="true"/><i aria-hidden="true" className="cross top-cross"/><i aria-hidden="true" className="cross bottom-cross"/>
            <Graph />
            <a className="hero-metric" href="#meta" aria-label={count + ' ' + t.lifetime + '. ' + t.metricLink}>
              <LeadCount lang={lang}/>{' '}
              <span className="metric-caption"><span>{t.lifetime}</span><span className="circle-arrow" aria-hidden="true">↘</span></span>
            </a>
          </div>
        </div>
      </section>
      <section className="career shell" id="brojke" data-section aria-label={t.career}>
        {t.stats.map(([value, unit, label]) => <div className="stat" key={label}><p className="stat-value">{value}{unit && <small> {unit}</small>}</p><p>{label}</p></div>)}
      </section>
      {(['meta', 'shopify'] as const).map(platform => {
        const meta = platform === 'meta'
        const source = meta ? 'Meta Ads Manager' : 'Shopify Analytics'
        return <section key={platform} id={platform} data-section className={'proof ' + platform}>
          <div className="shell">
            <div className="proof-intro" data-enter>
              <div>
                <p className="kicker"><Image src={'/' + platform + '.svg'} alt="" width={22} height={22}/>{source}</p>
                <h2>{meta ? t.metaTitle : t.shopTitle}</h2>
              </div>
              <p className="section-desc">{meta ? t.metaIntro : t.shopIntro}</p>
            </div>
            <ReportGallery items={reports[platform]} platform={source} expand={t.expand} close={t.close} original={t.original}/>
          </div>
        </section>
      })}
      <section id="pristup" data-section className="approach">
        <div className="shell approach-layout">
          <div className="process-heading">
            <p className="kicker"><span className="rule"/>{t.process}</p>
            <h2>{t.processTitle}</h2>
            <div className="portrait"><Image src="/david.webp" alt="David Kostadinović" width={871} height={1258} sizes="(max-width: 680px) 72px, 200px"/><span aria-hidden="true">DK<span>.</span></span></div>
          </div>
          <ol className="steps">{t.steps.map(([title, detail], i) => <li key={title}>
            <span className="step-no" aria-hidden="true">0{i + 1}</span><div><h3>{title}</h3><p>{detail}</p></div>
          </li>)}</ol>
        </div>
      </section>
    </main>
    <footer id="kontakt" data-section>
      <div className="shell">
        <p className="kicker"><span className="rule"/>{t.contact}</p>
        <h2>{t.footerLine}</h2>
        <div className="contacts">
          <a href="https://www.instagram.com/david.kkosta/">@david.kkosta <span aria-hidden="true">↗</span></a>
          <a href="mailto:scaleproagency@gmail.com">scaleproagency@gmail.com <span aria-hidden="true">↗</span></a>
        </div>
        <div className="signature"><span>David Kostadinović<span className="dot">.</span></span><a href="#meta" aria-label={count + ' · ' + t.metricLink}>{count} <small>{lang === 'sr' ? 'leadova' : 'leads'}</small></a></div>
      </div>
    </footer>
  </>
}
