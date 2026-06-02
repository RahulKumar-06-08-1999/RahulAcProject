// app/sitemap.js — generated at build time
import { siteConfig } from "@/lib/siteConfig";
import { services } from "@/lib/services";

export default function sitemap() {
  const base = siteConfig.url.replace(/\/$/, "");
  const now = new Date();

  // Static pages
  const staticPages = [
    "",
    "/about",
    "/services",
    "/areas-we-serve",
    "/testimonials",
    "/faq",
    "/contact",
    "/privacy-policy",
    "/terms-conditions",
  ].map((p) => ({
    url: `${base}${p}/`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: p === "" ? 1.0 : 0.8,
  }));

  // Service detail pages
  const servicePages = services.map((s) => ({
    url: `${base}/services/${s.slug}/`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [...staticPages, ...servicePages];
}
