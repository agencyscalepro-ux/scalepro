import { metadataFor, SiteDocument } from '../document'

export const metadata = metadataFor('en')

export default function Layout({ children }: { children: React.ReactNode }) {
  return <SiteDocument lang="en">{children}</SiteDocument>
}
