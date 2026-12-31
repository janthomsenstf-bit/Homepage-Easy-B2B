'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { LEERES_PROFIL, MITGLIED_STATUS, profilFehler, type BrancheKurz, type MitgliedStatusKey } from '@/lib/netzwerk'
import ProfilFelder from './ProfilFelder'
import styles from './Netzwerk.module.css'

export type MitgliedZeile = {
  id: string
  firmenname: string
  ansprechpartner: string
  email: string
  status: MitgliedStatusKey
  /** Länder, Branchen, Partnerschaften und Sprachen in Worten. */
  merkmale: string[]
  profil: string
}

const AKTIONEN: Record<MitgliedStatusKey, { status: MitgliedStatusKey; text: string }[]> = {
  angemeldet: [{ status: 'aktiv', text: 'Freigeben' }, { status: 'abgelehnt', text: 'Ablehnen' }],
  aktiv: [{ status: 'pausiert', text: 'Pausieren' }],
  pausiert: [{ status: 'aktiv', text: 'Wieder aktivieren' }],
  abgelehnt: [{ status: 'aktiv', text: 'Doch freigeben' }],
}

const LEERER_KONTAKT = { firmenname: '', ansprechpartner: '', email: '', telefon: '' }
const KONTAKT_FELDER = [
  { key: 'firmenname', titel: 'Firma', typ: 'text' },
  { key: 'ansprechpartner', titel: 'Ansprechpartner', typ: 'text' },
  { key: 'email', titel: 'E-Mail', typ: 'email' },
  { key: 'telefon', titel: 'Telefon (optional)', typ: 'tel' },
] as const

type Props = { mitglieder: MitgliedZeile[]; branchen: BrancheKurz[]; nurAnsehen?: boolean }

export default function MitgliederVerwaltung({ mitglieder, branchen, nurAnsehen }: Props) {
  const router = useRouter()
  const [neuerStatus, setNeuerStatus] = useState<Record<string, MitgliedStatusKey>>({})
  const [offen, setOffen] = useState(false)
  const [kontakt, setKontakt] = useState(LEERER_KONTAKT)
  const [profil, setProfil] = useState(LEERES_PROFIL)
  const [laedt, setLaedt] = useState(false)
  const [fehler, setFehler] = useState('')

  async function sende(url: string, methode: string, daten: unknown): Promise<boolean> {
    setFehler(''); setLaedt(true)
    try {
      const res = await fetch(url, { method: methode, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(daten) })
      const antwort = await res.json()
      if (!res.ok) { setFehler(antwort.error || 'Das hat nicht geklappt.'); return false }
      router.refresh()
      return true
    } catch {
      setFehler('Keine Verbindung. Bitte versuch es noch einmal.')
      return false
    } finally {
      setLaedt(false)
    }
  }

  async function setzeStatus(id: string, status: MitgliedStatusKey) {
    if (nurAnsehen || await sende(`/api/dashboard/netzwerk/${id}`, 'PATCH', { status })) {
      setNeuerStatus(s => ({ ...s, [id]: status }))
    }
  }

  async function anlegen(e: React.FormEvent) {
    e.preventDefault()
    const luecke = profilFehler(profil)
    if (luecke) return setFehler(luecke)
    if (nurAnsehen) return setFehler('In der Vorschau wird nichts gespeichert.')
    if (await sende('/api/dashboard/netzwerk', 'POST', { ...kontakt, profil })) {
      setKontakt(LEERER_KONTAKT); setProfil(LEERES_PROFIL); setOffen(false)
    }
  }

  return (
    <section className={styles.box}>
      <div className={styles.kopfzeile}>
        <h2>Mitglieder ({mitglieder.length})</h2>
        <button type="button" className={styles.zweit} aria-expanded={offen} onClick={() => { setOffen(o => !o); setFehler('') }}>
          {offen ? 'Abbrechen' : 'Mitglied selbst eintragen'}
        </button>
      </div>
      {fehler && <p className={styles.fehler} role="alert">{fehler}</p>}

      {offen && (
        <form onSubmit={anlegen}>
          <div className={styles.zweispaltig}>
            {KONTAKT_FELDER.map(f => (
              <div key={f.key} className={styles.feld}>
                <label htmlFor={`nm-${f.key}`}>{f.titel}</label>
                <input
                  id={`nm-${f.key}`} type={f.typ} maxLength={200} required={f.key !== 'telefon'}
                  value={kontakt[f.key]} onChange={e => setKontakt(k => ({ ...k, [f.key]: e.target.value }))}
                />
              </div>
            ))}
          </div>
          <ProfilFelder
            wert={profil} onChange={setProfil} branchen={branchen}
            zustimmung="Das Unternehmen hat mir zugesagt, dass wir ihm passende Gesuche per E-Mail schicken dürfen."
          />
          <button className={styles.knopf} disabled={laedt}>{laedt ? 'Einen Moment …' : 'Eintragen'}</button>
        </form>
      )}

      {mitglieder.length === 0 && !offen && <p className={styles.hinweis}>Noch keine Mitglieder.</p>}
      <ul className={styles.liste}>
        {mitglieder.map(m => {
          const status = nurAnsehen ? neuerStatus[m.id] ?? m.status : m.status
          return (
            <li key={m.id} className={styles.eintrag}>
              <div className={styles.kopfzeile}>
                <div>
                  <h3>{m.firmenname}</h3>
                  <p className={styles.leise}>{m.ansprechpartner} · {m.email}</p>
                </div>
                <div className={styles.knoepfe}>
                  <span className={`${styles.stufe} ${status === 'aktiv' ? styles.gut : ''}`}>{MITGLIED_STATUS[status]}</span>
                  {AKTIONEN[status].map((a, i) => (
                    <button
                      key={a.status} type="button" disabled={laedt} onClick={() => setzeStatus(m.id, a.status)}
                      className={status === 'angemeldet' && i === 0 ? styles.knopf : styles.zweit}
                    >{a.text}</button>
                  ))}
                </div>
              </div>
              <ul className={styles.gruende}>{m.merkmale.map(x => <li key={x} className={styles.grund}>{x}</li>)}</ul>
              {m.profil && <p className={styles.text}>{m.profil}</p>}
            </li>
          )
        })}
      </ul>
    </section>
  )
}
