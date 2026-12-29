export type Project = {
  slug: string;
  category: string;
  title: string;
  place: string;
  text: string;
  image: string;
  imageAlt: string;
};

export const projects: Project[] = [
  {
    slug: "umspannanlage-ditzenbach",
    category: "Tiefbau",
    title: "Umspannanlage in Ditzenbach",
    place: "Ditzenbach",
    text: "Für den Auftraggeber Adam Hörnig hat LUMI bei der Umspannanlage in Ditzenbach vermessungstechnische Leistungen übernommen, von der Absteckung bis zu begleitenden Kontrollmessungen.",
    image: "/photos/p1.jpg",
    imageAlt: "Totalstation auf gelbem Stativ in einer Baugrube vor Wohnhäusern",
  },
  {
    slug: "zimmerstrasse-langen",
    category: "Bestandsvermessung",
    title: "Bestandsvermessung Zimmerstraße in Langen",
    place: "Langen",
    text: "Im Auftrag des Magistrats der Stadt Langen wurde die Zimmerstraße vermessen, von der Straßengeometrie bis zu den oberirdischen und unterirdischen Infrastrukturelementen.",
    image: "/photos/p2.jpg",
    imageAlt: "Totalstation an einer Kreuzung mit Ampel und Wohnhäusern",
  },
  {
    slug: "reihenhaus-wixhausen",
    category: "Hochbau",
    title: "Grob- und Feinabsteckung in Wixhausen",
    place: "Wixhausen",
    text: "Für ein neues Reihenfamilienhaus in Wixhausen wurden Grobabsteckung, Höhen, Kontrolle und Feinabsteckung ausgeführt.",
    image: "/photos/p3.jpg",
    imageAlt: "Totalstation vor einer unbebauten Fläche zwischen zwei Wohnhäusern",
  },
  {
    slug: "einfamilienhaus-langen",
    category: "Hochbau",
    title: "Grob- und Feinabsteckung eines Einfamilienhauses in Langen",
    place: "Langen",
    text: "Für einen privaten Auftraggeber in Langen wurde die Grob- und Feinabsteckung eines neuen Einfamilienhauses übernommen.",
    image: "/photos/p4.jpg",
    imageAlt: "Person mit Plan vor einem Rohbau",
  },
  {
    slug: "lageplan-raunheim",
    category: "Lageplan",
    title: "Bestandsaufnahme für ein gewerbliches Vorhaben in Raunheim",
    place: "Raunheim",
    text: "Für ein gewerbliches Bauvorhaben in Raunheim wurde der Bestand aufgenommen und als Lage- und Höhengrundlage für die Planung aufbereitet. Den amtlichen Liegenschaftsplan stellt das Katasteramt oder ein öffentlich bestellter Vermessungsingenieur aus.",
    image: "/photos/p5.jpg",
    imageAlt: "Hand zeichnet auf einem Lageplan",
  },
  {
    slug: "hoehen-frankfurt",
    category: "Bestandsvermessung",
    title: "Trauf- und Firsthöhen in Frankfurt",
    place: "Frankfurt am Main",
    text: "Für ein Mehrfamilienhaus in Frankfurt wurden Trauf- und Firsthöhen sowie die Straßenansicht dokumentiert. Die Daten dienen dem Abgleich mit Bebauungsplan und Bauordnung.",
    image: "/photos/p6.jpg",
    imageAlt: "Backsteinfassade eines Mehrfamilienhauses",
  },
  {
    slug: "wohnflaeche-langen",
    category: "Wohnflächenberechnung",
    title: "Wohnflächenberechnung nach WoFlV in Langen",
    place: "Langen",
    text: "Für ein Immobilienprojekt in Langen wurden Räume, Raumhöhen und Schrägen aufgemessen und die Wohnfläche nach der Wohnflächenverordnung berechnet.",
    image: "/photos/p7.jpg",
    imageAlt: "Grundrissplan mit Messwerkzeug auf einer Holzplatte",
  },
  {
    slug: "meterriss-flughafen",
    category: "Industriebau",
    title: "Meterrisse in einer Industriehalle am Flughafen Frankfurt",
    place: "Frankfurt am Main",
    text: "In einer Industriehalle am Flughafen Frankfurt wurden Höhen übertragen und Meterrisse angebracht. Ausbau, Estrich und Installationen können darauf aufbauen.",
    image: "/photos/p8.jpg",
    imageAlt: "Totalstation in einer Industriehalle",
  },
  {
    slug: "grenzanzeige-langen",
    category: "Grenzanzeige",
    title: "Grenzanzeige für drei Grundstücke in Langen",
    place: "Langen",
    text: "Für einen privaten Auftraggeber in Langen wurde der Grenzverlauf von drei Grundstücken vor Ort gezeigt, bevor Zaun oder L-Steine gesetzt werden.",
    image: "/photos/aerial.jpg",
    imageAlt: "Vermessungsingenieur mit GNSS-Stab neben einer Totalstation auf einer Baustelle",
  },
];

export const projectCategories = [...new Set(projects.map((project) => project.category))];
