// Kleine, dezente Länderflaggen als SVG (ohne Emoji, überall gleich dargestellt).

type Land = 'de' | 'dk'

export function Flagge({ land, hoehe = 12 }: { land: Land; hoehe?: number }) {
  const breite = Math.round(hoehe * 1.4)
  const stil = { borderRadius: 2, boxShadow: '0 0 0 1px rgba(19,35,63,0.12)', flex: '0 0 auto', display: 'inline-block' }
  if (land === 'de') {
    return (
      <svg width={breite} height={hoehe} viewBox="0 0 5 3" style={stil} aria-label="Deutschland" role="img">
        <rect width="5" height="1" y="0" fill="#000000" />
        <rect width="5" height="1" y="1" fill="#DD0000" />
        <rect width="5" height="1" y="2" fill="#FFCE00" />
      </svg>
    )
  }
  return (
    <svg width={breite} height={hoehe} viewBox="0 0 37 28" style={stil} aria-label="Dänemark" role="img">
      <rect width="37" height="28" fill="#C8102E" />
      <rect x="12" width="4" height="28" fill="#FFFFFF" />
      <rect y="12" width="37" height="4" fill="#FFFFFF" />
    </svg>
  )
}

/** Zeigt eine Richtung wie „DK → DE“ als Flagge → Flagge; „beide Richtungen“ als DE ⟷ DK. */
export function RichtungFlaggen({ richtung, hoehe = 11 }: { richtung: string; hoehe?: number }) {
  const r = richtung.toUpperCase().replace(/\s/g, '')
  const wrap = { display: 'inline-flex', alignItems: 'center', gap: 5 } as const
  const pfeil = { fontSize: hoehe, lineHeight: 1, opacity: 0.7 }
  if (r.startsWith('DK→DE')) {
    return <span style={wrap} aria-label="Dänemark nach Deutschland"><Flagge land="dk" hoehe={hoehe} /><span style={pfeil}>→</span><Flagge land="de" hoehe={hoehe} /></span>
  }
  if (r.startsWith('DE→DK')) {
    return <span style={wrap} aria-label="Deutschland nach Dänemark"><Flagge land="de" hoehe={hoehe} /><span style={pfeil}>→</span><Flagge land="dk" hoehe={hoehe} /></span>
  }
  return <span style={wrap} aria-label="beide Richtungen"><Flagge land="de" hoehe={hoehe} /><span style={pfeil}>⟷</span><Flagge land="dk" hoehe={hoehe} /></span>
}
