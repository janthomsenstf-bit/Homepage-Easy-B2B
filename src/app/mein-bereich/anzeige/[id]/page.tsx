'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import styles from './editor.module.css'
import KiPruefen from '@/components/gesuch/KiPruefen'
import { KategorieWahl } from '@/components/fragen/GesuchFragen'
import FragenSchritte, { FragenUebersicht, type Schritt } from '@/components/fragen/FragenSchritte'
import { alsSchritte, gesuchPunkte } from '@/components/fragen/gesuchPunkte'
import type { KiFrageErgebnis } from '@/lib/kiPruefungTypen'
import { findeKategorie, fragenAnSuchende, istBeantwortet, leseFragebogen } from '@/lib/kategorien'
import {
  STATUS_LABEL, STATUS_FARBE, STATUS_ERKLAERUNG,
  brancheGewaehlt, istBearbeitbar, type PflichtFeld,
} from '@/lib/anzeigen'

type Branche = { id: string; name: string }

type Formular = {
  firmenname: string
  standort: string
  website: string
  brancheId: string
  gesuchteBranche: string
  richtung: string
  art: string
  ziel: string
  beschreibung: string
  motivation: string
  mustHaves: string
  niceToHaves: string
  reifegrad: string
  ansprechpartner: string
  email: string
  telefon: string
  antwortAufRueckfragen: string
  kategorie: string
  antworten: Record<string, string>
}

const LEER: Formular = {
  firmenname: '', standort: '', website: '', brancheId: '', gesuchteBranche: '',
  richtung: 'dk_de', art: 'vertrieb', ziel: '', beschreibung: '', motivation: '',
  mustHaves: '', niceToHaves: '', reifegrad: 'bereit',
  ansprechpartner: '', email: '', telefon: '', antwortAufRueckfragen: '',
  kategorie: '', antworten: {},
}

/** Zustand der Sicherung, sichtbar in der Leiste unten. */
type Sicherung = { art: 'ruhe' | 'offen' | 'laeuft' | 'fertig' | 'fehler'; text: string }

/** Auf welcher Seite eine Pflichtangabe steht. Fragen haben ihre eigene. */
const schrittFuer = (key: string) =>
  ['firmenname', 'standort', 'brancheId', 'richtung'].includes(key) ? 'firma'
    : ['ansprechpartner', 'email'].includes(key) ? 'kontakt'
      : key

/** Wo es beim Öffnen weitergeht: bei der ersten offenen Frage, sonst in der Übersicht. */
function startSchritt(form: Formular, status: string): string {
  if (status === 'rueckfragen_offen') return 'antwort'
  if (status !== 'entwurf') return 'fertig'
  const kategorie = findeKategorie(form.kategorie)
  if (!kategorie) return 'kategorie'
  if (!istBeantwortet(form.ziel)) return 'ziel'
  if (!istBeantwortet(form.beschreibung)) return 'beschreibung'
  if (!istBeantwortet(form.mustHaves)) return 'mustHaves'
  const { gemeinsam, speziell } = fragenAnSuchende(kategorie, form.antworten)
  return [...gemeinsam, ...speziell].find(f => !istBeantwortet(form.antworten[f.key]))?.key ?? 'fertig'
}

const AUTOMATISCH_NACH_MS = 1500
const ERNEUT_NACH_MS = 10000

function alsDaten(form: Formular) {
  return JSON.stringify({
    ...form,
    persoenlicherTouch: form.motivation,
    fragebogen: form.kategorie ? { kategorie: form.kategorie, antworten: form.antworten } : undefined,
  })
}

export default function AnzeigeEditorPage({ params }: { params: { id: string } }) {
  const router = useRouter()

  const [form, setForm] = useState<Formular>(LEER)
  const [status, setStatus] = useState('entwurf')
  const [rueckfragen, setRueckfragen] = useState<string | null>(null)
  const [kiGestuetzt, setKiGestuetzt] = useState(false)
  const [branchen, setBranchen] = useState<Branche[]>([])

  const [laedt, setLaedt] = useState(true)
  const [sicherung, setSicherung] = useState<Sicherung>({ art: 'ruhe', text: 'Deine Eingaben werden automatisch gespeichert.' })
  const [schritt, setSchritt] = useState('kategorie')
  const [reichtEin, setReichtEin] = useState(false)
  const [fehler, setFehler] = useState('')
  const [fehlendeFelder, setFehlendeFelder] = useState<PflichtFeld[]>([])
  const [hatteMotivation, setHatteMotivation] = useState(false)

  const bearbeitbar = istBearbeitbar(status)
  const kategorie = findeKategorie(form.kategorie)
  // Ältere Gesuche ohne Kategorie zeigen ihre bisherigen Angaben weiter.
  const zeigeFragen = Boolean(kategorie) || status !== 'entwurf'

  // Der jeweils neueste Stand, damit beim Speichern nichts Getipptes verloren geht.
  const aktuell = useRef<Formular>(LEER)
  const version = useRef(0)
  const gesichert = useRef(0)
  const zeit = useRef<ReturnType<typeof setTimeout>>()
  const laufend = useRef<Promise<boolean>>(Promise.resolve(true))
  const beendet = useRef(false)

  // ── Laden ──
  useEffect(() => {
    Promise.all([
      fetch(`/api/meine-anzeigen/${params.id}`).then(r => r.ok ? r.json() : Promise.reject()),
      fetch('/api/branchen').then(r => r.ok ? r.json() : []),
    ])
      .then(([a, b]) => {
        setBranchen(b)
        setStatus(a.status)
        setRueckfragen(a.rueckfragen)
        setKiGestuetzt(Boolean(a.rueckfragenKiGestuetzt))
        setHatteMotivation(Boolean(a.motivation?.trim()))
        const fragebogen = leseFragebogen(a.vorbereitung)
        const geladen: Formular = {
          firmenname: a.firmenname ?? '',
          standort: a.standort ?? '',
          website: a.website ?? '',
          brancheId: brancheGewaehlt(a) ? a.brancheId ?? '' : '',
          gesuchteBranche: a.gesuchteBranche ?? '',
          richtung: a.richtung ?? 'dk_de',
          art: a.art ?? 'vertrieb',
          ziel: a.ziel ?? '',
          beschreibung: a.beschreibung ?? '',
          motivation: a.motivation ?? '',
          mustHaves: a.mustHaves ?? '',
          niceToHaves: a.niceToHaves ?? '',
          reifegrad: a.reifegrad ?? 'bereit',
          ansprechpartner: a.ansprechpartner ?? '',
          email: a.email ?? '',
          telefon: a.telefon ?? '',
          antwortAufRueckfragen: a.antwortAufRueckfragen ?? '',
          kategorie: fragebogen?.kategorie ?? '',
          antworten: fragebogen?.antworten ?? {},
        }
        aktuell.current = geladen
        setForm(geladen)
        setSchritt(startSchritt(geladen, a.status))
      })
      .catch(() => setFehler('Dieses Gesuch konnte nicht geladen werden.'))
      .finally(() => setLaedt(false))
  }, [params.id])

  // ── Speichern ──
  const senden = useCallback(async (): Promise<boolean> => {
    clearTimeout(zeit.current)
    const stand = version.current
    setSicherung({ art: 'laeuft', text: 'Wird gespeichert …' })
    const gescheitert = (text: string, erneut: boolean) => {
      setSicherung({ art: 'fehler', text })
      if (erneut && !beendet.current) zeit.current = setTimeout(() => { void speichern() }, ERNEUT_NACH_MS)
      return false
    }
    try {
      const res = await fetch(`/api/meine-anzeigen/${params.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: alsDaten(aktuell.current),
      })
      if (res.status === 401) {
        return gescheitert('Nicht gespeichert: Du bist abgemeldet. Melde dich in einem neuen Tab an und klick dann hier auf „Zwischenspeichern“.', false)
      }
      if (!res.ok) {
        const d = await res.json().catch(() => ({}))
        return gescheitert(`Nicht gespeichert: ${d.error || 'Das hat leider nicht geklappt.'}`, res.status >= 500)
      }
      gesichert.current = stand
      if (version.current === stand) {
        const uhr = new Date().toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' })
        setSicherung({ art: 'fertig', text: `Gespeichert um ${uhr} Uhr` })
      }
      return true
    } catch {
      return gescheitert('Nicht gespeichert: Keine Verbindung. Wir versuchen es gleich noch einmal.', true)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [params.id])

  // Immer nacheinander, damit ein älterer Stand nie einen neueren überschreibt.
  const speichern = useCallback((): Promise<boolean> => {
    laufend.current = laufend.current.then(senden)
    return laufend.current
  }, [senden])

  const aendern = (teil: (f: Formular) => Partial<Formular>) => {
    aktuell.current = { ...aktuell.current, ...teil(aktuell.current) }
    setForm(aktuell.current)
    version.current += 1
    setSicherung({ art: 'offen', text: 'Wird gleich gespeichert …' })
    clearTimeout(zeit.current)
    zeit.current = setTimeout(() => { void speichern() }, AUTOMATISCH_NACH_MS)
  }

  // Beim Verlassen der Seite den letzten Stand noch mitgeben.
  useEffect(() => {
    beendet.current = false
    const nachreichen = () => {
      if (beendet.current || version.current === gesichert.current) return
      void fetch(`/api/meine-anzeigen/${params.id}`, {
        method: 'PATCH', keepalive: true,
        headers: { 'Content-Type': 'application/json' }, body: alsDaten(aktuell.current),
      }).catch(() => {})
    }
    window.addEventListener('pagehide', nachreichen)
    return () => {
      window.removeEventListener('pagehide', nachreichen)
      clearTimeout(zeit.current)
      nachreichen()
      beendet.current = true
    }
  }, [params.id])

  // Nur wenn das Speichern gerade scheitert, fragt der Browser vor dem Schließen nach.
  useEffect(() => {
    if (sicherung.art !== 'fehler') return
    const warnen = (e: BeforeUnloadEvent) => { e.preventDefault() }
    window.addEventListener('beforeunload', warnen)
    return () => window.removeEventListener('beforeunload', warnen)
  }, [sicherung.art])

  const antworten = (key: string, wert: string) =>
    aendern(f => ({ antworten: { ...f.antworten, [key]: wert } }))

  // Ein Klick auf die Kategorie führt gleich zur ersten offenen Frage.
  const kategorieWaehlen = (key: string) => {
    aendern(f => ({ kategorie: key, art: findeKategorie(key)?.art ?? f.art }))
    setSchritt(startSchritt(aktuell.current, 'entwurf'))
  }

  const wechseln = (key: string) => {
    setSchritt(key)
    if (version.current !== gesichert.current) void speichern()
  }

  const setzen = (key: Exclude<keyof Formular, 'antworten'>) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const wert = e.target.value
    aendern(() => ({ [key]: wert }))
  }

  /** Alles, was die KI über das Gesuch erfährt. Firmenname und Kontaktdaten gehören nicht dazu. */
  const fuerKi = {
    art: form.art, richtung: form.richtung, ziel: form.ziel,
    beschreibung: form.beschreibung, motivation: form.motivation,
    mustHaves: form.mustHaves, niceToHaves: form.niceToHaves, reifegrad: form.reifegrad,
    fragebogen: kategorie ? { kategorie: kategorie.key, antworten: form.antworten } : null,
  }

  async function antwortPruefen(frage: string, antwort: string): Promise<KiFrageErgebnis> {
    const res = await fetch(`/api/meine-anzeigen/${params.id}/ki-frage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...fuerKi, frage, antwort }),
    }).catch(() => { throw new Error('Wir konnten dich nicht erreichen. Bitte prüf deine Verbindung.') })
    const d = await res.json().catch(() => ({}))
    if (!res.ok) throw new Error(d.error || 'Die KI-Prüfung hat gerade nicht geklappt.')
    return d
  }

  async function zurueck(e: React.MouseEvent) {
    if (version.current === gesichert.current || e.metaKey || e.ctrlKey) return
    e.preventDefault()
    if (await speichern()) router.push('/mein-bereich')
  }

  async function einreichen() {
    setReichtEin(true)
    setFehler('')
    setFehlendeFelder([])

    // Erst speichern, dann einreichen — sonst geht der letzte Tippstand verloren.
    const ok = await speichern()
    if (!ok) { setReichtEin(false); return }

    try {
      const res = await fetch(`/api/meine-anzeigen/${params.id}/einreichen`, { method: 'POST' })
      const daten = await res.json()
      if (!res.ok) {
        setFehler(daten.error || 'Das Gesuch konnte nicht eingereicht werden.')
        if (Array.isArray(daten.fehlend)) setFehlendeFelder(daten.fehlend)
        setReichtEin(false)
        window.scrollTo({ top: 0 })
        return
      }
      beendet.current = true
      clearTimeout(zeit.current)
      router.push('/mein-bereich')
      router.refresh()
    } catch {
      setFehler('Wir konnten dich nicht erreichen. Bitte prüf deine Verbindung.')
      setReichtEin(false)
    }
  }

  async function loeschen() {
    if (!confirm('Diesen Entwurf wirklich löschen? Das lässt sich nicht rückgängig machen.')) return
    try {
      const res = await fetch(`/api/meine-anzeigen/${params.id}`, { method: 'DELETE' })
      if (!res.ok) {
        const d = await res.json()
        setFehler(d.error || 'Der Entwurf konnte nicht gelöscht werden.')
        return
      }
      beendet.current = true
      clearTimeout(zeit.current)
      router.push('/mein-bereich')
      router.refresh()
    } catch {
      setFehler('Wir konnten dich nicht erreichen. Bitte prüf deine Verbindung.')
    }
  }

  // Was inzwischen beantwortet ist, verschwindet aus der Liste der fehlenden Angaben.
  const nochOffen = fehlendeFelder.filter(f => {
    const wert = f.key in form ? form[f.key as keyof Formular] : form.antworten[f.key]
    return typeof wert !== 'string' || !istBeantwortet(wert)
  })
  const alleNachgetragen = fehlendeFelder.length > 0 && nochOffen.length === 0

  if (laedt) {
    return <div className={styles.seite}><div className={styles.laden}>Gesuch wird geladen …</div></div>
  }

  const punkte = gesuchPunkte({
    werte: form, deaktiviert: !bearbeitbar, onAntwort: antworten,
    onFeld: (feld, wert) => aendern(() => ({ [feld]: wert })),
    kiPruefen: antwortPruefen,
    zusatz: hatteMotivation && (
      <div className={styles.feld} style={{ marginTop: 16 }}>
        <label className={styles.label} htmlFor="motivation">
          Warum jetzt? <span className={styles.optional}>(freiwillig)</span>
        </label>
        <textarea
          id="motivation" className={styles.textarea} value={form.motivation}
          onChange={setzen('motivation')} disabled={!bearbeitbar} style={{ minHeight: '80px' }}
        />
      </div>
    ),
  })
  const offeneFragen = punkte.filter(p => !p.beantwortet).length

  const schritte: Schritt[] = [
    ...(status === 'rueckfragen_offen' ? [{
      key: 'antwort', titel: 'Deine Antwort auf unsere Rückfragen', zeile: 'Rückfragen',
      inhalt: (
        <>
          {rueckfragen && (
            <div className={styles.rueckfragenBox}>
              <div className={styles.rueckfragenTitel}>Unsere Rückfragen an dich</div>
              <div className={styles.rueckfragenText}>{rueckfragen}</div>
              {kiGestuetzt && (
                <div className={styles.kiHinweis}>
                  Diese Rückfragen wurden KI-gestützt vorbereitet und von uns persönlich geprüft,
                  bevor wir sie dir geschickt haben.
                </div>
              )}
            </div>
          )}
          <textarea
            className={styles.textarea} value={form.antwortAufRueckfragen} aria-label="Deine Antwort"
            onChange={setzen('antwortAufRueckfragen')} placeholder="Deine Antwort …"
          />
        </>
      ),
    }] : []),
    {
      key: 'kategorie', titel: 'Welche Partnerschaft suchst du?',
      zeile: 'Bei Easy B2B geht es um Zusammenarbeit, nicht um den direkten Verkauf.',
      ohneWeiter: !zeigeFragen,
      inhalt: <KategorieWahl wert={form.kategorie} onWahl={kategorieWaehlen} deaktiviert={!bearbeitbar} />,
    },
    ...(zeigeFragen ? [
      ...alsSchritte(punkte),
      {
        key: 'firma', titel: 'Dein Unternehmen', zeile: 'Fast geschafft. Das brauchen wir noch von dir.',
        inhalt: (
          <>
            <div className={styles.reihe}>
              <div className={styles.feld}>
                <label className={styles.label} htmlFor="firmenname">Firmenname</label>
                <input id="firmenname" className={styles.input} value={form.firmenname}
                  onChange={setzen('firmenname')} disabled={!bearbeitbar} />
              </div>
              <div className={styles.feld}>
                <label className={styles.label} htmlFor="standort">Standort</label>
                <input id="standort" className={styles.input} value={form.standort}
                  onChange={setzen('standort')} disabled={!bearbeitbar}
                  placeholder="Flensburg" />
              </div>
            </div>

            <div className={styles.reihe}>
              <div className={styles.feld}>
                <label className={styles.label} htmlFor="brancheId">Deine Branche</label>
                <select id="brancheId" className={styles.select} value={form.brancheId}
                  onChange={setzen('brancheId')} disabled={!bearbeitbar}>
                  <option value="">Bitte wählen …</option>
                  {branchen.map(b => <option key={b.id} value={b.id}>{b.name}</option>)}
                </select>
              </div>
              <div className={styles.feld}>
                <label className={styles.label} htmlFor="website">
                  Website <span className={styles.optional}>(optional)</span>
                </label>
                <input id="website" className={styles.input} value={form.website}
                  onChange={setzen('website')} disabled={!bearbeitbar}
                  placeholder="www.ihre-firma.de" />
              </div>
            </div>

            <div className={styles.reihe}>
              <div className={styles.feld}>
                <label className={styles.label} htmlFor="richtung">Wo suchst du?</label>
                <select id="richtung" className={styles.select} value={form.richtung}
                  onChange={setzen('richtung')} disabled={!bearbeitbar}>
                  <option value="dk_de">Ich bin in Dänemark und suche in Deutschland</option>
                  <option value="de_dk">Ich bin in Deutschland und suche in Dänemark</option>
                </select>
              </div>
              <div className={styles.feld}>
                <label className={styles.label} htmlFor="reifegrad">Wie weit seid ihr, ganz ehrlich?</label>
                <select id="reifegrad" className={styles.select} value={form.reifegrad}
                  onChange={setzen('reifegrad')} disabled={!bearbeitbar}>
                  <option value="idee">Idee — ich sondiere gerade</option>
                  <option value="konzept">Konzept — der Plan steht grob</option>
                  <option value="bereit">Bereit — ich kann loslegen</option>
                  <option value="sofort">Sofort — ich warte nur noch auf den Partner</option>
                </select>
              </div>
            </div>
          </>
        ),
      },
      {
        key: 'kontakt', titel: 'Dein Kontakt',
        zeile: 'Diese Daten sehen Interessenten erst, wenn beide Seiten dem Kontakt zugestimmt haben.',
        inhalt: (
          <>
            <div className={styles.reihe}>
              <div className={styles.feld}>
                <label className={styles.label} htmlFor="ansprechpartner">Ansprechpartner</label>
                <input id="ansprechpartner" className={styles.input} value={form.ansprechpartner}
                  onChange={setzen('ansprechpartner')} disabled={!bearbeitbar} />
              </div>
              <div className={styles.feld}>
                <label className={styles.label} htmlFor="email">E-Mail</label>
                <input id="email" type="email" className={styles.input} value={form.email}
                  onChange={setzen('email')} disabled={!bearbeitbar} />
              </div>
            </div>

            <div className={styles.feld}>
              <label className={styles.label} htmlFor="telefon">
                Telefon <span className={styles.optional}>(optional)</span>
              </label>
              <input id="telefon" type="tel" className={styles.input} value={form.telefon}
                onChange={setzen('telefon')} disabled={!bearbeitbar} />
            </div>
          </>
        ),
      },
      {
        key: 'fertig', titel: 'Dein Gesuch im Überblick',
        zeile: offeneFragen === 0 ? 'Alle Fragen sind beantwortet.' : offeneFragen === 1 ? 'Eine Frage ist noch offen.' : `${offeneFragen} Fragen sind noch offen.`,
        inhalt: (
          <>
            <FragenUebersicht punkte={punkte} onZeigen={setSchritt} />
            {bearbeitbar && (
              <>
                <KiPruefen
                  anzeigeId={params.id}
                  entwurf={fuerKi}
                  onUebernehmen={(feld, text) => aendern(() => ({ [feld]: text }))}
                />
                <div className={styles.abschluss}>
                  <button type="button" className={styles.einreichen} onClick={einreichen} disabled={reichtEin}>
                    {reichtEin ? 'Wird eingereicht …' : 'Zur Prüfung einreichen'}
                  </button>
                  {status === 'entwurf' && (
                    <button type="button" className={styles.loeschen} onClick={loeschen} disabled={reichtEin}>
                      Entwurf löschen
                    </button>
                  )}
                </div>
              </>
            )}
          </>
        ),
      },
    ] : []),
  ]

  return (
    <div className={styles.seite}>
      <div className={styles.inner}>

        <div className={styles.kopf}>
          <Link href="/mein-bereich" className={styles.zurueck} onClick={zurueck}>Meine Gesuche</Link>
          <h1 className={styles.titel}>{form.ziel.trim() || 'Neues Gesuch'}</h1>
          <span className={styles.statusPille} style={{ background: STATUS_FARBE[status] || '#a0aec0' }}>
            {STATUS_LABEL[status] || status}
          </span>
        </div>

        {!bearbeitbar && (
          <div className={styles.statusBox}>{STATUS_ERKLAERUNG[status]}</div>
        )}

        {fehler && !alleNachgetragen && (fehlendeFelder.length === 0 || schritt === 'fertig') && (
          <div className={styles.fehler}>
            {fehler}
            {nochOffen.length > 0 && (
              <ul>
                {nochOffen.map(f => (
                  <li key={f.key}>
                    <button type="button" className={styles.zurFrage} onClick={() => setSchritt(schrittFuer(f.key))}>
                      {f.hinweis}
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}

        <FragenSchritte
          schritte={schritte} aktiv={schritt} setAktiv={wechseln}
          aktionen={schritt !== 'kategorie' && (
            <>
              {bearbeitbar && (
                <button type="button" className={styles.speichern} onClick={() => { void speichern() }} disabled={reichtEin}>
                  Zwischenspeichern
                </button>
              )}
              {zeigeFragen && schritt !== 'fertig' && (
                <button type="button" className={styles.zurFrage} onClick={() => wechseln('fertig')}>Zur Übersicht</button>
              )}
            </>
          )}
          status={bearbeitbar && (
            <p className={`${styles.sicherung} ${sicherung.art === 'fehler' ? styles.sicherungFehler : ''}`} role="status">
              {sicherung.art === 'fertig' && <span aria-hidden="true">✓ </span>}{sicherung.text}
            </p>
          )}
        />
      </div>
    </div>
  )
}
