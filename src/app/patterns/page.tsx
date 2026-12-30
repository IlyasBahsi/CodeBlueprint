import type { Metadata } from "next";
import { PatternCatalog } from "@/components/patterns/PatternCatalog";
import { patterns } from "@/data/patterns";

export const metadata: Metadata = {
  alternates: {
    canonical: "/patterns",
  },
  title: "Catalogue des Design Patterns",
  description:
    "Parcourez les Design Patterns de création, de structure et de comportement. Recherchez et filtrez les fiches avec des exemples TypeScript en français.",
  openGraph: {
    type: "website",
    locale: "fr_FR",
    siteName: "CodeBlueprint",
    title: "Catalogue des Design Patterns | CodeBlueprint",
    description:
      "Parcourez les Design Patterns de création, de structure et de comportement avec des exemples TypeScript en français.",
    url: "/patterns",
  },
};

export default function PatternsPage() {
  return (
    <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <div className="max-w-3xl">
        <p className="text-sm font-semibold text-indigo-700">
          Le catalogue CodeBlueprint
        </p>
        <h1 className="mt-2 text-4xl font-bold tracking-tight text-slate-950">
          Tous les Design Patterns
        </h1>
        <p className="mt-4 text-lg leading-8 text-slate-600">
          Explorez les patterns essentiels, comparez leurs usages et trouvez
          l&apos;exemple adapté à votre prochain projet.
        </p>
      </div>
      <div className="mt-9">
        <PatternCatalog patterns={patterns} />
      </div>
    </main>
  );
}
