export type PatternCategory = "creational" | "structural" | "behavioral";

export type PatternDifficulty = "Facile" | "Intermédiaire" | "Avancé";

export interface DesignPattern {
  slug: string;
  title: string;
  category: PatternCategory;
  difficulty: PatternDifficulty;
  summary: string;
  problem: string;
  solution: string;
  pros: string[];
  cons: string[];
  useCases: string[];
  codeExample: string;
}
