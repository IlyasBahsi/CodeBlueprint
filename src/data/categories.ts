import type { PatternCategory } from "@/types/pattern";

export const categoryOrder = [
  "creational",
  "structural",
  "behavioral",
] as const satisfies readonly PatternCategory[];

export const categoryDetails: Record<
  PatternCategory,
  { title: string; englishTitle: string; description: string }
> = {
  creational: {
    title: "Création",
    englishTitle: "Creational",
    description:
      "Organiser la création des objets pour rendre le code plus flexible et indépendant de leurs classes concrètes.",
  },
  structural: {
    title: "Structure",
    englishTitle: "Structural",
    description:
      "Composer les objets et les classes afin de construire des structures souples sans couplage inutile.",
  },
  behavioral: {
    title: "Comportement",
    englishTitle: "Behavioral",
    description:
      "Répartir les responsabilités et orchestrer les échanges entre les objets de l'application.",
  },
};

export function isPatternCategory(value: string): value is PatternCategory {
  return Object.prototype.hasOwnProperty.call(categoryDetails, value);
}
