import type { Metadata } from 'next'
import AnzeigeCard from '@/components/AnzeigeCard'
import Icon from '@/components/ui/Icon'
import { KATEGORIE_LOOK } from '@/lib/kategorieFarben'
import { KATEGORIEN, type KategorieKey } from '@/lib/kategorien'
import s from './page.module.css'

export const metadata: Metadata = { title: 'Vorschau Kooperationsarten', robots: { index: false, follow: false } }

const BEISPIELE: { kategorie: KategorieKey; richtung: string; branche: string; titel: string; text: string }[] = [
  { kategorie: 'vertrieb', richtung: 'DK → DE', branche: 'Lebensmittel', titel: 'Dänischer Fischproduzent sucht Vertriebspartner in Norddeutschland', text: 'Familienbetrieb aus Jütland. Wir suchen jemanden mit guten Kontakten in die Gastronomie.' },
  { kategorie: 'service', richtung: 'DE → DK', branche: 'Maschinenbau', titel: 'Maschinenbauer sucht Wartungsbetrieb in Dänemark', text: 'Unsere Anlagen laufen bei 14 Kunden in Jütland. Wir wollen sie gemeinsam gut betreuen.' },
  { kategorie: 'lieferung', richtung: 'DK → DE', branche: 'Möbel', titel: 'Dänischer Möbelhändler sucht Tischlerei für eine eigene Tischserie', text: 'Wir bringen Entwurf und Kunden mit und suchen einen Betrieb, der langfristig mit uns fertigt.' },
  { kategorie: 'projekt', richtung: 'DE → DK', branche: 'Bau', titel: 'Bauunternehmen sucht Elektrobetrieb für ein Projekt in Kolding', text: 'Zwei Mehrfamilienhäuser, Start im Mai. Wir suchen einen Partner für die gesamte Bauzeit.' },
  { kategorie: 'entwicklung', richtung: 'DK → DE', branche: 'Lebensmittel', titel: 'Käserei sucht Weinhandlung für gemeinsame Abende', text: 'Wir möchten ein Format entwickeln, das beide Seiten der Grenze an einen Tisch bringt.' },
  { kategorie: 'bildung', richtung: 'DE → DK', branche: 'Handwerk', titel: 'Tischlerei sucht dänischen Betrieb für einen Azubi-Tausch', text: 'Vier Wochen im anderen Land arbeiten. Unsere Azubis freuen sich schon.' },
]

/** Nur zum Ansehen: So unterscheiden sich die Kooperationsarten auf dem Marktplatz. */
export default function Page() {
  return (
    <main className={s.seite}>
      <h1>Kooperationsarten auf einen Blick</h1>
      <p>Vorschau mit erfundenen Gesuchen. Auf dem echten Marktplatz ist noch nichts geändert.</p>
      <ul className={s.arten}>
        {KATEGORIEN.map(k => (
          <li key={k.key}>
            <span style={{ background: KATEGORIE_LOOK[k.key].farbe }}><Icon name={KATEGORIE_LOOK[k.key].icon} groesse={20} /></span>
            {KATEGORIE_LOOK[k.key].kurz}
          </li>
        ))}
      </ul>
      <div className={s.karten}>
        {BEISPIELE.map(b => (
          <AnzeigeCard
            key={b.kategorie} id="BEISPIEL" kategorie={b.kategorie} richtung={b.richtung} branche={b.branche}
            titel={b.titel} beschreibung={b.text} reifegrad="Gut vorbereitet" reifeStufe={2} gueltigBis="2027-04-15"
          />
        ))}
      </div>
    </main>
  )
}
