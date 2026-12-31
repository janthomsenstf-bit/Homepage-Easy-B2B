// Die eine vollständig ausgefüllte Musteranzeige. Frei erfunden, keine echten Unternehmensdaten.
// Grundsatz: Gesucht wird eine Kooperation. Die Anzeige verkauft kein Produkt.
// Die Abschnitte entsprechen den Fragen der Kategorie „Vertriebspartnerschaft“ (kategorien.ts).

export type MusterStand = 'fertig' | 'in Arbeit'

export const MUSTER = {
  titel: 'Gin-Brennerei aus Dänemark sucht Handelsvertretung für Bars und Restaurants in Hamburg',
  richtung: 'DK → DE',
  chips: ['Lebensmittel & Genuss', 'Vertriebspartnerschaft', 'Anonym'],
  eckdaten: [
    { label: 'Gesucht', wert: 'Handelsvertretung' },
    { label: 'Region', wert: 'Hamburg und Umgebung' },
    { label: 'Start', wert: 'März 2027' },
    { label: 'Sprachen', wert: 'Deutsch, Englisch, Dänisch' },
  ],
  wer: [
    'Wir sind drei Freunde von der dänischen Westküste und brennen seit fünf Jahren Gin. In Dänemark stehen wir heute in 60 Bars und Restaurants. Jede davon haben wir selbst besucht.',
    'In Hamburg kennt uns noch niemand. Deshalb suchen wir einen Menschen, der die Gastronomie dort kennt und mit uns etwas Langfristiges aufbauen möchte.',
  ],
  bedingungen: [
    'Du hast persönliche Kontakte zu Bars oder Restaurants in Hamburg.',
    'Du hast schon mit Spirituosen oder Wein gearbeitet.',
    'Du hast mindestens einen Tag pro Woche Zeit für uns.',
  ],
  ziel: {
    zahl: '15',
    text: 'Bars und Restaurants, die nach einem Jahr fest mit uns arbeiten. Lieber wenige, die zu uns passen, als viele auf dem Papier.',
  },
  region: 'Wir fangen in St. Pauli, in der Schanze und in Ottensen an, zuerst mit Cocktailbars, danach mit Restaurants und kleinen Hotels. Läuft es gut, kommen Lübeck und Kiel dazu.',
  aufgabenDu: [
    'Du wählst mit uns die ersten Bars aus.',
    'Du öffnest die Tür und hältst den Kontakt.',
    'Du sagst uns ehrlich, was ankommt und was nicht.',
  ],
  aufgabenWir: [
    'Wir schulen dich zwei Tage in der Brennerei.',
    'Wir stellen Probeflaschen und Material für Tastings.',
    'Einmal im Monat sind wir in Hamburg und gehen mit dir los.',
  ],
  vorbereitung: [
    { text: 'Preisliste und Etiketten auf Deutsch', stand: 'fertig' },
    { text: 'Lieferweg von der Brennerei nach Hamburg', stand: 'fertig' },
    { text: 'Budget für Tastings im ersten Jahr', stand: 'fertig' },
    { text: 'Cocktailkarten und Website auf Deutsch', stand: 'in Arbeit' },
    { text: 'Lager und Alkoholsteuer in Deutschland', stand: 'in Arbeit' },
  ] as { text: string; stand: MusterStand }[],
  planen: 'Wir können für Hamburg bis zu 500 Flaschen im Monat einplanen und liefern innerhalb von fünf Werktagen. Wenn es einmal eng wird, erfährst du es zuerst.',
  erfolg: 'Du bekommst eine Provision auf jeden Auftrag aus deinem Gebiet, auch auf Nachbestellungen. Hamburg gehört dir als festes Gebiet. Wie hoch die Provision ist, besprechen wir offen im ersten Gespräch.',
  einsatz: 'Einer von uns dreien ist dein fester Ansprechpartner, auf Deutsch und Englisch, einen Tag pro Woche. Auf Nachrichten antworten wir spätestens am nächsten Werktag.',
  schritte: [
    { wann: 'Januar', titel: 'Kennenlernen', text: 'Ein Videogespräch, ganz ohne Verpflichtung.' },
    { wann: 'Februar', titel: 'Besuch', text: 'Du kommst zu uns in die Brennerei. Danach machen wir zwei Tastings in Hamburg.' },
    { wann: 'März', titel: 'Start', text: 'Wir beginnen mit fünf Bars und einer Probezeit von sechs Monaten.' },
  ],
  stufen: ['Erste Idee', 'Konkrete Richtung', 'Gut vorbereitet', 'Startklar'],
  stufe: 2,
  einschaetzung: 'Der Gin, der Lieferweg und das Budget stehen. Das Lager in Deutschland klären wir gerade.',
}
