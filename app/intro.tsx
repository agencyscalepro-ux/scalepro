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
    var reduce = matchMedia('(prefers-reduced-motion: reduce)');
    if (location.hash || reduce.matches) return;
    var skip = document.getElementById('skip-intro');
    var scene = skip.parentElement;
    function onEnd(event) {
      if (event.animationName === 'leave') finish();
    }
    function finish(event) {
      root.removeAttribute('data-intro');
      scene.removeEventListener('animationend', onEnd);
      clearTimeout(fallback);
      skip.removeEventListener('click', finish);
      removeEventListener('pagehide', finish);
      document.removeEventListener('focusin', focus);
      reduce.removeEventListener('change', finish);
      if (reduce.matches || document.hidden || (event && event.type === 'pagehide')) return;
      // Keep the server-rendered number in flow for stable width and screen readers.
      var format = new Intl.NumberFormat(root.lang === 'en' ? 'en-GB' : 'sr-Latn-RS');
      var figure = document.querySelector('.lead-figure');
      if (!figure) return;
      var start = performance.now();
      root.setAttribute('data-reveal', '');
      function count(now) {
        var t = Math.max(0, Math.min(1, (now - start - 250) / 950));
        if (t >= 1 || reduce.matches || document.hidden || scrollY > innerHeight) {
          figure.removeAttribute('data-count');
          return;
        }
        var n = Math.floor(55000 * (1 - Math.pow(1 - t, 3)));
        var value = format.format(n);
        if (figure.getAttribute('data-count') !== value) figure.setAttribute('data-count', value);
        requestAnimationFrame(count);
      }
      count(start);
      setTimeout(function () { root.removeAttribute('data-reveal') }, 1650);
    }
    function focus(event) {
      if (!scene.contains(event.target)) finish();
    }
    document.addEventListener('focusin', focus);
    reduce.addEventListener('change', finish);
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
        <Counter value={sr ? daily.sales.toLocaleString(locale) + ' RSD' : 'RSD ' + daily.sales.toLocaleString(locale)}/>
        <p>Shopify Analytics</p>
        <span>{sr ? 'Dnevna prodaja · ' : 'Daily sales · '}{date}</span>
      </div>
    </div>
    <script dangerouslySetInnerHTML={{ __html: firstVisit }}/>
  </>
}
