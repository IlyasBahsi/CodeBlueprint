import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { StaggerContainer } from "@/components/motion/StaggerContainer";
import { PatternCard } from "@/components/patterns/PatternCard";
import {
  categoryDetails,
  categoryOrder,
  isPatternCategory,
} from "@/data/categories";
import { patterns } from "@/data/patterns";

type CategoryPageProps = {
  params: Promise<{ category: string }>;
};

export function generateStaticParams() {
  return categoryOrder.map((category) => ({ category }));
}

export async function generateMetadata({
  params,
}: CategoryPageProps): Promise<Metadata> {
  const { category } = await params;

  if (!isPatternCategory(category)) {
    return {
      title: "Catégorie introuvable",
      description: "Cette catégorie de Design Patterns n'existe pas.",
    };
  }

  const details = categoryDetails[category];

  return {
    title: `Patterns de ${details.title.toLocaleLowerCase("fr")}`,
    description: details.description,
    alternates: {
      canonical: `/categories/${category}`,
    },
    openGraph: {
      type: "website",
      locale: "fr_FR",
      siteName: "CodeBlueprint",
      title: `Patterns de ${details.title.toLocaleLowerCase("fr")} | CodeBlueprint`,
      description: details.description,
      url: `/categories/${category}`,
    },
  };
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { category } = await params;

  if (!isPatternCategory(category)) {
    notFound();
  }

  const details = categoryDetails[category];
  const categoryPatterns = patterns.filter(
    (pattern) => pattern.category === category,
  );

  return (
    <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <header className="max-w-3xl">
        <p className="text-sm font-semibold text-indigo-700">
          <span className="sr-only">Catégorie </span>
          {details.englishTitle}
        </p>
        <h1 className="mt-2 text-4xl font-bold tracking-tight text-slate-950">
          Patterns de {details.title.toLocaleLowerCase("fr")}
        </h1>
        <p className="mt-4 text-lg leading-8 text-slate-600">
          {details.description}
        </p>
        <p className="mt-4 text-sm text-slate-500">
          {categoryPatterns.length} patterns dans cette catégorie
        </p>
      </header>
      <StaggerContainer className="mt-9 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {categoryPatterns.map((pattern) => (
          <PatternCard key={pattern.slug} pattern={pattern} />
        ))}
      </StaggerContainer>
    </main>
  );
}
