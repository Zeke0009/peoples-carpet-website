import type { CategoryId, Product } from "@/types";

/**
 * PRODUCT DATA
 * ----------------------------------------------------------------------------
 * ALL ENTRIES BELOW ARE SAMPLE / PLACEHOLDER RECORDS (placeholder: true).
 * They exist so the templates can be reviewed. Replace them with real carpets:
 *
 *   1. Add photographs to /public/images/products/
 *   2. Add an object to `products` below (fields left out show "On request")
 *   3. Remove `placeholder: true`
 *
 * The same shape can later be filled from a CMS (Sanity, Contentful…) — see README.
 */
const sample = (
  slug: string,
  title: string,
  category: CategoryId,
  construction: string,
  colour: string,
  featured = false,
): Product => ({
  title,
  slug,
  category,
  construction,
  colour,
  description:
    "Sample record. Replace this text with the description of a real carpet — its design, character and how it can be used. Size, colour, material and construction can be developed around a project brief.",
  images: [
    { src: `/images/products/${slug}-1.svg`, alt: `${title}, full view`, placeholder: true },
    { src: `/images/products/${slug}-2.svg`, alt: `${title}, close-up detail`, placeholder: true },
  ],
  featured,
  tags: [construction.toLowerCase(), colour.toLowerCase()],
  placeholder: true,
});

export const products: Product[] = [
  sample("sample-hand-knotted-i", "Sample — Hand-knotted I", "hand-knotted", "Hand-knotted", "Clay, sand", true),
  sample("sample-hand-knotted-ii", "Sample — Hand-knotted II", "hand-knotted", "Hand-knotted", "Indigo, grey"),
  sample("sample-hand-tufted-i", "Sample — Hand-tufted I", "hand-tufted", "Hand-tufted", "Ivory, oat", true),
  sample("sample-hand-tufted-ii", "Sample — Hand-tufted II", "hand-tufted", "Hand-tufted", "Sage, grey"),
  sample("sample-hand-woven-i", "Sample — Hand-woven I", "hand-woven", "Hand-woven", "Oat, sand", true),
  sample("sample-hand-woven-ii", "Sample — Hand-woven II", "hand-woven", "Hand-woven", "Charcoal, taupe"),
  sample("sample-decorative-i", "Sample — Decorative rug I", "decorative-rugs", "Hand-tufted", "Sage, ivory", true),
  sample("sample-decorative-ii", "Sample — Decorative rug II", "decorative-rugs", "Hand-tufted", "Clay, sand"),
  sample("sample-persian-inspired-i", "Sample — Persian-inspired I", "persian-inspired", "Hand-knotted", "Indigo, ivory", true),
  sample("sample-persian-inspired-ii", "Sample — Persian-inspired II", "persian-inspired", "Hand-knotted", "Charcoal, taupe"),
  sample("sample-shaggy-i", "Sample — Shaggy & textured I", "shaggy-textured", "Hand-tufted", "Ivory, sand", true),
  sample("sample-shaggy-ii", "Sample — Shaggy & textured II", "shaggy-textured", "Hand-tufted", "Mushroom, oat"),
  sample("sample-hand-loom-i", "Sample — Hand loom I", "hand-loom", "Hand loom", "Oat, mushroom", true),
  sample("sample-hand-loom-ii", "Sample — Hand loom II", "hand-loom", "Hand loom", "Sage, grey"),
  sample("sample-tibetan-i", "Sample — Tibetan I", "tibetan", "Tibetan", "Rust, ivory", true),
  sample("sample-tibetan-ii", "Sample — Tibetan II", "tibetan", "Tibetan", "Indigo, sand"),
];

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);
export const productsByCategory = (id: CategoryId) => products.filter((p) => p.category === id);
