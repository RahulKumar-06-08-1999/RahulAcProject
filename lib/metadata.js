// Centralized metadata helpers to keep SEO consistent across pages.

import { siteConfig, seoDefaults } from "./siteConfig";

const url = (path = "/") => `${siteConfig.url.replace(/\/$/, "")}${path}`;

export const buildMetadata = ({
  title,
  description,
  path = "/",
  image,
  type = "website",
  keywords,
  noindex = false,
}) => {
  const metaTitle = title || seoDefaults.defaultTitle;
  const metaDescription = description || seoDefaults.defaultDescription;
  const metaImage = image || siteConfig.ogImage;
  const metaUrl = url(path);

  return {
    title: metaTitle,
    description: metaDescription,
    keywords: keywords || seoDefaults.keywords.join(", "),
    metadataBase: new URL(siteConfig.url),
    alternates: { canonical: metaUrl },
    robots: noindex
      ? { index: false, follow: false }
      : { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
    openGraph: {
      title: metaTitle,
      description: metaDescription,
      url: metaUrl,
      siteName: siteConfig.shortName,
      images: [{ url: metaImage, width: 1200, height: 630, alt: metaTitle }],
      locale: seoDefaults.locale,
      type,
    },
    twitter: {
      card: "summary_large_image",
      title: metaTitle,
      description: metaDescription,
      images: [metaImage],
    },
  };
};
