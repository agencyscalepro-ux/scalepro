import { metadataFor, SiteDocument } from '../document'

export const metadata = metadataFor('sr')

export default function Layout({ children }: { children: React.ReactNode }) {
  return <SiteDocument lang="sr">{children}</SiteDocument>
}
