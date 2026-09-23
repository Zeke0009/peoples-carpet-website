import type { ImageAsset } from "@/types";

/**
 * IMAGE MANIFEST
 * ----------------------------------------------------------------------------
 * Every site-wide image is declared here, so swapping a placeholder for a real
 * photograph is a one-line change: put the file in the matching /public/images
 * folder (JPG/PNG/WebP — Next.js serves AVIF/WebP automatically) and update `src`.
 * Then remove `placeholder: true` and rewrite `alt` to describe the real photograph.
 *
 * Every entry below is currently a PLACEHOLDER.
 */
const ph = (src: string, alt: string): ImageAsset => ({ src, alt, placeholder: true });

export const images = {
  // Hero: full-screen carpet in an interior (recommended 2400 × 1350 or larger, landscape).
  hero: ph("/images/hero/hero-01.svg", "A handmade carpet in a contemporary living space"),
  // Optional hero video (short, muted, compressed). Leave empty to use the image only.
  heroVideo: "" as string,

  heritage: ph("/images/craft/heritage.svg", "Detail of a hand-knotted carpet with a central medallion"),
  storyKnotted: ph("/images/craft/story-knotted.svg", "Close-up of hand-knotted wool showing individual knots"),
  materialEditorial: ph("/images/craft/material-editorial.svg", "Extreme close-up of carpet pile and wool texture"),
  customEditorial: ph("/images/craft/custom-editorial.svg", "A custom hand-tufted carpet with sculpted colour fields"),
  origin: ph("/images/craft/origin.svg", "A carpet placed in a sophisticated interior"),
  artisan: ph("/images/craft/artisan-hands.svg", "Artisan hands working on a carpet"),

  process: {
    material: ph("/images/craft/process-material.svg", "Wool yarn and pile texture in close-up"),
    design: ph("/images/craft/process-design.svg", "Carpet design development showing pattern and colour"),
    construction: ph("/images/craft/process-construction.svg", "Carpet construction showing knots on the loom"),
    craft: ph("/images/craft/process-craft.svg", "Skilled hands weaving a carpet"),
    finishing: ph("/images/craft/process-finishing.svg", "Carpet fringe and finished edge"),
  },

  details: [
    { key: "Wool texture", image: ph("/images/craft/detail-wool.svg", "Wool pile in extreme close-up") },
    { key: "Knotting", image: ph("/images/craft/detail-knotting.svg", "Individual hand-tied knots") },
    { key: "Tufting", image: ph("/images/craft/detail-tufting.svg", "Tufted loops of yarn in close-up") },
    { key: "Weaving", image: ph("/images/craft/detail-weaving.svg", "Woven carpet structure in close-up") },
    { key: "Fringe", image: ph("/images/craft/detail-fringe.svg", "Carpet fringe at the end of a piece") },
    { key: "Pile", image: ph("/images/craft/detail-pile.svg", "High carpet pile with dimensional texture") },
  ],

  types: {
    "hand-knotted": ph("/images/types/hand-knotted.svg", "Hand-knotted carpet detail"),
    "hand-tufted": ph("/images/types/hand-tufted.svg", "Hand-tufted carpet with sculpted surface"),
    "hand-woven": ph("/images/types/hand-woven.svg", "Hand-woven carpet with flat woven structure"),
    "hand-loom": ph("/images/types/hand-loom.svg", "Hand-loom carpet with tonal woven bands"),
    tibetan: ph("/images/types/tibetan.svg", "Tibetan-style carpet with a bold central medallion"),
    tufted: ph("/images/types/tufted.svg", "Tufted carpet with loop texture"),
    "decorative-rugs": ph("/images/types/decorative-rugs.svg", "Decorative rug with a geometric pattern"),
    "shaggy-textured": ph("/images/types/shaggy-textured.svg", "Shaggy carpet with high pile"),
  },

  projects: {
    residential: ph("/images/projects/residential.svg", "Carpet in a residential interior"),
    hospitality: ph("/images/projects/hospitality.svg", "Carpet in a hospitality interior"),
    commercial: ph("/images/projects/commercial.svg", "Carpet in a commercial interior"),
    "interior-design": ph("/images/projects/interior-design.svg", "Carpet in a designed interior"),
    "custom-projects": ph("/images/projects/custom-projects.svg", "A custom-made carpet in place"),
  },

  journal: {
    "hand-knotted": ph("/images/journal/hand-knotted-carpets.svg", "Hand-knotted carpet detail"),
    "tufted-vs-woven": ph("/images/journal/tufted-vs-woven.svg", "Woven carpet structure"),
    bhadohi: ph("/images/journal/bhadohi-heritage.svg", "Carpet with traditional pattern"),
    "choosing-a-rug": ph("/images/journal/choosing-a-rug.svg", "Rug placed in a living space"),
    "wool-texture": ph("/images/journal/wool-texture.svg", "Wool carpet pile in close-up"),
  },

  // Default social-sharing image. Replace public/og/og-default.png with a 1200 × 630 image.
  og: "/og/og-default.png",
} as const;
