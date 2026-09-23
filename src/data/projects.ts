import type { Project, ProjectCategory } from "@/types";
import { images } from "./images";

export const projectCategories: ProjectCategory[] = [
  { id: "residential", title: "Residential", image: images.projects.residential },
  { id: "hospitality", title: "Hospitality", image: images.projects.hospitality },
  { id: "commercial", title: "Commercial", image: images.projects.commercial },
  { id: "interior-design", title: "Interior design", image: images.projects["interior-design"] },
  { id: "custom-projects", title: "Custom projects", image: images.projects["custom-projects"] },
];

/**
 * REAL PROJECTS GO HERE.
 * Leave this array empty until verified project information (and permission to show it) is available.
 * While it is empty, the site shows "Project information coming soon." Do not add invented projects.
 */
export const projects: Project[] = [];
