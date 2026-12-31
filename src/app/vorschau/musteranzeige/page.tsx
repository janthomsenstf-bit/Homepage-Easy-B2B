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
      <main style={{ background: '#FFFFFF', padding: 'clamp(20px, 4vw, 56px) clamp(12px, 3vw, 32px)' }}>
        <div style={{ maxWidth: 1160, margin: '0 auto' }}>
          <MusterAnzeige />
        </div>
      </main>
      <Footer />
    </>
  )
}
