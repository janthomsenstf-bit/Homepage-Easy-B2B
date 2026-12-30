// Startseite, Bereich 2 „Ideen finden“.
// Alle Beispiele sind erfunden und bewusst richtungsneutral formuliert:
// Sie nennen kein Land, damit sich Unternehmen von beiden Seiten der Grenze wiederfinden.
// Grundlage: Sammlung „Ideen & Inspiration“ (Etablering-Homepage), für Easy B2B umgeschrieben.

export const KENNST_DU_DAS = [
  { emoji: '🔨', text: 'Die Baustelle ist drüben. Der Tischler leider nicht.' },
  { emoji: '🍸', text: 'Dein Gin ist zu Hause der Hit. Auf der anderen Seite der Grenze weiß es nur noch keiner.' },
  { emoji: '🛒', text: 'Drüben hätte man deine Produkte gern im Regal. Wenn nur jemand die Tür aufmachen würde.' },
  { emoji: '🧰', text: 'Dein Produkt gehört in den Baumarkt im Nachbarland, nicht ins Lager.' },
  { emoji: '🕯️', text: 'Dein Online-Shop braucht neue Deko. Aber wo kaufst du sie ein?' },
  { emoji: '🌳', text: 'Der Auftrag ist da. Nur der Landschaftsgärtner vor Ort fehlt noch.' },
] as const

export type IdeenBeispiel = { titel: string; wer: string; wen: string; ziel: string }
export type IdeenBranche = { key: string; emoji: string; label: string; gedanke: string; beispiele: IdeenBeispiel[] }

export const IDEEN_BRANCHEN: IdeenBranche[] = [
  {
    key: 'lebensmittel',
    emoji: '🍽️',
    label: 'Lebensmittel & Genuss',
    gedanke:
      'Hier sucht niemand Endkunden. Gesucht werden Partner, die ein Produkt auf der anderen Seite der Grenze mit aufbauen wollen. Am Anfang steht Vertrauen, nicht der schnelle Verkauf.',
    beispiele: [
      {
        titel: 'Gin-Brennerei sucht Vertriebspartner für Bars und Restaurants',
        wer: 'Eine kleine Brennerei mit ausgezeichneten Gins. Zu Hause läuft es im Fachhandel schon gut.',
        wen: 'Eine Handelsagentur mit Kontakten zu Restaurants, Cocktailbars und Hotels auf der anderen Seite der Grenze.',
        ziel: 'Die Marke dort Schritt für Schritt in der Gastronomie bekannt machen.',
      },
      {
        titel: 'Familienbetrieb mit Fischspezialitäten sucht Feinkost-Großhändler',
        wer: 'Seit über 20 Jahren räuchern und verarbeiten wir Fisch, traditionell und in kleinen Mengen.',
        wen: 'Einen Großhändler oder Importeur mit Zugang zu Feinkostläden und guter Gastronomie im Nachbarland.',
        ziel: 'Ein verlässlicher Vertriebsweg für viele Jahre.',
      },
      {
        titel: 'Lakritz-Hersteller sucht Handelsagentur für den Fachhandel',
        wer: 'Wir machen Premium-Lakritz für Feinkostgeschäfte und Spezialitätenhändler.',
        wen: 'Jemanden, der unsere Marke im Fachhandel drüben aufbaut und dabeibleibt.',
        ziel: 'Eine Marke gemeinsam aufbauen, nicht nur Ware verkaufen.',
      },
      {
        titel: 'Kaffeerösterei sucht Partner für Hotels und Gastronomie',
        wer: 'Wir rösten Spezialitätenkaffee in kleinen Chargen und beliefern schon Cafés und Restaurants.',
        wen: 'Leute aus Hotel, Restaurant oder Café, die mit uns eigene Kaffeekonzepte entwickeln wollen.',
        ziel: 'Wenige, gute Partner für eine lange Zusammenarbeit.',
      },
      {
        titel: 'Marmeladen-Manufaktur sucht Partner für gemeinsame Produkte',
        wer: 'Wir kochen Bio-Marmeladen aus Früchten aus der Region.',
        wen: 'Feinkostmanufakturen oder Geschenkartikel-Anbieter, die Lust auf eine gemeinsame Produktlinie haben.',
        ziel: 'Neue Produkte zusammen entwickeln und gemeinsam verkaufen.',
      },
      {
        titel: 'Käserei sucht Partner für Verkostungen und Genussabende',
        wer: 'Wir machen Käse von Hand, nach alten Rezepten aus unserer Gegend.',
        wen: 'Weinhandlungen, Feinkostläden oder Veranstalter, die mit uns Verkostungen und Themenabende planen.',
        ziel: 'Gemeinsam Erlebnisse schaffen und neue Kunden kennenlernen.',
      },
    ],
  },
  {
    key: 'maschinenbau',
    emoji: '🏭',
    label: 'Maschinenbau & Industrie',
    gedanke:
      'Im Maschinenbau kauft niemand eine Anlage von jemandem, den er nicht kennt. Es braucht Partner vor Ort, die einbauen, warten und erklären. Genau die suchen diese Unternehmen.',
    beispiele: [
      {
        titel: 'Hersteller von Schweißtechnik sucht Servicepartner',
        wer: 'Wir bauen Schweißsysteme für die Industrie, mit denen Betriebe schneller umrüsten.',
        wen: 'Einen Service- und Wartungsbetrieb mit Erfahrung in Schweißtechnik und Metallbau, auf der anderen Seite der Grenze.',
        ziel: 'Ein fester Ansprechpartner vor Ort für unsere Kunden dort.',
      },
      {
        titel: 'Hersteller von Verpackungsanlagen sucht Integrationspartner',
        wer: 'Wir bauen Verpackungsanlagen für Lebensmittelhersteller, komplett aus eigener Fertigung.',
        wen: 'Maschinenbauer oder Automatisierer, die unsere Anlagen beim Kunden aufbauen, einbinden und betreuen.',
        ziel: 'Komplette Projekte gemeinsam umsetzen.',
      },
      {
        titel: 'Hersteller von Spannsystemen sucht Handelsvertretung',
        wer: 'Unsere Spann- und Greifsysteme laufen schon in Autoindustrie und Maschinenbau.',
        wen: 'Eine Handelsvertretung mit Kontakten zu Maschinenbauern, Fertigern und Anlagenbauern im Nachbarland.',
        ziel: 'Ein eigener Vertrieb mit festem Gebiet.',
      },
      {
        titel: 'Robotik-Firma sucht Pilotbetriebe',
        wer: 'Wir bauen Roboter für Arbeiten, die sich in der Produktion ständig wiederholen.',
        wen: 'Produktionsbetriebe, die neue Automatisierung im eigenen Haus ausprobieren möchten.',
        ziel: 'Erste gemeinsame Projekte, die anderen zeigen, wie es läuft.',
      },
      {
        titel: 'Pumpenhersteller sucht Anlagenbauer als Systempartner',
        wer: 'Wir bauen sparsame Pumpensysteme für Industrie- und Prozessanlagen.',
        wen: 'Anlagenbauer und Planer, die unsere Pumpen fest in ihre Projekte einplanen.',
        ziel: 'Eine technische Partnerschaft mit gemeinsamen Projekten.',
      },
      {
        titel: 'Sondermaschinenbauer sucht Industriepartner für gemeinsame Entwicklung',
        wer: 'Wir bauen Maschinen nach Maß und tüfteln eng mit unseren Kunden an Lösungen.',
        wen: 'Ein Industrieunternehmen drüben, das mit uns neue Fertigungslösungen entwickeln will.',
        ziel: 'Voneinander lernen und gemeinsam etwas Neues auf den Markt bringen.',
      },
    ],
  },
  {
    key: 'energie',
    emoji: '⚡',
    label: 'Energie & Umwelt',
    gedanke:
      'Ein Energieprojekt schafft keiner allein. Hersteller, Handwerker, Planer und Stadtwerke müssen zusammenspielen. Aus guter Technik wird erst mit den richtigen Partnern ein fertiges Projekt.',
    beispiele: [
      {
        titel: 'Hersteller von Wärmepumpen sucht Fachbetriebe für Einbau und Service',
        wer: 'Wir bauen sparsame Wärmepumpen für Wohnhäuser und Gewerbe.',
        wen: 'Heizungs- und Sanitärbetriebe auf der anderen Seite der Grenze, die unsere Anlagen einbauen und warten.',
        ziel: 'Ein Netz aus festen Partnern in der Region.',
      },
      {
        titel: 'Hersteller von Ladesäulen sucht Elektrobetriebe',
        wer: 'Wir bauen Ladesysteme für Firmen, Wohnanlagen und öffentliche Plätze.',
        wen: 'Elektrobetriebe mit Erfahrung bei Ladestationen, die unsere Technik in ihre Aufträge einbauen.',
        ziel: 'Ladeprojekte gemeinsam umsetzen.',
      },
      {
        titel: 'Software für Stromnetze sucht Stadtwerke für Pilotprojekte',
        wer: 'Unsere Software hilft Versorgern, ihre Stromnetze zu überwachen und zu steuern.',
        wen: 'Stadtwerke, Versorger oder kommunale IT-Dienstleister im Nachbarland, die ein Pilotprojekt wagen.',
        ziel: 'Erste Projekte, die zeigen, was möglich ist.',
      },
      {
        titel: 'Hersteller von Biogas-Technik sucht Ingenieurbüros',
        wer: 'Wir bauen emissionsarme Fackelsysteme für Biogasanlagen und haben viel Erfahrung damit.',
        wen: 'Ingenieurbüros, Anlagenbauer oder Projektentwickler, die unsere Technik in ihre Planung aufnehmen.',
        ziel: 'Feste Partner für neue Anlagen.',
      },
      {
        titel: 'Hersteller von Straßenbeleuchtung sucht Partner mit Kontakt zu Gemeinden',
        wer: 'Wir bauen Straßenlaternen, die sich selbst regeln und Strom sparen.',
        wen: 'Firmen mit guten Kontakten zu Städten, Gemeinden oder Stadtwerken drüben.',
        ziel: 'Gemeinsam erste Projekte in Gemeinden anstoßen.',
      },
      {
        titel: 'Hersteller von Batteriespeichern sucht Solarteure',
        wer: 'Wir bauen Batteriespeicher für Gewerbe und Industrie.',
        wen: 'Solarteure, Projektentwickler oder Energieberater, die Speicher mit in ihre Projekte nehmen.',
        ziel: 'Eine lange Zusammenarbeit rund um Solar und Speicher.',
      },
    ],
  },
  {
    key: 'landwirtschaft',
    emoji: '🌱',
    label: 'Landwirtschaft & Agrartechnik',
    gedanke:
      'Neues in der Landwirtschaft muss sich auf dem Hof bewähren, nicht im Prospekt. Darum suchen diese Unternehmen Landwirte, Berater und Lohnunternehmer, die mit ihnen ausprobieren.',
    beispiele: [
      {
        titel: 'Hersteller von Stalltechnik sucht Fachhändler und Servicetechniker',
        wer: 'Wir bauen digitale Technik für Milchvieh- und Schweineställe, für Fütterung, Tierwohl und Überblick.',
        wen: 'Fachhändler oder Techniker auf der anderen Seite der Grenze, die unsere Technik einbauen und betreuen.',
        ziel: 'Vertrieb und Service in der Region aufbauen.',
      },
      {
        titel: 'Hersteller von Bewässerungsanlagen sucht Garten- und Landschaftsbauer',
        wer: 'Wir bauen wassersparende Bewässerung für Sportplätze, Parks und Golfplätze.',
        wen: 'Garten- und Landschaftsbaubetriebe, die unsere Anlagen in ersten gemeinsamen Projekten einsetzen.',
        ziel: 'Feste Projektpartner in der Region.',
      },
      {
        titel: 'Dünger-Hersteller sucht Berater und Versuchsbetriebe',
        wer: 'Wir stellen umweltschonenden Spezialdünger her und wollen zeigen, wie er unter anderen Bedingungen wirkt.',
        wen: 'Agrarberater und Versuchsbetriebe im Nachbarland, die mit uns Feldversuche machen.',
        ziel: 'Ehrliche Ergebnisse aus der Praxis.',
      },
      {
        titel: 'Hersteller von Biogas-Bauteilen sucht Anlagenbauer',
        wer: 'Wir bauen Bauteile für Biogasanlagen, die effizienter laufen und weniger ausstoßen.',
        wen: 'Ingenieurbüros, Projektentwickler und Anlagenbauer, die unsere Technik einplanen.',
        ziel: 'Neue Anlagen gemeinsam umsetzen.',
      },
      {
        titel: 'Hersteller von Feldrobotern sucht Pilotbetriebe',
        wer: 'Wir bauen Roboter, die Unkraut mechanisch entfernen und genau arbeiten.',
        wen: 'Höfe und Lohnunternehmen drüben, die unsere Roboter im Alltag testen.',
        ziel: 'Gemeinsam ausprobieren und besser machen.',
      },
      {
        titel: 'Hersteller von Stallsensoren sucht Tierärzte und Berater',
        wer: 'Unsere Sensoren überwachen Tiergesundheit und Stallklima.',
        wen: 'Tierärzte und Futtermittelberater, die unsere Technik bei ihren Kunden einsetzen möchten.',
        ziel: 'Ein Netzwerk für gesunde Tiere und gute Ställe.',
      },
    ],
  },
  {
    key: 'it',
    emoji: '💻',
    label: 'IT, Software & Digitalisierung',
    gedanke:
      'Software allein löst kein Problem. Sie braucht jemanden, der die Branche kennt und sie beim Kunden einführt. Darum suchen diese Firmen Partner, nicht Käufer.',
    beispiele: [
      {
        titel: 'Softwarefirma sucht Systemhäuser für die Einführung beim Kunden',
        wer: 'Wir machen Cloud-Software für Geschäftsabläufe im Mittelstand und arbeiten schon mit vielen Firmen.',
        wen: 'Systemhäuser auf der anderen Seite der Grenze, die unsere Software bei ihren Kunden einführen und betreuen.',
        ziel: 'Ein Netz aus festen Partnern im Nachbarland.',
      },
      {
        titel: 'KI-Anbieter sucht Pilotkunden',
        wer: 'Unsere KI übernimmt wiederkehrende Verwaltungs- und Dokumentationsarbeit.',
        wen: 'Firmen aus Industrie, Logistik oder Verwaltung, die mit uns erste Projekte machen.',
        ziel: 'Die Software an echten Aufgaben besser machen.',
      },
      {
        titel: 'Anbieter für digitale Stadttechnik sucht Partner für Projekte mit Gemeinden',
        wer: 'Wir machen digitale Lösungen für Straßenbeleuchtung, Energie und städtische Infrastruktur.',
        wen: 'Ingenieurbüros, Stadtwerke oder IT-Dienstleister mit Erfahrung in öffentlichen Projekten.',
        ziel: 'Gemeinsam Projekte in Städten und Gemeinden umsetzen.',
      },
      {
        titel: 'Logistik-Software sucht Speditionen als Testpartner',
        wer: 'Wir machen Software für Tourenplanung und Transportsteuerung.',
        wen: 'Speditionen drüben, die unsere Software im Alltag testen und mit uns weiterentwickeln.',
        ziel: 'Eine Software, die wirklich zum Alltag passt.',
      },
      {
        titel: 'IT-Sicherheitsfirma sucht IT-Dienstleister als Vertriebspartner',
        wer: 'Wir machen IT-Sicherheit für kleine und mittlere Firmen, einfach einzurichten.',
        wen: 'IT-Dienstleister und Systemhäuser, die unsere Lösung fest in ihr Angebot nehmen.',
        ziel: 'Gemeinsame Kunden und ein fester Ansprechpartner für Technik.',
      },
      {
        titel: 'Software für Handwerksbetriebe sucht Branchenberater',
        wer: 'Unsere Software hilft Handwerkern bei Angeboten, Planung und Zeiterfassung.',
        wen: 'Berater, Digitalisierungsprofis oder Verbände aus dem Handwerk im Nachbarland.',
        ziel: 'Kleinen Betrieben gemeinsam den Alltag leichter machen.',
      },
    ],
  },
  {
    key: 'bau',
    emoji: '🏗️',
    label: 'Bau & Handwerk',
    gedanke:
      'Auf dem Bau entsteht nichts, ohne dass viele Gewerke zusammenarbeiten. Wer drüben bauen oder liefern will, braucht Handwerker, Planer und Monteure, die er kennt und denen er vertraut.',
    beispiele: [
      {
        titel: 'Fensterhersteller sucht Montagebetriebe',
        wer: 'Wir bauen sparsame Fenster und Türen mit schlichtem Design und hoher Qualität.',
        wen: 'Fenster- und Montagebetriebe auf der anderen Seite der Grenze, die unsere Produkte einbauen und betreuen.',
        ziel: 'Ein Netz aus festen Montagepartnern.',
      },
      {
        titel: 'Hersteller von Fassaden sucht Architekten und Fassadenbauer',
        wer: 'Wir bauen Fassaden, die Energie sparen, für Wohn- und Gewerbebauten.',
        wen: 'Architekturbüros und Fassadenbauer, die unsere Systeme schon bei der Planung berücksichtigen.',
        ziel: 'Gemeinsame Bauprojekte über Jahre.',
      },
      {
        titel: 'Hersteller von Holzbauteilen sucht Zimmereien',
        wer: 'Wir fertigen genaue Holzbauteile für Wohn- und Gewerbebau.',
        wen: 'Zimmereien und Holzbaufirmen im Nachbarland, die unsere Teile in ihren Projekten verbauen.',
        ziel: 'Feste Liefer- und Projektpartner.',
      },
      {
        titel: 'Baustellen-Software sucht Bauunternehmen als Testpartner',
        wer: 'Unsere Software hilft beim Dokumentieren, Steuern und Prüfen auf der Baustelle.',
        wen: 'Bauunternehmen und Generalunternehmer, die die Software auf ihrer Baustelle ausprobieren.',
        ziel: 'Gemeinsam zeigen, dass Baustelle auch digital geht.',
      },
      {
        titel: 'Hersteller von Brandschutztechnik sucht Elektro- und Sanitärbetriebe',
        wer: 'Wir bauen Brandschutzanlagen für Gewerbe- und Industriegebäude.',
        wen: 'Elektro- und Sanitärbetriebe drüben, die unsere Anlagen einbauen und warten.',
        ziel: 'Ein Netz aus geschulten Fachpartnern.',
      },
      {
        titel: 'Hersteller von Gebäudetechnik sucht Planungsbüros',
        wer: 'Wir bauen Technikmodule für Gebäude, die Energie sparen und leicht einzubauen sind.',
        wen: 'Ingenieur- und Planungsbüros für Gebäudetechnik, die unsere Module früh einplanen.',
        ziel: 'Gemeinsam bessere Gebäude planen.',
      },
    ],
  },
  {
    key: 'logistik',
    emoji: '🚛',
    label: 'Logistik & E-Commerce',
    gedanke:
      'Im Onlinehandel entscheidet oft nicht das Produkt, sondern wie schnell und zuverlässig es ankommt. Wer drüben verkaufen will, braucht ein Lager, einen Versand und jemanden, der den Markt kennt.',
    beispiele: [
      {
        titel: 'Onlinehändler sucht Lager- und Versandpartner',
        wer: 'Wir haben einen gut laufenden Onlineshop und wollen auf der anderen Seite der Grenze mehr verkaufen.',
        wen: 'Einen Fulfillment-Dienstleister mit Lager im Nachbarland, der Lager, Versand und Rücksendungen übernimmt.',
        ziel: 'Schnelle Lieferung für die Kunden drüben.',
      },
      {
        titel: 'Hersteller von Wohnaccessoires sucht Agentur für Online-Marktplätze',
        wer: 'Wir entwerfen und machen Wohnaccessoires und wollen drüben online sichtbar werden.',
        wen: 'Eine Agentur, die Shops auf großen Online-Marktplätzen aufbaut und betreut.',
        ziel: 'Gemeinsam online Fuß fassen.',
      },
      {
        titel: 'Lebensmittelhersteller sucht Kühltransporte',
        wer: 'Wir machen frische Lebensmittel und beliefern schon den Handel zu Hause.',
        wen: 'Logistikfirmen mit Erfahrung im Kühltransport und in der Belieferung des Lebensmittelhandels.',
        ziel: 'Eine feste Logistik für das neue Geschäft.',
      },
      {
        titel: 'Hersteller von Versandverpackungen sucht Versanddienstleister',
        wer: 'Wir machen umweltfreundliche Verpackungen für den Onlinehandel.',
        wen: 'Versand- und Fulfillment-Firmen, die mit uns bessere Verpackungen für ihre Kunden entwickeln.',
        ziel: 'Zusammen ein Komplettangebot schaffen.',
      },
      {
        titel: 'Sportartikel-Hersteller sucht Partner für Versand und Rücksendungen',
        wer: 'Wir verkaufen Sport- und Outdoor-Produkte und wollen unseren Service drüben verbessern.',
        wen: 'Logistikfirmen, die neben Lager und Versand auch Rücksendungen sauber abwickeln.',
        ziel: 'Kunden auf beiden Seiten gleich gut bedienen.',
      },
      {
        titel: 'Onlinehändler sucht Partner für den Start im Nachbarland',
        wer: 'Was bei uns zu Hause funktioniert, wollen wir auf der anderen Seite der Grenze aufbauen.',
        wen: 'Firmen mit Erfahrung in Logistik, Marktplätzen und Onlinehandel, die uns beim Start begleiten.',
        ziel: 'Gemeinsam einen Plan machen, der wachsen kann.',
      },
    ],
  },
  {
    key: 'medizin',
    emoji: '🩺',
    label: 'Medizintechnik & Gesundheit',
    gedanke:
      'Im Gesundheitswesen zählt Vertrauen mehr als irgendwo sonst. Neues setzt sich durch, wenn Praxen, Kliniken und Hersteller es gemeinsam ausprobieren und gute Erfahrungen teilen.',
    beispiele: [
      {
        titel: 'Hersteller von Diagnosegeräten sucht Service- und Vertriebspartner',
        wer: 'Wir bauen Diagnosegeräte für Praxen und Kliniken und sind zu Hause schon gut vertreten.',
        wen: 'Medizintechnik-Firmen mit Kontakten zu Kliniken, Laboren und Facharztpraxen auf der anderen Seite der Grenze.',
        ziel: 'Vertrieb und Service in der Region aufbauen.',
      },
      {
        titel: 'Hersteller von Reha-Geräten sucht Physiotherapiepraxen',
        wer: 'Wir bauen digitale Trainings- und Therapiegeräte für die Reha.',
        wen: 'Physiotherapiepraxen und Reha-Zentren, die unsere Geräte im Alltag testen.',
        ziel: 'Gemeinsam lernen, was Patienten wirklich hilft.',
      },
      {
        titel: 'Hersteller von Verbrauchsmaterial sucht Einkaufsgemeinschaften',
        wer: 'Wir stellen hochwertiges Verbrauchsmaterial für Kliniken und Pflegeheime her.',
        wen: 'Einkaufsgemeinschaften, Klinikverbünde oder Fachhändler im Nachbarland.',
        ziel: 'Ein fester Platz im Lieferprogramm.',
      },
      {
        titel: 'Pflegesoftware sucht Pflegeberater',
        wer: 'Unsere Software hilft Pflegediensten und Heimen bei Dokumentation, Planung und Absprachen.',
        wen: 'Pflegeberater, Softwarehäuser oder Organisationen aus der Pflege, die sie mit ihren Kunden einsetzen.',
        ziel: 'Der Pflege gemeinsam Zeit zurückgeben.',
      },
      {
        titel: 'Hersteller von Orthopädietechnik sucht Sanitätshäuser',
        wer: 'Wir machen orthopädische Hilfsmittel, die bequem sind und lange halten.',
        wen: 'Sanitätshäuser und Orthopädietechniker drüben, die unsere Produkte anbieten möchten.',
        ziel: 'Feste Partner in der Region.',
      },
      {
        titel: 'Junges Medizintechnik-Unternehmen sucht Kliniken für gemeinsame Projekte',
        wer: 'Wir entwickeln digitale Helfer für den Klinikalltag.',
        wen: 'Unikliniken und Forschungseinrichtungen, die mit uns neue Lösungen erproben.',
        ziel: 'Gemeinsam prüfen, was im Alltag wirklich funktioniert.',
      },
    ],
  },
  {
    key: 'dienstleistung',
    emoji: '🤝',
    label: 'Dienstleistungen & Beratung',
    gedanke:
      'Beim Schritt in ein neues Land hilft oft nicht die nächste Information, sondern der richtige Mensch zur richtigen Zeit. Berater, Planer und Fachleute von beiden Seiten können sich gegenseitig stark machen.',
    beispiele: [
      {
        titel: 'Beratungsfirma sucht Steuerberater für gemeinsame Mandanten',
        wer: 'Wir begleiten Unternehmen, die über die Grenze wachsen wollen.',
        wen: 'Einen Steuerberater auf der anderen Seite der Grenze, der grenzüberschreitende Mandate gemeinsam mit uns betreut.',
        ziel: 'Ein fester Ansprechpartner auf jeder Seite.',
      },
      {
        titel: 'Marketingagentur sucht Vertriebspartner',
        wer: 'Wir machen Online-Marketing für kleine und mittlere Firmen und wollen auch drüben Kunden betreuen.',
        wen: 'Berater oder Vertriebsleute mit gutem Netzwerk im Mittelstand.',
        ziel: 'Neue Kunden gemeinsam gewinnen und betreuen.',
      },
      {
        titel: 'Ingenieurbüro sucht Planungsbüros für gemeinsame Ausschreibungen',
        wer: 'Wir planen Industrie- und Infrastrukturprojekte und haben viel Erfahrung damit.',
        wen: 'Planungsbüros im Nachbarland, die mit uns an Ausschreibungen teilnehmen.',
        ziel: 'Gemeinsam Projekte gewinnen, die einer allein nicht bekommt.',
      },
      {
        titel: 'Unternehmensberatung sucht erfahrene Branchenkenner',
        wer: 'Wir begleiten Firmen bei großen Veränderungen und beim Wachsen über die Grenze.',
        wen: 'Unternehmer, Fachleute oder frühere Geschäftsführer, die ihr Wissen in einzelne Projekte einbringen.',
        ziel: 'Ein Kreis von Fachleuten für besondere Aufgaben.',
      },
      {
        titel: 'Personalberatung sucht Recruiting-Partner',
        wer: 'Wir finden Fach- und Führungskräfte und wollen unser Netzwerk über die Grenze erweitern.',
        wen: 'Personalberater oder Recruiting-Agenturen, die ihren regionalen Markt gut kennen.',
        ziel: 'Stellen gemeinsam besetzen, auch über die Grenze hinweg.',
      },
      {
        titel: 'Unternehmen sucht einen Mentor für den Start drüben',
        wer: 'Wir bereiten unseren Schritt ins Nachbarland vor und wollen typische Fehler vermeiden.',
        wen: 'Einen erfahrenen Unternehmer oder Branchenkenner, der uns in den ersten Monaten als Gesprächspartner begleitet.',
        ziel: 'Regelmäßiger Austausch und ein guter Start.',
      },
    ],
  },
  {
    key: 'kurioses',
    emoji: '🎯',
    label: 'Kurioses & kreative Ideen',
    gedanke:
      'Die spannendsten Partner sind oft nicht die naheliegenden. Frag dich nicht nur „Wer kauft unser Produkt?“, sondern „Mit wem schaffen wir etwas, das keiner von uns allein schafft?“',
    beispiele: [
      {
        titel: 'Kleine Brauerei sucht Campingplätze für Genusswochen',
        wer: 'Eine Familienbrauerei, die ihr Bier dort zeigen möchte, wo Menschen Urlaub machen und Neues probieren.',
        wen: 'Campingplätze und Ferienanlagen auf der anderen Seite der Grenze für Genusswochen oder ein kleines Bierfest.',
        ziel: 'Ein Urlaubserlebnis, von dem beide etwas haben.',
      },
      {
        titel: 'Hersteller von Hundebetten sucht hundefreundliche Hotels',
        wer: 'Wir bauen robuste Hundebetten für Hotels und Ferienhäuser.',
        wen: 'Hotels, Ferienparks und Hundepensionen, die mit uns ein Angebot für Gäste mit Hund entwickeln.',
        ziel: 'Zufriedenere Gäste und ein Angebot, das kaum jemand hat.',
      },
      {
        titel: 'Fahrradhersteller sucht Hotels für Radurlaub-Angebote',
        wer: 'Wir bauen Touren- und E-Bikes für Leute, die gern lange unterwegs sind.',
        wen: 'Hotels, Tourismusverbände oder Ferienanlagen, die ihren Gästen gute Leihräder und Touren anbieten möchten.',
        ziel: 'Zusammen Radurlaub anbieten, den es so noch nicht gibt.',
      },
      {
        titel: 'Gartenmöbel-Hersteller sucht Strandbars als Härtetest',
        wer: 'Unsere Möbel sind für Wind, Salzluft und viel Betrieb gebaut.',
        wen: 'Strandbars, Hafenrestaurants oder Beachclubs, die unsere Möbel im Alltag testen.',
        ziel: 'Echte Erfahrungen an der Küste sammeln und die Möbel weiter verbessern.',
      },
      {
        titel: 'Käserei sucht Winzer für gemeinsame Abende',
        wer: 'Wir machen Käse nach traditionellen Rezepten.',
        wen: 'Winzer, Weingüter oder Vinotheken, die mit uns Wein- und Käseabende veranstalten.',
        ziel: 'Neue Gäste für beide und ein Abend, an den man sich erinnert.',
      },
      {
        titel: 'Hersteller von Mährobotern sucht Fußballvereine',
        wer: 'Wir bauen Mähroboter für Sportplätze und große Rasenflächen.',
        wen: 'Fußballvereine, Golfclubs oder Sportanlagen, die unsere Roboter im Betrieb ausprobieren.',
        ziel: 'Gemeinsam zeigen, dass Platzpflege einfacher geht.',
      },
    ],
  },
]

// Startseite, Bereich 3: Erklärpunkte an der Musteranzeige.
export const MUSTER_ERKLAERUNGEN = [
  { nr: 1, stelle: 'Titel', titel: 'Konkret statt allgemein', text: 'Wer, was, wo in einem Satz. „Wir suchen Partner“ findet niemanden, dieser Titel schon.' },
  { nr: 2, stelle: 'Eckdaten', titel: 'Klarer Rahmen', text: 'Region und Zeitraum auf einen Blick. So merkt die andere Seite sofort, ob es passt, und niemand führt ein Gespräch umsonst.' },
  { nr: 3, stelle: 'Wen wir suchen', titel: 'Erwartungen offen sagen', text: 'Welche Erfahrung, welche Kontakte, ab wann. Dann meldet sich jemand, der wirklich helfen kann.' },
  { nr: 4, stelle: 'Was wir mitbringen', titel: 'Auf Augenhöhe', text: 'Ein gutes Gesuch zeigt, was die andere Seite davon hat. Geschäft entsteht, wenn beide gewinnen.' },
  { nr: 5, stelle: 'Wer dahintersteht', titel: 'Der Mensch hinter dem Unternehmen', text: 'Ein, zwei persönliche Sätze schaffen mehr Vertrauen als jede Firmenbeschreibung.' },
  { nr: 6, stelle: 'Selbsteinschätzung', titel: 'Ehrlich, wo du stehst', text: 'Auch was noch offen ist, steht drin. Das schützt beide vor falschen Erwartungen.' },
  { nr: 7, stelle: 'Geprüft', titel: 'Sprach- und Kulturbrücke', text: 'Ein Mensch hat das Gesuch gelesen und nachgefragt. Wir achten darauf, dass es auf der anderen Seite richtig verstanden wird, nicht nur wörtlich.' },
  { nr: 8, stelle: 'Kein Firmenname', titel: 'Vertrauen zuerst', text: 'Der Name wird erst weitergegeben, wenn beide Seiten Ja sagen.' },
] as const

// Startseite, Bereich 3: Ablauf mit „Warum“.
export const ABLAUF_WARUM = {
  suchende: [
    { titel: 'Du beschreibst dein Anliegen', text: 'Fünf einfache Fragen führen dich durch. Wenn du magst, hilft dir die KI beim Formulieren.', warum: 'Wer sein Anliegen klar aufschreibt, wird auch klar verstanden.' },
    { titel: 'Wir lesen dein Gesuch und fragen nach', text: 'Ein Mensch prüft, ob alles klar und ehrlich ist. Wenn etwas fehlt, melden wir uns.', warum: 'So wird aus einer Idee ein Gesuch, auf das sich die Richtigen melden.' },
    { titel: 'Dein Gesuch erscheint anonym', text: 'Es steht auf dem Marktplatz, ohne Namen und Kontaktdaten. Zusätzlich sprechen wir passende Unternehmen gezielt an.', warum: 'Sichtbar für die andere Seite, ohne dass du dich vorzeitig zeigen musst.' },
    { titel: 'Wir stellen dir geprüfte Interessenten vor', text: 'Du siehst, wer sich gemeldet hat und warum, und entscheidest selbst.', warum: 'Keine Flut von Anfragen, sondern wenige, die passen.' },
    { titel: 'Ihr sagt beide Ja', text: 'Erst dann gibt es den Kontakt. Was danach passiert, liest du im nächsten Schritt.', warum: 'Niemand bekommt deine Daten ohne dein Ja.' },
  ],
  helfende: [
    { titel: 'Du findest ein Gesuch, das zu dir passt', text: 'Auf dem Marktplatz oder weil wir dich direkt darauf ansprechen.', warum: 'Du siehst genau, was gebraucht wird, bevor du Zeit investierst.' },
    { titel: 'Du erzählst, warum du helfen kannst', text: 'Ein paar Fragen: Wer bist du, was bringst du mit, was fehlt noch, wie sähe ein erster Schritt aus?', warum: 'Das Gegenüber soll dich verstehen, bevor ihr sprecht.' },
    { titel: 'Wir prüfen deine Meldung persönlich', text: 'Wir fragen nach, wenn etwas unklar ist, und erreichen dich selbst.', warum: 'Auch du wirst vorbereitet. So beginnt das Gespräch auf einer guten gemeinsamen Grundlage.' },
    { titel: 'Wir stellen dich vor', text: 'Das suchende Unternehmen bekommt eine aufbereitete Karte von dir.', warum: 'Eine persönliche Empfehlung öffnet mehr Türen als eine kalte Anfrage.' },
    { titel: 'Sagt das Unternehmen Ja, geht es los', text: 'Du bekommst die Kontaktdaten und meldest dich innerhalb von drei Tagen.', warum: 'Vertrauen entsteht, wenn beide Seiten Wort halten.' },
  ],
} as const

// Startseite, Bereich 4: Was nach dem Match passiert.
export const NACH_DEM_MATCH = [
  { wann: 'Tag 0', titel: 'Kontakt freigegeben', text: 'Beide bekommen Namen, Telefonnummer und E-Mail der anderen Seite. Vorher hat keiner die Daten des anderen gesehen.' },
  { wann: 'Tag 0', titel: 'Gesprächsvorbereitung', text: 'Beide bekommen eine kurze Vorbereitung: wer das Gegenüber ist, was es sucht und mitbringt, ein paar Fragen für das erste Gespräch und, wo es hilft, einen Hinweis, wie man auf der anderen Seite der Grenze ins Geschäft kommt.' },
  { wann: 'Bis Tag 3', titel: 'Das erste Gespräch', text: 'Der Interessent ruft innerhalb von drei Tagen an. Ihr sprecht selbst und direkt miteinander, ohne uns dazwischen.' },
  { wann: 'Nach Tag 3', titel: 'Wir fragen nach', text: 'Wir melden uns bei beiden: Hat es geklappt? Passt es? Wenn nicht, suchen wir weiter.' },
  { wann: 'Danach', titel: 'Ihr macht weiter', text: 'Was ihr daraus macht, entscheidet ihr. Wenn ihr Hilfe braucht, sind wir da.' },
] as const

export const NACH_DEM_MATCH_WARUM = [
  { titel: 'Drei Tage', text: 'Ein guter Kontakt wird schnell kalt. Die Frist sorgt dafür, dass niemand vergessen wird.' },
  { titel: 'Direkt sprechen', text: 'Vertrauen entsteht zwischen den Menschen, nicht über einen Vermittler.' },
  { titel: 'Nachfragen', text: 'So merken wir, ob unsere Vorschläge gut sind, und werden mit jedem Match besser.' },
] as const

// Marktplatz: abgelaufene Beispielgesuche. Erfunden, klar als Beispiel gekennzeichnet.
// Sie zeigen, was man auf dem Marktplatz suchen kann. Über Ergebnisse sagen sie nichts.
export const ABGELAUFENE_BEISPIELE = [
  { richtung: 'DK → DE', branche: 'Lebensmittel', titel: 'Räucherei sucht Feinkost-Großhändler im Norden', text: 'Ein Familienbetrieb mit Fischspezialitäten suchte einen Großhändler mit Zugang zu Feinkostläden und Restaurants.' },
  { richtung: 'DE → DK', branche: 'Handwerk', titel: 'Tischlerei sucht Montagepartner für Ferienhäuser', text: 'Eine Tischlerei mit eigenen Küchen und Einbaumöbeln suchte einen Betrieb, der vor Ort montiert und nacharbeitet.' },
  { richtung: 'DK → DE', branche: 'Software', titel: 'Software für Handwerker sucht Branchenberater', text: 'Ein kleines Softwareunternehmen suchte Berater, die Handwerksbetriebe kennen und die Software dort vorstellen.' },
  { richtung: 'DE → DK', branche: 'Energie', titel: 'Solarteur sucht Elektrobetrieb für gemeinsame Aufträge', text: 'Ein Solarbetrieb aus der Grenzregion suchte einen Elektropartner für Aufträge auf der anderen Seite.' },
  { richtung: 'DK → DE', branche: 'Tourismus', titel: 'Fahrradhersteller sucht Hotels für Radurlaub', text: 'Ein Hersteller von Tourenrädern suchte Hotels, die ihren Gästen Leihräder und geführte Touren anbieten wollten.' },
  { richtung: 'DE → DK', branche: 'Logistik', titel: 'Onlinehändler sucht Lager mit Versand', text: 'Ein Onlineshop für Outdoor-Ausrüstung suchte ein Lager, das Versand und Rücksendungen übernimmt.' },
] as const


export function beispielSlug(titel: string) {
  return titel
    .toLowerCase()
    .replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
}

export type BeispielMitBranche = IdeenBeispiel & { slug: string; branche: IdeenBranche }

export const ALLE_BEISPIELE: BeispielMitBranche[] = IDEEN_BRANCHEN.flatMap(branche =>
  branche.beispiele.map(b => ({ ...b, slug: beispielSlug(b.titel), branche })),
)

/** Teilt „X sucht Y“ in Wer und Was für das Titelbild. */
export function titelTeilen(titel: string) {
  const i = titel.indexOf(' sucht ')
  if (i < 0) return { wer: titel, was: '' }
  return { wer: titel.slice(0, i), was: 'sucht ' + titel.slice(i + 7) }
}

// Zeichnungen je Beispiel: [was das Unternehmen macht, wen es sucht], in der Reihenfolge der Beispiele.
export const BILDPAARE: Record<string, [string, string][]> = {
  lebensmittel: [['flasche', 'cocktail'], ['fisch', 'laden'], ['bonbon', 'laden'], ['kaffee', 'hotel'], ['glas', 'geschenk'], ['kaese', 'wein']],
  maschinenbau: [['schweissen', 'schluessel'], ['band', 'zahnrad'], ['greifer', 'person'], ['roboterarm', 'fabrik'], ['pumpe', 'fabrik'], ['zahnrad', 'idee']],
  energie: [['waermepumpe', 'schluessel'], ['ladesaeule', 'person'], ['laptop', 'rathaus'], ['flamme', 'plan'], ['laterne', 'rathaus'], ['batterie', 'solar']],
  landwirtschaft: [['kuh', 'schluessel'], ['tropfen', 'baum'], ['sack', 'feld'], ['flamme', 'plan'], ['feldroboter', 'traktor'], ['kuh', 'stethoskop']],
  it: [['laptop', 'server'], ['chip', 'fabrik'], ['laterne', 'rathaus'], ['route', 'lkw'], ['schild', 'server'], ['laptop', 'hammer']],
  bau: [['fenster', 'haus'], ['fassade', 'plan'], ['balken', 'hammer'], ['laptop', 'kran'], ['feuerloescher', 'schluessel'], ['modul', 'plan']],
  logistik: [['wagen', 'lager'], ['vase', 'laptop'], ['kuehlwagen', 'laden'], ['paket', 'lkw'], ['fahrrad', 'ruecksendung'], ['wagen', 'handschlag']],
  medizin: [['herz', 'klinik'], ['hantel', 'person'], ['pflaster', 'klinik'], ['laptop', 'leute'], ['kruecke', 'laden'], ['chip', 'mikroskop']],
  dienstleistung: [['diagramm', 'rechner'], ['megafon', 'handschlag'], ['plan', 'rathaus'], ['person', 'leute'], ['lupe', 'leute'], ['person', 'kompass']],
  kurioses: [['bier', 'zelt'], ['hundebett', 'hotel'], ['fahrrad', 'hotel'], ['schirm', 'welle'], ['kaese', 'wein'], ['maeher', 'ball']],
}

export function bildpaar(brancheKey: string, titel: string): [string, string] {
  const branche = IDEEN_BRANCHEN.find(b => b.key === brancheKey)
  const i = branche ? branche.beispiele.findIndex(b => b.titel === titel) : -1
  return BILDPAARE[brancheKey]?.[i] ?? ['person', 'handschlag']
}
