export type CategoryId =
  | "hand-knotted"
  | "hand-tufted"
  | "hand-woven"
  | "hand-loom"
  | "tibetan"
  | "decorative-rugs"
  | "persian-inspired"
  | "shaggy-textured";

export interface ImageAsset {
  src: string;
  /** Describe what the photograph actually shows. Update it whenever the image is replaced. */
  alt: string;
  /** true = temporary placeholder that must be replaced with real photography. */
  placeholder?: boolean;
}

export interface Category {
  id: CategoryId;
  title: string;
  description: string;
  image: ImageAsset;
}

/**
 * One carpet. Add an entry to src/data/products.ts (or later, map a CMS document to this shape).
 * Optional fields render as "On request" when left out, so nothing has to be invented.
 */
export interface Product {
  title: string;
  slug: string;
  category: CategoryId;
  construction: string;
  material?: string;
  colour?: string;
  /** Dimensions of the piece shown, e.g. "240 × 300 cm". */
  size?: string;
  /** Other sizes offered, if any. */
  availableSizes?: string[];
  pile?: string;
  description: string;
  images: ImageAsset[];
  featured?: boolean;
  tags: string[];
  /** true = sample record; shows a "Sample" mark until replaced by a real carpet. */
  placeholder?: boolean;
}

export interface CarpetType {
  id: string;
  name: string;
  category?: CategoryId;
  summary: string;
  construction: string;
  characteristics: string;
  materials: string;
  applications: string;
  image: ImageAsset;
}

export interface ProcessStep {
  id: string;
  title: string;
  text: string;
  image: ImageAsset;
}

export interface ProjectCategory {
  id: string;
  title: string;
  image: ImageAsset;
}

export interface Project {
  title: string;
  slug: string;
  category: string;
  location?: string;
  summary: string;
  image: ImageAsset;
}

export type JournalBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "quote"; text: string };

export interface JournalArticle {
  title: string;
  slug: string;
  category: string;
  excerpt: string;
  image: ImageAsset;
  body: JournalBlock[];
}
