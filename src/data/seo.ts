import { BUSINESS } from "./business";

export function buildStructuredData(
  siteOrigin: string,
  pathname: string,
  title: string,
  description: string
) {
  const canonical = `${siteOrigin}${pathname}`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "HairSalon",
        additionalType: "https://schema.org/BarberShop",
        "@id": `${siteOrigin}/#hairsalon`,
        name: BUSINESS.name,
        alternateName: BUSINESS.shortName,
        description,
        url: siteOrigin,
        image: `${siteOrigin}/og-image.jpg`,
        priceRange: "$",
        paymentAccepted: "Cash",
        currenciesAccepted: "USD",
        telephone: BUSINESS.phoneE164,
        address: {
          "@type": "PostalAddress",
          streetAddress: BUSINESS.street,
          addressLocality: BUSINESS.city,
          addressRegion: BUSINESS.state,
          postalCode: BUSINESS.zip,
          addressCountry: "US",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: BUSINESS.lat,
          longitude: BUSINESS.lng,
        },
        hasMap: BUSINESS.mapsUrl,
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
            opens: "09:00",
            closes: "19:30",
          },
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: ["Saturday", "Sunday"],
            opens: "09:00",
            closes: "21:00",
          },
        ],
        aggregateRating: {
          "@type": "AggregateRating",
          ratingValue: BUSINESS.rating,
          reviewCount: String(BUSINESS.reviewCount),
        },
        amenityFeature: [
          { "@type": "LocationFeatureSpecification", name: "Bilingual service (English & Español)", value: true },
          { "@type": "LocationFeatureSpecification", name: "Late-night weekend hours until 9:00 PM", value: true },
          { "@type": "LocationFeatureSpecification", name: "Good for kids and family cuts", value: true },
          { "@type": "LocationFeatureSpecification", name: "Walk-ins welcome", value: true },
          { "@type": "LocationFeatureSpecification", name: "Cash-only payment policy", value: true },
        ],
      },
      {
        "@type": "WebPage",
        "@id": `${canonical}#webpage`,
        url: canonical,
        name: title,
        description,
        inLanguage: ["en", "es"],
        about: { "@id": `${siteOrigin}/#hairsalon` },
      },
    ],
  };
}
