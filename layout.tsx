import type { Metadata } from 'next'
import '@fontsource-variable/manrope'
import '@fontsource-variable/space-grotesk'
import './style.css'

const title = 'David Kostadinović | E-commerce i Meta oglašavanje'
const description = 'Više od 5 godina iskustva, preko 1.000.000 € budžeta za oglase i preko 2.500.000 € generisanog prihoda za onlajn prodavnice.'
const deploymentHost = process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || (deploymentHost ? 'https://' + deploymentHost : undefined)
export const metadata: Metadata = {
  title, description,
  ...(siteUrl ? { metadataBase: new URL(siteUrl) } : {}),
  openGraph: { title, description, type: 'website', locale: 'sr_RS',
    ...(siteUrl ? { url: siteUrl } : {}) },
}
export default function Layout({children}: Readonly<{children: React.ReactNode}>) {
  return <html lang="sr-Latn"><body>{children}</body></html>
}
