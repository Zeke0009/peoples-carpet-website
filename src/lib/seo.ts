import type { Metadata } from "next";
import { site } from "@/data/site";
import { images } from "@/data/images";

interface MetaInput {
  title: string;
  description: string;
  /** Path beginning with "/", used for the canonical URL. */
  path: string;
  image?: string;
  noindex?: boolean;
  absoluteTitle?: boolean;
}

export function buildMetadata({ title, description, path, image, noindex, absoluteTitle }: MetaInput): Metadata {
  const fullTitle = absoluteTitle ? title : `${title} | ${site.name}`;
  const ogImage = image || images.og;
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    robots: noindex ? { index: false, follow: false } : undefined,
    openGraph: {
      type: "website",
      siteName: site.name,
      locale: "en_IN",
      title: fullTitle,
      description,
      url: path,
      images: [{ url: ogImage, width: 1200, height: 630, alt: site.name }],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [ogImage],
    },
  };
}

const postalAddress = {
  "@type": "PostalAddress",
  streetAddress: site.address.street,
  addressLocality: site.address.locality,
  postalCode: site.address.postalCode,
  addressRegion: site.address.region,
  addressCountry: site.address.countryCode,
};

const sameAs = [site.social.instagram, site.social.linkedin].filter(Boolean);

/** Only facts supplied by the company. No ratings, awards, certifications or client names. */
export const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.name,
  url: site.url,
  description: site.description,
  foundingDate: String(site.established),
  email: site.email,
  telephone: site.phone,
  address: postalAddress,
  ...(sameAs.length ? { sameAs } : {}),
};

export const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: site.name,
  url: site.url,
  email: site.email,
  telephone: site.phone,
  address: postalAddress,
};

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: `${site.url}${it.path}`,
    })),
  };
}
