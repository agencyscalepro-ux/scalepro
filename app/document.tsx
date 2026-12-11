import type { Metadata } from 'next'
import '@fontsource-variable/manrope'
import '@fontsource-variable/inter-tight'
import './style.css'
import { copy, type Language } from './copy'

export function metadataFor(lang: Language): Metadata {
  const { title, description } = copy[lang]
  const host = process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL
  const base = process.env.NEXT_PUBLIC_SITE_URL || (host ? 'https://' + host : 'http://localhost:3000')
  const path = lang === 'sr' ? '/' : '/en'
  return {
    metadataBase: new URL(base),
    title, description,
    alternates: { canonical: path, languages: { 'sr-Latn': '/', en: '/en', 'x-default': '/' } },
    openGraph: {
      type: 'website', title, description, url: path, locale: lang === 'sr' ? 'sr_RS' : 'en_GB',
      images: [{ url: '/opengraph-image.jpg', alt: 'David Kostadinović · Facebook Ads' }],
    },
    icons: { icon: '/icon.svg' },
  }
}

export function SiteDocument({ lang, children }: { lang: Language; children: React.ReactNode }) {
  return <html suppressHydrationWarning lang={lang === 'sr' ? 'sr-Latn' : 'en'}><body>{children}</body></html>
}
