import { RichtungFlaggen } from '@/components/ui/Flagge'
import { REIFE_STUFEN } from '@/lib/content'
import { ANZEIGE_EXTRA } from '@/lib/beispielAnzeigen'
import { ALLE_BEISPIELE, type BeispielMitBranche } from '@/lib/ideen'
import { mitbringen } from '@/lib/mitbringen'
import styles from './Bereiche.module.css'

/** Ein erfundenes Beispiel, dargestellt wie eine fertige Suchanzeige (im Stil der Musteranzeige). */
export default function BeispielAnzeige({ b }: { b: BeispielMitBranche }) {
  const extra = ANZEIGE_EXTRA[ALLE_BEISPIELE.findIndex(x => x.slug === b.slug)]
  const index = b.branche.beispiele.findIndex(x => x.titel === b.titel)
  const punkte = mitbringen(b.branche.key, index)
  const fertig = punkte.filter(p => p[2] === 'f')
  const offen = punkte.filter(p => p[2] !== 'f')

  const reife = fertig.length >= 6 ? 'Startklar' : fertig.length >= 5 ? 'Gut vorbereitet' : fertig.length >= 4 ? 'Wir planen' : 'Wir schauen uns um'
  const reifeIndex = REIFE_STUFEN.indexOf(reife)
  const mitText = [punkte.find(p => p[0] === 'helfen'), punkte.find(p => p[0] === 'liefern')]
    .filter(Boolean)
    .map(p => p![1])
    .join('. ')
  const begruendung =
    offen.length === 0
      ? 'Alles Wichtige steht. Wir können sofort loslegen.'
      : `${fertig[0]?.[1] ?? 'Das Wichtigste steht'}. Noch in Arbeit: ${offen.map(p => p[1]).join(', ')}.`

  return (
    <article className={styles.anzeige} aria-label="Beispielgesuch, erfunden">
      <div className={styles.anzeigeChips}>
        <span className={styles.chipFiktiv}>Beispielgesuch · erfunden</span>
        {extra && (
          <span className={styles.chip}>
            <RichtungFlaggen richtung={extra.richtung} /> {extra.richtung}
          </span>
        )}
        <span className={styles.chip}>Anonym</span>
      </div>

      <h1 className={styles.anzeigeTitel}>{b.titel}</h1>

      {extra && (
        <dl className={styles.eckdaten}>
          <div>
            <dt>Gesucht</dt>
            <dd>{extra.gesucht}</dd>
          </div>
          <div>
            <dt>Region</dt>
            <dd>{extra.region}</dd>
          </div>
          <div>
            <dt>Zeitrahmen</dt>
            <dd>{extra.zeitrahmen}</dd>
          </div>
        </dl>
      )}

      <div className={styles.abschnitte}>
        <div>
          <strong>Wen wir suchen</strong>
          <p>
            {b.wen} {b.ziel}
          </p>
        </div>
        <div>
          <strong>Was wir mitbringen</strong>
          <p>{mitText}.</p>
        </div>
        <div>
          <strong>Wer dahintersteht</strong>
          <p>{b.wer}</p>
        </div>
      </div>

      <div className={styles.anzeigeFuss}>
        <div>
          <span className={styles.monoLabel}>Selbsteinschätzung</span>
          <ol className={styles.barometer} aria-label={`Selbsteinschätzung: ${reife}`}>
            {REIFE_STUFEN.map((s, i) => (
              <li key={s} className={i <= reifeIndex ? styles.barAn : ''} title={s} />
            ))}
          </ol>
          <strong>{reife}</strong>
          <p>„{begruendung}“</p>
        </div>
        <div className={styles.geprueft}>
          <strong>✓ Von Easy B2B geprüft</strong>
          <p>So sähe es bei einem echten Gesuch aus: vor der Veröffentlichung gelesen, nachgefragt und das Unternehmen persönlich erreicht.</p>
        </div>
      </div>
    </article>
  )
}
