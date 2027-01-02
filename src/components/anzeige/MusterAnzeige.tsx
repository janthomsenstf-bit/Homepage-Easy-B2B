import { Flagge } from '@/components/ui/Flagge'
import Icon from '@/components/ui/Icon'
import DeutschlandKarte from './DeutschlandKarte'
import { MUSTER as m } from '@/lib/musteranzeige'
import s from './MusterAnzeige.module.css'

function Haken() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className={s.haken} aria-hidden="true">
      <path d="M5 12.5l4 4L19 7" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function Pfeil() {
  return (
    <svg width="22" height="14" viewBox="0 0 24 14" fill="none" className={s.pfeil} aria-hidden="true">
      <path d="M2 7h18m0 0l-5-5m5 5l-5 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function Aufgaben({ liste }: { liste: { kurz: string; text: string }[] }) {
  return <ul className={s.aufgaben}>{liste.map(x => <li key={x.kurz}><strong>{x.kurz}:</strong> {x.text}</li>)}</ul>
}

/**
 * Die vollständig ausgefüllte Musteranzeige: dunkler Kopf, Text links, Fakten rechts.
 * „erklaert“: für die Startseite, mit Nummern zu den Erklärungen (MUSTER_ERKLAERUNGEN) und tieferen Überschriften.
 */
export default function MusterAnzeige({ erklaert = false }: { erklaert?: boolean }) {
  const Titel = erklaert ? 'h3' : 'h1'
  const Abschnitt = erklaert ? 'h4' : 'h2'
  const Unter = erklaert ? 'h5' : 'h3'
  const nr = (n: number) => (erklaert ? <span className={s.nr} aria-label={`Erklärung ${n}`}>{n}</span> : null)
  return (
    <article className={s.karte} aria-label="Musteranzeige, erfunden">
      <header className={s.kopf}>
        <div className={s.kopfZeile}>
          <span className={s.beispiel}>Beispiel · erfunden</span>
          <span className={s.rechts}>
          <span className={s.chip}>✓ Von Easy B2B geprüft {nr(2)}</span>
          <span className={s.chip}>
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <rect x="5" y="11" width="14" height="9" rx="2" stroke="currentColor" strokeWidth="1.8" />
              <path d="M8 11V8a4 4 0 018 0v3" stroke="currentColor" strokeWidth="1.8" />
            </svg>
            Anonym {nr(3)}
          </span>
          </span>
        </div>
        <div className={s.kopfRaster}>
        <div>
        <Titel className={s.titel}>{m.titel} {nr(1)}</Titel>
        <p className={s.richtung}>
          <Flagge land="dk" hoehe={15} /><Pfeil /><Flagge land="de" hoehe={15} /> {m.richtungLang}
        </p>
        <div className={s.chips}>
          {m.chips.map(c => <span key={c} className={s.chip}>{c}</span>)}
          <span className={s.chipGold}>aktiv bis {m.aktivBis}</span>
        </div>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/szenen/lebensmittel-1.svg" alt="Zeichnung: links eine Räucherei, rechts ein Feinkost-Großhandel" className={s.szene} loading="lazy" />
        </div>
      </header>

      <div className={s.inhalt}>
        <div className={s.haupt}>
          <section>
            <Abschnitt className={s.abschnitt}>Wer wir sind {nr(4)}</Abschnitt>
            {m.werWirSind.map(t => <p key={t}>{t}</p>)}
          </section>

          <section>
            <Abschnitt className={s.abschnitt}>Was bei uns aus dem Ofen und ins Glas kommt</Abschnitt>
            <ul className={s.produkte}>
              {m.produkte.map(x => (
                <li key={x.titel}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={x.bild} alt={x.alt} width={400} height={300} loading="lazy" />
                  <div><Unter className={s.unter}>{x.titel}</Unter><p>{x.text}</p></div>
                </li>
              ))}
            </ul>
          </section>

          <section>
            <Abschnitt className={s.abschnitt}>Warum Deutschland, und warum jetzt?</Abschnitt>
            <p>{m.anlass.vorher}</p>
            <p className={s.zitat}>{m.anlass.zitat}</p>
            <p>{m.anlass.nachher}</p>
          </section>

          <section>
            <Abschnitt className={s.abschnitt}>Was wir schon getan haben</Abschnitt>
            <p>{m.vorarbeitIntro}</p>
            <ul className={s.zahlen}>{m.vorarbeit.map(x => <li key={x.text}><strong>{x.zahl}</strong> {x.text}</li>)}</ul>
            <div className={s.gelernt}><Unter className={s.unter}>{m.gelerntTitel}</Unter><Aufgaben liste={m.gelernt} /></div>
          </section>

          <section>
            <Abschnitt className={s.abschnitt}>Wen wir suchen {nr(5)}</Abschnitt>
            <p>{m.wenIntro}</p>
            <ul className={s.kacheln}>{m.wen.map(x => <li key={x.text}><span className={s.iconRund}><Icon name={x.icon} /></span>{x.text}</li>)}</ul>
            <p className={s.zwischen}>{m.mussIntro}</p>
            <ul className={s.liste}>{m.muss.map(t => <li key={t}><Haken />{t}</li>)}</ul>
          </section>

          <section>
            <Abschnitt className={s.abschnitt}>Was wir gemeinsam erreichen wollen</Abschnitt>
            <p>{m.ziel}</p>
          </section>

          <section>
            <Abschnitt className={s.abschnitt}>Wer was übernimmt</Abschnitt>
            <div className={s.zwei}>
              <div><Unter className={s.unter}>Du</Unter><Aufgaben liste={m.du} /></div>
              <div><Unter className={s.unter}>Wir</Unter><Aufgaben liste={m.wir} /></div>
              <div className={s.breit}><Unter className={s.unter}>Das entscheiden wir gemeinsam</Unter><Aufgaben liste={m.gemeinsam} /></div>
            </div>
          </section>

          <section>
            <Abschnitt className={s.abschnitt}>Eine Zusammenarbeit mit uns bedeutet {nr(6)}</Abschnitt>
            <ul className={`${s.liste} ${s.listeZwei}`}>{m.bedeutet.map(x => <li key={x.text}><span className={s.iconGold}><Icon name={x.icon} /></span>{x.text}</li>)}</ul>
          </section>

          <section>
            <Abschnitt className={s.abschnitt}>Wie lernen wir uns kennen?</Abschnitt>
            <p>{m.menschenIntro}</p>
            <ul className={s.menschen}>
              {m.menschen.map(x => <li key={x.titel}><div className={s.iconRund}><Icon name={x.icon} /></div><Unter className={s.unter}>{x.titel}</Unter><p>{x.text}</p></li>)}
            </ul>
            <ul className={s.kontakt}>
              {m.kontakt.map(x => <li key={x.titel}><span className={s.iconGold}><Icon name={x.icon} /></span><div><strong>{x.titel}</strong>{x.text}</div></li>)}
            </ul>
            <p className={s.schluss}>{m.menschenSchluss}</p>
          </section>

          <section className={s.anmerkung}>
            <Abschnitt className={s.abschnitt}>Persönliche Anmerkung</Abschnitt>
            <p>{m.anmerkung}</p>
          </section>
        </div>

        <aside className={s.seite}>
          <div className={s.fakt}>
            <Abschnitt className={s.abschnitt}>Selbsteinschätzung {nr(7)}</Abschnitt>
            <p className={s.klein}>Eigene Angabe des Unternehmens, keine Bewertung durch Easy B2B.</p>
            <p className={s.wert}><span>{m.reifeLabel}</span><strong>{m.reife}/10</strong></p>
            <div className={s.balken} aria-hidden="true"><div style={{ width: `${m.reife * 10}%` }} /></div>
            <ul className={s.status}>
              {m.fertig.map(t => <li key={t}><Haken />{t}</li>)}
              {m.offen.map(t => <li key={t} className={s.offen}><span aria-hidden="true" />{t} (in Arbeit)</li>)}
            </ul>
            <dl className={s.skala}>
              {m.skala.map(x => <div key={x.n}><dt>{x.n}</dt><dd>{x.t}</dd></div>)}
            </dl>
          </div>

          <div className={s.fakt}>
            <Abschnitt className={s.abschnitt}>Wo gesucht wird {nr(8)}</Abschnitt>
            <p className={s.stark}>{m.region}</p>
            <div className={s.karteRahmen}>
              <DeutschlandKarte laender={m.karte.laender} staedte={m.karte.staedte} />
            </div>
            <dl className={s.legende}>
              <div><dt><i className={s.farbeLand} />Ganzes Bundesland</dt><dd>Schleswig-Holstein, Hamburg</dd></div>
              <div><dt><i className={s.farbeStadt} />Nur Stadt und Umgebung</dt><dd>Bremen, Hannover</dd></div>
            </dl>
          </div>

          <div className={s.fakt}>
            <Abschnitt className={s.abschnitt}>Laufzeit der Anzeige</Abschnitt>
            <div className={s.laufzeit}>
              <div><span>Start</span><strong>{m.aktivAb}</strong></div>
              <Pfeil />
              <div><span>Ende</span><strong>{m.aktivBis}</strong></div>
            </div>
          </div>
        </aside>
      </div>

      <footer className={s.fuss}>
        <p><strong>Bist du genau die Person, die hier gesucht wird?</strong> Dann schreib uns kurz, warum du gut passt und was du beitragen kannst. Wir bringen euch zusammen, sobald beide Ja sagen.</p>
        {/* Im Muster ohne Funktion: Auf eine erfundene Anzeige kann sich niemand melden. */}
        <span className={s.knopf}>Ich interessiere mich</span>
      </footer>
    </article>
  )
}
