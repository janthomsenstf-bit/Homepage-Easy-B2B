'use client'

import { useState } from 'react'
import { LEERES_PROFIL, profilFehler, type BrancheKurz, type MitgliedStatusKey, type ProfilEingabe } from '@/lib/netzwerk'
import ProfilFelder from './ProfilFelder'
import styles from './Netzwerk.module.css'

const STAND: Record<MitgliedStatusKey, string> = {
  angemeldet: 'Danke, dein Profil ist da. Wir schauen es uns an und geben es dann frei.',
  aktiv: 'Du bist Netzwerkmitglied. Wir melden uns, sobald ein Gesuch zu dir passt.',
  pausiert: 'Deine Mitgliedschaft ruht gerade. Du bekommst keine Gesuche.',
  abgelehnt: 'Wir haben dein Profil nicht freigegeben. Schreib uns gern, wenn du Fragen hast.',
}

type Props = {
  branchen: BrancheKurz[]
  start: ProfilEingabe | null
  status: MitgliedStatusKey | null
  /** In der Vorschau wird nichts gesendet. */
  nurAnsehen?: boolean
}

export default function MeinProfil({ branchen, start, status: startStatus, nurAnsehen }: Props) {
  const [profil, setProfil] = useState<ProfilEingabe>(start ?? LEERES_PROFIL)
  const [status, setStatus] = useState(startStatus)
  const [fehler, setFehler] = useState('')
  const [gespeichert, setGespeichert] = useState(false)
  const [laedt, setLaedt] = useState(false)
  const [beenden, setBeenden] = useState(false)

  async function sende(methode: 'PUT' | 'DELETE') {
    setFehler(''); setGespeichert(false)
    const luecke = methode === 'PUT' ? profilFehler(profil) : null
    if (luecke) return setFehler(luecke)
    if (nurAnsehen) {
      setBeenden(false)
      setGespeichert(methode === 'PUT')
      setStatus(methode === 'PUT' ? status ?? 'angemeldet' : null)
      return
    }
    setLaedt(true)
    try {
      const res = await fetch('/api/netzwerk', {
        method: methode,
        headers: { 'Content-Type': 'application/json' },
        body: methode === 'PUT' ? JSON.stringify(profil) : undefined,
      })
      const daten = await res.json()
      if (!res.ok) return setFehler(daten.error || 'Das hat nicht geklappt.')
      if (methode === 'PUT') {
        setStatus(daten.status); setGespeichert(true)
      } else {
        setStatus(null); setProfil(LEERES_PROFIL); setBeenden(false)
      }
    } catch {
      setFehler('Wir konnten dich nicht erreichen. Bitte prüf deine Verbindung.')
    } finally {
      setLaedt(false)
    }
  }

  return (
    <>
      {status && <p className={styles.hinweis} style={{ marginBottom: 24 }}>{STAND[status]}</p>}
      <form className={styles.box} onSubmit={e => { e.preventDefault(); sende('PUT') }}>
        <h2>{status ? 'Dein Profil' : 'Netzwerkmitglied werden'}</h2>
        <p className={styles.leise}>Je genauer dein Profil, desto besser passen die Gesuche.</p>
        <ProfilFelder
          wert={profil} onChange={p => { setProfil(p); setGespeichert(false) }} branchen={branchen}
          zustimmung="Easy B2B darf mir passende Gesuche per E-Mail schicken. Das kann ich jederzeit beenden."
        />
        {fehler && <p className={styles.fehler} role="alert">{fehler}</p>}
        {gespeichert && <p className={styles.erfolg} role="status">Gespeichert.</p>}
        <div className={styles.knoepfe}>
          <button className={styles.knopf} disabled={laedt}>{laedt ? 'Einen Moment …' : status ? 'Profil speichern' : 'Mitglied werden'}</button>
          {status && !beenden && <button type="button" className={styles.zweit} onClick={() => setBeenden(true)}>Mitgliedschaft beenden</button>}
        </div>
        {beenden && (
          <div className={styles.hinweis}>
            <p>Dein Profil wird gelöscht und du bekommst keine Gesuche mehr. Dein Konto bleibt bestehen.</p>
            <div className={styles.knoepfe} style={{ marginTop: 12 }}>
              <button type="button" className={styles.zweit} disabled={laedt} onClick={() => sende('DELETE')}>Ja, beenden</button>
              <button type="button" className={styles.zweit} onClick={() => setBeenden(false)}>Doch nicht</button>
            </div>
          </div>
        )}
      </form>
    </>
  )
}
