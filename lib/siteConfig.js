/**
 * SITE CONFIGURATION
 * ─────────────────────────────────────────────
 * ⭐ EDIT THIS FILE TO UPDATE ALL BUSINESS INFO
 * All pages and components pull from this single source.
 * ─────────────────────────────────────────────
 */

export const siteConfig = {
  // ─── Business Identity ───────────────────
  businessName: "Rapid Seva Patna AC Repair & Service",
  shortName: "Rapid Seva Patna AC Service",
  tagline: "Trusted AC Repair & Service Experts in Patna",
  description:
    "20+ years of trusted AC repair, installation, gas refilling and maintenance in Patna, Bihar. Same-day service, expert technicians, transparent pricing.",

  // ─── Contact ───────────────────────────────
  phone: "+91-8092222323",
  phoneDisplay: "+91 80922 22323",
  whatsapp: "918092222323",           // E.164 without "+" — used in wa.me link (same as phone)
  whatsappDisplay: "+91 80922 22323",
  email: "rapidseva8@gmail.com",
  address: "Boring Road, Patna, Bihar 800001, India",

  // ─── Web ─────────────────────────────────
  url: "https://www.rapidseva.com",
  ogImage: "/og-image.png",

  // ─── Hours ───────────────────────────────
  hours: [
    { day: "Monday",    time: "8:00 AM – 9:00 PM" },
    { day: "Tuesday",   time: "8:00 AM – 9:00 PM" },
    { day: "Wednesday", time: "8:00 AM – 9:00 PM" },
    { day: "Thursday",  time: "8:00 AM – 9:00 PM" },
    { day: "Friday",    time: "8:00 AM – 9:00 PM" },
    { day: "Saturday",  time: "8:00 AM – 9:00 PM" },
    { day: "Sunday",    time: "9:00 AM – 6:00 PM" },
  ],

  // ─── Social (optional) ──────────────────
  social: {
    facebook: "https://facebook.com/rapidseva",
    instagram: "https://instagram.com/rapidseva",
    youtube: "",
  },

  // ─── Geo for Local Business schema ─────
  geo: {
    latitude: "25.5941",
    longitude: "85.1376",
  },

  // ─── Trust stats ────────────────────────
  stats: {
    yearsExperience: "20+",
    customersServed: "10,000+",
    expertTechnicians: "15+",
    serviceAreas: "12+",
  },

  // ─── Founder / Owner ───────────────────
  founder: {
    name: "Rahul Kumar",
    experience: "20+ Years",
    bio: "Founded in 2005 with a vision to deliver honest, expert AC services across Patna. Rahul leads a team of trained technicians and personally oversees quality.",
  },
};

// ─── SEO Defaults ────────────────────────
export const seoDefaults = {
  titleTemplate: "%s | Patna AC Repair & Service",
  defaultTitle: "AC Repair Patna | Same Day Service | Expert Technicians",
  defaultDescription:
    "Trusted AC Repair in Patna. 20+ years experience, same-day service, expert technicians, transparent pricing. Call now for split/window AC repair, installation & gas filling.",
  keywords: [
    "AC Repair Patna",
    "AC Service Patna",
    "AC Technician Patna",
    "AC Gas Filling Patna",
    "AC Installation Patna",
    "Split AC Repair Patna",
    "Window AC Repair Patna",
    "AC Maintenance Patna",
    "AC Mechanic Near Me",
    "Best AC Service in Patna",
  ],
  locale: "en_IN",
  type: "website",
};

// ─── Navigation ──────────────────────────
export const navLinks = [
  { name: "Home",        href: "/" },
  { name: "About",       href: "/about" },
  { name: "Services",    href: "/services" },
  { name: "Areas",       href: "/areas-we-serve" },
  { name: "Testimonials",href: "/testimonials" },
  { name: "FAQ",         href: "/faq" },
  { name: "Contact",     href: "/contact" },
];

// ─── Helper URLs ─────────────────────────
export const phoneLink     = (n) => `tel:${(n || siteConfig.phone).replace(/\s|-/g, "")}`;
export const whatsappLink  = (msg) =>
  `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(msg || "Hi, I need AC service in Patna.")}`;
