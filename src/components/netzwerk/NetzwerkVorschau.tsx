'use client'

import { useState } from 'react'
import { findePassende, type LandKey, type SpracheKey } from '@/lib/netzwerk'
import type { Fragebogen, KategorieKey } from '@/lib/kategorien'
import MeinProfil from './MeinProfil'
import MitgliederVerwaltung from './MitgliederVerwaltung'
import GesuchVorschlaege from './GesuchVorschlaege'
import GesuchKurz from './GesuchKurz'
import AntwortFormular from './AntwortFormular'
import styles from './Netzwerk.module.css'

const BRANCHEN = ['Bau', 'Handel', 'IT / Software', 'Lebensmittel', 'Logistik', 'Maschinenbau', 'Pharma', 'Produktion']
  .map(name => ({ id: name, name }))
const branche = (...namen: string[]) => BRANCHEN.filter(b => namen.includes(b.name))

const FRAGEBOGEN: Fragebogen = {
  kategorie: 'vertrieb',
  antworten: { erreichen: 'In einem Jahr sind wir gemeinsam in 40 Feinkostläden in Norddeutschland vertreten.' },
}
const GESUCH = {
  anzeigenId: 'EB-2026-0000', richtung: 'dk_de', brancheId: 'Lebensmittel', vorbereitung: { fragebogen: FRAGEBOGEN },
  ziel: 'Dänische Pralinenmanufaktur sucht Vertriebspartner in Deutschland',
  beschreibung: 'Wir möchten mit einem Partner den Feinkosthandel in Norddeutschland aufbauen und die ersten Läden gemeinsam besuchen.',
  mustHaves: 'Kontakte zum Feinkosthandel\nErfahrung mit gekühlter Ware',
}

const mitglied = (
  firmenname: string, ansprechpartner: string, laender: LandKey[], region: string, branchen: { id: string; name: string }[],
  partnerschaften: KategorieKey[], sprachen: SpracheKey[], profil: string,
) => ({ id: firmenname, firmenname, ansprechpartner, laender, region, branchen, partnerschaften, sprachen, profil })

const MITGLIEDER = [
  mitglied('Beispiel Nordkost', 'Kim Muster', ['deutschland'], 'Schleswig-Holstein und Hamburg', branche('Lebensmittel', 'Handel'), ['vertrieb'], ['deutsch', 'daenisch'], 'Wir kennen rund 60 Feinkostläden im Norden und bauen mit Partnern neue Regionen auf.'),
  mitglied('Beispiel Genusswerk', 'Alex Beispiel', ['deutschland'], 'Niedersachsen', branche('Lebensmittel'), ['vertrieb', 'entwicklung'], ['deutsch', 'englisch'], 'Wir entwickeln mit Partnern Sortimente für Hofläden und bringen eine eigene Kühltour mit.'),
  mitglied('Beispiel Handelskontor', 'Robin Probe', ['deutschland', 'daenemark'], 'Bundesweit', branche('Handel'), ['vertrieb'], ['deutsch'], 'Wir sind in Kaufhäusern gut vernetzt und suchen langfristige Partnerschaften.'),
  mitglied('Beispiel Smedje', 'Sam Prøve', ['daenemark'], 'Jütland', branche('Maschinenbau'), ['lieferung'], ['daenisch'], 'Wir fertigen gemeinsam mit Partnern kleine Serien aus Stahl.'),
]

const ANSICHTEN = [
  { key: 'profil', titel: '1. Mitglied werden' },
  { key: 'dashboard', titel: '2. Dein Dashboard' },
  { key: 'antwort', titel: '3. Antwort des Mitglieds' },
] as const

export default function NetzwerkVorschau() {
  const [ansicht, setAnsicht] = useState<(typeof ANSICHTEN)[number]['key']>('profil')
  const passende = findePassende(GESUCH, MITGLIEDER)

  return (
    <main className={styles.seite}>
      <div className={styles.inner}>
        <p className={styles.hinweis} style={{ marginTop: 0 }}>Vorschau mit erfundenen Unternehmen. Hier wird nichts gespeichert oder gesendet.</p>
        <div className={styles.knoepfe} role="group" aria-label="Ansicht" style={{ margin: '20px 0 28px' }}>
          {ANSICHTEN.map(a => (
            <button key={a.key} type="button" className={ansicht === a.key ? styles.knopf : styles.zweit} aria-pressed={ansicht === a.key} onClick={() => setAnsicht(a.key)}>
              {a.titel}
            </button>
          ))}
        </div>

        {ansicht === 'profil' && (
          <>
            <h1 className={styles.titel}>Festes Netzwerkmitglied</h1>
            <p className={styles.einleitung}>
              Trag dich einmal ein. Sucht jemand einen Kooperationspartner wie dich, melden wir uns bei dir. Du entscheidest
              jedes Mal selbst, ob du Interesse hast.
            </p>
            <MeinProfil branchen={BRANCHEN} start={null} status={null} nurAnsehen />
          </>
        )}

        {ansicht === 'dashboard' && (
          <>
            <h1 className={styles.titel}>{GESUCH.ziel}</h1>
            <p className={styles.einleitung}>So siehst du die Vorschläge bei einem Gesuch. Darunter steht die Liste aller Mitglieder.</p>
            <GesuchVorschlaege
              gesuchId="vorschau" freigegeben nurAnsehen
              vorschlaege={passende.map(({ mitglied: m, passung }) => ({ ...m, passung, stand: null }))}
              weitere={MITGLIEDER.filter(m => !passende.some(p => p.mitglied === m))}
            />
            <MitgliederVerwaltung
              nurAnsehen branchen={BRANCHEN}
              mitglieder={MITGLIEDER.map((m, i) => ({
                ...m, email: 'name@example.com', status: i === 3 ? 'angemeldet' : 'aktiv',
                merkmale: [m.region, ...m.branchen.map(b => b.name)],
              }))}
            />
          </>
        )}

        {ansicht === 'antwort' && (
          <>
            <h1 className={styles.titel}>Hallo Kim Muster</h1>
            <p className={styles.einleitung}>Dieses Unternehmen sucht einen Kooperationspartner. Passt das zu euch?</p>
            <GesuchKurz g={{ ...GESUCH, fragebogen: FRAGEBOGEN }} />
            <AntwortFormular token="" nurAnsehen />
          </>
        )}
      </div>
    </main>
  )
}
