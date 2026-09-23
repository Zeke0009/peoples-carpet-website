import type { MetadataRoute } from "next";

import { site } from "@/data/site";
import { products } from "@/data/products";
import { articles } from "@/data/journal";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/about", "/collections", "/carpet-types", "/craft", "/custom", "/projects", "/journal", "/contact"];
  return [
    ...pages.map((p) => ({ url: `${site.url}${p}`, changeFrequency: "monthly" as const, priority: p === "" ? 1 : 0.7 })),
    ...products.filter((p) => !p.placeholder).map((p) => ({ url: `${site.url}/collections/${p.slug}`, changeFrequency: "monthly" as const, priority: 0.6 })),
    ...articles.map((a) => ({ url: `${site.url}/journal/${a.slug}`, changeFrequency: "yearly" as const, priority: 0.5 })),
  ];
}
