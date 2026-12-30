import Link from "next/link";
import { ArrowRight, BookOpen, Code2, Lightbulb } from "lucide-react";
import { categoryDetails, categoryOrder } from "@/data/categories";
import { patterns } from "@/data/patterns";
import type { DesignPattern } from "@/types/pattern";
import { FadeIn } from "@/components/motion/FadeIn";
import { SlideUp } from "@/components/motion/SlideUp";
import { StaggerContainer } from "@/components/motion/StaggerContainer";
import { PatternCard } from "@/components/patterns/PatternCard";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";

const featuredSlugs = ["singleton", "strategy", "adapter"];
const featuredPatterns = featuredSlugs
  .map((slug) => patterns.find((pattern) => pattern.slug === slug))
  .filter((pattern): pattern is DesignPattern => pattern !== undefined);

const benefits = [
  {
    icon: BookOpen,
    title: "Des concepts accessibles",
    description:
      "Comprenez le problème résolu par chaque pattern avant de vous plonger dans son implémentation.",
  },
  {
    icon: Code2,
    title: "Du TypeScript concret",
    description:
      "Étudiez des exemples lisibles que vous pouvez adapter à vos propres projets.",
  },
  {
    icon: Lightbulb,
    title: "Des choix mieux éclairés",
    description:
      "Comparez les avantages, les limites et les cas d'usage pour choisir avec discernement.",
  },
];

export default function Home() {
  return (
    <main>
      <section className="relative isolate overflow-hidden border-b border-indigo-100 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-indigo-100 via-white to-white">
        <div
          aria-hidden="true"
          className="absolute -right-20 top-24 -z-10 size-80 rounded-full bg-indigo-200/30 blur-3xl"
        />
        <div className="mx-auto grid max-w-7xl gap-12 px-4 py-20 sm:px-6 sm:py-28 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:px-8 lg:py-32">
          <FadeIn>
            <Badge variant="primary">Le guide des patterns en français</Badge>
            <h1 className="mt-6 max-w-3xl text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
              Des patterns solides.
              <span className="mt-2 block text-indigo-600">
                Du code plus clair.
              </span>
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
              Comprenez les Design Patterns avec des explications concrètes, des
              exemples TypeScript et les bons critères pour les utiliser dans
              vos projets.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/patterns"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
              >
                Explorer le catalogue
                <ArrowRight aria-hidden="true" size={17} />
              </Link>
              <Link
                href="#categories"
                className="inline-flex min-h-12 items-center justify-center rounded-xl border border-slate-300 bg-white px-5 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
              >
                Parcourir les catégories
              </Link>
            </div>
            <p className="mt-6 text-sm text-slate-500">
              {patterns.length} fiches détaillées · 3 familles · Exemples en
              TypeScript
            </p>
          </FadeIn>

          <SlideUp delay={0.08} className="relative mx-auto w-full max-w-lg">
            <Card className="relative border-indigo-100 p-6 shadow-xl shadow-indigo-950/5 sm:p-8">
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-indigo-600">
                    Un problème ?
                  </p>
                  <p className="mt-1 text-lg font-bold text-slate-950">
                    Une structure adaptée.
                  </p>
                </div>
                <span className="flex size-11 items-center justify-center rounded-xl bg-indigo-50 font-mono text-sm font-bold text-indigo-700">
                  {String(patterns.length).padStart(2, "0")}
                </span>
              </div>
              <div className="mt-5 grid gap-3">
                {[
                  ["Problème", "Identifier ce qui varie"],
                  ["Pattern", "Isoler le comportement"],
                  ["Résultat", "Un code plus évolutif"],
                ].map(([label, value], index) => (
                  <div
                    key={label}
                    className="flex items-center gap-4 rounded-xl bg-slate-50 p-4"
                  >
                    <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-white font-mono text-xs font-bold text-indigo-700 shadow-sm">
                      0{index + 1}
                    </span>
                    <div>
                      <p className="text-xs font-medium text-slate-500">
                        {label}
                      </p>
                      <p className="mt-0.5 text-sm font-semibold text-slate-800">
                        {value}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-5 flex items-center justify-between rounded-xl bg-indigo-600 px-4 py-3 text-white">
                <span className="text-sm font-semibold">
                  Apprendre par l&apos;exemple
                </span>
                <Code2 aria-hidden="true" size={18} />
              </div>
            </Card>
            <div
              aria-hidden="true"
              className="absolute -bottom-5 -left-5 -z-10 size-28 rounded-3xl bg-violet-200/70"
            />
          </SlideUp>
        </div>
      </section>

      <section
        id="categories"
        className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-semibold text-indigo-700">
              Trois familles fondamentales
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-950">
              Explorer par catégorie
            </h2>
          </div>
          <Link
            href="/patterns"
            className="inline-flex w-fit items-center gap-2 rounded text-sm font-semibold text-indigo-700 hover:text-indigo-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
          >
            Voir tout le catalogue
            <ArrowRight aria-hidden="true" size={16} />
          </Link>
        </div>
        <StaggerContainer className="mt-8 grid gap-5 md:grid-cols-3">
          {categoryOrder.map((category, index) => {
            const details = categoryDetails[category];
            const count = patterns.filter(
              (pattern) => pattern.category === category,
            ).length;

            return (
              <Card
                key={category}
                interactive
                className="flex h-full flex-col"
              >
                <div className="flex items-center justify-between">
                  <Badge variant={category}>{details.englishTitle}</Badge>
                  <span className="font-mono text-xs text-slate-400">
                    0{index + 1}
                  </span>
                </div>
                <h3 className="mt-5 text-xl font-bold text-slate-950">
                  {details.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-6 text-slate-600">
                  {details.description}
                </p>
                <Link
                  href={`/categories/${category}`}
                  className="mt-5 inline-flex w-fit items-center gap-2 rounded text-sm font-semibold text-indigo-700 hover:text-indigo-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
                >
                  {count} patterns à découvrir
                  <ArrowRight aria-hidden="true" size={16} />
                </Link>
              </Card>
            );
          })}
        </StaggerContainer>
      </section>

      <section className="border-y border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-semibold text-indigo-700">
                Pour bien commencer
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-950">
                Trois patterns à découvrir
              </h2>
            </div>
            <Link
              href="/patterns"
              className="inline-flex w-fit items-center gap-2 rounded text-sm font-semibold text-indigo-700 hover:text-indigo-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
            >
              Les six patterns du catalogue
              <ArrowRight aria-hidden="true" size={16} />
            </Link>
          </div>
          <StaggerContainer className="mt-8 grid gap-5 md:grid-cols-3">
            {featuredPatterns.map((pattern) => (
              <PatternCard key={pattern.slug} pattern={pattern} />
            ))}
          </StaggerContainer>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-indigo-700">
            Concevoir avec intention
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-950">
            Pourquoi les Design Patterns ?
          </h2>
          <p className="mt-4 leading-7 text-slate-600">
            Un pattern n&apos;est pas une recette à appliquer partout. C&apos;est
            un vocabulaire commun et une solution éprouvée à un problème
            récurrent, à utiliser quand le contexte le justifie.
          </p>
        </div>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {benefits.map(({ icon: Icon, title, description }) => (
            <Card key={title}>
              <span className="flex size-11 items-center justify-center rounded-xl bg-indigo-50 text-indigo-700">
                <Icon aria-hidden="true" size={21} />
              </span>
              <h3 className="mt-4 font-bold text-slate-950">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                {description}
              </p>
            </Card>
          ))}
        </div>
      </section>

      <section className="bg-indigo-700">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-12 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-white">
              Prêt à explorer les patterns ?
            </h2>
            <p className="mt-2 text-sm leading-6 text-indigo-100">
              Trouvez une solution claire au prochain défi de conception.
            </p>
          </div>
          <Link
            href="/patterns"
            className="inline-flex min-h-11 w-fit items-center justify-center gap-2 rounded-xl bg-white px-4 text-sm font-semibold text-indigo-800 transition-colors hover:bg-indigo-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            Ouvrir le catalogue
            <ArrowRight aria-hidden="true" size={16} />
          </Link>
        </div>
      </section>
    </main>
  );
}
