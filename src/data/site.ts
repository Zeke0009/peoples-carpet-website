/**
 * Single source of truth for company details. Only facts supplied by the company appear here.
 */
const mapsQuery = "Peoples Carpet Corporation, Quazipur, Bhadohi, Uttar Pradesh 221401, India";
const lat = process.env.NEXT_PUBLIC_MAPS_LAT;
const lng = process.env.NEXT_PUBLIC_MAPS_LNG;
const pin = lat && lng ? `${lat},${lng}` : "";

function mapsEmbedUrl() {
  if (process.env.NEXT_PUBLIC_MAPS_EMBED_URL) return process.env.NEXT_PUBLIC_MAPS_EMBED_URL;
  return `https://www.google.com/maps?q=${encodeURIComponent(pin || mapsQuery)}&z=17&output=embed`;
}
function mapsLinkUrl() {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(pin || mapsQuery)}`;
}

const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, "");

export const site = {
  name: "Peoples Carpet Corporation",
  established: 1972,
  cepcMembership: "202",
  tagline: "Handmade carpets. Crafted in Bhadohi. Since 1972.",
  description:
    "Peoples Carpet Corporation is a Bhadohi-based handmade carpet manufacturer and exporter, specializing in hand-knotted, hand-tufted, hand-woven and custom carpets since 1972.",
  url: siteUrl,
  email: "peoplescarpet@gmail.com",
  phone: "+91 98390 49794",
  phoneHref: "tel:+919839049794",
  whatsappNumber: "919839049794",
  address: {
    street: "Post Box No. 68, Quazipur",
    locality: "Bhadohi",
    postalCode: "221401",
    region: "Uttar Pradesh",
    country: "India",
    countryCode: "IN",
  },
  // Footer social links render only when an official URL is provided (see .env.example).
  social: {
    instagram: "https://www.instagram.com/peoplescarpet/",
    linkedin: process.env.NEXT_PUBLIC_LINKEDIN_URL || "",
  },
  // Map pin, in order of precision:
  //  1. NEXT_PUBLIC_MAPS_EMBED_URL: the exact embed link copied from Google Maps (best).
  //  2. NEXT_PUBLIC_MAPS_LAT and NEXT_PUBLIC_MAPS_LNG: the premises' coordinates.
  //  3. Fallback: a search for the company by name, which shows its Google Maps listing if it has one.
  mapsEmbedUrl: mapsEmbedUrl(),
  mapsLinkUrl: mapsLinkUrl(),
  keywords: [
    "handmade carpets India",
    "Bhadohi carpet manufacturer",
    "Indian carpet manufacturer",
    "handmade rugs India",
    "hand knotted carpets India",
    "hand tufted carpets India",
    "hand woven carpets India",
    "custom carpets India",
    "wool carpets India",
    "carpet exporter India",
    "Bhadohi carpets",
    "Indian rugs",
    "custom rugs manufacturer",
    "hand loom carpets India",
    "Tibetan carpets India",
  ],
} as const;

export const whatsappUrl = (text = "Hello, I would like to discuss a carpet project.") =>
  `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(text)}`;

export const emailUrl = (subject: string, body = "") =>
  `mailto:${site.email}?subject=${encodeURIComponent(subject)}${body ? `&body=${encodeURIComponent(body)}` : ""}`;

export const mainNav = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Collections", href: "/collections" },
  { label: "Craft", href: "/craft" },
  { label: "Custom", href: "/custom" },
  { label: "Journal", href: "/journal" },
] as const;

export const footerNav = [...mainNav.filter((n) => n.href !== "/"), { label: "Contact", href: "/contact" }] as const;

export const whatsappContacts = [
  { name: "Iftekhar Javed Ansari", value: site.phone, number: site.whatsappNumber, photo: "/images/team/face-iftekhar.webp" },
  { name: "Ishtiaque Alam Ansari", value: "+91 98392 97161", number: "919839297161", photo: "/images/team/face-ishtiaque.webp" },
  { name: "Ajaz Ahmad Ansari", value: "+91 99840 85192", number: "919984085192", photo: "/images/team/face-ajaz.webp" },
];

export const whatsappUrlFor = (number: string, text = "Hello, I would like to discuss a carpet project.") =>
  `https://wa.me/${number}?text=${encodeURIComponent(text)}`;
