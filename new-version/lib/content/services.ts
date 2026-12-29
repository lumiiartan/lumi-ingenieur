export type Service = {
  slug: string;
  title: string;
  nav: string;
  summary: string;
  seoTitle: string;
  seoDescription: string;
  image: string;
  imageAlt: string;
  intro: string;
  points: { title: string; text: string }[];
  audience: string[];
  steps: { title: string; text: string }[];
  note?: string;
  faqs: { q: string; a: string }[];
};

export const services: Service[] = [
  {
    slug: "hochbau",
    title: "Ingenieurvermessung Hochbau",
    nav: "Ingenieurvermessung Hochbau",
    summary: "Absteckung, Meterriss und Achsübertragung für Hochbauprojekte.",
    seoTitle: "Ingenieurvermessung Hochbau in Langen, Frankfurt und Hessen",
    seoDescription:
      "Gebäudeabsteckung, Meterriss, Achsübertragung und baubegleitende Kontrolle für Hochbau in Langen, Frankfurt, Darmstadt und im Rhein-Main-Gebiet.",
    image: "/photos/hochbau.jpg",
    imageAlt: "Totalstation auf einer Hochbaustelle",
    intro:
      "Ingenieurvermessung im Hochbau begleitet ein Bauwerk von der ersten Übertragung des Plans bis zur Kontrolle der Ausführung. LUMI überträgt Achsen, Höhen und Einzelpunkte so, dass die folgenden Gewerke auf einer gemeinsamen Grundlage arbeiten.",
    points: [
      { title: "Gebäudeabsteckung", text: "Übertragung der Gebäudeachsen und Eckpunkte aus dem Plan auf das Grundstück." },
      { title: "Meterriss", text: "Einmessen und Markieren des Meterrisses als Höhenbezug für die Gewerke auf der Baustelle." },
      { title: "Achsübertragung", text: "Übertragung der Bauwerksachsen auf die Geschosse, damit Stützen, Wände und Einbauten fluchten." },
      { title: "Aufmaß", text: "Aufnahme von Rohbau und Ausbau zur Dokumentation des Ist-Zustands." },
      { title: "Baubegleitende Kontrolle", text: "Prüfung der Lage und Höhe während der Ausführung, damit Abweichungen früh sichtbar werden." },
    ],
    audience: ["Bauherren und Projektentwickler", "Architekturbüros", "Bauunternehmen", "Wohnungsbaugesellschaften"],
    steps: [
      { title: "Anfrage", text: "Sie beschreiben das Vorhaben und senden die vorhandenen Pläne." },
      { title: "Vorbereitung", text: "Wir prüfen Unterlagen und legen fest, welche Punkte und Höhen gebraucht werden." },
      { title: "Messung vor Ort", text: "Die Übertragung erfolgt mit Totalstation und GNSS." },
      { title: "Übergabe", text: "Sie erhalten die Ergebnisse als Plan, Koordinatenliste oder Protokoll, in PDF und auf Wunsch als DWG." },
    ],
    faqs: [
      { q: "Wann braucht ein Hochbau eine Vermessung?", a: "Vor dem Aushub, vor dem Rohbau und immer dann, wenn Höhen oder Achsen an das nächste Gewerk übergeben werden." },
      { q: "Was ist der Unterschied zum Lageplan?", a: "Der Lageplan beschreibt das Grundstück für Planung und Antrag. Die Ingenieurvermessung setzt die Planung auf der Baustelle um und kontrolliert sie." },
    ],
  },
  {
    slug: "tiefbau",
    title: "Ingenieurvermessung Tiefbau",
    nav: "Ingenieurvermessung Tiefbau",
    summary: "Trassierung, Höhenübertragung und Kontrolle für Straßen, Kanäle und Leitungen.",
    seoTitle: "Ingenieurvermessung Tiefbau in Langen, Frankfurt und Hessen",
    seoDescription:
      "Trassenabsteckung, Nivellement und baubegleitende Kontrolle für Straßen, Kanäle und Leitungen in Langen, Frankfurt und im Rhein-Main-Gebiet.",
    image: "/photos/tiefbau.jpg",
    imageAlt: "Vermessung auf einer Tiefbaustelle",
    intro:
      "Im Tiefbau müssen Trassen, Gefälle und Anschlusshöhen zusammenpassen. LUMI steckt Straßen, Kanäle und Leitungen ab und prüft die Lage während der Ausführung.",
    points: [
      { title: "Trassierung und Absteckung", text: "Übertragung von Straßen, Wegen, Kanälen und Leitungstrassen auf das Gelände." },
      { title: "Höhenübertragung", text: "Nivellement für Gefälle, Entwässerung und Anschlusshöhen." },
      { title: "Kanal und Leitungen", text: "Absteckung und Kontrolle von Schächten, Haltungen und Leitungsverläufen." },
      { title: "Straßen und Wege", text: "Vermessung von Fahrbahnen, Borden und Plätzen von der Vorbereitung bis zur Abnahme." },
      { title: "Kontrollmessung", text: "Prüfung von Lage und Höhe während der Bauausführung." },
    ],
    audience: ["Tiefbauunternehmen", "Kommunen und Versorger", "Ingenieurbüros", "Straßenbau"],
    steps: [
      { title: "Anfrage", text: "Sie senden Lageplan, Trassenplan oder Ausführungsunterlagen." },
      { title: "Vorbereitung", text: "Wir gleichen die Planung mit dem vorhandenen Bestand ab." },
      { title: "Messung vor Ort", text: "Punkte und Höhen werden auf der Baustelle markiert und dokumentiert." },
      { title: "Übergabe", text: "Sie erhalten Absteckskizze, Höhenliste und die digitalen Daten." },
    ],
    faqs: [
      { q: "Vermessen Sie auch bestehende Straßen?", a: "Ja. Die Bestandsaufnahme von Straßen, Borden und Einbauten gehört zur Vorbereitung vieler Tiefbauprojekte. Ein Beispiel ist die Zimmerstraße in Langen." },
      { q: "Welche Daten liefern Sie?", a: "Koordinaten, Höhen, Lagepläne und auf Wunsch ein digitales Geländemodell, abgestimmt auf AutoCAD, BricsCAD oder QGIS." },
    ],
  },
  {
    slug: "absteckung",
    title: "Grob- und Feinabsteckung",
    nav: "Grob- und Feinabsteckung",
    summary: "Übertragung des Bauplans auf das Gelände, von der Groblage bis zur Feinabsteckung.",
    seoTitle: "Grob- und Feinabsteckung in Langen, Frankfurt und Hessen",
    seoDescription:
      "Grobabsteckung und Feinabsteckung für Wohnhäuser und Bauprojekte in Langen, Frankfurt, Darmstadt und im Rhein-Main-Gebiet.",
    image: "/photos/p1.jpg",
    imageAlt: "Totalstation auf einer Baugrube vor der Absteckung",
    intro:
      "Bei der Absteckung werden die im Plan festgelegten Lagen und Höhen auf das Grundstück übertragen. Die Grobabsteckung zeigt die ungefähre Lage für den Beginn der Erdarbeiten. Die Feinabsteckung überträgt Achsen, Maße und Höhen für die Ausführung.",
    points: [
      { title: "Grobabsteckung", text: "Markierung der Gebäudelage und der Hauptachsen vor Beginn der Erdarbeiten." },
      { title: "Feinabsteckung", text: "Übertragung der genauen Achsen, Fundamente und Einzelpunkte nach den Erdarbeiten." },
      { title: "Achsabsteckung", text: "Übertragung von Gebäudeachsen und Rastermaßen auf die Baustelle." },
      { title: "Höhenübertragung", text: "Übertragung der geplanten Höhen auf das Gelände und auf die Baustelle." },
      { title: "Kontrollmessung", text: "Prüfung, ob die Ausführung mit den abgesteckten Punkten übereinstimmt." },
    ],
    audience: ["Private Bauherren", "Bauunternehmen", "Architekturbüros", "Kommunen"],
    steps: [
      { title: "Unterlagen", text: "Wir prüfen Bauplan, Lageplan und die für die Absteckung nötigen Maße." },
      { title: "Berechnung", text: "Die Absteckpunkte werden aus den genehmigten Plänen berechnet." },
      { title: "Absteckung vor Ort", text: "Die Punkte werden mit Totalstation oder GNSS auf das Gelände übertragen." },
      { title: "Protokoll", text: "Sie erhalten ein Absteckprotokoll mit Punkten, Maßen und Höhen." },
    ],
    note:
      "Die Absteckung eines Bauwerks ist eine Leistung der Ingenieurvermessung. Amtliche Grenzfeststellungen und das Setzen von Grenzsteinen gehören nicht dazu. Diese Arbeiten führt ein öffentlich bestellter Vermessungsingenieur oder das Katasteramt aus.",
    faqs: [
      { q: "Was ist der Unterschied zwischen Grob- und Feinabsteckung?", a: "Die Grobabsteckung markiert die ungefähre Lage zu Beginn. Die Feinabsteckung folgt nach den Erdarbeiten und überträgt die genauen Achsen und Höhen." },
      { q: "Wie lange dauert eine Absteckung?", a: "Eine einfache Grobabsteckung dauert vor Ort oft ein bis drei Stunden. Größere Feinabsteckungen können einen halben bis ganzen Arbeitstag brauchen." },
      { q: "Was kostet eine Absteckung?", a: "Der Aufwand hängt von der Zahl der Punkte, der Zugänglichkeit und den Unterlagen ab. Sie erhalten vor dem Termin ein individuelles Angebot." },
    ],
  },
  {
    slug: "lageplan",
    title: "Lageplan zum Bauantrag",
    nav: "Lageplan zum Bauantrag",
    summary: "Bestandsaufnahme und Lageplan als Grundlage für Planung und Bauantrag.",
    seoTitle: "Lageplan zum Bauantrag in Langen, Frankfurt und Hessen",
    seoDescription:
      "Bestandsaufnahme, Lage- und Höhenplan für Bauanträge in Langen, Frankfurt, Darmstadt und Hessen. Grundlage für Architekt und Planung.",
    image: "/photos/bestand.jpg",
    imageAlt: "Prüfung von Grundrissen und Ansichten auf der Baustelle",
    intro:
      "Für Planung und Bauantrag braucht es eine verlässliche Aufnahme des Grundstücks: Grenzen aus den Katasterunterlagen, vorhandene Gebäude, Höhen und die Lage zur Straße. LUMI misst den Bestand und bereitet Lage- und Höhenpläne so auf, dass Architekt und Bauherr damit weiterarbeiten können.",
    points: [
      { title: "Bestandsaufnahme vor Ort", text: "Vermessung des Grundstücks, der vorhandenen Bebauung und der relevanten Geländemerkmale." },
      { title: "Lage- und Höhenplan", text: "Darstellung von Gebäuden, Grenzen, Höhen und Anschlüssen als Planungsgrundlage." },
      { title: "Höhen für den Bauantrag", text: "Aufnahme von Geländehöhen sowie Trauf- und Firsthöhen, soweit das Vorhaben sie braucht." },
      { title: "Aktualisierung", text: "Überarbeitung vorhandener Pläne, wenn sich der Bestand geändert hat." },
      { title: "Abstimmung", text: "Die Ergebnisse werden so aufbereitet, dass Architekt und Fachplaner sie in ihre Unterlagen übernehmen können." },
    ],
    audience: ["Bauherren bei Neubau, Anbau und Aufstockung", "Eigentümer vor einem Umbau", "Architekturbüros", "Gewerbliche Vorhaben"],
    steps: [
      { title: "Anfrage", text: "Sie senden Flurkarte, vorhandene Pläne und eine kurze Beschreibung des Vorhabens." },
      { title: "Aufnahme", text: "Das Grundstück und der Bestand werden vor Ort vermessen." },
      { title: "Auswertung", text: "Aus den Messdaten entsteht der Lage- und Höhenplan." },
      { title: "Übergabe", text: "Sie erhalten PDF und auf Wunsch DXF oder DWG. Die Bearbeitungszeit hängt vom Grundstück und von den Unterlagen ab." },
    ],
    note:
      "In Hessen wird der amtliche Auszug aus dem Liegenschaftskataster, der Liegenschaftsplan, vom Katasteramt oder von einem öffentlich bestellten Vermessungsingenieur erstellt. LUMI erstellt diesen amtlichen Auszug nicht. Wir liefern die vermessungstechnische Bestandsaufnahme und die Lage- und Höhenpläne, die Planung und Antrag ergänzen.",
    faqs: [
      { q: "Was zeigt ein Lageplan?", a: "Er zeigt das Grundstück, die vorhandene Bebauung, die Lage zur Straße und die Höhen, die für Planung und Beurteilung gebraucht werden." },
      { q: "Wie lange dauert die Geländeaufnahme?", a: "Je nach Größe und Zugänglichkeit dauert die Aufnahme vor Ort meist ein bis vier Stunden." },
      { q: "Was kostet die Leistung?", a: "Der Preis hängt von Grundstück, Bestand und gefordertem Planinhalt ab. Nach Sichtung der Unterlagen erhalten Sie ein Angebot." },
    ],
  },
  {
    slug: "bestandsvermessung",
    title: "Bestandsvermessung",
    nav: "Bestandsvermessung",
    summary: "Aufnahme von Gebäuden, Grundstücken und Anlagen als Grundlage für Planung und Dokumentation.",
    seoTitle: "Bestandsvermessung in Langen, Frankfurt und Hessen",
    seoDescription:
      "Bestandsvermessung von Grundstücken, Gebäuden, Straßen und Anlagen in Langen, Frankfurt, Darmstadt und im Rhein-Main-Gebiet.",
    image: "/photos/aerial.jpg",
    imageAlt: "Vermessung einer Baustelle mit Totalstation und Feldrechner",
    intro:
      "Eine Bestandsvermessung erfasst den tatsächlichen Zustand eines Grundstücks, Gebäudes oder einer Anlage. Architekten, Ingenieure und Bauherren nutzen das Ergebnis für Planung, Umbau, Sanierung und Dokumentation.",
    points: [
      { title: "Gebäude und Grundstück", text: "Aufnahme von Gebäuden, befestigten Flächen und relevanten baulichen Details." },
      { title: "Höhen", text: "Bestimmung von Geländehöhen sowie von Trauf- und Firsthöhen." },
      { title: "Infrastruktur", text: "Aufnahme von Mauern, Böschungen, Borden, Schächten, Bäumen und weiteren Geländemerkmalen." },
      { title: "Abgleich mit Unterlagen", text: "Vergleich der Aufnahme vor Ort mit vorhandenen Plänen und Katasterunterlagen." },
      { title: "Auswertung", text: "Auf Wunsch Höhenlinien, digitales Geländemodell sowie Flächen- und Massenberechnung." },
    ],
    audience: ["Architekturbüros", "Bauherren und Eigentümer", "Ingenieurbüros", "Kommunen"],
    steps: [
      { title: "Anfrage", text: "Sie beschreiben, wofür der Bestand gebraucht wird." },
      { title: "Unterlagen", text: "Vorhandene Pläne und Katasterunterlagen werden gesichtet." },
      { title: "Aufnahme", text: "Punkte und Höhen werden vor Ort gemessen." },
      { title: "Übergabe", text: "Sie erhalten Pläne und Daten als PDF und DWG." },
    ],
    faqs: [
      { q: "Wann ist eine Bestandsvermessung sinnvoll?", a: "Vor einer Planung, vor einem Umbau und immer dann, wenn vorhandene Pläne nicht mehr zum Bestand passen." },
      { q: "Messen Sie auch Straßen?", a: "Ja. Für die Stadt Langen haben wir die Zimmerstraße mit Straßengeometrie und Infrastrukturelementen aufgenommen." },
    ],
  },
  {
    slug: "3d-laserscanning",
    title: "3D-Laserscanning",
    nav: "3D-Laserscanning",
    summary: "Punktwolken von Gebäuden und Anlagen für Dokumentation, Grundrisse und Planung.",
    seoTitle: "3D-Laserscanning in Langen, Frankfurt und Hessen",
    seoDescription:
      "3D-Laserscanning von Gebäuden, Anlagen und Bestand in Langen, Frankfurt und Hessen. Punktwolken, Grundrisse und Schnitte für die Planung.",
    image: "/photos/scan.jpg",
    imageAlt: "Laserscanning eines Gebäudes",
    intro:
      "Beim Laserscanning wird ein Gebäude oder eine Anlage flächenhaft erfasst. Aus der Punktwolke entstehen Grundrisse, Schnitte und Ansichten. Das ist sinnvoll, wenn der Bestand komplex ist oder eine einzelne Messung zu langsam wäre.",
    points: [
      { title: "Gebäude und Anlagen", text: "Erfassung von Innenräumen, Fassaden und technischen Anlagen." },
      { title: "Bestandsdokumentation", text: "Festhalten des Ist-Zustands für Umbau, Sanierung und Nachweis." },
      { title: "Grundrisse und Schnitte", text: "Ableitung maßstäblicher Pläne aus der Punktwolke." },
      { title: "Planungsgrundlage", text: "Übergabe der Daten in dem Format, mit dem Architekt oder Fachplaner weiterarbeitet." },
    ],
    audience: ["Architekturbüros", "Industrie und Anlagenbetreiber", "Sanierung im Bestand", "Generalplaner"],
    steps: [
      { title: "Anfrage", text: "Sie beschreiben Objekt, Umfang und gewünschtes Ergebnis." },
      { title: "Scanplanung", text: "Standpunkte und Ablauf werden vor dem Termin festgelegt." },
      { title: "Aufnahme", text: "Das Objekt wird vor Ort gescannt und mit Kontrollpunkten verbunden." },
      { title: "Übergabe", text: "Sie erhalten Punktwolke, Pläne oder Modell im vereinbarten Format." },
    ],
    faqs: [
      { q: "Was ist das Ergebnis?", a: "Eine Punktwolke und, je nach Auftrag, Grundrisse, Schnitte, Ansichten oder ein Bestandsmodell." },
      { q: "Ersetzt der Scan die klassische Vermessung?", a: "Nicht immer. Oft ergänzen sich Scanner, Totalstation und GNSS. Welche Kombination passt, klären wir vor dem Angebot." },
    ],
  },
  {
    slug: "grenzanzeigen",
    title: "Grenzanzeigen",
    nav: "Grenzanzeigen",
    summary: "Vorhandene Grundstücksgrenzen vor Ort zeigen und erläutern.",
    seoTitle: "Grenzanzeige in Langen, Frankfurt und Hessen",
    seoDescription:
      "Grenzanzeige für Grundstückseigentümer in Langen, Frankfurt und im Rhein-Main-Gebiet. Vorhandene Grenzpunkte vor Ort zeigen, bevor Zaun oder Mauer gebaut wird.",
    image: "/photos/p3.jpg",
    imageAlt: "Grundstück zwischen zwei Wohnhäusern, aufgenommen mit einer Totalstation",
    intro:
      "Vor einem Zaun, einer Mauer oder einer Absprache mit dem Nachbarn muss der Grenzverlauf nachvollziehbar sein. Bei einer Grenzanzeige werden vorhandene Grenzzeichen aufgesucht und vor Ort erläutert. Fehlende Zeichen werden markiert, nicht durch neue Grenzsteine ersetzt.",
    points: [
      { title: "Grenzzeichen suchen", text: "Vorhandene Grenzpunkte werden anhand der Katasterunterlagen aufgesucht." },
      { title: "Fehlende Zeichen markieren", text: "Fehlt ein Grenzzeichen, wird die Stelle mit einer einfachen Markierung angezeigt." },
      { title: "Erläuterung vor Ort", text: "Die gefundenen und markierten Punkte werden Ihnen auf dem Grundstück gezeigt." },
      { title: "Dokumentation", text: "Auf Wunsch erhalten Sie eine kurze schriftliche Dokumentation." },
    ],
    audience: ["Grundstückseigentümer", "Bauherren und Nachbarn", "Architekturbüros", "Hausverwaltungen"],
    steps: [
      { title: "Anfrage", text: "Sie nennen Flurstück und den Anlass, etwa einen Zaun." },
      { title: "Unterlagen", text: "Die aktuellen Katasterunterlagen werden beschafft und geprüft." },
      { title: "Termin vor Ort", text: "Die Grenzen werden gezeigt und erläutert." },
      { title: "Dokumentation", text: "Auf Wunsch folgt eine schriftliche Zusammenfassung." },
    ],
    note:
      "Eine Grenzanzeige macht vorhandene Grenzen sichtbar. Sie ist keine Grenzwiederherstellung und keine amtliche Grenzfeststellung. Wenn Grenzsteine neu gesetzt oder Grenzen verbindlich festgestellt werden müssen, ist ein öffentlich bestellter Vermessungsingenieur oder das Katasteramt zuständig.",
    faqs: [
      { q: "Reicht eine Grenzanzeige für einen Zaun?", a: "Oft ja, wenn die vorhandenen Grenzzeichen den Verlauf eindeutig zeigen. Ob das bei Ihrem Grundstück der Fall ist, sehen wir nach Prüfung der Unterlagen und vor Ort." },
      { q: "Setzen Sie neue Grenzsteine?", a: "Nein. Fehlende Zeichen werden markiert und erläutert. Das Setzen neuer Grenzsteine ist eine amtliche Vermessung." },
    ],
  },
  {
    slug: "wohnflaechenberechnung",
    title: "Wohnflächenberechnung",
    nav: "Wohnflächenberechnung",
    summary: "Wohnfläche nach WoFlV oder DIN 277, mit Aufmaß vor Ort.",
    seoTitle: "Wohnflächenberechnung nach WoFlV in Langen, Frankfurt und Hessen",
    seoDescription:
      "Wohnflächenberechnung nach Wohnflächenverordnung und DIN 277 in Langen, Frankfurt und Hessen. Aufmaß vor Ort für Verkauf, Vermietung und Finanzierung.",
    image: "/photos/p7.jpg",
    imageAlt: "Grundriss und Messwerkzeug für die Wohnflächenberechnung",
    intro:
      "Die Wohnfläche entscheidet bei Kauf, Verkauf, Miete und im Erbfall. LUMI misst die Räume vor Ort und berechnet die Fläche nach der Wohnflächenverordnung oder nach DIN 277. Welche Regel gilt, hängt vom Zweck ab.",
    points: [
      { title: "WoFlV", text: "Für Mietwohnungen und Eigentumswohnungen. Dachschrägen, Balkone und Nebenräume werden nach festen Regeln angerechnet." },
      { title: "DIN 277", text: "Im Bauwesen und in der Planung. Sie unterscheidet Nutzfläche, Verkehrsfläche und technische Funktionsfläche." },
      { title: "Aufmaß vor Ort", text: "Raummaße, Höhen und Schrägen werden gemessen, nicht aus alten Plänen geschätzt." },
      { title: "Protokoll", text: "Sie erhalten Grundriss, Einzelflächen und das Gesamtergebnis." },
    ],
    audience: ["Eigentümer vor Verkauf oder Vermietung", "Käufer", "Hausverwaltungen", "Planer"],
    steps: [
      { title: "Anfrage", text: "Sie nennen Objekt, Zweck und die gewünschte Norm." },
      { title: "Termin", text: "Die Räume werden vor Ort aufgemessen." },
      { title: "Berechnung", text: "Die Flächen werden nach WoFlV oder DIN 277 ermittelt." },
      { title: "Übergabe", text: "Sie erhalten das Berechnungsprotokoll als PDF." },
    ],
    faqs: [
      { q: "Wie werden Dachschrägen nach WoFlV gerechnet?", a: "Unter 1 m lichter Höhe zählen sie nicht, zwischen 1 m und 2 m zur Hälfte, ab 2 m vollständig." },
      { q: "Zählen Balkon und Terrasse zur Wohnfläche?", a: "Nach WoFlV werden sie in der Regel zu einem Viertel angerechnet, in besonderen Fällen bis zur Hälfte." },
      { q: "Was bedeutet die 10-Prozent-Regel?", a: "Weicht die tatsächliche Wohnfläche um mehr als 10 Prozent von der vereinbarten Fläche ab, kann das mietrechtlich erheblich sein. Eine Messung vor Ort schafft eine nachvollziehbare Grundlage." },
    ],
  },
];

export function getService(slug: string) {
  return services.find((service) => service.slug === slug);
}
