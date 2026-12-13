import Image from 'next/image'
import { copy, type Language } from './copy'
import { Graph } from './graph'
import { Effects, Navigation } from './interactive'
import { Intro } from './intro'
import { Icon, Monogram } from './icons'
import { Simulator } from './simulator'
import { Reports } from './reports'
import { getReports } from './results'

export function Portfolio({ lang }: { lang: Language }) {
  const sr = lang === 'sr'
  const t = copy[lang]
  const reports = getReports(lang)
  return <>
    <Intro lang={lang}/>
    <Effects />
    <a className="skip" href="#content">{t.skip}</a>
    <Navigation lang={lang} labels={t.nav} navigation={t.navigation} language={t.language} home={t.home} contact={t.contact}/>
    <main id="content">
      <section id="pocetna" className="hero" data-section>
        <div className="shell hero-layout">
          <div className="hero-copy">
            <p className="role">
              <Image src="/meta.svg" alt="Meta" width={36} height={36} loading="eager"/>
              <span aria-hidden="true">×</span>
              <Image src="/shopify.svg" alt="Shopify" width={28} height={30} loading="eager"/>
              <span className="specialty">{t.role}</span>
            </p>
            <h1>
              <span className="mask"><span>David</span></span>{' '}
              <span className="mask"><span>Kostadinović<span className="dot">.</span></span></span>
            </h1>
            <p className="intro">{t.intro}</p>
            <div className="actions">
              <a className="cta" href="#meta">{t.cta}<Icon name="downRight" size={19}/></a>
              <a className="try" href="#skaliranje"><Icon name="sliders" size={18}/>{t.try}</a>
            </div>
          </div>
          <a className="hero-metric" href="#meta" aria-label={t.metricLink}>
            <p className="lead-value"><span className="lead-figure" suppressHydrationWarning>{sr ? '55.000' : '55,000'}</span><span className="plus">+</span></p>
            <p className="metric-caption">{t.lifetime[0]}<br/>{t.lifetime[1]} <Icon name="downRight" size={17}/></p>
          </a>
        </div>
        <Graph lang={lang}/>
      </section>
      <section className="career shell" aria-label={t.career}>
        {t.stats.map(([value, label], i) => <div className="stat" key={label}>
          <Icon name={(['coins', 'trend', 'time'] as const)[i]} size={32}/>
          <div><p className="stat-value">{i < 2 && !sr && '€'}{value}<span>+</span>{i < 2 && sr && ' €'}</p><p>{label}</p></div>
        </div>)}
      </section>
      <Simulator lang={lang} report={reports.meta[0]}/>
      <div className="proof-stage">
        <Reports lang={lang} items={reports.meta} platform="meta"/>
        <Reports lang={lang} items={reports.shopify} platform="shopify"/>
      </div>
      <section id="pristup" data-section className="approach shell section">
        <div className="process-heading">
          <p className="kicker"><span className="rule"/>{t.process}</p>
          <h2>{t.processTitle[0]}<br/>{t.processTitle[1]}</h2>
        </div>
        <ol className="steps">{t.steps.map(([title, detail], i) => <li key={title}>
          <span className="step-no" aria-hidden="true">0{i + 1}</span><div><h3>{title}</h3><p>{detail}</p></div>
        </li>)}</ol>
      </section>
    </main>
    <footer id="kontakt" data-section>
      <div className="shell section">
        <p className="kicker"><span className="rule"/>{t.contact}</p>
        <h2>{t.footerLine}</h2>
        <div className="contacts">
          <a href="mailto:scaleproagency@gmail.com">scaleproagency@gmail.com <Icon name="diagonal"/></a>
          <a href="https://www.instagram.com/david.kkosta/"><Image src="/instagram.svg" alt="Instagram" width={19} height={19}/>@david.kkosta <Icon name="diagonal"/></a>
        </div>
        <div className="signature">
          <span><Monogram/>David Kostadinović</span>
          <a href="#pocetna">{t.home}<Icon name="up" size={18}/></a>
        </div>
      </div>
    </footer>
  </>
}
