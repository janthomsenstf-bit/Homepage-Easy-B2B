// Beispielantworten für die Fragen an den Suchenden, je Kategorie.
// Je Kategorie erzählen dieselben zwei erfundenen Unternehmen durchgehend: erst das eine, dann das andere.
// Sie dienen nur zur Orientierung und werden nirgends übernommen. Grundsatz wie in kategorien.ts:
// Gesucht wird eine Zusammenarbeit, nichts wird direkt verkauft oder angeboten.

import type { KategorieKey } from './kategorien'

/** Bei „mustHaves“ stehen drei einzelne Bedingungen, sonst zwei bis drei vollständige Antworten. */
export const BEISPIELE: Record<KategorieKey, Record<string, string[]>> = {
  // Gin-Brennerei aus Dänemark, Hersteller von Büromöbeln aus Deutschland
  vertrieb: {
    ziel: [
      'Brennerei aus Dänemark sucht Vertriebspartner für Bars in Norddeutschland',
      'Büromöbel-Hersteller sucht Handelsvertretung in Dänemark',
      'Bio-Bäckerei sucht Partner mit Kontakten zu Hofläden',
    ],
    beschreibung: [
      'Wir sind eine Brennerei mit sechs Leuten. Mit einer Handelsagentur möchten wir Bars in Norddeutschland gewinnen und langfristig zusammenarbeiten.',
      'Wir fertigen Büromöbel mit 40 Mitarbeitenden. Mit einer Vertretung in Dänemark wollen wir Architekten und Büroplaner erreichen.',
    ],
    mustHaves: ['Kontakte zu Bars oder Restaurants', 'Spricht Deutsch und Englisch', 'Mindestens ein Tag pro Woche Zeit'],
    erreichen: ['In einem Jahr arbeiten wir fest mit 15 Bars zusammen.', 'Nach zwölf Monaten haben wir fünf gemeinsame Projekte mit Büroplanern umgesetzt.'],
    aufgaben: [
      'Der Partner besucht die Bars und hält Kontakt. Wir schulen das Barpersonal, stellen Muster und kommen zu den ersten Terminen mit.',
      'Der Partner findet Projekte und begleitet die Kunden. Wir planen, fertigen, montieren und schulen ihn bei uns im Werk.',
    ],
    einsatz: [
      'Unsere Vertriebsleitung, auf Deutsch und Englisch, einen Tag pro Woche. Ein Budget für Verkostungen ist da.',
      'Der Geschäftsführer selbst, auf Englisch, zwei Tage im Monat.',
    ],
    kennenlernen: [
      'Du besuchst uns in der Brennerei, danach gehen wir zusammen zu drei Bars. Start ab März 2027.',
      'Erst ein Videogespräch, dann ein Pilotprojekt mit einem Kunden im Herbst.',
    ],
    vertrieb_region: ['Hamburg und Kiel, zuerst Cocktailbars und kleine Hotels.', 'Großraum Kopenhagen, zuerst Architekten und Büroplaner.'],
    vertrieb_erfahrung: [
      'In Dänemark arbeiten wir mit 60 Bars, in Deutschland noch mit keiner. Kennzeichnung und Preisliste sind fertig, das Werbematerial noch nicht.',
      'Zwei Projekte in Dänemark haben wir schon umgesetzt. Der Katalog ist auf Englisch fertig, auf Dänisch noch offen.',
    ],
    vertrieb_leisten: [
      'Wir schaffen bis zu 500 Flaschen im Monat und liefern in fünf Werktagen.',
      'Etwa 20 Arbeitsplätze pro Woche, mit vier bis sechs Wochen Vorlauf.',
    ],
    vertrieb_teilen: [
      'Mit einer Provision auf jeden Auftrag und Norddeutschland als festem Gebiet.',
      'Provision je Projekt. Über ein festes Gebiet sprechen wir nach der Probezeit.',
      'Das ist noch offen. Wir möchten es gern gemeinsam festlegen.',
    ],
  },
  // Möbelhändler aus Deutschland, Maschinenbauer aus Dänemark
  lieferung: {
    ziel: [
      'Möbelhändler sucht Tischlerei für gemeinsame Kleinserien',
      'Maschinenbauer aus Dänemark sucht Partner für Metallteile',
      'Naturkosmetik-Marke sucht Betrieb für die gemeinsame Herstellung',
    ],
    beschreibung: [
      'Wir sind ein Möbelhändler mit drei Filialen. Mit einer Tischlerei möchten wir eine eigene Tischserie entwickeln und dauerhaft fertigen.',
      'Wir bauen Verpackungsmaschinen und suchen einen Metallbetrieb in Schleswig-Holstein, der mit uns plant und über Jahre fertigt.',
    ],
    mustHaves: ['Erfahrung mit Massivholz', 'Kleinserien ab 20 Stück möglich', 'Holz aus nachhaltiger Forstwirtschaft'],
    erreichen: ['Nach einem Jahr steht unsere gemeinsame Tischserie in allen drei Filialen.', 'In zwölf Monaten kommen alle Blechteile für eine Maschine aus einer Hand.'],
    aufgaben: [
      'Der Partner fertigt und bringt sein Wissen über Holz ein. Wir entwerfen, beraten die Kunden und stellen Zeichnungen, Musterstück und Beschläge.',
      'Der Partner fertigt, prüft und verpackt. Wir geben Zeichnungen, Mengenplan und die Werkzeuge für Sonderteile.',
    ],
    einsatz: [
      'Unsere Einkaufsleitung, auf Deutsch und Englisch, zwei Tage im Monat. Das Budget für die erste Serie ist freigegeben.',
      'Unser Konstrukteur, auf Dänisch und Englisch, für alle Fragen. Ein Budget für Muster ist da.',
    ],
    kennenlernen: [
      'Wir besuchen deine Werkstatt und bauen im April ein Musterstück. Die erste Serie folgt im Sommer 2027.',
      'Zuerst ein Videogespräch, danach eine Probeserie mit 50 Teilen, frühestens im Mai.',
    ],
    lieferung_was: ['Esstische aus Eiche in drei Größen.', 'Gehäuse und Halterungen aus Edelstahl für unsere Maschinen.'],
    lieferung_umfang: [
      'Etwa 20 Tische im Monat. Wir planen drei Monate voraus und nehmen ab, was für den nächsten Monat vereinbart ist.',
      'Rund 300 Teile im Quartal. Die Mengen stimmen wir jedes Quartal ab und sichern eine Mindestmenge zu.',
    ],
    lieferung_nachweise: ['Sauber geölte Oberflächen und ein Nachweis über die Herkunft des Holzes.', 'Maße nach Zeichnung, Prüfprotokoll je Lieferung und Materialzeugnis.'],
    lieferung_regeln: ['Preise prüfen wir einmal im Jahr gemeinsam. Fehler klären wir innerhalb einer Woche.', 'Steigt der Materialpreis stark, sprechen wir sofort darüber. Fehlerhafte Teile werden ersetzt.'],
  },
  // Bauunternehmen aus Dänemark, Campingplatz aus Deutschland
  einkauf: {
    ziel: [
      'Bauunternehmen sucht Einkaufsquelle für 25 mobile Toiletten in Kopenhagen',
      'Campingplatz an der Ostsee sucht Quelle für zwölf kleine Holzhütten',
      'Hotel sucht 80 gebrauchte Stühle aus dänischer Fertigung',
    ],
    beschreibung: [
      'Wir sind ein Bauunternehmen mit 120 Leuten. Für eine große Baustelle in Kopenhagen suchen wir jemanden, der uns berät und 25 mobile Toiletten mit je zwei Kabinen beschaffen kann.',
      'Wir betreiben einen Campingplatz an der Ostsee. Für die neue Saison suchen wir einen Betrieb in Dänemark, der mit uns zwölf einfache Holzhütten plant und liefert.',
    ],
    mustHaves: ['25 gleiche Einheiten verfügbar', 'Lieferung in den Kalenderwochen 20 bis 22', 'Ersatzteile für mindestens fünf Jahre'],
    erreichen: ['Anfang Juni stehen alle 25 Einheiten, und wir haben eine feste Quelle für die nächsten Baustellen.', 'Zum Saisonstart sind alle zwölf Hütten bezugsfertig.'],
    aufgaben: [
      'Der Partner berät, beschafft und liefert. Wir laden ab, schließen an und stellen Stapler und Leute.',
      'Der Partner baut die Hütten vor und zeigt uns den Aufbau. Wir bereiten die Stellplätze vor und packen mit an.',
    ],
    einsatz: [
      'Unsere Einkaufsleitung, auf Dänisch, Englisch und Deutsch, einen Tag pro Woche. Das Budget ist freigegeben.',
      'Die Platzleitung, auf Deutsch und Englisch. Ein Budget für das erste Jahr ist da.',
    ],
    kennenlernen: [
      'Erst ein Telefonat, dann schauen wir uns eine Einheit bei dir an. Bestellen möchten wir bis Ende März.',
      'Wir besuchen deine Werkstatt im Januar und bauen im Februar eine Musterhütte auf.',
    ],
    einkauf_was: ['25 mobile Toiletten mit je zwei getrennten Kabinen, neu oder sehr gut erhalten.', 'Zwölf Holzhütten für je vier Personen, ungefähr 15 Quadratmeter, ohne Bad.'],
    einkauf_lieferung: ['Nach Kopenhagen in den Kalenderwochen 20 bis 22, gern in drei Teillieferungen.', 'Nach Fehmarn bis Mitte März, alle zusammen oder in zwei Etappen.'],
    einkauf_anforderungen: ['Robust genug für zwei Jahre Baustelle, mit Anschluss für Wasser und Abwasser. Dazu eine Anleitung auf Dänisch oder Englisch.', 'Winterfestes Holz aus nachhaltiger Forstwirtschaft und ein Nachweis zum Brandschutz.'],
    einkauf_danach: ['Zwei weitere Baustellen sind geplant. Passt es, fragen wir dich zuerst.', 'Erst einmal einmalig. Läuft die Saison gut, kommen acht Hütten dazu.'],
  },
  // Bauunternehmen aus Deutschland, Messebauer aus Dänemark
  projekt: {
    ziel: [
      'Bauunternehmen sucht Elektrobetrieb für Hallenausbau in Flensburg',
      'Messebauer aus Dänemark sucht Partner für eine Messe in Hamburg',
      'Planungsbüro sucht Zimmerei für ein Ferienhaus-Projekt',
    ],
    beschreibung: [
      'Wir sind ein Bauunternehmen mit 25 Leuten und bauen eine Lagerhalle aus. Die Elektrik möchten wir mit einem festen Partner umsetzen.',
      'Wir sind Messebauer aus Aarhus und suchen einen Montagebetrieb im Raum Hamburg, der mit uns einen großen Stand aufbaut und abbaut.',
    ],
    mustHaves: ['Eingetragener Elektro-Meisterbetrieb', 'Vier Leute ab Mai vor Ort', 'Erfahrung mit Gewerbebau'],
    erreichen: ['Die Halle ist Ende August fertig und abgenommen.', 'Der Stand steht pünktlich, und wir planen schon die nächste Messe zusammen.'],
    aufgaben: [
      'Der Partner übernimmt die Elektrik. Wir machen Trockenbau, Bauleitung und Abnahme.',
      'Der Partner stellt Leute und Werkzeug vor Ort. Wir planen, leiten das Projekt und bringen das Material.',
    ],
    einsatz: [
      'Unser Bauleiter ist täglich vor Ort, auf Deutsch. Jeden Montag stimmen wir uns kurz ab. Das Budget ist freigegeben.',
      'Unsere Projektleiterin, auf Englisch und Deutsch, die ganze Aufbauwoche. Das Budget steht.',
    ],
    kennenlernen: [
      'Wir treffen uns auf der Baustelle und gehen den Plan durch. Baubeginn ist am 3. Mai 2027.',
      'Ein Videogespräch mit dem Standplan im Februar, danach ein Treffen in Hamburg.',
    ],
    projekt_was: ['Ausbau einer Lagerhalle mit 800 Quadratmetern in Flensburg.', 'Aufbau eines Messestands mit 120 Quadratmetern in Hamburg.'],
    projekt_zeitraum: ['Mai bis August 2027. Das Ende ist fest, beim Beginn sind zwei Wochen Spielraum.', 'Fünf Tage im April. Der Termin ist fest, weil die Messe beginnt.'],
    projekt_leute: ['Vier Elektriker, davon ein Meister.', 'Sechs Monteure, zwei davon mit Staplerschein.'],
    projekt_abrechnung: [
      'Material und Unterkunft stellen wir, Werkzeug bringt der Partner mit. Abrechnung nach Aufmaß, alle vier Wochen.',
      'Material und Hebebühne kommen von uns. Festpreis, eine Hälfte vor dem Aufbau und eine danach.',
    ],
  },
  // Maschinenbauer aus Deutschland, Hersteller von Wärmepumpen aus Dänemark
  service: {
    ziel: [
      'Maschinenbauer sucht Wartungspartner in Jütland',
      'Hersteller von Wärmepumpen sucht Servicebetrieb in Schleswig-Holstein',
      'Softwarefirma sucht Partner für die Kundenbetreuung auf Dänisch',
    ],
    beschreibung: [
      'Wir bauen Abfüllanlagen. Mit einem Wartungsbetrieb in Jütland möchten wir unsere Kunden in Dänemark dauerhaft gut betreuen.',
      'Wir stellen Wärmepumpen her und suchen einen Heizungsbetrieb in Norddeutschland, der mit uns Wartung und Reparatur übernimmt.',
    ],
    mustHaves: ['Erfahrung mit Industriemaschinen', 'Innerhalb von 24 Stunden vor Ort', 'Spricht Dänisch und Englisch'],
    erreichen: ['In einem Jahr werden alle zwölf Anlagen in Dänemark von unserem Partner betreut.', 'Jeder Kunde in Schleswig-Holstein bekommt innerhalb von zwei Tagen Hilfe.'],
    aufgaben: [
      'Der Partner wartet, repariert und spricht vor Ort mit dem Kunden. Wir nehmen die Anrufe an und liefern Ersatzteile.',
      'Der Partner fährt zum Kunden. Wir planen die Termine und helfen bei schwierigen Fällen.',
    ],
    einsatz: [
      'Unsere Serviceleitung, auf Deutsch und Englisch, werktags am Telefon. Die ersten vier Einsätze begleitet ein Techniker von uns.',
      'Unser Kundendienst, auf Dänisch und Deutsch, dazu zwei Schulungstage im Quartal.',
    ],
    kennenlernen: [
      'Du siehst dir bei uns im Werk eine Anlage an, danach machen wir einen Einsatz zusammen. Start ab April 2027.',
      'Ein Schulungstag bei uns, danach drei Monate Probe. Spätestens im September, vor der Heizsaison.',
    ],
    service_kunden: ['Zwölf Molkereien und Brauereien zwischen Aarhus und Esbjerg.', 'Etwa 80 Haushalte zwischen Flensburg und Kiel.'],
    service_arbeiten: [
      'Zwei Wartungen im Jahr je Anlage und etwa eine Reparatur im Monat. Steht eine Anlage still, innerhalb von 24 Stunden.',
      'Zusammen etwa zehn Einsätze im Monat. Im Winter innerhalb von zwei Tagen, im Sommer nach Absprache.',
    ],
    service_einarbeitung: ['Drei Tage Schulung im Werk, Handbücher auf Englisch und ein kleines Ersatzteillager.', 'Ein Schulungstag, Videos zu jeder Reparatur und Ersatzteile über Nacht.'],
    service_verguetung: ['Nach Stunden und Anfahrt, Abrechnung einmal im Monat.', 'Feste Pauschale je Wartung, Reparaturen nach Aufwand.'],
  },
  // Käserei aus Dänemark, Softwarefirma aus Deutschland
  entwicklung: {
    ziel: [
      'Käserei aus Dänemark sucht Weinhandlung für gemeinsame Abende',
      'Softwarefirma sucht Handwerksbetrieb, der eine neue App mit uns testet',
      'Designbüro sucht Hersteller für eine Lampe aus altem Holz',
    ],
    beschreibung: [
      'Wir sind eine kleine Käserei auf Fünen. Mit einer Weinhandlung in Norddeutschland möchten wir Abende zu Käse und Wein entwickeln.',
      'Wir sind acht Entwickler und haben eine App für die Baustelle gebaut. Mit einem Handwerksbetrieb möchten wir sie im Alltag testen.',
    ],
    mustHaves: ['Eigener Laden mit Platz für Gäste', 'Freude am Ausprobieren', 'Zeit für ein Treffen im Monat'],
    erreichen: ['Sechs gemeinsame Abende in einem Jahr, jeder mit mindestens 20 Gästen.', 'Nach sechs Monaten nutzt der ganze Betrieb die App gern.'],
    aufgaben: ['Der Partner stellt den Raum und lädt ein. Wir bringen den Käse und führen durch den Abend.', 'Der Partner testet und sagt offen, was stört. Wir verbessern die App jede Woche.'],
    einsatz: [
      'Die Inhaberin, auf Englisch und etwas Deutsch, zwei Tage im Monat. Ein kleines Budget für Einladungen ist da.',
      'Unsere Produktleitung, auf Deutsch, und zwei Entwickler. Die Kosten der Testphase tragen wir.',
    ],
    kennenlernen: [
      'Wir kommen mit einer Käseauswahl vorbei und probieren zusammen. Der erste Abend soll im Mai 2027 stattfinden.',
      'Ein Besuch in deinem Betrieb, danach zwei Wochen Test. Wir können sofort anfangen.',
    ],
    entwicklung_was: ['Eine Reihe von Genussabenden. Beide Häuser lernen dadurch neue Gäste kennen.', 'Eine App, mit der Handwerker Stunden und Material direkt auf der Baustelle erfassen.'],
    entwicklung_stand: ['Der Ablauf steht. Uns fehlen der Ort und das Wissen über Wein.', 'Die App läuft. Uns fehlt die Erfahrung aus dem Alltag.'],
    entwicklung_test: ['Wir machen zwei Probeabende. Kommen Gäste wieder, geht es weiter.', 'Vier Wochen Test. Es klappt, wenn das Team weniger Zettel schreibt.'],
    entwicklung_teilen: [
      'Jeder trägt seine Kosten, die Einnahmen teilen wir zur Hälfte. Die Idee gehört beiden.',
      'Die Entwicklung zahlen wir, und die App gehört uns. Der Partner nutzt sie später dauerhaft günstiger.',
    ],
  },
  // Tischlerei aus Deutschland, Hotel aus Dänemark
  bildung: {
    ziel: [
      'Tischlerei sucht Partnerbetrieb in Dänemark für Azubi-Austausch',
      'Hotel aus Dänemark sucht Haus in Deutschland zum gegenseitigen Lernen',
      'Pflegedienst sucht Partner für den Austausch von Erfahrungen',
    ],
    beschreibung: [
      'Wir sind eine Tischlerei mit vier Azubis und suchen einen ähnlichen Betrieb in Dänemark. Unsere Azubis sollen sehen, wie dort gearbeitet wird.',
      'Wir sind ein Hotel mit 60 Zimmern und suchen ein ähnliches Haus an der Ostsee. Mitarbeitende beider Häuser sollen für eine Woche tauschen.',
    ],
    mustHaves: ['Bildet selbst aus', 'Feste Betreuung für die Teilnehmenden', 'Verständigung auf Englisch'],
    erreichen: ['Jedes Jahr waren zwei Azubis von jeder Seite im anderen Betrieb.', 'Nach einem Jahr haben acht Mitarbeitende getauscht und je eine Idee umgesetzt.'],
    aufgaben: ['Jeder Betrieb betreut seine Gäste selbst. Die Planung machen wir zusammen.', 'Wir kümmern uns um Termine und Reise. Der Partner plant die Woche in seinem Haus.'],
    einsatz: [
      'Unser Ausbilder, auf Deutsch und Englisch, einen Tag im Monat. Reisekosten sind eingeplant.',
      'Unsere Personalleitung, auf Dänisch und Englisch. Jeder Gast bekommt dazu eine feste Kollegin zur Seite.',
    ],
    kennenlernen: [
      'Erst besuchen sich die beiden Ausbilder. Der erste Austausch soll im Herbst 2027 stattfinden.',
      'Ein Videogespräch, danach ein Wochenende bei uns im Haus, am liebsten im November.',
    ],
    bildung_wer: [
      'Azubis im zweiten und dritten Lehrjahr: Möbelbau, moderne Maschinen und Umgang mit Kunden.',
      'Mitarbeitende aus Empfang und Küche: Umgang mit Gästen, Frühstück und Abläufe im Team.',
    ],
    bildung_form: ['Zwei Wochen einmal im Jahr, vor Ort im Betrieb.', 'Eine Woche zweimal im Jahr, dazwischen ein kurzes Gespräch online.'],
    bildung_kosten: ['Jeder zahlt die Reise seiner Leute. Unterkunft stellt der Gastbetrieb. Die Versicherung klären wir vorher.', 'Die Gäste wohnen kostenlos im Haus. Die Reise zahlt der eigene Betrieb.'],
    bildung_gegenzug: ['Seine Azubis lernen bei uns das Arbeiten mit Massivholz.', 'Sein Team lernt, wie wir Gäste aus Skandinavien betreuen.'],
  },
  // Zwei Nachbarunternehmen mit freien Ideen
  anderes: {
    ziel: [
      'Kaffeerösterei sucht Betrieb zum Teilen einer Lagerhalle',
      'Fahrradladen aus Dänemark sucht Partner für eine Radtour über die Grenze',
      'Familienbetrieb sucht Austausch mit Unternehmen in gleicher Lage',
    ],
    beschreibung: [
      'Wir sind eine Rösterei mit zehn Leuten und nutzen unsere Halle nur zur Hälfte. Wir möchten sie mit einem Betrieb teilen und uns gegenseitig aushelfen.',
      'Wir sind ein Fahrradladen in Sønderborg. Mit einem Laden oder Verein in Flensburg möchten wir jedes Jahr eine Radtour über die Grenze veranstalten.',
    ],
    mustHaves: ['Standort nahe der Grenze', 'Langfristiges Interesse', 'Offene Absprachen'],
    erreichen: ['Beide Betriebe sparen Kosten und helfen sich gegenseitig aus.', 'Im ersten Jahr fahren 50 Leute mit.'],
    aufgaben: ['Wir verwalten die Halle. Der Partner kümmert sich um seinen Bereich und hilft bei Anlieferungen.', 'Wir planen die Strecke in Dänemark, der Partner die Strecke in Deutschland.'],
    einsatz: [
      'Der Inhaber, auf Deutsch, ein paar Stunden im Monat. Größere Kosten sind nicht geplant.',
      'Die Inhaberin, auf Dänisch, Deutsch und Englisch, etwa zehn Tage im Jahr.',
    ],
    kennenlernen: [
      'Du schaust dir die Halle an, und wir trinken einen Kaffee. Es kann jederzeit losgehen.',
      'Wir fahren die Strecke im Februar gemeinsam ab, die Tour soll im Juni sein.',
    ],
    anderes_nutzen: ['Er spart Miete und hat jemanden, der im Notfall einspringt.', 'Er lernt neue Kunden aus Dänemark kennen und wird bekannter.'],
    anderes_unklar: ['Wir wissen noch nicht, wie wir die Kosten fair teilen.', 'Wir sind unsicher, welche Genehmigungen nötig sind.'],
  },
}
