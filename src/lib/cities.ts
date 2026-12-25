export type City = {
  slug: string;
  name: string;
  seoTitle: string;
  seoDescription: string;
  lead: string;
  body: string[];
  nearby: string[];
  projectSlugs: string[];
};

export const cities: City[] = [
  {
    slug: "langen",
    name: "Langen",
    seoTitle: "Vermessungsbüro in Langen (Hessen)",
    seoDescription:
      "Ingenieur- und Vermessungsbüro LUMI in Langen. Absteckung, Bestandsvermessung, Lageplan, Grenzanzeige und Wohnflächenberechnung vor Ort.",
    lead: "LUMI sitzt in der Südlichen Ringstraße 107 in Langen. Von hier aus beginnen die meisten Termine im Kreis Offenbach und im südlichen Rhein-Main-Gebiet.",
    body: [
      "In Langen selbst hat das Büro unter anderem die Zimmerstraße für den Magistrat der Stadt aufgenommen, Einfamilienhäuser abgesteckt, Wohnflächen nach WoFlV berechnet und Grundstücksgrenzen für private Auftraggeber angezeigt.",
      "Für Bauherren in Langen, Egelsbach und Dreieich sind kurze Wege der Regelfall. Ein Termin vor Ort lässt sich oft mit der Anfahrt aus dem Büro verbinden.",
    ],
    nearby: ["Egelsbach", "Dreieich", "Neu-Isenburg", "Mörfelden-Walldorf"],
    projectSlugs: ["zimmerstrasse-langen", "einfamilienhaus-langen", "wohnflaeche-langen", "grenzanzeige-langen"],
  },
  {
    slug: "frankfurt",
    name: "Frankfurt am Main",
    seoTitle: "Vermessung in Frankfurt am Main",
    seoDescription:
      "Ingenieurvermessung, Absteckung, Bestandsaufnahme und Wohnflächenberechnung in Frankfurt am Main. LUMI aus Langen, rund 15 Kilometer entfernt.",
    lead: "Frankfurt ist vom Büro in Langen aus in kurzer Zeit erreichbar. Die Aufträge reichen vom Wohnhaus bis zur Industriehalle.",
    body: [
      "In Frankfurt hat LUMI Trauf- und Firsthöhen sowie die Straßenansicht eines Mehrfamilienhauses dokumentiert. Am Flughafen wurden in einer Industriehalle Höhen übertragen und Meterrisse angebracht.",
      "Für Architekten und Bauunternehmen in Frankfurt sind vor allem Bestandspläne, Absteckung, Meterriss und baubegleitende Kontrolle gefragt. Die Ergebnisse gehen als PDF und DWG an die Planung.",
    ],
    nearby: ["Offenbach", "Neu-Isenburg", "Bad Vilbel", "Kelsterbach", "Raunheim"],
    projectSlugs: ["hoehen-frankfurt", "meterriss-flughafen"],
  },
  {
    slug: "darmstadt",
    name: "Darmstadt",
    seoTitle: "Vermessung in Darmstadt und Umgebung",
    seoDescription:
      "Absteckung, Bestandsvermessung und Lagepläne in Darmstadt, Wixhausen und im Landkreis Darmstadt-Dieburg.",
    lead: "Darmstadt liegt südlich von Langen. Wohnungsbau und Bestandssanierung bestimmen hier viele Anfragen.",
    body: [
      "In Wixhausen, einem Stadtteil von Darmstadt, hat LUMI die Grob- und Feinabsteckung für ein Reihenfamilienhaus übernommen, einschließlich Höhen und Kontrolle.",
      "Für Vorhaben in Darmstadt, Weiterstadt und dem Landkreis Darmstadt-Dieburg messen wir Bestand, stecken Gebäude ab und bereiten Lage- und Höhenangaben für die Planung auf.",
    ],
    nearby: ["Wixhausen", "Weiterstadt", "Griesheim", "Pfungstadt", "Dieburg"],
    projectSlugs: ["reihenhaus-wixhausen"],
  },
  {
    slug: "offenbach",
    name: "Offenbach am Main",
    seoTitle: "Vermessung in Offenbach am Main",
    seoDescription:
      "Vermessung für Hochbau, Bestand und Wohnfläche in Offenbach am Main und im Kreis Offenbach. Büro in Langen.",
    lead: "Offenbach gehört zum direkten Umfeld des Büros in Langen. Viele Grundstücke liegen zwischen Stadt, Main und den angrenzenden Gemeinden.",
    body: [
      "In Offenbach und im Kreis Offenbach fragen private Eigentümer und Planer vor allem Bestandsaufnahmen, Absteckungen und Wohnflächenberechnungen an.",
      "Die Anfahrt aus Langen ist kurz. Termine in Offenbach, Heusenstamm, Obertshausen und Mühlheim lassen sich deshalb gut in den Wochenablauf legen.",
    ],
    nearby: ["Heusenstamm", "Obertshausen", "Mühlheim", "Neu-Isenburg"],
    projectSlugs: [],
  },
  {
    slug: "wiesbaden",
    name: "Wiesbaden",
    seoTitle: "Vermessung in Wiesbaden",
    seoDescription:
      "Ingenieurvermessung und Bestandsaufnahme in Wiesbaden. LUMI fährt von Langen aus in die Landeshauptstadt und den Rheingau.",
    lead: "Wiesbaden liegt westlich von Frankfurt. Die Stadt gehört zum Einsatzgebiet, auch wenn der Bürositz in Langen bleibt.",
    body: [
      "Für Wiesbaden und die angrenzenden Gemeinden übernehmen wir Bestandsvermessung, Absteckung, Laserscanning und Wohnflächenberechnung.",
      "Vor einem Termin klären wir Unterlagen und Zugang. So bleibt die Zeit vor Ort auf die eigentliche Messung begrenzt.",
    ],
    nearby: ["Mainz-Kastel", "Hochheim", "Taunusstein", "Eltville"],
    projectSlugs: [],
  },
  {
    slug: "mainz",
    name: "Mainz",
    seoTitle: "Vermessung in Mainz",
    seoDescription:
      "Vermessung für Bau und Bestand in Mainz und im nördlichen Rheinhessen. Anfahrt von Langen über das Rhein-Main-Gebiet.",
    lead: "Mainz liegt am westlichen Rand des Rhein-Main-Gebiets. Aufträge dort werden von Langen aus geplant und vor Ort ausgeführt.",
    body: [
      "In Mainz und im Umfeld, etwa Richtung Ginsheim-Gustavsburg und Raunheim, sind Lagepläne, Bestandsaufnahmen und Absteckungen die häufigsten Leistungen.",
      "Raunheim liegt auf dem Weg zwischen Langen und Mainz. Dort hat LUMI den Bestand für ein gewerbliches Bauvorhaben aufgenommen.",
    ],
    nearby: ["Ginsheim-Gustavsburg", "Raunheim", "Rüsselsheim", "Ingelheim"],
    projectSlugs: ["lageplan-raunheim"],
  },
  {
    slug: "hanau",
    name: "Hanau",
    seoTitle: "Vermessung in Hanau und am Main",
    seoDescription:
      "Bestandsvermessung, Absteckung und Lagepläne in Hanau, Maintal und im Main-Kinzig-Kreis.",
    lead: "Hanau liegt östlich von Frankfurt. Das Büro in Langen betreut Vorhaben entlang des Mains und im Main-Kinzig-Kreis.",
    body: [
      "Für Hanau, Maintal und Bruchköbel messen wir Bestand, stecken Bauvorhaben ab und bereiten Höhen und Lagepläne für die Planung auf.",
      "Gewerbliche Flächen und Wohnungsbau brauchen oft dieselbe Grundlage: eine Aufnahme, die zum tatsächlichen Bestand passt.",
    ],
    nearby: ["Maintal", "Bruchköbel", "Erlensee", "Großkrotzenburg"],
    projectSlugs: [],
  },
  {
    slug: "aschaffenburg",
    name: "Aschaffenburg",
    seoTitle: "Vermessung in Aschaffenburg",
    seoDescription:
      "Vermessung für Bauvorhaben in Aschaffenburg und am bayerischen Untermain. Einsatz von Langen aus im Umkreis von 200 Kilometern um Frankfurt.",
    lead: "Aschaffenburg liegt am Untermain, noch innerhalb des Einsatzradius um Frankfurt. Die Anfahrt wird mit dem Termin vor Ort geplant.",
    body: [
      "Für Aschaffenburg und die Gemeinden am Untermain bieten wir dieselben Leistungen wie im Rhein-Main-Gebiet: Bestand, Absteckung, Lage- und Höhenplan, Laserscanning und Wohnfläche.",
      "Weitere Anfahrten über den Kernraum hinaus stimmen wir vorher ab, damit Aufwand und Termin zum Vorhaben passen.",
    ],
    nearby: ["Mainaschaff", "Stockstadt", "Goldbach", "Hösbach"],
    projectSlugs: [],
  },
  {
    slug: "mannheim",
    name: "Mannheim",
    seoTitle: "Vermessung in Mannheim und der Metropolregion",
    seoDescription:
      "Ingenieurvermessung in Mannheim, Ludwigshafen und der Metropolregion Rhein-Neckar. LUMI aus Langen im Umkreis um Frankfurt.",
    lead: "Mannheim liegt südlich des Rhein-Main-Gebiets und noch im Umkreis von 200 Kilometern um Frankfurt.",
    body: [
      "Für Mannheim, Ludwigshafen und Heidelberg übernehmen wir Bestandsvermessung, Absteckung und Aufmaß, wenn das Vorhaben eine Anfahrt aus Langen rechtfertigt.",
      "Größere Aufnahmen und mehrere Termine planen wir so, dass Messung und Auswertung zusammenbleiben.",
    ],
    nearby: ["Ludwigshafen", "Heidelberg", "Viernheim", "Weinheim"],
    projectSlugs: [],
  },
];

export function getCity(slug: string) {
  return cities.find((city) => city.slug === slug);
}
