import Image from 'next/image'
import { Counters, Effects, Navigation, ReportGallery } from './interactive'
import { reports } from './results'

const instagram = 'https://www.instagram.com/david.kkosta/'
const expertise = [
  ['Meta oglašavanje', 'Struktura kampanja, izbor publike, testiranje i raspodela budžeta.', 'campaign'],
  ['Rast e-commerce prodaje', 'Pratim gde kupci odustaju i šta najviše utiče na prodaju i maržu.', 'growth'],
  ['Strategija oglasa', 'Testiram prodajne uglove, uvodne poruke i formate prema njihovom učinku.', 'creative'],
  ['Shopify i konverzije', 'Optimizujem prodavnice, stranice proizvoda i korake do kupovine.', 'shop'],
  ['Analiza kampanja', 'Povezujem cenu kupovine, vrednost porudžbine i povrat na budžet.', 'analytics'],
  ['Skaliranje budžeta', 'Povećavam ulaganje tamo gde rezultat može da izdrži veći obim.', 'scale'],
]
const steps = [
  ['Analiziram', 'Pregledam ponudu, maržu, kampanje i put kupca. Tražim gde trenutno odlazi najviše budžeta.'],
  ['Testiram', 'Postavljam hipoteze i testiram oglase i ponude uz jasno definisan budžet i kriterijum uspeha.'],
  ['Optimizujem', 'Usmeravam ulaganje na ono što donosi kupovine i popravljam mesta na kojima kupci odustaju.'],
  ['Skaliram', 'Povećavam budžet postepeno i pratim kako veći obim utiče na cenu kupovine i profitabilnost.'],
]

export default function Home() {
  return <>
    <Effects />
    <a className="skip" href="#sadrzaj">Pređi na sadržaj</a>
    <Navigation />
    <main id="sadrzaj">
      <section className="hero wrap" id="pocetna" data-tone="dark">
        <div className="hero-copy">
          <p className="eyebrow hero-in"><i/> E-commerce / Meta oglašavanje</p>
          <h1><span className="hero-in">Skaliram onlajn</span><span className="hero-in gradient-text">prodavnice.</span></h1>
          <p className="hero-in hero-text">Ja sam David Kostadinović. Već više od pet godina vodim Meta kampanje i razvijam onlajn prodavnice. Od prvog testa do skaliranja budžeta.</p>
          <div className="hero-actions hero-in">
            <a className="button primary" data-magnetic href="#rezultati">Pogledaj rezultate <span aria-hidden="true" className="arrow arrow-down-right"/></a>
          </div>
        </div>
        <figure className="portrait" data-parallax>
          <Image src="/david.webp" alt="David Kostadinović" width={871} height={1258} sizes="(max-width: 760px) 88vw, 420px" preload />
          <figcaption>David Kostadinović</figcaption>
        </figure>
        <a href="#brojke" className="scroll-cue" aria-label="Idi na ukupne rezultate"><span className="arrow arrow-down" aria-hidden="true"/></a>
      </section>
      <section className="metrics wrap" id="brojke" data-tone="dark"><Counters /></section>
      <div id="rezultati">
        <section className="proof proof-meta" id="meta" data-tone="meta">
          <div className="wrap">
            <div className="section-intro reveal">
              <div className="platform"><Image src="/meta.svg" alt="" width={37} height={37}/> Meta Ads</div>
              <h2>Rezultati Meta kampanja</h2>
              <p>Povrat na budžet, cena kupovine i cena po potencijalnom klijentu iz Meta Ads Managera.</p>
            </div>
            <ReportGallery items={reports.meta} platform="Meta Ads" />
          </div>
        </section>
        <section className="proof proof-shopify" id="shopify" data-tone="shopify">
          <div className="wrap">
            <div className="section-intro reveal">
              <div className="platform"><Image src="/shopify.svg" alt="" width={34} height={34}/> Shopify</div>
              <h2>Rezultati Shopify prodavnica</h2>
              <p>Ukupna prodaja i broj porudžbina u odabranim periodima, direktno iz Shopify analitike.</p>
            </div>
            <ReportGallery items={reports.shopify} platform="Shopify" />
          </div>
        </section>
      </div>
      <section className="about wrap" id="o-meni" data-tone="dark">
        <div className="reveal"><p className="eyebrow">O meni</p><h2>Od budžeta do kupovine.</h2></div>
        <div className="about-copy reveal"><p>Više od pet godina radim sa onlajn prodavnicama. Vodim Meta kampanje, testiram oglase i unapređujem stranice na kojima se kupovina dešava.</p><p>Kad odlučujem da li da povećam budžet, gledam šta kupovina košta, koliko vredi porudžbina i kakvu maržu prodavnica ostvaruje.</p></div>
      </section>
      <section className="skills wrap" id="usluge" data-tone="dark">
        <h2 className="reveal">Oblasti rada</h2>
        <div className="skills-grid">{expertise.map(([title, description, variant]) => <article key={title} className="skill reveal">
          <div aria-hidden="true" className={'motif ' + variant}>{[0,1,2,3,4].map(bar => <i key={bar} style={{'--bar': bar} as React.CSSProperties}/>)}</div>
          <h3>{title}</h3><p>{description}</p>
        </article>)}</div>
      </section>
      <section className="approach wrap" id="pristup" data-tone="dark">
        <div className="approach-heading"><p className="eyebrow">Kako radim</p><h2>Od analize do skaliranja.</h2></div>
        <ol className="steps">{steps.map(([title, description],index) => <li key={title} className="reveal"><span className="step-mark" aria-hidden="true">0{index+1}</span><h3>{title}</h3><p>{description}</p></li>)}</ol>
      </section>
    </main>
    <footer className="wrap footer" data-tone="dark">
      <a className="instagram" href={instagram} target="_blank" rel="noopener noreferrer"><Image src="/instagram.svg" alt="Instagram" width={20} height={20}/> @david.kkosta <span aria-hidden="true" className="arrow arrow-up-right"/></a>
    </footer>
  </>
}
