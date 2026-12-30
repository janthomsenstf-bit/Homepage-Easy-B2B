import type { Metadata } from 'next'
import Nav from '@/components/ui/Nav'
import Footer from '@/components/ui/Footer'
import FragenVorschau from '@/components/fragen/FragenVorschau'

// Zum Ansehen der Fragen ohne Konto. Nicht verlinkt, nicht für Suchmaschinen, speichert nichts.
export const metadata: Metadata = { title: 'Vorschau Fragen – Easy B2B', robots: { index: false, follow: false } }

export default function FragenVorschauPage() {
  return (
    <>
      <Nav />
      <FragenVorschau />
      <Footer />
    </>
  )
}
