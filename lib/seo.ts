import type { Metadata } from "next";
import SERVICES from "@/lib/services-data";

/** The live domain. Every canonical, sitemap and structured-data URL is built from this. */
export const SITE_URL = "https://www.tekktopia.com";

export const BUSINESS = {
  name: "Tekktopia Limited",
  shortName: "Tekktopia",
  email: "info@tekktopia.com",
  phone: "+2348105963769",
  phoneDisplay: "+234 810 596 3769",
  city: "Lagos",
  addressDisplay: "Lekki, Lagos, Nigeria",
  region: "Lagos State",
  country: "NG",
  foundingDate: "2024-04-25",
  rcNumber: "7466800",
  sameAs: [
    "https://www.linkedin.com/company/tekktopia/",
    "https://x.com/tekktopialtd/",
    "https://www.instagram.com/tekktopia/",
  ],
} as const;

/** Preview card shown when a link is shared on WhatsApp, LinkedIn, X, etc. */
export const SHARE_IMAGE = {
  url: "/og-image.png",
  width: 1200,
  height: 630,
  alt: "Tekktopia — technology company in Lagos, Nigeria",
};

/** Search phrases people actually type. Used in metadata and on-page copy. */
export const LOCAL_KEYWORDS = [
  "tech company in Lagos",
  "tech companies in Nigeria",
  "IT company in Lagos",
  "IT firms in Nigeria",
  "software development company in Lagos",
  "software company in Nigeria",
  "IT support company Lagos",
  "managed IT services Nigeria",
  "cybersecurity company Nigeria",
  "cloud services Lagos",
  "Microsoft 365 partner Nigeria",
  "Microsoft partner Lagos",
  "Microsoft partner Nigeria",
  "Microsoft 365 partner Lagos",
  "Office 365 Nigeria",
  "web development company Lagos",
  "mobile app developers Nigeria",
  "IT consultancy Lagos",
  "digital marketing agency Lagos",
  "SEO company in Nigeria",
  "social media management Lagos",
  "brand identity design Lagos",
  "Tekktopia",
];

/**
 * Builds page metadata. Child-page `openGraph` replaces the root one wholesale,
 * so the shared fields (site name, locale, type) are repeated here.
 */
export function pageMetadata({
  title,
  description,
  path,
  keywords,
  publishedTime,
}: {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  /** Set for articles: shares as og:type "article" with this ISO date. */
  publishedTime?: string;
}): Metadata {
  const shareTitle = title.includes("Tekktopia") ? title : `${title} | Tekktopia`;
  const shared = {
    locale: "en_NG",
    siteName: "Tekktopia",
    title: shareTitle,
    description,
    url: path,
    images: [SHARE_IMAGE],
  };
  return {
    title,
    description,
    keywords: keywords ?? LOCAL_KEYWORDS,
    alternates: { canonical: path },
    openGraph: publishedTime
      ? { ...shared, type: "article", publishedTime, authors: [BUSINESS.name] }
      : { ...shared, type: "website" },
    twitter: {
      card: "summary_large_image",
      title: shareTitle,
      description,
      images: [SHARE_IMAGE.url],
    },
  };
}

export const ORG_ID = `${SITE_URL}/#organization`;

const address = {
  "@type": "PostalAddress",
  addressLocality: "Lekki",
  addressRegion: BUSINESS.region,
  addressCountry: BUSINESS.country,
};

/** Site-wide structured data: who Tekktopia is, where, and what it sells. */
export const siteJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["Organization", "ProfessionalService"],
      "@id": ORG_ID,
      name: BUSINESS.name,
      alternateName: BUSINESS.shortName,
      legalName: BUSINESS.name,
      identifier: {
        "@type": "PropertyValue",
        propertyID: "CAC RC Number (Nigeria)",
        value: BUSINESS.rcNumber,
      },
      url: SITE_URL,
      logo: { "@type": "ImageObject", url: `${SITE_URL}/logo.png` },
      image: `${SITE_URL}/logo.png`,
      description:
        "Tekktopia is a technology company and Microsoft partner in Lagos, Nigeria providing software development, IT support, cybersecurity, cloud computing, Microsoft 365, data analytics and IT consultancy to businesses in Nigeria and abroad.",
      email: BUSINESS.email,
      telephone: BUSINESS.phone,
      foundingDate: BUSINESS.foundingDate,
      foundingLocation: { "@type": "Place", name: "Lagos, Nigeria" },
      address,
      areaServed: [
        { "@type": "City", name: "Lagos" },
        { "@type": "Country", name: "Nigeria" },
        { "@type": "Continent", name: "Africa" },
        { "@type": "Country", name: "United Kingdom" },
        { "@type": "Country", name: "Canada" },
      ],
      openingHoursSpecification: {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "09:00",
        closes: "18:00",
      },
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "sales",
        email: BUSINESS.email,
        telephone: BUSINESS.phone,
        areaServed: "NG",
        availableLanguage: ["English"],
      },
      sameAs: BUSINESS.sameAs,
      knowsAbout: SERVICES.map(s => s.name),
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Technology services",
        itemListElement: SERVICES.map(s => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: s.name,
            url: `${SITE_URL}/services/${s.slug}`,
          },
        })),
      },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "Tekktopia",
      inLanguage: "en-NG",
      publisher: { "@id": ORG_ID },
    },
  ],
};

export function serviceJsonLd(slug: string, name: string, description: string) {
  const url = `${SITE_URL}/services/${slug}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name,
        serviceType: name,
        description,
        url,
        provider: { "@id": ORG_ID },
        areaServed: [
          { "@type": "City", name: "Lagos" },
          { "@type": "Country", name: "Nigeria" },
        ],
      },
      breadcrumbJsonLd([
        { name: "Home", path: "/" },
        { name: "Services", path: "/services" },
        { name, path: `/services/${slug}` },
      ]),
    ],
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${SITE_URL}${item.path === "/" ? "" : item.path}`,
    })),
  };
}

/** Safe JSON-LD string (escapes `<` as the Next.js guide recommends). */
export function jsonLdString(data: unknown) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
