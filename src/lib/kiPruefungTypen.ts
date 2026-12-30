// Gemeinsame Typen und Konstanten der KI-Prüfung (auch im Browser nutzbar).

/** Wie oft ein Gesuch mit KI geprüft werden darf. */
export const KI_PRUEFUNGEN_MAX = 3

export const FRAGEN = [
  { key: 'gegenueber', label: 'Wen suchst du?' },
  { key: 'ziel', label: 'Was wollt ihr gemeinsam erreichen?' },
  { key: 'beitrag', label: 'Was bringst du selbst ein?' },
  { key: 'voraussetzungen', label: 'Was muss dein Gegenüber mitbringen?' },
  { key: 'zeitraum', label: 'Wann soll es losgehen?' },
] as const

export type FrageKey = (typeof FRAGEN)[number]['key']
export type Bewertung = 'klar' | 'duenn' | 'fehlt'

export type KiErgebnis = {
  fragen: { key: FrageKey; bewertung: Bewertung; hinweis: string }[]
  rueckfragen: string[]
  vorschlagZiel: string
  vorschlagBeschreibung: string
}

/** Prüfung einer einzelnen Antwort: Obergrenze pro Gesuch, reicht für gut zwei Durchgänge. */
export const KI_FRAGEN_MAX = 40

export type KiFrageErgebnis = {
  bewertung: 'klar' | 'duenn'
  hinweis: string
  /** Leer, wenn die Antwort schon klar ist. */
  vorschlag: string
}
