// Die eine vollständig ausgefüllte Musteranzeige. Frei erfunden, keine echten Unternehmensdaten.
// Aufbau und Beispiel nach Jans Vorlage (Fischproduzent, etablering-tyskland.com/easy-b2b).
// Grundsatz: Gesucht wird eine Kooperation. Die Anzeige verkauft kein Produkt.
// Der Inhalt beantwortet die Fragen der Kategorie „Vertriebspartnerschaft“ (kategorien.ts).

export const MUSTER = {
  titel: 'Dänischer Fischproduzent sucht Vertriebspartner in Norddeutschland',
  richtung: 'DK → DE',
  richtungLang: 'Dänemark sucht in Deutschland',
  chips: ['Lebensmittel', 'Vertriebspartnerschaft', 'Norddeutschland'],
  aktivAb: '15.01.2027',
  aktivBis: '15.04.2027',
  werWirSind: [
    'Wir sind ein Familienbetrieb aus Jütland und verarbeiten seit über 20 Jahren Fisch und Meeresfrüchte. In Dänemark arbeiten wir eng mit Restaurants, Feinkostläden und Großhändlern zusammen.',
    'In Deutschland stehen wir am Anfang. Diesen Markt möchten wir nicht allein erschließen, sondern gemeinsam mit jemandem, der ihn kennt.',
  ],
  wenIntro: 'Wir suchen einen Vertriebspartner oder gut vernetzten Branchenkenner mit Kontakten zu:',
  wen: ['Fischrestaurants', 'gehobener Gastronomie', 'Fischgroßhändlern', 'lokalen Fischhändlern', 'Feinkostgeschäften'],
  mussIntro: 'Das solltest du unbedingt mitbringen:',
  muss: [
    'Bestehende Kontakte in Gastronomie oder Lebensmittelhandel',
    'Erfahrung mit frischer oder gekühlter Ware',
    'Mindestens einen Tag pro Woche Zeit',
  ],
  ziel: 'Nach einem Jahr arbeiten wir fest mit 20 Restaurants und Händlern in Norddeutschland zusammen. Wir beginnen in Hamburg und Schleswig-Holstein. Bremen und Niedersachsen folgen, sobald die ersten Kunden zufrieden sind.',
  du: ['Du wählst mit uns die ersten Kunden aus.', 'Du öffnest Türen und hältst den Kontakt.', 'Du sagst uns ehrlich, was der Markt braucht.'],
  wir: ['Wir schulen dich zwei Tage bei uns im Betrieb.', 'Wir stellen Kostproben und Unterlagen auf Deutsch.', 'Wir kommen zu den ersten Terminen mit.'],
  bedeutet: [
    'Direkter Draht zur Geschäftsführung, einen Tag pro Woche fest für dich',
    'Antwort spätestens am nächsten Werktag',
    'Gespräche auf Deutsch, Dänisch und Englisch',
    'Lieferung gekühlt innerhalb von 48 Stunden',
    'Provision auf jeden Auftrag, auch auf Nachbestellungen',
    'Ein festes Gebiet, das wir gemeinsam vereinbaren',
  ],
  schritte: [
    { wann: 'Februar', titel: 'Kennenlernen', text: 'Ein Videogespräch, danach besuchst du uns in Jütland.' },
    { wann: 'März', titel: 'Erste Termine', text: 'Wir gehen zusammen zu fünf Kunden in Hamburg.' },
    { wann: 'April', titel: 'Start', text: 'Wir beginnen mit einer Probezeit von sechs Monaten.' },
  ],
  anmerkung:
    'Wir suchen keinen klassischen Verkäufer, sondern einen Partner, der den deutschen Markt mit uns entwickelt. Wenn du Lust auf eine langfristige Zusammenarbeit auf Augenhöhe hast, freuen wir uns auf ein erstes Gespräch.',
  reife: 8,
  reifeLabel: 'Gut vorbereitet',
  fertig: ['Lieferweg mit Kühlung geklärt', 'Etiketten und Preisliste auf Deutsch', 'Budget für Kostproben und Reisen', 'Erste Gespräche sofort möglich'],
  offen: ['Website auf Deutsch'],
  skala: [
    { n: '1–3', t: 'Erste Idee' },
    { n: '4–6', t: 'Konkrete Richtung' },
    { n: '7–8', t: 'Gut vorbereitet' },
    { n: '9–10', t: 'Startklar' },
  ],
  region: 'Norddeutschland',
  karte: {
    start: ['HH', 'SH'],
    spaeter: ['HB', 'NI'],
    startText: 'Hamburg und Schleswig-Holstein',
    spaeterText: 'Bremen und Niedersachsen',
    // Lage auf der Karte in src/lib/deutschlandkarte.ts
    nadeln: [
      { name: 'Hannover', x: 127, y: 143, breite: 88, spaeter: true },
      { name: 'Bremen', x: 98, y: 106, breite: 78, links: true, spaeter: true },
      { name: 'Hamburg', x: 136, y: 80, breite: 90, hoehe: 30 },
      { name: 'Kiel', x: 140, y: 38, breite: 50 },
    ],
  },
}
