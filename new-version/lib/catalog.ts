// Structure for the new version. The texts in ./content are verbatim copies of the original site.
// Everything here only organises them: groups, project phases, audiences and short summaries
// taken from the original service and project descriptions.
import type { IconName } from "./icons";
import { cities as baseCities, type City } from "./content/cities";
import { projects as baseProjects, type Project } from "./content/projects";
import { services as baseServices, type Service } from "./content/services";

export { reviews } from "./content/reviews";
export { site } from "./content/site";

export type AudienceKey = "privat" | "planung" | "bau" | "immobilien" | "oeffentlich";
export type GroupKey = "bauen" | "planen" | "grundstueck";

export const audiences: { key: AudienceKey; label: string; short: string }[] = [
  { key: "privat", label: "Private Eigentümer und Bauherren", short: "Eigentümer und Bauherren" },
  { key: "planung", label: "Architektur- und Ingenieurbüros", short: "Architektur und Planung" },
  { key: "bau", label: "Bauunternehmen", short: "Bauunternehmen" },
  { key: "immobilien", label: "Projektentwicklung, Investoren und Verwaltung", short: "Entwickler und Investoren" },
  { key: "oeffentlich", label: "Kommunen, Versorger und öffentliche Hand", short: "Kommunen und Versorger" },
];

export const groups: { key: GroupKey; title: string; lead: string }[] = [
  { key: "bauen", title: "Bauen", lead: "Vermessung auf der Baustelle. Plan und Ausführung kommen zusammen." },
  { key: "planen", title: "Planen und Bestand", lead: "Den Bestand erfassen, bevor entworfen und beantragt wird." },
  { key: "grundstueck", title: "Grundstück und Immobilie", lead: "Grenzen zeigen und Flächen nachvollziehbar berechnen." },
];

type ServiceExtra = {
  group: GroupKey;
  icon: IconName;
  photo: string;
  value: string;
  when: string[];
  deliverables: string[];
  audiences: AudienceKey[];
};

const serviceExtras: Record<string, ServiceExtra> = {
  hochbau: {
    group: "bauen",
    icon: "bauvermessung",
    photo: "hochbau",
    value: "Achsen und Höhen, auf denen alle Gewerke gemeinsam arbeiten.",
    when: ["Vor dem Aushub", "Vor dem Rohbau", "Wenn Höhen oder Achsen an das nächste Gewerk übergeben werden"],
    deliverables: ["Plan", "Koordinatenliste", "Protokoll", "PDF, auf Wunsch DWG"],
    audiences: ["immobilien", "planung", "bau"],
  },
  tiefbau: {
    group: "bauen",
    icon: "strasse",
    photo: "p1",
    value: "Trassen, Gefälle und Anschlusshöhen, die zusammenpassen.",
    when: ["Vor Straßen-, Kanal- und Leitungsbau", "Wenn Gefälle und Anschlusshöhen stimmen müssen", "Zur Kontrolle während der Ausführung"],
    deliverables: ["Absteckskizze", "Höhenliste", "Digitale Daten für AutoCAD, BricsCAD oder QGIS", "Auf Wunsch digitales Geländemodell"],
    audiences: ["bau", "oeffentlich", "planung"],
  },
  absteckung: {
    group: "bauen",
    icon: "absteckung",
    photo: "p3",
    value: "Der genehmigte Plan, Punkt für Punkt auf dem Grundstück.",
    when: ["Vor Beginn der Erdarbeiten", "Nach den Erdarbeiten, für die Ausführung", "Zur Kontrolle der abgesteckten Punkte"],
    deliverables: ["Absteckprotokoll mit Punkten, Maßen und Höhen"],
    audiences: ["privat", "bau", "planung", "oeffentlich"],
  },
  lageplan: {
    group: "planen",
    icon: "lageplan",
    photo: "bestand",
    value: "Eine verlässliche Grundlage für Entwurf und Bauantrag.",
    when: ["Vor Neubau, Anbau oder Aufstockung", "Vor einem Umbau", "Wenn der Entwurf Grenzen, Bestand und Höhen braucht"],
    deliverables: ["Lage- und Höhenplan als PDF", "Auf Wunsch DXF oder DWG"],
    audiences: ["privat", "planung", "immobilien"],
  },
  bestandsvermessung: {
    group: "planen",
    icon: "vermessung",
    photo: "p2",
    value: "Der tatsächliche Zustand, gemessen statt angenommen.",
    when: ["Vor einer Planung", "Vor einem Umbau", "Wenn vorhandene Pläne nicht mehr zum Bestand passen"],
    deliverables: ["Pläne und Daten als PDF und DWG", "Auf Wunsch Höhenlinien und digitales Geländemodell", "Auf Wunsch Flächen- und Massenberechnung"],
    audiences: ["planung", "privat", "oeffentlich"],
  },
  "3d-laserscanning": {
    group: "planen",
    icon: "laserscanning",
    photo: "scan",
    value: "Komplexer Bestand, flächenhaft erfasst.",
    when: ["Wenn der Bestand komplex ist", "Wenn eine einzelne Messung zu langsam wäre", "Vor Umbau und Sanierung im Bestand"],
    deliverables: ["Punktwolke", "Grundrisse, Schnitte und Ansichten", "Bestandsmodell im vereinbarten Format"],
    audiences: ["planung", "immobilien"],
  },
  grenzanzeigen: {
    group: "grundstueck",
    icon: "kataster",
    photo: "aerial",
    value: "Klarheit über den Grenzverlauf, bevor gebaut wird.",
    when: ["Vor dem Bau von Zaun oder Mauer", "Vor dem Setzen von L-Steinen", "Vor einer Absprache mit dem Nachbarn"],
    deliverables: ["Markierung und Erläuterung vor Ort", "Auf Wunsch kurze schriftliche Dokumentation"],
    audiences: ["privat", "planung", "immobilien"],
  },
  wohnflaechenberechnung: {
    group: "grundstueck",
    icon: "volumen",
    photo: "p7",
    value: "Eine nachvollziehbare Fläche für Kauf, Miete und Finanzierung.",
    when: ["Vor Verkauf oder Vermietung", "Beim Kauf einer Immobilie", "Im Erbfall", "Wenn die vereinbarte Fläche fraglich ist"],
    deliverables: ["Grundriss", "Einzelflächen", "Berechnungsprotokoll als PDF"],
    audiences: ["privat", "immobilien", "planung"],
  },
};

export type CatalogService = Service & ServiceExtra & { index: number };

export const services: CatalogService[] = baseServices.map((service, index) => ({
  ...service,
  ...serviceExtras[service.slug],
  index,
}));

export function getService(slug: string) {
  return services.find((service) => service.slug === slug);
}

export function servicesInGroup(group: GroupKey) {
  return services.filter((service) => service.group === group);
}

export const phases: {
  key: string;
  title: string;
  question: string;
  text: string;
  photo: string;
  alt: string;
  services: string[];
}[] = [
  {
    key: "grundstueck",
    title: "Grundstück",
    question: "Wo genau verläuft die Grenze?",
    text: "Vor Zaun, Mauer oder Planung muss klar sein, was auf dem Grundstück steht und wo es endet.",
    photo: "aerial",
    alt: "Vermessungsingenieur mit GNSS-Stab neben einer Totalstation",
    services: ["grenzanzeigen", "bestandsvermessung"],
  },
  {
    key: "planung",
    title: "Planung und Antrag",
    question: "Was steht schon da, und auf welcher Höhe?",
    text: "Architekt und Bauherr brauchen den Bestand mit Höhen, bevor der Entwurf beginnt.",
    photo: "bestand",
    alt: "Prüfung von Grundrissen und Ansichten auf der Baustelle",
    services: ["lageplan", "bestandsvermessung", "3d-laserscanning"],
  },
  {
    key: "bau",
    title: "Bauausführung",
    question: "Wo kommt das Gebäude genau hin?",
    text: "Achsen, Höhen und Trassen werden vom Plan auf die Baustelle übertragen und während der Ausführung kontrolliert.",
    photo: "hochbau",
    alt: "Totalstation auf einer Hochbaustelle",
    services: ["absteckung", "hochbau", "tiefbau"],
  },
  {
    key: "nutzung",
    title: "Nutzung und Verkauf",
    question: "Wie groß ist die Fläche wirklich?",
    text: "Bei Kauf, Verkauf, Miete und Umbau zählt, was gemessen wurde, nicht was in alten Plänen steht.",
    photo: "p7",
    alt: "Grundriss und Messwerkzeug für die Wohnflächenberechnung",
    services: ["wohnflaechenberechnung", "3d-laserscanning"],
  },
];

type ProjectExtra = {
  photo: string;
  object: string;
  client?: string;
  scope: string[];
  services: string[];
};

const projectExtras: Record<string, ProjectExtra> = {
  "umspannanlage-ditzenbach": {
    photo: "p1",
    object: "Umspannanlage",
    client: "Adam Hörnig",
    scope: ["Absteckung", "Begleitende Kontrollmessungen"],
    services: ["tiefbau", "absteckung"],
  },
  "zimmerstrasse-langen": {
    photo: "p2",
    object: "Straße",
    client: "Magistrat der Stadt Langen",
    scope: ["Straßengeometrie", "Oberirdische Infrastrukturelemente", "Unterirdische Infrastrukturelemente"],
    services: ["bestandsvermessung", "tiefbau"],
  },
  "reihenhaus-wixhausen": {
    photo: "p3",
    object: "Reihenfamilienhaus, Neubau",
    scope: ["Grobabsteckung", "Höhen", "Kontrolle", "Feinabsteckung"],
    services: ["absteckung", "hochbau"],
  },
  "einfamilienhaus-langen": {
    photo: "p4",
    object: "Einfamilienhaus, Neubau",
    client: "Privater Auftraggeber",
    scope: ["Grobabsteckung", "Feinabsteckung"],
    services: ["absteckung"],
  },
  "lageplan-raunheim": {
    photo: "p5",
    object: "Gewerbliches Bauvorhaben",
    scope: ["Bestandsaufnahme", "Lage- und Höhengrundlage für die Planung"],
    services: ["lageplan", "bestandsvermessung"],
  },
  "hoehen-frankfurt": {
    photo: "p6",
    object: "Mehrfamilienhaus",
    scope: ["Traufhöhen", "Firsthöhen", "Straßenansicht"],
    services: ["bestandsvermessung"],
  },
  "wohnflaeche-langen": {
    photo: "p7",
    object: "Immobilienprojekt",
    scope: ["Aufmaß der Räume", "Raumhöhen und Schrägen", "Wohnfläche nach WoFlV"],
    services: ["wohnflaechenberechnung"],
  },
  "meterriss-flughafen": {
    photo: "p8",
    object: "Industriehalle",
    scope: ["Höhenübertragung", "Meterrisse für Ausbau, Estrich und Installationen"],
    services: ["hochbau"],
  },
  "grenzanzeige-langen": {
    photo: "aerial",
    object: "Drei Grundstücke",
    client: "Privater Auftraggeber",
    scope: ["Grenzverlauf vor Ort gezeigt", "Vor dem Setzen von Zaun oder L-Steinen"],
    services: ["grenzanzeigen"],
  },
};

export type CatalogProject = Project & ProjectExtra & { index: number };

export const projects: CatalogProject[] = baseProjects.map((project, index) => ({
  ...project,
  ...projectExtras[project.slug],
  index,
}));

export const projectCategories = [...new Set(projects.map((project) => project.category))];

export const featuredProjects = ["zimmerstrasse-langen", "meterriss-flughafen", "umspannanlage-ditzenbach", "reihenhaus-wixhausen", "hoehen-frankfurt"]
  .map((slug) => projects.find((project) => project.slug === slug))
  .filter((project): project is CatalogProject => Boolean(project));

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}

export function projectsForService(slug: string) {
  return projects.filter((project) => project.services.includes(slug));
}

// Approximate city centres, used for the radius map and distances from the office.
const cityCoordinates: Record<string, { lat: number; lng: number }> = {
  langen: { lat: 49.9853, lng: 8.67 },
  frankfurt: { lat: 50.1109, lng: 8.6821 },
  darmstadt: { lat: 49.8728, lng: 8.6512 },
  offenbach: { lat: 50.0956, lng: 8.7761 },
  wiesbaden: { lat: 50.0782, lng: 8.2398 },
  mainz: { lat: 49.9929, lng: 8.2473 },
  hanau: { lat: 50.1328, lng: 8.9169 },
  aschaffenburg: { lat: 49.9807, lng: 9.1356 },
  mannheim: { lat: 49.4875, lng: 8.466 },
};

export type CatalogCity = City & { lat: number; lng: number };

export const cities: CatalogCity[] = baseCities.map((city) => ({ ...city, ...cityCoordinates[city.slug] }));

export function getCity(slug: string) {
  return cities.find((city) => city.slug === slug);
}
