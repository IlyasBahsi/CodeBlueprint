import Link from "next/link";

const footerNavigation = [
  { label: "Accueil", href: "/" },
  { label: "Catalogue", href: "/patterns" },
  { label: "Catégories", href: "/categories/creational" },
  { label: "À propos", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export function Footer() {
  return (
    <footer className="border-t border-slate-800 bg-slate-950 text-slate-300">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-10 sm:px-6 md:grid-cols-[1fr_auto] md:items-start lg:px-8">
        <div className="max-w-md">
          <Link
            href="/"
            className="inline-flex rounded-lg text-lg font-bold tracking-tight text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-indigo-400"
          >
            Code<span className="text-indigo-300">Blueprint</span>
          </Link>
          <p className="mt-3 text-sm leading-6 text-slate-400">
            Des explications claires et des exemples TypeScript pour mieux
            comprendre les Design Patterns.
          </p>
        </div>

        <nav aria-label="Navigation de pied de page">
          <h2 className="text-sm font-semibold text-white">Explorer</h2>
          <ul className="mt-3 grid grid-cols-2 gap-x-8 gap-y-2">
            {footerNavigation.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="rounded text-sm text-slate-400 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-400"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="border-t border-slate-800">
        <p className="mx-auto max-w-7xl px-4 py-5 text-xs text-slate-500 sm:px-6 lg:px-8">
          © CodeBlueprint. Tous droits réservés.
        </p>
      </div>
    </footer>
  );
}
