// Die eine vollständig ausgefüllte Musteranzeige. Frei erfunden, keine echten Unternehmensdaten.
// Aufbau und Beispiel nach Jans Vorlage (Fischproduzent, etablering-tyskland.com/easy-b2b).
// Grundsatz: Gesucht wird eine Kooperation. Die Anzeige verkauft kein Produkt.
// Der Inhalt beantwortet die Fragen der Kategorie „Vertriebspartnerschaft“ (kategorien.ts).

import type { IconName } from './icons'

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
  produkte: [
    { bild: '/produkte/raeucherlachs.svg', alt: 'Zeichnung: geschnittener Räucherlachs auf einem Holzbrett', titel: 'Räucherlachs', text: 'Kalt geräuchert über Buche, von Hand geschnitten.' },
    { bild: '/produkte/makrele.svg', alt: 'Zeichnung: zwei goldbraun geräucherte Makrelen auf Schiefer', titel: 'Makrele', text: 'Morgens im Ofen, mittags noch lauwarm. Unser Liebling.' },
    { bild: '/produkte/hering.svg', alt: 'Zeichnung: eingelegter Hering im Glas, daneben Roggenbrot', titel: 'Hering im Glas', text: 'Nach dem Rezept der Großmutter, am besten auf Roggenbrot.' },
  ],
  anlass: {
    vorher: 'Jeden Sommer stehen Gäste aus Hamburg und Kiel in unserem kleinen Hofladen. Seit zwei Jahren hören wir immer wieder dieselbe Frage:',
    zitat: '„Und wo bekommen wir euren Fisch zu Hause?“',
    nachher: 'Bisher mussten wir mit den Schultern zucken. Im Herbst haben wir eine zweite Räucherkammer gebaut. Jetzt können wir zum ersten Mal zuverlässig mehr liefern, ohne dass unsere Kunden in Dänemark warten müssen. Darum jetzt und nicht schon vor drei Jahren.',
  },
  vorarbeitIntro: 'Wir wollten erst selbst wissen, ob unser Fisch in Deutschland ankommt. Also haben wir die Kühltasche gepackt und sind losgefahren.',
  vorarbeit: [
    { zahl: '8', text: 'Restaurants in Kiel und Hamburg besucht' },
    { zahl: '3', text: 'wollen weiterreden, sobald es jemanden vor Ort gibt' },
    { zahl: '2', text: 'fanden uns zu teuer, und das ehrlich begründet' },
  ],
  gelerntTitel: 'Das haben wir daraus gemacht',
  gelernt: [
    { kurz: 'Kleinere Packungen', text: 'Viele Küchen brauchen zwei Kilo und nicht zehn. Die gibt es jetzt.' },
    { kurz: 'Ein Preis, in dem alles drin ist', text: 'Fracht und Kühlung sind eingerechnet, niemand muss nachrechnen.' },
    { kurz: 'Diese Anzeige', text: 'Fast jeder wollte wissen: „Und wen rufe ich an?“ Genau diesen Menschen suchen wir.' },
  ],
  wenIntro: 'Wir suchen einen Vertriebspartner oder gut vernetzten Branchenkenner. Diese Kontakte helfen uns am meisten:',
  wen: [
    { icon: 'restaurant', text: 'Fischrestaurants' },
    { icon: 'gastronomie', text: 'Gehobene Gastronomie' },
    { icon: 'grosshandel', text: 'Fischgroßhändler' },
    { icon: 'fisch', text: 'Lokale Fischhändler' },
    { icon: 'feinkost', text: 'Feinkostgeschäfte' },
  ] as { icon: IconName; text: string }[],
  mussIntro: 'Das solltest du unbedingt mitbringen:',
  muss: [
    'Bestehende Kontakte in Gastronomie oder Lebensmittelhandel',
    'Erfahrung mit frischer oder gekühlter Ware',
    'Mindestens einen Tag pro Woche Zeit',
  ],
  ziel: 'Nach einem Jahr arbeiten wir fest mit 20 Restaurants und Händlern in Norddeutschland zusammen. Wir beginnen in Schleswig-Holstein und Hamburg. Die Räume Bremen und Hannover folgen, sobald die ersten Kunden zufrieden sind.',
  du: [
    { kurz: 'Kunden auswählen', text: 'Du schlägst 20 Restaurants und Händler vor, die zu uns passen.' },
    { kurz: 'Türen öffnen', text: 'Du vereinbarst die ersten Termine und stellst uns persönlich vor.' },
    { kurz: 'Kontakt halten', text: 'Du besuchst unsere Kunden etwa einmal im Monat oder rufst sie an.' },
    { kurz: 'Aufträge weitergeben', text: 'Du klärst, was gebraucht wird, und schickst es uns. Den Rest machen wir.' },
    { kurz: 'Ehrlich berichten', text: 'Du sagst uns alle zwei Wochen kurz, was gut läuft und wo es hakt.' },
  ],
  wir: [
    { kurz: 'Einarbeiten', text: 'Wir schulen dich zwei Tage bei uns im Betrieb und zahlen Anreise und Hotel.' },
    { kurz: 'Ausstatten', text: 'Du bekommst Kostproben, Preisliste und Unterlagen auf Deutsch, kostenlos.' },
    { kurz: 'Begleiten', text: 'Zu den ersten fünf Terminen kommen wir mit, danach einmal im Quartal.' },
    { kurz: 'Liefern und abrechnen', text: 'Wir übernehmen Kühltransport, Rechnung und Zahlungseingang.' },
    { kurz: 'Geradestehen', text: 'Bei Reklamationen melden wir uns am selben Tag beim Kunden und regeln es.' },
  ],
  gemeinsam: [
    { kurz: 'Ziele', text: 'Jedes Quartal legen wir fest, welche Kunden als Nächstes dran sind.' },
    { kurz: 'Konditionen', text: 'Über besondere Preise oder größere Aktionen entscheiden wir zusammen.' },
    { kurz: 'Zwischenbilanz', text: 'Nach drei Monaten schauen wir, was wir anders verteilen sollten.' },
  ],
  bedeutet: [
    { icon: 'gespraech', text: 'Direkter Draht zur Geschäftsführung, einen Tag pro Woche fest für dich' },
    { icon: 'uhr', text: 'Antwort spätestens am nächsten Werktag' },
    { icon: 'handschlag', text: 'Sechs Monate Probezeit, danach entscheiden beide neu' },
    { icon: 'kuehlung', text: 'Lieferung gekühlt innerhalb von 48 Stunden' },
    { icon: 'provision', text: 'Provision auf jeden Auftrag, auch auf Nachbestellungen' },
    { icon: 'gebiet', text: 'Ein festes Gebiet, das wir gemeinsam vereinbaren' },
  ] as { icon: IconName; text: string }[],
  // Die Anzeige ist anonym: Menschen nur mit ihrer Rolle, nie mit Namen.
  menschenIntro: 'Am liebsten bei einem Kaffee. Wir sind zwölf Leute, bei uns duzen sich alle, und wer zu Besuch kommt, kriegt erst mal was zu essen. Melde dich ruhig, auch wenn du noch gar nicht weißt, ob das mit uns was wird. Ein gutes Gespräch unter Unternehmern hat noch keinem geschadet.',
  menschen: [
    { icon: 'haus', titel: 'Der Gründer', text: '„Angefangen habe ich mit einem Räucherofen und viel zu wenig Ahnung. Fehler habe ich genug gemacht, davon erzähle ich dir gern. Und wenn ich falsch liege, sag es mir.“' },
    { icon: 'gespraech', titel: 'Seine Tochter', text: '„Ich habe in Flensburg studiert und mag beide Seiten der Grenze. Wenn du anrufst, landest du bei mir. Weiß ich etwas nicht, sage ich das und kümmere mich.“' },
    { icon: 'fisch', titel: 'Der Räuchermeister', text: '„Ich rede nicht viel, außer über Fisch. Komm vorbei, dann probierst du direkt aus dem Ofen. Danach reden wir weiter.“' },
  ] as { icon: IconName; titel: string; text: string }[],
  kontakt: [
    { icon: 'sprachen', titel: 'Mit uns kannst du sprechen', text: 'Deutsch, Dänisch und Englisch. Fehler stören hier keinen, wir machen selbst genug.' },
    { icon: 'uhr', titel: 'Wann wir da sind', text: 'Montag bis Freitag, 7 bis 16 Uhr. Freitags nach dem Mittag haben wir am meisten Ruhe.' },
    { icon: 'telefon', titel: 'Klingel einfach durch', text: 'Sobald Easy B2B uns verbunden hat, reicht ein Anruf. Eine Präsentation brauchst du nicht.' },
    { icon: 'kaffee', titel: 'Wenn du uns besuchst', text: 'Wir holen dich am Bahnhof ab, zeigen dir alles, und dann essen wir zusammen Mittag.' },
  ] as { icon: IconName; titel: string; text: string }[],
  menschenSchluss: 'Und wenn es am Ende nicht passt? Dann sagen wir uns das ehrlich, und du kennst ein paar nette Leute in Jütland.',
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
    // Lage auf der Karte in src/lib/deutschlandkarte.ts
    laender: [
      { kuerzel: 'HH', name: 'Hamburg', x: 136, y: 80, breite: 90, hoehe: 30 },
      { kuerzel: 'SH', name: 'Schleswig-Holstein', x: 122, y: 38, breite: 168 },
    ],
    staedte: [
      { name: 'Hannover', x: 127, y: 143, breite: 88 },
      { name: 'Bremen', x: 98, y: 106, breite: 78, links: true },
    ],
  },
}
