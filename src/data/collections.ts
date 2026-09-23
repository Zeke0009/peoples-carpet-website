import type { Category } from "@/types";

const ph = (src: string, alt: string) => ({ src, alt, placeholder: true as const });

export const categories: Category[] = [
  {
    id: "hand-knotted",
    title: "Hand-knotted",
    description: "Traditional craftsmanship and detailed construction.",
    image: ph("/images/collections/hand-knotted.svg", "Hand-knotted carpet with a detailed medallion pattern"),
  },
  {
    id: "hand-tufted",
    title: "Hand-tufted",
    description: "Contemporary forms, textures and custom designs.",
    image: ph("/images/collections/hand-tufted.svg", "Hand-tufted carpet with soft, sculpted forms"),
  },
  {
    id: "hand-woven",
    title: "Hand-woven",
    description: "Distinctive woven structures and textile character.",
    image: ph("/images/collections/hand-woven.svg", "Hand-woven carpet with a banded woven structure"),
  },
  {
    id: "hand-loom",
    title: "Hand loom",
    description: "Carpets made on a hand loom, with a woven structure and a soft, even surface.",
    image: ph("/images/collections/hand-loom.svg", "Hand-loom carpet with tonal woven bands"),
  },
  {
    id: "tibetan",
    title: "Tibetan",
    description: "Tibetan-style carpets, traditionally hand-knotted in wool, with a distinctive technique and graphic motifs.",
    image: ph("/images/collections/tibetan.svg", "Tibetan-style carpet with a bold central medallion and framed border"),
  },
  {
    id: "decorative-rugs",
    title: "Decorative rugs",
    description: "Decorative floor coverings for residential and interior environments.",
    image: ph("/images/collections/decorative-rugs.svg", "Decorative rug with an interlocking circle pattern"),
  },
  {
    id: "persian-inspired",
    title: "Persian-inspired",
    description: "Traditional visual language interpreted through different constructions.",
    image: ph("/images/collections/persian-inspired.svg", "Persian-inspired carpet with a central diamond medallion"),
  },
  {
    id: "shaggy-textured",
    title: "Shaggy & textured",
    description: "Higher-pile and dimensional textures.",
    image: ph("/images/collections/shaggy-textured.svg", "Shaggy carpet with high, dimensional pile"),
  },
];

export const categoryById = (id: string) => categories.find((c) => c.id === id);
