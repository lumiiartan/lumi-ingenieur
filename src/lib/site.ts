export const site = {
  name: "Ingenieur- und Vermessungsbüro LUMI",
  shortName: "lumi",
  legalName: "Ingenieur- und Vermessungsbüro LUMI",
  owner: "Aziz Lumi",
  title: "Staatlich anerkannter Ingenieur",
  titleDetail: "Staatlich anerkannter Ingenieur gemäß §§ 1 und 2 des Hessischen Ingenieurgesetzes (HIngG)",
  claim: "Auf den Punkt genau.",
  url: "https://lumi-ingenieur.de",
  email: "info@lumi-ingenieur.de",
  phone: "+49 157 38158632",
  phoneHref: "tel:+4915738158632",
  street: "Südliche Ringstraße 107",
  zip: "63225",
  city: "Langen (Hessen)",
  country: "Deutschland",
  vatId: "DE452329846",
  geo: { lat: 49.9853465, lng: 8.6699933 },
  hours: [
    { days: "Montag – Freitag", time: "07:00 – 17:00 Uhr" },
    { days: "Samstag", time: "07:00 – 12:00 Uhr" },
    { days: "Sonntag", time: "Geschlossen" },
  ],
  social: {
    facebook: "https://www.facebook.com/604753702717004",
    instagram: "https://www.instagram.com/lumi_ingenieur_vermessung",
    linkedin: "https://www.linkedin.com/company/106826580",
  },
  radiusKm: 200,
} as const;

export const nav = [
  { href: "/leistungen", label: "Leistungen" },
  { href: "/projekte", label: "Projekte" },
  { href: "/einsatzgebiet", label: "Einsatzgebiet" },
  { href: "/ueber-uns", label: "Über uns" },
  { href: "/kontakt", label: "Kontakt" },
] as const;
