import type { IconName } from '../icons'
import type { KategorieKey } from '../kategorien'

type MitIcon = { icon: IconName; text: string }
type Punkt = { kurz: string; text: string }
/** Fähnchen auf der Karte. Lage in der viewBox der jeweiligen Landkarte. */
export type Fahne = { name: string; x: number; y: number; breite: number; hoehe?: number; links?: boolean }

/** Eine vollständig ausgefüllte Musteranzeige. Immer erfunden, immer eine Kooperation, nie ein Verkaufsangebot. */
export type MusterDaten = {
  kategorie: KategorieKey
  titel: string
  /** Wer sucht wo: „dk“ sucht in „de“ oder umgekehrt. */
  von: 'dk' | 'de'
  nach: 'dk' | 'de'
  chips: string[]
  szene: { bild: string; alt: string }
  /** Wann die Zusammenarbeit beginnt. „bis“ nur, wenn sie wirklich befristet ist, etwa bei einer Baustelle. */
  zeitrahmen: { ab: string; bis?: string; hinweis: string }
  /** Wie lange die Anzeige schon auf dem Marktplatz steht, z. B. „seit 3 Tagen“. */
  aufMarktplatz: string
  werWirSind: string[]
  bilderTitel: string
  bilder: { bild: string; alt: string; titel: string; text: string }[]
  wenIntro: string
  wen: MitIcon[]
  mussIntro: string
  muss: string[]
  ziel: string
  du: Punkt[]
  wir: Punkt[]
  gemeinsam: Punkt[]
  bedeutet: MitIcon[]
  menschenIntro: string
  kontakt: { icon: IconName; titel: string; text: string }[]
  menschenSchluss: string
  anmerkung: string
  /** Reifegrad. Aus geklärten und offenen Punkten ergibt sich die Nadel, das Label muss zur Zone passen. */
  hitze: {
    label: 'Warm' | 'Heiß'
    jetzt: MitIcon[]
    punkte: (Punkt & { offen?: boolean })[]
  }
  region: string
  /** Karte des Landes, in dem gesucht wird, oder mit „land“ die des Lieferorts. Kürzel siehe deutschlandkarte.ts und daenemarkkarte.ts. */
  karte: { land?: 'dk' | 'de'; laender: (Fahne & { kuerzel: string })[]; staedte: Fahne[] }
}
