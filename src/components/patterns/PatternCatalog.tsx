"use client";

import { useMemo, useState } from "react";
import { categoryDetails, categoryOrder } from "@/data/categories";
import type { DesignPattern, PatternCategory } from "@/types/pattern";
import { StaggerContainer } from "@/components/motion/StaggerContainer";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { PatternCard } from "@/components/patterns/PatternCard";

type CategoryFilter = PatternCategory | "all";

const filters: { value: CategoryFilter; label: string }[] = [
  { value: "all", label: "Toutes" },
  ...categoryOrder.map((category) => ({
    value: category,
    label: categoryDetails[category].title,
  })),
];

export function PatternCatalog({
  patterns,
}: {
  patterns: DesignPattern[];
}) {
  const [category, setCategory] = useState<CategoryFilter>("all");
  const [query, setQuery] = useState("");

  const filteredPatterns = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase("fr");

    return patterns.filter((pattern) => {
      const matchesCategory =
        category === "all" || pattern.category === category;
      const searchableText =
        `${pattern.title} ${pattern.summary} ${categoryDetails[pattern.category].title}`.toLocaleLowerCase(
          "fr",
        );

      return matchesCategory && searchableText.includes(normalizedQuery);
    });
  }, [category, patterns, query]);

  return (
    <div>
      <div className="grid gap-6 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5 lg:grid-cols-[minmax(16rem,1fr)_auto] lg:items-end">
        <Input
          type="search"
          label="Rechercher un pattern"
          placeholder="Ex. Adapter, découplage..."
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
        <div>
          <p className="mb-2 text-sm font-medium text-slate-700">
            Filtrer par catégorie
          </p>
          <div className="flex flex-wrap gap-2">
            {filters.map((filter) => (
              <Button
                key={filter.value}
                type="button"
                size="sm"
                variant={category === filter.value ? "primary" : "outline"}
                aria-pressed={category === filter.value}
                onClick={() => setCategory(filter.value)}
              >
                {filter.label}
              </Button>
            ))}
          </div>
        </div>
      </div>

      <p
        className="my-6 text-sm text-slate-600"
        role="status"
        aria-live="polite"
      >
        {filteredPatterns.length}{" "}
        {filteredPatterns.length === 1 ? "pattern trouvé" : "patterns trouvés"}
        {category !== "all" ? (
          <>
            {" "}
            dans la catégorie{" "}
            <Badge variant={category}>
              {categoryDetails[category].title}
            </Badge>
          </>
        ) : null}
      </p>

      {filteredPatterns.length > 0 ? (
        <StaggerContainer className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {filteredPatterns.map((pattern) => (
            <PatternCard key={pattern.slug} pattern={pattern} />
          ))}
        </StaggerContainer>
      ) : (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-12 text-center">
          <h2 className="text-lg font-semibold text-slate-900">
            Aucun pattern trouvé
          </h2>
          <p className="mt-2 text-sm text-slate-600">
            Essayez un autre terme ou réinitialisez les filtres.
          </p>
          <Button
            className="mt-5"
            variant="outline"
            onClick={() => {
              setCategory("all");
              setQuery("");
            }}
          >
            Effacer les filtres
          </Button>
        </div>
      )}
    </div>
  );
}
