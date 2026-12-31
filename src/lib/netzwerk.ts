// Netzwerkmitglieder: Profil prüfen und passende Mitglieder zu einem Gesuch finden.
// Der Abgleich folgt festen Regeln, damit jede Empfehlung begründbar bleibt.
// Angefragt wird ein Mitglied erst, wenn der Betreiber darauf klickt.

import { findeKategorie, leseFragebogen, type KategorieKey } from './kategorien'

export type LandKey = 'deutschland' | 'daenemark'
export type SpracheKey = 'deutsch' | 'daenisch' | 'englisch'
export type MitgliedStatusKey = 'angemeldet' | 'aktiv' | 'pausiert' | 'abgelehnt'

export const LAENDER: { key: LandKey; titel: string }[] = [
  { key: 'deutschland', titel: 'Deutschland' },
  { key: 'daenemark', titel: 'Dänemark' },
]

export const SPRACHEN: { key: SpracheKey; titel: string }[] = [
  { key: 'deutsch', titel: 'Deutsch' },
  { key: 'daenisch', titel: 'Dänisch' },
  { key: 'englisch', titel: 'Englisch' },
]

export const MITGLIED_STATUS: Record<MitgliedStatusKey, string> = {
  angemeldet: 'Wartet auf Freigabe',
  aktiv: 'Aktiv',
  pausiert: 'Pausiert',
  abgelehnt: 'Abgelehnt',
}

export type BrancheKurz = { id: string; name: string }

// ─── Profil ──────────────────────────────────────────────────────

export type ProfilEingabe = {
  laender: LandKey[]
  region: string
  branchen: string[] // Ids
  partnerschaften: KategorieKey[]
  sprachen: SpracheKey[]
  profil: string
  einwilligung: boolean
}

export const LEERES_PROFIL: ProfilEingabe = {
  laender: [], region: '', branchen: [], partnerschaften: [], sprachen: [], profil: '', einwilligung: false,
}

const text = (wert: unknown, max: number) => (typeof wert === 'string' ? wert.trim().slice(0, max) : '')
const liste = (wert: unknown): string[] =>
  Array.isArray(wert) ? Array.from(new Set(wert.filter((x): x is string => typeof x === 'string'))) : []

/** Lässt nur bekannte Werte durch. Ob die Branchen existieren, prüft die Datenbank. */
export function bereinigeProfil(roh: unknown): ProfilEingabe {
  const r = (roh && typeof roh === 'object' ? roh : {}) as Record<string, unknown>
  return {
    laender: LAENDER.map(l => l.key).filter(k => liste(r.laender).includes(k)),
    region: text(r.region, 200),
    branchen: liste(r.branchen).slice(0, 50),
    partnerschaften: liste(r.partnerschaften).flatMap(k => findeKategorie(k)?.key ?? []),
    sprachen: SPRACHEN.map(s => s.key).filter(k => liste(r.sprachen).includes(k)),
    profil: text(r.profil, 1200),
    einwilligung: r.einwilligung === true,
  }
}

/** Erste fehlende Angabe als Satz, oder null. */
export function profilFehler(p: ProfilEingabe): string | null {
  if (p.laender.length === 0) return 'Bitte wähle mindestens ein Land.'
  if (p.branchen.length === 0) return 'Bitte wähle mindestens eine Branche.'
  if (p.partnerschaften.length === 0) return 'Bitte wähle mindestens eine Form der Partnerschaft.'
  if (p.sprachen.length === 0) return 'Bitte wähle mindestens eine Sprache.'
  if (!p.profil) return 'Bitte beschreib kurz, was ihr in eine Kooperation einbringt.'
  if (!p.einwilligung) return 'Ohne die Zustimmung dürfen wir bei passenden Gesuchen nicht schreiben.'
  return null
}

// ─── Abgleich ────────────────────────────────────────────────────

export type GesuchFuerAbgleich = {
  richtung: string
  brancheId: string
  art?: string | null
  vorbereitung?: unknown
}

export type MitgliedFuerAbgleich = {
  laender: string[]
  branchen: BrancheKurz[]
  partnerschaften: string[]
  sprachen: string[]
}

export type Grund = { text: string; passt: boolean }
export type Passung = { stufe: 'gut' | 'teilweise'; punkte: number; gruende: Grund[] }

/** Gesuche ohne Fragebogen haben nur das ältere Feld „art“. */
const ART_ZU_KATEGORIE: Record<string, KategorieKey> = { vertrieb: 'vertrieb', kunden: 'vertrieb', lieferant: 'lieferung' }

export function gesuchKategorie(g: GesuchFuerAbgleich): KategorieKey | null {
  const key = leseFragebogen(g.vorbereitung)?.kategorie ?? ART_ZU_KATEGORIE[g.art ?? ''] ?? null
  return key === 'anderes' ? null : key
}

/** In welchem Land der Partner gesucht wird. */
export const gesuchtesLand = (richtung: string): LandKey => (richtung === 'dk_de' ? 'deutschland' : 'daenemark')

/**
 * Null heißt: kein Vorschlag. Das Land muss stimmen, dazu die Branche oder die Partnerschaft.
 * „gut“ gibt es nur, wenn beides stimmt.
 */
export function berechnePassung(g: GesuchFuerAbgleich, m: MitgliedFuerAbgleich): Passung | null {
  const land = gesuchtesLand(g.richtung)
  if (!m.laender.includes(land)) return null

  const branche = m.branchen.find(b => b.id === g.brancheId)
  const kategorie = findeKategorie(gesuchKategorie(g))
  const partnerschaft = Boolean(kategorie && m.partnerschaften.includes(kategorie.key))
  if (!branche && !partnerschaft) return null

  const suchendSpricht = land === 'deutschland' ? 'daenisch' : 'deutsch'
  const spracheTitel = suchendSpricht === 'daenisch' ? 'Dänisch' : 'Deutsch'
  const gleicheSprache = m.sprachen.includes(suchendSpricht)
  const englisch = m.sprachen.includes('englisch')

  return {
    stufe: branche && partnerschaft ? 'gut' : 'teilweise',
    punkte: (branche ? 4 : 0) + (partnerschaft ? 4 : 0) + (gleicheSprache ? 2 : englisch ? 1 : 0),
    gruende: [
      { text: LAENDER.find(l => l.key === land)!.titel, passt: true },
      branche ? { text: branche.name, passt: true } : { text: 'Andere Branche', passt: false },
      kategorie
        ? { text: partnerschaft ? kategorie.titel : `${kategorie.titel} nicht angekreuzt`, passt: partnerschaft }
        : { text: 'Form der Partnerschaft im Gesuch offen', passt: false },
      gleicheSprache
        ? { text: `Spricht ${spracheTitel}`, passt: true }
        : { text: englisch ? `Kein ${spracheTitel}, aber Englisch` : `Spricht kein ${spracheTitel}`, passt: false },
    ],
  }
}

/** Passende Mitglieder, die besten zuerst. */
export function findePassende<M extends MitgliedFuerAbgleich & { firmenname: string }>(
  g: GesuchFuerAbgleich, mitglieder: M[],
): { mitglied: M; passung: Passung }[] {
  return mitglieder
    .flatMap(mitglied => {
      const passung = berechnePassung(g, mitglied)
      return passung ? [{ mitglied, passung }] : []
    })
    .sort((a, b) => b.passung.punkte - a.passung.punkte || a.mitglied.firmenname.localeCompare(b.mitglied.firmenname, 'de'))
}
