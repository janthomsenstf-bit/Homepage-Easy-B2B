// Fragen je Kategorie für Suchende und Interessenten.
// Grundsatz (Jan, 30.12.2026): Bei Easy B2B werden Kooperationen gesucht. Produkte und
// Leistungen werden nicht direkt verkauft oder angeboten. Neue Fragen bitte daran messen.
//
// Die Antworten der Suchenden liegen in Anfrage.vorbereitung (Json) unter „fragebogen“.
// Beschreibung, Bedingungen und Überschrift bleiben in ihren eigenen Feldern.

export type Frage = { key: string; label: string; hilfe?: string; beispiel?: string }

export type KategorieKey =
  | 'vertrieb' | 'lieferung' | 'projekt' | 'service' | 'entwicklung' | 'bildung' | 'anderes'

export type Kategorie = {
  key: KategorieKey
  titel: string
  zweck: string
  beispiel: string
  /** Passender Wert im bestehenden Datenbankfeld „art“. */
  art: 'vertrieb' | 'lieferant' | 'kooperation'
  suchend: Frage[]
  interessent: Frage[]
}

export type Fragebogen = { kategorie: KategorieKey; antworten: Record<string, string> }

export const ANTWORT_MAX = 1200
export const BEDINGUNGEN_MAX = 3

/** Für alle Kategorien gleich. „Welche Zusammenarbeit“ und die Bedingungen haben eigene Felder. */
export const GEMEINSAM_SUCHEND: Frage[] = [
  { key: 'wer', label: 'Wer seid ihr, und wen sucht ihr als Partner?', hilfe: 'Bitte ohne Firmennamen, dein Gesuch erscheint anonym.', beispiel: 'Wir sind eine kleine Brennerei und suchen eine Handelsvertretung mit Kontakten zu Bars.' },
  { key: 'erreichen', label: 'Was wollt ihr gemeinsam erreicht haben?', hilfe: 'Denk ein Jahr voraus. Gern mit einer Zahl.', beispiel: 'Mit 15 Bars arbeiten wir fest zusammen.' },
  { key: 'aufgaben', label: 'Welche Aufgaben übernimmt dein Partner, welche ihr?', beispiel: 'Der Partner öffnet Türen und besucht die Bars, wir schulen und liefern.' },
  { key: 'einsatz', label: 'Wie viel Zeit und Budget habt ihr eingeplant?', hilfe: 'Es reicht, ob ein Budget da ist. Den Betrag brauchst du nicht zu nennen.', beispiel: 'Ein Tag pro Woche, Budget für gemeinsame Abende ist eingeplant.' },
  { key: 'erreichbar', label: 'Wer ist für den Partner da, in welcher Sprache, und wie schnell?', hilfe: 'Nenn keine Namen, die Rolle genügt.', beispiel: 'Unsere Vertriebsleitung auf Deutsch und Englisch, Antwort innerhalb von zwei Tagen.' },
  { key: 'kennenlernen', label: 'Wie könnt ihr euch erst einmal kennenlernen?', beispiel: 'Ein Besuch bei uns im Betrieb, danach eine kleine Probephase.' },
  { key: 'beginn', label: 'Wann soll die Zusammenarbeit beginnen?', beispiel: 'Ab März 2027' },
]

/** Diese drei Antworten liegen in eigenen Datenbankfeldern. Sie stehen immer am Anfang. */
export const FELD_FRAGEN = {
  ziel: { key: 'ziel', label: 'Wie lautet dein Gesuch in einem Satz?', hilfe: 'Das erscheint als Überschrift auf dem Marktplatz.' },
  beschreibung: { key: 'beschreibung', label: 'Welche Zusammenarbeit wünschst du dir?' },
  mustHaves: { key: 'mustHaves', label: 'Was muss dein Partner unbedingt mitbringen?', hilfe: 'Höchstens drei Punkte. Jeder Interessent beantwortet sie einzeln.' },
} satisfies Record<string, Frage>

export const GEMEINSAM_INTERESSENT_VOR: Frage[] = [
  { key: 'reiz', label: 'Was reizt dich an dieser Zusammenarbeit?' },
  { key: 'einbringen', label: 'Wer bist du, und was bringst du ein?', hilfe: 'Zum Beispiel Erfahrung, Kontakte, Region oder Team.' },
  { key: 'erreichen', label: 'Was möchtest du gemeinsam erreicht haben?' },
  { key: 'aufgaben', label: 'Welche Aufgaben würdest du übernehmen, und was brauchst du dafür?' },
]

export const GEMEINSAM_INTERESSENT_NACH: Frage[] = [
  { key: 'zeit', label: 'Wie viel Zeit hast du dafür?' },
  { key: 'sprachen', label: 'In welchen Sprachen können wir reden?' },
  { key: 'schritt', label: 'Wie sähe euer erster gemeinsamer Schritt aus?' },
  { key: 'beginn', label: 'Ab wann bist du dabei, und was ist noch offen?' },
]

export const KATEGORIEN: Kategorie[] = [
  {
    key: 'vertrieb', titel: 'Vertriebspartnerschaft', zweck: 'Gemeinsam einen neuen Markt aufbauen',
    beispiel: 'Eine Gin-Brennerei und eine Handelsagentur', art: 'vertrieb',
    suchend: [
      { key: 'vertrieb_region', label: 'In welcher Region und bei welchen Kunden wollt ihr anfangen?' },
      { key: 'vertrieb_erfahrung', label: 'Welche Erfahrungen bringt ihr schon mit?' },
      { key: 'vertrieb_vorbereitet', label: 'Was habt ihr für die Zusammenarbeit vorbereitet?', hilfe: 'Zum Beispiel Zulassung, Preisliste und Material in der Landessprache. Schreib dazu, was fertig und was noch in Arbeit ist.' },
      { key: 'vertrieb_leisten', label: 'Was könnt ihr verlässlich leisten?', hilfe: 'Zum Beispiel Menge und Lieferzeit.' },
      { key: 'vertrieb_hilfe', label: 'Wie unterstützt ihr euren Partner?', hilfe: 'Zum Beispiel mit Mustern, Schulung oder gemeinsamen Terminen.' },
      { key: 'vertrieb_teilen', label: 'Wie teilt ihr Erlös und Gebiet fair auf?', hilfe: 'Das Modell genügt, Zahlen gehören ins Gespräch.' },
    ],
    interessent: [
      { key: 'vertrieb_kunden', label: 'Welche Kunden und welche Region bringst du mit?' },
      { key: 'vertrieb_aehnlich', label: 'Mit welchen ähnlichen Partnern arbeitest du schon zusammen?' },
      { key: 'vertrieb_passt', label: 'Passt die Aufteilung von Erlös und Gebiet für dich?' },
    ],
  },
  {
    key: 'lieferung', titel: 'Liefer- und Produktionspartnerschaft', zweck: 'Verlässlich zusammen beschaffen oder herstellen',
    beispiel: 'Ein Möbelhändler und eine Tischlerei', art: 'lieferant',
    suchend: [
      { key: 'lieferung_was', label: 'Was wollt ihr gemeinsam herstellen oder beschaffen?' },
      { key: 'lieferung_umfang', label: 'In welchem Umfang, und wie regelmäßig?' },
      { key: 'lieferung_nachweise', label: 'Welche Qualität und welche Nachweise sind nötig?' },
      { key: 'lieferung_bereit', label: 'Was stellt ihr bereit?', hilfe: 'Zum Beispiel Material, Zeichnungen oder Werkzeuge.' },
      { key: 'lieferung_planung', label: 'Wie plant ihr Mengen gemeinsam, und worauf kann sich der Partner verlassen?' },
      { key: 'lieferung_regeln', label: 'Wie geht ihr mit Preisänderungen und Reklamationen um?' },
    ],
    interessent: [
      { key: 'lieferung_kapazitaet', label: 'Welche Fähigkeiten und freien Kapazitäten bringst du ein?' },
      { key: 'lieferung_habe', label: 'Welche Nachweise hast du schon?' },
      { key: 'lieferung_brauche', label: 'Was brauchst du, um verlässlich planen zu können?' },
    ],
  },
  {
    key: 'projekt', titel: 'Projektpartnerschaft', zweck: 'Ein Projekt oder eine Baustelle auf Zeit zusammen umsetzen',
    beispiel: 'Ein Bauunternehmen und ein Elektrobetrieb', art: 'kooperation',
    suchend: [
      { key: 'projekt_was', label: 'Um welches Projekt oder welche Baustelle geht es, und wo?' },
      { key: 'projekt_zeitraum', label: 'Von wann bis wann, und wie fest ist der Termin?' },
      { key: 'projekt_leute', label: 'Welche Qualifikation und wie viele Leute braucht ihr dafür?' },
      { key: 'projekt_material', label: 'Wer stellt Material, Geräte und Unterkunft?' },
      { key: 'projekt_leitung', label: 'Wer leitet das Projekt, und wie stimmt ihr euch ab?' },
      { key: 'projekt_abrechnung', label: 'Wie rechnet ihr ab?', hilfe: 'Zum Beispiel nach Aufmaß, Stunden oder zum Festpreis. Ohne Beträge.' },
    ],
    interessent: [
      { key: 'projekt_teil', label: 'Welchen Teil kannst du übernehmen, und wie viele Leute hast du in der Zeit frei?' },
      { key: 'projekt_nachweise', label: 'Welche Qualifikationen, Nachweise und ähnlichen Projekte habt ihr?' },
      { key: 'projekt_klaeren', label: 'Was muss vor dem Start geklärt sein?' },
    ],
  },
  {
    key: 'service', titel: 'Servicepartnerschaft', zweck: 'Kunden vor Ort gemeinsam betreuen',
    beispiel: 'Ein Maschinenbauer und ein Wartungsbetrieb', art: 'kooperation',
    suchend: [
      { key: 'service_kunden', label: 'Welche Kunden wollt ihr gemeinsam betreuen, und in welchem Gebiet?' },
      { key: 'service_arbeiten', label: 'Welche Arbeiten fallen an, und wie oft?' },
      { key: 'service_tempo', label: 'Wie schnell muss jemand vor Ort sein?' },
      { key: 'service_einarbeitung', label: 'Wie arbeitet ihr den Partner ein, und welche Unterlagen und Ersatzteile bekommt er?' },
      { key: 'service_kontakt', label: 'Wer spricht mit dem Kunden?' },
      { key: 'service_verguetung', label: 'Wie werden Einsätze vergütet?', hilfe: 'Das Modell genügt, Zahlen gehören ins Gespräch.' },
    ],
    interessent: [
      { key: 'service_gebiet', label: 'Welches Gebiet deckst du ab, und wie viele Einsätze schaffst du?' },
      { key: 'service_erfahrung', label: 'Welche Erfahrung hast du mit ähnlicher Technik oder ähnlichen Kunden?' },
      { key: 'service_vorort', label: 'Wie schnell kannst du vor Ort sein?' },
    ],
  },
  {
    key: 'entwicklung', titel: 'Entwicklungspartnerschaft', zweck: 'Etwas Neues entwickeln, testen oder gemeinsam bekannt machen',
    beispiel: 'Eine Käserei und eine Weinhandlung', art: 'kooperation',
    suchend: [
      { key: 'entwicklung_was', label: 'Was soll gemeinsam entstehen, und wem hilft es?' },
      { key: 'entwicklung_stand', label: 'Was gibt es schon, und was fehlt euch noch?' },
      { key: 'entwicklung_test', label: 'Wie wollt ihr die Idee testen, und woran erkennt ihr, dass sie funktioniert?' },
      { key: 'entwicklung_teilen', label: 'Wie teilt ihr Kosten und Erlös?' },
      { key: 'entwicklung_rechte', label: 'Wem gehört das Ergebnis, und was soll vertraulich bleiben?', hilfe: 'Beschreib hier nichts, was geheim bleiben muss. Diese Antwort ist öffentlich.' },
    ],
    interessent: [
      { key: 'entwicklung_wissen', label: 'Welches Wissen oder welche Mittel bringst du ein?' },
      { key: 'entwicklung_zuerst', label: 'Was würdest du an der Idee zuerst testen?' },
      { key: 'entwicklung_wichtig', label: 'Was ist dir bei Kosten, Erlös und Rechten wichtig?' },
    ],
  },
  {
    key: 'bildung', titel: 'Bildungspartnerschaft', zweck: 'Voneinander lernen und sich austauschen',
    beispiel: 'Zwei Tischlereien, die ihre Azubis tauschen', art: 'kooperation',
    suchend: [
      { key: 'bildung_wer', label: 'Wer soll voneinander lernen?', hilfe: 'Zum Beispiel Azubis, Mitarbeitende oder Führungskräfte.' },
      { key: 'bildung_themen', label: 'Welche Themen oder Fähigkeiten stehen im Mittelpunkt?' },
      { key: 'bildung_form', label: 'Wie lange, wie oft, und vor Ort oder online?' },
      { key: 'bildung_betreuung', label: 'Wer betreut die Teilnehmenden, und in welcher Sprache?' },
      { key: 'bildung_kosten', label: 'Wie regelt ihr Reise, Unterkunft, Versicherung und Kosten?' },
      { key: 'bildung_gegenzug', label: 'Was lernt oder bekommt der Partner im Gegenzug?' },
    ],
    interessent: [
      { key: 'bildung_geben', label: 'Was könnt ihr weitergeben, und was wollt ihr selbst lernen?' },
      { key: 'bildung_plaetze', label: 'Wie viele Teilnehmende könnt ihr aufnehmen oder schicken?' },
      { key: 'bildung_werbetreut', label: 'Wer betreut bei euch?' },
    ],
  },
  {
    key: 'anderes', titel: 'Etwas anderes', zweck: 'Eine andere Form der Zusammenarbeit finden',
    beispiel: 'Beschreib es frei, wir fragen nach', art: 'kooperation',
    suchend: [
      { key: 'anderes_was', label: 'Beschreib in eigenen Worten: Was wollt ihr zusammen tun?' },
      { key: 'anderes_nutzen', label: 'Was hätte dein Partner davon?' },
      { key: 'anderes_unklar', label: 'Was ist noch unklar, und wobei können wir dir beim Formulieren helfen?' },
    ],
    interessent: [
      { key: 'anderes_beteiligen', label: 'Wie würdest du dich daran beteiligen?' },
      { key: 'anderes_klaeren', label: 'Was müsste vorher geklärt werden?' },
    ],
  },
]

/** Überschriften der öffentlichen Anzeige. Dort liest der Interessent, nicht der Suchende. */
const ANZEIGE_TITEL: Record<string, string> = {
  wer: 'Wer wir sind und wen wir suchen',
  erreichen: 'Was wir gemeinsam erreichen wollen',
  aufgaben: 'Wer welche Aufgaben übernimmt',
  einsatz: 'Zeit und Budget',
  erreichbar: 'Wer für dich da ist',
  kennenlernen: 'So können wir uns kennenlernen',
  beginn: 'Beginn der Zusammenarbeit',
  vertrieb_region: 'Region und Kunden zum Start',
  vertrieb_erfahrung: 'Unsere bisherigen Erfahrungen',
  vertrieb_vorbereitet: 'Was wir vorbereitet haben',
  vertrieb_leisten: 'Was wir verlässlich leisten',
  vertrieb_hilfe: 'So unterstützen wir unseren Partner',
  vertrieb_teilen: 'Aufteilung von Erlös und Gebiet',
  lieferung_was: 'Was wir gemeinsam herstellen oder beschaffen',
  lieferung_umfang: 'Umfang und Regelmäßigkeit',
  lieferung_nachweise: 'Qualität und Nachweise',
  lieferung_bereit: 'Was wir bereitstellen',
  lieferung_planung: 'Gemeinsame Planung und Verlässlichkeit',
  lieferung_regeln: 'Preisänderungen und Reklamationen',
  projekt_was: 'Projekt und Ort',
  projekt_zeitraum: 'Zeitraum',
  projekt_leute: 'Qualifikation und Anzahl der Leute',
  projekt_material: 'Material, Geräte und Unterkunft',
  projekt_leitung: 'Projektleitung und Abstimmung',
  projekt_abrechnung: 'Abrechnung',
  service_kunden: 'Kunden und Gebiet',
  service_arbeiten: 'Welche Arbeiten anfallen',
  service_tempo: 'Wie schnell jemand vor Ort sein muss',
  service_einarbeitung: 'Einarbeitung, Unterlagen und Ersatzteile',
  service_kontakt: 'Wer mit dem Kunden spricht',
  service_verguetung: 'Vergütung der Einsätze',
  entwicklung_was: 'Was gemeinsam entstehen soll',
  entwicklung_stand: 'Was es schon gibt und was noch fehlt',
  entwicklung_test: 'Wie wir die Idee testen',
  entwicklung_teilen: 'Aufteilung von Kosten und Erlös',
  entwicklung_rechte: 'Rechte und Vertraulichkeit',
  bildung_wer: 'Wer voneinander lernen soll',
  bildung_themen: 'Themen und Fähigkeiten',
  bildung_form: 'Dauer, Häufigkeit und Ort',
  bildung_betreuung: 'Betreuung und Sprache',
  bildung_kosten: 'Reise, Unterkunft, Versicherung und Kosten',
  bildung_gegenzug: 'Was der Partner im Gegenzug bekommt',
  anderes_was: 'Was wir zusammen tun wollen',
  anderes_nutzen: 'Was der Partner davon hat',
}

/** Nur für uns und das suchende Unternehmen, nicht für die öffentliche Anzeige. */
const NICHT_OEFFENTLICH = new Set(['anderes_unklar'])

export function findeKategorie(key: unknown): Kategorie | null {
  return KATEGORIEN.find(k => k.key === key) ?? null
}

/** Sucht eine Frage an den Suchenden in allen Kategorien. */
export function findeFrageAnSuchende(key: string): Frage | null {
  return [...Object.values(FELD_FRAGEN), ...GEMEINSAM_SUCHEND, ...KATEGORIEN.flatMap(k => k.suchend)]
    .find(f => f.key === key) ?? null
}

/** Liest den Fragebogen aus Anfrage.vorbereitung. Alte Gesuche haben keinen. */
export function leseFragebogen(vorbereitung: unknown): Fragebogen | null {
  if (!vorbereitung || typeof vorbereitung !== 'object') return null
  return bereinigeFragebogen((vorbereitung as Record<string, unknown>).fragebogen)
}

/** Lässt nur bekannte Kategorien und Fragen durch und begrenzt die Länge. */
export function bereinigeFragebogen(roh: unknown): Fragebogen | null {
  if (!roh || typeof roh !== 'object') return null
  const { kategorie, antworten } = roh as Record<string, unknown>
  const k = findeKategorie(kategorie)
  if (!k) return null
  const quelle = antworten && typeof antworten === 'object' ? antworten as Record<string, unknown> : {}
  // Antworten aller Kategorien bleiben erhalten, damit ein Wechsel nichts löscht.
  const bekannt = [...GEMEINSAM_SUCHEND, ...KATEGORIEN.flatMap(x => x.suchend)]
  const sauber: Record<string, string> = {}
  for (const f of bekannt) {
    const wert = quelle[f.key]
    if (typeof wert === 'string' && wert.trim()) sauber[f.key] = wert.trim().slice(0, ANTWORT_MAX)
  }
  return { kategorie: k.key, antworten: sauber }
}

export type FrageMitAntwort = { key: string; label: string; antwort: string }

function beantwortet(fragen: Frage[], antworten: Record<string, string>): FrageMitAntwort[] {
  return fragen
    .filter(f => antworten[f.key]?.trim())
    .map(f => ({ key: f.key, label: f.label, antwort: antworten[f.key].trim() }))
}

/** Beantwortete Fragen der gewählten Kategorie. */
export function antwortenListe(f: Fragebogen, nurOeffentlich = false): FrageMitAntwort[] {
  const k = findeKategorie(f.kategorie)
  if (!k) return []
  return beantwortet([...GEMEINSAM_SUCHEND, ...k.suchend], f.antworten)
    .filter(x => !nurOeffentlich || !NICHT_OEFFENTLICH.has(x.key))
    .map(x => nurOeffentlich ? { ...x, label: ANZEIGE_TITEL[x.key] ?? x.label } : x)
}

/** Bedingungen stehen zeilenweise in Anfrage.mustHaves. */
export function bedingungenAus(mustHaves: string | null | undefined): string[] {
  return (mustHaves ?? '').split('\n').map(z => z.trim()).filter(Boolean)
}

/** Wie viele Fragen eines Gesuchs beantwortet sind. Unternehmen und Kontakt zählen nicht mit. */
export function gesuchStand(a: {
  ziel?: string | null; beschreibung?: string | null; mustHaves?: string | null; vorbereitung?: unknown
}): { beantwortet: number; gesamt: number } | null {
  const f = leseFragebogen(a.vorbereitung)
  const k = findeKategorie(f?.kategorie)
  if (!f || !k) return null
  const antworten = [...GEMEINSAM_SUCHEND, ...k.suchend].map(x => Boolean(f.antworten[x.key]))
  const alle = [Boolean(a.ziel?.trim()), Boolean(a.beschreibung?.trim()), bedingungenAus(a.mustHaves).length > 0, ...antworten]
  return { beantwortet: alle.filter(Boolean).length, gesamt: alle.length }
}
