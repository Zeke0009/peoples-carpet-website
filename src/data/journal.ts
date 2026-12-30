import type { JournalArticle } from "@/types";
import { images } from "./images";

/** Journal categories. Articles can use any of these — add new ones freely. */
export const journalCategories = [
  "Craft",
  "Design",
  "Materials",
  "Carpet care",
  "Interiors",
  "Bhadohi",
  "Collections",
] as const;

/**
 * JOURNAL ARTICLES
 * The articles below are general educational starter copy — they make no claims about production
 * volumes, clients or certifications. Have them reviewed and edited by the company before launch.
 * To publish a new article, add an object to this array (or map a CMS document to this shape).
 */
export const articles: JournalArticle[] = [
  {
    title: "Understanding hand-knotted carpets",
    slug: "understanding-hand-knotted-carpets",
    category: "Craft",
    excerpt: "How a hand-knotted carpet is built, and why the construction shapes the way it looks.",
    image: { src: "/images/journal/Pcc - 8220.webp", alt: "What the photo shows" },
    body: [
      { type: "p", text: "A hand-knotted carpet is made on a loom. Individual knots of yarn are tied by hand around the vertical warp threads, and after each row of knots, weft threads are passed through to hold the row in place. The process repeats, row after row, until the design is complete." },
      { type: "h2", text: "Where the pattern comes from" },
      { type: "p", text: "Because the pile is built knot by knot, colour and pattern are placed at the level of the individual knot. This is why hand-knotted construction is associated with detailed, precisely drawn designs, from traditional motifs to contemporary compositions." },
      { type: "h2", text: "What to look at" },
      { type: "p", text: "The number of knots in a given area, the yarn, the finishing of the edges and the evenness of the surface all influence how a carpet looks and feels. When you are considering a carpet, ask for these details in the specification." },
      { type: "p", text: "Not every construction suits every room. Start with the space, how it will be used and the look you want, then choose the construction that supports it." },
    ],
  },
  {
    title: "Hand-tufted vs hand-woven",
    slug: "hand-tufted-vs-hand-woven",
    category: "Craft",
    excerpt: "Two constructions, two different surfaces. A short guide to telling them apart.",
    image: { src: "/images/journal/PCC 08801 HAND TUFTED CARPET MATERIAL 10 COUNT WOOL SPICE DYING.webp", alt: "What the photo shows" },
    body: [
      { type: "p", text: "Hand-tufted and hand-woven carpets can sit side by side in the same interior, but they are made in different ways and they look and feel different underfoot." },
      { type: "h2", text: "Hand-tufted" },
      { type: "p", text: "In hand-tufting, yarn is punched through a fabric backing with a hand-guided tool. The design is marked on the backing and filled area by area. The carpet is then secured and finished, and the surface can be trimmed or carved. This construction suits large colour fields, organic shapes and sculpted textures." },
      { type: "h2", text: "Hand-woven" },
      { type: "p", text: "In a woven carpet, warp and weft threads are interlaced, and this interlacing forms the surface itself. Flat-woven carpets have little or no pile, so the pattern is part of the structure. Stripes, checks and geometric patterns are natural to the technique." },
      { type: "h2", text: "Choosing between them" },
      { type: "p", text: "Look at the surface you want. A dimensional, sculpted finish points towards tufting. A low, graphic, textile-like finish points towards weaving. Either can be developed around a specific design brief." },
    ],
  },
  {
    title: "The carpet-making heritage of Bhadohi",
    slug: "carpet-making-heritage-of-bhadohi",
    category: "Bhadohi",
    excerpt: "A short introduction to the region where Peoples Carpet Corporation has worked since 1972.",
    image: { src: "/images/journal/IMG_6392.webp", alt: "What the photo shows" },
    body: [
      { type: "p", text: "Bhadohi, in eastern Uttar Pradesh, is one of India's important carpet-producing regions. Handmade carpets have long been associated with the area, and the craft continues to shape its identity." },
      { type: "p", text: "Carpet-making brings together many skills, from preparing and dyeing yarn to knotting, tufting or weaving, and finishing the completed piece. Each stage affects the character of the final carpet." },
      { type: "h2", text: "Peoples Carpet Corporation" },
      { type: "p", text: "Peoples Carpet Corporation was founded in 1972 and has been rooted in Bhadohi's carpet-making tradition ever since. Today the company works across traditional and contemporary constructions, including hand-knotted, hand-tufted and hand-woven carpets." },
    ],
  },
  {
    title: "Choosing the right rug for a space",
    slug: "choosing-the-right-rug-for-a-space",
    category: "Interiors",
    excerpt: "Five questions to ask before you choose size, construction and colour.",
    image: { src: "/images/journal/PCC - 02852 HANDLOOM LORIBUF - WOOL.webp", alt: "What the photo shows" },
    body: [
      { type: "p", text: "A rug does more than cover the floor. It sets the scale of a room, connects furniture and adds texture. A few questions will narrow the choice quickly." },
      { type: "h2", text: "How large should it be?" },
      { type: "p", text: "In a living area, a rug that is large enough for the front legs of the main seating to rest on it will usually make the space feel connected. In a dining room, allow enough room for chairs to move without catching the edge." },
      { type: "h2", text: "How will the space be used?" },
      { type: "p", text: "A quiet bedroom can carry a deeper pile. A room with more movement may suit a lower, flatter surface. Think about how the space is used every day." },
      { type: "h2", text: "What should the rug do?" },
      { type: "p", text: "A rug can be the quiet background to a room or its focal point. Decide which role you want before you look at colour and pattern. If nothing available fits, a custom carpet can be made around your dimensions, colours and texture." },
    ],
  },
  {
    title: "Understanding wool carpet texture",
    slug: "understanding-wool-carpet-texture",
    category: "Materials",
    excerpt: "Pile height, yarn and finish: the elements that make up the feel of a carpet.",
    image: { src: "/images/journal/PCC -05427 -5-25 TIBETAN - HAND SPUN WOOL - LOOP & CUT TEXTURE.webp", alt: "What the photo shows" },
    body: [
      { type: "p", text: "Texture is what you notice first when you touch a carpet, and it is the result of several decisions made together." },
      { type: "h2", text: "Pile height" },
      { type: "p", text: "A low pile gives a defined, even surface. A higher pile feels softer and more dimensional, and it changes how the carpet catches light." },
      { type: "h2", text: "Yarn" },
      { type: "p", text: "Wool is a natural fibre with a natural crimp, which gives yarn its spring and body. The thickness and twist of the yarn change how smooth or rustic the surface looks." },
      { type: "h2", text: "Cut, loop and finish" },
      { type: "p", text: "Cut pile has a soft, velvety surface, while loop pile is more textured and graphic. Trimming, carving and other finishing can be used to add shape and definition to the surface." },
    ],
  },
  {
    title: "Showcasing Carpet Excellence",
    slug: "your-article-title",
    category: "Carpet Fair",
    excerpt: "A glimpse of our participation at Carpet Fair, trade fairs for carpets and floor coverings.",
    image: { src: "/images/journal/IMG_8374.webp", alt: "What the photo shows" },
    body: [
      { type: "h2", text: "A memorable exhibition celebrating design, quality, and the rich heritage of carpet making." },
      { type: "p", text: "Our exhibition space showcased an extensive collection of beautifully crafted carpets and rugs, featuring a variety of designs, textures, colours, and traditional patterns. From contemporary styles to timeless classics, the display reflected the creativity, craftsmanship, and diversity of the carpet industry." },
      { type: "p", text: "Carpet Fair was a wonderful platform to present our collections, connect with industry professionals, meet buyers from around the world, and explore emerging trends in the global flooring market.." },
    ],
  },
];

export const getArticle = (slug: string) => articles.find((a) => a.slug === slug);
