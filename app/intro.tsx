import Image from 'next/image'
import { campaign, daily } from './results'
import { copy, type Language } from './copy'
import { Icon } from './icons'

// Run before the first paint. Without this script the page is already in its final state.
const firstVisit = `(function () {
  var root = document.documentElement;
  try {
    if (sessionStorage.getItem('dk-seen')) return;
    sessionStorage.setItem('dk-seen','1');
    if (location.hash || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var skip = document.getElementById('skip-intro');
    var scene = skip.parentElement;
    function onEnd(event) {
      if (event.animationName === 'leave') finish();
    }
    function finish() {
      root.removeAttribute('data-intro');
      scene.removeEventListener('animationend', onEnd);
      clearTimeout(fallback);
      skip.removeEventListener('click', finish);
      removeEventListener('pagehide', finish);
    }
    skip.addEventListener('click', finish);
    addEventListener('pagehide', finish);
    scene.addEventListener('animationend', onEnd);
    var fallback = setTimeout(finish, 3550);
    root.setAttribute('data-intro','');
  } catch {}
})();`

function Counter({ value }: { value: string }) {
  return <strong aria-hidden="true">{[...value].map((ch, i) =>
    /[0-9]/.test(ch) ? <span className="reel" key={i}>
      <span style={{ animationDelay: (i % 4) * 22 + 'ms' }}>
        {Array.from({ length: 11 + Number(ch) }, (_, n) => n % 10).join('\n')}
      </span>
    </span> : ch
  )}</strong>
}

export function Intro({ lang }: { lang: Language }) {
  const sr = lang === 'sr'
  const locale = sr ? 'sr-Latn-RS' : 'en-GB'
  const date = new Date(daily.start).toLocaleDateString(locale, {
    day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC',
  })
  return <>
    <div className="intro-scene">
      <button type="button" id="skip-intro">{copy[lang].skipIntro}<Icon name="double" size={15}/></button>
      <div className="counter meta-counter" aria-hidden="true">
        <div><Image src="/meta.svg" width={39} height={39} alt="" loading="eager"/> {sr ? 'Trošak Meta oglasa' : 'Meta ad spend'}</div>
        <Counter value={campaign.spend.toLocaleString(locale, { style: 'currency', currency: 'EUR' })}/>
        <p>Meta Ads Manager</p>
        <span>{sr ? 'Kampanja sa ' + campaign.leads.toLocaleString(locale) + ' leadova' : campaign.leads.toLocaleString(locale) + '-lead campaign'}</span>
      </div>
      <div className="counter shop-counter" aria-hidden="true">
        <div><Image src="/shopify.svg" width={32} height={39} alt="" loading="eager"/> {sr ? 'Prodaja na Shopifyju' : 'Shopify sales'}</div>
        <Counter value={daily.sales.toLocaleString(locale) + ' ' + daily.currency}/>
        <p>Shopify Analytics</p>
        <span>{sr ? 'Dnevna prodaja · ' : 'Daily sales · '}{date}</span>
      </div>
    </div>
    <script dangerouslySetInnerHTML={{ __html: firstVisit }}/>
  </>
}
