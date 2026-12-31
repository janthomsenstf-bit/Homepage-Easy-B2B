import type { Metadata } from 'next'
import Nav from '@/components/ui/Nav'
import Footer from '@/components/ui/Footer'
import MusterAnzeige from '@/components/anzeige/MusterAnzeige'

// Entwurf zum Ansehen. Nicht verlinkt, nicht für Suchmaschinen.
export const metadata: Metadata = { title: 'Musteranzeige – Easy B2B', robots: { index: false, follow: false } }

export default function MusterAnzeigeVorschau() {
  return (
    <>
      <Nav />
      <MusterAnzeige />
      <Footer />
    </>
  )
}
