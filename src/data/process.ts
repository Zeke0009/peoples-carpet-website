import type { ProcessStep } from "@/types";
import { images } from "./images";

export const processSteps: ProcessStep[] = [
  {
    id: "material",
    title: "Material",
    text: "The character of the carpet begins with the material. Fibre, yarn and colour decide how a carpet looks, feels and sits in a room.",
    image: images.process.material,
  },
  {
    id: "design",
    title: "Design",
    text: "Patterns, colour, proportion and texture are developed according to the intended aesthetic.",
    image: images.process.design,
  },
  {
    id: "construction",
    title: "Construction",
    text: "Different construction techniques create different visual and tactile qualities. Knotting, tufting and weaving each suit different designs.",
    image: images.process.construction,
  },
  {
    id: "craft",
    title: "Craft",
    text: "Skilled carpet-making transforms the specification into the finished piece.",
    image: images.process.craft,
  },
  {
    id: "finishing",
    title: "Finishing",
    text: "Details, proportions, texture and finishing are reviewed before completion.",
    image: images.process.finishing,
  },
];
