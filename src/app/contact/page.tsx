import type { Metadata } from "next";
import { Mail } from "lucide-react";
import { ContactForm } from "@/components/contact/ContactForm";
import { Card } from "@/components/ui/Card";

export const metadata: Metadata = {
  alternates: {
    canonical: "/contact",
  },
  title: "Contact",
  description:
    "Une question ou une suggestion pour CodeBlueprint ? Écrivez-nous via le formulaire de contact.",
  openGraph: {
    type: "website",
    locale: "fr_FR",
    siteName: "CodeBlueprint",
    title: "Contact | CodeBlueprint",
    description:
      "Une question ou une suggestion pour CodeBlueprint ? Écrivez-nous.",
    url: "/contact",
  },
};

export default function ContactPage() {
  return (
    <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <header className="max-w-3xl">
        <p className="text-sm font-semibold text-indigo-700">
          Restons en contact
        </p>
        <h1 className="mt-2 text-4xl font-bold tracking-tight text-slate-950">
          Contactez-nous
        </h1>
        <p className="mt-4 text-lg leading-8 text-slate-600">
          Une question sur un pattern, une correction ou une idée pour améliorer
          le site ? Envoyez-nous un message.
        </p>
      </header>

      <div className="mt-9 grid gap-8 lg:grid-cols-[minmax(0,1.3fr)_minmax(16rem,0.7fr)]">
        <Card className="p-5 sm:p-8">
          <h2 className="text-xl font-bold text-slate-950">
            Écrire un message
          </h2>
          <p className="mt-2 text-sm leading-6 text-slate-600">
            Tous les champs sont validés dans votre navigateur avant de
            poursuivre.
          </p>
          <div className="mt-6">
            <ContactForm />
          </div>
        </Card>

        <aside className="grid content-start gap-5">
          <Card>
            <span className="flex size-11 items-center justify-center rounded-xl bg-indigo-50 text-indigo-700">
              <Mail aria-hidden="true" size={21} />
            </span>
            <h2 className="mt-4 font-bold text-slate-950">
              Une suggestion pédagogique ?
            </h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              Indiquez le pattern concerné et décrivez ce qui pourrait rendre
              son explication plus claire.
            </p>
          </Card>
          <p className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm leading-6 text-slate-600">
            Le formulaire est prêt pour la validation côté client. Son
            raccordement à un service d&apos;envoi pourra être ajouté
            séparément.
          </p>
        </aside>
      </div>
    </main>
  );
}
