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
  hero: { src: "/images/hero/hero-01.webp", alt: "Handmade carpets on display" },
  // Optional hero video (short, muted, compressed). Leave empty to use the image only.
  heroVideo: "" as string,

  heritage: ph("/images/craft/pexels-sena-senol-748456519-22942806.webp", "Detail of a hand-knotted carpet with a central medallion"),
  storyKnotted: ph("/images/craft/20220806_122746_03.jpg 2.webp", "Close-up of hand-knotted wool showing individual knots"),
  materialEditorial: ph("/images/craft/Handcrafted Flowing Green Wool Rug.webp", "Extreme close-up of carpet pile and wool texture"),
  customEditorial: ph("/images/craft/pexels-yasin-onus-520099596-34432627.webp", "A custom hand-tufted carpet with sculpted colour fields"),
  origin: ph("/images/craft/Patterned Rug in the Living Room.webp", "A carpet placed in a sophisticated interior"),
  artisan: ph("/images/craft/IMG_6397 5.webp", "Artisan hands working on a carpet"),

  // Craft page: three square photos. Replace each file name with your own photo in public/images/craft/.
  // `caption` is optional: leave it as "" to show no text under the photo.
  artisans: [
    { caption: "", image: { src: "/images/craft/IMG_6397 5.webp", alt: "Artisan hands working on a carpet" } },
    { caption: "", image: { src: "/images/craft/IMG_63921.webp", alt: "Artisans at work" } },
    { caption: "", image: { src: "/images/craft/IMG_6394.webp", alt: "Artisans at work" } },
  ],

  process: {
    material: ph("/images/craft/IMG_6316.webp", "Wool yarn and pile texture in close-up"),
    design: ph("/images/craft/E60C05D8-84B5-474B-A16C-88D758D5CF0F_1_201_a.webp", "Carpet design development showing pattern and colour"),
    construction: ph("/images/craft/IMG_6392.webp", "Carpet construction showing knots on the loom"),
    craft: ph("/images/craft/20220810_1301111.jpg.webp", "Skilled hands weaving a carpet"),
    finishing: ph("/images/craft/IMG_6493.webp", "Carpet fringe and finished edge"),
  },

  

  types: {
    "hand-knotted": ph("/images/types/Pcc - 8220.webp", "Hand-knotted carpet detail"),
    "hand-tufted": ph("/images/types/PCC -008728 HAND TUFTED CARPET MATERIAL 10 COUNT WOOL SPICE DYING.webp", "Hand-tufted carpet with sculpted surface"),
    "hand-woven": ph("/images/types/PCC - 04641 Hand Woven - Multi Red.webp", "Hand-woven carpet with flat woven structure"),
    "hand-loom": ph("/images/types/PCC - 08116 -HAND LOOM - MATERIAL -WOOL,& TENCEL.webp", "Hand-loom carpet with tonal woven bands"),
    tibetan: ph("/images/types/PCC -05427 -5-25 TIBETAN - HAND SPUN WOOL - LOOP & CUT TEXTURE.webp", "Tibetan-style carpet with a bold central medallion"),
    tufted: ph("/images/types/tufted.svg", "Tufted carpet with loop texture"),
    "decorative-rugs": ph("/images/types/Decorative Rug - 3.webp", "Decorative rug with a geometric pattern"),
    "persian-inspired": ph("/images/types/DSC07474a-Photoroom.webp", "Persian-inspired carpet with a central medallion"),
    "shaggy-textured": ph("/images/types/DSC04834.webp", "Shaggy carpet with high pile"),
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