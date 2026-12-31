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
      'Wir möchten mit einem Partner Bars in Hamburg und Kiel gewinnen. Uns ist wichtig, dass er die Szene kennt und langfristig dabei ist.',
      'Wir wollen gemeinsam Architekten und Büroplaner in Dänemark erreichen. Der Partner führt die Gespräche, wir planen und fertigen.',
    ],
    mustHaves: ['Kontakte zu Bars oder Restaurants', 'Spricht Deutsch und Englisch', 'Mindestens ein Tag pro Woche Zeit'],
    wer: [
      'Wir sind eine Brennerei mit sechs Leuten und suchen eine Handelsagentur, die Bars in Norddeutschland betreut.',
      'Wir fertigen Büromöbel mit 40 Mitarbeitenden und suchen eine selbstständige Vertretung für Dänemark.',
    ],
    erreichen: ['In einem Jahr arbeiten wir fest mit 15 Bars zusammen.', 'Nach zwölf Monaten haben wir fünf gemeinsame Projekte mit Büroplanern umgesetzt.'],
    aufgaben: [
      'Der Partner besucht die Bars und hält Kontakt. Wir schulen, liefern und kümmern uns um das Material.',
      'Der Partner findet Projekte und begleitet die Kunden. Wir übernehmen Planung, Fertigung und Montage.',
    ],
    einsatz: ['Bei uns ist ein Tag pro Woche fest eingeplant, dazu ein Budget für gemeinsame Verkostungen.', 'Unsere Vertriebsleitung nimmt sich zwei Tage im Monat. Ein Messebudget ist da.'],
    erreichbar: ['Unsere Vertriebsleitung, auf Deutsch und Englisch, Antwort innerhalb von zwei Tagen.', 'Der Geschäftsführer selbst, auf Englisch, meist noch am selben Tag.'],
    kennenlernen: ['Du besuchst uns in der Brennerei, danach gehen wir gemeinsam zu drei Bars.', 'Erst ein Videogespräch, dann ein Pilotprojekt mit einem Kunden.'],
    beginn: ['Ab März 2027, wir sind startklar.', 'Im Herbst, vorher übersetzen wir noch unsere Unterlagen.'],
    vertrieb_region: ['Hamburg und Kiel, zuerst Cocktailbars und kleine Hotels.', 'Großraum Kopenhagen, zuerst Architekten und Büroplaner.'],
    vertrieb_erfahrung: ['In Dänemark arbeiten wir mit 60 Bars. In Deutschland haben wir noch keine Partner.', 'Wir haben schon zwei Projekte in Dänemark umgesetzt, beide über Empfehlung.'],
    vertrieb_vorbereitet: ['Kennzeichnung auf Deutsch ist fertig, die Preisliste auch. Das Werbematerial ist noch in Arbeit.', 'Katalog auf Englisch ist fertig, die dänische Fassung ist noch offen.'],
    vertrieb_leisten: ['Bis zu 500 Flaschen im Monat, Lieferung in fünf Werktagen.', 'Bis zu 20 Arbeitsplätze pro Woche, Lieferzeit vier bis sechs Wochen.'],
    vertrieb_hilfe: ['Wir stellen Muster, schulen das Barpersonal und kommen zu den ersten Terminen mit.', 'Du bekommst Musterstücke, eine Schulung im Werk und Hilfe bei der Planung.'],
    vertrieb_teilen: ['Der Partner bekommt eine Provision auf jeden Auftrag und Norddeutschland als festes Gebiet.', 'Provision je Projekt. Über ein festes Gebiet sprechen wir nach der Probezeit.'],
  },
  // Möbelhändler aus Deutschland, Maschinenbauer aus Dänemark
  lieferung: {
    ziel: [
      'Möbelhändler sucht Tischlerei für gemeinsame Kleinserien',
      'Maschinenbauer aus Dänemark sucht Partner für Metallteile',
      'Naturkosmetik-Marke sucht Betrieb für die gemeinsame Herstellung',
    ],
    beschreibung: [
      'Wir möchten mit einer Tischlerei eine eigene Tischserie entwickeln und dauerhaft fertigen. Wichtig sind uns gute Qualität und offene Absprachen.',
      'Wir suchen einen Metallbetrieb, der mit uns Teile abstimmt und über Jahre fertigt. Wir planen lieber gemeinsam als jedes Mal neu anzufragen.',
    ],
    mustHaves: ['Erfahrung mit Massivholz', 'Kleinserien ab 20 Stück möglich', 'Holz aus nachhaltiger Forstwirtschaft'],
    wer: [
      'Wir sind ein Möbelhändler mit drei Filialen und suchen eine Tischlerei, die mit uns eine Serie aufbaut.',
      'Wir bauen Verpackungsmaschinen und suchen einen Metallbetrieb in Schleswig-Holstein.',
    ],
    erreichen: ['Nach einem Jahr steht unsere gemeinsame Tischserie in allen drei Filialen.', 'In zwölf Monaten kommen alle Blechteile für eine Maschine aus einer Hand.'],
    aufgaben: ['Wir entwerfen, verkaufen und beraten die Kunden. Der Partner fertigt und bringt sein Wissen über Holz ein.', 'Wir liefern Zeichnungen und Mengenplan. Der Partner fertigt, prüft und verpackt.'],
    einsatz: ['Unsere Einkäuferin hat zwei Tage im Monat dafür Zeit. Das Budget für die erste Serie ist freigegeben.', 'Ein Konstrukteur steht für Fragen bereit. Das Budget für Muster ist eingeplant.'],
    erreichbar: ['Unsere Einkaufsleitung, auf Deutsch und Englisch, Antwort am nächsten Werktag.', 'Unser Konstrukteur, auf Dänisch und Englisch, Antwort innerhalb von zwei Tagen.'],
    kennenlernen: ['Wir besuchen deine Werkstatt und bauen danach zusammen ein Musterstück.', 'Zuerst ein Videogespräch, danach eine Probeserie mit 50 Teilen.'],
    beginn: ['Muster im April, die erste Serie im Sommer 2027.', 'Sobald die Probeserie passt, frühestens im Mai.'],
    lieferung_was: ['Esstische aus Eiche in drei Größen.', 'Gehäuse und Halterungen aus Edelstahl für unsere Maschinen.'],
    lieferung_umfang: ['Etwa 20 Tische im Monat, das ganze Jahr über.', 'Rund 300 Teile im Quartal, meist in drei Lieferungen.'],
    lieferung_nachweise: ['Sauber geölte Oberflächen und ein Nachweis über die Herkunft des Holzes.', 'Maße nach Zeichnung, Prüfprotokoll je Lieferung und Materialzeugnis.'],
    lieferung_bereit: ['Zeichnungen, ein Musterstück und die Beschläge.', 'Technische Zeichnungen und die Werkzeuge für zwei Sonderteile.'],
    lieferung_planung: ['Wir planen immer drei Monate voraus. Was für den nächsten Monat vereinbart ist, nehmen wir ab.', 'Jedes Quartal stimmen wir die Mengen ab und sichern eine Mindestmenge zu.'],
    lieferung_regeln: ['Preise prüfen wir einmal im Jahr gemeinsam. Fehler klären wir innerhalb einer Woche.', 'Steigt der Materialpreis stark, sprechen wir sofort darüber. Fehlerhafte Teile werden ersetzt.'],
  },
  // Bauunternehmen aus Deutschland, Messebauer aus Dänemark
  projekt: {
    ziel: [
      'Bauunternehmen sucht Elektrobetrieb für Hallenausbau in Flensburg',
      'Messebauer aus Dänemark sucht Partner für eine Messe in Hamburg',
      'Planungsbüro sucht Zimmerei für ein Ferienhaus-Projekt',
    ],
    beschreibung: [
      'Wir bauen eine Lagerhalle aus und möchten die Elektrik mit einem festen Partner umsetzen. Wichtig sind uns klare Absprachen und Termintreue.',
      'Wir bauen einen großen Messestand und suchen ein Team vor Ort, das mit uns aufbaut und abbaut.',
    ],
    mustHaves: ['Eingetragener Elektro-Meisterbetrieb', 'Vier Leute ab Mai vor Ort', 'Erfahrung mit Gewerbebau'],
    wer: [
      'Wir sind ein Bauunternehmen mit 25 Leuten und suchen einen Elektrobetrieb für ein gemeinsames Projekt.',
      'Wir sind Messebauer aus Aarhus und suchen einen Montagebetrieb im Raum Hamburg.',
    ],
    erreichen: ['Die Halle ist Ende August fertig und abgenommen.', 'Der Stand steht pünktlich, und wir planen schon die nächste Messe zusammen.'],
    aufgaben: ['Der Partner übernimmt die Elektrik. Wir machen Trockenbau, Bauleitung und Abnahme.', 'Wir planen und bringen das Material. Der Partner stellt Leute und Werkzeug vor Ort.'],
    einsatz: ['Unser Bauleiter ist täglich vor Ort. Das Budget ist freigegeben.', 'Zwei Leute von uns sind die ganze Woche dabei. Das Budget steht.'],
    erreichbar: ['Unser Bauleiter, auf Deutsch, telefonisch jeden Tag.', 'Unsere Projektleiterin, auf Englisch und Deutsch, Antwort noch am selben Tag.'],
    kennenlernen: ['Wir treffen uns auf der Baustelle und gehen den Plan gemeinsam durch.', 'Ein Videogespräch mit dem Standplan, danach ein Treffen in Hamburg.'],
    beginn: ['Baubeginn ist am 3. Mai 2027.', 'Vorbereitung ab Februar, Aufbau in der zweiten Aprilwoche.'],
    projekt_was: ['Ausbau einer Lagerhalle mit 800 Quadratmetern in Flensburg.', 'Aufbau eines Messestands mit 120 Quadratmetern in Hamburg.'],
    projekt_zeitraum: ['Mai bis August 2027. Das Ende ist fest, beim Beginn sind zwei Wochen Spielraum.', 'Fünf Tage im April. Der Termin ist fest, weil die Messe beginnt.'],
    projekt_leute: ['Vier Elektriker, davon ein Meister.', 'Sechs Monteure, zwei davon mit Staplerschein.'],
    projekt_material: ['Material stellen wir. Werkzeug bringt der Partner mit. Um Unterkünfte kümmern wir uns.', 'Material und Hebebühne kommen von uns. Unterkunft ist nicht nötig, wenn das Team aus der Nähe kommt.'],
    projekt_leitung: ['Unser Bauleiter leitet das Projekt. Jeden Montag stimmen wir uns kurz vor Ort ab.', 'Unsere Projektleiterin. Wir sprechen uns jeden Morgen vor dem Start ab.'],
    projekt_abrechnung: ['Nach Aufmaß, mit Abschlägen alle vier Wochen.', 'Zum Festpreis, eine Hälfte vor dem Aufbau und eine danach.'],
  },
  // Maschinenbauer aus Deutschland, Hersteller von Wärmepumpen aus Dänemark
  service: {
    ziel: [
      'Maschinenbauer sucht Wartungspartner in Jütland',
      'Hersteller von Wärmepumpen sucht Servicebetrieb in Schleswig-Holstein',
      'Softwarefirma sucht Partner für die Kundenbetreuung auf Dänisch',
    ],
    beschreibung: [
      'Unsere Kunden in Dänemark sollen schnell Hilfe bekommen. Dafür möchten wir mit einem Betrieb vor Ort dauerhaft zusammenarbeiten.',
      'Wir möchten unsere Kunden in Norddeutschland gemeinsam mit einem Heizungsbetrieb gut betreuen, von der Wartung bis zur Reparatur.',
    ],
    mustHaves: ['Erfahrung mit Industriemaschinen', 'Innerhalb von 24 Stunden vor Ort', 'Spricht Dänisch und Englisch'],
    wer: [
      'Wir bauen Abfüllanlagen und suchen einen Wartungsbetrieb in Jütland.',
      'Wir stellen Wärmepumpen her und suchen einen Heizungsbetrieb mit eigenem Kundendienst.',
    ],
    erreichen: ['In einem Jahr werden alle zwölf Anlagen in Dänemark von unserem Partner betreut.', 'Jeder Kunde in Schleswig-Holstein bekommt innerhalb von zwei Tagen Hilfe.'],
    aufgaben: ['Der Partner wartet und repariert. Wir helfen am Telefon und liefern Ersatzteile.', 'Der Partner fährt zum Kunden. Wir nehmen die Meldungen an und planen die Termine.'],
    einsatz: ['Ein Techniker von uns begleitet die ersten vier Einsätze. Das Budget für Schulungen ist da.', 'Zwei Schulungstage im Quartal sind eingeplant.'],
    erreichbar: ['Unsere Serviceleitung, auf Deutsch und Englisch, werktags sofort am Telefon.', 'Unser Kundendienst, auf Dänisch und Deutsch, Antwort innerhalb eines Tages.'],
    kennenlernen: ['Du besuchst uns im Werk und siehst dir eine Anlage an. Danach machen wir einen Einsatz zusammen.', 'Ein Schulungstag bei uns, danach drei Monate Probe.'],
    beginn: ['Ab April 2027, die ersten Wartungen stehen dann an.', 'Vor der nächsten Heizsaison, also spätestens im September.'],
    service_kunden: ['Zwölf Molkereien und Brauereien zwischen Aarhus und Esbjerg.', 'Etwa 80 Haushalte zwischen Flensburg und Kiel.'],
    service_arbeiten: ['Zwei Wartungen im Jahr je Anlage, dazu etwa eine Reparatur im Monat.', 'Jährliche Wartung und gelegentlich eine Störung, zusammen etwa zehn Einsätze im Monat.'],
    service_tempo: ['Steht eine Anlage still, innerhalb von 24 Stunden. Sonst reicht eine Woche.', 'Im Winter innerhalb von zwei Tagen, im Sommer nach Absprache.'],
    service_einarbeitung: ['Drei Tage Schulung im Werk, Handbücher auf Englisch und ein kleines Ersatzteillager.', 'Ein Schulungstag, Videos zu jeder Reparatur und Ersatzteile über Nacht.'],
    service_kontakt: ['Den ersten Anruf nehmen wir an. Vor Ort spricht der Partner mit dem Kunden.', 'Der Partner. Bei schwierigen Fällen sind wir dabei.'],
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
      'Wir möchten mit einer Weinhandlung Abende zu Käse und Wein entwickeln und beide Häuser dadurch bekannter machen.',
      'Wir haben eine App für die Baustelle gebaut und möchten sie mit einem Betrieb im Alltag testen und verbessern.',
    ],
    mustHaves: ['Eigener Laden mit Platz für Gäste', 'Freude am Ausprobieren', 'Zeit für ein Treffen im Monat'],
    wer: [
      'Wir sind eine kleine Käserei auf Fünen und suchen eine Weinhandlung in Norddeutschland.',
      'Wir sind acht Entwickler und suchen einen Handwerksbetrieb mit fünf bis zwanzig Leuten.',
    ],
    erreichen: ['Sechs gemeinsame Abende in einem Jahr, jeder mit mindestens 20 Gästen.', 'Nach sechs Monaten nutzt der ganze Betrieb die App gern.'],
    aufgaben: ['Der Partner stellt den Raum und lädt ein. Wir bringen den Käse und führen durch den Abend.', 'Der Partner testet und sagt offen, was stört. Wir verbessern die App jede Woche.'],
    einsatz: ['Zwei Tage im Monat und ein kleines Budget für Einladungen.', 'Zwei Entwickler arbeiten fest daran. Die Kosten für die Testphase tragen wir.'],
    erreichbar: ['Die Inhaberin, auf Englisch und etwas Deutsch, Antwort innerhalb von zwei Tagen.', 'Unsere Produktleitung, auf Deutsch, Antwort am selben Tag.'],
    kennenlernen: ['Wir kommen mit einer Käseauswahl vorbei und probieren zusammen.', 'Ein Besuch in deinem Betrieb, danach zwei Wochen Test mit wenigen Leuten.'],
    beginn: ['Der erste Abend soll im Mai 2027 stattfinden.', 'Sofort, eine erste Fassung der App läuft schon.'],
    entwicklung_was: ['Eine Reihe von Genussabenden. Beide Häuser lernen dadurch neue Gäste kennen.', 'Eine App, mit der Handwerker Stunden und Material direkt auf der Baustelle erfassen.'],
    entwicklung_stand: ['Der Ablauf steht. Uns fehlen der Ort und das Wissen über Wein.', 'Die App läuft. Uns fehlt die Erfahrung aus dem Alltag.'],
    entwicklung_test: ['Wir machen zwei Probeabende. Kommen Gäste wieder, geht es weiter.', 'Vier Wochen Test. Es klappt, wenn das Team weniger Zettel schreibt.'],
    entwicklung_teilen: ['Jeder trägt seine Kosten selbst, die Einnahmen teilen wir zur Hälfte.', 'Die Entwicklung zahlen wir. Der Partner nutzt die App später dauerhaft günstiger.'],
    entwicklung_rechte: ['Die Idee gehört beiden. Jeder darf sie auch allein weiterführen.', 'Die App gehört uns. Daten aus dem Betrieb bleiben vertraulich.'],
  },
  // Tischlerei aus Deutschland, Hotel aus Dänemark
  bildung: {
    ziel: [
      'Tischlerei sucht Partnerbetrieb in Dänemark für Azubi-Austausch',
      'Hotel aus Dänemark sucht Haus in Deutschland zum gegenseitigen Lernen',
      'Pflegedienst sucht Partner für den Austausch von Erfahrungen',
    ],
    beschreibung: [
      'Unsere Azubis sollen sehen, wie in Dänemark gearbeitet wird. Dafür nehmen wir auch gern Azubis vom Partner auf.',
      'Wir möchten, dass Mitarbeitende beider Häuser für eine Woche tauschen und neue Ideen mitbringen.',
    ],
    mustHaves: ['Bildet selbst aus', 'Feste Betreuung für die Teilnehmenden', 'Verständigung auf Englisch'],
    wer: [
      'Wir sind eine Tischlerei mit vier Azubis und suchen einen ähnlichen Betrieb in Dänemark.',
      'Wir sind ein Hotel mit 60 Zimmern und suchen ein Haus ähnlicher Größe an der Ostsee.',
    ],
    erreichen: ['Jedes Jahr waren zwei Azubis von jeder Seite im anderen Betrieb.', 'Nach einem Jahr haben acht Mitarbeitende getauscht und je eine Idee umgesetzt.'],
    aufgaben: ['Jeder Betrieb betreut seine Gäste selbst. Die Planung machen wir zusammen.', 'Wir kümmern uns um Termine und Reise. Der Partner plant die Woche in seinem Haus.'],
    einsatz: ['Unser Ausbilder hat pro Monat einen Tag dafür. Reisekosten sind eingeplant.', 'Eine Woche je Mitarbeitendem und ein Budget für die Fahrt.'],
    erreichbar: ['Unser Ausbilder, auf Deutsch und Englisch, Antwort innerhalb von drei Tagen.', 'Unsere Personalleitung, auf Dänisch und Englisch, Antwort innerhalb von zwei Tagen.'],
    kennenlernen: ['Erst besuchen sich die beiden Ausbilder, danach fahren die ersten Azubis.', 'Ein Videogespräch, danach ein Wochenende bei uns im Haus.'],
    beginn: ['Der erste Austausch soll im Herbst 2027 stattfinden.', 'Außerhalb der Saison, am liebsten im November.'],
    bildung_wer: ['Azubis im zweiten und dritten Lehrjahr.', 'Mitarbeitende aus Empfang und Küche.'],
    bildung_themen: ['Möbelbau, moderne Maschinen und der Umgang mit Kunden.', 'Umgang mit Gästen, Frühstück und Abläufe im Team.'],
    bildung_form: ['Zwei Wochen einmal im Jahr, vor Ort im Betrieb.', 'Eine Woche zweimal im Jahr, dazwischen ein kurzes Gespräch online.'],
    bildung_betreuung: ['Unser Ausbilder, auf Deutsch und Englisch.', 'Jeder Gast bekommt eine feste Kollegin zur Seite, auf Englisch.'],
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
      'Wir nutzen unsere Halle nur zur Hälfte und möchten sie mit einem Betrieb teilen, der gut zu uns passt.',
      'Wir möchten mit einem Partner in Deutschland jedes Jahr eine Radtour für Kunden beider Seiten veranstalten.',
    ],
    mustHaves: ['Standort nahe der Grenze', 'Langfristiges Interesse', 'Offene Absprachen'],
    wer: [
      'Wir sind eine Rösterei mit zehn Leuten und suchen einen Betrieb aus dem Lebensmittelbereich.',
      'Wir sind ein Fahrradladen in Sønderborg und suchen einen Laden oder Verein in Flensburg.',
    ],
    erreichen: ['Beide Betriebe sparen Kosten und helfen sich gegenseitig aus.', 'Im ersten Jahr fahren 50 Leute mit.'],
    aufgaben: ['Wir verwalten die Halle. Der Partner kümmert sich um seinen Bereich und hilft bei Anlieferungen.', 'Wir planen die Strecke in Dänemark, der Partner die Strecke in Deutschland.'],
    einsatz: ['Ein paar Stunden im Monat. Größere Kosten sind nicht geplant.', 'Etwa zehn Tage im Jahr und ein kleines Budget für Verpflegung.'],
    erreichbar: ['Der Inhaber, auf Deutsch, telefonisch am Vormittag.', 'Die Inhaberin, auf Dänisch, Deutsch und Englisch, Antwort innerhalb von zwei Tagen.'],
    kennenlernen: ['Du schaust dir die Halle an, und wir trinken einen Kaffee.', 'Wir fahren die Strecke einmal gemeinsam ab.'],
    beginn: ['Jederzeit, die Halle ist frei.', 'Planung ab Februar, die Tour soll im Juni sein.'],
    anderes_was: ['Eine Lagerhalle teilen und uns bei Personal und Fahrten aushelfen.', 'Einmal im Jahr eine Radtour von Sønderborg nach Flensburg organisieren.'],
    anderes_nutzen: ['Er spart Miete und hat jemanden, der im Notfall einspringt.', 'Er lernt neue Kunden aus Dänemark kennen und wird bekannter.'],
    anderes_unklar: ['Wir wissen noch nicht, wie wir die Kosten fair teilen.', 'Wir sind unsicher, welche Genehmigungen nötig sind.'],
  },
}
