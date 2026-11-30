import { phoneUrl, site } from "@/data/site";

export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, "");

export const abs = (path: string) => `${siteUrl}${path}`;

// Phrases we want to be findable for. Used naturally in titles, descriptions and copy.
export const seoPhrases = [
  "gift hampers in Rohtak",
  "snacks in Rohtak",
  "confectionery in Rohtak",
  "chocolates in Rohtak",
  "imported snacks in Rohtak",
  "imported products in Rohtak",
  "birthday gifts in Rohtak",
  "custom gift hampers in Rohtak",
];

export function localBusinessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Store",
    name: site.name,
    description:
      "Gift hampers, snacks, chocolates, confectionery and imported products in Rohtak, Haryana.",
    url: siteUrl,
    telephone: phoneUrl.replace("tel:", ""),
    image: abs("/images/hampers/shaan-o-shaukhat.jpg"),
    logo: abs("/images/brand/badge.png"),
    address: {
      "@type": "PostalAddress",
      streetAddress: "Sonipat Stand Chowk, near Shree Krishna Honda",
      addressLocality: "Rohtak",
      addressRegion: "Haryana",
      postalCode: "124001",
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: site.coordinates.lat,
      longitude: site.coordinates.lng,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
        opens: site.openTime,
        closes: site.closeTime,
      },
    ],
    sameAs: [`https://instagram.com/${site.instagramHandle}`],
  };
}
