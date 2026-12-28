import type { CarpetType } from "@/types";
import { images } from "./images";

/**
 * General descriptions of carpet constructions. Material and application notes describe
 * what is typical for each construction — availability is always confirmed per project.
 */
export const carpetTypes: CarpetType[] = [
  {
    id: "hand-knotted",
    name: "Hand-knotted",
    category: "hand-knotted",
    summary: "Pattern and pile built one knot at a time.",
    construction:
      "Yarn is tied by hand around the warp threads of a loom, row by row. Weft threads lock each row in place, so the design and the pile are built together.",
    characteristics:
      "Precisely drawn patterns, from traditional motifs to contemporary compositions. Colour is placed knot by knot.",
    materials: "Typically wool. Other fibres can be considered depending on the design.",
    applications: "Living rooms, dining rooms, studies and formal interiors.",
    image: images.types["hand-knotted"],
  },
  {
    id: "hand-tufted",
    name: "Hand-tufted",
    category: "hand-tufted",
    summary: "Bold forms and sculpted surfaces, made to a design.",
    construction:
      "Yarn is punched through a fabric backing with a hand-guided tool. The design is marked on the backing and filled area by area, then the carpet is secured and finished.",
    characteristics:
      "Large colour fields, organic shapes, carved edges and varied pile heights.",
    materials: "Typically wool or wool blends. Other yarns can be discussed for each design.",
    applications: "Living areas, bedrooms, lounges and contemporary interiors.",
    image: images.types["hand-tufted"],
  },
  {
    id: "hand-woven",
    name: "Hand-woven",
    category: "hand-woven",
    summary: "Woven structure with textile character.",
    construction:
      "Warp and weft threads are interlaced to form the surface itself. Flat-woven carpets have little or no pile, so the pattern is part of the structure.",
    characteristics:
      "A low profile, graphic stripes, checks and geometric patterns, and a clearly textile feel.",
    materials: "Wool, cotton and other yarns, depending on the design.",
    applications: "Living areas, dining rooms, hallways and relaxed interiors.",
    image: images.types["hand-woven"],
  },
  {
    id: "hand-loom",
    name: "Hand loom",
    category: "hand-loom",
    summary: "Woven on a hand-operated loom, with a soft, even surface.",
    construction:
      "Yarn is woven into the structure of the carpet on a loom that is operated by hand. The result is a carpet with an even, textile-like surface.",
    characteristics: "Tonal textures, subtle patterns and a soft, understated look.",
    materials: "Wool and other yarns, chosen for the surface required. Confirmed for each project.",
    applications: "Living areas, bedrooms and calm, contemporary interiors.",
    image: images.types["hand-loom"],
  },
  {
    id: "tibetan",
    name: "Tibetan",
    category: "tibetan",
    summary: "A traditional knotting technique with a graphic design language.",
    construction:
      "Tibetan carpets are traditionally hand-knotted in wool. Yarn is looped around a rod as each row is made and then cut, which gives the pile a distinctive, slightly sculpted surface.",
    characteristics: "Bold, open designs, framed borders and strong colour, from traditional motifs to contemporary interpretations.",
    materials: "Typically wool. Other yarns can be discussed for each design.",
    applications: "Living rooms, studies and interiors where a carpet is meant to stand out.",
    image: images.types.tibetan,
  },
  {
    id: "decorative-rugs",
    name: "Decorative rugs",
    category: "decorative-rugs",
    summary: "Floor coverings chosen for pattern and presence.",
    construction:
      "Decorative rugs can be made in different constructions. The construction is chosen to suit the design, the size and the space.",
    characteristics: "Pattern-led designs and a wide range of scales, shapes and colours.",
    materials: "Depends on the construction and design.",
    applications: "Residential rooms and interior environments where a rug anchors the space.",
    image: images.types["decorative-rugs"],
  },
  {
    id: "persian-inspired",
    name: "Persian-inspired",
    category: "persian-inspired",
    summary: "Traditional Persian design, interpreted in different constructions.",
    construction:
      "Persian-inspired carpets take their patterns from classical Persian design, such as medallions, borders and floral motifs. The same design language can be made in different constructions, so the pattern gives the look and the construction gives the feel.",
    characteristics:
      "Central medallions, framed borders and detailed floral or geometric motifs, in colours from traditional to softer, contemporary palettes.",
    materials: "Wool and other yarns, chosen for the design. Confirmed for each project.",
    applications: "Living rooms, dining rooms, hallways and classic or formal interiors.",
    image: images.types["persian-inspired"],
  },
  {
    id: "shaggy-textured",
    name: "Shaggy & textured",
    category: "shaggy-textured",
    summary: "Higher piles and dimensional surfaces.",
    construction:
      "A longer pile or a varied surface gives the carpet depth. The look and feel depend on yarn, pile height and how the surface is finished.",
    characteristics: "Soft, dimensional surfaces that respond to light and movement.",
    materials: "Wool and other yarns, chosen for the feel required.",
    applications: "Bedrooms, lounges and quiet corners of a home.",
    image: images.types["shaggy-textured"],
  },

];
