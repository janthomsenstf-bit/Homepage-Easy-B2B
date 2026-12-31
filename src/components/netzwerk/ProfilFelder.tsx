'use client'

import { KATEGORIEN } from '@/lib/kategorien'
import { LAENDER, SPRACHEN, type BrancheKurz, type ProfilEingabe } from '@/lib/netzwerk'
import styles from './Netzwerk.module.css'

type Props = {
  wert: ProfilEingabe
  onChange: (p: ProfilEingabe) => void
  branchen: BrancheKurz[]
  /** Text neben dem Häkchen für die Zustimmung. */
  zustimmung: string
}

function Auswahl<K extends string>({ titel, optionen, gewaehlt, onChange }: {
  titel: string
  optionen: { key: K; titel: string }[]
  gewaehlt: K[]
  onChange: (neu: K[]) => void
}) {
  return (
    <fieldset className={styles.feld}>
      <legend>{titel}</legend>
      <div className={styles.auswahl}>
        {optionen.map(o => (
          <label key={o.key} className={styles.wahl}>
            <input
              type="checkbox" checked={gewaehlt.includes(o.key)}
              onChange={e => onChange(e.target.checked ? [...gewaehlt, o.key] : gewaehlt.filter(k => k !== o.key))}
            />
            {o.titel}
          </label>
        ))}
      </div>
    </fieldset>
  )
}

export default function ProfilFelder({ wert, onChange, branchen, zustimmung }: Props) {
  const setze = (teil: Partial<ProfilEingabe>) => onChange({ ...wert, ...teil })
  return (
    <>
      <Auswahl titel="In welchem Land könnt ihr Partner sein?" optionen={LAENDER} gewaehlt={wert.laender} onChange={laender => setze({ laender })} />
      <div className={styles.feld}>
        <label htmlFor="nm-region">In welcher Region? (optional)</label>
        <input id="nm-region" type="text" maxLength={200} value={wert.region} onChange={e => setze({ region: e.target.value })} placeholder="Zum Beispiel Norddeutschland" />
      </div>
      <Auswahl
        titel="In welchen Branchen kennt ihr euch aus?"
        optionen={branchen.map(b => ({ key: b.id, titel: b.name }))}
        gewaehlt={wert.branchen} onChange={auswahl => setze({ branchen: auswahl })}
      />
      <Auswahl
        titel="Welche Partnerschaften passen zu euch?"
        optionen={KATEGORIEN.filter(k => k.key !== 'anderes')}
        gewaehlt={wert.partnerschaften} onChange={partnerschaften => setze({ partnerschaften })}
      />
      <Auswahl titel="In welchen Sprachen könnt ihr zusammenarbeiten?" optionen={SPRACHEN} gewaehlt={wert.sprachen} onChange={sprachen => setze({ sprachen })} />
      <div className={styles.feld}>
        <label htmlFor="nm-profil">Was bringt ihr in eine Kooperation ein?</label>
        <textarea
          id="nm-profil" maxLength={1200} value={wert.profil} onChange={e => setze({ profil: e.target.value })}
          placeholder="Zum Beispiel: Wir kennen den Lebensmittelhandel im Norden und bauen mit Partnern neue Regionen auf."
        />
      </div>
      <label className={styles.zustimmung}>
        <input type="checkbox" checked={wert.einwilligung} onChange={e => setze({ einwilligung: e.target.checked })} />
        <span>{zustimmung}</span>
      </label>
    </>
  )
}
