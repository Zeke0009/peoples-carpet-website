import { site } from "./site";

/**
 * About-page facts, taken from the Peoples Carpet Corporation company profile PDF.
 * Edit any line here and the About page updates. Delete a line to remove it from the page.
 *
 * CHECK BEFORE PUBLISHING: the PDF looks a few years old. Confirm the figures in `stats`
 * and the `exportCountries` list are still current.
 */

export const founder = "Haji Mohd. Yaqub Ansari";

export const mission = "To enhance home spaces and bring joy to people\u2019s lives.";
export const missionText =
  "The present management team has strived to achieve this through continuous innovation and uncompromising quality in their internal value chain.";

export const stats = [
  // Calculated from the founding year, so it stays correct. (The PDF's "48+" is out of date.)
  { value: String(new Date().getFullYear() - site.established), label: "Years in operation" },
  { value: "1.5 million", label: "Meters of rugs exported", note: "50,000 meters current annual capacity (scalable)" },
  { value: "40+", label: "B2B customers" },
  { value: "150", label: "Employees", note: "and 20 managed partner services" },
];

export const exportCountries = [
  "Australia",
  "Belgium",
  "Canada",
  "Denmark",
  "Finland",
  "France",
  "Germany",
  "Italy",
  "Norway",
  "USA",
];

export const productRange = [
  "Hand Knotted",
  "Tibetan",
  "Hand-Tufted",
  "Hand Woven Durry",
  "Jute & Hemp",
  "Moroccan",
  "Handloom",
  "Shag Rug",
];

export const materialList = [
  "Bikaner Wool",
  "Handspun Wool",
  "New Zealand Wool",
  "Semi Worsted Wool",
  "Argentinian Wool",
  "100% Pure Silk",
  "Viscose Silk",
  "Tencel Silk",
  "Bamboo Silk",
  "Banana Silk",
  "Hemp",
  "Jute",
  "Polyester",
  "Pit Yarn",
];

export const commitments = [
  "The company has pledged to follow environmentally sustainable practices and is vehemently opposed to child labour.",
  "It also ensures that all its managed partners adhere to the same.",
];

export const teamExperience = "Combined experience of 65+ years.";

export interface TeamMember {
  name: string;
  role: string;
  /** Path to a photo in /public. Remove this line to show initials instead of a photo. */
  photo?: string;
}

export const team: TeamMember[] = [
  { name: "Ishtiaque Alam Ansari", role: "Chief Operations Officer", photo: "/images/team/ishtiaque-alam-ansari.webp" },
  { name: "Iftekhar Javed Ansari", role: "Chief Customer Relations Officer", photo: "/images/team/iftekhar-javed-ansari.webp" },
  { name: "Ajaz Ahmad Ansari", role: "Chief Finance Officer", photo: "/images/team/ajaz-ahmad-ansari.webp" },
];

// These are shown publicly. Delete any line you would rather not display.
export const registrations = [
  { label: "CEPC registration (RCMC)", value: "CEPC/R.O.R//RCMC-1330" },
  { label: "IEC number", value: "1588002195" },
  { label: "GST number", value: "09AACFP8228R1ZG" },
  { label: "CSR membership", value: "Care & Fair, I/158" },
];
