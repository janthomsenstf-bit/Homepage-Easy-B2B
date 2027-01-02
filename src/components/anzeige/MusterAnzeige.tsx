import { Flagge } from '@/components/ui/Flagge'
import Icon from '@/components/ui/Icon'
import Tacho from './Tacho'
import LandKarte from './LandKarte'
import Zeitrahmen from './Zeitrahmen'
import { KATEGORIE_LOOK } from '@/lib/kategorieFarben'
import { findeKategorie } from '@/lib/kategorien'
import type { MusterDaten } from '@/lib/musteranzeigen'
import s from './MusterAnzeige.module.css'

const LAND = { dk: 'Dänemark', de: 'Deutschland' }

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
export default function MusterAnzeige({ m, erklaert = false }: { m: MusterDaten; erklaert?: boolean }) {
  const Titel = erklaert ? 'h3' : 'h1'
  const Abschnitt = erklaert ? 'h4' : 'h2'
  const Unter = erklaert ? 'h5' : 'h3'
  const geklaert = m.hitze.punkte.filter(x => !x.offen).length
  const nr = (n: number) => (erklaert ? <span className={s.nr} aria-label={`Erklärung ${n}`}>{n}</span> : null)
  return (
    <article className={s.karte} aria-label="Musteranzeige, erfunden">
      <p className={s.art} style={{ background: KATEGORIE_LOOK[m.kategorie].farbe }}>
        <Icon name={KATEGORIE_LOOK[m.kategorie].icon} groesse={28} />
        <strong>{KATEGORIE_LOOK[m.kategorie].kurz}</strong><span>{findeKategorie(m.kategorie)?.zweck}</span>
      </p>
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
          <Flagge land={m.von} hoehe={15} /><Pfeil /><Flagge land={m.nach} hoehe={15} /> {LAND[m.von]} sucht in {LAND[m.nach]}
        </p>
        <div className={s.chips}>
          {m.chips.map(c => <span key={c} className={s.chip}>{c}</span>)}
          <span className={s.chipGold}>{m.zeitrahmen.bis ? `${m.zeitrahmen.ab.slice(0, 6)} bis ${m.zeitrahmen.bis}` : `Start ab ${m.zeitrahmen.ab}`}</span>
        </div>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={m.szene.bild} alt={m.szene.alt} className={s.szene} loading="lazy" />
        </div>
      </header>

      <div className={s.inhalt}>
        <div className={s.haupt}>
          <section>
            <Abschnitt className={s.abschnitt}>Wer wir sind {nr(4)}</Abschnitt>
            {m.werWirSind.map(t => <p key={t}>{t}</p>)}
          </section>

          <section>
            <Abschnitt className={s.abschnitt}>{m.bilderTitel}</Abschnitt>
            <ul className={s.produkte}>
              {m.bilder.map(x => (
                <li key={x.titel}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={x.bild} alt={x.alt} width={400} height={300} loading="lazy" />
                  <div><Unter className={s.unter}>{x.titel}</Unter><p>{x.text}</p></div>
                </li>
              ))}
            </ul>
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
            <Abschnitt className={s.abschnitt}>Wie heiß ist das Gesuch? {nr(7)}</Abschnitt>
            <Tacho wert={(geklaert / m.hitze.punkte.length) * 100} className={s.tacho} />
            <p className={s.hitze}>{m.hitze.label}</p>
            <Unter className={`${s.unter} ${s.teil}`}>Warum gerade jetzt?</Unter>
            <ul className={s.belege}>
              {m.hitze.jetzt.map(x => <li key={x.text}><span className={s.iconGold}><Icon name={x.icon} groesse={19} /></span>{x.text}</li>)}
            </ul>
            <Unter className={`${s.unter} ${s.teil}`}>So weit sind wir schon</Unter>
            <ul className={s.belege}>
              {m.hitze.punkte.map(x => (
                <li key={x.kurz}>{x.offen ? <i aria-hidden="true" /> : <Haken />}<span><strong>{x.kurz}</strong>{x.text}</span></li>
              ))}
            </ul>
          </div>

          <div className={s.fakt}>
            <Abschnitt className={s.abschnitt}>Wo gesucht wird {nr(8)}</Abschnitt>
            <p className={s.stark}>{m.region}</p>
            <div className={s.karteRahmen}>
              <LandKarte land={m.karte.land ?? m.nach} laender={m.karte.laender} staedte={m.karte.staedte} />
            </div>
            <dl className={s.legende}>
              {m.karte.laender.length > 0 && <div><dt><i className={s.farbeLand} />{m.nach === 'de' ? 'Ganzes Bundesland' : 'Ganze Region'}</dt><dd>{m.karte.laender.map(x => x.name).join(', ')}</dd></div>}
              {m.karte.staedte.length > 0 && <div><dt><i className={s.farbeStadt} />{m.karte.land ? 'Lieferort' : 'Nur Stadt und Umgebung'}</dt><dd>{m.karte.staedte.map(x => x.name).join(', ')}</dd></div>}
            </dl>
          </div>

          <div className={s.fakt}>
            <Abschnitt className={s.abschnitt}>{m.kategorie === 'einkauf' ? 'Wann geliefert werden soll' : m.zeitrahmen.bis ? 'Wann wir zusammenarbeiten' : 'Ab wann wir starten wollen'}</Abschnitt>
            <Zeitrahmen {...m.zeitrahmen} farbe={KATEGORIE_LOOK[m.kategorie].farbe} />
          </div>

          <p className={s.seit}><Icon name="uhr" groesse={17} />Anzeige auf dem Marktplatz {m.aufMarktplatz}</p>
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
