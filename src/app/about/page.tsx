import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen, Code2, Compass } from "lucide-react";
import { Card } from "@/components/ui/Card";

export const metadata: Metadata = {
  alternates: {
    canonical: "/about",
  },
  title: "À propos de CodeBlueprint",
  description:
    "Découvrez la mission de CodeBlueprint : rendre les Design Patterns plus accessibles avec des explications en français et des exemples TypeScript.",
  openGraph: {
    type: "website",
    locale: "fr_FR",
    siteName: "CodeBlueprint",
    title: "À propos de CodeBlueprint",
    description:
      "Découvrez la mission de CodeBlueprint et son approche pédagogique des Design Patterns.",
    url: "/about",
  },
};

const principles = [
  {
    icon: BookOpen,
    title: "Comprendre avant d'appliquer",
    description:
      "Chaque pattern part du problème qu'il résout. Le but est de reconnaître une situation, pas de mémoriser une recette.",
  },
  {
    icon: Code2,
    title: "Apprendre avec du code concret",
    description:
      "Des exemples TypeScript autonomes illustrent les rôles et les échanges entre les objets.",
  },
  {
    icon: Compass,
    title: "Connaître les compromis",
    description:
      "Les avantages, limites et cas d'usage aident à choisir une solution adaptée au contexte.",
  },
];

export default function AboutPage() {
  return (
    <main className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <header className="max-w-3xl">
        <p className="text-sm font-semibold text-indigo-700">Notre approche</p>
        <h1 className="mt-2 text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl">
          À propos de CodeBlueprint
        </h1>
        <p className="mt-5 text-lg leading-8 text-slate-600">
          CodeBlueprint est un guide pédagogique en français pour comprendre
          les Design Patterns et apprendre à les utiliser avec discernement.
        </p>
      </header>

      <section className="mt-10 rounded-3xl border border-indigo-100 bg-indigo-50/60 p-6 sm:p-9">
        <h2 className="text-2xl font-bold tracking-tight text-slate-950">
          Un vocabulaire commun pour mieux concevoir
        </h2>
        <div className="mt-4 grid gap-4 leading-7 text-slate-700 md:grid-cols-2">
          <p>
            Les patterns décrivent des solutions réutilisables à des problèmes
            de conception fréquents. Les connaître aide les équipes à partager
            leurs intentions et à discuter des structures de code.
          </p>
          <p>
            Ils ne remplacent ni le jugement ni la simplicité. Un pattern est
            utile lorsque le problème et le contexte le justifient — pas comme
            une couche supplémentaire à appliquer systématiquement.
          </p>
        </div>
      </section>

      <section className="mt-12">
        <p className="text-sm font-semibold text-indigo-700">Nos principes</p>
        <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-950">
          Apprendre sans perdre le contexte
        </h2>
        <div className="mt-6 grid gap-5 md:grid-cols-3">
          {principles.map(({ icon: Icon, title, description }) => (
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

      <div className="mt-12 rounded-2xl bg-slate-950 p-6 sm:flex sm:items-center sm:justify-between sm:gap-6 sm:p-8">
        <div>
          <h2 className="text-xl font-bold text-white">
            Faites un premier pas dans le catalogue
          </h2>
          <p className="mt-2 text-sm leading-6 text-slate-300">
            Six patterns expliqués, trois familles à explorer.
          </p>
        </div>
        <Link
          href="/patterns"
          className="mt-5 inline-flex min-h-11 w-fit shrink-0 items-center justify-center gap-2 rounded-xl bg-white px-4 text-sm font-semibold text-slate-900 transition-colors hover:bg-indigo-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:mt-0"
        >
          Voir le catalogue
          <ArrowRight aria-hidden="true" size={16} />
        </Link>
      </div>
    </main>
  );
}
