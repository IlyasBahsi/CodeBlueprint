import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Check, X } from "lucide-react";
import { CodeExample } from "@/components/patterns/CodeExample";
import { FadeIn } from "@/components/motion/FadeIn";
import { SlideUp } from "@/components/motion/SlideUp";
import { StaggerContainer } from "@/components/motion/StaggerContainer";
import { categoryDetails } from "@/data/categories";
import { patterns } from "@/data/patterns";
import { absoluteUrl } from "@/lib/site";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";

type PatternPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return patterns.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PatternPageProps): Promise<Metadata> {
  const { slug } = await params;
  const pattern = patterns.find((item) => item.slug === slug);

  if (!pattern) {
    return {
      title: "Pattern introuvable",
      description: "Ce Design Pattern n'existe pas dans le catalogue.",
    };
  }

  return {
    title: pattern.title,
    description: pattern.summary,
    alternates: {
      canonical: `/patterns/${pattern.slug}`,
    },
    keywords: [
      pattern.title,
      `${categoryDetails[pattern.category].englishTitle} Design Pattern`,
      "TypeScript",
    ],
    openGraph: {
      title: `${pattern.title} | CodeBlueprint`,
      description: pattern.summary,
      type: "article",
      locale: "fr_FR",
      siteName: "CodeBlueprint",
      url: absoluteUrl(`/patterns/${pattern.slug}`),
    },
  };
}

export default async function PatternDetailPage({
  params,
}: PatternPageProps) {
  const { slug } = await params;
  const pattern = patterns.find((item) => item.slug === slug);

  if (!pattern) {
    notFound();
  }

  const patternUrl = absoluteUrl(`/patterns/${pattern.slug}`);
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "TechArticle",
        headline: pattern.title,
        description: pattern.summary,
        inLanguage: "fr-FR",
        mainEntityOfPage: {
          "@type": "WebPage",
          "@id": patternUrl,
        },
        articleSection: categoryDetails[pattern.category].title,
        keywords: [
          pattern.title,
          `${categoryDetails[pattern.category].englishTitle} Design Pattern`,
          "TypeScript",
        ],
        author: {
          "@type": "Organization",
          name: "CodeBlueprint",
          url: absoluteUrl("/"),
        },
        publisher: {
          "@type": "Organization",
          name: "CodeBlueprint",
          url: absoluteUrl("/"),
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Accueil",
            item: absoluteUrl("/"),
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Catalogue",
            item: absoluteUrl("/patterns"),
          },
          {
            "@type": "ListItem",
            position: 3,
            name: pattern.title,
            item: patternUrl,
          },
        ],
      },
    ],
  };
  const structuredDataJson = JSON.stringify(structuredData).replace(
    /</g,
    "\\u003c",
  );

  return (
    <main className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: structuredDataJson }}
      />
      <nav aria-label="Fil d'Ariane" className="mb-8">
        <ol className="flex flex-wrap items-center gap-2 text-sm text-slate-500">
          <li>
            <Link
              href="/"
              className="rounded hover:text-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
            >
              Accueil
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li>
            <Link
              href="/patterns"
              className="rounded hover:text-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
            >
              Catalogue
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" className="font-medium text-slate-800">
            {pattern.title}
          </li>
        </ol>
      </nav>

      <FadeIn>
        <header className="border-b border-slate-200 pb-8">
          <div className="flex flex-wrap gap-2">
            <Badge variant={pattern.category}>
              {categoryDetails[pattern.category].title}
            </Badge>
            <Badge variant="outline">{pattern.difficulty}</Badge>
          </div>
          <h1 className="mt-4 text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl">
            {pattern.title}
          </h1>
          <p className="mt-4 max-w-3xl text-lg leading-8 text-slate-600">
            {pattern.summary}
          </p>
        </header>
      </FadeIn>

      <StaggerContainer className="mt-9 grid gap-6 md:grid-cols-2">
        <section aria-labelledby="problem-title">
          <Card className="h-full border-amber-200/80 bg-amber-50/50">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-amber-800">
              Le contexte
            </p>
            <h2
              id="problem-title"
              className="mt-2 text-xl font-bold text-slate-950"
            >
              Le problème
            </h2>
            <p className="mt-3 leading-7 text-slate-700">{pattern.problem}</p>
          </Card>
        </section>
        <section aria-labelledby="solution-title">
          <Card className="h-full border-emerald-200/80 bg-emerald-50/50">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-emerald-800">
              L&apos;approche
            </p>
            <h2
              id="solution-title"
              className="mt-2 text-xl font-bold text-slate-950"
            >
              La solution
            </h2>
            <p className="mt-3 leading-7 text-slate-700">{pattern.solution}</p>
          </Card>
        </section>
      </StaggerContainer>

      <section className="mt-12" aria-labelledby="tradeoffs-title">
        <div className="mb-5">
          <p className="text-sm font-semibold text-indigo-700">
            Évaluer le compromis
          </p>
          <h2
            id="tradeoffs-title"
            className="mt-1 text-2xl font-bold tracking-tight text-slate-950"
          >
            Avantages et inconvénients
          </h2>
        </div>
        <StaggerContainer className="grid gap-5 md:grid-cols-2">
          <Card>
            <h3 className="flex items-center gap-2 font-bold text-slate-950">
              <Check aria-hidden="true" className="text-emerald-600" size={18} />
              Avantages
            </h3>
            <ul className="mt-4 grid gap-3">
              {pattern.pros.map((pro) => (
                <li
                  key={pro}
                  className="flex gap-3 text-sm leading-6 text-slate-600"
                >
                  <Check
                    aria-hidden="true"
                    className="mt-1 shrink-0 text-emerald-600"
                    size={15}
                  />
                  {pro}
                </li>
              ))}
            </ul>
          </Card>
          <Card>
            <h3 className="flex items-center gap-2 font-bold text-slate-950">
              <X aria-hidden="true" className="text-rose-600" size={18} />
              Points de vigilance
            </h3>
            <ul className="mt-4 grid gap-3">
              {pattern.cons.map((con) => (
                <li
                  key={con}
                  className="flex gap-3 text-sm leading-6 text-slate-600"
                >
                  <X
                    aria-hidden="true"
                    className="mt-1 shrink-0 text-rose-600"
                    size={15}
                  />
                  {con}
                </li>
              ))}
            </ul>
          </Card>
        </StaggerContainer>
      </section>

      <SlideUp className="mt-12">
        <section aria-labelledby="use-cases-title">
          <p className="text-sm font-semibold text-indigo-700">En pratique</p>
          <h2
            id="use-cases-title"
            className="mt-1 text-2xl font-bold tracking-tight text-slate-950"
          >
            Cas d&apos;usage
          </h2>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2">
            {pattern.useCases.map((useCase) => (
              <li
                key={useCase}
                className="flex gap-3 rounded-xl border border-slate-200 bg-white p-4 text-sm leading-6 text-slate-700"
              >
                <span
                  aria-hidden="true"
                  className="mt-2 size-2 shrink-0 rounded-full bg-indigo-500"
                />
                {useCase}
              </li>
            ))}
          </ul>
        </section>
      </SlideUp>

      <SlideUp className="mt-12">
        <section aria-labelledby="code-title">
          <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-semibold text-indigo-700">
                Voir le pattern en action
              </p>
              <h2
                id="code-title"
                className="mt-1 text-2xl font-bold tracking-tight text-slate-950"
              >
                Exemple TypeScript
              </h2>
            </div>
            <p className="text-sm text-slate-500">
              Copiez le code pour l&apos;essayer dans votre projet.
            </p>
          </div>
          <CodeExample code={pattern.codeExample} />
        </section>
      </SlideUp>

      <div className="mt-10 border-t border-slate-200 pt-6">
        <Link
          href="/patterns"
          className="inline-flex items-center gap-2 rounded text-sm font-semibold text-indigo-700 hover:text-indigo-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
        >
          <ArrowLeft aria-hidden="true" size={16} />
          Retour au catalogue
        </Link>
      </div>
    </main>
  );
}
