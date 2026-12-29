import { services, site } from "@/lib/catalog";

export function OrganizationJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["LocalBusiness", "ProfessionalService"],
        "@id": `${site.url}/#organization`,
        name: site.name,
        url: site.url,
        telephone: site.phone,
        email: site.email,
        image: `${site.url}/brand/logo-primary.png`,
        founder: { "@type": "Person", name: site.owner, jobTitle: site.title },
        address: {
          "@type": "PostalAddress",
          streetAddress: site.street,
          postalCode: site.zip,
          addressLocality: "Langen",
          addressRegion: "Hessen",
          addressCountry: "DE",
        },
        geo: { "@type": "GeoCoordinates", latitude: site.geo.lat, longitude: site.geo.lng },
        areaServed: {
          "@type": "GeoCircle",
          geoMidpoint: { "@type": "GeoCoordinates", latitude: 50.1109, longitude: 8.6821 },
          geoRadius: "200000",
        },
        sameAs: Object.values(site.social),
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
            opens: "07:00",
            closes: "17:00",
          },
          { "@type": "OpeningHoursSpecification", dayOfWeek: "Saturday", opens: "07:00", closes: "12:00" },
        ],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Vermessungsleistungen",
          itemListElement: services.map((service) => ({
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: service.title, url: `${site.url}/leistungen/${service.slug}` },
          })),
        },
      },
    ],
  };
  return <JsonLd data={data} />;
}

export function JsonLd({ data }: { data: unknown }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}
