import type { Metadata } from 'next'
import { Inter, Playfair_Display, IBM_Plex_Mono } from 'next/font/google'
import './globals.css'
import { Providers } from '@/components/Providers'

// Schriften werden beim Bauen heruntergeladen und von der eigenen Domain ausgeliefert.
// So gehen beim Seitenaufruf keine Daten an Google.
const inter = Inter({ subsets: ['latin'], weight: ['400', '500', '600', '700'], variable: '--font-inter', display: 'swap' })
const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-playfair',
  display: 'swap',
})
const plexMono = IBM_Plex_Mono({ subsets: ['latin'], weight: ['500'], variable: '--font-plex-mono', display: 'swap' })

export const metadata: Metadata = {
  title: 'Easy B2B – Wen suchst du auf der anderen Seite der Grenze?',
  description:
    'Easy B2B bringt Unternehmen aus Deutschland und Dänemark zusammen. Persönlich geprüft, anonym veröffentlicht, Kontakt erst wenn beide Ja sagen.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="de" className={`${inter.variable} ${playfair.variable} ${plexMono.variable}`}>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}
