import type { Metadata } from 'next'
import Nav from '@/components/ui/Nav'
import Footer from '@/components/ui/Footer'
import NetzwerkVorschau from '@/components/netzwerk/NetzwerkVorschau'

// Zum Ansehen ohne Konto. Nicht verlinkt, nicht für Suchmaschinen, speichert nichts.
export const metadata: Metadata = { title: 'Vorschau Netzwerkmitglieder – Easy B2B', robots: { index: false, follow: false } }

export default function NetzwerkVorschauPage() {
  return (
    <>
      <Nav />
      <NetzwerkVorschau />
      <Footer />
    </>
  )
}
