// Fragen je Kategorie für Suchende und Interessenten.
// Grundsatz (Jan, 30.12.2026): Bei Easy B2B werden Kooperationen gesucht. Produkte und
// Leistungen werden nicht direkt verkauft oder angeboten. Neue Fragen bitte daran messen.
// Ergänzt am 02.01.2027: In der Kategorie „Einkaufsquelle“ wird ein konkreter Bedarf gesucht. Auch dort gilt: suchen ja, anbieten nein.
//
// Die Antworten der Suchenden liegen in Anfrage.vorbereitung (Json) unter „fragebogen“.
// Beschreibung, Bedingungen und Überschrift bleiben in ihren eigenen Feldern.

export type Frage = { key: string; label: string; hilfe?: string }

export type KategorieKey =
  | 'vertrieb' | 'lieferung' | 'einkauf' | 'projekt' | 'service' | 'entwicklung' | 'bildung' | 'anderes'

export type Kategorie = {
  key: KategorieKey
  titel: string
  zweck: string
  beispiel: string
  /** Passender Wert im bestehenden Datenbankfeld „art“. */
  art: 'vertrieb' | 'lieferant' | 'kooperation'
  suchend: Frage[]
  /** Bis 31.12.2026 einzeln gestellt, seitdem mit anderen Fragen zusammengelegt. Nur sichtbar, wenn schon beantwortet. */
  frueher: Frage[]
  interessent: Frage[]
}

export type Fragebogen = { kategorie: KategorieKey; antworten: Record<string, string> }

export const ANTWORT_MAX = 1200
export const BEDINGUNGEN_MAX = 3

/** Für alle Kategorien gleich. „Welche Zusammenarbeit“ und die Bedingungen haben eigene Felder. */
export const GEMEINSAM_SUCHEND: Frage[] = [
  { key: 'erreichen', label: 'Was wollt ihr gemeinsam erreicht haben?', hilfe: 'Denk ein Jahr voraus. Gern mit einer Zahl.' },
  { key: 'aufgaben', label: 'Was übernimmt dein Partner, und was tragt ihr bei?', hilfe: 'Zum Beispiel Aufgaben, Schulung, Material oder gemeinsame Termine.' },
  { key: 'einsatz', label: 'Wer ist bei euch für den Partner da, und mit wie viel Zeit?', hilfe: 'Rolle und Sprache genügen, bitte keine Namen. Gern auch, ob ein Budget da ist, ohne Betrag.' },
  { key: 'kennenlernen', label: 'Wie könnt ihr euch kennenlernen, und wann soll es losgehen?' },
]

/** Früher eigene Fragen für alle Kategorien, siehe „frueher“ in Kategorie. */
const GEMEINSAM_FRUEHER: Frage[] = [
  { key: 'wer', label: 'Wer seid ihr, und wen sucht ihr als Partner?', hilfe: 'Bitte ohne Firmennamen, dein Gesuch erscheint anonym.' },
  { key: 'erreichbar', label: 'Wer ist für den Partner da, in welcher Sprache, und wie schnell?', hilfe: 'Nenn keine Namen, die Rolle genügt.' },
  { key: 'beginn', label: 'Wann soll die Zusammenarbeit beginnen?' },
]

/** Diese drei Antworten liegen in eigenen Datenbankfeldern. Sie stehen immer am Anfang. */
export const FELD_FRAGEN = {
  ziel: { key: 'ziel', label: 'Welche Überschrift soll deine Anzeige bekommen?', hilfe: 'Sag kurz, wer ihr seid, wen ihr sucht und wofür.' },
  beschreibung: { key: 'beschreibung', label: 'Wer seid ihr, und welche Zusammenarbeit wünscht ihr euch?', hilfe: 'Bitte ohne Firmennamen, dein Gesuch erscheint anonym.' },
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
      { key: 'vertrieb_erfahrung', label: 'Welche Erfahrung habt ihr schon, und was ist vorbereitet?', hilfe: 'Zum Beispiel Zulassung, Preisliste oder Material in der Landessprache. Schreib dazu, was noch in Arbeit ist.' },
      { key: 'vertrieb_leisten', label: 'Womit kann dein Partner fest planen?', hilfe: 'Zum Beispiel, wie viel ihr im Monat schafft und wie schnell ihr liefert. Ungefähr genügt.' },
      { key: 'vertrieb_teilen', label: 'Wie soll dein Partner am Erfolg beteiligt sein?', hilfe: 'Zum Beispiel mit einer Provision oder einem festen Gebiet. Zahlen gehören ins Gespräch.' },
    ],
    frueher: [
      { key: 'vertrieb_vorbereitet', label: 'Was habt ihr für die Zusammenarbeit vorbereitet?', hilfe: 'Zum Beispiel Zulassung, Preisliste und Material in der Landessprache. Schreib dazu, was fertig und was noch in Arbeit ist.' },
      { key: 'vertrieb_hilfe', label: 'Wie unterstützt ihr euren Partner?', hilfe: 'Zum Beispiel mit Mustern, Schulung oder gemeinsamen Terminen.' },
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
      { key: 'lieferung_umfang', label: 'In welchem Umfang, und wie plant ihr gemeinsam?', hilfe: 'Zum Beispiel Menge, Häufigkeit und worauf sich der Partner verlassen kann.' },
      { key: 'lieferung_nachweise', label: 'Welche Qualität und welche Nachweise sind nötig?' },
      { key: 'lieferung_regeln', label: 'Wie geht ihr mit Preisänderungen und Reklamationen um?' },
    ],
    frueher: [
      { key: 'lieferung_bereit', label: 'Was stellt ihr bereit?', hilfe: 'Zum Beispiel Material, Zeichnungen oder Werkzeuge.' },
      { key: 'lieferung_planung', label: 'Wie plant ihr Mengen gemeinsam, und worauf kann sich der Partner verlassen?' },
    ],
    interessent: [
      { key: 'lieferung_kapazitaet', label: 'Welche Fähigkeiten und freien Kapazitäten bringst du ein?' },
      { key: 'lieferung_habe', label: 'Welche Nachweise hast du schon?' },
      { key: 'lieferung_brauche', label: 'Was brauchst du, um verlässlich planen zu können?' },
    ],
  },
  {
    key: 'einkauf', titel: 'Einkaufsquelle', zweck: 'Material oder Ausstattung für ein Vorhaben finden',
    beispiel: 'Ein Bauunternehmen und ein Hersteller mobiler Toiletten', art: 'lieferant',
    suchend: [
      { key: 'einkauf_was', label: 'Was braucht ihr genau, und wie viel davon?', hilfe: 'Zum Beispiel Menge, Größe und Ausführung, und ob es auch gebraucht sein darf.' },
      { key: 'einkauf_lieferung', label: 'Wohin und bis wann soll geliefert werden?', hilfe: 'Ort und Kalenderwoche genügen. Schreib dazu, ob auch Teillieferungen passen.' },
      { key: 'einkauf_anforderungen', label: 'Was muss die Ware können, und welche Nachweise braucht ihr?' },
      { key: 'einkauf_danach', label: 'Ist es ein einmaliger Bedarf, oder kommt später mehr dazu?', hilfe: 'So sieht dein Partner, ob daraus eine längere Zusammenarbeit werden kann.' },
    ],
    frueher: [],
    interessent: [
      { key: 'einkauf_decken', label: 'Wie kannst du den Bedarf decken, ganz oder zum Teil?', hilfe: 'Zum Beispiel aus eigener Fertigung, aus Bestand oder über deine Kontakte. Preise gehören ins Gespräch.' },
      { key: 'einkauf_termin', label: 'Schaffst du Ort und Termin, und was brauchst du dafür?' },
      { key: 'einkauf_hilfe', label: 'Wie hilfst du weiter, wenn etwas fehlt oder kaputtgeht?' },
    ],
  },
  {
    key: 'projekt', titel: 'Projektpartnerschaft', zweck: 'Ein Projekt oder eine Baustelle auf Zeit zusammen umsetzen',
    beispiel: 'Ein Bauunternehmen und ein Elektrobetrieb', art: 'kooperation',
    suchend: [
      { key: 'projekt_was', label: 'Um welches Projekt oder welche Baustelle geht es, und wo?' },
      { key: 'projekt_zeitraum', label: 'Von wann bis wann, und wie fest ist der Termin?' },
      { key: 'projekt_leute', label: 'Welche Qualifikation und wie viele Leute braucht ihr dafür?' },
      { key: 'projekt_abrechnung', label: 'Wer stellt Material und Unterkunft, und wie rechnet ihr ab?', hilfe: 'Zum Beispiel nach Aufmaß, Stunden oder zum Festpreis. Ohne Beträge.' },
    ],
    frueher: [
      { key: 'projekt_material', label: 'Wer stellt Material, Geräte und Unterkunft?' },
      { key: 'projekt_leitung', label: 'Wer leitet das Projekt, und wie stimmt ihr euch ab?' },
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
      { key: 'service_arbeiten', label: 'Welche Arbeiten fallen an, wie oft, und wie schnell muss jemand da sein?' },
      { key: 'service_einarbeitung', label: 'Wie arbeitet ihr den Partner ein, und welche Unterlagen und Ersatzteile bekommt er?' },
      { key: 'service_verguetung', label: 'Wie werden Einsätze vergütet?', hilfe: 'Das Modell genügt, Zahlen gehören ins Gespräch.' },
    ],
    frueher: [
      { key: 'service_tempo', label: 'Wie schnell muss jemand vor Ort sein?' },
      { key: 'service_kontakt', label: 'Wer spricht mit dem Kunden?' },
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
      { key: 'entwicklung_teilen', label: 'Wie teilt ihr Kosten und Erlös, und wem gehört das Ergebnis?', hilfe: 'Beschreib hier nichts, was geheim bleiben muss. Diese Antwort ist öffentlich.' },
    ],
    frueher: [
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
      { key: 'bildung_wer', label: 'Wer soll was voneinander lernen?', hilfe: 'Zum Beispiel Azubis, Mitarbeitende oder Führungskräfte, und welche Themen.' },
      { key: 'bildung_form', label: 'Wie lange, wie oft, und vor Ort oder online?' },
      { key: 'bildung_kosten', label: 'Wie regelt ihr Reise, Unterkunft, Versicherung und Kosten?' },
      { key: 'bildung_gegenzug', label: 'Was lernt oder bekommt der Partner im Gegenzug?' },
    ],
    frueher: [
      { key: 'bildung_themen', label: 'Welche Themen oder Fähigkeiten stehen im Mittelpunkt?' },
      { key: 'bildung_betreuung', label: 'Wer betreut die Teilnehmenden, und in welcher Sprache?' },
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
      { key: 'anderes_nutzen', label: 'Was hätte dein Partner davon?' },
      { key: 'anderes_unklar', label: 'Was ist noch unklar, und wobei können wir dir beim Formulieren helfen?' },
    ],
    frueher: [
      { key: 'anderes_was', label: 'Beschreib in eigenen Worten: Was wollt ihr zusammen tun?' },
    ],
    interessent: [
      { key: 'anderes_beteiligen', label: 'Wie würdest du dich daran beteiligen?' },
      { key: 'anderes_klaeren', label: 'Was müsste vorher geklärt werden?' },
    ],
  },
]

const ALLE_FRAGEN: Frage[] = [
  ...GEMEINSAM_SUCHEND, ...GEMEINSAM_FRUEHER, ...KATEGORIEN.flatMap(k => [...k.suchend, ...k.frueher]),
]

/** So viele Fragen kommen höchstens, für die Ankündigung vor dem Formular. */
export const FRAGEN_HOECHSTENS =
  Object.keys(FELD_FRAGEN).length + GEMEINSAM_SUCHEND.length + Math.max(...KATEGORIEN.map(k => k.suchend.length))

/** Überschriften der öffentlichen Anzeige. Dort liest der Interessent, nicht der Suchende. */
const ANZEIGE_TITEL: Record<string, string> = {
  wer: 'Wer wir sind und wen wir suchen',
  erreichen: 'Was wir gemeinsam erreichen wollen',
  aufgaben: 'Wer was übernimmt und beiträgt',
  einsatz: 'Wer für dich da ist',
  erreichbar: 'Erreichbarkeit und Sprache',
  kennenlernen: 'Kennenlernen und Start',
  beginn: 'Beginn der Zusammenarbeit',
  vertrieb_region: 'Region und Kunden zum Start',
  vertrieb_erfahrung: 'Unsere Erfahrung und Vorbereitung',
  vertrieb_vorbereitet: 'Was wir vorbereitet haben',
  vertrieb_leisten: 'Womit du fest planen kannst',
  vertrieb_hilfe: 'So unterstützen wir unseren Partner',
  vertrieb_teilen: 'Beteiligung am Erfolg',
  lieferung_was: 'Was wir gemeinsam herstellen oder beschaffen',
  lieferung_umfang: 'Umfang und gemeinsame Planung',
  lieferung_nachweise: 'Qualität und Nachweise',
  lieferung_bereit: 'Was wir bereitstellen',
  lieferung_planung: 'Verlässlichkeit',
  lieferung_regeln: 'Preisänderungen und Reklamationen',
  einkauf_was: 'Was wir brauchen und wie viel',
  einkauf_lieferung: 'Lieferort und Termin',
  einkauf_anforderungen: 'Anforderungen und Nachweise',
  einkauf_danach: 'Wie es danach weitergehen kann',
  projekt_was: 'Projekt und Ort',
  projekt_zeitraum: 'Zeitraum',
  projekt_leute: 'Qualifikation und Anzahl der Leute',
  projekt_material: 'Wer Material und Geräte stellt',
  projekt_leitung: 'Projektleitung und Abstimmung',
  projekt_abrechnung: 'Material, Unterkunft und Abrechnung',
  service_kunden: 'Kunden und Gebiet',
  service_arbeiten: 'Welche Arbeiten anfallen, wie oft und wie schnell',
  service_tempo: 'Wie schnell jemand vor Ort sein muss',
  service_einarbeitung: 'Einarbeitung, Unterlagen und Ersatzteile',
  service_kontakt: 'Wer mit dem Kunden spricht',
  service_verguetung: 'Vergütung der Einsätze',
  entwicklung_was: 'Was gemeinsam entstehen soll',
  entwicklung_stand: 'Was es schon gibt und was noch fehlt',
  entwicklung_test: 'Wie wir die Idee testen',
  entwicklung_teilen: 'Kosten, Erlös und Ergebnis',
  entwicklung_rechte: 'Rechte und Vertraulichkeit',
  bildung_wer: 'Wer was voneinander lernen soll',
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

/** Platzhalter aus KI-Vorschlägen, zum Beispiel „[Menge ergänzen]“. */
export function lueckenIn(text: string | null | undefined): string[] {
  return (text ?? '').match(/\[[^[\]\n]*[A-Za-zÄÖÜäöüßÆØÅæøå]{2}[^[\]\n]*\]/g) ?? []
}

/** Beantwortet heißt: Es steht etwas da, und kein Platzhalter ist offen geblieben. */
export function istBeantwortet(text: string | null | undefined): boolean {
  return Boolean(text?.trim()) && lueckenIn(text).length === 0
}

/** Die Fragen eines Gesuchs. Zusammengelegte Fragen erscheinen nur, wenn dort schon eine Antwort steht. */
export function fragenAnSuchende(k: Kategorie, antworten: Record<string, string>): { gemeinsam: Frage[]; speziell: Frage[] } {
  const vorhanden = (f: Frage) => f.key in antworten
  return {
    gemeinsam: [...GEMEINSAM_SUCHEND, ...GEMEINSAM_FRUEHER.filter(vorhanden)],
    speziell: [...k.suchend, ...k.frueher.filter(vorhanden)],
  }
}

export function findeKategorie(key: unknown): Kategorie | null {
  return KATEGORIEN.find(k => k.key === key) ?? null
}

/** Sucht eine Frage an den Suchenden in allen Kategorien. */
export function findeFrageAnSuchende(key: string): Frage | null {
  return [...Object.values(FELD_FRAGEN), ...ALLE_FRAGEN]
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
  const sauber: Record<string, string> = {}
  for (const f of ALLE_FRAGEN) {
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
  const { gemeinsam, speziell } = fragenAnSuchende(k, f.antworten)
  return beantwortet([...gemeinsam, ...speziell], f.antworten)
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
  const { gemeinsam, speziell } = fragenAnSuchende(k, f.antworten)
  const alle = [a.ziel, a.beschreibung, a.mustHaves, ...[...gemeinsam, ...speziell].map(x => f.antworten[x.key])].map(istBeantwortet)
  return { beantwortet: alle.filter(Boolean).length, gesamt: alle.length }
}
