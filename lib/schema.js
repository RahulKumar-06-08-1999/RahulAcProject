// JSON-LD schema builders. Each function returns a schema object ready to dump as JSON.

import { siteConfig } from "./siteConfig";
import { allFaqs } from "./faqs";
import { services } from "./services";

const baseUrl = () => siteConfig.url.replace(/\/$/, "");

// ─── LocalBusiness ──────────────────────
export const localBusinessSchema = () => ({
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": `${baseUrl()}/#business`,
  name: siteConfig.businessName,
  image: `${baseUrl()}${siteConfig.ogImage}`,
  logo: `${baseUrl()}/logo.png`,
  url: baseUrl(),
  telephone: siteConfig.phone,
  email: siteConfig.email,
  priceRange: "₹₹",
  address: {
    "@type": "PostalAddress",
    streetAddress: siteConfig.address.split(",")[0],
    addressLocality: "Patna",
    addressRegion: "Bihar",
    postalCode: "800001",
    addressCountry: "IN",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: siteConfig.geo.latitude,
    longitude: siteConfig.geo.longitude,
  },
  openingHoursSpecification: siteConfig.hours.map((h) => {
    const [opens, closes] = h.time.split("–").map((s) => s.trim());
    return {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: h.day,
      opens,
      closes,
    };
  }),
  sameAs: [
    siteConfig.social.facebook,
    siteConfig.social.instagram,
    siteConfig.social.youtube,
  ].filter(Boolean),
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.9",
    reviewCount: "1200",
  },
});

// ─── Organization ───────────────────────
export const organizationSchema = () => ({
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${baseUrl()}/#org`,
  name: siteConfig.businessName,
  url: baseUrl(),
  logo: `${baseUrl()}/logo.png`,
  contactPoint: {
    "@type": "ContactPoint",
    telephone: siteConfig.phone,
    contactType: "customer service",
    areaServed: "IN",
    availableLanguage: ["en", "hi"],
  },
});

// ─── Service (per service page) ─────────
export const serviceSchema = (service) => ({
  "@context": "https://schema.org",
  "@type": "Service",
  name: service.name,
  serviceType: "AC Repair",
  description: service.description,
  provider: {
    "@type": "LocalBusiness",
    name: siteConfig.businessName,
    telephone: siteConfig.phone,
  },
  areaServed: {
    "@type": "City",
    name: "Patna",
  },
  url: `${baseUrl()}/services/${service.slug}`,
});

// ─── FAQ (per page with FAQ) ────────────
export const faqSchema = (items) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: items.map(({ q, a }) => ({
    "@type": "Question",
    name: q,
    acceptedAnswer: { "@type": "Answer", text: a },
  })),
});

// ─── BreadcrumbList ────────────────────
export const breadcrumbSchema = (items) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((it, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: it.name,
    item: `${baseUrl()}${it.href}`,
  })),
});

// Re-export everything for convenience
export { allFaqs, services };
