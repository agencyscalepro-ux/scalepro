import Image from 'next/image'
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
    var scene = skip.closest('.intro-scene');
    function onExit(event) {
      if (event.target === scene && event.animationName === 'intro-exit') finish(event);
    }
    function escape(event) {
      if (event.key === 'Escape') finish();
    }
    function finish(event) {
      root.removeAttribute('data-intro');
      scene.removeEventListener('animationstart', onExit);
      clearTimeout(fallback);
      skip.removeEventListener('click', finish);
      removeEventListener('pagehide', finish);
      document.removeEventListener('focusin', focus);
      document.removeEventListener('keydown', escape);
      removeEventListener('scroll', finish);
      reduce.removeEventListener('change', finish);
      if (reduce.matches || document.hidden || (event && event.type === 'pagehide')) return;
      // Keep the server-rendered number in flow for stable width and screen readers.
      var format = new Intl.NumberFormat(root.lang === 'en' ? 'en-GB' : 'sr-Latn-RS');
      var figure = document.querySelector('.lead-figure');
      if (!figure) return;
      var start = performance.now();
      // Start revealing the name as the chart fades. Manual skips cut directly to the page.
      root.setAttribute('data-reveal', event && event.animationName === 'intro-exit' ? 'crossfade' : '');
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
    document.addEventListener('keydown', escape);
    addEventListener('scroll', finish, { passive: true });
    reduce.addEventListener('change', finish);
    skip.addEventListener('click', finish);
    addEventListener('pagehide', finish);
    scene.addEventListener('animationstart', onExit);
    var fallback = setTimeout(finish, 3100);
    root.setAttribute('data-intro','');
  } catch {}
})();`

// Decorative path. Each stop lines up with a metric in the desktop composition.
const curve = 'M0 82 C75 81 107 72 180 72 S259 75 310 69 S398 60 460 60 S537 65 592 58 S694 48 770 48 S881 51 928 46 S972 40 1000 36'

function GrowthLine() {
  return <div className="intro-sweep" aria-hidden="true">
    <svg viewBox="0 0 1000 100" preserveAspectRatio="none" fill="none">
      <defs>
        <linearGradient id="intro-line">
          <stop stopColor="#4299ff" stopOpacity="0"/>
          <stop offset=".18" stopColor="#4299ff"/>
          <stop offset=".46" stopColor="#5be2dc"/>
          <stop offset=".77" stopColor="#4ade80"/>
          <stop offset="1" stopColor="#4ade80" stopOpacity="0"/>
        </linearGradient>
      </defs>
      <path d={curve + ' V100 H0Z'} fill="url(#intro-line)" opacity=".13"/>
      <path d={curve} stroke="url(#intro-line)" vectorEffect="non-scaling-stroke" strokeWidth="2"/>
    </svg>
  </div>
}

export function Intro({ lang }: { lang: Language }) {
  const sr = lang === 'sr'
  const t = copy[lang]
  const locale = sr ? 'sr-Latn-RS' : 'en-GB'
  const leads = (55000).toLocaleString(locale)
  const roas = (6.5).toLocaleString(locale)
  return <>
    <div className="intro-scene">
      <div className="intro-bar shell">
        <span>David Kostadinović<span>.</span></span>
        <button type="button" id="skip-intro">{t.skipIntro}<Icon name="double" size={15}/></button>
      </div>
      <div className="intro-stage" role="group" aria-label={t.career}>
        <GrowthLine/>
        <div className="intro-stat intro-leads">
          <div>
            <p><Image src="/meta.svg" alt="" width={32} height={32} loading="eager"/>{sr ? 'Leadovi sa Facebooka' : 'Facebook leads'}</p>
            <strong><span>{leads}<em>+</em></span></strong>
          </div>
        </div>
        <div className="intro-stat intro-roas">
          <div>
            <p><Icon name="trend" size={28}/>{sr ? 'Prosečan ROAS' : 'Average ROAS'}</p>
            <strong><span>{roas}<em>×</em></span></strong>
          </div>
        </div>
        <div className="intro-stat intro-revenue">
          <div>
            <p><Image src="/shopify.svg" alt="" width={26} height={26} loading="eager"/>{sr ? 'Prihod za e-commerce' : 'E-commerce revenue'}</p>
            <strong><span>{!sr && <small>€</small>}{t.stats[1][0]}<em>+</em>{sr && <small> €</small>}</span></strong>
          </div>
        </div>
      </div>
    </div>
    <script dangerouslySetInnerHTML={{ __html: firstVisit }}/>
  </>
}
